# CPU profile

Spent 101.6ms over 89 samples (1.1ms per sample) in a 20.16s recording.

| Category         |     % |   Time | Samples |
| ---------------- | ----: | -----: | ------: |
| Standard library | 46.9% | 47.6ms |      35 |
| Ours             | 34.4% | 35.0ms |      35 |
| Native           | 18.7% | 19.0ms |      19 |

Paths starting with `./` or `../` are relative to `https://en.wikipedia.org/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 27.0ms (26.6%) (anonymous) at ./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:558
│   ├── 13.0ms (12.8%, self 1.0%) doPropagation at 5:254
│   │   └── 12.0ms (11.8%) execute at 10:868
│   │       └── 12.0ms (11.8%) runScript at 11:59
│   │           └── 12.0ms (11.8%) 9 more callees, led by (3.0%) (anonymous) at ./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:57
│   ├── … 12.0ms (11.8%, self 9.8%) eval
│   │   └── 2.0ms (2.0%) 2 more callees, led by (1.0%) (program) at ./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:1
│   └── 2.0ms (2.0%) 2 more callees, led by (1.0%) (anonymous) at ./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:30:633
├── 24.6ms (24.2%) unformattedArticleTextContentIncludingMetadata at __InjectedScript_ReaderArticleFinder.js:13:67861
│   ├── 10.4ms (10.2%) adoptableMetadataBlock at 13:48923
│   │   └── 10.4ms (10.2%, self 5.1%) updateArticleBylineAndDateElementsIfNecessary at 13:53699
│   │       └── … 5.2ms (5.1%) trimmedInnerTextIgnoringTextTransform at __InjectedScript_ReaderArticleFinder.js:12:6561
│   ├── 8.2ms (8.1%) articleTitle at 13:39565
│   │   └── 8.2ms (8.1%) articleTitleInformation at 13:39662
│   │       ├── … 5.2ms (5.1%) levenshteinDistance at __InjectedScript_ReaderArticleFinder.js:12:6770
│   │       └── 3.0ms (3.0%) 3 more callees, led by (1.0%) bound 
│   └── 6.0ms (5.9%) articleNode at 13:8074
│       ├── 4.0ms (3.9%) findArticleBySearchingAllElements at 13:54939 …
│       └── 2.0ms (2.0%) adjustArticleNodeUpwardIfNecessary at 13:4514
│           └── 2.0ms (2.0%) findExtraArticle at 13:55651
│               ├── … 1.0ms (1.0%, self 2.0% globally) evaluate
│               └── … 1.0ms (1.0%, self 2.0% globally) cachedElementBoundingRect at __InjectedScript_ReaderArticleFinder.js:12:5336
├── 16.0ms (15.7%) flushCssBuffer at ./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:4:217
│   ├── 13.0ms (12.8%) (anonymous) at 12:421
│   │   └── 13.0ms (12.8%) runScript at 11:59
│   │       ├── 7.0ms (6.9%) resources/skins.vector.js/skin.js at ./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:1:155
│   │       │   ├── 6.0ms (5.9%) main at 1:965
│   │       │   │   ├── 5.0ms (4.9%) main at 7:660
│   │       │   │   │   └── 5.0ms (4.9%) setupTableOfContents at 6:197
│   │       │   │   │       ├── 4.0ms (3.9%) getHeadingScrollOffset at 5:840
│   │       │   │   │       │   └── 4.0ms (3.9%) getPropertyValue
│   │       │   │   │       └── 1.0ms (1.0%) setInitialActiveSection at 7:167
│   │       │   │   └── 1.0ms (1.0%) init at 42:160 …
│   │       │   └── … 1.0ms (1.0%) (anonymous) at ./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:782
│   │       └── 6.0ms (5.9%) 6 more callees, led by (1.0%) (anonymous) at ./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:1:75
│   └── … 3.0ms (3.0%, self 3.9% globally) insertBefore
├── 13.0ms (12.8%) (anonymous) at ./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:45:636
│   └── 13.0ms (12.8%) mightThrow at 44:918
│       └── 13.0ms (12.8%) 8 more callees, led by (3.9%) (anonymous) at ./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:1:977
└── 21.0ms (20.7%) 6 more root frames, led by (8.9%) formsAndMetadata at FormMetadata.js:3:82286
```

## Hottest functions

### Self time

Functions with the most time spent within the function body, excluding callees.

|    % |   Time | Samples | Function                                        | Location                                                                                               |
| ---: | -----: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| 9.8% | 10.0ms |      10 | `eval`                                          | `<unknown>`                                                                                            |
| 5.1% |  5.2ms |       1 | `levenshteinDistance`                           | `__InjectedScript_ReaderArticleFinder.js:12:6770`                                                      |
| 5.1% |  5.2ms |       1 | `trimmedInnerTextIgnoringTextTransform`         | `__InjectedScript_ReaderArticleFinder.js:12:6561`                                                      |
| 5.1% |  5.2ms |       1 | `updateArticleBylineAndDateElementsIfNecessary` | `__InjectedScript_ReaderArticleFinder.js:13:53699`                                                     |
| 3.9% |  4.0ms |       4 | `getPropertyValue`                              | `<unknown>`                                                                                            |
| 3.9% |  4.0ms |       4 | `insertBefore`                                  | `<unknown>`                                                                                            |
| 3.0% |  3.0ms |       3 | `stringsMatchAnyRegularExpressions`             | `FormMetadata.js:3:8216`                                                                               |
| 2.0% |  2.0ms |       2 | `cachedElementBoundingRect`                     | `__InjectedScript_ReaderArticleFinder.js:12:5336`                                                      |
| 2.0% |  2.0ms |       2 | `evaluate`                                      | `<unknown>`                                                                                            |
| 1.0% |  1.0ms |       1 | `(anonymous)`                                   | `FormMetadata.js:3:11837`                                                                              |
| 1.0% |  1.0ms |       1 | `(anonymous)`                                   | `FormMetadata.js:3:16812`                                                                              |
| 1.0% |  1.0ms |       1 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=ext.centralNotice.choiceData&skin=vector-2022&version=ipiii:1:79`        |
| 1.0% |  1.0ms |       1 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:4:23`            |
| 1.0% |  1.0ms |       1 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:4502`                   |
| 1.0% |  1.0ms |       1 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:24`                |
| 1.0% |  1.0ms |       1 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:24`                     |
| 1.0% |  1.0ms |       1 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=ext.uls.interface&skin=vector-2022&version=pe1oy:1:171`                  |
| 1.0% |  1.0ms |       1 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=ext.visualEditor.core.utils.parsing&skin=vector-2022&version=962r8:1:86` |
| 1.0% |  1.0ms |       1 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:420`                             |
| 1.0% |  1.0ms |       1 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:790`                            |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Standard library

|    % |   Time | Samples | Function                                                       | Location                                           |
| ---: | -----: | ------: | -------------------------------------------------------------- | -------------------------------------------------- |
| 9.8% | 10.0ms |      10 | `eval`                                                         | `<unknown>`                                        |
| 5.1% |  5.2ms |       1 | `levenshteinDistance`                                          | `__InjectedScript_ReaderArticleFinder.js:12:6770`  |
| 5.1% |  5.2ms |       1 | `trimmedInnerTextIgnoringTextTransform`                        | `__InjectedScript_ReaderArticleFinder.js:12:6561`  |
| 5.1% |  5.2ms |       1 | `updateArticleBylineAndDateElementsIfNecessary`                | `__InjectedScript_ReaderArticleFinder.js:13:53699` |
| 3.0% |  3.0ms |       3 | `stringsMatchAnyRegularExpressions`                            | `FormMetadata.js:3:8216`                           |
| 2.0% |  2.0ms |       2 | `cachedElementBoundingRect`                                    | `__InjectedScript_ReaderArticleFinder.js:12:5336`  |
| 1.0% |  1.0ms |       1 | `(anonymous)`                                                  | `FormMetadata.js:3:11837`                          |
| 1.0% |  1.0ms |       1 | `(anonymous)`                                                  | `FormMetadata.js:3:16812`                          |
| 1.0% |  1.0ms |       1 | `Set`                                                          | `<unknown>`                                        |
| 1.0% |  1.0ms |       1 | `_createLogicalFormsForControls`                               | `FormMetadata.js:3:23832`                          |
| 1.0% |  1.0ms |       1 | `_findHiddenUsernameElement`                                   | `FormMetadata.js:3:75498`                          |
| 1.0% |  1.0ms |       1 | `_looksLikeOneTimeCodeField`                                   | `FormMetadata.js:3:42732`                          |
| 1.0% |  1.0ms |       1 | `_stringsToEvaluateToDetermineIfElementIsFollowedByAffordance` | `FormMetadata.js:3:21490`                          |
| 1.0% |  1.0ms |       1 | `elementIsHidingContentDueToContentVisibilityAuto`             | `__InjectedScript_ReaderArticleFinder.js:12:5112`  |
| 1.0% |  1.0ms |       1 | `exec`                                                         | `<unknown>`                                        |
| 1.0% |  1.0ms |       1 | `fontSizeFromComputedStyle`                                    | `__InjectedScript_ReaderArticleFinder.js:12:2819`  |
| 1.0% |  1.0ms |       1 | `forEach`                                                      | `<unknown>`                                        |
| 1.0% |  1.0ms |       1 | `hasClassMatchingRegexp`                                       | `__InjectedScript_ReaderArticleFinder.js:12:18852` |
| 1.0% |  1.0ms |       1 | `normalizedElementTagName`                                     | `__InjectedScript_ReaderArticleFinder.js:12:19601` |
| 1.0% |  1.0ms |       1 | `parse`                                                        | `<unknown>`                                        |

##### Ours

|    % |  Time | Samples | Function        | Location                                                                                               |
| ---: | ----: | ------: | --------------- | ------------------------------------------------------------------------------------------------------ |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.centralNotice.choiceData&skin=vector-2022&version=ipiii:1:79`        |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:4:23`            |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:4502`                   |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:24`                |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:24`                     |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.uls.interface&skin=vector-2022&version=pe1oy:1:171`                  |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.visualEditor.core.utils.parsing&skin=vector-2022&version=962r8:1:86` |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:420`                             |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:790`                            |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:782`                            |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=jquery.uls.data&skin=vector-2022&version=1ey9x:1:627`                    |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=mediawiki.toc&skin=vector-2022&version=i14xp:1:791`                      |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:812`                      |
| 1.0% | 1.0ms |       1 | `(anonymous)`   | `./wiki/Profiling_(computer_programming):6:19`                                                         |
| 1.0% | 1.0ms |       1 | `Title`         | `./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:4:472`                    |
| 1.0% | 1.0ms |       1 | `Title.js`      | `./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:1:105`                    |
| 1.0% | 1.0ms |       1 | `add`           | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:42:286`                            |
| 1.0% | 1.0ms |       1 | `add`           | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:61:116`                            |
| 1.0% | 1.0ms |       1 | `buildEvent`    | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:16:842`                   |
| 1.0% | 1.0ms |       1 | `buildFragment` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:59:231`                            |

