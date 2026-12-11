import XCTest

final class RssUITests: XCTestCase {
    override func setUpWithError() throws { continueAfterFailure = false }

    @MainActor
    private func launch(offline: Bool = false, language: String = "ja", delayed: Bool = false, controlledPages: Bool = false, infiniteScroll: Bool = false, savedSearch: Bool = false, searchShortcut: Bool = false, extraArguments: [String] = []) -> XCUIApplication {
        let app = XCUIApplication()
        app.launchArguments = [
            "-ui-testing-authenticated", "-ui-testing-list-fixtures", "-ui-testing-rss-fixtures", "-AppleLanguages",
            "(\(language))",
        ]
        if infiniteScroll { app.launchArguments.append("-ui-testing-rss-infinite-scroll") }
        if delayed { app.launchArguments.append("-ui-testing-rss-delayed") }
        if controlledPages { app.launchArguments.append("-ui-testing-rss-controlled-pages") }
        if offline { app.launchArguments.append("-ui-testing-rss-offline") }
        if savedSearch { app.launchArguments.append("-ui-testing-rss-saved-search") }
        if searchShortcut { app.launchArguments.append("-ui-testing-rss-search-shortcut") }
        app.launchArguments += extraArguments
        app.launch()
        if delayed {
            // The seeded cache has one article; the server's two additions are
            // intentionally hidden until the reader accepts the new arrivals.
            let showNew = app.buttons["rss-show-new"]
            XCTAssertTrue(showNew.waitForExistence(timeout: 10))
            XCTAssertTrue(app.buttons["rss-read-all"].wait(for: \.isEnabled, toEqual: true, timeout: 10))
            showNew.tap()
            XCTAssertTrue(app.buttons["rss-entry-fixture-third"].waitForExistence(timeout: 5))
        }
        return app
    }

    @MainActor
    func testSortPreferencesAreIndependentAndRestoredOffline() {
        let app = launch(offline: true, language: "en")
        let sort = app.buttons["rss-sort"]
        let toggle = app.buttons["rss-status-filter"]
        XCTAssertTrue(sort.waitForExistence(timeout: 5))
        sort.tap()
        app.buttons["By subscription · Oldest first"].tap()
        XCTAssertTrue(app.staticTexts["News / Example Feed"].waitForExistence(timeout: 5))

        toggle.tap()
        XCTAssertEqual(sort.value as? String, "Newest first")
        sort.tap()
        app.buttons["Oldest first"].tap()

        app.terminate()
        app.launch()
        XCTAssertTrue(sort.waitForExistence(timeout: 5))
        XCTAssertEqual(sort.value as? String, "By subscription · Oldest first")
        sort.tap()
        app.buttons["Newest first"].tap()
        toggle.tap()
        XCTAssertEqual(sort.value as? String, "Oldest first")
        sort.tap()
        app.buttons["Newest first"].tap()
    }

    @MainActor
    private func openSavedArticleMove(_ app: XCUIApplication) {
        let toggle = app.buttons["rss-status-filter"]
        XCTAssertTrue(toggle.waitForExistence(timeout: 5))
        toggle.tap()
        let move = app.buttons["rss-move-fixture-saved"]
        XCTAssertTrue(move.waitForExistence(timeout: 5))
        move.tap()
        XCTAssertTrue(app.textFields["create-title-field"].waitForExistence(timeout: 5))
    }

    @MainActor
    func testMoveSavedRssWithEditedSuggestionAndRetryOnlyUnsave() {
        let app = launch(language: "en", extraArguments: [
            "-ui-testing-rss-move", "-ui-testing-rss-move-suggestions", "-ui-testing-rss-move-unsave-failure",
        ])
        let unread = app.buttons["rss-entry-fixture-unread"]
        XCTAssertTrue(unread.waitForExistence(timeout: 5))
        XCTAssertFalse(app.buttons["rss-move-fixture-unread"].exists)
        openSavedArticleMove(app)
        let save = app.buttons["save-button"]
        expectation(for: NSPredicate(format: "enabled == YES"), evaluatedWith: save)
        waitForExpectations(timeout: 5)
        let title = app.textFields["create-title-field"]
        XCTAssertEqual(title.value as? String, "Suggested title")
        XCTAssertEqual(app.textFields["article-url-field"].value as? String, "https://example.com/saved")
        XCTAssertEqual(app.textFields["category-name-field"].value as? String, "Reading")
        attach(app, name: "rss-move-article-suggestions")
        app.enterText(" edited", into: title, expecting: "Suggested title edited")
        save.tap()
        let savedMessage = app.staticTexts["The article was added. You can retry removing it from Saved."]
        XCTAssertTrue(savedMessage.waitForExistence(timeout: 5))
        XCTAssertEqual(title.value as? String, "Suggested title edited")
        XCTAssertEqual(save.label, "Retry removing from Saved")
        save.tap()
        XCTAssertTrue(save.waitForNonExistence(timeout: 5))
        XCTAssertTrue(app.buttons["rss-entry-fixture-saved"].waitForNonExistence(timeout: 5))

        app.switchReadingMode()
        let filter = app.buttons["status-filter"]
        XCTAssertTrue(filter.waitForExistence(timeout: 5))
        filter.tap()
        let article = app.buttons["domain-record-rss-moved-article"]
        XCTAssertTrue(article.waitForExistence(timeout: 5))
        XCTAssertTrue(article.label.contains("Suggested title edited"), article.label)
    }

