# Wall time, allocated heap, allocation, and deallocation profile

Spent 317.0ms, allocated 1.18 GiB, recorded 1,114,992 allocations, and recorded 1,086,771 deallocations.

| Category         |     % |    Time |     Size | Allocations | Deallocations |
| ---------------- | ----: | ------: | -------: | ----------: | ------------: |
| Ours             | 68.9% | 218.4ms | 1.11 GiB |     555,788 |       881,751 |
| Standard library | 31.1% |  98.5ms | 72.9 MiB |     559,006 |       204,860 |
| Unknown          | <0.1% |   0.1ms | 93.6 KiB |         197 |           160 |
| Native           | <0.1% |   1.0µs |    128 B |           1 |             0 |

## Wall time

### Hottest functions

#### Self time

Functions with the most wall time spent within the function body, excluding callees.

|     % |   Time |   Calls |   Mean | Function                | Location                                    |
| ----: | -----: | ------: | -----: | ----------------------- | ------------------------------------------- |
| 14.1% | 44.7ms |     654 |  0.1ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
| 11.4% | 36.1ms |     654 |  0.1ms | `php_strip_whitespace`  | `<unknown>`                                 |
| 11.4% | 36.1ms |     225 |  0.2ms | `{closure}`             | `Composer\Autoload`                         |
|  9.7% | 30.7ms | 110,607 |  0.3µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                        |
|  7.0% | 22.0ms | 114,742 |  0.2µs | `match`                 | `Composer\Pcre\Preg`                        |
|  5.9% | 18.7ms | 116,194 |  0.2µs | `preg_match`            | `<unknown>`                                 |
|  5.0% | 15.8ms | 110,607 |  0.1µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                        |
|  4.1% | 12.9ms | 114,742 |  0.1µs | `pregMatch`             | `Composer\Pcre\Preg`                        |
|  3.5% | 11.2ms | 107,467 |  0.1µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  3.2% | 10.3ms |   1,319 |  7.8µs | `preg_match_all`        | `<unknown>`                                 |
|  2.4% |  7.5ms |  23,541 |  0.3µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.7% |  5.2ms | 116,050 | <0.1µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                        |
|  1.6% |  4.9ms | 110,607 | <0.1µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                        |
|  1.0% |  3.2ms |      10 |  0.3ms | `proc_open`             | `<unknown>`                                 |
|  1.0% |  3.1ms |      48 |  0.1ms | `stream_select`         | `<unknown>`                                 |
|  0.9% |  2.8ms |  92,933 | <0.1µs | `strlen`                | `<unknown>`                                 |
|  0.8% |  2.6ms |   2,485 |  1.1µs | `normalizePath`         | `Composer\Util\Filesystem`                  |
|  0.8% |  2.6ms |     617 |  4.3µs | `findShortestPath`      | `Composer\Util\Filesystem`                  |
|  0.8% |  2.4ms |   2,833 |  0.9µs | `next`                  | `FilterIterator`                            |
|  0.7% |  2.2ms |      18 |  0.1ms | `stream_get_contents`   | `<unknown>`                                 |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|     % |   Time |   Calls |   Mean | Function                | Location                                                       |
| ----: | -----: | ------: | -----: | ----------------------- | -------------------------------------------------------------- |
| 14.1% | 44.7ms |     654 |  0.1ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
| 11.4% | 36.1ms |     225 |  0.2ms | `{closure}`             | `Composer\Autoload`                                            |
|  9.7% | 30.7ms | 110,607 |  0.3µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                                           |
|  7.0% | 22.0ms | 114,742 |  0.2µs | `match`                 | `Composer\Pcre\Preg`                                           |
|  5.0% | 15.8ms | 110,607 |  0.1µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                                           |
|  4.1% | 12.9ms | 114,742 |  0.1µs | `pregMatch`             | `Composer\Pcre\Preg`                                           |
|  3.5% | 11.2ms | 107,467 |  0.1µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  2.4% |  7.5ms |  23,541 |  0.3µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  1.7% |  5.2ms | 116,050 | <0.1µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                                           |
|  1.6% |  4.9ms | 110,607 | <0.1µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                                           |
|  0.8% |  2.6ms |   2,485 |  1.1µs | `normalizePath`         | `Composer\Util\Filesystem`                                     |
|  0.8% |  2.6ms |     617 |  4.3µs | `findShortestPath`      | `Composer\Util\Filesystem`                                     |
|  0.7% |  2.2ms |       3 |  0.7ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.6% |  1.9ms |     654 |  2.9µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  0.3% |  1.1ms |     654 |  1.6µs | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.3% |  0.9ms |     618 |  1.5µs | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`                          |
|  0.3% |  0.9ms |      10 |  0.1ms | `{closure}`             | `<unknown>`                                                    |
|  0.3% |  0.8ms |   3,191 |  0.3µs | `replaceCallback`       | `Composer\Pcre\Preg`                                           |
|  0.2% |  0.8ms |       1 |  0.8ms | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                          |
|  0.2% |  0.6ms |     837 |  0.7µs | `current`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### Standard library

|     % |   Time |   Calls |   Mean | Function                | Location                     |
| ----: | -----: | ------: | -----: | ----------------------- | ---------------------------- |
| 11.4% | 36.1ms |     654 |  0.1ms | `php_strip_whitespace`  | `<unknown>`                  |
|  5.9% | 18.7ms | 116,194 |  0.2µs | `preg_match`            | `<unknown>`                  |
|  3.2% | 10.3ms |   1,319 |  7.8µs | `preg_match_all`        | `<unknown>`                  |
|  1.0% |  3.2ms |      10 |  0.3ms | `proc_open`             | `<unknown>`                  |
|  1.0% |  3.1ms |      48 |  0.1ms | `stream_select`         | `<unknown>`                  |
|  0.9% |  2.8ms |  92,933 | <0.1µs | `strlen`                | `<unknown>`                  |
|  0.8% |  2.4ms |   2,833 |  0.9µs | `next`                  | `FilterIterator`             |
|  0.7% |  2.2ms |      18 |  0.1ms | `stream_get_contents`   | `<unknown>`                  |
|  0.7% |  2.2ms |  31,418 |  0.1µs | `substr`                | `<unknown>`                  |
|  0.7% |  2.1ms |     837 |  2.6µs | `hasChildren`           | `RecursiveDirectoryIterator` |
|  0.5% |  1.7ms |     675 |  2.4µs | `realpath`              | `<unknown>`                  |
|  0.5% |  1.6ms |       1 |  1.6ms | `openssl_x509_parse`    | `<unknown>`                  |
|  0.3% |  1.1ms |   3,392 |  0.3µs | `explode`               | `<unknown>`                  |
|  0.3% |  1.1ms |     152 |  7.2µs | `__construct`           | `RecursiveDirectoryIterator` |
|  0.3% |  1.0ms |  16,682 |  0.1µs | `strpos`                | `<unknown>`                  |
|  0.2% |  0.8ms |     240 |  3.1µs | `file_exists`           | `<unknown>`                  |
|  0.2% |  0.7ms |   1,242 |  0.5µs | `var_export`            | `<unknown>`                  |
|  0.2% |  0.6ms |   7,577 |  0.1µs | `strtr`                 | `<unknown>`                  |
|  0.2% |  0.6ms |   3,198 |  0.2µs | `preg_replace_callback` | `<unknown>`                  |
|  0.1% |  0.4ms |     837 |  0.5µs | `next`                  | `DirectoryIterator`          |

#### Total time

Functions with the most wall time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % |    Time |   Calls |    Mean | Function               | Location                                       |
| -----: | ------: | ------: | ------: | ---------------------- | ---------------------------------------------- |
| 100.0% | 317.0ms |       1 | 317.0ms | `main()`               | `<unknown>`                                    |
|  98.6% | 312.4ms |       1 | 312.4ms | `run`                  | `Composer\Console\Application`                 |
|  98.5% | 312.4ms |       1 | 312.4ms | `run`                  | `Symfony\Component\Console\Application`        |
|  97.6% | 309.3ms |       1 | 309.3ms | `doRun`                | `Composer\Console\Application`                 |
|  93.3% | 295.8ms |       1 | 295.8ms | `doRun`                | `Symfony\Component\Console\Application`        |
|  93.3% | 295.7ms |       1 | 295.7ms | `doRunCommand`         | `Symfony\Component\Console\Application`        |
|  93.3% | 295.7ms |       1 | 295.7ms | `run`                  | `Symfony\Component\Console\Command\Command`    |
|  82.8% | 262.3ms |       1 | 262.3ms | `execute`              | `Composer\Command\DumpAutoloadCommand`         |
|  82.7% | 262.1ms |       1 | 262.1ms | `dump`                 | `Composer\Autoload\AutoloadGenerator`          |
|  76.9% | 243.8ms |       3 |  81.3ms | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  70.7% | 224.0ms |     654 |   0.3ms | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`     |
|  54.9% | 174.0ms |     654 |   0.3ms | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  36.5% | 115.6ms | 107,467 |   1.1µs | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  33.8% | 107.3ms | 110,607 |   1.0µs | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                           |
|  28.9% |  91.5ms | 110,607 |   0.8µs | `matchStrictGroups`    | `Composer\Pcre\Preg`                           |
|  18.3% |  58.0ms | 114,742 |   0.5µs | `match`                | `Composer\Pcre\Preg`                           |
|  11.9% |  37.6ms |     226 |   0.2ms | `loadClass`            | `Composer\Autoload\ClassLoader`                |
|  11.5% |  36.4ms |     225 |   0.2ms | `{closure}`            | `Composer\Autoload`                            |
|  11.4% |  36.1ms |     654 |   0.1ms | `php_strip_whitespace` | `<unknown>`                                    |
|  10.5% |  33.3ms |       1 |  33.3ms | `initialize`           | `Composer\Command\BaseCommand`                 |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|      % |    Time |   Calls |    Mean | Function              | Location                                       |
| -----: | ------: | ------: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% | 317.0ms |       1 | 317.0ms | `main()`              | `<unknown>`                                    |
|  98.6% | 312.4ms |       1 | 312.4ms | `run`                 | `Composer\Console\Application`                 |
|  98.5% | 312.4ms |       1 | 312.4ms | `run`                 | `Symfony\Component\Console\Application`        |
|  97.6% | 309.3ms |       1 | 309.3ms | `doRun`               | `Composer\Console\Application`                 |
|  93.3% | 295.8ms |       1 | 295.8ms | `doRun`               | `Symfony\Component\Console\Application`        |
|  93.3% | 295.7ms |       1 | 295.7ms | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  93.3% | 295.7ms |       1 | 295.7ms | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  82.8% | 262.3ms |       1 | 262.3ms | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  82.7% | 262.1ms |       1 | 262.1ms | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  76.9% | 243.8ms |       3 |  81.3ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  70.7% | 224.0ms |     654 |   0.3ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  54.9% | 174.0ms |     654 |   0.3ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  36.5% | 115.6ms | 107,467 |   1.1µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  33.8% | 107.3ms | 110,607 |   1.0µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  28.9% |  91.5ms | 110,607 |   0.8µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  18.3% |  58.0ms | 114,742 |   0.5µs | `match`               | `Composer\Pcre\Preg`                           |
|  11.9% |  37.6ms |     226 |   0.2ms | `loadClass`           | `Composer\Autoload\ClassLoader`                |
|  11.5% |  36.4ms |     225 |   0.2ms | `{closure}`           | `Composer\Autoload`                            |
|  10.5% |  33.3ms |       1 |  33.3ms | `initialize`          | `Composer\Command\BaseCommand`                 |
|  10.5% |  33.2ms |       1 |  33.2ms | `tryComposer`         | `Composer\Command\BaseCommand`                 |

###### Standard library

|     % |   Time |   Calls |   Mean | Function                | Location                     |
| ----: | -----: | ------: | -----: | ----------------------- | ---------------------------- |
| 11.4% | 36.1ms |     654 |  0.1ms | `php_strip_whitespace`  | `<unknown>`                  |
|  5.9% | 18.7ms | 116,194 |  0.2µs | `preg_match`            | `<unknown>`                  |
|  3.2% | 10.3ms |   1,319 |  7.8µs | `preg_match_all`        | `<unknown>`                  |
|  3.2% | 10.0ms |   2,833 |  3.5µs | `next`                  | `FilterIterator`             |
|  1.0% |  3.2ms |      10 |  0.3ms | `proc_open`             | `<unknown>`                  |
|  1.0% |  3.1ms |      48 |  0.1ms | `stream_select`         | `<unknown>`                  |
|  0.9% |  2.8ms |  92,933 | <0.1µs | `strlen`                | `<unknown>`                  |
|  0.7% |  2.2ms |      18 |  0.1ms | `stream_get_contents`   | `<unknown>`                  |
|  0.7% |  2.2ms |  31,418 |  0.1µs | `substr`                | `<unknown>`                  |
|  0.7% |  2.1ms |     837 |  2.6µs | `hasChildren`           | `RecursiveDirectoryIterator` |
|  0.5% |  1.7ms |     675 |  2.4µs | `realpath`              | `<unknown>`                  |
|  0.5% |  1.6ms |       1 |  1.6ms | `openssl_x509_parse`    | `<unknown>`                  |
|  0.4% |  1.2ms |     149 |  7.8µs | `getChildren`           | `RecursiveDirectoryIterator` |
|  0.3% |  1.1ms |   3,392 |  0.3µs | `explode`               | `<unknown>`                  |
|  0.3% |  1.1ms |     152 |  7.2µs | `__construct`           | `RecursiveDirectoryIterator` |
|  0.3% |  1.0ms |  16,682 |  0.1µs | `strpos`                | `<unknown>`                  |
|  0.2% |  0.8ms |     240 |  3.1µs | `file_exists`           | `<unknown>`                  |
|  0.2% |  0.7ms |   1,242 |  0.5µs | `var_export`            | `<unknown>`                  |
|  0.2% |  0.6ms |   7,577 |  0.1µs | `strtr`                 | `<unknown>`                  |
|  0.2% |  0.6ms |   3,198 |  0.2µs | `preg_replace_callback` | `<unknown>`                  |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % |    Time | Calls | Caller   | Location    |
| -----: | ------: | ----: | -------- | ----------- |
| 100.0% | 312.4ms |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % |    Time | Calls | Caller | Location                       |
| -----: | ------: | ----: | ------ | ------------------------------ |
| 100.0% | 312.4ms |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % |    Time | Calls | Caller | Location                                |
| -----: | ------: | ----: | ------ | --------------------------------------- |
| 100.0% | 309.3ms |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % |    Time | Calls | Caller  | Location                       |
| -----: | ------: | ----: | ------- | ------------------------------ |
| 100.0% | 295.8ms |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |    Time | Calls | Caller  | Location                                |
| -----: | ------: | ----: | ------- | --------------------------------------- |
| 100.0% | 295.7ms |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % |    Time | Calls | Caller         | Location                                |
| -----: | ------: | ----: | -------------- | --------------------------------------- |
| 100.0% | 295.7ms |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |    Time | Calls | Caller | Location                                    |
| -----: | ------: | ----: | ------ | ------------------------------------------- |
| 100.0% | 262.3ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % |    Time | Calls | Caller    | Location                               |
| -----: | ------: | ----: | --------- | -------------------------------------- |
| 100.0% | 262.1ms |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % |    Time | Calls | Caller | Location                              |
| -----: | ------: | ----: | ------ | ------------------------------------- |
| 100.0% | 243.8ms |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % |    Time | Calls | Caller      | Location                                       |
| -----: | ------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 224.0ms |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % |    Time | Calls | Caller        | Location                                   |
| -----: | ------: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 174.0ms |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Caller        | Location                                    |
| ----: | ------: | ------: | ------------- | ------------------------------------------- |
| 99.8% | 115.4ms | 107,437 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.2% |   0.2ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Caller            | Location                                       |
| ----: | ------: | ------: | ----------------- | ---------------------------------------------- |
| 97.3% | 104.4ms | 107,467 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  2.0% |   2.1ms |   2,485 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.7% |   0.7ms |     654 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |  22.0µs |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % |   Time |   Calls | Caller                | Location             |
| -----: | -----: | ------: | --------------------- | -------------------- |
| 100.0% | 91.5ms | 110,607 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Caller              | Location             |
| ----: | -----: | ------: | ------------------- | -------------------- |
| 96.2% | 55.8ms | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.8% |  2.2ms |   4,135 | `isMatch`           | `Composer\Pcre\Preg` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % |  Time | Calls | Caller                  | Location                       |
| ----: | ----: | ----: | ----------------------- | ------------------------------ |
| 20.8% | 7.8ms |    31 | `getDefaultCommands`    | `Composer\Console\Application` |
| 16.6% | 6.3ms |    62 | `{closure}`             | `Composer\Autoload`            |
|  8.9% | 3.4ms |    11 | `createComposer`        | `Composer\Factory`             |
|  7.2% | 2.7ms |    13 | `createDownloadManager` | `Composer\Factory`             |
|  6.7% | 2.5ms |     9 | `doRun`                 | `Composer\Console\Application` |

