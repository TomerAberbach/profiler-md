# Wall time, allocated heap, allocation, and deallocation profile

Spent 328.9ms, allocated 1.19 GiB, recorded 1,129,141 allocations, and recorded 1,100,858 deallocations.

| Category         |     % |    Time |     Size | Allocations | Deallocations |
| ---------------- | ----: | ------: | -------: | ----------: | ------------: |
| Ours             | 68.5% | 225.4ms | 1.12 GiB |     562,528 |       894,225 |
| Standard library | 31.4% | 103.4ms | 73.8 MiB |     566,415 |       206,473 |
| Unknown          | <0.1% |   0.1ms | 93.6 KiB |         197 |           160 |
| Native           | <0.1% |   1.0µs |    128 B |           1 |             0 |

## Wall time

### Hottest functions

#### Self time

Functions with the most wall time spent within the function body, excluding callees.

|     % |   Time |   Calls |   Mean | Function                | Location                                    |
| ----: | -----: | ------: | -----: | ----------------------- | ------------------------------------------- |
| 14.5% | 47.8ms |     660 |  0.1ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
| 11.1% | 36.7ms |     660 |  0.1ms | `php_strip_whitespace`  | `<unknown>`                                 |
| 10.4% | 34.3ms |     225 |  0.2ms | `{closure}`             | `Composer\Autoload`                         |
|  9.6% | 31.6ms | 112,666 |  0.3µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                        |
|  7.2% | 23.6ms | 116,846 |  0.2µs | `match`                 | `Composer\Pcre\Preg`                        |
|  6.6% | 21.6ms | 118,310 |  0.2µs | `preg_match`            | `<unknown>`                                 |
|  4.8% | 15.8ms | 112,666 |  0.1µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                        |
|  4.0% | 13.3ms | 116,846 |  0.1µs | `pregMatch`             | `Composer\Pcre\Preg`                        |
|  3.7% | 12.1ms | 109,496 |  0.1µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  3.1% | 10.3ms |   1,331 |  7.8µs | `preg_match_all`        | `<unknown>`                                 |
|  2.4% |  7.7ms |  23,586 |  0.3µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.6% |  5.3ms | 112,666 | <0.1µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                        |
|  1.6% |  5.2ms | 118,166 | <0.1µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                        |
|  1.4% |  4.6ms |  94,500 | <0.1µs | `strlen`                | `<unknown>`                                 |
|  0.9% |  2.9ms |  31,859 |  0.1µs | `substr`                | `<unknown>`                                 |
|  0.9% |  2.9ms |     623 |  4.6µs | `findShortestPath`      | `Composer\Util\Filesystem`                  |
|  0.8% |  2.8ms |   2,509 |  1.1µs | `normalizePath`         | `Composer\Util\Filesystem`                  |
|  0.8% |  2.6ms |      10 |  0.3ms | `proc_open`             | `<unknown>`                                 |
|  0.8% |  2.5ms |   2,858 |  0.9µs | `next`                  | `FilterIterator`                            |
|  0.7% |  2.5ms |      44 |  0.1ms | `stream_select`         | `<unknown>`                                 |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|     % |   Time |   Calls |   Mean | Function                | Location                                                       |
| ----: | -----: | ------: | -----: | ----------------------- | -------------------------------------------------------------- |
| 14.5% | 47.8ms |     660 |  0.1ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
| 10.4% | 34.3ms |     225 |  0.2ms | `{closure}`             | `Composer\Autoload`                                            |
|  9.6% | 31.6ms | 112,666 |  0.3µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                                           |
|  7.2% | 23.6ms | 116,846 |  0.2µs | `match`                 | `Composer\Pcre\Preg`                                           |
|  4.8% | 15.8ms | 112,666 |  0.1µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                                           |
|  4.0% | 13.3ms | 116,846 |  0.1µs | `pregMatch`             | `Composer\Pcre\Preg`                                           |
|  3.7% | 12.1ms | 109,496 |  0.1µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  2.4% |  7.7ms |  23,586 |  0.3µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  1.6% |  5.3ms | 112,666 | <0.1µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                                           |
|  1.6% |  5.2ms | 118,166 | <0.1µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                                           |
|  0.9% |  2.9ms |     623 |  4.6µs | `findShortestPath`      | `Composer\Util\Filesystem`                                     |
|  0.8% |  2.8ms |   2,509 |  1.1µs | `normalizePath`         | `Composer\Util\Filesystem`                                     |
|  0.7% |  2.3ms |       3 |  0.8ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.6% |  2.0ms |     660 |  3.1µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  0.4% |  1.4ms |       1 |  1.4ms | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                          |
|  0.3% |  1.1ms |     660 |  1.7µs | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.3% |  1.0ms |     624 |  1.6µs | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`                          |
|  0.3% |  0.9ms |      10 |  0.1ms | `{closure}`             | `<unknown>`                                                    |
|  0.3% |  0.9ms |   3,221 |  0.3µs | `replaceCallback`       | `Composer\Pcre\Preg`                                           |
|  0.2% |  0.7ms |     844 |  0.8µs | `current`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### Standard library

|     % |   Time |   Calls |   Mean | Function                | Location                     |
| ----: | -----: | ------: | -----: | ----------------------- | ---------------------------- |
| 11.1% | 36.7ms |     660 |  0.1ms | `php_strip_whitespace`  | `<unknown>`                  |
|  6.6% | 21.6ms | 118,310 |  0.2µs | `preg_match`            | `<unknown>`                  |
|  3.1% | 10.3ms |   1,331 |  7.8µs | `preg_match_all`        | `<unknown>`                  |
|  1.4% |  4.6ms |  94,500 | <0.1µs | `strlen`                | `<unknown>`                  |
|  0.9% |  2.9ms |  31,859 |  0.1µs | `substr`                | `<unknown>`                  |
|  0.8% |  2.6ms |      10 |  0.3ms | `proc_open`             | `<unknown>`                  |
|  0.8% |  2.5ms |   2,858 |  0.9µs | `next`                  | `FilterIterator`             |
|  0.7% |  2.5ms |      44 |  0.1ms | `stream_select`         | `<unknown>`                  |
|  0.7% |  2.4ms |      18 |  0.1ms | `stream_get_contents`   | `<unknown>`                  |
|  0.6% |  1.9ms |     844 |  2.2µs | `hasChildren`           | `RecursiveDirectoryIterator` |
|  0.5% |  1.7ms |     681 |  2.5µs | `realpath`              | `<unknown>`                  |
|  0.4% |  1.3ms |  16,850 |  0.1µs | `strpos`                | `<unknown>`                  |
|  0.4% |  1.2ms |   3,422 |  0.3µs | `explode`               | `<unknown>`                  |
|  0.3% |  1.1ms |     153 |  7.0µs | `__construct`           | `RecursiveDirectoryIterator` |
|  0.3% |  0.9ms |       1 |  0.9ms | `openssl_x509_parse`    | `<unknown>`                  |
|  0.2% |  0.8ms |   1,254 |  0.6µs | `var_export`            | `<unknown>`                  |
|  0.2% |  0.6ms |   7,655 |  0.1µs | `strtr`                 | `<unknown>`                  |
|  0.2% |  0.6ms |     240 |  2.5µs | `file_exists`           | `<unknown>`                  |
|  0.2% |  0.5ms |   3,228 |  0.2µs | `preg_replace_callback` | `<unknown>`                  |
|  0.1% |  0.5ms |   4,786 |  0.1µs | `dirname`               | `<unknown>`                  |

#### Total time

Functions with the most wall time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % |    Time |   Calls |    Mean | Function               | Location                                       |
| -----: | ------: | ------: | ------: | ---------------------- | ---------------------------------------------- |
| 100.0% | 328.9ms |       1 | 328.9ms | `main()`               | `<unknown>`                                    |
|  98.6% | 324.1ms |       1 | 324.1ms | `run`                  | `Composer\Console\Application`                 |
|  98.6% | 324.1ms |       1 | 324.1ms | `run`                  | `Symfony\Component\Console\Application`        |
|  97.6% | 321.0ms |       1 | 321.0ms | `doRun`                | `Composer\Console\Application`                 |
|  93.4% | 307.0ms |       1 | 307.0ms | `doRun`                | `Symfony\Component\Console\Application`        |
|  93.3% | 306.9ms |       1 | 306.9ms | `doRunCommand`         | `Symfony\Component\Console\Application`        |
|  93.3% | 306.9ms |       1 | 306.9ms | `run`                  | `Symfony\Component\Console\Command\Command`    |
|  84.3% | 277.4ms |       1 | 277.4ms | `execute`              | `Composer\Command\DumpAutoloadCommand`         |
|  84.3% | 277.2ms |       1 | 277.2ms | `dump`                 | `Composer\Autoload\AutoloadGenerator`          |
|  78.2% | 257.3ms |       3 |  85.8ms | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  72.2% | 237.3ms |     660 |   0.4ms | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`     |
|  56.7% | 186.5ms |     660 |   0.3ms | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  37.2% | 122.4ms | 109,496 |   1.1µs | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  34.4% | 113.3ms | 112,666 |   1.0µs | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                           |
|  29.6% |  97.5ms | 112,666 |   0.9µs | `matchStrictGroups`    | `Composer\Pcre\Preg`                           |
|  19.1% |  63.0ms | 116,846 |   0.5µs | `match`                | `Composer\Pcre\Preg`                           |
|  11.1% |  36.7ms |     660 |   0.1ms | `php_strip_whitespace` | `<unknown>`                                    |
|  10.8% |  35.5ms |     226 |   0.2ms | `loadClass`            | `Composer\Autoload\ClassLoader`                |
|  10.5% |  34.6ms |     225 |   0.2ms | `{closure}`            | `Composer\Autoload`                            |
|  10.4% |  34.2ms | 116,846 |   0.3µs | `pregMatch`            | `Composer\Pcre\Preg`                           |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|      % |    Time |   Calls |    Mean | Function              | Location                                       |
| -----: | ------: | ------: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% | 328.9ms |       1 | 328.9ms | `main()`              | `<unknown>`                                    |
|  98.6% | 324.1ms |       1 | 324.1ms | `run`                 | `Composer\Console\Application`                 |
|  98.6% | 324.1ms |       1 | 324.1ms | `run`                 | `Symfony\Component\Console\Application`        |
|  97.6% | 321.0ms |       1 | 321.0ms | `doRun`               | `Composer\Console\Application`                 |
|  93.4% | 307.0ms |       1 | 307.0ms | `doRun`               | `Symfony\Component\Console\Application`        |
|  93.3% | 306.9ms |       1 | 306.9ms | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  93.3% | 306.9ms |       1 | 306.9ms | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  84.3% | 277.4ms |       1 | 277.4ms | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  84.3% | 277.2ms |       1 | 277.2ms | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  78.2% | 257.3ms |       3 |  85.8ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  72.2% | 237.3ms |     660 |   0.4ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  56.7% | 186.5ms |     660 |   0.3ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  37.2% | 122.4ms | 109,496 |   1.1µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  34.4% | 113.3ms | 112,666 |   1.0µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  29.6% |  97.5ms | 112,666 |   0.9µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  19.1% |  63.0ms | 116,846 |   0.5µs | `match`               | `Composer\Pcre\Preg`                           |
|  10.8% |  35.5ms |     226 |   0.2ms | `loadClass`           | `Composer\Autoload\ClassLoader`                |
|  10.5% |  34.6ms |     225 |   0.2ms | `{closure}`           | `Composer\Autoload`                            |
|  10.4% |  34.2ms | 116,846 |   0.3µs | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   8.9% |  29.4ms |       1 |  29.4ms | `initialize`          | `Composer\Command\BaseCommand`                 |

###### Standard library

|     % |   Time |   Calls |   Mean | Function               | Location                     |
| ----: | -----: | ------: | -----: | ---------------------- | ---------------------------- |
| 11.1% | 36.7ms |     660 |  0.1ms | `php_strip_whitespace` | `<unknown>`                  |
|  6.6% | 21.6ms | 118,310 |  0.2µs | `preg_match`           | `<unknown>`                  |
|  3.2% | 10.4ms |   2,858 |  3.7µs | `next`                 | `FilterIterator`             |
|  3.1% | 10.3ms |   1,331 |  7.8µs | `preg_match_all`       | `<unknown>`                  |
|  1.4% |  4.6ms |  94,500 | <0.1µs | `strlen`               | `<unknown>`                  |
|  0.9% |  2.9ms |  31,859 |  0.1µs | `substr`               | `<unknown>`                  |
|  0.8% |  2.6ms |      10 |  0.3ms | `proc_open`            | `<unknown>`                  |
|  0.7% |  2.5ms |      44 |  0.1ms | `stream_select`        | `<unknown>`                  |
|  0.7% |  2.4ms |      18 |  0.1ms | `stream_get_contents`  | `<unknown>`                  |
|  0.6% |  1.9ms |     844 |  2.2µs | `hasChildren`          | `RecursiveDirectoryIterator` |
|  0.5% |  1.7ms |     681 |  2.5µs | `realpath`             | `<unknown>`                  |
|  0.4% |  1.3ms |  16,850 |  0.1µs | `strpos`               | `<unknown>`                  |
|  0.4% |  1.2ms |   3,422 |  0.3µs | `explode`              | `<unknown>`                  |
|  0.4% |  1.2ms |     150 |  7.7µs | `getChildren`          | `RecursiveDirectoryIterator` |
|  0.3% |  1.1ms |     153 |  7.0µs | `__construct`          | `RecursiveDirectoryIterator` |
|  0.3% |  0.9ms |       1 |  0.9ms | `openssl_x509_parse`   | `<unknown>`                  |
|  0.2% |  0.8ms |   1,254 |  0.6µs | `var_export`           | `<unknown>`                  |
|  0.2% |  0.6ms |   7,655 |  0.1µs | `strtr`                | `<unknown>`                  |
|  0.2% |  0.6ms |     240 |  2.5µs | `file_exists`          | `<unknown>`                  |
|  0.2% |  0.6ms |     162 |  3.4µs | `rewind`               | `FilterIterator`             |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % |    Time | Calls | Caller   | Location    |
| -----: | ------: | ----: | -------- | ----------- |
| 100.0% | 324.1ms |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % |    Time | Calls | Caller | Location                       |
| -----: | ------: | ----: | ------ | ------------------------------ |
| 100.0% | 324.1ms |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % |    Time | Calls | Caller | Location                                |
| -----: | ------: | ----: | ------ | --------------------------------------- |
| 100.0% | 321.0ms |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % |    Time | Calls | Caller  | Location                       |
| -----: | ------: | ----: | ------- | ------------------------------ |
| 100.0% | 307.0ms |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |    Time | Calls | Caller  | Location                                |
| -----: | ------: | ----: | ------- | --------------------------------------- |
| 100.0% | 306.9ms |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % |    Time | Calls | Caller         | Location                                |
| -----: | ------: | ----: | -------------- | --------------------------------------- |
| 100.0% | 306.9ms |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |    Time | Calls | Caller | Location                                    |
| -----: | ------: | ----: | ------ | ------------------------------------------- |
| 100.0% | 277.4ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % |    Time | Calls | Caller    | Location                               |
| -----: | ------: | ----: | --------- | -------------------------------------- |
| 100.0% | 277.2ms |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % |    Time | Calls | Caller | Location                              |
| -----: | ------: | ----: | ------ | ------------------------------------- |
| 100.0% | 257.3ms |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % |    Time | Calls | Caller      | Location                                       |
| -----: | ------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 237.3ms |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % |    Time | Calls | Caller        | Location                                   |
| -----: | ------: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 186.5ms |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Caller        | Location                                    |
| ----: | ------: | ------: | ------------- | ------------------------------------------- |
| 99.8% | 122.1ms | 109,466 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.2% |   0.2ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Caller            | Location                                       |
| ----: | ------: | ------: | ----------------- | ---------------------------------------------- |
| 97.3% | 110.2ms | 109,496 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  2.0% |   2.3ms |   2,509 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.7% |   0.8ms |     660 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |  17.0µs |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % |   Time |   Calls | Caller                | Location             |
| -----: | -----: | ------: | --------------------- | -------------------- |
| 100.0% | 97.5ms | 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Caller              | Location             |
| ----: | -----: | ------: | ------------------- | -------------------- |
| 96.3% | 60.6ms | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.7% |  2.3ms |   4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

|      % |   Time | Calls | Caller        | Location                                   |
| -----: | -----: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 36.7ms |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % |  Time | Calls | Caller                  | Location                       |
| ----: | ----: | ----: | ----------------------- | ------------------------------ |
| 22.3% | 7.9ms |    31 | `getDefaultCommands`    | `Composer\Console\Application` |
| 17.0% | 6.0ms |    62 | `{closure}`             | `Composer\Autoload`            |
|  8.7% | 3.1ms |    11 | `createComposer`        | `Composer\Factory`             |
|  7.6% | 2.7ms |     9 | `doRun`                 | `Composer\Console\Application` |
|  6.8% | 2.4ms |    13 | `createDownloadManager` | `Composer\Factory`             |

