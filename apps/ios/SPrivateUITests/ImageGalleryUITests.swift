import XCTest

final class ImageGalleryUITests: XCTestCase {
    override func setUpWithError() throws { continueAfterFailure = false }

    @MainActor
    func testDirectPresentationPagingZoomAndReturn() {
        let app = launch()
        app.buttons["media-cell-gallery-00"].tap()
        XCTAssertTrue(app.buttons["gallery-delete"].waitForExistence(timeout: 5))
        XCTAssertFalse(app.buttons["media-open"].exists)
        XCTAssertTrue(app.galleryPosition("1 / 35").exists)
        let scroll = app.scrollViews["media-preview-scroll"].firstMatch
        scroll.swipeLeft()
        XCTAssertTrue(app.galleryPosition("2 / 35").waitForExistence(timeout: 3))
        scroll.pinch(withScale: 2, velocity: 1)
        scroll.swipeLeft()
        XCTAssertTrue(app.galleryPosition("2 / 35").exists)
        let image = app.images["media-preview-image"].firstMatch
        let zoom = image.value as? String
        let frame = image.frame
        XCTAssertNotEqual(zoom, "100%")
        let close = app.buttons["media-viewer-close"]
        let center = scroll.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5))
        center.tap()
        XCTAssertTrue(close.waitForNonExistence(timeout: 3))
        XCTAssertFalse(app.buttons["gallery-delete"].exists)
        XCTAssertEqual(image.value as? String, zoom)
        XCTAssertEqual(image.frame, frame)
        center.tap()
        XCTAssertTrue(close.waitForExistence(timeout: 3))
        app.buttons["閉じる"].tap()
        XCTAssertTrue(app.buttons["media-cell-gallery-00"].waitForExistence(timeout: 3))
        app.buttons["media-cell-gallery-00"].tap()
        XCTAssertTrue(app.galleryPosition("1 / 35").waitForExistence(timeout: 3))
        XCTAssertEqual(app.images["media-preview-image"].firstMatch.value as? String, "100%")
        let screenshot = XCTAttachment(screenshot: app.screenshot())
        screenshot.name = "direct-full-screen-gallery"
        screenshot.lifetime = .keepAlways
        add(screenshot)
    }

    @MainActor
    func testDeleteFailureRetryAndNextSelection() {
        let app = launch(["-gallery-fail-delete"])
        app.buttons["media-cell-gallery-00"].tap()
        confirmDelete(app)
        XCTAssertTrue(app.staticTexts["gallery-error"].waitForExistence(timeout: 5))
        XCTAssertTrue(app.galleryPosition("1 / 35").exists)
        confirmDelete(app)
        XCTAssertTrue(app.galleryPosition("1 / 34").waitForExistence(timeout: 5))
        XCTAssertTrue(app.images["media-preview-image"].exists)
        app.buttons["閉じる"].tap()
        XCTAssertFalse(app.buttons["media-cell-gallery-00"].exists)
        XCTAssertTrue(app.buttons["media-cell-gallery-01"].exists)
    }

    @MainActor
    func testRetryLoadingAndDeleteLastImage() {
        let app = launch(["-gallery-single", "-gallery-fail-load"])
        app.buttons["media-cell-gallery-00"].tap()
        XCTAssertTrue(app.buttons["再試行"].waitForExistence(timeout: 5))
        XCTAssertTrue(app.buttons["gallery-delete"].isEnabled)
        app.buttons["再試行"].tap()
        XCTAssertTrue(app.images["media-preview-image"].waitForExistence(timeout: 5))
        app.buttons["gallery-delete"].tap()
        if app.buttons["キャンセル"].exists { app.buttons["キャンセル"].tap() }
        else { app.otherElements["PopoverDismissRegion"].tap() }
        XCTAssertTrue(app.galleryPosition("1 / 1").exists)
        confirmDelete(app)
        XCTAssertTrue(app.descendants(matching: .any)["domain-empty-images"].firstMatch.waitForExistence(timeout: 5))
        app.buttons["status-filter"].tap()
        XCTAssertTrue(app.buttons["media-cell-gallery-99"].waitForExistence(timeout: 5))
        app.buttons["media-cell-gallery-99"].tap()
        XCTAssertTrue(app.galleryPosition("1 / 1").waitForExistence(timeout: 5))
    }

    @MainActor
    func testPagesBeyondGridLimitAndPreservesScrollPosition() {
        let app = launch()
        let cell = app.buttons["media-cell-gallery-29"]
        for _ in 0..<8 {
            if cell.exists && cell.isHittable { break }
            app.swipeUp()
        }
        XCTAssertTrue(cell.isHittable)
        cell.tap()
        XCTAssertTrue(app.galleryPosition("30 / 35").waitForExistence(timeout: 5))
        for position in 31...35 {
            app.scrollViews["media-preview-scroll"].firstMatch.swipeLeft()
            XCTAssertTrue(app.galleryPosition("\(position) / 35").waitForExistence(timeout: 3))
        }
        app.scrollViews["media-preview-scroll"].firstMatch.swipeLeft()
        XCTAssertTrue(app.galleryPosition("35 / 35").exists)
        app.buttons["閉じる"].tap()
        XCTAssertTrue(cell.isHittable)
    }

    @MainActor
    func testSearchOpensSingleImageAndRefreshesAfterDeletion() {
        // This search fixture is ASCII. Use the matching keyboard language so
        // the test exercises search and deletion without an IME composition step.
        let app = launch(language: "en")
        app.buttons["search-button"].tap()
        let search = app.searchFields.firstMatch
        app.enterText("Gallery 0", into: search)
        search.typeText("\n")
        let result = app.buttons["search-result-images-gallery-00"]
        XCTAssertTrue(result.waitForExistence(timeout: 5))
        result.tap()
        XCTAssertTrue(app.galleryPosition("1 / 1").waitForExistence(timeout: 5))
        XCTAssertTrue(app.images["media-preview-image"].waitForExistence(timeout: 5))
        confirmDelete(app, title: "Delete")
        XCTAssertTrue(app.buttons["gallery-delete"].waitForNonExistence(timeout: 5))
        XCTAssertTrue(search.waitForExistence(timeout: 5))
        XCTAssertEqual(search.value as? String, "Gallery 0")
        XCTAssertTrue(result.waitForNonExistence(timeout: 5))
    }

    @MainActor
    private func confirmDelete(_ app: XCUIApplication, title: String = "削除") {
        let button = app.buttons["gallery-delete"]
        XCTAssertTrue(button.waitForExistence(timeout: 5))
        button.tap()
        let confirmation = app.sheets.buttons[title].firstMatch
        XCTAssertTrue(confirmation.waitForExistence(timeout: 3))
        confirmation.tap()
    }

    @MainActor
    private func launch(_ arguments: [String] = [], language: String = "ja") -> XCUIApplication {
        let app = XCUIApplication()
        app.launchArguments = ["-ui-testing-authenticated", "-ui-testing-list-fixtures", "-ui-testing-gallery", "-AppleLanguages", "(\(language))"] + arguments
        app.launch()
        XCTAssertTrue(app.buttons["media-cell-gallery-00"].waitForExistence(timeout: 10))
        return app
    }
}

extension XCUIApplication {
    func galleryPosition(_ label: String) -> XCUIElement {
        staticTexts.matching(identifier: "gallery-position")
            .matching(NSPredicate(format: "label == %@", label))
            .firstMatch
    }
}