###### `{closure}` (`Composer\Autoload`)

|      % |   Time | Calls | Caller      | Location                        |
| -----: | -----: | ----: | ----------- | ------------------------------- |
| 100.0% | 36.4ms |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `php_strip_whitespace` (`<unknown>`)

|      % |   Time | Calls | Caller        | Location                                   |
| -----: | -----: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 36.1ms |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % |   Time | Calls | Caller | Location                                    |
| -----: | -----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 33.3ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % |   Time | Calls | Caller       | Location                       |
| -----: | -----: | ----: | ------------ | ------------------------------ |
| 100.0% | 33.2ms |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `preg_match` (`<unknown>`)

|     % |   Time |   Calls | Caller         | Location                                                       |
| ----: | -----: | ------: | -------------- | -------------------------------------------------------------- |
| 96.2% | 18.0ms | 114,742 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
|  1.8% |  0.3ms |   1,342 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  0.6% |  0.1ms |      48 | `validateName` | `Symfony\Component\Console\Command\Command`                    |
|  0.4% |  0.1ms |       4 | `normalize`    | `Composer\Semver\VersionParser`                                |
|  0.3% | 49.0µs |      12 | `isRegex`      | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |

###### `preg_match_all` (`<unknown>`)

|     % |   Time | Calls | Caller                  | Location                                              |
| ----: | -----: | ----: | ----------------------- | ----------------------------------------------------- |
| 98.8% | 10.1ms | 1,308 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  1.0% |  0.1ms |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.2% | 18.0µs |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `next` (`FilterIterator`)

|      % |   Time | Calls | Caller      | Location                                       |
| -----: | -----: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 10.0ms |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  90.7% |  9.1ms | 2,179 | `next`      | `FilterIterator`                               |

###### `proc_open` (`<unknown>`)

|     % |  Time | Calls | Caller            | Location                             |
| ----: | ----: | ----: | ----------------- | ------------------------------------ |
| 81.2% | 2.6ms |     8 | `start`           | `Symfony\Component\Process\Process`  |
| 18.8% | 0.6ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `stream_select` (`<unknown>`)

|     % |   Time | Calls | Caller         | Location                                        |
| ----: | -----: | ----: | -------------- | ----------------------------------------------- |
| 98.8% |  3.1ms |    40 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes`     |
|  1.2% | 39.0µs |     8 | `write`        | `Symfony\Component\Process\Pipes\AbstractPipes` |

###### `strlen` (`<unknown>`)

|     % |   Time |  Calls | Caller                 | Location                                    |
| ----: | -----: | -----: | ---------------------- | ------------------------------------------- |
| 96.4% |  2.7ms | 90,259 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.9% |  0.1ms |  1,851 | `findShortestPath`     | `Composer\Util\Filesystem`                  |
|  1.4% | 38.0µs |    654 | `__construct`          | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.2% |  5.0µs |     97 | `array_filter`         | `<unknown>`                                 |
| <0.1% |  1.0µs |     19 | `findShortestPathCode` | `Composer\Util\Filesystem`                  |

###### `stream_get_contents` (`<unknown>`)

|     % |  Time | Calls | Caller            | Location                             |
| ----: | ----: | ----: | ----------------- | ------------------------------------ |
| 99.6% | 2.2ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |
|  0.3% | 7.0µs |     8 | `getOutput`       | `Symfony\Component\Process\Process`  |
|  0.1% | 2.0µs |     8 | `getErrorOutput`  | `Symfony\Component\Process\Process`  |

###### `substr` (`<unknown>`)

|     % |   Time |  Calls | Caller                  | Location                                       |
| ----: | -----: | -----: | ----------------------- | ---------------------------------------------- |
| 82.7% |  1.9ms | 25,610 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  6.6% |  0.1ms |  1,868 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  3.5% |  0.1ms |  1,234 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  2.5% |  0.1ms |    668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |
|  1.9% | 42.0µs |    654 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `hasChildren` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 2.1ms |   837 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `realpath` (`<unknown>`)

|     % |   Time | Calls | Caller           | Location                                       |
| ----: | -----: | ----: | ---------------- | ---------------------------------------------- |
| 97.6% |  1.6ms |   657 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  1.0% | 17.0µs |     5 | `createComposer` | `Composer\Factory`                             |
|  0.7% | 12.0µs |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.3% |  5.0µs |     1 | `translate`      | `JsonSchema\Uri\UriRetriever`                  |
|  0.1% |  2.0µs |     4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`          |

###### `openssl_x509_parse` (`<unknown>`)

|      % |  Time | Calls | Caller           | Location                     |
| -----: | ----: | ----: | ---------------- | ---------------------------- |
| 100.0% | 1.6ms |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle` |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 1.2ms |   149 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `explode` (`<unknown>`)

|     % |   Time | Calls | Caller                | Location                                          |
| ----: | -----: | ----: | --------------------- | ------------------------------------------------- |
| 68.9% |  0.8ms | 2,485 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 27.2% |  0.3ms |   654 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  2.4% | 27.0µs |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.5% |  6.0µs |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.5% |  5.0µs |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `__construct` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 1.1ms |   152 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `strpos` (`<unknown>`)

|     % |  Time | Calls | Caller             | Location                                       |
| ----: | ----: | ----: | ------------------ | ---------------------------------------------- |
| 32.7% | 0.3ms | 4,970 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| 20.4% | 0.2ms | 4,709 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 14.6% | 0.1ms | 3,100 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
| 12.0% | 0.1ms | 1,308 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 11.0% | 0.1ms | 1,308 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `file_exists` (`<unknown>`)

|     % |   Time | Calls | Caller                  | Location                              |
| ----: | -----: | ----: | ----------------------- | ------------------------------------- |
| 93.8% |  0.7ms |   225 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`       |
|  1.7% | 13.0µs |     1 | `createComposer`        | `Composer\Factory`                    |
|  1.5% | 11.0µs |     3 | `dump`                  | `Composer\Autoload\AutoloadGenerator` |
|  0.8% |  6.0µs |     2 | `safeCopy`              | `Composer\Util\Filesystem`            |
|  0.7% |  5.0µs |     3 | `createConfig`          | `Composer\Factory`                    |

###### `var_export` (`<unknown>`)

|     % |  Time | Calls | Caller                 | Location                              |
| ----: | ----: | ----: | ---------------------- | ------------------------------------- |
| 48.4% | 0.3ms |     5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |
| 27.6% | 0.2ms |   618 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
| 23.7% | 0.2ms |   618 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
|  0.3% | 2.0µs |     1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `strtr` (`<unknown>`)

|     % |  Time | Calls | Caller             | Location                                       |
| ----: | ----: | ----: | ------------------ | ---------------------------------------------- |
| 24.2% | 0.1ms | 3,475 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 22.2% | 0.1ms | 2,485 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| 21.4% | 0.1ms |     1 | `getStaticFile`    | `Composer\Autoload\AutoloadGenerator`          |
| 11.5% | 0.1ms |   619 | `addClass`         | `Composer\ClassMapGenerator\ClassMap`          |
|  9.5% | 0.1ms |   654 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_replace_callback` (`<unknown>`)

|     % |  Time | Calls | Caller                | Location                            |
| ----: | ----: | ----: | --------------------- | ----------------------------------- |
| 89.8% | 0.5ms | 3,191 | `replaceCallback`     | `Composer\Pcre\Preg`                |
| 10.2% | 0.1ms |     7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % |    Time | Calls | Callee            | Location                                  |
| ----: | ------: | ----: | ----------------- | ----------------------------------------- |
| 98.6% | 312.4ms |     1 | `run`             | `Composer\Console\Application`            |
|  0.6% |   1.9ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.4% |   1.2ms |     1 | `includeIfExists` | `<unknown>`                               |
|  0.3% |   0.8ms |     1 | `__construct`     | `Composer\Console\Application`            |
|  0.1% |   0.5ms |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % |    Time | Calls | Callee | Location                                |
| -----: | ------: | ----: | ------ | --------------------------------------- |
| 100.0% | 312.4ms |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|     % |    Time | Calls | Callee        | Location                                |
| ----: | ------: | ----: | ------------- | --------------------------------------- |
| 99.0% | 309.3ms |     1 | `doRun`       | `Composer\Console\Application`          |
|  0.5% |   1.6ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
|  0.4% |   1.3ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
| <0.1% |  48.0µs |     1 | `configureIO` | `Symfony\Component\Console\Application` |
| <0.1% |  25.0µs |     2 | `putenv`      | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % |    Time | Calls | Callee               | Location                                     |
| ----: | ------: | ----: | -------------------- | -------------------------------------------- |
| 95.6% | 295.8ms |     1 | `doRun`              | `Symfony\Component\Console\Application`      |
|  3.4% |  10.7ms |     2 | `find`               | `Symfony\Component\Console\Application`      |
|  0.8% |   2.5ms |     9 | `loadClass`          | `Composer\Autoload\ClassLoader`              |
|  0.1% |   0.2ms |     2 | `call`               | `Composer\Util\Silencer`                     |
| <0.1% |  10.0µs |     6 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % |    Time | Calls | Callee               | Location                                     |
| -----: | ------: | ----: | -------------------- | -------------------------------------------- |
| 100.0% | 295.7ms |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
|  <0.1% |  47.0µs |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
|  <0.1% |  46.0µs |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
|  <0.1% |  15.0µs |     1 | `find`               | `Symfony\Component\Console\Application`      |
|  <0.1% |   2.0µs |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |    Time | Calls | Callee        | Location                                     |
| -----: | ------: | ----: | ------------- | -------------------------------------------- |
| 100.0% | 295.7ms |     1 | `run`         | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |   4.0µs |     1 | `getIterator` | `Symfony\Component\Console\Helper\HelperSet` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % |    Time | Calls | Callee                       | Location                                    |
| ----: | ------: | ----: | ---------------------------- | ------------------------------------------- |
| 88.7% | 262.3ms |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
| 11.3% |  33.3ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |  29.0µs |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |   7.0µs |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% |   7.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|     % |    Time | Calls | Callee      | Location                                   |
| ----: | ------: | ----: | ----------- | ------------------------------------------ |
| 99.9% | 262.1ms |     1 | `dump`      | `Composer\Autoload\AutoloadGenerator`      |
| <0.1% |   0.1ms |     2 | `write`     | `Composer\IO\ConsoleIO`                    |
| <0.1% |  49.0µs |     1 | `loadClass` | `Composer\Autoload\ClassLoader`            |
| <0.1% |  12.0µs |     1 | `dispatch`  | `Composer\EventDispatcher\EventDispatcher` |
| <0.1% |  10.0µs |     9 | `getOption` | `Symfony\Component\Console\Input\Input`    |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % |    Time | Calls | Callee                      | Location                                       |
| ----: | ------: | ----: | --------------------------- | ---------------------------------------------- |
| 93.0% | 243.8ms |     3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  5.4% |  14.2ms |   618 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|  0.5% |   1.4ms |     1 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% |   0.4ms |     1 | `loadClass`                 | `Composer\Autoload\ClassLoader`                |
|  0.1% |   0.3ms |     6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % |    Time | Calls | Callee          | Location                                       |
| ----: | ------: | ----: | --------------- | ---------------------------------------------- |
| 91.9% | 224.0ms |   654 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  4.1% |  10.0ms |   654 | `next`          | `FilterIterator`                               |
|  1.2% |   2.9ms |   654 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.7% |   1.6ms |   657 | `realpath`      | `<unknown>`                                    |
|  0.3% |   0.7ms |     3 | `getIterator`   | `Symfony\Component\Finder\Finder`              |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % |    Time | Calls | Callee                 | Location                                    |
| ----: | ------: | ----: | ---------------------- | ------------------------------------------- |
| 77.7% | 174.0ms |   654 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
| 16.1% |  36.1ms |   654 | `php_strip_whitespace` | `<unknown>`                                 |
|  3.6% |   8.0ms |   654 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  1.4% |   3.2ms |   654 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.1% |   0.2ms |   654 | `getExtraTypes`        | `Composer\ClassMapGenerator\PhpFileParser`  |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Callee        | Location                                    |
| ----: | ------: | ------: | ------------- | ------------------------------------------- |
| 66.3% | 115.4ms | 107,437 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  4.4% |   7.7ms |  23,541 | `skipString`  | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.5% |   2.7ms |  90,259 | `strlen`      | `<unknown>`                                 |
|  1.1% |   1.9ms |  25,610 | `substr`      | `<unknown>`                                 |
|  0.4% |   0.8ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Callee                | Location             |
| ----: | ------: | ------: | --------------------- | -------------------- |
| 90.3% | 104.4ms | 107,467 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Callee              | Location             |
| ----: | -----: | ------: | ------------------- | -------------------- |
| 85.3% | 91.5ms | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Callee                  | Location             |
| ----: | -----: | ------: | ----------------------- | -------------------- |
| 61.0% | 55.8ms | 110,607 | `match`                 | `Composer\Pcre\Preg` |
|  5.4% |  4.9ms | 110,607 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Callee               | Location             |
| ----: | -----: | ------: | -------------------- | -------------------- |
| 53.2% | 30.9ms | 114,742 | `pregMatch`          | `Composer\Pcre\Preg` |
|  8.9% |  5.2ms | 114,742 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % |   Time | Calls | Callee      | Location                        |
| ----: | -----: | ----: | ----------- | ------------------------------- |
| 96.9% | 36.4ms |   225 | `{closure}` | `Composer\Autoload`             |
|  3.6% |  1.4ms |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

|     % |  Time | Calls | Callee      | Location                        |
| ----: | ----: | ----: | ----------- | ------------------------------- |
| 17.2% | 6.3ms |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `initialize` (`Composer\Command\BaseCommand`)

|     % |   Time | Calls | Callee        | Location                                   |
| ----: | -----: | ----: | ------------- | ------------------------------------------ |
| 99.7% | 33.2ms |     1 | `tryComposer` | `Composer\Command\BaseCommand`             |
|  0.1% | 32.0µs |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`            |
| <0.1% | 11.0µs |     1 | `dispatch`    | `Composer\EventDispatcher\EventDispatcher` |
| <0.1% | 11.0µs |     4 | `getOption`   | `Symfony\Component\Console\Input\Input`    |
| <0.1% | 10.0µs |     9 | `hasOption`   | `Symfony\Component\Console\Input\Input`    |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % |   Time | Calls | Callee        | Location                       |
| -----: | -----: | ----: | ------------- | ------------------------------ |
| 100.0% | 33.2ms |     1 | `getComposer` | `Composer\Console\Application` |

