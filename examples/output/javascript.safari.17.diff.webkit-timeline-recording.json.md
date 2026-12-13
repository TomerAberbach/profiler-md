# CPU profile diff

Spent 101.6ms → 102.2ms (+0.55ms, +0.5%) over 89 → 91 samples (1.1ms per sample) in a 20.16s → 20.31s recording.

| Category         | Change |   Delta |             % |            Time | Samples |
| ---------------- | -----: | ------: | ------------: | --------------: | ------: |
| Standard library |  -5.2% | -2.45ms | 46.9% → 44.2% | 47.6ms → 45.2ms | 35 → 34 |
| Ours             | -11.4% | -4.00ms | 34.4% → 30.3% | 35.0ms → 31.0ms | 35 → 31 |
| Native           | +36.8% | +7.00ms | 18.7% → 25.4% | 19.0ms → 26.0ms | 19 → 26 |

Paths starting with `./` or `../` are relative to `https://en.wikipedia.org/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 27.0ms → 28.0ms (26.6% → 27.4%) (anonymous) at ./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:558
│   ├── 13.0ms → 16.0ms (12.8% → 15.7%, self 1.0%) doPropagation at 5:254
│   │   └── 12.0ms → 15.0ms (11.8% → 14.7%, self 0.0% → 1.0%) execute at 10:868
│   │       └── 12.0ms → 14.0ms (11.8% → 13.7%) runScript at 11:59
│   │           └── 12.0ms → 14.0ms (11.8% → 13.7%) 16 more callees, led by (3.0% → 2.9%) (anonymous) at ./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:57
│   ├── … 12.0ms (11.8% → 11.7%, self 9.8%) eval
│   │   └── 2.0ms (2.0%) 4 more callees, led by (1.0% → 0.0%) (program) at ./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:1
│   └── 2.0ms → 0ms (2.0% → 0.0%) 2 more callees, led by (1.0% → 0.0%) (anonymous) at ./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:30:633
├── 24.6ms → 23.2ms (24.2% → 22.7%) unformattedArticleTextContentIncludingMetadata at __InjectedScript_ReaderArticleFinder.js:13:67861
│   ├── 8.2ms → 12.9ms (8.1% → 12.7%) articleTitle at 13:39565
│   │   └── 8.2ms → 12.9ms (8.1% → 12.7%) articleTitleInformation at 13:39662
│   │       ├── 1.0ms → 6.5ms (1.0% → 6.3%) extraArticleNode at 13:8749
│   │       │   └── 1.0ms → 6.5ms (1.0% → 6.3%) findExtraArticle at 13:55651
│   │       │       ├── 1.0ms → 3.2ms (1.0% → 3.2%) findExtraArticleCandidateElements at 13:57439
│   │       │       │   ├── 0ms → 3.2ms (0.0% → 3.2%) (anonymous) at 12:25480
│   │       │       │   │   └── 0ms → 3.2ms (0.0% → 3.2%) elementLooksLikePartOfACarousel at 12:8505
│   │       │       │   └── 1.0ms → 0ms (1.0% → 0.0%) push
│   │       │       └── … 0ms → 3.2ms (0.0% → 3.2%) t at __InjectedScript_ReaderArticleFinder.js:13:56642
│   │       ├── … 5.2ms → 0ms (5.1% → 0.0%) levenshteinDistance at __InjectedScript_ReaderArticleFinder.js:12:6770
│   │       ├── 0ms → 3.2ms (0.0% → 3.2%) domDistance at 12:2553
│   │       ├── 0ms → 3.2ms (0.0% → 3.2%, self 1.0% → 4.1% globally) normalizedElementTagName at 12:19601
│   │       └── 2.0ms → 0ms (2.0% → 0.0%) 2 more callees, led by (1.0% → 0.0%) bound 
│   ├── 10.4ms → 3.2ms (10.2% → 3.2%) adoptableMetadataBlock at 13:48923
│   │   └── 10.4ms → 3.2ms (10.2% → 3.2%, self 5.1% → 0.0%) updateArticleBylineAndDateElementsIfNecessary at 13:53699
│   │       └── … 5.2ms → 3.2ms (5.1% → 3.2%) trimmedInnerTextIgnoringTextTransform at __InjectedScript_ReaderArticleFinder.js:12:6561
│   └── 6.0ms → 7.0ms (5.9% → 6.9%) articleNode at 13:8074 …
├── 16.0ms (15.7%) flushCssBuffer at ./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:4:217
│   ├── 13.0ms → 12.0ms (12.8% → 11.7%) (anonymous) at 12:421
│   │   └── 13.0ms → 12.0ms (12.8% → 11.7%) runScript at 11:59
│   │       └── 13.0ms → 12.0ms (12.8% → 11.7%) 7 more callees, led by (6.9% → 7.8%) resources/skins.vector.js/skin.js at ./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:1:155
│   └── … 3.0ms → 4.0ms (3.0% → 3.9%, self 3.9% → 5.9% globally) insertBefore
├── 13.0ms → 12.0ms (12.8% → 11.7%) (anonymous) at ./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:45:636
│   └── 13.0ms → 12.0ms (12.8% → 11.7%) mightThrow at 44:918
│       └── 13.0ms → 12.0ms (12.8% → 11.7%) 9 more callees, led by (3.9%) (anonymous) at ./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:1:977
├── 1.0ms (1.0%) (program) at FormMetadata.js:1:1
│   └── 1.0ms (1.0%) FormMetadata at 3:16095
│       ├── 1.0ms → 0ms (1.0% → 0.0%) reduce
│       │   └── 1.0ms → 0ms (1.0% → 0.0%) (anonymous) at FormMetadata.js:3:16812
│       └── 0ms → 1.0ms (0.0% → 1.0%) queryAllBySelector at 3:7383 …
└── 20.0ms → 22.0ms (19.7% → 21.5%) 8 more root frames, led by (8.9% → 10.8%) formsAndMetadata at FormMetadata.js:3:82286
```

## Hottest functions

### Self time

#### Regressions

Functions with the largest increase in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |   Delta |           % |          Time | Samples | Function                            | Location                                                                                                      |
| ------: | ------: | ----------: | ------------: | ------: | ----------------------------------- | ------------------------------------------------------------------------------------------------------------- |
|     new | +3.23ms | 0.0% → 3.2% |   0ms → 3.2ms |   0 → 1 | `domDistance`                       | `__InjectedScript_ReaderArticleFinder.js:12:2553`                                                             |
|     new | +3.23ms | 0.0% → 3.2% |   0ms → 3.2ms |   0 → 1 | `elementLooksLikePartOfACarousel`   | `__InjectedScript_ReaderArticleFinder.js:12:8505`                                                             |
| +323.4% | +3.23ms | 1.0% → 4.1% | 1.0ms → 4.2ms |   1 → 2 | `normalizedElementTagName`          | `__InjectedScript_ReaderArticleFinder.js:12:19601`                                                            |
|     new | +3.23ms | 0.0% → 3.2% |   0ms → 3.2ms |   0 → 1 | `t`                                 | `__InjectedScript_ReaderArticleFinder.js:13:56642`                                                            |
|  +50.0% | +2.00ms | 3.9% → 5.9% | 4.0ms → 6.0ms |   4 → 6 | `insertBefore`                      | `<unknown>`                                                                                                   |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `(anonymous)`                       | `FormMetadata.js:3:77436`                                                                                     |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `(anonymous)`                       | `__InjectedScript_ReaderArticleFinder.js:12:26535`                                                            |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `(anonymous)`                       | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:5743`                          |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `(anonymous)`                       | `./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:1:24` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `(anonymous)`                       | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:106:794`                                  |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `(anonymous)`                       | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:2:91`                     |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `(anonymous)`                       | `./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:100`                            |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `(anonymous)`                       | `./w/load.php?lang=en&modules=mediawiki.api&skin=vector-2022&version=1yqeu:1:193`                             |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `(anonymous)`                       | `./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:1:613`                      |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `(anonymous)`                       | `./w/load.php?lang=en&modules=mmv.bootstrap&skin=vector-2022&version=176u6:1:24`                              |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `URL`                               | `<unknown>`                                                                                                   |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `[Symbol.match]`                    | `<unknown>`                                                                                                   |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `_collectStringFromNodeForPageScan` | `FormMetadata.js:3:18053`                                                                                     |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `_isAutoFillableTextField`          | `FormMetadata.js:3:38801`                                                                                     |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `add`                               | `<unknown>`                                                                                                   |

##### Standard library

|  Change |   Delta |           % |          Time | Samples | Function                                        | Location                                           |
| ------: | ------: | ----------: | ------------: | ------: | ----------------------------------------------- | -------------------------------------------------- |
|     new | +3.23ms | 0.0% → 3.2% |   0ms → 3.2ms |   0 → 1 | `domDistance`                                   | `__InjectedScript_ReaderArticleFinder.js:12:2553`  |
|     new | +3.23ms | 0.0% → 3.2% |   0ms → 3.2ms |   0 → 1 | `elementLooksLikePartOfACarousel`               | `__InjectedScript_ReaderArticleFinder.js:12:8505`  |
| +323.4% | +3.23ms | 1.0% → 4.1% | 1.0ms → 4.2ms |   1 → 2 | `normalizedElementTagName`                      | `__InjectedScript_ReaderArticleFinder.js:12:19601` |
|     new | +3.23ms | 0.0% → 3.2% |   0ms → 3.2ms |   0 → 1 | `t`                                             | `__InjectedScript_ReaderArticleFinder.js:13:56642` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `(anonymous)`                                   | `FormMetadata.js:3:77436`                          |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `(anonymous)`                                   | `__InjectedScript_ReaderArticleFinder.js:12:26535` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `[Symbol.match]`                                | `<unknown>`                                        |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `_collectStringFromNodeForPageScan`             | `FormMetadata.js:3:18053`                          |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `_isAutoFillableTextField`                      | `FormMetadata.js:3:38801`                          |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `add`                                           | `<unknown>`                                        |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `adjustArticleNodeUpwardIfNecessary`            | `__InjectedScript_ReaderArticleFinder.js:13:4514`  |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `autocompleteTokens`                            | `FormMetadata.js:3:5183`                           |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `getVisibleNonWhitespaceTextNodes`              | `__InjectedScript_ReaderArticleFinder.js:12:13801` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `pathFromAnchorWithoutLeadingSlash`             | `FormMetadata.js:3:8339`                           |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `pointsForDominantIframeHitTest`                | `__InjectedScript_ReaderArticleFinder.js:13:1191`  |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `scoreMultiplierForElementTagNameAndAttributes` | `__InjectedScript_ReaderArticleFinder.js:12:9696`  |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `stripCommonPrefix`                             | `FormMetadata.js:3:6253`                           |

##### Ours

| Change |   Delta |           % |        Time | Samples | Function                    | Location                                                                                                        |
| -----: | ------: | ----------: | ----------: | ------: | --------------------------- | --------------------------------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)`               | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:5743`                            |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)`               | `./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:1:24`   |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)`               | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:106:794`                                    |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)`               | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:2:91`                       |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)`               | `./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:100`                              |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)`               | `./w/load.php?lang=en&modules=mediawiki.api&skin=vector-2022&version=1yqeu:1:193`                               |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)`               | `./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:1:613`                        |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)`               | `./w/load.php?lang=en&modules=mmv.bootstrap&skin=vector-2022&version=176u6:1:24`                                |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `add`                       | `./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:4:368`                              |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `bindDismissOnClickOutside` | `./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:13:286`                       |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `createOptions`             | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:41:604`                                     |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `dataAttr`                  | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:51:398`                                     |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `each`                      | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105`                                      |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `escapeRegExp`              | `./w/load.php?lang=en&modules=mediawiki.util&skin=vector-2022&version=1vbcg:11:619`                             |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `execute`                   | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868`                               |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `filter`                    | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:404`                                     |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `find`                      | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:10:790`                                     |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `get`                       | `./w/load.php?lang=en&modules=mediawiki.cookie&skin=vector-2022&version=spq95:1:902`                            |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `getEditPageEditor`         | `./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:12:294` |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `init`                      | `./w/load.php?lang=en&modules=ext.uls.preferences&skin=vector-2022&version=11u78:1:342`                         |

##### Native

|  Change |   Delta |           % |          Time | Samples | Function                            | Location    |
| ------: | ------: | ----------: | ------------: | ------: | ----------------------------------- | ----------- |
|  +50.0% | +2.00ms | 3.9% → 5.9% | 4.0ms → 6.0ms |   4 → 6 | `insertBefore`                      | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `URL`                               | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `flatIntoArray`                     | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `getBoundingClientRect`             | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `getComputedStyle`                  | `<unknown>` |
|  +25.0% | +1.00ms | 3.9% → 4.9% | 4.0ms → 5.0ms |   4 → 5 | `getPropertyValue`                  | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `querySelector`                     | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `sendBeacon`                        | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `sortCompact`                       | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `stringSplitFast`                   | `<unknown>` |
| +100.0% | +1.00ms | 1.0% → 2.0% | 1.0ms → 2.0ms |   1 → 2 | `collectMatchingElementsInFlatTree` | `<unknown>` |

#### Improvements

Functions with the largest decrease in time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |   Delta |           % |          Time | Samples | Function                                        | Location                                                                                               |
| ------: | ------: | ----------: | ------------: | ------: | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| removed | -5.21ms | 5.1% → 0.0% |   5.2ms → 0ms |   1 → 0 | `levenshteinDistance`                           | `__InjectedScript_ReaderArticleFinder.js:12:6770`                                                      |
| removed | -5.21ms | 5.1% → 0.0% |   5.2ms → 0ms |   1 → 0 | `updateArticleBylineAndDateElementsIfNecessary` | `__InjectedScript_ReaderArticleFinder.js:13:53699`                                                     |
|  -37.9% | -1.97ms | 5.1% → 3.2% | 5.2ms → 3.2ms |       1 | `trimmedInnerTextIgnoringTextTransform`         | `__InjectedScript_ReaderArticleFinder.js:12:6561`                                                      |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                   | `FormMetadata.js:3:11837`                                                                              |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                   | `FormMetadata.js:3:16812`                                                                              |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:4:23`            |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:4502`                   |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:24 → 11:203`       |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:24`                     |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=ext.uls.interface&skin=vector-2022&version=pe1oy:1:171`                  |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=ext.visualEditor.core.utils.parsing&skin=vector-2022&version=962r8:1:86` |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:420`                             |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:790`                            |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:782`                            |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                   | `./w/load.php?lang=en&modules=mediawiki.toc&skin=vector-2022&version=i14xp:1:791`                      |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                   | `./wiki/Profiling_(computer_programming):6:19`                                                         |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `Set`                                           | `<unknown>`                                                                                            |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `Title`                                         | `./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:4:472`                    |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `Title.js`                                      | `./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:1:105`                    |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `_createLogicalFormsForControls`                | `FormMetadata.js:3:23832`                                                                              |

##### Standard library

|  Change |   Delta |           % |          Time | Samples | Function                                           | Location                                           |
| ------: | ------: | ----------: | ------------: | ------: | -------------------------------------------------- | -------------------------------------------------- |
| removed | -5.21ms | 5.1% → 0.0% |   5.2ms → 0ms |   1 → 0 | `levenshteinDistance`                              | `__InjectedScript_ReaderArticleFinder.js:12:6770`  |
| removed | -5.21ms | 5.1% → 0.0% |   5.2ms → 0ms |   1 → 0 | `updateArticleBylineAndDateElementsIfNecessary`    | `__InjectedScript_ReaderArticleFinder.js:13:53699` |
|  -37.9% | -1.97ms | 5.1% → 3.2% | 5.2ms → 3.2ms |       1 | `trimmedInnerTextIgnoringTextTransform`            | `__InjectedScript_ReaderArticleFinder.js:12:6561`  |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                      | `FormMetadata.js:3:11837`                          |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)`                                      | `FormMetadata.js:3:16812`                          |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `Set`                                              | `<unknown>`                                        |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `_createLogicalFormsForControls`                   | `FormMetadata.js:3:23832`                          |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `_findHiddenUsernameElement`                       | `FormMetadata.js:3:75498`                          |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `_looksLikeOneTimeCodeField`                       | `FormMetadata.js:3:42732`                          |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `elementIsHidingContentDueToContentVisibilityAuto` | `__InjectedScript_ReaderArticleFinder.js:12:5112`  |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `exec`                                             | `<unknown>`                                        |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `fontSizeFromComputedStyle`                        | `__InjectedScript_ReaderArticleFinder.js:12:2819`  |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `forEach`                                          | `<unknown>`                                        |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `hasClassMatchingRegexp`                           | `__InjectedScript_ReaderArticleFinder.js:12:18852` |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `push`                                             | `<unknown>`                                        |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `scoreDensity`                                     | `__InjectedScript_ReaderArticleFinder.js:12:28071` |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `usableTextNodesInElement`                         | `__InjectedScript_ReaderArticleFinder.js:12:29085` |
|  -50.0% | -1.00ms | 2.0% → 1.0% | 2.0ms → 1.0ms |   2 → 1 | `cachedElementBoundingRect`                        | `__InjectedScript_ReaderArticleFinder.js:12:5336`  |
|  -33.3% | -1.00ms | 3.0% → 2.0% | 3.0ms → 2.0ms |   3 → 2 | `stringsMatchAnyRegularExpressions`                | `FormMetadata.js:3:8216`                           |

