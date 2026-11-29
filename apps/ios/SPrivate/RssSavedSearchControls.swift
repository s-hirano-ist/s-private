import SwiftUI

struct RssSavedSearchControls: View {
    @Binding var filter: RssSavedFilter
    let isInterpreting: Bool
    let onEdit: () -> Void
    let onClear: () -> Void
    let onAI: () -> Void

    var body: some View {
        ToolbarSearchBar(
            prompt: String(localized: "保存済み記事を検索"),
            query: Binding(
                get: { filter.query },
                set: {
                    onEdit()
                    filter.query = $0
                    filter.alternatives = []
                }
            ),
            searchID: "rss-saved-search",
            filterID: "rss-saved-topic",
            filterLabel: String(localized: "カテゴリで絞り込む"),
            filterValue: filter.topic?.title ?? String(localized: "すべてのカテゴリ"),
            hasFilter: filter.topic != nil || !filter.alternatives.isEmpty,
            clearID: "rss-saved-clear",
            onClear: filter.isActive || isInterpreting ? onClear : nil
        ) {
            Section {
                Picker("カテゴリで絞り込む", selection: Binding(
                    get: { filter.topic },
                    set: { onEdit(); filter.topic = $0 }
                )) {
                    Text("すべてのカテゴリ").tag(nil as RssSavedTopic?)
                    ForEach(RssSavedTopic.allCases, id: \.self) { topic in
                        Text(topic.title).tag(Optional(topic))
                    }
                }
                .pickerStyle(.inline)
            }

            Button("AIで絞り込む", systemImage: "sparkles", action: onAI)
                .accessibilityIdentifier("rss-saved-ai")
        }
    }
}

struct RssSavedSearchPrompt: View {
    let onSubmit: (String) -> Void

    @Environment(\.dismiss) private var dismiss
    @State private var query = ""
    @FocusState private var focused: Bool

    var body: some View {
        NavigationStack {
            Form {
                TextField("例：SwiftUIの記事を探して", text: $query, axis: .vertical)
                    .accessibilityLabel("RSSの検索内容")
                    .accessibilityIdentifier("rss-saved-ai-query")
                    .lineLimit(2...5)
                    .focused($focused)
                    .onChange(of: query) { _, value in
                        if value.count > 300 { query = String(value.prefix(300)) }
                    }
            }
            .navigationTitle("AIで絞り込む")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("キャンセル") { dismiss() }
                }
                ToolbarItem(placement: .confirmationAction) {
                    Button("検索") {
                        onSubmit(query)
                        dismiss()
                    }
                    .disabled(RssSavedFilter.trim(query).isEmpty)
                    .accessibilityIdentifier("rss-saved-ai-submit")
                }
            }
            .task { focused = true }
        }
    }
}