###### `{closure}` (`Composer\Autoload`)

|      % |   Time | Calls | Caller      | Location                        |
| -----: | -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 34.6ms |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % |   Time |   Calls | Caller  | Location             |
| -----: | -----: | ------: | ------- | -------------------- |
| 100.0% | 34.2ms | 116,846 | `match` | `Composer\Pcre\Preg` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % |   Time | Calls | Caller | Location                                    |
| -----: | -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 29.4ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `preg_match` (`<unknown>`)

|     % |   Time |   Calls | Caller         | Location                                                       |
| ----: | -----: | ------: | -------------- | -------------------------------------------------------------- |
| 96.9% | 20.9ms | 116,846 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
|  1.7% |  0.4ms |   1,354 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  0.4% |  0.1ms |       4 | `normalize`    | `Composer\Semver\VersionParser`                                |
|  0.3% |  0.1ms |      48 | `validateName` | `Symfony\Component\Console\Command\Command`                    |
|  0.2% |  0.1ms |      40 | `parse`        | `JsonSchema\Uri\UriResolver`                                   |

###### `next` (`FilterIterator`)

|      % |   Time | Calls | Caller      | Location                                       |
| -----: | -----: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 10.4ms |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  90.4% |  9.4ms | 2,198 | `next`      | `FilterIterator`                               |

###### `preg_match_all` (`<unknown>`)

|     % |   Time | Calls | Caller                  | Location                                              |
| ----: | -----: | ----: | ----------------------- | ----------------------------------------------------- |
| 99.1% | 10.2ms | 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  0.7% |  0.1ms |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.2% | 20.0µs |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `strlen` (`<unknown>`)

|     % |   Time |  Calls | Caller             | Location                                    |
| ----: | -----: | -----: | ------------------ | ------------------------------------------- |
| 97.4% |  4.4ms | 91,802 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.4% |  0.1ms |  1,869 | `findShortestPath` | `Composer\Util\Filesystem`                  |
|  1.0% | 45.0µs |    660 | `__construct`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |  6.0µs |     97 | `array_filter`     | `<unknown>`                                 |
|  0.1% |  3.0µs |     30 | `skipHeredoc`      | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `substr` (`<unknown>`)

|     % |  Time |  Calls | Caller                  | Location                                       |
| ----: | ----: | -----: | ----------------------- | ---------------------------------------------- |
| 84.7% | 2.4ms | 26,003 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  5.2% | 0.2ms |  1,886 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  2.6% | 0.1ms |  1,246 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  2.2% | 0.1ms |    660 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.2% | 0.1ms |    668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |

###### `proc_open` (`<unknown>`)

|     % |  Time | Calls | Caller            | Location                             |
| ----: | ----: | ----: | ----------------- | ------------------------------------ |
| 77.6% | 2.0ms |     8 | `start`           | `Symfony\Component\Process\Process`  |
| 22.4% | 0.6ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `stream_select` (`<unknown>`)

|     % |   Time | Calls | Caller         | Location                                        |
| ----: | -----: | ----: | -------------- | ----------------------------------------------- |
| 98.2% |  2.4ms |    36 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes`     |
|  1.8% | 44.0µs |     8 | `write`        | `Symfony\Component\Process\Pipes\AbstractPipes` |

###### `stream_get_contents` (`<unknown>`)

|     % |   Time | Calls | Caller            | Location                             |
| ----: | -----: | ----: | ----------------- | ------------------------------------ |
| 99.5% |  2.4ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |
|  0.4% | 10.0µs |     8 | `getOutput`       | `Symfony\Component\Process\Process`  |
|  0.1% |  2.0µs |     8 | `getErrorOutput`  | `Symfony\Component\Process\Process`  |

###### `hasChildren` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 1.9ms |   844 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `realpath` (`<unknown>`)

|     % |   Time | Calls | Caller           | Location                                       |
| ----: | -----: | ----: | ---------------- | ---------------------------------------------- |
| 96.7% |  1.6ms |   663 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  1.7% | 29.0µs |     4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`          |
|  0.7% | 12.0µs |     5 | `createComposer` | `Composer\Factory`                             |
|  0.4% |  7.0µs |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.4% |  6.0µs |     1 | `translate`      | `JsonSchema\Uri\UriRetriever`                  |

###### `strpos` (`<unknown>`)

|     % |  Time | Calls | Caller             | Location                                       |
| ----: | ----: | ----: | ------------------ | ---------------------------------------------- |
| 29.9% | 0.4ms | 5,018 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| 23.3% | 0.3ms | 4,763 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 15.9% | 0.2ms | 3,130 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
| 11.0% | 0.1ms | 1,320 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 10.7% | 0.1ms | 1,248 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator`          |

###### `explode` (`<unknown>`)

|     % |   Time | Calls | Caller                | Location                                          |
| ----: | -----: | ----: | --------------------- | ------------------------------------------------- |
| 68.8% |  0.8ms | 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 27.0% |  0.3ms |   660 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  2.2% | 26.0µs |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.9% | 11.0µs |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.6% |  7.0µs |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 1.2ms |   150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `__construct` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 1.1ms |   153 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `openssl_x509_parse` (`<unknown>`)

|      % |  Time | Calls | Caller           | Location                     |
| -----: | ----: | ----: | ---------------- | ---------------------------- |
| 100.0% | 0.9ms |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle` |

###### `var_export` (`<unknown>`)

|     % |  Time | Calls | Caller                 | Location                              |
| ----: | ----: | ----: | ---------------------- | ------------------------------------- |
| 45.3% | 0.3ms |     5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |
| 30.3% | 0.2ms |   624 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
| 24.1% | 0.2ms |   624 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
|  0.3% | 2.0µs |     1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `strtr` (`<unknown>`)

|     % |  Time | Calls | Caller             | Location                                       |
| ----: | ----: | ----: | ------------------ | ---------------------------------------------- |
| 30.8% | 0.2ms | 3,517 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 22.5% | 0.1ms |     1 | `getStaticFile`    | `Composer\Autoload\AutoloadGenerator`          |
| 21.3% | 0.1ms | 2,509 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  8.8% | 0.1ms |   660 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  7.7% | 0.1ms |   625 | `addClass`         | `Composer\ClassMapGenerator\ClassMap`          |

###### `file_exists` (`<unknown>`)

|     % |  Time | Calls | Caller                  | Location                              |
| ----: | ----: | ----: | ----------------------- | ------------------------------------- |
| 91.7% | 0.5ms |   225 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`       |
|  1.5% | 9.0µs |     1 | `createComposer`        | `Composer\Factory`                    |
|  1.5% | 9.0µs |     3 | `dump`                  | `Composer\Autoload\AutoloadGenerator` |
|  1.5% | 9.0µs |     2 | `safeCopy`              | `Composer\Util\Filesystem`            |
|  1.0% | 6.0µs |     3 | `createConfig`          | `Composer\Factory`                    |

###### `rewind` (`FilterIterator`)

|     % |  Time | Calls | Caller      | Location                                       |
| ----: | ----: | ----: | ----------- | ---------------------------------------------- |
| 71.3% | 0.4ms |   147 | `next`      | `FilterIterator`                               |
| 28.7% | 0.2ms |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 24.7% | 0.1ms |    12 | `rewind`    | `FilterIterator`                               |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % |    Time | Calls | Callee            | Location                                  |
| ----: | ------: | ----: | ----------------- | ----------------------------------------- |
| 98.6% | 324.1ms |     1 | `run`             | `Composer\Console\Application`            |
|  0.6% |   2.0ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.4% |   1.3ms |     1 | `includeIfExists` | `<unknown>`                               |
|  0.2% |   0.8ms |     1 | `__construct`     | `Composer\Console\Application`            |
|  0.1% |   0.4ms |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % |    Time | Calls | Callee | Location                                |
| -----: | ------: | ----: | ------ | --------------------------------------- |
| 100.0% | 324.1ms |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|     % |    Time | Calls | Callee        | Location                                |
| ----: | ------: | ----: | ------------- | --------------------------------------- |
| 99.0% | 321.0ms |     1 | `doRun`       | `Composer\Console\Application`          |
|  0.5% |   1.6ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
|  0.4% |   1.4ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
| <0.1% |  46.0µs |     1 | `configureIO` | `Symfony\Component\Console\Application` |
| <0.1% |  30.0µs |     2 | `putenv`      | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % |    Time | Calls | Callee              | Location                                |
| ----: | ------: | ----: | ------------------- | --------------------------------------- |
| 95.7% | 307.0ms |     1 | `doRun`             | `Symfony\Component\Console\Application` |
|  3.4% |  10.9ms |     2 | `find`              | `Symfony\Component\Console\Application` |
|  0.8% |   2.7ms |     9 | `loadClass`         | `Composer\Autoload\ClassLoader`         |
| <0.1% |   0.1ms |     2 | `call`              | `Composer\Util\Silencer`                |
| <0.1% |  18.0µs |     1 | `file_get_contents` | `<unknown>`                             |

###### `doRun` (`Symfony\Component\Console\Application`)

|     % |    Time | Calls | Callee               | Location                                     |
| ----: | ------: | ----: | -------------------- | -------------------------------------------- |
| 99.9% | 306.9ms |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
| <0.1% |   0.1ms |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
| <0.1% |   0.1ms |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
| <0.1% |  30.0µs |     1 | `find`               | `Symfony\Component\Console\Application`      |
| <0.1% |   2.0µs |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |    Time | Calls | Callee         | Location                                     |
| -----: | ------: | ----: | -------------- | -------------------------------------------- |
| 100.0% | 306.9ms |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |   5.0µs |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|  <0.1% |   1.0µs |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % |    Time | Calls | Callee                       | Location                                    |
| ----: | ------: | ----: | ---------------------------- | ------------------------------------------- |
| 90.4% | 277.4ms |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  9.6% |  29.4ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |  30.0µs |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |   7.0µs |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% |   5.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|     % |    Time | Calls | Callee      | Location                                   |
| ----: | ------: | ----: | ----------- | ------------------------------------------ |
| 99.9% | 277.2ms |     1 | `dump`      | `Composer\Autoload\AutoloadGenerator`      |
| <0.1% |   0.1ms |     2 | `write`     | `Composer\IO\ConsoleIO`                    |
| <0.1% |  30.0µs |     1 | `loadClass` | `Composer\Autoload\ClassLoader`            |
| <0.1% |  10.0µs |     9 | `getOption` | `Symfony\Component\Console\Input\Input`    |
| <0.1% |   9.0µs |     1 | `dispatch`  | `Composer\EventDispatcher\EventDispatcher` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % |    Time | Calls | Callee                      | Location                                       |
| ----: | ------: | ----: | --------------------------- | ---------------------------------------------- |
| 92.8% | 257.3ms |     3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  5.6% |  15.6ms |   624 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|  0.8% |   2.1ms |     1 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |   0.4ms |     6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
|  0.1% |   0.2ms |     1 | `loadClass`                 | `Composer\Autoload\ClassLoader`                |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % |    Time | Calls | Callee          | Location                                       |
| ----: | ------: | ----: | --------------- | ---------------------------------------------- |
| 92.2% | 237.3ms |   660 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  4.1% |  10.4ms |   660 | `next`          | `FilterIterator`                               |
|  1.2% |   3.1ms |   660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.6% |   1.6ms |   663 | `realpath`      | `<unknown>`                                    |
|  0.2% |   0.4ms |     2 | `loadClass`     | `Composer\Autoload\ClassLoader`                |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % |    Time | Calls | Callee                 | Location                                    |
| ----: | ------: | ----: | ---------------------- | ------------------------------------------- |
| 78.6% | 186.5ms |   660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
| 15.4% |  36.7ms |   660 | `php_strip_whitespace` | `<unknown>`                                 |
|  3.4% |   8.1ms |   660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  1.4% |   3.3ms |   660 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.1% |   0.2ms |   660 | `getExtraTypes`        | `Composer\ClassMapGenerator\PhpFileParser`  |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Callee        | Location                                    |
| ----: | ------: | ------: | ------------- | ------------------------------------------- |
| 65.5% | 122.1ms | 109,466 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  4.2% |   7.9ms |  23,586 | `skipString`  | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  2.4% |   4.4ms |  91,802 | `strlen`      | `<unknown>`                                 |
|  1.3% |   2.4ms |  26,003 | `substr`      | `<unknown>`                                 |
|  0.4% |   0.7ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Callee                | Location             |
| ----: | ------: | ------: | --------------------- | -------------------- |
| 90.1% | 110.2ms | 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Callee              | Location             |
| ----: | -----: | ------: | ------------------- | -------------------- |
| 86.1% | 97.5ms | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Callee                  | Location             |
| ----: | -----: | ------: | ----------------------- | -------------------- |
| 62.2% | 60.6ms | 112,666 | `match`                 | `Composer\Pcre\Preg` |
|  5.4% |  5.3ms | 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Callee               | Location             |
| ----: | -----: | ------: | -------------------- | -------------------- |
| 54.3% | 34.2ms | 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
|  8.1% |  5.1ms | 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % |   Time | Calls | Callee      | Location                        |
| ----: | -----: | ----: | ----------- | ------------------------------- |
| 97.5% | 34.6ms |   225 | `{closure}` | `Composer\Autoload`             |
|  3.1% |  1.1ms |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

|     % |  Time | Calls | Callee      | Location                        |
| ----: | ----: | ----: | ----------- | ------------------------------- |
| 17.4% | 6.0ms |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Callee       | Location    |
| ----: | -----: | ------: | ------------ | ----------- |
| 61.1% | 20.9ms | 116,846 | `preg_match` | `<unknown>` |

###### `initialize` (`Composer\Command\BaseCommand`)

|     % |   Time | Calls | Callee        | Location                                   |
| ----: | -----: | ----: | ------------- | ------------------------------------------ |
| 99.7% | 29.3ms |     1 | `tryComposer` | `Composer\Command\BaseCommand`             |
|  0.1% | 26.0µs |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`            |
| <0.1% | 11.0µs |     1 | `dispatch`    | `Composer\EventDispatcher\EventDispatcher` |
| <0.1% |  9.0µs |     4 | `getOption`   | `Symfony\Component\Console\Input\Input`    |
| <0.1% |  8.0µs |     9 | `hasOption`   | `Symfony\Component\Console\Input\Input`    |

###### `next` (`FilterIterator`)

|     % |  Time | Calls | Callee        | Location                                                           |
| ----: | ----: | ----: | ------------- | ------------------------------------------------------------------ |
| 90.4% | 9.4ms | 2,198 | `next`        | `FilterIterator`                                                   |
| 21.1% | 2.2ms |   838 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| 12.9% | 1.3ms |   147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  9.4% | 1.0ms |   691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  6.4% | 0.7ms |   691 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |

###### `getChildren` (`RecursiveDirectoryIterator`)

|     % |  Time | Calls | Callee        | Location                                                       |
| ----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 94.6% | 1.1ms |   150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `rewind` (`FilterIterator`)

|     % |   Time | Calls | Callee        | Location                                                           |
| ----: | -----: | ----: | ------------- | ------------------------------------------------------------------ |
| 46.3% |  0.3ms |   153 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 24.7% |  0.1ms |    12 | `rewind`      | `FilterIterator`                                                   |
|  9.3% |  0.1ms |   153 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  6.2% | 34.0µs |     3 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  3.6% | 20.0µs |   153 | `key`         | `FilesystemIterator`                                               |

## Allocated heap

### Hottest functions

#### Self size

Functions with the most bytes allocated within the function body, excluding callees.