##### Native

|    % |  Time | Samples | Function                            | Location    |
| ---: | ----: | ------: | ----------------------------------- | ----------- |
| 3.9% | 4.0ms |       4 | `getPropertyValue`                  | `<unknown>` |
| 3.9% | 4.0ms |       4 | `insertBefore`                      | `<unknown>` |
| 2.0% | 2.0ms |       2 | `evaluate`                          | `<unknown>` |
| 1.0% | 1.0ms |       1 | `addEventListener`                  | `<unknown>` |
| 1.0% | 1.0ms |       1 | `bound `                            | `<unknown>` |
| 1.0% | 1.0ms |       1 | `bound setupEventHandlers`          | `<unknown>` |
| 1.0% | 1.0ms |       1 | `collectMatchingElementsInFlatTree` | `<unknown>` |
| 1.0% | 1.0ms |       1 | `createHTMLDocument`                | `<unknown>` |
| 1.0% | 1.0ms |       1 | `nodeAtPoint`                       | `<unknown>` |
| 1.0% | 1.0ms |       1 | `remove`                            | `<unknown>` |
| 1.0% | 1.0ms |       1 | `setAttribute`                      | `<unknown>` |
| 1.0% | 1.0ms |       1 | `setTimeout`                        | `<unknown>` |

#### Lines

Lines with the largest contribution to each function's self time.

##### `levenshteinDistance` (`__InjectedScript_ReaderArticleFinder.js:12:6770`)

|      % |  Time | Samples | Location                                     |
| -----: | ----: | ------: | -------------------------------------------- |
| 100.0% | 5.2ms |       1 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `trimmedInnerTextIgnoringTextTransform` (`__InjectedScript_ReaderArticleFinder.js:12:6561`)

|      % |  Time | Samples | Location                                     |
| -----: | ----: | ------: | -------------------------------------------- |
| 100.0% | 5.2ms |       1 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `stringsMatchAnyRegularExpressions` (`FormMetadata.js:3:8216`)

|      % |  Time | Samples | Location            |
| -----: | ----: | ------: | ------------------- |
| 100.0% | 3.0ms |       3 | `FormMetadata.js:3` |

##### `cachedElementBoundingRect` (`__InjectedScript_ReaderArticleFinder.js:12:5336`)

|      % |  Time | Samples | Location                                     |
| -----: | ----: | ------: | -------------------------------------------- |
| 100.0% | 2.0ms |       2 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `(anonymous)` (`FormMetadata.js:3:11837`)

|      % |  Time | Samples | Location            |
| -----: | ----: | ------: | ------------------- |
| 100.0% | 1.0ms |       1 | `FormMetadata.js:3` |

##### `(anonymous)` (`FormMetadata.js:3:16812`)

|      % |  Time | Samples | Location            |
| -----: | ----: | ------: | ------------------- |
| 100.0% | 1.0ms |       1 | `FormMetadata.js:3` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:790`)

|      % |  Time | Samples | Location                                                                |
| -----: | ----: | ------: | ----------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37` |

##### `_stringsToEvaluateToDetermineIfElementIsFollowedByAffordance` (`FormMetadata.js:3:21490`)

|      % |  Time | Samples | Location            |
| -----: | ----: | ------: | ------------------- |
| 100.0% | 1.0ms |       1 | `FormMetadata.js:3` |

##### `elementIsHidingContentDueToContentVisibilityAuto` (`__InjectedScript_ReaderArticleFinder.js:12:5112`)

|      % |  Time | Samples | Location                                     |
| -----: | ----: | ------: | -------------------------------------------- |
| 100.0% | 1.0ms |       1 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `forEach` (`<unknown>`)

|      % |  Time | Samples | Location |
| -----: | ----: | ------: | -------- |
| 100.0% | 1.0ms |       1 | 1        |

##### `hasClassMatchingRegexp` (`__InjectedScript_ReaderArticleFinder.js:12:18852`)

|      % |  Time | Samples | Location                                     |
| -----: | ----: | ------: | -------------------------------------------- |
| 100.0% | 1.0ms |       1 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `normalizedElementTagName` (`__InjectedScript_ReaderArticleFinder.js:12:19601`)

|      % |  Time | Samples | Location                                     |
| -----: | ----: | ------: | -------------------------------------------- |
| 100.0% | 1.0ms |       1 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:782`)

|      % |  Time | Samples | Location                                                                |
| -----: | ----: | ------: | ----------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.toc&skin=vector-2022&version=i14xp:1:791`)

|      % |  Time | Samples | Location                                                                      |
| -----: | ----: | ------: | ----------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `./w/load.php?lang=en&modules=mediawiki.toc&skin=vector-2022&version=i14xp:1` |

##### `Title` (`./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:4:472`)

|      % |  Time | Samples | Location                                                                        |
| -----: | ----: | ------: | ------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:4` |

##### `add` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:61:116`)

|      % |  Time | Samples | Location                                                                |
| -----: | ----: | ------: | ----------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:62` |

#### Callers

Callers with the largest contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `eval` (`<unknown>`)

|      % |   Time | Samples | Caller         | Location                                                                          |
| -----: | -----: | ------: | -------------- | --------------------------------------------------------------------------------- |
| 100.0% | 10.0ms |      10 | `indirectEval` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216` |

##### `levenshteinDistance` (`__InjectedScript_ReaderArticleFinder.js:12:6770`)

|      % |  Time | Samples | Caller             | Location                                          |
| -----: | ----: | ------: | ------------------ | ------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `stringSimilarity` | `__InjectedScript_ReaderArticleFinder.js:12:7091` |

##### `trimmedInnerTextIgnoringTextTransform` (`__InjectedScript_ReaderArticleFinder.js:12:6561`)

|      % |  Time | Samples | Caller                                     | Location                                           |
| -----: | ----: | ------: | ------------------------------------------ | -------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `findArticleBylineElementWithoutRejection` | `__InjectedScript_ReaderArticleFinder.js:13:50372` |

##### `updateArticleBylineAndDateElementsIfNecessary` (`__InjectedScript_ReaderArticleFinder.js:13:53699`)

|      % |  Time | Samples | Caller                   | Location                                           |
| -----: | ----: | ------: | ------------------------ | -------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `adoptableMetadataBlock` | `__InjectedScript_ReaderArticleFinder.js:13:48923` |

##### `getPropertyValue` (`<unknown>`)

|      % |  Time | Samples | Caller                   | Location                                                                            |
| -----: | ----: | ------: | ------------------------ | ----------------------------------------------------------------------------------- |
| 100.0% | 4.0ms |       4 | `getHeadingScrollOffset` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:5:840` |

##### `insertBefore` (`<unknown>`)

|     % |  Time | Samples | Caller        | Location                                                                         |
| ----: | ----: | ------: | ------------- | -------------------------------------------------------------------------------- |
| 75.0% | 3.0ms |       3 | `addToHead`   | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:3:909` |
| 25.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:77:868`      |

##### `stringsMatchAnyRegularExpressions` (`FormMetadata.js:3:8216`)

|      % |  Time | Samples | Caller                                                | Location                  |
| -----: | ----: | ------: | ----------------------------------------------------- | ------------------------- |
| 100.0% | 3.0ms |       3 | `_isElementFollowedByForgotUserNameOrEmailAffordance` | `FormMetadata.js:3:19474` |

##### `cachedElementBoundingRect` (`__InjectedScript_ReaderArticleFinder.js:12:5336`)

|     % |  Time | Samples | Caller             | Location                                           |
| ----: | ----: | ------: | ------------------ | -------------------------------------------------- |
| 50.0% | 1.0ms |       1 | `(anonymous)`      | `__InjectedScript_ReaderArticleFinder.js:12:25480` |
| 50.0% | 1.0ms |       1 | `isElementVisible` | `__InjectedScript_ReaderArticleFinder.js:12:4048`  |

##### `evaluate` (`<unknown>`)

|     % |  Time | Samples | Caller                               | Location                                           |
| ----: | ----: | ------: | ------------------------------------ | -------------------------------------------------- |
| 50.0% | 1.0ms |       1 | `contentTextStyleForNode`            | `__InjectedScript_ReaderArticleFinder.js:12:2923`  |
| 50.0% | 1.0ms |       1 | `shouldDisqualifyDueToHeaderDensity` | `__InjectedScript_ReaderArticleFinder.js:12:30932` |

##### `(anonymous)` (`FormMetadata.js:3:11837`)

|      % |  Time | Samples | Caller        | Location                  |
| -----: | ----: | ------: | ------------- | ------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `FormMetadata.js:3:14331` |

##### `(anonymous)` (`FormMetadata.js:3:16812`)

|      % |  Time | Samples | Caller   | Location    |
| -----: | ----: | ------: | -------- | ----------- |
| 100.0% | 1.0ms |       1 | `reduce` | `<unknown>` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.centralNotice.choiceData&skin=vector-2022&version=ipiii:1:79`)