###### `next` (`FilterIterator`)

|     % |  Time | Calls | Callee        | Location                                                           |
| ----: | ----: | ----: | ------------- | ------------------------------------------------------------------ |
| 90.7% | 9.1ms | 2,179 | `next`        | `FilterIterator`                                                   |
| 24.3% | 2.4ms |   831 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| 13.2% | 1.3ms |   146 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  8.6% | 0.9ms |   685 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  6.4% | 0.6ms |   685 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |

###### `getChildren` (`RecursiveDirectoryIterator`)

|     % |  Time | Calls | Callee        | Location                                                       |
| ----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 95.5% | 1.1ms |   149 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `preg_replace_callback` (`<unknown>`)

|    % |   Time | Calls | Callee               | Location          |
| ---: | -----: | ----: | -------------------- | ----------------- |
| 7.7% | 46.0µs |     3 | `Composer\{closure}` | `Composer\Config` |

## Allocated heap

### Hottest functions

#### Self size

Functions with the most bytes allocated within the function body, excluding callees.

|     % |     Size |   Calls |     Mean | Function               | Location                                                       |
| ----: | -------: | ------: | -------: | ---------------------- | -------------------------------------------------------------- |
| 87.5% | 1.04 GiB |     654 | 1.62 MiB | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  3.4% | 40.7 MiB |     225 |  185 KiB | `{closure}`            | `Composer\Autoload`                                            |
|  3.0% |   36 MiB | 116,194 |    325 B | `preg_match`           | `<unknown>`                                                    |
|  1.9% | 23.4 MiB |     654 | 36.7 KiB | `php_strip_whitespace` | `<unknown>`                                                    |
|  1.8% | 22.2 MiB |       1 | 22.2 MiB | `dump`                 | `Composer\Autoload\AutoloadGenerator`                          |
|  0.3% | 3.62 MiB |     837 | 4.42 KiB | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  0.3% | 3.38 MiB | 110,607 |     32 B | `matchStrictGroups`    | `Composer\Pcre\Preg`                                           |
|  0.2% | 2.79 MiB |   1,319 | 2.17 KiB | `preg_match_all`       | `<unknown>`                                                    |
|  0.2% | 2.21 MiB |   1,242 | 1.83 KiB | `var_export`           | `<unknown>`                                                    |
|  0.2% | 2.06 MiB |   2,485 |    870 B | `normalizePath`        | `Composer\Util\Filesystem`                                     |
|  0.2% | 1.88 MiB |   3,392 |    581 B | `explode`              | `<unknown>`                                                    |
|  0.1% | 1.68 MiB |       1 | 1.68 MiB | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                          |
|  0.1% | 1.41 MiB |      10 |  144 KiB | `{closure}`            | `<unknown>`                                                    |
|  0.1% | 1.11 MiB |  31,418 |     37 B | `substr`               | `<unknown>`                                                    |
|  0.1% |  987 KiB |   7,577 |    133 B | `strtr`                | `<unknown>`                                                    |
|  0.1% |  780 KiB |     654 | 1.19 KiB | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  0.1% |  669 KiB |      13 | 51.5 KiB | `file_get_contents`    | `<unknown>`                                                    |
|  0.1% |  639 KiB |     149 | 4.29 KiB | `getChildren`          | `RecursiveDirectoryIterator`                                   |
| <0.1% |  610 KiB |      30 | 20.3 KiB | `fread`                | `<unknown>`                                                    |
| <0.1% |  590 KiB |     654 |    923 B | `normalizePath`        | `Composer\ClassMapGenerator\ClassMapGenerator`                 |

##### Categories

Categories accounting for at least 1.0% of self size.

###### Ours

|     % |     Size |   Calls |     Mean | Function                | Location                                                       |
| ----: | -------: | ------: | -------: | ----------------------- | -------------------------------------------------------------- |
| 87.5% | 1.04 GiB |     654 | 1.62 MiB | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  3.4% | 40.7 MiB |     225 |  185 KiB | `{closure}`             | `Composer\Autoload`                                            |
|  1.8% | 22.2 MiB |       1 | 22.2 MiB | `dump`                  | `Composer\Autoload\AutoloadGenerator`                          |
|  0.3% | 3.62 MiB |     837 | 4.42 KiB | `current`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  0.3% | 3.38 MiB | 110,607 |     32 B | `matchStrictGroups`     | `Composer\Pcre\Preg`                                           |
|  0.2% | 2.06 MiB |   2,485 |    870 B | `normalizePath`         | `Composer\Util\Filesystem`                                     |
|  0.1% | 1.68 MiB |       1 | 1.68 MiB | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                          |
|  0.1% | 1.41 MiB |      10 |  144 KiB | `{closure}`             | `<unknown>`                                                    |
|  0.1% |  780 KiB |     654 | 1.19 KiB | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                     |
| <0.1% |  590 KiB |     654 |    923 B | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
| <0.1% |  502 KiB |     617 |    834 B | `findShortestPath`      | `Composer\Util\Filesystem`                                     |
| <0.1% |  222 KiB |       1 |  222 KiB | `loadClassLoader`       | `ComposerAutoloaderInitComposerPhar1718050272`                 |
| <0.1% |  199 KiB |     618 |    329 B | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`                          |
| <0.1% |  112 KiB |   4,135 |   27.7 B | `isMatch`               | `Composer\Pcre\Preg`                                           |
| <0.1% |  101 KiB |   3,191 |   32.3 B | `replaceCallback`       | `Composer\Pcre\Preg`                                           |
| <0.1% | 87.7 KiB |       1 | 87.7 KiB | `getLoader`             | `ComposerAutoloaderInitComposerPhar1718050272`                 |
| <0.1% | 87.6 KiB |       3 | 29.2 KiB | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
| <0.1% |   80 KiB |     619 |    132 B | `addClass`              | `Composer\ClassMapGenerator\ClassMap`                          |
| <0.1% | 79.9 KiB |     654 |    125 B | `add`                   | `Composer\ClassMapGenerator\FileList`                          |
| <0.1% | 74.6 KiB |     226 |    338 B | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                                |

###### Standard library

|     % |     Size |   Calls |     Mean | Function               | Location                     |
| ----: | -------: | ------: | -------: | ---------------------- | ---------------------------- |
|  3.0% |   36 MiB | 116,194 |    325 B | `preg_match`           | `<unknown>`                  |
|  1.9% | 23.4 MiB |     654 | 36.7 KiB | `php_strip_whitespace` | `<unknown>`                  |
|  0.2% | 2.79 MiB |   1,319 | 2.17 KiB | `preg_match_all`       | `<unknown>`                  |
|  0.2% | 2.21 MiB |   1,242 | 1.83 KiB | `var_export`           | `<unknown>`                  |
|  0.2% | 1.88 MiB |   3,392 |    581 B | `explode`              | `<unknown>`                  |
|  0.1% | 1.11 MiB |  31,418 |     37 B | `substr`               | `<unknown>`                  |
|  0.1% |  987 KiB |   7,577 |    133 B | `strtr`                | `<unknown>`                  |
|  0.1% |  669 KiB |      13 | 51.5 KiB | `file_get_contents`    | `<unknown>`                  |
|  0.1% |  639 KiB |     149 | 4.29 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
| <0.1% |  610 KiB |      30 | 20.3 KiB | `fread`                | `<unknown>`                  |
| <0.1% |  317 KiB |     655 |    496 B | `pathinfo`             | `<unknown>`                  |
| <0.1% |  317 KiB |   4,732 |   68.6 B | `dirname`              | `<unknown>`                  |
| <0.1% |  298 KiB |      45 | 6.62 KiB | `preg_replace`         | `<unknown>`                  |
| <0.1% |  262 KiB |       5 | 52.4 KiB | `json_decode`          | `<unknown>`                  |
| <0.1% |  230 KiB |   3,272 |     72 B | `implode`              | `<unknown>`                  |
| <0.1% |  161 KiB |      18 | 8.97 KiB | `stream_get_contents`  | `<unknown>`                  |
| <0.1% |  126 KiB |      15 | 8.39 KiB | `sprintf`              | `<unknown>`                  |
| <0.1% |  112 KiB |     675 |    169 B | `realpath`             | `<unknown>`                  |
| <0.1% | 83.6 KiB |     710 |    121 B | `ltrim`                | `<unknown>`                  |
| <0.1% | 73.9 KiB |   1,674 |   45.2 B | `getFilename`          | `DirectoryIterator`          |

#### Total size

Functions with the most bytes allocated within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % |     Size |   Calls |     Mean | Function              | Location                                       |
| -----: | -------: | ------: | -------: | --------------------- | ---------------------------------------------- |
| 100.0% | 1.18 GiB |       1 | 1.18 GiB | `main()`              | `<unknown>`                                    |
|  99.5% | 1.18 GiB |       1 | 1.18 GiB | `run`                 | `Composer\Console\Application`                 |
|  99.5% | 1.18 GiB |       1 | 1.18 GiB | `run`                 | `Symfony\Component\Console\Application`        |
|  99.5% | 1.18 GiB |       1 | 1.18 GiB | `doRun`               | `Composer\Console\Application`                 |
|  98.3% | 1.16 GiB |       1 | 1.16 GiB | `doRun`               | `Symfony\Component\Console\Application`        |
|  98.3% | 1.16 GiB |       1 | 1.16 GiB | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  98.3% | 1.16 GiB |       1 | 1.16 GiB | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  96.4% | 1.14 GiB |       1 | 1.14 GiB | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  96.4% | 1.14 GiB |       1 | 1.14 GiB | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  93.6% | 1.11 GiB |       3 |  378 MiB | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  93.0% |  1.1 GiB |     654 | 1.72 MiB | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  90.8% | 1.07 GiB |     654 | 1.68 MiB | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|   3.4% | 40.8 MiB |     226 |  185 KiB | `loadClass`           | `Composer\Autoload\ClassLoader`                |
|   3.4% | 40.7 MiB |     225 |  185 KiB | `{closure}`           | `Composer\Autoload`                            |
|   3.2% | 38.9 MiB | 110,607 |    369 B | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|   3.2% | 38.9 MiB | 110,607 |    369 B | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|   3.2% | 38.7 MiB | 107,467 |    377 B | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|   3.0% |   36 MiB | 116,194 |    325 B | `preg_match`          | `<unknown>`                                    |
|   3.0% |   36 MiB | 114,742 |    329 B | `match`               | `Composer\Pcre\Preg`                           |
|   3.0% |   36 MiB | 114,742 |    329 B | `pregMatch`           | `Composer\Pcre\Preg`                           |

##### Categories

Categories accounting for at least 1.0% of self size.

###### Ours

|      % |     Size |   Calls |     Mean | Function              | Location                                       |
| -----: | -------: | ------: | -------: | --------------------- | ---------------------------------------------- |
| 100.0% | 1.18 GiB |       1 | 1.18 GiB | `main()`              | `<unknown>`                                    |
|  99.5% | 1.18 GiB |       1 | 1.18 GiB | `run`                 | `Composer\Console\Application`                 |
|  99.5% | 1.18 GiB |       1 | 1.18 GiB | `run`                 | `Symfony\Component\Console\Application`        |
|  99.5% | 1.18 GiB |       1 | 1.18 GiB | `doRun`               | `Composer\Console\Application`                 |
|  98.3% | 1.16 GiB |       1 | 1.16 GiB | `doRun`               | `Symfony\Component\Console\Application`        |
|  98.3% | 1.16 GiB |       1 | 1.16 GiB | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  98.3% | 1.16 GiB |       1 | 1.16 GiB | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  96.4% | 1.14 GiB |       1 | 1.14 GiB | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  96.4% | 1.14 GiB |       1 | 1.14 GiB | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  93.6% | 1.11 GiB |       3 |  378 MiB | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  93.0% |  1.1 GiB |     654 | 1.72 MiB | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  90.8% | 1.07 GiB |     654 | 1.68 MiB | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|   3.4% | 40.8 MiB |     226 |  185 KiB | `loadClass`           | `Composer\Autoload\ClassLoader`                |
|   3.4% | 40.7 MiB |     225 |  185 KiB | `{closure}`           | `Composer\Autoload`                            |
|   3.2% | 38.9 MiB | 110,607 |    369 B | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|   3.2% | 38.9 MiB | 110,607 |    369 B | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|   3.2% | 38.7 MiB | 107,467 |    377 B | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|   3.0% |   36 MiB | 114,742 |    329 B | `match`               | `Composer\Pcre\Preg`                           |
|   3.0% |   36 MiB | 114,742 |    329 B | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   1.9% | 23.5 MiB |       1 | 23.5 MiB | `initialize`          | `Composer\Command\BaseCommand`                 |

###### Standard library

|     % |     Size |   Calls |     Mean | Function               | Location                     |
| ----: | -------: | ------: | -------: | ---------------------- | ---------------------------- |
|  3.0% |   36 MiB | 116,194 |    325 B | `preg_match`           | `<unknown>`                  |
|  1.9% | 23.4 MiB |     654 | 36.7 KiB | `php_strip_whitespace` | `<unknown>`                  |
|  0.4% | 4.55 MiB |   2,833 | 1.65 KiB | `next`                 | `FilterIterator`             |
|  0.2% | 2.79 MiB |   1,319 | 2.17 KiB | `preg_match_all`       | `<unknown>`                  |
|  0.2% | 2.21 MiB |   1,242 | 1.83 KiB | `var_export`           | `<unknown>`                  |
|  0.2% | 1.88 MiB |   3,392 |    581 B | `explode`              | `<unknown>`                  |
|  0.1% | 1.11 MiB |  31,418 |     37 B | `substr`               | `<unknown>`                  |
|  0.1% |  987 KiB |   7,577 |    133 B | `strtr`                | `<unknown>`                  |
|  0.1% |  791 KiB |     161 | 4.92 KiB | `rewind`               | `FilterIterator`             |
|  0.1% |  676 KiB |     149 | 4.54 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  0.1% |  669 KiB |      13 | 51.5 KiB | `file_get_contents`    | `<unknown>`                  |
| <0.1% |  610 KiB |      30 | 20.3 KiB | `fread`                | `<unknown>`                  |
| <0.1% |  317 KiB |     655 |    496 B | `pathinfo`             | `<unknown>`                  |
| <0.1% |  317 KiB |   4,732 |   68.6 B | `dirname`              | `<unknown>`                  |
| <0.1% |  298 KiB |      45 | 6.62 KiB | `preg_replace`         | `<unknown>`                  |
| <0.1% |  262 KiB |       5 | 52.4 KiB | `json_decode`          | `<unknown>`                  |
| <0.1% |  230 KiB |   3,272 |     72 B | `implode`              | `<unknown>`                  |
| <0.1% |  161 KiB |      18 | 8.97 KiB | `stream_get_contents`  | `<unknown>`                  |
| <0.1% |  126 KiB |      15 | 8.39 KiB | `sprintf`              | `<unknown>`                  |
| <0.1% |  112 KiB |     675 |    169 B | `realpath`             | `<unknown>`                  |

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
| 100.0% | 1.16 GiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |     Size | Calls | Caller  | Location                                |
| -----: | -------: | ----: | ------- | --------------------------------------- |
| 100.0% | 1.16 GiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % |     Size | Calls | Caller         | Location                                |
| -----: | -------: | ----: | -------------- | --------------------------------------- |
| 100.0% | 1.16 GiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |     Size | Calls | Caller | Location                                    |
| -----: | -------: | ----: | ------ | ------------------------------------------- |
| 100.0% | 1.14 GiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % |     Size | Calls | Caller    | Location                               |
| -----: | -------: | ----: | --------- | -------------------------------------- |
| 100.0% | 1.14 GiB |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % |     Size | Calls | Caller | Location                              |
| -----: | -------: | ----: | ------ | ------------------------------------- |
| 100.0% | 1.11 GiB |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % |    Size | Calls | Caller      | Location                                       |
| -----: | ------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 1.1 GiB |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % |     Size | Calls | Caller        | Location                                   |
| -----: | -------: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 1.07 GiB |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % |     Size | Calls | Caller                  | Location                       |
| ----: | -------: | ----: | ----------------------- | ------------------------------ |
| 23.8% |  9.7 MiB |    31 | `getDefaultCommands`    | `Composer\Console\Application` |
| 18.8% | 7.66 MiB |    62 | `{closure}`             | `Composer\Autoload`            |
|  8.1% | 3.31 MiB |    11 | `createComposer`        | `Composer\Factory`             |
|  6.7% | 2.73 MiB |    13 | `createDownloadManager` | `Composer\Factory`             |
|  6.4% | 2.63 MiB |     9 | `doRun`                 | `Composer\Console\Application` |

###### `{closure}` (`Composer\Autoload`)

|      % |     Size | Calls | Caller      | Location                        |
| -----: | -------: | ----: | ----------- | ------------------------------- |
| 100.0% | 40.7 MiB |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |     Size |   Calls | Caller            | Location                                       |
| ----: | -------: | ------: | ----------------- | ---------------------------------------------- |
| 99.3% | 38.7 MiB | 107,467 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  0.5% |  214 KiB |   2,485 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.1% | 56.3 KiB |     654 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |    1 KiB |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % |     Size |   Calls | Caller                | Location             |
| -----: | -------: | ------: | --------------------- | -------------------- |
| 100.0% | 38.9 MiB | 110,607 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |     Size |   Calls | Caller        | Location                                    |
| ----: | -------: | ------: | ------------- | ------------------------------------------- |
| 99.9% | 38.6 MiB | 107,437 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% | 20.5 KiB |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `preg_match` (`<unknown>`)

|     % |     Size |   Calls | Caller           | Location                                                       |
| ----: | -------: | ------: | ---------------- | -------------------------------------------------------------- |
| 99.9% |   36 MiB | 114,742 | `pregMatch`      | `Composer\Pcre\Preg`                                           |
|  0.1% | 33.2 KiB |      40 | `parse`          | `JsonSchema\Uri\UriResolver`                                   |
| <0.1% | 2.99 KiB |      12 | `isRegex`        | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| <0.1% | 1.07 KiB |       4 | `normalize`      | `Composer\Semver\VersionParser`                                |
| <0.1% |    999 B |       2 | `parseStability` | `Composer\Semver\VersionParser`                                |

###### `match` (`Composer\Pcre\Preg`)

|     % |     Size |   Calls | Caller              | Location             |
| ----: | -------: | ------: | ------------------- | -------------------- |
| 98.8% | 35.6 MiB | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  1.2% |  446 KiB |   4,135 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % |   Size |   Calls | Caller  | Location             |
| -----: | -----: | ------: | ------- | -------------------- |
| 100.0% | 36 MiB | 114,742 | `match` | `Composer\Pcre\Preg` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % |     Size | Calls | Caller | Location                                    |
| -----: | -------: | ----: | ------ | ------------------------------------------- |
| 100.0% | 23.5 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `php_strip_whitespace` (`<unknown>`)

|      % |     Size | Calls | Caller        | Location                                   |
| -----: | -------: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 23.4 MiB |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `next` (`FilterIterator`)

|      % |     Size | Calls | Caller      | Location                                       |
| -----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 4.55 MiB |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 100.0% | 4.55 MiB | 2,179 | `next`      | `FilterIterator`                               |

###### `preg_match_all` (`<unknown>`)

|     % |     Size | Calls | Caller                  | Location                                              |
| ----: | -------: | ----: | ----------------------- | ----------------------------------------------------- |
| 99.2% | 2.77 MiB | 1,308 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  0.8% | 22.1 KiB |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
| <0.1% |    517 B |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `var_export` (`<unknown>`)

|     % |     Size | Calls | Caller                 | Location                              |
| ----: | -------: | ----: | ---------------------- | ------------------------------------- |
| 66.1% | 1.46 MiB |     5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |
| 18.4% |  417 KiB |   618 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
| 15.5% |  351 KiB |   618 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
| <0.1% |    532 B |     1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `explode` (`<unknown>`)

|     % |     Size | Calls | Caller                | Location                                          |
| ----: | -------: | ----: | --------------------- | ------------------------------------------------- |
| 72.7% | 1.37 MiB | 2,485 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 22.1% |  425 KiB |   654 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  3.7% |   72 KiB |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.7% | 12.8 KiB |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.5% | 10.2 KiB |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `substr` (`<unknown>`)

|     % |     Size |  Calls | Caller                  | Location                                       |
| ----: | -------: | -----: | ----------------------- | ---------------------------------------------- |
| 72.5% |  824 KiB | 25,610 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| 12.2% |  138 KiB |  1,868 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  6.6% | 75.5 KiB |  1,234 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  5.3% | 60.2 KiB |    654 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.9% | 32.7 KiB |    668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |

###### `strtr` (`<unknown>`)

|     % |     Size | Calls | Caller                  | Location                                              |
| ----: | -------: | ----: | ----------------------- | ----------------------------------------------------- |
| 98.1% |  969 KiB |     1 | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                 |
|  1.5% | 14.4 KiB |   227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                       |
|  0.1% | 1.03 KiB |    22 | `get`                   | `Composer\Config`                                     |
|  0.1% |    896 B |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.1% |    784 B |    45 | `decodePath`            | `JsonSchema\Entity\JsonPointer`                       |

###### `rewind` (`FilterIterator`)

|     % |    Size | Calls | Caller      | Location                                       |
| ----: | ------: | ----: | ----------- | ---------------------------------------------- |
| 86.2% | 682 KiB |   146 | `next`      | `FilterIterator`                               |
| 13.8% | 109 KiB |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 13.6% | 108 KiB |    12 | `rewind`    | `FilterIterator`                               |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % |    Size | Calls | Caller        | Location                                                       |
| -----: | ------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 676 KiB |   149 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `file_get_contents` (`<unknown>`)

|     % |     Size | Calls | Caller           | Location                                    |
| ----: | -------: | ----: | ---------------- | ------------------------------------------- |
| 68.0% |  455 KiB |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`                |
| 18.1% |  121 KiB |     1 | `retrieve`       | `JsonSchema\Uri\Retrievers\FileGetContents` |
|  2.6% | 17.3 KiB |     1 | `createComposer` | `Composer\Factory`                          |
|  2.6% | 17.3 KiB |     1 | `doRun`          | `Composer\Console\Application`              |
|  2.6% | 17.3 KiB |     1 | `read`           | `Composer\Json\JsonFile`                    |