##### Ours

|  Change |   Delta |           % |        Time | Samples | Function         | Location                                                                                               |
| ------: | ------: | ----------: | ----------: | ------: | ---------------- | ------------------------------------------------------------------------------------------------------ |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)`    | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:4:23`            |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)`    | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:4502`                   |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)`    | `./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:24 → 11:203`       |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)`    | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:24`                     |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)`    | `./w/load.php?lang=en&modules=ext.uls.interface&skin=vector-2022&version=pe1oy:1:171`                  |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)`    | `./w/load.php?lang=en&modules=ext.visualEditor.core.utils.parsing&skin=vector-2022&version=962r8:1:86` |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)`    | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:420`                             |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)`    | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:790`                            |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)`    | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:782`                            |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)`    | `./w/load.php?lang=en&modules=mediawiki.toc&skin=vector-2022&version=i14xp:1:791`                      |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)`    | `./wiki/Profiling_(computer_programming):6:19`                                                         |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `Title`          | `./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:4:472`                    |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `Title.js`       | `./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:1:105`                    |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `add`            | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:42:286`                            |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `buildEvent`     | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:16:842`                   |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `buildFragment`  | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:59:231`                            |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `cleanData`      | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:76:830`                            |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `doMaintenance`  | `./w/load.php?lang=en&modules=ext.centralNotice.startUp&skin=vector-2022&version=bw1m8:3:383`          |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `eventSender.js` | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:10:28`                    |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `exists`         | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:2:500`                       |

##### Native

|  Change |   Delta |           % |        Time | Samples | Function                   | Location    |
| ------: | ------: | ----------: | ----------: | ------: | -------------------------- | ----------- |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `addEventListener`         | `<unknown>` |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `bound `                   | `<unknown>` |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `bound setupEventHandlers` | `<unknown>` |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `nodeAtPoint`              | `<unknown>` |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `setAttribute`             | `<unknown>` |

#### Lines

Lines with the largest change in contribution to each function's self time.

##### `elementLooksLikePartOfACarousel` (`__InjectedScript_ReaderArticleFinder.js:12:8505`)

| Change |   Delta |             % |        Time | Samples | Location                                     |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------------------------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `normalizedElementTagName` (`__InjectedScript_ReaderArticleFinder.js:12:19601`)

|  Change |   Delta |      % |          Time | Samples | Location                                     |
| ------: | ------: | -----: | ------------: | ------: | -------------------------------------------- |
| +323.4% | +3.23ms | 100.0% | 1.0ms → 4.2ms |   1 → 2 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `t` (`__InjectedScript_ReaderArticleFinder.js:13:56642`)

| Change |   Delta |             % |        Time | Samples | Location                                     |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------------------------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `__InjectedScript_ReaderArticleFinder.js:13` |

##### `(anonymous)` (`FormMetadata.js:3:77436`)

| Change |   Delta |             % |        Time | Samples | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `FormMetadata.js:3` |

##### `(anonymous)` (`__InjectedScript_ReaderArticleFinder.js:12:26535`)

| Change |   Delta |             % |        Time | Samples | Location                                     |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:5743`)

| Change |   Delta |             % |        Time | Samples | Location                                                                        |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:106:794`)

| Change |   Delta |             % |        Time | Samples | Location                                                                 |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------------------------------------------------------ |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:107` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:2:91`)

| Change |   Delta |             % |        Time | Samples | Location                                                                               |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:2` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:100`)

| Change |   Delta |             % |        Time | Samples | Location                                                                       |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------------------------------------------------------------ |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1` |

##### `[Symbol.match]` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Location |
| -----: | ------: | ------------: | ----------: | ------: | -------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | 1        |

##### `_isAutoFillableTextField` (`FormMetadata.js:3:38801`)

| Change |   Delta |             % |        Time | Samples | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `FormMetadata.js:3` |

##### `pathFromAnchorWithoutLeadingSlash` (`FormMetadata.js:3:8339`)

| Change |   Delta |             % |        Time | Samples | Location            |
| -----: | ------: | ------------: | ----------: | ------: | ------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `FormMetadata.js:3` |

##### `pointsForDominantIframeHitTest` (`__InjectedScript_ReaderArticleFinder.js:13:1191`)

| Change |   Delta |             % |        Time | Samples | Location                                     |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `__InjectedScript_ReaderArticleFinder.js:13` |

##### `scoreMultiplierForElementTagNameAndAttributes` (`__InjectedScript_ReaderArticleFinder.js:12:9696`)

| Change |   Delta |             % |        Time | Samples | Location                                     |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `escapeRegExp` (`./w/load.php?lang=en&modules=mediawiki.util&skin=vector-2022&version=1vbcg:11:619`)

| Change |   Delta |             % |        Time | Samples | Location                                                                        |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `./w/load.php?lang=en&modules=mediawiki.util&skin=vector-2022&version=1vbcg:11` |

##### `execute` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868`)

| Change |   Delta |             % |        Time | Samples | Location                                                                      |
| -----: | ------: | ------------: | ----------: | ------: | ----------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:12` |

##### `find` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:10:790`)

| Change |   Delta |             % |        Time | Samples | Location                                                                |
| -----: | ------: | ------------: | ----------: | ------: | ----------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:10` |

##### `levenshteinDistance` (`__InjectedScript_ReaderArticleFinder.js:12:6770`)

|  Change |   Delta |             % |        Time | Samples | Location                                     |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------------------------- |
| removed | -5.21ms | 100.0% → 0.0% | 5.2ms → 0ms |   1 → 0 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `trimmedInnerTextIgnoringTextTransform` (`__InjectedScript_ReaderArticleFinder.js:12:6561`)

| Change |   Delta |      % |          Time | Samples | Location                                     |
| -----: | ------: | -----: | ------------: | ------: | -------------------------------------------- |
| -37.9% | -1.97ms | 100.0% | 5.2ms → 3.2ms |       1 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `(anonymous)` (`FormMetadata.js:3:11837`)

|  Change |   Delta |             % |        Time | Samples | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `FormMetadata.js:3` |

##### `(anonymous)` (`FormMetadata.js:3:16812`)

|  Change |   Delta |             % |        Time | Samples | Location            |
| ------: | ------: | ------------: | ----------: | ------: | ------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `FormMetadata.js:3` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:790`)

|  Change |   Delta |             % |        Time | Samples | Location                                                                |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:782`)

|  Change |   Delta |             % |        Time | Samples | Location                                                                |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.toc&skin=vector-2022&version=i14xp:1:791`)

|  Change |   Delta |             % |        Time | Samples | Location                                                                      |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `./w/load.php?lang=en&modules=mediawiki.toc&skin=vector-2022&version=i14xp:1` |

##### `Title` (`./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:4:472`)

|  Change |   Delta |             % |        Time | Samples | Location                                                                        |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:4` |

##### `elementIsHidingContentDueToContentVisibilityAuto` (`__InjectedScript_ReaderArticleFinder.js:12:5112`)

|  Change |   Delta |             % |        Time | Samples | Location                                     |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `forEach` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Location |
| ------: | ------: | ------------: | ----------: | ------: | -------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | 1        |

##### `hasClassMatchingRegexp` (`__InjectedScript_ReaderArticleFinder.js:12:18852`)

|  Change |   Delta |             % |        Time | Samples | Location                                     |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `cachedElementBoundingRect` (`__InjectedScript_ReaderArticleFinder.js:12:5336`)

| Change |   Delta |      % |          Time | Samples | Location                                     |
| -----: | ------: | -----: | ------------: | ------: | -------------------------------------------- |
| -50.0% | -1.00ms | 100.0% | 2.0ms → 1.0ms |   2 → 1 | `__InjectedScript_ReaderArticleFinder.js:12` |

##### `stringsMatchAnyRegularExpressions` (`FormMetadata.js:3:8216`)

| Change |   Delta |      % |          Time | Samples | Location            |
| -----: | ------: | -----: | ------------: | ------: | ------------------- |
| -33.3% | -1.00ms | 100.0% | 3.0ms → 2.0ms |   3 → 2 | `FormMetadata.js:3` |

##### `exists` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:2:500`)

|  Change |   Delta |             % |        Time | Samples | Location                                                                     |
| ------: | ------: | ------------: | ----------: | ------: | ---------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:2` |

#### Callers

Callers with the largest change in contribution to each function's self time. Inlining can make caller attribution imprecise.

##### `domDistance` (`__InjectedScript_ReaderArticleFinder.js:12:2553`)

| Change |   Delta |             % |        Time | Samples | Caller                    | Location                                           |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------- | -------------------------------------------------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |

##### `elementLooksLikePartOfACarousel` (`__InjectedScript_ReaderArticleFinder.js:12:8505`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                           |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | -------------------------------------------------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `(anonymous)` | `__InjectedScript_ReaderArticleFinder.js:12:25480` |

##### `normalizedElementTagName` (`__InjectedScript_ReaderArticleFinder.js:12:19601`)

|  Change |   Delta |             % |        Time | Samples | Caller                    | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------- | -------------------------------------------------- |
|     new | +3.23ms |  0.0% → 76.4% | 0ms → 3.2ms |   0 → 1 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `findCandidateElements`   | `__InjectedScript_ReaderArticleFinder.js:13:56785` |
|     new | +1.00ms |  0.0% → 23.6% | 0ms → 1.0ms |   0 → 1 | `i`                       | `__InjectedScript_ReaderArticleFinder.js:12:29250` |

##### `t` (`__InjectedScript_ReaderArticleFinder.js:13:56642`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | ----------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `sortMerge` | `<unknown>` |

##### `insertBefore` (`<unknown>`)

|  Change |   Delta |             % |          Time | Samples | Caller        | Location                                                                         |
| ------: | ------: | ------------: | ------------: | ------: | ------------- | -------------------------------------------------------------------------------- |
|  +33.3% | +1.00ms | 75.0% → 66.7% | 3.0ms → 4.0ms |   3 → 4 | `addToHead`   | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:3:909` |
| +100.0% | +1.00ms | 25.0% → 33.3% | 1.0ms → 2.0ms |   1 → 2 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:77:868`      |

##### `(anonymous)` (`FormMetadata.js:3:77436`)

| Change |   Delta |             % |        Time | Samples | Caller                                          | Location                  |
| -----: | ------: | ------------: | ----------: | ------: | ----------------------------------------------- | ------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `_indexOfFormWithHighestScoreIfGreaterThanZero` | `FormMetadata.js:3:78192` |

##### `(anonymous)` (`__InjectedScript_ReaderArticleFinder.js:12:26535`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                           |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | -------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `__InjectedScript_ReaderArticleFinder.js:12:26177` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:5743`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                              |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:35993` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:1:24`)

| Change |   Delta |             % |        Time | Samples | Caller | Location                                                                          |
| -----: | ------: | ------------: | ----------: | ------: | ------ | --------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `impl` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:106:794`)

| Change |   Delta |             % |        Time | Samples | Caller | Location                                                                   |
| -----: | ------: | ------------: | ----------: | ------: | ------ | -------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `each` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:2:91`)

| Change |   Delta |             % |        Time | Samples | Caller | Location                                                                   |
| -----: | ------: | ------------: | ----------: | ------: | ------ | -------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `each` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:100`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                          |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | --------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:65` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.api&skin=vector-2022&version=1yqeu:1:193`)

| Change |   Delta |             % |        Time | Samples | Caller                                 | Location                                                                          |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------------------- | --------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `resources/src/mediawiki.api/index.js` | `./w/load.php?lang=en&modules=mediawiki.api&skin=vector-2022&version=1yqeu:1:159` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:1:613`)

| Change |   Delta |             % |        Time | Samples | Caller | Location                                                                           |
| -----: | ------: | ------------: | ----------: | ------: | ------ | ---------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `fire` | `./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:4:823` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mmv.bootstrap&skin=vector-2022&version=176u6:1:24`)

| Change |   Delta |             % |        Time | Samples | Caller | Location                                                                          |
| -----: | ------: | ------------: | ----------: | ------: | ------ | --------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `impl` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205` |

##### `URL` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                                         |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------------------ |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.visualEditor.targetLoader&skin=vector-2022&version=1m9dx:9:10` |

##### `[Symbol.match]` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller  | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ------- | ----------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `match` | `<unknown>` |

##### `_collectStringFromNodeForPageScan` (`FormMetadata.js:3:18053`)

| Change |   Delta |             % |        Time | Samples | Caller                                           | Location                  |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------------------------------ | ------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `_dataForComputingMatchFromPageScanAfterElement` | `FormMetadata.js:3:22137` |

##### `_isAutoFillableTextField` (`FormMetadata.js:3:38801`)

| Change |   Delta |             % |        Time | Samples | Caller                            | Location                  |
| -----: | ------: | ------------: | ----------: | ------: | --------------------------------- | ------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `_looksLikeCreditCardNumberField` | `FormMetadata.js:3:38899` |

##### `add` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller            | Location                                                                            |
| -----: | ------: | ------------: | ----------: | ------: | ----------------- | ----------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `activateSection` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:26:25` |

##### `adjustArticleNodeUpwardIfNecessary` (`__InjectedScript_ReaderArticleFinder.js:13:4514`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                          |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `articleNode` | `__InjectedScript_ReaderArticleFinder.js:13:8074` |

##### `autocompleteTokens` (`FormMetadata.js:3:5183`)

| Change |   Delta |             % |        Time | Samples | Caller                    | Location                  |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------- | ------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `_collectControlMetadata` | `FormMetadata.js:3:46804` |

##### `getVisibleNonWhitespaceTextNodes` (`__InjectedScript_ReaderArticleFinder.js:12:13801`)

| Change |   Delta |             % |        Time | Samples | Caller                                 | Location                                           |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------------------- | -------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `elementContainsEnoughTextOfSameStyle` | `__InjectedScript_ReaderArticleFinder.js:13:62686` |

##### `pathFromAnchorWithoutLeadingSlash` (`FormMetadata.js:3:8339`)

| Change |   Delta |             % |        Time | Samples | Caller                                                         | Location                  |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------------------------------------------- | ------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `_stringsToEvaluateToDetermineIfElementIsFollowedByAffordance` | `FormMetadata.js:3:21490` |

##### `pointsForDominantIframeHitTest` (`__InjectedScript_ReaderArticleFinder.js:13:1191`)

| Change |   Delta |             % |        Time | Samples | Caller                  | Location                                          |
| -----: | ------: | ------------: | ----------: | ------: | ----------------------- | ------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `dominantContentIframe` | `__InjectedScript_ReaderArticleFinder.js:13:1342` |

##### `scoreMultiplierForElementTagNameAndAttributes` (`__InjectedScript_ReaderArticleFinder.js:12:9696`)

| Change |   Delta |             % |        Time | Samples | Caller                                                | Location                                           |
| -----: | ------: | ------------: | ----------: | ------: | ----------------------------------------------------- | -------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `calculateElementTagNameAndAttributesScoreMultiplier` | `__InjectedScript_ReaderArticleFinder.js:12:27497` |

##### `stripCommonPrefix` (`FormMetadata.js:3:6253`)

| Change |   Delta |             % |        Time | Samples | Caller                                                | Location                  |
| -----: | ------: | ------------: | ----------: | ------: | ----------------------------------------------------- | ------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `_trailingArgumentsForCollectControlMetadataFunction` | `FormMetadata.js:3:62267` |

##### `add` (`./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:4:368`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                                          |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=wikibase.databox.fromWikidata&skin=vector-2022&version=9kykt:1:128` |

