# Wall time, CPU, memory growth, and peak memory growth profile

Spent 1.05s, kept the CPU busy for 1.04s, raised memory use by 8.8 MiB, and raised peak memory use by 9.52 MiB.

| Category         |     % |    Time | CPU time | Memory growth | Peak memory growth |
| ---------------- | ----: | ------: | -------: | ------------: | -----------------: |
| Ours             | 81.1% | 849.4ms |  841.5ms |     -36.2 MiB |           8.73 MiB |
| Standard library | 18.9% | 198.0ms |  200.8ms |        45 MiB |            794 KiB |
| Unknown          | <0.1% |   0.1ms |    0.1ms |      6.87 KiB |             12 KiB |
| Native           | <0.1% |   1.0µs |    1.0µs |         128 B |                0 B |

## Wall time

### Hottest functions

#### Self time

Functions with the most wall time spent within the function body, excluding callees.

|     % |    Time |   Calls |   Mean | Function                | Location                                    |
| ----: | ------: | ------: | -----: | ----------------------- | ------------------------------------------- |
| 13.0% | 136.6ms | 116,846 |  1.2µs | `match`                 | `Composer\Pcre\Preg`                        |
| 12.2% | 127.9ms | 112,666 |  1.1µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                        |
| 11.4% | 119.0ms |     660 |  0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  8.1% |  84.6ms | 116,846 |  0.7µs | `pregMatch`             | `Composer\Pcre\Preg`                        |
|  7.9% |  83.1ms | 112,666 |  0.7µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                        |
|  7.7% |  80.9ms | 109,496 |  0.7µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  4.8% |  50.5ms | 118,310 |  0.4µs | `preg_match`            | `<unknown>`                                 |
|  4.0% |  41.8ms | 118,166 |  0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                        |
|  3.8% |  40.1ms | 112,666 |  0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                        |
|  3.1% |  32.0ms |  94,500 |  0.3µs | `strlen`                | `<unknown>`                                 |
|  3.0% |  31.6ms |     225 |  0.1ms | `{closure}`             | `Composer\Autoload`                         |
|  2.9% |  30.9ms |     660 | 46.8µs | `php_strip_whitespace`  | `<unknown>`                                 |
|  1.5% |  16.0ms |  23,586 |  0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.1% |  11.6ms |  31,859 |  0.4µs | `substr`                | `<unknown>`                                 |
|  1.0% |  10.7ms |   1,331 |  8.1µs | `preg_match_all`        | `<unknown>`                                 |
|  1.0% |  10.0ms |     623 | 16.0µs | `findShortestPath`      | `Composer\Util\Filesystem`                  |
|  0.9% |   9.7ms |   2,858 |  3.4µs | `next`                  | `FilterIterator`                            |
|  0.9% |   9.2ms |   2,509 |  3.7µs | `normalizePath`         | `Composer\Util\Filesystem`                  |
|  0.6% |   6.2ms |  16,881 |  0.4µs | `strpos`                | `<unknown>`                                 |
|  0.5% |   5.7ms |     660 |  8.6µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`  |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|     % |    Time |   Calls |   Mean | Function                | Location                                       |
| ----: | ------: | ------: | -----: | ----------------------- | ---------------------------------------------- |
| 13.0% | 136.6ms | 116,846 |  1.2µs | `match`                 | `Composer\Pcre\Preg`                           |
| 12.2% | 127.9ms | 112,666 |  1.1µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
| 11.4% | 119.0ms |     660 |  0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  8.1% |  84.6ms | 116,846 |  0.7µs | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  7.9% |  83.1ms | 112,666 |  0.7µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  7.7% |  80.9ms | 109,496 |  0.7µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  4.0% |  41.8ms | 118,166 |  0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  3.8% |  40.1ms | 112,666 |  0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  3.0% |  31.6ms |     225 |  0.1ms | `{closure}`             | `Composer\Autoload`                            |
|  1.5% |  16.0ms |  23,586 |  0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  1.0% |  10.0ms |     623 | 16.0µs | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  0.9% |   9.2ms |   2,509 |  3.7µs | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  0.5% |   5.7ms |     660 |  8.6µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.5% |   5.1ms |       3 |  1.7ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.4% |   3.8ms |   3,221 |  1.2µs | `replaceCallback`       | `Composer\Pcre\Preg`                           |
|  0.3% |   3.2ms |   4,180 |  0.8µs | `isMatch`               | `Composer\Pcre\Preg`                           |
|  0.3% |   3.1ms |     660 |  4.7µs | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |   2.9ms |   1,320 |  2.2µs | `matchAll`              | `Composer\Pcre\Preg`                           |
|  0.2% |   2.4ms |   2,507 |  0.9µs | `isAbsolutePath`        | `Composer\Util\Filesystem`                     |
|  0.2% |   2.3ms |     624 |  3.6µs | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`          |

###### Standard library

|    % |   Time |   Calls |   Mean | Function                | Location                     |
| ---: | -----: | ------: | -----: | ----------------------- | ---------------------------- |
| 4.8% | 50.5ms | 118,310 |  0.4µs | `preg_match`            | `<unknown>`                  |
| 3.1% | 32.0ms |  94,500 |  0.3µs | `strlen`                | `<unknown>`                  |
| 2.9% | 30.9ms |     660 | 46.8µs | `php_strip_whitespace`  | `<unknown>`                  |
| 1.1% | 11.6ms |  31,859 |  0.4µs | `substr`                | `<unknown>`                  |
| 1.0% | 10.7ms |   1,331 |  8.1µs | `preg_match_all`        | `<unknown>`                  |
| 0.9% |  9.7ms |   2,858 |  3.4µs | `next`                  | `FilterIterator`             |
| 0.6% |  6.2ms |  16,881 |  0.4µs | `strpos`                | `<unknown>`                  |
| 0.3% |  2.9ms |     844 |  3.5µs | `hasChildren`           | `RecursiveDirectoryIterator` |
| 0.3% |  2.9ms |   7,655 |  0.4µs | `strtr`                 | `<unknown>`                  |
| 0.3% |  2.8ms |      46 |  0.1ms | `stream_select`         | `<unknown>`                  |
| 0.3% |  2.6ms |      10 |  0.3ms | `proc_open`             | `<unknown>`                  |
| 0.2% |  2.5ms |      18 |  0.1ms | `stream_get_contents`   | `<unknown>`                  |
| 0.2% |  2.2ms |     681 |  3.3µs | `realpath`              | `<unknown>`                  |
| 0.2% |  1.8ms |   5,056 |  0.4µs | `current`               | `IteratorIterator`           |
| 0.2% |  1.8ms |   4,786 |  0.4µs | `dirname`               | `<unknown>`                  |
| 0.2% |  1.7ms |     153 | 11.0µs | `__construct`           | `RecursiveDirectoryIterator` |
| 0.2% |  1.6ms |   3,228 |  0.5µs | `preg_replace_callback` | `<unknown>`                  |
| 0.1% |  1.5ms |   3,422 |  0.4µs | `explode`               | `<unknown>`                  |
| 0.1% |  1.3ms |   3,302 |  0.4µs | `implode`               | `<unknown>`                  |
| 0.1% |  1.3ms |   3,867 |  0.3µs | `valid`                 | `IteratorIterator`           |

#### Total time

Functions with the most wall time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % |    Time |   Calls |    Mean | Function              | Location                                       |
| -----: | ------: | ------: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |   1.05s |       1 |   1.05s | `main()`              | `<unknown>`                                    |
|  99.5% |   1.04s |       1 |   1.04s | `run`                 | `Composer\Console\Application`                 |
|  99.5% |   1.04s |       1 |   1.04s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.2% |   1.04s |       1 |   1.04s | `doRun`               | `Composer\Console\Application`                 |
|  97.3% |   1.02s |       1 |   1.02s | `doRun`               | `Symfony\Component\Console\Application`        |
|  97.3% |   1.02s |       1 |   1.02s | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  97.3% |   1.02s |       1 |   1.02s | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  93.7% | 981.9ms |       1 | 981.9ms | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  93.7% | 981.6ms |       1 | 981.6ms | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  87.0% | 911.3ms |       3 | 303.8ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  81.5% | 853.6ms |     660 |   1.3ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  76.1% | 797.5ms |     660 |   1.2ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  58.9% | 616.7ms | 109,496 |   5.6µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  52.7% | 551.5ms | 112,666 |   4.9µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  44.7% | 468.4ms | 112,666 |   4.2µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  29.8% | 311.7ms | 116,846 |   2.7µs | `match`               | `Composer\Pcre\Preg`                           |
|  12.8% | 133.8ms | 116,846 |   1.1µs | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   6.3% |  66.0ms |     624 |   0.1ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   4.8% |  50.5ms | 118,310 |   0.4µs | `preg_match`          | `<unknown>`                                    |
|   4.3% |  45.0ms |     623 |   0.1ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|      % |    Time |   Calls |    Mean | Function              | Location                                       |
| -----: | ------: | ------: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |   1.05s |       1 |   1.05s | `main()`              | `<unknown>`                                    |
|  99.5% |   1.04s |       1 |   1.04s | `run`                 | `Composer\Console\Application`                 |
|  99.5% |   1.04s |       1 |   1.04s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.2% |   1.04s |       1 |   1.04s | `doRun`               | `Composer\Console\Application`                 |
|  97.3% |   1.02s |       1 |   1.02s | `doRun`               | `Symfony\Component\Console\Application`        |
|  97.3% |   1.02s |       1 |   1.02s | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  97.3% |   1.02s |       1 |   1.02s | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  93.7% | 981.9ms |       1 | 981.9ms | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  93.7% | 981.6ms |       1 | 981.6ms | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  87.0% | 911.3ms |       3 | 303.8ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  81.5% | 853.6ms |     660 |   1.3ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  76.1% | 797.5ms |     660 |   1.2ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  58.9% | 616.7ms | 109,496 |   5.6µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  52.7% | 551.5ms | 112,666 |   4.9µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  44.7% | 468.4ms | 112,666 |   4.2µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  29.8% | 311.7ms | 116,846 |   2.7µs | `match`               | `Composer\Pcre\Preg`                           |
|  12.8% | 133.8ms | 116,846 |   1.1µs | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   6.3% |  66.0ms |     624 |   0.1ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   4.3% |  45.0ms |     623 |   0.1ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |
|   4.0% |  41.8ms | 118,166 |   0.4µs | `checkOffsetCapture`  | `Composer\Pcre\Preg`                           |

###### Standard library

|    % |   Time |   Calls |   Mean | Function                | Location                     |
| ---: | -----: | ------: | -----: | ----------------------- | ---------------------------- |
| 4.8% | 50.5ms | 118,310 |  0.4µs | `preg_match`            | `<unknown>`                  |
| 3.2% | 33.5ms |   2,858 | 11.7µs | `next`                  | `FilterIterator`             |
| 3.1% | 32.0ms |  94,500 |  0.3µs | `strlen`                | `<unknown>`                  |
| 2.9% | 30.9ms |     660 | 46.8µs | `php_strip_whitespace`  | `<unknown>`                  |
| 1.1% | 11.6ms |  31,859 |  0.4µs | `substr`                | `<unknown>`                  |
| 1.0% | 10.7ms |   1,331 |  8.1µs | `preg_match_all`        | `<unknown>`                  |
| 0.6% |  6.2ms |  16,881 |  0.4µs | `strpos`                | `<unknown>`                  |
| 0.3% |  2.9ms |     844 |  3.5µs | `hasChildren`           | `RecursiveDirectoryIterator` |
| 0.3% |  2.9ms |   7,655 |  0.4µs | `strtr`                 | `<unknown>`                  |
| 0.3% |  2.8ms |      46 |  0.1ms | `stream_select`         | `<unknown>`                  |
| 0.3% |  2.6ms |      10 |  0.3ms | `proc_open`             | `<unknown>`                  |
| 0.2% |  2.5ms |      18 |  0.1ms | `stream_get_contents`   | `<unknown>`                  |
| 0.2% |  2.2ms |     681 |  3.3µs | `realpath`              | `<unknown>`                  |
| 0.2% |  1.9ms |     150 | 13.0µs | `getChildren`           | `RecursiveDirectoryIterator` |
| 0.2% |  1.8ms |   5,056 |  0.4µs | `current`               | `IteratorIterator`           |
| 0.2% |  1.8ms |   4,786 |  0.4µs | `dirname`               | `<unknown>`                  |
| 0.2% |  1.7ms |   3,228 |  0.5µs | `preg_replace_callback` | `<unknown>`                  |
| 0.2% |  1.7ms |     153 | 11.0µs | `__construct`           | `RecursiveDirectoryIterator` |
| 0.2% |  1.6ms |     162 | 10.1µs | `rewind`                | `FilterIterator`             |
| 0.1% |  1.5ms |   3,422 |  0.4µs | `explode`               | `<unknown>`                  |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % |  Time | Calls | Caller   | Location    |
| -----: | ----: | ----: | -------- | ----------- |
| 100.0% | 1.04s |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Caller | Location                       |
| -----: | ----: | ----: | ------ | ------------------------------ |
| 100.0% | 1.04s |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % |  Time | Calls | Caller | Location                                |
| -----: | ----: | ----: | ------ | --------------------------------------- |
| 100.0% | 1.04s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Caller  | Location                       |
| -----: | ----: | ----: | ------- | ------------------------------ |
| 100.0% | 1.02s |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Caller  | Location                                |
| -----: | ----: | ----: | ------- | --------------------------------------- |
| 100.0% | 1.02s |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % |  Time | Calls | Caller         | Location                                |
| -----: | ----: | ----: | -------------- | --------------------------------------- |
| 100.0% | 1.02s |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |    Time | Calls | Caller | Location                                    |
| -----: | ------: | ----: | ------ | ------------------------------------------- |
| 100.0% | 981.9ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % |    Time | Calls | Caller    | Location                               |
| -----: | ------: | ----: | --------- | -------------------------------------- |
| 100.0% | 981.6ms |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % |    Time | Calls | Caller | Location                              |
| -----: | ------: | ----: | ------ | ------------------------------------- |
| 100.0% | 911.3ms |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % |    Time | Calls | Caller      | Location                                       |
| -----: | ------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 853.6ms |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % |    Time | Calls | Caller        | Location                                   |
| -----: | ------: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 797.5ms |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Caller        | Location                                    |
| ----: | ------: | ------: | ------------- | ------------------------------------------- |
| 99.9% | 616.3ms | 109,466 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |   0.5ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Caller            | Location                                       |
| ----: | ------: | ------: | ----------------- | ---------------------------------------------- |
| 97.1% | 535.8ms | 109,496 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  2.2% |  12.2ms |   2,509 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.6% |   3.6ms |     660 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |  26.0µs |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % |    Time |   Calls | Caller                | Location             |
| -----: | ------: | ------: | --------------------- | -------------------- |
| 100.0% | 468.4ms | 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Caller              | Location             |
| ----: | ------: | ------: | ------------------- | -------------------- |
| 96.4% | 300.4ms | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.6% |  11.3ms |   4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % |    Time |   Calls | Caller  | Location             |
| -----: | ------: | ------: | ------- | -------------------- |
| 100.0% | 133.8ms | 116,846 | `match` | `Composer\Pcre\Preg` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|      % |   Time | Calls | Caller | Location                              |
| -----: | -----: | ----: | ------ | ------------------------------------- |
| 100.0% | 66.0ms |   624 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `preg_match` (`<unknown>`)

|     % |   Time |   Calls | Caller         | Location                                                       |
| ----: | -----: | ------: | -------------- | -------------------------------------------------------------- |
| 97.4% | 49.2ms | 116,846 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
|  1.8% |  0.9ms |   1,354 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  0.2% |  0.1ms |      48 | `validateName` | `Symfony\Component\Console\Command\Command`                    |
|  0.2% |  0.1ms |       4 | `normalize`    | `Composer\Semver\VersionParser`                                |
|  0.2% |  0.1ms |      40 | `parse`        | `JsonSchema\Uri\UriResolver`                                   |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|      % |   Time | Calls | Caller        | Location                              |
| -----: | -----: | ----: | ------------- | ------------------------------------- |
| 100.0% | 45.0ms |   623 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