###### `fread` (`<unknown>`)

|      % |    Size | Calls | Caller         | Location                                    |
| -----: | ------: | ----: | -------------- | ------------------------------------------- |
| 100.0% | 610 KiB |    30 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `pathinfo` (`<unknown>`)

|     % |    Size | Calls | Caller        | Location                                       |
| ----: | ------: | ----: | ------------- | ---------------------------------------------- |
| 99.8% | 317 KiB |   654 | `scanPaths`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |   616 B |     1 | `getLockFile` | `Composer\Factory`                             |

###### `dirname` (`<unknown>`)

|     % |    Size | Calls | Caller                      | Location                                       |
| ----: | ------: | ----: | --------------------------- | ---------------------------------------------- |
| 99.4% | 315 KiB | 4,709 | `findShortestPath`          | `Composer\Util\Filesystem`                     |
|  0.3% |   984 B |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                   |
|  0.1% |   440 B |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |   192 B |     1 | `getLoader`                 | `ComposerAutoloaderInitComposerPhar1718050272` |
|  0.1% |   184 B |     1 | `findShortestPathCode`      | `Composer\Util\Filesystem`                     |

###### `preg_replace` (`<unknown>`)

|     % |     Size | Calls | Caller           | Location                        |
| ----: | -------: | ----: | ---------------- | ------------------------------- |
| 99.3% |  296 KiB |     4 | `replace`        | `Composer\Pcre\Preg`            |
|  0.4% | 1.33 KiB |    36 | `normalizePath`  | `JsonSchema\Uri\UriResolver`    |
|  0.1% |    253 B |     2 | `translate`      | `JsonSchema\Uri\UriRetriever`   |
|  0.1% |    210 B |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`    |
|  0.1% |    165 B |     2 | `parseStability` | `Composer\Semver\VersionParser` |

###### `json_decode` (`<unknown>`)

|     % |     Size | Calls | Caller           | Location                       |
| ----: | -------: | ----: | ---------------- | ------------------------------ |
| 97.4% |  255 KiB |     1 | `loadSchema`     | `JsonSchema\Uri\UriRetriever`  |
|  1.3% | 3.31 KiB |     2 | `parseJson`      | `Composer\Json\JsonFile`       |
|  0.7% |  1.8 KiB |     1 | `validateSchema` | `Composer\Json\JsonFile`       |
|  0.7% | 1.72 KiB |     1 | `doRun`          | `Composer\Console\Application` |

###### `implode` (`<unknown>`)

|     % |     Size | Calls | Caller                    | Location                                       |
| ----: | -------: | ----: | ------------------------- | ---------------------------------------------- |
| 71.9% |  165 KiB | 2,485 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 26.2% | 60.2 KiB |   654 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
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
| 98.0% | 109 KiB |   657 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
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
|  0.2% | 2.24 MiB |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.1% | 1.81 MiB |     1 | `includeIfExists` | `<unknown>`                               |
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
| 98.8% | 1.16 GiB |     1 | `doRun`             | `Symfony\Component\Console\Application` |
|  1.0% |   12 MiB |     2 | `find`              | `Symfony\Component\Console\Application` |
|  0.2% | 2.63 MiB |     9 | `loadClass`         | `Composer\Autoload\ClassLoader`         |
| <0.1% | 19.9 KiB |     2 | `call`              | `Composer\Util\Silencer`                |
| <0.1% | 17.3 KiB |     1 | `file_get_contents` | `<unknown>`                             |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % |     Size | Calls | Callee           | Location                                |
| -----: | -------: | ----: | ---------------- | --------------------------------------- |
| 100.0% | 1.16 GiB |     1 | `doRunCommand`   | `Symfony\Component\Console\Application` |
|  <0.1% | 84.7 KiB |     1 | `bind`           | `Symfony\Component\Console\Input\Input` |
|  <0.1% | 15.8 KiB |     1 | `getDefinition`  | `Symfony\Component\Console\Application` |
|  <0.1% |    128 B |     1 | `find`           | `Symfony\Component\Console\Application` |
|  <0.1% |    128 B |     1 | `getCommandName` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |     Size | Calls | Callee         | Location                                     |
| -----: | -------: | ----: | -------------- | -------------------------------------------- |
| 100.0% | 1.16 GiB |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |    816 B |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|  <0.1% |    128 B |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % |     Size | Calls | Callee                       | Location                                    |
| ----: | -------: | ----: | ---------------------------- | ------------------------------------------- |
| 98.0% | 1.14 GiB |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  2.0% | 23.5 MiB |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% | 11.3 KiB |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% | 2.04 KiB |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |
| <0.1% | 2.02 KiB |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |     Size | Calls | Callee                         | Location                                   |
| -----: | -------: | ----: | ------------------------------ | ------------------------------------------ |
| 100.0% | 1.14 GiB |     1 | `dump`                         | `Composer\Autoload\AutoloadGenerator`      |
|  <0.1% | 52.6 KiB |     1 | `loadClass`                    | `Composer\Autoload\ClassLoader`            |
|  <0.1% | 21.8 KiB |     2 | `write`                        | `Composer\IO\ConsoleIO`                    |
|  <0.1% | 5.81 KiB |     1 | `dispatch`                     | `Composer\EventDispatcher\EventDispatcher` |
|  <0.1% |    680 B |     1 | `getPlatformRequirementFilter` | `Composer\Command\BaseCommand`             |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % |     Size | Calls | Callee          | Location                                       |
| ----: | -------: | ----: | --------------- | ---------------------------------------------- |
| 97.1% | 1.11 GiB |     3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.5% | 5.75 MiB |   618 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator`          |
|  0.4% | 4.59 MiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
| <0.1% |  351 KiB |   618 | `var_export`    | `<unknown>`                                    |
| <0.1% |  251 KiB |     1 | `loadClass`     | `Composer\Autoload\ClassLoader`                |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % |     Size | Calls | Callee          | Location                                       |
| ----: | -------: | ----: | --------------- | ---------------------------------------------- |
| 99.4% |  1.1 GiB |   654 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.4% | 4.55 MiB |   654 | `next`          | `FilterIterator`                               |
|  0.1% | 1.18 MiB |   654 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |  440 KiB |     2 | `loadClass`     | `Composer\Autoload\ClassLoader`                |
| <0.1% |  326 KiB |     3 | `getIterator`   | `Symfony\Component\Finder\Finder`              |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % |     Size | Calls | Callee                 | Location                                    |
| ----: | -------: | ----: | ---------------------- | ------------------------------------------- |
| 97.6% | 1.07 GiB |   654 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  2.1% | 23.4 MiB |   654 | `php_strip_whitespace` | `<unknown>`                                 |
|  0.2% | 2.28 MiB |   654 | `matchAll`             | `Composer\Pcre\Preg`                        |
| <0.1% |  523 KiB |   654 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
| <0.1% |  127 KiB |   654 | `getExtraTypes`        | `Composer\ClassMapGenerator\PhpFileParser`  |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |     Size |   Calls | Callee        | Location                                    |
| ----: | -------: | ------: | ------------- | ------------------------------------------- |
|  3.5% | 38.6 MiB | 107,437 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |  824 KiB |  25,610 | `substr`      | `<unknown>`                                 |
| <0.1% |  247 KiB |     599 | `isMatch`     | `Composer\Pcre\Preg`                        |
| <0.1% | 25.3 KiB |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |
| <0.1% |    256 B |  23,541 | `skipString`  | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % |     Size | Calls | Callee      | Location                        |
| ----: | -------: | ----: | ----------- | ------------------------------- |
| 99.8% | 40.7 MiB |   225 | `{closure}` | `Composer\Autoload`             |
|  0.3% |  124 KiB |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

|     % |     Size | Calls | Callee      | Location                        |
| ----: | -------: | ----: | ----------- | ------------------------------- |
| 18.8% | 7.66 MiB |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|      % |     Size |   Calls | Callee              | Location             |
| -----: | -------: | ------: | ------------------- | -------------------- |
| 100.0% | 38.9 MiB | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % |     Size |   Calls | Callee                  | Location             |
| ----: | -------: | ------: | ----------------------- | -------------------- |
| 91.3% | 35.6 MiB | 110,607 | `match`                 | `Composer\Pcre\Preg` |
| <0.1% |    128 B | 110,607 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % |     Size |   Calls | Callee                | Location             |
| -----: | -------: | ------: | --------------------- | -------------------- |
| 100.0% | 38.7 MiB | 107,467 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|      % |   Size |   Calls | Callee               | Location             |
| -----: | -----: | ------: | -------------------- | -------------------- |
| 100.0% | 36 MiB | 114,742 | `pregMatch`          | `Composer\Pcre\Preg` |
|  <0.1% |  128 B | 114,742 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % |   Size |   Calls | Callee       | Location    |
| -----: | -----: | ------: | ------------ | ----------- |
| 100.0% | 36 MiB | 114,742 | `preg_match` | `<unknown>` |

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
| 100.0% | 4.55 MiB | 2,179 | `next`        | `FilterIterator`                                                   |
|  66.5% | 3.03 MiB |   685 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  15.3% |  713 KiB |   146 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  14.6% |  682 KiB |   146 | `rewind`      | `FilterIterator`                                                   |
|   1.2% | 54.4 KiB |   685 | `key`         | `FilesystemIterator`                                               |

