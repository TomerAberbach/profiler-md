# Sampling profile diff

Collected 1,266 → 974 samples (-292 samples, -23.1%).

| Category         | Change | Delta |             % |     Samples |
| ---------------- | -----: | ----: | ------------: | ----------: |
| Ours             | -22.4% |  -229 | 80.7% → 81.4% | 1,022 → 793 |
| Native           | -30.8% |   -60 | 15.4% → 13.9% |   195 → 135 |
| Unknown          | -11.1% |    -5 |   3.6% → 4.1% |     45 → 40 |
| Standard library | +50.0% |    +2 |   0.3% → 0.6% |       4 → 6 |

Paths starting with `./` or `../` are relative to `/nix/store/j2r11kxv91yl5xqppy3vy84klwxjbz1i-source/` on the base side and to `/nix/store/lxg1pnrmz21ljinmjza552wh8l7byj0q-source/` on the current side.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── … 994 → 758 samples (78.5% → 77.8%, self 0.9% → 0.7%, self 3.6% → 4.1% globally) (anonymous)
│   ├── … 665 → 521 samples (52.5% → 53.5%) (anonymous) at ./lib/attrsets.nix:1188:85 → 1193:85
│   │   └── … 665 → 521 samples (52.5% → 53.5%) primop addErrorContext at ./lib/modules.nix:1147:15
│   │       ├── … 324 → 276 samples (25.6% → 28.3%) primop getAttr at «nix-internal»/derivation-internal.nix:50:17
│   │       │   ├── … 21 → 12 samples (1.7% → 1.2%, self 1.4% → 0.9%) filter at ./nixos/modules/misc/documentation.nix:126:13
│   │       │   └── 295 → 258 samples (23.3% → 26.5%) 301 more callees, led by (1.7% → 2.0%) primop derivationStrict:system-path at 37:12
│   │       ├── 116 → 95 samples (9.2% → 9.8%) primop all at 1253:17
│   │       │   └── … 106 → 90 samples (8.4% → 9.2%) primop getAttr at «nix-internal»/derivation-internal.nix:50:17
│   │       │       ├── … 9 samples (0.7% → 0.9%) primop derivationStrict:gst-plugins-bad-1.26.11 at «nix-internal»/derivation-internal.nix:37:12
│   │       │       │   ├── 7 samples (0.6% → 0.7%, self 11.8% → 14.0% globally) (anonymous) at ./pkgs/stdenv/generic/make-derivation.nix:582:18
│   │       │       │   └── … 2 → 0 samples (0.2% → 0.0%, self 5.3% → 2.3% globally) primop functionArgs at ./lib/trivial.nix:1109:86
│   │       │       └── 97 → 81 samples (7.7% → 8.3%) 92 more callees, led by (1.0% → 1.8%) primop derivationStrict:cargo-vendor-dir at «nix-internal»/derivation-internal.nix:37:12
│   │       ├── 110 → 78 samples (8.7% → 8.0%) primop addErrorContext at 1227:11
│   │       │   └── 110 → 78 samples (8.7% → 8.0%) primop isAttrs at 1228:15 …
│   │       └── 113 → 71 samples (8.9% → 7.3%) 8 more callees, led by (7.3% → 5.4%) primop any at 1209:14
│   ├── … 133 → 130 samples (10.5% → 13.3%) primop addErrorContext at ./lib/modules.nix:1147:15
│   │   └── 133 → 130 samples (10.5% → 13.3%) 4 more callees, led by (6.3% → 8.1%) primop any at 1209:14
│   ├── … 107 → 27 samples (8.5% → 2.8%) primop isString at ./pkgs/stdenv/generic/make-derivation.nix:1009:14
│   │   ├── 80 → 15 samples (6.3% → 1.5%) primop toString at ./pkgs/servers/http/nginx/generic.nix:180:26 → 178:26
│   │   │   └── 80 → 15 samples (6.3% → 1.5%) primop getAttr at «nix-internal»/derivation-internal.nix:50:17
│   │   │       ├── … 20 → 1 sample (1.6% → 0.1%) primop derivationStrict:minimal-bootstrap-test-builder at «nix-internal»/derivation-internal.nix:37:12
│   │   │       │   └── 19 → 1 sample (1.5% → 0.1%) primop mapAttrs at ./pkgs/os-specific/linux/minimal-bootstrap/utils.nix:42:19
│   │   │       ├── … 11 → 1 sample (0.9% → 0.1%) primop derivationStrict:stdenv-linux at «nix-internal»/derivation-internal.nix:37:12
│   │   │       │   └── 9 → 1 sample (0.7% → 0.1%) getOutput at ./pkgs/stdenv/linux/default.nix:773:16
│   │   │       ├── … 4 → 1 sample (0.3% → 0.1%) primop derivationStrict:autoreconf-hook at «nix-internal»/derivation-internal.nix:37:12
│   │   │       │   └── 4 → 1 sample (0.3% → 0.1%, self 7.6% → 7.3% globally) (anonymous) at ./pkgs/stdenv/generic/make-derivation.nix:631:18
│   │   │       ├── … 1 → 0 samples (0.1% → 0.0%) primop derivationStrict:Python-3.13.13.tar.xz at «nix-internal»/derivation-internal.nix:37:12
│   │   │       │   └── 1 → 0 samples (0.1% → 0.0%, self 4.4% → 3.7% globally) makeCMakeFlags at ./pkgs/stdenv/generic/make-derivation.nix:970:24
│   │   │       └── 44 → 12 samples (3.5% → 1.2%) 28 more callees, led by (0.4% → 0.2%) primop derivationStrict:pkg-config-wrapper-0.29.2 at «nix-internal»/derivation-internal.nix:37:12
│   │   └── 27 → 12 samples (2.1% → 1.2%) 4 more callees, led by (1.1% → 0.5%) getOutput at ./pkgs/build-support/cc-wrapper/default.nix:984:13
│   └── 77 → 73 samples (6.1% → 7.5%) 15 more callees, led by (3.6% → 4.2%) optional at ./nixos/modules/system/boot/systemd/tmpfiles.nix:218:15
├── 153 → 143 samples (12.1% → 14.7%) primop derivationStrict:nixos-system-profiler-26.11pre-git at «nix-internal»/derivation-internal.nix:37:12
│   ├── 131 → 117 samples (10.3% → 12.0%) primop getAttr at 50:17
│   │   └── 131 → 117 samples (10.3% → 12.0%) 61 more callees, led by (3.3% → 4.2%) primop derivationStrict:etc at 37:12
│   └── 22 → 26 samples (1.7% → 2.7%) 3 more callees, led by (1.7% → 2.6%) (anonymous) at ./nixos/modules/system/activation/top-level.nix:43:7
└── 118 → 72 samples (9.3% → 7.4%) primop seq at ./lib/modules.nix:402:18
    ├── … 63 → 32 samples (5.0% → 3.3%) reverseList at ./lib/modules.nix:275:37
    │   ├── … 60 → 0 samples (4.7% → 0.0%, self 4.7% → 3.2% globally) applyModuleArgs at ./lib/modules.nix:705:56
    │   └── 0 → 32 samples (0.0% → 3.3%) primop genList at ./lib/lists.nix:1131:5 …
    └── 55 → 40 samples (4.3% → 4.1%) 2 more callees, led by (4.1% → 3.9%) primop concatLists at 944:11
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function           | Location                                                           |
| ------: | ----: | ----------: | ------: | ------------------ | ------------------------------------------------------------------ |
| +500.0% |    +5 | 0.1% → 0.6% |   1 → 6 | `makeOutputChecks` | `./pkgs/stdenv/generic/make-derivation.nix:867:35`                 |
| +100.0% |    +4 | 0.3% → 0.8% |   4 → 8 | `(anonymous)`      | `./pkgs/stdenv/generic/make-derivation.nix:983:18`                 |
|  +57.1% |    +4 | 0.6% → 1.1% |  7 → 11 | `optionalString`   | `./pkgs/development/haskell-modules/generic-builder.nix:686:11`    |
|     new |    +4 | 0.0% → 0.4% |   0 → 4 | `primop elemAt`    | `./lib/lists.nix:141:48`                                           |
| +150.0% |    +3 | 0.2% → 0.5% |   2 → 5 | `(anonymous)`      | `<nix/fetchurl.nix>:41:1`                                          |
|     new |    +3 | 0.0% → 0.3% |   0 → 3 | `(anonymous)`      | `./pkgs/build-support/trivial-builders/default.nix:563:13`         |
|     new |    +3 | 0.0% → 0.3% |   0 → 3 | `getOutput`        | `./lib/strings.nix:567:86 → 613:48`                                |
|  +13.0% |    +3 | 1.8% → 2.7% | 23 → 26 | `mkCrate`          | `./pkgs/build-support/rust/import-cargo-lock.nix:156:5`            |
| +150.0% |    +3 | 0.2% → 0.5% |   2 → 5 | `primop map`       | `./pkgs/stdenv/generic/make-derivation.nix:631:13`                 |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)`      | `./pkgs/os-specific/linux/minimal-bootstrap/utils.nix:26:18`       |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `buildPkgDb`       | `./pkgs/development/haskell-modules/generic-builder.nix:726:13`    |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `escapeOptionPart` | `./lib/options.nix:825:9`                                          |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `functor`          | `./pkgs/development/interpreters/python/cpython/default.nix:323:9` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `mergeOptionDecls` | `./lib/modules.nix:888:40`                                         |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `primop any`       | `./lib/modules.nix:1209:14`                                        |
|  +28.6% |    +2 | 0.6% → 0.9% |   7 → 9 | `primop dirOf`     | `./pkgs/os-specific/linux/minimal-bootstrap/utils.nix:86:24`       |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `primop head`      | `«nix-internal»/derivation-internal.nix:60:2`                      |
| +100.0% |    +2 | 0.2% → 0.4% |   2 → 4 | `primop mapAttrs`  | `./pkgs/stdenv/generic/make-derivation.nix:1006:9`                 |
| +100.0% |    +2 | 0.2% → 0.4% |   2 → 4 | `primop toString`  | `./pkgs/development/haskell-modules/generic-builder.nix:698:49`    |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `(anonymous)`      | `./lib/asserts.nix:195:54`                                         |

##### Ours

|  Change | Delta |           % | Samples | Function           | Location                                                           |
| ------: | ----: | ----------: | ------: | ------------------ | ------------------------------------------------------------------ |
| +500.0% |    +5 | 0.1% → 0.6% |   1 → 6 | `makeOutputChecks` | `./pkgs/stdenv/generic/make-derivation.nix:867:35`                 |
| +100.0% |    +4 | 0.3% → 0.8% |   4 → 8 | `(anonymous)`      | `./pkgs/stdenv/generic/make-derivation.nix:983:18`                 |
|  +57.1% |    +4 | 0.6% → 1.1% |  7 → 11 | `optionalString`   | `./pkgs/development/haskell-modules/generic-builder.nix:686:11`    |
|     new |    +3 | 0.0% → 0.3% |   0 → 3 | `(anonymous)`      | `./pkgs/build-support/trivial-builders/default.nix:563:13`         |
|     new |    +3 | 0.0% → 0.3% |   0 → 3 | `getOutput`        | `./lib/strings.nix:567:86 → 613:48`                                |
|  +13.0% |    +3 | 1.8% → 2.7% | 23 → 26 | `mkCrate`          | `./pkgs/build-support/rust/import-cargo-lock.nix:156:5`            |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)`      | `./pkgs/os-specific/linux/minimal-bootstrap/utils.nix:26:18`       |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `buildPkgDb`       | `./pkgs/development/haskell-modules/generic-builder.nix:726:13`    |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `escapeOptionPart` | `./lib/options.nix:825:9`                                          |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `functor`          | `./pkgs/development/interpreters/python/cpython/default.nix:323:9` |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `mergeOptionDecls` | `./lib/modules.nix:888:40`                                         |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `(anonymous)`      | `./lib/asserts.nix:195:54`                                         |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `(anonymous)`      | `./lib/customisation.nix:163:26`                                   |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `(anonymous)`      | `./lib/customisation.nix:363:14`                                   |
|  +50.0% |    +1 | 0.2% → 0.3% |   2 → 3 | `(anonymous)`      | `./lib/customisation.nix:423:26`                                   |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `(anonymous)`      | `./lib/modules.nix:296:12`                                         |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `(anonymous)`      | `./lib/modules.nix:591:44`                                         |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `(anonymous)`      | `./lib/modules.nix:813:11`                                         |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `(anonymous)`      | `./lib/modules.nix:878:19`                                         |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `(anonymous)`      | `./lib/modules.nix:881:13`                                         |

##### Native

|  Change | Delta |           % | Samples | Function                  | Location                                                        |
| ------: | ----: | ----------: | ------: | ------------------------- | --------------------------------------------------------------- |
|     new |    +4 | 0.0% → 0.4% |   0 → 4 | `primop elemAt`           | `./lib/lists.nix:141:48`                                        |
| +150.0% |    +3 | 0.2% → 0.5% |   2 → 5 | `primop map`              | `./pkgs/stdenv/generic/make-derivation.nix:631:13`              |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `primop any`              | `./lib/modules.nix:1209:14`                                     |
|  +28.6% |    +2 | 0.6% → 0.9% |   7 → 9 | `primop dirOf`            | `./pkgs/os-specific/linux/minimal-bootstrap/utils.nix:86:24`    |
|     new |    +2 | 0.0% → 0.2% |   0 → 2 | `primop head`             | `«nix-internal»/derivation-internal.nix:60:2`                   |
| +100.0% |    +2 | 0.2% → 0.4% |   2 → 4 | `primop mapAttrs`         | `./pkgs/stdenv/generic/make-derivation.nix:1006:9`              |
| +100.0% |    +2 | 0.2% → 0.4% |   2 → 4 | `primop toString`         | `./pkgs/development/haskell-modules/generic-builder.nix:698:49` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `primop any`              | `./pkgs/stdenv/generic/make-derivation.nix:519:42`              |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `primop catAttrs`         | `./lib/modules.nix:527:37`                                      |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `primop concatMap`        | `./lib/modules.nix:495:26`                                      |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `primop concatStringsSep` | `./nixos/lib/systemd-lib.nix:509:11`                            |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `primop concatStringsSep` | `./pkgs/development/libraries/boost/generic.nix:80:12`          |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `primop concatStringsSep` | `./pkgs/development/libraries/ffmpeg/generic.nix:1015:32`       |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `primop concatStringsSep` | `./pkgs/stdenv/generic/make-derivation.nix:768:13`              |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `primop elem`             | `./lib/modules.nix:497:27`                                      |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `primop elemAt`           | `./lib/lists.nix:347:43 → 350:43`                               |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `primop elemAt`           | `./lib/lists.nix:1522:14`                                       |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `primop filter`           | `./lib/attrsets.nix:662:45 → 667:45`                            |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `primop filter`           | `./lib/modules.nix:568:23`                                      |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `primop head`             | `./pkgs/build-support/fetchurl/boot.nix:56:33`                  |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function              | Location                                                            |
| ------: | ----: | ------------: | --------: | --------------------- | ------------------------------------------------------------------- |
|  -67.2% |   -45 |   5.3% → 2.3% |   67 → 22 | `primop functionArgs` | `./lib/trivial.nix:1109:86`                                         |
|  -48.3% |   -29 |   4.7% → 3.2% |   60 → 31 | `applyModuleArgs`     | `./lib/modules.nix:705:56`                                          |
|  -26.0% |   -25 |   7.6% → 7.3% |   96 → 71 | `(anonymous)`         | `./pkgs/stdenv/generic/make-derivation.nix:631:18`                  |
|  -24.7% |   -22 |   7.0% → 6.9% |   89 → 67 | `(anonymous)`         | `./pkgs/stdenv/generic/make-derivation.nix:563:18`                  |
|  -35.7% |   -20 |   4.4% → 3.7% |   56 → 36 | `makeCMakeFlags`      | `./pkgs/stdenv/generic/make-derivation.nix:970:24`                  |
|  -86.4% |   -19 |   1.7% → 0.3% |    22 → 3 | `primop mapAttrs`     | `./pkgs/os-specific/linux/minimal-bootstrap/utils.nix:42:19`        |
|   -8.7% |   -13 | 11.8% → 14.0% | 149 → 136 | `(anonymous)`         | `./pkgs/stdenv/generic/make-derivation.nix:582:18`                  |
|  -58.8% |   -10 |   1.3% → 0.7% |    17 → 7 | `binaryMerge`         | `./lib/attrsets.nix:1623:11 → 1628:11`                              |
|  -50.0% |    -9 |   1.4% → 0.9% |    18 → 9 | `filter`              | `./nixos/modules/misc/documentation.nix:126:13`                     |
| removed |    -8 |   0.6% → 0.0% |     8 → 0 | `(anonymous)`         | `./lib/strings.nix:567:47`                                          |
|  -88.9% |    -8 |   0.7% → 0.1% |     9 → 1 | `getOutput`           | `./pkgs/stdenv/linux/default.nix:773:16`                            |
|  -11.1% |    -5 |   3.6% → 4.1% |   45 → 40 | `(anonymous)`         | `<unknown>`                                                         |
|  -83.3% |    -5 |   0.5% → 0.1% |     6 → 1 | `(anonymous)`         | `./nixos/doc/manual/default.nix:112:55`                             |
|  -71.4% |    -5 |   0.6% → 0.2% |     7 → 2 | `extends`             | `./lib/fixed-points.nix:331:16`                                     |
|  -10.3% |    -4 |   3.1% → 3.6% |   39 → 35 | `optionals`           | `./pkgs/stdenv/generic/make-derivation.nix:542:26`                  |
| removed |    -3 |   0.2% → 0.0% |     3 → 0 | `(anonymous)`         | `./pkgs/tools/text/gnugrep/default.nix:26:9`                        |
| removed |    -3 |   0.2% → 0.0% |     3 → 0 | `functor`             | `./pkgs/build-support/pkg-config-wrapper/default.nix:131:15`        |
|  -30.0% |    -3 |   0.8% → 0.7% |    10 → 7 | `getRes`              | `./pkgs/os-specific/linux/minimal-bootstrap/mes/default.nix:269:20` |
|  -75.0% |    -3 |   0.3% → 0.1% |     4 → 1 | `optionalString`      | `./pkgs/build-support/trivial-builders/default.nix:761:11`          |
|  -42.9% |    -3 |   0.6% → 0.4% |     7 → 4 | `optionalString`      | `./pkgs/development/haskell-modules/generic-builder.nix:835:9`      |

##### Ours

|  Change | Delta |             % |   Samples | Function          | Location                                                            |
| ------: | ----: | ------------: | --------: | ----------------- | ------------------------------------------------------------------- |
|  -48.3% |   -29 |   4.7% → 3.2% |   60 → 31 | `applyModuleArgs` | `./lib/modules.nix:705:56`                                          |
|  -26.0% |   -25 |   7.6% → 7.3% |   96 → 71 | `(anonymous)`     | `./pkgs/stdenv/generic/make-derivation.nix:631:18`                  |
|  -24.7% |   -22 |   7.0% → 6.9% |   89 → 67 | `(anonymous)`     | `./pkgs/stdenv/generic/make-derivation.nix:563:18`                  |
|  -35.7% |   -20 |   4.4% → 3.7% |   56 → 36 | `makeCMakeFlags`  | `./pkgs/stdenv/generic/make-derivation.nix:970:24`                  |
|   -8.7% |   -13 | 11.8% → 14.0% | 149 → 136 | `(anonymous)`     | `./pkgs/stdenv/generic/make-derivation.nix:582:18`                  |
|  -58.8% |   -10 |   1.3% → 0.7% |    17 → 7 | `binaryMerge`     | `./lib/attrsets.nix:1623:11 → 1628:11`                              |
|  -50.0% |    -9 |   1.4% → 0.9% |    18 → 9 | `filter`          | `./nixos/modules/misc/documentation.nix:126:13`                     |
| removed |    -8 |   0.6% → 0.0% |     8 → 0 | `(anonymous)`     | `./lib/strings.nix:567:47`                                          |
|  -88.9% |    -8 |   0.7% → 0.1% |     9 → 1 | `getOutput`       | `./pkgs/stdenv/linux/default.nix:773:16`                            |
|  -83.3% |    -5 |   0.5% → 0.1% |     6 → 1 | `(anonymous)`     | `./nixos/doc/manual/default.nix:112:55`                             |
|  -71.4% |    -5 |   0.6% → 0.2% |     7 → 2 | `extends`         | `./lib/fixed-points.nix:331:16`                                     |
|  -10.3% |    -4 |   3.1% → 3.6% |   39 → 35 | `optionals`       | `./pkgs/stdenv/generic/make-derivation.nix:542:26`                  |
| removed |    -3 |   0.2% → 0.0% |     3 → 0 | `(anonymous)`     | `./pkgs/tools/text/gnugrep/default.nix:26:9`                        |
| removed |    -3 |   0.2% → 0.0% |     3 → 0 | `functor`         | `./pkgs/build-support/pkg-config-wrapper/default.nix:131:15`        |
|  -30.0% |    -3 |   0.8% → 0.7% |    10 → 7 | `getRes`          | `./pkgs/os-specific/linux/minimal-bootstrap/mes/default.nix:269:20` |
|  -75.0% |    -3 |   0.3% → 0.1% |     4 → 1 | `optionalString`  | `./pkgs/build-support/trivial-builders/default.nix:761:11`          |
|  -42.9% |    -3 |   0.6% → 0.4% |     7 → 4 | `optionalString`  | `./pkgs/development/haskell-modules/generic-builder.nix:835:9`      |
|  -60.0% |    -3 |   0.4% → 0.2% |     5 → 2 | `optionalString`  | `./pkgs/stdenv/generic/default.nix:144:11`                          |
| removed |    -2 |   0.2% → 0.0% |     2 → 0 | `(anonymous)`     | `./nixos/lib/systemd-unit-options.nix:503:56`                       |
| removed |    -2 |   0.2% → 0.0% |     2 → 0 | `(anonymous)`     | `./nixos/modules/misc/documentation.nix:49:18`                      |

##### Native