|     % |      Size |   Calls |     Mean | Function               | Location                                                       |
| ----: | --------: | ------: | -------: | ---------------------- | -------------------------------------------------------------- |
| 87.4% |  1.04 GiB |     660 | 1.61 MiB | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  3.3% |  40.7 MiB |     225 |  185 KiB | `{closure}`            | `Composer\Autoload`                                            |
|  3.0% |  36.7 MiB | 118,310 |    325 B | `preg_match`           | `<unknown>`                                                    |
|  1.9% |  23.7 MiB |     660 | 36.7 KiB | `php_strip_whitespace` | `<unknown>`                                                    |
|  1.9% |  22.7 MiB |       1 | 22.7 MiB | `dump`                 | `Composer\Autoload\AutoloadGenerator`                          |
|  0.3% |  3.65 MiB |     844 | 4.42 KiB | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  0.3% |  3.44 MiB | 112,666 |     32 B | `matchStrictGroups`    | `Composer\Pcre\Preg`                                           |
|  0.2% |  2.82 MiB |   1,331 | 2.17 KiB | `preg_match_all`       | `<unknown>`                                                    |
|  0.2% |  2.24 MiB |   1,254 | 1.83 KiB | `var_export`           | `<unknown>`                                                    |
|  0.2% |  2.08 MiB |   2,509 |    870 B | `normalizePath`        | `Composer\Util\Filesystem`                                     |
|  0.2% |   1.9 MiB |   3,422 |    582 B | `explode`              | `<unknown>`                                                    |
|  0.1% |  1.71 MiB |       1 | 1.71 MiB | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                          |
|  0.1% |  1.42 MiB |      10 |  146 KiB | `{closure}`            | `<unknown>`                                                    |
|  0.1% |  1.13 MiB |  31,859 |     37 B | `substr`               | `<unknown>`                                                    |
|  0.1% | 1,016 KiB |   7,655 |    136 B | `strtr`                | `<unknown>`                                                    |
|  0.1% |   787 KiB |     660 | 1.19 KiB | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  0.1% |   670 KiB |      13 | 51.5 KiB | `file_get_contents`    | `<unknown>`                                                    |
|  0.1% |   643 KiB |     150 | 4.29 KiB | `getChildren`          | `RecursiveDirectoryIterator`                                   |
| <0.1% |   595 KiB |     660 |    923 B | `normalizePath`        | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
| <0.1% |   546 KiB |      26 |   21 KiB | `fread`                | `<unknown>`                                                    |

##### Categories

Categories accounting for at least 1.0% of self size.

###### Ours

|     % |     Size |   Calls |     Mean | Function                | Location                                                       |
| ----: | -------: | ------: | -------: | ----------------------- | -------------------------------------------------------------- |
| 87.4% | 1.04 GiB |     660 | 1.61 MiB | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  3.3% | 40.7 MiB |     225 |  185 KiB | `{closure}`             | `Composer\Autoload`                                            |
|  1.9% | 22.7 MiB |       1 | 22.7 MiB | `dump`                  | `Composer\Autoload\AutoloadGenerator`                          |
|  0.3% | 3.65 MiB |     844 | 4.42 KiB | `current`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  0.3% | 3.44 MiB | 112,666 |     32 B | `matchStrictGroups`     | `Composer\Pcre\Preg`                                           |
|  0.2% | 2.08 MiB |   2,509 |    870 B | `normalizePath`         | `Composer\Util\Filesystem`                                     |
|  0.1% | 1.71 MiB |       1 | 1.71 MiB | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                          |
|  0.1% | 1.42 MiB |      10 |  146 KiB | `{closure}`             | `<unknown>`                                                    |
|  0.1% |  787 KiB |     660 | 1.19 KiB | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                     |
| <0.1% |  595 KiB |     660 |    923 B | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
| <0.1% |  508 KiB |     623 |    836 B | `findShortestPath`      | `Composer\Util\Filesystem`                                     |
| <0.1% |  222 KiB |       1 |  222 KiB | `loadClassLoader`       | `ComposerAutoloaderInitComposerPhar1724333316`                 |
| <0.1% |  201 KiB |     624 |    330 B | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`                          |
| <0.1% |  113 KiB |   4,180 |   27.7 B | `isMatch`               | `Composer\Pcre\Preg`                                           |
| <0.1% |  102 KiB |   3,221 |   32.3 B | `replaceCallback`       | `Composer\Pcre\Preg`                                           |
| <0.1% | 88.5 KiB |       3 | 29.5 KiB | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
| <0.1% | 87.7 KiB |       1 | 87.7 KiB | `getLoader`             | `ComposerAutoloaderInitComposerPhar1724333316`                 |
| <0.1% |   80 KiB |     625 |    131 B | `addClass`              | `Composer\ClassMapGenerator\ClassMap`                          |
| <0.1% | 79.9 KiB |     660 |    124 B | `add`                   | `Composer\ClassMapGenerator\FileList`                          |
| <0.1% | 74.6 KiB |     226 |    338 B | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                                |

###### Standard library

|     % |      Size |   Calls |     Mean | Function               | Location                     |
| ----: | --------: | ------: | -------: | ---------------------- | ---------------------------- |
|  3.0% |  36.7 MiB | 118,310 |    325 B | `preg_match`           | `<unknown>`                  |
|  1.9% |  23.7 MiB |     660 | 36.7 KiB | `php_strip_whitespace` | `<unknown>`                  |
|  0.2% |  2.82 MiB |   1,331 | 2.17 KiB | `preg_match_all`       | `<unknown>`                  |
|  0.2% |  2.24 MiB |   1,254 | 1.83 KiB | `var_export`           | `<unknown>`                  |
|  0.2% |   1.9 MiB |   3,422 |    582 B | `explode`              | `<unknown>`                  |
|  0.1% |  1.13 MiB |  31,859 |     37 B | `substr`               | `<unknown>`                  |
|  0.1% | 1,016 KiB |   7,655 |    136 B | `strtr`                | `<unknown>`                  |
|  0.1% |   670 KiB |      13 | 51.5 KiB | `file_get_contents`    | `<unknown>`                  |
|  0.1% |   643 KiB |     150 | 4.29 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
| <0.1% |   546 KiB |      26 |   21 KiB | `fread`                | `<unknown>`                  |
| <0.1% |   321 KiB |   4,786 |   68.7 B | `dirname`              | `<unknown>`                  |
| <0.1% |   320 KiB |     661 |    496 B | `pathinfo`             | `<unknown>`                  |
| <0.1% |   299 KiB |      45 | 6.65 KiB | `preg_replace`         | `<unknown>`                  |
| <0.1% |   263 KiB |       5 | 52.6 KiB | `json_decode`          | `<unknown>`                  |
| <0.1% |   233 KiB |   3,302 |   72.2 B | `implode`              | `<unknown>`                  |
| <0.1% |   161 KiB |      18 | 8.97 KiB | `stream_get_contents`  | `<unknown>`                  |
| <0.1% |   126 KiB |      15 | 8.39 KiB | `sprintf`              | `<unknown>`                  |
| <0.1% |   113 KiB |     681 |    170 B | `realpath`             | `<unknown>`                  |
| <0.1% |  84.6 KiB |     716 |    121 B | `ltrim`                | `<unknown>`                  |
| <0.1% |  74.7 KiB |   1,688 |   45.3 B | `getFilename`          | `DirectoryIterator`          |

#### Total size

Functions with the most bytes allocated within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % |     Size |   Calls |     Mean | Function              | Location                                       |
| -----: | -------: | ------: | -------: | --------------------- | ---------------------------------------------- |
| 100.0% | 1.19 GiB |       1 | 1.19 GiB | `main()`              | `<unknown>`                                    |
|  99.5% | 1.18 GiB |       1 | 1.18 GiB | `run`                 | `Composer\Console\Application`                 |
|  99.5% | 1.18 GiB |       1 | 1.18 GiB | `run`                 | `Symfony\Component\Console\Application`        |
|  99.5% | 1.18 GiB |       1 | 1.18 GiB | `doRun`               | `Composer\Console\Application`                 |
|  98.3% | 1.17 GiB |       1 | 1.17 GiB | `doRun`               | `Symfony\Component\Console\Application`        |
|  98.3% | 1.17 GiB |       1 | 1.17 GiB | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  98.3% | 1.17 GiB |       1 | 1.17 GiB | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  96.4% | 1.15 GiB |       1 | 1.15 GiB | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  96.4% | 1.15 GiB |       1 | 1.15 GiB | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  93.6% | 1.11 GiB |       3 |  379 MiB | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  93.0% |  1.1 GiB |     660 | 1.71 MiB | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  90.7% | 1.08 GiB |     660 | 1.67 MiB | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|   3.4% | 40.8 MiB |     226 |  185 KiB | `loadClass`           | `Composer\Autoload\ClassLoader`                |
|   3.3% | 40.7 MiB |     225 |  185 KiB | `{closure}`           | `Composer\Autoload`                            |
|   3.3% | 39.6 MiB | 112,666 |    369 B | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|   3.3% | 39.6 MiB | 112,666 |    369 B | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|   3.2% | 39.3 MiB | 109,496 |    377 B | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|   3.0% | 36.7 MiB | 118,310 |    325 B | `preg_match`          | `<unknown>`                                    |
|   3.0% | 36.6 MiB | 116,846 |    329 B | `match`               | `Composer\Pcre\Preg`                           |
|   3.0% | 36.6 MiB | 116,846 |    329 B | `pregMatch`           | `Composer\Pcre\Preg`                           |

##### Categories

Categories accounting for at least 1.0% of self size.

###### Ours

|      % |     Size |   Calls |     Mean | Function              | Location                                       |
| -----: | -------: | ------: | -------: | --------------------- | ---------------------------------------------- |
| 100.0% | 1.19 GiB |       1 | 1.19 GiB | `main()`              | `<unknown>`                                    |
|  99.5% | 1.18 GiB |       1 | 1.18 GiB | `run`                 | `Composer\Console\Application`                 |
|  99.5% | 1.18 GiB |       1 | 1.18 GiB | `run`                 | `Symfony\Component\Console\Application`        |
|  99.5% | 1.18 GiB |       1 | 1.18 GiB | `doRun`               | `Composer\Console\Application`                 |
|  98.3% | 1.17 GiB |       1 | 1.17 GiB | `doRun`               | `Symfony\Component\Console\Application`        |
|  98.3% | 1.17 GiB |       1 | 1.17 GiB | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  98.3% | 1.17 GiB |       1 | 1.17 GiB | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  96.4% | 1.15 GiB |       1 | 1.15 GiB | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  96.4% | 1.15 GiB |       1 | 1.15 GiB | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  93.6% | 1.11 GiB |       3 |  379 MiB | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  93.0% |  1.1 GiB |     660 | 1.71 MiB | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  90.7% | 1.08 GiB |     660 | 1.67 MiB | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|   3.4% | 40.8 MiB |     226 |  185 KiB | `loadClass`           | `Composer\Autoload\ClassLoader`                |
|   3.3% | 40.7 MiB |     225 |  185 KiB | `{closure}`           | `Composer\Autoload`                            |
|   3.3% | 39.6 MiB | 112,666 |    369 B | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|   3.3% | 39.6 MiB | 112,666 |    369 B | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|   3.2% | 39.3 MiB | 109,496 |    377 B | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|   3.0% | 36.6 MiB | 116,846 |    329 B | `match`               | `Composer\Pcre\Preg`                           |
|   3.0% | 36.6 MiB | 116,846 |    329 B | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   1.9% | 23.5 MiB |       1 | 23.5 MiB | `initialize`          | `Composer\Command\BaseCommand`                 |

###### Standard library

|     % |      Size |   Calls |     Mean | Function               | Location                     |
| ----: | --------: | ------: | -------: | ---------------------- | ---------------------------- |
|  3.0% |  36.7 MiB | 118,310 |    325 B | `preg_match`           | `<unknown>`                  |
|  1.9% |  23.7 MiB |     660 | 36.7 KiB | `php_strip_whitespace` | `<unknown>`                  |
|  0.4% |  4.59 MiB |   2,858 | 1.64 KiB | `next`                 | `FilterIterator`             |
|  0.2% |  2.82 MiB |   1,331 | 2.17 KiB | `preg_match_all`       | `<unknown>`                  |
|  0.2% |  2.24 MiB |   1,254 | 1.83 KiB | `var_export`           | `<unknown>`                  |
|  0.2% |   1.9 MiB |   3,422 |    582 B | `explode`              | `<unknown>`                  |
|  0.1% |  1.13 MiB |  31,859 |     37 B | `substr`               | `<unknown>`                  |
|  0.1% | 1,016 KiB |   7,655 |    136 B | `strtr`                | `<unknown>`                  |
|  0.1% |   796 KiB |     162 | 4.91 KiB | `rewind`               | `FilterIterator`             |
|  0.1% |   681 KiB |     150 | 4.54 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  0.1% |   670 KiB |      13 | 51.6 KiB | `file_get_contents`    | `<unknown>`                  |
| <0.1% |   546 KiB |      26 |   21 KiB | `fread`                | `<unknown>`                  |
| <0.1% |   321 KiB |   4,786 |   68.7 B | `dirname`              | `<unknown>`                  |
| <0.1% |   320 KiB |     661 |    496 B | `pathinfo`             | `<unknown>`                  |
| <0.1% |   299 KiB |      45 | 6.65 KiB | `preg_replace`         | `<unknown>`                  |
| <0.1% |   263 KiB |       5 | 52.6 KiB | `json_decode`          | `<unknown>`                  |
| <0.1% |   233 KiB |   3,302 |   72.2 B | `implode`              | `<unknown>`                  |
| <0.1% |   161 KiB |      18 | 8.97 KiB | `stream_get_contents`  | `<unknown>`                  |
| <0.1% |   126 KiB |      15 | 8.39 KiB | `sprintf`              | `<unknown>`                  |
| <0.1% |   113 KiB |     681 |    170 B | `realpath`             | `<unknown>`                  |

##### Callers

Callers with the largest contribution to each function's total size. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % |     Size | Calls | Caller   | Location    |
| -----: | -------: | ----: | -------- | ----------- |
| 100.0% | 1.18 GiB |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % |     Size | Calls | Caller | Location                       |
| -----: | -------: | ----: | ------ | ------------------------------ |
| 100.0% | 1.18 GiB |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % |     Size | Calls | Caller | Location                                |
| -----: | -------: | ----: | ------ | --------------------------------------- |
| 100.0% | 1.18 GiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % |     Size | Calls | Caller  | Location                       |
| -----: | -------: | ----: | ------- | ------------------------------ |
| 100.0% | 1.17 GiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |     Size | Calls | Caller  | Location                                |
| -----: | -------: | ----: | ------- | --------------------------------------- |
| 100.0% | 1.17 GiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % |     Size | Calls | Caller         | Location                                |
| -----: | -------: | ----: | -------------- | --------------------------------------- |
| 100.0% | 1.17 GiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |     Size | Calls | Caller | Location                                    |
| -----: | -------: | ----: | ------ | ------------------------------------------- |
| 100.0% | 1.15 GiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % |     Size | Calls | Caller    | Location                               |
| -----: | -------: | ----: | --------- | -------------------------------------- |
| 100.0% | 1.15 GiB |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % |     Size | Calls | Caller | Location                              |
| -----: | -------: | ----: | ------ | ------------------------------------- |
| 100.0% | 1.11 GiB |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % |    Size | Calls | Caller      | Location                                       |
| -----: | ------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 1.1 GiB |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % |     Size | Calls | Caller        | Location                                   |
| -----: | -------: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 1.08 GiB |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % |     Size | Calls | Caller                  | Location                       |
| ----: | -------: | ----: | ----------------------- | ------------------------------ |
| 23.8% | 9.72 MiB |    31 | `getDefaultCommands`    | `Composer\Console\Application` |
| 18.6% |  7.6 MiB |    62 | `{closure}`             | `Composer\Autoload`            |
|  8.1% | 3.32 MiB |    11 | `createComposer`        | `Composer\Factory`             |
|  6.7% | 2.74 MiB |    13 | `createDownloadManager` | `Composer\Factory`             |
|  6.6% | 2.69 MiB |     9 | `doRun`                 | `Composer\Console\Application` |

###### `{closure}` (`Composer\Autoload`)

|      % |     Size | Calls | Caller      | Location                        |
| -----: | -------: | ----: | ----------- | ------------------------------- |
| 100.0% | 40.7 MiB |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |     Size |   Calls | Caller            | Location                                       |
| ----: | -------: | ------: | ----------------- | ---------------------------------------------- |
| 99.3% | 39.3 MiB | 109,496 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  0.5% |  216 KiB |   2,509 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.1% | 56.8 KiB |     660 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |    1 KiB |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % |     Size |   Calls | Caller                | Location             |
| -----: | -------: | ------: | --------------------- | -------------------- |
| 100.0% | 39.6 MiB | 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |     Size |   Calls | Caller        | Location                                    |
| ----: | -------: | ------: | ------------- | ------------------------------------------- |
| 99.9% | 39.3 MiB | 109,466 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% | 20.5 KiB |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `preg_match` (`<unknown>`)

|     % |     Size |   Calls | Caller           | Location                                                       |
| ----: | -------: | ------: | ---------------- | -------------------------------------------------------------- |
| 99.9% | 36.6 MiB | 116,846 | `pregMatch`      | `Composer\Pcre\Preg`                                           |
|  0.1% | 33.2 KiB |      40 | `parse`          | `JsonSchema\Uri\UriResolver`                                   |
| <0.1% | 2.99 KiB |      12 | `isRegex`        | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| <0.1% | 1.07 KiB |       4 | `normalize`      | `Composer\Semver\VersionParser`                                |
| <0.1% |    999 B |       2 | `parseStability` | `Composer\Semver\VersionParser`                                |

###### `match` (`Composer\Pcre\Preg`)

|     % |     Size |   Calls | Caller              | Location             |
| ----: | -------: | ------: | ------------------- | -------------------- |
| 98.8% | 36.2 MiB | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  1.2% |  450 KiB |   4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % |     Size |   Calls | Caller  | Location             |
| -----: | -------: | ------: | ------- | -------------------- |
| 100.0% | 36.6 MiB | 116,846 | `match` | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

|      % |     Size | Calls | Caller        | Location                                   |
| -----: | -------: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 23.7 MiB |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % |     Size | Calls | Caller | Location                                    |
| -----: | -------: | ----: | ------ | ------------------------------------------- |
| 100.0% | 23.5 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `next` (`FilterIterator`)

|      % |     Size | Calls | Caller      | Location                                       |
| -----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 4.59 MiB |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 100.0% | 4.59 MiB | 2,198 | `next`      | `FilterIterator`                               |

###### `preg_match_all` (`<unknown>`)

|     % |     Size | Calls | Caller                  | Location                                              |
| ----: | -------: | ----: | ----------------------- | ----------------------------------------------------- |
| 99.2% |  2.8 MiB | 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  0.8% | 22.1 KiB |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
| <0.1% |    517 B |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `var_export` (`<unknown>`)

|     % |     Size | Calls | Caller                 | Location                              |
| ----: | -------: | ----: | ---------------------- | ------------------------------------- |
| 66.1% | 1.48 MiB |     5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |
| 18.4% |  421 KiB |   624 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
| 15.5% |  354 KiB |   624 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
| <0.1% |    532 B |     1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `explode` (`<unknown>`)

|     % |     Size | Calls | Caller                | Location                                          |
| ----: | -------: | ----: | --------------------- | ------------------------------------------------- |
| 72.8% | 1.38 MiB | 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 22.1% |  429 KiB |   660 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  3.7% |   72 KiB |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.7% | 12.8 KiB |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.5% | 10.2 KiB |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `substr` (`<unknown>`)

|     % |     Size |  Calls | Caller                  | Location                                       |
| ----: | -------: | -----: | ----------------------- | ---------------------------------------------- |
| 72.6% |  837 KiB | 26,003 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| 12.1% |  140 KiB |  1,886 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  6.6% | 76.4 KiB |  1,246 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  5.3% | 60.9 KiB |    660 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.8% | 32.7 KiB |    668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |

###### `strtr` (`<unknown>`)

|     % |     Size | Calls | Caller                  | Location                                              |
| ----: | -------: | ----: | ----------------------- | ----------------------------------------------------- |
| 98.1% |  997 KiB |     1 | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                 |
|  1.4% | 14.4 KiB |   227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                       |
|  0.1% | 1.03 KiB |    22 | `get`                   | `Composer\Config`                                     |
|  0.1% |    896 B |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.1% |    784 B |    45 | `decodePath`            | `JsonSchema\Entity\JsonPointer`                       |

###### `rewind` (`FilterIterator`)

|     % |    Size | Calls | Caller      | Location                                       |
| ----: | ------: | ----: | ----------- | ---------------------------------------------- |
| 86.3% | 687 KiB |   147 | `next`      | `FilterIterator`                               |
| 13.7% | 109 KiB |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 13.6% | 108 KiB |    12 | `rewind`    | `FilterIterator`                               |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % |    Size | Calls | Caller        | Location                                                       |
| -----: | ------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 681 KiB |   150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `file_get_contents` (`<unknown>`)

|     % |     Size | Calls | Caller           | Location                                    |
| ----: | -------: | ----: | ---------------- | ------------------------------------------- |
| 67.9% |  455 KiB |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`                |
| 18.2% |  122 KiB |     1 | `retrieve`       | `JsonSchema\Uri\Retrievers\FileGetContents` |
|  2.6% | 17.3 KiB |     1 | `createComposer` | `Composer\Factory`                          |
|  2.6% | 17.3 KiB |     1 | `doRun`          | `Composer\Console\Application`              |
|  2.6% | 17.3 KiB |     1 | `read`           | `Composer\Json\JsonFile`                    |