##### `bindDismissOnClickOutside` (`./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:13:286`)

| Change |   Delta |             % |        Time | Samples | Caller | Location                                                                                  |
| -----: | ------: | ------------: | ----------: | ------: | ------ | ----------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `bind` | `./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:14:186` |

##### `createOptions` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:41:604`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                    |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | --------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:41:751` |

##### `dataAttr` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:51:398`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                    |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | --------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:52:564` |

##### `each` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                   |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | -------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:420` |

##### `escapeRegExp` (`./w/load.php?lang=en&modules=mediawiki.util&skin=vector-2022&version=1vbcg:11:619`)

| Change |   Delta |             % |        Time | Samples | Caller | Location                                                                           |
| -----: | ------: | ------------: | ----------: | ------: | ------ | ---------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `get`  | `./w/load.php?lang=en&modules=mediawiki.user&skin=vector-2022&version=163ne:4:740` |

##### `execute` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868`)

| Change |   Delta |             % |        Time | Samples | Caller          | Location                                                                         |
| -----: | ------: | ------------: | ----------: | ------: | --------------- | -------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `doPropagation` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:5:254` |

##### `filter` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:404`)

| Change |   Delta |             % |        Time | Samples | Caller | Location                                                                                      |
| -----: | ------: | ------------: | ----------: | ------: | ------ | --------------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `init` | `./w/load.php?lang=en&modules=mediawiki.page.watch.ajax&skin=vector-2022&version=1rpbn:3:897` |

##### `find` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:10:790`)

| Change |   Delta |             % |        Time | Samples | Caller | Location                                                                   |
| -----: | ------: | ------------: | ----------: | ------: | ------ | -------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `find` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:63` |

##### `get` (`./w/load.php?lang=en&modules=mediawiki.cookie&skin=vector-2022&version=spq95:1:902`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location                                                                           |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | ---------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `sessionId` | `./w/load.php?lang=en&modules=mediawiki.user&skin=vector-2022&version=163ne:3:628` |

##### `getEditPageEditor` (`./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:12:294`)

| Change |   Delta |             % |        Time | Samples | Caller                       | Location                                                                                                        |
| -----: | ------: | ------------: | ----------: | ------: | ---------------------------- | --------------------------------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `getAvailableEditPageEditor` | `./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:12:818` |

##### `init` (`./w/load.php?lang=en&modules=ext.uls.preferences&skin=vector-2022&version=11u78:1:342`)

| Change |   Delta |             % |        Time | Samples | Caller           | Location                                                                                |
| -----: | ------: | ------------: | ----------: | ------: | ---------------- | --------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `ULSPreferences` | `./w/load.php?lang=en&modules=ext.uls.preferences&skin=vector-2022&version=11u78:1:163` |

##### `flatIntoArray` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ------ | ----------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `flat` | `<unknown>` |

##### `getBoundingClientRect` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller                      | Location                                          |
| -----: | ------: | ------------: | ----------: | ------: | --------------------------- | ------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `cachedElementBoundingRect` | `__InjectedScript_ReaderArticleFinder.js:12:5336` |

##### `getComputedStyle` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                  |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `FormMetadata.js:3:11837` |

##### `getPropertyValue` (`<unknown>`)

| Change |   Delta |      % |          Time | Samples | Caller                   | Location                                                                            |
| -----: | ------: | -----: | ------------: | ------: | ------------------------ | ----------------------------------------------------------------------------------- |
| +25.0% | +1.00ms | 100.0% | 4.0ms → 5.0ms |   4 → 5 | `getHeadingScrollOffset` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:5:840` |

##### `querySelector` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller                  | Location                                                                             |
| -----: | ------: | ------------: | ----------: | ------: | ----------------------- | ------------------------------------------------------------------------------------ |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `addPortletLinkHandler` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:55:613` |

##### `sendBeacon` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller         | Location                                                                             |
| -----: | ------: | ------------: | ----------: | ------: | -------------- | ------------------------------------------------------------------------------------ |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `doSendEvents` | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:10:181` |

##### `sortCompact` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ------ | ----------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `sort` | `<unknown>` |

##### `stringSplitFast` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller                    | Location                                           |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------- | -------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `pathComponentsForAnchor` | `__InjectedScript_ReaderArticleFinder.js:12:19328` |

##### `collectMatchingElementsInFlatTree` (`<unknown>`)

|  Change |   Delta |      % |          Time | Samples | Caller               | Location                 |
| ------: | ------: | -----: | ------------: | ------: | -------------------- | ------------------------ |
| +100.0% | +1.00ms | 100.0% | 1.0ms → 2.0ms |   1 → 2 | `queryAllBySelector` | `FormMetadata.js:3:7383` |

##### `levenshteinDistance` (`__InjectedScript_ReaderArticleFinder.js:12:6770`)

|  Change |   Delta |             % |        Time | Samples | Caller             | Location                                          |
| ------: | ------: | ------------: | ----------: | ------: | ------------------ | ------------------------------------------------- |
| removed | -5.21ms | 100.0% → 0.0% | 5.2ms → 0ms |   1 → 0 | `stringSimilarity` | `__InjectedScript_ReaderArticleFinder.js:12:7091` |

##### `updateArticleBylineAndDateElementsIfNecessary` (`__InjectedScript_ReaderArticleFinder.js:13:53699`)

|  Change |   Delta |             % |        Time | Samples | Caller                   | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------ | -------------------------------------------------- |
| removed | -5.21ms | 100.0% → 0.0% | 5.2ms → 0ms |   1 → 0 | `adoptableMetadataBlock` | `__InjectedScript_ReaderArticleFinder.js:13:48923` |

##### `trimmedInnerTextIgnoringTextTransform` (`__InjectedScript_ReaderArticleFinder.js:12:6561`)

| Change |   Delta |      % |          Time | Samples | Caller                                     | Location                                           |
| -----: | ------: | -----: | ------------: | ------: | ------------------------------------------ | -------------------------------------------------- |
| -37.9% | -1.97ms | 100.0% | 5.2ms → 3.2ms |       1 | `findArticleBylineElementWithoutRejection` | `__InjectedScript_ReaderArticleFinder.js:13:50372` |

##### `(anonymous)` (`FormMetadata.js:3:11837`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                  |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `FormMetadata.js:3:14331` |

##### `(anonymous)` (`FormMetadata.js:3:16812`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location    |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `reduce` | `<unknown>` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:4:23`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:1:75` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:4502`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                              |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:35993` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:11:203`)

|  Change |   Delta |             % |        Time | Samples | Caller | Location                                                                          |
| ------: | ------: | ------------: | ----------: | ------: | ------ | --------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `impl` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:24`)

|  Change |   Delta |             % |        Time | Samples | Caller | Location                                                                          |
| ------: | ------: | ------------: | ----------: | ------: | ------ | --------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `impl` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.uls.interface&skin=vector-2022&version=pe1oy:1:171`)

|  Change |   Delta |             % |        Time | Samples | Caller                    | Location                                                                              |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------- | ------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `js/ext.uls.interface.js` | `./w/load.php?lang=en&modules=ext.uls.interface&skin=vector-2022&version=pe1oy:1:137` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.core.utils.parsing&skin=vector-2022&version=962r8:1:86`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location                                                                         |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:420`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                  |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:92` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:790`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location                                                                   |
| ------: | ------: | ------------: | ----------: | ------: | -------- | -------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `jQuery` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:2:599` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:782`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ---------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:6:847` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.toc&skin=vector-2022&version=i14xp:1:791`)

|  Change |   Delta |             % |        Time | Samples | Caller | Location                                                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------ | ---------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `fire` | `./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:4:823` |

##### `(anonymous)` (`./wiki/Profiling_(computer_programming):6:19`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location                                       |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | ---------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(program)` | `./wiki/Profiling_(computer_programming):6:10` |

##### `Set` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller                           | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------------- | -------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `findArticleByVisualExamination` | `__InjectedScript_ReaderArticleFinder.js:13:63913` |

##### `Title` (`./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:4:472`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                                                        |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | --------------------------------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:21:582` |

##### `Title.js` (`./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:1:105`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location                                                                         |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `_createLogicalFormsForControls` (`FormMetadata.js:3:23832`)

|  Change |   Delta |             % |        Time | Samples | Caller                | Location                  |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_logicalFormsInPage` | `FormMetadata.js:3:27143` |

##### `_findHiddenUsernameElement` (`FormMetadata.js:3:75498`)

|  Change |   Delta |             % |        Time | Samples | Caller                 | Location                  |
| ------: | ------: | ------------: | ----------: | ------: | ---------------------- | ------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_collectFormMetadata` | `FormMetadata.js:3:62833` |

##### `_looksLikeOneTimeCodeField` (`FormMetadata.js:3:42732`)

|  Change |   Delta |             % |        Time | Samples | Caller                    | Location                  |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------- | ------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_collectControlMetadata` | `FormMetadata.js:3:46804` |

##### `elementIsHidingContentDueToContentVisibilityAuto` (`__InjectedScript_ReaderArticleFinder.js:12:5112`)

|  Change |   Delta |             % |        Time | Samples | Caller                      | Location                                          |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------- | ------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `cachedElementBoundingRect` | `__InjectedScript_ReaderArticleFinder.js:12:5336` |

##### `exec` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | --------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `tokenize` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:27:121` |

##### `fontSizeFromComputedStyle` (`__InjectedScript_ReaderArticleFinder.js:12:2819`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | -------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `__InjectedScript_ReaderArticleFinder.js:12:26535` |

##### `forEach` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                                                          |
| ------: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `enqueue` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:255` |

##### `hasClassMatchingRegexp` (`__InjectedScript_ReaderArticleFinder.js:12:18852`)

|  Change |   Delta |             % |        Time | Samples | Caller                    | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------- | -------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |

##### `push` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller                              | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------------------- | -------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `findExtraArticleCandidateElements` | `__InjectedScript_ReaderArticleFinder.js:13:57439` |

##### `scoreDensity` (`__InjectedScript_ReaderArticleFinder.js:12:28071`)

|  Change |   Delta |             % |        Time | Samples | Caller                              | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ----------------------------------- | -------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `shouldDisqualifyDueToScoreDensity` | `__InjectedScript_ReaderArticleFinder.js:12:30545` |

##### `usableTextNodesInElement` (`__InjectedScript_ReaderArticleFinder.js:12:29085`)

|  Change |   Delta |             % |        Time | Samples | Caller             | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------------------ | -------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `CandidateElement` | `__InjectedScript_ReaderArticleFinder.js:12:25119` |

##### `cachedElementBoundingRect` (`__InjectedScript_ReaderArticleFinder.js:12:5336`)

|  Change |   Delta |            % |        Time | Samples | Caller        | Location                                           |
| ------: | ------: | -----------: | ----------: | ------: | ------------- | -------------------------------------------------- |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `__InjectedScript_ReaderArticleFinder.js:12:25480` |

##### `stringsMatchAnyRegularExpressions` (`FormMetadata.js:3:8216`)

| Change |   Delta |      % |          Time | Samples | Caller                                                | Location                  |
| -----: | ------: | -----: | ------------: | ------: | ----------------------------------------------------- | ------------------------- |
| -33.3% | -1.00ms | 100.0% | 3.0ms → 2.0ms |   3 → 2 | `_isElementFollowedByForgotUserNameOrEmailAffordance` | `FormMetadata.js:3:19474` |

##### `add` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:42:286`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | --------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:515` |

##### `buildEvent` (`./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:16:842`)

|  Change |   Delta |             % |        Time | Samples | Caller | Location                                                                             |
| ------: | ------: | ------------: | ----------: | ------: | ------ | ------------------------------------------------------------------------------------ |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `send` | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:16:355` |

##### `buildFragment` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:59:231`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | --------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `domManip` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:74:285` |

##### `cleanData` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:76:830`)

|  Change |   Delta |             % |        Time | Samples | Caller  | Location                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | ------- | --------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `empty` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:78:292` |

##### `doMaintenance` (`./w/load.php?lang=en&modules=ext.centralNotice.startUp&skin=vector-2022&version=bw1m8:3:383`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                          |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | --------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:558` |

##### `eventSender.js` (`./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:10:28`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                                                         |
| ------: | ------: | ------------: | ----------: | ------: | --------- | -------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `require` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:8:344` |

##### `exists` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:2:500`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                           |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | ---------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `toString` | `./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:1:807` |

##### `addEventListener` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                                 |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ---------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:56:313` |

##### `bound ` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller                    | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------- | -------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |

##### `bound setupEventHandlers` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller       | Location                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | ------------ | --------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `mightThrow` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918` |

##### `nodeAtPoint` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller           | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ---------------- | -------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `elementAtPoint` | `__InjectedScript_ReaderArticleFinder.js:12:10176` |

##### `setAttribute` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                                  |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ----------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:2:91` |

### Total time

Every value includes callees.

#### Regressions