###### `rewind` (`FilterIterator`)

|     % |     Size | Calls | Callee        | Location                                                           |
| ----: | -------: | ----: | ------------- | ------------------------------------------------------------------ |
| 95.0% |  752 KiB |   152 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 13.6% |  108 KiB |    12 | `rewind`      | `FilterIterator`                                                   |
|  1.9% | 14.7 KiB |     3 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  1.6% | 12.6 KiB |   152 | `key`         | `FilesystemIterator`                                               |
|  0.9% | 6.89 KiB |   152 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `getChildren` (`RecursiveDirectoryIterator`)

|    % |     Size | Calls | Callee        | Location                                                       |
| ---: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 5.5% | 37.4 KiB |   149 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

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
| 24.4% |     272,146 | 116,194 |   2.342 | `preg_match`           | `<unknown>`                                                    |
| 20.0% |     222,452 |     654 | 340.141 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
| 16.0% |     178,767 |     654 | 273.344 | `php_strip_whitespace` | `<unknown>`                                                    |
| 14.0% |     156,239 |     225 | 694.396 | `{closure}`            | `Composer\Autoload`                                            |
|  9.9% |     110,608 | 110,607 |       1 | `matchStrictGroups`    | `Composer\Pcre\Preg`                                           |
|  2.7% |      30,139 |  31,418 |   0.959 | `substr`               | `<unknown>`                                                    |
|  2.1% |      23,085 |   3,392 |   6.806 | `explode`              | `<unknown>`                                                    |
|  1.9% |      20,716 |   1,319 |  15.706 | `preg_match_all`       | `<unknown>`                                                    |
|  1.1% |      11,910 |   2,485 |   4.793 | `normalizePath`        | `Composer\Util\Filesystem`                                     |
|  0.8% |       9,419 |     617 |  15.266 | `findShortestPath`     | `Composer\Util\Filesystem`                                     |
|  0.8% |       9,316 |   1,242 |   7.501 | `var_export`           | `<unknown>`                                                    |
|  0.6% |       6,388 |     654 |   9.768 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  0.4% |       4,738 |   4,732 |   1.001 | `dirname`              | `<unknown>`                                                    |
|  0.4% |       4,405 |      10 |   440.5 | `{closure}`            | `<unknown>`                                                    |
|  0.4% |       4,128 |     837 |   4.932 | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  0.3% |       3,546 |   4,135 |   0.858 | `isMatch`              | `Composer\Pcre\Preg`                                           |
|  0.3% |       3,480 |       1 |   3,480 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                          |
|  0.3% |       3,316 |     654 |    5.07 | `normalizePath`        | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.3% |       3,277 |     655 |   5.003 | `pathinfo`             | `<unknown>`                                                    |
|  0.3% |       3,198 |   3,191 |   1.002 | `replaceCallback`      | `Composer\Pcre\Preg`                                           |

##### Categories

Categories accounting for at least 1.0% of self allocations.

###### Standard library

|     % | Allocations |   Calls |    Mean | Function               | Location                     |
| ----: | ----------: | ------: | ------: | ---------------------- | ---------------------------- |
| 24.4% |     272,146 | 116,194 |   2.342 | `preg_match`           | `<unknown>`                  |
| 16.0% |     178,767 |     654 | 273.344 | `php_strip_whitespace` | `<unknown>`                  |
|  2.7% |      30,139 |  31,418 |   0.959 | `substr`               | `<unknown>`                  |
|  2.1% |      23,085 |   3,392 |   6.806 | `explode`              | `<unknown>`                  |
|  1.9% |      20,716 |   1,319 |  15.706 | `preg_match_all`       | `<unknown>`                  |
|  0.8% |       9,316 |   1,242 |   7.501 | `var_export`           | `<unknown>`                  |
|  0.4% |       4,738 |   4,732 |   1.001 | `dirname`              | `<unknown>`                  |
|  0.3% |       3,277 |     655 |   5.003 | `pathinfo`             | `<unknown>`                  |
|  0.2% |       2,778 |       5 |   555.6 | `json_decode`          | `<unknown>`                  |
|  0.2% |       2,567 |   3,272 |   0.785 | `implode`              | `<unknown>`                  |
|  0.2% |       2,032 |     675 |    3.01 | `realpath`             | `<unknown>`                  |
|  0.2% |       1,676 |   1,674 |   1.001 | `getFilename`          | `DirectoryIterator`          |
|  0.1% |         840 |     837 |   1.004 | `key`                  | `FilesystemIterator`         |
|  0.1% |         838 |     837 |   1.001 | `__construct`          | `SplFileInfo`                |
|  0.1% |         689 |     688 |   1.001 | `getFilename`          | `SplFileInfo`                |
|  0.1% |         618 |     621 |   0.995 | `str_replace`          | `<unknown>`                  |
| <0.1% |         369 |   7,577 |   0.049 | `strtr`                | `<unknown>`                  |
| <0.1% |         361 |      36 |  10.028 | `proc_get_status`      | `<unknown>`                  |
| <0.1% |         305 |     152 |   2.007 | `__construct`          | `RecursiveDirectoryIterator` |
| <0.1% |         299 |     149 |   2.007 | `getChildren`          | `RecursiveDirectoryIterator` |

###### Ours

|     % | Allocations |   Calls |    Mean | Function                | Location                                                       |
| ----: | ----------: | ------: | ------: | ----------------------- | -------------------------------------------------------------- |
| 20.0% |     222,452 |     654 | 340.141 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
| 14.0% |     156,239 |     225 | 694.396 | `{closure}`             | `Composer\Autoload`                                            |
|  9.9% |     110,608 | 110,607 |       1 | `matchStrictGroups`     | `Composer\Pcre\Preg`                                           |
|  1.1% |      11,910 |   2,485 |   4.793 | `normalizePath`         | `Composer\Util\Filesystem`                                     |
|  0.8% |       9,419 |     617 |  15.266 | `findShortestPath`      | `Composer\Util\Filesystem`                                     |
|  0.6% |       6,388 |     654 |   9.768 | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  0.4% |       4,405 |      10 |   440.5 | `{closure}`             | `<unknown>`                                                    |
|  0.4% |       4,128 |     837 |   4.932 | `current`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  0.3% |       3,546 |   4,135 |   0.858 | `isMatch`               | `Composer\Pcre\Preg`                                           |
|  0.3% |       3,480 |       1 |   3,480 | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                          |
|  0.3% |       3,316 |     654 |    5.07 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.3% |       3,198 |   3,191 |   1.002 | `replaceCallback`       | `Composer\Pcre\Preg`                                           |
|  0.3% |       3,135 |       1 |   3,135 | `dump`                  | `Composer\Autoload\AutoloadGenerator`                          |
|  0.2% |       2,472 |     618 |       4 | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`                          |
|  0.1% |       1,325 |       3 | 441.667 | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.1% |       1,136 |     226 |   5.027 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                                |
|  0.1% |       1,087 |   1,056 |   1.029 | `expandRefs`            | `JsonSchema\SchemaStorage`                                     |
|  0.1% |         916 |       1 |     916 | `loadClassLoader`       | `ComposerAutoloaderInitComposerPhar1718050272`                 |
|  0.1% |         655 |     654 |   1.002 | `matchAllStrictGroups`  | `Composer\Pcre\Preg`                                           |
| <0.1% |         484 |       1 |     484 | `getLoader`             | `ComposerAutoloaderInitComposerPhar1718050272`                 |

#### Total allocations

Functions with the most allocations recorded within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % | Allocations |   Calls |      Mean | Function               | Location                                       |
| -----: | ----------: | ------: | --------: | ---------------------- | ---------------------------------------------- |
| 100.0% |   1,114,992 |       1 | 1,114,992 | `main()`               | `<unknown>`                                    |
|  98.1% |   1,093,542 |       1 | 1,093,542 | `run`                  | `Composer\Console\Application`                 |
|  98.1% |   1,093,539 |       1 | 1,093,539 | `run`                  | `Symfony\Component\Console\Application`        |
|  98.1% |   1,093,438 |       1 | 1,093,438 | `doRun`                | `Composer\Console\Application`                 |
|  92.8% |   1,035,252 |       1 | 1,035,252 | `doRun`                | `Symfony\Component\Console\Application`        |
|  92.8% |   1,035,002 |       1 | 1,035,002 | `doRunCommand`         | `Symfony\Component\Console\Application`        |
|  92.8% |   1,034,993 |       1 | 1,034,993 | `run`                  | `Symfony\Component\Console\Command\Command`    |
|  84.6% |     943,134 |       1 |   943,134 | `execute`              | `Composer\Command\DumpAutoloadCommand`         |
|  84.6% |     942,790 |       1 |   942,790 | `dump`                 | `Composer\Autoload\AutoloadGenerator`          |
|  77.1% |     859,656 |       3 |   286,552 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  74.3% |     828,326 |     654 | 1,266.554 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`     |
|  55.7% |     620,749 |     654 |   949.157 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  33.8% |     377,060 | 110,607 |     3.409 | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                           |
|  33.8% |     377,056 | 110,607 |     3.409 | `matchStrictGroups`    | `Composer\Pcre\Preg`                           |
|  33.3% |     370,799 | 107,467 |      3.45 | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  24.4% |     272,146 | 116,194 |     2.342 | `preg_match`           | `<unknown>`                                    |
|  24.4% |     271,816 | 114,742 |     2.369 | `match`                | `Composer\Pcre\Preg`                           |
|  24.4% |     271,813 | 114,742 |     2.369 | `pregMatch`            | `Composer\Pcre\Preg`                           |
|  16.0% |     178,767 |     654 |   273.344 | `php_strip_whitespace` | `<unknown>`                                    |
|  14.2% |     158,360 |     226 |   700.708 | `loadClass`            | `Composer\Autoload\ClassLoader`                |

##### Categories

Categories accounting for at least 1.0% of self allocations.

###### Standard library

|     % | Allocations |   Calls |    Mean | Function               | Location                     |
| ----: | ----------: | ------: | ------: | ---------------------- | ---------------------------- |
| 24.4% |     272,146 | 116,194 |   2.342 | `preg_match`           | `<unknown>`                  |
| 16.0% |     178,767 |     654 | 273.344 | `php_strip_whitespace` | `<unknown>`                  |
|  2.7% |      30,139 |  31,418 |   0.959 | `substr`               | `<unknown>`                  |
|  2.1% |      23,085 |   3,392 |   6.806 | `explode`              | `<unknown>`                  |
|  1.9% |      20,716 |   1,319 |  15.706 | `preg_match_all`       | `<unknown>`                  |
|  0.8% |       9,316 |   1,242 |   7.501 | `var_export`           | `<unknown>`                  |
|  0.8% |       9,312 |   2,833 |   3.287 | `next`                 | `FilterIterator`             |
|  0.4% |       4,738 |   4,732 |   1.001 | `dirname`              | `<unknown>`                  |
|  0.3% |       3,277 |     655 |   5.003 | `pathinfo`             | `<unknown>`                  |
|  0.2% |       2,778 |       5 |   555.6 | `json_decode`          | `<unknown>`                  |
|  0.2% |       2,567 |   3,272 |   0.785 | `implode`              | `<unknown>`                  |
|  0.2% |       2,032 |     675 |    3.01 | `realpath`             | `<unknown>`                  |
|  0.2% |       1,676 |   1,674 |   1.001 | `getFilename`          | `DirectoryIterator`          |
|  0.1% |       1,598 |     161 |   9.925 | `rewind`               | `FilterIterator`             |
|  0.1% |         840 |     837 |   1.004 | `key`                  | `FilesystemIterator`         |
|  0.1% |         838 |     837 |   1.001 | `__construct`          | `SplFileInfo`                |
|  0.1% |         689 |     688 |   1.001 | `getFilename`          | `SplFileInfo`                |
|  0.1% |         618 |     621 |   0.995 | `str_replace`          | `<unknown>`                  |
|  0.1% |         598 |     149 |   4.013 | `getChildren`          | `RecursiveDirectoryIterator` |
| <0.1% |         369 |   7,577 |   0.049 | `strtr`                | `<unknown>`                  |

###### Ours

|      % | Allocations |   Calls |      Mean | Function              | Location                                       |
| -----: | ----------: | ------: | --------: | --------------------- | ---------------------------------------------- |
| 100.0% |   1,114,992 |       1 | 1,114,992 | `main()`              | `<unknown>`                                    |
|  98.1% |   1,093,542 |       1 | 1,093,542 | `run`                 | `Composer\Console\Application`                 |
|  98.1% |   1,093,539 |       1 | 1,093,539 | `run`                 | `Symfony\Component\Console\Application`        |
|  98.1% |   1,093,438 |       1 | 1,093,438 | `doRun`               | `Composer\Console\Application`                 |
|  92.8% |   1,035,252 |       1 | 1,035,252 | `doRun`               | `Symfony\Component\Console\Application`        |
|  92.8% |   1,035,002 |       1 | 1,035,002 | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  92.8% |   1,034,993 |       1 | 1,034,993 | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  84.6% |     943,134 |       1 |   943,134 | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  84.6% |     942,790 |       1 |   942,790 | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  77.1% |     859,656 |       3 |   286,552 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  74.3% |     828,326 |     654 | 1,266.554 | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  55.7% |     620,749 |     654 |   949.157 | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  33.8% |     377,060 | 110,607 |     3.409 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  33.8% |     377,056 | 110,607 |     3.409 | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  33.3% |     370,799 | 107,467 |      3.45 | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  24.4% |     271,816 | 114,742 |     2.369 | `match`               | `Composer\Pcre\Preg`                           |
|  24.4% |     271,813 | 114,742 |     2.369 | `pregMatch`           | `Composer\Pcre\Preg`                           |
|  14.2% |     158,360 |     226 |   700.708 | `loadClass`           | `Composer\Autoload\ClassLoader`                |
|  14.1% |     156,818 |     225 |   696.969 | `{closure}`           | `Composer\Autoload`                            |
|   8.2% |      91,764 |       1 |    91,764 | `initialize`          | `Composer\Command\BaseCommand`                 |

##### Callers