###### `checkOffsetCapture` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Caller     | Location             |
| ----: | -----: | ------: | ---------- | -------------------- |
| 98.8% | 41.3ms | 116,846 | `match`    | `Composer\Pcre\Preg` |
|  1.2% |  0.5ms |   1,320 | `matchAll` | `Composer\Pcre\Preg` |

###### `next` (`FilterIterator`)

|      % |   Time | Calls | Caller      | Location                                       |
| -----: | -----: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 33.5ms |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  85.2% | 28.6ms | 2,198 | `next`      | `FilterIterator`                               |

###### `strlen` (`<unknown>`)

|     % |   Time |  Calls | Caller             | Location                                    |
| ----: | -----: | -----: | ------------------ | ------------------------------------------- |
| 97.1% | 31.1ms | 91,802 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  2.0% |  0.6ms |  1,869 | `findShortestPath` | `Composer\Util\Filesystem`                  |
|  0.7% |  0.2ms |    660 | `__construct`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% | 38.0µs |     97 | `array_filter`     | `<unknown>`                                 |
| <0.1% | 11.0µs |     30 | `skipHeredoc`      | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `php_strip_whitespace` (`<unknown>`)

|      % |   Time | Calls | Caller        | Location                                   |
| -----: | -----: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 30.9ms |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `substr` (`<unknown>`)

|     % |  Time |  Calls | Caller             | Location                                       |
| ----: | ----: | -----: | ------------------ | ---------------------------------------------- |
| 80.9% | 9.4ms | 26,003 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  6.3% | 0.7ms |  1,886 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  3.8% | 0.4ms |  1,246 | `findShortestPath` | `Composer\Util\Filesystem`                     |
|  2.3% | 0.3ms |    660 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.1% | 0.2ms |    660 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_match_all` (`<unknown>`)

|     % |   Time | Calls | Caller                  | Location                                              |
| ----: | -----: | ----: | ----------------------- | ----------------------------------------------------- |
| 99.1% | 10.6ms | 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  0.7% |  0.1ms |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.2% | 17.0µs |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `strpos` (`<unknown>`)

|     % |  Time | Calls | Caller             | Location                                       |
| ----: | ----: | ----: | ------------------ | ---------------------------------------------- |
| 29.5% | 1.8ms | 5,018 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| 26.9% | 1.7ms | 4,763 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 17.1% | 1.1ms | 3,130 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
|  9.0% | 0.6ms | 1,320 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  9.0% | 0.6ms | 1,320 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `hasChildren` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 2.9ms |   844 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `strtr` (`<unknown>`)

|     % |  Time | Calls | Caller             | Location                                       |
| ----: | ----: | ----: | ------------------ | ---------------------------------------------- |
| 40.2% | 1.2ms | 3,517 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 31.8% | 0.9ms | 2,509 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  9.2% | 0.3ms |   660 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  8.4% | 0.2ms |   625 | `addClass`         | `Composer\ClassMapGenerator\ClassMap`          |
|  4.9% | 0.1ms |     1 | `getStaticFile`    | `Composer\Autoload\AutoloadGenerator`          |

###### `stream_select` (`<unknown>`)

|     % |   Time | Calls | Caller         | Location                                        |
| ----: | -----: | ----: | -------------- | ----------------------------------------------- |
| 98.5% |  2.8ms |    38 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes`     |
|  1.5% | 41.0µs |     8 | `write`        | `Symfony\Component\Process\Pipes\AbstractPipes` |

###### `proc_open` (`<unknown>`)

|     % |  Time | Calls | Caller            | Location                             |
| ----: | ----: | ----: | ----------------- | ------------------------------------ |
| 78.3% | 2.1ms |     8 | `start`           | `Symfony\Component\Process\Process`  |
| 21.7% | 0.6ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `stream_get_contents` (`<unknown>`)

|     % |   Time | Calls | Caller            | Location                             |
| ----: | -----: | ----: | ----------------- | ------------------------------------ |
| 99.3% |  2.5ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |
|  0.5% | 13.0µs |     8 | `getOutput`       | `Symfony\Component\Process\Process`  |
|  0.2% |  5.0µs |     8 | `getErrorOutput`  | `Symfony\Component\Process\Process`  |

###### `realpath` (`<unknown>`)

|     % |  Time | Calls | Caller           | Location                                       |
| ----: | ----: | ----: | ---------------- | ---------------------------------------------- |
| 99.0% | 2.2ms |   663 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% | 6.0µs |     1 | `translate`      | `JsonSchema\Uri\UriRetriever`                  |
|  0.2% | 5.0µs |     5 | `createComposer` | `Composer\Factory`                             |
|  0.2% | 5.0µs |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% | 4.0µs |     4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`          |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 1.9ms |   150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `current` (`IteratorIterator`)

|     % |  Time | Calls | Caller      | Location                                                   |
| ----: | ----: | ----: | ----------- | ---------------------------------------------------------- |
| 42.3% | 0.8ms | 2,186 | `next`      | `FilterIterator`                                           |
| 19.0% | 0.3ms |   844 | `accept`    | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |
| 15.3% | 0.3ms |   694 | `accept`    | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |
| 12.2% | 0.2ms |   660 | `accept`    | `Symfony\Component\Finder\Iterator\PathFilterIterator`     |
| 11.1% | 0.2ms |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator`             |

###### `dirname` (`<unknown>`)

|     % |  Time | Calls | Caller                      | Location                              |
| ----: | ----: | ----: | --------------------------- | ------------------------------------- |
| 99.3% | 1.7ms | 4,763 | `findShortestPath`          | `Composer\Util\Filesystem`            |
|  0.3% | 6.0µs |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`          |
|  0.2% | 4.0µs |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator` |
|  0.1% | 1.0µs |     1 | `createComposer`            | `Composer\Factory`                    |
|  0.1% | 1.0µs |     1 | `findShortestPathCode`      | `Composer\Util\Filesystem`            |

###### `preg_replace_callback` (`<unknown>`)

|     % |  Time | Calls | Caller                | Location                            |
| ----: | ----: | ----: | --------------------- | ----------------------------------- |
| 96.3% | 1.6ms | 3,221 | `replaceCallback`     | `Composer\Pcre\Preg`                |
|  3.7% | 0.1ms |     7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `__construct` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 1.7ms |   153 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `rewind` (`FilterIterator`)

|     % |  Time | Calls | Caller      | Location                                       |
| ----: | ----: | ----: | ----------- | ---------------------------------------------- |
| 80.0% | 1.3ms |   147 | `next`      | `FilterIterator`                               |
| 20.0% | 0.3ms |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 17.7% | 0.3ms |    12 | `rewind`    | `FilterIterator`                               |

###### `explode` (`<unknown>`)

|     % |   Time | Calls | Caller                | Location                                          |
| ----: | -----: | ----: | --------------------- | ------------------------------------------------- |
| 68.1% |  1.0ms | 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 23.4% |  0.4ms |   660 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  6.1% |  0.1ms |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  1.5% | 23.0µs |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.4% |  6.0µs |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % |  Time | Calls | Callee            | Location                                  |
| ----: | ----: | ----: | ----------------- | ----------------------------------------- |
| 99.5% | 1.04s |     1 | `run`             | `Composer\Console\Application`            |
|  0.2% | 1.7ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.1% | 1.5ms |     1 | `includeIfExists` | `<unknown>`                               |
|  0.1% | 1.0ms |     1 | `__construct`     | `Composer\Console\Application`            |
|  0.1% | 0.6ms |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % |  Time | Calls | Callee | Location                                |
| -----: | ----: | ----: | ------ | --------------------------------------- |
| 100.0% | 1.04s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|     % |   Time | Calls | Callee        | Location                                |
| ----: | -----: | ----: | ------------- | --------------------------------------- |
| 99.7% |  1.04s |     1 | `doRun`       | `Composer\Console\Application`          |
|  0.2% |  1.8ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
|  0.1% |  1.4ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
| <0.1% |  0.1ms |     1 | `configureIO` | `Symfony\Component\Console\Application` |
| <0.1% | 29.0µs |     2 | `putenv`      | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % |   Time | Calls | Callee               | Location                                     |
| ----: | -----: | ----: | -------------------- | -------------------------------------------- |
| 98.1% |  1.02s |     1 | `doRun`              | `Symfony\Component\Console\Application`      |
|  1.6% | 16.5ms |     2 | `find`               | `Symfony\Component\Console\Application`      |
|  0.2% |  2.5ms |     9 | `loadClass`          | `Composer\Autoload\ClassLoader`              |
| <0.1% |  0.3ms |     2 | `call`               | `Composer\Util\Silencer`                     |
| <0.1% | 47.0µs |     6 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRun` (`Symfony\Component\Console\Application`)

|     % |   Time | Calls | Callee               | Location                                     |
| ----: | -----: | ----: | -------------------- | -------------------------------------------- |
| 99.9% |  1.02s |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
| <0.1% |  0.2ms |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
| <0.1% |  0.2ms |     1 | `find`               | `Symfony\Component\Console\Application`      |
| <0.1% |  0.1ms |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
| <0.1% | 11.0µs |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |   Time | Calls | Callee        | Location                                     |
| -----: | -----: | ----: | ------------- | -------------------------------------------- |
| 100.0% |  1.02s |     1 | `run`         | `Symfony\Component\Console\Command\Command`  |
|  <0.1% | 21.0µs |     1 | `getIterator` | `Symfony\Component\Console\Helper\HelperSet` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % |    Time | Calls | Callee                       | Location                                    |
| ----: | ------: | ----: | ---------------------------- | ------------------------------------------- |
| 96.4% | 981.9ms |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  3.6% |  36.8ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |   0.2ms |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |  29.0µs |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% |   9.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |    Time | Calls | Callee      | Location                                   |
| -----: | ------: | ----: | ----------- | ------------------------------------------ |
| 100.0% | 981.6ms |     1 | `dump`      | `Composer\Autoload\AutoloadGenerator`      |
|  <0.1% |   0.1ms |     2 | `write`     | `Composer\IO\ConsoleIO`                    |
|  <0.1% |  43.0µs |     9 | `getOption` | `Symfony\Component\Console\Input\Input`    |
|  <0.1% |  39.0µs |     1 | `loadClass` | `Composer\Autoload\ClassLoader`            |
|  <0.1% |  37.0µs |     1 | `dispatch`  | `Composer\EventDispatcher\EventDispatcher` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % |    Time | Calls | Callee                      | Location                                       |
| ----: | ------: | ----: | --------------------------- | ---------------------------------------------- |
| 92.8% | 911.3ms |     3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  6.7% |  66.0ms |   624 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |   1.4ms |     1 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
| <0.1% |   0.4ms |     6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
| <0.1% |   0.3ms |   624 | `var_export`                | `<unknown>`                                    |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % |    Time | Calls | Callee           | Location                                       |
| ----: | ------: | ----: | ---------------- | ---------------------------------------------- |
| 93.7% | 853.6ms |   660 | `findClasses`    | `Composer\ClassMapGenerator\PhpFileParser`     |
|  3.7% |  33.5ms |   660 | `next`           | `FilterIterator`                               |
|  1.1% |  10.0ms |   660 | `normalizePath`  | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |   2.2ms |   663 | `realpath`       | `<unknown>`                                    |
|  0.2% |   1.9ms |   660 | `isAbsolutePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % |    Time | Calls | Callee                 | Location                                    |
| ----: | ------: | ----: | ---------------------- | ------------------------------------------- |
| 93.4% | 797.5ms |   660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  3.6% |  30.9ms |   660 | `php_strip_whitespace` | `<unknown>`                                 |
|  1.3% |  11.2ms |   660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  0.6% |   4.9ms |   660 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.1% |   0.8ms |   660 | `__construct`          | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Callee       | Location                                    |
| ----: | ------: | ------: | ------------ | ------------------------------------------- |
| 77.3% | 616.3ms | 109,466 | `match`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  3.9% |  31.1ms |  91,802 | `strlen`     | `<unknown>`                                 |
|  2.1% |  16.8ms |  23,586 | `skipString` | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.2% |   9.4ms |  26,003 | `substr`     | `<unknown>`                                 |
|  0.3% |   2.4ms |     602 | `isMatch`    | `Composer\Pcre\Preg`                        |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Callee                | Location             |
| ----: | ------: | ------: | --------------------- | -------------------- |
| 86.9% | 535.8ms | 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Callee              | Location             |
| ----: | ------: | ------: | ------------------- | -------------------- |
| 84.9% | 468.4ms | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Callee                  | Location             |
| ----: | ------: | ------: | ----------------------- | -------------------- |
| 64.1% | 300.4ms | 112,666 | `match`                 | `Composer\Pcre\Preg` |
|  8.6% |  40.1ms | 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Callee               | Location             |
| ----: | ------: | ------: | -------------------- | -------------------- |
| 42.9% | 133.8ms | 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
| 13.3% |  41.3ms | 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Callee       | Location    |
| ----: | -----: | ------: | ------------ | ----------- |
| 36.8% | 49.2ms | 116,846 | `preg_match` | `<unknown>` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|     % |   Time | Calls | Callee             | Location                   |
| ----: | -----: | ----: | ------------------ | -------------------------- |
| 68.2% | 45.0ms |   623 | `findShortestPath` | `Composer\Util\Filesystem` |
| 23.6% | 15.6ms | 1,247 | `normalizePath`    | `Composer\Util\Filesystem` |
|  3.5% |  2.3ms | 1,247 | `isAbsolutePath`   | `Composer\Util\Filesystem` |
|  0.8% |  0.5ms | 1,248 | `strpos`           | `<unknown>`                |
|  0.5% |  0.3ms |   624 | `var_export`       | `<unknown>`                |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|     % |   Time | Calls | Callee           | Location                   |
| ----: | -----: | ----: | ---------------- | -------------------------- |
| 35.0% | 15.8ms | 1,246 | `normalizePath`  | `Composer\Util\Filesystem` |
| 25.6% | 11.5ms | 3,517 | `isMatch`        | `Composer\Pcre\Preg`       |
|  3.9% |  1.7ms | 4,763 | `dirname`        | `<unknown>`                |
|  3.7% |  1.7ms | 4,763 | `strpos`         | `<unknown>`                |
|  2.9% |  1.3ms | 1,246 | `isAbsolutePath` | `Composer\Util\Filesystem` |

###### `next` (`FilterIterator`)

|     % |   Time | Calls | Callee        | Location                                                           |
| ----: | -----: | ----: | ------------- | ------------------------------------------------------------------ |
| 85.2% | 28.6ms | 2,198 | `next`        | `FilterIterator`                                                   |
| 13.0% |  4.4ms |   838 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  8.5% |  2.9ms |   691 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |
|  7.9% |  2.6ms |   691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  7.7% |  2.6ms |   147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `getChildren` (`RecursiveDirectoryIterator`)

|     % |  Time | Calls | Callee        | Location                                                       |
| ----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 91.8% | 1.8ms |   150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `preg_replace_callback` (`<unknown>`)

|    % |  Time | Calls | Callee               | Location          |
| ---: | ----: | ----: | -------------------- | ----------------- |
| 5.7% | 0.1ms |     3 | `Composer\{closure}` | `Composer\Config` |

###### `rewind` (`FilterIterator`)

|     % |  Time | Calls | Callee    | Location                                                           |
| ----: | ----: | ----: | --------- | ------------------------------------------------------------------ |
| 40.2% | 0.7ms |   153 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 17.7% | 0.3ms |    12 | `rewind`  | `FilterIterator`                                                   |
| 11.5% | 0.2ms |   153 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  4.0% | 0.1ms |   153 | `valid`   | `DirectoryIterator`                                                |
|  3.9% | 0.1ms |   153 | `rewind`  | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

## CPU

### Hottest functions

#### Self CPU time

Functions with the most CPU time spent within the function body, excluding callees.

