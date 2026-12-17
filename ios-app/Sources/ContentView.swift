import SwiftUI
import UIKit

struct ContentView: View {
    @EnvironmentObject var manager: DownloadManager
    @Environment(\.scenePhase) var scenePhase

    var body: some View {
        TabView(selection: $manager.selectedTab) {
            HomeTabView()
                .tabItem {
                    Label(manager.isRtl ? "تحميل" : "Download", systemImage: "arrow.down.circle.fill")
                }
                .tag(0)

            DownloadsTabView()
                .tabItem {
                    Label(manager.isRtl ? "التحميلات" : "Downloads", systemImage: "folder.fill")
                }
                .tag(1)

            SettingsTabView()
                .tabItem {
                    Label(manager.isRtl ? "الإعدادات" : "Settings", systemImage: "gearshape.fill")
                }
                .tag(2)
        }
        .tint(Color(red: 0.055, green: 0.647, blue: 0.914))
        .preferredColorScheme(manager.darkMode ? .dark : .light)
        .environment(\.layoutDirection, manager.isRtl ? .rightToLeft : .leftToRight)
        .onChange(of: scenePhase) { phase in
            if phase == .active {
                manager.checkClipboard()
            }
        }
        .onAppear {
            manager.checkClipboard()
        }
    }
}

private struct HomeTabView: View {
    @EnvironmentObject var manager: DownloadManager

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    // Auto-Detected Clipboard Video Banner
                    if let clip = manager.clipboardCandidate {
                        VStack(alignment: .leading, spacing: 8) {
                            HStack {
                                Image(systemName: "doc.on.clipboard.fill").foregroundColor(.cyan)
                                Text(manager.isRtl ? "تم اكتشاف رابط فيديو منسوخ!" : "Copied Video Link Detected!")
                                    .font(.headline)
                                Spacer()
                                Button { manager.dismissClipboard() } label: {
                                    Image(systemName: "xmark.circle.fill").foregroundColor(.secondary)
                                }
                            }
                            Text(clip).font(.caption).foregroundColor(.secondary).lineLimit(2)
                            Button {
                                manager.acceptClipboard()
                            } label: {
                                Label(manager.isRtl ? "جلب وتحميل الفيديو" : "Fetch & Download", systemImage: "sparkles")
                                    .frame(maxWidth: .infinity)
                            }
                            .buttonStyle(.borderedProminent)
                        }
                        .padding()
                        .background(RoundedRectangle(cornerRadius: 16).fill(Color.cyan.opacity(0.14)))
                        .overlay(RoundedRectangle(cornerRadius: 16).stroke(Color.cyan.opacity(0.5), lineWidth: 1))
                    }

                    // URL Input Card
                    VStack(alignment: .leading, spacing: 12) {
                        Text(manager.isRtl ? "الصق رابط أي فيديو من السوشيال ميديا:" : "Paste any social media video URL:")
                            .font(.subheadline).bold()

                        TextField("https://www.tiktok.com/... / youtube / instagram", text: $manager.urlInput)
                            .textFieldStyle(.roundedBorder)
                            .keyboardType(.URL)
                            .autocorrectionDisabled()
                            .textInputAutocapitalization(.never)

                        HStack(spacing: 10) {
                            Button {
                                if let str = UIPasteboard.general.string {
                                    manager.urlInput = UrlHelper.extractUrl(from: str) ?? str
                                    Task { await manager.inspectVideo() }
                                }
                            } label: {
                                Label(manager.isRtl ? "لصق" : "Paste", systemImage: "doc.on.clipboard")
                                    .frame(maxWidth: .infinity)
                            }
                            .buttonStyle(.bordered)

                            Button {
                                Task { await manager.inspectVideo() }
                            } label: {
                                if manager.isInspecting {
                                    ProgressView().frame(maxWidth: .infinity)
                                } else {
                                    Label(manager.isRtl ? "جلب الجودات" : "Fetch Video", systemImage: "magnifyingglass")
                                        .frame(maxWidth: .infinity)
                                }
                            }
                            .buttonStyle(.borderedProminent)
                        }

                        if let msg = manager.statusMessage {
                            Text(msg).font(.caption).foregroundColor(.orange)
                        }
                    }
                    .padding()
                    .background(RoundedRectangle(cornerRadius: 16).fill(Color(.secondarySystemBackground)))