|      % |  Time | Samples | Caller      | Location                                                                         |
| -----: | ----: | ------: | ----------- | -------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:4:23`)

|      % |  Time | Samples | Caller        | Location                                                                                    |
| -----: | ----: | ------: | ------------- | ------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:1:75` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:4502`)

|      % |  Time | Samples | Caller        | Location                                                                              |
| -----: | ----: | ------: | ------------- | ------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:35993` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:24`)

|      % |  Time | Samples | Caller | Location                                                                          |
| -----: | ----: | ------: | ------ | --------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `impl` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:24`)

|      % |  Time | Samples | Caller | Location                                                                          |
| -----: | ----: | ------: | ------ | --------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `impl` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.uls.interface&skin=vector-2022&version=pe1oy:1:171`)

|      % |  Time | Samples | Caller                    | Location                                                                              |
| -----: | ----: | ------: | ------------------------- | ------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `js/ext.uls.interface.js` | `./w/load.php?lang=en&modules=ext.uls.interface&skin=vector-2022&version=pe1oy:1:137` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.core.utils.parsing&skin=vector-2022&version=962r8:1:86`)

|      % |  Time | Samples | Caller      | Location                                                                         |
| -----: | ----: | ------: | ----------- | -------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:420`)

|      % |  Time | Samples | Caller        | Location                                                                  |
| -----: | ----: | ------: | ------------- | ------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:92` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:790`)

|      % |  Time | Samples | Caller   | Location                                                                   |
| -----: | ----: | ------: | -------- | -------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `jQuery` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:2:599` |

##### `Set` (`<unknown>`)

|      % |  Time | Samples | Caller                           | Location                                           |
| -----: | ----: | ------: | -------------------------------- | -------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `findArticleByVisualExamination` | `__InjectedScript_ReaderArticleFinder.js:13:63913` |

##### `_createLogicalFormsForControls` (`FormMetadata.js:3:23832`)

|      % |  Time | Samples | Caller                | Location                  |
| -----: | ----: | ------: | --------------------- | ------------------------- |
| 100.0% | 1.0ms |       1 | `_logicalFormsInPage` | `FormMetadata.js:3:27143` |

##### `_findHiddenUsernameElement` (`FormMetadata.js:3:75498`)

|      % |  Time | Samples | Caller                 | Location                  |
| -----: | ----: | ------: | ---------------------- | ------------------------- |
| 100.0% | 1.0ms |       1 | `_collectFormMetadata` | `FormMetadata.js:3:62833` |

##### `_looksLikeOneTimeCodeField` (`FormMetadata.js:3:42732`)

|      % |  Time | Samples | Caller                    | Location                  |
| -----: | ----: | ------: | ------------------------- | ------------------------- |
| 100.0% | 1.0ms |       1 | `_collectControlMetadata` | `FormMetadata.js:3:46804` |

##### `_stringsToEvaluateToDetermineIfElementIsFollowedByAffordance` (`FormMetadata.js:3:21490`)

|      % |  Time | Samples | Caller                                                | Location                  |
| -----: | ----: | ------: | ----------------------------------------------------- | ------------------------- |
| 100.0% | 1.0ms |       1 | `_isElementFollowedByForgotUserNameOrEmailAffordance` | `FormMetadata.js:3:19474` |

##### `elementIsHidingContentDueToContentVisibilityAuto` (`__InjectedScript_ReaderArticleFinder.js:12:5112`)

|      % |  Time | Samples | Caller                      | Location                                          |
| -----: | ----: | ------: | --------------------------- | ------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `cachedElementBoundingRect` | `__InjectedScript_ReaderArticleFinder.js:12:5336` |

##### `exec` (`<unknown>`)

|      % |  Time | Samples | Caller     | Location                                                                    |
| -----: | ----: | ------: | ---------- | --------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `tokenize` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:27:121` |

##### `fontSizeFromComputedStyle` (`__InjectedScript_ReaderArticleFinder.js:12:2819`)

|      % |  Time | Samples | Caller        | Location                                           |
| -----: | ----: | ------: | ------------- | -------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `__InjectedScript_ReaderArticleFinder.js:12:26535` |

##### `forEach` (`<unknown>`)

|      % |  Time | Samples | Caller    | Location                                                                          |
| -----: | ----: | ------: | --------- | --------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `enqueue` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:255` |

##### `hasClassMatchingRegexp` (`__InjectedScript_ReaderArticleFinder.js:12:18852`)

|      % |  Time | Samples | Caller                    | Location                                           |
| -----: | ----: | ------: | ------------------------- | -------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |

##### `normalizedElementTagName` (`__InjectedScript_ReaderArticleFinder.js:12:19601`)

|      % |  Time | Samples | Caller                  | Location                                           |
| -----: | ----: | ------: | ----------------------- | -------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `findCandidateElements` | `__InjectedScript_ReaderArticleFinder.js:13:56785` |

##### `parse` (`<unknown>`)

|      % |  Time | Samples | Caller | Location                                                                          |
| -----: | ----: | ------: | ------ | --------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `load` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:20:748` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:782`)

|      % |  Time | Samples | Caller        | Location                                                                           |
| -----: | ----: | ------: | ------------- | ---------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:6:847` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery.uls.data&skin=vector-2022&version=1ey9x:1:627`)

|      % |  Time | Samples | Caller        | Location                                                                            |
| -----: | ----: | ------: | ------------- | ----------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.uls.data&skin=vector-2022&version=1ey9x:1:578` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.toc&skin=vector-2022&version=i14xp:1:791`)

|      % |  Time | Samples | Caller | Location                                                                           |
| -----: | ----: | ------: | ------ | ---------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `fire` | `./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:4:823` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:812`)

|      % |  Time | Samples | Caller      | Location                                                                       |
| -----: | ----: | ------: | ----------- | ------------------------------------------------------------------------------ |
| 100.0% | 1.0ms |       1 | `(program)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:1:1` |

##### `(anonymous)` (`./wiki/Profiling_(computer_programming):6:19`)

|      % |  Time | Samples | Caller      | Location                                       |
| -----: | ----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(program)` | `./wiki/Profiling_(computer_programming):6:10` |

##### `Title` (`./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:4:472`)

|      % |  Time | Samples | Caller        | Location                                                                                                        |
| -----: | ----: | ------: | ------------- | --------------------------------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:21:582` |

##### `Title.js` (`./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:1:105`)

|      % |  Time | Samples | Caller      | Location                                                                         |
| -----: | ----: | ------: | ----------- | -------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `add` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:42:286`)

|      % |  Time | Samples | Caller        | Location                                                                    |
| -----: | ----: | ------: | ------------- | --------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:515` |

##### `add` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:61:116`)

|      % |  Time | Samples | Caller        | Location                                                                   |
| -----: | ----: | ------: | ------------- | -------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:61:27` |

##### `buildEvent` (`./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:16:842`)

|      % |  Time | Samples | Caller | Location                                                                             |
| -----: | ----: | ------: | ------ | ------------------------------------------------------------------------------------ |
| 100.0% | 1.0ms |       1 | `send` | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:16:355` |

##### `buildFragment` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:59:231`)

|      % |  Time | Samples | Caller     | Location                                                                    |
| -----: | ----: | ------: | ---------- | --------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `domManip` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:74:285` |

##### `addEventListener` (`<unknown>`)

|      % |  Time | Samples | Caller        | Location                                                                                 |
| -----: | ----: | ------: | ------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:56:313` |

##### `bound ` (`<unknown>`)

|      % |  Time | Samples | Caller                    | Location                                           |
| -----: | ----: | ------: | ------------------------- | -------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |

##### `bound setupEventHandlers` (`<unknown>`)

|      % |  Time | Samples | Caller       | Location                                                                    |
| -----: | ----: | ------: | ------------ | --------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `mightThrow` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918` |

##### `collectMatchingElementsInFlatTree` (`<unknown>`)

|      % |  Time | Samples | Caller               | Location                 |
| -----: | ----: | ------: | -------------------- | ------------------------ |
| 100.0% | 1.0ms |       1 | `queryAllBySelector` | `FormMetadata.js:3:7383` |

##### `createHTMLDocument` (`<unknown>`)

|      % |  Time | Samples | Caller        | Location                                                                     |
| -----: | ----: | ------: | ------------- | ---------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:132:282` |

