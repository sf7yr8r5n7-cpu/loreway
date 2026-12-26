import SwiftUI
import os

/// Joins the rules, location and sound, and keeps the test log. The log lives in memory only. It holds story IDs, times and what
/// iOS did; never a position, a route or a device name.
@MainActor final class Trip: ObservableObject {
    struct Line: Identifiable {
        let id = UUID()
        let at: Date
        let text: String
    }
    @Published private(set) var engine: TripEngine
    @Published private(set) var log: [Line] = []
    @Published private(set) var denied = false
    @Published var setup = AudioSetup.a
    private let player = StoryPlayer(), feed = LocationFeed()
    private var practice: Task<Void, Never>?, seen = 0, dropped: [String: Int] = [:]
    private let out = Logger(subsystem: "app.loreway.poc", category: "trip")

    init() {
        let url = Bundle.main.url(forResource: "stops", withExtension: "json")!
        engine = TripEngine(stops: try! JSONDecoder().decode([Stop].self, from: Data(contentsOf: url)))
        player.note = { [weak self] in self?.write($0) }; feed.note = { [weak self] in self?.write($0) }
        player.onFinish = { [weak self] id in self?.act { $0.storyFinished(id, now: Date()) } }
        player.onFail = { [weak self] id in self?.act { $0.storyFailed(id, now: Date()) } }
        player.onInterrupt = { [weak self] began, may in self?.act { began ? $0.interruptionBegan() : $0.interruptionEnded(shouldResume: may, now: Date()) } }
        player.onOutputLost = { [weak self] in self?.act { $0.personPaused() } }
        feed.onFix = { [weak self] f in self?.act { $0.location(f, now: Date()) } }
        feed.onDenied = { [weak self] in self?.denied = true; self?.stop() }
    }

    func start() {
        log = []; seen = 0; dropped = [:]; denied = false
        act { $0.begin(); return [] }
        player.open(setup); feed.start()
    }
    func stop() { practice?.cancel(); practice = nil; feed.stop(); act { $0.end() } }
    func pauseOrContinue() { act { $0.held ? $0.personContinued(now: Date()) : $0.personPaused() } }

    /// Parked test without driving: the next unplayed story comes due after a delay, leaving time to lock the phone or open Maps.
    func practiceSoon(after seconds: Int) {
        guard engine.active, let s = engine.stops.first(where: { !engine.fired.contains($0.id) }) else { return }
        write("practice story in \(seconds) s"); practice?.cancel()
        practice = Task { [weak self] in
            try? await Task.sleep(for: .seconds(seconds))
            guard !Task.isCancelled else { return }
            self?.act { $0.practice(s.id, now: Date()) }
        }
    }

    private func act(_ change: (inout TripEngine) -> [TripEngine.Command]) {
        let todo = change(&engine)
        for e in engine.events[min(seen, engine.events.count)...] { record(e) }
        seen = engine.events.count
        for c in todo {
            switch c {
            case .start(let s): player.start(s)
            case .pause: player.pause()
            case .resume: player.resume()
            case .stop: player.close()
            }
        }
    }
    private func record(_ e: TripEngine.Event) {
        switch e {
        case .dropped(let why): dropped[why.rawValue, default: 0] += 1; if dropped[why.rawValue] == 1 { write("ignored a reading: \(why.rawValue)") }
        case .started: write("trip started")
        case .ended: write("trip ended")
        case .triggered(let id): write("due \(id)")
        case .playing(let id, let wait): write("start \(id) after \(wait) s")
        case .finished(let id): write("finished \(id)")
        case .failed(let id): write("FAILED \(id)")
        case .missed(let id): write("MISSED \(id)")
        case .interrupted(let id): write("interrupted \(id ?? "between stories")")
        case .resumed(let id): write("resumed by itself \(id)")
        case .resumeWithheld(let id): write("NEEDS A TAP \(id)")
        case .pausedByPerson: write("paused")
        case .continuedByPerson: write("continued")
        }
    }
    private func write(_ text: String) {
        let app = UIApplication.shared
        let state = app.applicationState                      // "locked" needs a passcode; "inactive" is neither front nor background
        let place = !app.isProtectedDataAvailable ? "locked" : state == .active ? "front" : state == .background ? "background" : "inactive"
        log.append(Line(at: Date(), text: "[\(place)] \(text)"))
        #if DEBUG
        out.notice("POC [\(place, privacy: .public)] \(text, privacy: .public)")
        #endif
    }
}