                    // Preview & Quality Picker
                    if let meta = manager.preview {
                        VStack(alignment: .leading, spacing: 12) {
                            HStack(spacing: 12) {
                                if let thumb = URL(string: meta.thumbnailUrl), !meta.thumbnailUrl.isEmpty {
                                    AsyncImage(url: thumb) { img in
                                        img.resizable().scaledToFill()
                                    } placeholder: {
                                        Color.black
                                    }
                                    .frame(width: 108, height: 66)
                                    .clipShape(RoundedRectangle(cornerRadius: 10))
                                }

                                VStack(alignment: .leading, spacing: 4) {
                                    Text(meta.title).font(.headline).lineLimit(2)
                                    Text(meta.platform)
                                        .font(.caption).bold()
                                        .padding(.horizontal, 8).padding(.vertical, 3)
                                        .background(Capsule().fill(Color.cyan.opacity(0.2)))
                                        .foregroundColor(.cyan)
                                }
                            }

                            if !meta.isDirectFile {
                                Text(manager.isRtl ? "اختر الجودة:" : "Choose Quality:")
                                    .font(.subheadline).bold()

                                ForEach(QualityOption.presets) { q in
                                    Button {
                                        manager.selectedQualityId = q.id
                                    } label: {
                                        HStack {
                                            Image(systemName: manager.selectedQualityId == q.id ? "checkmark.circle.fill" : "circle")
                                                .foregroundColor(.cyan)
                                            Text(manager.isRtl ? q.labelAr : q.labelEn)
                                                .foregroundColor(.primary)
                                            Spacer()
                                            Text(q.badge)
                                                .font(.caption2).bold()
                                                .padding(.horizontal, 7).padding(.vertical, 3)
                                                .background(RoundedRectangle(cornerRadius: 6).fill(q.audioOnly ? Color.orange.opacity(0.2) : Color.cyan.opacity(0.2)))
                                                .foregroundColor(q.audioOnly ? .orange : .cyan)
                                        }
                                        .padding(10)
                                        .background(RoundedRectangle(cornerRadius: 10).fill(Color(.tertiarySystemBackground)))
                                    }
                                }
                            }

                            Button {
                                Task { await manager.startDownload() }
                            } label: {
                                Label(manager.isRtl ? "تحميل وحفظ في الصور" : "Download & Save to Photos", systemImage: "arrow.down.circle.fill")
                                    .font(.headline)
                                    .frame(maxWidth: .infinity)
                                    .padding(.vertical, 6)
                            }
                            .buttonStyle(.borderedProminent)
                            .tint(.green)
                        }
                        .padding()
                        .background(RoundedRectangle(cornerRadius: 16).fill(Color(.secondarySystemBackground)))
                    }
                }
                .padding()
            }
            .navigationTitle("ASI Downloader")
            .toolbar {
                ToolbarItem(placement: .topBarTrailing) {
                    Button(manager.isRtl ? "EN" : "عربي") {
                        manager.language = manager.isRtl ? "en" : "ar"
                    }
                }
            }
        }
    }
}

private struct DownloadsTabView: View {
    @EnvironmentObject var manager: DownloadManager

    var body: some View {
        NavigationStack {
            Group {
                if manager.records.isEmpty {
                    VStack(spacing: 10) {
                        Image(systemName: "arrow.down.doc").font(.system(size: 48)).foregroundColor(.secondary)
                        Text(manager.isRtl ? "لا توجد تحميلات بعد" : "No Downloads Yet").font(.headline)
                    }
                } else {
                    List {
                        ForEach(manager.records) { rec in
                            VStack(alignment: .leading, spacing: 8) {
                                Text(rec.title).font(.headline).lineLimit(2)
                                HStack {
                                    Text("\(rec.platform) • \(rec.qualityBadge)").font(.caption).foregroundColor(.secondary)
                                    Spacer()
                                    statusPill(rec)
                                }
                                if rec.status == .downloading || rec.status == .savingToPhotos {
                                    ProgressView(value: rec.progress)
                                }
                                if let err = rec.errorMessage {
                                    Text(err).font(.caption2).foregroundColor(.red)
                                }
                                if rec.status == .completed, let fileUrl = manager.localFileUrl(for: rec) {
                                    ShareLink(item: fileUrl) {
                                        Label(manager.isRtl ? "مشاركة / حفظ في الملفات" : "Share / Open File", systemImage: "square.and.arrow.up")
                                            .font(.caption).bold()
                                    }
                                }
                            }
                            .padding(.vertical, 4)
                        }
                        .onDelete { idxSet in
                            for idx in idxSet { manager.deleteRecord(manager.records[idx]) }
                        }
                    }
                }
            }
            .navigationTitle(manager.isRtl ? "التحميلات" : "Downloads")
        }
    }

    @ViewBuilder
    private func statusPill(_ rec: DownloadRecord) -> some View {
        switch rec.status {
        case .downloading:
            Text(manager.isRtl ? "جاري التحميل..." : "Downloading...").font(.caption).foregroundColor(.cyan)
        case .savingToPhotos:
            Text(manager.isRtl ? "جاري الحفظ..." : "Saving...").font(.caption).foregroundColor(.orange)
        case .completed:
            Text(rec.savedToPhotos
                 ? (manager.isRtl ? "✓ محفوظ بالصور" : "✓ Saved to Photos")
                 : (manager.isRtl ? "✓ مكتمل" : "✓ Completed"))
            .font(.caption).bold().foregroundColor(.green)
        case .failed:
            Text(manager.isRtl ? "فشل" : "Failed").font(.caption).foregroundColor(.red)
        }
    }
}

private struct SettingsTabView: View {
    @EnvironmentObject var manager: DownloadManager

    var body: some View {
        NavigationStack {
            Form {
                Section(manager.isRtl ? "المظهر واللغة" : "Appearance & Language") {
                    Picker(manager.isRtl ? "اللغة" : "Language", selection: $manager.language) {
                        Text("العربية").tag("ar")
                        Text("English").tag("en")
                    }
                    Toggle(manager.isRtl ? "الوضع الداكن" : "Dark Mode", isOn: $manager.darkMode)
                    Toggle(manager.isRtl ? "حفظ الفيديوهات تلقائياً في ألبوم الصور" : "Auto-save videos to Photos Gallery", isOn: $manager.autoSaveToPhotos)
                }

                Section(manager.isRtl ? "خادم استخراج الفيديوهات" : "Social Media Extraction API") {
                    TextField("https://your-asi-backend.onrender.com", text: $manager.apiEndpoint)
                        .keyboardType(.URL)
                        .autocorrectionDisabled()
                        .textInputAutocapitalization(.never)
                    Picker(manager.isRtl ? "نوع الخادم" : "Engine Mode", selection: $manager.apiMode) {
                        Text("ASI yt-dlp Backend").tag("asi-ytdlp")
                        Text("Cobalt API").tag("cobalt")
                    }
                }
            }
            .navigationTitle(manager.isRtl ? "الإعدادات" : "Settings")
        }
    }
}
