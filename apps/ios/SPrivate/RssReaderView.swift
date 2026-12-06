import SwiftUI

struct RssReaderView: View {
    private let interpretSavedSearch: RssSavedFilter.Interpreter
    private let suggestArticle: RssArticleIntelligence.Suggest
    private let showArticles: (() -> Void)?

    @Environment(RssReaderModel.self) private var rss
    @EnvironmentObject private var navigation: AppNavigationModel
    @Environment(\.openURL) private var openURL
    @Environment(\.scenePhase) private var scenePhase
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Namespace private var headerGlass
    @State private var toolbarWidth: CGFloat = 0
    @State private var showingSubscribe = false
    @State private var wasBackgrounded = false
    @Binding private var showingSettings: Bool
    @State private var list: RssList
    @AppStorage("rss-sort-unread") private var unreadSort = RssSort.newest
    @AppStorage("rss-sort-saved") private var savedSort = RssSort.newest
    @State private var showingSearch = false
    @State private var feedID = ""
    @State private var unreadQuery = ""
    @State private var acceptedIDs: Set<String> = []
    @State private var initialized = false
    @State private var readAll: (entries: [RssEntry], identityID: UUID)?
    @State private var presentationIdentity = UUID()
    @State private var presentation = RssPresentation()
    @State private var acceptanceVersion = 0
    @State private var displayedKey: PresentationKey?
    @State private var savedFilter = RssSavedFilter()
    @State private var showingSavedAI = false
    @State private var savedAIRequest: SavedRssNavigationRequest?
    @State private var usedManualSearch = false
    @State private var articleSource: RssArticleSource?

    init(
        initialList: RssList = .unread,
        showingSettings: Binding<Bool>,
        interpretSavedSearch: @escaping RssSavedFilter.Interpreter = RssSavedIntelligence.interpret,
        suggestArticle: @escaping RssArticleIntelligence.Suggest = RssArticleIntelligence.suggest,
        showArticles: (() -> Void)? = nil
    ) {
        self.interpretSavedSearch = interpretSavedSearch
        self.suggestArticle = suggestArticle
        self.showArticles = showArticles
        _list = State(initialValue: initialList)
        _showingSettings = showingSettings
    }

    private struct PresentationKey: Hashable {
        let identity: UUID
        let revision: Int
        let unreadBaseline: Int
        let list: RssList
        let feedID: String
        let acceptance: Int
        let unreadQuery: String
        let savedFilter: RssSavedFilter
        let sort: RssSort
    }
    private var sort: RssSort { list == .unread ? unreadSort : savedSort }
    private var presentationKey: PresentationKey {
        .init(identity: rss.identityID, revision: rss.dataRevision, unreadBaseline: rss.unreadBaseline, list: list, feedID: feedID,
              acceptance: acceptanceVersion, unreadQuery: list == .unread ? RssSavedFilter.trim(unreadQuery) : "",
              savedFilter: list == .saved ? savedFilter : .init(), sort: sort)
    }

    private var presentationIsCurrent: Bool { displayedKey == presentationKey }
    private var hasUnreadQuery: Bool { !RssSavedFilter.trim(unreadQuery).isEmpty }
    private var hasSearchConditions: Bool {
        list == .unread ? hasUnreadQuery || !feedID.isEmpty : savedFilter.isActive
    }

    private var entries: [RssEntry] {
        guard presentationIdentity == rss.identityID, displayedKey?.list == list else { return [] }
        return presentation.entries
    }
    private var newCount: Int { presentation.newCount }