###### `fread` (`<unknown>`)

|      % |    Size | Calls | Caller         | Location                                    |
| -----: | ------: | ----: | -------------- | ------------------------------------------- |
| 100.0% | 546 KiB |    26 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `dirname` (`<unknown>`)

|     % |    Size | Calls | Caller                      | Location                                       |
| ----: | ------: | ----: | --------------------------- | ---------------------------------------------- |
| 99.4% | 319 KiB | 4,763 | `findShortestPath`          | `Composer\Util\Filesystem`                     |
|  0.3% |   984 B |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                   |
|  0.1% |   440 B |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |   192 B |     1 | `getLoader`                 | `ComposerAutoloaderInitComposerPhar1724333316` |
|  0.1% |   184 B |     1 | `findShortestPathCode`      | `Composer\Util\Filesystem`                     |

###### `pathinfo` (`<unknown>`)

|     % |    Size | Calls | Caller        | Location                                       |
| ----: | ------: | ----: | ------------- | ---------------------------------------------- |
| 99.8% | 320 KiB |   660 | `scanPaths`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |   616 B |     1 | `getLockFile` | `Composer\Factory`                             |

###### `preg_replace` (`<unknown>`)

|     % |     Size | Calls | Caller           | Location                        |
| ----: | -------: | ----: | ---------------- | ------------------------------- |
| 99.4% |  297 KiB |     4 | `replace`        | `Composer\Pcre\Preg`            |
|  0.4% | 1.33 KiB |    36 | `normalizePath`  | `JsonSchema\Uri\UriResolver`    |
|  0.1% |    253 B |     2 | `translate`      | `JsonSchema\Uri\UriRetriever`   |
|  0.1% |    210 B |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`    |
|  0.1% |    165 B |     2 | `parseStability` | `Composer\Semver\VersionParser` |

###### `json_decode` (`<unknown>`)

|     % |     Size | Calls | Caller           | Location                       |
| ----: | -------: | ----: | ---------------- | ------------------------------ |
| 97.4% |  256 KiB |     1 | `loadSchema`     | `JsonSchema\Uri\UriRetriever`  |
|  1.3% | 3.31 KiB |     2 | `parseJson`      | `Composer\Json\JsonFile`       |
|  0.7% |  1.8 KiB |     1 | `validateSchema` | `Composer\Json\JsonFile`       |
|  0.7% | 1.72 KiB |     1 | `doRun`          | `Composer\Console\Application` |

###### `implode` (`<unknown>`)

|     % |     Size | Calls | Caller                    | Location                                       |
| ----: | -------: | ----: | ------------------------- | ---------------------------------------------- |
| 71.9% |  167 KiB | 2,509 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 26.2% | 60.9 KiB |   660 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.7% | 1.58 KiB |     2 | `getTlsDefaults`          | `Composer\Util\StreamContextFactory`           |
|  0.4% | 1.03 KiB |    19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |
|  0.1% |    264 B |    89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |

###### `stream_get_contents` (`<unknown>`)

|     % |     Size | Calls | Caller            | Location                             |
| ----: | -------: | ----: | ----------------- | ------------------------------------ |
| 40.2% | 64.9 KiB |     8 | `getErrorOutput`  | `Symfony\Component\Process\Process`  |
| 39.9% | 64.4 KiB |     8 | `getOutput`       | `Symfony\Component\Process\Process`  |
| 19.9% | 32.2 KiB |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `sprintf` (`<unknown>`)

|     % |     Size | Calls | Caller          | Location                                     |
| ----: | -------: | ----: | --------------- | -------------------------------------------- |
| 95.7% |  120 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`        |
|  1.1% | 1.38 KiB |     4 | `set`           | `Symfony\Component\Console\Color`            |
|  1.1% | 1.38 KiB |     4 | `unset`         | `Symfony\Component\Console\Color`            |
|  0.3% |    448 B |     1 | `addLongOption` | `Symfony\Component\Console\Input\ArrayInput` |
|  0.3% |    448 B |     1 | `doRun`         | `Composer\Console\Application`               |

###### `realpath` (`<unknown>`)

|     % |    Size | Calls | Caller           | Location                                       |
| ----: | ------: | ----: | ---------------- | ---------------------------------------------- |
| 98.0% | 111 KiB |   663 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.5% |   570 B |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.4% |   502 B |     5 | `createComposer` | `Composer\Factory`                             |
|  0.4% |   488 B |     4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% |   268 B |     1 | `translate`      | `JsonSchema\Uri\UriRetriever`                  |

##### Callees

Callees with the largest contribution to each function's total size. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % |     Size | Calls | Callee            | Location                                  |
| ----: | -------: | ----: | ----------------- | ----------------------------------------- |
| 99.5% | 1.18 GiB |     1 | `run`             | `Composer\Console\Application`            |
|  0.2% |  2.2 MiB |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.1% | 1.82 MiB |     1 | `includeIfExists` | `<unknown>`                               |
|  0.1% |  921 KiB |     1 | `__construct`     | `Composer\Console\Application`            |
| <0.1% |  561 KiB |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % |     Size | Calls | Callee | Location                                |
| -----: | -------: | ----: | ------ | --------------------------------------- |
| 100.0% | 1.18 GiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|      % |     Size | Calls | Callee        | Location                                |
| -----: | -------: | ----: | ------------- | --------------------------------------- |
| 100.0% | 1.18 GiB |     1 | `doRun`       | `Composer\Console\Application`          |
|  <0.1% |   19 KiB |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
|  <0.1% | 17.8 KiB |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
|  <0.1% | 7.64 KiB |     1 | `configureIO` | `Symfony\Component\Console\Application` |
|  <0.1% |    560 B |     2 | `putenv`      | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % |     Size | Calls | Callee              | Location                                |
| ----: | -------: | ----: | ------------------- | --------------------------------------- |
| 98.8% | 1.17 GiB |     1 | `doRun`             | `Symfony\Component\Console\Application` |
|  1.0% | 11.9 MiB |     2 | `find`              | `Symfony\Component\Console\Application` |
|  0.2% | 2.69 MiB |     9 | `loadClass`         | `Composer\Autoload\ClassLoader`         |
| <0.1% | 19.5 KiB |     2 | `call`              | `Composer\Util\Silencer`                |
| <0.1% | 17.3 KiB |     1 | `file_get_contents` | `<unknown>`                             |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % |     Size | Calls | Callee           | Location                                |
| -----: | -------: | ----: | ---------------- | --------------------------------------- |
| 100.0% | 1.17 GiB |     1 | `doRunCommand`   | `Symfony\Component\Console\Application` |
|  <0.1% | 84.7 KiB |     1 | `bind`           | `Symfony\Component\Console\Input\Input` |
|  <0.1% | 15.8 KiB |     1 | `getDefinition`  | `Symfony\Component\Console\Application` |
|  <0.1% |    128 B |     1 | `find`           | `Symfony\Component\Console\Application` |
|  <0.1% |    128 B |     1 | `getCommandName` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |     Size | Calls | Callee         | Location                                     |
| -----: | -------: | ----: | -------------- | -------------------------------------------- |
| 100.0% | 1.17 GiB |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |    816 B |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|  <0.1% |    128 B |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % |     Size | Calls | Callee                       | Location                                    |
| ----: | -------: | ----: | ---------------------------- | ------------------------------------------- |
| 98.0% | 1.15 GiB |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  2.0% | 23.5 MiB |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% | 11.3 KiB |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% | 2.04 KiB |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |
| <0.1% | 2.02 KiB |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |     Size | Calls | Callee                         | Location                                   |
| -----: | -------: | ----: | ------------------------------ | ------------------------------------------ |
| 100.0% | 1.15 GiB |     1 | `dump`                         | `Composer\Autoload\AutoloadGenerator`      |
|  <0.1% | 52.6 KiB |     1 | `loadClass`                    | `Composer\Autoload\ClassLoader`            |
|  <0.1% | 21.8 KiB |     2 | `write`                        | `Composer\IO\ConsoleIO`                    |
|  <0.1% | 5.81 KiB |     1 | `dispatch`                     | `Composer\EventDispatcher\EventDispatcher` |
|  <0.1% |    680 B |     1 | `getPlatformRequirementFilter` | `Composer\Command\BaseCommand`             |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % |     Size | Calls | Callee          | Location                                       |
| ----: | -------: | ----: | --------------- | ---------------------------------------------- |
| 97.1% | 1.11 GiB |     3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.5% | 5.81 MiB |   624 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator`          |
|  0.4% | 4.67 MiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
| <0.1% |  354 KiB |   624 | `var_export`    | `<unknown>`                                    |
| <0.1% |  251 KiB |     1 | `loadClass`     | `Composer\Autoload\ClassLoader`                |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % |     Size | Calls | Callee          | Location                                       |
| ----: | -------: | ----: | --------------- | ---------------------------------------------- |
| 99.4% |  1.1 GiB |   660 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.4% | 4.59 MiB |   660 | `next`          | `FilterIterator`                               |
|  0.1% | 1.19 MiB |   660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |  440 KiB |     2 | `loadClass`     | `Composer\Autoload\ClassLoader`                |
| <0.1% |  326 KiB |     3 | `getIterator`   | `Symfony\Component\Finder\Finder`              |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % |     Size | Calls | Callee                 | Location                                    |
| ----: | -------: | ----: | ---------------------- | ------------------------------------------- |
| 97.6% | 1.08 GiB |   660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  2.1% | 23.7 MiB |   660 | `php_strip_whitespace` | `<unknown>`                                 |
|  0.2% |  2.3 MiB |   660 | `matchAll`             | `Composer\Pcre\Preg`                        |
| <0.1% |  528 KiB |   660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
| <0.1% |  127 KiB |   660 | `getExtraTypes`        | `Composer\ClassMapGenerator\PhpFileParser`  |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |     Size |   Calls | Callee        | Location                                    |
| ----: | -------: | ------: | ------------- | ------------------------------------------- |
|  3.6% | 39.3 MiB | 109,466 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |  837 KiB |  26,003 | `substr`      | `<unknown>`                                 |
| <0.1% |  248 KiB |     602 | `isMatch`     | `Composer\Pcre\Preg`                        |
| <0.1% | 25.3 KiB |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |
| <0.1% |    256 B |  23,586 | `skipString`  | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % |     Size | Calls | Callee      | Location                        |
| ----: | -------: | ----: | ----------- | ------------------------------- |
| 99.8% | 40.7 MiB |   225 | `{closure}` | `Composer\Autoload`             |
|  0.3% |  124 KiB |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

|     % |    Size | Calls | Callee      | Location                        |
| ----: | ------: | ----: | ----------- | ------------------------------- |
| 18.7% | 7.6 MiB |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|      % |     Size |   Calls | Callee              | Location             |
| -----: | -------: | ------: | ------------------- | -------------------- |
| 100.0% | 39.6 MiB | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % |     Size |   Calls | Callee                  | Location             |
| ----: | -------: | ------: | ----------------------- | -------------------- |
| 91.3% | 36.2 MiB | 112,666 | `match`                 | `Composer\Pcre\Preg` |
| <0.1% |    128 B | 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % |     Size |   Calls | Callee                | Location             |
| -----: | -------: | ------: | --------------------- | -------------------- |
| 100.0% | 39.3 MiB | 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|      % |     Size |   Calls | Callee               | Location             |
| -----: | -------: | ------: | -------------------- | -------------------- |
| 100.0% | 36.6 MiB | 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
|  <0.1% |    128 B | 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % |     Size |   Calls | Callee       | Location    |
| -----: | -------: | ------: | ------------ | ----------- |
| 100.0% | 36.6 MiB | 116,846 | `preg_match` | `<unknown>` |

###### `initialize` (`Composer\Command\BaseCommand`)

|     % |     Size | Calls | Callee               | Location                                     |
| ----: | -------: | ----: | -------------------- | -------------------------------------------- |
| 99.8% | 23.4 MiB |     1 | `tryComposer`        | `Composer\Command\BaseCommand`               |
|  0.2% | 48.6 KiB |     1 | `loadClass`          | `Composer\Autoload\ClassLoader`              |
| <0.1% | 5.81 KiB |     1 | `dispatch`           | `Composer\EventDispatcher\EventDispatcher`   |
| <0.1% |    880 B |     3 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |
| <0.1% |    768 B |     4 | `getOption`          | `Symfony\Component\Console\Input\Input`      |

###### `next` (`FilterIterator`)

|      % |     Size | Calls | Callee        | Location                                                           |
| -----: | -------: | ----: | ------------- | ------------------------------------------------------------------ |
| 100.0% | 4.59 MiB | 2,198 | `next`        | `FilterIterator`                                                   |
|  66.6% | 3.06 MiB |   691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  15.3% |  718 KiB |   147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  14.6% |  687 KiB |   147 | `rewind`      | `FilterIterator`                                                   |
|   1.2% | 54.9 KiB |   691 | `key`         | `FilesystemIterator`                                               |

###### `rewind` (`FilterIterator`)

|     % |     Size | Calls | Callee        | Location                                                           |
| ----: | -------: | ----: | ------------- | ------------------------------------------------------------------ |
| 95.0% |  756 KiB |   153 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 13.6% |  108 KiB |    12 | `rewind`      | `FilterIterator`                                                   |
|  1.9% | 14.7 KiB |     3 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  1.6% | 12.7 KiB |   153 | `key`         | `FilesystemIterator`                                               |
|  0.9% | 6.95 KiB |   153 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `getChildren` (`RecursiveDirectoryIterator`)

|    % |     Size | Calls | Callee        | Location                                                       |
| ---: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 5.5% | 37.6 KiB |   150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `file_get_contents` (`<unknown>`)

|     % |  Size | Calls | Callee   | Location                     |
| ----: | ----: | ----: | -------- | ---------------------------- |
| <0.1% | 256 B |     6 | `handle` | `Composer\Util\ErrorHandler` |

## Allocation

### Hottest functions

#### Self allocations

Functions with the most allocations recorded within the function body, excluding callees.

|     % | Allocations |   Calls |    Mean | Function               | Location                                                       |
| ----: | ----------: | ------: | ------: | ---------------------- | -------------------------------------------------------------- |
| 24.5% |     277,057 | 118,310 |   2.342 | `preg_match`           | `<unknown>`                                                    |
| 20.0% |     226,078 |     660 | 342.542 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
| 16.0% |     180,187 |     660 | 273.011 | `php_strip_whitespace` | `<unknown>`                                                    |
| 13.9% |     156,695 |     225 | 696.422 | `{closure}`            | `Composer\Autoload`                                            |
| 10.0% |     112,667 | 112,666 |       1 | `matchStrictGroups`    | `Composer\Pcre\Preg`                                           |
|  2.7% |      30,568 |  31,859 |   0.959 | `substr`               | `<unknown>`                                                    |
|  2.1% |      23,331 |   3,422 |   6.818 | `explode`              | `<unknown>`                                                    |
|  1.9% |      20,911 |   1,331 |  15.711 | `preg_match_all`       | `<unknown>`                                                    |
|  1.1% |      12,024 |   2,509 |   4.792 | `normalizePath`        | `Composer\Util\Filesystem`                                     |
|  0.8% |       9,527 |     623 |  15.292 | `findShortestPath`     | `Composer\Util\Filesystem`                                     |
|  0.8% |       9,406 |   1,254 |   7.501 | `var_export`           | `<unknown>`                                                    |
|  0.6% |       6,448 |     660 |    9.77 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  0.4% |       4,792 |   4,786 |   1.001 | `dirname`              | `<unknown>`                                                    |
|  0.4% |       4,501 |      10 |   450.1 | `{closure}`            | `<unknown>`                                                    |
|  0.4% |       4,163 |     844 |   4.932 | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  0.3% |       3,588 |   4,180 |   0.858 | `isMatch`              | `Composer\Pcre\Preg`                                           |
|  0.3% |       3,517 |       1 |   3,517 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                          |
|  0.3% |       3,346 |     660 |    5.07 | `normalizePath`        | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.3% |       3,307 |     661 |   5.003 | `pathinfo`             | `<unknown>`                                                    |
|  0.3% |       3,228 |   3,221 |   1.002 | `replaceCallback`      | `Composer\Pcre\Preg`                                           |

##### Categories

Categories accounting for at least 1.0% of self allocations.

###### Standard library

|     % | Allocations |   Calls |    Mean | Function               | Location                     |
| ----: | ----------: | ------: | ------: | ---------------------- | ---------------------------- |
| 24.5% |     277,057 | 118,310 |   2.342 | `preg_match`           | `<unknown>`                  |
| 16.0% |     180,187 |     660 | 273.011 | `php_strip_whitespace` | `<unknown>`                  |
|  2.7% |      30,568 |  31,859 |   0.959 | `substr`               | `<unknown>`                  |
|  2.1% |      23,331 |   3,422 |   6.818 | `explode`              | `<unknown>`                  |
|  1.9% |      20,911 |   1,331 |  15.711 | `preg_match_all`       | `<unknown>`                  |
|  0.8% |       9,406 |   1,254 |   7.501 | `var_export`           | `<unknown>`                  |
|  0.4% |       4,792 |   4,786 |   1.001 | `dirname`              | `<unknown>`                  |
|  0.3% |       3,307 |     661 |   5.003 | `pathinfo`             | `<unknown>`                  |
|  0.2% |       2,788 |       5 |   557.6 | `json_decode`          | `<unknown>`                  |
|  0.2% |       2,591 |   3,302 |   0.785 | `implode`              | `<unknown>`                  |
|  0.2% |       2,050 |     681 |    3.01 | `realpath`             | `<unknown>`                  |
|  0.1% |       1,690 |   1,688 |   1.001 | `getFilename`          | `DirectoryIterator`          |
|  0.1% |         847 |     844 |   1.004 | `key`                  | `FilesystemIterator`         |
|  0.1% |         845 |     844 |   1.001 | `__construct`          | `SplFileInfo`                |
|  0.1% |         695 |     694 |   1.001 | `getFilename`          | `SplFileInfo`                |
|  0.1% |         624 |     627 |   0.995 | `str_replace`          | `<unknown>`                  |
| <0.1% |         369 |   7,655 |   0.048 | `strtr`                | `<unknown>`                  |
| <0.1% |         321 |      32 |  10.031 | `proc_get_status`      | `<unknown>`                  |
| <0.1% |         307 |     153 |   2.007 | `__construct`          | `RecursiveDirectoryIterator` |
| <0.1% |         301 |     150 |   2.007 | `getChildren`          | `RecursiveDirectoryIterator` |

###### Ours

|     % | Allocations |   Calls |    Mean | Function                | Location                                                       |
| ----: | ----------: | ------: | ------: | ----------------------- | -------------------------------------------------------------- |
| 20.0% |     226,078 |     660 | 342.542 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
| 13.9% |     156,695 |     225 | 696.422 | `{closure}`             | `Composer\Autoload`                                            |
| 10.0% |     112,667 | 112,666 |       1 | `matchStrictGroups`     | `Composer\Pcre\Preg`                                           |
|  1.1% |      12,024 |   2,509 |   4.792 | `normalizePath`         | `Composer\Util\Filesystem`                                     |
|  0.8% |       9,527 |     623 |  15.292 | `findShortestPath`      | `Composer\Util\Filesystem`                                     |
|  0.6% |       6,448 |     660 |    9.77 | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  0.4% |       4,501 |      10 |   450.1 | `{closure}`             | `<unknown>`                                                    |
|  0.4% |       4,163 |     844 |   4.932 | `current`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  0.3% |       3,588 |   4,180 |   0.858 | `isMatch`               | `Composer\Pcre\Preg`                                           |
|  0.3% |       3,517 |       1 |   3,517 | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                          |
|  0.3% |       3,346 |     660 |    5.07 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.3% |       3,228 |   3,221 |   1.002 | `replaceCallback`       | `Composer\Pcre\Preg`                                           |
|  0.3% |       3,165 |       1 |   3,165 | `dump`                  | `Composer\Autoload\AutoloadGenerator`                          |
|  0.2% |       2,496 |     624 |       4 | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`                          |
|  0.1% |       1,337 |       3 | 445.667 | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.1% |       1,136 |     226 |   5.027 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                                |
|  0.1% |       1,092 |   1,061 |   1.029 | `expandRefs`            | `JsonSchema\SchemaStorage`                                     |
|  0.1% |         916 |       1 |     916 | `loadClassLoader`       | `ComposerAutoloaderInitComposerPhar1724333316`                 |
|  0.1% |         661 |     660 |   1.002 | `matchAllStrictGroups`  | `Composer\Pcre\Preg`                                           |
| <0.1% |         484 |       1 |     484 | `getLoader`             | `ComposerAutoloaderInitComposerPhar1724333316`                 |