|  Change | Delta |           % | Samples | Function                            | Location                                                                 |
| ------: | ----: | ----------: | ------: | ----------------------------------- | ------------------------------------------------------------------------ |
|  -67.2% |   -45 | 5.3% → 2.3% | 67 → 22 | `primop functionArgs`               | `./lib/trivial.nix:1109:86`                                              |
|  -86.4% |   -19 | 1.7% → 0.3% |  22 → 3 | `primop mapAttrs`                   | `./pkgs/os-specific/linux/minimal-bootstrap/utils.nix:42:19`             |
|  -42.9% |    -3 | 0.6% → 0.4% |   7 → 4 | `primop getAttr`                    | `«nix-internal»/derivation-internal.nix:50:17`                           |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `primop elemAt`                     | `./lib/attrsets.nix:288:52`                                              |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `primop import`                     | `./pkgs/stdenv/generic/make-derivation.nix:200:12`                       |
| removed |    -2 | 0.2% → 0.0% |   2 → 0 | `primop map`                        | `./lib/modules.nix:1191:11`                                              |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `primop unsafeDiscardStringContext` | `./lib/strings.nix:2904:7 → 2911:7`                                      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `primop addErrorContext`            | `./lib/modules.nix:726:9`                                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `primop addErrorContext`            | `./lib/modules.nix:1200:14`                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `primop addErrorContext`            | `./lib/modules.nix:1227:11`                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `primop all`                        | `./lib/customisation.nix:321:31`                                         |
|  -20.0% |    -1 |        0.4% |   5 → 4 | `primop all`                        | `./lib/modules.nix:1253:17`                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `primop all`                        | `./lib/types.nix:113:8`                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `primop all`                        | `./pkgs/stdenv/generic/make-derivation.nix:491:12`                       |
|  -25.0% |    -1 |        0.3% |   4 → 3 | `primop any`                        | `./pkgs/stdenv/generic/make-derivation.nix:519:7`                        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `primop concatLists`                | `./lib/modules.nix:527:24`                                               |
|  -33.3% |    -1 |        0.2% |   3 → 2 | `primop concatMap`                  | `./lib/modules.nix:1434:18`                                              |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `primop concatStringsSep`           | `./pkgs/development/compilers/gcc/default.nix:97:17`                     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `primop concatStringsSep`           | `./pkgs/development/haskell-modules/generic-builder.nix:710:30`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `primop concatStringsSep`           | `./pkgs/os-specific/linux/minimal-bootstrap/heirloom/default.nix:132:30` |

##### Unknown

| Change | Delta |           % | Samples | Function      | Location    |
| -----: | ----: | ----------: | ------: | ------------- | ----------- |
| -11.1% |    -5 | 3.6% → 4.1% | 45 → 40 | `(anonymous)` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `makeOutputChecks` (`./pkgs/stdenv/generic/make-derivation.nix:867:35`)

| Change | Delta |            % | Samples | Caller                                              | Location                                       |
| -----: | ----: | -----------: | ------: | --------------------------------------------------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `primop derivationStrict:crate-cfg-if-1.0.4.tar.gz` | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `primop derivationStrict:docbook-xml-4.4.zip`       | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `primop derivationStrict:lazy-options.json`         | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `primop derivationStrict:nginx.conf`                | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `primop derivationStrict:patch-ev.c`                | `«nix-internal»/derivation-internal.nix:37:12` |

##### `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:983:18`)

|  Change | Delta |            % | Samples | Caller                                                  | Location                                                                |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------- | ----------------------------------------------------------------------- |
|     new |    +1 | 0.0% → 12.5% |   0 → 1 | `(anonymous)`                                           | `./pkgs/development/libraries/gobject-introspection/wrapper.nix:110:31` |
|     new |    +1 | 0.0% → 12.5% |   0 → 1 | `primop derivationStrict:asciidoc-10.2.1`               | `«nix-internal»/derivation-internal.nix:37:12`                          |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `primop derivationStrict:bootstrap-stage3-stdenv-linux` | `«nix-internal»/derivation-internal.nix:37:12`                          |
|     new |    +1 | 0.0% → 12.5% |   0 → 1 | `primop derivationStrict:dleyna-0.8.3`                  | `«nix-internal»/derivation-internal.nix:37:12`                          |
|     new |    +1 | 0.0% → 12.5% |   0 → 1 | `primop derivationStrict:either-1.15.0`                 | `«nix-internal»/derivation-internal.nix:37:12`                          |

##### `optionalString` (`./pkgs/development/haskell-modules/generic-builder.nix:686:11`)

| Change | Delta |           % | Samples | Caller                                                   | Location                                       |
| -----: | ----: | ----------: | ------: | -------------------------------------------------------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 9.1% |   0 → 1 | `primop derivationStrict:ChasingBottoms-1.3.1.17`        | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 9.1% |   0 → 1 | `primop derivationStrict:attoparsec-0.14.4`              | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 9.1% |   0 → 1 | `primop derivationStrict:base16-bytestring-1.0.2.0`      | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 9.1% |   0 → 1 | `primop derivationStrict:crypton-x509-validation-1.6.14` | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 9.1% |   0 → 1 | `primop derivationStrict:fgl-5.8.3.0`                    | `«nix-internal»/derivation-internal.nix:37:12` |

##### `primop elemAt` (`./lib/lists.nix:141:48`)

| Change | Delta |             % | Samples | Caller              | Location                        |
| -----: | ----: | ------------: | ------: | ------------------- | ------------------------------- |
|    new |    +4 | 0.0% → 100.0% |   0 → 4 | `composeExtensions` | `./lib/fixed-points.nix:346:17` |

##### `(anonymous)` (`<nix/fetchurl.nix>:41:1`)

|  Change | Delta |              % | Samples | Caller          | Location                                                                 |
| ------: | ----: | -------------: | ------: | --------------- | ------------------------------------------------------------------------ |
| +100.0% |    +2 | 100.0% → 80.0% |   2 → 4 | `primop import` | `./pkgs/build-support/fetchurl/boot.nix:41:1`                            |
|     new |    +1 |   0.0% → 20.0% |   0 → 1 | `primop import` | `./pkgs/os-specific/linux/minimal-bootstrap/stage0-posix/hex0.nix:22:15` |

##### `(anonymous)` (`./pkgs/build-support/trivial-builders/default.nix:563:13`)

| Change | Delta |            % | Samples | Caller                                         | Location                                       |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `primop derivationStrict:nixos-help`           | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `primop derivationStrict:nodejs-24.16.0`       | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `primop derivationStrict:unicode-emoji-17.0.0` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `getOutput` (`./lib/strings.nix:613:48`)

| Change | Delta |             % | Samples | Caller                    | Location                  |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `primop concatStringsSep` | `./lib/strings.nix:612:5` |

##### `mkCrate` (`./pkgs/build-support/rust/import-cargo-lock.nix:156:5`)

| Change | Delta |      % | Samples | Caller            | Location                                                 |
| -----: | ----: | -----: | ------: | ----------------- | -------------------------------------------------------- |
| +13.0% |    +3 | 100.0% | 23 → 26 | `primop toString` | `./pkgs/build-support/rust/import-cargo-lock.nix:318:28` |

##### `primop map` (`./pkgs/stdenv/generic/make-derivation.nix:631:13`)

|  Change | Delta |            % | Samples | Caller                                                 | Location                                       |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------ | ---------------------------------------------- |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `primop derivationStrict:bison-3.8.2`                  | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `primop derivationStrict:libavif-1.4.1`                | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `primop derivationStrict:opusfile-0.12`                | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `primop derivationStrict:perl5.42.0-DBD-SQLite-1.74`   | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +1 | 0.0% → 20.0% |   0 → 1 | `primop derivationStrict:perl5.42.0-File-BaseDir-0.09` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `(anonymous)` (`./pkgs/os-specific/linux/minimal-bootstrap/utils.nix:26:18`)

| Change | Delta |            % | Samples | Caller                                                  | Location                                                            |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------- | ------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `getRes`                                                | `./pkgs/os-specific/linux/minimal-bootstrap/mes/default.nix:269:20` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `primop derivationStrict:bootstrap-stage0-stdenv-linux` | `«nix-internal»/derivation-internal.nix:37:12`                      |

##### `buildPkgDb` (`./pkgs/development/haskell-modules/generic-builder.nix:726:13`)

| Change | Delta |            % | Samples | Caller                                         | Location                                       |
| -----: | ----: | -----------: | ------: | ---------------------------------------------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `primop derivationStrict:random-1.2.1.3`       | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `primop derivationStrict:text-iso8601-0.1.1.1` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `escapeOptionPart` (`./lib/options.nix:825:9`)

| Change | Delta |             % | Samples | Caller                    | Location                  |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `primop concatStringsSep` | `./lib/options.nix:831:6` |

##### `functor` (`./pkgs/development/interpreters/python/cpython/default.nix:323:9`)

| Change | Delta |            % | Samples | Caller                                            | Location                                       |
| -----: | ----: | -----------: | ------: | ------------------------------------------------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `primop derivationStrict:python3-3.13.13`         | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `primop derivationStrict:python3-minimal-3.13.13` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `mergeOptionDecls` (`./lib/modules.nix:888:40`)

| Change | Delta |             % | Samples | Caller            | Location                   |
| -----: | ----: | ------------: | ------: | ----------------- | -------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `fixupOptionType` | `./lib/modules.nix:888:19` |

##### `primop any` (`./lib/modules.nix:1209:14`)

| Change | Delta |            % | Samples | Caller                   | Location                    |
| -----: | ----: | -----------: | ------: | ------------------------ | --------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `(anonymous)`            | `./lib/asserts.nix:195:54`  |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `primop addErrorContext` | `./lib/modules.nix:1147:15` |

##### `primop dirOf` (`./pkgs/os-specific/linux/minimal-bootstrap/utils.nix:86:24`)

|  Change | Delta |            % | Samples | Caller                                            | Location                                       |
| ------: | ----: | -----------: | ------: | ------------------------------------------------- | ---------------------------------------------- |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `primop derivationStrict:__buffered_read-builder` | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `primop derivationStrict:__init_io-builder`       | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `primop derivationStrict:abtol-builder`           | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +1 | 0.0% → 11.1% |   0 → 1 | `primop derivationStrict:crt-builder`             | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `primop derivationStrict:execv-builder`           | `«nix-internal»/derivation-internal.nix:37:12` |

##### `primop head` (`«nix-internal»/derivation-internal.nix:60:2`)

| Change | Delta |            % | Samples | Caller        | Location                                                     |
| -----: | ----: | -----------: | ------: | ------------- | ------------------------------------------------------------ |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `(anonymous)` | `./pkgs/os-specific/linux/minimal-bootstrap/utils.nix:28:17` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `(anonymous)` | `./pkgs/stdenv/generic/make-derivation.nix:1071:8`           |

##### `primop mapAttrs` (`./pkgs/stdenv/generic/make-derivation.nix:1006:9`)

|  Change | Delta |      % | Samples | Caller        | Location                                           |
| ------: | ----: | -----: | ------: | ------------- | -------------------------------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `(anonymous)` | `./pkgs/stdenv/generic/make-derivation.nix:1071:8` |

##### `primop toString` (`./pkgs/development/haskell-modules/generic-builder.nix:698:49`)

|  Change | Delta |            % | Samples | Caller                                                  | Location                                       |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------- | ---------------------------------------------- |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `primop derivationStrict:ansi-wl-pprint-1.0.2`          | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `primop derivationStrict:hedgehog-1.5`                  | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `primop derivationStrict:network-uri-2.6.4.2`           | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `primop derivationStrict:optparse-applicative-0.18.1.0` | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `primop derivationStrict:pandoc-server-0.1.0.11`        | `«nix-internal»/derivation-internal.nix:37:12` |

##### `(anonymous)` (`./lib/asserts.nix:195:54`)

| Change | Delta |             % | Samples | Caller          | Location                   |
| -----: | ----: | ------------: | ------: | --------------- | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop filter` | `./lib/asserts.nix:195:46` |

##### `(anonymous)` (`./lib/customisation.nix:163:26`)

| Change | Delta |             % | Samples | Caller          | Location                            |
| -----: | ----: | ------------: | ------: | --------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `optionalAttrs` | `./pkgs/top-level/stage.nix:291:14` |

##### `(anonymous)` (`./lib/customisation.nix:363:14`)

| Change | Delta |             % | Samples | Caller         | Location                        |
| -----: | ----: | ------------: | ------: | -------------- | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `isDerivation` | `./lib/customisation.nix:366:8` |

##### `(anonymous)` (`./lib/customisation.nix:423:26`)

| Change | Delta |      % | Samples | Caller               | Location                         |
| -----: | ----: | -----: | ------: | -------------------- | -------------------------------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `primop listToAttrs` | `./lib/customisation.nix:404:12` |

##### `(anonymous)` (`./lib/modules.nix:296:12`)

| Change | Delta |             % | Samples | Caller       | Location                   |
| -----: | ----: | ------------: | ------: | ------------ | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop seq` | `./lib/modules.nix:402:18` |

##### `(anonymous)` (`./lib/modules.nix:591:44`)

| Change | Delta |             % | Samples | Caller          | Location                   |
| -----: | ----: | ------------: | ------: | --------------- | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `filterModules` | `./lib/modules.nix:591:17` |

##### `(anonymous)` (`./lib/modules.nix:813:11`)

| Change | Delta |             % | Samples | Caller       | Location                   |
| -----: | ----: | ------------: | ------: | ------------ | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop all` | `./lib/modules.nix:812:16` |

##### `(anonymous)` (`./lib/modules.nix:878:19`)

| Change | Delta |             % | Samples | Caller       | Location                   |
| -----: | ----: | ------------: | ------: | ------------ | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop all` | `./lib/modules.nix:812:16` |

##### `(anonymous)` (`./lib/modules.nix:881:13`)

| Change | Delta |             % | Samples | Caller          | Location                   |
| -----: | ----: | ------------: | ------: | --------------- | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop filter` | `./lib/modules.nix:880:25` |

##### `primop any` (`./pkgs/stdenv/generic/make-derivation.nix:519:42`)

| Change | Delta |             % | Samples | Caller                   | Location                                           |
| -----: | ----: | ------------: | ------: | ------------------------ | -------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `makeDerivationArgument` | `./pkgs/stdenv/generic/make-derivation.nix:966:23` |

##### `primop catAttrs` (`./lib/modules.nix:527:37`)

| Change | Delta |             % | Samples | Caller               | Location                   |
| -----: | ----: | ------------: | ------: | -------------------- | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop concatLists` | `./lib/modules.nix:527:24` |

##### `primop concatMap` (`./lib/modules.nix:495:26`)

| Change | Delta |             % | Samples | Caller        | Location                   |
| -----: | ----: | ------------: | ------: | ------------- | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop elem` | `./lib/modules.nix:497:27` |

##### `primop concatStringsSep` (`./nixos/lib/systemd-lib.nix:509:11`)

| Change | Delta |             % | Samples | Caller                                 | Location                                       |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop derivationStrict:system-units` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `primop concatStringsSep` (`./pkgs/development/libraries/boost/generic.nix:80:12`)

| Change | Delta |             % | Samples | Caller                                 | Location                                       |
| -----: | ----: | ------------: | ------: | -------------------------------------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop derivationStrict:boost-1.89.0` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `primop concatStringsSep` (`./pkgs/development/libraries/ffmpeg/generic.nix:1015:32`)

| Change | Delta |             % | Samples | Caller                                          | Location                                       |
| -----: | ----: | ------------: | ------: | ----------------------------------------------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop derivationStrict:ffmpeg-headless-8.1.1` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `primop concatStringsSep` (`./pkgs/stdenv/generic/make-derivation.nix:768:13`)

| Change | Delta |             % | Samples | Caller                              | Location                                       |
| -----: | ----: | ------------: | ------: | ----------------------------------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop derivationStrict:w3m-0.5.6` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `primop elem` (`./lib/modules.nix:497:27`)

| Change | Delta |             % | Samples | Caller       | Location                   |
| -----: | ----: | ------------: | ------: | ------------ | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `isDisabled` | `./lib/modules.nix:568:39` |

##### `primop elemAt` (`./lib/lists.nix:350:43`)

| Change | Delta |             % | Samples | Caller           | Location                    |
| -----: | ----: | ------------: | ------: | ---------------- | --------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop isAttrs` | `./lib/modules.nix:1228:15` |

##### `primop elemAt` (`./lib/lists.nix:1522:14`)

| Change | Delta |             % | Samples | Caller           | Location                 |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop genList` | `./lib/lists.nix:1522:5` |

##### `primop filter` (`./lib/attrsets.nix:667:45`)

| Change | Delta |             % | Samples | Caller               | Location                             |
| -----: | ----: | ------------: | ------: | -------------------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop removeAttrs` | `./lib/attrsets.nix:662:28 → 667:28` |

##### `primop filter` (`./lib/modules.nix:568:23`)

| Change | Delta |             % | Samples | Caller                  | Location                   |
| -----: | ----: | ------------: | ------: | ----------------------- | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop genericClosure` | `./lib/modules.nix:570:36` |

##### `primop head` (`./pkgs/build-support/fetchurl/boot.nix:56:33`)

| Change | Delta |             % | Samples | Caller                                                    | Location                                       |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop derivationStrict:Compress-Raw-Bzip2-2.218.tar.gz` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `primop functionArgs` (`./lib/trivial.nix:1109:86`)

| Change | Delta |      % | Samples | Caller        | Location                         |
| -----: | ----: | -----: | ------: | ------------- | -------------------------------- |
| -67.2% |   -45 | 100.0% | 67 → 22 | `(anonymous)` | `./lib/customisation.nix:310:15` |

##### `applyModuleArgs` (`./lib/modules.nix:705:56`)

| Change | Delta |      % | Samples | Caller                      | Location                   |
| -----: | ----: | -----: | ------: | --------------------------- | -------------------------- |
| -48.3% |   -29 | 100.0% | 60 → 31 | `applyModuleArgsIfFunction` | `./lib/modules.nix:450:13` |

##### `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:631:18`)

|  Change | Delta |           % | Samples | Caller                                                | Location                                       |
| ------: | ----: | ----------: | ------: | ----------------------------------------------------- | ---------------------------------------------- |
|  -75.0% |    -3 | 4.2% → 1.4% |   4 → 1 | `primop derivationStrict:autoreconf-hook`             | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -3 | 3.1% → 0.0% |   3 → 0 | `primop derivationStrict:python3.13-afdko-4.0.2`      | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +3 | 0.0% → 4.2% |   0 → 3 | `primop derivationStrict:quickcheck-instances-0.3.33` | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -2 | 2.1% → 0.0% |   2 → 0 | `primop derivationStrict:aeson-2.2.4.1`               | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -2 | 2.1% → 0.0% |   2 → 0 | `primop derivationStrict:hspec-2.11.17`               | `«nix-internal»/derivation-internal.nix:37:12` |

##### `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:563:18`)

|  Change | Delta |           % | Samples | Caller                                            | Location                                       |
| ------: | ----: | ----------: | ------: | ------------------------------------------------- | ---------------------------------------------- |
|  -66.7% |    -2 | 3.4% → 1.5% |   3 → 1 | `primop derivationStrict:asciidoc-10.2.1`         | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -2 | 2.2% → 0.0% |   2 → 0 | `primop derivationStrict:bash-5.3p9`              | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -2 | 2.2% → 0.0% |   2 → 0 | `primop derivationStrict:openssl-3.6.2`           | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +2 | 0.0% → 3.0% |   0 → 2 | `primop derivationStrict:python3.13-anyio-4.13.0` | `«nix-internal»/derivation-internal.nix:37:12` |
|  -66.7% |    -2 | 3.4% → 1.5% |   3 → 1 | `primop derivationStrict:python3.13-build-1.4.4`  | `«nix-internal»/derivation-internal.nix:37:12` |

##### `makeCMakeFlags` (`./pkgs/stdenv/generic/make-derivation.nix:970:24`)

|  Change | Delta |           % | Samples | Caller                                                        | Location                                       |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------- | ---------------------------------------------- |
|     new |    +2 | 0.0% → 5.6% |   0 → 2 | `primop derivationStrict:bootstrap-stage4-gcc-wrapper-15.2.0` | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 1.8% → 0.0% |   1 → 0 | `primop derivationStrict:Python-3.13.13.tar.xz`               | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 1.8% → 0.0% |   1 → 0 | `primop derivationStrict:acl-2.3.2`                           | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +1 | 0.0% → 2.8% |   0 → 1 | `primop derivationStrict:aws-c-cal-0.9.2`                     | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 1.8% → 0.0% |   1 → 0 | `primop derivationStrict:bootstrap-stage2-gcc-wrapper-15.2.0` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `primop mapAttrs` (`./pkgs/os-specific/linux/minimal-bootstrap/utils.nix:42:19`)

|  Change | Delta |              % | Samples | Caller                                                   | Location                                                        |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------- | --------------------------------------------------------------- |
|  -85.7% |   -18 | 95.5% → 100.0% |  21 → 3 | `primop derivationStrict:minimal-bootstrap-test-builder` | `«nix-internal»/derivation-internal.nix:37:12`                  |
| removed |    -1 |    4.5% → 0.0% |   1 → 0 | `optionalString`                                         | `./pkgs/os-specific/linux/minimal-bootstrap/default.nix:416:14` |

##### `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`)

|  Change | Delta |           % | Samples | Caller                                        | Location                                       |
| ------: | ----: | ----------: | ------: | --------------------------------------------- | ---------------------------------------------- |
|  -80.0% |    -4 | 3.4% → 0.7% |   5 → 1 | `primop derivationStrict:aeson-2.2.4.1`       | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -4 | 2.7% → 0.0% |   4 → 0 | `primop derivationStrict:ffmpeg-headless-8.1` | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -4 | 2.7% → 0.0% |   4 → 0 | `primop derivationStrict:gcc-15.2.0`          | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -4 | 2.7% → 0.0% |   4 → 0 | `primop derivationStrict:mutter-50.1`         | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -4 | 2.7% → 0.0% |   4 → 0 | `primop derivationStrict:systemd-260.1`       | `«nix-internal»/derivation-internal.nix:37:12` |

##### `binaryMerge` (`./lib/attrsets.nix:1628:11`)

| Change | Delta |             % | Samples | Caller        | Location                               |
| -----: | ----: | ------------: | ------: | ------------- | -------------------------------------- |
| -77.8% |    -7 | 52.9% → 28.6% |   9 → 2 | `binaryMerge` | `./lib/attrsets.nix:1623:52 → 1628:52` |
| -37.5% |    -3 | 47.1% → 71.4% |   8 → 5 | `binaryMerge` | `./lib/attrsets.nix:1623:11 → 1628:11` |

##### `filter` (`./nixos/modules/misc/documentation.nix:126:13`)

| Change | Delta |      % | Samples | Caller        | Location                                        |
| -----: | ----: | -----: | ------: | ------------- | ----------------------------------------------- |
| -50.0% |    -9 | 100.0% |  18 → 9 | `primop path` | `./nixos/modules/misc/documentation.nix:122:27` |

##### `(anonymous)` (`./lib/strings.nix:567:47`)