|     % | CPU time |   Calls |   Mean | Function                | Location                                    |
| ----: | -------: | ------: | -----: | ----------------------- | ------------------------------------------- |
| 12.8% |  133.1ms | 116,846 |  1.1µs | `match`                 | `Composer\Pcre\Preg`                        |
| 12.0% |  125.2ms | 112,666 |  1.1µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                        |
| 10.9% |  113.6ms |     660 |  0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  8.2% |   85.1ms | 116,846 |  0.7µs | `pregMatch`             | `Composer\Pcre\Preg`                        |
|  8.0% |   83.5ms | 112,666 |  0.7µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                        |
|  7.7% |   80.3ms | 109,496 |  0.7µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  5.1% |   52.9ms | 118,310 |  0.4µs | `preg_match`            | `<unknown>`                                 |
|  4.4% |   45.6ms | 118,166 |  0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                        |
|  4.1% |   42.6ms | 112,666 |  0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                        |
|  3.3% |   34.1ms |  94,500 |  0.4µs | `strlen`                | `<unknown>`                                 |
|  3.0% |   31.7ms |     225 |  0.1ms | `{closure}`             | `Composer\Autoload`                         |
|  3.0% |   31.0ms |     660 | 46.9µs | `php_strip_whitespace`  | `<unknown>`                                 |
|  1.6% |   16.5ms |  23,586 |  0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.2% |   12.1ms |  31,859 |  0.4µs | `substr`                | `<unknown>`                                 |
|  1.0% |   10.8ms |   1,331 |  8.1µs | `preg_match_all`        | `<unknown>`                                 |
|  0.9% |    9.2ms |     623 | 14.7µs | `findShortestPath`      | `Composer\Util\Filesystem`                  |
|  0.9% |    9.0ms |   2,858 |  3.1µs | `next`                  | `FilterIterator`                            |
|  0.8% |    8.8ms |   2,509 |  3.5µs | `normalizePath`         | `Composer\Util\Filesystem`                  |
|  0.6% |    6.7ms |  16,881 |  0.4µs | `strpos`                | `<unknown>`                                 |
|  0.5% |    5.2ms |     660 |  7.9µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`  |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|     % | CPU time |   Calls |   Mean | Function                | Location                                       |
| ----: | -------: | ------: | -----: | ----------------------- | ---------------------------------------------- |
| 12.8% |  133.1ms | 116,846 |  1.1µs | `match`                 | `Composer\Pcre\Preg`                           |
| 12.0% |  125.2ms | 112,666 |  1.1µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
| 10.9% |  113.6ms |     660 |  0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  8.2% |   85.1ms | 116,846 |  0.7µs | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  8.0% |   83.5ms | 112,666 |  0.7µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  7.7% |   80.3ms | 109,496 |  0.7µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  4.4% |   45.6ms | 118,166 |  0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  4.1% |   42.6ms | 112,666 |  0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  3.0% |   31.7ms |     225 |  0.1ms | `{closure}`             | `Composer\Autoload`                            |
|  1.6% |   16.5ms |  23,586 |  0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  0.9% |    9.2ms |     623 | 14.7µs | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  0.8% |    8.8ms |   2,509 |  3.5µs | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  0.5% |    5.2ms |     660 |  7.9µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.4% |    4.5ms |       3 |  1.5ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.4% |    3.8ms |   3,221 |  1.2µs | `replaceCallback`       | `Composer\Pcre\Preg`                           |
|  0.3% |    3.2ms |   4,180 |  0.8µs | `isMatch`               | `Composer\Pcre\Preg`                           |
|  0.3% |    3.0ms |     660 |  4.5µs | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |    2.7ms |   1,320 |  2.1µs | `matchAll`              | `Composer\Pcre\Preg`                           |
|  0.2% |    2.3ms |   2,507 |  0.9µs | `isAbsolutePath`        | `Composer\Util\Filesystem`                     |
|  0.2% |    2.2ms |     624 |  3.5µs | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`          |

###### Standard library

|    % | CPU time |   Calls |   Mean | Function                | Location                     |
| ---: | -------: | ------: | -----: | ----------------------- | ---------------------------- |
| 5.1% |   52.9ms | 118,310 |  0.4µs | `preg_match`            | `<unknown>`                  |
| 3.3% |   34.1ms |  94,500 |  0.4µs | `strlen`                | `<unknown>`                  |
| 3.0% |   31.0ms |     660 | 46.9µs | `php_strip_whitespace`  | `<unknown>`                  |
| 1.2% |   12.1ms |  31,859 |  0.4µs | `substr`                | `<unknown>`                  |
| 1.0% |   10.8ms |   1,331 |  8.1µs | `preg_match_all`        | `<unknown>`                  |
| 0.9% |    9.0ms |   2,858 |  3.1µs | `next`                  | `FilterIterator`             |
| 0.6% |    6.7ms |  16,881 |  0.4µs | `strpos`                | `<unknown>`                  |
| 0.3% |    3.2ms |   7,655 |  0.4µs | `strtr`                 | `<unknown>`                  |
| 0.3% |    3.0ms |     844 |  3.5µs | `hasChildren`           | `RecursiveDirectoryIterator` |
| 0.3% |    2.7ms |      10 |  0.3ms | `proc_open`             | `<unknown>`                  |
| 0.2% |    2.3ms |     681 |  3.3µs | `realpath`              | `<unknown>`                  |
| 0.2% |    2.1ms |   5,056 |  0.4µs | `current`               | `IteratorIterator`           |
| 0.2% |    1.9ms |   4,786 |  0.4µs | `dirname`               | `<unknown>`                  |
| 0.2% |    1.7ms |     153 | 11.1µs | `__construct`           | `RecursiveDirectoryIterator` |
| 0.2% |    1.6ms |   3,422 |  0.5µs | `explode`               | `<unknown>`                  |
| 0.2% |    1.6ms |   3,228 |  0.5µs | `preg_replace_callback` | `<unknown>`                  |
| 0.1% |    1.4ms |   3,867 |  0.4µs | `valid`                 | `IteratorIterator`           |
| 0.1% |    1.4ms |   3,302 |  0.4µs | `implode`               | `<unknown>`                  |
| 0.1% |    1.2ms |   3,227 |  0.4µs | `is_scalar`             | `<unknown>`                  |
| 0.1% |    1.2ms |     240 |  4.9µs | `file_exists`           | `<unknown>`                  |

#### Total CPU time

Functions with the most CPU time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % | CPU time |   Calls |    Mean | Function              | Location                                       |
| -----: | -------: | ------: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |    1.04s |       1 |   1.04s | `main()`              | `<unknown>`                                    |
|  99.5% |    1.04s |       1 |   1.04s | `run`                 | `Composer\Console\Application`                 |
|  99.5% |    1.04s |       1 |   1.04s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.4% |    1.04s |       1 |   1.04s | `doRun`               | `Composer\Console\Application`                 |
|  97.5% |    1.02s |       1 |   1.02s | `doRun`               | `Symfony\Component\Console\Application`        |
|  97.5% |    1.02s |       1 |   1.02s | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  97.5% |    1.02s |       1 |   1.02s | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  94.2% |  981.8ms |       1 | 981.8ms | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  94.2% |  981.5ms |       1 | 981.5ms | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  87.4% |  911.2ms |       3 | 303.7ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  81.9% |  853.6ms |     660 |   1.3ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  76.5% |  797.5ms |     660 |   1.2ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  59.4% |  619.0ms | 109,496 |   5.7µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  53.2% |  554.6ms | 112,666 |   4.9µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  45.2% |  471.1ms | 112,666 |   4.2µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  30.2% |  314.7ms | 116,846 |   2.7µs | `match`               | `Composer\Pcre\Preg`                           |
|  13.1% |  136.6ms | 116,846 |   1.2µs | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   6.3% |   66.0ms |     624 |   0.1ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   5.1% |   52.9ms | 118,310 |   0.4µs | `preg_match`          | `<unknown>`                                    |
|   4.4% |   45.6ms | 118,166 |   0.4µs | `checkOffsetCapture`  | `Composer\Pcre\Preg`                           |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|      % | CPU time |   Calls |    Mean | Function              | Location                                       |
| -----: | -------: | ------: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |    1.04s |       1 |   1.04s | `main()`              | `<unknown>`                                    |
|  99.5% |    1.04s |       1 |   1.04s | `run`                 | `Composer\Console\Application`                 |
|  99.5% |    1.04s |       1 |   1.04s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.4% |    1.04s |       1 |   1.04s | `doRun`               | `Composer\Console\Application`                 |
|  97.5% |    1.02s |       1 |   1.02s | `doRun`               | `Symfony\Component\Console\Application`        |
|  97.5% |    1.02s |       1 |   1.02s | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  97.5% |    1.02s |       1 |   1.02s | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  94.2% |  981.8ms |       1 | 981.8ms | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  94.2% |  981.5ms |       1 | 981.5ms | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  87.4% |  911.2ms |       3 | 303.7ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  81.9% |  853.6ms |     660 |   1.3ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  76.5% |  797.5ms |     660 |   1.2ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  59.4% |  619.0ms | 109,496 |   5.7µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  53.2% |  554.6ms | 112,666 |   4.9µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  45.2% |  471.1ms | 112,666 |   4.2µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  30.2% |  314.7ms | 116,846 |   2.7µs | `match`               | `Composer\Pcre\Preg`                           |
|  13.1% |  136.6ms | 116,846 |   1.2µs | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   6.3% |   66.0ms |     624 |   0.1ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   4.4% |   45.6ms | 118,166 |   0.4µs | `checkOffsetCapture`  | `Composer\Pcre\Preg`                           |
|   4.3% |   45.1ms |     623 |   0.1ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |

###### Standard library

|    % | CPU time |   Calls |   Mean | Function                | Location                     |
| ---: | -------: | ------: | -----: | ----------------------- | ---------------------------- |
| 5.1% |   52.9ms | 118,310 |  0.4µs | `preg_match`            | `<unknown>`                  |
| 3.3% |   34.1ms |  94,500 |  0.4µs | `strlen`                | `<unknown>`                  |
| 3.2% |   33.5ms |   2,858 | 11.7µs | `next`                  | `FilterIterator`             |
| 3.0% |   31.0ms |     660 | 46.9µs | `php_strip_whitespace`  | `<unknown>`                  |
| 1.2% |   12.1ms |  31,859 |  0.4µs | `substr`                | `<unknown>`                  |
| 1.0% |   10.8ms |   1,331 |  8.1µs | `preg_match_all`        | `<unknown>`                  |
| 0.6% |    6.7ms |  16,881 |  0.4µs | `strpos`                | `<unknown>`                  |
| 0.3% |    3.2ms |   7,655 |  0.4µs | `strtr`                 | `<unknown>`                  |
| 0.3% |    3.0ms |     844 |  3.5µs | `hasChildren`           | `RecursiveDirectoryIterator` |
| 0.3% |    2.7ms |      10 |  0.3ms | `proc_open`             | `<unknown>`                  |
| 0.2% |    2.3ms |     681 |  3.3µs | `realpath`              | `<unknown>`                  |
| 0.2% |    2.1ms |   5,056 |  0.4µs | `current`               | `IteratorIterator`           |
| 0.2% |    2.0ms |     150 | 13.1µs | `getChildren`           | `RecursiveDirectoryIterator` |
| 0.2% |    1.9ms |   4,786 |  0.4µs | `dirname`               | `<unknown>`                  |
| 0.2% |    1.7ms |   3,228 |  0.5µs | `preg_replace_callback` | `<unknown>`                  |
| 0.2% |    1.7ms |     153 | 11.1µs | `__construct`           | `RecursiveDirectoryIterator` |
| 0.2% |    1.7ms |     162 | 10.2µs | `rewind`                | `FilterIterator`             |
| 0.2% |    1.6ms |   3,422 |  0.5µs | `explode`               | `<unknown>`                  |
| 0.1% |    1.4ms |   3,867 |  0.4µs | `valid`                 | `IteratorIterator`           |
| 0.1% |    1.4ms |   3,302 |  0.4µs | `implode`               | `<unknown>`                  |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % | CPU time | Calls | Caller   | Location    |
| -----: | -------: | ----: | -------- | ----------- |
| 100.0% |    1.04s |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Caller | Location                       |
| -----: | -------: | ----: | ------ | ------------------------------ |
| 100.0% |    1.04s |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % | CPU time | Calls | Caller | Location                                |
| -----: | -------: | ----: | ------ | --------------------------------------- |
| 100.0% |    1.04s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Caller  | Location                       |
| -----: | -------: | ----: | ------- | ------------------------------ |
| 100.0% |    1.02s |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Caller  | Location                                |
| -----: | -------: | ----: | ------- | --------------------------------------- |
| 100.0% |    1.02s |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | CPU time | Calls | Caller         | Location                                |
| -----: | -------: | ----: | -------------- | --------------------------------------- |
| 100.0% |    1.02s |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | CPU time | Calls | Caller | Location                                    |
| -----: | -------: | ----: | ------ | ------------------------------------------- |
| 100.0% |  981.8ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | CPU time | Calls | Caller    | Location                               |
| -----: | -------: | ----: | --------- | -------------------------------------- |
| 100.0% |  981.5ms |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | CPU time | Calls | Caller | Location                              |
| -----: | -------: | ----: | ------ | ------------------------------------- |
| 100.0% |  911.2ms |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | CPU time | Calls | Caller      | Location                                       |
| -----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |  853.6ms |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | CPU time | Calls | Caller        | Location                                   |
| -----: | -------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |  797.5ms |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | CPU time |   Calls | Caller        | Location                                    |
| ----: | -------: | ------: | ------------- | ------------------------------------------- |
| 99.9% |  618.6ms | 109,466 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |    0.5ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Caller            | Location                                       |
| ----: | -------: | ------: | ----------------- | ---------------------------------------------- |
| 97.1% |  538.8ms | 109,496 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  2.2% |   12.2ms |   2,509 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.7% |    3.6ms |     660 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |   27.0µs |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | CPU time |   Calls | Caller                | Location             |
| -----: | -------: | ------: | --------------------- | -------------------- |
| 100.0% |  471.1ms | 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Caller              | Location             |
| ----: | -------: | ------: | ------------------- | -------------------- |
| 96.4% |  303.2ms | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.6% |   11.5ms |   4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | CPU time |   Calls | Caller  | Location             |
| -----: | -------: | ------: | ------- | -------------------- |
| 100.0% |  136.6ms | 116,846 | `match` | `Composer\Pcre\Preg` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|      % | CPU time | Calls | Caller | Location                              |
| -----: | -------: | ----: | ------ | ------------------------------------- |
| 100.0% |   66.0ms |   624 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `preg_match` (`<unknown>`)

|     % | CPU time |   Calls | Caller         | Location                                                       |
| ----: | -------: | ------: | -------------- | -------------------------------------------------------------- |
| 97.5% |   51.5ms | 116,846 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
|  1.8% |    0.9ms |   1,354 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  0.2% |    0.1ms |      48 | `validateName` | `Symfony\Component\Console\Command\Command`                    |
|  0.2% |    0.1ms |       4 | `normalize`    | `Composer\Semver\VersionParser`                                |
|  0.1% |    0.1ms |      40 | `parse`        | `JsonSchema\Uri\UriResolver`                                   |

###### `checkOffsetCapture` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Caller     | Location             |
| ----: | -------: | ------: | ---------- | -------------------- |
| 98.8% |   45.0ms | 116,846 | `match`    | `Composer\Pcre\Preg` |
|  1.2% |    0.5ms |   1,320 | `matchAll` | `Composer\Pcre\Preg` |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|      % | CPU time | Calls | Caller        | Location                              |
| -----: | -------: | ----: | ------------- | ------------------------------------- |
| 100.0% |   45.1ms |   623 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

###### `strlen` (`<unknown>`)

|     % | CPU time |  Calls | Caller             | Location                                    |
| ----: | -------: | -----: | ------------------ | ------------------------------------------- |
| 96.9% |   33.1ms | 91,802 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  2.1% |    0.7ms |  1,869 | `findShortestPath` | `Composer\Util\Filesystem`                  |
|  0.8% |    0.3ms |    660 | `__construct`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |   33.0µs |     97 | `array_filter`     | `<unknown>`                                 |
| <0.1% |   11.0µs |     30 | `skipHeredoc`      | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `next` (`FilterIterator`)