#### Total allocations

Functions with the most allocations recorded within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % | Allocations |   Calls |      Mean | Function               | Location                                       |
| -----: | ----------: | ------: | --------: | ---------------------- | ---------------------------------------------- |
| 100.0% |   1,129,141 |       1 | 1,129,141 | `main()`               | `<unknown>`                                    |
|  98.1% |   1,107,617 |       1 | 1,107,617 | `run`                  | `Composer\Console\Application`                 |
|  98.1% |   1,107,614 |       1 | 1,107,614 | `run`                  | `Symfony\Component\Console\Application`        |
|  98.1% |   1,107,513 |       1 | 1,107,513 | `doRun`                | `Composer\Console\Application`                 |
|  92.9% |   1,049,341 |       1 | 1,049,341 | `doRun`                | `Symfony\Component\Console\Application`        |
|  92.9% |   1,049,091 |       1 | 1,049,091 | `doRunCommand`         | `Symfony\Component\Console\Application`        |
|  92.9% |   1,049,082 |       1 | 1,049,082 | `run`                  | `Symfony\Component\Console\Command\Command`    |
|  84.7% |     956,813 |       1 |   956,813 | `execute`              | `Composer\Command\DumpAutoloadCommand`         |
|  84.7% |     956,469 |       1 |   956,469 | `dump`                 | `Composer\Autoload\AutoloadGenerator`          |
|  77.3% |     872,487 |       3 |   290,829 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  74.5% |     840,900 |     660 | 1,274.091 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`     |
|  55.9% |     631,636 |     660 |   957.024 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  34.0% |     383,979 | 112,666 |     3.408 | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                           |
|  34.0% |     383,975 | 112,666 |     3.408 | `matchStrictGroups`    | `Composer\Pcre\Preg`                           |
|  33.4% |     377,658 | 109,496 |     3.449 | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  24.5% |     277,057 | 118,310 |     2.342 | `preg_match`           | `<unknown>`                                    |
|  24.5% |     276,727 | 116,846 |     2.368 | `match`                | `Composer\Pcre\Preg`                           |
|  24.5% |     276,724 | 116,846 |     2.368 | `pregMatch`            | `Composer\Pcre\Preg`                           |
|  16.0% |     180,187 |     660 |   273.011 | `php_strip_whitespace` | `<unknown>`                                    |
|  14.1% |     158,816 |     226 |   702.726 | `loadClass`            | `Composer\Autoload\ClassLoader`                |

##### Categories

Categories accounting for at least 1.0% of self allocations.

###### Standard library

|     % | Allocations |   Calls |    Mean | Function               | Location                     |
| ----: | ----------: | ------: | ------: | ---------------------- | ---------------------------- |
| 24.5% |     277,057 | 118,310 |   2.342 | `preg_match`           | `<unknown>`                  |
| 16.0% |     180,187 |     660 | 273.011 | `php_strip_whitespace` | `<unknown>`                  |
|  2.7% |      30,568 |  31,859 |   0.959 | `substr`               | `<unknown>`                  |
|  2.1% |      23,331 |   3,422 |   6.818 | `explode`              | `<unknown>`                  |
|  1.9% |      20,911 |   1,331 |  15.711 | `preg_match_all`       | `<unknown>`                  |
|  0.8% |       9,406 |   1,254 |   7.501 | `var_export`           | `<unknown>`                  |
|  0.8% |       9,389 |   2,858 |   3.285 | `next`                 | `FilterIterator`             |
|  0.4% |       4,792 |   4,786 |   1.001 | `dirname`              | `<unknown>`                  |
|  0.3% |       3,307 |     661 |   5.003 | `pathinfo`             | `<unknown>`                  |
|  0.2% |       2,788 |       5 |   557.6 | `json_decode`          | `<unknown>`                  |
|  0.2% |       2,591 |   3,302 |   0.785 | `implode`              | `<unknown>`                  |
|  0.2% |       2,050 |     681 |    3.01 | `realpath`             | `<unknown>`                  |
|  0.1% |       1,690 |   1,688 |   1.001 | `getFilename`          | `DirectoryIterator`          |
|  0.1% |       1,607 |     162 |    9.92 | `rewind`               | `FilterIterator`             |
|  0.1% |         847 |     844 |   1.004 | `key`                  | `FilesystemIterator`         |
|  0.1% |         845 |     844 |   1.001 | `__construct`          | `SplFileInfo`                |
|  0.1% |         695 |     694 |   1.001 | `getFilename`          | `SplFileInfo`                |
|  0.1% |         624 |     627 |   0.995 | `str_replace`          | `<unknown>`                  |
|  0.1% |         602 |     150 |   4.013 | `getChildren`          | `RecursiveDirectoryIterator` |
| <0.1% |         369 |   7,655 |   0.048 | `strtr`                | `<unknown>`                  |

###### Ours

|      % | Allocations |   Calls |      Mean | Function              | Location                                       |
| -----: | ----------: | ------: | --------: | --------------------- | ---------------------------------------------- |
| 100.0% |   1,129,141 |       1 | 1,129,141 | `main()`              | `<unknown>`                                    |
|  98.1% |   1,107,617 |       1 | 1,107,617 | `run`                 | `Composer\Console\Application`                 |
|  98.1% |   1,107,614 |       1 | 1,107,614 | `run`                 | `Symfony\Component\Console\Application`        |
|  98.1% |   1,107,513 |       1 | 1,107,513 | `doRun`               | `Composer\Console\Application`                 |
|  92.9% |   1,049,341 |       1 | 1,049,341 | `doRun`               | `Symfony\Component\Console\Application`        |
|  92.9% |   1,049,091 |       1 | 1,049,091 | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  92.9% |   1,049,082 |       1 | 1,049,082 | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  84.7% |     956,813 |       1 |   956,813 | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  84.7% |     956,469 |       1 |   956,469 | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  77.3% |     872,487 |       3 |   290,829 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  74.5% |     840,900 |     660 | 1,274.091 | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  55.9% |     631,636 |     660 |   957.024 | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  34.0% |     383,979 | 112,666 |     3.408 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  34.0% |     383,975 | 112,666 |     3.408 | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  33.4% |     377,658 | 109,496 |     3.449 | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  24.5% |     276,727 | 116,846 |     2.368 | `match`               | `Composer\Pcre\Preg`                           |
|  24.5% |     276,724 | 116,846 |     2.368 | `pregMatch`           | `Composer\Pcre\Preg`                           |
|  14.1% |     158,816 |     226 |   702.726 | `loadClass`           | `Composer\Autoload\ClassLoader`                |
|  13.9% |     157,274 |     225 |   698.996 | `{closure}`           | `Composer\Autoload`                            |
|   8.2% |      92,174 |       1 |    92,174 | `initialize`          | `Composer\Command\BaseCommand`                 |

##### Callers

Callers with the largest contribution to each function's total allocations. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % | Allocations | Calls | Caller   | Location    |
| -----: | ----------: | ----: | -------- | ----------- |
| 100.0% |   1,107,617 |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Allocations | Calls | Caller | Location                       |
| -----: | ----------: | ----: | ------ | ------------------------------ |
| 100.0% |   1,107,614 |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % | Allocations | Calls | Caller | Location                                |
| -----: | ----------: | ----: | ------ | --------------------------------------- |
| 100.0% |   1,107,513 |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Allocations | Calls | Caller  | Location                       |
| -----: | ----------: | ----: | ------- | ------------------------------ |
| 100.0% |   1,049,341 |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Allocations | Calls | Caller  | Location                                |
| -----: | ----------: | ----: | ------- | --------------------------------------- |
| 100.0% |   1,049,091 |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Allocations | Calls | Caller         | Location                                |
| -----: | ----------: | ----: | -------------- | --------------------------------------- |
| 100.0% |   1,049,082 |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Allocations | Calls | Caller | Location                                    |
| -----: | ----------: | ----: | ------ | ------------------------------------------- |
| 100.0% |     956,813 |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | Allocations | Calls | Caller    | Location                               |
| -----: | ----------: | ----: | --------- | -------------------------------------- |
| 100.0% |     956,469 |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | Allocations | Calls | Caller | Location                              |
| -----: | ----------: | ----: | ------ | ------------------------------------- |
| 100.0% |     872,487 |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | Allocations | Calls | Caller      | Location                                       |
| -----: | ----------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |     840,900 |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Allocations | Calls | Caller        | Location                                   |
| -----: | ----------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |     631,636 |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Allocations |   Calls | Caller            | Location                                       |
| ----: | ----------: | ------: | ----------------- | ---------------------------------------------- |
| 98.3% |     377,626 | 109,496 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  1.3% |       5,021 |   2,509 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.3% |       1,321 |     660 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |          11 |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Allocations |   Calls | Caller                | Location             |
| -----: | ----------: | ------: | --------------------- | -------------------- |
| 100.0% |     383,975 | 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | Allocations |   Calls | Caller        | Location                                    |
| ----: | ----------: | ------: | ------------- | ------------------------------------------- |
| 99.9% |     377,464 | 109,466 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |         194 |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `preg_match` (`<unknown>`)

|     % | Allocations |   Calls | Caller           | Location                                                       |
| ----: | ----------: | ------: | ---------------- | -------------------------------------------------------------- |
| 99.9% |     276,723 | 116,846 | `pregMatch`      | `Composer\Pcre\Preg`                                           |
|  0.1% |         265 |      40 | `parse`          | `JsonSchema\Uri\UriResolver`                                   |
| <0.1% |          29 |      12 | `isRegex`        | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| <0.1% |          17 |       4 | `normalize`      | `Composer\Semver\VersionParser`                                |
| <0.1% |           7 |       2 | `parseStability` | `Composer\Semver\VersionParser`                                |

###### `match` (`Composer\Pcre\Preg`)

|     % | Allocations |   Calls | Caller              | Location             |
| ----: | ----------: | ------: | ------------------- | -------------------- |
| 98.0% |     271,307 | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  2.0% |       5,420 |   4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Allocations |   Calls | Caller  | Location             |
| -----: | ----------: | ------: | ------- | -------------------- |
| 100.0% |     276,724 | 116,846 | `match` | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Allocations | Calls | Caller        | Location                                   |
| -----: | ----------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |     180,187 |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Allocations | Calls | Caller                  | Location                       |
| ----: | ----------: | ----: | ----------------------- | ------------------------------ |
| 23.3% |      36,959 |    31 | `getDefaultCommands`    | `Composer\Console\Application` |
| 17.2% |      27,374 |    62 | `{closure}`             | `Composer\Autoload`            |
|  9.0% |      14,318 |    11 | `createComposer`        | `Composer\Factory`             |
|  7.7% |      12,181 |    13 | `createDownloadManager` | `Composer\Factory`             |
|  7.4% |      11,780 |     9 | `doRun`                 | `Composer\Console\Application` |

###### `{closure}` (`Composer\Autoload`)

|      % | Allocations | Calls | Caller      | Location                        |
| -----: | ----------: | ----: | ----------- | ------------------------------- |
| 100.0% |     157,274 |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % | Allocations | Calls | Caller | Location                                    |
| -----: | ----------: | ----: | ------ | ------------------------------------------- |
| 100.0% |      92,174 |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `substr` (`<unknown>`)

|     % | Allocations |  Calls | Caller                  | Location                                       |
| ----: | ----------: | -----: | ----------------------- | ---------------------------------------------- |
| 85.1% |      26,004 | 26,003 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  6.2% |       1,887 |  1,886 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  4.1% |       1,247 |  1,246 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  2.2% |         669 |    668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |
|  2.2% |         661 |    660 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `explode` (`<unknown>`)

|     % | Allocations | Calls | Caller                | Location                                          |
| ----: | ----------: | ----: | --------------------- | ------------------------------------------------- |
| 72.6% |      16,948 | 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 24.6% |       5,735 |   660 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  1.8% |         409 |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.4% |          96 |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.4% |          91 |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `preg_match_all` (`<unknown>`)

|     % | Allocations | Calls | Caller                  | Location                                              |
| ----: | ----------: | ----: | ----------------------- | ----------------------------------------------------- |
| 99.2% |      20,752 | 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  0.7% |         150 |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
| <0.1% |           9 |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `var_export` (`<unknown>`)

|     % | Allocations | Calls | Caller                 | Location                              |
| ----: | ----------: | ----: | ---------------------- | ------------------------------------- |
| 46.9% |       4,407 |     5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |
| 26.5% |       2,497 |   624 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
| 26.5% |       2,497 |   624 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
|  0.1% |           5 |     1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `next` (`FilterIterator`)

|      % | Allocations | Calls | Caller      | Location                                       |
| -----: | ----------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |       9,389 |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  99.9% |       9,384 | 2,198 | `next`      | `FilterIterator`                               |

###### `dirname` (`<unknown>`)

|     % | Allocations | Calls | Caller                      | Location                              |
| ----: | ----------: | ----: | --------------------------- | ------------------------------------- |
| 99.4% |       4,764 | 4,763 | `findShortestPath`          | `Composer\Util\Filesystem`            |
|  0.3% |          15 |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`          |
|  0.1% |           7 |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator` |
| <0.1% |           2 |     1 | `createComposer`            | `Composer\Factory`                    |
| <0.1% |           2 |     1 | `findShortestPathCode`      | `Composer\Util\Filesystem`            |

###### `pathinfo` (`<unknown>`)

|     % | Allocations | Calls | Caller        | Location                                       |
| ----: | ----------: | ----: | ------------- | ---------------------------------------------- |
| 99.8% |       3,301 |   660 | `scanPaths`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |           6 |     1 | `getLockFile` | `Composer\Factory`                             |

###### `json_decode` (`<unknown>`)

|     % | Allocations | Calls | Caller           | Location                       |
| ----: | ----------: | ----: | ---------------- | ------------------------------ |
| 97.7% |       2,723 |     1 | `loadSchema`     | `JsonSchema\Uri\UriRetriever`  |
|  1.1% |          31 |     2 | `parseJson`      | `Composer\Json\JsonFile`       |
|  0.6% |          18 |     1 | `validateSchema` | `Composer\Json\JsonFile`       |
|  0.6% |          16 |     1 | `doRun`          | `Composer\Console\Application` |

###### `implode` (`<unknown>`)

|     % | Allocations | Calls | Caller                    | Location                                       |
| ----: | ----------: | ----: | ------------------------- | ---------------------------------------------- |
| 72.7% |       1,883 | 2,509 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 25.5% |         661 |   660 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.7% |          19 |    19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |
|  0.2% |           5 |    89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |
|  0.2% |           5 |     4 | `unset`                   | `Symfony\Component\Console\Color`              |

###### `realpath` (`<unknown>`)

|     % | Allocations | Calls | Caller           | Location                                                  |
| ----: | ----------: | ----: | ---------------- | --------------------------------------------------------- |
| 97.1% |       1,990 |   663 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator`            |
|  0.9% |          19 |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`                     |
|  0.8% |          16 |     5 | `createComposer` | `Composer\Factory`                                        |
|  0.6% |          13 |     4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`                     |
|  0.2% |           4 |     1 | `configure`      | `Symfony\Component\Console\Command\DumpCompletionCommand` |