    var body: some View {
        NavigationStack {
            ScrollViewReader { proxy in
                List {
                    Color.clear.frame(height: 0)
                        .listRowInsets(EdgeInsets())
                        .listRowSeparator(.hidden)
                        .accessibilityHidden(true)
                        .id("rss-top")
                    if list == .saved && (savedAIRequest != nil || !savedFilter.alternatives.isEmpty || usedManualSearch) {
                        savedSearchFeedback.appContentRow()
                    }
                    if list == .unread && newCount > 0 {
                        showNewButton.appContentRow()
                    }
                    if showsEmptyState && (list == .saved || newCount == 0) {
                        readerEmptyState
                            .accessibilityIdentifier("rss-empty")
                            .appContentRow()
                    }
                    ForEach(entries) { entry in
                        if let label = presentation.feedHeadings[entry.id] {
                            Text(label)
                                .font(.subheadline.weight(.semibold))
                                .accessibilityAddTraits(.isHeader)
                                .appContentRow()
                        }
                        entryRow(entry).appContentRow()
                    }
                }
                .listStyle(.plain)
                .environment(\.defaultMinListRowHeight, 0)
                .accessibilityIdentifier("rss-reader")
                .refreshable { await rss.refresh(list) }
                .onScrollPhaseChange { _, phase in
                    if phase == .interacting { showingSearch = false }
                }
                .onGeometryChange(for: CGFloat.self, of: { $0.size.width }) { width in
                    toolbarWidth = max(0, width - 2 * AppLayout.inset)
                }
                .safeAreaInset(edge: .bottom, spacing: 0) {
                    if !rss.isOnline { RssStatusView() }
                }
                .scrollContentBackground(.hidden)
                .background(AppColors.background)
                .foregroundStyle(AppColors.foreground)
                .navigationTitle("")
                .navigationBarTitleDisplayMode(.inline)
                .minimizeNavigationWhenScrolling()
                .toolbar {
                    ToolbarItem(placement: .principal) {
                        readerToolbar
                    }
                    .sharedBackgroundVisibility(.hidden)
                }
                .navigationDestination(isPresented: $showingSettings) { SettingsView() }
                .sheet(isPresented: $showingSubscribe) { RssSubscribeView() }
                .sheet(item: $articleSource) { source in
                    CreateView(domain: .articles, rssSource: source, suggestArticle: suggestArticle)
                }
                .sheet(isPresented: $showingSavedAI) {
                    RssSavedSearchPrompt { query in
                        savedAIRequest = SavedRssNavigationRequest(query: query, readerIdentity: rss.identityID)
                    }
                }
                .confirmationDialog(
                    hasUnreadQuery ? String(localized: "検索結果の記事をすべて既読にしますか？")
                        : String(localized: "表示中の購読の記事をすべて既読にしますか？"),
                    isPresented: Binding(get: { readAll != nil }, set: { if !$0 { readAll = nil } }),
                    titleVisibility: .visible
                ) {
                    Button(String(localized: "すべて既読"), role: .destructive) {
                        let captured = readAll
                        readAll = nil
                        if let captured, captured.identityID == rss.identityID, rss.newUnreadEntries.isEmpty {
                            let sessionID = rss.sessionID
                            Task { await rss.markRead(captured.entries, sessionID: sessionID) }
                        }
                    }
                    .disabled(!rss.canMutate || !rss.newUnreadEntries.isEmpty)
                    .accessibilityIdentifier("rss-confirm-read-all")
                    Button(String(localized: "キャンセル"), role: .cancel) { readAll = nil }
                }
                .task(id: rss.scope) { await rss.synchronize() }
                .task(id: presentationKey) { await rebuild(presentationKey) }
                .onChange(of: rss.identityID) { _, _ in
                    readAll = nil
                    showingSearch = false
                    showingSubscribe = false
                    showingSavedAI = false
                    articleSource = nil
                    clearUnreadFilters()
                    clearSavedFilters()
                    initialized = false
                    acceptedIDs = []
                    presentation = RssPresentation()
                    proxy.scrollTo("rss-top", anchor: .top)
                }
                .onChange(of: list) { _, next in
                    showingSearch = false
                    if next != .saved {
                        showingSavedAI = false
                        savedAIRequest = nil
                    }
                    proxy.scrollTo("rss-top", anchor: .top)
                }
                .onChange(of: showingSettings) { _, presented in
                    if presented { showingSearch = false }
                }
                .onChange(of: savedFilter) { _, _ in
                    proxy.scrollTo("rss-top", anchor: .top)
                }
                .onChange(of: acceptanceVersion) { _, _ in proxy.scrollTo("rss-top", anchor: .top) }
                .onChange(of: feedID) { _, _ in
                    proxy.scrollTo("rss-top", anchor: .top)
                }
                .onChange(of: unreadQuery) { _, _ in
                    proxy.scrollTo("rss-top", anchor: .top)
                }
                .onChange(of: sort) { _, _ in proxy.scrollTo("rss-top", anchor: .top) }
                .onChange(of: rss.isOnline) { _, online in
                    if online && scenePhase == .active { Task { await rss.synchronize() } }
                }
                .onChange(of: scenePhase) { _, phase in
                    if phase == .background { wasBackgrounded = true }
                }
                .task(id: scenePhase) {
                    guard scenePhase == .active else { return }
                    if wasBackgrounded {
                        wasBackgrounded = false
                        await rss.synchronizeAfterForeground()
                    }
                    while !Task.isCancelled {
                        do { try await Task.sleep(for: .seconds(300)) } catch { return }
                        guard !Task.isCancelled else { return }
                        await rss.synchronize()
                    }
                }
            }
        }
        .onChange(of: navigation.savedRssRequest?.id, initial: true) { _, id in
            guard let request = navigation.savedRssRequest, request.id == id else { return }
            navigation.consumeSavedRssRequest(id: request.id)
            guard request.readerIdentity == rss.identityID else { return }
            showingSettings = false
            showingSavedAI = false
            list = .saved
            savedAIRequest = request
        }
        .task(id: savedAIRequest?.id) {
            guard let request = savedAIRequest else { return }
            await applySavedAISearch(request)
        }
        .onChange(of: navigation.isShowingRss) { _, isShowingRss in
            if !isShowingRss {
                showingSearch = false
                savedAIRequest = nil
                showingSavedAI = false
                articleSource = nil
            }
        }
    }