|  Change | Delta |             % | Samples | Caller                    | Location                   |
| ------: | ----: | ------------: | ------: | ------------------------- | -------------------------- |
| removed |    -8 | 100.0% → 0.0% |   8 → 0 | `primop concatStringsSep` | `./lib/strings.nix:567:20` |

##### `getOutput` (`./pkgs/stdenv/linux/default.nix:773:16`)

| Change | Delta |      % | Samples | Caller                                 | Location                                       |
| -----: | ----: | -----: | ------: | -------------------------------------- | ---------------------------------------------- |
| -88.9% |    -8 | 100.0% |   9 → 1 | `primop derivationStrict:stdenv-linux` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `(anonymous)` (`<unknown>`)

|  Change | Delta |           % | Samples | Caller                                  | Location                                       |
| ------: | ----: | ----------: | ------: | --------------------------------------- | ---------------------------------------------- |
| removed |    -2 | 4.4% → 0.0% |   2 → 0 | `primop concatLists`                    | `./nixos/modules/security/pam.nix:124:22`      |
| removed |    -2 | 4.4% → 0.0% |   2 → 0 | `primop derivationStrict:libtool-2.5.4` | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +1 | 0.0% → 2.5% |   0 → 1 | `(anonymous)`                           | `<unknown>`                                    |
|  -33.3% |    -1 | 6.7% → 5.0% |   3 → 2 | `primop concatLists`                    | `./lib/modules.nix:944:11`                     |
|  +50.0% |    +1 | 4.4% → 7.5% |   2 → 3 | `primop concatLists`                    | `./nixos/lib/systemd-lib.nix:359:7`            |

##### `(anonymous)` (`./nixos/doc/manual/default.nix:112:55`)

| Change | Delta |      % | Samples | Caller                    | Location                          |
| -----: | ----: | -----: | ------: | ------------------------- | --------------------------------- |
| -83.3% |    -5 | 100.0% |   6 → 1 | `primop concatStringsSep` | `./lib/strings.nix:263:5 → 262:5` |

##### `extends` (`./lib/fixed-points.nix:331:16`)

|  Change | Delta |              % | Samples | Caller                  | Location                            |
| ------: | ----: | -------------: | ------: | ----------------------- | ----------------------------------- |
|  -66.7% |    -4 | 85.7% → 100.0% |   6 → 2 | `extends`               | `./lib/fixed-points.nix:331:16`     |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `primop intersectAttrs` | `./pkgs/top-level/stage.nix:157:26` |

##### `optionals` (`./pkgs/stdenv/generic/make-derivation.nix:542:26`)

|  Change | Delta |           % | Samples | Caller                                          | Location                                       |
| ------: | ----: | ----------: | ------: | ----------------------------------------------- | ---------------------------------------------- |
| removed |    -1 | 2.6% → 0.0% |   1 → 0 | `primop derivationStrict:Python-3.13.13.tar.xz` | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +1 | 0.0% → 2.9% |   0 → 1 | `primop derivationStrict:adler2-2.0.1`          | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 2.6% → 0.0% |   1 → 0 | `primop derivationStrict:anstyle-1.0.13`        | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 2.6% → 0.0% |   1 → 0 | `primop derivationStrict:anstyle-parse-0.2.7`   | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +1 | 0.0% → 2.9% |   0 → 1 | `primop derivationStrict:anstyle-wincon-3.0.11` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `(anonymous)` (`./pkgs/tools/text/gnugrep/default.nix:26:9`)

|  Change | Delta |             % | Samples | Caller                                 | Location                                       |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ---------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `primop derivationStrict:gnugrep-3.12` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `functor` (`./pkgs/build-support/pkg-config-wrapper/default.nix:131:15`)

|  Change | Delta |             % | Samples | Caller                                              | Location                                       |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | ---------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `primop derivationStrict:pkg-config-wrapper-0.29.2` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `getRes` (`./pkgs/os-specific/linux/minimal-bootstrap/mes/default.nix:269:20`)

| Change | Delta |      % | Samples | Caller                    | Location                          |
| -----: | ----: | -----: | ------: | ------------------------- | --------------------------------- |
| -30.0% |    -3 | 100.0% |  10 → 7 | `primop concatStringsSep` | `./lib/strings.nix:263:5 → 262:5` |

##### `optionalString` (`./pkgs/build-support/trivial-builders/default.nix:761:11`)

|  Change | Delta |             % | Samples | Caller                                                    | Location                                       |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------- | ---------------------------------------------- |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `primop derivationStrict:cargo-install-hook.sh`           | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `primop derivationStrict:ensure-newer-sources-hook`       | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `primop derivationStrict:pkgs-config-setup-hook`          | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `primop derivationStrict:pypa-build-hook.sh`              | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `primop derivationStrict:python-remove-bin-bytecode-hook` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `optionalString` (`./pkgs/development/haskell-modules/generic-builder.nix:835:9`)

|  Change | Delta |            % | Samples | Caller                                              | Location                                       |
| ------: | ----: | -----------: | ------: | --------------------------------------------------- | ---------------------------------------------- |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `primop derivationStrict:auto-update-0.2.6`         | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `primop derivationStrict:base16-bytestring-1.0.2.0` | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `primop derivationStrict:call-stack-0.4.0`          | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `primop derivationStrict:conduit-extra-1.3.8`       | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `primop derivationStrict:hadrian-9.10.3`            | `«nix-internal»/derivation-internal.nix:37:12` |

##### `optionalString` (`./pkgs/stdenv/generic/default.nix:144:11`)

|  Change | Delta |            % | Samples | Caller                                 | Location                                       |
| ------: | ----: | -----------: | ------: | -------------------------------------- | ---------------------------------------------- |
| removed |    -3 | 60.0% → 0.0% |   3 → 0 | `primop derivationStrict:stdenv-linux` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `(anonymous)` (`./nixos/lib/systemd-unit-options.nix:503:56`)

|  Change | Delta |             % | Samples | Caller           | Location                    |
| ------: | ----: | ------------: | ------: | ---------------- | --------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `primop isAttrs` | `./lib/modules.nix:1228:15` |

##### `(anonymous)` (`./nixos/modules/misc/documentation.nix:49:18`)

|  Change | Delta |             % | Samples | Caller         | Location                                      |
| ------: | ----: | ------------: | ------: | -------------- | --------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `canCacheDocs` | `./nixos/modules/misc/documentation.nix:46:5` |

##### `primop getAttr` (`«nix-internal»/derivation-internal.nix:50:17`)

|  Change | Delta |            % | Samples | Caller                                                                  | Location                                                       |
| ------: | ----: | -----------: | ------: | ----------------------------------------------------------------------- | -------------------------------------------------------------- |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `optionalString`                                                        | `./pkgs/os-specific/linux/busybox/default.nix:178:19 → 185:19` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `primop derivationStrict:asciidoc-10.2.1`                               | `«nix-internal»/derivation-internal.nix:37:12`                 |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `primop derivationStrict:compiler-rt-static-wasm32-unknown-wasi-21.1.8` | `«nix-internal»/derivation-internal.nix:37:12`                 |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `primop derivationStrict:gnu-config-2024-01-01`                         | `«nix-internal»/derivation-internal.nix:37:12`                 |
|     new |    +1 | 0.0% → 25.0% |   0 → 1 | `primop derivationStrict:libedit-20251016-3.1`                          | `«nix-internal»/derivation-internal.nix:37:12`                 |

##### `primop elemAt` (`./lib/attrsets.nix:288:52`)

|  Change | Delta |             % | Samples | Caller    | Location                   |
| ------: | ----: | ------------: | ------: | --------- | -------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `atDepth` | `./lib/attrsets.nix:290:5` |

##### `primop import` (`./pkgs/stdenv/generic/make-derivation.nix:200:12`)

|  Change | Delta |            % | Samples | Caller                                                             | Location                                       |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------ | ---------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `primop derivationStrict:bash-5.3p9`                               | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `primop derivationStrict:update-autotools-gnu-config-scripts-hook` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `primop map` (`./lib/modules.nix:1191:11`)

|  Change | Delta |             % | Samples | Caller        | Location                    |
| ------: | ----: | ------------: | ------: | ------------- | --------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `(anonymous)` | `./lib/modules.nix:1190:11` |

##### `primop unsafeDiscardStringContext` (`./lib/strings.nix:2911:7`)

| Change | Delta |      % | Samples | Caller        | Location                                           |
| -----: | ----: | -----: | ------: | ------------- | -------------------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `(anonymous)` | `./pkgs/stdenv/generic/make-derivation.nix:682:13` |

##### `primop addErrorContext` (`./lib/modules.nix:726:9`)

|  Change | Delta |             % | Samples | Caller        | Location                                   |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `(anonymous)` | `./nixos/modules/config/console.nix:275:6` |

##### `primop addErrorContext` (`./lib/modules.nix:1200:14`)

|  Change | Delta |             % | Samples | Caller       | Location                    |
| ------: | ----: | ------------: | ------: | ------------ | --------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `primop map` | `./lib/modules.nix:1191:11` |

##### `primop addErrorContext` (`./lib/modules.nix:1227:11`)

|  Change | Delta |             % | Samples | Caller                   | Location                    |
| ------: | ----: | ------------: | ------: | ------------------------ | --------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `primop addErrorContext` | `./lib/modules.nix:1147:15` |

##### `primop all` (`./lib/customisation.nix:321:31`)

|  Change | Delta |             % | Samples | Caller        | Location                                     |
| ------: | ----: | ------------: | ------: | ------------- | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `(anonymous)` | `./pkgs/top-level/by-name-overlay.nix:52:42` |

##### `primop all` (`./lib/modules.nix:1253:17`)

| Change | Delta |      % | Samples | Caller                   | Location                    |
| -----: | ----: | -----: | ------: | ------------------------ | --------------------------- |
| -20.0% |    -1 | 100.0% |   5 → 4 | `primop addErrorContext` | `./lib/modules.nix:1147:15` |

##### `primop all` (`./lib/types.nix:113:8`)

|  Change | Delta |             % | Samples | Caller              | Location                 |
| ------: | ----: | ------------: | ------: | ------------------- | ------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `checkDefsForError` | `./lib/types.nix:742:25` |

##### `primop all` (`./pkgs/stdenv/generic/make-derivation.nix:491:12`)

|  Change | Delta |             % | Samples | Caller                 | Location                                           |
| ------: | ----: | ------------: | ------: | ---------------------- | -------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `checkDependencyList'` | `./pkgs/stdenv/generic/make-derivation.nix:564:15` |

##### `primop any` (`./pkgs/stdenv/generic/make-derivation.nix:519:7`)

| Change | Delta |      % | Samples | Caller                   | Location                                           |
| -----: | ----: | -----: | ------: | ------------------------ | -------------------------------------------------- |
| -25.0% |    -1 | 100.0% |   4 → 3 | `makeDerivationArgument` | `./pkgs/stdenv/generic/make-derivation.nix:966:23` |

##### `primop concatLists` (`./lib/modules.nix:527:24`)

|  Change | Delta |             % | Samples | Caller               | Location                   |
| ------: | ----: | ------------: | ------: | -------------------- | -------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `primop concatLists` | `./lib/modules.nix:527:24` |

##### `primop concatMap` (`./lib/modules.nix:1434:18`)

| Change | Delta |      % | Samples | Caller       | Location                    |
| -----: | ----: | -----: | ------: | ------------ | --------------------------- |
| -33.3% |    -1 | 100.0% |   3 → 2 | `primop any` | `./lib/modules.nix:1209:14` |

##### `primop concatStringsSep` (`./pkgs/development/compilers/gcc/default.nix:97:17`)

|  Change | Delta |             % | Samples | Caller                               | Location                                       |
| ------: | ----: | ------------: | ------: | ------------------------------------ | ---------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `primop derivationStrict:gcc-15.2.0` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `primop concatStringsSep` (`./pkgs/development/haskell-modules/generic-builder.nix:710:30`)

|  Change | Delta |             % | Samples | Caller                                     | Location                                       |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ---------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `primop derivationStrict:hspec-wai-0.11.1` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `primop concatStringsSep` (`./pkgs/os-specific/linux/minimal-bootstrap/heirloom/default.nix:132:30`)

|  Change | Delta |             % | Samples | Caller                                    | Location                                       |
| ------: | ----: | ------------: | ------: | ----------------------------------------- | ---------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `primop derivationStrict:heirloom-070715` | `«nix-internal»/derivation-internal.nix:37:12` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |            % | Samples | Function                                               | Location                                                            |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------ | ------------------------------------------------------------------- |
|    new |  +113 | 0.0% → 11.6% | 0 → 113 | `primop derivationStrict:gnome-shell-50.2`             | `«nix-internal»/derivation-internal.nix:37:12`                      |
|    new |  +101 | 0.0% → 10.4% | 0 → 101 | `primop concatStringsSep`                              | `./lib/strings.nix:612:5`                                           |
|    new |   +88 |  0.0% → 9.0% |  0 → 88 | `primop derivationStrict:evolution-data-server-3.60.2` | `«nix-internal»/derivation-internal.nix:37:12`                      |
|    new |   +66 |  0.0% → 6.8% |  0 → 66 | `primop derivationStrict:firefox-152.0.3`              | `«nix-internal»/derivation-internal.nix:37:12`                      |
|    new |   +57 |  0.0% → 5.9% |  0 → 57 | `(anonymous)`                                          | `./pkgs/top-level/default.nix:217:16`                               |
|    new |   +57 |  0.0% → 5.9% |  0 → 57 | `(anonymous)`                                          | `./pkgs/top-level/default.nix:242:1`                                |
|    new |   +51 |  0.0% → 5.2% |  0 → 51 | `primop genList`                                       | `./lib/lists.nix:1131:5`                                            |
|    new |   +51 |  0.0% → 5.2% |  0 → 51 | `primop length`                                        | `./lib/lists.nix:1129:19`                                           |
|    new |   +51 |  0.0% → 5.2% |  0 → 51 | `primop sub`                                           | `./lib/lists.nix:1129:29`                                           |
|    new |   +48 |  0.0% → 4.9% |  0 → 48 | `primop derivationStrict:firefox-unwrapped-152.0.3`    | `«nix-internal»/derivation-internal.nix:37:12`                      |
|    new |   +47 |  0.0% → 4.8% |  0 → 47 | `primop derivationStrict:nginx-1.30.3`                 | `«nix-internal»/derivation-internal.nix:37:12`                      |
|    new |   +41 |  0.0% → 4.2% |  0 → 41 | `primop derivationStrict:mesa-26.1.3`                  | `«nix-internal»/derivation-internal.nix:37:12`                      |
|    new |   +33 |  0.0% → 3.4% |  0 → 33 | `primop derivationStrict:qt5compat-6.11.1`             | `«nix-internal»/derivation-internal.nix:37:12`                      |
|    new |   +30 |  0.0% → 3.1% |  0 → 30 | `(anonymous)`                                          | `./pkgs/os-specific/linux/minimal-bootstrap/bash/default.nix:79:18` |
|    new |   +29 |  0.0% → 3.0% |  0 → 29 | `primop derivationStrict:qtbase-6.11.1`                | `«nix-internal»/derivation-internal.nix:37:12`                      |
|    new |   +28 |  0.0% → 2.9% |  0 → 28 | `(anonymous)`                                          | `./lib/strings.nix:613:18`                                          |
|    new |   +28 |  0.0% → 2.9% |  0 → 28 | `(anonymous)`                                          | `./lib/strings.nix:613:27`                                          |
|    new |   +28 |  0.0% → 2.9% |  0 → 28 | `(anonymous)`                                          | `./nixos/modules/config/nsswitch.nix:24:16`                         |
|    new |   +28 |  0.0% → 2.9% |  0 → 28 | `primop concatMap`                                     | `./lib/strings.nix:613:7`                                           |
|    new |   +28 |  0.0% → 2.9% |  0 → 28 | `primop derivationStrict:systemd-260.2`                | `«nix-internal»/derivation-internal.nix:37:12`                      |

##### Ours

|  Change | Delta |           % | Samples | Function           | Location                                                                         |
| ------: | ----: | ----------: | ------: | ------------------ | -------------------------------------------------------------------------------- |
|     new |   +57 | 0.0% → 5.9% |  0 → 57 | `(anonymous)`      | `./pkgs/top-level/default.nix:217:16`                                            |
|     new |   +57 | 0.0% → 5.9% |  0 → 57 | `(anonymous)`      | `./pkgs/top-level/default.nix:242:1`                                             |
|     new |   +30 | 0.0% → 3.1% |  0 → 30 | `(anonymous)`      | `./pkgs/os-specific/linux/minimal-bootstrap/bash/default.nix:79:18`              |
|     new |   +28 | 0.0% → 2.9% |  0 → 28 | `(anonymous)`      | `./lib/strings.nix:613:18`                                                       |
|     new |   +28 | 0.0% → 2.9% |  0 → 28 | `(anonymous)`      | `./lib/strings.nix:613:27`                                                       |
|     new |   +28 | 0.0% → 2.9% |  0 → 28 | `(anonymous)`      | `./nixos/modules/config/nsswitch.nix:24:16`                                      |
|     new |   +27 | 0.0% → 2.8% |  0 → 27 | `(anonymous)`      | `./pkgs/os-specific/linux/minimal-bootstrap/bash/2.nix:109:18`                   |
|     new |   +26 | 0.0% → 2.7% |  0 → 26 | `(anonymous)`      | `./pkgs/os-specific/linux/minimal-bootstrap/stage0-posix/kaem/default.nix:45:16` |
|     new |   +12 | 0.0% → 1.2% |  0 → 12 | `(anonymous)`      | `./lib/trivial.nix:378:5`                                                        |
|     new |   +12 | 0.0% → 1.2% |  0 → 12 | `(anonymous)`      | `./nixos/modules/system/boot/systemd/initrd.nix:706:15`                          |
|     new |   +12 | 0.0% → 1.2% |  0 → 12 | `(anonymous)`      | `./pkgs/applications/networking/browsers/firefox/wrapper.nix:351:12`             |
| +200.0% |    +6 | 0.2% → 0.9% |   3 → 9 | `(anonymous)`      | `./lib/modules.nix:849:21`                                                       |
|     new |    +5 | 0.0% → 0.5% |   0 → 5 | `(anonymous)`      | `./lib/modules.nix:813:11`                                                       |
|     new |    +5 | 0.0% → 0.5% |   0 → 5 | `(anonymous)`      | `./pkgs/applications/networking/browsers/firefox/wrapper.nix:588:14`             |
|     new |    +5 | 0.0% → 0.5% |   0 → 5 | `(anonymous)`      | `./pkgs/development/compilers/rust/cargo-auditable-cargo-wrapper.nix:35:11`      |
|  +55.6% |    +5 | 0.7% → 1.4% |  9 → 14 | `(anonymous)`      | `./pkgs/stdenv/generic/make-derivation.nix:983:18`                               |
|  +22.7% |    +5 | 1.7% → 2.8% | 22 → 27 | `extendDerivation` | `./pkgs/stdenv/generic/make-derivation.nix:1015:5`                               |
|     new |    +5 | 0.0% → 0.5% |   0 → 5 | `hasSuffix`        | `./pkgs/development/interpreters/python/mk-python-derivation.nix:320:21`         |
| +500.0% |    +5 | 0.1% → 0.6% |   1 → 6 | `makeOutputChecks` | `./pkgs/stdenv/generic/make-derivation.nix:867:35`                               |
| +100.0% |    +5 | 0.4% → 1.0% |  5 → 10 | `optionalString`   | `./nixos/modules/system/boot/kernel.nix:411:13`                                  |

##### Native

| Change | Delta |            % | Samples | Function                                               | Location                                       |
| -----: | ----: | -----------: | ------: | ------------------------------------------------------ | ---------------------------------------------- |
|    new |  +113 | 0.0% → 11.6% | 0 → 113 | `primop derivationStrict:gnome-shell-50.2`             | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |  +101 | 0.0% → 10.4% | 0 → 101 | `primop concatStringsSep`                              | `./lib/strings.nix:612:5`                      |
|    new |   +88 |  0.0% → 9.0% |  0 → 88 | `primop derivationStrict:evolution-data-server-3.60.2` | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +66 |  0.0% → 6.8% |  0 → 66 | `primop derivationStrict:firefox-152.0.3`              | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +51 |  0.0% → 5.2% |  0 → 51 | `primop genList`                                       | `./lib/lists.nix:1131:5`                       |
|    new |   +51 |  0.0% → 5.2% |  0 → 51 | `primop length`                                        | `./lib/lists.nix:1129:19`                      |
|    new |   +51 |  0.0% → 5.2% |  0 → 51 | `primop sub`                                           | `./lib/lists.nix:1129:29`                      |
|    new |   +48 |  0.0% → 4.9% |  0 → 48 | `primop derivationStrict:firefox-unwrapped-152.0.3`    | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +47 |  0.0% → 4.8% |  0 → 47 | `primop derivationStrict:nginx-1.30.3`                 | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +41 |  0.0% → 4.2% |  0 → 41 | `primop derivationStrict:mesa-26.1.3`                  | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +33 |  0.0% → 3.4% |  0 → 33 | `primop derivationStrict:qt5compat-6.11.1`             | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +29 |  0.0% → 3.0% |  0 → 29 | `primop derivationStrict:qtbase-6.11.1`                | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +28 |  0.0% → 2.9% |  0 → 28 | `primop concatMap`                                     | `./lib/strings.nix:613:7`                      |
|    new |   +28 |  0.0% → 2.9% |  0 → 28 | `primop derivationStrict:systemd-260.2`                | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +22 |  0.0% → 2.3% |  0 → 22 | `primop derivationStrict:libxml2-2.15.3`               | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +20 |  0.0% → 2.1% |  0 → 20 | `primop derivationStrict:fish-4.8.0`                   | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +16 |  0.0% → 1.6% |  0 → 16 | `primop derivationStrict:mutter-50.2`                  | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +13 |  0.0% → 1.3% |  0 → 13 | `primop derivationStrict:gdm-50.1`                     | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +13 |  0.0% → 1.3% |  0 → 13 | `primop derivationStrict:systemd-minimal-libs-260.2`   | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +11 |  0.0% → 1.1% |  0 → 11 | `primop derivationStrict:glibc-2.42-67`                | `«nix-internal»/derivation-internal.nix:37:12` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |     Samples | Function                               | Location                                                |
| ------: | ----: | ------------: | ----------: | -------------------------------------- | ------------------------------------------------------- |
|  -23.0% |  -254 | 87.3% → 87.4% | 1,105 → 851 | `(anonymous)`                          | `<unknown>`                                             |
|  -21.8% |  -251 | 90.8% → 92.3% | 1,150 → 899 | `(anonymous)`                          | `./lib/attrsets.nix:1188:85 → 1193:85`                  |
|  -21.8% |  -251 | 90.8% → 92.3% | 1,150 → 899 | `primop addErrorContext`               | `./lib/modules.nix:1147:15`                             |
|  -21.2% |  -238 | 88.9% → 91.1% | 1,125 → 887 | `primop getAttr`                       | `«nix-internal»/derivation-internal.nix:50:17`          |
|  -23.7% |  -236 | 78.5% → 77.8% |   994 → 758 | `(anonymous)`                          | `./nixos/default.nix:21:12`                             |
|  -23.7% |  -236 | 78.5% → 77.8% |   994 → 758 | `checkAssertWarn`                      | `./nixos/modules/system/activation/top-level.nix:78:26` |
|  -23.2% |  -236 | 80.4% → 80.3% | 1,018 → 782 | `primop addErrorContext`               | `./lib/modules.nix:1227:11`                             |
|  -23.2% |  -236 | 80.4% → 80.3% | 1,018 → 782 | `primop isAttrs`                       | `./lib/modules.nix:1228:15`                             |
|  -23.6% |  -235 | 78.5% → 77.9% |   994 → 759 | `primop head`                          | `./lib/attrsets.nix:1714:13 → 1719:13`                  |
|  -48.6% |  -162 | 26.3% → 17.6% |   333 → 171 | `primop filter`                        | `./lib/asserts.nix:195:46`                              |
|  -48.6% |  -162 | 26.3% → 17.6% |   333 → 171 | `primop map`                           | `./lib/asserts.nix:195:26`                              |
|  -49.8% |  -161 | 25.5% → 16.6% |   323 → 162 | `(anonymous)`                          | `./lib/asserts.nix:195:54`                              |
|  -28.2% |  -158 | 44.2% → 41.3% |   560 → 402 | `primop any`                           | `./lib/modules.nix:1209:14`                             |
| removed |  -153 |  12.1% → 0.0% |     153 → 0 | `primop derivationStrict:nginx-1.30.2` | `«nix-internal»/derivation-internal.nix:37:12`          |
|  -27.8% |  -131 | 37.2% → 34.9% |   471 → 340 | `(anonymous)`                          | `./lib/modules.nix:1190:11`                             |
|  -27.8% |  -131 | 37.2% → 34.9% |   471 → 340 | `(anonymous)`                          | `./lib/modules.nix:1204:24`                             |
|  -27.8% |  -131 | 37.2% → 34.9% |   471 → 340 | `primop concatMap`                     | `./lib/modules.nix:1189:26`                             |
|  -27.8% |  -131 | 37.2% → 34.9% |   471 → 340 | `primop length`                        | `./lib/modules.nix:1424:8`                              |
|  -27.7% |  -130 | 37.1% → 34.9% |   470 → 340 | `primop map`                           | `./lib/modules.nix:1191:11`                             |
|  -27.5% |  -129 | 37.0% → 34.9% |   469 → 340 | `primop addErrorContext`               | `./lib/modules.nix:1200:14`                             |