Callers with the largest contribution to each function's total allocations. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % | Allocations | Calls | Caller   | Location    |
| -----: | ----------: | ----: | -------- | ----------- |
| 100.0% |   1,093,542 |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Allocations | Calls | Caller | Location                       |
| -----: | ----------: | ----: | ------ | ------------------------------ |
| 100.0% |   1,093,539 |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % | Allocations | Calls | Caller | Location                                |
| -----: | ----------: | ----: | ------ | --------------------------------------- |
| 100.0% |   1,093,438 |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Allocations | Calls | Caller  | Location                       |
| -----: | ----------: | ----: | ------- | ------------------------------ |
| 100.0% |   1,035,252 |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Allocations | Calls | Caller  | Location                                |
| -----: | ----------: | ----: | ------- | --------------------------------------- |
| 100.0% |   1,035,002 |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Allocations | Calls | Caller         | Location                                |
| -----: | ----------: | ----: | -------------- | --------------------------------------- |
| 100.0% |   1,034,993 |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Allocations | Calls | Caller | Location                                    |
| -----: | ----------: | ----: | ------ | ------------------------------------------- |
| 100.0% |     943,134 |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | Allocations | Calls | Caller    | Location                               |
| -----: | ----------: | ----: | --------- | -------------------------------------- |
| 100.0% |     942,790 |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | Allocations | Calls | Caller | Location                              |
| -----: | ----------: | ----: | ------ | ------------------------------------- |
| 100.0% |     859,656 |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | Allocations | Calls | Caller      | Location                                       |
| -----: | ----------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |     828,326 |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Allocations | Calls | Caller        | Location                                   |
| -----: | ----------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |     620,749 |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Allocations |   Calls | Caller            | Location                                       |
| ----: | ----------: | ------: | ----------------- | ---------------------------------------------- |
| 98.3% |     370,767 | 107,467 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  1.3% |       4,973 |   2,485 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.3% |       1,309 |     654 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |          11 |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Allocations |   Calls | Caller                | Location             |
| -----: | ----------: | ------: | --------------------- | -------------------- |
| 100.0% |     377,056 | 110,607 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | Allocations |   Calls | Caller        | Location                                    |
| ----: | ----------: | ------: | ------------- | ------------------------------------------- |
| 99.9% |     370,605 | 107,437 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |         194 |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `preg_match` (`<unknown>`)

|     % | Allocations |   Calls | Caller           | Location                                                       |
| ----: | ----------: | ------: | ---------------- | -------------------------------------------------------------- |
| 99.9% |     271,812 | 114,742 | `pregMatch`      | `Composer\Pcre\Preg`                                           |
|  0.1% |         265 |      40 | `parse`          | `JsonSchema\Uri\UriResolver`                                   |
| <0.1% |          29 |      12 | `isRegex`        | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| <0.1% |          17 |       4 | `normalize`      | `Composer\Semver\VersionParser`                                |
| <0.1% |           7 |       2 | `parseStability` | `Composer\Semver\VersionParser`                                |

###### `match` (`Composer\Pcre\Preg`)

|     % | Allocations |   Calls | Caller              | Location             |
| ----: | ----------: | ------: | ------------------- | -------------------- |
| 98.0% |     266,447 | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  2.0% |       5,369 |   4,135 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Allocations |   Calls | Caller  | Location             |
| -----: | ----------: | ------: | ------- | -------------------- |
| 100.0% |     271,813 | 114,742 | `match` | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Allocations | Calls | Caller        | Location                                   |
| -----: | ----------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |     178,767 |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Allocations | Calls | Caller                  | Location                       |
| ----: | ----------: | ----: | ----------------------- | ------------------------------ |
| 23.3% |      36,905 |    31 | `getDefaultCommands`    | `Composer\Console\Application` |
| 17.3% |      27,357 |    62 | `{closure}`             | `Composer\Autoload`            |
|  9.0% |      14,300 |    11 | `createComposer`        | `Composer\Factory`             |
|  7.6% |      12,094 |    13 | `createDownloadManager` | `Composer\Factory`             |
|  7.3% |      11,566 |     9 | `doRun`                 | `Composer\Console\Application` |

###### `{closure}` (`Composer\Autoload`)

|      % | Allocations | Calls | Caller      | Location                        |
| -----: | ----------: | ----: | ----------- | ------------------------------- |
| 100.0% |     156,818 |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % | Allocations | Calls | Caller | Location                                    |
| -----: | ----------: | ----: | ------ | ------------------------------------------- |
| 100.0% |      91,764 |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `substr` (`<unknown>`)

|     % | Allocations |  Calls | Caller                  | Location                                       |
| ----: | ----------: | -----: | ----------------------- | ---------------------------------------------- |
| 85.0% |      25,611 | 25,610 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  6.2% |       1,869 |  1,868 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  4.1% |       1,235 |  1,234 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  2.2% |         669 |    668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |
|  2.2% |         655 |    654 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `explode` (`<unknown>`)

|     % | Allocations | Calls | Caller                | Location                                          |
| ----: | ----------: | ----: | --------------------- | ------------------------------------------------- |
| 72.6% |      16,762 | 2,485 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 24.6% |       5,675 |   654 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  1.8% |         409 |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.4% |          96 |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.4% |          91 |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `preg_match_all` (`<unknown>`)

|     % | Allocations | Calls | Caller                  | Location                                              |
| ----: | ----------: | ----: | ----------------------- | ----------------------------------------------------- |
| 99.2% |      20,557 | 1,308 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  0.7% |         150 |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
| <0.1% |           9 |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `var_export` (`<unknown>`)

|     % | Allocations | Calls | Caller                 | Location                              |
| ----: | ----------: | ----: | ---------------------- | ------------------------------------- |
| 46.9% |       4,365 |     5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |
| 26.5% |       2,473 |   618 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
| 26.5% |       2,473 |   618 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
|  0.1% |           5 |     1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `next` (`FilterIterator`)

|      % | Allocations | Calls | Caller      | Location                                       |
| -----: | ----------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |       9,312 |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  99.9% |       9,307 | 2,179 | `next`      | `FilterIterator`                               |

###### `dirname` (`<unknown>`)

|     % | Allocations | Calls | Caller                      | Location                              |
| ----: | ----------: | ----: | --------------------------- | ------------------------------------- |
| 99.4% |       4,710 | 4,709 | `findShortestPath`          | `Composer\Util\Filesystem`            |
|  0.3% |          15 |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`          |
|  0.1% |           7 |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator` |
| <0.1% |           2 |     1 | `createComposer`            | `Composer\Factory`                    |
| <0.1% |           2 |     1 | `findShortestPathCode`      | `Composer\Util\Filesystem`            |

###### `pathinfo` (`<unknown>`)

|     % | Allocations | Calls | Caller        | Location                                       |
| ----: | ----------: | ----: | ------------- | ---------------------------------------------- |
| 99.8% |       3,271 |   654 | `scanPaths`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |           6 |     1 | `getLockFile` | `Composer\Factory`                             |

###### `json_decode` (`<unknown>`)

|     % | Allocations | Calls | Caller           | Location                       |
| ----: | ----------: | ----: | ---------------- | ------------------------------ |
| 97.7% |       2,713 |     1 | `loadSchema`     | `JsonSchema\Uri\UriRetriever`  |
|  1.1% |          31 |     2 | `parseJson`      | `Composer\Json\JsonFile`       |
|  0.6% |          18 |     1 | `validateSchema` | `Composer\Json\JsonFile`       |
|  0.6% |          16 |     1 | `doRun`          | `Composer\Console\Application` |

###### `implode` (`<unknown>`)

|     % | Allocations | Calls | Caller                    | Location                                       |
| ----: | ----------: | ----: | ------------------------- | ---------------------------------------------- |
| 72.7% |       1,865 | 2,485 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 25.5% |         655 |   654 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.7% |          19 |    19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |
|  0.2% |           5 |    89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |
|  0.2% |           5 |     4 | `unset`                   | `Symfony\Component\Console\Color`              |

###### `realpath` (`<unknown>`)

|     % | Allocations | Calls | Caller           | Location                                                  |
| ----: | ----------: | ----: | ---------------- | --------------------------------------------------------- |
| 97.0% |       1,972 |   657 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator`            |
|  0.9% |          19 |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`                     |
|  0.8% |          16 |     5 | `createComposer` | `Composer\Factory`                                        |
|  0.6% |          13 |     4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`                     |
|  0.2% |           4 |     1 | `configure`      | `Symfony\Component\Console\Command\DumpCompletionCommand` |

###### `getFilename` (`DirectoryIterator`)

|     % | Allocations | Calls | Caller    | Location                                                           |
| ----: | ----------: | ----: | --------- | ------------------------------------------------------------------ |
| 50.0% |         838 |   837 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| 50.0% |         838 |   837 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `rewind` (`FilterIterator`)

|     % | Allocations | Calls | Caller      | Location                                       |
| ----: | ----------: | ----: | ----------- | ---------------------------------------------- |
| 82.6% |       1,320 |   146 | `next`      | `FilterIterator`                               |
| 17.4% |         278 |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 16.8% |         268 |    12 | `rewind`    | `FilterIterator`                               |

###### `key` (`FilesystemIterator`)

|     % | Allocations | Calls | Caller   | Location         |
| ----: | ----------: | ----: | -------- | ---------------- |
| 81.7% |         686 |   685 | `next`   | `FilterIterator` |
| 18.3% |         154 |   152 | `rewind` | `FilterIterator` |

###### `__construct` (`SplFileInfo`)

|      % | Allocations | Calls | Caller        | Location                               |
| -----: | ----------: | ----: | ------------- | -------------------------------------- |
| 100.0% |         838 |   837 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |

###### `getFilename` (`SplFileInfo`)

|      % | Allocations | Calls | Caller   | Location                                                   |
| -----: | ----------: | ----: | -------- | ---------------------------------------------------------- |
| 100.0% |         689 |   688 | `accept` | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |

###### `str_replace` (`<unknown>`)

|     % | Allocations | Calls | Caller           | Location                                   |
| ----: | ----------: | ----: | ---------------- | ------------------------------------------ |
| 99.4% |         614 |   613 | `findClasses`    | `Composer\ClassMapGenerator\PhpFileParser` |
|  0.3% |           2 |     1 | `dump`           | `Composer\Autoload\AutoloadGenerator`      |
|  0.2% |           1 |     1 | `check`          | `JsonSchema\Constraints\StringConstraint`  |
|  0.2% |           1 |     6 | `escapeArgument` | `Symfony\Component\Process\Process`        |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % | Allocations | Calls | Caller        | Location                                                       |
| -----: | ----------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |         598 |   149 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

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
| 98.1% |   1,093,542 |     1 | `run`             | `Composer\Console\Application`            |
|  0.8% |       8,575 |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.5% |       6,060 |     1 | `includeIfExists` | `<unknown>`                               |
|  0.3% |       3,725 |     1 | `__construct`     | `Composer\Console\Application`            |
|  0.2% |       2,108 |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % | Allocations | Calls | Callee | Location                                |
| -----: | ----------: | ----: | ------ | --------------------------------------- |
| 100.0% |   1,093,539 |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Allocations | Calls | Callee        | Location                                |
| -----: | ----------: | ----: | ------------- | --------------------------------------- |
| 100.0% |   1,093,438 |     1 | `doRun`       | `Composer\Console\Application`          |
|  <0.1% |          37 |     1 | `configureIO` | `Symfony\Component\Console\Application` |
|  <0.1% |          28 |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
|  <0.1% |          18 |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
|  <0.1% |           6 |     2 | `putenv`      | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % | Allocations | Calls | Callee        | Location                                |
| ----: | ----------: | ----: | ------------- | --------------------------------------- |
| 94.7% |   1,035,252 |     1 | `doRun`       | `Symfony\Component\Console\Application` |
|  4.2% |      46,432 |     2 | `find`        | `Symfony\Component\Console\Application` |
|  1.1% |      11,566 |     9 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
| <0.1% |          45 |     2 | `call`        | `Composer\Util\Silencer`                |
| <0.1% |          22 |     1 | `getInstance` | `Composer\Util\Http\ProxyManager`       |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Allocations | Calls | Callee           | Location                                |
| -----: | ----------: | ----: | ---------------- | --------------------------------------- |
| 100.0% |   1,035,002 |     1 | `doRunCommand`   | `Symfony\Component\Console\Application` |
|  <0.1% |         134 |     1 | `bind`           | `Symfony\Component\Console\Input\Input` |
|  <0.1% |         112 |     1 | `getDefinition`  | `Symfony\Component\Console\Application` |
|  <0.1% |           1 |     1 | `find`           | `Symfony\Component\Console\Application` |
|  <0.1% |           1 |     1 | `getCommandName` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Allocations | Calls | Callee         | Location                                     |
| -----: | ----------: | ----: | -------------- | -------------------------------------------- |
| 100.0% |   1,034,993 |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |           6 |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|  <0.1% |           1 |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | Allocations | Calls | Callee                       | Location                                    |
| ----: | ----------: | ----: | ---------------------------- | ------------------------------------------- |
| 91.1% |     943,134 |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  8.9% |      91,764 |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |          58 |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |          15 |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% |          13 |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Allocations | Calls | Callee                         | Location                                   |
| -----: | ----------: | ----: | ------------------------------ | ------------------------------------------ |
| 100.0% |     942,790 |     1 | `dump`                         | `Composer\Autoload\AutoloadGenerator`      |
|  <0.1% |         137 |     2 | `write`                        | `Composer\IO\ConsoleIO`                    |
|  <0.1% |         134 |     1 | `loadClass`                    | `Composer\Autoload\ClassLoader`            |
|  <0.1% |          40 |     1 | `dispatch`                     | `Composer\EventDispatcher\EventDispatcher` |
|  <0.1% |           6 |     1 | `getPlatformRequirementFilter` | `Composer\Command\BaseCommand`             |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | Allocations | Calls | Callee          | Location                                       |
| ----: | ----------: | ----: | --------------- | ---------------------------------------------- |
| 91.2% |     859,656 |     3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  7.1% |      66,911 |   618 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator`          |
|  0.9% |       8,068 |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
|  0.3% |       2,473 |   618 | `var_export`    | `<unknown>`                                    |
|  0.1% |         930 |     1 | `loadClass`     | `Composer\Autoload\ClassLoader`                |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % | Allocations | Calls | Callee          | Location                                       |
| ----: | ----------: | ----: | --------------- | ---------------------------------------------- |
| 96.4% |     828,326 |   654 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  1.4% |      12,269 |   654 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  1.1% |       9,312 |   654 | `next`          | `FilterIterator`                               |
|  0.4% |       3,271 |   654 | `pathinfo`      | `<unknown>`                                    |
|  0.2% |       1,972 |   657 | `realpath`      | `<unknown>`                                    |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % | Allocations | Calls | Callee                 | Location                                    |
| ----: | ----------: | ----: | ---------------------- | ------------------------------------------- |
| 74.9% |     620,749 |   654 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
| 21.6% |     178,767 |   654 | `php_strip_whitespace` | `<unknown>`                                 |
|  2.0% |      16,627 |   654 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.6% |       4,591 |   654 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  0.1% |         614 |   613 | `str_replace`          | `<unknown>`                                 |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | Allocations |   Calls | Callee        | Location                                    |
| ----: | ----------: | ------: | ------------- | ------------------------------------------- |
| 59.7% |     370,605 | 107,437 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  4.1% |      25,611 |  25,610 | `substr`      | `<unknown>`                                 |
|  0.3% |       1,786 |     599 | `isMatch`     | `Composer\Pcre\Preg`                        |
| <0.1% |         289 |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |
| <0.1% |           2 |  23,541 | `skipString`  | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Allocations |   Calls | Callee              | Location             |
| -----: | ----------: | ------: | ------------------- | -------------------- |
| 100.0% |     377,056 | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Allocations |   Calls | Callee                  | Location             |
| ----: | ----------: | ------: | ----------------------- | -------------------- |
| 70.7% |     266,447 | 110,607 | `match`                 | `Composer\Pcre\Preg` |
| <0.1% |           1 | 110,607 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Allocations |   Calls | Callee                | Location             |
| -----: | ----------: | ------: | --------------------- | -------------------- |
| 100.0% |     370,767 | 107,467 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|      % | Allocations |   Calls | Callee               | Location             |
| -----: | ----------: | ------: | -------------------- | -------------------- |
| 100.0% |     271,813 | 114,742 | `pregMatch`          | `Composer\Pcre\Preg` |
|  <0.1% |           1 | 114,742 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Allocations |   Calls | Callee       | Location    |
| -----: | ----------: | ------: | ------------ | ----------- |
| 100.0% |     271,812 | 114,742 | `preg_match` | `<unknown>` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Allocations | Calls | Callee      | Location                        |
| ----: | ----------: | ----: | ----------- | ------------------------------- |
| 99.0% |     156,818 |   225 | `{closure}` | `Composer\Autoload`             |
|  1.3% |       2,047 |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