##### `nodeAtPoint` (`<unknown>`)

|      % |  Time | Samples | Caller           | Location                                           |
| -----: | ----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `elementAtPoint` | `__InjectedScript_ReaderArticleFinder.js:12:10176` |

##### `remove` (`<unknown>`)

|      % |  Time | Samples | Caller             | Location                                                                             |
| -----: | ----: | ------: | ------------------ | ------------------------------------------------------------------------------------ |
| 100.0% | 1.0ms |       1 | `toggleDocClasses` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:44:524` |

##### `setAttribute` (`<unknown>`)

|      % |  Time | Samples | Caller        | Location                                                                                  |
| -----: | ----: | ------: | ------------- | ----------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:2:91` |

##### `setTimeout` (`<unknown>`)

|      % |  Time | Samples | Caller        | Location                                                                          |
| -----: | ----: | ------: | ------------- | --------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:528` |

### Total time

Functions with the most time spent within the function and its callees. Every value includes callees.

|     % |   Time | Samples | Function                                         | Location                                                                          |
| ----: | -----: | ------: | ------------------------------------------------ | --------------------------------------------------------------------------------- |
| 26.6% | 27.0ms |      27 | `(anonymous)`                                    | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:558` |
| 24.6% | 25.0ms |      25 | `runScript`                                      | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`  |
| 24.2% | 24.6ms |      12 | `unformattedArticleTextContentIncludingMetadata` | `__InjectedScript_ReaderArticleFinder.js:13:67861`                                |
| 15.7% | 16.0ms |      16 | `flushCssBuffer`                                 | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:4:217`  |
| 12.8% | 13.0ms |      13 | `(anonymous)`                                    | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:45:636`       |
| 12.8% | 13.0ms |      13 | `(anonymous)`                                    | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:12:421` |
| 12.8% | 13.0ms |      13 | `doPropagation`                                  | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:5:254`  |
| 12.8% | 13.0ms |      13 | `mightThrow`                                     | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918`       |
| 11.8% | 12.0ms |      12 | `(anonymous)`                                    | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:15:294` |
| 11.8% | 12.0ms |      12 | `asyncEvalTask`                                  | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:15:381` |
| 11.8% | 12.0ms |      12 | `eval`                                           | `<unknown>`                                                                       |
| 11.8% | 12.0ms |      12 | `execute`                                        | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868` |
| 11.8% | 12.0ms |      12 | `indirectEval`                                   | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216` |
| 10.2% | 10.4ms |       2 | `adoptableMetadataBlock`                         | `__InjectedScript_ReaderArticleFinder.js:13:48923`                                |
| 10.2% | 10.4ms |       2 | `updateArticleBylineAndDateElementsIfNecessary`  | `__InjectedScript_ReaderArticleFinder.js:13:53699`                                |
|  8.9% |  9.0ms |       9 | `_collectMetadata`                               | `FormMetadata.js:3:78950`                                                         |
|  8.9% |  9.0ms |       9 | `formsAndMetadata`                               | `FormMetadata.js:3:82286`                                                         |
|  8.1% |  8.2ms |       4 | `articleTitle`                                   | `__InjectedScript_ReaderArticleFinder.js:13:39565`                                |
|  8.1% |  8.2ms |       4 | `articleTitleInformation`                        | `__InjectedScript_ReaderArticleFinder.js:13:39662`                                |
|  7.9% |  8.0ms |       8 | `_collectFormMetadata`                           | `FormMetadata.js:3:62833`                                                         |

#### Categories

Categories accounting for at least 1.0% of self time.

##### Standard library

|     % |   Time | Samples | Function                                              | Location                                           |
| ----: | -----: | ------: | ----------------------------------------------------- | -------------------------------------------------- |
| 24.2% | 24.6ms |      12 | `unformattedArticleTextContentIncludingMetadata`      | `__InjectedScript_ReaderArticleFinder.js:13:67861` |
| 11.8% | 12.0ms |      12 | `eval`                                                | `<unknown>`                                        |
| 10.2% | 10.4ms |       2 | `adoptableMetadataBlock`                              | `__InjectedScript_ReaderArticleFinder.js:13:48923` |
| 10.2% | 10.4ms |       2 | `updateArticleBylineAndDateElementsIfNecessary`       | `__InjectedScript_ReaderArticleFinder.js:13:53699` |
|  8.9% |  9.0ms |       9 | `_collectMetadata`                                    | `FormMetadata.js:3:78950`                          |
|  8.9% |  9.0ms |       9 | `formsAndMetadata`                                    | `FormMetadata.js:3:82286`                          |
|  8.1% |  8.2ms |       4 | `articleTitle`                                        | `__InjectedScript_ReaderArticleFinder.js:13:39565` |
|  8.1% |  8.2ms |       4 | `articleTitleInformation`                             | `__InjectedScript_ReaderArticleFinder.js:13:39662` |
|  7.9% |  8.0ms |       8 | `_collectFormMetadata`                                | `FormMetadata.js:3:62833`                          |
|  5.9% |  6.0ms |       6 | `articleNode`                                         | `__InjectedScript_ReaderArticleFinder.js:13:8074`  |
|  5.1% |  5.2ms |       1 | `de`                                                  | `__InjectedScript_ReaderArticleFinder.js:13:42521` |
|  5.1% |  5.2ms |       1 | `findArticleBylineElement`                            | `__InjectedScript_ReaderArticleFinder.js:13:50186` |
|  5.1% |  5.2ms |       1 | `findArticleBylineElementWithoutRejection`            | `__InjectedScript_ReaderArticleFinder.js:13:50372` |
|  5.1% |  5.2ms |       1 | `levenshteinDistance`                                 | `__InjectedScript_ReaderArticleFinder.js:12:6770`  |
|  5.1% |  5.2ms |       1 | `stringSimilarity`                                    | `__InjectedScript_ReaderArticleFinder.js:12:7091`  |
|  5.1% |  5.2ms |       1 | `trimmedInnerTextIgnoringTextTransform`               | `__InjectedScript_ReaderArticleFinder.js:12:6561`  |
|  5.1% |  5.2ms |       1 | `updateArticleBylineAndDateElements`                  | `__InjectedScript_ReaderArticleFinder.js:13:53902` |
|  3.9% |  4.0ms |       4 | `_isElementFollowedByForgotUserNameOrEmailAffordance` | `FormMetadata.js:3:19474`                          |
|  3.9% |  4.0ms |       4 | `findArticleBySearchingAllElements`                   | `__InjectedScript_ReaderArticleFinder.js:13:54939` |
|  3.9% |  4.0ms |       4 | `findArticleByVisualExamination`                      | `__InjectedScript_ReaderArticleFinder.js:13:63913` |

##### Ours

|     % |   Time | Samples | Function                            | Location                                                                                   |
| ----: | -----: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------ |
| 26.6% | 27.0ms |      27 | `(anonymous)`                       | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:558`          |
| 24.6% | 25.0ms |      25 | `runScript`                         | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`           |
| 15.7% | 16.0ms |      16 | `flushCssBuffer`                    | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:4:217`           |
| 12.8% | 13.0ms |      13 | `(anonymous)`                       | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:45:636`                |
| 12.8% | 13.0ms |      13 | `(anonymous)`                       | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:12:421`          |
| 12.8% | 13.0ms |      13 | `doPropagation`                     | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:5:254`           |
| 12.8% | 13.0ms |      13 | `mightThrow`                        | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918`                |
| 11.8% | 12.0ms |      12 | `(anonymous)`                       | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:15:294`          |
| 11.8% | 12.0ms |      12 | `asyncEvalTask`                     | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:15:381`          |
| 11.8% | 12.0ms |      12 | `execute`                           | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868`          |
| 11.8% | 12.0ms |      12 | `indirectEval`                      | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216`          |
|  7.9% |  8.0ms |       8 | `each`                              | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105`                 |
|  6.9% |  7.0ms |       7 | `resources/skins.vector.js/skin.js` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:1:155`        |
|  5.9% |  6.0ms |       6 | `main`                              | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:1:965`        |
|  4.9% |  5.0ms |       5 | `(anonymous)`                       | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:812`          |
|  4.9% |  5.0ms |       5 | `(program)`                         | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:1:1`             |
|  4.9% |  5.0ms |       5 | `main`                              | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:7:660`        |
|  4.9% |  5.0ms |       5 | `require`                           | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:8:344`           |
|  4.9% |  5.0ms |       5 | `setupTableOfContents`              | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:6:197`        |
|  3.9% |  4.0ms |       4 | `(anonymous)`                       | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:3:674` |

##### Native