|      % | CPU time | Calls | Caller      | Location                                       |
| -----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |   33.5ms |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  85.3% |   28.6ms | 2,198 | `next`      | `FilterIterator`                               |

###### `php_strip_whitespace` (`<unknown>`)

|      % | CPU time | Calls | Caller        | Location                                   |
| -----: | -------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |   31.0ms |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `substr` (`<unknown>`)

|     % | CPU time |  Calls | Caller             | Location                                       |
| ----: | -------: | -----: | ------------------ | ---------------------------------------------- |
| 80.7% |    9.8ms | 26,003 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  6.3% |    0.8ms |  1,886 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  3.8% |    0.5ms |  1,246 | `findShortestPath` | `Composer\Util\Filesystem`                     |
|  2.5% |    0.3ms |    660 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.2% |    0.3ms |    660 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_match_all` (`<unknown>`)

|     % | CPU time | Calls | Caller                  | Location                                              |
| ----: | -------: | ----: | ----------------------- | ----------------------------------------------------- |
| 99.1% |   10.7ms | 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  0.7% |    0.1ms |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.2% |   18.0µs |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `strpos` (`<unknown>`)

|     % | CPU time | Calls | Caller             | Location                                       |
| ----: | -------: | ----: | ------------------ | ---------------------------------------------- |
| 29.6% |    2.0ms | 5,018 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| 26.9% |    1.8ms | 4,763 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 17.7% |    1.2ms | 3,130 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
|  8.9% |    0.6ms | 1,320 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  8.9% |    0.6ms | 1,320 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `strtr` (`<unknown>`)

|     % | CPU time | Calls | Caller                  | Location                                       |
| ----: | -------: | ----: | ----------------------- | ---------------------------------------------- |
| 39.9% |    1.3ms | 3,517 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
| 31.4% |    1.0ms | 2,509 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  9.2% |    0.3ms |   660 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  8.8% |    0.3ms |   625 | `addClass`              | `Composer\ClassMapGenerator\ClassMap`          |
|  4.7% |    0.2ms |   227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |

###### `hasChildren` (`RecursiveDirectoryIterator`)

|      % | CPU time | Calls | Caller        | Location                                                       |
| -----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |    3.0ms |   844 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `proc_open` (`<unknown>`)

|     % | CPU time | Calls | Caller            | Location                             |
| ----: | -------: | ----: | ----------------- | ------------------------------------ |
| 78.2% |    2.1ms |     8 | `start`           | `Symfony\Component\Process\Process`  |
| 21.8% |    0.6ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `realpath` (`<unknown>`)

|     % | CPU time | Calls | Caller           | Location                                       |
| ----: | -------: | ----: | ---------------- | ---------------------------------------------- |
| 98.9% |    2.3ms |   663 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |    7.0µs |     5 | `createComposer` | `Composer\Factory`                             |
|  0.3% |    7.0µs |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% |    5.0µs |     1 | `translate`      | `JsonSchema\Uri\UriRetriever`                  |
|  0.1% |    3.0µs |     4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`          |

###### `current` (`IteratorIterator`)

|     % | CPU time | Calls | Caller      | Location                                                   |
| ----: | -------: | ----: | ----------- | ---------------------------------------------------------- |
| 43.4% |    0.9ms | 2,186 | `next`      | `FilterIterator`                                           |
| 17.1% |    0.4ms |   844 | `accept`    | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |
| 14.5% |    0.3ms |   694 | `accept`    | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |
| 12.7% |    0.3ms |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator`             |
| 12.1% |    0.3ms |   660 | `accept`    | `Symfony\Component\Finder\Iterator\PathFilterIterator`     |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % | CPU time | Calls | Caller        | Location                                                       |
| -----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |    2.0ms |   150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `dirname` (`<unknown>`)

|     % | CPU time | Calls | Caller                      | Location                              |
| ----: | -------: | ----: | --------------------------- | ------------------------------------- |
| 99.4% |    1.9ms | 4,763 | `findShortestPath`          | `Composer\Util\Filesystem`            |
|  0.2% |    4.0µs |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator` |
|  0.2% |    4.0µs |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`          |
|  0.1% |    1.0µs |     1 | `createComposer`            | `Composer\Factory`                    |
|  0.1% |    1.0µs |     1 | `findShortestPathCode`      | `Composer\Util\Filesystem`            |

###### `preg_replace_callback` (`<unknown>`)

|     % | CPU time | Calls | Caller                | Location                            |
| ----: | -------: | ----: | --------------------- | ----------------------------------- |
| 96.3% |    1.6ms | 3,221 | `replaceCallback`     | `Composer\Pcre\Preg`                |
|  3.7% |    0.1ms |     7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `__construct` (`RecursiveDirectoryIterator`)

|      % | CPU time | Calls | Caller        | Location                                                       |
| -----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |    1.7ms |   153 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `rewind` (`FilterIterator`)

|     % | CPU time | Calls | Caller      | Location                                       |
| ----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 80.2% |    1.3ms |   147 | `next`      | `FilterIterator`                               |
| 19.8% |    0.3ms |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 17.4% |    0.3ms |    12 | `rewind`    | `FilterIterator`                               |

###### `explode` (`<unknown>`)

|     % | CPU time | Calls | Caller                | Location                                          |
| ----: | -------: | ----: | --------------------- | ------------------------------------------------- |
| 68.7% |    1.1ms | 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 23.9% |    0.4ms |   660 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  5.4% |    0.1ms |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.7% |   12.0µs |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |
|  0.6% |   10.0µs |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |

###### `valid` (`IteratorIterator`)

|     % | CPU time | Calls | Caller      | Location                                       |
| ----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 83.1% |    1.2ms | 3,186 | `next`      | `FilterIterator`                               |
| 16.4% |    0.2ms |   663 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.5% |    7.0µs |    18 | `rewind`    | `FilterIterator`                               |

###### `implode` (`<unknown>`)

|     % | CPU time | Calls | Caller                    | Location                                       |
| ----: | -------: | ----: | ------------------------- | ---------------------------------------------- |
| 72.1% |    1.0ms | 2,509 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 23.0% |    0.3ms |   660 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  3.4% |   48.0µs |    89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |
|  0.4% |    6.0µs |     2 | `dump`                    | `Composer\Autoload\AutoloadGenerator`          |
|  0.4% |    6.0µs |    19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % | CPU time | Calls | Callee            | Location                                  |
| ----: | -------: | ----: | ----------------- | ----------------------------------------- |
| 99.5% |    1.04s |     1 | `run`             | `Composer\Console\Application`            |
|  0.2% |    1.7ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.1% |    1.5ms |     1 | `includeIfExists` | `<unknown>`                               |
|  0.1% |    1.0ms |     1 | `__construct`     | `Composer\Console\Application`            |
|  0.1% |    0.6ms |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % | CPU time | Calls | Callee | Location                                |
| -----: | -------: | ----: | ------ | --------------------------------------- |
| 100.0% |    1.04s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|     % | CPU time | Calls | Callee        | Location                                |
| ----: | -------: | ----: | ------------- | --------------------------------------- |
| 99.9% |    1.04s |     1 | `doRun`       | `Composer\Console\Application`          |
| <0.1% |    0.5ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
| <0.1% |    0.3ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
| <0.1% |    0.1ms |     1 | `configureIO` | `Symfony\Component\Console\Application` |
| <0.1% |   28.0µs |     2 | `putenv`      | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % | CPU time | Calls | Callee               | Location                                     |
| ----: | -------: | ----: | -------------------- | -------------------------------------------- |
| 98.1% |    1.02s |     1 | `doRun`              | `Symfony\Component\Console\Application`      |
|  1.6% |   16.5ms |     2 | `find`               | `Symfony\Component\Console\Application`      |
|  0.2% |    2.5ms |     9 | `loadClass`          | `Composer\Autoload\ClassLoader`              |
| <0.1% |    0.3ms |     2 | `call`               | `Composer\Util\Silencer`                     |
| <0.1% |    0.1ms |     6 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRun` (`Symfony\Component\Console\Application`)

|     % | CPU time | Calls | Callee               | Location                                     |
| ----: | -------: | ----: | -------------------- | -------------------------------------------- |
| 99.9% |    1.02s |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
| <0.1% |    0.2ms |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
| <0.1% |    0.2ms |     1 | `find`               | `Symfony\Component\Console\Application`      |
| <0.1% |    0.1ms |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
| <0.1% |   10.0µs |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Callee         | Location                                     |
| -----: | -------: | ----: | -------------- | -------------------------------------------- |
| 100.0% |    1.02s |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |   21.0µs |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|  <0.1% |    1.0µs |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | CPU time | Calls | Callee                       | Location                                    |
| ----: | -------: | ----: | ---------------------------- | ------------------------------------------- |
| 96.6% |  981.8ms |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  3.4% |   34.1ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |    0.2ms |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |   28.0µs |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% |   10.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | CPU time | Calls | Callee      | Location                                   |
| -----: | -------: | ----: | ----------- | ------------------------------------------ |
| 100.0% |  981.5ms |     1 | `dump`      | `Composer\Autoload\AutoloadGenerator`      |
|  <0.1% |    0.1ms |     2 | `write`     | `Composer\IO\ConsoleIO`                    |
|  <0.1% |   42.0µs |     9 | `getOption` | `Symfony\Component\Console\Input\Input`    |
|  <0.1% |   39.0µs |     1 | `loadClass` | `Composer\Autoload\ClassLoader`            |
|  <0.1% |   37.0µs |     1 | `dispatch`  | `Composer\EventDispatcher\EventDispatcher` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | CPU time | Calls | Callee                      | Location                                       |
| ----: | -------: | ----: | --------------------------- | ---------------------------------------------- |
| 92.8% |  911.2ms |     3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  6.7% |   66.0ms |   624 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |    1.4ms |     1 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
| <0.1% |    0.4ms |     6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
| <0.1% |    0.3ms |   624 | `var_export`                | `<unknown>`                                    |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % | CPU time | Calls | Callee           | Location                                       |
| ----: | -------: | ----: | ---------------- | ---------------------------------------------- |
| 93.7% |  853.6ms |   660 | `findClasses`    | `Composer\ClassMapGenerator\PhpFileParser`     |
|  3.7% |   33.5ms |   660 | `next`           | `FilterIterator`                               |
|  1.1% |   10.1ms |   660 | `normalizePath`  | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |    2.3ms |   663 | `realpath`       | `<unknown>`                                    |
|  0.2% |    1.9ms |   660 | `isAbsolutePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % | CPU time | Calls | Callee                 | Location                                    |
| ----: | -------: | ----: | ---------------------- | ------------------------------------------- |
| 93.4% |  797.5ms |   660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  3.6% |   31.0ms |   660 | `php_strip_whitespace` | `<unknown>`                                 |
|  1.3% |   11.3ms |   660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  0.6% |    5.0ms |   660 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.1% |    0.8ms |   660 | `__construct`          | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | CPU time |   Calls | Callee       | Location                                    |
| ----: | -------: | ------: | ------------ | ------------------------------------------- |
| 77.6% |  618.6ms | 109,466 | `match`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  4.1% |   33.1ms |  91,802 | `strlen`     | `<unknown>`                                 |
|  2.2% |   17.4ms |  23,586 | `skipString` | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.2% |    9.8ms |  26,003 | `substr`     | `<unknown>`                                 |
|  0.3% |    2.5ms |     602 | `isMatch`    | `Composer\Pcre\Preg`                        |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | CPU time |   Calls | Callee                | Location             |
| ----: | -------: | ------: | --------------------- | -------------------- |
| 87.0% |  538.8ms | 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee              | Location             |
| ----: | -------: | ------: | ------------------- | -------------------- |
| 84.9% |  471.1ms | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee                  | Location             |
| ----: | -------: | ------: | ----------------------- | -------------------- |
| 64.4% |  303.2ms | 112,666 | `match`                 | `Composer\Pcre\Preg` |
|  9.1% |   42.6ms | 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee               | Location             |
| ----: | -------: | ------: | -------------------- | -------------------- |
| 43.4% |  136.6ms | 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
| 14.3% |   45.0ms | 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee       | Location    |
| ----: | -------: | ------: | ------------ | ----------- |
| 37.7% |   51.5ms | 116,846 | `preg_match` | `<unknown>` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|     % | CPU time | Calls | Callee             | Location                   |
| ----: | -------: | ----: | ------------------ | -------------------------- |
| 68.2% |   45.1ms |   623 | `findShortestPath` | `Composer\Util\Filesystem` |
| 23.7% |   15.6ms | 1,247 | `normalizePath`    | `Composer\Util\Filesystem` |
|  3.5% |    2.3ms | 1,247 | `isAbsolutePath`   | `Composer\Util\Filesystem` |
|  0.8% |    0.5ms | 1,248 | `strpos`           | `<unknown>`                |
|  0.5% |    0.3ms |   624 | `var_export`       | `<unknown>`                |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|     % | CPU time | Calls | Callee           | Location                   |
| ----: | -------: | ----: | ---------------- | -------------------------- |
| 35.1% |   15.8ms | 1,246 | `normalizePath`  | `Composer\Util\Filesystem` |
| 25.9% |   11.7ms | 3,517 | `isMatch`        | `Composer\Pcre\Preg`       |
|  4.2% |    1.9ms | 4,763 | `dirname`        | `<unknown>`                |
|  4.0% |    1.8ms | 4,763 | `strpos`         | `<unknown>`                |
|  3.0% |    1.4ms | 1,246 | `isAbsolutePath` | `Composer\Util\Filesystem` |

###### `next` (`FilterIterator`)

|     % | CPU time | Calls | Callee        | Location                                                           |
| ----: | -------: | ----: | ------------- | ------------------------------------------------------------------ |
| 85.3% |   28.6ms | 2,198 | `next`        | `FilterIterator`                                                   |
| 13.2% |    4.4ms |   838 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  8.6% |    2.9ms |   691 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |
|  7.9% |    2.7ms |   691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  7.7% |    2.6ms |   147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `getChildren` (`RecursiveDirectoryIterator`)

|     % | CPU time | Calls | Callee        | Location                                                       |
| ----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 91.3% |    1.8ms |   150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `preg_replace_callback` (`<unknown>`)

|    % | CPU time | Calls | Callee               | Location          |
| ---: | -------: | ----: | -------------------- | ----------------- |
| 5.6% |    0.1ms |     3 | `Composer\{closure}` | `Composer\Config` |

###### `rewind` (`FilterIterator`)

|     % | CPU time | Calls | Callee    | Location                                                           |
| ----: | -------: | ----: | --------- | ------------------------------------------------------------------ |
| 40.6% |    0.7ms |   153 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 17.4% |    0.3ms |    12 | `rewind`  | `FilterIterator`                                                   |
| 11.6% |    0.2ms |   153 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  4.5% |    0.1ms |   153 | `rewind`  | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  4.3% |    0.1ms |   153 | `valid`   | `DirectoryIterator`                                                |

## Memory growth

### Hottest functions

#### Self memory growth

Functions with the most memory growth within the function body, excluding callees.

|      % | Memory growth |   Calls |      Mean | Function               | Location                                                       |
| -----: | ------------: | ------: | --------: | ---------------------- | -------------------------------------------------------------- |
|  30.8% |      36.4 MiB | 118,310 |     323 B | `preg_match`           | `<unknown>`                                                    |
| -27.3% |     -32.3 MiB | 112,666 |    -300 B | `matchStrictGroups`    | `Composer\Pcre\Preg`                                           |
|  -7.3% |     -8.61 MiB |       3 | -2.87 MiB | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   6.5% |      7.71 MiB |     225 |  35.1 KiB | `{closure}`            | `Composer\Autoload`                                            |
|   5.7% |      6.72 MiB |     844 |  8.15 KiB | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  -2.9% |     -3.44 MiB | 112,666 |     -32 B | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                                           |
|  -2.5% |     -2.92 MiB |     660 | -4.53 KiB | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                     |
|   2.4% |      2.88 MiB |     660 |  4.48 KiB | `php_strip_whitespace` | `<unknown>`                                                    |
|  -2.3% |     -2.76 MiB |   2,858 |  -1,014 B | `next`                 | `FilterIterator`                                               |
|   1.6% |      1.87 MiB |   3,422 |     573 B | `explode`              | `<unknown>`                                                    |
|   1.6% |      1.84 MiB |   1,331 |  1.42 KiB | `preg_match_all`       | `<unknown>`                                                    |
|  -1.2% |     -1.41 MiB |     623 | -2.32 KiB | `findShortestPath`     | `Composer\Util\Filesystem`                                     |
|  -1.0% |     -1.22 MiB |     624 | -2.01 KiB | `getPathCode`          | `Composer\Autoload\AutoloadGenerator`                          |
|   1.0% |      1.18 MiB |     150 |  8.05 KiB | `getChildren`          | `RecursiveDirectoryIterator`                                   |
|   1.0% |      1.14 MiB |  31,859 |    37.4 B | `substr`               | `<unknown>`                                                    |
|  -0.5% |      -598 KiB |       1 |  -598 KiB | `dump`                 | `Composer\Autoload\AutoloadGenerator`                          |
|   0.3% |       390 KiB |   1,254 |     318 B | `var_export`           | `<unknown>`                                                    |
|   0.3% |       330 KiB |   4,786 |    70.6 B | `dirname`              | `<unknown>`                                                    |
|   0.2% |       279 KiB |      13 |  21.4 KiB | `file_get_contents`    | `<unknown>`                                                    |
|   0.2% |       257 KiB |       5 |  51.4 KiB | `json_decode`          | `<unknown>`                                                    |

##### Categories

Categories accounting for at least 1.0% of self memory growth.

###### Ours

|      % | Memory growth |   Calls |      Mean | Function              | Location                                                       |
| -----: | ------------: | ------: | --------: | --------------------- | -------------------------------------------------------------- |
| -27.3% |     -32.3 MiB | 112,666 |    -300 B | `matchStrictGroups`   | `Composer\Pcre\Preg`                                           |
|  -7.3% |     -8.61 MiB |       3 | -2.87 MiB | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   6.5% |      7.71 MiB |     225 |  35.1 KiB | `{closure}`           | `Composer\Autoload`                                            |
|   5.7% |      6.72 MiB |     844 |  8.15 KiB | `current`             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  -2.9% |     -3.44 MiB | 112,666 |     -32 B | `isMatchStrictGroups` | `Composer\Pcre\Preg`                                           |
|  -2.5% |     -2.92 MiB |     660 | -4.53 KiB | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  -1.2% |     -1.41 MiB |     623 | -2.32 KiB | `findShortestPath`    | `Composer\Util\Filesystem`                                     |
|  -1.0% |     -1.22 MiB |     624 | -2.01 KiB | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`                          |
|  -0.5% |      -598 KiB |       1 |  -598 KiB | `dump`                | `Composer\Autoload\AutoloadGenerator`                          |
|  -0.2% |      -220 KiB |       2 |  -110 KiB | `caFileUsable`        | `Composer\CaBundle\CaBundle`                                   |
|  -0.2% |      -183 KiB |       1 |  -183 KiB | `execute`             | `Composer\Command\DumpAutoloadCommand`                         |
|  -0.1% |      -157 KiB |     660 |    -244 B | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  -0.1% |      -145 KiB |       1 |  -145 KiB | `run`                 | `Symfony\Component\Console\Command\Command`                    |
|   0.1% |       113 KiB |   4,180 |    27.7 B | `isMatch`             | `Composer\Pcre\Preg`                                           |
|   0.1% |       102 KiB |   3,221 |    32.3 B | `replaceCallback`     | `Composer\Pcre\Preg`                                           |
|   0.1% |      64.5 KiB |       1 |  64.5 KiB | `createRepos`         | `Composer\Repository\RepositoryFactory`                        |
|   0.1% |      61.1 KiB |      34 |   1.8 KiB | `__construct`         | `Symfony\Component\Console\Command\Command`                    |
|  <0.1% |      54.3 KiB |      10 |  5.43 KiB | `{closure}`           | `<unknown>`                                                    |
| >-0.1% |     -46.2 KiB |     226 |    -209 B | `findFile`            | `Composer\Autoload\ClassLoader`                                |
|  <0.1% |      40.3 KiB |     625 |      66 B | `addClass`            | `Composer\ClassMapGenerator\ClassMap`                          |

