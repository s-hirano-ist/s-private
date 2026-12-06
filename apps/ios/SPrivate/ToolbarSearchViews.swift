import SwiftUI
import UIKit

struct ReadingModeButton: View {
    let destination: ReadingMode
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Image(systemName: destination == .rss ? "dot.radiowaves.left.and.right" : MobileDomain.articles.symbol)
                .appTapTarget()
        }
        .accessibilityLabel(destination == .rss ? Text("RSSに切り替え") : Text("記事に切り替え"))
        .accessibilityIdentifier("reading-mode-toggle")
    }
}

struct ExpandableSearchToolbar<Leading: View, Actions: View, Search: View>: View {
    let width: CGFloat
    let showingSearch: Bool
    let hasSearchConditions: Bool
    let searchToggleID: String
    let onSearchToggle: () -> Void
    @ViewBuilder let leading: () -> Leading
    @ViewBuilder let actions: () -> Actions
    @ViewBuilder let search: () -> Search

    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Namespace private var headerGlass

    var body: some View {
        GlassEffectContainer(spacing: 0) {
            HStack(spacing: 0) {
                if !showingSearch {
                    leading()
                        .glassEffect(.regular.interactive(), in: .capsule)
                        .transition(.opacity)
                    Spacer(minLength: AppLayout.tiny)
                    actions()
                        .glassEffect(.regular.interactive(), in: .capsule)
                        .glassEffectUnion(id: "toolbar-actions", namespace: headerGlass)
                        .transition(.opacity)
                }
                ZStack(alignment: .trailing) {
                    if showingSearch {
                        HStack(spacing: 0) {
                            search()
                            searchToggle
                        }
                        .frame(width: width)
                        .transition(.opacity)
                    } else {
                        searchToggle.transition(.opacity)
                    }
                }
                .frame(width: showingSearch ? width : AppLayout.minimumTarget,
                       alignment: .trailing)
                .clipped()
                .glassEffect(.regular.interactive(), in: .capsule)
                .glassEffectUnion(id: "toolbar-actions", namespace: headerGlass)
            }
            .frame(width: width, alignment: .trailing)
            .buttonStyle(.plain)
            .font(.body)
            .foregroundStyle(AppColors.primary)
        }
        .animation(reduceMotion ? nil : .smooth(duration: 0.32), value: showingSearch)
    }

    private var searchToggle: some View {
        Button(action: onSearchToggle) {
            Image(systemName: showingSearch ? "xmark" : (hasSearchConditions ? "magnifyingglass.circle.fill" : "magnifyingglass"))
                .appTapTarget()
        }
        .accessibilityLabel(showingSearch ? Text("閉じる") : Text("検索"))
        .accessibilityValue(hasSearchConditions ? Text("絞り込み中") : Text(""))
        .accessibilityIdentifier(searchToggleID)
    }
}

struct ToolbarSearchBar<Filters: View>: View {
    let prompt: String
    @Binding var query: String
    let searchID: String
    let filterID: String
    let filterLabel: String
    let filterValue: String
    let hasFilter: Bool
    let clearID: String
    var onClear: (() -> Void)?
    @ViewBuilder let filters: () -> Filters

    @Environment(\.dynamicTypeSize) private var dynamicType

    var body: some View {
        HStack(spacing: 0) {
            Image(systemName: "magnifyingglass")
                .font(.subheadline)
                .foregroundStyle(AppColors.mutedForeground)
                .padding(.leading, AppLayout.medium)
                .padding(.trailing, AppLayout.small)
                .accessibilityHidden(true)
            ToolbarSearchField(
                query: $query,
                placeholder: dynamicType.isAccessibilitySize ? String(localized: "検索") : prompt,
                label: prompt,
                identifier: searchID
            )
            .frame(minHeight: AppLayout.minimumTarget)

            if let onClear {
                Button(action: onClear) {
                    Image(systemName: "xmark.circle.fill")
                        .foregroundStyle(AppColors.mutedForeground)
                        .appTapTarget()
                }
                .buttonStyle(.plain)
                .accessibilityLabel(Text("絞り込みを解除"))
                .accessibilityIdentifier(clearID)
            }

            Menu(content: filters) {
                Image(systemName: hasFilter ? "line.3.horizontal.decrease.circle.fill" : "line.3.horizontal.decrease.circle")
                    .font(.body)
                    .foregroundStyle(hasFilter ? AppColors.primary : AppColors.mutedForeground)
                    .appTapTarget()
            }
            .menuStyle(.button)
            .buttonStyle(.plain)
            .menuIndicator(.hidden)
            .accessibilityLabel(filterLabel)
            .accessibilityValue(filterValue)
            .accessibilityIdentifier(filterID)
        }
        .frame(maxWidth: .infinity)
    }
}

private struct ToolbarSearchField: UIViewRepresentable {
    @Binding var query: String
    let placeholder: String
    let label: String
    let identifier: String

    func makeUIView(context: Context) -> UITextField {
        let field = ToolbarTextField()
        field.font = .preferredFont(forTextStyle: .body)
        field.adjustsFontForContentSizeCategory = true
        field.returnKeyType = .search
        field.autocorrectionType = .no
        field.autocapitalizationType = .none
        field.setContentCompressionResistancePriority(.defaultLow, for: .horizontal)
        field.setContentHuggingPriority(.defaultLow, for: .horizontal)
        field.accessibilityLabel = label
        field.accessibilityIdentifier = identifier
        field.delegate = context.coordinator
        field.addTarget(context.coordinator, action: #selector(Coordinator.queryChanged(_:)), for: .editingChanged)
        return field
    }

    func updateUIView(_ field: UITextField, context: Context) {
        context.coordinator.query = $query
        if field.markedTextRange == nil, field.text != query { field.text = query }
        if field.attributedPlaceholder?.string != placeholder {
            field.attributedPlaceholder = NSAttributedString(
                string: placeholder, attributes: [.foregroundColor: UIColor(AppColors.mutedForeground)]
            )
        }
    }

    func makeCoordinator() -> Coordinator { Coordinator(query: $query) }

    private final class ToolbarTextField: UITextField {
        private var requestedFocus = false

        override func didMoveToWindow() {
            super.didMoveToWindow()
            guard window != nil, !requestedFocus else { return }
            // SwiftUI's toolbar uses a separate host from the list's focus system.
            DispatchQueue.main.async { [weak self] in
                guard let self, window != nil, !requestedFocus else { return }
                requestedFocus = becomeFirstResponder()
            }
        }
    }

    final class Coordinator: NSObject, UITextFieldDelegate {
        var query: Binding<String>

        init(query: Binding<String>) { self.query = query }

        @objc func queryChanged(_ field: UITextField) { query.wrappedValue = field.text ?? "" }

        func textFieldShouldReturn(_ textField: UITextField) -> Bool {
            textField.resignFirstResponder()
            return false
        }
    }
}
