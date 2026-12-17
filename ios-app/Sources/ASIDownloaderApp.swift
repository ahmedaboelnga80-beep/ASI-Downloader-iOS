import SwiftUI

@main
struct ASIDownloaderApp: App {
    @StateObject private var manager = DownloadManager()

    var body: some Scene {
        WindowGroup {
            ContentView()
                .environmentObject(manager)
                .onOpenURL { incoming in
                    // Handles links from Share Extension: asidl://download?url=<encoded>
                    if let comps = URLComponents(url: incoming, resolvingAgainstBaseURL: false),
                       let urlParam = comps.queryItems?.first(where: { $0.name == "url" })?.value {
                        manager.receiveExternalUrl(urlParam)
                    }
                }
        }
    }
}