###### Standard library

|     % | Memory growth |   Calls |     Mean | Function               | Location                     |
| ----: | ------------: | ------: | -------: | ---------------------- | ---------------------------- |
| 30.8% |      36.4 MiB | 118,310 |    323 B | `preg_match`           | `<unknown>`                  |
|  2.4% |      2.88 MiB |     660 | 4.48 KiB | `php_strip_whitespace` | `<unknown>`                  |
| -2.3% |     -2.76 MiB |   2,858 | -1,014 B | `next`                 | `FilterIterator`             |
|  1.6% |      1.87 MiB |   3,422 |    573 B | `explode`              | `<unknown>`                  |
|  1.6% |      1.84 MiB |   1,331 | 1.42 KiB | `preg_match_all`       | `<unknown>`                  |
|  1.0% |      1.18 MiB |     150 | 8.05 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  1.0% |      1.14 MiB |  31,859 |   37.4 B | `substr`               | `<unknown>`                  |
|  0.3% |       390 KiB |   1,254 |    318 B | `var_export`           | `<unknown>`                  |
|  0.3% |       330 KiB |   4,786 |   70.6 B | `dirname`              | `<unknown>`                  |
|  0.2% |       279 KiB |      13 | 21.4 KiB | `file_get_contents`    | `<unknown>`                  |
|  0.2% |       257 KiB |       5 | 51.4 KiB | `json_decode`          | `<unknown>`                  |
|  0.2% |       250 KiB |   3,302 |   77.7 B | `implode`              | `<unknown>`                  |
| -0.1% |      -157 KiB |      32 | -4.9 KiB | `fclose`               | `<unknown>`                  |
|  0.1% |       130 KiB |      15 | 8.63 KiB | `sprintf`              | `<unknown>`                  |
|  0.1% |       129 KiB |      26 | 4.96 KiB | `fread`                | `<unknown>`                  |
|  0.1% |       101 KiB |   7,655 |   13.6 B | `strtr`                | `<unknown>`                  |
|  0.1% |      89.6 KiB |      45 | 1.99 KiB | `preg_replace`         | `<unknown>`                  |
|  0.1% |      88.6 KiB |     716 |    127 B | `ltrim`                | `<unknown>`                  |
|  0.1% |      74.7 KiB |   1,688 |   45.3 B | `getFilename`          | `DirectoryIterator`          |
|  0.1% |      70.4 KiB |     844 |   85.5 B | `key`                  | `FilesystemIterator`         |

#### Total memory growth

Functions with the most memory growth within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|     % | Memory growth |   Calls |     Mean | Function            | Location                                                       |
| ----: | ------------: | ------: | -------: | ------------------- | -------------------------------------------------------------- |
| 30.8% |      36.4 MiB | 118,310 |    323 B | `preg_match`        | `<unknown>`                                                    |
| 30.8% |      36.4 MiB | 116,846 |    326 B | `match`             | `Composer\Pcre\Preg`                                           |
| 30.8% |      36.4 MiB | 116,846 |    326 B | `pregMatch`         | `Composer\Pcre\Preg`                                           |
|  7.4% |       8.8 MiB |       1 |  8.8 MiB | `main()`            | `<unknown>`                                                    |
|  6.7% |       7.9 MiB |       1 |  7.9 MiB | `run`               | `Symfony\Component\Console\Application`                        |
|  6.7% |       7.9 MiB |       1 |  7.9 MiB | `run`               | `Composer\Console\Application`                                 |
|  6.7% |       7.9 MiB |       1 |  7.9 MiB | `doRun`             | `Composer\Console\Application`                                 |
|  6.5% |      7.75 MiB |     226 | 35.1 KiB | `loadClass`         | `Composer\Autoload\ClassLoader`                                |
|  6.5% |      7.72 MiB |     225 | 35.1 KiB | `{closure}`         | `Composer\Autoload`                                            |
|  5.8% |      6.81 MiB |     844 | 8.27 KiB | `current`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  4.4% |      5.24 MiB |   2,858 | 1.88 KiB | `next`              | `FilterIterator`                                               |
|  4.2% |      4.95 MiB |       1 | 4.95 MiB | `doRun`             | `Symfony\Component\Console\Application`                        |
|  4.2% |      4.94 MiB |       1 | 4.94 MiB | `doRunCommand`      | `Symfony\Component\Console\Application`                        |
|  4.2% |      4.94 MiB |       1 | 4.94 MiB | `run`               | `Symfony\Component\Console\Command\Command`                    |
|  3.8% |      4.53 MiB |       1 | 4.53 MiB | `initialize`        | `Composer\Command\BaseCommand`                                 |
|  3.8% |      4.52 MiB |       2 | 2.26 MiB | `createComposer`    | `Composer\Factory`                                             |
|  3.8% |      4.52 MiB |       1 | 4.52 MiB | `tryComposer`       | `Composer\Command\BaseCommand`                                 |
|  3.8% |      4.52 MiB |       1 | 4.52 MiB | `getComposer`       | `Composer\Console\Application`                                 |
|  3.8% |      4.52 MiB |       1 | 4.52 MiB | `create`            | `Composer\Factory`                                             |
|  3.3% |       3.9 MiB | 112,666 |   36.3 B | `matchStrictGroups` | `Composer\Pcre\Preg`                                           |

##### Categories

Categories accounting for at least 1.0% of self memory growth.

###### Ours

|     % | Memory growth |   Calls |     Mean | Function            | Location                                                       |
| ----: | ------------: | ------: | -------: | ------------------- | -------------------------------------------------------------- |
| 30.8% |      36.4 MiB | 116,846 |    326 B | `match`             | `Composer\Pcre\Preg`                                           |
| 30.8% |      36.4 MiB | 116,846 |    326 B | `pregMatch`         | `Composer\Pcre\Preg`                                           |
|  7.4% |       8.8 MiB |       1 |  8.8 MiB | `main()`            | `<unknown>`                                                    |
|  6.7% |       7.9 MiB |       1 |  7.9 MiB | `run`               | `Symfony\Component\Console\Application`                        |
|  6.7% |       7.9 MiB |       1 |  7.9 MiB | `run`               | `Composer\Console\Application`                                 |
|  6.7% |       7.9 MiB |       1 |  7.9 MiB | `doRun`             | `Composer\Console\Application`                                 |
|  6.5% |      7.75 MiB |     226 | 35.1 KiB | `loadClass`         | `Composer\Autoload\ClassLoader`                                |
|  6.5% |      7.72 MiB |     225 | 35.1 KiB | `{closure}`         | `Composer\Autoload`                                            |
|  5.8% |      6.81 MiB |     844 | 8.27 KiB | `current`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  4.2% |      4.95 MiB |       1 | 4.95 MiB | `doRun`             | `Symfony\Component\Console\Application`                        |
|  4.2% |      4.94 MiB |       1 | 4.94 MiB | `doRunCommand`      | `Symfony\Component\Console\Application`                        |
|  4.2% |      4.94 MiB |       1 | 4.94 MiB | `run`               | `Symfony\Component\Console\Command\Command`                    |
|  3.8% |      4.53 MiB |       1 | 4.53 MiB | `initialize`        | `Composer\Command\BaseCommand`                                 |
|  3.8% |      4.52 MiB |       2 | 2.26 MiB | `createComposer`    | `Composer\Factory`                                             |
|  3.8% |      4.52 MiB |       1 | 4.52 MiB | `tryComposer`       | `Composer\Command\BaseCommand`                                 |
|  3.8% |      4.52 MiB |       1 | 4.52 MiB | `getComposer`       | `Composer\Console\Application`                                 |
|  3.8% |      4.52 MiB |       1 | 4.52 MiB | `create`            | `Composer\Factory`                                             |
|  3.3% |       3.9 MiB | 112,666 |   36.3 B | `matchStrictGroups` | `Composer\Pcre\Preg`                                           |
|  2.4% |      2.82 MiB |     660 | 4.38 KiB | `findClasses`       | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  2.0% |      2.33 MiB |       3 |  794 KiB | `find`              | `Symfony\Component\Console\Application`                        |

###### Standard library

|     % | Memory growth |   Calls |     Mean | Function               | Location                     |
| ----: | ------------: | ------: | -------: | ---------------------- | ---------------------------- |
| 30.8% |      36.4 MiB | 118,310 |    323 B | `preg_match`           | `<unknown>`                  |
|  4.4% |      5.24 MiB |   2,858 | 1.88 KiB | `next`                 | `FilterIterator`             |
|  2.4% |      2.88 MiB |     660 | 4.48 KiB | `php_strip_whitespace` | `<unknown>`                  |
|  1.6% |      1.87 MiB |   3,422 |    573 B | `explode`              | `<unknown>`                  |
|  1.6% |      1.84 MiB |   1,331 | 1.42 KiB | `preg_match_all`       | `<unknown>`                  |
|  1.1% |      1.28 MiB |     162 | 8.09 KiB | `rewind`               | `FilterIterator`             |
|  1.0% |      1.22 MiB |     150 |  8.3 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  1.0% |      1.14 MiB |  31,859 |   37.4 B | `substr`               | `<unknown>`                  |
|  0.3% |       390 KiB |   1,254 |    318 B | `var_export`           | `<unknown>`                  |
|  0.3% |       330 KiB |   4,786 |   70.6 B | `dirname`              | `<unknown>`                  |
|  0.2% |       279 KiB |      13 | 21.4 KiB | `file_get_contents`    | `<unknown>`                  |
|  0.2% |       257 KiB |       5 | 51.4 KiB | `json_decode`          | `<unknown>`                  |
|  0.2% |       250 KiB |   3,302 |   77.7 B | `implode`              | `<unknown>`                  |
| -0.1% |      -157 KiB |      32 | -4.9 KiB | `fclose`               | `<unknown>`                  |
|  0.1% |       130 KiB |      15 | 8.63 KiB | `sprintf`              | `<unknown>`                  |
|  0.1% |       129 KiB |      26 | 4.96 KiB | `fread`                | `<unknown>`                  |
|  0.1% |       101 KiB |   7,655 |   13.6 B | `strtr`                | `<unknown>`                  |
|  0.1% |      89.6 KiB |      45 | 1.99 KiB | `preg_replace`         | `<unknown>`                  |
|  0.1% |      88.6 KiB |     716 |    127 B | `ltrim`                | `<unknown>`                  |
|  0.1% |      74.7 KiB |   1,688 |   45.3 B | `getFilename`          | `DirectoryIterator`          |

##### Callers

Callers with the largest contribution to each function's total memory growth. Inlining can make caller attribution imprecise.

###### `preg_match` (`<unknown>`)

|     % | Memory growth |   Calls | Caller           | Location                                                       |
| ----: | ------------: | ------: | ---------------- | -------------------------------------------------------------- |
| 99.9% |      36.4 MiB | 116,846 | `pregMatch`      | `Composer\Pcre\Preg`                                           |
|  0.1% |      29.8 KiB |      40 | `parse`          | `JsonSchema\Uri\UriResolver`                                   |
| <0.1% |      2.95 KiB |      12 | `isRegex`        | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| <0.1% |         912 B |       2 | `parseStability` | `Composer\Semver\VersionParser`                                |
| <0.1% |         784 B |       4 | `normalize`      | `Composer\Semver\VersionParser`                                |

###### `match` (`Composer\Pcre\Preg`)

|     % | Memory growth |   Calls | Caller              | Location             |
| ----: | ------------: | ------: | ------------------- | -------------------- |
| 99.4% |      36.2 MiB | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  0.6% |       209 KiB |   4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Caller  | Location             |
| -----: | ------------: | ------: | ------- | -------------------- |
| 100.0% |      36.4 MiB | 116,846 | `match` | `Composer\Pcre\Preg` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller | Location                       |
| -----: | ------------: | ----: | ------ | ------------------------------ |
| 100.0% |       7.9 MiB |     1 | `run`  | `Composer\Console\Application` |