###### `getFilename` (`DirectoryIterator`)

|     % | Allocations | Calls | Caller    | Location                                                           |
| ----: | ----------: | ----: | --------- | ------------------------------------------------------------------ |
| 50.0% |         845 |   844 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| 50.0% |         845 |   844 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `rewind` (`FilterIterator`)

|     % | Allocations | Calls | Caller      | Location                                       |
| ----: | ----------: | ----: | ----------- | ---------------------------------------------- |
| 82.7% |       1,329 |   147 | `next`      | `FilterIterator`                               |
| 17.3% |         278 |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 16.7% |         268 |    12 | `rewind`    | `FilterIterator`                               |

###### `key` (`FilesystemIterator`)

|     % | Allocations | Calls | Caller   | Location         |
| ----: | ----------: | ----: | -------- | ---------------- |
| 81.7% |         692 |   691 | `next`   | `FilterIterator` |
| 18.3% |         155 |   153 | `rewind` | `FilterIterator` |

###### `__construct` (`SplFileInfo`)

|      % | Allocations | Calls | Caller        | Location                               |
| -----: | ----------: | ----: | ------------- | -------------------------------------- |
| 100.0% |         845 |   844 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |

###### `getFilename` (`SplFileInfo`)

|      % | Allocations | Calls | Caller   | Location                                                   |
| -----: | ----------: | ----: | -------- | ---------------------------------------------------------- |
| 100.0% |         695 |   694 | `accept` | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |

###### `str_replace` (`<unknown>`)

|     % | Allocations | Calls | Caller           | Location                                   |
| ----: | ----------: | ----: | ---------------- | ------------------------------------------ |
| 99.4% |         620 |   619 | `findClasses`    | `Composer\ClassMapGenerator\PhpFileParser` |
|  0.3% |           2 |     1 | `dump`           | `Composer\Autoload\AutoloadGenerator`      |
|  0.2% |           1 |     1 | `check`          | `JsonSchema\Constraints\StringConstraint`  |
|  0.2% |           1 |     6 | `escapeArgument` | `Symfony\Component\Process\Process`        |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % | Allocations | Calls | Caller        | Location                                                       |
| -----: | ----------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |         602 |   150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `strtr` (`<unknown>`)

|     % | Allocations | Calls | Caller                  | Location                              |
| ----: | ----------: | ----: | ----------------------- | ------------------------------------- |
| 61.2% |         226 |   227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`       |
| 12.2% |          45 |    45 | `decodePath`            | `JsonSchema\Entity\JsonPointer`       |
| 10.0% |          37 |    36 | `encodePath`            | `JsonSchema\Entity\JsonPointer`       |
|  6.5% |          24 |     1 | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator` |
|  6.0% |          22 |    22 | `get`                   | `Composer\Config`                     |

##### Callees

Callees with the largest contribution to each function's total allocations. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % | Allocations | Calls | Callee            | Location                                  |
| ----: | ----------: | ----: | ----------------- | ----------------------------------------- |
| 98.1% |   1,107,617 |     1 | `run`             | `Composer\Console\Application`            |
|  0.8% |       8,553 |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.5% |       6,156 |     1 | `includeIfExists` | `<unknown>`                               |
|  0.3% |       3,725 |     1 | `__construct`     | `Composer\Console\Application`            |
|  0.2% |       2,108 |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % | Allocations | Calls | Callee | Location                                |
| -----: | ----------: | ----: | ------ | --------------------------------------- |
| 100.0% |   1,107,614 |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Allocations | Calls | Callee        | Location                                |
| -----: | ----------: | ----: | ------------- | --------------------------------------- |
| 100.0% |   1,107,513 |     1 | `doRun`       | `Composer\Console\Application`          |
|  <0.1% |          37 |     1 | `configureIO` | `Symfony\Component\Console\Application` |
|  <0.1% |          28 |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
|  <0.1% |          18 |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
|  <0.1% |           6 |     2 | `putenv`      | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % | Allocations | Calls | Callee        | Location                                |
| ----: | ----------: | ----: | ------------- | --------------------------------------- |
| 94.7% |   1,049,341 |     1 | `doRun`       | `Symfony\Component\Console\Application` |
|  4.2% |      46,202 |     2 | `find`        | `Symfony\Component\Console\Application` |
|  1.1% |      11,780 |     9 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
| <0.1% |          45 |     2 | `call`        | `Composer\Util\Silencer`                |
| <0.1% |          22 |     1 | `getInstance` | `Composer\Util\Http\ProxyManager`       |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Allocations | Calls | Callee           | Location                                |
| -----: | ----------: | ----: | ---------------- | --------------------------------------- |
| 100.0% |   1,049,091 |     1 | `doRunCommand`   | `Symfony\Component\Console\Application` |
|  <0.1% |         134 |     1 | `bind`           | `Symfony\Component\Console\Input\Input` |
|  <0.1% |         112 |     1 | `getDefinition`  | `Symfony\Component\Console\Application` |
|  <0.1% |           1 |     1 | `find`           | `Symfony\Component\Console\Application` |
|  <0.1% |           1 |     1 | `getCommandName` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Allocations | Calls | Callee         | Location                                     |
| -----: | ----------: | ----: | -------------- | -------------------------------------------- |
| 100.0% |   1,049,082 |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |           6 |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|  <0.1% |           1 |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | Allocations | Calls | Callee                       | Location                                    |
| ----: | ----------: | ----: | ---------------------------- | ------------------------------------------- |
| 91.2% |     956,813 |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  8.8% |      92,174 |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |          58 |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |          15 |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% |          13 |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Allocations | Calls | Callee                         | Location                                   |
| -----: | ----------: | ----: | ------------------------------ | ------------------------------------------ |
| 100.0% |     956,469 |     1 | `dump`                         | `Composer\Autoload\AutoloadGenerator`      |
|  <0.1% |         137 |     2 | `write`                        | `Composer\IO\ConsoleIO`                    |
|  <0.1% |         134 |     1 | `loadClass`                    | `Composer\Autoload\ClassLoader`            |
|  <0.1% |          40 |     1 | `dispatch`                     | `Composer\EventDispatcher\EventDispatcher` |
|  <0.1% |           6 |     1 | `getPlatformRequirementFilter` | `Composer\Command\BaseCommand`             |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | Allocations | Calls | Callee          | Location                                       |
| ----: | ----------: | ----: | --------------- | ---------------------------------------------- |
| 91.2% |     872,487 |     3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  7.1% |      67,625 |   624 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator`          |
|  0.9% |       8,147 |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
|  0.3% |       2,497 |   624 | `var_export`    | `<unknown>`                                    |
|  0.1% |         930 |     1 | `loadClass`     | `Composer\Autoload\ClassLoader`                |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % | Allocations | Calls | Callee          | Location                                       |
| ----: | ----------: | ----: | --------------- | ---------------------------------------------- |
| 96.4% |     840,900 |   660 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  1.4% |      12,389 |   660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  1.1% |       9,389 |   660 | `next`          | `FilterIterator`                               |
|  0.4% |       3,301 |   660 | `pathinfo`      | `<unknown>`                                    |
|  0.2% |       1,990 |   663 | `realpath`      | `<unknown>`                                    |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % | Allocations | Calls | Callee                 | Location                                    |
| ----: | ----------: | ----: | ---------------------- | ------------------------------------------- |
| 75.1% |     631,636 |   660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
| 21.4% |     180,187 |   660 | `php_strip_whitespace` | `<unknown>`                                 |
|  2.0% |      16,783 |   660 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.6% |       4,636 |   660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  0.1% |         620 |   619 | `str_replace`          | `<unknown>`                                 |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | Allocations |   Calls | Callee        | Location                                    |
| ----: | ----------: | ------: | ------------- | ------------------------------------------- |
| 59.8% |     377,464 | 109,466 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  4.1% |      26,004 |  26,003 | `substr`      | `<unknown>`                                 |
|  0.3% |       1,795 |     602 | `isMatch`     | `Composer\Pcre\Preg`                        |
| <0.1% |         289 |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |
| <0.1% |           2 |  23,586 | `skipString`  | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Allocations |   Calls | Callee              | Location             |
| -----: | ----------: | ------: | ------------------- | -------------------- |
| 100.0% |     383,975 | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Allocations |   Calls | Callee                  | Location             |
| ----: | ----------: | ------: | ----------------------- | -------------------- |
| 70.7% |     271,307 | 112,666 | `match`                 | `Composer\Pcre\Preg` |
| <0.1% |           1 | 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Allocations |   Calls | Callee                | Location             |
| -----: | ----------: | ------: | --------------------- | -------------------- |
| 100.0% |     377,626 | 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|      % | Allocations |   Calls | Callee               | Location             |
| -----: | ----------: | ------: | -------------------- | -------------------- |
| 100.0% |     276,724 | 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
|  <0.1% |           1 | 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Allocations |   Calls | Callee       | Location    |
| -----: | ----------: | ------: | ------------ | ----------- |
| 100.0% |     276,723 | 116,846 | `preg_match` | `<unknown>` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Allocations | Calls | Callee      | Location                        |
| ----: | ----------: | ----: | ----------- | ------------------------------- |
| 99.0% |     157,274 |   225 | `{closure}` | `Composer\Autoload`             |
|  1.3% |       2,047 |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

|     % | Allocations | Calls | Callee      | Location                        |
| ----: | ----------: | ----: | ----------- | ------------------------------- |
| 17.4% |      27,374 |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `initialize` (`Composer\Command\BaseCommand`)

|     % | Allocations | Calls | Callee               | Location                                     |
| ----: | ----------: | ----: | -------------------- | -------------------------------------------- |
| 99.8% |      91,998 |     1 | `tryComposer`        | `Composer\Command\BaseCommand`               |
|  0.1% |         105 |     1 | `loadClass`          | `Composer\Autoload\ClassLoader`              |
| <0.1% |          40 |     1 | `dispatch`           | `Composer\EventDispatcher\EventDispatcher`   |
| <0.1% |           6 |     4 | `getOption`          | `Symfony\Component\Console\Input\Input`      |
| <0.1% |           5 |     3 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `next` (`FilterIterator`)

|     % | Allocations | Calls | Callee        | Location                                                           |
| ----: | ----------: | ----: | ------------- | ------------------------------------------------------------------ |
| 99.9% |       9,384 | 2,198 | `next`        | `FilterIterator`                                                   |
| 51.0% |       4,784 |   691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 14.2% |       1,329 |   147 | `rewind`      | `FilterIterator`                                                   |
|  9.4% |         887 |   147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  7.4% |         692 |   691 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `rewind` (`FilterIterator`)

|     % | Allocations | Calls | Callee        | Location                                                           |
| ----: | ----------: | ----: | ------------- | ------------------------------------------------------------------ |
| 76.4% |       1,228 |   153 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 16.7% |         268 |    12 | `rewind`      | `FilterIterator`                                                   |
|  9.7% |         156 |   153 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  9.6% |         155 |   153 | `key`         | `FilesystemIterator`                                               |
|  1.2% |          19 |     3 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `getChildren` (`RecursiveDirectoryIterator`)

|     % | Allocations | Calls | Callee        | Location                                                       |
| ----: | ----------: | ----: | ------------- | -------------------------------------------------------------- |
| 50.0% |         301 |   150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

## Deallocation

### Hottest functions

#### Self deallocations

Functions with the most deallocations recorded within the function body, excluding callees.

|     % | Deallocations |   Calls |      Mean | Function               | Location                                                       |
| ----: | ------------: | ------: | --------: | ---------------------- | -------------------------------------------------------------- |
| 24.2% |       266,019 | 112,666 |     2.361 | `matchStrictGroups`    | `Composer\Pcre\Preg`                                           |
| 22.8% |       250,769 |     660 |   379.953 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
| 16.4% |       180,940 |     660 |   274.152 | `php_strip_whitespace` | `<unknown>`                                                    |
| 12.3% |       135,131 |     225 |   600.582 | `{closure}`            | `Composer\Autoload`                                            |
| 10.2% |       112,666 | 112,666 |         1 | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                                           |
|  2.9% |        31,693 |     623 |    50.872 | `findShortestPath`     | `Composer\Util\Filesystem`                                     |
|  2.7% |        29,834 |       3 | 9,944.667 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  1.7% |        18,884 |     624 |    30.263 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator`                          |
|  1.0% |        11,395 |   2,509 |     4.542 | `normalizePath`        | `Composer\Util\Filesystem`                                     |
|  0.7% |         8,148 |   1,254 |     6.498 | `var_export`           | `<unknown>`                                                    |
|  0.7% |         7,878 |     660 |    11.936 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  0.6% |         6,616 |   1,331 |     4.971 | `preg_match_all`       | `<unknown>`                                                    |
|  0.5% |         5,757 |       1 |     5,757 | `dump`                 | `Composer\Autoload\AutoloadGenerator`                          |
|  0.4% |         4,557 |      10 |     455.7 | `{closure}`            | `<unknown>`                                                    |
|  0.3% |         3,345 |     660 |     5.068 | `normalizePath`        | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.2% |         2,644 |     661 |         4 | `pathinfo`             | `<unknown>`                                                    |
|  0.2% |         2,546 |   2,858 |     0.891 | `next`                 | `FilterIterator`                                               |
|  0.2% |         2,095 |       1 |     2,095 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                          |
|  0.2% |         1,866 | 118,310 |     0.016 | `preg_match`           | `<unknown>`                                                    |
|  0.1% |         1,629 |     844 |      1.93 | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### Categories

