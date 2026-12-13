# Sampling profile diff

Collected 3,922 → 3,698 samples (-224 samples, -5.7%).

| Category    | Change | Delta |     % |       Samples |
| ----------- | -----: | ----: | ----: | ------------: |
| Ours        |  -5.8% |  -225 | 99.6% | 3,907 → 3,682 |
| Third-party |  +6.7% |    +1 |  0.4% |       15 → 16 |

Paths starting with `./` or `../` are relative to `/private/tmp/profiler-md-php-workload/`.

Call stacks missing their outermost callers account for 23.0% → 22.5% of the samples collected.

`…` stands for omitted frames. `truncated` stands for missing outermost callers.

## Call tree

Call paths to the hottest and most changed functions.

```
├── … 3,011 → 2,858 samples (76.8% → 77.3%) run at Symfony\Component\Console\Application
│   ├── 2,837 → 2,845 samples (72.3% → 76.9%) doRun at Composer\Console\Application
│   │   ├── … 2,572 → 2,618 samples (65.6% → 70.8%) run at Symfony\Component\Console\Command\Command
│   │   │   ├── 2,552 → 2,601 samples (65.1% → 70.3%) execute at Composer\Command\DumpAutoloadCommand
│   │   │   │   └── 2,552 → 2,599 samples (65.1% → 70.3%) dump at Composer\Autoload\AutoloadGenerator
│   │   │   │       ├── 2,407 → 2,451 samples (61.4% → 66.3%, self 1.6%) scanPaths at Composer\ClassMapGenerator\ClassMapGenerator
│   │   │   │       │   ├── 2,226 → 2,274 samples (56.8% → 61.5%, self 16.1% → 17.9%) findClasses at Composer\ClassMapGenerator\PhpFileParser
│   │   │   │       │   │   ├── 1,433 → 1,430 samples (36.5% → 38.7%, self 10.8% → 11.5%) clean at Composer\ClassMapGenerator\PhpFileCleaner
│   │   │   │       │   │   │   ├── 793 → 804 samples (20.2% → 21.7%, self 2.5%) match
│   │   │   │       │   │   │   │   └── 694 → 713 samples (17.7% → 19.3%, self 3.3% → 4.2%) isMatchStrictGroups at Composer\Pcre\Preg
│   │   │   │       │   │   │   │       └── 563 → 559 samples (14.4% → 15.1%) matchStrictGroups …
│   │   │   │       │   │   │   ├── 197 → 177 samples (5.0% → 4.8%, self 5.0% → 4.8%) skipString
│   │   │   │       │   │   │   └── 10 → 15 samples (0.3% → 0.4%) skipHeredoc
│   │   │   │       │   │   ├── 121 → 131 samples (3.1% → 3.5%) matchAllStrictGroups at Composer\Pcre\Preg
│   │   │   │       │   │   │   └── 117 → 130 samples (3.0% → 3.5%, self 2.9% → 3.5%, self 4.0% → 4.8% globally) matchAll
│   │   │   │       │   │   └── 42 → 50 samples (1.1% → 1.4%, self 1.1% → 1.3%) matchAll at Composer\Pcre\Preg
│   │   │   │       │   ├── 21 → 36 samples (0.5% → 1.0%) normalizePath
│   │   │   │       │   ├── 14 → 6 samples (0.4% → 0.2%) next at Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator
│   │   │   │       │   └── 82 → 76 samples (2.1%) 15 more callees, led by (1.1%) hasChildren at Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator
│   │   │   │       ├── 113 samples (2.9% → 3.1%) getPathCode
│   │   │   │       │   ├── 80 → 67 samples (2.0% → 1.8%) findShortestPath at Composer\Util\Filesystem
│   │   │   │       │   │   ├── 42 → 31 samples (1.1% → 0.8%, self 0.5%, self 0.8% → 1.2% globally) normalizePath
│   │   │   │       │   │   │   └── 12 → 2 samples (0.3% → 0.1%) replaceCallback at Composer\Pcre\Preg
│   │   │   │       │   │   └── 20 samples (0.5%) isMatch at Composer\Pcre\Preg
│   │   │   │       │   └── 25 → 29 samples (0.6% → 0.8%, self 0.3% → 0.6%) normalizePath at Composer\Util\Filesystem
│   │   │   │       └── 20 → 16 samples (0.5% → 0.4%) getStaticFile
│   │   │   └── … 2 → 0 samples (0.1% → 0.0%) getListeners at Composer\EventDispatcher\EventDispatcher
│   │   └── 243 → 206 samples (6.2% → 5.6%, self 5.9% → 5.2%) call at Composer\Util\Silencer
│   └── … 169 → 7 samples (4.3% → 0.2%) readFromProcess at Symfony\Component\Console\Terminal
└── 903 → 833 samples (23.0% → 22.5%) truncated
    ├── … 444 → 428 samples (11.3% → 11.6%) guessVersion at Composer\Package\Version\VersionGuesser
    │   ├── … 256 → 249 samples (6.5% → 6.7%, self 14.7% → 15.0% globally) readAndWrite at Symfony\Component\Process\Pipes\UnixPipes
    │   └── 187 → 178 samples (4.8%) 3 more callees, led by (2.4%) guessFossilVersion
    ├── … 253 → 228 samples (6.5% → 6.2%) scanPaths at Composer\ClassMapGenerator\ClassMapGenerator
    │   ├── … 201 → 188 samples (5.1%) match at Composer\ClassMapGenerator\PhpFileCleaner
    │   │   └── … 201 → 188 samples (5.1%, self 3.8% → 4.2% globally) match at Composer\Pcre\Preg
    │   │       └── 201 → 188 samples (5.1%, self 7.3% → 7.0% globally) pregMatch
    │   └── … 51 → 40 samples (1.3% → 1.1%) __construct at Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator
    ├── … 8 → 2 samples (0.2% → 0.1%, self 0.9% → 0.5% globally) start at Symfony\Component\Process\Process
    └── 189 → 167 samples (4.8% → 4.5%) 10 more root frames, led by (3.3%) initialize at Composer\Command\BaseCommand
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function              | Location                                                           |
| ------: | ----: | ------------: | --------: | --------------------- | ------------------------------------------------------------------ |
|   +5.1% |   +32 | 16.1% → 17.9% | 630 → 662 | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`                         |
|  +17.2% |   +23 |   3.4% → 4.2% | 134 → 157 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                                               |
|  +12.7% |   +20 |   4.0% → 4.8% | 157 → 177 | `matchAll`            | `Composer\Pcre\Preg`                                               |
| +183.3% |   +11 |   0.2% → 0.5% |    6 → 17 | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`                              |
|  +34.4% |   +11 |   0.8% → 1.2% |   32 → 43 | `normalizePath`       | `Composer\Util\Filesystem`                                         |
|   +6.1% |    +9 |   3.8% → 4.2% | 148 → 157 | `match`               | `Composer\Pcre\Preg`                                               |
| +100.0% |    +9 |   0.2% → 0.5% |    9 → 18 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|  +57.1% |    +4 |   0.2% → 0.3% |    7 → 11 | `(file scope)`        | `./vendor/composer/autoload_classmap.php`                          |
| +200.0% |    +4 |   0.1% → 0.2% |     2 → 6 | `accept`              | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|   +0.9% |    +4 | 10.8% → 11.5% | 423 → 427 | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
| +300.0% |    +3 |  <0.1% → 0.1% |     1 → 4 | `__construct`         | `Symfony\Component\Finder\SplFileInfo`                             |
|     new |    +3 |   0.0% → 0.1% |     0 → 3 | `filesAreEqual`       | `Composer\Util\Filesystem`                                         |
|     new |    +3 |   0.0% → 0.1% |     0 → 3 | `getCwd`              | `Composer\Util\Platform`                                           |
|   +2.1% |    +3 |   3.6% → 3.9% | 142 → 145 | `matchStrictGroups`   | `Composer\Pcre\Preg`                                               |
| +200.0% |    +2 |  <0.1% → 0.1% |     1 → 3 | `createComposer`      | `Composer\Factory`                                                 |
| +100.0% |    +2 |          0.1% |     2 → 4 | `current`             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| +100.0% |    +2 |          0.1% |     2 → 4 | `expandRefs`          | `JsonSchema\SchemaStorage`                                         |
|  +22.2% |    +2 |   0.2% → 0.3% |    9 → 11 | `skipToNewline`       | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `(file scope)`        | `./composer/src/Composer/Command/InitCommand.php`                  |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `(file scope)`        | `./composer/src/Composer/Command/RequireCommand.php`               |

##### Ours

|  Change | Delta |             % |   Samples | Function              | Location                                                           |
| ------: | ----: | ------------: | --------: | --------------------- | ------------------------------------------------------------------ |
|   +5.1% |   +32 | 16.1% → 17.9% | 630 → 662 | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`                         |
|  +17.2% |   +23 |   3.4% → 4.2% | 134 → 157 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                                               |
|  +12.7% |   +20 |   4.0% → 4.8% | 157 → 177 | `matchAll`            | `Composer\Pcre\Preg`                                               |
| +183.3% |   +11 |   0.2% → 0.5% |    6 → 17 | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`                              |
|  +34.4% |   +11 |   0.8% → 1.2% |   32 → 43 | `normalizePath`       | `Composer\Util\Filesystem`                                         |
|   +6.1% |    +9 |   3.8% → 4.2% | 148 → 157 | `match`               | `Composer\Pcre\Preg`                                               |
| +100.0% |    +9 |   0.2% → 0.5% |    9 → 18 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
| +200.0% |    +4 |   0.1% → 0.2% |     2 → 6 | `accept`              | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|   +0.9% |    +4 | 10.8% → 11.5% | 423 → 427 | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
| +300.0% |    +3 |  <0.1% → 0.1% |     1 → 4 | `__construct`         | `Symfony\Component\Finder\SplFileInfo`                             |
|     new |    +3 |   0.0% → 0.1% |     0 → 3 | `filesAreEqual`       | `Composer\Util\Filesystem`                                         |
|     new |    +3 |   0.0% → 0.1% |     0 → 3 | `getCwd`              | `Composer\Util\Platform`                                           |
|   +2.1% |    +3 |   3.6% → 3.9% | 142 → 145 | `matchStrictGroups`   | `Composer\Pcre\Preg`                                               |
| +200.0% |    +2 |  <0.1% → 0.1% |     1 → 3 | `createComposer`      | `Composer\Factory`                                                 |
| +100.0% |    +2 |          0.1% |     2 → 4 | `current`             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| +100.0% |    +2 |          0.1% |     2 → 4 | `expandRefs`          | `JsonSchema\SchemaStorage`                                         |
|  +22.2% |    +2 |   0.2% → 0.3% |    9 → 11 | `skipToNewline`       | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `(file scope)`        | `./composer/src/Composer/Command/InitCommand.php`                  |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `(file scope)`        | `./composer/src/Composer/Command/RequireCommand.php`               |
|     new |    +1 |  0.0% → <0.1% |     0 → 1 | `(file scope)`        | `./composer/src/Composer/Package/CompletePackage.php`              |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function               | Location                                                       |
| ------: | ----: | ------------: | --------: | ---------------------- | -------------------------------------------------------------- |
|  -92.5% |  -161 |   4.4% → 0.4% |  174 → 13 | `readFromProcess`      | `Symfony\Component\Console\Terminal`                           |
|  -14.6% |   -34 |   5.9% → 5.4% | 233 → 199 | `call`                 | `Composer\Util\Silencer`                                       |
|   -9.8% |   -28 |   7.3% → 7.0% | 287 → 259 | `pregMatch`            | `Composer\Pcre\Preg`                                           |
|   -3.5% |   -20 | 14.7% → 15.0% | 576 → 556 | `readAndWrite`         | `Symfony\Component\Process\Pipes\UnixPipes`                    |
|   -9.7% |   -19 |   5.0% → 4.8% | 196 → 177 | `skipString`           | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  -50.0% |   -18 |   0.9% → 0.5% |   36 → 18 | `start`                | `Symfony\Component\Process\Process`                            |
|  -23.6% |   -13 |   1.4% → 1.1% |   55 → 42 | `__construct`          | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  -68.4% |   -13 |   0.5% → 0.2% |    19 → 6 | `replaceCallback`      | `Composer\Pcre\Preg`                                           |
|  -57.1% |    -8 |   0.4% → 0.2% |    14 → 6 | `next`                 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|   -7.1% |    -7 |          2.5% |   99 → 92 | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  -75.0% |    -6 |   0.2% → 0.1% |     8 → 2 | `replace`              | `Composer\Pcre\Preg`                                           |
|   -7.8% |    -5 |          1.6% |   64 → 59 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  -22.2% |    -4 |   0.5% → 0.4% |   18 → 14 | `findShortestPath`     | `Composer\Util\Filesystem`                                     |
|  -80.0% |    -4 |  0.1% → <0.1% |     5 → 1 | `getDefaultEnv`        | `Symfony\Component\Process\Process`                            |
|   -9.1% |    -4 |          1.1% |   44 → 40 | `hasChildren`          | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|   -3.1% |    -3 |   2.4% → 2.5% |   96 → 93 | `checkOffsetCapture`   | `Composer\Pcre\Preg`                                           |
| removed |    -3 |   0.1% → 0.0% |     3 → 0 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                                           |
| removed |    -3 |   0.1% → 0.0% |     3 → 0 | `wait`                 | `Symfony\Component\Process\Process`                            |
| removed |    -2 |   0.1% → 0.0% |     2 → 0 | `(file scope)`         | `./composer/vendor/autoload.php`                               |
| removed |    -2 |   0.1% → 0.0% |     2 → 0 | `(file scope)`         | `./vendor/composer/autoload_namespaces.php`                    |

##### Ours

|  Change | Delta |             % |   Samples | Function               | Location                                                       |
| ------: | ----: | ------------: | --------: | ---------------------- | -------------------------------------------------------------- |
|  -92.5% |  -161 |   4.4% → 0.4% |  174 → 13 | `readFromProcess`      | `Symfony\Component\Console\Terminal`                           |
|  -14.6% |   -34 |   5.9% → 5.4% | 233 → 199 | `call`                 | `Composer\Util\Silencer`                                       |
|   -9.8% |   -28 |   7.3% → 7.0% | 287 → 259 | `pregMatch`            | `Composer\Pcre\Preg`                                           |
|   -3.5% |   -20 | 14.7% → 15.0% | 576 → 556 | `readAndWrite`         | `Symfony\Component\Process\Pipes\UnixPipes`                    |
|   -9.7% |   -19 |   5.0% → 4.8% | 196 → 177 | `skipString`           | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  -50.0% |   -18 |   0.9% → 0.5% |   36 → 18 | `start`                | `Symfony\Component\Process\Process`                            |
|  -23.6% |   -13 |   1.4% → 1.1% |   55 → 42 | `__construct`          | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  -68.4% |   -13 |   0.5% → 0.2% |    19 → 6 | `replaceCallback`      | `Composer\Pcre\Preg`                                           |
|  -57.1% |    -8 |   0.4% → 0.2% |    14 → 6 | `next`                 | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|   -7.1% |    -7 |          2.5% |   99 → 92 | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  -75.0% |    -6 |   0.2% → 0.1% |     8 → 2 | `replace`              | `Composer\Pcre\Preg`                                           |
|   -7.8% |    -5 |          1.6% |   64 → 59 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  -22.2% |    -4 |   0.5% → 0.4% |   18 → 14 | `findShortestPath`     | `Composer\Util\Filesystem`                                     |
|  -80.0% |    -4 |  0.1% → <0.1% |     5 → 1 | `getDefaultEnv`        | `Symfony\Component\Process\Process`                            |
|   -9.1% |    -4 |          1.1% |   44 → 40 | `hasChildren`          | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|   -3.1% |    -3 |   2.4% → 2.5% |   96 → 93 | `checkOffsetCapture`   | `Composer\Pcre\Preg`                                           |
| removed |    -3 |   0.1% → 0.0% |     3 → 0 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                                           |
| removed |    -3 |   0.1% → 0.0% |     3 → 0 | `wait`                 | `Symfony\Component\Process\Process`                            |
| removed |    -2 |   0.1% → 0.0% |     2 → 0 | `getCwd`               | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
| removed |    -2 |   0.1% → 0.0% |     2 → 0 | `getListeners`         | `Composer\EventDispatcher\EventDispatcher`                     |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change | Delta |      % |   Samples | Caller      | Location                                       |
| -----: | ----: | -----: | --------: | ----------- | ---------------------------------------------- |
|  +5.1% |   +32 | 100.0% | 630 → 662 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|  Change | Delta |             % |   Samples | Caller          | Location                                       |
| ------: | ----: | ------------: | --------: | --------------- | ---------------------------------------------- |
|  +17.6% |   +23 | 97.8% → 98.1% | 131 → 154 | `match`         | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| +100.0% |    +1 |   0.7% → 1.3% |     1 → 2 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  -50.0% |    -1 |   1.5% → 0.6% |     2 → 1 | `normalizePath` | `Composer\Util\Filesystem`                     |

##### `matchAll` (`Composer\Pcre\Preg`)

| Change | Delta |             % |   Samples | Caller                 | Location                                   |
| -----: | ----: | ------------: | --------: | ---------------------- | ------------------------------------------ |
| +11.3% |   +13 | 73.2% → 72.3% | 115 → 128 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                       |
| +16.7% |    +7 | 26.8% → 27.7% |   42 → 49 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser` |

##### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|  Change | Delta |      % | Samples | Caller | Location                              |
| ------: | ----: | -----: | ------: | ------ | ------------------------------------- |
| +183.3% |   +11 | 100.0% |  6 → 17 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `normalizePath` (`Composer\Util\Filesystem`)

|  Change | Delta |             % | Samples | Caller                 | Location                              |
| ------: | ----: | ------------: | ------: | ---------------------- | ------------------------------------- |
| +110.0% |   +11 | 31.3% → 48.8% | 10 → 21 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
|   -9.5% |    -2 | 65.6% → 44.2% | 21 → 19 | `findShortestPath`     | `Composer\Util\Filesystem`            |
| +200.0% |    +2 |   3.1% → 7.0% |   1 → 3 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

##### `match` (`Composer\Pcre\Preg`)

| Change | Delta |             % |   Samples | Caller              | Location             |
| -----: | ----: | ------------: | --------: | ------------------- | -------------------- |
|  +7.9% |   +11 | 94.6% → 96.2% | 140 → 151 | `matchStrictGroups` | `Composer\Pcre\Preg` |
| -25.0% |    -2 |   5.4% → 3.8% |     8 → 6 | `isMatch`           | `Composer\Pcre\Preg` |

##### `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|  Change | Delta |      % | Samples | Caller      | Location                                       |
| ------: | ----: | -----: | ------: | ----------- | ---------------------------------------------- |
| +100.0% |    +9 | 100.0% |  9 → 18 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `(file scope)` (`./vendor/composer/autoload_classmap.php`)