|    % |  Time | Samples | Function                            | Location    |
| ---: | ----: | ------: | ----------------------------------- | ----------- |
| 3.9% | 4.0ms |       4 | `getPropertyValue`                  | `<unknown>` |
| 3.9% | 4.0ms |       4 | `insertBefore`                      | `<unknown>` |
| 2.0% | 2.0ms |       2 | `evaluate`                          | `<unknown>` |
| 1.0% | 1.0ms |       1 | `addEventListener`                  | `<unknown>` |
| 1.0% | 1.0ms |       1 | `bound `                            | `<unknown>` |
| 1.0% | 1.0ms |       1 | `bound processThumbs`               | `<unknown>` |
| 1.0% | 1.0ms |       1 | `bound setupEventHandlers`          | `<unknown>` |
| 1.0% | 1.0ms |       1 | `collectMatchingElementsInFlatTree` | `<unknown>` |
| 1.0% | 1.0ms |       1 | `createHTMLDocument`                | `<unknown>` |
| 1.0% | 1.0ms |       1 | `nodeAtPoint`                       | `<unknown>` |
| 1.0% | 1.0ms |       1 | `remove`                            | `<unknown>` |
| 1.0% | 1.0ms |       1 | `setAttribute`                      | `<unknown>` |
| 1.0% | 1.0ms |       1 | `setTimeout`                        | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`)

|     % |   Time | Samples | Caller        | Location                                                                          |
| ----: | -----: | ------: | ------------- | --------------------------------------------------------------------------------- |
| 52.0% | 13.0ms |      13 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:12:421` |
| 48.0% | 12.0ms |      12 | `execute`     | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:12:421`)

|      % |   Time | Samples | Caller           | Location                                                                         |
| -----: | -----: | ------: | ---------------- | -------------------------------------------------------------------------------- |
| 100.0% | 13.0ms |      13 | `flushCssBuffer` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:4:217` |

##### `doPropagation` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:5:254`)

|      % |   Time | Samples | Caller        | Location                                                                          |
| -----: | -----: | ------: | ------------- | --------------------------------------------------------------------------------- |
| 100.0% | 13.0ms |      13 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:558` |

##### `mightThrow` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918`)

|      % |   Time | Samples | Caller        | Location                                                                    |
| -----: | -----: | ------: | ------------- | --------------------------------------------------------------------------- |
| 100.0% | 13.0ms |      13 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:45:636` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:15:294`)

|      % |   Time | Samples | Caller        | Location                                                                          |
| -----: | -----: | ------: | ------------- | --------------------------------------------------------------------------------- |
| 100.0% | 12.0ms |      12 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:558` |

##### `asyncEvalTask` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:15:381`)

|      % |   Time | Samples | Caller        | Location                                                                          |
| -----: | -----: | ------: | ------------- | --------------------------------------------------------------------------------- |
| 100.0% | 12.0ms |      12 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:15:294` |

##### `eval` (`<unknown>`)

|      % |   Time | Samples | Caller         | Location                                                                          |
| -----: | -----: | ------: | -------------- | --------------------------------------------------------------------------------- |
| 100.0% | 12.0ms |      12 | `indirectEval` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216` |

##### `execute` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868`)

|      % |   Time | Samples | Caller          | Location                                                                         |
| -----: | -----: | ------: | --------------- | -------------------------------------------------------------------------------- |
| 100.0% | 12.0ms |      12 | `doPropagation` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:5:254` |

##### `indirectEval` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216`)

|      % |   Time | Samples | Caller          | Location                                                                          |
| -----: | -----: | ------: | --------------- | --------------------------------------------------------------------------------- |
| 100.0% | 12.0ms |      12 | `asyncEvalTask` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:15:381` |

##### `adoptableMetadataBlock` (`__InjectedScript_ReaderArticleFinder.js:13:48923`)

|      % |   Time | Samples | Caller                                           | Location                                           |
| -----: | -----: | ------: | ------------------------------------------------ | -------------------------------------------------- |
| 100.0% | 10.4ms |       2 | `unformattedArticleTextContentIncludingMetadata` | `__InjectedScript_ReaderArticleFinder.js:13:67861` |

##### `updateArticleBylineAndDateElementsIfNecessary` (`__InjectedScript_ReaderArticleFinder.js:13:53699`)

|      % |   Time | Samples | Caller                   | Location                                           |
| -----: | -----: | ------: | ------------------------ | -------------------------------------------------- |
| 100.0% | 10.4ms |       2 | `adoptableMetadataBlock` | `__InjectedScript_ReaderArticleFinder.js:13:48923` |

##### `_collectMetadata` (`FormMetadata.js:3:78950`)

|      % |  Time | Samples | Caller             | Location                  |
| -----: | ----: | ------: | ------------------ | ------------------------- |
| 100.0% | 9.0ms |       9 | `formsAndMetadata` | `FormMetadata.js:3:82286` |

##### `articleTitle` (`__InjectedScript_ReaderArticleFinder.js:13:39565`)

|      % |  Time | Samples | Caller                                           | Location                                           |
| -----: | ----: | ------: | ------------------------------------------------ | -------------------------------------------------- |
| 100.0% | 8.2ms |       4 | `unformattedArticleTextContentIncludingMetadata` | `__InjectedScript_ReaderArticleFinder.js:13:67861` |

##### `articleTitleInformation` (`__InjectedScript_ReaderArticleFinder.js:13:39662`)

|      % |  Time | Samples | Caller         | Location                                           |
| -----: | ----: | ------: | -------------- | -------------------------------------------------- |
| 100.0% | 8.2ms |       4 | `articleTitle` | `__InjectedScript_ReaderArticleFinder.js:13:39565` |

##### `_collectFormMetadata` (`FormMetadata.js:3:62833`)

|      % |  Time | Samples | Caller             | Location                  |
| -----: | ----: | ------: | ------------------ | ------------------------- |
| 100.0% | 8.0ms |       8 | `_collectMetadata` | `FormMetadata.js:3:78950` |

##### `each` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105`)

|     % |  Time | Samples | Caller        | Location                                                                                     |
| ----: | ----: | ------: | ------------- | -------------------------------------------------------------------------------------------- |
| 50.0% | 4.0ms |       4 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:3:674`   |
| 12.5% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:1:146` |
| 12.5% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:3:722`   |
| 12.5% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.util&skin=vector-2022&version=1vbcg:16:1008`         |
| 12.5% | 1.0ms |       1 | `Deferred`    | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:43:832`                  |

##### `resources/skins.vector.js/skin.js` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:1:155`)

|      % |  Time | Samples | Caller      | Location                                                                         |
| -----: | ----: | ------: | ----------- | -------------------------------------------------------------------------------- |
| 100.0% | 7.0ms |       7 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `articleNode` (`__InjectedScript_ReaderArticleFinder.js:13:8074`)

|      % |  Time | Samples | Caller                                           | Location                                           |
| -----: | ----: | ------: | ------------------------------------------------ | -------------------------------------------------- |
| 100.0% | 6.0ms |       6 | `unformattedArticleTextContentIncludingMetadata` | `__InjectedScript_ReaderArticleFinder.js:13:67861` |

##### `main` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:1:965`)

|      % |  Time | Samples | Caller                              | Location                                                                            |
| -----: | ----: | ------: | ----------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% | 6.0ms |       6 | `resources/skins.vector.js/skin.js` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:1:155` |

##### `de` (`__InjectedScript_ReaderArticleFinder.js:13:42521`)

|      % |  Time | Samples | Caller                    | Location                                           |
| -----: | ----: | ------: | ------------------------- | -------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |

##### `findArticleBylineElement` (`__InjectedScript_ReaderArticleFinder.js:13:50186`)

|      % |  Time | Samples | Caller                               | Location                                           |
| -----: | ----: | ------: | ------------------------------------ | -------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `updateArticleBylineAndDateElements` | `__InjectedScript_ReaderArticleFinder.js:13:53902` |

##### `findArticleBylineElementWithoutRejection` (`__InjectedScript_ReaderArticleFinder.js:13:50372`)

|      % |  Time | Samples | Caller                     | Location                                           |
| -----: | ----: | ------: | -------------------------- | -------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `findArticleBylineElement` | `__InjectedScript_ReaderArticleFinder.js:13:50186` |

##### `levenshteinDistance` (`__InjectedScript_ReaderArticleFinder.js:12:6770`)

|      % |  Time | Samples | Caller             | Location                                          |
| -----: | ----: | ------: | ------------------ | ------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `stringSimilarity` | `__InjectedScript_ReaderArticleFinder.js:12:7091` |

##### `stringSimilarity` (`__InjectedScript_ReaderArticleFinder.js:12:7091`)

|      % |  Time | Samples | Caller | Location                                           |
| -----: | ----: | ------: | ------ | -------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `de`   | `__InjectedScript_ReaderArticleFinder.js:13:42521` |

##### `trimmedInnerTextIgnoringTextTransform` (`__InjectedScript_ReaderArticleFinder.js:12:6561`)

|      % |  Time | Samples | Caller                                     | Location                                           |
| -----: | ----: | ------: | ------------------------------------------ | -------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `findArticleBylineElementWithoutRejection` | `__InjectedScript_ReaderArticleFinder.js:13:50372` |

##### `updateArticleBylineAndDateElements` (`__InjectedScript_ReaderArticleFinder.js:13:53902`)

|      % |  Time | Samples | Caller                                          | Location                                           |
| -----: | ----: | ------: | ----------------------------------------------- | -------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `updateArticleBylineAndDateElementsIfNecessary` | `__InjectedScript_ReaderArticleFinder.js:13:53699` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:812`)

|      % |  Time | Samples | Caller      | Location                                                                       |
| -----: | ----: | ------: | ----------- | ------------------------------------------------------------------------------ |
| 100.0% | 5.0ms |       5 | `(program)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:1:1` |

##### `main` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:7:660`)

|      % |  Time | Samples | Caller | Location                                                                            |
| -----: | ----: | ------: | ------ | ----------------------------------------------------------------------------------- |
| 100.0% | 5.0ms |       5 | `main` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:1:965` |

##### `require` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:8:344`)