Categories accounting for at least 1.0% of self deallocations.

###### Ours

|     % | Deallocations |   Calls |      Mean | Function                | Location                                                           |
| ----: | ------------: | ------: | --------: | ----------------------- | ------------------------------------------------------------------ |
| 24.2% |       266,019 | 112,666 |     2.361 | `matchStrictGroups`     | `Composer\Pcre\Preg`                                               |
| 22.8% |       250,769 |     660 |   379.953 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
| 12.3% |       135,131 |     225 |   600.582 | `{closure}`             | `Composer\Autoload`                                                |
| 10.2% |       112,666 | 112,666 |         1 | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                                               |
|  2.9% |        31,693 |     623 |    50.872 | `findShortestPath`      | `Composer\Util\Filesystem`                                         |
|  2.7% |        29,834 |       3 | 9,944.667 | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|  1.7% |        18,884 |     624 |    30.263 | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`                              |
|  1.0% |        11,395 |   2,509 |     4.542 | `normalizePath`         | `Composer\Util\Filesystem`                                         |
|  0.7% |         7,878 |     660 |    11.936 | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                         |
|  0.5% |         5,757 |       1 |     5,757 | `dump`                  | `Composer\Autoload\AutoloadGenerator`                              |
|  0.4% |         4,557 |      10 |     455.7 | `{closure}`             | `<unknown>`                                                        |
|  0.3% |         3,345 |     660 |     5.068 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|  0.2% |         2,095 |       1 |     2,095 | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                              |
|  0.1% |         1,629 |     844 |      1.93 | `current`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  0.1% |         1,266 |       1 |     1,266 | `run`                   | `Symfony\Component\Console\Command\Command`                        |
|  0.1% |           902 |     226 |     3.991 | `findFile`              | `Composer\Autoload\ClassLoader`                                    |
|  0.1% |           886 |     226 |      3.92 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                                    |
|  0.1% |           844 |     844 |         1 | `accept`                | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  0.1% |           741 |       1 |       741 | `loadClassLoader`       | `ComposerAutoloaderInitComposerPhar1724333316`                     |
|  0.1% |           695 |       1 |       695 | `execute`               | `Composer\Command\DumpAutoloadCommand`                             |

###### Standard library

|     % | Deallocations |   Calls |    Mean | Function                | Location                     |
| ----: | ------------: | ------: | ------: | ----------------------- | ---------------------------- |
| 16.4% |       180,940 |     660 | 274.152 | `php_strip_whitespace`  | `<unknown>`                  |
|  0.7% |         8,148 |   1,254 |   6.498 | `var_export`            | `<unknown>`                  |
|  0.6% |         6,616 |   1,331 |   4.971 | `preg_match_all`        | `<unknown>`                  |
|  0.2% |         2,644 |     661 |       4 | `pathinfo`              | `<unknown>`                  |
|  0.2% |         2,546 |   2,858 |   0.891 | `next`                  | `FilterIterator`             |
|  0.2% |         1,866 | 118,310 |   0.016 | `preg_match`            | `<unknown>`                  |
|  0.1% |         1,362 |     681 |       2 | `realpath`              | `<unknown>`                  |
|  0.1% |           659 |     844 |   0.781 | `hasChildren`           | `RecursiveDirectoryIterator` |
| <0.1% |           159 |     162 |   0.981 | `rewind`                | `FilterIterator`             |
| <0.1% |           150 |     844 |   0.178 | `next`                  | `DirectoryIterator`          |
| <0.1% |           143 |   3,422 |   0.042 | `explode`               | `<unknown>`                  |
| <0.1% |           133 |   3,228 |   0.041 | `preg_replace_callback` | `<unknown>`                  |
| <0.1% |           132 |      44 |       3 | `stream_select`         | `<unknown>`                  |
| <0.1% |           107 |   7,655 |   0.014 | `strtr`                 | `<unknown>`                  |
| <0.1% |           105 |      13 |   8.077 | `file_get_contents`     | `<unknown>`                  |
| <0.1% |            99 |      50 |    1.98 | `restore_error_handler` | `<unknown>`                  |
| <0.1% |            86 |      32 |   2.688 | `fclose`                | `<unknown>`                  |
| <0.1% |            68 |      17 |       4 | `array_intersect`       | `<unknown>`                  |
| <0.1% |            60 |      10 |       6 | `proc_close`            | `<unknown>`                  |
| <0.1% |            58 |      19 |   3.053 | `filter_var`            | `<unknown>`                  |

#### Total deallocations

Functions with the most deallocations recorded within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % | Deallocations |   Calls |        Mean | Function               | Location                                       |
| -----: | ------------: | ------: | ----------: | ---------------------- | ---------------------------------------------- |
| 100.0% |     1,100,858 |       1 |   1,100,858 | `main()`               | `<unknown>`                                    |
|  98.3% |     1,082,687 |       1 |   1,082,687 | `run`                  | `Composer\Console\Application`                 |
|  98.3% |     1,082,682 |       1 |   1,082,682 | `run`                  | `Symfony\Component\Console\Application`        |
|  98.3% |     1,082,607 |       1 |   1,082,607 | `doRun`                | `Composer\Console\Application`                 |
|  93.8% |     1,032,481 |       1 |   1,032,481 | `doRun`                | `Symfony\Component\Console\Application`        |
|  93.8% |     1,032,336 |       1 |   1,032,336 | `doRunCommand`         | `Symfony\Component\Console\Application`        |
|  93.8% |     1,032,331 |       1 |   1,032,331 | `run`                  | `Symfony\Component\Console\Command\Command`    |
|  86.7% |       954,759 |       1 |     954,759 | `execute`              | `Composer\Command\DumpAutoloadCommand`         |
|  86.6% |       953,788 |       1 |     953,788 | `dump`                 | `Composer\Autoload\AutoloadGenerator`          |
|  79.1% |       871,076 |       3 | 290,358.667 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  74.9% |       824,197 |     660 |   1,248.783 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`     |
|  57.1% |       628,273 |     660 |     951.929 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  34.4% |       378,711 | 112,666 |       3.361 | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                           |
|  34.1% |       375,539 | 109,496 |        3.43 | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  24.2% |       266,045 | 112,666 |       2.361 | `matchStrictGroups`    | `Composer\Pcre\Preg`                           |
|  16.4% |       180,940 |     660 |     274.152 | `php_strip_whitespace` | `<unknown>`                                    |
|  12.4% |       136,919 |     226 |     605.836 | `loadClass`            | `Composer\Autoload\ClassLoader`                |
|  12.3% |       135,625 |     225 |     602.778 | `{closure}`            | `Composer\Autoload`                            |
|   6.9% |        76,262 |       1 |      76,262 | `initialize`           | `Composer\Command\BaseCommand`                 |
|   6.9% |        76,129 |       1 |      76,129 | `getComposer`          | `Composer\Console\Application`                 |

##### Categories

Categories accounting for at least 1.0% of self deallocations.

###### Ours

|      % | Deallocations |   Calls |        Mean | Function              | Location                                       |
| -----: | ------------: | ------: | ----------: | --------------------- | ---------------------------------------------- |
| 100.0% |     1,100,858 |       1 |   1,100,858 | `main()`              | `<unknown>`                                    |
|  98.3% |     1,082,687 |       1 |   1,082,687 | `run`                 | `Composer\Console\Application`                 |
|  98.3% |     1,082,682 |       1 |   1,082,682 | `run`                 | `Symfony\Component\Console\Application`        |
|  98.3% |     1,082,607 |       1 |   1,082,607 | `doRun`               | `Composer\Console\Application`                 |
|  93.8% |     1,032,481 |       1 |   1,032,481 | `doRun`               | `Symfony\Component\Console\Application`        |
|  93.8% |     1,032,336 |       1 |   1,032,336 | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  93.8% |     1,032,331 |       1 |   1,032,331 | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  86.7% |       954,759 |       1 |     954,759 | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  86.6% |       953,788 |       1 |     953,788 | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  79.1% |       871,076 |       3 | 290,358.667 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  74.9% |       824,197 |     660 |   1,248.783 | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  57.1% |       628,273 |     660 |     951.929 | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  34.4% |       378,711 | 112,666 |       3.361 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  34.1% |       375,539 | 109,496 |        3.43 | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  24.2% |       266,045 | 112,666 |       2.361 | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  12.4% |       136,919 |     226 |     605.836 | `loadClass`           | `Composer\Autoload\ClassLoader`                |
|  12.3% |       135,625 |     225 |     602.778 | `{closure}`           | `Composer\Autoload`                            |
|   6.9% |        76,262 |       1 |      76,262 | `initialize`          | `Composer\Command\BaseCommand`                 |
|   6.9% |        76,129 |       1 |      76,129 | `getComposer`         | `Composer\Console\Application`                 |
|   6.9% |        76,129 |       1 |      76,129 | `tryComposer`         | `Composer\Command\BaseCommand`                 |

###### Standard library

|     % | Deallocations |   Calls |    Mean | Function                | Location                     |
| ----: | ------------: | ------: | ------: | ----------------------- | ---------------------------- |
| 16.4% |       180,940 |     660 | 274.152 | `php_strip_whitespace`  | `<unknown>`                  |
|  0.7% |         8,148 |   1,254 |   6.498 | `var_export`            | `<unknown>`                  |
|  0.6% |         6,651 |   2,858 |   2.327 | `next`                  | `FilterIterator`             |
|  0.6% |         6,616 |   1,331 |   4.971 | `preg_match_all`        | `<unknown>`                  |
|  0.2% |         2,644 |     661 |       4 | `pathinfo`              | `<unknown>`                  |
|  0.2% |         1,866 | 118,310 |   0.016 | `preg_match`            | `<unknown>`                  |
|  0.1% |         1,362 |     681 |       2 | `realpath`              | `<unknown>`                  |
|  0.1% |           746 |     162 |   4.605 | `rewind`                | `FilterIterator`             |
|  0.1% |           659 |     844 |   0.781 | `hasChildren`           | `RecursiveDirectoryIterator` |
| <0.1% |           184 |   3,228 |   0.057 | `preg_replace_callback` | `<unknown>`                  |
| <0.1% |           150 |     844 |   0.178 | `next`                  | `DirectoryIterator`          |
| <0.1% |           143 |   3,422 |   0.042 | `explode`               | `<unknown>`                  |
| <0.1% |           132 |      44 |       3 | `stream_select`         | `<unknown>`                  |
| <0.1% |           107 |   7,655 |   0.014 | `strtr`                 | `<unknown>`                  |
| <0.1% |           105 |      13 |   8.077 | `file_get_contents`     | `<unknown>`                  |
| <0.1% |            99 |      50 |    1.98 | `restore_error_handler` | `<unknown>`                  |
| <0.1% |            86 |      32 |   2.688 | `fclose`                | `<unknown>`                  |
| <0.1% |            68 |      17 |       4 | `array_intersect`       | `<unknown>`                  |
| <0.1% |            62 |      33 |   1.879 | `array_map`             | `<unknown>`                  |
| <0.1% |            60 |      10 |       6 | `proc_close`            | `<unknown>`                  |

##### Callers

Callers with the largest contribution to each function's total deallocations. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % | Deallocations | Calls | Caller   | Location    |
| -----: | ------------: | ----: | -------- | ----------- |
| 100.0% |     1,082,687 |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Deallocations | Calls | Caller | Location                       |
| -----: | ------------: | ----: | ------ | ------------------------------ |
| 100.0% |     1,082,682 |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % | Deallocations | Calls | Caller | Location                                |
| -----: | ------------: | ----: | ------ | --------------------------------------- |
| 100.0% |     1,082,607 |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Deallocations | Calls | Caller  | Location                       |
| -----: | ------------: | ----: | ------- | ------------------------------ |
| 100.0% |     1,032,481 |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Deallocations | Calls | Caller  | Location                                |
| -----: | ------------: | ----: | ------- | --------------------------------------- |
| 100.0% |     1,032,336 |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Deallocations | Calls | Caller         | Location                                |
| -----: | ------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |     1,032,331 |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Deallocations | Calls | Caller | Location                                    |
| -----: | ------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |       954,759 |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | Deallocations | Calls | Caller    | Location                               |
| -----: | ------------: | ----: | --------- | -------------------------------------- |
| 100.0% |       953,788 |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | Deallocations | Calls | Caller | Location                              |
| -----: | ------------: | ----: | ------ | ------------------------------------- |
| 100.0% |       871,076 |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | Deallocations | Calls | Caller      | Location                                       |
| -----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |       824,197 |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Deallocations | Calls | Caller        | Location                                   |
| -----: | ------------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |       628,273 |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Deallocations |   Calls | Caller            | Location                                       |
| ----: | ------------: | ------: | ----------------- | ---------------------------------------------- |
| 99.2% |       375,539 | 109,496 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  0.7% |         2,510 |   2,509 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.2% |           660 |     660 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |             2 |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Deallocations |   Calls | Caller        | Location                                    |
| -----: | ------------: | ------: | ------------- | ------------------------------------------- |
| 100.0% |       375,487 | 109,466 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  <0.1% |            52 |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Deallocations |   Calls | Caller                | Location             |
| -----: | ------------: | ------: | --------------------- | -------------------- |
| 100.0% |       266,045 | 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Deallocations | Calls | Caller        | Location                                   |
| -----: | ------------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |       180,940 |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Deallocations | Calls | Caller                  | Location                       |
| ----: | ------------: | ----: | ----------------------- | ------------------------------ |
| 24.0% |        32,874 |    31 | `getDefaultCommands`    | `Composer\Console\Application` |
| 16.9% |        23,147 |    62 | `{closure}`             | `Composer\Autoload`            |
|  9.0% |        12,337 |    11 | `createComposer`        | `Composer\Factory`             |
|  8.0% |        10,932 |    13 | `createDownloadManager` | `Composer\Factory`             |
|  7.3% |         9,991 |     9 | `doRun`                 | `Composer\Console\Application` |