##### Ours

|  Change | Delta |             % |     Samples | Function              | Location                                                              |
| ------: | ----: | ------------: | ----------: | --------------------- | --------------------------------------------------------------------- |
|  -21.8% |  -251 | 90.8% → 92.3% | 1,150 → 899 | `(anonymous)`         | `./lib/attrsets.nix:1188:85 → 1193:85`                                |
|  -23.7% |  -236 | 78.5% → 77.8% |   994 → 758 | `(anonymous)`         | `./nixos/default.nix:21:12`                                           |
|  -23.7% |  -236 | 78.5% → 77.8% |   994 → 758 | `checkAssertWarn`     | `./nixos/modules/system/activation/top-level.nix:78:26`               |
|  -49.8% |  -161 | 25.5% → 16.6% |   323 → 162 | `(anonymous)`         | `./lib/asserts.nix:195:54`                                            |
|  -27.8% |  -131 | 37.2% → 34.9% |   471 → 340 | `(anonymous)`         | `./lib/modules.nix:1190:11`                                           |
|  -27.8% |  -131 | 37.2% → 34.9% |   471 → 340 | `(anonymous)`         | `./lib/modules.nix:1204:24`                                           |
|  -27.4% |  -128 | 37.0% → 34.9% |   468 → 340 | `dischargeProperties` | `./lib/modules.nix:1200:80`                                           |
| removed |  -114 |   9.0% → 0.0% |     114 → 0 | `makeSearchPath`      | `./lib/strings.nix:606:5`                                             |
|  -64.5% |  -111 |  13.6% → 6.3% |    172 → 61 | `(anonymous)`         | `./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:11:18` |
|  -64.2% |  -111 |  13.7% → 6.4% |    173 → 62 | `(anonymous)`         | `./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:19:5`  |
|  -64.5% |  -111 |  13.6% → 6.3% |    172 → 61 | `svcUser`             | `./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:20:5`  |
|  -65.2% |  -107 |  13.0% → 5.9% |    164 → 57 | `(anonymous)`         | `./nixos/lib/systemd-unit-options.nix:489:16`                         |
| removed |   -78 |   6.2% → 0.0% |      78 → 0 | `(anonymous)`         | `./lib/strings.nix:567:47`                                            |
|  -11.2% |   -74 | 52.3% → 60.4% |   662 → 588 | `fold'`               | `./lib/lists.nix:143:5`                                               |
|  -11.2% |   -74 | 52.2% → 60.3% |   661 → 587 | `foldr`               | `./lib/trivial.nix:1051:33`                                           |
|  -11.2% |   -74 | 52.2% → 60.3% |   661 → 587 | `showWarnings`        | `./lib/asserts.nix:200:7`                                             |
|  -13.6% |   -72 | 41.9% → 47.1% |   531 → 459 | `(anonymous)`         | `./lib/attrsets.nix:662:53 → 667:53`                                  |
|  -13.7% |   -72 | 41.5% → 46.6% |   526 → 454 | `(anonymous)`         | `./lib/attrsets.nix:662:60 → 667:60`                                  |
|  -13.4% |   -70 | 41.4% → 46.6% |   524 → 454 | `filterAttrs`         | `./lib/types.nix:1019:17`                                             |
| removed |   -69 |   5.5% → 0.0% |      69 → 0 | `(anonymous)`         | `./pkgs/top-level/default.nix:217:10`                                 |

##### Native

|  Change | Delta |             % |     Samples | Function                                               | Location                                                              |
| ------: | ----: | ------------: | ----------: | ------------------------------------------------------ | --------------------------------------------------------------------- |
|  -21.8% |  -251 | 90.8% → 92.3% | 1,150 → 899 | `primop addErrorContext`                               | `./lib/modules.nix:1147:15`                                           |
|  -21.2% |  -238 | 88.9% → 91.1% | 1,125 → 887 | `primop getAttr`                                       | `«nix-internal»/derivation-internal.nix:50:17`                        |
|  -23.2% |  -236 | 80.4% → 80.3% | 1,018 → 782 | `primop addErrorContext`                               | `./lib/modules.nix:1227:11`                                           |
|  -23.2% |  -236 | 80.4% → 80.3% | 1,018 → 782 | `primop isAttrs`                                       | `./lib/modules.nix:1228:15`                                           |
|  -23.6% |  -235 | 78.5% → 77.9% |   994 → 759 | `primop head`                                          | `./lib/attrsets.nix:1714:13 → 1719:13`                                |
|  -48.6% |  -162 | 26.3% → 17.6% |   333 → 171 | `primop filter`                                        | `./lib/asserts.nix:195:46`                                            |
|  -48.6% |  -162 | 26.3% → 17.6% |   333 → 171 | `primop map`                                           | `./lib/asserts.nix:195:26`                                            |
|  -28.2% |  -158 | 44.2% → 41.3% |   560 → 402 | `primop any`                                           | `./lib/modules.nix:1209:14`                                           |
| removed |  -153 |  12.1% → 0.0% |     153 → 0 | `primop derivationStrict:nginx-1.30.2`                 | `«nix-internal»/derivation-internal.nix:37:12`                        |
|  -27.8% |  -131 | 37.2% → 34.9% |   471 → 340 | `primop concatMap`                                     | `./lib/modules.nix:1189:26`                                           |
|  -27.8% |  -131 | 37.2% → 34.9% |   471 → 340 | `primop length`                                        | `./lib/modules.nix:1424:8`                                            |
|  -27.7% |  -130 | 37.1% → 34.9% |   470 → 340 | `primop map`                                           | `./lib/modules.nix:1191:11`                                           |
|  -27.5% |  -129 | 37.0% → 34.9% |   469 → 340 | `primop addErrorContext`                               | `./lib/modules.nix:1200:14`                                           |
| removed |  -127 |  10.0% → 0.0% |     127 → 0 | `primop derivationStrict:gnome-shell-50.1`             | `«nix-internal»/derivation-internal.nix:37:12`                        |
| removed |  -115 |   9.1% → 0.0% |     115 → 0 | `primop concatStringsSep`                              | `./lib/strings.nix:567:20`                                            |
|  -39.9% |  -112 | 22.2% → 17.4% |   281 → 169 | `primop isBool`                                        | `./lib/modules.nix:1380:10`                                           |
|  -64.2% |  -111 |  13.7% → 6.4% |    173 → 62 | `primop all`                                           | `./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:18:15` |
| removed |  -102 |   8.1% → 0.0% |     102 → 0 | `primop derivationStrict:libxml2-2.15.2`               | `«nix-internal»/derivation-internal.nix:37:12`                        |
| removed |   -98 |   7.7% → 0.0% |      98 → 0 | `primop derivationStrict:evolution-data-server-3.60.1` | `«nix-internal»/derivation-internal.nix:37:12`                        |
| removed |   -84 |   6.6% → 0.0% |      84 → 0 | `primop genList`                                       | `./lib/lists.nix:1127:5`                                              |

##### Unknown

| Change | Delta |             % |     Samples | Function      | Location    |
| -----: | ----: | ------------: | ----------: | ------------- | ----------- |
| -23.0% |  -254 | 87.3% → 87.4% | 1,105 → 851 | `(anonymous)` | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `primop derivationStrict:gnome-shell-50.2` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |  +113 | 0.0% → 100.0% | 0 → 113 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop concatStringsSep` (`./lib/strings.nix:612:5`)

| Change | Delta |            % | Samples | Caller        | Location                                                                         |
| -----: | ----: | -----------: | ------: | ------------- | -------------------------------------------------------------------------------- |
|    new |   +30 | 0.0% → 29.7% |  0 → 30 | `(anonymous)` | `./pkgs/os-specific/linux/minimal-bootstrap/bash/default.nix:79:18`              |
|    new |   +28 | 0.0% → 27.7% |  0 → 28 | `(anonymous)` | `./nixos/modules/config/nsswitch.nix:24:16`                                      |
|    new |   +27 | 0.0% → 26.7% |  0 → 27 | `(anonymous)` | `./pkgs/os-specific/linux/minimal-bootstrap/bash/2.nix:109:18`                   |
|    new |   +26 | 0.0% → 25.7% |  0 → 26 | `(anonymous)` | `./pkgs/os-specific/linux/minimal-bootstrap/stage0-posix/kaem/default.nix:45:16` |
|    new |   +12 | 0.0% → 11.9% |  0 → 12 | `(anonymous)` | `./nixos/modules/system/boot/systemd/initrd.nix:706:15`                          |

##### `primop derivationStrict:evolution-data-server-3.60.2` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +88 | 0.0% → 100.0% |  0 → 88 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop derivationStrict:firefox-152.0.3` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +66 | 0.0% → 100.0% |  0 → 66 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `(anonymous)` (`./pkgs/top-level/default.nix:217:16`)

| Change | Delta |             % | Samples | Caller        | Location                             |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------------ |
|    new |   +57 | 0.0% → 100.0% |  0 → 57 | `(anonymous)` | `./pkgs/top-level/default.nix:242:1` |

##### `(anonymous)` (`./pkgs/top-level/default.nix:242:1`)

| Change | Delta |            % | Samples | Caller          | Location                              |
| -----: | ----: | -----------: | ------: | --------------- | ------------------------------------- |
|    new |   +31 | 0.0% → 54.4% |  0 → 31 | `primop import` | `./pkgs/top-level/impure.nix:55:1`    |
|    new |   +26 | 0.0% → 45.6% |  0 → 26 | `primop import` | `./pkgs/top-level/default.nix:191:25` |

##### `primop genList` (`./lib/lists.nix:1131:5`)

| Change | Delta |             % | Samples | Caller        | Location                   |
| -----: | ----: | ------------: | ------: | ------------- | -------------------------- |
|    new |   +51 | 0.0% → 100.0% |  0 → 51 | `reverseList` | `./lib/modules.nix:275:37` |

##### `primop length` (`./lib/lists.nix:1129:19`)

| Change | Delta |             % | Samples | Caller       | Location                  |
| -----: | ----: | ------------: | ------: | ------------ | ------------------------- |
|    new |   +51 | 0.0% → 100.0% |  0 → 51 | `primop sub` | `./lib/lists.nix:1129:29` |

##### `primop sub` (`./lib/lists.nix:1129:29`)

| Change | Delta |             % | Samples | Caller           | Location                 |
| -----: | ----: | ------------: | ------: | ---------------- | ------------------------ |
|    new |   +51 | 0.0% → 100.0% |  0 → 51 | `primop genList` | `./lib/lists.nix:1131:5` |

##### `primop derivationStrict:firefox-unwrapped-152.0.3` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +48 | 0.0% → 100.0% |  0 → 48 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop derivationStrict:nginx-1.30.3` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +47 | 0.0% → 100.0% |  0 → 47 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop derivationStrict:mesa-26.1.3` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +41 | 0.0% → 100.0% |  0 → 41 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop derivationStrict:qt5compat-6.11.1` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +33 | 0.0% → 100.0% |  0 → 33 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `(anonymous)` (`./pkgs/os-specific/linux/minimal-bootstrap/bash/default.nix:79:18`)

| Change | Delta |             % | Samples | Caller                                  | Location                                       |
| -----: | ----: | ------------: | ------: | --------------------------------------- | ---------------------------------------------- |
|    new |   +30 | 0.0% → 100.0% |  0 → 30 | `primop derivationStrict:glibc-2.42`    | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +29 |  0.0% → 96.7% |  0 → 29 | `primop derivationStrict:gcc-10.4.0`    | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +29 |  0.0% → 96.7% |  0 → 29 | `primop derivationStrict:gcc-15.2.0`    | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +29 |  0.0% → 96.7% |  0 → 29 | `primop derivationStrict:gcc-4.6.4`     | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |   +29 |  0.0% → 96.7% |  0 → 29 | `primop derivationStrict:gcc-cxx-4.6.4` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `primop derivationStrict:qtbase-6.11.1` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +29 | 0.0% → 100.0% |  0 → 29 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `(anonymous)` (`./lib/strings.nix:613:18`)

| Change | Delta |             % | Samples | Caller             | Location                  |
| -----: | ----: | ------------: | ------: | ------------------ | ------------------------- |
|    new |   +28 | 0.0% → 100.0% |  0 → 28 | `primop concatMap` | `./lib/strings.nix:613:7` |

##### `(anonymous)` (`./lib/strings.nix:613:27`)

| Change | Delta |             % | Samples | Caller        | Location                   |
| -----: | ----: | ------------: | ------: | ------------- | -------------------------- |
|    new |   +28 | 0.0% → 100.0% |  0 → 28 | `(anonymous)` | `./lib/strings.nix:613:18` |

##### `(anonymous)` (`./nixos/modules/config/nsswitch.nix:24:16`)

| Change | Delta |             % | Samples | Caller        | Location                   |
| -----: | ----: | ------------: | ------: | ------------- | -------------------------- |
|    new |   +28 | 0.0% → 100.0% |  0 → 28 | `(anonymous)` | `./lib/asserts.nix:195:54` |

##### `primop concatMap` (`./lib/strings.nix:613:7`)

| Change | Delta |             % | Samples | Caller                    | Location                  |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------- |
|    new |   +28 | 0.0% → 100.0% |  0 → 28 | `primop concatStringsSep` | `./lib/strings.nix:612:5` |

##### `primop derivationStrict:systemd-260.2` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +28 | 0.0% → 100.0% |  0 → 28 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `(anonymous)` (`./pkgs/os-specific/linux/minimal-bootstrap/bash/2.nix:109:18`)

| Change | Delta |             % | Samples | Caller                                                             | Location                                       |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------------ | ---------------------------------------------- |
|    new |   +27 | 0.0% → 100.0% |  0 → 27 | `primop derivationStrict:tinycc-musl-unstable-2025-12-03-compiler` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `(anonymous)` (`./pkgs/os-specific/linux/minimal-bootstrap/stage0-posix/kaem/default.nix:45:16`)

| Change | Delta |             % | Samples | Caller                                                   | Location                                       |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- | ---------------------------------------------- |
|    new |   +26 | 0.0% → 100.0% |  0 → 26 | `primop derivationStrict:bash-2.05b`                     | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +3 |  0.0% → 11.5% |   0 → 3 | `primop derivationStrict:tinycc-mes-unstable-2025-12-03` | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 |   0.0% → 3.8% |   0 → 1 | `primop derivationStrict:gnumake-4.4.1`                  | `«nix-internal»/derivation-internal.nix:37:12` |

##### `(anonymous)` (`./lib/trivial.nix:378:5`)

| Change | Delta |            % | Samples | Caller        | Location                                                   |
| -----: | ----: | -----------: | ------: | ------------- | ---------------------------------------------------------- |
|    new |    +5 | 0.0% → 41.7% |   0 → 5 | `(anonymous)` | `./pkgs/stdenv/generic/make-derivation.nix:136:31`         |
|    new |    +3 | 0.0% → 25.0% |   0 → 3 | `(anonymous)` | `<unknown>`                                                |
|    new |    +1 |  0.0% → 8.3% |   0 → 1 | `(anonymous)` | `./lib/attrsets.nix:1417:25`                               |
|    new |    +1 |  0.0% → 8.3% |   0 → 1 | `(anonymous)` | `./nixos/modules/i18n/input-method/ibus.nix:10:17`         |
|    new |    +1 |  0.0% → 8.3% |   0 → 1 | `(anonymous)` | `./nixos/modules/services/misc/graphical-desktop.nix:38:9` |

##### `(anonymous)` (`./nixos/modules/system/boot/systemd/initrd.nix:706:15`)

| Change | Delta |             % | Samples | Caller                | Location                    |
| -----: | ----: | ------------: | ------: | --------------------- | --------------------------- |
|    new |   +12 | 0.0% → 100.0% |  0 → 12 | `dischargeProperties` | `./lib/modules.nix:1200:80` |

##### `(anonymous)` (`./pkgs/applications/networking/browsers/firefox/wrapper.nix:351:12`)

| Change | Delta |             % | Samples | Caller                                    | Location                                       |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | ---------------------------------------------- |
|    new |   +12 | 0.0% → 100.0% |  0 → 12 | `primop derivationStrict:firefox-152.0.3` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `(anonymous)` (`./lib/modules.nix:849:21`)

|  Change | Delta |              % | Samples | Caller                | Location                    |
| ------: | ----: | -------------: | ------: | --------------------- | --------------------------- |
| +166.7% |    +5 | 100.0% → 88.9% |   3 → 8 | `primop isAttrs`      | `./lib/modules.nix:1228:15` |
|     new |    +1 |   0.0% → 11.1% |   0 → 1 | `dischargeProperties` | `./lib/modules.nix:1200:80` |

##### `(anonymous)` (`./lib/modules.nix:813:11`)

| Change | Delta |             % | Samples | Caller       | Location                   |
| -----: | ----: | ------------: | ------: | ------------ | -------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `primop all` | `./lib/modules.nix:812:16` |

##### `(anonymous)` (`./pkgs/applications/networking/browsers/firefox/wrapper.nix:588:14`)

| Change | Delta |             % | Samples | Caller                                    | Location                                       |
| -----: | ----: | ------------: | ------: | ----------------------------------------- | ---------------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `primop derivationStrict:firefox-152.0.3` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `(anonymous)` (`./pkgs/development/compilers/rust/cargo-auditable-cargo-wrapper.nix:35:11`)

| Change | Delta |             % | Samples | Caller                                                     | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------- | ---------------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `primop derivationStrict:auditable-cargo-bootstrap-1.95.0` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:983:18`)

|  Change | Delta |            % | Samples | Caller                                                  | Location                                                                |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------- | ----------------------------------------------------------------------- |
|     new |    +1 |  0.0% → 7.1% |   0 → 1 | `(anonymous)`                                           | `./pkgs/development/libraries/gobject-introspection/wrapper.nix:110:31` |
|     new |    +1 |  0.0% → 7.1% |   0 → 1 | `primop derivationStrict:asciidoc-10.2.1`               | `«nix-internal»/derivation-internal.nix:37:12`                          |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `primop derivationStrict:bootstrap-stage3-stdenv-linux` | `«nix-internal»/derivation-internal.nix:37:12`                          |
|     new |    +1 |  0.0% → 7.1% |   0 → 1 | `primop derivationStrict:cfg-if-1.0.4`                  | `«nix-internal»/derivation-internal.nix:37:12`                          |
| removed |    -1 | 11.1% → 0.0% |   1 → 0 | `primop derivationStrict:cookie-0.5.1`                  | `«nix-internal»/derivation-internal.nix:37:12`                          |

##### `extendDerivation` (`./pkgs/stdenv/generic/make-derivation.nix:1015:5`)

| Change | Delta |      % | Samples | Caller               | Location                                           |
| -----: | ----: | -----: | ------: | -------------------- | -------------------------------------------------- |
| +22.7% |    +5 | 100.0% | 22 → 27 | `mkDerivationSimple` | `./pkgs/stdenv/generic/make-derivation.nix:308:22` |

##### `hasSuffix` (`./pkgs/development/interpreters/python/mk-python-derivation.nix:320:21`)

| Change | Delta |             % | Samples | Caller      | Location                                                                 |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------------------------------------------------ |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `optionals` | `./pkgs/development/interpreters/python/mk-python-derivation.nix:320:10` |

##### `makeOutputChecks` (`./pkgs/stdenv/generic/make-derivation.nix:867:35`)

| Change | Delta |            % | Samples | Caller                                              | Location                                       |
| -----: | ----: | -----------: | ------: | --------------------------------------------------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `primop derivationStrict:crate-cfg-if-1.0.4.tar.gz` | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `primop derivationStrict:docbook-xml-4.4.zip`       | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `primop derivationStrict:lazy-options.json`         | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `primop derivationStrict:nginx.conf`                | `«nix-internal»/derivation-internal.nix:37:12` |
|    new |    +1 | 0.0% → 16.7% |   0 → 1 | `primop derivationStrict:patch-ev.c`                | `«nix-internal»/derivation-internal.nix:37:12` |

##### `optionalString` (`./nixos/modules/system/boot/kernel.nix:411:13`)

|  Change | Delta |      % | Samples | Caller                | Location                    |
| ------: | ----: | -----: | ------: | --------------------- | --------------------------- |
| +100.0% |    +5 | 100.0% |  5 → 10 | `dischargeProperties` | `./lib/modules.nix:1381:31` |

##### `primop derivationStrict:libxml2-2.15.3` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +22 | 0.0% → 100.0% |  0 → 22 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop derivationStrict:fish-4.8.0` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +20 | 0.0% → 100.0% |  0 → 20 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop derivationStrict:mutter-50.2` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +16 | 0.0% → 100.0% |  0 → 16 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop derivationStrict:gdm-50.1` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +13 | 0.0% → 100.0% |  0 → 13 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop derivationStrict:systemd-minimal-libs-260.2` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +13 | 0.0% → 100.0% |  0 → 13 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop derivationStrict:glibc-2.42-67` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Caller           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +11 | 0.0% → 100.0% |  0 → 11 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `(anonymous)` (`<unknown>`)