    @MainActor
    func testMoveSavedRssFallbackCanBeCancelledOffline() {
        let app = launch(offline: true, language: "en", extraArguments: ["-ui-testing-rss-move"])
        openSavedArticleMove(app)
        let title = app.textFields["create-title-field"]
        expectation(for: NSPredicate(format: "enabled == YES"), evaluatedWith: title)
        waitForExpectations(timeout: 5)
        XCTAssertEqual(title.value as? String, "Saved article")
        XCTAssertEqual(app.textFields["article-url-field"].value as? String, "https://example.com/saved")
        XCTAssertEqual(app.textFields["category-name-field"].value as? String, "New category name")
        app.buttons["existing-category-menu"].tap()
        app.buttons["Reading"].tap()
        XCTAssertFalse(app.buttons["save-button"].isEnabled)
        app.buttons["Cancel"].tap()
        XCTAssertTrue(app.buttons["rss-entry-fixture-saved"].waitForExistence(timeout: 5))
    }

    @MainActor
    func testMoveSavedRssKeepsFavoriteOnDuplicate() {
        let app = launch(language: "en", extraArguments: [
            "-ui-testing-rss-move", "-ui-testing-rss-move-suggestions", "-ui-testing-rss-move-duplicate",
        ])
        openSavedArticleMove(app)
        let save = app.buttons["save-button"]
        expectation(for: NSPredicate(format: "enabled == YES"), evaluatedWith: save)
        waitForExpectations(timeout: 5)
        save.tap()
        XCTAssertTrue(app.staticTexts["This item is already saved. Check its details."].waitForExistence(timeout: 5))
        XCTAssertEqual(app.textFields["create-title-field"].value as? String, "Suggested title")
        app.buttons["Cancel"].tap()
        XCTAssertTrue(app.buttons["rss-entry-fixture-saved"].waitForExistence(timeout: 5))
    }

    @MainActor
    func testMoveSavedRssReconcilesCommittedArticleAfterLostResponse() {
        let app = launch(language: "en", extraArguments: [
            "-ui-testing-rss-move", "-ui-testing-rss-move-suggestions", "-ui-testing-rss-move-ambiguous",
        ])
        openSavedArticleMove(app)
        let save = app.buttons["save-button"]
        expectation(for: NSPredicate(format: "enabled == YES"), evaluatedWith: save)
        waitForExpectations(timeout: 5)
        save.tap()
        XCTAssertTrue(save.waitForNonExistence(timeout: 5))
        XCTAssertTrue(app.buttons["rss-entry-fixture-saved"].waitForNonExistence(timeout: 5))
    }

    @MainActor
    func testSavedSearchAndCategoryUseAllOfflineArticles() {
        let app = launch(offline: true, language: "en", savedSearch: true)
        let toggle = app.buttons["rss-status-filter"]
        XCTAssertTrue(toggle.waitForExistence(timeout: 5))
        toggle.tap()
        let search = app.textFields["rss-saved-search"]
        XCTAssertFalse(search.exists)
        app.buttons["rss-search-toggle"].tap()
        XCTAssertTrue(search.waitForExistence(timeout: 5))
        XCTAssertFalse(app.buttons["rss-entry-fixture-search-swiftui"].isHittable)
        attach(app, name: "rss-search-saved-en")

        search.tap()
        search.typeText("does-not-exist\n")
        XCTAssertTrue(app.staticTexts["No matching articles"].waitForExistence(timeout: 5))
        app.buttons["rss-saved-clear"].tap()

        let category = app.buttons["rss-saved-topic"]
        category.tap()
        let technology = app.buttons["Technology"]
        XCTAssertTrue(technology.waitForExistence(timeout: 5))
        attach(app, name: "rss-search-category-menu")
        technology.tap()
        XCTAssertTrue(app.buttons["rss-entry-fixture-search-swiftui"].waitForExistence(timeout: 5))
        XCTAssertFalse(app.buttons["rss-entry-fixture-saved"].exists)
        app.buttons["rss-saved-clear"].tap()
        XCTAssertTrue(app.buttons["rss-entry-fixture-saved"].waitForExistence(timeout: 5))

        search.tap()
        search.typeText("SWIFTUI target\n")
        XCTAssertTrue(app.buttons["rss-entry-fixture-search-swiftui"].waitForExistence(timeout: 5))
        XCTAssertFalse(app.buttons["rss-entry-fixture-saved"].exists)
        app.buttons["rss-search-toggle"].tap()
        XCTAssertEqual(toggle.label, "Saved (1)")
    }

