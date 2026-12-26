import Foundation

/// One Highway 395 story. Built from the website's own list (ios/tools/make_stops.js).
struct Stop: Codable, Equatable, Identifiable {
    let id: String, title: String, place: String
    let lat: Double, lon: Double, radiusMiles: Double
}

/// A location reading, reduced to what the rules need. Never stored or logged.
struct Fix { var lat: Double, lon: Double, accuracy: Double, time: Date }

/// Decides what plays and when. No iOS frameworks, so every rule can be tested without a phone.
/// Same rules as the website's Highway 395 tour: each story starts once, one at a time, and a pause by the person always wins.
struct TripEngine {
    enum Command: Equatable { case start(Stop), pause, resume, stop }
    enum Drop: String { case invalid, inaccurate, old, future }
    enum Event: Equatable {
        case started, ended, dropped(Drop), triggered(String), playing(String, waitSeconds: Int), finished(String), failed(String), missed(String)
        case interrupted(String?), resumed(String), resumeWithheld(String), pausedByPerson, continuedByPerson
    }

    static let maxAge: TimeInterval = 45, maxAccuracy = 1000.0

    let stops: [Stop]
    private(set) var active = false, interrupted = false, held = false
    private(set) var current: Stop?
    private(set) var queue: [(stop: Stop, at: Date)] = []
    private(set) var fired: Set<String> = []
    private(set) var events: [Event] = []

    init(stops: [Stop]) { self.stops = stops }

    static func miles(_ aLat: Double, _ aLon: Double, _ bLat: Double, _ bLon: Double) -> Double {
        let r = Double.pi / 180
        let x = pow(sin((bLat - aLat) * r / 2), 2) + cos(aLat * r) * cos(bLat * r) * pow(sin((bLon - aLon) * r / 2), 2)
        return 3959 * 2 * atan2(sqrt(x), sqrt(1 - x))
    }

    mutating func begin() { self = TripEngine(stops: stops); active = true; events.append(.started) }

    mutating func end() -> [Command] {
        guard active else { return [] }
        if let c = current { events.append(.missed(c.id)) }
        queue.forEach { events.append(.missed($0.stop.id)) }
        active = false; current = nil; queue = []; interrupted = false; held = false
        events.append(.ended)
        return [.stop]
    }

    mutating func location(_ f: Fix, now: Date) -> [Command] {
        guard active else { return [] }
        let age = now.timeIntervalSince(f.time)
        if !(f.lat.isFinite && f.lon.isFinite && abs(f.lat) <= 90 && abs(f.lon) <= 180 && f.accuracy.isFinite && f.accuracy >= 0) { return drop(.invalid) }
        if age < -5 { return drop(.future) }
        if age > Self.maxAge { return drop(.old) }
        if f.accuracy > Self.maxAccuracy { return drop(.inaccurate) }
        for s in stops where !fired.contains(s.id) && Self.miles(f.lat, f.lon, s.lat, s.lon) < s.radiusMiles { trigger(s, now) }
        return next(now)
    }

    /// Parked practice: the story is due now, without a location.
    mutating func practice(_ id: String, now: Date) -> [Command] {
        guard active, let s = stops.first(where: { $0.id == id }), !fired.contains(id) else { return [] }
        trigger(s, now); return next(now)
    }

    mutating func storyFinished(_ id: String, now: Date) -> [Command] {
        guard active, current?.id == id else { return [] }
        events.append(.finished(id)); current = nil
        return next(now)
    }

    mutating func storyFailed(_ id: String, now: Date) -> [Command] {
        guard active, current?.id == id else { return [] }
        events.append(.failed(id)); current = nil
        return next(now)
    }

    mutating func interruptionBegan() -> [Command] {
        guard active, !interrupted else { return [] }
        interrupted = true; events.append(.interrupted(current?.id))
        return current == nil ? [] : [.pause]
    }

    /// iOS says whether sound may come back. If it says no, the story stays paused and that is recorded.
    mutating func interruptionEnded(shouldResume: Bool, now: Date) -> [Command] {
        guard active, interrupted else { return [] }
        interrupted = false
        guard let c = current else { return next(now) }
        if held { return [] }
        if shouldResume { events.append(.resumed(c.id)); return [.resume] }
        held = true; events.append(.resumeWithheld(c.id))
        return []
    }

    mutating func personPaused() -> [Command] {
        guard active, !held else { return [] }
        held = true; events.append(.pausedByPerson)
        return current == nil ? [] : [.pause]
    }

    mutating func personContinued(now: Date) -> [Command] {
        guard active, held else { return [] }
        held = false; interrupted = false; events.append(.continuedByPerson)
        return current == nil ? next(now) : [.resume]
    }

    private mutating func drop(_ d: Drop) -> [Command] { events.append(.dropped(d)); return [] }
    private mutating func trigger(_ s: Stop, _ now: Date) { fired.insert(s.id); queue.append((s, now)); events.append(.triggered(s.id)) }
    private mutating func next(_ now: Date) -> [Command] {
        guard active, current == nil, !interrupted, !held, !queue.isEmpty else { return [] }
        let n = queue.removeFirst(); current = n.stop
        events.append(.playing(n.stop.id, waitSeconds: Int(now.timeIntervalSince(n.at).rounded())))
        return [.start(n.stop)]
    }
}
