import AVFoundation

/// Three ways to share sound with a maps app. Which one lets a story start with the maps app in front, stay quiet during a spoken
/// direction and come back by itself is exactly what this test app is for, so the tester picks one per run.
enum AudioSetup: String, CaseIterable, Identifiable {
    case a = "A", b = "B", c = "C"
    var id: String { rawValue }
    var summary: String {
        switch self {
        case .a: "Spoken audio, not mixed. Should pause for directions. iOS may refuse to start it from the background."
        case .b: "Spoken audio, mixed. Allowed to start from the background. Pausing for directions is unproven."
        case .c: "Voice prompt, lowers other sound. Allowed to start from the background. A direction may overlap the story."
        }
    }
    func apply(to s: AVAudioSession) throws {
        switch self {
        case .a: try s.setCategory(.playback, mode: .spokenAudio, options: [])
        case .b: try s.setCategory(.playback, mode: .spokenAudio, options: [.mixWithOthers])
        case .c: try s.setCategory(.playback, mode: .voicePrompt, options: [.duckOthers, .interruptSpokenAudioAndMixWithOthers])
        }
    }
}

/// Plays the bundled recordings and reports what iOS does to them.
@MainActor final class StoryPlayer: NSObject, AVAudioPlayerDelegate {
    var onFinish: (String) -> Void = { _ in }, onFail: (String) -> Void = { _ in }
    var onInterrupt: (Bool, Bool) -> Void = { _, _ in }      // (began, shouldResume)
    var onOutputLost: () -> Void = {}
    var note: (String) -> Void = { _ in }
    private var player: AVAudioPlayer?, id = "", watching: [NSObjectProtocol] = []
    private let session = AVAudioSession.sharedInstance()

    /// Called from the Start tap, while the app is on screen.
    func open(_ setup: AudioSetup) {
        close()
        do { try setup.apply(to: session); note("audio setup \(setup.rawValue)") } catch { note("audio setup \(setup.rawValue) refused \(code(error))") }
        activate("at start")
        let c = NotificationCenter.default
        watching = [
            c.addObserver(forName: AVAudioSession.interruptionNotification, object: session, queue: .main) { [weak self] n in
                let type = (n.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt).flatMap(AVAudioSession.InterruptionType.init)
                let opts = AVAudioSession.InterruptionOptions(rawValue: n.userInfo?[AVAudioSessionInterruptionOptionKey] as? UInt ?? 0)
                MainActor.assumeIsolated { if let type { self?.onInterrupt(type == .began, opts.contains(.shouldResume)) } }
            },
            c.addObserver(forName: AVAudioSession.routeChangeNotification, object: session, queue: .main) { [weak self] n in
                let why = (n.userInfo?[AVAudioSessionRouteChangeReasonKey] as? UInt).flatMap(AVAudioSession.RouteChangeReason.init)
                MainActor.assumeIsolated {
                    guard let self else { return }
                    self.note("output \(self.output)")
                    if why == .oldDeviceUnavailable { self.onOutputLost() }   // Bluetooth or cable gone: never jump to the loudspeaker
                }
            },
            c.addObserver(forName: AVAudioSession.mediaServicesWereResetNotification, object: nil, queue: .main) { [weak self] _ in
                MainActor.assumeIsolated { guard let self else { return }; self.note("media services reset"); if !self.id.isEmpty { self.onFail(self.id) } }
            }
        ]
        note("output \(output)")
    }

    func start(_ stop: Stop) {
        guard let url = Bundle.main.url(forResource: stop.id + "-full", withExtension: "mp3"), let p = try? AVAudioPlayer(contentsOf: url) else { note("no recording \(stop.id)"); onFail(stop.id); return }
        p.delegate = self; player = p; id = stop.id
        guard activate("for \(stop.id)"), p.play() else { note("could not play \(stop.id)"); player = nil; id = ""; onFail(stop.id); return }
    }
    func pause() { player?.pause() }
    func resume() {
        guard let p = player else { return }
        p.currentTime = max(0, p.currentTime - 2)            // back up a little, so the sentence makes sense
        if !(activate("to resume") && p.play()) { note("could not resume \(id)"); let was = id; player = nil; id = ""; onFail(was) }
    }
    func close() {
        player?.stop(); player = nil; id = ""
        watching.forEach(NotificationCenter.default.removeObserver); watching = []
        try? session.setActive(false, options: .notifyOthersOnDeactivation)
    }

    /// The kind of output only, never a device's name.
    var output: String { session.currentRoute.outputs.map(\.portType.rawValue).joined(separator: "+") }

    @discardableResult private func activate(_ why: String) -> Bool {
        do { try session.setActive(true); return true } catch { note("audio refused \(why) \(code(error))"); return false }
    }
    private func code(_ e: Error) -> String { "error \((e as NSError).code)" }

    nonisolated func audioPlayerDidFinishPlaying(_ p: AVAudioPlayer, successfully ok: Bool) {
        Task { @MainActor in guard p === self.player else { return }; let was = self.id; self.player = nil; self.id = ""; ok ? self.onFinish(was) : self.onFail(was) }
    }
}