    @MainActor
    func testSavedSearchShortcutFallsBackAndReflectsRemoval() {
        let app = launch(searchShortcut: true)
        XCTAssertTrue(app.staticTexts["rss-saved-ai-fallback"].waitForExistence(timeout: 5))
        XCTAssertFalse(app.textFields["rss-saved-search"].exists)
        app.buttons["rss-search-toggle"].tap()
        XCTAssertEqual(app.textFields["rss-saved-search"].value as? String, "Saved article")
        app.buttons["rss-search-toggle"].tap()
        let saved = app.buttons["rss-entry-fixture-saved"]
        XCTAssertTrue(saved.waitForExistence(timeout: 5))
        app.buttons["rss-save-fixture-saved"].tap()
        XCTAssertTrue(saved.waitForNonExistence(timeout: 5))
        XCTAssertTrue(app.staticTexts["保存した記事はありません"].waitForExistence(timeout: 5))
    }

    @MainActor
    func testRssIsTheFirstAndInitiallySelectedTabAndSavedArticlesCanBeRemoved() throws {
        let app = launch()
        XCTAssertEqual(app.tabBars.buttons.count, 4)
        XCTAssertEqual(app.tabBars.buttons.element(boundBy: 0).label, "RSS・記事")
        XCTAssertTrue(app.tabBars.buttons.element(boundBy: 0).isSelected)
        XCTAssertTrue(app.buttons["rss-entry-fixture-unread"].waitForExistence(timeout: 5))
        let mode = app.buttons["reading-mode-toggle"]
        XCTAssertEqual(mode.label, "記事に切り替え")
        XCTAssertLessThan(mode.frame.midX, app.buttons["rss-status-filter"].frame.midX)
        app.switchReadingMode()
        let articleStatus = app.buttons["status-filter"]
        XCTAssertTrue(articleStatus.waitForExistence(timeout: 5))
        XCTAssertTrue(articleStatus.label.contains("公開済み"))
        XCTAssertEqual(mode.label, "RSSに切り替え")
        XCTAssertTrue(app.tabBars.buttons.element(boundBy: 0).isSelected)
        app.switchReadingMode()
        XCTAssertTrue(app.buttons["rss-entry-fixture-unread"].waitForExistence(timeout: 5))
        let toggle = app.buttons["rss-status-filter"]
        XCTAssertEqual(toggle.label, "未読 (1)")
        let unreadStar = app.buttons["rss-save-fixture-unread"]
        XCTAssertTrue(unreadStar.wait(for: \.isEnabled, toEqual: true, timeout: 15))
        unreadStar.tap()
        XCTAssertTrue(unreadStar.wait(for: \.label, toEqual: "保存を解除", timeout: 15))
        toggle.tap()
        let saved = app.buttons["rss-entry-fixture-saved"]
        XCTAssertTrue(saved.waitForExistence(timeout: 5))
        XCTAssertTrue(toggle.wait(for: \.label, toEqual: "保存済み (2)", timeout: 15))
        let move = app.buttons["rss-move-fixture-saved"]
        let star = app.buttons["rss-save-fixture-saved"]
        XCTAssertTrue(move.isHittable)
        XCTAssertTrue(star.isHittable)
        XCTAssertEqual(move.frame.midX, star.frame.midX, accuracy: 1)
        XCTAssertLessThanOrEqual(move.frame.maxY, star.frame.minY)
        XCTAssertLessThanOrEqual(saved.frame.maxX, move.frame.minX)
        XCTAssertLessThanOrEqual(move.frame.minX - saved.frame.maxX, 16)
        attach(app, name: "rss-saved-actions")
        star.tap()
        XCTAssertTrue(saved.waitForNonExistence(timeout: 5))
        XCTAssertEqual(toggle.label, "保存済み (1)")
        attach(app, name: "rss-saved")
    }

    @MainActor
    func testBulkReadRequiresConfirmationAndSubscriptionsAreInSettings() throws {
        let app = launch()
        app.buttons["rss-read-all"].tap()
        XCTAssertTrue(app.staticTexts["表示中の購読の記事をすべて既読にしますか？"].waitForExistence(timeout: 5))
        dismissConfirmation(app)
        XCTAssertTrue(app.buttons["rss-entry-fixture-unread"].exists)
        attach(app, name: "rss-unread")
        app.buttons["settings-link"].tap()
        app.buttons["rss-subscriptions-link"].tap()
        XCTAssertTrue(app.descendants(matching: .any)["rss-subscriptions"].waitForExistence(timeout: 5))
        app.buttons["rss-add-subscription"].tap()
        let url = app.textFields["rss-subscribe-url"]
        XCTAssertTrue(url.waitForExistence(timeout: 5))
        XCTAssertFalse(app.buttons["rss-subscribe-submit"].isEnabled)
        app.buttons["キャンセル"].tap()
        app.buttons["rss-feed-options-fixture-feed"].tap()
        app.buttons["rss-unsubscribe-fixture-feed"].tap()
        XCTAssertTrue(app.staticTexts["購読を解除しますか？保存済みの記事は残ります"].waitForExistence(timeout: 5))
        dismissConfirmation(app)
        attach(app, name: "rss-subscriptions")
    }

