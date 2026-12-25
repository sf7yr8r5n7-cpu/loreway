import AVFoundation
import XCTest
@testable import LorewayPoC

/// Mike's acceptance rules for #53, on the part that decides what plays.
final class TripEngineTests: XCTestCase {
    let t0 = Date(timeIntervalSince1970: 1_800_000_000)
    let a = Stop(id: "a", title: "A", place: "", lat: 36.0, lon: -118.0, radiusMiles: 3)
    let b = Stop(id: "b", title: "B", place: "", lat: 36.01, lon: -118.0, radiusMiles: 3)
    let far = Stop(id: "far", title: "Far", place: "", lat: 37.0, lon: -118.0, radiusMiles: 3)
    var e: TripEngine!
    override func setUp() { e = TripEngine(stops: [a, b, far]); e.begin() }
    func fix(_ lat: Double, _ after: TimeInterval = 0, accuracy: Double = 10, age: TimeInterval = 0) -> [TripEngine.Command] {
        let now = t0.addingTimeInterval(after)
        return e.location(Fix(lat: lat, lon: -118, accuracy: accuracy, time: now.addingTimeInterval(-age)), now: now)
    }

    func testStoriesStartOncePerTripAndNeverOverlap() {
        XCTAssertEqual(fix(36.0), [.start(a)])                       // both are in range; one plays, one waits
        XCTAssertEqual(fix(36.005, 5), [])
        XCTAssertEqual(e.storyFinished("a", now: t0.addingTimeInterval(60)), [.start(b)])
        XCTAssertEqual(e.storyFinished("b", now: t0.addingTimeInterval(120)), [])
        XCTAssertEqual(fix(36.0, 130), [])                           // back in range: not again
        XCTAssertTrue(e.events.contains(.playing("a", waitSeconds: 0)))
        XCTAssertTrue(e.events.contains(.playing("b", waitSeconds: 60)))
    }
    func testBadReadingsNeverTrigger() {
        XCTAssertEqual(fix(36, age: 46), []); XCTAssertEqual(fix(36, age: -6), []); XCTAssertEqual(fix(36, accuracy: 1001), [])
        XCTAssertEqual(fix(36, accuracy: -1), []); XCTAssertEqual(fix(.nan), []); XCTAssertEqual(fix(95), [])
        XCTAssertTrue(e.fired.isEmpty)
        XCTAssertEqual(fix(36, age: 45), [.start(a)])
    }
    func testDirectionDuringAStoryPausesAndResumesByItself() {
        _ = fix(36)
        XCTAssertEqual(e.interruptionBegan(), [.pause])
        XCTAssertEqual(e.interruptionBegan(), [])                    // a repeated notice changes nothing
        XCTAssertEqual(e.interruptionEnded(shouldResume: true, now: t0), [.resume])
    }
    func testNothingStartsWhileADirectionIsActive() {
        XCTAssertEqual(e.interruptionBegan(), [])
        XCTAssertEqual(fix(36), [])
        XCTAssertEqual(e.interruptionEnded(shouldResume: false, now: t0.addingTimeInterval(4)), [.start(a)])
        XCTAssertTrue(e.events.contains(.playing("a", waitSeconds: 4)))
    }
    func testWhenIOSSaysNoTheStoryStaysPausedAndItIsRecorded() {
        _ = fix(36); _ = e.interruptionBegan()
        XCTAssertEqual(e.interruptionEnded(shouldResume: false, now: t0), [])
        XCTAssertTrue(e.events.contains(.resumeWithheld("a"))); XCTAssertTrue(e.held)
        XCTAssertEqual(e.personContinued(now: t0), [.resume])
    }
    func testAPersonsPauseAlwaysWins() {
        _ = fix(36)
        XCTAssertEqual(e.personPaused(), [.pause])
        _ = e.interruptionBegan()
        XCTAssertEqual(e.interruptionEnded(shouldResume: true, now: t0), [])
        XCTAssertEqual(fix(37, 30), [])                              // the next one waits too
        XCTAssertEqual(e.personContinued(now: t0), [.resume])
        XCTAssertEqual(e.storyFinished("a", now: t0), [.start(b)])
    }
    func testStopCancelsEverythingAndRecordsWhatWasLost() {
        _ = fix(36)
        XCTAssertEqual(e.end(), [.stop])
        XCTAssertTrue(e.events.contains(.missed("a"))); XCTAssertTrue(e.events.contains(.missed("b")))
        XCTAssertEqual(fix(37, 10), []); XCTAssertEqual(e.storyFinished("a", now: t0), []); XCTAssertEqual(e.practice("far", now: t0), [])
        XCTAssertEqual(e.end(), [])
    }
    func testAFailedStoryIsRecordedAndTheNextOnePlays() {
        _ = fix(36)
        XCTAssertEqual(e.storyFailed("a", now: t0), [.start(b)]); XCTAssertTrue(e.events.contains(.failed("a")))
    }
    func testANewTripStartsClean() { _ = fix(36); _ = e.end(); e.begin(); XCTAssertEqual(fix(36), [.start(a)]) }

    func testBundleHasEveryStoryAndRecording() throws {
        let stops = try JSONDecoder().decode([Stop].self, from: Data(contentsOf: XCTUnwrap(Bundle.main.url(forResource: "stops", withExtension: "json"))))
        XCTAssertEqual(stops.count, 14)
        for s in stops { let u = try XCTUnwrap(Bundle.main.url(forResource: s.id + "-full", withExtension: "mp3"), s.id); XCTAssertGreaterThan(try AVAudioPlayer(contentsOf: u).duration, 10, s.id) }
    }
    func testOnlyWhileUsingPermissionAndBothBackgroundModes() {
        let i = Bundle.main.infoDictionary ?? [:]
        XCTAssertNotNil(i["NSLocationWhenInUseUsageDescription"]); XCTAssertNil(i["NSLocationAlwaysAndWhenInUseUsageDescription"]); XCTAssertNil(i["NSMicrophoneUsageDescription"])
        XCTAssertEqual(Set(i["UIBackgroundModes"] as? [String] ?? []), ["audio", "location"])
    }
    func testIOSAcceptsEachSoundSetup() throws { for s in AudioSetup.allCases { try s.apply(to: .sharedInstance()) } }
}