    private var showsEmptyState: Bool {
        presentationIsCurrent && entries.isEmpty && (rss.totalCount(for: list) != nil || !rss.isOnline) && rss.errorMessage == nil
    }

    private var readerToolbar: some View {
        // A separate toolbar view can stall accessibility updates when this stack pushes Settings.
        GlassEffectContainer(spacing: 0) {
            HStack(spacing: 0) {
                if !showingSearch {
                    readingControls
                        .glassEffect(.regular.interactive(), in: .capsule)
                        .transition(.opacity)
                    Spacer(minLength: AppLayout.tiny)
                    settingsButton
                        .glassEffect(.regular.interactive(), in: .capsule)
                        .glassEffectUnion(id: "rss-toolbar-actions", namespace: headerGlass)
                        .transition(.opacity)
                }
                ZStack(alignment: .trailing) {
                    if showingSearch {
                        HStack(spacing: 0) {
                            searchControls
                            searchToggle
                        }
                        .frame(width: toolbarWidth)
                        .transition(.opacity)
                    } else {
                        searchToggle.transition(.opacity)
                    }
                }
                .frame(width: showingSearch ? toolbarWidth : AppLayout.minimumTarget,
                       alignment: .trailing)
                .clipped()
                .glassEffect(.regular.interactive(), in: .capsule)
                .glassEffectUnion(id: "rss-toolbar-actions", namespace: headerGlass)
            }
            .frame(width: toolbarWidth, alignment: .trailing)
            .buttonStyle(.plain)
        }
        .animation(reduceMotion ? nil : .smooth(duration: 0.32), value: showingSearch)
    }

    private var readingControls: some View {
        HStack(spacing: 0) {
            if let showArticles {
                ReadingModeButton(destination: .articles, action: showArticles)
            }
            ContentStatusToggle(
                title: list.title,
                nextTitle: list == .unread ? String(localized: "保存済みに切り替え") : String(localized: "未読に切り替え"),
                symbol: list == .unread ? "eye.slash" : "eye",
                count: list == .saved && savedFilter.isActive ? entries.count : rss.totalCount(for: list)
            ) { list = list == .unread ? .saved : .unread }
            .padding(.horizontal, AppLayout.medium)
            .frame(minHeight: AppLayout.minimumTarget)
            .accessibilityIdentifier("rss-status-filter")

            if list == .unread {
                Button { readAll = (entries, presentationIdentity) } label: {
                    BusyLabel(isBusy: rss.pendingKeys.contains(where: { $0.hasPrefix("read-") })) {
                        Label("すべて既読", systemImage: "checkmark.circle")
                    }
                    .appTapTarget()
                }
                .accessibilityLabel(rss.pendingKeys.contains(where: { $0.hasPrefix("read-") }) ? String(localized: "すべて既読") + ", " + String(localized: "処理中") : String(localized: "すべて既読"))
                .disabled(!presentationIsCurrent || !rss.canMutate || !rss.isComplete || !rss.newUnreadEntries.isEmpty || entries.isEmpty || rss.pendingKeys.contains(where: { $0.hasPrefix("read-") }))
                .accessibilityIdentifier("rss-read-all")
            }
            sortMenu
        }
        .font(.body)
        .labelStyle(.iconOnly)
        .foregroundStyle(AppColors.primary)
    }

    private var sortMenu: some View {
        Menu {
            Picker("並び替え", selection: list == .unread ? $unreadSort : $savedSort) {
                ForEach(RssSort.options(for: list), id: \.self) { choice in
                    Text(choice.title).tag(choice)
                }
            }
        } label: {
            Label("並び替え", systemImage: "arrow.up.arrow.down").appTapTarget()
        }
        .accessibilityLabel(Text("並び替え"))
        .accessibilityValue(Text(sort.title))
        .accessibilityIdentifier("rss-sort")
    }