###### `run` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Caller   | Location    |
| -----: | ------------: | ----: | -------- | ----------- |
| 100.0% |       7.9 MiB |     1 | `main()` | `<unknown>` |

###### `doRun` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Caller | Location                                |
| -----: | ------------: | ----: | ------ | --------------------------------------- |
| 100.0% |       7.9 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Memory growth | Calls | Caller                  | Location                       |
| ----: | ------------: | ----: | ----------------------- | ------------------------------ |
| 23.0% |      1.78 MiB |    31 | `getDefaultCommands`    | `Composer\Console\Application` |
| 17.8% |      1.38 MiB |    62 | `{closure}`             | `Composer\Autoload`            |
|  8.2% |       654 KiB |    11 | `createComposer`        | `Composer\Factory`             |
|  7.9% |       624 KiB |     9 | `doRun`                 | `Composer\Console\Application` |
|  7.0% |       555 KiB |    13 | `createDownloadManager` | `Composer\Factory`             |

###### `{closure}` (`Composer\Autoload`)

|      % | Memory growth | Calls | Caller      | Location                        |
| -----: | ------------: | ----: | ----------- | ------------------------------- |
| 100.0% |      7.72 MiB |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

|     % | Memory growth | Calls | Caller   | Location         |
| ----: | ------------: | ----: | -------- | ---------------- |
| 81.8% |      5.57 MiB |   691 | `next`   | `FilterIterator` |
| 18.2% |      1.24 MiB |   153 | `rewind` | `FilterIterator` |

###### `next` (`FilterIterator`)

|      % | Memory growth | Calls | Caller      | Location                                       |
| -----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |      5.24 MiB |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 100.0% |      5.24 MiB | 2,198 | `next`      | `FilterIterator`                               |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller  | Location                       |
| -----: | ------------: | ----: | ------- | ------------------------------ |
| 100.0% |      4.95 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller  | Location                                |
| -----: | ------------: | ----: | ------- | --------------------------------------- |
| 100.0% |      4.94 MiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Memory growth | Calls | Caller         | Location                                |
| -----: | ------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |      4.94 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % | Memory growth | Calls | Caller | Location                                    |
| -----: | ------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |      4.53 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `createComposer` (`Composer\Factory`)

|      % | Memory growth | Calls | Caller                 | Location           |
| -----: | ------------: | ----: | ---------------------- | ------------------ |
| 100.0% |      4.52 MiB |     1 | `create`               | `Composer\Factory` |
|   0.2% |      11.5 KiB |     1 | `createGlobalComposer` | `Composer\Factory` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Memory growth | Calls | Caller       | Location                       |
| -----: | ------------: | ----: | ------------ | ------------------------------ |
| 100.0% |      4.52 MiB |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Caller        | Location                       |
| -----: | ------------: | ----: | ------------- | ------------------------------ |
| 100.0% |      4.52 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `create` (`Composer\Factory`)

|      % | Memory growth | Calls | Caller        | Location                       |
| -----: | ------------: | ----: | ------------- | ------------------------------ |
| 100.0% |      4.52 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Caller                | Location             |
| -----: | ------------: | ------: | --------------------- | -------------------- |
| 100.0% |       3.9 MiB | 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Memory growth | Calls | Caller        | Location                                   |
| -----: | ------------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |      2.88 MiB |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | Memory growth | Calls | Caller      | Location                                       |
| -----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |      2.82 MiB |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller  | Location                                |
| -----: | ------------: | ----: | ------- | --------------------------------------- |
| 100.0% |      2.33 MiB |     2 | `doRun` | `Composer\Console\Application`          |
|  <0.1% |         128 B |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `explode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                | Location                                          |
| ----: | ------------: | ----: | --------------------- | ------------------------------------------------- |
| 72.8% |      1.36 MiB | 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 21.9% |       420 KiB |   660 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  3.8% |        72 KiB |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.7% |      12.9 KiB |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.5% |      10.2 KiB |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `preg_match_all` (`<unknown>`)

|     % | Memory growth | Calls | Caller                  | Location                                              |
| ----: | ------------: | ----: | ----------------------- | ----------------------------------------------------- |
| 98.8% |      1.82 MiB | 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  1.2% |      21.7 KiB |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
| <0.1% |         496 B |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `rewind` (`FilterIterator`)

|     % | Memory growth | Calls | Caller      | Location                                       |
| ----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 93.3% |      1.19 MiB |   147 | `next`      | `FilterIterator`                               |
|  6.7% |      87.9 KiB |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  6.6% |      86.9 KiB |    12 | `rewind`    | `FilterIterator`                               |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % | Memory growth | Calls | Caller        | Location                                                       |
| -----: | ------------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |      1.22 MiB |   150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `substr` (`<unknown>`)

|     % | Memory growth |  Calls | Caller                  | Location                                       |
| ----: | ------------: | -----: | ----------------------- | ---------------------------------------------- |
| 72.0% |       837 KiB | 26,003 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| 12.5% |       145 KiB |  1,886 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  6.8% |      78.6 KiB |  1,246 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  5.5% |      63.7 KiB |    660 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.8% |      32.8 KiB |    668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |

###### `var_export` (`<unknown>`)

|     % | Memory growth | Calls | Caller                 | Location                              |
| ----: | ------------: | ----: | ---------------------- | ------------------------------------- |
| 40.1% |       156 KiB |   624 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
| 40.1% |       156 KiB |   624 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
| 19.8% |      77.1 KiB |     5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |
|  0.1% |         384 B |     1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `dirname` (`<unknown>`)

|     % | Memory growth | Calls | Caller                      | Location                                       |
| ----: | ------------: | ----: | --------------------------- | ---------------------------------------------- |
| 99.4% |       328 KiB | 4,763 | `findShortestPath`          | `Composer\Util\Filesystem`                     |
|  0.3% |       1,000 B |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                   |
|  0.1% |         440 B |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |         192 B |     1 | `getLoader`                 | `ComposerAutoloaderInitComposerPhar1724333316` |
|  0.1% |         184 B |     1 | `findShortestPathCode`      | `Composer\Util\Filesystem`                     |

###### `file_get_contents` (`<unknown>`)

|     % | Memory growth | Calls | Caller           | Location                                    |
| ----: | ------------: | ----: | ---------------- | ------------------------------------------- |
| 78.9% |       220 KiB |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`                |
| 20.1% |      56.1 KiB |     1 | `retrieve`       | `JsonSchema\Uri\Retrievers\FileGetContents` |
|  0.2% |         512 B |     1 | `createComposer` | `Composer\Factory`                          |
|  0.2% |         512 B |     1 | `doRun`          | `Composer\Console\Application`              |
|  0.2% |         512 B |     1 | `read`           | `Composer\Json\JsonFile`                    |

###### `json_decode` (`<unknown>`)

|     % | Memory growth | Calls | Caller           | Location                       |
| ----: | ------------: | ----: | ---------------- | ------------------------------ |
| 97.3% |       250 KiB |     1 | `loadSchema`     | `JsonSchema\Uri\UriRetriever`  |
|  1.3% |      3.34 KiB |     2 | `parseJson`      | `Composer\Json\JsonFile`       |
|  0.7% |      1.81 KiB |     1 | `validateSchema` | `Composer\Json\JsonFile`       |
|  0.7% |      1.73 KiB |     1 | `doRun`          | `Composer\Console\Application` |

###### `implode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                    | Location                                       |
| ----: | ------------: | ----: | ------------------------- | ---------------------------------------------- |
| 72.0% |       180 KiB | 2,509 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 26.1% |      65.4 KiB |   660 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.6% |      1.63 KiB |     2 | `getTlsDefaults`          | `Composer\Util\StreamContextFactory`           |
|  0.5% |      1.16 KiB |    19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |
|  0.1% |         288 B |    89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |

###### `fclose` (`<unknown>`)

|      % | Memory growth | Calls | Caller            | Location                                        |
| -----: | ------------: | ----: | ----------------- | ----------------------------------------------- |
| -85.7% |      -134 KiB |    16 | `readAndWrite`    | `Symfony\Component\Process\Pipes\UnixPipes`     |
| -11.2% |     -17.5 KiB |     4 | `readFromProcess` | `Symfony\Component\Console\Terminal`            |
|  -2.0% |     -3.13 KiB |     8 | `write`           | `Symfony\Component\Process\Pipes\AbstractPipes` |
|  -1.1% |     -1.71 KiB |     4 | `safeCopy`        | `Composer\Util\Filesystem`                      |

###### `sprintf` (`<unknown>`)

|     % | Memory growth | Calls | Caller          | Location                                     |
| ----: | ------------: | ----: | --------------- | -------------------------------------------- |
| 95.8% |       124 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`        |
|  1.1% |      1.38 KiB |     4 | `set`           | `Symfony\Component\Console\Color`            |
|  1.1% |      1.38 KiB |     4 | `unset`         | `Symfony\Component\Console\Color`            |
|  0.3% |         448 B |     1 | `addLongOption` | `Symfony\Component\Console\Input\ArrayInput` |
|  0.3% |         448 B |     1 | `doRun`         | `Composer\Console\Application`               |

###### `fread` (`<unknown>`)

|      % | Memory growth | Calls | Caller         | Location                                    |
| -----: | ------------: | ----: | -------------- | ------------------------------------------- |
| 100.0% |       129 KiB |    26 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `strtr` (`<unknown>`)

|     % | Memory growth | Calls | Caller                  | Location                                 |
| ----: | ------------: | ----: | ----------------------- | ---------------------------------------- |
| 82.9% |      84.1 KiB |     1 | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`    |
| 14.6% |      14.8 KiB |   227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`          |
|  1.0% |      1.03 KiB |    22 | `get`                   | `Composer\Config`                        |
|  0.1% |         128 B |     1 | `__construct`           | `Composer\Repository\ComposerRepository` |
|  0.1% |         128 B |   625 | `addClass`              | `Composer\ClassMapGenerator\ClassMap`    |

###### `preg_replace` (`<unknown>`)

|     % | Memory growth | Calls | Caller           | Location                        |
| ----: | ------------: | ----: | ---------------- | ------------------------------- |
| 98.6% |      88.4 KiB |     4 | `replace`        | `Composer\Pcre\Preg`            |
|  0.8% |         768 B |    36 | `normalizePath`  | `JsonSchema\Uri\UriResolver`    |
|  0.2% |         192 B |     2 | `translate`      | `JsonSchema\Uri\UriRetriever`   |
|  0.2% |         160 B |     2 | `parseStability` | `Composer\Semver\VersionParser` |
|  0.2% |         160 B |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`    |

###### `ltrim` (`<unknown>`)

|     % | Memory growth | Calls | Caller          | Location                                      |
| ----: | ------------: | ----: | --------------- | --------------------------------------------- |
| 99.5% |      88.1 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`         |
|  0.4% |         328 B |    89 | `__construct`   | `Symfony\Component\Console\Input\InputOption` |
|  0.1% |         128 B |   626 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`    |

###### `getFilename` (`DirectoryIterator`)

|     % | Memory growth | Calls | Caller    | Location                                                           |
| ----: | ------------: | ----: | --------- | ------------------------------------------------------------------ |
| 50.0% |      37.3 KiB |   844 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| 50.0% |      37.3 KiB |   844 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

##### Callees

Callees with the largest contribution to each function's total memory growth. Inlining can make callee attribution imprecise.

###### `match` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Callee               | Location             |
| -----: | ------------: | ------: | -------------------- | -------------------- |
| 100.0% |      36.4 MiB | 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
|  <0.1% |         128 B | 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Callee       | Location    |
| -----: | ------------: | ------: | ------------ | ----------- |
| 100.0% |      36.4 MiB | 116,846 | `preg_match` | `<unknown>` |

###### `main()` (`<unknown>`)

|     % | Memory growth | Calls | Callee            | Location                                     |
| ----: | ------------: | ----: | ----------------- | -------------------------------------------- |
| 89.8% |       7.9 MiB |     1 | `run`             | `Composer\Console\Application`               |
|  5.1% |       459 KiB |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`              |
|  1.5% |       136 KiB |     1 | `__construct`     | `Composer\Console\Application`               |
|  1.4% |       129 KiB |     1 | `includeIfExists` | `<unknown>`                                  |
|  1.1% |       102 KiB |     1 | `__construct`     | `Symfony\Component\Console\Input\ArrayInput` |

###### `run` (`Symfony\Component\Console\Application`)

|     % | Memory growth | Calls | Callee        | Location                                |
| ----: | ------------: | ----: | ------------- | --------------------------------------- |
| 99.9% |       7.9 MiB |     1 | `doRun`       | `Composer\Console\Application`          |
| <0.1% |      3.92 KiB |     1 | `configureIO` | `Symfony\Component\Console\Application` |
| <0.1% |      1.55 KiB |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
| <0.1% |         560 B |     2 | `putenv`      | `<unknown>`                             |
| <0.1% |         384 B |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |

###### `run` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Callee | Location                                |
| -----: | ------------: | ----: | ------ | --------------------------------------- |
| 100.0% |       7.9 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|     % | Memory growth | Calls | Callee        | Location                                |
| ----: | ------------: | ----: | ------------- | --------------------------------------- |
| 62.7% |      4.95 MiB |     1 | `doRun`       | `Symfony\Component\Console\Application` |
| 29.5% |      2.33 MiB |     2 | `find`        | `Symfony\Component\Console\Application` |
|  7.7% |       624 KiB |     9 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
| <0.1% |      1.94 KiB |     2 | `call`        | `Composer\Util\Silencer`                |
| <0.1% |      1.73 KiB |     1 | `json_decode` | `<unknown>`                             |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Memory growth | Calls | Callee      | Location                        |
| ----: | ------------: | ----: | ----------- | ------------------------------- |
| 99.6% |      7.72 MiB |   225 | `{closure}` | `Composer\Autoload`             |
|  0.4% |      29.6 KiB |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

|     % | Memory growth | Calls | Callee      | Location                        |
| ----: | ------------: | ----: | ----------- | ------------------------------- |
| 17.9% |      1.38 MiB |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

|     % | Memory growth | Calls | Callee        | Location                               |
| ----: | ------------: | ----: | ------------- | -------------------------------------- |
|  0.8% |      54.2 KiB |   844 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |
|  0.5% |      37.3 KiB |   844 | `getFilename` | `DirectoryIterator`                    |
|  0.1% |      7.41 KiB |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`        |
| <0.1% |         128 B |   153 | `getSubPath`  | `RecursiveDirectoryIterator`           |

###### `next` (`FilterIterator`)

|      % | Memory growth | Calls | Callee        | Location                                                           |
| -----: | ------------: | ----: | ------------- | ------------------------------------------------------------------ |
| 106.4% |      5.57 MiB |   691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 100.0% |      5.24 MiB | 2,198 | `next`        | `FilterIterator`                                                   |
|  23.8% |      1.24 MiB |   147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  22.8% |      1.19 MiB |   147 | `rewind`      | `FilterIterator`                                                   |
|   1.1% |      57.1 KiB |   691 | `key`         | `FilesystemIterator`                                               |

###### `doRun` (`Symfony\Component\Console\Application`)

|     % | Memory growth | Calls | Callee           | Location                                |
| ----: | ------------: | ----: | ---------------- | --------------------------------------- |
| 99.7% |      4.94 MiB |     1 | `doRunCommand`   | `Symfony\Component\Console\Application` |
|  0.2% |      9.71 KiB |     1 | `bind`           | `Symfony\Component\Console\Input\Input` |
|  0.1% |      5.38 KiB |     1 | `getDefinition`  | `Symfony\Component\Console\Application` |
| <0.1% |         128 B |     1 | `find`           | `Symfony\Component\Console\Application` |
| <0.1% |         128 B |     1 | `getCommandName` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Callee         | Location                                     |
| -----: | ------------: | ----: | -------------- | -------------------------------------------- |
| 100.0% |      4.94 MiB |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |         760 B |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|  <0.1% |         128 B |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | Memory growth | Calls | Callee                       | Location                                    |
| ----: | ------------: | ----: | ---------------------------- | ------------------------------------------- |
| 91.7% |      4.53 MiB |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| 11.0% |       555 KiB |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  0.1% |      4.09 KiB |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |      1.66 KiB |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% |         952 B |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `initialize` (`Composer\Command\BaseCommand`)