Functions with the largest increase in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |   Delta |             % |            Time | Samples | Function                                      | Location                                                                          |
| ------: | ------: | ------------: | --------------: | ------: | --------------------------------------------- | --------------------------------------------------------------------------------- |
| +546.8% | +5.47ms |   1.0% → 6.3% |   1.0ms → 6.5ms |   1 → 2 | `extraArticleNode`                            | `__InjectedScript_ReaderArticleFinder.js:13:8749`                                 |
| +182.3% | +5.47ms |   3.0% → 8.3% |   3.0ms → 8.5ms |   3 → 4 | `findExtraArticle`                            | `__InjectedScript_ReaderArticleFinder.js:13:55651`                                |
|  +57.6% | +4.73ms |  8.1% → 12.7% |  8.2ms → 12.9ms |       4 | `articleTitle`                                | `__InjectedScript_ReaderArticleFinder.js:13:39565`                                |
|  +57.6% | +4.73ms |  8.1% → 12.7% |  8.2ms → 12.9ms |       4 | `articleTitleInformation`                     | `__InjectedScript_ReaderArticleFinder.js:13:39662`                                |
|     new | +4.23ms |   0.0% → 4.1% |     0ms → 4.2ms |   0 → 2 | `sort`                                        | `<unknown>`                                                                       |
| +323.4% | +3.23ms |   1.0% → 4.1% |   1.0ms → 4.2ms |   1 → 2 | `(anonymous)`                                 | `__InjectedScript_ReaderArticleFinder.js:12:25480`                                |
|     new | +3.23ms |   0.0% → 3.2% |     0ms → 3.2ms |   0 → 1 | `domDistance`                                 | `__InjectedScript_ReaderArticleFinder.js:12:2553`                                 |
|     new | +3.23ms |   0.0% → 3.2% |     0ms → 3.2ms |   0 → 1 | `elementLooksLikePartOfACarousel`             | `__InjectedScript_ReaderArticleFinder.js:12:8505`                                 |
| +323.4% | +3.23ms |   1.0% → 4.1% |   1.0ms → 4.2ms |   1 → 2 | `normalizedElementTagName`                    | `__InjectedScript_ReaderArticleFinder.js:12:19601`                                |
|     new | +3.23ms |   0.0% → 3.2% |     0ms → 3.2ms |   0 → 1 | `sortCandidateElementsInDescendingScoreOrder` | `__InjectedScript_ReaderArticleFinder.js:13:56628`                                |
|     new | +3.23ms |   0.0% → 3.2% |     0ms → 3.2ms |   0 → 1 | `sortMerge`                                   | `<unknown>`                                                                       |
|     new | +3.23ms |   0.0% → 3.2% |     0ms → 3.2ms |   0 → 1 | `sortMergeSort`                               | `<unknown>`                                                                       |
|     new | +3.23ms |   0.0% → 3.2% |     0ms → 3.2ms |   0 → 1 | `t`                                           | `__InjectedScript_ReaderArticleFinder.js:13:56642`                                |
|  +23.1% | +3.00ms | 12.8% → 15.7% | 13.0ms → 16.0ms | 13 → 16 | `doPropagation`                               | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:5:254`  |
|  +37.5% | +3.00ms |  7.9% → 10.8% |  8.0ms → 11.0ms |  8 → 11 | `each`                                        | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105`        |
|  +25.0% | +3.00ms | 11.8% → 14.7% | 12.0ms → 15.0ms | 12 → 15 | `execute`                                     | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868` |
| +100.0% | +3.00ms |   3.0% → 5.9% |   3.0ms → 6.0ms |   3 → 6 | `forEach`                                     | `<unknown>`                                                                       |
| +111.7% | +2.23ms |   2.0% → 4.1% |   2.0ms → 4.2ms |       2 | `findExtraArticleCandidateElements`           | `__InjectedScript_ReaderArticleFinder.js:13:57439`                                |
| +200.0% | +2.00ms |   1.0% → 2.9% |   1.0ms → 3.0ms |   1 → 3 | `CandidateElement`                            | `__InjectedScript_ReaderArticleFinder.js:12:25119`                                |
|  +22.2% | +2.00ms |  8.9% → 10.8% |  9.0ms → 11.0ms |  9 → 11 | `_collectMetadata`                            | `FormMetadata.js:3:78950`                                                         |

##### Standard library

|  Change |   Delta |            % |           Time | Samples | Function                                                       | Location                                           |
| ------: | ------: | -----------: | -------------: | ------: | -------------------------------------------------------------- | -------------------------------------------------- |
| +546.8% | +5.47ms |  1.0% → 6.3% |  1.0ms → 6.5ms |   1 → 2 | `extraArticleNode`                                             | `__InjectedScript_ReaderArticleFinder.js:13:8749`  |
| +182.3% | +5.47ms |  3.0% → 8.3% |  3.0ms → 8.5ms |   3 → 4 | `findExtraArticle`                                             | `__InjectedScript_ReaderArticleFinder.js:13:55651` |
|  +57.6% | +4.73ms | 8.1% → 12.7% | 8.2ms → 12.9ms |       4 | `articleTitle`                                                 | `__InjectedScript_ReaderArticleFinder.js:13:39565` |
|  +57.6% | +4.73ms | 8.1% → 12.7% | 8.2ms → 12.9ms |       4 | `articleTitleInformation`                                      | `__InjectedScript_ReaderArticleFinder.js:13:39662` |
|     new | +4.23ms |  0.0% → 4.1% |    0ms → 4.2ms |   0 → 2 | `sort`                                                         | `<unknown>`                                        |
| +323.4% | +3.23ms |  1.0% → 4.1% |  1.0ms → 4.2ms |   1 → 2 | `(anonymous)`                                                  | `__InjectedScript_ReaderArticleFinder.js:12:25480` |
|     new | +3.23ms |  0.0% → 3.2% |    0ms → 3.2ms |   0 → 1 | `domDistance`                                                  | `__InjectedScript_ReaderArticleFinder.js:12:2553`  |
|     new | +3.23ms |  0.0% → 3.2% |    0ms → 3.2ms |   0 → 1 | `elementLooksLikePartOfACarousel`                              | `__InjectedScript_ReaderArticleFinder.js:12:8505`  |
| +323.4% | +3.23ms |  1.0% → 4.1% |  1.0ms → 4.2ms |   1 → 2 | `normalizedElementTagName`                                     | `__InjectedScript_ReaderArticleFinder.js:12:19601` |
|     new | +3.23ms |  0.0% → 3.2% |    0ms → 3.2ms |   0 → 1 | `sortCandidateElementsInDescendingScoreOrder`                  | `__InjectedScript_ReaderArticleFinder.js:13:56628` |
|     new | +3.23ms |  0.0% → 3.2% |    0ms → 3.2ms |   0 → 1 | `t`                                                            | `__InjectedScript_ReaderArticleFinder.js:13:56642` |
| +100.0% | +3.00ms |  3.0% → 5.9% |  3.0ms → 6.0ms |   3 → 6 | `forEach`                                                      | `<unknown>`                                        |
| +111.7% | +2.23ms |  2.0% → 4.1% |  2.0ms → 4.2ms |       2 | `findExtraArticleCandidateElements`                            | `__InjectedScript_ReaderArticleFinder.js:13:57439` |
| +200.0% | +2.00ms |  1.0% → 2.9% |  1.0ms → 3.0ms |   1 → 3 | `CandidateElement`                                             | `__InjectedScript_ReaderArticleFinder.js:12:25119` |
|  +22.2% | +2.00ms | 8.9% → 10.8% | 9.0ms → 11.0ms |  9 → 11 | `_collectMetadata`                                             | `FormMetadata.js:3:78950`                          |
| +200.0% | +2.00ms |  1.0% → 2.9% |  1.0ms → 3.0ms |   1 → 3 | `_stringsToEvaluateToDetermineIfElementIsFollowedByAffordance` | `FormMetadata.js:3:21490`                          |
|  +22.2% | +2.00ms | 8.9% → 10.8% | 9.0ms → 11.0ms |  9 → 11 | `formsAndMetadata`                                             | `FormMetadata.js:3:82286`                          |
|     new | +2.00ms |  0.0% → 2.0% |    0ms → 2.0ms |   0 → 2 | `i`                                                            | `__InjectedScript_ReaderArticleFinder.js:12:29250` |
|     new | +1.00ms |  0.0% → 1.0% |    0ms → 1.0ms |   0 → 1 | `(anonymous)`                                                  | `FormMetadata.js:3:77436`                          |
|     new | +1.00ms |  0.0% → 1.0% |    0ms → 1.0ms |   0 → 1 | `[Symbol.match]`                                               | `<unknown>`                                        |

##### Ours

| Change |   Delta |             % |            Time | Samples | Function        | Location                                                                                                      |
| -----: | ------: | ------------: | --------------: | ------: | --------------- | ------------------------------------------------------------------------------------------------------------- |
| +23.1% | +3.00ms | 12.8% → 15.7% | 13.0ms → 16.0ms | 13 → 16 | `doPropagation` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:5:254`                              |
| +37.5% | +3.00ms |  7.9% → 10.8% |  8.0ms → 11.0ms |  8 → 11 | `each`          | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105`                                    |
| +25.0% | +3.00ms | 11.8% → 14.7% | 12.0ms → 15.0ms | 12 → 15 | `execute`       | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868`                             |
|    new | +2.00ms |   0.0% → 2.0% |     0ms → 2.0ms |   0 → 2 | `get`           | `./w/load.php?lang=en&modules=mediawiki.user&skin=vector-2022&version=163ne:4:740`                            |
|  +3.7% | +1.00ms | 26.6% → 27.4% | 27.0ms → 28.0ms | 27 → 28 | `(anonymous)`   | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:558`                             |
|  +4.0% | +1.00ms | 24.6% → 25.4% | 25.0ms → 26.0ms | 25 → 26 | `runScript`     | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`                              |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:5743`                          |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.uls.preferences&skin=vector-2022&version=11u78:1:1017`                      |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.uls.webfonts&skin=vector-2022&version=xgt2l:1:67`                           |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.uls.webfonts&skin=vector-2022&version=xgt2l:1:102`                          |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:1:24` |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.visualEditor.targetLoader&skin=vector-2022&version=1m9dx:1:80`              |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.visualEditor.targetLoader&skin=vector-2022&version=1m9dx:9:10`              |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:25:556`                      |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:41:751`                                   |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:52:564`                                   |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:72:988`                                   |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:106:794`                                  |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:65`                             |
|    new | +1.00ms |   0.0% → 1.0% |     0ms → 1.0ms |   0 → 1 | `(anonymous)`   | `./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:100`                            |

##### Native

|  Change |   Delta |           % |          Time | Samples | Function                            | Location    |
| ------: | ------: | ----------: | ------------: | ------: | ----------------------------------- | ----------- |
|     new | +3.23ms | 0.0% → 3.2% |   0ms → 3.2ms |   0 → 1 | `sortMerge`                         | `<unknown>` |
|     new | +3.23ms | 0.0% → 3.2% |   0ms → 3.2ms |   0 → 1 | `sortMergeSort`                     | `<unknown>` |
|  +50.0% | +2.00ms | 3.9% → 5.9% | 4.0ms → 6.0ms |   4 → 6 | `insertBefore`                      | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `URL`                               | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `flatIntoArray`                     | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `getBoundingClientRect`             | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `getComputedStyle`                  | `<unknown>` |
|  +25.0% | +1.00ms | 3.9% → 4.9% | 4.0ms → 5.0ms |   4 → 5 | `getPropertyValue`                  | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `querySelector`                     | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `sendBeacon`                        | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `sortCompact`                       | `<unknown>` |
|     new | +1.00ms | 0.0% → 1.0% |   0ms → 1.0ms |   0 → 1 | `stringSplitFast`                   | `<unknown>` |
| +100.0% | +1.00ms | 1.0% → 2.0% | 1.0ms → 2.0ms |   1 → 2 | `collectMatchingElementsInFlatTree` | `<unknown>` |

#### Improvements

Functions with the largest decrease in time spent within the function and its callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |   Delta |             % |            Time | Samples | Function                                         | Location                                                                                               |
| ------: | ------: | ------------: | --------------: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
|  -68.9% | -7.18ms |  10.2% → 3.2% |  10.4ms → 3.2ms |   2 → 1 | `adoptableMetadataBlock`                         | `__InjectedScript_ReaderArticleFinder.js:13:48923`                                                     |
|  -68.9% | -7.18ms |  10.2% → 3.2% |  10.4ms → 3.2ms |   2 → 1 | `updateArticleBylineAndDateElementsIfNecessary`  | `__InjectedScript_ReaderArticleFinder.js:13:53699`                                                     |
| removed | -5.21ms |   5.1% → 0.0% |     5.2ms → 0ms |   1 → 0 | `de`                                             | `__InjectedScript_ReaderArticleFinder.js:13:42521`                                                     |
| removed | -5.21ms |   5.1% → 0.0% |     5.2ms → 0ms |   1 → 0 | `levenshteinDistance`                            | `__InjectedScript_ReaderArticleFinder.js:12:6770`                                                      |
| removed | -5.21ms |   5.1% → 0.0% |     5.2ms → 0ms |   1 → 0 | `stringSimilarity`                               | `__InjectedScript_ReaderArticleFinder.js:12:7091`                                                      |
| removed | -2.00ms |   2.0% → 0.0% |     2.0ms → 0ms |   2 → 0 | `_findHiddenUsernameElement`                     | `FormMetadata.js:3:75498`                                                                              |
|  -50.0% | -2.00ms |   3.9% → 2.0% |   4.0ms → 2.0ms |   4 → 2 | `enqueue`                                        | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:255`                      |
|  -40.0% | -2.00ms |   4.9% → 2.9% |   5.0ms → 3.0ms |   5 → 3 | `require`                                        | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:8:344`                       |
|  -37.9% | -1.97ms |   5.1% → 3.2% |   5.2ms → 3.2ms |       1 | `findArticleBylineElement`                       | `__InjectedScript_ReaderArticleFinder.js:13:50186`                                                     |
|  -37.9% | -1.97ms |   5.1% → 3.2% |   5.2ms → 3.2ms |       1 | `findArticleBylineElementWithoutRejection`       | `__InjectedScript_ReaderArticleFinder.js:13:50372`                                                     |
|  -37.9% | -1.97ms |   5.1% → 3.2% |   5.2ms → 3.2ms |       1 | `trimmedInnerTextIgnoringTextTransform`          | `__InjectedScript_ReaderArticleFinder.js:12:6561`                                                      |
|  -37.9% | -1.97ms |   5.1% → 3.2% |   5.2ms → 3.2ms |       1 | `updateArticleBylineAndDateElements`             | `__InjectedScript_ReaderArticleFinder.js:13:53902`                                                     |
|   -5.9% | -1.45ms | 24.2% → 22.7% | 24.6ms → 23.2ms |      12 | `unformattedArticleTextContentIncludingMetadata` | `__InjectedScript_ReaderArticleFinder.js:13:67861`                                                     |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `(anonymous)`                                    | `FormMetadata.js:3:16812`                                                                              |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `(anonymous)`                                    | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:1:75`            |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `(anonymous)`                                    | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:4:23`            |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `(anonymous)`                                    | `./w/load.php?lang=en&modules=ext.navigationTiming&skin=vector-2022&version=o0d51:1:174`               |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `(anonymous)`                                    | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:4502`                   |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `(anonymous)`                                    | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:24`                     |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `(anonymous)`                                    | `./w/load.php?lang=en&modules=ext.visualEditor.core.utils.parsing&skin=vector-2022&version=962r8:1:86` |

##### Standard library

|  Change |   Delta |             % |            Time | Samples | Function                                           | Location                                           |
| ------: | ------: | ------------: | --------------: | ------: | -------------------------------------------------- | -------------------------------------------------- |
|  -68.9% | -7.18ms |  10.2% → 3.2% |  10.4ms → 3.2ms |   2 → 1 | `adoptableMetadataBlock`                           | `__InjectedScript_ReaderArticleFinder.js:13:48923` |
|  -68.9% | -7.18ms |  10.2% → 3.2% |  10.4ms → 3.2ms |   2 → 1 | `updateArticleBylineAndDateElementsIfNecessary`    | `__InjectedScript_ReaderArticleFinder.js:13:53699` |
| removed | -5.21ms |   5.1% → 0.0% |     5.2ms → 0ms |   1 → 0 | `de`                                               | `__InjectedScript_ReaderArticleFinder.js:13:42521` |
| removed | -5.21ms |   5.1% → 0.0% |     5.2ms → 0ms |   1 → 0 | `levenshteinDistance`                              | `__InjectedScript_ReaderArticleFinder.js:12:6770`  |
| removed | -5.21ms |   5.1% → 0.0% |     5.2ms → 0ms |   1 → 0 | `stringSimilarity`                                 | `__InjectedScript_ReaderArticleFinder.js:12:7091`  |
| removed | -2.00ms |   2.0% → 0.0% |     2.0ms → 0ms |   2 → 0 | `_findHiddenUsernameElement`                       | `FormMetadata.js:3:75498`                          |
|  -37.9% | -1.97ms |   5.1% → 3.2% |   5.2ms → 3.2ms |       1 | `findArticleBylineElement`                         | `__InjectedScript_ReaderArticleFinder.js:13:50186` |
|  -37.9% | -1.97ms |   5.1% → 3.2% |   5.2ms → 3.2ms |       1 | `findArticleBylineElementWithoutRejection`         | `__InjectedScript_ReaderArticleFinder.js:13:50372` |
|  -37.9% | -1.97ms |   5.1% → 3.2% |   5.2ms → 3.2ms |       1 | `trimmedInnerTextIgnoringTextTransform`            | `__InjectedScript_ReaderArticleFinder.js:12:6561`  |
|  -37.9% | -1.97ms |   5.1% → 3.2% |   5.2ms → 3.2ms |       1 | `updateArticleBylineAndDateElements`               | `__InjectedScript_ReaderArticleFinder.js:13:53902` |
|   -5.9% | -1.45ms | 24.2% → 22.7% | 24.6ms → 23.2ms |      12 | `unformattedArticleTextContentIncludingMetadata`   | `__InjectedScript_ReaderArticleFinder.js:13:67861` |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `(anonymous)`                                      | `FormMetadata.js:3:16812`                          |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `Set`                                              | `<unknown>`                                        |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `_createLogicalFormsForControls`                   | `FormMetadata.js:3:23832`                          |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `_looksLikeOneTimeCodeField`                       | `FormMetadata.js:3:42732`                          |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `elementAtPoint`                                   | `__InjectedScript_ReaderArticleFinder.js:12:10176` |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `elementIsHidingContentDueToContentVisibilityAuto` | `__InjectedScript_ReaderArticleFinder.js:12:5112`  |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `exec`                                             | `<unknown>`                                        |
|  -25.0% | -1.00ms |   3.9% → 2.9% |   4.0ms → 3.0ms |   4 → 3 | `findArticleBySearchingAllElements`                | `__InjectedScript_ReaderArticleFinder.js:13:54939` |
| removed | -1.00ms |   1.0% → 0.0% |     1.0ms → 0ms |   1 → 0 | `findTextSamplesByVisualExamination`               | `__InjectedScript_ReaderArticleFinder.js:13:65022` |

##### Ours

|  Change |   Delta |           % |          Time | Samples | Function      | Location                                                                                                        |
| ------: | ------: | ----------: | ------------: | ------: | ------------- | --------------------------------------------------------------------------------------------------------------- |
|  -50.0% | -2.00ms | 3.9% → 2.0% | 4.0ms → 2.0ms |   4 → 2 | `enqueue`     | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:255`                               |
|  -40.0% | -2.00ms | 4.9% → 2.9% | 5.0ms → 3.0ms |   5 → 3 | `require`     | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:8:344`                                |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:1:75`                     |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:4:23`                     |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.navigationTiming&skin=vector-2022&version=o0d51:1:174`                        |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:4502`                            |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:24`                              |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.visualEditor.core.utils.parsing&skin=vector-2022&version=962r8:1:86`          |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:21:582` |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:30:633`                        |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:790`                                     |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:41:202`                                     |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:515`                                     |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:782`                                     |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:77:412`                                     |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:6:28`                              |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:6:847`                              |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.storage&skin=vector-2022&version=jk2n9:3:391`                           |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.toc&skin=vector-2022&version=i14xp:1:791`                               |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:528`                               |

##### Native

|  Change |   Delta |           % |        Time | Samples | Function           | Location    |
| ------: | ------: | ----------: | ----------: | ------: | ------------------ | ----------- |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `addEventListener` | `<unknown>` |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `bound `           | `<unknown>` |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `nodeAtPoint`      | `<unknown>` |
| removed | -1.00ms | 1.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `setAttribute`     | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `extraArticleNode` (`__InjectedScript_ReaderArticleFinder.js:13:8749`)

|  Change |   Delta |      % |          Time | Samples | Caller                    | Location                                           |
| ------: | ------: | -----: | ------------: | ------: | ------------------------- | -------------------------------------------------- |
| +546.8% | +5.47ms | 100.0% | 1.0ms → 6.5ms |   1 → 2 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |

##### `findExtraArticle` (`__InjectedScript_ReaderArticleFinder.js:13:55651`)

|  Change |   Delta |             % |          Time | Samples | Caller             | Location                                          |
| ------: | ------: | ------------: | ------------: | ------: | ------------------ | ------------------------------------------------- |
| +546.8% | +5.47ms | 33.3% → 76.4% | 1.0ms → 6.5ms |   1 → 2 | `extraArticleNode` | `__InjectedScript_ReaderArticleFinder.js:13:8749` |

##### `articleTitle` (`__InjectedScript_ReaderArticleFinder.js:13:39565`)

| Change |   Delta |      % |           Time | Samples | Caller                                           | Location                                           |
| -----: | ------: | -----: | -------------: | ------: | ------------------------------------------------ | -------------------------------------------------- |
| +57.6% | +4.73ms | 100.0% | 8.2ms → 12.9ms |       4 | `unformattedArticleTextContentIncludingMetadata` | `__InjectedScript_ReaderArticleFinder.js:13:67861` |

##### `articleTitleInformation` (`__InjectedScript_ReaderArticleFinder.js:13:39662`)

| Change |   Delta |      % |           Time | Samples | Caller         | Location                                           |
| -----: | ------: | -----: | -------------: | ------: | -------------- | -------------------------------------------------- |
| +57.6% | +4.73ms | 100.0% | 8.2ms → 12.9ms |       4 | `articleTitle` | `__InjectedScript_ReaderArticleFinder.js:13:39565` |

##### `sort` (`<unknown>`)

| Change |   Delta |            % |        Time | Samples | Caller                                        | Location                                                                         |
| -----: | ------: | -----------: | ----------: | ------: | --------------------------------------------- | -------------------------------------------------------------------------------- |
|    new | +3.23ms | 0.0% → 76.4% | 0ms → 3.2ms |   0 → 1 | `sortCandidateElementsInDescendingScoreOrder` | `__InjectedScript_ReaderArticleFinder.js:13:56628`                               |
|    new | +1.00ms | 0.0% → 23.6% | 0ms → 1.0ms |   0 → 1 | `sortQuery`                                   | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:13:33` |

