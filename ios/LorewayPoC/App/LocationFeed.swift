import CoreLocation

/// Location for one active trip only. "While Using" permission is enough: the trip starts on screen, iOS shows its location
/// indicator, and Stop ends everything. Readings are handed on and forgotten.
@MainActor final class LocationFeed: NSObject, CLLocationManagerDelegate {
    var onFix: (Fix) -> Void = { _ in }, onDenied: () -> Void = {}, note: (String) -> Void = { _ in }
    private let manager = CLLocationManager()
    private var keepAlive: CLBackgroundActivitySession?, running = false

    override init() { super.init(); manager.delegate = self }

    func start() {
        running = true
        switch manager.authorizationStatus {
        case .notDetermined: manager.requestWhenInUseAuthorization()      // asked only by the Start tap
        case .denied, .restricted: refuse()
        default: run()
        }
    }
    func stop() {
        running = false
        manager.stopUpdatingLocation(); manager.allowsBackgroundLocationUpdates = false
        keepAlive?.invalidate(); keepAlive = nil
    }
    private func run() {
        guard running, keepAlive == nil else { return }
        keepAlive = CLBackgroundActivitySession()
        manager.activityType = .automotiveNavigation
        manager.desiredAccuracy = kCLLocationAccuracyNearestTenMeters
        manager.distanceFilter = 25
        manager.pausesLocationUpdatesAutomatically = false
        manager.allowsBackgroundLocationUpdates = true
        manager.showsBackgroundLocationIndicator = true
        manager.startUpdatingLocation()
        note(manager.accuracyAuthorization == .fullAccuracy ? "location on" : "location on, approximate only")
    }
    private func refuse() { note("location refused"); stop(); onDenied() }

    nonisolated func locationManagerDidChangeAuthorization(_ m: CLLocationManager) {
        MainActor.assumeIsolated {
            guard running else { return }
            switch manager.authorizationStatus {
            case .authorizedWhenInUse, .authorizedAlways: run()
            case .denied, .restricted: refuse()
            default: break
            }
        }
    }
    nonisolated func locationManager(_ m: CLLocationManager, didUpdateLocations found: [CLLocation]) {
        MainActor.assumeIsolated {
            guard running else { return }
            for l in found { onFix(Fix(lat: l.coordinate.latitude, lon: l.coordinate.longitude, accuracy: l.horizontalAccuracy, time: l.timestamp)) }
        }
    }
    nonisolated func locationManager(_ m: CLLocationManager, didFailWithError e: Error) {
        MainActor.assumeIsolated { note("location error \((e as NSError).code)") }
    }
}
