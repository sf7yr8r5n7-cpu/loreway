# #61 independent privacy review — Mike, December 26, 2026

Base reviewed: `2bcff5e9ec153d924008b0ef655206b35e8a576e`. Correction on `feat/address-search` only, pending new CI and downstream restack. No change to main, deployment, account, key, paid provider or production setting.

## Findings and resolution

| Reproduction on old head | Expected behavior | Correction |
|---|---|---|
| Production or staging URL with `?ff=census,proxySearch` | No previously unapproved provider becomes enabled | config.js refuses sensitive URL opt-in outside local/test, freezes the resulting flags. Individual provider adapters (and Census JSONP helper) also reject disabled calls. |
| Type a full coordinate; click Plan or submit from Explore | Resolve on the device without any search-provider request | route.js guards startSearch and online before dispatch; local coordinate handling still selects the point. |
| Pause past the 550 ms debounce while typing a recognizable partial coordinate (e.g. `37.3634, -118`), or enter an invalid point | No online lookup; complete valid points select locally, invalid/incomplete points fail locally | Shared coordinateInput predicate in search.js, checked on typing, refocus, Plan, Home, Retry, and at provider boundary. Suppression remains in effect even with the coords feature off. Ordinary street/ZIP inputs still search. |
| Save a private address/point before Edward decides | No private-place persistence, even by invoking the hidden button | Shared save eligibility check gates both button and write; private saved/recents do not resurface by default. Existing stored data is not silently deleted; Settings can clear it. Public-place saving and recents still work. |

Census and private-place behavior can still be exercised with explicit local-only test flags, not on a public or staging URL. Census JSONP executes a remote script and is not approved for production. A coordinate-shaped prefix that could also be an address is held locally until it becomes unambiguous street text. Search privacy is distinct from online map imagery, which may reveal the viewed area, and deliberate external navigation handoff, which sends the selected destination only after disclosure/choice. No claim that online maps are anonymous.

## Verification

- `node --test tests/search-privacy.test.mjs`: 5/5 pass on correction; all 5 fail against the old exact source (including actual mocked dispatch and storage failures).
- 3 new browser smoke regressions; corrected earlier config and explicit local private-storage test expectations.
- JavaScript syntax checks, changed offline pack hash checks. Pack 63, chosen after integration pack 62; downstream restack must advance the versions and regenerate manifests, preserving each branch's own files.
- Local full browser run **not completed**: Chromium launcher points to a missing executable in this workspace. GitHub Actions must run file-mode and localhost/offline browser suites. All network requests in the Node tests are mocked.
- Untouched pack assets retain their original checksums; only the materialized source subset was checked locally. Full data integrity and full browser smoke remain CI requirements.