##### `(anonymous)` (`__InjectedScript_ReaderArticleFinder.js:12:25480`)

|  Change |   Delta |      % |          Time | Samples | Caller                              | Location                                           |
| ------: | ------: | -----: | ------------: | ------: | ----------------------------------- | -------------------------------------------------- |
| +323.4% | +3.23ms | 100.0% | 1.0ms → 4.2ms |   1 → 2 | `findExtraArticleCandidateElements` | `__InjectedScript_ReaderArticleFinder.js:13:57439` |

##### `domDistance` (`__InjectedScript_ReaderArticleFinder.js:12:2553`)

| Change |   Delta |             % |        Time | Samples | Caller                    | Location                                           |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------- | -------------------------------------------------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |

##### `elementLooksLikePartOfACarousel` (`__InjectedScript_ReaderArticleFinder.js:12:8505`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                           |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | -------------------------------------------------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `(anonymous)` | `__InjectedScript_ReaderArticleFinder.js:12:25480` |

##### `normalizedElementTagName` (`__InjectedScript_ReaderArticleFinder.js:12:19601`)

|  Change |   Delta |             % |        Time | Samples | Caller                    | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------- | -------------------------------------------------- |
|     new | +3.23ms |  0.0% → 76.4% | 0ms → 3.2ms |   0 → 1 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `findCandidateElements`   | `__InjectedScript_ReaderArticleFinder.js:13:56785` |
|     new | +1.00ms |  0.0% → 23.6% | 0ms → 1.0ms |   0 → 1 | `i`                       | `__InjectedScript_ReaderArticleFinder.js:12:29250` |

##### `sortCandidateElementsInDescendingScoreOrder` (`__InjectedScript_ReaderArticleFinder.js:13:56628`)

| Change |   Delta |             % |        Time | Samples | Caller             | Location                                           |
| -----: | ------: | ------------: | ----------: | ------: | ------------------ | -------------------------------------------------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `findExtraArticle` | `__InjectedScript_ReaderArticleFinder.js:13:55651` |

##### `sortMerge` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller          | Location    |
| -----: | ------: | ------------: | ----------: | ------: | --------------- | ----------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `sortMergeSort` | `<unknown>` |

##### `sortMergeSort` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ------ | ----------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `sort` | `<unknown>` |

##### `t` (`__InjectedScript_ReaderArticleFinder.js:13:56642`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | ----------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `sortMerge` | `<unknown>` |

##### `doPropagation` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:5:254`)

| Change |   Delta |      % |            Time | Samples | Caller        | Location                                                                          |
| -----: | ------: | -----: | --------------: | ------: | ------------- | --------------------------------------------------------------------------------- |
| +23.1% | +3.00ms | 100.0% | 13.0ms → 16.0ms | 13 → 16 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:558` |

##### `each` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105`)

|  Change |   Delta |            % |        Time | Samples | Caller                        | Location                                                                                   |
| ------: | ------: | -----------: | ----------: | ------: | ----------------------------- | ------------------------------------------------------------------------------------------ |
|     new | +1.00ms |  0.0% → 9.1% | 0ms → 1.0ms |   0 → 1 | `(anonymous)`                 | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:420`                 |
| removed | -1.00ms | 12.5% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)`                 | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:3:722` |
| removed | -1.00ms | 12.5% → 0.0% | 1.0ms → 0ms |   1 → 0 | `Deferred`                    | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:43:832`                |
|     new | +1.00ms |  0.0% → 9.1% | 0ms → 1.0ms |   0 → 1 | `initInterlanguageEntryPoint` | `./w/load.php?lang=en&modules=ext.uls.interface&skin=vector-2022&version=pe1oy:7:168`      |
|     new | +1.00ms |  0.0% → 9.1% | 0ms → 1.0ms |   0 → 1 | `off`                         | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:72:472`                |

##### `execute` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868`)

| Change |   Delta |      % |            Time | Samples | Caller          | Location                                                                         |
| -----: | ------: | -----: | --------------: | ------: | --------------- | -------------------------------------------------------------------------------- |
| +25.0% | +3.00ms | 100.0% | 12.0ms → 15.0ms | 12 → 15 | `doPropagation` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:5:254` |

##### `forEach` (`<unknown>`)

|  Change |   Delta |            % |        Time | Samples | Caller                                       | Location                                                                                 |
| ------: | ------: | -----------: | ----------: | ------: | -------------------------------------------- | ---------------------------------------------------------------------------------------- |
|     new | +1.00ms | 0.0% → 16.7% | 0ms → 1.0ms |   0 → 1 | `drainQueue`                                 | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:10:278`     |
|     new | +1.00ms | 0.0% → 16.7% | 0ms → 1.0ms |   0 → 1 | `dropdownMenus`                              | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:54:393`     |
| removed | -1.00ms | 33.3% → 0.0% | 1.0ms → 0ms |   1 → 0 | `enqueue`                                    | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:255`        |
|     new | +1.00ms | 0.0% → 16.7% | 0ms → 1.0ms |   0 → 1 | `resources/skins.vector.js/dropdownMenus.js` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:54:56`      |
|     new | +1.00ms | 0.0% → 16.7% | 0ms → 1.0ms |   0 → 1 | `showSurvey`                                 | `./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:9:781` |

##### `findExtraArticleCandidateElements` (`__InjectedScript_ReaderArticleFinder.js:13:57439`)

|  Change |   Delta |      % |          Time | Samples | Caller             | Location                                           |
| ------: | ------: | -----: | ------------: | ------: | ------------------ | -------------------------------------------------- |
| +111.7% | +2.23ms | 100.0% | 2.0ms → 4.2ms |       2 | `findExtraArticle` | `__InjectedScript_ReaderArticleFinder.js:13:55651` |

##### `CandidateElement` (`__InjectedScript_ReaderArticleFinder.js:12:25119`)

| Change |   Delta |            % |        Time | Samples | Caller        | Location                                           |
| -----: | ------: | -----------: | ----------: | ------: | ------------- | -------------------------------------------------- |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `__InjectedScript_ReaderArticleFinder.js:12:25480` |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `__InjectedScript_ReaderArticleFinder.js:12:26177` |

##### `_collectMetadata` (`FormMetadata.js:3:78950`)

| Change |   Delta |      % |           Time | Samples | Caller             | Location                  |
| -----: | ------: | -----: | -------------: | ------: | ------------------ | ------------------------- |
| +22.2% | +2.00ms | 100.0% | 9.0ms → 11.0ms |  9 → 11 | `formsAndMetadata` | `FormMetadata.js:3:82286` |

##### `_stringsToEvaluateToDetermineIfElementIsFollowedByAffordance` (`FormMetadata.js:3:21490`)

|  Change |   Delta |      % |          Time | Samples | Caller                                                | Location                  |
| ------: | ------: | -----: | ------------: | ------: | ----------------------------------------------------- | ------------------------- |
| +200.0% | +2.00ms | 100.0% | 1.0ms → 3.0ms |   1 → 3 | `_isElementFollowedByForgotUserNameOrEmailAffordance` | `FormMetadata.js:3:19474` |

##### `i` (`__InjectedScript_ReaderArticleFinder.js:12:29250`)

| Change |   Delta |             % |        Time | Samples | Caller                     | Location                                           |
| -----: | ------: | ------------: | ----------: | ------: | -------------------------- | -------------------------------------------------- |
|    new | +2.00ms | 0.0% → 100.0% | 0ms → 2.0ms |   0 → 2 | `usableTextNodesInElement` | `__InjectedScript_ReaderArticleFinder.js:12:29085` |

##### `(anonymous)` (`FormMetadata.js:3:77436`)

| Change |   Delta |             % |        Time | Samples | Caller                                          | Location                  |
| -----: | ------: | ------------: | ----------: | ------: | ----------------------------------------------- | ------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `_indexOfFormWithHighestScoreIfGreaterThanZero` | `FormMetadata.js:3:78192` |

##### `[Symbol.match]` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller  | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ------- | ----------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `match` | `<unknown>` |

##### `get` (`./w/load.php?lang=en&modules=mediawiki.user&skin=vector-2022&version=163ne:4:740`)

| Change |   Delta |            % |        Time | Samples | Caller        | Location                                                                                           |
| -----: | ------: | -----------: | ----------: | ------: | ------------- | -------------------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `getFont`     | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:24:95`            |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `makeControl` | `./w/load.php?lang=en&modules=skins.vector.clientPreferences&skin=vector-2022&version=1vmjt:6:854` |

##### `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`)

| Change |   Delta |             % |            Time | Samples | Caller        | Location                                                                          |
| -----: | ------: | ------------: | --------------: | ------: | ------------- | --------------------------------------------------------------------------------- |
| +16.7% | +2.00ms | 48.0% → 53.8% | 12.0ms → 14.0ms | 12 → 14 | `execute`     | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868` |
|  -7.7% | -1.00ms | 52.0% → 46.2% | 13.0ms → 12.0ms | 13 → 12 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:12:421` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:5743`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                              |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:35993` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.uls.preferences&skin=vector-2022&version=11u78:1:1017`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                             |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------ |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.uls.webfonts&skin=vector-2022&version=xgt2l:1:102` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.uls.webfonts&skin=vector-2022&version=xgt2l:1:67`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location                                                                         |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.uls.webfonts&skin=vector-2022&version=xgt2l:1:102`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                            |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ----------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.uls.webfonts&skin=vector-2022&version=xgt2l:1:67` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:1:24`)

| Change |   Delta |             % |        Time | Samples | Caller | Location                                                                          |
| -----: | ------: | ------------: | ----------: | ------: | ------ | --------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `impl` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.targetLoader&skin=vector-2022&version=1m9dx:1:80`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location                                                                         |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.targetLoader&skin=vector-2022&version=1m9dx:9:10`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                                         |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------------------ |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.visualEditor.targetLoader&skin=vector-2022&version=1m9dx:1:80` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:25:556`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                                 |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | ---------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `logEvent` | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:54:978` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:41:751`)

| Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                    |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | --------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `Deferred` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:43:832` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:52:564`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                                   |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------------ |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:3:722` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:72:988`)

| Change |   Delta |             % |        Time | Samples | Caller | Location                                                                   |
| -----: | ------: | ------------: | ----------: | ------: | ------ | -------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `each` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:106:794`)

| Change |   Delta |             % |        Time | Samples | Caller | Location                                                                   |
| -----: | ------: | ------------: | ----------: | ------: | ------ | -------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `each` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:65`)

| Change |   Delta |             % |        Time | Samples | Caller      | Location                                                                         |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | -------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:100`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                          |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | --------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:65` |

##### `insertBefore` (`<unknown>`)

|  Change |   Delta |             % |          Time | Samples | Caller        | Location                                                                         |
| ------: | ------: | ------------: | ------------: | ------: | ------------- | -------------------------------------------------------------------------------- |
|  +33.3% | +1.00ms | 75.0% → 66.7% | 3.0ms → 4.0ms |   3 → 4 | `addToHead`   | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:3:909` |
| +100.0% | +1.00ms | 25.0% → 33.3% | 1.0ms → 2.0ms |   1 → 2 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:77:868`      |

##### `URL` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                                         |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------------------ |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.visualEditor.targetLoader&skin=vector-2022&version=1m9dx:9:10` |

##### `flatIntoArray` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ------ | ----------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `flat` | `<unknown>` |

##### `getBoundingClientRect` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller                      | Location                                          |
| -----: | ------: | ------------: | ----------: | ------: | --------------------------- | ------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `cachedElementBoundingRect` | `__InjectedScript_ReaderArticleFinder.js:12:5336` |

##### `getComputedStyle` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller        | Location                  |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `FormMetadata.js:3:11837` |

##### `getPropertyValue` (`<unknown>`)

| Change |   Delta |      % |          Time | Samples | Caller                   | Location                                                                            |
| -----: | ------: | -----: | ------------: | ------: | ------------------------ | ----------------------------------------------------------------------------------- |
| +25.0% | +1.00ms | 100.0% | 4.0ms → 5.0ms |   4 → 5 | `getHeadingScrollOffset` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:5:840` |

##### `querySelector` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller                  | Location                                                                             |
| -----: | ------: | ------------: | ----------: | ------: | ----------------------- | ------------------------------------------------------------------------------------ |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `addPortletLinkHandler` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:55:613` |