|  Change | Delta |             % |   Samples | Caller                                 | Location                                       |
| ------: | ----: | ------------: | --------: | -------------------------------------- | ---------------------------------------------- |
|  -23.6% |  -235 | 90.0% → 89.2% | 994 → 759 | `primop head`                          | `./lib/attrsets.nix:1714:13 → 1719:13`         |
| removed |  -101 |   9.1% → 0.0% |   101 → 0 | `primop derivationStrict:nginx-1.30.2` | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |   +21 |   0.0% → 2.5% |    0 → 21 | `primop derivationStrict:nginx-1.30.3` | `«nix-internal»/derivation-internal.nix:37:12` |
|  -31.0% |   -18 |   5.2% → 4.7% |   58 → 40 | `primop concatLists`                   | `./lib/modules.nix:944:11`                     |
|  -31.0% |   -18 |   5.2% → 4.7% |   58 → 40 | `primop map`                           | `./lib/modules.nix:947:15`                     |

##### `(anonymous)` (`./lib/attrsets.nix:1193:85`)

| Change | Delta |             % |   Samples | Caller        | Location                                                              |
| -----: | ----: | ------------: | --------: | ------------- | --------------------------------------------------------------------- |
| -23.2% |  -232 | 86.8% → 85.2% | 998 → 766 | `(anonymous)` | `<unknown>`                                                           |
| -64.5% |  -111 |  15.0% → 6.8% |  172 → 61 | `(anonymous)` | `./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:11:18` |
| -65.2% |  -107 |  14.3% → 6.3% |  164 → 57 | `(anonymous)` | `./nixos/lib/systemd-unit-options.nix:489:16`                         |
| -15.0% |   -68 | 39.5% → 42.9% | 454 → 386 | `(anonymous)` | `./nixos/modules/services/x11/xserver.nix:968:13`                     |
| -14.9% |   -68 | 39.6% → 43.0% | 455 → 387 | `(anonymous)` | `./nixos/modules/system/activation/top-level.nix:71:8`                |

##### `primop addErrorContext` (`./lib/modules.nix:1147:15`)

| Change | Delta |      % |     Samples | Caller        | Location                               |
| -----: | ----: | -----: | ----------: | ------------- | -------------------------------------- |
| -21.8% |  -251 | 100.0% | 1,150 → 899 | `(anonymous)` | `./lib/attrsets.nix:1188:85 → 1193:85` |

##### `primop getAttr` (`«nix-internal»/derivation-internal.nix:50:17`)

|  Change | Delta |             % |   Samples | Caller                                                 | Location                                       |
| ------: | ----: | ------------: | --------: | ------------------------------------------------------ | ---------------------------------------------- |
| removed |  -124 |  11.0% → 0.0% |   124 → 0 | `primop derivationStrict:gnome-shell-50.1`             | `«nix-internal»/derivation-internal.nix:37:12` |
|  -51.4% |  -114 | 19.7% → 12.2% | 222 → 108 | `dischargeProperties`                                  | `./lib/modules.nix:1200:80`                    |
|     new |  +110 |  0.0% → 12.4% |   0 → 110 | `primop derivationStrict:gnome-shell-50.2`             | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |   -97 |   8.6% → 0.0% |    97 → 0 | `primop derivationStrict:evolution-data-server-3.60.1` | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |   +86 |   0.0% → 9.7% |    0 → 86 | `primop derivationStrict:evolution-data-server-3.60.2` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`)

| Change | Delta |      % |   Samples | Caller           | Location                    |
| -----: | ----: | -----: | --------: | ---------------- | --------------------------- |
| -23.7% |  -236 | 100.0% | 994 → 758 | `primop isAttrs` | `./lib/modules.nix:1228:15` |

##### `primop addErrorContext` (`./lib/modules.nix:1227:11`)

| Change | Delta |             % |     Samples | Caller                   | Location                                         |
| -----: | ----: | ------------: | ----------: | ------------------------ | ------------------------------------------------ |
| -23.2% |  -235 |         99.4% | 1,012 → 777 | `primop addErrorContext` | `./lib/modules.nix:1147:15`                      |
| -13.8% |   -71 | 50.7% → 56.9% |   516 → 445 | `(anonymous)`            | `./lib/attrsets.nix:662:60 → 667:60`             |
| -16.1% |   -19 | 11.6% → 12.7% |    118 → 99 | `(anonymous)`            | `./lib/types.nix:724:29`                         |
|    new |    +1 |   0.0% → 0.1% |       0 → 1 | `(anonymous)`            | `<unknown>`                                      |
|    new |    +1 |   0.0% → 0.1% |       0 → 1 | `primop stringLength`    | `./nixos/modules/config/users-groups.nix:149:15` |

##### `primop isAttrs` (`./lib/modules.nix:1228:15`)

| Change | Delta |      % |     Samples | Caller                   | Location                    |
| -----: | ----: | -----: | ----------: | ------------------------ | --------------------------- |
| -23.2% |  -236 | 100.0% | 1,018 → 782 | `primop addErrorContext` | `./lib/modules.nix:1227:11` |

##### `primop head` (`./lib/attrsets.nix:1719:13`)

| Change | Delta |              % |   Samples | Caller        | Location                                        |
| -----: | ----: | -------------: | --------: | ------------- | ----------------------------------------------- |
| -23.7% |  -236 | 100.0% → 99.9% | 994 → 758 | `(anonymous)` | `./nixos/default.nix:21:12`                     |
|    new |    +1 |    0.0% → 0.1% |     0 → 1 | `(anonymous)` | `./nixos/modules/programs/bash/bash.nix:135:17` |

##### `primop filter` (`./lib/asserts.nix:195:46`)

| Change | Delta |      % |   Samples | Caller       | Location                   |
| -----: | ----: | -----: | --------: | ------------ | -------------------------- |
| -48.6% |  -162 | 100.0% | 333 → 171 | `primop map` | `./lib/asserts.nix:195:26` |

##### `primop map` (`./lib/asserts.nix:195:26`)

| Change | Delta |      % |   Samples | Caller            | Location                                                |
| -----: | ----: | -----: | --------: | ----------------- | ------------------------------------------------------- |
| -48.6% |  -162 | 100.0% | 333 → 171 | `checkAssertWarn` | `./nixos/modules/system/activation/top-level.nix:78:26` |

##### `(anonymous)` (`./lib/asserts.nix:195:54`)

| Change | Delta |      % |   Samples | Caller          | Location                   |
| -----: | ----: | -----: | --------: | --------------- | -------------------------- |
| -49.8% |  -161 | 100.0% | 323 → 162 | `primop filter` | `./lib/asserts.nix:195:46` |

##### `primop any` (`./lib/modules.nix:1209:14`)

|  Change | Delta |             % |   Samples | Caller                   | Location                                         |
| ------: | ----: | ------------: | --------: | ------------------------ | ------------------------------------------------ |
|  -28.3% |  -145 | 91.6% → 91.5% | 513 → 368 | `primop addErrorContext` | `./lib/modules.nix:1147:15`                      |
|  -30.4% |   -14 |   8.2% → 8.0% |   46 → 32 | `(anonymous)`            | `./lib/modules.nix:729:13`                       |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `(anonymous)`            | `./lib/asserts.nix:195:54`                       |
|  +33.3% |    +1 |   0.5% → 1.0% |     3 → 4 | `(anonymous)`            | `./lib/attrsets.nix:662:60 → 667:60`             |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `primop stringLength`    | `./nixos/modules/config/users-groups.nix:149:15` |

##### `primop derivationStrict:nginx-1.30.2` (`«nix-internal»/derivation-internal.nix:37:12`)

|  Change | Delta |             % | Samples | Caller           | Location                                       |
| ------: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
| removed |  -153 | 100.0% → 0.0% | 153 → 0 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `(anonymous)` (`./lib/modules.nix:1190:11`)

| Change | Delta |      % |   Samples | Caller             | Location                    |
| -----: | ----: | -----: | --------: | ------------------ | --------------------------- |
| -27.8% |  -131 | 100.0% | 471 → 340 | `primop concatMap` | `./lib/modules.nix:1189:26` |

##### `(anonymous)` (`./lib/modules.nix:1204:24`)

| Change | Delta |      % |   Samples | Caller       | Location                    |
| -----: | ----: | -----: | --------: | ------------ | --------------------------- |
| -27.8% |  -131 | 100.0% | 471 → 340 | `primop any` | `./lib/modules.nix:1209:14` |

##### `primop concatMap` (`./lib/modules.nix:1189:26`)

| Change | Delta |      % |   Samples | Caller          | Location                   |
| -----: | ----: | -----: | --------: | --------------- | -------------------------- |
| -27.8% |  -131 | 100.0% | 471 → 340 | `primop length` | `./lib/modules.nix:1424:8` |

##### `primop length` (`./lib/modules.nix:1424:8`)

| Change | Delta |      % |   Samples | Caller        | Location                    |
| -----: | ----: | -----: | --------: | ------------- | --------------------------- |
| -27.8% |  -131 | 100.0% | 471 → 340 | `(anonymous)` | `./lib/modules.nix:1204:24` |

##### `primop map` (`./lib/modules.nix:1191:11`)

| Change | Delta |      % |   Samples | Caller        | Location                    |
| -----: | ----: | -----: | --------: | ------------- | --------------------------- |
| -27.7% |  -130 | 100.0% | 470 → 340 | `(anonymous)` | `./lib/modules.nix:1190:11` |

##### `primop addErrorContext` (`./lib/modules.nix:1200:14`)

| Change | Delta |      % |   Samples | Caller       | Location                    |
| -----: | ----: | -----: | --------: | ------------ | --------------------------- |
| -27.5% |  -129 | 100.0% | 469 → 340 | `primop map` | `./lib/modules.nix:1191:11` |

##### `dischargeProperties` (`./lib/modules.nix:1200:80`)

| Change | Delta |      % |   Samples | Caller                   | Location                    |
| -----: | ----: | -----: | --------: | ------------------------ | --------------------------- |
| -27.4% |  -128 | 100.0% | 468 → 340 | `primop addErrorContext` | `./lib/modules.nix:1200:14` |

##### `makeSearchPath` (`./lib/strings.nix:606:5`)

|  Change | Delta |            % | Samples | Caller                 | Location                                                                         |
| ------: | ----: | -----------: | ------: | ---------------------- | -------------------------------------------------------------------------------- |
| removed |   -36 | 31.6% → 0.0% |  36 → 0 | `makeSearchPathOutput` | `./nixos/modules/config/nsswitch.nix:24:16`                                      |
| removed |   -31 | 27.2% → 0.0% |  31 → 0 | `makeSearchPathOutput` | `./pkgs/os-specific/linux/minimal-bootstrap/bash/default.nix:79:18`              |
| removed |   -29 | 25.4% → 0.0% |  29 → 0 | `makeSearchPathOutput` | `./pkgs/os-specific/linux/minimal-bootstrap/bash/2.nix:109:18`                   |
| removed |   -26 | 22.8% → 0.0% |  26 → 0 | `makeSearchPathOutput` | `./pkgs/os-specific/linux/minimal-bootstrap/stage0-posix/kaem/default.nix:45:16` |
| removed |   -14 | 12.3% → 0.0% |  14 → 0 | `makeSearchPathOutput` | `./pkgs/applications/networking/browsers/firefox/wrapper.nix:351:12`             |

##### `(anonymous)` (`./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:11:18`)

| Change | Delta |      % |  Samples | Caller    | Location                                                             |
| -----: | ----: | -----: | -------: | --------- | -------------------------------------------------------------------- |
| -64.5% |  -111 | 100.0% | 172 → 61 | `svcUser` | `./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:20:5` |

##### `(anonymous)` (`./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:19:5`)

| Change | Delta |      % |  Samples | Caller       | Location                                                              |
| -----: | ----: | -----: | -------: | ------------ | --------------------------------------------------------------------- |
| -64.2% |  -111 | 100.0% | 173 → 62 | `primop all` | `./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:18:15` |

##### `svcUser` (`./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:20:5`)

| Change | Delta |      % |  Samples | Caller        | Location                                                             |
| -----: | ----: | -----: | -------: | ------------- | -------------------------------------------------------------------- |
| -64.5% |  -111 | 100.0% | 172 → 61 | `(anonymous)` | `./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:19:5` |

##### `(anonymous)` (`./nixos/lib/systemd-unit-options.nix:489:16`)

| Change | Delta |      % |  Samples | Caller          | Location                    |
| -----: | ----: | -----: | -------: | --------------- | --------------------------- |
| -65.2% |  -107 | 100.0% | 164 → 57 | `primop isBool` | `./lib/modules.nix:1380:10` |

##### `(anonymous)` (`./lib/strings.nix:567:47`)

|  Change | Delta |             % | Samples | Caller                    | Location                   |
| ------: | ----: | ------------: | ------: | ------------------------- | -------------------------- |
| removed |   -78 | 100.0% → 0.0% |  78 → 0 | `primop concatStringsSep` | `./lib/strings.nix:567:20` |

##### `fold'` (`./lib/lists.nix:143:5`)

|  Change | Delta |           % |   Samples | Caller  | Location                                                       |
| ------: | ----: | ----------: | --------: | ------- | -------------------------------------------------------------- |
|  -11.2% |   -74 |       99.8% | 661 → 587 | `foldr` | `./lib/trivial.nix:1051:33`                                    |
| removed |    -1 | 0.2% → 0.0% |     1 → 0 | `foldr` | `./pkgs/development/interpreters/python/passthrufun.nix:83:26` |

##### `foldr` (`./lib/trivial.nix:1051:33`)

| Change | Delta |      % |   Samples | Caller         | Location                  |
| -----: | ----: | -----: | --------: | -------------- | ------------------------- |
| -11.2% |   -74 | 100.0% | 661 → 587 | `showWarnings` | `./lib/asserts.nix:200:7` |

##### `showWarnings` (`./lib/asserts.nix:200:7`)

| Change | Delta |      % |   Samples | Caller            | Location                                                |
| -----: | ----: | -----: | --------: | ----------------- | ------------------------------------------------------- |
| -11.2% |   -74 | 100.0% | 661 → 587 | `checkAssertWarn` | `./nixos/modules/system/activation/top-level.nix:78:26` |

##### `(anonymous)` (`./lib/attrsets.nix:667:53`)

| Change | Delta |      % |   Samples | Caller          | Location                             |
| -----: | ----: | -----: | --------: | --------------- | ------------------------------------ |
| -13.6% |   -72 | 100.0% | 531 → 459 | `primop filter` | `./lib/attrsets.nix:662:45 → 667:45` |

##### `(anonymous)` (`./lib/attrsets.nix:667:60`)

| Change | Delta |      % |   Samples | Caller        | Location                             |
| -----: | ----: | -----: | --------: | ------------- | ------------------------------------ |
| -13.7% |   -72 | 100.0% | 526 → 454 | `(anonymous)` | `./lib/attrsets.nix:662:53 → 667:53` |

##### `filterAttrs` (`./lib/types.nix:1019:17`)

| Change | Delta |      % |   Samples | Caller            | Location                  |
| -----: | ----: | -----: | --------: | ----------------- | ------------------------- |
| -13.4% |   -70 | 100.0% | 524 → 454 | `primop mapAttrs` | `./lib/types.nix:1025:21` |

##### `(anonymous)` (`./pkgs/top-level/default.nix:217:10`)

|  Change | Delta |             % | Samples | Caller        | Location                             |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------ |
| removed |   -69 | 100.0% → 0.0% |  69 → 0 | `(anonymous)` | `./pkgs/top-level/default.nix:220:1` |

##### `primop derivationStrict:gnome-shell-50.1` (`«nix-internal»/derivation-internal.nix:37:12`)

|  Change | Delta |             % | Samples | Caller           | Location                                       |
| ------: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
| removed |  -127 | 100.0% → 0.0% | 127 → 0 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop concatStringsSep` (`./lib/strings.nix:567:20`)

|  Change | Delta |            % | Samples | Caller           | Location                                                                 |
| ------: | ----: | -----------: | ------: | ---------------- | ------------------------------------------------------------------------ |
| removed |  -114 | 99.1% → 0.0% | 114 → 0 | `makeSearchPath` | `./lib/strings.nix:606:5`                                                |
| removed |    -1 |  0.9% → 0.0% |   1 → 0 | `makeSearchPath` | `./nixos/modules/services/desktops/pipewire/wireplumber.nix:301:25`      |
| removed |    -1 |  0.9% → 0.0% |   1 → 0 | `makeSearchPath` | `./pkgs/development/interpreters/python/python-packages-base.nix:146:26` |

##### `primop isBool` (`./lib/modules.nix:1380:10`)

| Change | Delta |              % |   Samples | Caller                | Location                    |
| -----: | ----: | -------------: | --------: | --------------------- | --------------------------- |
| -40.6% |  -114 | 100.0% → 98.8% | 281 → 167 | `dischargeProperties` | `./lib/modules.nix:1200:80` |
|    new |    +2 |    0.0% → 1.2% |     0 → 2 | `dischargeProperties` | `./lib/modules.nix:1381:31` |

##### `primop all` (`./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:18:15`)

| Change | Delta |      % |  Samples | Caller        | Location                   |
| -----: | ----: | -----: | -------: | ------------- | -------------------------- |
| -64.2% |  -111 | 100.0% | 173 → 62 | `(anonymous)` | `./lib/asserts.nix:195:54` |

##### `primop derivationStrict:libxml2-2.15.2` (`«nix-internal»/derivation-internal.nix:37:12`)

|  Change | Delta |             % | Samples | Caller           | Location                                       |
| ------: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
| removed |  -102 | 100.0% → 0.0% | 102 → 0 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop derivationStrict:evolution-data-server-3.60.1` (`«nix-internal»/derivation-internal.nix:37:12`)

|  Change | Delta |             % | Samples | Caller           | Location                                       |
| ------: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
| removed |   -98 | 100.0% → 0.0% |  98 → 0 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop genList` (`./lib/lists.nix:1127:5`)

|  Change | Delta |             % | Samples | Caller        | Location                   |
| ------: | ----: | ------------: | ------: | ------------- | -------------------------- |
| removed |   -84 | 100.0% → 0.0% |  84 → 0 | `reverseList` | `./lib/modules.nix:275:37` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `primop derivationStrict:gnome-shell-50.2` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |            % | Samples | Callee           | Location                                           |
| -----: | ----: | -----------: | ------: | ---------------- | -------------------------------------------------- |
|    new |  +110 | 0.0% → 97.3% | 0 → 110 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`     |
|    new |    +2 |  0.0% → 1.8% |   0 → 2 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:582:18` |
|    new |    +1 |  0.0% → 0.9% |   0 → 1 | `getSchemaPath`  | `./pkgs/by-name/gn/gnome-shell/package.nix:206:11` |

##### `primop concatStringsSep` (`./lib/strings.nix:612:5`)

| Change | Delta |            % | Samples | Callee             | Location                                       |
| -----: | ----: | -----------: | ------: | ------------------ | ---------------------------------------------- |
|    new |   +70 | 0.0% → 69.3% |  0 → 70 | `primop getAttr`   | `«nix-internal»/derivation-internal.nix:50:17` |
|    new |   +28 | 0.0% → 27.7% |  0 → 28 | `primop concatMap` | `./lib/strings.nix:613:7`                      |
|    new |    +3 |  0.0% → 3.0% |   0 → 3 | `getOutput`        | `./lib/strings.nix:613:48`                     |

##### `primop derivationStrict:evolution-data-server-3.60.2` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |            % | Samples | Callee           | Location                                                     |
| -----: | ----: | -----------: | ------: | ---------------- | ------------------------------------------------------------ |
|    new |   +86 | 0.0% → 97.7% |  0 → 86 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`               |
|    new |    +1 |  0.0% → 1.1% |   0 → 1 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:582:18`           |
|    new |    +1 |  0.0% → 1.1% |   0 → 1 | `optionalString` | `./pkgs/by-name/ev/evolution-data-server/package.nix:168:17` |

##### `primop derivationStrict:firefox-152.0.3` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |            % | Samples | Callee           | Location                                                             |
| -----: | ----: | -----------: | ------: | ---------------- | -------------------------------------------------------------------- |
|    new |   +48 | 0.0% → 72.7% |  0 → 48 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`                       |
|    new |   +12 | 0.0% → 18.2% |  0 → 12 | `(anonymous)`    | `./pkgs/applications/networking/browsers/firefox/wrapper.nix:351:12` |
|    new |    +5 |  0.0% → 7.6% |   0 → 5 | `(anonymous)`    | `./pkgs/applications/networking/browsers/firefox/wrapper.nix:588:14` |
|    new |    +1 |  0.0% → 1.5% |   0 → 1 | `primop map`     | `./pkgs/applications/networking/browsers/firefox/wrapper.nix:589:21` |

##### `(anonymous)` (`./pkgs/top-level/default.nix:217:16`)

| Change | Delta |             % | Samples | Callee  | Location                          |
| -----: | ----: | ------------: | ------: | ------- | --------------------------------- |
|    new |   +57 | 0.0% → 100.0% |  0 → 57 | `dfold` | `./pkgs/stdenv/booter.nix:165:10` |

##### `(anonymous)` (`./pkgs/top-level/default.nix:242:1`)