| Change | Delta |      % | Samples | Caller          | Location                              |
| -----: | ----: | -----: | ------: | --------------- | ------------------------------------- |
| +57.1% |    +4 | 100.0% |  7 → 11 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `accept` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

|  Change | Delta |      % | Samples | Caller      | Location                                       |
| ------: | ----: | -----: | ------: | ----------- | ---------------------------------------------- |
| +200.0% |    +4 | 100.0% |   2 → 6 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change | Delta |      % |   Samples | Caller        | Location                                   |
| -----: | ----: | -----: | --------: | ------------- | ------------------------------------------ |
|  +0.9% |    +4 | 100.0% | 423 → 427 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `__construct` (`Symfony\Component\Finder\SplFileInfo`)

|  Change | Delta |      % | Samples | Caller    | Location                                                       |
| ------: | ----: | -----: | ------: | --------- | -------------------------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `filesAreEqual` (`Composer\Util\Filesystem`)

| Change | Delta |             % | Samples | Caller     | Location                   |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `safeCopy` | `Composer\Util\Filesystem` |

##### `getCwd` (`Composer\Util\Platform`)

| Change | Delta |            % | Samples | Caller           | Location                       |
| -----: | ----: | -----------: | ------: | ---------------- | ------------------------------ |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `doRun`          | `Composer\Console\Application` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `createComposer` | `Composer\Factory`             |

##### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change | Delta |      % |   Samples | Caller                | Location             |
| -----: | ----: | -----: | --------: | --------------------- | -------------------- |
|  +2.1% |    +3 | 100.0% | 142 → 145 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

##### `createComposer` (`Composer\Factory`)

|  Change | Delta |      % | Samples | Caller   | Location           |
| ------: | ----: | -----: | ------: | -------- | ------------------ |
| +200.0% |    +2 | 100.0% |   1 → 3 | `create` | `Composer\Factory` |

##### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

|  Change | Delta |      % | Samples | Caller      | Location                                       |
| ------: | ----: | -----: | ------: | ----------- | ---------------------------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `expandRefs` (`JsonSchema\SchemaStorage`)

|  Change | Delta |      % | Samples | Caller       | Location                   |
| ------: | ----: | -----: | ------: | ------------ | -------------------------- |
| +100.0% |    +2 | 100.0% |   2 → 4 | `expandRefs` | `JsonSchema\SchemaStorage` |

##### `skipToNewline` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change | Delta |      % | Samples | Caller        | Location                                    |
| -----: | ----: | -----: | ------: | ------------- | ------------------------------------------- |
| +22.2% |    +2 | 100.0% |  9 → 11 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `(file scope)` (`./composer/src/Composer/Command/InitCommand.php`)

| Change | Delta |             % | Samples | Caller        | Location                                         |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `(anonymous)` | `./composer/vendor/composer/ClassLoader.php:575` |

##### `(file scope)` (`./composer/src/Composer/Command/RequireCommand.php`)

| Change | Delta |             % | Samples | Caller        | Location                                         |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `(anonymous)` | `./composer/vendor/composer/ClassLoader.php:575` |

##### `(file scope)` (`./composer/src/Composer/Package/CompletePackage.php`)

| Change | Delta |             % | Samples | Caller        | Location                                         |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `(anonymous)` | `./composer/vendor/composer/ClassLoader.php:575` |

##### `readFromProcess` (`Symfony\Component\Console\Terminal`)

| Change | Delta |      % |  Samples | Caller           | Location                             |
| -----: | ----: | -----: | -------: | ---------------- | ------------------------------------ |
| -92.5% |  -161 | 100.0% | 174 → 13 | `getSttyColumns` | `Symfony\Component\Console\Terminal` |

##### `call` (`Composer\Util\Silencer`)

|  Change | Delta |             % |   Samples | Caller                      | Location                       |
| ------: | ----: | ------------: | --------: | --------------------------- | ------------------------------ |
|  -16.4% |   -38 | 99.6% → 97.5% | 232 → 194 | `doRun`                     | `Composer\Console\Application` |
| +400.0% |    +4 |   0.4% → 2.5% |     1 → 5 | `filePutContentsIfModified` | `Composer\Util\Filesystem`     |

##### `pregMatch` (`Composer\Pcre\Preg`)

| Change | Delta |      % |   Samples | Caller  | Location             |
| -----: | ----: | -----: | --------: | ------- | -------------------- |
|  -9.8% |   -28 | 100.0% | 287 → 259 | `match` | `Composer\Pcre\Preg` |

##### `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`)

| Change | Delta |      % |   Samples | Caller      | Location                            |
| -----: | ----: | -----: | --------: | ----------- | ----------------------------------- |
|  -3.5% |   -20 | 100.0% | 576 → 556 | `readPipes` | `Symfony\Component\Process\Process` |

##### `skipString` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change | Delta |      % |   Samples | Caller  | Location                                    |
| -----: | ----: | -----: | --------: | ------- | ------------------------------------------- |
|  -9.7% |   -19 | 100.0% | 196 → 177 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `start` (`Symfony\Component\Process\Process`)

| Change | Delta |      % | Samples | Caller | Location                            |
| -----: | ----: | -----: | ------: | ------ | ----------------------------------- |
| -50.0% |   -18 | 100.0% | 36 → 18 | `run`  | `Symfony\Component\Process\Process` |

##### `__construct` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change | Delta |             % | Samples | Caller              | Location                                                       |
| -----: | ----: | ------------: | ------: | ------------------- | -------------------------------------------------------------- |
| -21.2% |   -11 | 94.5% → 97.6% | 52 → 41 | `getChildren`       | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
| -66.7% |    -2 |   5.5% → 2.4% |   3 → 1 | `searchInDirectory` | `Symfony\Component\Finder\Finder`                              |

##### `replaceCallback` (`Composer\Pcre\Preg`)

|  Change | Delta |             % | Samples | Caller          | Location                   |
| ------: | ----: | ------------: | ------: | --------------- | -------------------------- |
|  -75.0% |   -12 | 84.2% → 66.7% |  16 → 4 | `normalizePath` | `Composer\Util\Filesystem` |
| removed |    -1 |   5.3% → 0.0% |   1 → 0 | `expandPath`    | `Composer\Util\Platform`   |

##### `next` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change | Delta |      % | Samples | Caller      | Location                                       |
| -----: | ----: | -----: | ------: | ----------- | ---------------------------------------------- |
| -57.1% |    -8 | 100.0% |  14 → 6 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change | Delta |              % | Samples | Caller        | Location                                    |
| -----: | ----: | -------------: | ------: | ------------- | ------------------------------------------- |
|  -8.1% |    -8 | 100.0% → 98.9% | 99 → 91 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|    new |    +1 |    0.0% → 1.1% |   0 → 1 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `replace` (`Composer\Pcre\Preg`)

| Change | Delta |      % | Samples | Caller          | Location                              |
| -----: | ----: | -----: | ------: | --------------- | ------------------------------------- |
| -75.0% |    -6 | 100.0% |   8 → 2 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change | Delta |      % | Samples | Caller | Location                              |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------- |
|  -7.8% |    -5 | 100.0% | 64 → 59 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `findShortestPath` (`Composer\Util\Filesystem`)

| Change | Delta |      % | Samples | Caller        | Location                              |
| -----: | ----: | -----: | ------: | ------------- | ------------------------------------- |
| -22.2% |    -4 | 100.0% | 18 → 14 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

##### `getDefaultEnv` (`Symfony\Component\Process\Process`)

| Change | Delta |      % | Samples | Caller  | Location                            |
| -----: | ----: | -----: | ------: | ------- | ----------------------------------- |
| -80.0% |    -4 | 100.0% |   5 → 1 | `start` | `Symfony\Component\Process\Process` |

##### `hasChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change | Delta |      % | Samples | Caller        | Location                                                           |
| -----: | ----: | -----: | ------: | ------------- | ------------------------------------------------------------------ |
|  -9.1% |    -4 | 100.0% | 44 → 40 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

##### `checkOffsetCapture` (`Composer\Pcre\Preg`)

| Change | Delta |             % | Samples | Caller  | Location             |
| -----: | ----: | ------------: | ------: | ------- | -------------------- |
|  -3.2% |    -3 | 99.0% → 98.9% | 95 → 92 | `match` | `Composer\Pcre\Preg` |

##### `matchAllStrictGroups` (`Composer\Pcre\Preg`)

|  Change | Delta |             % | Samples | Caller        | Location                                   |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------ |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `wait` (`Symfony\Component\Process\Process`)

|  Change | Delta |             % | Samples | Caller | Location                            |
| ------: | ----: | ------------: | ------: | ------ | ----------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `run`  | `Symfony\Component\Process\Process` |

##### `(file scope)` (`./composer/vendor/autoload.php`)

|  Change | Delta |             % | Samples | Caller            | Location    |
| ------: | ----: | ------------: | ------: | ----------------- | ----------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `includeIfExists` | `<unknown>` |

##### `(file scope)` (`./vendor/composer/autoload_namespaces.php`)

|  Change | Delta |             % | Samples | Caller          | Location                              |
| ------: | ----: | ------------: | ------: | --------------- | ------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `getCwd` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|  Change | Delta |             % | Samples | Caller      | Location                                       |
| ------: | ----: | ------------: | ------: | ----------- | ---------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `getListeners` (`Composer\EventDispatcher\EventDispatcher`)