##### `sendBeacon` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller         | Location                                                                             |
| -----: | ------: | ------------: | ----------: | ------: | -------------- | ------------------------------------------------------------------------------------ |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `doSendEvents` | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:10:181` |

##### `sortCompact` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ------ | ----------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `sort` | `<unknown>` |

##### `stringSplitFast` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Caller                    | Location                                           |
| -----: | ------: | ------------: | ----------: | ------: | ------------------------- | -------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `pathComponentsForAnchor` | `__InjectedScript_ReaderArticleFinder.js:12:19328` |

##### `collectMatchingElementsInFlatTree` (`<unknown>`)

|  Change |   Delta |      % |          Time | Samples | Caller               | Location                 |
| ------: | ------: | -----: | ------------: | ------: | -------------------- | ------------------------ |
| +100.0% | +1.00ms | 100.0% | 1.0ms → 2.0ms |   1 → 2 | `queryAllBySelector` | `FormMetadata.js:3:7383` |

##### `adoptableMetadataBlock` (`__InjectedScript_ReaderArticleFinder.js:13:48923`)

| Change |   Delta |      % |           Time | Samples | Caller                                           | Location                                           |
| -----: | ------: | -----: | -------------: | ------: | ------------------------------------------------ | -------------------------------------------------- |
| -68.9% | -7.18ms | 100.0% | 10.4ms → 3.2ms |   2 → 1 | `unformattedArticleTextContentIncludingMetadata` | `__InjectedScript_ReaderArticleFinder.js:13:67861` |

##### `updateArticleBylineAndDateElementsIfNecessary` (`__InjectedScript_ReaderArticleFinder.js:13:53699`)

| Change |   Delta |      % |           Time | Samples | Caller                   | Location                                           |
| -----: | ------: | -----: | -------------: | ------: | ------------------------ | -------------------------------------------------- |
| -68.9% | -7.18ms | 100.0% | 10.4ms → 3.2ms |   2 → 1 | `adoptableMetadataBlock` | `__InjectedScript_ReaderArticleFinder.js:13:48923` |

##### `de` (`__InjectedScript_ReaderArticleFinder.js:13:42521`)

|  Change |   Delta |             % |        Time | Samples | Caller                    | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------- | -------------------------------------------------- |
| removed | -5.21ms | 100.0% → 0.0% | 5.2ms → 0ms |   1 → 0 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |

##### `levenshteinDistance` (`__InjectedScript_ReaderArticleFinder.js:12:6770`)

|  Change |   Delta |             % |        Time | Samples | Caller             | Location                                          |
| ------: | ------: | ------------: | ----------: | ------: | ------------------ | ------------------------------------------------- |
| removed | -5.21ms | 100.0% → 0.0% | 5.2ms → 0ms |   1 → 0 | `stringSimilarity` | `__InjectedScript_ReaderArticleFinder.js:12:7091` |

##### `stringSimilarity` (`__InjectedScript_ReaderArticleFinder.js:12:7091`)

|  Change |   Delta |             % |        Time | Samples | Caller | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------ | -------------------------------------------------- |
| removed | -5.21ms | 100.0% → 0.0% | 5.2ms → 0ms |   1 → 0 | `de`   | `__InjectedScript_ReaderArticleFinder.js:13:42521` |

##### `_findHiddenUsernameElement` (`FormMetadata.js:3:75498`)

|  Change |   Delta |             % |        Time | Samples | Caller                 | Location                  |
| ------: | ------: | ------------: | ----------: | ------: | ---------------------- | ------------------------- |
| removed | -2.00ms | 100.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `_collectFormMetadata` | `FormMetadata.js:3:62833` |

##### `enqueue` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:255`)

|  Change |   Delta |            % |        Time | Samples | Caller        | Location                                                                           |
| ------: | ------: | -----------: | ----------: | ------: | ------------- | ---------------------------------------------------------------------------------- |
| removed | -2.00ms | 50.0% → 0.0% | 2.0ms → 0ms |   2 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:6:539` |

##### `require` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:8:344`)

|  Change |   Delta |            % |        Time | Samples | Caller                                   | Location                                                                                 |
| ------: | ------: | -----------: | ----------: | ------: | ---------------------------------------- | ---------------------------------------------------------------------------------------- |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `index.js`                               | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:105`      |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `index.js`                               | `./w/load.php?lang=en&modules=mediawiki.cookie&skin=vector-2022&version=spq95:1:106`     |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `resources/ext.quicksurveys.lib/init.js` | `./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:170` |
|     new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `resources/skins.vector.js/portlets.js`  | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:50:51`      |
|     new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `resources/skins.vector.js/skin.js`      | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:1:155`      |

##### `findArticleBylineElement` (`__InjectedScript_ReaderArticleFinder.js:13:50186`)

| Change |   Delta |      % |          Time | Samples | Caller                               | Location                                           |
| -----: | ------: | -----: | ------------: | ------: | ------------------------------------ | -------------------------------------------------- |
| -37.9% | -1.97ms | 100.0% | 5.2ms → 3.2ms |       1 | `updateArticleBylineAndDateElements` | `__InjectedScript_ReaderArticleFinder.js:13:53902` |

##### `findArticleBylineElementWithoutRejection` (`__InjectedScript_ReaderArticleFinder.js:13:50372`)

| Change |   Delta |      % |          Time | Samples | Caller                     | Location                                           |
| -----: | ------: | -----: | ------------: | ------: | -------------------------- | -------------------------------------------------- |
| -37.9% | -1.97ms | 100.0% | 5.2ms → 3.2ms |       1 | `findArticleBylineElement` | `__InjectedScript_ReaderArticleFinder.js:13:50186` |

##### `trimmedInnerTextIgnoringTextTransform` (`__InjectedScript_ReaderArticleFinder.js:12:6561`)

| Change |   Delta |      % |          Time | Samples | Caller                                     | Location                                           |
| -----: | ------: | -----: | ------------: | ------: | ------------------------------------------ | -------------------------------------------------- |
| -37.9% | -1.97ms | 100.0% | 5.2ms → 3.2ms |       1 | `findArticleBylineElementWithoutRejection` | `__InjectedScript_ReaderArticleFinder.js:13:50372` |

##### `updateArticleBylineAndDateElements` (`__InjectedScript_ReaderArticleFinder.js:13:53902`)

| Change |   Delta |      % |          Time | Samples | Caller                                          | Location                                           |
| -----: | ------: | -----: | ------------: | ------: | ----------------------------------------------- | -------------------------------------------------- |
| -37.9% | -1.97ms | 100.0% | 5.2ms → 3.2ms |       1 | `updateArticleBylineAndDateElementsIfNecessary` | `__InjectedScript_ReaderArticleFinder.js:13:53699` |

##### `(anonymous)` (`FormMetadata.js:3:16812`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location    |
| ------: | ------: | ------------: | ----------: | ------: | -------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `reduce` | `<unknown>` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:1:75`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location                                                                         |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:4:23`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:1:75` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.navigationTiming&skin=vector-2022&version=o0d51:1:174`)

|  Change |   Delta |             % |        Time | Samples | Caller                    | Location                                                                                 |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------- | ---------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `ext.navigationTiming.js` | `./w/load.php?lang=en&modules=ext.navigationTiming&skin=vector-2022&version=o0d51:1:140` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:4502`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                              |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:35993` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:24`)

|  Change |   Delta |             % |        Time | Samples | Caller | Location                                                                          |
| ------: | ------: | ------------: | ----------: | ------: | ------ | --------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `impl` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.core.utils.parsing&skin=vector-2022&version=962r8:1:86`)

|  Change |   Delta |             % |        Time | Samples | Caller      | Location                                                                         |
| ------: | ------: | ------------: | ----------: | ------: | ----------- | -------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `Set` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller                           | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | -------------------------------- | -------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `findArticleByVisualExamination` | `__InjectedScript_ReaderArticleFinder.js:13:63913` |

##### `_createLogicalFormsForControls` (`FormMetadata.js:3:23832`)

|  Change |   Delta |             % |        Time | Samples | Caller                | Location                  |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_logicalFormsInPage` | `FormMetadata.js:3:27143` |

##### `_looksLikeOneTimeCodeField` (`FormMetadata.js:3:42732`)

|  Change |   Delta |             % |        Time | Samples | Caller                    | Location                  |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------- | ------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `_collectControlMetadata` | `FormMetadata.js:3:46804` |

##### `elementAtPoint` (`__InjectedScript_ReaderArticleFinder.js:12:10176`)

|  Change |   Delta |             % |        Time | Samples | Caller                               | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------------------ | -------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `findTextSamplesByVisualExamination` | `__InjectedScript_ReaderArticleFinder.js:13:65022` |

##### `elementIsHidingContentDueToContentVisibilityAuto` (`__InjectedScript_ReaderArticleFinder.js:12:5112`)

|  Change |   Delta |             % |        Time | Samples | Caller                      | Location                                          |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------- | ------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `cachedElementBoundingRect` | `__InjectedScript_ReaderArticleFinder.js:12:5336` |

##### `exec` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | --------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `tokenize` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:27:121` |

##### `findArticleBySearchingAllElements` (`__InjectedScript_ReaderArticleFinder.js:13:54939`)

| Change |   Delta |      % |          Time | Samples | Caller        | Location                                          |
| -----: | ------: | -----: | ------------: | ------: | ------------- | ------------------------------------------------- |
| -25.0% | -1.00ms | 100.0% | 4.0ms → 3.0ms |   4 → 3 | `articleNode` | `__InjectedScript_ReaderArticleFinder.js:13:8074` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:21:582`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                                                        |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | --------------------------------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:23:207` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:30:633`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                          |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | --------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:558` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:790`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location                                                                   |
| ------: | ------: | ------------: | ----------: | ------: | -------- | -------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `jQuery` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:2:599` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:41:202`)

|  Change |   Delta |             % |        Time | Samples | Caller          | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | --------------- | ----------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `updateTooltip` | `./w/load.php?lang=en&modules=mediawiki.util&skin=vector-2022&version=1vbcg:16:593` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:515`)

|  Change |   Delta |             % |        Time | Samples | Caller | Location                                                                   |
| ------: | ------: | ------------: | ----------: | ------: | ------ | -------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `each` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:782`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ---------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:6:847` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:77:412`)

|  Change |   Delta |             % |        Time | Samples | Caller   | Location                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `access` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:48:835` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:6:28`)

|  Change |   Delta |             % |        Time | Samples | Caller         | Location                                                                          |
| ------: | ------: | ------------: | ----------: | ------: | -------------- | --------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `processThumb` | `./w/load.php?lang=en&modules=mmv.bootstrap&skin=vector-2022&version=176u6:6:734` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:6:847`)

|  Change |   Delta |             % |        Time | Samples | Caller    | Location                                                                          |
| ------: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `enqueue` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:255` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.storage&skin=vector-2022&version=jk2n9:3:391`)

|  Change |   Delta |             % |        Time | Samples | Caller     | Location                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | ---------- | --------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `Deferred` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:43:832` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.toc&skin=vector-2022&version=i14xp:1:791`)

|  Change |   Delta |             % |        Time | Samples | Caller | Location                                                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------ | ---------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `fire` | `./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:4:823` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:528`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                              |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.storage&skin=vector-2022&version=jk2n9:3:391` |

##### `addEventListener` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                                 |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ---------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:56:313` |

##### `bound ` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller                    | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ------------------------- | -------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |

##### `nodeAtPoint` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller           | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ---------------- | -------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `elementAtPoint` | `__InjectedScript_ReaderArticleFinder.js:12:10176` |

##### `setAttribute` (`<unknown>`)

|  Change |   Delta |             % |        Time | Samples | Caller        | Location                                                                                  |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ----------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:2:91` |

#### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `extraArticleNode` (`__InjectedScript_ReaderArticleFinder.js:13:8749`)

|  Change |   Delta |      % |          Time | Samples | Callee             | Location                                           |
| ------: | ------: | -----: | ------------: | ------: | ------------------ | -------------------------------------------------- |
| +546.8% | +5.47ms | 100.0% | 1.0ms → 6.5ms |   1 → 2 | `findExtraArticle` | `__InjectedScript_ReaderArticleFinder.js:13:55651` |

##### `findExtraArticle` (`__InjectedScript_ReaderArticleFinder.js:13:55651`)

|  Change |   Delta |             % |          Time | Samples | Callee                                        | Location                                           |
| ------: | ------: | ------------: | ------------: | ------: | --------------------------------------------- | -------------------------------------------------- |
|     new | +3.23ms |  0.0% → 38.2% |   0ms → 3.2ms |   0 → 1 | `sortCandidateElementsInDescendingScoreOrder` | `__InjectedScript_ReaderArticleFinder.js:13:56628` |
| +111.7% | +2.23ms | 66.7% → 50.0% | 2.0ms → 4.2ms |       2 | `findExtraArticleCandidateElements`           | `__InjectedScript_ReaderArticleFinder.js:13:57439` |

##### `articleTitle` (`__InjectedScript_ReaderArticleFinder.js:13:39565`)

| Change |   Delta |      % |           Time | Samples | Callee                    | Location                                           |
| -----: | ------: | -----: | -------------: | ------: | ------------------------- | -------------------------------------------------- |
| +57.6% | +4.73ms | 100.0% | 8.2ms → 12.9ms |       4 | `articleTitleInformation` | `__InjectedScript_ReaderArticleFinder.js:13:39662` |

##### `articleTitleInformation` (`__InjectedScript_ReaderArticleFinder.js:13:39662`)

|  Change |   Delta |             % |          Time | Samples | Callee                     | Location                                           |
| ------: | ------: | ------------: | ------------: | ------: | -------------------------- | -------------------------------------------------- |
| +546.8% | +5.47ms | 12.2% → 50.0% | 1.0ms → 6.5ms |   1 → 2 | `extraArticleNode`         | `__InjectedScript_ReaderArticleFinder.js:13:8749`  |
| removed | -5.21ms |  63.4% → 0.0% |   5.2ms → 0ms |   1 → 0 | `de`                       | `__InjectedScript_ReaderArticleFinder.js:13:42521` |
|     new | +3.23ms |  0.0% → 25.0% |   0ms → 3.2ms |   0 → 1 | `domDistance`              | `__InjectedScript_ReaderArticleFinder.js:12:2553`  |
|     new | +3.23ms |  0.0% → 25.0% |   0ms → 3.2ms |   0 → 1 | `normalizedElementTagName` | `__InjectedScript_ReaderArticleFinder.js:12:19601` |
| removed | -1.00ms |  12.2% → 0.0% |   1.0ms → 0ms |   1 → 0 | `bound `                   | `<unknown>`                                        |

##### `sort` (`<unknown>`)

| Change |   Delta |            % |        Time | Samples | Callee          | Location    |
| -----: | ------: | -----------: | ----------: | ------: | --------------- | ----------- |
|    new | +3.23ms | 0.0% → 76.4% | 0ms → 3.2ms |   0 → 1 | `sortMergeSort` | `<unknown>` |
|    new | +1.00ms | 0.0% → 23.6% | 0ms → 1.0ms |   0 → 1 | `sortCompact`   | `<unknown>` |

##### `(anonymous)` (`__InjectedScript_ReaderArticleFinder.js:12:25480`)

|  Change |   Delta |             % |        Time | Samples | Callee                            | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | --------------------------------- | -------------------------------------------------- |
|     new | +3.23ms |  0.0% → 76.4% | 0ms → 3.2ms |   0 → 1 | `elementLooksLikePartOfACarousel` | `__InjectedScript_ReaderArticleFinder.js:12:8505`  |
|     new | +1.00ms |  0.0% → 23.6% | 0ms → 1.0ms |   0 → 1 | `CandidateElement`                | `__InjectedScript_ReaderArticleFinder.js:12:25119` |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `cachedElementBoundingRect`       | `__InjectedScript_ReaderArticleFinder.js:12:5336`  |

##### `sortCandidateElementsInDescendingScoreOrder` (`__InjectedScript_ReaderArticleFinder.js:13:56628`)

| Change |   Delta |             % |        Time | Samples | Callee | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ------ | ----------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `sort` | `<unknown>` |

##### `sortMerge` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Callee | Location                                           |
| -----: | ------: | ------------: | ----------: | ------: | ------ | -------------------------------------------------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `t`    | `__InjectedScript_ReaderArticleFinder.js:13:56642` |

##### `sortMergeSort` (`<unknown>`)

| Change |   Delta |             % |        Time | Samples | Callee      | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ----------- | ----------- |
|    new | +3.23ms | 0.0% → 100.0% | 0ms → 3.2ms |   0 → 1 | `sortMerge` | `<unknown>` |

##### `doPropagation` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:5:254`)

| Change |   Delta |             % |            Time | Samples | Callee    | Location                                                                          |
| -----: | ------: | ------------: | --------------: | ------: | --------- | --------------------------------------------------------------------------------- |
| +25.0% | +3.00ms | 92.3% → 93.8% | 12.0ms → 15.0ms | 12 → 15 | `execute` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868` |

##### `each` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105`)

|  Change |   Delta |            % |        Time | Samples | Callee        | Location                                                                     |
| ------: | ------: | -----------: | ----------: | ------: | ------------- | ---------------------------------------------------------------------------- |
| removed | -1.00ms | 12.5% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:515`  |
|     new | +1.00ms |  0.0% → 9.1% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:72:988`  |
|     new | +1.00ms |  0.0% → 9.1% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:106:794` |

##### `execute` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:868`)