    @MainActor
    func testCountsLiveInFilterAndDiagnosticsAreInSettings() {
        let app = launch()
        let filter = app.buttons["rss-feed-filter"]
        let searchToggle = app.navigationBars.buttons["rss-search-toggle"]
        XCTAssertTrue(searchToggle.waitForExistence(timeout: 5))
        let settings = app.buttons["settings-link"]
        let closedSearchFrame = searchToggle.frame
        XCTAssertFalse(app.buttons["rss-refresh"].exists)
        XCTAssertLessThan(settings.frame.midX, closedSearchFrame.midX)
        XCTAssertEqual(settings.frame.midY, closedSearchFrame.midY, accuracy: 2)
        XCTAssertFalse(filter.exists)
        attach(app, name: "rss-search-collapsed")
        searchToggle.tap()
        XCTAssertTrue(filter.waitForExistence(timeout: 5))
        let search = app.textFields["rss-unread-search"]
        XCTAssertTrue(search.exists)
        XCTAssertEqual(searchToggle.frame.midX, closedSearchFrame.midX, accuracy: 4)
        XCTAssertEqual(search.frame.midY, closedSearchFrame.midY, accuracy: 4)
        XCTAssertEqual(filter.frame.midY, search.frame.midY, accuracy: 4)
        XCTAssertGreaterThanOrEqual(filter.frame.width, 44)
        XCTAssertGreaterThanOrEqual(filter.frame.height, 44)
        XCTAssertTrue(filter.label.contains("(1)") || (filter.value as? String)?.contains("(1)") == true)
        XCTAssertFalse(app.staticTexts["rss-count"].exists)
        XCTAssertFalse(app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH %@", "最終同期")).firstMatch.exists)
        filter.tap()
        XCTAssertTrue(app.buttons["すべての購読 (1)"].waitForExistence(timeout: 5))
        attach(app, name: "rss-search-subscription-menu")
        app.buttons["News / Example Feed (1)"].tap()
        XCTAssertTrue(app.buttons["rss-entry-fixture-unread"].exists)
        searchToggle.tap()
        settings.tap()
        app.swipeUp()
        app.buttons["diagnostics-link"].tap()
        XCTAssertTrue(app.descendants(matching: .any)["diagnostics-view"].waitForExistence(timeout: 5))
        XCTAssertTrue(app.staticTexts["RSS最終同期"].exists)
        XCTAssertTrue(app.staticTexts["最終取得"].exists)
        attach(app, name: "rss-diagnostics")
    }

    @MainActor
    func testUnreadSearchCombinesWithSubscriptionAndLimitsBulkRead() {
        let app = launch(language: "en", delayed: true)
        let search = app.textFields["rss-unread-search"]
        let filter = app.buttons["rss-feed-filter"]
        let searchToggle = app.buttons["rss-search-toggle"]
        searchToggle.tap()
        filter.tap()
        app.buttons["News / Example Feed (3)"].tap()

        let restingWidth = search.frame.width
        search.tap()
        XCTAssertTrue(app.keyboards.firstMatch.waitForExistence(timeout: 5))
        XCTAssertEqual(search.frame.width, restingWidth, accuracy: 2)
        XCTAssertEqual(search.value as? String, "Search unread articles")
        attach(app, name: "rss-search-focused")
        search.typeText("SECOND unread\n")
        XCTAssertTrue(app.keyboards.firstMatch.waitForNonExistence(timeout: 5))
        XCTAssertEqual(search.frame.width, restingWidth, accuracy: 2)
        let matching = app.buttons["rss-entry-fixture-second"]
        let other = app.buttons["rss-entry-fixture-third"]
        XCTAssertTrue(matching.waitForExistence(timeout: 5))
        XCTAssertTrue(other.waitForNonExistence(timeout: 5))
        attach(app, name: "rss-search-filtered")

        searchToggle.tap()
        app.buttons["rss-read-all"].tap()
        XCTAssertTrue(app.staticTexts["Mark all matching articles as read?"].waitForExistence(timeout: 5))
        app.sheets.buttons["rss-confirm-read-all"].firstMatch.tap()
        XCTAssertTrue(app.staticTexts["No matching articles"].waitForExistence(timeout: 5))
        searchToggle.tap()
        XCTAssertTrue(search.waitForExistence(timeout: 5))
        app.buttons["rss-unread-clear"].tap()
        XCTAssertTrue(other.waitForExistence(timeout: 5))
        XCTAssertFalse(matching.exists)
        XCTAssertEqual(filter.value as? String, "All subscriptions (2)")
    }

    @MainActor
    func testRemovingSelectedSubscriptionReturnsToAllSubscriptions() {
        let app = launch()
        XCTAssertTrue(app.buttons["rss-entry-fixture-unread"].waitForExistence(timeout: 5))
        let searchToggle = app.buttons["rss-search-toggle"]
        searchToggle.tap()
        app.buttons["rss-feed-filter"].tap()
        app.buttons["News / Example Feed (1)"].tap()
        searchToggle.tap()
        app.buttons["settings-link"].tap()
        app.buttons["rss-subscriptions-link"].tap()
        app.buttons["rss-feed-options-fixture-feed"].tap()
        app.buttons["rss-unsubscribe-fixture-feed"].tap()
        app.buttons["購読解除"].tap()
        XCTAssertTrue(app.staticTexts["購読はありません"].waitForExistence(timeout: 5))
        app.navigationBars.buttons.firstMatch.tap()
        app.navigationBars.buttons.firstMatch.tap()
        app.buttons["rss-search-toggle"].tap()
        let filter = app.buttons["rss-feed-filter"]
        XCTAssertTrue(filter.waitForExistence(timeout: 5))
        XCTAssertEqual(filter.value as? String, "すべての購読 (0)")
        XCTAssertTrue(app.buttons["購読を追加"].exists)
        attach(app, name: "rss-unsubscribed-empty")
    }

    @MainActor
    func testScrollingCollapsesHeaderSearchAndKeepsTheQuery() {
        let app = launch(offline: true, language: "en", infiniteScroll: true)
        let search = app.textFields["rss-unread-search"]
        let toggle = app.buttons["rss-search-toggle"]
        XCTAssertTrue(toggle.waitForExistence(timeout: 5))
        XCTAssertFalse(search.exists)
        toggle.tap()
        XCTAssertTrue(app.keyboards.firstMatch.waitForExistence(timeout: 5))
        search.typeText("Unread article\n")
        let reader = app.collectionViews["rss-reader"].firstMatch
        reader.swipeUp()
        XCTAssertTrue(search.waitForNonExistence(timeout: 5))
        attach(app, name: "rss-search-scrolled")
        reader.swipeDown()
        XCTAssertFalse(search.exists)
        toggle.tap()
        XCTAssertEqual(search.value as? String, "Unread article")
    }

    @MainActor
    func testEmptyReaderOffersSubscriptionAndSavedGuidance() {
        let app = XCUIApplication()
        app.launchArguments = ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-ui-testing-rss-fixtures", "-ui-testing-rss-empty", "-AppleLanguages", "(ja)"]
        app.launch()
        XCTAssertTrue(app.staticTexts["購読はありません"].waitForExistence(timeout: 5))
        let add = app.buttons["購読を追加"]
        XCTAssertGreaterThanOrEqual(add.frame.height, 44)
        add.tap()
        XCTAssertTrue(app.textFields["rss-subscribe-url"].waitForExistence(timeout: 5))
        app.buttons["キャンセル"].tap()
        app.buttons["rss-status-filter"].tap()
        XCTAssertFalse(app.buttons["rss-feed-filter"].exists)
        XCTAssertTrue(app.staticTexts["記事の星マークをタップすると、あとで読めるように保存できます。"].exists)
        attach(app, name: "rss-empty-saved")
    }

    @MainActor
    func testRefreshErrorFollowsTabBarAndKeepsCachedArticlesThroughRetry() {
        for language in ["ja", "en"] {
            let app = XCUIApplication()
            app.launchArguments = ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-ui-testing-rss-fixtures",
                                   "-ui-testing-rss-delayed", "-ui-testing-rss-error", "-ui-testing-rss-infinite-scroll",
                                   "-AppleLanguages", "(\(language))"]
            app.launch()

            let status = app.staticTexts["rss-error"].firstMatch
            let retry = app.buttons["rss-retry"].firstMatch
            let cachedArticle = app.buttons["rss-entry-fixture-unread"]
            let rssTab = app.tabBars.buttons[language == "ja" ? "RSS・記事" : "RSS & Articles"].firstMatch
            let imagesTab = app.tabBars.buttons[language == "ja" ? "画像" : "Images"].firstMatch
            let reader = app.collectionViews["rss-reader"].firstMatch
            XCTAssertTrue(status.waitForExistence(timeout: 5))
            XCTAssertEqual(status.label, language == "ja" ? "通信環境を確認して再試行してください" : "Check your connection and try again.")
            XCTAssertTrue(cachedArticle.exists)
            XCTAssertTrue(retry.isEnabled && retry.isHittable)
            XCTAssertLessThan(status.frame.maxY, rssTab.frame.minY)
            attach(app, name: "rss-error-expanded-\(language)")

            reader.swipeUp(velocity: .slow)
            XCTAssertTrue(imagesTab.waitForNonExistence(timeout: 5))
            XCTAssertTrue(status.isHittable)
            XCTAssertTrue(retry.isEnabled && retry.isHittable)
            XCTAssertTrue((rssTab.frame.minY...rssTab.frame.maxY).contains(status.frame.midY))
            attach(app, name: "rss-error-compact-\(language)")

            rssTab.tap()
            XCTAssertTrue(imagesTab.waitForExistence(timeout: 5))
            imagesTab.tap()
            XCTAssertTrue(status.waitForNonExistence(timeout: 5))
            rssTab.tap()
            XCTAssertTrue(status.waitForExistence(timeout: 5))

            let settings = app.buttons["settings-link"]
            if !settings.exists { reader.swipeDown(velocity: .fast) }
            XCTAssertTrue(settings.waitForExistence(timeout: 5))
            settings.tap()
            XCTAssertTrue(app.descendants(matching: .any)["settings-view"].waitForExistence(timeout: 5))
            XCTAssertTrue(status.waitForNonExistence(timeout: 5))
            app.navigationBars.buttons.firstMatch.tap()
            XCTAssertTrue(status.waitForExistence(timeout: 5))

            retry.tap()
            XCTAssertTrue(retry.wait(for: \.isEnabled, toEqual: true, timeout: 5))
            XCTAssertTrue(status.exists)
            XCTAssertTrue(cachedArticle.exists)
            retry.tap()
            XCTAssertTrue(app.buttons["rss-show-new"].waitForExistence(timeout: 5))
            XCTAssertTrue(status.waitForNonExistence(timeout: 5))
            XCTAssertFalse(retry.exists)
            XCTAssertTrue(cachedArticle.exists)
            app.terminate()
        }
    }

