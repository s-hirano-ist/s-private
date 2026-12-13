#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
group="${IOS_TEST_GROUP:-all}"
if [[ "${1:-}" == "--print-selection" ]]; then group="${2:-all}"; fi

# Balance UI groups using measured XCTest durations.
navigation=(
  SPrivateUITests/SPrivateUITests/testDomainTabsOfferHeaderActionsAndSearch
  SPrivateUITests/SPrivateUITests/testFourDomainTabsDefaultToExportedAndToggleWithOneTap
  SPrivateUITests/SPrivateUITests/testDomainTabsFollowSystemLanguage
  SPrivateUITests/SPrivateUITests/testArticleAndNoteEmptyStatesDoNotCreateBlankRows
  SPrivateUITests/SPrivateUITests/testArticleAndNoteRowsShowLongTitlesAndOpenTheirDestinations
  SPrivateUITests/SPrivateUITests/testArticleCategoryAndSwipeDeletionUpdateTheListAndTotal
  SPrivateUITests/SPrivateUITests/testAuthenticationEntryIsVisible
  SPrivateUITests/RssUITests/testPullToRefreshShowsNewArticlesWhileRemainingPagesSync
  SPrivateUITests/RssUITests/testCountsLiveInFilterAndDiagnosticsAreInSettings
  SPrivateUITests/RssUITests/testUnreadInfiniteScrollWorksOfflineThroughTheLastBatch
  SPrivateUITests/RssUITests/testSortPreferencesAreIndependentAndRestoredOffline
  SPrivateUITests/RssUITests/testForegroundRecoveryDismissesConnectionErrorWithoutManualRetry
)
layout=(
  SPrivateUITests/LoadingLayoutUITests
  SPrivateUITests/ImageGalleryUITests
  SPrivateUITests/RssUITests/testRefreshErrorFollowsTabBarAndKeepsCachedArticlesThroughRetry
  SPrivateUITests/RssUITests/testSavedInfiniteScrollWorksOfflineThroughTheLastBatch
  SPrivateUITests/RssUITests/testEmptyReaderOffersSubscriptionAndSavedGuidance
)
selection=()
case "$group" in
  all) ;;
  unit) selection+=(-only-testing:SPrivateTests) ;;
  navigation)
    for identifier in "${navigation[@]}"; do selection+=("-only-testing:$identifier"); done
    ;;
  layout)
    for identifier in "${layout[@]}"; do selection+=("-only-testing:$identifier"); done
    ;;
  rss)
    selection+=(-only-testing:SPrivateUITests/RssUITests)
    for identifier in "${navigation[@]}" "${layout[@]}"; do
      if [[ "$identifier" == SPrivateUITests/RssUITests/* ]]; then
        selection+=("-skip-testing:$identifier")
      fi
    done
    ;;
  ui)
    selection+=(-only-testing:SPrivateUITests -skip-testing:SPrivateUITests/RssUITests)
    for identifier in "${navigation[@]}" "${layout[@]}"; do
      if [[ "$identifier" != SPrivateUITests/RssUITests/* ]]; then
        selection+=("-skip-testing:$identifier")
      fi
    done
    ;;
  *) echo "Unknown iOS test group: $group" >&2; exit 2 ;;
esac
if [[ "${1:-}" == "--print-selection" ]]; then
  if [[ ${#selection[@]} -gt 0 ]]; then printf '%s\n' "${selection[@]}"; fi
  exit 0
fi

shopt -s nullglob
runs=("$root"/apps/ios/.derivedData/Build/Products/*.xctestrun)
if [[ ${#runs[@]} -ne 1 ]]; then
  echo 'Expected one xctestrun file. Run mise run ios:test:build first.' >&2
  exit 1
fi
mkdir -p "$root/apps/ios/.test-results"
result_directory="$(mktemp -d "$root/apps/ios/.test-results/$group.XXXXXX")"

simulator_started=$SECONDS
simctl=(xcrun simctl)
xcodebuild_options=()
device_id=
if [[ "${IOS_TEST_ISOLATED_SIMULATOR:-}" == 1 && -z "${IOS_SIMULATOR_UDID:-}" ]]; then
  # Avoid CoreSimulator pairing notifications from the hosted runner's default set.
  device_set="$(mktemp -d "${RUNNER_TEMP:-${TMPDIR:-/tmp}}/ios-test-devices.XXXXXX")"
  simctl+=(--set "$device_set")
  xcodebuild_options+=("-DVTSimulatorSetLocation=$device_set")
  cleanup_device_set() {
    if [[ -n "$device_id" ]]; then
      "${simctl[@]}" shutdown "$device_id" || true
      "${simctl[@]}" delete "$device_id" || return 0
    fi
    rm -rf -- "$device_set"
  }
  trap cleanup_device_set EXIT
  device_type=com.apple.CoreSimulator.SimDeviceType.iPhone-17
  # The hosted image can also include runtimes restricted to a specific model.
  runtime="$(
    "${simctl[@]}" list --json runtimes available | node -e '
      const { runtimes } = JSON.parse(require("node:fs").readFileSync(0, "utf8"));
      const deviceType = process.argv[1];
      const compatible = runtimes.filter(({ identifier, isAvailable, supportedDeviceTypes }) =>
        isAvailable && identifier.startsWith("com.apple.CoreSimulator.SimRuntime.iOS-27-") &&
        supportedDeviceTypes?.some(({ identifier }) => identifier === deviceType)
      );
      compatible.sort((a, b) => b.version.localeCompare(a.version, "en", { numeric: true }));
      if (compatible.length) console.log(compatible[0].identifier);
    ' "$device_type"
  )"
  if [[ -z "$runtime" ]]; then
    echo 'No available iOS 27 Simulator runtime supports iPhone 17.' >&2
    exit 1
  fi
  printf 'Creating an isolated iPhone 17 with runtime %s\n' "$runtime"
  device_id="$("${simctl[@]}" create 'CI iPhone 17' "$device_type" "$runtime")"
  device_state=Shutdown
else
  device_info="$(
    "${simctl[@]}" list devices available |
      awk -F "[()]" -v target="${IOS_SIMULATOR_UDID:-}" '
        /^-- iOS 27([.][0-9]+)* --$/ { in_runtime = 1; next }
        /^-- / { in_runtime = 0 }
        in_runtime && ((target != "" && $2 == target) || (target == "" && /^[[:space:]]*iPhone 17 \(/)) {
          print $2, $4
          exit
        }
      '
  )"
  read -r device_id device_state <<< "$device_info"
  if [[ -z "$device_id" ]]; then
    echo 'No selected iPhone 17 / iOS 27 Simulator is available.' >&2
    exit 1
  fi
fi

# Finish first-boot migrations before XCTest's application-launch timeout starts.
if [[ "$device_state" != Booted ]]; then "${simctl[@]}" boot "$device_id"; fi
"${simctl[@]}" bootstatus "$device_id" -b
printf '[%s] Simulator preparation: %ds\n' "$group" "$((SECONDS - simulator_started))"

# The Debug fixture uses an in-memory store and makes no backend or Auth0 requests.
# Install and start it before XCTest launches its runner, paying the cold app startup once.
app_started=$SECONDS
"${simctl[@]}" install "$device_id" "$root/apps/ios/.derivedData/Build/Products/Debug-iphonesimulator/SPrivate.app"
"${simctl[@]}" launch "$device_id" ist.s-hirano.s-private -ui-testing-authenticated -ui-testing-list-fixtures
printf '[%s] Fixture app preparation: %ds\n' "$group" "$((SECONDS - app_started))"

# CI distributes groups across machines. Each group uses one Simulator, avoiding
# cloned devices competing for CPU, memory and the fixture app's App Group.
if [[ "${GITHUB_ACTIONS:-}" == true && "$group" != unit ]]; then
  # Bound stalled accessibility queries and retry failed UI tests in a fresh runner.
  xcodebuild_options+=(
    -test-timeouts-enabled YES
    -default-test-execution-time-allowance 240
    -maximum-test-execution-time-allowance 240
    -retry-tests-on-failure
    -test-iterations 2
    -test-repetition-relaunch-enabled YES
  )
fi
test_started=$SECONDS
test_status=0
xcodebuild test-without-building \
  -xctestrun "${runs[0]}" \
  -destination "platform=iOS Simulator,id=$device_id" \
  -destination-timeout 60 \
  -parallel-testing-enabled NO \
  -resultBundlePath "$result_directory/Tests.xcresult" \
  ${xcodebuild_options[@]+"${xcodebuild_options[@]}"} \
  ${selection[@]+"${selection[@]}"} || test_status=$?
printf '[%s] XCTest command: %ds (exit %d)\n' "$group" "$((SECONDS - test_started))" "$test_status"
exit "$test_status"