|     % | Allocations | Calls | Callee      | Location                        |
| ----: | ----------: | ----: | ----------- | ------------------------------- |
| 17.4% |      27,357 |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `initialize` (`Composer\Command\BaseCommand`)

|     % | Allocations | Calls | Callee               | Location                                     |
| ----: | ----------: | ----: | -------------------- | -------------------------------------------- |
| 99.8% |      91,588 |     1 | `tryComposer`        | `Composer\Command\BaseCommand`               |
|  0.1% |         105 |     1 | `loadClass`          | `Composer\Autoload\ClassLoader`              |
| <0.1% |          40 |     1 | `dispatch`           | `Composer\EventDispatcher\EventDispatcher`   |
| <0.1% |           6 |     4 | `getOption`          | `Symfony\Component\Console\Input\Input`      |
| <0.1% |           5 |     3 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `next` (`FilterIterator`)

|     % | Allocations | Calls | Callee        | Location                                                           |
| ----: | ----------: | ----: | ------------- | ------------------------------------------------------------------ |
| 99.9% |       9,307 | 2,179 | `next`        | `FilterIterator`                                                   |
| 50.9% |       4,742 |   685 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 14.2% |       1,320 |   146 | `rewind`      | `FilterIterator`                                                   |
|  9.5% |         881 |   146 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  7.4% |         686 |   685 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `rewind` (`FilterIterator`)

|     % | Allocations | Calls | Callee        | Location                                                           |
| ----: | ----------: | ----: | ------------- | ------------------------------------------------------------------ |
| 76.4% |       1,221 |   152 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 16.8% |         268 |    12 | `rewind`      | `FilterIterator`                                                   |
|  9.7% |         155 |   152 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  9.6% |         154 |   152 | `key`         | `FilesystemIterator`                                               |
|  1.2% |          19 |     3 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `getChildren` (`RecursiveDirectoryIterator`)

|     % | Allocations | Calls | Callee        | Location                                                       |
| ----: | ----------: | ----: | ------------- | -------------------------------------------------------------- |
| 50.0% |         299 |   149 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

## Deallocation

### Hottest functions

#### Self deallocations

Functions with the most deallocations recorded within the function body, excluding callees.

|     % | Deallocations |   Calls |      Mean | Function               | Location                                                       |
| ----: | ------------: | ------: | --------: | ---------------------- | -------------------------------------------------------------- |
| 24.0% |       261,207 | 110,607 |     2.362 | `matchStrictGroups`    | `Composer\Pcre\Preg`                                           |
| 22.7% |       246,762 |     654 |   377.312 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
| 16.5% |       179,514 |     654 |   274.486 | `php_strip_whitespace` | `<unknown>`                                                    |
| 12.4% |       134,716 |     225 |   598.738 | `{closure}`            | `Composer\Autoload`                                            |
| 10.2% |       110,607 | 110,607 |         1 | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                                           |
|  2.9% |        31,339 |     617 |    50.793 | `findShortestPath`     | `Composer\Util\Filesystem`                                     |
|  2.7% |        29,551 |       3 | 9,850.333 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  1.7% |        18,686 |     618 |    30.236 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator`                          |
|  1.0% |        11,287 |   2,485 |     4.542 | `normalizePath`        | `Composer\Util\Filesystem`                                     |
|  0.7% |         8,070 |   1,242 |     6.498 | `var_export`           | `<unknown>`                                                    |
|  0.7% |         7,806 |     654 |    11.936 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  0.6% |         6,553 |   1,319 |     4.968 | `preg_match_all`       | `<unknown>`                                                    |
|  0.5% |         5,703 |       1 |     5,703 | `dump`                 | `Composer\Autoload\AutoloadGenerator`                          |
|  0.4% |         4,463 |      10 |     446.3 | `{closure}`            | `<unknown>`                                                    |
|  0.3% |         3,315 |     654 |     5.069 | `normalizePath`        | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.2% |         2,620 |     655 |         4 | `pathinfo`             | `<unknown>`                                                    |
|  0.2% |         2,529 |   2,833 |     0.893 | `next`                 | `FilterIterator`                                               |
|  0.2% |         2,076 |       1 |     2,076 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                          |
|  0.2% |         1,857 | 116,194 |     0.016 | `preg_match`           | `<unknown>`                                                    |
|  0.1% |         1,615 |     837 |      1.93 | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### Categories

Categories accounting for at least 1.0% of self deallocations.

###### Ours

|     % | Deallocations |   Calls |      Mean | Function                | Location                                                           |
| ----: | ------------: | ------: | --------: | ----------------------- | ------------------------------------------------------------------ |
| 24.0% |       261,207 | 110,607 |     2.362 | `matchStrictGroups`     | `Composer\Pcre\Preg`                                               |
| 22.7% |       246,762 |     654 |   377.312 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
| 12.4% |       134,716 |     225 |   598.738 | `{closure}`             | `Composer\Autoload`                                                |
| 10.2% |       110,607 | 110,607 |         1 | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                                               |
|  2.9% |        31,339 |     617 |    50.793 | `findShortestPath`      | `Composer\Util\Filesystem`                                         |
|  2.7% |        29,551 |       3 | 9,850.333 | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|  1.7% |        18,686 |     618 |    30.236 | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`                              |
|  1.0% |        11,287 |   2,485 |     4.542 | `normalizePath`         | `Composer\Util\Filesystem`                                         |
|  0.7% |         7,806 |     654 |    11.936 | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                         |
|  0.5% |         5,703 |       1 |     5,703 | `dump`                  | `Composer\Autoload\AutoloadGenerator`                              |
|  0.4% |         4,463 |      10 |     446.3 | `{closure}`             | `<unknown>`                                                        |
|  0.3% |         3,315 |     654 |     5.069 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|  0.2% |         2,076 |       1 |     2,076 | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                              |
|  0.1% |         1,615 |     837 |      1.93 | `current`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  0.1% |         1,254 |       1 |     1,254 | `run`                   | `Symfony\Component\Console\Command\Command`                        |
|  0.1% |           902 |     226 |     3.991 | `findFile`              | `Composer\Autoload\ClassLoader`                                    |
|  0.1% |           886 |     226 |      3.92 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                                    |
|  0.1% |           837 |     837 |         1 | `accept`                | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  0.1% |           741 |       1 |       741 | `loadClassLoader`       | `ComposerAutoloaderInitComposerPhar1718050272`                     |
|  0.1% |           689 |       1 |       689 | `execute`               | `Composer\Command\DumpAutoloadCommand`                             |

###### Standard library

|     % | Deallocations |   Calls |    Mean | Function                | Location                     |
| ----: | ------------: | ------: | ------: | ----------------------- | ---------------------------- |
| 16.5% |       179,514 |     654 | 274.486 | `php_strip_whitespace`  | `<unknown>`                  |
|  0.7% |         8,070 |   1,242 |   6.498 | `var_export`            | `<unknown>`                  |
|  0.6% |         6,553 |   1,319 |   4.968 | `preg_match_all`        | `<unknown>`                  |
|  0.2% |         2,620 |     655 |       4 | `pathinfo`              | `<unknown>`                  |
|  0.2% |         2,529 |   2,833 |   0.893 | `next`                  | `FilterIterator`             |
|  0.2% |         1,857 | 116,194 |   0.016 | `preg_match`            | `<unknown>`                  |
|  0.1% |         1,350 |     675 |       2 | `realpath`              | `<unknown>`                  |
|  0.1% |           653 |     837 |    0.78 | `hasChildren`           | `RecursiveDirectoryIterator` |
| <0.1% |           158 |     161 |   0.981 | `rewind`                | `FilterIterator`             |
| <0.1% |           149 |     837 |   0.178 | `next`                  | `DirectoryIterator`          |
| <0.1% |           144 |      48 |       3 | `stream_select`         | `<unknown>`                  |
| <0.1% |           143 |   3,392 |   0.042 | `explode`               | `<unknown>`                  |
| <0.1% |           133 |   3,198 |   0.042 | `preg_replace_callback` | `<unknown>`                  |
| <0.1% |           107 |      54 |   1.981 | `restore_error_handler` | `<unknown>`                  |
| <0.1% |           107 |   7,577 |   0.014 | `strtr`                 | `<unknown>`                  |
| <0.1% |           105 |      13 |   8.077 | `file_get_contents`     | `<unknown>`                  |
| <0.1% |            86 |      32 |   2.688 | `fclose`                | `<unknown>`                  |
| <0.1% |            68 |      17 |       4 | `array_intersect`       | `<unknown>`                  |
| <0.1% |            60 |      10 |       6 | `proc_close`            | `<unknown>`                  |
| <0.1% |            58 |      19 |   3.053 | `filter_var`            | `<unknown>`                  |

#### Total deallocations

Functions with the most deallocations recorded within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % | Deallocations |   Calls |        Mean | Function               | Location                                       |
| -----: | ------------: | ------: | ----------: | ---------------------- | ---------------------------------------------- |
| 100.0% |     1,086,771 |       1 |   1,086,771 | `main()`               | `<unknown>`                                    |
|  98.3% |     1,068,675 |       1 |   1,068,675 | `run`                  | `Composer\Console\Application`                 |
|  98.3% |     1,068,670 |       1 |   1,068,670 | `run`                  | `Symfony\Component\Console\Application`        |
|  98.3% |     1,068,595 |       1 |   1,068,595 | `doRun`                | `Composer\Console\Application`                 |
|  93.7% |     1,018,487 |       1 |   1,018,487 | `doRun`                | `Symfony\Component\Console\Application`        |
|  93.7% |     1,018,342 |       1 |   1,018,342 | `doRunCommand`         | `Symfony\Component\Console\Application`        |
|  93.7% |     1,018,337 |       1 |   1,018,337 | `run`                  | `Symfony\Component\Console\Command\Command`    |
|  86.6% |       941,093 |       1 |     941,093 | `execute`              | `Composer\Command\DumpAutoloadCommand`         |
|  86.5% |       940,128 |       1 |     940,128 | `dump`                 | `Composer\Autoload\AutoloadGenerator`          |
|  79.0% |       858,251 |       3 | 286,083.667 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  74.7% |       811,779 |     654 |   1,241.252 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`     |
|  56.8% |       617,416 |     654 |     944.061 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  34.2% |       371,840 | 110,607 |       3.362 | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                           |
|  33.9% |       368,698 | 107,467 |       3.431 | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  24.0% |       261,233 | 110,607 |       2.362 | `matchStrictGroups`    | `Composer\Pcre\Preg`                           |
|  16.5% |       179,514 |     654 |     274.486 | `php_strip_whitespace` | `<unknown>`                                    |
|  12.6% |       136,504 |     226 |         604 | `loadClass`            | `Composer\Autoload\ClassLoader`                |
|  12.4% |       135,210 |     225 |     600.933 | `{closure}`            | `Composer\Autoload`                            |
|   7.0% |        75,946 |       1 |      75,946 | `initialize`           | `Composer\Command\BaseCommand`                 |
|   7.0% |        75,813 |       1 |      75,813 | `getComposer`          | `Composer\Console\Application`                 |

##### Categories

Categories accounting for at least 1.0% of self deallocations.

###### Ours

|      % | Deallocations |   Calls |        Mean | Function              | Location                                       |
| -----: | ------------: | ------: | ----------: | --------------------- | ---------------------------------------------- |
| 100.0% |     1,086,771 |       1 |   1,086,771 | `main()`              | `<unknown>`                                    |
|  98.3% |     1,068,675 |       1 |   1,068,675 | `run`                 | `Composer\Console\Application`                 |
|  98.3% |     1,068,670 |       1 |   1,068,670 | `run`                 | `Symfony\Component\Console\Application`        |
|  98.3% |     1,068,595 |       1 |   1,068,595 | `doRun`               | `Composer\Console\Application`                 |
|  93.7% |     1,018,487 |       1 |   1,018,487 | `doRun`               | `Symfony\Component\Console\Application`        |
|  93.7% |     1,018,342 |       1 |   1,018,342 | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  93.7% |     1,018,337 |       1 |   1,018,337 | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  86.6% |       941,093 |       1 |     941,093 | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  86.5% |       940,128 |       1 |     940,128 | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  79.0% |       858,251 |       3 | 286,083.667 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  74.7% |       811,779 |     654 |   1,241.252 | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  56.8% |       617,416 |     654 |     944.061 | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  34.2% |       371,840 | 110,607 |       3.362 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  33.9% |       368,698 | 107,467 |       3.431 | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  24.0% |       261,233 | 110,607 |       2.362 | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  12.6% |       136,504 |     226 |         604 | `loadClass`           | `Composer\Autoload\ClassLoader`                |
|  12.4% |       135,210 |     225 |     600.933 | `{closure}`           | `Composer\Autoload`                            |
|   7.0% |        75,946 |       1 |      75,946 | `initialize`          | `Composer\Command\BaseCommand`                 |
|   7.0% |        75,813 |       1 |      75,813 | `getComposer`         | `Composer\Console\Application`                 |
|   7.0% |        75,813 |       1 |      75,813 | `tryComposer`         | `Composer\Command\BaseCommand`                 |

###### Standard library

|     % | Deallocations |   Calls |    Mean | Function                | Location                     |
| ----: | ------------: | ------: | ------: | ----------------------- | ---------------------------- |
| 16.5% |       179,514 |     654 | 274.486 | `php_strip_whitespace`  | `<unknown>`                  |
|  0.7% |         8,070 |   1,242 |   6.498 | `var_export`            | `<unknown>`                  |
|  0.6% |         6,599 |   2,833 |   2.329 | `next`                  | `FilterIterator`             |
|  0.6% |         6,553 |   1,319 |   4.968 | `preg_match_all`        | `<unknown>`                  |
|  0.2% |         2,620 |     655 |       4 | `pathinfo`              | `<unknown>`                  |
|  0.2% |         1,857 | 116,194 |   0.016 | `preg_match`            | `<unknown>`                  |
|  0.1% |         1,350 |     675 |       2 | `realpath`              | `<unknown>`                  |
|  0.1% |           742 |     161 |   4.609 | `rewind`                | `FilterIterator`             |
|  0.1% |           653 |     837 |    0.78 | `hasChildren`           | `RecursiveDirectoryIterator` |
| <0.1% |           184 |   3,198 |   0.058 | `preg_replace_callback` | `<unknown>`                  |
| <0.1% |           149 |     837 |   0.178 | `next`                  | `DirectoryIterator`          |
| <0.1% |           144 |      48 |       3 | `stream_select`         | `<unknown>`                  |
| <0.1% |           143 |   3,392 |   0.042 | `explode`               | `<unknown>`                  |
| <0.1% |           107 |      54 |   1.981 | `restore_error_handler` | `<unknown>`                  |
| <0.1% |           107 |   7,577 |   0.014 | `strtr`                 | `<unknown>`                  |
| <0.1% |           105 |      13 |   8.077 | `file_get_contents`     | `<unknown>`                  |
| <0.1% |            86 |      32 |   2.688 | `fclose`                | `<unknown>`                  |
| <0.1% |            68 |      17 |       4 | `array_intersect`       | `<unknown>`                  |
| <0.1% |            62 |      33 |   1.879 | `array_map`             | `<unknown>`                  |
| <0.1% |            60 |      10 |       6 | `proc_close`            | `<unknown>`                  |

##### Callers

Callers with the largest contribution to each function's total deallocations. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % | Deallocations | Calls | Caller   | Location    |
| -----: | ------------: | ----: | -------- | ----------- |
| 100.0% |     1,068,675 |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Deallocations | Calls | Caller | Location                       |
| -----: | ------------: | ----: | ------ | ------------------------------ |
| 100.0% |     1,068,670 |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % | Deallocations | Calls | Caller | Location                                |
| -----: | ------------: | ----: | ------ | --------------------------------------- |
| 100.0% |     1,068,595 |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Deallocations | Calls | Caller  | Location                       |
| -----: | ------------: | ----: | ------- | ------------------------------ |
| 100.0% |     1,018,487 |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Deallocations | Calls | Caller  | Location                                |
| -----: | ------------: | ----: | ------- | --------------------------------------- |
| 100.0% |     1,018,342 |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Deallocations | Calls | Caller         | Location                                |
| -----: | ------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |     1,018,337 |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Deallocations | Calls | Caller | Location                                    |
| -----: | ------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |       941,093 |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | Deallocations | Calls | Caller    | Location                               |
| -----: | ------------: | ----: | --------- | -------------------------------------- |
| 100.0% |       940,128 |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | Deallocations | Calls | Caller | Location                              |
| -----: | ------------: | ----: | ------ | ------------------------------------- |
| 100.0% |       858,251 |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | Deallocations | Calls | Caller      | Location                                       |
| -----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |       811,779 |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Deallocations | Calls | Caller        | Location                                   |
| -----: | ------------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |       617,416 |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Deallocations |   Calls | Caller            | Location                                       |
| ----: | ------------: | ------: | ----------------- | ---------------------------------------------- |
| 99.2% |       368,698 | 107,467 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  0.7% |         2,486 |   2,485 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.2% |           654 |     654 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |             2 |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Deallocations |   Calls | Caller        | Location                                    |
| -----: | ------------: | ------: | ------------- | ------------------------------------------- |
| 100.0% |       368,646 | 107,437 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  <0.1% |            52 |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Deallocations |   Calls | Caller                | Location             |
| -----: | ------------: | ------: | --------------------- | -------------------- |
| 100.0% |       261,233 | 110,607 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Deallocations | Calls | Caller        | Location                                   |
| -----: | ------------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |       179,514 |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Deallocations | Calls | Caller                  | Location                       |
| ----: | ------------: | ----: | ----------------------- | ------------------------------ |
| 24.0% |        32,828 |    31 | `getDefaultCommands`    | `Composer\Console\Application` |
| 17.0% |        23,141 |    62 | `{closure}`             | `Composer\Autoload`            |
|  9.0% |        12,329 |    11 | `createComposer`        | `Composer\Factory`             |
|  7.9% |        10,848 |    13 | `createDownloadManager` | `Composer\Factory`             |
|  7.2% |         9,802 |     9 | `doRun`                 | `Composer\Console\Application` |

###### `{closure}` (`Composer\Autoload`)

|      % | Deallocations | Calls | Caller      | Location                        |
| -----: | ------------: | ----: | ----------- | ------------------------------- |
| 100.0% |       135,210 |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % | Deallocations | Calls | Caller | Location                                    |
| -----: | ------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |        75,946 |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Deallocations | Calls | Caller        | Location                       |
| -----: | ------------: | ----: | ------------- | ------------------------------ |
| 100.0% |        75,813 |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Deallocations | Calls | Caller       | Location                       |
| -----: | ------------: | ----: | ------------ | ------------------------------ |
| 100.0% |        75,813 |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `var_export` (`<unknown>`)

|     % | Deallocations | Calls | Caller                 | Location                              |
| ----: | ------------: | ----: | ---------------------- | ------------------------------------- |
| 54.0% |         4,359 |     5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |
| 23.0% |         1,854 |   618 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
| 23.0% |         1,854 |   618 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
| <0.1% |             3 |     1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `next` (`FilterIterator`)

|      % | Deallocations | Calls | Caller      | Location                                       |
| -----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |         6,599 | 2,179 | `next`      | `FilterIterator`                               |
| 100.0% |         6,599 |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_match_all` (`<unknown>`)