    private var settingsButton: some View {
        HStack(spacing: 0) {
            Button { showingSettings = true } label: {
                Label("設定", systemImage: "gearshape").appTapTarget()
            }
            .accessibilityIdentifier("settings-link")
        }
        .font(.body)
        .labelStyle(.iconOnly)
        .foregroundStyle(AppColors.primary)
    }

    private var searchToggle: some View {
        Button { showingSearch.toggle() } label: {
            Image(systemName: showingSearch ? "xmark" : (hasSearchConditions ? "magnifyingglass.circle.fill" : "magnifyingglass"))
                .font(.body)
                .foregroundStyle(AppColors.primary)
                .appTapTarget()
        }
        .accessibilityLabel(showingSearch ? Text("閉じる") : Text("検索"))
        .accessibilityValue(hasSearchConditions ? Text("絞り込み中") : Text(""))
        .accessibilityIdentifier("rss-search-toggle")
    }

    private var savedSearchFeedback: some View {
        VStack(alignment: .leading, spacing: AppLayout.small) {
            if savedAIRequest != nil {
                ProgressView("検索条件を解析中")
                    .accessibilityIdentifier("rss-saved-ai-progress")
            }
            if !savedFilter.alternatives.isEmpty {
                Text(String(format: String(localized: "AIの検索語: %@"), savedFilter.alternatives.joined(separator: " / ")))
                    .font(.caption)
                    .foregroundStyle(AppColors.mutedForeground)
                    .accessibilityIdentifier("rss-saved-ai-terms")
            }
            if usedManualSearch {
                Text("AIで条件を作成できなかったため、入力文でキーワード検索しました。")
                    .font(.caption)
                    .foregroundStyle(AppColors.mutedForeground)
                    .accessibilityIdentifier("rss-saved-ai-fallback")
            }
        }
    }

    @ViewBuilder
    private var searchControls: some View {
        if list == .unread {
            unreadSearchControls
        } else {
            RssSavedSearchControls(
                filter: $savedFilter,
                isInterpreting: savedAIRequest != nil,
                onEdit: cancelSavedAI,
                onClear: clearSavedFilters,
                onAI: { showingSavedAI = true }
            )
        }
    }

    private var unreadSearchControls: some View {
        let selection = subscriptionLabel(
            rss.displayFeeds.first(where: { $0.id == feedID })?.label ?? String(localized: "すべての購読"),
            count: feedID.isEmpty ? presentation.unreadCount : presentation.unreadCounts[feedID, default: 0]
        )
        let onClear: (() -> Void)? = feedID.isEmpty && unreadQuery.isEmpty ? nil : { clearUnreadFilters() }
        return ToolbarSearchBar(
            prompt: String(localized: "未読記事を検索"),
            query: $unreadQuery,
            searchID: "rss-unread-search",
            filterID: "rss-feed-filter",
            filterLabel: String(localized: "購読で絞り込み"),
            filterValue: selection,
            hasFilter: !feedID.isEmpty,
            clearID: "rss-unread-clear",
            onClear: onClear
        ) {
            unreadFeedOptions
        }
    }

    private var unreadFeedOptions: some View {
        let allFeeds = String(localized: "すべての購読")
        return Picker(allFeeds, selection: $feedID) {
            Text(subscriptionLabel(allFeeds, count: presentation.unreadCount)).tag("")
            ForEach(rss.displayFeeds) { feed in
                Text(subscriptionLabel(feed.label, count: presentation.unreadCounts[feed.id, default: 0])).tag(feed.id)
            }
        }
        .pickerStyle(.inline)
    }

    private var showNewButton: some View {
        Button(String(format: String(localized: "新着 %lld件を表示"), newCount)) {
            initialized = false
            acceptanceVersion += 1
        }
        .appTapTarget()
        .buttonStyle(.borderless)
        .disabled(!presentationIsCurrent)
        .accessibilityIdentifier("rss-show-new")
    }

    private func subscriptionLabel(_ title: String, count: Int) -> String {
        String(format: String(localized: "%@ (%lld)"), title, count)
    }