|     % | Memory growth | Calls | Callee               | Location                                     |
| ----: | ------------: | ----: | -------------------- | -------------------------------------------- |
| 99.9% |      4.52 MiB |     1 | `tryComposer`        | `Composer\Command\BaseCommand`               |
|  0.1% |      2.68 KiB |     1 | `loadClass`          | `Composer\Autoload\ClassLoader`              |
| <0.1% |         880 B |     3 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |
| <0.1% |         768 B |     4 | `getOption`          | `Symfony\Component\Console\Input\Input`      |
| <0.1% |         536 B |     1 | `dispatch`           | `Composer\EventDispatcher\EventDispatcher`   |

###### `createComposer` (`Composer\Factory`)

|     % | Memory growth | Calls | Callee                  | Location                                    |
| ----: | ------------: | ----: | ----------------------- | ------------------------------------------- |
| 24.3% |       1.1 MiB |     1 | `load`                  | `Composer\Package\Loader\RootPackageLoader` |
| 16.9% |       783 KiB |     1 | `validateSchema`        | `Composer\Json\JsonFile`                    |
| 15.0% |       695 KiB |     1 | `createHttpDownloader`  | `Composer\Factory`                          |
| 14.1% |       654 KiB |    11 | `loadClass`             | `Composer\Autoload\ClassLoader`             |
| 12.1% |       560 KiB |     1 | `createDownloadManager` | `Composer\Factory`                          |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Memory growth | Calls | Callee           | Location                                    |
| -----: | ------------: | ----: | ---------------- | ------------------------------------------- |
| 100.0% |      4.52 MiB |     1 | `getComposer`    | `Composer\Console\Application`              |
|  <0.1% |         128 B |     1 | `getApplication` | `Symfony\Component\Console\Command\Command` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Callee                     | Location                 |
| -----: | ------------: | ----: | -------------------------- | ------------------------ |
| 100.0% |      4.52 MiB |     1 | `create`                   | `Composer\Factory`       |
|  <0.1% |         128 B |     1 | `isInputCompletionProcess` | `Composer\Util\Platform` |

###### `create` (`Composer\Factory`)

|      % | Memory growth | Calls | Callee           | Location           |
| -----: | ------------: | ----: | ---------------- | ------------------ |
| 100.0% |      4.52 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Callee                  | Location             |
| -----: | ------------: | ------: | ----------------------- | -------------------- |
| 927.3% |      36.2 MiB | 112,666 | `match`                 | `Composer\Pcre\Preg` |
|  <0.1% |         128 B | 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | Memory growth | Calls | Callee                 | Location                                    |
| -----: | ------------: | ----: | ---------------------- | ------------------------------------------- |
| 102.2% |      2.88 MiB |   660 | `php_strip_whitespace` | `<unknown>`                                 |
|  47.4% |      1.34 MiB |   660 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  33.9% |       980 KiB |   660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  17.9% |       518 KiB |   660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|   1.1% |      31.3 KiB |   619 | `str_replace`          | `<unknown>`                                 |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Callee       | Location                                    |
| -----: | ------------: | ----: | ------------ | ------------------------------------------- |
| 100.0% |      2.33 MiB |     3 | `init`       | `Symfony\Component\Console\Application`     |
|  <0.1% |         384 B |     3 | `get`        | `Symfony\Component\Console\Application`     |
|  <0.1% |         256 B |   105 | `has`        | `Symfony\Component\Console\Application`     |
|  <0.1% |         128 B |   144 | `getAliases` | `Symfony\Component\Console\Command\Command` |

###### `rewind` (`FilterIterator`)

|     % | Memory growth | Calls | Callee        | Location                                                           |
| ----: | ------------: | ----: | ------------- | ------------------------------------------------------------------ |
| 97.1% |      1.24 MiB |   153 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  6.6% |      86.9 KiB |    12 | `rewind`      | `FilterIterator`                                                   |
|  2.0% |      26.1 KiB |     3 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  1.0% |      13.3 KiB |   153 | `key`         | `FilesystemIterator`                                               |
|  0.1% |         672 B |     3 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |

###### `getChildren` (`RecursiveDirectoryIterator`)

|    % | Memory growth | Calls | Callee        | Location                                                       |
| ---: | ------------: | ----: | ------------- | -------------------------------------------------------------- |
| 3.0% |      37.6 KiB |   150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `file_get_contents` (`<unknown>`)

|    % | Memory growth | Calls | Callee   | Location                     |
| ---: | ------------: | ----: | -------- | ---------------------------- |
| 0.1% |         256 B |     6 | `handle` | `Composer\Util\ErrorHandler` |

## Peak memory growth

### Hottest functions

#### Self peak memory growth

Functions with the most peak memory growth within the function body, excluding callees.

|     % | Peak memory growth |   Calls |     Mean | Function               | Location                                                       |
| ----: | -----------------: | ------: | -------: | ---------------------- | -------------------------------------------------------------- |
| 84.2% |           8.02 MiB |     225 | 36.5 KiB | `{closure}`            | `Composer\Autoload`                                            |
|  4.4% |            433 KiB |       1 |  433 KiB | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                          |
|  3.7% |            360 KiB |     660 |    559 B | `php_strip_whitespace` | `<unknown>`                                                    |
|  2.4% |            230 KiB |       5 | 46.1 KiB | `json_decode`          | `<unknown>`                                                    |
|  2.0% |            192 KiB |      13 | 14.8 KiB | `file_get_contents`    | `<unknown>`                                                    |
|  1.4% |            141 KiB |      10 | 14.1 KiB | `{closure}`            | `<unknown>`                                                    |
|  0.9% |           84.3 KiB |       1 | 84.3 KiB | `loadClassLoader`      | `ComposerAutoloaderInitComposerPhar1724333316`                 |
|  0.3% |             28 KiB |       1 |   28 KiB | `createRepos`          | `Composer\Repository\RepositoryFactory`                        |
|  0.2% |           23.4 KiB |   1,061 |   22.5 B | `expandRefs`           | `JsonSchema\SchemaStorage`                                     |
|  0.1% |             12 KiB |       1 |   12 KiB | `includeIfExists`      | `<unknown>`                                                    |
|  0.1% |           8.41 KiB |      40 |    215 B | `parse`                | `JsonSchema\Uri\UriResolver`                                   |
|  0.1% |           6.43 KiB |     844 |    7.8 B | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  0.1% |           5.55 KiB | 118,310 |  0.048 B | `preg_match`           | `<unknown>`                                                    |
| <0.1% |           4.85 KiB |       1 | 4.85 KiB | `main()`               | `<unknown>`                                                    |
| <0.1% |           1.91 KiB |      19 |    103 B | `filter_var`           | `<unknown>`                                                    |
| <0.1% |            1,016 B |      53 |   19.2 B | `resolveRefSchema`     | `JsonSchema\SchemaStorage`                                     |
| <0.1% |              976 B |      23 |   42.4 B | `decodePropertyPaths`  | `JsonSchema\Entity\JsonPointer`                                |
| <0.1% |              704 B |   1,430 |  0.492 B | `is_object`            | `<unknown>`                                                    |
| <0.1% |              640 B |   1,084 |   0.59 B | `is_array`             | `<unknown>`                                                    |
| <0.1% |              640 B |     868 |  0.737 B | `property_exists`      | `<unknown>`                                                    |

##### Categories

Categories accounting for at least 1.0% of self peak memory growth.

###### Ours

|     % | Peak memory growth | Calls |     Mean | Function                | Location                                                       |
| ----: | -----------------: | ----: | -------: | ----------------------- | -------------------------------------------------------------- |
| 84.2% |           8.02 MiB |   225 | 36.5 KiB | `{closure}`             | `Composer\Autoload`                                            |
|  4.4% |            433 KiB |     1 |  433 KiB | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                          |
|  1.4% |            141 KiB |    10 | 14.1 KiB | `{closure}`             | `<unknown>`                                                    |
|  0.9% |           84.3 KiB |     1 | 84.3 KiB | `loadClassLoader`       | `ComposerAutoloaderInitComposerPhar1724333316`                 |
|  0.3% |             28 KiB |     1 |   28 KiB | `createRepos`           | `Composer\Repository\RepositoryFactory`                        |
|  0.2% |           23.4 KiB | 1,061 |   22.5 B | `expandRefs`            | `JsonSchema\SchemaStorage`                                     |
|  0.1% |           8.41 KiB |    40 |    215 B | `parse`                 | `JsonSchema\Uri\UriResolver`                                   |
|  0.1% |           6.43 KiB |   844 |    7.8 B | `current`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
| <0.1% |           4.85 KiB |     1 | 4.85 KiB | `main()`                | `<unknown>`                                                    |
| <0.1% |            1,016 B |    53 |   19.2 B | `resolveRefSchema`      | `JsonSchema\SchemaStorage`                                     |
| <0.1% |              976 B |    23 |   42.4 B | `decodePropertyPaths`   | `JsonSchema\Entity\JsonPointer`                                |
| <0.1% |              504 B |     1 |    504 B | `loadSchema`            | `JsonSchema\Uri\UriRetriever`                                  |
| <0.1% |              384 B |   226 |    1.7 B | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                                |
| <0.1% |              160 B |    36 |   4.44 B | `encodePath`            | `JsonSchema\Entity\JsonPointer`                                |
| <0.1% |              144 B |    18 |      8 B | `generate`              | `JsonSchema\Uri\UriResolver`                                   |
| <0.1% |              128 B |    25 |   5.12 B | `__construct`           | `JsonSchema\Entity\JsonPointer`                                |
| <0.1% |              128 B |    45 |   2.84 B | `applyDefaultValues`    | `JsonSchema\Constraints\UndefinedConstraint`                   |
| <0.1% |              128 B |    20 |    6.4 B | `resolve`               | `JsonSchema\Uri\UriResolver`                                   |
| <0.1% |               96 B |    45 |   2.13 B | `check`                 | `JsonSchema\Constraints\UndefinedConstraint`                   |
| <0.1% |               64 B |     1 |     64 B | `createRepository`      | `Composer\Repository\RepositoryManager`                        |

###### Standard library

|     % | Peak memory growth |   Calls |      Mean | Function               | Location             |
| ----: | -----------------: | ------: | --------: | ---------------------- | -------------------- |
|  3.7% |            360 KiB |     660 |     559 B | `php_strip_whitespace` | `<unknown>`          |
|  2.4% |            230 KiB |       5 |  46.1 KiB | `json_decode`          | `<unknown>`          |
|  2.0% |            192 KiB |      13 |  14.8 KiB | `file_get_contents`    | `<unknown>`          |
|  0.1% |           5.55 KiB | 118,310 |   0.048 B | `preg_match`           | `<unknown>`          |
| <0.1% |           1.91 KiB |      19 |     103 B | `filter_var`           | `<unknown>`          |
| <0.1% |              704 B |   1,430 |   0.492 B | `is_object`            | `<unknown>`          |
| <0.1% |              640 B |   1,084 |    0.59 B | `is_array`             | `<unknown>`          |
| <0.1% |              640 B |     868 |   0.737 B | `property_exists`      | `<unknown>`          |
| <0.1% |              480 B |   3,422 |    0.14 B | `explode`              | `<unknown>`          |
| <0.1% |              424 B |   7,655 |  0.0554 B | `strtr`                | `<unknown>`          |
| <0.1% |              392 B |     881 |   0.445 B | `is_string`            | `<unknown>`          |
| <0.1% |              208 B |  31,859 | 0.00653 B | `substr`               | `<unknown>`          |
| <0.1% |              128 B |       1 |     128 B | `json_last_error`      | `<unknown>`          |
| <0.1% |              104 B |     190 |   0.547 B | `array_key_exists`     | `<unknown>`          |
| <0.1% |               64 B |     844 |  0.0758 B | `__construct`          | `SplFileInfo`        |
| <0.1% |               40 B |   1,688 |  0.0237 B | `getFilename`          | `DirectoryIterator`  |
| <0.1% |               40 B |     844 |  0.0474 B | `key`                  | `FilesystemIterator` |
| <0.1% |               32 B |      10 |     3.2 B | `get_object_vars`      | `<unknown>`          |

#### Total peak memory growth

Functions with the most peak memory growth within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

##### Categories

Categories accounting for at least 1.0% of self peak memory growth.

###### Ours

|      % | Peak memory growth | Calls |     Mean | Function             | Location                                    |
| -----: | -----------------: | ----: | -------: | -------------------- | ------------------------------------------- |
| 100.0% |           9.52 MiB |     1 | 9.52 MiB | `main()`             | `<unknown>`                                 |
|  90.5% |           8.62 MiB |     1 | 8.62 MiB | `doRun`              | `Composer\Console\Application`              |
|  90.5% |           8.62 MiB |     1 | 8.62 MiB | `run`                | `Composer\Console\Application`              |
|  90.5% |           8.62 MiB |     1 | 8.62 MiB | `run`                | `Symfony\Component\Console\Application`     |
|  84.2% |           8.02 MiB |   226 | 36.3 KiB | `loadClass`          | `Composer\Autoload\ClassLoader`             |
|  84.2% |           8.02 MiB |   225 | 36.5 KiB | `{closure}`          | `Composer\Autoload`                         |
|  58.2% |           5.54 MiB |     1 | 5.54 MiB | `doRun`              | `Symfony\Component\Console\Application`     |
|  58.2% |           5.54 MiB |     1 | 5.54 MiB | `doRunCommand`       | `Symfony\Component\Console\Application`     |
|  58.2% |           5.54 MiB |     1 | 5.54 MiB | `run`                | `Symfony\Component\Console\Command\Command` |
|  47.4% |           4.51 MiB |     1 | 4.51 MiB | `create`             | `Composer\Factory`                          |
|  47.4% |           4.51 MiB |     2 | 2.26 MiB | `createComposer`     | `Composer\Factory`                          |
|  47.4% |           4.51 MiB |     1 | 4.51 MiB | `getComposer`        | `Composer\Console\Application`              |
|  47.4% |           4.51 MiB |     1 | 4.51 MiB | `initialize`         | `Composer\Command\BaseCommand`              |
|  47.4% |           4.51 MiB |     1 | 4.51 MiB | `tryComposer`        | `Composer\Command\BaseCommand`              |
|  23.9% |           2.28 MiB |     3 |  777 KiB | `find`               | `Symfony\Component\Console\Application`     |
|  23.9% |           2.28 MiB |   148 | 15.8 KiB | `init`               | `Symfony\Component\Console\Application`     |
|  23.7% |           2.26 MiB |     1 | 2.26 MiB | `getDefaultCommands` | `Composer\Console\Application`              |
|  13.7% |           1.31 MiB |     1 | 1.31 MiB | `load`               | `Composer\Package\Loader\RootPackageLoader` |
|  10.8% |           1.03 MiB |     1 | 1.03 MiB | `dump`               | `Composer\Autoload\AutoloadGenerator`       |
|  10.8% |           1.03 MiB |     1 | 1.03 MiB | `execute`            | `Composer\Command\DumpAutoloadCommand`      |

###### Standard library

