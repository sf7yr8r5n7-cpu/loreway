import SwiftUI

@main struct PoCApp: App {
    @StateObject private var trip = Trip()
    var body: some Scene {
        WindowGroup {
            ContentView(trip: trip).onAppear {
                #if DEBUG
                // Used only by the automated simulator run: -autostart A
                let a = ProcessInfo.processInfo.arguments
                if let i = a.firstIndex(of: "-autostart"), i + 1 < a.count, let s = AudioSetup(rawValue: a[i + 1]), !trip.engine.active { trip.setup = s; trip.start() }
                #endif
            }
        }
    }
}

struct ContentView: View {
    @ObservedObject var trip: Trip
    var body: some View { if trip.engine.active { Riding(trip: trip) } else { Setup(trip: trip) } }
}

/// Before the trip, while parked.
struct Setup: View {
    @ObservedObject var trip: Trip
    var body: some View {
        NavigationStack {
            List {
                Section {
                    Text("Test build. Set up while parked. A passenger runs this app; the driver never touches it. It doesn't give directions.")
                    if trip.denied { Text("Location is off for this app. Allow it in Settings › Privacy & Security › Location Services, then start again.").foregroundStyle(.red) }
                }
                Section("Sound setup to test") {
                    Picker("Setup", selection: $trip.setup) { ForEach(AudioSetup.allCases) { Text($0.rawValue).tag($0) } }.pickerStyle(.segmented)
                    Text(trip.setup.summary).font(.footnote)
                }
                Section {
                    Button("Start trip") { trip.start() }.font(.title2.bold()).frame(maxWidth: .infinity, minHeight: 56)
                } footer: { Text("Your location is used only until you tap Stop. It stays on this phone and isn't saved.") }
                if !trip.log.isEmpty { Section("Last run (gone when the app closes)") { LogList(lines: trip.log) } }
            }
            .navigationTitle("Loreway 395 test")
        }
    }
}

/// During the trip: large controls and one status line. No photos, story text or trivia.
struct Riding: View {
    @ObservedObject var trip: Trip
    @State private var showTools = false
    private var status: String {
        let e = trip.engine
        if e.held { return "Paused" }
        if e.interrupted { return "Waiting for other sound" }
        return e.current.map { "Playing: \($0.title)" } ?? "Listening for the next story"
    }
    var body: some View {
        VStack(spacing: 20) {
            Label("Location on for this trip", systemImage: "location.fill").font(.headline).foregroundStyle(.blue)
            Text(status).font(.title.bold()).multilineTextAlignment(.center)
            Button(trip.engine.held ? "Continue" : "Pause") { trip.pauseOrContinue() }.buttonStyle(.bordered).controlSize(.extraLarge).font(.title)
            Button("Stop trip", role: .destructive) { trip.stop() }.buttonStyle(.borderedProminent).controlSize(.extraLarge).font(.title)
            DisclosureGroup("Parked tests and log", isExpanded: $showTools) {
                Button("Practice story in 30 seconds") { trip.practiceSoon(after: 30) }.frame(minHeight: 44)
                List { LogList(lines: trip.log) }.listStyle(.plain)
            }
            Spacer()
        }.padding()
    }
}

struct LogList: View {
    let lines: [Trip.Line]
    var body: some View { ForEach(lines.reversed()) { l in Text("\(l.at.formatted(date: .omitted, time: .standard))  \(l.text)").font(.caption.monospaced()) } }
}