|  Change | Delta |             % | Samples | Caller       | Location                                   |
| ------: | ----: | ------------: | ------: | ------------ | ------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `doDispatch` | `Composer\EventDispatcher\EventDispatcher` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |       Samples | Function                    | Location                                                           |
| ------: | ----: | ------------: | ------------: | --------------------------- | ------------------------------------------------------------------ |
|   +1.4% |   +34 | 61.9% → 66.6% | 2,428 → 2,462 | `findClasses`               | `Composer\ClassMapGenerator\PhpFileParser`                         |
|   +0.9% |   +25 | 71.5% → 76.5% | 2,805 → 2,830 | `execute`                   | `Composer\Command\DumpAutoloadCommand`                             |
|   +0.8% |   +23 | 71.5% → 76.5% | 2,805 → 2,828 | `dump`                      | `Composer\Autoload\AutoloadGenerator`                              |
|  +13.2% |   +21 |   4.1% → 4.9% |     159 → 180 | `matchAll`                  | `Composer\Pcre\Preg`                                               |
|   +0.7% |   +19 | 67.8% → 72.4% | 2,660 → 2,679 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|  +71.4% |   +15 |   0.5% → 1.0% |       21 → 36 | `normalizePath`             | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|   +8.3% |   +10 |   3.1% → 3.5% |     121 → 131 | `matchAllStrictGroups`      | `Composer\Pcre\Preg`                                               |
|   +0.3% |    +9 | 73.2% → 77.8% | 2,869 → 2,878 | `doRun`                     | `Symfony\Component\Console\Application`                            |
|   +0.9% |    +8 | 23.6% → 25.3% |     926 → 934 | `isMatchStrictGroups`       | `Composer\Pcre\Preg`                                               |
| +166.7% |    +5 |   0.1% → 0.2% |         3 → 8 | `current`                   | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +57.1% |    +4 |   0.2% → 0.3% |        7 → 11 | `(file scope)`              | `./vendor/composer/autoload_classmap.php`                          |
| +200.0% |    +4 |   0.1% → 0.2% |         2 → 6 | `accept`                    | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  +36.4% |    +4 |   0.3% → 0.4% |       11 → 15 | `skipHeredoc`               | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
| +300.0% |    +3 |  <0.1% → 0.1% |         1 → 4 | `__construct`               | `Symfony\Component\Finder\SplFileInfo`                             |
|  +60.0% |    +3 |   0.1% → 0.2% |         5 → 8 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                                         |
|     new |    +3 |   0.0% → 0.1% |         0 → 3 | `filesAreEqual`             | `Composer\Util\Filesystem`                                         |
|     new |    +3 |   0.0% → 0.1% |         0 → 3 | `getCwd`                    | `Composer\Util\Platform`                                           |
|  +50.0% |    +3 |          0.2% |         6 → 9 | `suppress`                  | `Composer\Util\Silencer`                                           |
|  +66.7% |    +2 |          0.1% |         3 → 5 | `__construct`               | `Composer\Console\Application`                                     |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `checkType`                 | `JsonSchema\Constraints\Constraint`                                |

##### Ours

|  Change | Delta |             % |       Samples | Function                    | Location                                                           |
| ------: | ----: | ------------: | ------------: | --------------------------- | ------------------------------------------------------------------ |
|   +1.4% |   +34 | 61.9% → 66.6% | 2,428 → 2,462 | `findClasses`               | `Composer\ClassMapGenerator\PhpFileParser`                         |
|   +0.9% |   +25 | 71.5% → 76.5% | 2,805 → 2,830 | `execute`                   | `Composer\Command\DumpAutoloadCommand`                             |
|   +0.8% |   +23 | 71.5% → 76.5% | 2,805 → 2,828 | `dump`                      | `Composer\Autoload\AutoloadGenerator`                              |
|  +13.2% |   +21 |   4.1% → 4.9% |     159 → 180 | `matchAll`                  | `Composer\Pcre\Preg`                                               |
|   +0.7% |   +19 | 67.8% → 72.4% | 2,660 → 2,679 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|  +71.4% |   +15 |   0.5% → 1.0% |       21 → 36 | `normalizePath`             | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|   +8.3% |   +10 |   3.1% → 3.5% |     121 → 131 | `matchAllStrictGroups`      | `Composer\Pcre\Preg`                                               |
|   +0.3% |    +9 | 73.2% → 77.8% | 2,869 → 2,878 | `doRun`                     | `Symfony\Component\Console\Application`                            |
|   +0.9% |    +8 | 23.6% → 25.3% |     926 → 934 | `isMatchStrictGroups`       | `Composer\Pcre\Preg`                                               |
| +166.7% |    +5 |   0.1% → 0.2% |         3 → 8 | `current`                   | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| +200.0% |    +4 |   0.1% → 0.2% |         2 → 6 | `accept`                    | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  +36.4% |    +4 |   0.3% → 0.4% |       11 → 15 | `skipHeredoc`               | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
| +300.0% |    +3 |  <0.1% → 0.1% |         1 → 4 | `__construct`               | `Symfony\Component\Finder\SplFileInfo`                             |
|  +60.0% |    +3 |   0.1% → 0.2% |         5 → 8 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                                         |
|     new |    +3 |   0.0% → 0.1% |         0 → 3 | `filesAreEqual`             | `Composer\Util\Filesystem`                                         |
|     new |    +3 |   0.0% → 0.1% |         0 → 3 | `getCwd`                    | `Composer\Util\Platform`                                           |
|  +50.0% |    +3 |          0.2% |         6 → 9 | `suppress`                  | `Composer\Util\Silencer`                                           |
|  +66.7% |    +2 |          0.1% |         3 → 5 | `__construct`               | `Composer\Console\Application`                                     |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `checkType`                 | `JsonSchema\Constraints\Constraint`                                |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `configure`                 | `Composer\Command\RequireCommand`                                  |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

##### Ours

| Change | Delta |             % |       Samples | Function                  | Location                                    |
| -----: | ----: | ------------: | ------------: | ------------------------- | ------------------------------------------- |
|  -5.4% |  -177 | 83.2% → 83.5% | 3,265 → 3,088 | `run`                     | `Composer\Console\Application`              |
|  -5.4% |  -177 | 83.4% → 83.7% | 3,271 → 3,094 | `run`                     | `Symfony\Component\Console\Application`     |
| -95.9% |  -162 |   4.3% → 0.2% |       169 → 7 | `getHeight`               | `Symfony\Component\Console\Terminal`        |
| -92.5% |  -161 |   4.4% → 0.4% |      174 → 13 | `getSttyColumns`          | `Symfony\Component\Console\Terminal`        |
| -92.5% |  -161 |   4.4% → 0.4% |      174 → 13 | `initDimensions`          | `Symfony\Component\Console\Terminal`        |
| -92.5% |  -161 |   4.4% → 0.4% |      174 → 13 | `initDimensionsUsingStty` | `Symfony\Component\Console\Terminal`        |
| -92.5% |  -161 |   4.4% → 0.4% |      174 → 13 | `readFromProcess`         | `Symfony\Component\Console\Terminal`        |
|  -5.1% |  -154 | 77.0% → 77.5% | 3,019 → 2,865 | `(file scope)`            | `./profile.php`                             |
|  -7.6% |   -51 | 17.1% → 16.7% |     670 → 619 | `createComposer`          | `Composer\Factory`                          |
|  -7.7% |   -51 | 17.0% → 16.6% |     666 → 615 | `tryComposer`             | `Composer\Command\BaseCommand`              |
|  -7.5% |   -49 | 16.6% → 16.3% |     653 → 604 | `initialize`              | `Composer\Command\BaseCommand`              |
|  -7.2% |   -48 | 17.0% → 16.7% |     667 → 619 | `create`                  | `Composer\Factory`                          |
|  -7.6% |   -48 | 16.1% → 15.8% |     633 → 585 | `load`                    | `Composer\Package\Loader\RootPackageLoader` |
|  -7.1% |   -47 | 17.0% → 16.7% |     666 → 619 | `getComposer`             | `Composer\Console\Application`              |
|  -7.5% |   -47 | 16.0% → 15.7% |     628 → 581 | `guessVersion`            | `Composer\Package\Version\VersionGuesser`   |
|  -7.3% |   -46 | 16.0% → 15.7% |     627 → 581 | `doExecute`               | `Composer\Util\ProcessExecutor`             |
|  -7.3% |   -46 | 16.0% → 15.7% |     627 → 581 | `execute`                 | `Composer\Util\ProcessExecutor`             |
|  -7.4% |   -46 | 15.9% → 15.6% |     624 → 578 | `run`                     | `Symfony\Component\Process\Process`         |
|  -7.3% |   -46 | 16.0% → 15.7% |     627 → 581 | `runProcess`              | `Composer\Util\ProcessExecutor`             |
| -12.4% |   -31 |   6.3% → 5.9% |     249 → 218 | `call`                    | `Composer\Util\Silencer`                    |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change | Delta |      % |       Samples | Caller      | Location                                       |
| -----: | ----: | -----: | ------------: | ----------- | ---------------------------------------------- |
|  +1.4% |   +34 | 100.0% | 2,428 → 2,462 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change | Delta |      % |       Samples | Caller | Location                                    |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------------- |
|  +0.9% |   +25 | 100.0% | 2,805 → 2,830 | `run`  | `Symfony\Component\Console\Command\Command` |

##### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change | Delta |      % |       Samples | Caller    | Location                               |
| -----: | ----: | -----: | ------------: | --------- | -------------------------------------- |
|  +0.8% |   +23 | 100.0% | 2,805 → 2,828 | `execute` | `Composer\Command\DumpAutoloadCommand` |

##### `matchAll` (`Composer\Pcre\Preg`)

| Change | Delta |             % |   Samples | Caller                 | Location                                   |
| -----: | ----: | ------------: | --------: | ---------------------- | ------------------------------------------ |
| +11.1% |   +13 | 73.6% → 72.2% | 117 → 130 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                       |
| +19.0% |    +8 | 26.4% → 27.8% |   42 → 50 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser` |

##### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change | Delta |      % |       Samples | Caller | Location                              |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------- |
|  +0.7% |   +19 | 100.0% | 2,660 → 2,679 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change | Delta |      % | Samples | Caller      | Location                                       |
| -----: | ----: | -----: | ------: | ----------- | ---------------------------------------------- |
| +71.4% |   +15 | 100.0% | 21 → 36 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `matchAllStrictGroups` (`Composer\Pcre\Preg`)

| Change | Delta |      % |   Samples | Caller        | Location                                   |
| -----: | ----: | -----: | --------: | ------------- | ------------------------------------------ |
|  +8.3% |   +10 | 100.0% | 121 → 131 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `doRun` (`Symfony\Component\Console\Application`)

| Change | Delta |             % |       Samples | Caller  | Location                       |
| -----: | ----: | ------------: | ------------: | ------- | ------------------------------ |
|  +0.8% |   +24 | 98.8% → 99.4% | 2,836 → 2,860 | `doRun` | `Composer\Console\Application` |

##### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change | Delta |             % |   Samples | Caller          | Location                                       |
| -----: | ----: | ------------: | --------: | --------------- | ---------------------------------------------- |
|  +0.7% |    +6 | 96.8% → 96.6% | 896 → 902 | `match`         | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| +60.0% |    +6 |   1.1% → 1.7% |   10 → 16 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| -20.0% |    -4 |   2.2% → 1.7% |   20 → 16 | `normalizePath` | `Composer\Util\Filesystem`                     |

##### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

|  Change | Delta |      % | Samples | Caller      | Location                                       |
| ------: | ----: | -----: | ------: | ----------- | ---------------------------------------------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `(file scope)` (`./vendor/composer/autoload_classmap.php`)

| Change | Delta |      % | Samples | Caller          | Location                              |
| -----: | ----: | -----: | ------: | --------------- | ------------------------------------- |
| +57.1% |    +4 | 100.0% |  7 → 11 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `accept` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

|  Change | Delta |      % | Samples | Caller      | Location                                       |
| ------: | ----: | -----: | ------: | ----------- | ---------------------------------------------- |
| +200.0% |    +4 | 100.0% |   2 → 6 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `skipHeredoc` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change | Delta |      % | Samples | Caller  | Location                                    |
| -----: | ----: | -----: | ------: | ------- | ------------------------------------------- |
| +36.4% |    +4 | 100.0% | 11 → 15 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `__construct` (`Symfony\Component\Finder\SplFileInfo`)

|  Change | Delta |      % | Samples | Caller    | Location                                                       |
| ------: | ----: | -----: | ------: | --------- | -------------------------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `filePutContentsIfModified` (`Composer\Util\Filesystem`)

| Change | Delta |      % | Samples | Caller | Location                              |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------- |
| +60.0% |    +3 | 100.0% |   5 → 8 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `filesAreEqual` (`Composer\Util\Filesystem`)

| Change | Delta |             % | Samples | Caller     | Location                   |
| -----: | ----: | ------------: | ------: | ---------- | -------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `safeCopy` | `Composer\Util\Filesystem` |

##### `getCwd` (`Composer\Util\Platform`)

| Change | Delta |            % | Samples | Caller           | Location                       |
| -----: | ----: | -----------: | ------: | ---------------- | ------------------------------ |
|    new |    +2 | 0.0% → 66.7% |   0 → 2 | `doRun`          | `Composer\Console\Application` |
|    new |    +1 | 0.0% → 33.3% |   0 → 1 | `createComposer` | `Composer\Factory`             |

##### `suppress` (`Composer\Util\Silencer`)

| Change | Delta |      % | Samples | Caller | Location                 |
| -----: | ----: | -----: | ------: | ------ | ------------------------ |
| +50.0% |    +3 | 100.0% |   6 → 9 | `call` | `Composer\Util\Silencer` |

##### `__construct` (`Composer\Console\Application`)

| Change | Delta |      % | Samples | Caller         | Location        |
| -----: | ----: | -----: | ------: | -------------- | --------------- |
| +66.7% |    +2 | 100.0% |   3 → 5 | `(file scope)` | `./profile.php` |

##### `checkType` (`JsonSchema\Constraints\Constraint`)

| Change | Delta |             % | Samples | Caller                     | Location                                     |
| -----: | ----: | ------------: | ------: | -------------------------- | -------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `validateCommonProperties` | `JsonSchema\Constraints\UndefinedConstraint` |

##### `configure` (`Composer\Command\RequireCommand`)

| Change | Delta |             % | Samples | Caller        | Location                                    |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `__construct` | `Symfony\Component\Console\Command\Command` |

##### `run` (`Composer\Console\Application`)

| Change | Delta |             % |       Samples | Caller         | Location        |
| -----: | ----: | ------------: | ------------: | -------------- | --------------- |
|  -5.1% |  -153 | 92.2% → 92.6% | 3,011 → 2,858 | `(file scope)` | `./profile.php` |

##### `run` (`Symfony\Component\Console\Application`)

| Change | Delta |     % |       Samples | Caller | Location                       |
| -----: | ----: | ----: | ------------: | ------ | ------------------------------ |
|  -5.4% |  -177 | 99.8% | 3,265 → 3,088 | `run`  | `Composer\Console\Application` |

##### `getHeight` (`Symfony\Component\Console\Terminal`)

| Change | Delta |      % | Samples | Caller | Location                                |
| -----: | ----: | -----: | ------: | ------ | --------------------------------------- |
| -95.9% |  -162 | 100.0% | 169 → 7 | `run`  | `Symfony\Component\Console\Application` |

##### `getSttyColumns` (`Symfony\Component\Console\Terminal`)

| Change | Delta |      % |  Samples | Caller                    | Location                             |
| -----: | ----: | -----: | -------: | ------------------------- | ------------------------------------ |
| -92.5% |  -161 | 100.0% | 174 → 13 | `initDimensionsUsingStty` | `Symfony\Component\Console\Terminal` |

##### `initDimensions` (`Symfony\Component\Console\Terminal`)

| Change | Delta |             % | Samples | Caller      | Location                             |
| -----: | ----: | ------------: | ------: | ----------- | ------------------------------------ |
| -95.9% |  -162 | 97.1% → 53.8% | 169 → 7 | `getHeight` | `Symfony\Component\Console\Terminal` |
| +20.0% |    +1 |  2.9% → 46.2% |   5 → 6 | `getWidth`  | `Symfony\Component\Console\Terminal` |

##### `initDimensionsUsingStty` (`Symfony\Component\Console\Terminal`)

| Change | Delta |      % |  Samples | Caller           | Location                             |
| -----: | ----: | -----: | -------: | ---------------- | ------------------------------------ |
| -92.5% |  -161 | 100.0% | 174 → 13 | `initDimensions` | `Symfony\Component\Console\Terminal` |

##### `readFromProcess` (`Symfony\Component\Console\Terminal`)

| Change | Delta |      % |  Samples | Caller           | Location                             |
| -----: | ----: | -----: | -------: | ---------------- | ------------------------------------ |
| -92.5% |  -161 | 100.0% | 174 → 13 | `getSttyColumns` | `Symfony\Component\Console\Terminal` |

##### `createComposer` (`Composer\Factory`)

| Change | Delta |              % |   Samples | Caller   | Location           |
| -----: | ----: | -------------: | --------: | -------- | ------------------ |
|  -7.2% |   -48 | 99.6% → 100.0% | 667 → 619 | `create` | `Composer\Factory` |

##### `tryComposer` (`Composer\Command\BaseCommand`)

| Change | Delta |             % |   Samples | Caller       | Location                       |
| -----: | ----: | ------------: | --------: | ------------ | ------------------------------ |
|  -7.5% |   -49 | 98.0% → 98.2% | 653 → 604 | `initialize` | `Composer\Command\BaseCommand` |

##### `initialize` (`Composer\Command\BaseCommand`)

| Change | Delta |             % |   Samples | Caller | Location                                    |
| -----: | ----: | ------------: | --------: | ------ | ------------------------------------------- |
|  -7.9% |   -41 | 79.9% → 79.6% | 522 → 481 | `run`  | `Symfony\Component\Console\Command\Command` |

##### `create` (`Composer\Factory`)

| Change | Delta |              % |   Samples | Caller        | Location                       |
| -----: | ----: | -------------: | --------: | ------------- | ------------------------------ |
|  -7.1% |   -47 | 99.9% → 100.0% | 666 → 619 | `getComposer` | `Composer\Console\Application` |

##### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change | Delta |      % |   Samples | Caller           | Location           |
| -----: | ----: | -----: | --------: | ---------------- | ------------------ |
|  -7.6% |   -48 | 100.0% | 633 → 585 | `createComposer` | `Composer\Factory` |

##### `getComposer` (`Composer\Console\Application`)

| Change | Delta |              % |   Samples | Caller        | Location                       |
| -----: | ----: | -------------: | --------: | ------------- | ------------------------------ |
|  -7.7% |   -51 | 100.0% → 99.4% | 666 → 615 | `tryComposer` | `Composer\Command\BaseCommand` |

##### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |      % |   Samples | Caller | Location                                    |
| -----: | ----: | -----: | --------: | ------ | ------------------------------------------- |
|  -7.5% |   -47 | 100.0% | 628 → 581 | `load` | `Composer\Package\Loader\RootPackageLoader` |

##### `doExecute` (`Composer\Util\ProcessExecutor`)

| Change | Delta |      % |   Samples | Caller    | Location                        |
| -----: | ----: | -----: | --------: | --------- | ------------------------------- |
|  -7.3% |   -46 | 100.0% | 627 → 581 | `execute` | `Composer\Util\ProcessExecutor` |

##### `execute` (`Composer\Util\ProcessExecutor`)

| Change | Delta |             % |   Samples | Caller               | Location                                  |
| -----: | ----: | ------------: | --------: | -------------------- | ----------------------------------------- |
|  -5.5% |   -15 | 43.5% → 44.4% | 273 → 258 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser` |
| -16.4% |    -9 |   8.8% → 7.9% |   55 → 46 | `guessSvnVersion`    | `Composer\Package\Version\VersionGuesser` |
|  -6.7% |    -9 | 21.4% → 21.5% | 134 → 125 | `versionFromGitTags` | `Composer\Package\Version\VersionGuesser` |
| -14.3% |    -8 |   8.9% → 8.3% |   56 → 48 | `guessHgVersion`     | `Composer\Package\Version\VersionGuesser` |
|  -5.8% |    -6 | 16.4% → 16.7% |  103 → 97 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser` |

##### `run` (`Symfony\Component\Process\Process`)

| Change | Delta |      % |   Samples | Caller       | Location                        |
| -----: | ----: | -----: | --------: | ------------ | ------------------------------- |
|  -7.4% |   -46 | 100.0% | 624 → 578 | `runProcess` | `Composer\Util\ProcessExecutor` |

##### `runProcess` (`Composer\Util\ProcessExecutor`)

| Change | Delta |      % |   Samples | Caller      | Location                        |
| -----: | ----: | -----: | --------: | ----------- | ------------------------------- |
|  -7.3% |   -46 | 100.0% | 627 → 581 | `doExecute` | `Composer\Util\ProcessExecutor` |

##### `call` (`Composer\Util\Silencer`)

|  Change | Delta |             % |   Samples | Caller                      | Location                       |
| ------: | ----: | ------------: | --------: | --------------------------- | ------------------------------ |
|  -15.2% |   -37 | 97.6% → 94.5% | 243 → 206 | `doRun`                     | `Composer\Console\Application` |
| +100.0% |    +4 |   1.6% → 3.7% |     4 → 8 | `filePutContentsIfModified` | `Composer\Util\Filesystem`     |
|     new |    +2 |   0.0% → 0.9% |     0 → 2 | `getHomeDir`                | `Composer\Factory`             |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change | Delta |             % |       Samples | Callee                 | Location                                    |
| -----: | ----: | ------------: | ------------: | ---------------------- | ------------------------------------------- |
|  -1.0% |   -17 | 67.3% → 65.7% | 1,635 → 1,618 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +8.3% |   +10 |   5.0% → 5.3% |     121 → 131 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
| +19.0% |    +8 |   1.7% → 2.0% |       42 → 50 | `matchAll`             | `Composer\Pcre\Preg`                        |
|    new |    +1 |  0.0% → <0.1% |         0 → 1 | `getExtraTypes`        | `Composer\ClassMapGenerator\PhpFileParser`  |

##### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change | Delta |              % |       Samples | Callee  | Location                              |
| -----: | ----: | -------------: | ------------: | ------- | ------------------------------------- |
|  +0.8% |   +23 | 100.0% → 99.9% | 2,805 → 2,828 | `dump`  | `Composer\Autoload\AutoloadGenerator` |
|    new |    +1 |   0.0% → <0.1% |         0 → 1 | `write` | `Composer\IO\ConsoleIO`               |

##### `dump` (`Composer\Autoload\AutoloadGenerator`)

|  Change | Delta |             % |       Samples | Callee                      | Location                                       |
| ------: | ----: | ------------: | ------------: | --------------------------- | ---------------------------------------------- |
|   +0.7% |   +19 | 94.8% → 94.7% | 2,660 → 2,679 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  -20.0% |    -4 |   0.7% → 0.6% |       20 → 16 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  +60.0% |    +3 |   0.2% → 0.3% |         5 → 8 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `findShortestPathCode`      | `Composer\Util\Filesystem`                     |
| +200.0% |    +2 |  <0.1% → 0.1% |         1 → 3 | `safeCopy`                  | `Composer\Util\Filesystem`                     |

##### `matchAll` (`Composer\Pcre\Preg`)

|  Change | Delta |           % | Samples | Callee          | Location             |
| ------: | ----: | ----------: | ------: | --------------- | -------------------- |
| +100.0% |    +1 | 0.6% → 1.1% |   1 → 2 | `checkSetOrder` | `Composer\Pcre\Preg` |

##### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|  Change | Delta |             % |       Samples | Callee          | Location                                                           |
| ------: | ----: | ------------: | ------------: | --------------- | ------------------------------------------------------------------ |
|   +1.4% |   +34 | 91.3% → 91.9% | 2,428 → 2,462 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`                         |
|  +71.4% |   +15 |   0.8% → 1.3% |       21 → 36 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|  -21.8% |   -12 |   2.1% → 1.6% |       55 → 43 | `getChildren`   | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  -57.1% |    -8 |   0.5% → 0.2% |        14 → 6 | `next`          | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| +166.7% |    +5 |   0.1% → 0.3% |         3 → 8 | `current`       | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