|     % |  Time | Samples | Caller                                   | Location                                                                                 |
| ----: | ----: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------------------- |
| 40.0% | 2.0ms |       2 | `index.js`                               | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:1:109`  |
| 20.0% | 1.0ms |       1 | `index.js`                               | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:105`      |
| 20.0% | 1.0ms |       1 | `index.js`                               | `./w/load.php?lang=en&modules=mediawiki.cookie&skin=vector-2022&version=spq95:1:106`     |
| 20.0% | 1.0ms |       1 | `resources/ext.quicksurveys.lib/init.js` | `./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:170` |

##### `setupTableOfContents` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:6:197`)

|      % |  Time | Samples | Caller | Location                                                                            |
| -----: | ----: | ------: | ------ | ----------------------------------------------------------------------------------- |
| 100.0% | 5.0ms |       5 | `main` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:7:660` |

##### `_isElementFollowedByForgotUserNameOrEmailAffordance` (`FormMetadata.js:3:19474`)

|      % |  Time | Samples | Caller                 | Location                  |
| -----: | ----: | ------: | ---------------------- | ------------------------- |
| 100.0% | 4.0ms |       4 | `_collectFormMetadata` | `FormMetadata.js:3:62833` |

##### `findArticleBySearchingAllElements` (`__InjectedScript_ReaderArticleFinder.js:13:54939`)

|      % |  Time | Samples | Caller        | Location                                          |
| -----: | ----: | ------: | ------------- | ------------------------------------------------- |
| 100.0% | 4.0ms |       4 | `articleNode` | `__InjectedScript_ReaderArticleFinder.js:13:8074` |

##### `findArticleByVisualExamination` (`__InjectedScript_ReaderArticleFinder.js:13:63913`)

|      % |  Time | Samples | Caller                  | Location                                          |
| -----: | ----: | ------: | ----------------------- | ------------------------------------------------- |
| 100.0% | 4.0ms |       4 | `isReaderModeAvailable` | `__InjectedScript_ReaderArticleFinder.js:13:1893` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:3:674`)

|      % |  Time | Samples | Caller        | Location                                                                                 |
| -----: | ----: | ------: | ------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 4.0ms |       4 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:1:977` |

##### `getPropertyValue` (`<unknown>`)

|      % |  Time | Samples | Caller                   | Location                                                                            |
| -----: | ----: | ------: | ------------------------ | ----------------------------------------------------------------------------------- |
| 100.0% | 4.0ms |       4 | `getHeadingScrollOffset` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:5:840` |

##### `insertBefore` (`<unknown>`)

|     % |  Time | Samples | Caller        | Location                                                                         |
| ----: | ----: | ------: | ------------- | -------------------------------------------------------------------------------- |
| 75.0% | 3.0ms |       3 | `addToHead`   | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:3:909` |
| 25.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:77:868`      |

##### `evaluate` (`<unknown>`)

|     % |  Time | Samples | Caller                               | Location                                           |
| ----: | ----: | ------: | ------------------------------------ | -------------------------------------------------- |
| 50.0% | 1.0ms |       1 | `contentTextStyleForNode`            | `__InjectedScript_ReaderArticleFinder.js:12:2923`  |
| 50.0% | 1.0ms |       1 | `shouldDisqualifyDueToHeaderDensity` | `__InjectedScript_ReaderArticleFinder.js:12:30932` |

##### `addEventListener` (`<unknown>`)

|      % |  Time | Samples | Caller        | Location                                                                                 |
| -----: | ----: | ------: | ------------- | ---------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:56:313` |

##### `bound ` (`<unknown>`)

|      % |  Time | Samples | Caller                    | Location                                           |
| -----: | ----: | ------: | ------------------------- | -------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |

##### `bound processThumbs` (`<unknown>`)

|      % |  Time | Samples | Caller | Location                                                                           |
| -----: | ----: | ------: | ------ | ---------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `add`  | `./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:4:368` |

##### `bound setupEventHandlers` (`<unknown>`)

|      % |  Time | Samples | Caller       | Location                                                                    |
| -----: | ----: | ------: | ------------ | --------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `mightThrow` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918` |

##### `collectMatchingElementsInFlatTree` (`<unknown>`)

|      % |  Time | Samples | Caller               | Location                 |
| -----: | ----: | ------: | -------------------- | ------------------------ |
| 100.0% | 1.0ms |       1 | `queryAllBySelector` | `FormMetadata.js:3:7383` |

##### `createHTMLDocument` (`<unknown>`)

|      % |  Time | Samples | Caller        | Location                                                                     |
| -----: | ----: | ------: | ------------- | ---------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:132:282` |

##### `nodeAtPoint` (`<unknown>`)

|      % |  Time | Samples | Caller           | Location                                           |
| -----: | ----: | ------: | ---------------- | -------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `elementAtPoint` | `__InjectedScript_ReaderArticleFinder.js:12:10176` |

##### `remove` (`<unknown>`)

|      % |  Time | Samples | Caller             | Location                                                                             |
| -----: | ----: | ------: | ------------------ | ------------------------------------------------------------------------------------ |
| 100.0% | 1.0ms |       1 | `toggleDocClasses` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:44:524` |

##### `setAttribute` (`<unknown>`)

|      % |  Time | Samples | Caller        | Location                                                                                  |
| -----: | ----: | ------: | ------------- | ----------------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:2:91` |

##### `setTimeout` (`<unknown>`)

|      % |  Time | Samples | Caller        | Location                                                                          |
| -----: | ----: | ------: | ------------- | --------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:528` |

#### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `(anonymous)` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:558`)

|     % |   Time | Samples | Callee          | Location                                                                                      |
| ----: | -----: | ------: | --------------- | --------------------------------------------------------------------------------------------- |
| 48.1% | 13.0ms |      13 | `doPropagation` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:5:254`              |
| 44.4% | 12.0ms |      12 | `(anonymous)`   | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:15:294`             |
|  3.7% |  1.0ms |       1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:30:633`      |
|  3.7% |  1.0ms |       1 | `doMaintenance` | `./w/load.php?lang=en&modules=ext.centralNotice.startUp&skin=vector-2022&version=bw1m8:3:383` |

##### `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`)

|     % |  Time | Samples | Callee                              | Location                                                                                        |
| ----: | ----: | ------: | ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| 28.0% | 7.0ms |       7 | `resources/skins.vector.js/skin.js` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:1:155`             |
| 12.0% | 3.0ms |       3 | `(anonymous)`                       | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:57`                       |
|  8.0% | 2.0ms |       2 | `index.js`                          | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:1:109`         |
|  4.0% | 1.0ms |       1 | `(anonymous)`                       | `./w/load.php?lang=en&modules=ext.centralNotice.choiceData&skin=vector-2022&version=ipiii:1:79` |
|  4.0% | 1.0ms |       1 | `(anonymous)`                       | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:1:75`     |

##### `unformattedArticleTextContentIncludingMetadata` (`__InjectedScript_ReaderArticleFinder.js:13:67861`)

|     % |   Time | Samples | Callee                   | Location                                           |
| ----: | -----: | ------: | ------------------------ | -------------------------------------------------- |
| 42.3% | 10.4ms |       2 | `adoptableMetadataBlock` | `__InjectedScript_ReaderArticleFinder.js:13:48923` |
| 33.3% |  8.2ms |       4 | `articleTitle`           | `__InjectedScript_ReaderArticleFinder.js:13:39565` |
| 24.4% |  6.0ms |       6 | `articleNode`            | `__InjectedScript_ReaderArticleFinder.js:13:8074`  |

##### `flushCssBuffer` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:4:217`)

|     % |   Time | Samples | Callee        | Location                                                                          |
| ----: | -----: | ------: | ------------- | --------------------------------------------------------------------------------- |
| 81.3% | 13.0ms |      13 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:12:421` |
| 18.8% |  3.0ms |       3 | `newStyleTag` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:4:59`   |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:45:636`)

|      % |   Time | Samples | Callee       | Location                                                                    |
| -----: | -----: | ------: | ------------ | --------------------------------------------------------------------------- |
| 100.0% | 13.0ms |      13 | `mightThrow` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:12:421`)

|      % |   Time | Samples | Callee      | Location                                                                         |
| -----: | -----: | ------: | ----------- | -------------------------------------------------------------------------------- |
| 100.0% | 13.0ms |      13 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `doPropagation` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:5:254`)

|     % |   Time | Samples | Callee    | Location                                                                          |
| ----: | -----: | ------: | --------- | --------------------------------------------------------------------------------- |
| 92.3% | 12.0ms |      12 | `execute` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868` |

##### `mightThrow` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918`)

|     % |  Time | Samples | Callee        | Location                                                                                                        |
| ----: | ----: | ------: | ------------- | --------------------------------------------------------------------------------------------------------------- |
| 30.8% | 4.0ms |       4 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:1:977`                        |
| 23.1% | 3.0ms |       3 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:2:199`                        |
|  7.7% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:23:207` |
|  7.7% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:56:313`                        |
|  7.7% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:2:356`                             |

##### `(anonymous)` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:15:294`)

|      % |   Time | Samples | Callee          | Location                                                                          |
| -----: | -----: | ------: | --------------- | --------------------------------------------------------------------------------- |
| 100.0% | 12.0ms |      12 | `asyncEvalTask` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:15:381` |

##### `asyncEvalTask` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:15:381`)