    @ViewBuilder
    private var readerEmptyState: some View {
        if list == .unread && hasUnreadQuery {
            AppEmptyState(title: String(localized: "条件に一致する記事はありません"), symbol: "magnifyingglass",
                          actionTitle: String(localized: "条件を解除"), action: clearUnreadFilters)
        } else if list == .unread && rss.snapshot.feeds.isEmpty {
            AppEmptyState(title: String(localized: "購読はありません"), symbol: "dot.radiowaves.left.and.right",
                          message: String(localized: "お気に入りのサイトを追加して、記事を読み始めましょう。"),
                          actionTitle: String(localized: "購読を追加"), action: { showingSubscribe = true })
        } else if list == .unread {
            AppEmptyState(title: String(localized: "未読記事はありません"), symbol: "checkmark.circle",
                          message: String(localized: "新しい記事が届くと、ここに表示されます。"))
        } else if rss.snapshot.saved.isEmpty {
            AppEmptyState(title: String(localized: "保存した記事はありません"), symbol: "star",
                          message: String(localized: "記事の星マークをタップすると、あとで読めるように保存できます。"))
        } else {
            AppEmptyState(title: String(localized: "条件に一致する記事はありません"), symbol: "magnifyingglass",
                          actionTitle: String(localized: "条件を解除"), action: clearSavedFilters)
        }
    }

    private func cancelSavedAI() {
        savedAIRequest = nil
        usedManualSearch = false
    }

    private func clearSavedFilters() {
        cancelSavedAI()
        savedFilter = RssSavedFilter()
    }

    private func clearUnreadFilters() {
        feedID = ""
        unreadQuery = ""
    }

    private func applySavedAISearch(_ request: SavedRssNavigationRequest) async {
        guard let result = try? await RssSavedFilter.resolve(request.query, interpret: interpretSavedSearch),
              !Task.isCancelled, savedAIRequest?.id == request.id, rss.identityID == request.readerIdentity,
              list == .saved, navigation.isShowingRss else { return }
        savedFilter = result.filter
        usedManualSearch = result.usedManualSearch
        savedAIRequest = nil
    }

    private func source(_ entry: RssEntry) -> String {
        entry.feedID.flatMap { presentation.sources[$0] } ?? entry.link?.host() ?? ""
    }

    private func entryRow(_ entry: RssEntry) -> some View {
        let identity = presentationIdentity
        let onMove: (() -> Void)? = list == .saved && entry.savedID != nil && entry.link != nil ? {
            guard presentationIsCurrent, rss.identityID == identity else { return }
            articleSource = RssArticleSource(entry: entry, reader: rss)
        } : nil
        return RssEntryRow(entry: entry, source: source(entry), canSave: presentationIsCurrent && rss.canSave(entry),
                           saving: rss.pendingKeys.contains("save:\(entry.url)"), onMove: onMove) {
            guard presentationIsCurrent, rss.identityID == identity, let url = entry.link else { return }
            openURL(url)
        } onSave: {
            guard presentationIsCurrent, rss.identityID == identity else { return }
            let sessionID = rss.sessionID
            Task { await rss.toggleSaved(entry, sessionID: sessionID) }
        }
    }

    private func rebuild(_ key: PresentationKey) async {
        let snapshot = rss.snapshot
        let newEntries = rss.newUnreadEntries
        let feeds = rss.displayFeeds
        let accepted = acceptedIDs
        let wasInitialized = initialized && !rss.isRecoveringUnread
            && presentationIdentity == key.identity && displayedKey?.unreadBaseline == key.unreadBaseline
        let complete = rss.isComplete
        // Capture value inputs on the UI actor, then build the full-list projection off it.
        let work = Task.detached(priority: .userInitiated) {
            var snapshot = snapshot
            if !newEntries.isEmpty {
                snapshot.unread = newEntries + snapshot.unread
                snapshot.feeds = feeds
            }
            let ids = wasInitialized ? accepted : Set(snapshot.unread.map(\.id))
            let value = RssPresentation(snapshot: snapshot, list: key.list, feedID: key.feedID,
                                        acceptedIDs: ids, initialized: true,
                                        unreadQuery: key.unreadQuery, savedFilter: key.savedFilter, sort: key.sort)
            return (value, ids)
        }
        let (value, ids) = await withTaskCancellationHandler { await work.value } onCancel: { work.cancel() }
        guard !Task.isCancelled, presentationKey == key else { return }
        presentationIdentity = key.identity
        displayedKey = key
        presentation = value
        acceptedIDs = ids
        if complete { initialized = true }
        if !feedID.isEmpty && !feeds.contains(where: { $0.id == feedID }) { feedID = "" }
    }
}