###### `{closure}` (`Composer\Autoload`)

|      % | Deallocations | Calls | Caller      | Location                        |
| -----: | ------------: | ----: | ----------- | ------------------------------- |
| 100.0% |       135,625 |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % | Deallocations | Calls | Caller | Location                                    |
| -----: | ------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |        76,262 |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Deallocations | Calls | Caller        | Location                       |
| -----: | ------------: | ----: | ------------- | ------------------------------ |
| 100.0% |        76,129 |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Deallocations | Calls | Caller       | Location                       |
| -----: | ------------: | ----: | ------------ | ------------------------------ |
| 100.0% |        76,129 |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `var_export` (`<unknown>`)

|     % | Deallocations | Calls | Caller                 | Location                              |
| ----: | ------------: | ----: | ---------------------- | ------------------------------------- |
| 54.0% |         4,401 |     5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |
| 23.0% |         1,872 |   624 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
| 23.0% |         1,872 |   624 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
| <0.1% |             3 |     1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `next` (`FilterIterator`)

|      % | Deallocations | Calls | Caller      | Location                                       |
| -----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |         6,651 | 2,198 | `next`      | `FilterIterator`                               |
| 100.0% |         6,651 |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_match_all` (`<unknown>`)

|     % | Deallocations | Calls | Caller                  | Location                                              |
| ----: | ------------: | ----: | ----------------------- | ----------------------------------------------------- |
| 99.9% |         6,609 | 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  0.1% |             6 |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
| <0.1% |             1 |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `pathinfo` (`<unknown>`)

|     % | Deallocations | Calls | Caller        | Location                                       |
| ----: | ------------: | ----: | ------------- | ---------------------------------------------- |
| 99.8% |         2,640 |   660 | `scanPaths`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |             4 |     1 | `getLockFile` | `Composer\Factory`                             |

###### `preg_match` (`<unknown>`)

|     % | Deallocations |   Calls | Caller       | Location                                                       |
| ----: | ------------: | ------: | ------------ | -------------------------------------------------------------- |
| 98.2% |         1,832 | 116,846 | `pregMatch`  | `Composer\Pcre\Preg`                                           |
|  1.0% |            19 |      40 | `parse`      | `JsonSchema\Uri\UriResolver`                                   |
|  0.3% |             6 |       4 | `normalize`  | `Composer\Semver\VersionParser`                                |
|  0.1% |             2 |       1 | `check`      | `JsonSchema\Constraints\StringConstraint`                      |
|  0.1% |             2 |   1,354 | `isAccepted` | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |

###### `realpath` (`<unknown>`)

|     % | Deallocations | Calls | Caller           | Location                                                  |
| ----: | ------------: | ----: | ---------------- | --------------------------------------------------------- |
| 97.4% |         1,326 |   663 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator`            |
|  0.9% |            12 |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`                     |
|  0.7% |            10 |     5 | `createComposer` | `Composer\Factory`                                        |
|  0.6% |             8 |     4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`                     |
|  0.1% |             2 |     1 | `configure`      | `Symfony\Component\Console\Command\DumpCompletionCommand` |

###### `rewind` (`FilterIterator`)

|     % | Deallocations | Calls | Caller      | Location                                       |
| ----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 78.8% |           588 |   147 | `next`      | `FilterIterator`                               |
| 21.2% |           158 |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 21.0% |           157 |    12 | `rewind`    | `FilterIterator`                               |

###### `hasChildren` (`RecursiveDirectoryIterator`)

|      % | Deallocations | Calls | Caller        | Location                                                       |
| -----: | ------------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |           659 |   844 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `preg_replace_callback` (`<unknown>`)

|     % | Deallocations | Calls | Caller                | Location                            |
| ----: | ------------: | ----: | --------------------- | ----------------------------------- |
| 99.5% |           183 | 3,221 | `replaceCallback`     | `Composer\Pcre\Preg`                |
|  0.5% |             1 |     7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `next` (`DirectoryIterator`)

|      % | Deallocations | Calls | Caller | Location                                                       |
| -----: | ------------: | ----: | ------ | -------------------------------------------------------------- |
| 100.0% |           150 |   844 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `explode` (`<unknown>`)

|     % | Deallocations | Calls | Caller          | Location                                       |
| ----: | ------------: | ----: | --------------- | ---------------------------------------------- |
| 68.5% |            98 | 2,509 | `normalizePath` | `Composer\Util\Filesystem`                     |
| 31.5% |            45 |   660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `stream_select` (`<unknown>`)

|     % | Deallocations | Calls | Caller         | Location                                        |
| ----: | ------------: | ----: | -------------- | ----------------------------------------------- |
| 81.8% |           108 |    36 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes`     |
| 18.2% |            24 |     8 | `write`        | `Symfony\Component\Process\Pipes\AbstractPipes` |

###### `strtr` (`<unknown>`)

|     % | Deallocations | Calls | Caller          | Location                                              |
| ----: | ------------: | ----: | --------------- | ----------------------------------------------------- |
| 41.1% |            44 |    45 | `decodePath`    | `JsonSchema\Entity\JsonPointer`                       |
| 33.6% |            36 |    36 | `encodePath`    | `JsonSchema\Entity\JsonPointer`                       |
| 20.6% |            22 |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`                 |
|  4.7% |             5 |     5 | `formatAndWrap` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `file_get_contents` (`<unknown>`)

|     % | Deallocations | Calls | Caller                       | Location                       |
| ----: | ------------: | ----: | ---------------------------- | ------------------------------ |
| 40.0% |            42 |     6 | `call`                       | `Composer\Util\Silencer`       |
|  8.6% |             9 |     1 | `Composer\Console\{closure}` | `Composer\Console\Application` |
|  8.6% |             9 |     1 | `createComposer`             | `Composer\Factory`             |
|  8.6% |             9 |     1 | `doRun`                      | `Composer\Console\Application` |
|  8.6% |             9 |     1 | `read`                       | `Composer\Json\JsonFile`       |

###### `restore_error_handler` (`<unknown>`)

|     % | Deallocations | Calls | Caller         | Location                                    |
| ----: | ------------: | ----: | -------------- | ------------------------------------------- |
| 97.0% |            96 |    48 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |
|  3.0% |             3 |     1 | `retrieve`     | `JsonSchema\Uri\Retrievers\FileGetContents` |

###### `fclose` (`<unknown>`)

|     % | Deallocations | Calls | Caller            | Location                                        |
| ----: | ------------: | ----: | ----------------- | ----------------------------------------------- |
| 55.8% |            48 |    16 | `readAndWrite`    | `Symfony\Component\Process\Pipes\UnixPipes`     |
| 18.6% |            16 |     8 | `write`           | `Symfony\Component\Process\Pipes\AbstractPipes` |
| 14.0% |            12 |     4 | `safeCopy`        | `Composer\Util\Filesystem`                      |
| 11.6% |            10 |     4 | `readFromProcess` | `Symfony\Component\Console\Terminal`            |

###### `array_intersect` (`<unknown>`)

|     % | Deallocations | Calls | Caller              | Location                        |
| ----: | ------------: | ----: | ------------------- | ------------------------------- |
| 94.1% |            64 |    16 | `requiresGitDirEnv` | `Composer\Util\ProcessExecutor` |
|  5.9% |             4 |     1 | `getContentHash`    | `Composer\Package\Locker`       |

###### `array_map` (`<unknown>`)

|     % | Deallocations | Calls | Caller                | Location                            |
| ----: | ------------: | ----: | --------------------- | ----------------------------------- |
| 88.7% |            55 |    19 | `encodePropertyPaths` | `JsonSchema\Entity\JsonPointer`     |
| 11.3% |             7 |     1 | `start`               | `Symfony\Component\Process\Process` |

###### `proc_close` (`<unknown>`)

|     % | Deallocations | Calls | Caller            | Location                             |
| ----: | ------------: | ----: | ----------------- | ------------------------------------ |
| 93.3% |            56 |     8 | `close`           | `Symfony\Component\Process\Process`  |
|  6.7% |             4 |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

##### Callees

Callees with the largest contribution to each function's total deallocations. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % | Deallocations | Calls | Callee            | Location                                  |
| ----: | ------------: | ----: | ----------------- | ----------------------------------------- |
| 98.3% |     1,082,687 |     1 | `run`             | `Composer\Console\Application`            |
|  0.6% |         6,979 |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.5% |         5,754 |     1 | `includeIfExists` | `<unknown>`                               |
|  0.3% |         2,885 |     1 | `__construct`     | `Composer\Console\Application`            |
|  0.2% |         1,708 |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % | Deallocations | Calls | Callee | Location                                |
| -----: | ------------: | ----: | ------ | --------------------------------------- |
| 100.0% |     1,082,682 |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Deallocations | Calls | Callee                  | Location                                |
| -----: | ------------: | ----: | ----------------------- | --------------------------------------- |
| 100.0% |     1,082,607 |     1 | `doRun`                 | `Composer\Console\Application`          |
|  <0.1% |            21 |     1 | `configureIO`           | `Symfony\Component\Console\Application` |
|  <0.1% |            16 |     1 | `getHeight`             | `Symfony\Component\Console\Terminal`    |
|  <0.1% |            16 |     1 | `getWidth`              | `Symfony\Component\Console\Terminal`    |
|  <0.1% |             1 |     2 | `set_exception_handler` | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % | Deallocations | Calls | Callee        | Location                                |
| ----: | ------------: | ----: | ------------- | --------------------------------------- |
| 95.4% |     1,032,481 |     1 | `doRun`       | `Symfony\Component\Console\Application` |
|  3.7% |        40,013 |     2 | `find`        | `Symfony\Component\Console\Application` |
|  0.9% |         9,991 |     9 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
| <0.1% |            29 |     2 | `call`        | `Composer\Util\Silencer`                |
| <0.1% |            13 |     1 | `getInstance` | `Composer\Util\Http\ProxyManager`       |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Deallocations | Calls | Callee          | Location                                |
| -----: | ------------: | ----: | --------------- | --------------------------------------- |
| 100.0% |     1,032,336 |     1 | `doRunCommand`  | `Symfony\Component\Console\Application` |
|  <0.1% |            84 |     1 | `bind`          | `Symfony\Component\Console\Input\Input` |
|  <0.1% |            61 |     1 | `getDefinition` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Deallocations | Calls | Callee        | Location                                     |
| -----: | ------------: | ----: | ------------- | -------------------------------------------- |
| 100.0% |     1,032,331 |     1 | `run`         | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |             1 |     1 | `getIterator` | `Symfony\Component\Console\Helper\HelperSet` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | Deallocations | Calls | Callee                       | Location                                    |
| ----: | ------------: | ----: | ---------------------------- | ------------------------------------------- |
| 92.5% |       954,759 |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  7.4% |        76,262 |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |            37 |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |             5 |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |
| <0.1% |             2 |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|     % | Deallocations | Calls | Callee                         | Location                                   |
| ----: | ------------: | ----: | ------------------------------ | ------------------------------------------ |
| 99.9% |       953,788 |     1 | `dump`                         | `Composer\Autoload\AutoloadGenerator`      |
| <0.1% |           122 |     2 | `write`                        | `Composer\IO\ConsoleIO`                    |
| <0.1% |           117 |     1 | `loadClass`                    | `Composer\Autoload\ClassLoader`            |
| <0.1% |            36 |     1 | `dispatch`                     | `Composer\EventDispatcher\EventDispatcher` |
| <0.1% |             1 |     1 | `setPlatformRequirementFilter` | `Composer\Autoload\AutoloadGenerator`      |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | Deallocations | Calls | Callee          | Location                                       |
| ----: | ------------: | ----: | --------------- | ---------------------------------------------- |
| 91.3% |       871,076 |     3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  7.0% |        66,357 |   624 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator`          |
|  0.7% |         6,669 |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% |         1,872 |   624 | `var_export`    | `<unknown>`                                    |
|  0.1% |           794 |     1 | `loadClass`     | `Composer\Autoload\ClassLoader`                |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % | Deallocations | Calls | Callee          | Location                                       |
| ----: | ------------: | ----: | --------------- | ---------------------------------------------- |
| 94.6% |       824,197 |   660 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.8% |         6,651 |   660 | `next`          | `FilterIterator`                               |
|  0.5% |         4,051 |   660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |         2,640 |   660 | `pathinfo`      | `<unknown>`                                    |
|  0.2% |         1,326 |   663 | `realpath`      | `<unknown>`                                    |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % | Deallocations | Calls | Callee                 | Location                                    |
| ----: | ------------: | ----: | ---------------------- | ------------------------------------------- |
| 76.2% |       628,273 |   660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
| 22.0% |       180,940 |   660 | `php_strip_whitespace` | `<unknown>`                                 |
|  0.7% |         5,948 |   660 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.1% |           661 |   660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  0.1% |           497 |   660 | `getExtraTypes`        | `Composer\ClassMapGenerator\PhpFileParser`  |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | Deallocations |   Calls | Callee        | Location                                    |
| ----: | ------------: | ------: | ------------- | ------------------------------------------- |
| 59.8% |       375,487 | 109,466 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.3% |         1,785 |     602 | `isMatch`     | `Composer\Pcre\Preg`                        |
| <0.1% |           232 |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Deallocations |   Calls | Callee              | Location             |
| ----: | ------------: | ------: | ------------------- | -------------------- |
| 70.3% |       266,045 | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Deallocations |   Calls | Callee                | Location             |
| -----: | ------------: | ------: | --------------------- | -------------------- |
| 100.0% |       375,539 | 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Deallocations |   Calls | Callee  | Location             |
| ----: | ------------: | ------: | ------- | -------------------- |
| <0.1% |            26 | 112,666 | `match` | `Composer\Pcre\Preg` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Deallocations | Calls | Callee      | Location                        |
| ----: | ------------: | ----: | ----------- | ------------------------------- |
| 99.1% |       135,625 |   225 | `{closure}` | `Composer\Autoload`             |
|  1.3% |         1,788 |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

|     % | Deallocations | Calls | Callee      | Location                        |
| ----: | ------------: | ----: | ----------- | ------------------------------- |
| 17.1% |        23,147 |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `initialize` (`Composer\Command\BaseCommand`)

|     % | Deallocations | Calls | Callee        | Location                                   |
| ----: | ------------: | ----: | ------------- | ------------------------------------------ |
| 99.8% |        76,129 |     1 | `tryComposer` | `Composer\Command\BaseCommand`             |
|  0.1% |            92 |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`            |
| <0.1% |            36 |     1 | `dispatch`    | `Composer\EventDispatcher\EventDispatcher` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Deallocations | Calls | Callee   | Location           |
| -----: | ------------: | ----: | -------- | ------------------ |
| 100.0% |        76,128 |     1 | `create` | `Composer\Factory` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Deallocations | Calls | Callee        | Location                       |
| -----: | ------------: | ----: | ------------- | ------------------------------ |
| 100.0% |        76,129 |     1 | `getComposer` | `Composer\Console\Application` |

###### `next` (`FilterIterator`)

|      % | Deallocations | Calls | Callee        | Location                                                           |
| -----: | ------------: | ----: | ------------- | ------------------------------------------------------------------ |
| 100.0% |         6,651 | 2,198 | `next`        | `FilterIterator`                                                   |
|  20.0% |         1,328 |   691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  10.4% |           691 |   691 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  10.4% |           691 |   691 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |
|   9.9% |           657 |   838 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `rewind` (`FilterIterator`)

|     % | Deallocations | Calls | Callee        | Location                                                           |
| ----: | ------------: | ----: | ------------- | ------------------------------------------------------------------ |
| 57.2% |           427 |   153 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 21.0% |           157 |    12 | `rewind`      | `FilterIterator`                                                   |
| 20.5% |           153 |   153 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  0.5% |             4 |     3 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |
|  0.3% |             2 |     6 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `preg_replace_callback` (`<unknown>`)

|     % | Deallocations | Calls | Callee               | Location          |
| ----: | ------------: | ----: | -------------------- | ----------------- |
| 37.5% |            69 |     3 | `Composer\{closure}` | `Composer\Config` |

###### `array_map` (`<unknown>`)

|     % | Deallocations | Calls | Callee           | Location                            |
| ----: | ------------: | ----: | ---------------- | ----------------------------------- |
| 58.1% |            36 |    36 | `encodePath`     | `JsonSchema\Entity\JsonPointer`     |
|  9.7% |             6 |     6 | `escapeArgument` | `Symfony\Component\Process\Process` |