|     % | Deallocations | Calls | Caller                  | Location                                              |
| ----: | ------------: | ----: | ----------------------- | ----------------------------------------------------- |
| 99.9% |         6,546 | 1,308 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  0.1% |             6 |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
| <0.1% |             1 |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `pathinfo` (`<unknown>`)

|     % | Deallocations | Calls | Caller        | Location                                       |
| ----: | ------------: | ----: | ------------- | ---------------------------------------------- |
| 99.8% |         2,616 |   654 | `scanPaths`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |             4 |     1 | `getLockFile` | `Composer\Factory`                             |

###### `preg_match` (`<unknown>`)

|     % | Deallocations |   Calls | Caller       | Location                                                       |
| ----: | ------------: | ------: | ------------ | -------------------------------------------------------------- |
| 98.2% |         1,823 | 114,742 | `pregMatch`  | `Composer\Pcre\Preg`                                           |
|  1.0% |            19 |      40 | `parse`      | `JsonSchema\Uri\UriResolver`                                   |
|  0.3% |             6 |       4 | `normalize`  | `Composer\Semver\VersionParser`                                |
|  0.1% |             2 |       1 | `check`      | `JsonSchema\Constraints\StringConstraint`                      |
|  0.1% |             2 |   1,342 | `isAccepted` | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |

###### `realpath` (`<unknown>`)

|     % | Deallocations | Calls | Caller           | Location                                                  |
| ----: | ------------: | ----: | ---------------- | --------------------------------------------------------- |
| 97.3% |         1,314 |   657 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator`            |
|  0.9% |            12 |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`                     |
|  0.7% |            10 |     5 | `createComposer` | `Composer\Factory`                                        |
|  0.6% |             8 |     4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`                     |
|  0.1% |             2 |     1 | `configure`      | `Symfony\Component\Console\Command\DumpCompletionCommand` |

###### `rewind` (`FilterIterator`)

|     % | Deallocations | Calls | Caller      | Location                                       |
| ----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 78.7% |           584 |   146 | `next`      | `FilterIterator`                               |
| 21.3% |           158 |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 21.2% |           157 |    12 | `rewind`    | `FilterIterator`                               |

###### `hasChildren` (`RecursiveDirectoryIterator`)

|      % | Deallocations | Calls | Caller        | Location                                                       |
| -----: | ------------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |           653 |   837 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `preg_replace_callback` (`<unknown>`)

|     % | Deallocations | Calls | Caller                | Location                            |
| ----: | ------------: | ----: | --------------------- | ----------------------------------- |
| 99.5% |           183 | 3,191 | `replaceCallback`     | `Composer\Pcre\Preg`                |
|  0.5% |             1 |     7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `next` (`DirectoryIterator`)

|      % | Deallocations | Calls | Caller | Location                                                       |
| -----: | ------------: | ----: | ------ | -------------------------------------------------------------- |
| 100.0% |           149 |   837 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `stream_select` (`<unknown>`)

|     % | Deallocations | Calls | Caller         | Location                                        |
| ----: | ------------: | ----: | -------------- | ----------------------------------------------- |
| 83.3% |           120 |    40 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes`     |
| 16.7% |            24 |     8 | `write`        | `Symfony\Component\Process\Pipes\AbstractPipes` |

###### `explode` (`<unknown>`)

|     % | Deallocations | Calls | Caller          | Location                                       |
| ----: | ------------: | ----: | --------------- | ---------------------------------------------- |
| 68.5% |            98 | 2,485 | `normalizePath` | `Composer\Util\Filesystem`                     |
| 31.5% |            45 |   654 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `restore_error_handler` (`<unknown>`)

|     % | Deallocations | Calls | Caller         | Location                                    |
| ----: | ------------: | ----: | -------------- | ------------------------------------------- |
| 97.2% |           104 |    52 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |
|  2.8% |             3 |     1 | `retrieve`     | `JsonSchema\Uri\Retrievers\FileGetContents` |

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
| 98.3% |     1,068,675 |     1 | `run`             | `Composer\Console\Application`            |
|  0.6% |         6,998 |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.5% |         5,660 |     1 | `includeIfExists` | `<unknown>`                               |
|  0.3% |         2,885 |     1 | `__construct`     | `Composer\Console\Application`            |
|  0.2% |         1,708 |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % | Deallocations | Calls | Callee | Location                                |
| -----: | ------------: | ----: | ------ | --------------------------------------- |
| 100.0% |     1,068,670 |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Deallocations | Calls | Callee                  | Location                                |
| -----: | ------------: | ----: | ----------------------- | --------------------------------------- |
| 100.0% |     1,068,595 |     1 | `doRun`                 | `Composer\Console\Application`          |
|  <0.1% |            21 |     1 | `configureIO`           | `Symfony\Component\Console\Application` |
|  <0.1% |            16 |     1 | `getHeight`             | `Symfony\Component\Console\Terminal`    |
|  <0.1% |            16 |     1 | `getWidth`              | `Symfony\Component\Console\Terminal`    |
|  <0.1% |             1 |     2 | `set_exception_handler` | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % | Deallocations | Calls | Callee        | Location                                |
| ----: | ------------: | ----: | ------------- | --------------------------------------- |
| 95.3% |     1,018,487 |     1 | `doRun`       | `Symfony\Component\Console\Application` |
|  3.8% |        40,184 |     2 | `find`        | `Symfony\Component\Console\Application` |
|  0.9% |         9,802 |     9 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
| <0.1% |            29 |     2 | `call`        | `Composer\Util\Silencer`                |
| <0.1% |            13 |     1 | `getInstance` | `Composer\Util\Http\ProxyManager`       |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Deallocations | Calls | Callee          | Location                                |
| -----: | ------------: | ----: | --------------- | --------------------------------------- |
| 100.0% |     1,018,342 |     1 | `doRunCommand`  | `Symfony\Component\Console\Application` |
|  <0.1% |            84 |     1 | `bind`          | `Symfony\Component\Console\Input\Input` |
|  <0.1% |            61 |     1 | `getDefinition` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Deallocations | Calls | Callee        | Location                                     |
| -----: | ------------: | ----: | ------------- | -------------------------------------------- |
| 100.0% |     1,018,337 |     1 | `run`         | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |             1 |     1 | `getIterator` | `Symfony\Component\Console\Helper\HelperSet` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | Deallocations | Calls | Callee                       | Location                                    |
| ----: | ------------: | ----: | ---------------------------- | ------------------------------------------- |
| 92.4% |       941,093 |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  7.5% |        75,946 |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |            37 |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |             5 |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |
| <0.1% |             2 |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|     % | Deallocations | Calls | Callee                         | Location                                   |
| ----: | ------------: | ----: | ------------------------------ | ------------------------------------------ |
| 99.9% |       940,128 |     1 | `dump`                         | `Composer\Autoload\AutoloadGenerator`      |
| <0.1% |           122 |     2 | `write`                        | `Composer\IO\ConsoleIO`                    |
| <0.1% |           117 |     1 | `loadClass`                    | `Composer\Autoload\ClassLoader`            |
| <0.1% |            36 |     1 | `dispatch`                     | `Composer\EventDispatcher\EventDispatcher` |
| <0.1% |             1 |     1 | `setPlatformRequirementFilter` | `Composer\Autoload\AutoloadGenerator`      |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | Deallocations | Calls | Callee          | Location                                       |
| ----: | ------------: | ----: | --------------- | ---------------------------------------------- |
| 91.3% |       858,251 |     3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  7.0% |        65,655 |   618 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator`          |
|  0.7% |         6,608 |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% |         1,854 |   618 | `var_export`    | `<unknown>`                                    |
|  0.1% |           794 |     1 | `loadClass`     | `Composer\Autoload\ClassLoader`                |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % | Deallocations | Calls | Callee          | Location                                       |
| ----: | ------------: | ----: | --------------- | ---------------------------------------------- |
| 94.6% |       811,779 |   654 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.8% |         6,599 |   654 | `next`          | `FilterIterator`                               |
|  0.5% |         4,015 |   654 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |         2,616 |   654 | `pathinfo`      | `<unknown>`                                    |
|  0.2% |         1,314 |   657 | `realpath`      | `<unknown>`                                    |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % | Deallocations | Calls | Callee                 | Location                                    |
| ----: | ------------: | ----: | ---------------------- | ------------------------------------------- |
| 76.1% |       617,416 |   654 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
| 22.1% |       179,514 |   654 | `php_strip_whitespace` | `<unknown>`                                 |
|  0.7% |         5,891 |   654 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.1% |           655 |   654 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  0.1% |           497 |   654 | `getExtraTypes`        | `Composer\ClassMapGenerator\PhpFileParser`  |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | Deallocations |   Calls | Callee        | Location                                    |
| ----: | ------------: | ------: | ------------- | ------------------------------------------- |
| 59.7% |       368,646 | 107,437 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.3% |         1,776 |     599 | `isMatch`     | `Composer\Pcre\Preg`                        |
| <0.1% |           232 |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Deallocations |   Calls | Callee              | Location             |
| ----: | ------------: | ------: | ------------------- | -------------------- |
| 70.3% |       261,233 | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Deallocations |   Calls | Callee                | Location             |
| -----: | ------------: | ------: | --------------------- | -------------------- |
| 100.0% |       368,698 | 107,467 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Deallocations |   Calls | Callee  | Location             |
| ----: | ------------: | ------: | ------- | -------------------- |
| <0.1% |            26 | 110,607 | `match` | `Composer\Pcre\Preg` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Deallocations | Calls | Callee      | Location                        |
| ----: | ------------: | ----: | ----------- | ------------------------------- |
| 99.1% |       135,210 |   225 | `{closure}` | `Composer\Autoload`             |
|  1.3% |         1,788 |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

|     % | Deallocations | Calls | Callee      | Location                        |
| ----: | ------------: | ----: | ----------- | ------------------------------- |
| 17.1% |        23,141 |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `initialize` (`Composer\Command\BaseCommand`)

|     % | Deallocations | Calls | Callee        | Location                                   |
| ----: | ------------: | ----: | ------------- | ------------------------------------------ |
| 99.8% |        75,813 |     1 | `tryComposer` | `Composer\Command\BaseCommand`             |
|  0.1% |            92 |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`            |
| <0.1% |            36 |     1 | `dispatch`    | `Composer\EventDispatcher\EventDispatcher` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Deallocations | Calls | Callee   | Location           |
| -----: | ------------: | ----: | -------- | ------------------ |
| 100.0% |        75,812 |     1 | `create` | `Composer\Factory` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Deallocations | Calls | Callee        | Location                       |
| -----: | ------------: | ----: | ------------- | ------------------------------ |
| 100.0% |        75,813 |     1 | `getComposer` | `Composer\Console\Application` |

###### `next` (`FilterIterator`)

|      % | Deallocations | Calls | Callee        | Location                                                           |
| -----: | ------------: | ----: | ------------- | ------------------------------------------------------------------ |
| 100.0% |         6,599 | 2,179 | `next`        | `FilterIterator`                                                   |
|  19.9% |         1,316 |   685 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  10.4% |           685 |   685 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  10.4% |           685 |   685 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |
|   9.9% |           651 |   831 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `rewind` (`FilterIterator`)

|     % | Deallocations | Calls | Callee        | Location                                                           |
| ----: | ------------: | ----: | ------------- | ------------------------------------------------------------------ |
| 57.3% |           425 |   152 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 21.2% |           157 |    12 | `rewind`      | `FilterIterator`                                                   |
| 20.5% |           152 |   152 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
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