|      % |   Time | Samples | Callee         | Location                                                                          |
| -----: | -----: | ------: | -------------- | --------------------------------------------------------------------------------- |
| 100.0% | 12.0ms |      12 | `indirectEval` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216` |

##### `eval` (`<unknown>`)

|    % |  Time | Samples | Callee      | Location                                                                               |
| ---: | ----: | ------: | ----------- | -------------------------------------------------------------------------------------- |
| 8.3% | 1.0ms |       1 | `(program)` | `./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:1` |
| 8.3% | 1.0ms |       1 | `(program)` | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:1`      |

##### `execute` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868`)

|      % |   Time | Samples | Callee      | Location                                                                         |
| -----: | -----: | ------: | ----------- | -------------------------------------------------------------------------------- |
| 100.0% | 12.0ms |      12 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `indirectEval` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216`)

|      % |   Time | Samples | Callee | Location    |
| -----: | -----: | ------: | ------ | ----------- |
| 100.0% | 12.0ms |      12 | `eval` | `<unknown>` |

##### `adoptableMetadataBlock` (`__InjectedScript_ReaderArticleFinder.js:13:48923`)

|      % |   Time | Samples | Callee                                          | Location                                           |
| -----: | -----: | ------: | ----------------------------------------------- | -------------------------------------------------- |
| 100.0% | 10.4ms |       2 | `updateArticleBylineAndDateElementsIfNecessary` | `__InjectedScript_ReaderArticleFinder.js:13:53699` |

##### `updateArticleBylineAndDateElementsIfNecessary` (`__InjectedScript_ReaderArticleFinder.js:13:53699`)

|     % |  Time | Samples | Callee                               | Location                                           |
| ----: | ----: | ------: | ------------------------------------ | -------------------------------------------------- |
| 50.0% | 5.2ms |       1 | `updateArticleBylineAndDateElements` | `__InjectedScript_ReaderArticleFinder.js:13:53902` |

##### `_collectMetadata` (`FormMetadata.js:3:78950`)

|     % |  Time | Samples | Callee                 | Location                  |
| ----: | ----: | ------: | ---------------------- | ------------------------- |
| 88.9% | 8.0ms |       8 | `_collectFormMetadata` | `FormMetadata.js:3:62833` |
| 11.1% | 1.0ms |       1 | `_logicalFormsInPage`  | `FormMetadata.js:3:27143` |

##### `formsAndMetadata` (`FormMetadata.js:3:82286`)

|      % |  Time | Samples | Callee             | Location                  |
| -----: | ----: | ------: | ------------------ | ------------------------- |
| 100.0% | 9.0ms |       9 | `_collectMetadata` | `FormMetadata.js:3:78950` |

##### `articleTitle` (`__InjectedScript_ReaderArticleFinder.js:13:39565`)

|      % |  Time | Samples | Callee                    | Location                                           |
| -----: | ----: | ------: | ------------------------- | -------------------------------------------------- |
| 100.0% | 8.2ms |       4 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |

##### `articleTitleInformation` (`__InjectedScript_ReaderArticleFinder.js:13:39662`)

|     % |  Time | Samples | Callee                   | Location                                           |
| ----: | ----: | ------: | ------------------------ | -------------------------------------------------- |
| 63.4% | 5.2ms |       1 | `de`                     | `__InjectedScript_ReaderArticleFinder.js:13:42521` |
| 12.2% | 1.0ms |       1 | `bound `                 | `<unknown>`                                        |
| 12.2% | 1.0ms |       1 | `extraArticleNode`       | `__InjectedScript_ReaderArticleFinder.js:13:8749`  |
| 12.2% | 1.0ms |       1 | `hasClassMatchingRegexp` | `__InjectedScript_ReaderArticleFinder.js:12:18852` |

##### `_collectFormMetadata` (`FormMetadata.js:3:62833`)

|     % |  Time | Samples | Callee                                                | Location                  |
| ----: | ----: | ------: | ----------------------------------------------------- | ------------------------- |
| 50.0% | 4.0ms |       4 | `_isElementFollowedByForgotUserNameOrEmailAffordance` | `FormMetadata.js:3:19474` |
| 25.0% | 2.0ms |       2 | `_findHiddenUsernameElement`                          | `FormMetadata.js:3:75498` |
| 12.5% | 1.0ms |       1 | `(anonymous)`                                         | `FormMetadata.js:3:14331` |
| 12.5% | 1.0ms |       1 | `_collectControlMetadata`                             | `FormMetadata.js:3:46804` |

##### `each` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105`)

|     % |  Time | Samples | Callee        | Location                                                                                     |
| ----: | ----: | ------: | ------------- | -------------------------------------------------------------------------------------------- |
| 50.0% | 4.0ms |       4 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:3:722`   |
| 12.5% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:1:363` |
| 12.5% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:515`                  |
| 12.5% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:61:27`                   |
| 12.5% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:2:91`    |

##### `resources/skins.vector.js/skin.js` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:1:155`)

|     % |  Time | Samples | Callee | Location                                                                            |
| ----: | ----: | ------: | ------ | ----------------------------------------------------------------------------------- |
| 85.7% | 6.0ms |       6 | `main` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:1:965` |
| 14.3% | 1.0ms |       1 | `init` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:2:835` |

##### `articleNode` (`__InjectedScript_ReaderArticleFinder.js:13:8074`)

|     % |  Time | Samples | Callee                               | Location                                           |
| ----: | ----: | ------: | ------------------------------------ | -------------------------------------------------- |
| 66.7% | 4.0ms |       4 | `findArticleBySearchingAllElements`  | `__InjectedScript_ReaderArticleFinder.js:13:54939` |
| 33.3% | 2.0ms |       2 | `adjustArticleNodeUpwardIfNecessary` | `__InjectedScript_ReaderArticleFinder.js:13:4514`  |

##### `main` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:1:965`)

|     % |  Time | Samples | Callee | Location                                                                             |
| ----: | ----: | ------: | ------ | ------------------------------------------------------------------------------------ |
| 83.3% | 5.0ms |       5 | `main` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:7:660`  |
| 16.7% | 1.0ms |       1 | `init` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:42:160` |

##### `de` (`__InjectedScript_ReaderArticleFinder.js:13:42521`)

|      % |  Time | Samples | Callee             | Location                                          |
| -----: | ----: | ------: | ------------------ | ------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `stringSimilarity` | `__InjectedScript_ReaderArticleFinder.js:12:7091` |

##### `findArticleBylineElement` (`__InjectedScript_ReaderArticleFinder.js:13:50186`)

|      % |  Time | Samples | Callee                                     | Location                                           |
| -----: | ----: | ------: | ------------------------------------------ | -------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `findArticleBylineElementWithoutRejection` | `__InjectedScript_ReaderArticleFinder.js:13:50372` |

##### `findArticleBylineElementWithoutRejection` (`__InjectedScript_ReaderArticleFinder.js:13:50372`)

|      % |  Time | Samples | Callee                                  | Location                                          |
| -----: | ----: | ------: | --------------------------------------- | ------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `trimmedInnerTextIgnoringTextTransform` | `__InjectedScript_ReaderArticleFinder.js:12:6561` |

##### `stringSimilarity` (`__InjectedScript_ReaderArticleFinder.js:12:7091`)

|      % |  Time | Samples | Callee                | Location                                          |
| -----: | ----: | ------: | --------------------- | ------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `levenshteinDistance` | `__InjectedScript_ReaderArticleFinder.js:12:6770` |

##### `updateArticleBylineAndDateElements` (`__InjectedScript_ReaderArticleFinder.js:13:53902`)

|      % |  Time | Samples | Callee                     | Location                                           |
| -----: | ----: | ------: | -------------------------- | -------------------------------------------------- |
| 100.0% | 5.2ms |       1 | `findArticleBylineElement` | `__InjectedScript_ReaderArticleFinder.js:13:50186` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:812`)

|     % |  Time | Samples | Callee        | Location                                                                          |
| ----: | ----: | ------: | ------------- | --------------------------------------------------------------------------------- |
| 40.0% | 2.0ms |       2 | `load`        | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:946` |
| 20.0% | 1.0ms |       1 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:23:156` |
| 20.0% | 1.0ms |       1 | `register`    | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:17:249` |

##### `(program)` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:1:1`)

|      % |  Time | Samples | Callee        | Location                                                                          |
| -----: | ----: | ------: | ------------- | --------------------------------------------------------------------------------- |
| 100.0% | 5.0ms |       5 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:812` |

##### `main` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:7:660`)

|      % |  Time | Samples | Callee                 | Location                                                                            |
| -----: | ----: | ------: | ---------------------- | ----------------------------------------------------------------------------------- |
| 100.0% | 5.0ms |       5 | `setupTableOfContents` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:6:197` |

##### `require` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:8:344`)

|     % |  Time | Samples | Callee                                  | Location                                                                                 |
| ----: | ----: | ------: | --------------------------------------- | ---------------------------------------------------------------------------------------- |
| 20.0% | 1.0ms |       1 | `eventSender.js`                        | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:10:28`      |
| 20.0% | 1.0ms |       1 | `jar.js`                                | `./w/load.php?lang=en&modules=mediawiki.cookie&skin=vector-2022&version=spq95:3:20`      |
| 20.0% | 1.0ms |       1 | `resources/ext.quicksurveys.lib/lib.js` | `./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:3:51`  |
| 20.0% | 1.0ms |       1 | `testKitchen/pageVisitBotDetection.js`  | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:82:834` |
| 20.0% | 1.0ms |       1 | `webUIScroll.js`                        | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:26:28`  |

##### `setupTableOfContents` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:6:197`)