private struct RssEntryRow: View {
    let entry: RssEntry
    let source: String
    let canSave: Bool
    let saving: Bool
    let onMove: (() -> Void)?
    let onOpen: () -> Void
    let onSave: () -> Void

    var body: some View {
        HStack(alignment: .top, spacing: AppLayout.medium) {
            Button(action: onOpen) {
                HStack(alignment: .top, spacing: AppLayout.medium) {
                    if let value = entry.imageURL, let url = URL(string: value), url.scheme == "https" {
                        RssThumbnailView(url: url)
                    }
                    VStack(alignment: .leading, spacing: AppLayout.small) {
                        Text(entry.title).font(.headline).multilineTextAlignment(.leading)
                        ViewThatFits(in: .horizontal) {
                            HStack(spacing: AppLayout.small) { metadata }
                            VStack(alignment: .leading, spacing: AppLayout.tiny) { metadata }
                        }
                        .font(.caption)
                        .foregroundStyle(AppColors.mutedForeground)
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)
                }
                .frame(minHeight: AppLayout.minimumTarget, alignment: .top)
                .contentShape(Rectangle())
                .foregroundStyle(AppColors.foreground)
            }
            .buttonStyle(.plain)
            .disabled(entry.link == nil)
            .accessibilityIdentifier("rss-entry-\(entry.id)")
            VStack(spacing: AppLayout.tiny) {
                if let onMove {
                    Button(action: onMove) {
                        Label("記事に移動", systemImage: "arrow.right.square").labelStyle(.iconOnly)
                            .appTapTarget()
                    }
                    .buttonStyle(.borderless)
                    .disabled(saving)
                    .accessibilityIdentifier("rss-move-\(entry.id)")
                }
                Button(action: onSave) {
                    BusyLabel(isBusy: saving) {
                        Label(
                            entry.savedID == nil ? String(localized: "あとで読むに保存") : String(localized: "保存を解除"),
                            systemImage: entry.savedID == nil ? "star" : "star.fill"
                        )
                        .labelStyle(.iconOnly)
                    }
                    .appTapTarget()
                }
                .buttonStyle(.borderless)
                .accessibilityValue(saving ? String(localized: "処理中") : "")
                .disabled(!canSave)
                .accessibilityIdentifier("rss-save-\(entry.id)")
            }
        }
    }
    @ViewBuilder
    private var metadata: some View {
        Text(source)
        if let date = entry.publishedAt { Text(date, style: .date) }
    }

}

struct RssErrorAccessory: View {
    @Environment(RssReaderModel.self) private var rss

    var body: some View {
        if let error = rss.errorMessage {
            HStack(spacing: AppLayout.small) {
                Text(error)
                    .foregroundStyle(AppColors.destructive)
                    .accessibilityIdentifier("rss-error")
                Spacer(minLength: 0)
                Button {
                    Task { await rss.synchronize(manual: true) }
                } label: {
                    Text(String(localized: "再試行"))
                        .fixedSize(horizontal: true, vertical: false)
                        .appTapTarget()
                }
                .buttonStyle(.plain)
                .foregroundStyle(AppColors.primary)
                .disabled(!rss.canMutate || rss.isLoading)
                .accessibilityIdentifier("rss-retry")
            }
            .font(.caption)
            .padding(.horizontal, AppLayout.inset)
        }
    }
}

struct RssStatusView: View {
    @Environment(RssReaderModel.self) private var rss
    var body: some View {
        if !rss.isOnline || rss.errorMessage != nil {
            VStack(alignment: .leading, spacing: AppLayout.small) {
                if !rss.isOnline {
                    Label(String(localized: "オフラインです。保存した記事情報を表示しています"), systemImage: "wifi.slash")
                        .accessibilityIdentifier("rss-offline")
                }
                if let error = rss.errorMessage {
                    Text(error).foregroundStyle(AppColors.destructive).accessibilityIdentifier("rss-error")
                    Button(String(localized: "再試行")) { Task { await rss.synchronize(manual: true) } }
                        .foregroundStyle(AppColors.primary)
                        .appTapTarget()
                        .disabled(!rss.isOnline || rss.isLoading)
                }
            }
            .font(.caption)
            .foregroundStyle(AppColors.mutedForeground)
            .padding(AppLayout.medium)
            .background(.regularMaterial, in: RoundedRectangle(cornerRadius: AppLayout.medium))
            .accessibilityElement(children: .contain)
            .padding(.horizontal, AppLayout.inset)
            .padding(.bottom, AppLayout.small)
        }
    }
}