| Change | Delta |             % | Samples | Callee        | Location                              |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------------- |
|    new |   +57 | 0.0% → 100.0% |  0 → 57 | `(anonymous)` | `./pkgs/top-level/default.nix:217:16` |

##### `primop genList` (`./lib/lists.nix:1131:5`)

| Change | Delta |             % | Samples | Callee       | Location                  |
| -----: | ----: | ------------: | ------: | ------------ | ------------------------- |
|    new |   +51 | 0.0% → 100.0% |  0 → 51 | `primop sub` | `./lib/lists.nix:1129:29` |

##### `primop length` (`./lib/lists.nix:1129:19`)

| Change | Delta |             % | Samples | Callee          | Location                   |
| -----: | ----: | ------------: | ------: | --------------- | -------------------------- |
|    new |   +51 | 0.0% → 100.0% |  0 → 51 | `filterModules` | `./lib/modules.nix:591:17` |

##### `primop sub` (`./lib/lists.nix:1129:29`)

| Change | Delta |             % | Samples | Callee          | Location                  |
| -----: | ----: | ------------: | ------: | --------------- | ------------------------- |
|    new |   +51 | 0.0% → 100.0% |  0 → 51 | `primop length` | `./lib/lists.nix:1129:19` |

##### `primop derivationStrict:firefox-unwrapped-152.0.3` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |            % | Samples | Callee           | Location                                                    |
| -----: | ----: | -----------: | ------: | ---------------- | ----------------------------------------------------------- |
|    new |   +46 | 0.0% → 95.8% |  0 → 46 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`              |
|    new |    +1 |  0.0% → 2.1% |   0 → 1 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:582:18`          |
|    new |    +1 |  0.0% → 2.1% |   0 → 1 | `enableFeature`  | `./pkgs/build-support/build-mozilla-mach/default.nix:509:6` |

##### `primop derivationStrict:nginx-1.30.3` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |            % | Samples | Callee           | Location                                           |
| -----: | ----: | -----------: | ------: | ---------------- | -------------------------------------------------- |
|    new |   +24 | 0.0% → 51.1% |  0 → 24 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`     |
|    new |   +21 | 0.0% → 44.7% |  0 → 21 | `(anonymous)`    | `<unknown>`                                        |
|    new |    +2 |  0.0% → 4.3% |   0 → 2 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:582:18` |

##### `primop derivationStrict:mesa-26.1.3` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |            % | Samples | Callee           | Location                                           |
| -----: | ----: | -----------: | ------: | ---------------- | -------------------------------------------------- |
|    new |   +40 | 0.0% → 97.6% |  0 → 40 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`     |
|    new |    +1 |  0.0% → 2.4% |   0 → 1 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:582:18` |

##### `primop derivationStrict:qt5compat-6.11.1` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Callee           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +33 | 0.0% → 100.0% |  0 → 33 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `(anonymous)` (`./pkgs/os-specific/linux/minimal-bootstrap/bash/default.nix:79:18`)

| Change | Delta |             % | Samples | Callee                    | Location                  |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------- |
|    new |   +30 | 0.0% → 100.0% |  0 → 30 | `primop concatStringsSep` | `./lib/strings.nix:612:5` |

##### `primop derivationStrict:qtbase-6.11.1` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |            % | Samples | Callee           | Location                                                              |
| -----: | ----: | -----------: | ------: | ---------------- | --------------------------------------------------------------------- |
|    new |   +27 | 0.0% → 93.1% |  0 → 27 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`                        |
|    new |    +2 |  0.0% → 6.9% |   0 → 2 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:631:18`                    |
|    new |    +1 |  0.0% → 3.4% |   0 → 1 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:582:18`                    |
|    new |    +1 |  0.0% → 3.4% |   0 → 1 | `makeMesonFlags` | `./pkgs/stdenv/generic/make-derivation.nix:971:24`                    |
|    new |    +1 |  0.0% → 3.4% |   0 → 1 | `optionalString` | `./pkgs/development/libraries/qt-6/modules/qtbase/default.nix:256:15` |

##### `(anonymous)` (`./lib/strings.nix:613:18`)

| Change | Delta |             % | Samples | Callee        | Location                   |
| -----: | ----: | ------------: | ------: | ------------- | -------------------------- |
|    new |   +28 | 0.0% → 100.0% |  0 → 28 | `(anonymous)` | `./lib/strings.nix:613:27` |

##### `(anonymous)` (`./lib/strings.nix:613:27`)

| Change | Delta |             % | Samples | Callee       | Location                    |
| -----: | ----: | ------------: | ------: | ------------ | --------------------------- |
|    new |   +28 | 0.0% → 100.0% |  0 → 28 | `primop all` | `./lib/modules.nix:1253:17` |

##### `(anonymous)` (`./nixos/modules/config/nsswitch.nix:24:16`)

| Change | Delta |             % | Samples | Callee                    | Location                  |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------- |
|    new |   +28 | 0.0% → 100.0% |  0 → 28 | `primop concatStringsSep` | `./lib/strings.nix:612:5` |

##### `primop concatMap` (`./lib/strings.nix:613:7`)

| Change | Delta |             % | Samples | Callee        | Location                   |
| -----: | ----: | ------------: | ------: | ------------- | -------------------------- |
|    new |   +28 | 0.0% → 100.0% |  0 → 28 | `(anonymous)` | `./lib/strings.nix:613:18` |

##### `primop derivationStrict:systemd-260.2` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |            % | Samples | Callee           | Location                                           |
| -----: | ----: | -----------: | ------: | ---------------- | -------------------------------------------------- |
|    new |   +27 | 0.0% → 96.4% |  0 → 27 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`     |
|    new |    +1 |  0.0% → 3.6% |   0 → 1 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:582:18` |

##### `(anonymous)` (`./pkgs/os-specific/linux/minimal-bootstrap/bash/2.nix:109:18`)

| Change | Delta |             % | Samples | Callee                    | Location                  |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------- |
|    new |   +27 | 0.0% → 100.0% |  0 → 27 | `primop concatStringsSep` | `./lib/strings.nix:612:5` |

##### `(anonymous)` (`./pkgs/os-specific/linux/minimal-bootstrap/stage0-posix/kaem/default.nix:45:16`)

| Change | Delta |             % | Samples | Callee                    | Location                  |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------- |
|    new |   +26 | 0.0% → 100.0% |  0 → 26 | `primop concatStringsSep` | `./lib/strings.nix:612:5` |

##### `(anonymous)` (`./lib/trivial.nix:378:5`)

| Change | Delta |            % | Samples | Callee               | Location                         |
| -----: | ----: | -----------: | ------: | -------------------- | -------------------------------- |
|    new |    +8 | 0.0% → 66.7% |   0 → 8 | `primop removeAttrs` | `./lib/customisation.nix:317:22` |
|    new |    +5 | 0.0% → 41.7% |   0 → 5 | `makeOverridable`    | `./lib/customisation.nix:322:7`  |

##### `(anonymous)` (`./nixos/modules/system/boot/systemd/initrd.nix:706:15`)

| Change | Delta |             % | Samples | Callee                    | Location                  |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------- |
|    new |   +12 | 0.0% → 100.0% |  0 → 12 | `primop concatStringsSep` | `./lib/strings.nix:612:5` |

##### `(anonymous)` (`./pkgs/applications/networking/browsers/firefox/wrapper.nix:351:12`)

| Change | Delta |             % | Samples | Callee                    | Location                  |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------- |
|    new |   +12 | 0.0% → 100.0% |  0 → 12 | `primop concatStringsSep` | `./lib/strings.nix:612:5` |

##### `(anonymous)` (`./lib/modules.nix:849:21`)

|  Change | Delta |              % | Samples | Callee                   | Location                               |
| ------: | ----: | -------------: | ------: | ------------------------ | -------------------------------------- |
| +350.0% |    +7 | 66.7% → 100.0% |   2 → 9 | `(anonymous)`            | `./lib/attrsets.nix:1188:85 → 1193:85` |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `primop addErrorContext` | `./lib/modules.nix:726:9`              |

##### `(anonymous)` (`./lib/modules.nix:813:11`)

| Change | Delta |            % | Samples | Callee           | Location                   |
| -----: | ----: | -----------: | ------: | ---------------- | -------------------------- |
|    new |    +4 | 0.0% → 80.0% |   0 → 4 | `primop isAttrs` | `./lib/modules.nix:817:11` |

##### `(anonymous)` (`./pkgs/applications/networking/browsers/firefox/wrapper.nix:588:14`)

| Change | Delta |             % | Samples | Callee                    | Location                  |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `primop concatStringsSep` | `./lib/strings.nix:612:5` |

##### `(anonymous)` (`./pkgs/development/compilers/rust/cargo-auditable-cargo-wrapper.nix:35:11`)

| Change | Delta |             % | Samples | Callee                    | Location                  |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `primop concatStringsSep` | `./lib/strings.nix:612:5` |

##### `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:983:18`)

|  Change | Delta |             % | Samples | Callee          | Location                                               |
| ------: | ----: | ------------: | ------: | --------------- | ------------------------------------------------------ |
| +100.0% |    +1 | 11.1% → 14.3% |   1 → 2 | `primop isNull` | `./pkgs/stdenv/generic/check-meta.nix:726:10 → 729:10` |

##### `extendDerivation` (`./pkgs/stdenv/generic/make-derivation.nix:1015:5`)

| Change | Delta |             % | Samples | Callee               | Location                         |
| -----: | ----: | ------------: | ------: | -------------------- | -------------------------------- |
| +17.6% |    +3 | 77.3% → 74.1% | 17 → 20 | `primop listToAttrs` | `./lib/customisation.nix:404:12` |

##### `hasSuffix` (`./pkgs/development/interpreters/python/mk-python-derivation.nix:320:21`)

| Change | Delta |             % | Samples | Callee            | Location                   |
| -----: | ----: | ------------: | ------: | ----------------- | -------------------------- |
|    new |    +5 | 0.0% → 100.0% |   0 → 5 | `primop lessThan` | `./lib/strings.nix:869:18` |

##### `optionalString` (`./nixos/modules/system/boot/kernel.nix:411:13`)

|  Change | Delta |             % | Samples | Callee           | Location                                       |
| ------: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
| +125.0% |    +5 | 80.0% → 90.0% |   4 → 9 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop derivationStrict:libxml2-2.15.3` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |            % | Samples | Callee           | Location                                           |
| -----: | ----: | -----------: | ------: | ---------------- | -------------------------------------------------- |
|    new |   +15 | 0.0% → 68.2% |  0 → 15 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`     |
|    new |    +6 | 0.0% → 27.3% |   0 → 6 | `(anonymous)`    | `./pkgs/stdenv/linux/default.nix:718:17`           |
|    new |    +1 |  0.0% → 4.5% |   0 → 1 | `primop import`  | `./pkgs/stdenv/generic/make-derivation.nix:199:12` |

##### `primop derivationStrict:fish-4.8.0` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |            % | Samples | Callee           | Location                                           |
| -----: | ----: | -----------: | ------: | ---------------- | -------------------------------------------------- |
|    new |   +18 | 0.0% → 90.0% |  0 → 18 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`     |
|    new |    +1 |  0.0% → 5.0% |   0 → 1 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:563:18` |
|    new |    +1 |  0.0% → 5.0% |   0 → 1 | `makeCMakeFlags` | `./pkgs/stdenv/generic/make-derivation.nix:970:24` |

##### `primop derivationStrict:mutter-50.2` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |            % | Samples | Callee           | Location                                           |
| -----: | ----: | -----------: | ------: | ---------------- | -------------------------------------------------- |
|    new |   +14 | 0.0% → 87.5% |  0 → 14 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`     |
|    new |    +2 | 0.0% → 12.5% |   0 → 2 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:582:18` |

##### `primop derivationStrict:gdm-50.1` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |            % | Samples | Callee           | Location                                           |
| -----: | ----: | -----------: | ------: | ---------------- | -------------------------------------------------- |
|    new |   +12 | 0.0% → 92.3% |  0 → 12 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`     |
|    new |    +1 |  0.0% → 7.7% |   0 → 1 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:582:18` |

##### `primop derivationStrict:systemd-minimal-libs-260.2` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Callee           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +13 | 0.0% → 100.0% |  0 → 13 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `primop derivationStrict:glibc-2.42-67` (`«nix-internal»/derivation-internal.nix:37:12`)

| Change | Delta |             % | Samples | Callee           | Location                                       |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------------------------- |
|    new |   +11 | 0.0% → 100.0% |  0 → 11 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `(anonymous)` (`<unknown>`)

| Change | Delta |             % |   Samples | Callee               | Location                                            |
| -----: | ----: | ------------: | --------: | -------------------- | --------------------------------------------------- |
| -23.2% |  -232 | 90.3% → 90.0% | 998 → 766 | `(anonymous)`        | `./lib/attrsets.nix:1188:85 → 1193:85`              |
| -74.3% |   -84 |  10.2% → 3.4% |  113 → 29 | `primop isString`    | `./pkgs/stdenv/generic/make-derivation.nix:1009:14` |
| -31.0% |   -18 |   5.2% → 4.7% |   58 → 40 | `primop map`         | `./lib/modules.nix:947:15`                          |
| -33.3% |   -17 |   4.6% → 4.0% |   51 → 34 | `(anonymous)`        | `./lib/modules.nix:930:25`                          |
| -29.6% |   -16 |   4.9% → 4.5% |   54 → 38 | `primop concatLists` | `./lib/modules.nix:944:11`                          |

##### `(anonymous)` (`./lib/attrsets.nix:1193:85`)

| Change | Delta |      % |     Samples | Callee                   | Location                    |
| -----: | ----: | -----: | ----------: | ------------------------ | --------------------------- |
| -21.8% |  -251 | 100.0% | 1,150 → 899 | `primop addErrorContext` | `./lib/modules.nix:1147:15` |

##### `primop addErrorContext` (`./lib/modules.nix:1147:15`)

| Change | Delta |             % |     Samples | Callee                   | Location                    |
| -----: | ----: | ------------: | ----------: | ------------------------ | --------------------------- |
| -23.2% |  -235 | 88.0% → 86.4% | 1,012 → 777 | `primop addErrorContext` | `./lib/modules.nix:1227:11` |
| -28.3% |  -145 | 44.6% → 40.9% |   513 → 368 | `primop any`             | `./lib/modules.nix:1209:14` |
| -13.6% |   -71 | 45.5% → 50.3% |   523 → 452 | `primop mapAttrs`        | `./lib/types.nix:1025:21`   |
| -14.8% |   -67 | 39.5% → 43.0% |   454 → 387 | `(anonymous)`            | `./lib/modules.nix:1136:35` |
| -16.5% |   -35 | 18.4% → 19.7% |   212 → 177 | `primop all`             | `./lib/modules.nix:1253:17` |

##### `primop getAttr` (`«nix-internal»/derivation-internal.nix:50:17`)

|  Change | Delta |            % | Samples | Callee                                                 | Location                                       |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------ | ---------------------------------------------- |
| removed |  -153 | 13.6% → 0.0% | 153 → 0 | `primop derivationStrict:nginx-1.30.2`                 | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |  -127 | 11.3% → 0.0% | 127 → 0 | `primop derivationStrict:gnome-shell-50.1`             | `«nix-internal»/derivation-internal.nix:37:12` |
|     new |  +113 | 0.0% → 12.7% | 0 → 113 | `primop derivationStrict:gnome-shell-50.2`             | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |  -102 |  9.1% → 0.0% | 102 → 0 | `primop derivationStrict:libxml2-2.15.2`               | `«nix-internal»/derivation-internal.nix:37:12` |
| removed |   -98 |  8.7% → 0.0% |  98 → 0 | `primop derivationStrict:evolution-data-server-3.60.1` | `«nix-internal»/derivation-internal.nix:37:12` |

##### `(anonymous)` (`./nixos/default.nix:21:12`)

| Change | Delta |      % |   Samples | Callee        | Location                               |
| -----: | ----: | -----: | --------: | ------------- | -------------------------------------- |
| -23.7% |  -236 | 100.0% | 994 → 758 | `primop head` | `./lib/attrsets.nix:1714:13 → 1719:13` |

##### `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`)

| Change | Delta |             % |   Samples | Callee         | Location                   |
| -----: | ----: | ------------: | --------: | -------------- | -------------------------- |
| -48.6% |  -162 | 33.5% → 22.6% | 333 → 171 | `primop map`   | `./lib/asserts.nix:195:26` |
| -11.2% |   -74 | 66.5% → 77.4% | 661 → 587 | `showWarnings` | `./lib/asserts.nix:200:7`  |

##### `primop addErrorContext` (`./lib/modules.nix:1227:11`)

| Change | Delta |      % |     Samples | Callee           | Location                    |
| -----: | ----: | -----: | ----------: | ---------------- | --------------------------- |
| -23.2% |  -236 | 100.0% | 1,018 → 782 | `primop isAttrs` | `./lib/modules.nix:1228:15` |

##### `primop isAttrs` (`./lib/modules.nix:1228:15`)

|  Change | Delta |             % |   Samples | Callee                    | Location                                                 |
| ------: | ----: | ------------: | --------: | ------------------------- | -------------------------------------------------------- |
|  -23.7% |  -236 | 97.6% → 96.9% | 994 → 758 | `checkAssertWarn`         | `./nixos/modules/system/activation/top-level.nix:78:26`  |
|  -15.4% |   -73 | 46.7% → 51.4% | 475 → 402 | `primop getAttr`          | `«nix-internal»/derivation-internal.nix:50:17`           |
|  -14.8% |   -67 | 44.6% → 49.5% | 454 → 387 | `primop concatStringsSep` | `./nixos/modules/system/activation/top-level.nix:376:22` |
|  -16.1% |   -19 | 11.6% → 12.7% |  118 → 99 | `primop elemAt`           | `./lib/lists.nix:347:43 → 350:43`                        |
| +166.7% |    +5 |   0.3% → 1.0% |     3 → 8 | `(anonymous)`             | `./lib/modules.nix:849:21`                               |

##### `primop head` (`./lib/attrsets.nix:1719:13`)

| Change | Delta |      % |   Samples | Callee        | Location    |
| -----: | ----: | -----: | --------: | ------------- | ----------- |
| -23.6% |  -235 | 100.0% | 994 → 759 | `(anonymous)` | `<unknown>` |

##### `primop filter` (`./lib/asserts.nix:195:46`)

| Change | Delta |             % |   Samples | Callee        | Location                                                |
| -----: | ----: | ------------: | --------: | ------------- | ------------------------------------------------------- |
| -49.8% |  -161 | 97.0% → 94.7% | 323 → 162 | `(anonymous)` | `./lib/asserts.nix:195:54`                              |
| -10.0% |    -1 |   3.0% → 5.3% |    10 → 9 | `(anonymous)` | `./nixos/modules/system/activation/top-level.nix:78:54` |

##### `primop map` (`./lib/asserts.nix:195:26`)

| Change | Delta |      % |   Samples | Callee          | Location                   |
| -----: | ----: | -----: | --------: | --------------- | -------------------------- |
| -48.6% |  -162 | 100.0% | 333 → 171 | `primop filter` | `./lib/asserts.nix:195:46` |

##### `(anonymous)` (`./lib/asserts.nix:195:54`)

|  Change | Delta |             % |  Samples | Callee                 | Location                                                              |
| ------: | ----: | ------------: | -------: | ---------------------- | --------------------------------------------------------------------- |
|  -64.2% |  -111 | 53.6% → 38.3% | 173 → 62 | `primop all`           | `./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:18:15` |
| removed |   -36 |  11.1% → 0.0% |   36 → 0 | `makeSearchPathOutput` | `./nixos/modules/config/nsswitch.nix:24:16`                           |
|     new |   +28 |  0.0% → 17.3% |   0 → 28 | `(anonymous)`          | `./nixos/modules/config/nsswitch.nix:24:16`                           |
|  -36.9% |   -24 | 20.1% → 25.3% |  65 → 41 | `primop getAttr`       | `«nix-internal»/derivation-internal.nix:50:17`                        |
|  -36.1% |   -13 | 11.1% → 14.2% |  36 → 23 | `primop match`         | `./nixos/modules/services/networking/ssh/sshd.nix:944:14`             |

##### `primop any` (`./lib/modules.nix:1209:14`)

| Change | Delta |             % |   Samples | Callee             | Location                    |
| -----: | ----: | ------------: | --------: | ------------------ | --------------------------- |
| -27.8% |  -131 | 84.1% → 84.6% | 471 → 340 | `(anonymous)`      | `./lib/modules.nix:1204:24` |
| -34.0% |   -35 | 18.4% → 16.9% |  103 → 68 | `(anonymous)`      | `./lib/modules.nix:1209:19` |
| -50.0% |    -3 |   1.1% → 0.7% |     6 → 3 | `primop concatMap` | `./lib/modules.nix:1434:18` |

##### `primop derivationStrict:nginx-1.30.2` (`«nix-internal»/derivation-internal.nix:37:12`)

|  Change | Delta |            % | Samples | Callee           | Location                                           |
| ------: | ----: | -----------: | ------: | ---------------- | -------------------------------------------------- |
| removed |  -101 | 66.0% → 0.0% | 101 → 0 | `(anonymous)`    | `<unknown>`                                        |
| removed |   -50 | 32.7% → 0.0% |  50 → 0 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`     |
| removed |    -2 |  1.3% → 0.0% |   2 → 0 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:582:18` |

##### `(anonymous)` (`./lib/modules.nix:1190:11`)

| Change | Delta |              % |   Samples | Callee       | Location                    |
| -----: | ----: | -------------: | --------: | ------------ | --------------------------- |
| -27.7% |  -130 | 99.8% → 100.0% | 470 → 340 | `primop map` | `./lib/modules.nix:1191:11` |

##### `(anonymous)` (`./lib/modules.nix:1204:24`)

| Change | Delta |      % |   Samples | Callee          | Location                   |
| -----: | ----: | -----: | --------: | --------------- | -------------------------- |
| -27.8% |  -131 | 100.0% | 471 → 340 | `primop length` | `./lib/modules.nix:1424:8` |

##### `primop concatMap` (`./lib/modules.nix:1189:26`)

| Change | Delta |      % |   Samples | Callee        | Location                    |
| -----: | ----: | -----: | --------: | ------------- | --------------------------- |
| -27.8% |  -131 | 100.0% | 471 → 340 | `(anonymous)` | `./lib/modules.nix:1190:11` |

##### `primop length` (`./lib/modules.nix:1424:8`)

| Change | Delta |      % |   Samples | Callee             | Location                    |
| -----: | ----: | -----: | --------: | ------------------ | --------------------------- |
| -27.8% |  -131 | 100.0% | 471 → 340 | `primop concatMap` | `./lib/modules.nix:1189:26` |

##### `primop map` (`./lib/modules.nix:1191:11`)

| Change | Delta |              % |   Samples | Callee                   | Location                    |
| -----: | ----: | -------------: | --------: | ------------------------ | --------------------------- |
| -27.5% |  -129 | 99.8% → 100.0% | 469 → 340 | `primop addErrorContext` | `./lib/modules.nix:1200:14` |

##### `primop addErrorContext` (`./lib/modules.nix:1200:14`)

| Change | Delta |              % |   Samples | Callee                | Location                    |
| -----: | ----: | -------------: | --------: | --------------------- | --------------------------- |
| -27.4% |  -128 | 99.8% → 100.0% | 468 → 340 | `dischargeProperties` | `./lib/modules.nix:1200:80` |

##### `dischargeProperties` (`./lib/modules.nix:1200:80`)

|  Change | Delta |             % |   Samples | Callee                 | Location                                                |
| ------: | ----: | ------------: | --------: | ---------------------- | ------------------------------------------------------- |
|  -51.4% |  -114 | 47.4% → 31.8% | 222 → 108 | `primop getAttr`       | `«nix-internal»/derivation-internal.nix:50:17`          |
|  -40.6% |  -114 | 60.0% → 49.1% | 281 → 167 | `primop isBool`        | `./lib/modules.nix:1380:10`                             |
|     new |   +12 |   0.0% → 3.5% |    0 → 12 | `(anonymous)`          | `./nixos/modules/system/boot/systemd/initrd.nix:706:15` |
| removed |   -11 |   2.4% → 0.0% |    11 → 0 | `makeSearchPathOutput` | `./nixos/modules/system/boot/systemd/initrd.nix:695:15` |
|  -40.0% |    -6 |   3.2% → 2.6% |    15 → 9 | `writeText`            | `./nixos/modules/security/pam.nix:1807:20`              |

##### `makeSearchPath` (`./lib/strings.nix:606:5`)

|  Change | Delta |             % | Samples | Callee                    | Location                   |
| ------: | ----: | ------------: | ------: | ------------------------- | -------------------------- |
| removed |  -114 | 100.0% → 0.0% | 114 → 0 | `primop concatStringsSep` | `./lib/strings.nix:567:20` |

##### `(anonymous)` (`./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:11:18`)

| Change | Delta |      % |  Samples | Callee        | Location                               |
| -----: | ----: | -----: | -------: | ------------- | -------------------------------------- |
| -64.5% |  -111 | 100.0% | 172 → 61 | `(anonymous)` | `./lib/attrsets.nix:1188:85 → 1193:85` |

##### `(anonymous)` (`./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:19:5`)

| Change | Delta |             % |  Samples | Callee    | Location                                                             |
| -----: | ----: | ------------: | -------: | --------- | -------------------------------------------------------------------- |
| -64.5% |  -111 | 99.4% → 98.4% | 172 → 61 | `svcUser` | `./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:20:5` |

##### `svcUser` (`./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:20:5`)

| Change | Delta |      % |  Samples | Callee        | Location                                                              |
| -----: | ----: | -----: | -------: | ------------- | --------------------------------------------------------------------- |
| -64.5% |  -111 | 100.0% | 172 → 61 | `(anonymous)` | `./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:11:18` |

##### `(anonymous)` (`./nixos/lib/systemd-unit-options.nix:489:16`)

| Change | Delta |      % |  Samples | Callee        | Location                               |
| -----: | ----: | -----: | -------: | ------------- | -------------------------------------- |
| -65.2% |  -107 | 100.0% | 164 → 57 | `(anonymous)` | `./lib/attrsets.nix:1188:85 → 1193:85` |

##### `(anonymous)` (`./lib/strings.nix:567:47`)

|  Change | Delta |            % | Samples | Callee           | Location                                       |
| ------: | ----: | -----------: | ------: | ---------------- | ---------------------------------------------- |
| removed |   -73 | 93.6% → 0.0% |  73 → 0 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17` |