##### `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change | Delta |             % | Samples | Callee                | Location             |
| -----: | ----: | ------------: | ------: | --------------------- | -------------------- |
| +60.0% |    +6 | 47.6% → 44.4% | 10 → 16 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

##### `matchAllStrictGroups` (`Composer\Pcre\Preg`)

| Change | Delta |             % |   Samples | Callee     | Location             |
| -----: | ----: | ------------: | --------: | ---------- | -------------------- |
| +11.1% |   +13 | 96.7% → 99.2% | 117 → 130 | `matchAll` | `Composer\Pcre\Preg` |

##### `doRun` (`Symfony\Component\Console\Application`)

|  Change | Delta |            % |       Samples | Callee          | Location                                |
| ------: | ----: | -----------: | ------------: | --------------- | --------------------------------------- |
|   +0.3% |    +8 |        99.9% | 2,867 → 2,875 | `doRunCommand`  | `Symfony\Component\Console\Application` |
| +100.0% |    +1 | <0.1% → 0.1% |         1 → 2 | `getDefinition` | `Symfony\Component\Console\Application` |

##### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change | Delta |             % |   Samples | Callee              | Location             |
| -----: | ----: | ------------: | --------: | ------------------- | -------------------- |
|  -1.9% |   -15 | 85.5% → 83.2% | 792 → 777 | `matchStrictGroups` | `Composer\Pcre\Preg` |

##### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

|  Change | Delta |             % | Samples | Callee        | Location                               |
| ------: | ----: | ------------: | ------: | ------------- | -------------------------------------- |
| +300.0% |    +3 | 33.3% → 50.0% |   1 → 4 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |

##### `skipHeredoc` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|  Change | Delta |             % | Samples | Callee          | Location                                    |
| ------: | ----: | ------------: | ------: | --------------- | ------------------------------------------- |
|  +22.2% |    +2 | 81.8% → 73.3% |  9 → 11 | `skipToNewline` | `Composer\ClassMapGenerator\PhpFileCleaner` |
| +100.0% |    +1 |  9.1% → 13.3% |   1 → 2 | `match`         | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `filePutContentsIfModified` (`Composer\Util\Filesystem`)

|  Change | Delta |              % | Samples | Callee | Location                 |
| ------: | ----: | -------------: | ------: | ------ | ------------------------ |
| +100.0% |    +4 | 80.0% → 100.0% |   4 → 8 | `call` | `Composer\Util\Silencer` |

##### `suppress` (`Composer\Util\Silencer`)

| Change | Delta |     % | Samples | Callee   | Location                     |
| -----: | ----: | ----: | ------: | -------- | ---------------------------- |
| +50.0% |    +2 | 66.7% |   4 → 6 | `handle` | `Composer\Util\ErrorHandler` |

##### `__construct` (`Composer\Console\Application`)

|  Change | Delta |             % | Samples | Callee        | Location                                |
| ------: | ----: | ------------: | ------: | ------------- | --------------------------------------- |
|     new |    +1 |  0.0% → 20.0% |   0 → 1 | `__construct` | `Symfony\Component\Console\Application` |
| +100.0% |    +1 | 33.3% → 40.0% |   1 → 2 | `create`      | `Seld\Signal\SignalHandler`             |

##### `checkType` (`JsonSchema\Constraints\Constraint`)

| Change | Delta |            % | Samples | Callee              | Location                                |
| -----: | ----: | -----------: | ------: | ------------------- | --------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `check`             | `JsonSchema\Constraints\TypeConstraint` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `createInstanceFor` | `JsonSchema\Constraints\Factory`        |

##### `configure` (`Composer\Command\RequireCommand`)

| Change | Delta |             % | Samples | Callee        | Location                             |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------------ |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `__construct` | `Composer\Console\Input\InputOption` |