| Change |   Delta |              % |            Time | Samples | Callee      | Location                                                                         |
| -----: | ------: | -------------: | --------------: | ------: | ----------- | -------------------------------------------------------------------------------- |
| +16.7% | +2.00ms | 100.0% → 93.3% | 12.0ms → 14.0ms | 12 → 14 | `runScript` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59` |

##### `forEach` (`<unknown>`)

| Change |   Delta |            % |        Time | Samples | Callee         | Location                                                                                  |
| -----: | ------: | -----------: | ----------: | ------: | -------------- | ----------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 16.7% | 0ms → 1.0ms |   0 → 1 | `(anonymous)`  | `./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:11:203` |
|    new | +1.00ms | 0.0% → 16.7% | 0ms → 1.0ms |   0 → 1 | `(anonymous)`  | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:54:529`      |
|    new | +1.00ms | 0.0% → 16.7% | 0ms → 1.0ms |   0 → 1 | `(anonymous)`  | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:56:287`      |
|    new | +1.00ms | 0.0% → 16.7% | 0ms → 1.0ms |   0 → 1 | `doSendEvents` | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:10:181`      |

##### `findExtraArticleCandidateElements` (`__InjectedScript_ReaderArticleFinder.js:13:57439`)

|  Change |   Delta |              % |          Time | Samples | Callee        | Location                                           |
| ------: | ------: | -------------: | ------------: | ------: | ------------- | -------------------------------------------------- |
| +323.4% | +3.23ms | 50.0% → 100.0% | 1.0ms → 4.2ms |   1 → 2 | `(anonymous)` | `__InjectedScript_ReaderArticleFinder.js:12:25480` |
| removed | -1.00ms |   50.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `push`        | `<unknown>`                                        |

##### `CandidateElement` (`__InjectedScript_ReaderArticleFinder.js:12:25119`)

|  Change |   Delta |              % |          Time | Samples | Callee                                                | Location                                           |
| ------: | ------: | -------------: | ------------: | ------: | ----------------------------------------------------- | -------------------------------------------------- |
|     new | +1.00ms |   0.0% → 33.3% |   0ms → 1.0ms |   0 → 1 | `calculateElementTagNameAndAttributesScoreMultiplier` | `__InjectedScript_ReaderArticleFinder.js:12:27497` |
| +100.0% | +1.00ms | 100.0% → 66.7% | 1.0ms → 2.0ms |   1 → 2 | `usableTextNodesInElement`                            | `__InjectedScript_ReaderArticleFinder.js:12:29085` |

##### `_collectMetadata` (`FormMetadata.js:3:78950`)

| Change |   Delta |             % |          Time | Samples | Callee                               | Location                  |
| -----: | ------: | ------------: | ------------: | ------: | ------------------------------------ | ------------------------- |
|    new | +1.00ms |   0.0% → 9.1% |   0ms → 1.0ms |   0 → 1 | `_markFormIsBestForStreamlinedLogin` | `FormMetadata.js:3:77367` |
| +12.5% | +1.00ms | 88.9% → 81.8% | 8.0ms → 9.0ms |   8 → 9 | `_collectFormMetadata`               | `FormMetadata.js:3:62833` |

##### `_stringsToEvaluateToDetermineIfElementIsFollowedByAffordance` (`FormMetadata.js:3:21490`)

| Change |   Delta |            % |        Time | Samples | Callee                                           | Location                  |
| -----: | ------: | -----------: | ----------: | ------: | ------------------------------------------------ | ------------------------- |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `_dataForComputingMatchFromPageScanAfterElement` | `FormMetadata.js:3:22137` |
|    new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `pathFromAnchorWithoutLeadingSlash`              | `FormMetadata.js:3:8339`  |

##### `formsAndMetadata` (`FormMetadata.js:3:82286`)

| Change |   Delta |      % |           Time | Samples | Callee             | Location                  |
| -----: | ------: | -----: | -------------: | ------: | ------------------ | ------------------------- |
| +22.2% | +2.00ms | 100.0% | 9.0ms → 11.0ms |  9 → 11 | `_collectMetadata` | `FormMetadata.js:3:78950` |

##### `i` (`__InjectedScript_ReaderArticleFinder.js:12:29250`)

| Change |   Delta |            % |        Time | Samples | Callee                     | Location                                           |
| -----: | ------: | -----------: | ----------: | ------: | -------------------------- | -------------------------------------------------- |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `evaluate`                 | `<unknown>`                                        |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `normalizedElementTagName` | `__InjectedScript_ReaderArticleFinder.js:12:19601` |

##### `get` (`./w/load.php?lang=en&modules=mediawiki.user&skin=vector-2022&version=163ne:4:740`)

| Change |   Delta |            % |        Time | Samples | Callee         | Location                                                                            |
| -----: | ------: | -----------: | ----------: | ------: | -------------- | ----------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `escapeRegExp` | `./w/load.php?lang=en&modules=mediawiki.util&skin=vector-2022&version=1vbcg:11:619` |
|    new | +1.00ms | 0.0% → 50.0% | 0ms → 1.0ms |   0 → 1 | `match`        | `<unknown>`                                                                         |

##### `(anonymous)` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:558`)

|  Change |   Delta |             % |            Time | Samples | Callee          | Location                                                                                      |
| ------: | ------: | ------------: | --------------: | ------: | --------------- | --------------------------------------------------------------------------------------------- |
|  +23.1% | +3.00ms | 48.1% → 57.1% | 13.0ms → 16.0ms | 13 → 16 | `doPropagation` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:5:254`              |
| removed | -1.00ms |   3.7% → 0.0% |     1.0ms → 0ms |   1 → 0 | `(anonymous)`   | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:30:633`      |
| removed | -1.00ms |   3.7% → 0.0% |     1.0ms → 0ms |   1 → 0 | `doMaintenance` | `./w/load.php?lang=en&modules=ext.centralNotice.startUp&skin=vector-2022&version=bw1m8:3:383` |

##### `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`)

|  Change |   Delta |           % |        Time | Samples | Callee        | Location                                                                                               |
| ------: | ------: | ----------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------------------------ |
| removed | -1.00ms | 4.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:1:75`            |
|     new | +1.00ms | 0.0% → 3.8% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.uls.webfonts&skin=vector-2022&version=xgt2l:1:67`                    |
| removed | -1.00ms | 4.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.visualEditor.core.utils.parsing&skin=vector-2022&version=962r8:1:86` |
|     new | +1.00ms | 0.0% → 3.8% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.visualEditor.targetLoader&skin=vector-2022&version=1m9dx:1:80`       |
|     new | +1.00ms | 0.0% → 3.8% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:65`                      |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.uls.preferences&skin=vector-2022&version=11u78:1:1017`)

| Change |   Delta |             % |        Time | Samples | Callee           | Location                                                                                |
| -----: | ------: | ------------: | ----------: | ------: | ---------------- | --------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `ULSPreferences` | `./w/load.php?lang=en&modules=ext.uls.preferences&skin=vector-2022&version=11u78:1:163` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.uls.webfonts&skin=vector-2022&version=xgt2l:1:67`)

| Change |   Delta |             % |        Time | Samples | Callee        | Location                                                                             |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------ |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.uls.webfonts&skin=vector-2022&version=xgt2l:1:102` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.uls.webfonts&skin=vector-2022&version=xgt2l:1:102`)

| Change |   Delta |             % |        Time | Samples | Callee        | Location                                                                                 |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ---------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.uls.preferences&skin=vector-2022&version=11u78:1:1017` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.targetLoader&skin=vector-2022&version=1m9dx:1:80`)

| Change |   Delta |             % |        Time | Samples | Callee        | Location                                                                                         |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------------------ |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.visualEditor.targetLoader&skin=vector-2022&version=1m9dx:9:10` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.targetLoader&skin=vector-2022&version=1m9dx:9:10`)

| Change |   Delta |             % |        Time | Samples | Callee | Location    |
| -----: | ------: | ------------: | ----------: | ------: | ------ | ----------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `URL`  | `<unknown>` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:25:556`)

| Change |   Delta |             % |        Time | Samples | Callee    | Location                                                                                |
| -----: | ------: | ------------: | ----------: | ------: | --------- | --------------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `getFont` | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:24:95` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:41:751`)

| Change |   Delta |             % |        Time | Samples | Callee          | Location                                                                    |
| -----: | ------: | ------------: | ----------: | ------: | --------------- | --------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `createOptions` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:41:604` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:52:564`)

| Change |   Delta |             % |        Time | Samples | Callee     | Location                                                                    |
| -----: | ------: | ------------: | ----------: | ------: | ---------- | --------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `dataAttr` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:51:398` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:72:988`)

| Change |   Delta |             % |        Time | Samples | Callee   | Location                                                                    |
| -----: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `remove` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:62:821` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:65`)

| Change |   Delta |             % |        Time | Samples | Callee        | Location                                                                           |
| -----: | ------: | ------------: | ----------: | ------: | ------------- | ---------------------------------------------------------------------------------- |
|    new | +1.00ms | 0.0% → 100.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:100` |

##### `adoptableMetadataBlock` (`__InjectedScript_ReaderArticleFinder.js:13:48923`)

| Change |   Delta |      % |           Time | Samples | Callee                                          | Location                                           |
| -----: | ------: | -----: | -------------: | ------: | ----------------------------------------------- | -------------------------------------------------- |
| -68.9% | -7.18ms | 100.0% | 10.4ms → 3.2ms |   2 → 1 | `updateArticleBylineAndDateElementsIfNecessary` | `__InjectedScript_ReaderArticleFinder.js:13:53699` |

##### `updateArticleBylineAndDateElementsIfNecessary` (`__InjectedScript_ReaderArticleFinder.js:13:53699`)

| Change |   Delta |              % |          Time | Samples | Callee                               | Location                                           |
| -----: | ------: | -------------: | ------------: | ------: | ------------------------------------ | -------------------------------------------------- |
| -37.9% | -1.97ms | 50.0% → 100.0% | 5.2ms → 3.2ms |       1 | `updateArticleBylineAndDateElements` | `__InjectedScript_ReaderArticleFinder.js:13:53902` |

##### `de` (`__InjectedScript_ReaderArticleFinder.js:13:42521`)

|  Change |   Delta |             % |        Time | Samples | Callee             | Location                                          |
| ------: | ------: | ------------: | ----------: | ------: | ------------------ | ------------------------------------------------- |
| removed | -5.21ms | 100.0% → 0.0% | 5.2ms → 0ms |   1 → 0 | `stringSimilarity` | `__InjectedScript_ReaderArticleFinder.js:12:7091` |

##### `stringSimilarity` (`__InjectedScript_ReaderArticleFinder.js:12:7091`)

|  Change |   Delta |             % |        Time | Samples | Callee                | Location                                          |
| ------: | ------: | ------------: | ----------: | ------: | --------------------- | ------------------------------------------------- |
| removed | -5.21ms | 100.0% → 0.0% | 5.2ms → 0ms |   1 → 0 | `levenshteinDistance` | `__InjectedScript_ReaderArticleFinder.js:12:6770` |

##### `_findHiddenUsernameElement` (`FormMetadata.js:3:75498`)

|  Change |   Delta |            % |        Time | Samples | Callee               | Location                 |
| ------: | ------: | -----------: | ----------: | ------: | -------------------- | ------------------------ |
| removed | -1.00ms | 50.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `queryAllBySelector` | `FormMetadata.js:3:7383` |

##### `enqueue` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:255`)

|  Change |   Delta |            % |        Time | Samples | Callee        | Location                                                                           |
| ------: | ------: | -----------: | ----------: | ------: | ------------- | ---------------------------------------------------------------------------------- |
| removed | -1.00ms | 25.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:6:847` |
| removed | -1.00ms | 25.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `forEach`     | `<unknown>`                                                                        |

##### `require` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:8:344`)

|  Change |   Delta |            % |        Time | Samples | Callee                                       | Location                                                                                |
| ------: | ------: | -----------: | ----------: | ------: | -------------------------------------------- | --------------------------------------------------------------------------------------- |
|     new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `editAttemptStep.js`                         | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:61:32` |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `eventSender.js`                             | `./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:10:28`     |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `jar.js`                                     | `./w/load.php?lang=en&modules=mediawiki.cookie&skin=vector-2022&version=spq95:3:20`     |
| removed | -1.00ms | 20.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `resources/ext.quicksurveys.lib/lib.js`      | `./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:3:51` |
|     new | +1.00ms | 0.0% → 33.3% | 0ms → 1.0ms |   0 → 1 | `resources/skins.vector.js/dropdownMenus.js` | `./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:54:56`     |

##### `findArticleBylineElement` (`__InjectedScript_ReaderArticleFinder.js:13:50186`)

| Change |   Delta |      % |          Time | Samples | Callee                                     | Location                                           |
| -----: | ------: | -----: | ------------: | ------: | ------------------------------------------ | -------------------------------------------------- |
| -37.9% | -1.97ms | 100.0% | 5.2ms → 3.2ms |       1 | `findArticleBylineElementWithoutRejection` | `__InjectedScript_ReaderArticleFinder.js:13:50372` |

##### `findArticleBylineElementWithoutRejection` (`__InjectedScript_ReaderArticleFinder.js:13:50372`)

| Change |   Delta |      % |          Time | Samples | Callee                                  | Location                                          |
| -----: | ------: | -----: | ------------: | ------: | --------------------------------------- | ------------------------------------------------- |
| -37.9% | -1.97ms | 100.0% | 5.2ms → 3.2ms |       1 | `trimmedInnerTextIgnoringTextTransform` | `__InjectedScript_ReaderArticleFinder.js:12:6561` |

##### `updateArticleBylineAndDateElements` (`__InjectedScript_ReaderArticleFinder.js:13:53902`)

| Change |   Delta |      % |          Time | Samples | Callee                     | Location                                           |
| -----: | ------: | -----: | ------------: | ------: | -------------------------- | -------------------------------------------------- |
| -37.9% | -1.97ms | 100.0% | 5.2ms → 3.2ms |       1 | `findArticleBylineElement` | `__InjectedScript_ReaderArticleFinder.js:13:50186` |

##### `unformattedArticleTextContentIncludingMetadata` (`__InjectedScript_ReaderArticleFinder.js:13:67861`)

| Change |   Delta |             % |           Time | Samples | Callee                   | Location                                           |
| -----: | ------: | ------------: | -------------: | ------: | ------------------------ | -------------------------------------------------- |
| -68.9% | -7.18ms | 42.3% → 14.0% | 10.4ms → 3.2ms |   2 → 1 | `adoptableMetadataBlock` | `__InjectedScript_ReaderArticleFinder.js:13:48923` |
| +57.6% | +4.73ms | 33.3% → 55.8% | 8.2ms → 12.9ms |       4 | `articleTitle`           | `__InjectedScript_ReaderArticleFinder.js:13:39565` |
| +16.7% | +1.00ms | 24.4% → 30.2% |  6.0ms → 7.0ms |   6 → 7 | `articleNode`            | `__InjectedScript_ReaderArticleFinder.js:13:8074`  |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:1:75`)

|  Change |   Delta |             % |        Time | Samples | Callee        | Location                                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ------------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:4:23` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.navigationTiming&skin=vector-2022&version=o0d51:1:174`)

|  Change |   Delta |             % |        Time | Samples | Callee | Location                                                                                  |
| ------: | ------: | ------------: | ----------: | ------: | ------ | ----------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `main` | `./w/load.php?lang=en&modules=ext.navigationTiming&skin=vector-2022&version=o0d51:10:858` |

##### `elementAtPoint` (`__InjectedScript_ReaderArticleFinder.js:12:10176`)

|  Change |   Delta |             % |        Time | Samples | Callee        | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `nodeAtPoint` | `<unknown>` |

##### `findArticleBySearchingAllElements` (`__InjectedScript_ReaderArticleFinder.js:13:54939`)

|  Change |   Delta |            % |        Time | Samples | Callee                              | Location                                           |
| ------: | ------: | -----------: | ----------: | ------: | ----------------------------------- | -------------------------------------------------- |
| removed | -1.00ms | 25.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `shouldDisqualifyDueToScoreDensity` | `__InjectedScript_ReaderArticleFinder.js:12:30545` |