##### `fold'` (`./lib/lists.nix:143:5`)

| Change | Delta |             % |   Samples | Callee          | Location                                                |
| -----: | ----: | ------------: | --------: | --------------- | ------------------------------------------------------- |
| -14.9% |   -68 | 68.7% → 65.8% | 455 → 387 | `mkDerivation`  | `./nixos/modules/system/activation/top-level.nix:58:16` |
|  -3.4% |    -7 | 31.4% → 34.2% | 208 → 201 | `primop length` | `./lib/lists.nix:140:13`                                |

##### `foldr` (`./lib/trivial.nix:1051:33`)

| Change | Delta |      % |   Samples | Callee  | Location                |
| -----: | ----: | -----: | --------: | ------- | ----------------------- |
| -11.2% |   -74 | 100.0% | 661 → 587 | `fold'` | `./lib/lists.nix:143:5` |

##### `showWarnings` (`./lib/asserts.nix:200:7`)

| Change | Delta |      % |   Samples | Callee  | Location                    |
| -----: | ----: | -----: | --------: | ------- | --------------------------- |
| -11.2% |   -74 | 100.0% | 661 → 587 | `foldr` | `./lib/trivial.nix:1051:33` |

##### `(anonymous)` (`./lib/attrsets.nix:667:53`)

|  Change | Delta |             % |   Samples | Callee        | Location                             |
| ------: | ----: | ------------: | --------: | ------------- | ------------------------------------ |
|  -13.7% |   -72 | 99.1% → 98.9% | 526 → 454 | `(anonymous)` | `./lib/attrsets.nix:662:60 → 667:60` |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `const`       | `./lib/attrsets.nix:662:60`          |

##### `(anonymous)` (`./lib/attrsets.nix:667:60`)

| Change | Delta |             % |   Samples | Callee                   | Location                             |
| -----: | ----: | ------------: | --------: | ------------------------ | ------------------------------------ |
| -13.8% |   -71 | 98.1% → 98.0% | 516 → 445 | `primop addErrorContext` | `./lib/modules.nix:1227:11`          |
| -20.0% |    -1 |   1.0% → 0.9% |     5 → 4 | `(anonymous)`            | `./lib/attrsets.nix:662:70 → 667:70` |
| -50.0% |    -1 |   0.4% → 0.2% |     2 → 1 | `attrByPath`             | `./nixos/lib/systemd-lib.nix:466:24` |
| +33.3% |    +1 |   0.6% → 0.9% |     3 → 4 | `primop any`             | `./lib/modules.nix:1209:14`          |

##### `filterAttrs` (`./lib/types.nix:1019:17`)

| Change | Delta |      % |   Samples | Callee               | Location                             |
| -----: | ----: | -----: | --------: | -------------------- | ------------------------------------ |
| -13.4% |   -70 | 100.0% | 524 → 454 | `primop removeAttrs` | `./lib/attrsets.nix:662:28 → 667:28` |

##### `(anonymous)` (`./pkgs/top-level/default.nix:217:10`)

|  Change | Delta |            % | Samples | Callee  | Location                          |
| ------: | ----: | -----------: | ------: | ------- | --------------------------------- |
| removed |   -68 | 98.6% → 0.0% |  68 → 0 | `dfold` | `./pkgs/stdenv/booter.nix:165:10` |

##### `primop derivationStrict:gnome-shell-50.1` (`«nix-internal»/derivation-internal.nix:37:12`)

|  Change | Delta |            % | Samples | Callee           | Location                                           |
| ------: | ----: | -----------: | ------: | ---------------- | -------------------------------------------------- |
| removed |  -124 | 97.6% → 0.0% | 124 → 0 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`     |
| removed |    -1 |  0.8% → 0.0% |   1 → 0 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:582:18` |
| removed |    -1 |  0.8% → 0.0% |   1 → 0 | `functor`        | `./pkgs/by-name/gn/gnome-shell/package.nix:109:6`  |
| removed |    -1 |  0.8% → 0.0% |   1 → 0 | `primop map`     | `./pkgs/stdenv/generic/make-derivation.nix:582:13` |

##### `primop concatStringsSep` (`./lib/strings.nix:567:20`)

|  Change | Delta |            % | Samples | Callee        | Location                   |
| ------: | ----: | -----------: | ------: | ------------- | -------------------------- |
| removed |   -78 | 67.8% → 0.0% |  78 → 0 | `(anonymous)` | `./lib/strings.nix:567:47` |
| removed |   -37 | 32.2% → 0.0% |  37 → 0 | `primop map`  | `./lib/strings.nix:567:42` |

##### `primop isBool` (`./lib/modules.nix:1380:10`)

|  Change | Delta |             % |   Samples | Callee        | Location                                                              |
| ------: | ----: | ------------: | --------: | ------------- | --------------------------------------------------------------------- |
|  -65.2% |  -107 | 58.4% → 33.7% |  164 → 57 | `(anonymous)` | `./nixos/lib/systemd-unit-options.nix:489:16`                         |
| removed |    -3 |   1.1% → 0.0% |     3 → 0 | `(anonymous)` | `./nixos/modules/services/monitoring/prometheus/exporters.nix:589:16` |
| removed |    -3 |   1.1% → 0.0% |     3 → 0 | `(anonymous)` | `./nixos/modules/system/etc/etc.nix:225:36`                           |
|   -2.9% |    -3 | 36.7% → 59.2% | 103 → 100 | `(anonymous)` | `./nixos/lib/systemd-unit-options.nix:497:16`                         |
|     new |    +2 |   0.0% → 1.2% |     0 → 2 | `(anonymous)` | `./nixos/modules/services/monitoring/prometheus/exporters.nix:590:16` |

##### `primop all` (`./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:18:15`)

| Change | Delta |      % |  Samples | Callee        | Location                                                             |
| -----: | ----: | -----: | -------: | ------------- | -------------------------------------------------------------------- |
| -64.2% |  -111 | 100.0% | 173 → 62 | `(anonymous)` | `./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:19:5` |

##### `primop derivationStrict:libxml2-2.15.2` (`«nix-internal»/derivation-internal.nix:37:12`)