##### `run` (`Composer\Console\Application`)

| Change | Delta |      % |       Samples | Callee | Location                                |
| -----: | ----: | -----: | ------------: | ------ | --------------------------------------- |
|  -5.4% |  -177 | 100.0% | 3,265 → 3,088 | `run`  | `Symfony\Component\Console\Application` |

##### `run` (`Symfony\Component\Console\Application`)

| Change | Delta |             % |       Samples | Callee      | Location                             |
| -----: | ----: | ------------: | ------------: | ----------- | ------------------------------------ |
| -95.9% |  -162 |   5.2% → 0.2% |       169 → 7 | `getHeight` | `Symfony\Component\Console\Terminal` |
|  -0.5% |   -16 | 94.7% → 99.6% | 3,097 → 3,081 | `doRun`     | `Composer\Console\Application`       |
| +20.0% |    +1 |          0.2% |         5 → 6 | `getWidth`  | `Symfony\Component\Console\Terminal` |

##### `getHeight` (`Symfony\Component\Console\Terminal`)

| Change | Delta |      % | Samples | Callee           | Location                             |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------------------ |
| -95.9% |  -162 | 100.0% | 169 → 7 | `initDimensions` | `Symfony\Component\Console\Terminal` |

##### `getSttyColumns` (`Symfony\Component\Console\Terminal`)

| Change | Delta |      % |  Samples | Callee            | Location                             |
| -----: | ----: | -----: | -------: | ----------------- | ------------------------------------ |
| -92.5% |  -161 | 100.0% | 174 → 13 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

##### `initDimensions` (`Symfony\Component\Console\Terminal`)

| Change | Delta |      % |  Samples | Callee                    | Location                             |
| -----: | ----: | -----: | -------: | ------------------------- | ------------------------------------ |
| -92.5% |  -161 | 100.0% | 174 → 13 | `initDimensionsUsingStty` | `Symfony\Component\Console\Terminal` |

##### `initDimensionsUsingStty` (`Symfony\Component\Console\Terminal`)

| Change | Delta |      % |  Samples | Callee           | Location                             |
| -----: | ----: | -----: | -------: | ---------------- | ------------------------------------ |
| -92.5% |  -161 | 100.0% | 174 → 13 | `getSttyColumns` | `Symfony\Component\Console\Terminal` |

##### `(file scope)` (`./profile.php`)

| Change | Delta |             % |       Samples | Callee         | Location                        |
| -----: | ----: | ------------: | ------------: | -------------- | ------------------------------- |
|  -5.1% |  -153 | 99.7% → 99.8% | 3,011 → 2,858 | `run`          | `Composer\Console\Application`  |
| +66.7% |    +2 |   0.1% → 0.2% |         3 → 5 | `__construct`  | `Composer\Console\Application`  |
| -66.7% |    -2 |  0.1% → <0.1% |         3 → 1 | `loadClass`    | `Composer\Autoload\ClassLoader` |
| -50.0% |    -1 |  0.1% → <0.1% |         2 → 1 | `(file scope)` | `./composer/src/bootstrap.php`  |

##### `createComposer` (`Composer\Factory`)

|  Change | Delta |           % |   Samples | Callee                    | Location                                    |
| ------: | ----: | ----------: | --------: | ------------------------- | ------------------------------------------- |
|   -7.6% |   -48 |       94.5% | 633 → 585 | `load`                    | `Composer\Package\Loader\RootPackageLoader` |
|  -18.8% |    -3 | 2.4% → 2.1% |   16 → 13 | `validateSchema`          | `Composer\Json\JsonFile`                    |
| +100.0% |    +2 | 0.3% → 0.6% |     2 → 4 | `createConfig`            | `Composer\Factory`                          |
| removed |    -2 | 0.3% → 0.0% |     2 → 0 | `dispatch`                | `Composer\EventDispatcher\EventDispatcher`  |
|  -50.0% |    -1 | 0.3% → 0.2% |     2 → 1 | `createDefaultInstallers` | `Composer\Factory`                          |

##### `tryComposer` (`Composer\Command\BaseCommand`)

| Change | Delta |      % |   Samples | Callee        | Location                       |
| -----: | ----: | -----: | --------: | ------------- | ------------------------------ |
|  -7.7% |   -51 | 100.0% | 666 → 615 | `getComposer` | `Composer\Console\Application` |

##### `initialize` (`Composer\Command\BaseCommand`)

| Change | Delta |      % |   Samples | Callee        | Location                       |
| -----: | ----: | -----: | --------: | ------------- | ------------------------------ |
|  -7.5% |   -49 | 100.0% | 653 → 604 | `tryComposer` | `Composer\Command\BaseCommand` |

##### `create` (`Composer\Factory`)

| Change | Delta |      % |   Samples | Callee           | Location           |
| -----: | ----: | -----: | --------: | ---------------- | ------------------ |
|  -7.2% |   -48 | 100.0% | 667 → 619 | `createComposer` | `Composer\Factory` |

##### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change | Delta |             % |   Samples | Callee         | Location                                  |
| -----: | ----: | ------------: | --------: | -------------- | ----------------------------------------- |
|  -7.5% |   -47 | 99.2% → 99.3% | 628 → 581 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |
| -33.3% |    -1 |   0.5% → 0.3% |     3 → 2 | `load`         | `Composer\Package\Loader\ArrayLoader`     |

##### `getComposer` (`Composer\Console\Application`)

| Change | Delta |      % |   Samples | Callee   | Location           |
| -----: | ----: | -----: | --------: | -------- | ------------------ |
|  -7.1% |   -47 | 100.0% | 666 → 619 | `create` | `Composer\Factory` |

##### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |             % |   Samples | Callee               | Location                                  |
| -----: | ----: | ------------: | --------: | -------------------- | ----------------------------------------- |
|  -5.8% |   -24 | 65.9% → 67.1% | 414 → 390 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser` |
| -16.4% |    -9 |   8.8% → 7.9% |   55 → 46 | `guessSvnVersion`    | `Composer\Package\Version\VersionGuesser` |
| -14.3% |    -8 |   8.9% → 8.3% |   56 → 48 | `guessHgVersion`     | `Composer\Package\Version\VersionGuesser` |
|  -5.8% |    -6 | 16.4% → 16.7% |  103 → 97 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser` |

##### `doExecute` (`Composer\Util\ProcessExecutor`)

| Change | Delta |      % |   Samples | Callee       | Location                        |
| -----: | ----: | -----: | --------: | ------------ | ------------------------------- |
|  -7.3% |   -46 | 100.0% | 627 → 581 | `runProcess` | `Composer\Util\ProcessExecutor` |

##### `execute` (`Composer\Util\ProcessExecutor`)

| Change | Delta |      % |   Samples | Callee      | Location                        |
| -----: | ----: | -----: | --------: | ----------- | ------------------------------- |
|  -7.3% |   -46 | 100.0% | 627 → 581 | `doExecute` | `Composer\Util\ProcessExecutor` |

##### `run` (`Symfony\Component\Process\Process`)

| Change | Delta |             % |   Samples | Callee  | Location                            |
| -----: | ----: | ------------: | --------: | ------- | ----------------------------------- |
| -52.3% |   -23 |   7.1% → 3.6% |   44 → 21 | `start` | `Symfony\Component\Process\Process` |
|  -4.0% |   -23 | 92.9% → 96.4% | 580 → 557 | `wait`  | `Symfony\Component\Process\Process` |

##### `runProcess` (`Composer\Util\ProcessExecutor`)

|  Change | Delta |           % |   Samples | Callee        | Location                            |
| ------: | ----: | ----------: | --------: | ------------- | ----------------------------------- |
|   -7.4% |   -46 |       99.5% | 624 → 578 | `run`         | `Symfony\Component\Process\Process` |
| removed |    -1 | 0.2% → 0.0% |     1 → 0 | `__construct` | `Symfony\Component\Process\Process` |
|     new |    +1 | 0.0% → 0.2% |     0 → 1 | `loadClass`   | `Composer\Autoload\ClassLoader`     |

##### `call` (`Composer\Util\Silencer`)