|     % |  Time | Samples | Callee                    | Location                                                                            |
| ----: | ----: | ------: | ------------------------- | ----------------------------------------------------------------------------------- |
| 80.0% | 4.0ms |       4 | `getHeadingScrollOffset`  | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:5:840` |
| 20.0% | 1.0ms |       1 | `setInitialActiveSection` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:7:167` |

##### `_isElementFollowedByForgotUserNameOrEmailAffordance` (`FormMetadata.js:3:19474`)

|     % |  Time | Samples | Callee                                                         | Location                  |
| ----: | ----: | ------: | -------------------------------------------------------------- | ------------------------- |
| 75.0% | 3.0ms |       3 | `stringsMatchAnyRegularExpressions`                            | `FormMetadata.js:3:8216`  |
| 25.0% | 1.0ms |       1 | `_stringsToEvaluateToDetermineIfElementIsFollowedByAffordance` | `FormMetadata.js:3:21490` |

##### `findArticleBySearchingAllElements` (`__InjectedScript_ReaderArticleFinder.js:13:54939`)

|     % |  Time | Samples | Callee                              | Location                                           |
| ----: | ----: | ------: | ----------------------------------- | -------------------------------------------------- |
| 75.0% | 3.0ms |       3 | `findCandidateElements`             | `__InjectedScript_ReaderArticleFinder.js:13:56785` |
| 25.0% | 1.0ms |       1 | `shouldDisqualifyDueToScoreDensity` | `__InjectedScript_ReaderArticleFinder.js:12:30545` |

##### `findArticleByVisualExamination` (`__InjectedScript_ReaderArticleFinder.js:13:63913`)

|     % |  Time | Samples | Callee                                 | Location                                           |
| ----: | ----: | ------: | -------------------------------------- | -------------------------------------------------- |
| 25.0% | 1.0ms |       1 | `CandidateElement`                     | `__InjectedScript_ReaderArticleFinder.js:12:25119` |
| 25.0% | 1.0ms |       1 | `Set`                                  | `<unknown>`                                        |
| 25.0% | 1.0ms |       1 | `elementContainsEnoughTextOfSameStyle` | `__InjectedScript_ReaderArticleFinder.js:13:62686` |
| 25.0% | 1.0ms |       1 | `shouldDisqualifyDueToHeaderDensity`   | `__InjectedScript_ReaderArticleFinder.js:12:30932` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:3:674`)

|      % |  Time | Samples | Callee | Location                                                                   |
| -----: | ----: | ------: | ------ | -------------------------------------------------------------------------- |
| 100.0% | 4.0ms |       4 | `each` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105` |

##### `bound processThumbs` (`<unknown>`)

|      % |  Time | Samples | Callee          | Location                                                                          |
| -----: | ----: | ------: | --------------- | --------------------------------------------------------------------------------- |
| 100.0% | 1.0ms |       1 | `processThumbs` | `./w/load.php?lang=en&modules=mmv.bootstrap&skin=vector-2022&version=176u6:4:425` |

## Hottest call stacks

Call stacks with the most time spent in their leaf frame.

|    % |   Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---: | -----: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 9.8% | 10.0ms |      10 | `eval` ← `indirectEval` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216`) ← `asyncEvalTask` (15:381) ← `(anonymous)` (15:294) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 5.1% |  5.2ms |       1 | `levenshteinDistance` (`__InjectedScript_ReaderArticleFinder.js:12:6770`) ← `stringSimilarity` (12:7091) ← `de` (13:42521) ← `articleTitleInformation` (13:39662) ← `articleTitle` (13:39565) ← `unformattedArticleTextContentIncludingMetadata` (13:67861)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 5.1% |  5.2ms |       1 | `trimmedInnerTextIgnoringTextTransform` (`__InjectedScript_ReaderArticleFinder.js:12:6561`) ← `findArticleBylineElementWithoutRejection` (13:50372) ← `findArticleBylineElement` (13:50186) ← `updateArticleBylineAndDateElements` (13:53902) ← `updateArticleBylineAndDateElementsIfNecessary` (13:53699) ← `adoptableMetadataBlock` (13:48923) ← `unformattedArticleTextContentIncludingMetadata` (13:67861)                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 5.1% |  5.2ms |       1 | `updateArticleBylineAndDateElementsIfNecessary` (`__InjectedScript_ReaderArticleFinder.js:13:53699`) ← `adoptableMetadataBlock` (13:48923) ← `unformattedArticleTextContentIncludingMetadata` (13:67861)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 3.9% |  4.0ms |       4 | `getPropertyValue` ← `getHeadingScrollOffset` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:5:840`) ← `setupTableOfContents` (6:197) ← `main` (7:660) ← `main` (1:965) ← `resources/skins.vector.js/skin.js` (1:155) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `(anonymous)` (12:421) ← `flushCssBuffer` (4:217)                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 3.0% |  3.0ms |       3 | `insertBefore` ← `addToHead` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:3:909`) ← `newStyleTag` (4:59) ← `flushCssBuffer` (4:217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 3.0% |  3.0ms |       3 | `stringsMatchAnyRegularExpressions` (`FormMetadata.js:3:8216`) ← `_isElementFollowedByForgotUserNameOrEmailAffordance` (3:19474) ← `_collectFormMetadata` (3:62833) ← `_collectMetadata` (3:78950) ← `formsAndMetadata` (3:82286)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.0% |  1.0ms |       1 | `(anonymous)` (`FormMetadata.js:3:11837`) ← `(anonymous)` (3:14331) ← `_collectFormMetadata` (3:62833) ← `_collectMetadata` (3:78950) ← `formsAndMetadata` (3:82286)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 1.0% |  1.0ms |       1 | `(anonymous)` (`FormMetadata.js:3:16812`) ← `reduce` ← `FormMetadata` (`FormMetadata.js:3:16095`) ← `(program)` (1:1)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 1.0% |  1.0ms |       1 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.centralNotice.choiceData&skin=vector-2022&version=ipiii:1:79`) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `execute` (10:868) ← `doPropagation` (5:254) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.0% |  1.0ms |       1 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:4:23`) ← `(anonymous)` (1:75) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `(anonymous)` (12:421) ← `flushCssBuffer` (4:217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.0% |  1.0ms |       1 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:4502`) ← `(anonymous)` (1:35993) ← `(anonymous)` (1:8331) ← `(anonymous)` (1:93) ← `(anonymous)` (1:66) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `(anonymous)` (12:421) ← `flushCssBuffer` (4:217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.0% |  1.0ms |       1 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:24`) ← `impl` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205`) ← `(program)` (`./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:1`) ← `eval` ← `indirectEval` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216`) ← `asyncEvalTask` (15:381) ← `(anonymous)` (15:294) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                |
| 1.0% |  1.0ms |       1 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:24`) ← `impl` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205`) ← `(program)` (`./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:1`) ← `eval` ← `indirectEval` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216`) ← `asyncEvalTask` (15:381) ← `(anonymous)` (15:294) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                          |
| 1.0% |  1.0ms |       1 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.uls.interface&skin=vector-2022&version=pe1oy:1:171`) ← `js/ext.uls.interface.js` (1:137) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `(anonymous)` (12:421) ← `flushCssBuffer` (4:217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 1.0% |  1.0ms |       1 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.core.utils.parsing&skin=vector-2022&version=962r8:1:86`) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `execute` (10:868) ← `doPropagation` (5:254) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 1.0% |  1.0ms |       1 | `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:420`) ← `(anonymous)` (1:92) ← `(anonymous)` (1:57) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `execute` (10:868) ← `doPropagation` (5:254) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 1.0% |  1.0ms |       1 | `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:790`) ← `jQuery` (2:599) ← `addPortletLink` (`./w/load.php?lang=en&modules=mediawiki.util&skin=vector-2022&version=1vbcg:7:135`) ← `makeClientPreference` (`./w/load.php?lang=en&modules=skins.vector.clientPreferences&skin=vector-2022&version=1vmjt:7:798`) ← `(anonymous)` (9:688) ← `forEach` ← `(anonymous)` (`./w/load.php?lang=en&modules=skins.vector.clientPreferences&skin=vector-2022&version=1vmjt:9:632`) ← `Promise` ← `render` (`./w/load.php?lang=en&modules=skins.vector.clientPreferences&skin=vector-2022&version=1vmjt:9:504`) ← `(anonymous)` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:2:356`) ← `mightThrow` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918`) ← `(anonymous)` (45:636) |
| 1.0% |  1.0ms |       1 | `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:782`) ← `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:6:847`) ← `enqueue` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:255`) ← `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:6:539`) ← `init` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:2:835`) ← `resources/skins.vector.js/skin.js` (1:155) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `(anonymous)` (12:421) ← `flushCssBuffer` (4:217)                                                                                                                                                               |
| 1.0% |  1.0ms |       1 | `(anonymous)` (`./w/load.php?lang=en&modules=jquery.uls.data&skin=vector-2022&version=1ey9x:1:627`) ← `(anonymous)` (1:578) ← `o` (1:132) ← `r` (1:114) ← `(anonymous)` (1:66) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `execute` (10:868) ← `doPropagation` (5:254) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