|  Change | Delta |            % | Samples | Callee           | Location                                                |
| ------: | ----: | -----------: | ------: | ---------------- | ------------------------------------------------------- |
| removed |   -81 | 79.4% → 0.0% |  81 → 0 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`          |
| removed |   -18 | 17.6% → 0.0% |  18 → 0 | `(anonymous)`    | `./pkgs/stdenv/linux/default.nix:718:17`                |
| removed |    -1 |  1.0% → 0.0% |   1 → 0 | `(anonymous)`    | `./pkgs/stdenv/generic/make-derivation.nix:563:18`      |
| removed |    -1 |  1.0% → 0.0% |   1 → 0 | `optionalString` | `./pkgs/development/libraries/libxml2/common.nix:127:5` |
| removed |    -1 |  1.0% → 0.0% |   1 → 0 | `primop import`  | `./pkgs/stdenv/generic/make-derivation.nix:199:12`      |

##### `primop derivationStrict:evolution-data-server-3.60.1` (`«nix-internal»/derivation-internal.nix:37:12`)

|  Change | Delta |            % | Samples | Callee           | Location                                           |
| ------: | ----: | -----------: | ------: | ---------------- | -------------------------------------------------- |
| removed |   -97 | 99.0% → 0.0% |  97 → 0 | `primop getAttr` | `«nix-internal»/derivation-internal.nix:50:17`     |
| removed |    -1 |  1.0% → 0.0% |   1 → 0 | `makeCMakeFlags` | `./pkgs/stdenv/generic/make-derivation.nix:970:24` |

##### `primop genList` (`./lib/lists.nix:1127:5`)

|  Change | Delta |             % | Samples | Callee          | Location                  |
| ------: | ----: | ------------: | ------: | --------------- | ------------------------- |
| removed |   -84 | 100.0% → 0.0% |  84 → 0 | `primop length` | `./lib/lists.nix:1125:11` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

| Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| -----: | ----: | ----------: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    new |   +27 | 0.0% → 2.8% |  0 → 27 | `applyModuleArgs` (`./lib/modules.nix:705:56`) ← `applyModuleArgsIfFunction` (450:13) ← `unifyModuleSyntax` (449:11) ← `loadModule` (536:37) ← `(anonymous)` (536:24) ← `primop concatLists` (527:24) ← `primop concatMap` (495:26) ← `primop elem` (497:27) ← `isDisabled` (568:39) ← `(anonymous)` (568:31) ← `primop filter` (571:22) ← `primop genericClosure` (570:36) ← `primop map` (570:9) ← `filterModules` (591:17) ← `primop length` (`./lib/lists.nix:1129:19`) ← `primop sub` (1129:29) ← `primop genList` (1131:5) ← `reverseList` (`./lib/modules.nix:275:37`) ← `primop map` (790:9) ← `primop zipAttrsWith` (789:21) ← `primop mapAttrs` (873:23) ← `primop mapAttrs` (925:24) ← `recurse` (`./lib/attrsets.nix:1196:5`) ← `mapAttrsRecursiveCond` (`./lib/modules.nix:283:28`) ← `primop seq` (402:18)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|    new |    +6 | 0.0% → 0.6% |   0 → 6 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:631:18`) ← `primop derivationStrict:pandoc-3.7.0.2` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:pandoc-cli-3.7.0.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:nuspell-5.1.7` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:enchant-2.6.9` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:webkitgtk-2.52.4+abi=6.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:evolution-data-server-3.60.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-shell-50.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| +26.1% |    +6 | 1.8% → 3.0% | 23 → 29 | `mergeEqualOption` (`./lib/modules.nix:1254:11`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/etc/etc.nix:61:16`) ← `primop toString` (`./lib/strings.nix:1220:16`) ← `primop match` (1222:8) ← `escapeShellArg` (1218:5) ← `primop concatStringsSep` (262:5) ← `concatMapStringsSep` (`./nixos/modules/system/etc/etc.nix:58:11`) ← `(anonymous)` (57:11) ← `primop concatStringsSep` (`./lib/strings.nix:262:5`) ← `concatMapStringsSep` (`./nixos/modules/system/etc/etc.nix:56:11`) ← `primop derivationStrict:etc` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:nixos-system-profiler-26.11pre-git` (37:12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|    new |    +4 | 0.0% → 0.4% |   0 → 4 | `(anonymous)` ← `primop toString` (`./nixos/lib/systemd-lib.nix:463:11`) ← `primop derivationStrict:initrd-units` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop toString` (`./lib/types.nix:695:41`) ← `primop substring` (695:26) ← `check` (`./lib/modules.nix:1253:27`) ← `(anonymous)` (1253:22) ← `primop all` (1253:17) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./lib/modules.nix:849:21`) ← `primop isAttrs` (1228:15) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop toJSON` (`./pkgs/build-support/kernel/make-initrd-ng.nix:80:18`) ← `primop derivationStrict:initrd-linux-6.18.37` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `optionalString` (`./nixos/modules/system/boot/kernel.nix:411:13`) ← `dischargeProperties` (`./lib/modules.nix:1381:31`) ← `dischargeProperties` (1200:80) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:43:7`) ← `primop derivationStrict:nixos-system-profiler-26.11pre-git` (`«nix-internal»/derivation-internal.nix:37:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| +33.3% |    +4 | 0.9% → 1.6% | 12 → 16 | `mkCrate` (`./pkgs/build-support/rust/import-cargo-lock.nix:156:5`) ← `primop toString` (318:28) ← `primop derivationStrict:cargo-vendor-dir` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:prefetch-npm-deps-0.1.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:npm-config-hook` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:furo-web-2025.12.19` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:python3.13-furo-2025.12.19` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:python3.13-pyproject-api-1.10.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:python3.13-tox-4.34.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:python3.13-jaraco-envs-2.6.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:python3.13-distutils-80.10.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:scons-4.10.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:roc-toolkit-0.4.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:pipewire-1.6.5` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:openal-soft-1.24.3` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gst-plugins-bad-1.26.11` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gtk4-4.22.4` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:ibus-1.5.33` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:ibus-with-plugins-1.5.33` (37:12) ← `primop getAttr` (50:17) ← `primop toString` (`./lib/types.nix:695:41`) ← `primop substring` (695:26) ← `check` (1220:31) ← `check` (`./lib/modules.nix:1253:27`) ← `(anonymous)` (1253:22) ← `primop all` (1253:17) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/i18n/input-method/default.nix:106:7`) ← `primop elemAt` (`./lib/lists.nix:350:43`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/types.nix:724:29`) ← `primop filter` (724:21) ← `primop map` (743:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/config/system-path.nix:209:15`) ← `primop map` (`./pkgs/build-support/buildenv/default.nix:113:25`) ← `primop derivationStrict:system-path` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`) |
|    new |    +3 | 0.0% → 0.3% |   0 → 3 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:xvfb-21.1.23` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:libxkbcommon-1.13.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gtk+3-3.24.52` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:qtbase-6.11.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:qt5compat-6.11.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:v4l-utils-1.32.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:libdisplay-info-0.3.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:mesa-26.1.3` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:graphics-drivers` (37:12) ← `primop getAttr` (50:17) ← `primop toString` (`./nixos/modules/hardware/graphics.nix:134:44`) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/boot/systemd/tmpfiles.nix:218:73`) ← `primop match` (218:29) ← `optional` (218:15) ← `(anonymous)` ← `primop isList` (`./lib/lists.nix:448:19`) ← `flatten` (448:13) ← `primop concatMap` (448:33) ← `flatten` (448:13) ← `primop concatMap` (448:33) ← `flatten` (448:13) ← `primop concatMap` (448:33) ← `flatten` (`./nixos/modules/system/boot/systemd/tmpfiles.nix:211:11`) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:78:72`) ← `primop length` (`./lib/lists.nix:140:13`) ← `fold'` (143:5) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|    new |    +3 | 0.0% → 0.3% |   0 → 3 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:631:18`) ← `primop derivationStrict:quickcheck-instances-0.3.33` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:aeson-2.2.4.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:ShellCheck-0.11.0` (37:12) ← `primop getAttr` (50:17) ← `getExe'` (`./lib/meta.nix:528:5`) ← `getExe` (`./pkgs/build-support/trivial-builders/default.nix:330:15`) ← `optionalString` (327:31) ← `primop derivationStrict:unit-script-wpa_supplicant-start` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `getExe'` (`./lib/meta.nix:528:5`) ← `getExe` (`./nixos/lib/systemd-lib.nix:587:5`) ← `makeJobScript` (`./nixos/lib/systemd-unit-options.nix:498:24`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/boot/systemd.nix:551:20`) ← `optional` (556:14) ← `primop concatLists` (555:11) ← `(anonymous)` ← `primop concatLists` (`./nixos/modules/system/boot/systemd.nix:547:7`) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:78:72`) ← `primop length` (`./lib/lists.nix:140:13`) ← `fold'` (143:5) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|    new |    +3 | 0.0% → 0.3% |   0 → 3 | `mkCrate` (`./pkgs/build-support/rust/import-cargo-lock.nix:156:5`) ← `primop toString` (318:28) ← `primop derivationStrict:cargo-vendor-dir` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:nixos-init-0.1.0` (37:12) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./lib/strings.nix:612:5`) ← `(anonymous)` (`./nixos/modules/system/boot/systemd/initrd.nix:706:15`) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/lib/systemd-unit-options.nix:497:16`) ← `primop isBool` (`./lib/modules.nix:1380:10`) ← `dischargeProperties` (1200:80) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/boot/systemd/initrd.nix:125:30`) ← `(anonymous)` ← `primop concatLists` (`./nixos/modules/system/boot/systemd/initrd.nix:124:16`) ← `dischargeProperties` (`./lib/modules.nix:1381:31`) ← `dischargeProperties` (1200:80) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/boot/systemd/tmpfiles.nix:199:35`) ← `primop map` (199:11) ← `primop filter` (198:17) ← `primop length` (202:21) ← `primop lessThan` (202:38) ← `optional` (202:7) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:78:72`) ← `primop length` (`./lib/lists.nix:140:13`) ← `fold'` (143:5) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)` (`./pkgs/build-support/buildenv/default.nix:113:30`) ← `primop derivationStrict:asciidoctor-2.0.26` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `(anonymous)` (`./pkgs/development/ruby-modules/bundler-app/default.nix:80:28`) ← `primop concatStringsSep` (`./lib/strings.nix:124:31`) ← `concatMapStrings` (`./pkgs/development/ruby-modules/bundler-app/default.nix:80:6`) ← `primop derivationStrict:asciidoctor-2.0.26` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:libndctl-83` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:libblockdev-3.5.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:udisks-2.11.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gvfs-1.60.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-online-accounts-3.58.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:evolution-data-server-3.60.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-shell-50.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)` (`./pkgs/development/ruby-modules/bundled-common/functions.nix:152:24`) ← `primop derivationStrict:ruby3.4-asciidoctor-pdf-2.3.24` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:asciidoctor-2.0.26` (37:12) ← `primop getAttr` (50:17) ← `(anonymous)` (`./pkgs/development/ruby-modules/bundler-app/default.nix:80:28`) ← `primop concatStringsSep` (`./lib/strings.nix:124:31`) ← `concatMapStrings` (`./pkgs/development/ruby-modules/bundler-app/default.nix:80:6`) ← `primop derivationStrict:asciidoctor-2.0.26` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:libndctl-83` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:libblockdev-3.5.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:udisks-2.11.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gvfs-1.60.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-online-accounts-3.58.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:evolution-data-server-3.60.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-shell-50.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:563:18`) ← `primop derivationStrict:python3.13-anyio-4.13.0` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:python3.13-pytest-subprocess-1.5.4` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:python3.13-xonsh-0.23.7` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:xonsh-0.23.7` (37:12) ← `primop getAttr` (50:17) ← `(anonymous)` (`./lib/asserts.nix:195:54`) ← `primop filter` (195:46) ← `primop map` (195:26) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:563:18`) ← `primop derivationStrict:tpm2-tss-4.1.3` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:systemd-260.2` (37:12) ← `primop getAttr` (50:17) ← `primop toString` (`./lib/types.nix:695:41`) ← `primop substring` (695:26) ← `check` (`./lib/modules.nix:1253:27`) ← `(anonymous)` (1253:22) ← `primop all` (1253:17) ← `(anonymous)` (`./lib/strings.nix:613:27`) ← `(anonymous)` (613:18) ← `primop concatMap` (613:7) ← `primop concatStringsSep` (612:5) ← `(anonymous)` (`./nixos/modules/config/nsswitch.nix:24:16`) ← `(anonymous)` (`./lib/asserts.nix:195:54`) ← `primop filter` (195:46) ← `primop map` (195:26) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:ffmpeg-headless-8.1.1` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:pipewire-1.6.5` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:openal-soft-1.24.3` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gst-plugins-bad-1.26.11` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gtk4-4.22.4` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:ibus-1.5.33` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:ibus-with-plugins-1.5.33` (37:12) ← `primop getAttr` (50:17) ← `primop toString` (`./lib/types.nix:695:41`) ← `primop substring` (695:26) ← `check` (1220:31) ← `check` (`./lib/modules.nix:1253:27`) ← `(anonymous)` (1253:22) ← `primop all` (1253:17) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/i18n/input-method/default.nix:106:7`) ← `primop elemAt` (`./lib/lists.nix:350:43`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/types.nix:724:29`) ← `primop filter` (724:21) ← `primop map` (743:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/config/system-path.nix:209:15`) ← `primop map` (`./pkgs/build-support/buildenv/default.nix:113:25`) ← `primop derivationStrict:system-path` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:gnome-control-center-50.2` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:gnome-settings-daemon-50.1` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:mutter-50.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-shell-50.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:gnome-shell-50.2` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:gst-plugins-good-1.26.11` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-clocks-50.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-shell-50.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:libblockdev-3.5.0` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:udisks-2.11.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gvfs-1.60.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-online-accounts-3.58.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:evolution-data-server-3.60.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-shell-50.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:localsearch-3.11.1` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-control-center-50.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|    new |    +2 | 0.0% → 0.2% |   0 → 2 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:mutter-50.2` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-shell-50.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed |   -55 | 4.3% → 0.0% |  55 → 0 | `applyModuleArgs` (`./lib/modules.nix:705:56`) ← `applyModuleArgsIfFunction` (450:13) ← `unifyModuleSyntax` (449:11) ← `loadModule` (536:37) ← `(anonymous)` (536:24) ← `primop concatLists` (527:24) ← `primop concatMap` (495:26) ← `primop elem` (497:27) ← `isDisabled` (568:39) ← `(anonymous)` (568:31) ← `primop filter` (571:22) ← `primop genericClosure` (570:36) ← `primop map` (570:9) ← `filterModules` (591:17) ← `primop length` (`./lib/lists.nix:1125:11`) ← `primop genList` (1127:5) ← `reverseList` (`./lib/modules.nix:275:37`) ← `primop map` (790:9) ← `primop zipAttrsWith` (789:21) ← `primop mapAttrs` (873:23) ← `primop mapAttrs` (925:24) ← `recurse` (`./lib/attrsets.nix:1191:5`) ← `mapAttrsRecursiveCond` (`./lib/modules.nix:283:28`) ← `primop seq` (402:18)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |   -19 | 1.5% → 0.0% |  19 → 0 | `primop mapAttrs` (`./pkgs/os-specific/linux/minimal-bootstrap/utils.nix:42:19`) ← `primop derivationStrict:minimal-bootstrap-test-builder` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:minimal-bootstrap-test` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:stdenv-linux` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:glibc-iconv-2.42` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:pkg-config-0.29.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:pkg-config-wrapper-0.29.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:libxml2-2.15.2` (37:12) ← `primop getAttr` (50:17) ← `primop toString` (`./pkgs/servers/http/nginx/generic.nix:180:26`) ← `primop isString` (`./pkgs/stdenv/generic/make-derivation.nix:1009:14`) ← `(anonymous)` ← `primop derivationStrict:nginx-1.30.2` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/lib/systemd-unit-options.nix:489:16`) ← `primop isBool` (`./lib/modules.nix:1380:10`) ← `dischargeProperties` (1200:80) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:11:18`) ← `svcUser` (20:5) ← `(anonymous)` (19:5) ← `primop all` (18:15) ← `(anonymous)` (`./lib/asserts.nix:195:54`) ← `primop filter` (195:46) ← `primop map` (195:26) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1714:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -50.0% |    -9 | 1.4% → 0.9% |  18 → 9 | `filter` (`./nixos/modules/misc/documentation.nix:126:13`) ← `primop path` (122:27) ← `primop derivationStrict:lazy-options.json` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:options.json` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:nixos-configuration-reference-manpage` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |    -9 | 0.7% → 0.0% |   9 → 0 | `getOutput` (`./pkgs/stdenv/linux/default.nix:773:16`) ← `primop derivationStrict:stdenv-linux` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:glibc-iconv-2.42` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:pkg-config-0.29.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:pkg-config-wrapper-0.29.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:libxml2-2.15.2` (37:12) ← `primop getAttr` (50:17) ← `primop toString` (`./pkgs/servers/http/nginx/generic.nix:180:26`) ← `primop isString` (`./pkgs/stdenv/generic/make-derivation.nix:1009:14`) ← `(anonymous)` ← `primop derivationStrict:nginx-1.30.2` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/lib/systemd-unit-options.nix:489:16`) ← `primop isBool` (`./lib/modules.nix:1380:10`) ← `dischargeProperties` (1200:80) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:11:18`) ← `svcUser` (20:5) ← `(anonymous)` (19:5) ← `primop all` (18:15) ← `(anonymous)` (`./lib/asserts.nix:195:54`) ← `primop filter` (195:46) ← `primop map` (195:26) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1714:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |    -7 | 0.6% → 0.0% |   7 → 0 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:631:18`) ← `primop derivationStrict:pandoc-3.7.0.2` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:pandoc-cli-3.7.0.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:nuspell-5.1.7` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:enchant-2.6.9` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:webkitgtk-2.52.4+abi=6.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:evolution-data-server-3.60.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-shell-50.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:662:60`) ← `(anonymous)` (662:53) ← `primop filter` (662:45) ← `primop removeAttrs` (662:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:662:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:662:60`) ← `(anonymous)` (662:53) ← `primop filter` (662:45) ← `primop removeAttrs` (662:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1714:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -83.3% |    -5 | 0.5% → 0.1% |   6 → 1 | `(anonymous)` (`./nixos/doc/manual/default.nix:112:55`) ← `primop concatStringsSep` (`./lib/strings.nix:262:5`) ← `concatMapStringsSep` (`./nixos/doc/manual/default.nix:112:29`) ← `primop toString` (`./lib/strings.nix:1220:16`) ← `primop match` (1222:8) ← `escapeShellArg` (`./nixos/doc/manual/default.nix:112:13`) ← `primop derivationStrict:nixos-manual-html` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:667:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |    -5 | 0.4% → 0.0% |   5 → 0 | `applyModuleArgs` (`./lib/modules.nix:705:56`) ← `applyModuleArgsIfFunction` (450:13) ← `unifyModuleSyntax` (449:11) ← `loadModule` (536:37) ← `(anonymous)` (536:24) ← `primop concatLists` (527:24) ← `primop concatLists` (527:24) ← `primop concatMap` (495:26) ← `primop elem` (497:27) ← `isDisabled` (568:39) ← `(anonymous)` (568:31) ← `primop filter` (571:22) ← `primop genericClosure` (570:36) ← `primop map` (570:9) ← `filterModules` (591:17) ← `primop length` (`./lib/lists.nix:1125:11`) ← `primop genList` (1127:5) ← `reverseList` (`./lib/modules.nix:275:37`) ← `primop map` (790:9) ← `primop zipAttrsWith` (789:21) ← `primop mapAttrs` (873:23) ← `primop mapAttrs` (925:24) ← `recurse` (`./lib/attrsets.nix:1191:5`) ← `mapAttrsRecursiveCond` (`./lib/modules.nix:283:28`) ← `primop seq` (402:18)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -80.0% |    -4 | 0.4% → 0.1% |   5 → 1 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:aeson-2.2.4.1` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:ShellCheck-0.11.0` (37:12) ← `primop getAttr` (50:17) ← `getExe'` (`./lib/meta.nix:528:5`) ← `getExe` (`./pkgs/build-support/trivial-builders/default.nix:330:15`) ← `optionalString` (327:31) ← `primop derivationStrict:unit-script-wpa_supplicant-start` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `getExe'` (`./lib/meta.nix:528:5`) ← `getExe` (`./nixos/lib/systemd-lib.nix:587:5`) ← `makeJobScript` (`./nixos/lib/systemd-unit-options.nix:498:24`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:667:60`) ← `(anonymous)` (667:53) ← `primop filter` (667:45) ← `primop removeAttrs` (667:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/boot/systemd.nix:551:20`) ← `optional` (556:14) ← `primop concatLists` (555:11) ← `(anonymous)` ← `primop concatLists` (`./nixos/modules/system/boot/systemd.nix:547:7`) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:78:72`) ← `primop length` (`./lib/lists.nix:140:13`) ← `fold'` (143:5) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1193:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1719:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:ffmpeg-headless-8.1` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:pipewire-1.6.5` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:openal-soft-1.24.3` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gst-plugins-bad-1.26.11` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gtk4-4.22.4` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:ibus-1.5.33` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:ibus-with-plugins-1.5.33` (37:12) ← `primop getAttr` (50:17) ← `primop toString` (`./lib/types.nix:695:41`) ← `primop substring` (695:26) ← `check` (1220:31) ← `check` (`./lib/modules.nix:1253:27`) ← `(anonymous)` (1253:22) ← `primop all` (1253:17) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/i18n/input-method/default.nix:106:7`) ← `primop elemAt` (`./lib/lists.nix:347:43`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/types.nix:724:29`) ← `primop filter` (724:21) ← `primop map` (743:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/config/system-path.nix:209:15`) ← `primop map` (`./pkgs/build-support/buildenv/default.nix:113:25`) ← `primop derivationStrict:system-path` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:662:60`) ← `(anonymous)` (662:53) ← `primop filter` (662:45) ← `primop removeAttrs` (662:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:662:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:662:60`) ← `(anonymous)` (662:53) ← `primop filter` (662:45) ← `primop removeAttrs` (662:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1714:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`) |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:gcc-15.2.0` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:bootstrap-stage4-gcc-wrapper-15.2.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:bash-5.3p9` (37:12) ← `primop getAttr` (50:17) ← `getOutput` (`./pkgs/build-support/cc-wrapper/default.nix:984:13`) ← `primop isString` (`./pkgs/stdenv/generic/make-derivation.nix:1009:14`) ← `(anonymous)` (`./pkgs/stdenv/linux/default.nix:718:17`) ← `primop derivationStrict:libxml2-2.15.2` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop toString` (`./pkgs/servers/http/nginx/generic.nix:180:26`) ← `primop isString` (`./pkgs/stdenv/generic/make-derivation.nix:1009:14`) ← `(anonymous)` ← `primop derivationStrict:nginx-1.30.2` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/lib/systemd-unit-options.nix:489:16`) ← `primop isBool` (`./lib/modules.nix:1380:10`) ← `dischargeProperties` (1200:80) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:11:18`) ← `svcUser` (20:5) ← `(anonymous)` (19:5) ← `primop all` (18:15) ← `(anonymous)` (`./lib/asserts.nix:195:54`) ← `primop filter` (195:46) ← `primop map` (195:26) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1714:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:mutter-50.1` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-shell-50.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:662:60`) ← `(anonymous)` (662:53) ← `primop filter` (662:45) ← `primop removeAttrs` (662:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:662:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:662:60`) ← `(anonymous)` (662:53) ← `primop filter` (662:45) ← `primop removeAttrs` (662:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1714:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:systemd-260.1` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop toString` (`./lib/types.nix:695:41`) ← `primop substring` (695:26) ← `check` (`./lib/modules.nix:1253:27`) ← `(anonymous)` (1253:22) ← `primop all` (1253:17) ← `(anonymous)` (`./lib/attrsets.nix:1926:9`) ← `getOutput` (`./lib/strings.nix:567:86`) ← `(anonymous)` (567:83) ← `primop filter` (567:75) ← `primop map` (567:42) ← `primop concatStringsSep` (567:20) ← `makeSearchPath` (606:5) ← `makeSearchPathOutput` (`./nixos/modules/config/nsswitch.nix:24:16`) ← `(anonymous)` (`./lib/asserts.nix:195:54`) ← `primop filter` (195:46) ← `primop map` (195:26) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1714:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:631:18`) ← `primop derivationStrict:pandoc-lua-engine-0.4.3` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:pandoc-cli-3.7.0.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:nuspell-5.1.7` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:enchant-2.6.9` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:webkitgtk-2.52.4+abi=6.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:evolution-data-server-3.60.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-shell-50.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:662:60`) ← `(anonymous)` (662:53) ← `primop filter` (662:45) ← `primop removeAttrs` (662:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:662:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:662:60`) ← `(anonymous)` (662:53) ← `primop filter` (662:45) ← `primop removeAttrs` (662:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1714:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -4 | 0.3% → 0.0% |   4 → 0 | `mkCrate` (`./pkgs/build-support/rust/import-cargo-lock.nix:156:5`) ← `primop toString` (318:28) ← `primop derivationStrict:cargo-vendor-dir` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:nixos-init-0.1.0` (37:12) ← `primop getAttr` (50:17) ← `(anonymous)` (`./lib/strings.nix:567:47`) ← `primop concatStringsSep` (567:20) ← `makeSearchPath` (606:5) ← `makeSearchPathOutput` (`./nixos/modules/system/boot/systemd/initrd.nix:695:15`) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/lib/systemd-unit-options.nix:497:16`) ← `primop isBool` (`./lib/modules.nix:1380:10`) ← `dischargeProperties` (1200:80) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/system/boot/systemd/initrd.nix:125:30`) ← `(anonymous)` ← `primop concatLists` (`./nixos/modules/system/boot/systemd/initrd.nix:124:16`) ← `dischargeProperties` (`./lib/modules.nix:1381:31`) ← `dischargeProperties` (1200:80) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/system/boot/systemd/tmpfiles.nix:199:35`) ← `primop map` (199:11) ← `primop filter` (198:17) ← `primop length` (202:21) ← `primop lessThan` (202:38) ← `optional` (202:7) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:78:72`) ← `primop length` (`./lib/lists.nix:140:13`) ← `fold'` (143:5) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1714:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `(anonymous)` (`./lib/lists.nix:1901:20`) ← `primop foldl'` (`./pkgs/development/interpreters/python/python-packages-base.nix:140:5`) ← `requiredPythonModules` (163:11) ← `primop addErrorContext` (162:33) ← `primop concatLists` (141:32) ← `primop foldl'` (140:5) ← `requiredPythonModules` (`./pkgs/development/interpreters/python/wrapper.nix:26:15`) ← `primop map` (`./pkgs/build-support/buildenv/default.nix:113:25`) ← `primop derivationStrict:python3-3.13.13-env` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:fish-4.7.1` (37:12) ← `primop getAttr` (50:17) ← `(anonymous)` (`./lib/asserts.nix:195:54`) ← `primop filter` (195:46) ← `primop map` (195:26) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1714:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `(anonymous)` (`./pkgs/development/interpreters/python/cpython/default.nix:479:43`) ← `primop concatStringsSep` (479:16) ← `primop isString` (`./pkgs/stdenv/generic/make-derivation.nix:1009:14`) ← `(anonymous)` ← `primop derivationStrict:python3-3.13.13` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:ninja-1.13.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gtest-1.17.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:zlib-ng-2.3.3` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:nginx-1.30.2` (37:12) ← `primop getAttr` (50:17) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/lib/systemd-unit-options.nix:489:16`) ← `primop isBool` (`./lib/modules.nix:1380:10`) ← `dischargeProperties` (1200:80) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:11:18`) ← `svcUser` (20:5) ← `(anonymous)` (19:5) ← `primop all` (18:15) ← `(anonymous)` (`./lib/asserts.nix:195:54`) ← `primop filter` (195:46) ← `primop map` (195:26) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1714:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:563:18`) ← `primop derivationStrict:asciidoc-10.2.1` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:ninja-1.13.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:gtest-1.17.0` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:zlib-ng-2.3.3` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:nginx-1.30.2` (37:12) ← `primop getAttr` (50:17) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/lib/systemd-unit-options.nix:489:16`) ← `primop isBool` (`./lib/modules.nix:1380:10`) ← `dischargeProperties` (1200:80) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/security/acme/mk-cert-ownership-assertion.nix:11:18`) ← `svcUser` (20:5) ← `(anonymous)` (19:5) ← `primop all` (18:15) ← `(anonymous)` (`./lib/asserts.nix:195:54`) ← `primop filter` (195:46) ← `primop map` (195:26) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1714:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:582:18`) ← `primop derivationStrict:localsearch-3.11.1` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:gnome-control-center-50.1` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:system-path` (37:12) ← `primop getAttr` (50:17) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:662:60`) ← `(anonymous)` (662:53) ← `primop filter` (662:45) ← `primop removeAttrs` (662:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop removeAttrs` (`./lib/attrsets.nix:662:28`) ← `filterAttrs` (`./nixos/modules/config/shells-environment.nix:94:11`) ← `primop mapAttrs` (93:9) ← `(anonymous)` (`./lib/modules.nix:1136:35`) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/services/x11/xserver.nix:968:13`) ← `optionalString` (967:13) ← `primop derivationStrict:xkb-validated` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop concatStringsSep` (`./nixos/modules/system/activation/top-level.nix:376:22`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `(anonymous)` (`./lib/attrsets.nix:662:60`) ← `(anonymous)` (662:53) ← `primop filter` (662:45) ← `primop removeAttrs` (662:28) ← `filterAttrs` (`./lib/types.nix:1019:17`) ← `primop mapAttrs` (1025:21) ← `primop addErrorContext` (`./lib/modules.nix:1147:15`) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/system/activation/top-level.nix:71:8`) ← `primop isFunction` (`./lib/trivial.nix:1131:8`) ← `(anonymous)` (1211:22) ← `toFunction` (`./pkgs/stdenv/generic/make-derivation.nix:225:55`) ← `mkDerivationSimple` (308:22) ← `makeDerivationExtensible` (225:29) ← `mkDerivation` (`./nixos/modules/system/activation/top-level.nix:58:16`) ← `fold'` (`./lib/lists.nix:143:5`) ← `foldr` (`./lib/trivial.nix:1051:33`) ← `showWarnings` (`./lib/asserts.nix:200:7`) ← `checkAssertWarn` (`./nixos/modules/system/activation/top-level.nix:78:26`) ← `primop isAttrs` (`./lib/modules.nix:1228:15`) ← `primop addErrorContext` (1227:11) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` ← `primop head` (`./lib/attrsets.nix:1714:13`) ← `(anonymous)` (`./nixos/default.nix:21:12`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `(anonymous)` (`./pkgs/stdenv/generic/make-derivation.nix:631:18`) ← `primop derivationStrict:python3.13-afdko-4.0.2` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:nototools-0.3.2` (37:12) ← `primop getAttr` (50:17) ← `primop derivationStrict:noto-fonts-color-emoji-2.051` (37:12) ← `primop getAttr` (50:17) ← `primop toString` (`./lib/types.nix:695:41`) ← `primop substring` (695:26) ← `check` (`./lib/modules.nix:1253:27`) ← `(anonymous)` (1253:22) ← `primop all` (1253:17) ← `(anonymous)` (`./nixos/modules/config/fonts/fontconfig.nix:60:57`) ← `(anonymous)` (60:43) ← `primop concatStringsSep` (60:11) ← `primop isString` (`./lib/strings.nix:2645:21`) ← `isStringLike` (2625:8) ← `(anonymous)` (`./pkgs/build-support/trivial-builders/default.nix:190:7`) ← `writeText` (`./nixos/modules/config/fonts/fontconfig.nix:55:5`) ← `makeCacheConf` (37:15) ← `primop derivationStrict:fontconfig-conf` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop toString` (`./lib/types.nix:695:41`) ← `primop substring` (695:26) ← `check` (`./lib/modules.nix:1253:27`) ← `(anonymous)` (1253:22) ← `primop all` (1253:17) ← `(anonymous)` (`./pkgs/build-support/buildenv/default.nix:121:19`) ← `primop derivationStrict:fontconfig-etc` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/system/etc/etc.nix:61:16`) ← `primop toString` (`./lib/strings.nix:1203:16`) ← `primop match` (1205:8) ← `escapeShellArg` (1201:5) ← `primop concatStringsSep` (263:5) ← `concatMapStringsSep` (`./nixos/modules/system/etc/etc.nix:58:11`) ← `(anonymous)` (57:11) ← `primop concatStringsSep` (`./lib/strings.nix:263:5`) ← `concatMapStringsSep` (`./nixos/modules/system/etc/etc.nix:56:11`) ← `primop derivationStrict:etc` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:nixos-system-profiler-26.11pre-git` (37:12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |    -3 | 0.2% → 0.0% |   3 → 0 | `mergeEqualOption` (`./lib/modules.nix:1254:11`) ← `(anonymous)` (`./nixos/modules/config/fonts/fontconfig.nix:60:57`) ← `(anonymous)` (60:43) ← `primop concatStringsSep` (60:11) ← `primop isString` (`./lib/strings.nix:2645:21`) ← `isStringLike` (2625:8) ← `(anonymous)` (`./pkgs/build-support/trivial-builders/default.nix:190:7`) ← `writeText` (`./nixos/modules/config/fonts/fontconfig.nix:55:5`) ← `makeCacheConf` (37:15) ← `primop derivationStrict:fontconfig-conf` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop toString` (`./lib/types.nix:695:41`) ← `primop substring` (695:26) ← `check` (`./lib/modules.nix:1253:27`) ← `(anonymous)` (1253:22) ← `primop all` (1253:17) ← `(anonymous)` (`./pkgs/build-support/buildenv/default.nix:121:19`) ← `primop derivationStrict:fontconfig-etc` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `dischargeProperties` (`./lib/modules.nix:1200:80`) ← `primop addErrorContext` (1200:14) ← `primop map` (1191:11) ← `(anonymous)` (1190:11) ← `primop concatMap` (1189:26) ← `primop length` (1424:8) ← `(anonymous)` (1204:24) ← `primop any` (1209:14) ← `primop addErrorContext` (1147:15) ← `(anonymous)` (`./lib/attrsets.nix:1188:85`) ← `(anonymous)` (`./nixos/modules/system/etc/etc.nix:61:16`) ← `primop toString` (`./lib/strings.nix:1203:16`) ← `primop match` (1205:8) ← `escapeShellArg` (1201:5) ← `primop concatStringsSep` (263:5) ← `concatMapStringsSep` (`./nixos/modules/system/etc/etc.nix:58:11`) ← `(anonymous)` (57:11) ← `primop concatStringsSep` (`./lib/strings.nix:263:5`) ← `concatMapStringsSep` (`./nixos/modules/system/etc/etc.nix:56:11`) ← `primop derivationStrict:etc` (`«nix-internal»/derivation-internal.nix:37:12`) ← `primop getAttr` (50:17) ← `primop derivationStrict:nixos-system-profiler-26.11pre-git` (37:12)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