|     % | Peak memory growth |   Calls |      Mean | Function               | Location             |
| ----: | -----------------: | ------: | --------: | ---------------------- | -------------------- |
|  3.7% |            360 KiB |     660 |     559 B | `php_strip_whitespace` | `<unknown>`          |
|  2.4% |            230 KiB |       5 |  46.1 KiB | `json_decode`          | `<unknown>`          |
|  2.0% |            192 KiB |      13 |  14.8 KiB | `file_get_contents`    | `<unknown>`          |
|  0.2% |           15.7 KiB |     162 |    99.1 B | `rewind`               | `FilterIterator`     |
|  0.1% |           6.57 KiB |   2,858 |    2.35 B | `next`                 | `FilterIterator`     |
|  0.1% |           5.55 KiB | 118,310 |   0.048 B | `preg_match`           | `<unknown>`          |
| <0.1% |           1.91 KiB |      19 |     103 B | `filter_var`           | `<unknown>`          |
| <0.1% |              704 B |   1,430 |   0.492 B | `is_object`            | `<unknown>`          |
| <0.1% |              640 B |   1,084 |    0.59 B | `is_array`             | `<unknown>`          |
| <0.1% |              640 B |     868 |   0.737 B | `property_exists`      | `<unknown>`          |
| <0.1% |              480 B |   3,422 |    0.14 B | `explode`              | `<unknown>`          |
| <0.1% |              424 B |   7,655 |  0.0554 B | `strtr`                | `<unknown>`          |
| <0.1% |              392 B |     881 |   0.445 B | `is_string`            | `<unknown>`          |
| <0.1% |              264 B |      33 |       8 B | `array_map`            | `<unknown>`          |
| <0.1% |              208 B |  31,859 | 0.00653 B | `substr`               | `<unknown>`          |
| <0.1% |              128 B |       1 |     128 B | `json_last_error`      | `<unknown>`          |
| <0.1% |              104 B |     190 |   0.547 B | `array_key_exists`     | `<unknown>`          |
| <0.1% |               64 B |     844 |  0.0758 B | `__construct`          | `SplFileInfo`        |
| <0.1% |               40 B |   1,688 |  0.0237 B | `getFilename`          | `DirectoryIterator`  |
| <0.1% |               40 B |     844 |  0.0474 B | `key`                  | `FilesystemIterator` |

##### Callers

Callers with the largest contribution to each function's total peak memory growth. Inlining can make caller attribution imprecise.

###### `doRun` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           8.62 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller   | Location    |
| -----: | -----------------: | ----: | -------- | ----------- |
| 100.0% |           8.62 MiB |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                       |
| -----: | -----------------: | ----: | ------ | ------------------------------ |
| 100.0% |           8.62 MiB |     1 | `run`  | `Composer\Console\Application` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Peak memory growth | Calls | Caller               | Location                                |
| ----: | -----------------: | ----: | -------------------- | --------------------------------------- |
| 24.9% |              2 MiB |    31 | `getDefaultCommands` | `Composer\Console\Application`          |
| 10.8% |            886 KiB |    62 | `{closure}`          | `Composer\Autoload`                     |
|  9.9% |            817 KiB |     9 | `doRun`              | `Composer\Console\Application`          |
|  8.4% |            690 KiB |     3 | `__construct`        | `Composer\Util\HttpDownloader`          |
|  7.4% |            606 KiB |     1 | `createRepository`   | `Composer\Repository\RepositoryManager` |

###### `{closure}` (`Composer\Autoload`)

|      % | Peak memory growth | Calls | Caller      | Location                        |
| -----: | -----------------: | ----: | ----------- | ------------------------------- |
| 100.0% |           8.02 MiB |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller  | Location                       |
| -----: | -----------------: | ----: | ------- | ------------------------------ |
| 100.0% |           5.54 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller  | Location                                |
| -----: | -----------------: | ----: | ------- | --------------------------------------- |
| 100.0% |           5.54 MiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Peak memory growth | Calls | Caller         | Location                                |
| -----: | -----------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |           5.54 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `create` (`Composer\Factory`)

|      % | Peak memory growth | Calls | Caller        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           4.51 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `createComposer` (`Composer\Factory`)

|      % | Peak memory growth | Calls | Caller   | Location           |
| -----: | -----------------: | ----: | -------- | ------------------ |
| 100.0% |           4.51 MiB |     1 | `create` | `Composer\Factory` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           4.51 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Caller | Location                                    |
| -----: | -----------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |           4.51 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Caller       | Location                       |
| -----: | -----------------: | ----: | ------------ | ------------------------------ |
| 100.0% |           4.51 MiB |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller  | Location                       |
| -----: | -----------------: | ----: | ------- | ------------------------------ |
| 100.0% |           2.28 MiB |     2 | `doRun` | `Composer\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           2.28 MiB |     3 | `find` | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           2.26 MiB |     1 | `init` | `Symfony\Component\Console\Application` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

|      % | Peak memory growth | Calls | Caller           | Location           |
| -----: | -----------------: | ----: | ---------------- | ------------------ |
| 100.0% |           1.31 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | Peak memory growth | Calls | Caller    | Location                               |
| -----: | -----------------: | ----: | --------- | -------------------------------------- |
| 100.0% |           1.03 MiB |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Peak memory growth | Calls | Caller | Location                                    |
| -----: | -----------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |           1.03 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller        | Location                                   |
| -----: | -----------------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |            360 KiB |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `json_decode` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                      |
| -----: | -----------------: | ----: | ------------ | ----------------------------- |
| 100.0% |            230 KiB |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever` |

###### `file_get_contents` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller           | Location                     |
| -----: | -----------------: | ----: | ---------------- | ---------------------------- |
| 100.0% |            192 KiB |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle` |

###### `rewind` (`FilterIterator`)

|     % | Peak memory growth | Calls | Caller      | Location                                       |
| ----: | -----------------: | ----: | ----------- | ---------------------------------------------- |
| 58.1% |            9.1 KiB |    12 | `rewind`    | `FilterIterator`                               |
| 58.1% |            9.1 KiB |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 41.9% |           6.57 KiB |   147 | `next`      | `FilterIterator`                               |

###### `next` (`FilterIterator`)

|      % | Peak memory growth | Calls | Caller      | Location                                       |
| -----: | -----------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |           6.57 KiB | 2,198 | `next`      | `FilterIterator`                               |
| 100.0% |           6.57 KiB |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_match` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller  | Location                     |
| -----: | -----------------: | ----: | ------- | ---------------------------- |
| 100.0% |           5.55 KiB |    40 | `parse` | `JsonSchema\Uri\UriResolver` |

###### `filter_var` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller    | Location                     |
| -----: | -----------------: | ----: | --------- | ---------------------------- |
| 100.0% |           1.91 KiB |    19 | `resolve` | `JsonSchema\Uri\UriResolver` |

###### `is_object` (`<unknown>`)

|     % | Peak memory growth | Calls | Caller       | Location                                     |
| ----: | -----------------: | ----: | ------------ | -------------------------------------------- |
| 85.2% |              600 B | 1,061 | `expandRefs` | `JsonSchema\SchemaStorage`                   |
| 14.8% |              104 B |    45 | `check`      | `JsonSchema\Constraints\UndefinedConstraint` |

###### `is_array` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                   |
| -----: | -----------------: | ----: | ------------ | -------------------------- |
| 100.0% |              640 B |   709 | `expandRefs` | `JsonSchema\SchemaStorage` |

###### `property_exists` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                   |
| -----: | -----------------: | ----: | ------------ | -------------------------- |
| 100.0% |              640 B |   704 | `expandRefs` | `JsonSchema\SchemaStorage` |

###### `explode` (`<unknown>`)

|     % | Peak memory growth | Calls | Caller                | Location                        |
| ----: | -----------------: | ----: | --------------------- | ------------------------------- |
| 78.3% |              376 B |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer` |
| 21.7% |              104 B |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer` |

###### `strtr` (`<unknown>`)

|     % | Peak memory growth | Calls | Caller                  | Location                        |
| ----: | -----------------: | ----: | ----------------------- | ------------------------------- |
| 41.5% |              176 B |    45 | `decodePath`            | `JsonSchema\Entity\JsonPointer` |
| 34.0% |              144 B |   227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |
| 24.5% |              104 B |    36 | `encodePath`            | `JsonSchema\Entity\JsonPointer` |

###### `is_string` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                   |
| -----: | -----------------: | ----: | ------------ | -------------------------- |
| 100.0% |              392 B |    20 | `expandRefs` | `JsonSchema\SchemaStorage` |

###### `array_map` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                | Location                        |
| -----: | -----------------: | ----: | --------------------- | ------------------------------- |
| 100.0% |              264 B |    19 | `encodePropertyPaths` | `JsonSchema\Entity\JsonPointer` |

###### `substr` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                  | Location                        |
| -----: | -----------------: | ----: | ----------------------- | ------------------------------- |
| 100.0% |              208 B |   668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |

###### `json_last_error` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                      |
| -----: | -----------------: | ----: | ------------ | ----------------------------- |
| 100.0% |              128 B |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever` |

###### `array_key_exists` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller     | Location                     |
| -----: | -----------------: | ----: | ---------- | ---------------------------- |
| 100.0% |              104 B |    36 | `generate` | `JsonSchema\Uri\UriResolver` |

###### `__construct` (`SplFileInfo`)

|      % | Peak memory growth | Calls | Caller        | Location                               |
| -----: | -----------------: | ----: | ------------- | -------------------------------------- |
| 100.0% |               64 B |   844 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |

###### `getFilename` (`DirectoryIterator`)

|      % | Peak memory growth | Calls | Caller   | Location                                                           |
| -----: | -----------------: | ----: | -------- | ------------------------------------------------------------------ |
| 100.0% |               40 B |   844 | `accept` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `key` (`FilesystemIterator`)

|      % | Peak memory growth | Calls | Caller   | Location         |
| -----: | -----------------: | ----: | -------- | ---------------- |
| 100.0% |               40 B |   153 | `rewind` | `FilterIterator` |

##### Callees

Callees with the largest contribution to each function's total peak memory growth. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % | Peak memory growth | Calls | Callee            | Location                                     |
| ----: | -----------------: | ----: | ----------------- | -------------------------------------------- |
| 90.5% |           8.62 MiB |     1 | `run`             | `Composer\Console\Application`               |
|  5.0% |            485 KiB |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`              |
|  2.4% |            237 KiB |     1 | `includeIfExists` | `<unknown>`                                  |
|  1.4% |            134 KiB |     1 | `__construct`     | `Symfony\Component\Console\Input\ArrayInput` |
|  0.7% |           65.3 KiB |     1 | `__construct`     | `Symfony\Component\Console\Output\Output`    |

###### `doRun` (`Composer\Console\Application`)

|     % | Peak memory growth | Calls | Callee      | Location                                |
| ----: | -----------------: | ----: | ----------- | --------------------------------------- |
| 64.3% |           5.54 MiB |     1 | `doRun`     | `Symfony\Component\Console\Application` |
| 26.4% |           2.28 MiB |     2 | `find`      | `Symfony\Component\Console\Application` |
|  9.3% |            817 KiB |     9 | `loadClass` | `Composer\Autoload\ClassLoader`         |

###### `run` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Callee | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           8.62 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee  | Location                       |
| -----: | -----------------: | ----: | ------- | ------------------------------ |
| 100.0% |           8.62 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|      % | Peak memory growth | Calls | Callee      | Location                        |
| -----: | -----------------: | ----: | ----------- | ------------------------------- |
| 100.0% |           8.02 MiB |   225 | `{closure}` | `Composer\Autoload`             |
|  <0.1% |              736 B |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

|     % | Peak memory growth | Calls | Callee      | Location                        |
| ----: | -----------------: | ----: | ----------- | ------------------------------- |
| 10.8% |            886 KiB |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee         | Location                                |
| -----: | -----------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |           5.54 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee | Location                                    |
| -----: | -----------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |           5.54 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | Peak memory growth | Calls | Callee       | Location                               |
| ----: | -----------------: | ----: | ------------ | -------------------------------------- |
| 81.4% |           4.51 MiB |     1 | `initialize` | `Composer\Command\BaseCommand`         |
| 18.6% |           1.03 MiB |     1 | `execute`    | `Composer\Command\DumpAutoloadCommand` |

###### `create` (`Composer\Factory`)

|      % | Peak memory growth | Calls | Callee           | Location           |
| -----: | -----------------: | ----: | ---------------- | ------------------ |
| 100.0% |           4.51 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `createComposer` (`Composer\Factory`)

|     % | Peak memory growth | Calls | Callee                  | Location                                    |
| ----: | -----------------: | ----: | ----------------------- | ------------------------------------------- |
| 28.9% |           1.31 MiB |     1 | `load`                  | `Composer\Package\Loader\RootPackageLoader` |
| 20.8% |            961 KiB |     1 | `createHttpDownloader`  | `Composer\Factory`                          |
| 15.9% |            734 KiB |     1 | `validateSchema`        | `Composer\Json\JsonFile`                    |
| 12.1% |            560 KiB |    11 | `loadClass`             | `Composer\Autoload\ClassLoader`             |
| 10.4% |            482 KiB |     1 | `createDownloadManager` | `Composer\Factory`                          |

###### `getComposer` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Callee   | Location           |
| -----: | -----------------: | ----: | -------- | ------------------ |
| 100.0% |           4.51 MiB |     1 | `create` | `Composer\Factory` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Callee        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           4.51 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Callee        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           4.51 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           2.28 MiB |     3 | `init` | `Symfony\Component\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

|     % | Peak memory growth | Calls | Callee               | Location                                |
| ----: | -----------------: | ----: | -------------------- | --------------------------------------- |
| 99.2% |           2.26 MiB |     1 | `getDefaultCommands` | `Composer\Console\Application`          |
|  0.8% |           19.3 KiB |    34 | `add`                | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

|     % | Peak memory growth | Calls | Callee               | Location                                    |
| ----: | -----------------: | ----: | -------------------- | ------------------------------------------- |
| 88.4% |              2 MiB |    31 | `loadClass`          | `Composer\Autoload\ClassLoader`             |
|  7.5% |            173 KiB |     1 | `getDefaultCommands` | `Symfony\Component\Console\Application`     |
|  4.1% |           95.1 KiB |    30 | `__construct`        | `Symfony\Component\Console\Command\Command` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

|     % | Peak memory growth | Calls | Callee                  | Location                                        |
| ----: | -----------------: | ----: | ----------------------- | ----------------------------------------------- |
| 47.4% |            634 KiB |     1 | `defaultRepos`          | `Composer\Repository\RepositoryFactory`         |
| 19.5% |            261 KiB |     1 | `loadClass`             | `Composer\Autoload\ClassLoader`                 |
| 18.8% |            252 KiB |     1 | `guessVersion`          | `Composer\Package\Version\VersionGuesser`       |
|  8.1% |            108 KiB |     1 | `hasPackageNamingError` | `Composer\Package\Loader\ValidatingArrayLoader` |
|  6.1% |           81.2 KiB |     1 | `load`                  | `Composer\Package\Loader\ArrayLoader`           |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | Peak memory growth | Calls | Callee          | Location                                       |
| ----: | -----------------: | ----: | --------------- | ---------------------------------------------- |
| 56.4% |            594 KiB |     3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 41.1% |            433 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
|  2.5% |           25.9 KiB |     1 | `loadClass`     | `Composer\Autoload\ClassLoader`                |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Peak memory growth | Calls | Callee | Location                              |
| -----: | -----------------: | ----: | ------ | ------------------------------------- |
| 100.0% |           1.03 MiB |     1 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `rewind` (`FilterIterator`)

|     % | Peak memory growth | Calls | Callee    | Location                                                           |
| ----: | -----------------: | ----: | --------- | ------------------------------------------------------------------ |
| 99.5% |           15.6 KiB |   153 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 58.1% |            9.1 KiB |    12 | `rewind`  | `FilterIterator`                                                   |
|  0.2% |               40 B |   153 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  0.2% |               40 B |   153 | `key`     | `FilesystemIterator`                                               |

###### `next` (`FilterIterator`)

|      % | Peak memory growth | Calls | Callee   | Location         |
| -----: | -----------------: | ----: | -------- | ---------------- |
| 100.0% |           6.57 KiB | 2,198 | `next`   | `FilterIterator` |
| 100.0% |           6.57 KiB |   147 | `rewind` | `FilterIterator` |

###### `array_map` (`<unknown>`)

|      % | Peak memory growth | Calls | Callee       | Location                        |
| -----: | -----------------: | ----: | ------------ | ------------------------------- |
| 100.0% |              264 B |    36 | `encodePath` | `JsonSchema\Entity\JsonPointer` |