##### `findTextSamplesByVisualExamination` (`__InjectedScript_ReaderArticleFinder.js:13:65022`)

|  Change |   Delta |             % |        Time | Samples | Callee           | Location                                           |
| ------: | ------: | ------------: | ----------: | ------: | ---------------- | -------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `elementAtPoint` | `__InjectedScript_ReaderArticleFinder.js:12:10176` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:21:582`)

|  Change |   Delta |             % |        Time | Samples | Callee  | Location                                                                            |
| ------: | ------: | ------------: | ----------: | ------: | ------- | ----------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `Title` | `./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:4:472` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:30:633`)

|  Change |   Delta |             % |        Time | Samples | Callee       | Location                                                                                 |
| ------: | ------: | ------------: | ----------: | ------: | ------------ | ---------------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `isInSample` | `./w/load.php?lang=en&modules=ext.wikimediaEvents&skin=vector-2022&version=lu7fs:28:619` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:41:202`)

|  Change |   Delta |             % |        Time | Samples | Callee   | Location                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | -------- | --------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `select` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:34:179` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:515`)

|  Change |   Delta |             % |        Time | Samples | Callee | Location                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | ------ | --------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `add`  | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:42:286` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:77:412`)

|  Change |   Delta |             % |        Time | Samples | Callee  | Location                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | ------- | --------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `empty` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:78:292` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:6:28`)

|  Change |   Delta |             % |        Time | Samples | Callee          | Location                                                                           |
| ------: | ------: | ------------: | ----------: | ------: | --------------- | ---------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `parseImageUrl` | `./w/load.php?lang=en&modules=mediawiki.util&skin=vector-2022&version=1vbcg:10:55` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:6:847`)

|  Change |   Delta |             % |        Time | Samples | Callee        | Location                                                                    |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | --------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:782` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.storage&skin=vector-2022&version=jk2n9:3:391`)

|  Change |   Delta |             % |        Time | Samples | Callee        | Location                                                                          |
| ------: | ------: | ------------: | ----------: | ------: | ------------- | --------------------------------------------------------------------------------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `(anonymous)` | `./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:528` |

##### `(anonymous)` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:22:528`)

|  Change |   Delta |             % |        Time | Samples | Callee       | Location    |
| ------: | ------: | ------------: | ----------: | ------: | ------------ | ----------- |
| removed | -1.00ms | 100.0% → 0.0% | 1.0ms → 0ms |   1 → 0 | `setTimeout` | `<unknown>` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in time spent in their leaf frame.

| Change |   Delta |           % |        Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| -----: | ------: | ----------: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    new | +3.23ms | 0.0% → 3.2% | 0ms → 3.2ms |   0 → 1 | `domDistance` (`__InjectedScript_ReaderArticleFinder.js:12:2553`) ← `articleTitleInformation` (13:39662) ← `articleTitle` (13:39565) ← `unformattedArticleTextContentIncludingMetadata` (13:67861)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|    new | +3.23ms | 0.0% → 3.2% | 0ms → 3.2ms |   0 → 1 | `elementLooksLikePartOfACarousel` (`__InjectedScript_ReaderArticleFinder.js:12:8505`) ← `(anonymous)` (12:25480) ← `findExtraArticleCandidateElements` (13:57439) ← `findExtraArticle` (13:55651) ← `extraArticleNode` (13:8749) ← `articleTitleInformation` (13:39662) ← `articleTitle` (13:39565) ← `unformattedArticleTextContentIncludingMetadata` (13:67861)                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|    new | +3.23ms | 0.0% → 3.2% | 0ms → 3.2ms |   0 → 1 | `normalizedElementTagName` (`__InjectedScript_ReaderArticleFinder.js:12:19601`) ← `articleTitleInformation` (13:39662) ← `articleTitle` (13:39565) ← `unformattedArticleTextContentIncludingMetadata` (13:67861)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|    new | +3.23ms | 0.0% → 3.2% | 0ms → 3.2ms |   0 → 1 | `t` (`__InjectedScript_ReaderArticleFinder.js:13:56642`) ← `sortMerge` ← `sortMergeSort` ← `sort` ← `sortCandidateElementsInDescendingScoreOrder` (`__InjectedScript_ReaderArticleFinder.js:13:56628`) ← `findExtraArticle` (13:55651) ← `extraArticleNode` (13:8749) ← `articleTitleInformation` (13:39662) ← `articleTitle` (13:39565) ← `unformattedArticleTextContentIncludingMetadata` (13:67861)                                                                                                                                                                                                                                                                                                                                                                                                                           |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` (`FormMetadata.js:3:77436`) ← `_indexOfFormWithHighestScoreIfGreaterThanZero` (3:78192) ← `_markFormIsBestForStreamlinedLogin` (3:77367) ← `_collectMetadata` (3:78950) ← `formsAndMetadata` (3:82286)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` (`__InjectedScript_ReaderArticleFinder.js:12:26535`) ← `(anonymous)` (12:26177) ← `findCandidateElements` (13:56785) ← `findArticleBySearchingAllElements` (13:54939) ← `articleNode` (13:8074) ← `unformattedArticleTextContentIncludingMetadata` (13:67861)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:5743`) ← `(anonymous)` (1:35993) ← `(anonymous)` (1:8331) ← `(anonymous)` (1:93) ← `(anonymous)` (1:66) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `(anonymous)` (12:421) ← `flushCssBuffer` (4:217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:1:24`) ← `impl` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205`) ← `(program)` (`./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:1:1`) ← `eval` ← `indirectEval` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216`) ← `asyncEvalTask` (15:381) ← `(anonymous)` (15:294) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                               |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:106:794`) ← `each` (5:105) ← `initInterlanguageEntryPoint` (`./w/load.php?lang=en&modules=ext.uls.interface&skin=vector-2022&version=pe1oy:7:168`) ← `init` (17:667) ← `(anonymous)` (1:171) ← `js/ext.uls.interface.js` (1:137) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `(anonymous)` (12:421) ← `flushCssBuffer` (4:217)                                                                                                                                                                                                                                                                                                                                                         |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` (`./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:2:91`) ← `each` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105`) ← `toggleElement` (`./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:1:133`) ← `togglingHandler` (2:269) ← `actionHandler` (4:131) ← `(anonymous)` (3:722) ← `each` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:5:105`) ← `(anonymous)` (`./w/load.php?lang=en&modules=jquery.makeCollapsible&skin=vector-2022&version=1yvlc:3:674`) ← `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:1:977`) ← `mightThrow` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918`) ← `(anonymous)` (45:636) |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` (`./w/load.php?lang=en&modules=jquery.spinner&skin=vector-2022&version=2h5sk:1:100`) ← `(anonymous)` (1:65) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `execute` (10:868) ← `doPropagation` (5:254) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.api&skin=vector-2022&version=1yqeu:1:193`) ← `resources/src/mediawiki.api/index.js` (1:159) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `execute` (10:868) ← `doPropagation` (5:254) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:1:613`) ← `fire` (`./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:4:823`) ← `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:2:199`) ← `mightThrow` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918`) ← `(anonymous)` (45:636)                                                                                                                                                                                                                                                                                                                                                                                          |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `(anonymous)` (`./w/load.php?lang=en&modules=mmv.bootstrap&skin=vector-2022&version=176u6:1:24`) ← `impl` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205`) ← `(program)` (`./w/load.php?lang=en&modules=mmv.bootstrap&skin=vector-2022&version=176u6:1:1`) ← `eval` ← `indirectEval` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216`) ← `asyncEvalTask` (15:381) ← `(anonymous)` (15:294) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                         |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `URL` ← `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.targetLoader&skin=vector-2022&version=1m9dx:9:10`) ← `(anonymous)` (1:80) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `execute` (10:868) ← `doPropagation` (5:254) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `[Symbol.match]` ← `match` ← `get` (`./w/load.php?lang=en&modules=mediawiki.user&skin=vector-2022&version=163ne:4:740`) ← `makeControl` (`./w/load.php?lang=en&modules=skins.vector.clientPreferences&skin=vector-2022&version=1vmjt:6:854`) ← `makeClientPreference` (7:798) ← `(anonymous)` (9:688) ← `forEach` ← `(anonymous)` (`./w/load.php?lang=en&modules=skins.vector.clientPreferences&skin=vector-2022&version=1vmjt:9:632`) ← `Promise` ← `render` (`./w/load.php?lang=en&modules=skins.vector.clientPreferences&skin=vector-2022&version=1vmjt:9:504`) ← `(anonymous)` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:2:356`) ← `mightThrow` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918`) ← `(anonymous)` (45:636)                                   |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `_collectStringFromNodeForPageScan` (`FormMetadata.js:3:18053`) ← `_dataForComputingMatchFromPageScanAfterElement` (3:22137) ← `_stringsToEvaluateToDetermineIfElementIsFollowedByAffordance` (3:21490) ← `_isElementFollowedByForgotUserNameOrEmailAffordance` (3:19474) ← `_collectFormMetadata` (3:62833) ← `_collectMetadata` (3:78950) ← `formsAndMetadata` (3:82286)                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `_isAutoFillableTextField` (`FormMetadata.js:3:38801`) ← `_looksLikeCreditCardNumberField` (3:38899) ← `_collectControlMetadata` (3:46804) ← `_collectFormMetadata` (3:62833) ← `_collectMetadata` (3:78950) ← `formsAndMetadata` (3:82286)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `add` ← `activateSection` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:26:25`) ← `changeActiveSection` (28:416) ← `(anonymous)` (4:1038) ← `(anonymous)` (34:274)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|    new | +1.00ms | 0.0% → 1.0% | 0ms → 1.0ms |   0 → 1 | `add` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:61:116`) ← `(anonymous)` (61:27) ← `each` (5:105) ← `setupEventHandlers` (`./w/load.php?lang=en&modules=mmv.bootstrap&skin=vector-2022&version=176u6:10:19`) ← `bound setupEventHandlers` ← `mightThrow` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918`) ← `(anonymous)` (45:636)                                                                                                                                                                                                                                                                                                                                                                                                                                       |

### Improvements

Call stacks with the largest decrease in time spent in their leaf frame.

|  Change |   Delta |           % |          Time | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------: | ------: | ----------: | ------------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -5.21ms | 5.1% → 0.0% |   5.2ms → 0ms |   1 → 0 | `levenshteinDistance` (`__InjectedScript_ReaderArticleFinder.js:12:6770`) ← `stringSimilarity` (12:7091) ← `de` (13:42521) ← `articleTitleInformation` (13:39662) ← `articleTitle` (13:39565) ← `unformattedArticleTextContentIncludingMetadata` (13:67861)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed | -5.21ms | 5.1% → 0.0% |   5.2ms → 0ms |   1 → 0 | `updateArticleBylineAndDateElementsIfNecessary` (`__InjectedScript_ReaderArticleFinder.js:13:53699`) ← `adoptableMetadataBlock` (13:48923) ← `unformattedArticleTextContentIncludingMetadata` (13:67861)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -37.9% | -1.97ms | 5.1% → 3.2% | 5.2ms → 3.2ms |       1 | `trimmedInnerTextIgnoringTextTransform` (`__InjectedScript_ReaderArticleFinder.js:12:6561`) ← `findArticleBylineElementWithoutRejection` (13:50372) ← `findArticleBylineElement` (13:50186) ← `updateArticleBylineAndDateElements` (13:53902) ← `updateArticleBylineAndDateElementsIfNecessary` (13:53699) ← `adoptableMetadataBlock` (13:48923) ← `unformattedArticleTextContentIncludingMetadata` (13:67861)                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` (`FormMetadata.js:3:11837`) ← `(anonymous)` (3:14331) ← `_collectFormMetadata` (3:62833) ← `_collectMetadata` (3:78950) ← `formsAndMetadata` (3:82286)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` (`FormMetadata.js:3:16812`) ← `reduce` ← `FormMetadata` (`FormMetadata.js:3:16095`) ← `(program)` (1:1)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.cite.ux-enhancements&skin=vector-2022&version=1cpqh:4:23`) ← `(anonymous)` (1:75) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `(anonymous)` (12:421) ← `flushCssBuffer` (4:217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.popups.main&skin=vector-2022&version=18lyf:1:4502`) ← `(anonymous)` (1:35993) ← `(anonymous)` (1:8331) ← `(anonymous)` (1:93) ← `(anonymous)` (1:66) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `(anonymous)` (12:421) ← `flushCssBuffer` (4:217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:24`) ← `impl` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205`) ← `(program)` (`./w/load.php?lang=en&modules=ext.quicksurveys.lib&skin=vector-2022&version=kdhjm:1:1`) ← `eval` ← `indirectEval` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216`) ← `asyncEvalTask` (15:381) ← `(anonymous)` (15:294) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:24`) ← `impl` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:18:205`) ← `(program)` (`./w/load.php?lang=en&modules=ext.testKitchen&skin=vector-2022&version=45lgo:1:1`) ← `eval` ← `indirectEval` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:216`) ← `asyncEvalTask` (15:381) ← `(anonymous)` (15:294) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                          |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.uls.interface&skin=vector-2022&version=pe1oy:1:171`) ← `js/ext.uls.interface.js` (1:137) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `(anonymous)` (12:421) ← `flushCssBuffer` (4:217)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.core.utils.parsing&skin=vector-2022&version=962r8:1:86`) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `execute` (10:868) ← `doPropagation` (5:254) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:1:420`) ← `(anonymous)` (1:92) ← `(anonymous)` (1:57) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `execute` (10:868) ← `doPropagation` (5:254) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:37:790`) ← `jQuery` (2:599) ← `addPortletLink` (`./w/load.php?lang=en&modules=mediawiki.util&skin=vector-2022&version=1vbcg:7:135`) ← `makeClientPreference` (`./w/load.php?lang=en&modules=skins.vector.clientPreferences&skin=vector-2022&version=1vmjt:7:798`) ← `(anonymous)` (9:688) ← `forEach` ← `(anonymous)` (`./w/load.php?lang=en&modules=skins.vector.clientPreferences&skin=vector-2022&version=1vmjt:9:632`) ← `Promise` ← `render` (`./w/load.php?lang=en&modules=skins.vector.clientPreferences&skin=vector-2022&version=1vmjt:9:504`) ← `(anonymous)` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:2:356`) ← `mightThrow` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918`) ← `(anonymous)` (45:636) |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:46:782`) ← `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:6:847`) ← `enqueue` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:10:255`) ← `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:6:539`) ← `init` (`./w/load.php?lang=en&modules=skins.vector.js&skin=vector-2022&version=1v3o6:2:835`) ← `resources/skins.vector.js/skin.js` (1:155) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `(anonymous)` (12:421) ← `flushCssBuffer` (4:217)                                                                                                                                                               |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.toc&skin=vector-2022&version=i14xp:1:791`) ← `fire` (`./w/load.php?lang=en&modules=mediawiki.base&skin=vector-2022&version=13iwe:4:823`) ← `(anonymous)` (`./w/load.php?lang=en&modules=mediawiki.page.ready&skin=vector-2022&version=1et5k:2:199`) ← `mightThrow` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918`) ← `(anonymous)` (45:636)                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `(anonymous)` (`./wiki/Profiling_(computer_programming):6:19`) ← `(program)` (6:10)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `Set` ← `findArticleByVisualExamination` (`__InjectedScript_ReaderArticleFinder.js:13:63913`) ← `isReaderModeAvailable` (13:1893)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `Title` (`./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:4:472`) ← `(anonymous)` (`./w/load.php?lang=en&modules=ext.visualEditor.desktopArticleTarget.init&skin=vector-2022&version=1xmtn:21:582`) ← `(anonymous)` (23:207) ← `mightThrow` (`./w/load.php?lang=en&modules=jquery&skin=vector-2022&version=r2z40:44:918`) ← `(anonymous)` (45:636)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `Title.js` (`./w/load.php?lang=en&modules=mediawiki.Title&skin=vector-2022&version=1fg2m:1:105`) ← `runScript` (`./w/load.php?lang=en&modules=startup&only=scripts&raw=1&skin=vector-2022:11:59`) ← `execute` (10:868) ← `doPropagation` (5:254) ← `(anonymous)` (22:558)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed | -1.00ms | 1.0% → 0.0% |   1.0ms → 0ms |   1 → 0 | `_createLogicalFormsForControls` (`FormMetadata.js:3:23832`) ← `_logicalFormsInPage` (3:27143) ← `_collectMetadata` (3:78950) ← `formsAndMetadata` (3:82286)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