| Change | Delta |           % | Samples | Callee     | Location                 |
| -----: | ----: | ----------: | ------: | ---------- | ------------------------ |
| +50.0% |    +3 | 2.4% → 4.1% |   6 → 9 | `suppress` | `Composer\Util\Silencer` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`) ← `run` (`Symfony\Component\Console\Application`) ← `run` (`Composer\Console\Application`) ← `(file scope)` (`./profile.php`)

|  Change | Delta |             % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------: | ----: | ------------: | --------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   +5.1% |   +32 | 16.1% → 17.9% | 630 → 662 | `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                                                                                            |
|  +17.6% |   +23 |   3.3% → 4.2% | 131 → 154 | `isMatchStrictGroups` (`Composer\Pcre\Preg`) ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                           |
|  +11.3% |   +13 |   2.9% → 3.5% | 115 → 128 | `matchAll` (`Composer\Pcre\Preg`) ← `matchAllStrictGroups` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                               |
| +183.3% |   +11 |   0.2% → 0.5% |    6 → 17 | `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                                                                                                                                                                                                        |
| +110.0% |   +11 |   0.3% → 0.6% |   10 → 21 | `normalizePath` (`Composer\Util\Filesystem`) ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                                                                                                                                                         |
|   +7.4% |   +10 |   3.4% → 3.9% | 135 → 145 | `match` (`Composer\Pcre\Preg`) ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                           |
| +100.0% |    +9 |   0.2% → 0.5% |    9 → 18 | `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `scanPaths` ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                                                                                                                                       |
|  +16.7% |    +7 |   1.1% → 1.3% |   42 → 49 | `matchAll` (`Composer\Pcre\Preg`) ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                                                        |
|   +5.2% |    +7 |   3.4% → 3.8% | 134 → 141 | `matchStrictGroups` (`Composer\Pcre\Preg`) ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                     |
|     new |    +5 |   0.0% → 0.1% |     0 → 5 | `enforceNonNullMatches` (`Composer\Pcre\Preg`) ← `matchStrictGroups` ← `isMatchStrictGroups` ← `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `scanPaths` ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                                        |
|  +57.1% |    +4 |   0.2% → 0.3% |    7 → 11 | `(file scope)` (`./vendor/composer/autoload_classmap.php`) ← `getStaticFile` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                                                                                                                                         |
| +200.0% |    +4 |   0.1% → 0.2% |     2 → 6 | `accept` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                                                                         |
| +400.0% |    +4 |  <0.1% → 0.1% |     1 → 5 | `call` (`Composer\Util\Silencer`) ← `filePutContentsIfModified` (`Composer\Util\Filesystem`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                                                                                                                         |
|     new |    +4 |   0.0% → 0.1% |     0 → 4 | `checkOffsetCapture` (`Composer\Pcre\Preg`) ← `match` ← `isMatch` ← `findShortestPath` (`Composer\Util\Filesystem`) ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                                                                                  |
|   +0.9% |    +4 | 10.8% → 11.5% | 423 → 427 | `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                                    |
| +300.0% |    +3 |  <0.1% → 0.1% |     1 → 4 | `__construct` (`Symfony\Component\Finder\SplFileInfo`) ← `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                   |
|     new |    +3 |   0.0% → 0.1% |     0 → 3 | `filesAreEqual` (`Composer\Util\Filesystem`) ← `safeCopy` ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                                                                                                                                                            |
| +200.0% |    +2 |  <0.1% → 0.1% |     1 → 3 | `createComposer` (`Composer\Factory`) ← `create` ← `getComposer` (`Composer\Console\Application`) ← `tryComposer` (`Composer\Command\BaseCommand`) ← `initialize`                                                                                                                                                                                                                                                                                                                                          |
| +100.0% |    +2 |          0.1% |     2 → 4 | `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`)                                                                                                                                                                                                                                                            |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `expandRefs` (`JsonSchema\SchemaStorage`) ← `expandRefs` ← `expandRefs` ← `expandRefs` ← `addSchema` ← `getSchema` ← `resolveRef` ← `resolveRefSchema` ← `checkUndefined` (`JsonSchema\Constraints\Constraint`) ← `check` (`JsonSchema\Constraints\SchemaConstraint`) ← `validate` (`JsonSchema\Validator`) ← `check` ← `validateJsonSchema` (`Composer\Json\JsonFile`) ← `validateSchema` ← `createComposer` (`Composer\Factory`) ← `create` ← `getComposer` (`Composer\Console\Application`) ← truncated |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `run` (`Symfony\Component\Console\Application`) ← `run` (`Composer\Console\Application`) ← `(file scope)` (`./profile.php`)

|  Change | Delta |           % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------: | ----: | ----------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -95.9% |  -162 | 4.3% → 0.2% |   169 → 7 | `readFromProcess` (`Symfony\Component\Console\Terminal`) ← `getSttyColumns` ← `initDimensionsUsingStty` ← `initDimensions` ← `getHeight`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -16.4% |   -38 | 5.9% → 5.2% | 232 → 194 | `call` (`Composer\Util\Silencer`) ← `doRun` (`Composer\Console\Application`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|   -9.7% |   -19 | 5.0% → 4.8% | 196 → 177 | `skipString` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`)                                                                                                                                                                                                |
|   -6.5% |   -13 |        5.1% | 201 → 188 | `pregMatch` (`Composer\Pcre\Preg`) ← `match` ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`) ← `run` (`Symfony\Component\Console\Application`) ← `run` (`Composer\Console\Application`) ← truncated |
|  -21.6% |   -11 | 1.3% → 1.1% |   51 → 40 | `__construct` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`) ← `getChildren` ← `getChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`) ← `run` (`Symfony\Component\Console\Application`) ← `run` (`Composer\Console\Application`) ← truncated                                       |
|  -83.3% |   -10 | 0.3% → 0.1% |    12 → 2 | `replaceCallback` (`Composer\Pcre\Preg`) ← `normalizePath` (`Composer\Util\Filesystem`) ← `findShortestPath` ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`)                                                                                                                                                                                                                                                                    |
|  -13.8% |    -9 | 1.7% → 1.5% |   65 → 56 | `pregMatch` (`Composer\Pcre\Preg`) ← `match` ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`)                                                                                                        |
|   -8.1% |    -8 |        2.5% |   99 → 91 | `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`)                                                                                                                                                                                                     |
|  -57.1% |    -8 | 0.4% → 0.2% |    14 → 6 | `next` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`)                                                                                                                                                                                                                                                          |
|   -7.7% |    -7 |        2.3% |   91 → 84 | `checkOffsetCapture` (`Composer\Pcre\Preg`) ← `match` ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`)                                                                                               |
|   -2.7% |    -7 | 6.5% → 6.7% | 256 → 249 | `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`) ← `readPipes` (`Symfony\Component\Process\Process`) ← `wait` ← `run` ← `runProcess` (`Composer\Util\ProcessExecutor`) ← `doExecute` ← `execute` ← `guessGitVersion` (`Composer\Package\Version\VersionGuesser`) ← `guessVersion` ← `load` (`Composer\Package\Loader\RootPackageLoader`) ← `createComposer` (`Composer\Factory`) ← `create` ← `getComposer` (`Composer\Console\Application`) ← `tryComposer` (`Composer\Command\BaseCommand`) ← `initialize` ← `run` (`Symfony\Component\Console\Command\Command`) ← truncated                                                                                  |
|  -75.0% |    -6 | 0.2% → 0.1% |     8 → 2 | `replace` (`Composer\Pcre\Preg`) ← `getStaticFile` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`)                                                                                                                                                                                                                                                                                                                                              |
|  -75.0% |    -6 | 0.2% → 0.1% |     8 → 2 | `start` (`Symfony\Component\Process\Process`) ← `run` ← `runProcess` (`Composer\Util\ProcessExecutor`) ← `doExecute` ← `execute` ← `versionFromGitTags` (`Composer\Package\Version\VersionGuesser`) ← `guessGitVersion` ← `guessVersion` ← `load` (`Composer\Package\Loader\RootPackageLoader`) ← `createComposer` (`Composer\Factory`) ← `create` ← `getComposer` (`Composer\Console\Application`) ← `tryComposer` (`Composer\Command\BaseCommand`) ← `initialize` ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← truncated                                                                            |
|   -3.6% |    -5 | 3.5% → 3.6% | 138 → 133 | `enforceNonNullMatches` (`Composer\Pcre\Preg`) ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`)                                                                                                      |
|   -7.8% |    -5 |        1.6% |   64 → 59 | `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`)                                                                                                                                                                                                                                                                                                                                    |
|  -50.0% |    -5 | 0.3% → 0.1% |    10 → 5 | `start` (`Symfony\Component\Process\Process`) ← `run` ← `runProcess` (`Composer\Util\ProcessExecutor`) ← `doExecute` ← `execute` ← `guessGitVersion` (`Composer\Package\Version\VersionGuesser`) ← `guessVersion` ← `load` (`Composer\Package\Loader\RootPackageLoader`) ← `createComposer` (`Composer\Factory`) ← `create` ← `getComposer` (`Composer\Console\Application`) ← `tryComposer` (`Composer\Command\BaseCommand`) ← `initialize` ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← truncated                                                                                         |
|  -22.2% |    -4 | 0.5% → 0.4% |   18 → 14 | `findShortestPath` (`Composer\Util\Filesystem`) ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`)                                                                                                                                                                                                                                                                                                                                 |
|   -9.1% |    -4 |        1.1% |   44 → 40 | `hasChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`) ← `hasChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`)                                                                                                                                                              |
|   -4.3% |    -4 |        2.4% |   93 → 89 | `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`) ← `readPipes` (`Symfony\Component\Process\Process`) ← `wait` ← `run` ← `runProcess` (`Composer\Util\ProcessExecutor`) ← `doExecute` ← `execute` ← `guessFossilVersion` (`Composer\Package\Version\VersionGuesser`) ← `guessVersion` ← `load` (`Composer\Package\Loader\RootPackageLoader`) ← `createComposer` (`Composer\Factory`) ← `create` ← `getComposer` (`Composer\Console\Application`) ← `tryComposer` (`Composer\Command\BaseCommand`) ← `initialize` ← `run` (`Symfony\Component\Console\Command\Command`) ← truncated                                                                               |
| removed |    -4 | 0.1% → 0.0% |     4 → 0 | `start` (`Symfony\Component\Process\Process`) ← `run` ← `runProcess` (`Composer\Util\ProcessExecutor`) ← `doExecute` ← `execute` ← `guessHgVersion` (`Composer\Package\Version\VersionGuesser`) ← `guessVersion` ← `load` (`Composer\Package\Loader\RootPackageLoader`) ← `createComposer` (`Composer\Factory`) ← `create` ← `getComposer` (`Composer\Console\Application`) ← `tryComposer` (`Composer\Command\BaseCommand`) ← `initialize` ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← truncated                                                                                          |