    @MainActor
    func testForegroundRecoveryDismissesConnectionErrorWithoutManualRetry() {
        let app = XCUIApplication()
        app.launchArguments = ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-ui-testing-rss-fixtures",
                               "-ui-testing-rss-delayed", "-ui-testing-rss-foreground-error"]
        app.launch()

        let status = app.staticTexts["rss-error"].firstMatch
        let cachedArticle = app.buttons["rss-entry-fixture-unread"]
        XCTAssertTrue(status.waitForExistence(timeout: 5))
        XCTAssertTrue(cachedArticle.exists)

        XCUIDevice.shared.press(.home)
        XCTAssertTrue(app.wait(for: .runningBackground, timeout: 5))
        app.activate()

        XCTAssertTrue(status.waitForNonExistence(timeout: 10))
        XCTAssertTrue(cachedArticle.exists)
    }

    @MainActor
    func testOfflineCacheIsReadableWithMutationsDisabled() throws {
        let app = launch(offline: true)
        XCTAssertTrue(app.descendants(matching: .any)["rss-offline"].waitForExistence(timeout: 5))
        XCTAssertTrue(app.buttons["rss-entry-fixture-unread"].exists)
        XCTAssertFalse(app.buttons["rss-save-fixture-unread"].isEnabled)
        XCTAssertFalse(app.buttons["rss-read-all"].isEnabled)
        XCTAssertFalse(app.buttons["rss-refresh"].exists)
        app.buttons["rss-status-filter"].tap()
        XCTAssertTrue(app.buttons["rss-entry-fixture-saved"].exists)
        attach(app, name: "rss-offline")
    }

    @MainActor
    func testUnreadInfiniteScrollWorksOfflineThroughTheLastBatch() {
        let app = launch(offline: true, infiniteScroll: true)
        XCTAssertEqual(app.buttons["rss-status-filter"].label, "未読 (55)")
        let reader = app.collectionViews["rss-reader"].firstMatch
        let settings = app.buttons["settings-link"]
        let tabs = app.tabBars.buttons
        XCTAssertTrue(reader.waitForExistence(timeout: 5))
        XCTAssertEqual(tabs.count, 4)
        reader.swipeUp(velocity: .slow)
        XCTAssertTrue(settings.waitForNonExistence(timeout: 3))
        XCTAssertEqual(tabs.count, 1)
        XCTAssertTrue(app.staticTexts["rss-offline"].isHittable)
        attach(app, name: "rss-compact-tab-bar-offline")
        reader.swipeDown()
        XCTAssertTrue(settings.waitForExistence(timeout: 3))
        if tabs.count == 1 { reader.swipeDown() }
        XCTAssertTrue(tabs["画像"].waitForExistence(timeout: 3))
        XCTAssertEqual(tabs.count, 4)
        assertScrollsThroughAllBatches(app, entryPrefix: "fixture-large-unread-")
        attach(app, name: "rss-unread-infinite-offline")
    }

    @MainActor
    func testRebuiltUnreadRowsAppearBeforeTheCacheIsComplete() {
        let app = launch(controlledPages: true, infiniteScroll: true, extraArguments: ["-ui-testing-rss-missing-unread"])
        waitForHeldPage(app)
        let toggle = app.buttons["rss-status-filter"]
        let unread = app.buttons["rss-entry-fixture-unread"]
        let readAll = app.buttons["rss-read-all"]
        XCTAssertTrue(unread.waitForExistence(timeout: 5))
        XCTAssertEqual(toggle.label.replacingOccurrences(of: ",", with: ""), "未読 (1785)")
        XCTAssertFalse(readAll.isEnabled)
        XCTAssertFalse(app.buttons["rss-show-new"].exists)
        attach(app, name: "rss-recovery-first-page")
        toggle.tap()
        XCTAssertTrue(app.buttons["rss-entry-fixture-saved"].waitForExistence(timeout: 5))
        toggle.tap()
        releaseRemainingPages(app)
        XCTAssertTrue(readAll.wait(for: \.isEnabled, toEqual: true, timeout: 10))
        XCTAssertTrue(unread.exists)
        XCTAssertEqual(toggle.label.replacingOccurrences(of: ",", with: ""), "未読 (1785)")
        XCTAssertFalse(app.buttons["rss-show-new"].exists)
        attach(app, name: "rss-recovered-unread")
    }

    @MainActor
    func testUnreadScrollContinuesWhenBootstrapPassesFifty() {
        let app = launch(controlledPages: true, infiniteScroll: true, extraArguments: ["-ui-testing-rss-bootstrap"])
        waitForHeldPage(app)
        XCTAssertEqual(app.buttons["rss-status-filter"].label, "未読 (55)")
        XCTAssertTrue(app.buttons["rss-entry-fixture-unread"].exists)
        XCTAssertFalse(app.buttons["rss-show-new"].exists)
        let reader = app.collectionViews["rss-reader"].firstMatch
        assertReachesRows(reader, entryPrefix: "fixture-large-unread-", suffixes: ["25", "49"])
        XCTAssertFalse(reader.buttons["rss-entry-fixture-large-unread-50"].exists)
        releaseRemainingPages(app)
        assertReachesRows(reader, entryPrefix: "fixture-large-unread-", suffixes: ["50", "54"])
        XCTAssertFalse(app.buttons["rss-show-new"].exists)
        attach(app, name: "rss-bootstrap-beyond-first-page")
    }

    @MainActor
    func testSavedInfiniteScrollWorksOfflineThroughTheLastBatch() {
        let app = launch(offline: true, infiniteScroll: true)
        app.buttons["rss-status-filter"].tap()
        assertScrollsThroughAllBatches(app, entryPrefix: "fixture-large-saved-")
        attach(app, name: "rss-saved-infinite-offline")
    }

    @MainActor
    private func assertScrollsThroughAllBatches(_ app: XCUIApplication, entryPrefix: String) {
        XCTAssertFalse(app.buttons["前へ"].exists)
        XCTAssertFalse(app.buttons["次へ"].exists)
        let reader = app.collectionViews["rss-reader"].firstMatch
        XCTAssertTrue(reader.waitForExistence(timeout: 5))
        assertReachesRows(reader, entryPrefix: entryPrefix, suffixes: ["25", "49", "50", "54"])
        reader.swipeUp()
        XCTAssertTrue(reader.buttons["rss-entry-\(entryPrefix)54"].firstMatch.exists)
    }

    @MainActor
    private func assertReachesRows(_ reader: XCUIElement, entryPrefix: String, suffixes: [String]) {
        // Slow swipes overlap so the first rows after the page boundary stay reachable.
        for suffix in suffixes {
            let boundary = reader.buttons["rss-entry-\(entryPrefix)\(suffix)"].firstMatch
            for _ in 0..<20 {
                if boundary.exists && boundary.isHittable { break }
                reader.swipeUp(velocity: .slow)
            }
            XCTAssertTrue(boundary.exists && boundary.isHittable, "Did not reach RSS row \(suffix)")
        }
    }

    @MainActor
    func testRssEnglishLabels() throws {
        let app = launch(offline: true, language: "en")
        let toggle = app.buttons["rss-status-filter"]
        XCTAssertEqual(toggle.label, "Unread (1)")
        toggle.tap()
        XCTAssertEqual(toggle.label, "Saved (1)")
        attach(app, name: "rss-english")
    }

    @MainActor
    func testSavingDifferentArticlesDuringRefreshSurvivesTabNavigation() {
        let app = launch(delayed: true, controlledPages: true)
        holdRemainingPages(app)
        pullToRefresh(app)
        waitForHeldPage(app)
        XCTAssertTrue(app.buttons["rss-save-fixture-unread"].isEnabled)
        app.buttons["rss-save-fixture-unread"].tap()
        app.buttons["rss-save-fixture-second"].tap()
        app.tabBars.buttons["画像"].tap()
        app.tabBars.buttons["RSS・記事"].tap()
        app.buttons["rss-status-filter"].tap()
        // Both inputs were accepted during sync. Let the pending metadata
        // reconciliation finish before checking the serialized writes' result.
        releaseRemainingPages(app)
        XCTAssertTrue(app.staticTexts["Second unread article"].waitForExistence(timeout: 10))
        XCTAssertTrue(app.buttons["rss-entry-fixture-saved"].exists)
        attach(app, name: "rss-concurrent-saves")
    }

    @MainActor
    func testOpeningAnArticleKeepsItUnreadAndAvailableToSaveUntilBulkRead() {
        let app = launch()
        let article = app.buttons["rss-entry-fixture-unread"]
        XCTAssertTrue(article.waitForExistence(timeout: 5))
        article.tap()
        let star = app.buttons["rss-save-fixture-unread"]
        XCTAssertTrue(star.isEnabled)
        star.tap()
        XCTAssertTrue(star.wait(for: \.label, toEqual: "保存を解除", timeout: 10))
        XCTAssertTrue(article.exists)

        app.buttons["rss-read-all"].tap()
        let confirm = app.buttons.matching(NSPredicate(format: "label == %@ AND identifier != %@", "すべて既読", "rss-read-all")).firstMatch
        XCTAssertTrue(confirm.waitForExistence(timeout: 5))
        confirm.tap()
        XCTAssertTrue(article.waitForNonExistence(timeout: 10))
        app.buttons["rss-status-filter"].tap()
        XCTAssertTrue(app.staticTexts["RSSの記事タイトル — a long title that remains readable across multiple lines"].waitForExistence(timeout: 5))
    }

    @MainActor
    func testPullToRefreshStopsSpinningWhileRemainingDatabasePagesSync() {
        let app = launch(delayed: true, controlledPages: true)
        holdRemainingPages(app)
        pullToRefresh(app)
        waitForHeldPage(app)
        XCTAssertFalse(app.descendants(matching: .any)["rss-loading"].exists)
        XCTAssertTrue(app.activityIndicators.firstMatch.waitForNonExistence(timeout: 3))
        XCTAssertTrue(app.buttons["rss-entry-fixture-unread"].exists)
        XCTAssertTrue(app.buttons["rss-save-fixture-unread"].isEnabled)
        app.tabBars.buttons["画像"].tap()
        app.tabBars.buttons["RSS・記事"].tap()
        XCTAssertTrue(app.buttons["rss-entry-fixture-unread"].waitForExistence(timeout: 5))
        releaseRemainingPages(app)
        attach(app, name: "rss-db-refresh-background-copy")
    }

    @MainActor
    func testPullToRefreshShowsNewArticlesWhileRemainingPagesSync() {
        let app = launch(delayed: true, controlledPages: true, extraArguments: ["-ui-testing-rss-new-on-refresh"])
        holdRemainingPages(app)
        pullToRefresh(app)
        waitForHeldPage(app)

        let showNew = app.buttons["rss-show-new"]
        let newArticle = app.buttons["rss-entry-fixture-new-on-refresh"]
        let readAll = app.buttons["rss-read-all"]
        XCTAssertTrue(showNew.waitForExistence(timeout: 5))
        XCTAssertFalse(newArticle.exists)
        XCTAssertFalse(readAll.isEnabled)
        showNew.tap()
        XCTAssertTrue(newArticle.waitForExistence(timeout: 5))
        XCTAssertTrue(app.buttons["rss-save-fixture-new-on-refresh"].isEnabled)
        XCTAssertFalse(readAll.isEnabled)

        releaseRemainingPages(app)
        XCTAssertTrue(readAll.wait(for: \.isEnabled, toEqual: true, timeout: 10))
        XCTAssertEqual(app.buttons.matching(identifier: "rss-entry-fixture-new-on-refresh").count, 1)
        XCTAssertFalse(showNew.exists)
    }

    @MainActor
    private func pullToRefresh(_ app: XCUIApplication) {
        let reader = app.collectionViews["rss-reader"]
        XCTAssertTrue(reader.waitForExistence(timeout: 5))
        // Drag from a row so the pickers at the top do not intercept the gesture.
        reader.swipeDown(velocity: .fast)
        let article = app.buttons["rss-entry-fixture-unread"]
        XCTAssertTrue(article.isHittable)
        article.coordinate(withNormalizedOffset: CGVector(dx: 0.1, dy: 0.5))
            .press(forDuration: 0.1, thenDragTo: reader.coordinate(withNormalizedOffset: CGVector(dx: 0.1, dy: 0.95)))
    }

    @MainActor
    private func holdRemainingPages(_ app: XCUIApplication) {
        let hold = app.buttons["fixture-rss-hold-pages"]
        XCTAssertTrue(hold.waitForExistence(timeout: 5))
        hold.tap()
        XCTAssertFalse(hold.isEnabled)
    }

    @MainActor
    private func waitForHeldPage(_ app: XCUIApplication) {
        let release = app.buttons["fixture-rss-release-pages"]
        expectation(for: NSPredicate(format: "enabled == true"), evaluatedWith: release)
        waitForExpectations(timeout: 10)
    }

    @MainActor
    private func releaseRemainingPages(_ app: XCUIApplication) {
        app.buttons["fixture-rss-release-pages"].tap()
        expectation(for: NSPredicate(format: "enabled == false"), evaluatedWith: app.buttons["fixture-rss-release-pages"])
        waitForExpectations(timeout: 10)
    }

    @MainActor
    private func dismissConfirmation(_ app: XCUIApplication) {
        if app.buttons["キャンセル"].exists {
            app.buttons["キャンセル"].tap()
        } else {
            // iOS 27 popovers can omit Cancel; target their native dismissal region.
            let dismissRegion = app.otherElements["PopoverDismissRegion"]
            XCTAssertTrue(dismissRegion.waitForExistence(timeout: 5))
            dismissRegion.tap()
        }
    }

    @MainActor
    private func attach(_ app: XCUIApplication, name: String) {
        let attachment = XCTAttachment(screenshot: app.screenshot())
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
    }
}
