# Wall time, CPU, memory growth, and peak memory growth profile

Spent 1.02s, kept the CPU busy for 1.01s, raised memory use by 8.78 MiB, and raised peak memory use by 9.5 MiB.

| Category         |     % |    Time | CPU time | Memory growth | Peak memory growth |
| ---------------- | ----: | ------: | -------: | ------------: | -----------------: |
| Ours             | 79.8% | 813.8ms |  806.5ms |     -35.5 MiB |           8.71 MiB |
| Standard library | 20.2% | 206.2ms |  207.9ms |      44.3 MiB |            793 KiB |
| Unknown          | <0.1% |   0.1ms |    0.1ms |      6.87 KiB |             12 KiB |
| Native           | <0.1% |   2.0µs |    1.0µs |         128 B |                0 B |

## Wall time

### Hottest functions

#### Self time

Functions with the most wall time spent within the function body, excluding callees.

|     % |    Time |   Calls |   Mean | Function                | Location                                    |
| ----: | ------: | ------: | -----: | ----------------------- | ------------------------------------------- |
| 12.8% | 131.1ms | 114,742 |  1.1µs | `match`                 | `Composer\Pcre\Preg`                        |
| 12.1% | 123.2ms | 110,607 |  1.1µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                        |
| 11.1% | 113.2ms |     654 |  0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  7.9% |  80.7ms | 114,742 |  0.7µs | `pregMatch`             | `Composer\Pcre\Preg`                        |
|  7.8% |  79.4ms | 110,607 |  0.7µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                        |
|  7.5% |  76.9ms | 107,467 |  0.7µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  4.9% |  49.9ms | 116,194 |  0.4µs | `preg_match`            | `<unknown>`                                 |
|  3.9% |  39.6ms |     654 |  0.1ms | `php_strip_whitespace`  | `<unknown>`                                 |
|  3.9% |  39.5ms | 116,050 |  0.3µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                        |
|  3.7% |  38.2ms | 110,607 |  0.3µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                        |
|  3.0% |  30.9ms |  92,933 |  0.3µs | `strlen`                | `<unknown>`                                 |
|  3.0% |  30.3ms |     225 |  0.1ms | `{closure}`             | `Composer\Autoload`                         |
|  1.5% |  15.6ms |  23,541 |  0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.1% |  11.0ms |  31,418 |  0.3µs | `substr`                | `<unknown>`                                 |
|  1.0% |  10.6ms |   1,319 |  8.0µs | `preg_match_all`        | `<unknown>`                                 |
|  1.0% |   9.8ms |     617 | 15.9µs | `findShortestPath`      | `Composer\Util\Filesystem`                  |
|  1.0% |   9.7ms |   2,833 |  3.4µs | `next`                  | `FilterIterator`                            |
|  0.9% |   9.0ms |   2,485 |  3.6µs | `normalizePath`         | `Composer\Util\Filesystem`                  |
|  0.6% |   6.1ms |  16,713 |  0.4µs | `strpos`                | `<unknown>`                                 |
|  0.5% |   5.3ms |     654 |  8.1µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`  |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|     % |    Time |   Calls |   Mean | Function                | Location                                       |
| ----: | ------: | ------: | -----: | ----------------------- | ---------------------------------------------- |
| 12.8% | 131.1ms | 114,742 |  1.1µs | `match`                 | `Composer\Pcre\Preg`                           |
| 12.1% | 123.2ms | 110,607 |  1.1µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
| 11.1% | 113.2ms |     654 |  0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  7.9% |  80.7ms | 114,742 |  0.7µs | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  7.8% |  79.4ms | 110,607 |  0.7µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  7.5% |  76.9ms | 107,467 |  0.7µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  3.9% |  39.5ms | 116,050 |  0.3µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  3.7% |  38.2ms | 110,607 |  0.3µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  3.0% |  30.3ms |     225 |  0.1ms | `{closure}`             | `Composer\Autoload`                            |
|  1.5% |  15.6ms |  23,541 |  0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  1.0% |   9.8ms |     617 | 15.9µs | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  0.9% |   9.0ms |   2,485 |  3.6µs | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  0.5% |   5.3ms |     654 |  8.1µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.5% |   5.0ms |       3 |  1.7ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.4% |   3.9ms |   3,191 |  1.2µs | `replaceCallback`       | `Composer\Pcre\Preg`                           |
|  0.3% |   3.0ms |   4,135 |  0.7µs | `isMatch`               | `Composer\Pcre\Preg`                           |
|  0.3% |   2.9ms |     654 |  4.5µs | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |   2.7ms |   1,308 |  2.1µs | `matchAll`              | `Composer\Pcre\Preg`                           |
|  0.2% |   2.3ms |     618 |  3.8µs | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% |   2.3ms |   2,483 |  0.9µs | `isAbsolutePath`        | `Composer\Util\Filesystem`                     |

###### Standard library

|    % |   Time |   Calls |   Mean | Function                | Location                     |
| ---: | -----: | ------: | -----: | ----------------------- | ---------------------------- |
| 4.9% | 49.9ms | 116,194 |  0.4µs | `preg_match`            | `<unknown>`                  |
| 3.9% | 39.6ms |     654 |  0.1ms | `php_strip_whitespace`  | `<unknown>`                  |
| 3.0% | 30.9ms |  92,933 |  0.3µs | `strlen`                | `<unknown>`                  |
| 1.1% | 11.0ms |  31,418 |  0.3µs | `substr`                | `<unknown>`                  |
| 1.0% | 10.6ms |   1,319 |  8.0µs | `preg_match_all`        | `<unknown>`                  |
| 1.0% |  9.7ms |   2,833 |  3.4µs | `next`                  | `FilterIterator`             |
| 0.6% |  6.1ms |  16,713 |  0.4µs | `strpos`                | `<unknown>`                  |
| 0.3% |  3.4ms |     837 |  4.0µs | `hasChildren`           | `RecursiveDirectoryIterator` |
| 0.3% |  3.2ms |      47 |  0.1ms | `stream_select`         | `<unknown>`                  |
| 0.3% |  3.2ms |      10 |  0.3ms | `proc_open`             | `<unknown>`                  |
| 0.3% |  2.9ms |   7,577 |  0.4µs | `strtr`                 | `<unknown>`                  |
| 0.3% |  2.6ms |     675 |  3.8µs | `realpath`              | `<unknown>`                  |
| 0.2% |  2.5ms |      18 |  0.1ms | `stream_get_contents`   | `<unknown>`                  |
| 0.2% |  2.4ms |     152 | 15.7µs | `__construct`           | `RecursiveDirectoryIterator` |
| 0.2% |  1.7ms |   4,732 |  0.4µs | `dirname`               | `<unknown>`                  |
| 0.2% |  1.6ms |   5,012 |  0.3µs | `current`               | `IteratorIterator`           |
| 0.2% |  1.6ms |   3,198 |  0.5µs | `preg_replace_callback` | `<unknown>`                  |
| 0.1% |  1.5ms |   3,392 |  0.4µs | `explode`               | `<unknown>`                  |
| 0.1% |  1.4ms |   3,834 |  0.4µs | `valid`                 | `IteratorIterator`           |
| 0.1% |  1.3ms |   3,272 |  0.4µs | `implode`               | `<unknown>`                  |

#### Total time

Functions with the most wall time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % |    Time |   Calls |    Mean | Function              | Location                                       |
| -----: | ------: | ------: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |   1.02s |       1 |   1.02s | `main()`              | `<unknown>`                                    |
|  99.5% |   1.01s |       1 |   1.01s | `run`                 | `Composer\Console\Application`                 |
|  99.5% |   1.01s |       1 |   1.01s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.1% |   1.01s |       1 |   1.01s | `doRun`               | `Composer\Console\Application`                 |
|  97.4% | 993.3ms |       1 | 993.3ms | `doRun`               | `Symfony\Component\Console\Application`        |
|  97.3% | 992.9ms |       1 | 992.9ms | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  97.3% | 992.9ms |       1 | 992.9ms | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  93.7% | 956.1ms |       1 | 956.1ms | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  93.7% | 955.7ms |       1 | 955.7ms | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  86.9% | 886.0ms |       3 | 295.3ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  81.1% | 827.2ms |     654 |   1.3ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  74.8% | 763.2ms |     654 |   1.2ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  57.9% | 590.2ms | 107,467 |   5.5µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  51.8% | 528.9ms | 110,607 |   4.8µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  44.1% | 449.5ms | 110,607 |   4.1µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  29.3% | 299.2ms | 114,742 |   2.6µs | `match`               | `Composer\Pcre\Preg`                           |
|  12.7% | 129.1ms | 114,742 |   1.1µs | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   6.4% |  65.0ms |     618 |   0.1ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   4.9% |  49.9ms | 116,194 |   0.4µs | `preg_match`          | `<unknown>`                                    |
|   4.3% |  44.3ms |     617 |   0.1ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|      % |    Time |   Calls |    Mean | Function              | Location                                       |
| -----: | ------: | ------: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |   1.02s |       1 |   1.02s | `main()`              | `<unknown>`                                    |
|  99.5% |   1.01s |       1 |   1.01s | `run`                 | `Composer\Console\Application`                 |
|  99.5% |   1.01s |       1 |   1.01s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.1% |   1.01s |       1 |   1.01s | `doRun`               | `Composer\Console\Application`                 |
|  97.4% | 993.3ms |       1 | 993.3ms | `doRun`               | `Symfony\Component\Console\Application`        |
|  97.3% | 992.9ms |       1 | 992.9ms | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  97.3% | 992.9ms |       1 | 992.9ms | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  93.7% | 956.1ms |       1 | 956.1ms | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  93.7% | 955.7ms |       1 | 955.7ms | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  86.9% | 886.0ms |       3 | 295.3ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  81.1% | 827.2ms |     654 |   1.3ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  74.8% | 763.2ms |     654 |   1.2ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  57.9% | 590.2ms | 107,467 |   5.5µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  51.8% | 528.9ms | 110,607 |   4.8µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  44.1% | 449.5ms | 110,607 |   4.1µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  29.3% | 299.2ms | 114,742 |   2.6µs | `match`               | `Composer\Pcre\Preg`                           |
|  12.7% | 129.1ms | 114,742 |   1.1µs | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   6.4% |  65.0ms |     618 |   0.1ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   4.3% |  44.3ms |     617 |   0.1ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |
|   3.9% |  39.5ms | 116,050 |   0.3µs | `checkOffsetCapture`  | `Composer\Pcre\Preg`                           |

###### Standard library

|    % |   Time |   Calls |   Mean | Function                | Location                     |
| ---: | -----: | ------: | -----: | ----------------------- | ---------------------------- |
| 4.9% | 49.9ms | 116,194 |  0.4µs | `preg_match`            | `<unknown>`                  |
| 3.9% | 39.6ms |     654 |  0.1ms | `php_strip_whitespace`  | `<unknown>`                  |
| 3.4% | 35.0ms |   2,833 | 12.4µs | `next`                  | `FilterIterator`             |
| 3.0% | 30.9ms |  92,933 |  0.3µs | `strlen`                | `<unknown>`                  |
| 1.1% | 11.0ms |  31,418 |  0.3µs | `substr`                | `<unknown>`                  |
| 1.0% | 10.6ms |   1,319 |  8.0µs | `preg_match_all`        | `<unknown>`                  |
| 0.6% |  6.1ms |  16,713 |  0.4µs | `strpos`                | `<unknown>`                  |
| 0.3% |  3.4ms |     837 |  4.0µs | `hasChildren`           | `RecursiveDirectoryIterator` |
| 0.3% |  3.2ms |      47 |  0.1ms | `stream_select`         | `<unknown>`                  |
| 0.3% |  3.2ms |      10 |  0.3ms | `proc_open`             | `<unknown>`                  |
| 0.3% |  2.9ms |   7,577 |  0.4µs | `strtr`                 | `<unknown>`                  |
| 0.3% |  2.7ms |     149 | 18.1µs | `getChildren`           | `RecursiveDirectoryIterator` |
| 0.3% |  2.6ms |     675 |  3.8µs | `realpath`              | `<unknown>`                  |
| 0.2% |  2.5ms |      18 |  0.1ms | `stream_get_contents`   | `<unknown>`                  |
| 0.2% |  2.4ms |     152 | 15.7µs | `__construct`           | `RecursiveDirectoryIterator` |
| 0.2% |  1.7ms |   3,198 |  0.5µs | `preg_replace_callback` | `<unknown>`                  |
| 0.2% |  1.7ms |   4,732 |  0.4µs | `dirname`               | `<unknown>`                  |
| 0.2% |  1.6ms |     161 | 10.1µs | `rewind`                | `FilterIterator`             |
| 0.2% |  1.6ms |   5,012 |  0.3µs | `current`               | `IteratorIterator`           |
| 0.1% |  1.5ms |   3,392 |  0.4µs | `explode`               | `<unknown>`                  |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % |  Time | Calls | Caller   | Location    |
| -----: | ----: | ----: | -------- | ----------- |
| 100.0% | 1.01s |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Caller | Location                       |
| -----: | ----: | ----: | ------ | ------------------------------ |
| 100.0% | 1.01s |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % |  Time | Calls | Caller | Location                                |
| -----: | ----: | ----: | ------ | --------------------------------------- |
| 100.0% | 1.01s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % |    Time | Calls | Caller  | Location                       |
| -----: | ------: | ----: | ------- | ------------------------------ |
| 100.0% | 993.3ms |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |    Time | Calls | Caller  | Location                                |
| -----: | ------: | ----: | ------- | --------------------------------------- |
| 100.0% | 992.9ms |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % |    Time | Calls | Caller         | Location                                |
| -----: | ------: | ----: | -------------- | --------------------------------------- |
| 100.0% | 992.9ms |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |    Time | Calls | Caller | Location                                    |
| -----: | ------: | ----: | ------ | ------------------------------------------- |
| 100.0% | 956.1ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % |    Time | Calls | Caller    | Location                               |
| -----: | ------: | ----: | --------- | -------------------------------------- |
| 100.0% | 955.7ms |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % |    Time | Calls | Caller | Location                              |
| -----: | ------: | ----: | ------ | ------------------------------------- |
| 100.0% | 886.0ms |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % |    Time | Calls | Caller      | Location                                       |
| -----: | ------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 827.2ms |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % |    Time | Calls | Caller        | Location                                   |
| -----: | ------: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 763.2ms |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Caller        | Location                                    |
| ----: | ------: | ------: | ------------- | ------------------------------------------- |
| 99.9% | 589.7ms | 107,437 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |   0.5ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Caller            | Location                                       |
| ----: | ------: | ------: | ----------------- | ---------------------------------------------- |
| 97.1% | 513.3ms | 107,467 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  2.3% |  12.0ms |   2,485 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.7% |   3.6ms |     654 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |  28.0µs |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % |    Time |   Calls | Caller                | Location             |
| -----: | ------: | ------: | --------------------- | -------------------- |
| 100.0% | 449.5ms | 110,607 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Caller              | Location             |
| ----: | ------: | ------: | ------------------- | -------------------- |
| 96.3% | 288.1ms | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.7% |  11.1ms |   4,135 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % |    Time |   Calls | Caller  | Location             |
| -----: | ------: | ------: | ------- | -------------------- |
| 100.0% | 129.1ms | 114,742 | `match` | `Composer\Pcre\Preg` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|      % |   Time | Calls | Caller | Location                              |
| -----: | -----: | ----: | ------ | ------------------------------------- |
| 100.0% | 65.0ms |   618 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `preg_match` (`<unknown>`)

|     % |   Time |   Calls | Caller         | Location                                                       |
| ----: | -----: | ------: | -------------- | -------------------------------------------------------------- |
| 97.0% | 48.4ms | 114,742 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
|  2.2% |  1.1ms |   1,342 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  0.3% |  0.2ms |      48 | `validateName` | `Symfony\Component\Console\Command\Command`                    |
|  0.2% |  0.1ms |       4 | `normalize`    | `Composer\Semver\VersionParser`                                |
|  0.2% |  0.1ms |      40 | `parse`        | `JsonSchema\Uri\UriResolver`                                   |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|      % |   Time | Calls | Caller        | Location                              |
| -----: | -----: | ----: | ------------- | ------------------------------------- |
| 100.0% | 44.3ms |   617 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

###### `php_strip_whitespace` (`<unknown>`)

|      % |   Time | Calls | Caller        | Location                                   |
| -----: | -----: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 39.6ms |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `checkOffsetCapture` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Caller     | Location             |
| ----: | -----: | ------: | ---------- | -------------------- |
| 98.8% | 39.0ms | 114,742 | `match`    | `Composer\Pcre\Preg` |
|  1.2% |  0.5ms |   1,308 | `matchAll` | `Composer\Pcre\Preg` |

###### `next` (`FilterIterator`)

|      % |   Time | Calls | Caller      | Location                                       |
| -----: | -----: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 35.0ms |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  86.6% | 30.3ms | 2,179 | `next`      | `FilterIterator`                               |

###### `strlen` (`<unknown>`)

|     % |   Time |  Calls | Caller             | Location                                    |
| ----: | -----: | -----: | ------------------ | ------------------------------------------- |
| 97.0% | 30.0ms | 90,259 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  2.0% |  0.6ms |  1,851 | `findShortestPath` | `Composer\Util\Filesystem`                  |
|  0.8% |  0.3ms |    654 | `__construct`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% | 35.0µs |     97 | `array_filter`     | `<unknown>`                                 |
| <0.1% | 13.0µs |     30 | `skipHeredoc`      | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `substr` (`<unknown>`)

|     % |  Time |  Calls | Caller             | Location                                       |
| ----: | ----: | -----: | ------------------ | ---------------------------------------------- |
| 81.4% | 8.9ms | 25,610 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  6.0% | 0.7ms |  1,868 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  3.8% | 0.4ms |  1,234 | `findShortestPath` | `Composer\Util\Filesystem`                     |
|  2.3% | 0.2ms |    654 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.2% | 0.2ms |    654 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_match_all` (`<unknown>`)

|     % |   Time | Calls | Caller                  | Location                                              |
| ----: | -----: | ----: | ----------------------- | ----------------------------------------------------- |
| 99.1% | 10.5ms | 1,308 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  0.7% |  0.1ms |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.2% | 25.0µs |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `strpos` (`<unknown>`)

|     % |  Time | Calls | Caller             | Location                                       |
| ----: | ----: | ----: | ------------------ | ---------------------------------------------- |
| 29.6% | 1.8ms | 4,970 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| 28.0% | 1.7ms | 4,709 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 17.5% | 1.1ms | 3,100 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
|  8.8% | 0.5ms | 1,308 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  8.2% | 0.5ms | 1,308 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `hasChildren` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 3.4ms |   837 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `stream_select` (`<unknown>`)

|     % |   Time | Calls | Caller         | Location                                        |
| ----: | -----: | ----: | -------------- | ----------------------------------------------- |
| 98.7% |  3.2ms |    39 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes`     |
|  1.3% | 43.0µs |     8 | `write`        | `Symfony\Component\Process\Pipes\AbstractPipes` |

###### `proc_open` (`<unknown>`)

|     % |  Time | Calls | Caller            | Location                             |
| ----: | ----: | ----: | ----------------- | ------------------------------------ |
| 76.5% | 2.4ms |     8 | `start`           | `Symfony\Component\Process\Process`  |
| 23.5% | 0.7ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `strtr` (`<unknown>`)

|     % |  Time | Calls | Caller             | Location                                       |
| ----: | ----: | ----: | ------------------ | ---------------------------------------------- |
| 41.3% | 1.2ms | 3,475 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 30.7% | 0.9ms | 2,485 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  9.4% | 0.3ms |   654 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  8.6% | 0.3ms |   619 | `addClass`         | `Composer\ClassMapGenerator\ClassMap`          |
|  4.7% | 0.1ms |     1 | `getStaticFile`    | `Composer\Autoload\AutoloadGenerator`          |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 2.7ms |   149 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `realpath` (`<unknown>`)

|     % |   Time | Calls | Caller           | Location                                                  |
| ----: | -----: | ----: | ---------------- | --------------------------------------------------------- |
| 98.5% |  2.5ms |   657 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator`            |
|  0.5% | 12.0µs |     1 | `configure`      | `Symfony\Component\Console\Command\DumpCompletionCommand` |
|  0.3% |  8.0µs |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`                     |
|  0.2% |  6.0µs |     5 | `createComposer` | `Composer\Factory`                                        |
|  0.2% |  6.0µs |     4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`                     |

###### `stream_get_contents` (`<unknown>`)

|     % |   Time | Calls | Caller            | Location                             |
| ----: | -----: | ----: | ----------------- | ------------------------------------ |
| 99.5% |  2.5ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |
|  0.4% | 10.0µs |     8 | `getOutput`       | `Symfony\Component\Process\Process`  |
|  0.1% |  3.0µs |     8 | `getErrorOutput`  | `Symfony\Component\Process\Process`  |

###### `__construct` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 2.4ms |   152 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `preg_replace_callback` (`<unknown>`)

|     % |  Time | Calls | Caller                | Location                            |
| ----: | ----: | ----: | --------------------- | ----------------------------------- |
| 96.0% | 1.6ms | 3,191 | `replaceCallback`     | `Composer\Pcre\Preg`                |
|  4.0% | 0.1ms |     7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `dirname` (`<unknown>`)

|     % |  Time | Calls | Caller                      | Location                              |
| ----: | ----: | ----: | --------------------------- | ------------------------------------- |
| 99.0% | 1.6ms | 4,709 | `findShortestPath`          | `Composer\Util\Filesystem`            |
|  0.4% | 7.0µs |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator` |
|  0.4% | 6.0µs |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`          |
|  0.1% | 1.0µs |     1 | `createComposer`            | `Composer\Factory`                    |
|  0.1% | 1.0µs |     1 | `findShortestPathCode`      | `Composer\Util\Filesystem`            |

###### `rewind` (`FilterIterator`)

|     % |  Time | Calls | Caller      | Location                                       |
| ----: | ----: | ----: | ----------- | ---------------------------------------------- |
| 81.9% | 1.3ms |   146 | `next`      | `FilterIterator`                               |
| 18.1% | 0.3ms |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 15.6% | 0.3ms |    12 | `rewind`    | `FilterIterator`                               |

###### `current` (`IteratorIterator`)

|     % |  Time | Calls | Caller      | Location                                                   |
| ----: | ----: | ----: | ----------- | ---------------------------------------------------------- |
| 43.4% | 0.7ms | 2,167 | `next`      | `FilterIterator`                                           |
| 16.1% | 0.3ms |   837 | `accept`    | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |
| 14.8% | 0.2ms |   654 | `accept`    | `Symfony\Component\Finder\Iterator\PathFilterIterator`     |
| 12.9% | 0.2ms |   688 | `accept`    | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |
| 12.8% | 0.2ms |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator`             |

###### `explode` (`<unknown>`)

|     % |   Time | Calls | Caller                | Location                                          |
| ----: | -----: | ----: | --------------------- | ------------------------------------------------- |
| 68.6% |  1.0ms | 2,485 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 24.0% |  0.4ms |   654 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  5.3% |  0.1ms |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  1.1% | 16.0µs |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.5% |  7.0µs |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % |  Time | Calls | Callee            | Location                                  |
| ----: | ----: | ----: | ----------------- | ----------------------------------------- |
| 99.5% | 1.01s |     1 | `run`             | `Composer\Console\Application`            |
|  0.2% | 1.9ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.2% | 1.8ms |     1 | `includeIfExists` | `<unknown>`                               |
|  0.1% | 0.9ms |     1 | `__construct`     | `Composer\Console\Application`            |
|  0.1% | 0.5ms |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % |  Time | Calls | Callee | Location                                |
| -----: | ----: | ----: | ------ | --------------------------------------- |
| 100.0% | 1.01s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|     % |   Time | Calls | Callee        | Location                                |
| ----: | -----: | ----: | ------------- | --------------------------------------- |
| 99.6% |  1.01s |     1 | `doRun`       | `Composer\Console\Application`          |
|  0.2% |  1.9ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
|  0.2% |  1.6ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
| <0.1% |  0.1ms |     1 | `configureIO` | `Symfony\Component\Console\Application` |
| <0.1% | 30.0µs |     2 | `putenv`      | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % |    Time | Calls | Callee               | Location                                     |
| ----: | ------: | ----: | -------------------- | -------------------------------------------- |
| 98.2% | 993.3ms |     1 | `doRun`              | `Symfony\Component\Console\Application`      |
|  1.5% |  14.8ms |     2 | `find`               | `Symfony\Component\Console\Application`      |
|  0.2% |   2.4ms |     9 | `loadClass`          | `Composer\Autoload\ClassLoader`              |
| <0.1% |   0.2ms |     2 | `call`               | `Composer\Util\Silencer`                     |
| <0.1% |  35.0µs |     6 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % |    Time | Calls | Callee               | Location                                     |
| -----: | ------: | ----: | -------------------- | -------------------------------------------- |
| 100.0% | 992.9ms |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
|  <0.1% |   0.2ms |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
|  <0.1% |   0.1ms |     1 | `find`               | `Symfony\Component\Console\Application`      |
|  <0.1% |   0.1ms |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
|  <0.1% |  10.0µs |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |    Time | Calls | Callee         | Location                                     |
| -----: | ------: | ----: | -------------- | -------------------------------------------- |
| 100.0% | 992.9ms |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |   6.0µs |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|  <0.1% |   1.0µs |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % |    Time | Calls | Callee                       | Location                                    |
| ----: | ------: | ----: | ---------------------------- | ------------------------------------------- |
| 96.3% | 956.1ms |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  3.7% |  36.6ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |   0.2ms |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |  23.0µs |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% |   8.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |    Time | Calls | Callee      | Location                                   |
| -----: | ------: | ----: | ----------- | ------------------------------------------ |
| 100.0% | 955.7ms |     1 | `dump`      | `Composer\Autoload\AutoloadGenerator`      |
|  <0.1% |   0.2ms |     2 | `write`     | `Composer\IO\ConsoleIO`                    |
|  <0.1% |  40.0µs |     9 | `getOption` | `Symfony\Component\Console\Input\Input`    |
|  <0.1% |  37.0µs |     1 | `dispatch`  | `Composer\EventDispatcher\EventDispatcher` |
|  <0.1% |  33.0µs |     1 | `loadClass` | `Composer\Autoload\ClassLoader`            |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % |    Time | Calls | Callee                      | Location                                       |
| ----: | ------: | ----: | --------------------------- | ---------------------------------------------- |
| 92.7% | 886.0ms |     3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  6.8% |  65.0ms |   618 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% |   1.5ms |     1 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
| <0.1% |   0.5ms |     6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
| <0.1% |   0.3ms |   618 | `var_export`                | `<unknown>`                                    |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % |    Time | Calls | Callee           | Location                                       |
| ----: | ------: | ----: | ---------------- | ---------------------------------------------- |
| 93.4% | 827.2ms |   654 | `findClasses`    | `Composer\ClassMapGenerator\PhpFileParser`     |
|  4.0% |  35.0ms |   654 | `next`           | `FilterIterator`                               |
|  1.1% |   9.7ms |   654 | `normalizePath`  | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |   2.5ms |   657 | `realpath`       | `<unknown>`                                    |
|  0.2% |   1.8ms |   654 | `isAbsolutePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % |    Time | Calls | Callee                 | Location                                    |
| ----: | ------: | ----: | ---------------------- | ------------------------------------------- |
| 92.3% | 763.2ms |   654 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  4.8% |  39.6ms |   654 | `php_strip_whitespace` | `<unknown>`                                 |
|  1.3% |  10.9ms |   654 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  0.6% |   4.9ms |   654 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.1% |   0.8ms |   654 | `__construct`          | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Callee       | Location                                    |
| ----: | ------: | ------: | ------------ | ------------------------------------------- |
| 77.3% | 589.7ms | 107,437 | `match`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  3.9% |  30.0ms |  90,259 | `strlen`     | `<unknown>`                                 |
|  2.2% |  16.4ms |  23,541 | `skipString` | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.2% |   8.9ms |  25,610 | `substr`     | `<unknown>`                                 |
|  0.3% |   2.3ms |     599 | `isMatch`    | `Composer\Pcre\Preg`                        |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Callee                | Location             |
| ----: | ------: | ------: | --------------------- | -------------------- |
| 87.0% | 513.3ms | 107,467 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Callee              | Location             |
| ----: | ------: | ------: | ------------------- | -------------------- |
| 85.0% | 449.5ms | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Callee                  | Location             |
| ----: | ------: | ------: | ----------------------- | -------------------- |
| 64.1% | 288.1ms | 110,607 | `match`                 | `Composer\Pcre\Preg` |
|  8.5% |  38.2ms | 110,607 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Callee               | Location             |
| ----: | ------: | ------: | -------------------- | -------------------- |
| 43.2% | 129.1ms | 114,742 | `pregMatch`          | `Composer\Pcre\Preg` |
| 13.0% |  39.0ms | 114,742 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Callee       | Location    |
| ----: | -----: | ------: | ------------ | ----------- |
| 37.5% | 48.4ms | 114,742 | `preg_match` | `<unknown>` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|     % |   Time | Calls | Callee             | Location                   |
| ----: | -----: | ----: | ------------------ | -------------------------- |
| 68.2% | 44.3ms |   617 | `findShortestPath` | `Composer\Util\Filesystem` |
| 23.5% | 15.3ms | 1,235 | `normalizePath`    | `Composer\Util\Filesystem` |
|  3.5% |  2.3ms | 1,235 | `isAbsolutePath`   | `Composer\Util\Filesystem` |
|  0.7% |  0.5ms | 1,236 | `strpos`           | `<unknown>`                |
|  0.5% |  0.3ms |   618 | `var_export`       | `<unknown>`                |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|     % |   Time | Calls | Callee           | Location                   |
| ----: | -----: | ----: | ---------------- | -------------------------- |
| 34.9% | 15.5ms | 1,234 | `normalizePath`  | `Composer\Util\Filesystem` |
| 25.6% | 11.3ms | 3,475 | `isMatch`        | `Composer\Pcre\Preg`       |
|  3.9% |  1.7ms | 4,709 | `strpos`         | `<unknown>`                |
|  3.7% |  1.6ms | 4,709 | `dirname`        | `<unknown>`                |
|  2.8% |  1.3ms | 1,234 | `isAbsolutePath` | `Composer\Util\Filesystem` |

###### `next` (`FilterIterator`)

|     % |   Time | Calls | Callee        | Location                                                           |
| ----: | -----: | ----: | ------------- | ------------------------------------------------------------------ |
| 86.6% | 30.3ms | 2,179 | `next`        | `FilterIterator`                                                   |
| 14.0% |  4.9ms |   831 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  9.8% |  3.4ms |   146 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  8.3% |  2.9ms |   685 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |
|  7.6% |  2.7ms |   685 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `getChildren` (`RecursiveDirectoryIterator`)

|     % |  Time | Calls | Callee        | Location                                                       |
| ----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 93.3% | 2.5ms |   149 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `preg_replace_callback` (`<unknown>`)

|    % |  Time | Calls | Callee               | Location          |
| ---: | ----: | ----: | -------------------- | ----------------- |
| 5.7% | 0.1ms |     3 | `Composer\{closure}` | `Composer\Config` |

###### `rewind` (`FilterIterator`)

|     % |  Time | Calls | Callee    | Location                                                           |
| ----: | ----: | ----: | --------- | ------------------------------------------------------------------ |
| 40.1% | 0.7ms |   152 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 15.6% | 0.3ms |    12 | `rewind`  | `FilterIterator`                                                   |
| 11.1% | 0.2ms |   152 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  4.4% | 0.1ms |   152 | `rewind`  | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  4.1% | 0.1ms |   152 | `key`     | `FilesystemIterator`                                               |

## CPU

### Hottest functions

#### Self CPU time

Functions with the most CPU time spent within the function body, excluding callees.

|     % | CPU time |   Calls |   Mean | Function                | Location                                    |
| ----: | -------: | ------: | -----: | ----------------------- | ------------------------------------------- |
| 12.6% |  127.8ms | 114,742 |  1.1µs | `match`                 | `Composer\Pcre\Preg`                        |
| 11.9% |  120.9ms | 110,607 |  1.1µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                        |
| 10.7% |  108.1ms |     654 |  0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  8.0% |   81.5ms | 114,742 |  0.7µs | `pregMatch`             | `Composer\Pcre\Preg`                        |
|  7.9% |   80.2ms | 110,607 |  0.7µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                        |
|  7.5% |   76.4ms | 107,467 |  0.7µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  5.1% |   52.0ms | 116,194 |  0.4µs | `preg_match`            | `<unknown>`                                 |
|  4.2% |   42.2ms | 116,050 |  0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                        |
|  4.0% |   40.6ms | 110,607 |  0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                        |
|  3.9% |   39.7ms |     654 |  0.1ms | `php_strip_whitespace`  | `<unknown>`                                 |
|  3.2% |   32.5ms |  92,933 |  0.4µs | `strlen`                | `<unknown>`                                 |
|  3.0% |   30.4ms |     225 |  0.1ms | `{closure}`             | `Composer\Autoload`                         |
|  1.6% |   16.2ms |  23,541 |  0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.2% |   11.8ms |  31,418 |  0.4µs | `substr`                | `<unknown>`                                 |
|  1.0% |   10.6ms |   1,319 |  8.1µs | `preg_match_all`        | `<unknown>`                                 |
|  0.9% |    9.3ms |   2,833 |  3.3µs | `next`                  | `FilterIterator`                            |
|  0.9% |    9.2ms |     617 | 14.9µs | `findShortestPath`      | `Composer\Util\Filesystem`                  |
|  0.9% |    8.8ms |   2,485 |  3.6µs | `normalizePath`         | `Composer\Util\Filesystem`                  |
|  0.6% |    6.5ms |  16,713 |  0.4µs | `strpos`                | `<unknown>`                                 |
|  0.5% |    4.8ms |     654 |  7.4µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`  |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|     % | CPU time |   Calls |   Mean | Function                | Location                                       |
| ----: | -------: | ------: | -----: | ----------------------- | ---------------------------------------------- |
| 12.6% |  127.8ms | 114,742 |  1.1µs | `match`                 | `Composer\Pcre\Preg`                           |
| 11.9% |  120.9ms | 110,607 |  1.1µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
| 10.7% |  108.1ms |     654 |  0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  8.0% |   81.5ms | 114,742 |  0.7µs | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  7.9% |   80.2ms | 110,607 |  0.7µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  7.5% |   76.4ms | 107,467 |  0.7µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  4.2% |   42.2ms | 116,050 |  0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  4.0% |   40.6ms | 110,607 |  0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  3.0% |   30.4ms |     225 |  0.1ms | `{closure}`             | `Composer\Autoload`                            |
|  1.6% |   16.2ms |  23,541 |  0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  0.9% |    9.2ms |     617 | 14.9µs | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  0.9% |    8.8ms |   2,485 |  3.6µs | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  0.5% |    4.8ms |     654 |  7.4µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.4% |    4.6ms |       3 |  1.5ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.4% |    3.7ms |   3,191 |  1.2µs | `replaceCallback`       | `Composer\Pcre\Preg`                           |
|  0.3% |    3.1ms |   4,135 |  0.7µs | `isMatch`               | `Composer\Pcre\Preg`                           |
|  0.3% |    2.9ms |     654 |  4.4µs | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |    2.5ms |   1,308 |  1.9µs | `matchAll`              | `Composer\Pcre\Preg`                           |
|  0.2% |    2.3ms |   2,483 |  0.9µs | `isAbsolutePath`        | `Composer\Util\Filesystem`                     |
|  0.2% |    2.1ms |     618 |  3.5µs | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`          |

###### Standard library

|    % | CPU time |   Calls |   Mean | Function                | Location                     |
| ---: | -------: | ------: | -----: | ----------------------- | ---------------------------- |
| 5.1% |   52.0ms | 116,194 |  0.4µs | `preg_match`            | `<unknown>`                  |
| 3.9% |   39.7ms |     654 |  0.1ms | `php_strip_whitespace`  | `<unknown>`                  |
| 3.2% |   32.5ms |  92,933 |  0.4µs | `strlen`                | `<unknown>`                  |
| 1.2% |   11.8ms |  31,418 |  0.4µs | `substr`                | `<unknown>`                  |
| 1.0% |   10.6ms |   1,319 |  8.1µs | `preg_match_all`        | `<unknown>`                  |
| 0.9% |    9.3ms |   2,833 |  3.3µs | `next`                  | `FilterIterator`             |
| 0.6% |    6.5ms |  16,713 |  0.4µs | `strpos`                | `<unknown>`                  |
| 0.3% |    3.5ms |     837 |  4.1µs | `hasChildren`           | `RecursiveDirectoryIterator` |
| 0.3% |    3.2ms |      10 |  0.3ms | `proc_open`             | `<unknown>`                  |
| 0.3% |    3.1ms |   7,577 |  0.4µs | `strtr`                 | `<unknown>`                  |
| 0.3% |    2.6ms |     675 |  3.9µs | `realpath`              | `<unknown>`                  |
| 0.2% |    2.4ms |     152 | 15.9µs | `__construct`           | `RecursiveDirectoryIterator` |
| 0.2% |    1.9ms |   5,012 |  0.4µs | `current`               | `IteratorIterator`           |
| 0.2% |    1.8ms |   4,732 |  0.4µs | `dirname`               | `<unknown>`                  |
| 0.2% |    1.7ms |   3,198 |  0.5µs | `preg_replace_callback` | `<unknown>`                  |
| 0.2% |    1.5ms |   3,392 |  0.5µs | `explode`               | `<unknown>`                  |
| 0.1% |    1.4ms |   3,834 |  0.4µs | `valid`                 | `IteratorIterator`           |
| 0.1% |    1.3ms |   3,272 |  0.4µs | `implode`               | `<unknown>`                  |
| 0.1% |    1.2ms |     240 |  5.0µs | `file_exists`           | `<unknown>`                  |
| 0.1% |    1.2ms |   3,197 |  0.4µs | `is_scalar`             | `<unknown>`                  |

#### Total CPU time

Functions with the most CPU time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % | CPU time |   Calls |    Mean | Function              | Location                                       |
| -----: | -------: | ------: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |    1.01s |       1 |   1.01s | `main()`              | `<unknown>`                                    |
|  99.5% |    1.01s |       1 |   1.01s | `run`                 | `Composer\Console\Application`                 |
|  99.5% |    1.01s |       1 |   1.01s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.4% |    1.01s |       1 |   1.01s | `doRun`               | `Composer\Console\Application`                 |
|  97.6% |  990.2ms |       1 | 990.2ms | `doRun`               | `Symfony\Component\Console\Application`        |
|  97.6% |  989.8ms |       1 | 989.8ms | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  97.6% |  989.8ms |       1 | 989.8ms | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  94.2% |  956.0ms |       1 | 956.0ms | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  94.2% |  955.7ms |       1 | 955.7ms | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  87.3% |  886.0ms |       3 | 295.3ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  81.5% |  827.2ms |     654 |   1.3ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  75.2% |  763.2ms |     654 |   1.2ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  58.4% |  592.7ms | 107,467 |   5.5µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  52.4% |  531.8ms | 110,607 |   4.8µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  44.5% |  451.6ms | 110,607 |   4.1µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  29.7% |  301.3ms | 114,742 |   2.6µs | `match`               | `Composer\Pcre\Preg`                           |
|  13.0% |  131.9ms | 114,742 |   1.1µs | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   6.4% |   65.1ms |     618 |   0.1ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   5.1% |   52.0ms | 116,194 |   0.4µs | `preg_match`          | `<unknown>`                                    |
|   4.4% |   44.4ms |     617 |   0.1ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|      % | CPU time |   Calls |    Mean | Function              | Location                                       |
| -----: | -------: | ------: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |    1.01s |       1 |   1.01s | `main()`              | `<unknown>`                                    |
|  99.5% |    1.01s |       1 |   1.01s | `run`                 | `Composer\Console\Application`                 |
|  99.5% |    1.01s |       1 |   1.01s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.4% |    1.01s |       1 |   1.01s | `doRun`               | `Composer\Console\Application`                 |
|  97.6% |  990.2ms |       1 | 990.2ms | `doRun`               | `Symfony\Component\Console\Application`        |
|  97.6% |  989.8ms |       1 | 989.8ms | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  97.6% |  989.8ms |       1 | 989.8ms | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  94.2% |  956.0ms |       1 | 956.0ms | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  94.2% |  955.7ms |       1 | 955.7ms | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  87.3% |  886.0ms |       3 | 295.3ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  81.5% |  827.2ms |     654 |   1.3ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  75.2% |  763.2ms |     654 |   1.2ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  58.4% |  592.7ms | 107,467 |   5.5µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  52.4% |  531.8ms | 110,607 |   4.8µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  44.5% |  451.6ms | 110,607 |   4.1µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  29.7% |  301.3ms | 114,742 |   2.6µs | `match`               | `Composer\Pcre\Preg`                           |
|  13.0% |  131.9ms | 114,742 |   1.1µs | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   6.4% |   65.1ms |     618 |   0.1ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   4.4% |   44.4ms |     617 |   0.1ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |
|   4.2% |   42.2ms | 116,050 |   0.4µs | `checkOffsetCapture`  | `Composer\Pcre\Preg`                           |

###### Standard library

|    % | CPU time |   Calls |   Mean | Function                | Location                     |
| ---: | -------: | ------: | -----: | ----------------------- | ---------------------------- |
| 5.1% |   52.0ms | 116,194 |  0.4µs | `preg_match`            | `<unknown>`                  |
| 3.9% |   39.7ms |     654 |  0.1ms | `php_strip_whitespace`  | `<unknown>`                  |
| 3.5% |   35.1ms |   2,833 | 12.4µs | `next`                  | `FilterIterator`             |
| 3.2% |   32.5ms |  92,933 |  0.4µs | `strlen`                | `<unknown>`                  |
| 1.2% |   11.8ms |  31,418 |  0.4µs | `substr`                | `<unknown>`                  |
| 1.0% |   10.6ms |   1,319 |  8.1µs | `preg_match_all`        | `<unknown>`                  |
| 0.6% |    6.5ms |  16,713 |  0.4µs | `strpos`                | `<unknown>`                  |
| 0.3% |    3.5ms |     837 |  4.1µs | `hasChildren`           | `RecursiveDirectoryIterator` |
| 0.3% |    3.2ms |      10 |  0.3ms | `proc_open`             | `<unknown>`                  |
| 0.3% |    3.1ms |   7,577 |  0.4µs | `strtr`                 | `<unknown>`                  |
| 0.3% |    2.7ms |     149 | 18.1µs | `getChildren`           | `RecursiveDirectoryIterator` |
| 0.3% |    2.6ms |     675 |  3.9µs | `realpath`              | `<unknown>`                  |
| 0.2% |    2.4ms |     152 | 15.9µs | `__construct`           | `RecursiveDirectoryIterator` |
| 0.2% |    1.9ms |   5,012 |  0.4µs | `current`               | `IteratorIterator`           |
| 0.2% |    1.8ms |   3,198 |  0.6µs | `preg_replace_callback` | `<unknown>`                  |
| 0.2% |    1.8ms |   4,732 |  0.4µs | `dirname`               | `<unknown>`                  |
| 0.2% |    1.6ms |     161 | 10.1µs | `rewind`                | `FilterIterator`             |
| 0.2% |    1.5ms |   3,392 |  0.5µs | `explode`               | `<unknown>`                  |
| 0.1% |    1.4ms |   3,834 |  0.4µs | `valid`                 | `IteratorIterator`           |
| 0.1% |    1.3ms |   3,272 |  0.4µs | `implode`               | `<unknown>`                  |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % | CPU time | Calls | Caller   | Location    |
| -----: | -------: | ----: | -------- | ----------- |
| 100.0% |    1.01s |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Caller | Location                       |
| -----: | -------: | ----: | ------ | ------------------------------ |
| 100.0% |    1.01s |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % | CPU time | Calls | Caller | Location                                |
| -----: | -------: | ----: | ------ | --------------------------------------- |
| 100.0% |    1.01s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Caller  | Location                       |
| -----: | -------: | ----: | ------- | ------------------------------ |
| 100.0% |  990.2ms |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Caller  | Location                                |
| -----: | -------: | ----: | ------- | --------------------------------------- |
| 100.0% |  989.8ms |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | CPU time | Calls | Caller         | Location                                |
| -----: | -------: | ----: | -------------- | --------------------------------------- |
| 100.0% |  989.8ms |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | CPU time | Calls | Caller | Location                                    |
| -----: | -------: | ----: | ------ | ------------------------------------------- |
| 100.0% |  956.0ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | CPU time | Calls | Caller    | Location                               |
| -----: | -------: | ----: | --------- | -------------------------------------- |
| 100.0% |  955.7ms |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | CPU time | Calls | Caller | Location                              |
| -----: | -------: | ----: | ------ | ------------------------------------- |
| 100.0% |  886.0ms |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | CPU time | Calls | Caller      | Location                                       |
| -----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |  827.2ms |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | CPU time | Calls | Caller        | Location                                   |
| -----: | -------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |  763.2ms |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | CPU time |   Calls | Caller        | Location                                    |
| ----: | -------: | ------: | ------------- | ------------------------------------------- |
| 99.9% |  592.2ms | 107,437 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |    0.5ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Caller            | Location                                       |
| ----: | -------: | ------: | ----------------- | ---------------------------------------------- |
| 97.1% |  516.3ms | 107,467 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  2.3% |   12.0ms |   2,485 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.7% |    3.6ms |     654 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |   28.0µs |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | CPU time |   Calls | Caller                | Location             |
| -----: | -------: | ------: | --------------------- | -------------------- |
| 100.0% |  451.6ms | 110,607 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Caller              | Location             |
| ----: | -------: | ------: | ------------------- | -------------------- |
| 96.3% |  290.1ms | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.7% |   11.2ms |   4,135 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | CPU time |   Calls | Caller  | Location             |
| -----: | -------: | ------: | ------- | -------------------- |
| 100.0% |  131.9ms | 114,742 | `match` | `Composer\Pcre\Preg` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|      % | CPU time | Calls | Caller | Location                              |
| -----: | -------: | ----: | ------ | ------------------------------------- |
| 100.0% |   65.1ms |   618 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `preg_match` (`<unknown>`)

|     % | CPU time |   Calls | Caller         | Location                                                       |
| ----: | -------: | ------: | -------------- | -------------------------------------------------------------- |
| 96.9% |   50.4ms | 114,742 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
|  2.3% |    1.2ms |   1,342 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  0.3% |    0.2ms |      48 | `validateName` | `Symfony\Component\Console\Command\Command`                    |
|  0.2% |    0.1ms |      40 | `parse`        | `JsonSchema\Uri\UriResolver`                                   |
|  0.2% |    0.1ms |       4 | `normalize`    | `Composer\Semver\VersionParser`                                |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|      % | CPU time | Calls | Caller        | Location                              |
| -----: | -------: | ----: | ------------- | ------------------------------------- |
| 100.0% |   44.4ms |   617 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

###### `checkOffsetCapture` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Caller     | Location             |
| ----: | -------: | ------: | ---------- | -------------------- |
| 98.7% |   41.6ms | 114,742 | `match`    | `Composer\Pcre\Preg` |
|  1.3% |    0.6ms |   1,308 | `matchAll` | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | CPU time | Calls | Caller        | Location                                   |
| -----: | -------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |   39.7ms |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `next` (`FilterIterator`)

|      % | CPU time | Calls | Caller      | Location                                       |
| -----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |   35.1ms |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  86.7% |   30.4ms | 2,179 | `next`      | `FilterIterator`                               |

###### `strlen` (`<unknown>`)

|     % | CPU time |  Calls | Caller             | Location                                    |
| ----: | -------: | -----: | ------------------ | ------------------------------------------- |
| 97.0% |   31.6ms | 90,259 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.9% |    0.6ms |  1,851 | `findShortestPath` | `Composer\Util\Filesystem`                  |
|  0.8% |    0.3ms |    654 | `__construct`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |   31.0µs |     97 | `array_filter`     | `<unknown>`                                 |
| <0.1% |   11.0µs |     30 | `skipHeredoc`      | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `substr` (`<unknown>`)

|     % | CPU time |  Calls | Caller             | Location                                       |
| ----: | -------: | -----: | ------------------ | ---------------------------------------------- |
| 79.9% |    9.4ms | 25,610 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  6.3% |    0.7ms |  1,868 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  4.0% |    0.5ms |  1,234 | `findShortestPath` | `Composer\Util\Filesystem`                     |
|  2.6% |    0.3ms |    654 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.3% |    0.3ms |    617 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |

###### `preg_match_all` (`<unknown>`)

|     % | CPU time | Calls | Caller                  | Location                                              |
| ----: | -------: | ----: | ----------------------- | ----------------------------------------------------- |
| 99.1% |   10.5ms | 1,308 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  0.7% |    0.1ms |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.2% |   24.0µs |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `strpos` (`<unknown>`)

|     % | CPU time | Calls | Caller             | Location                                       |
| ----: | -------: | ----: | ------------------ | ---------------------------------------------- |
| 28.6% |    1.9ms | 4,970 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| 28.0% |    1.8ms | 4,709 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 17.5% |    1.1ms | 3,100 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
|  9.0% |    0.6ms | 1,308 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  8.6% |    0.6ms | 1,308 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `hasChildren` (`RecursiveDirectoryIterator`)

|      % | CPU time | Calls | Caller        | Location                                                       |
| -----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |    3.5ms |   837 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `proc_open` (`<unknown>`)

|     % | CPU time | Calls | Caller            | Location                             |
| ----: | -------: | ----: | ----------------- | ------------------------------------ |
| 76.4% |    2.4ms |     8 | `start`           | `Symfony\Component\Process\Process`  |
| 23.6% |    0.8ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `strtr` (`<unknown>`)

|     % | CPU time | Calls | Caller             | Location                                       |
| ----: | -------: | ----: | ------------------ | ---------------------------------------------- |
| 40.3% |    1.2ms | 3,475 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 31.8% |    1.0ms | 2,485 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  9.6% |    0.3ms |   619 | `addClass`         | `Composer\ClassMapGenerator\ClassMap`          |
|  8.0% |    0.2ms |   654 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  4.4% |    0.1ms |     1 | `getStaticFile`    | `Composer\Autoload\AutoloadGenerator`          |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % | CPU time | Calls | Caller        | Location                                                       |
| -----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |    2.7ms |   149 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `realpath` (`<unknown>`)

|     % | CPU time | Calls | Caller           | Location                                                  |
| ----: | -------: | ----: | ---------------- | --------------------------------------------------------- |
| 98.4% |    2.6ms |   657 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator`            |
|  0.5% |   12.0µs |     1 | `configure`      | `Symfony\Component\Console\Command\DumpCompletionCommand` |
|  0.3% |    9.0µs |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`                     |
|  0.3% |    7.0µs |     5 | `createComposer` | `Composer\Factory`                                        |
|  0.3% |    7.0µs |     1 | `translate`      | `JsonSchema\Uri\UriRetriever`                             |

###### `__construct` (`RecursiveDirectoryIterator`)

|      % | CPU time | Calls | Caller        | Location                                                       |
| -----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |    2.4ms |   152 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `current` (`IteratorIterator`)

|     % | CPU time | Calls | Caller      | Location                                                   |
| ----: | -------: | ----: | ----------- | ---------------------------------------------------------- |
| 43.0% |    0.8ms | 2,167 | `next`      | `FilterIterator`                                           |
| 18.0% |    0.3ms |   837 | `accept`    | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |
| 14.1% |    0.3ms |   688 | `accept`    | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |
| 12.3% |    0.2ms |   654 | `accept`    | `Symfony\Component\Finder\Iterator\PathFilterIterator`     |
| 12.2% |    0.2ms |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator`             |

###### `preg_replace_callback` (`<unknown>`)

|     % | CPU time | Calls | Caller                | Location                            |
| ----: | -------: | ----: | --------------------- | ----------------------------------- |
| 96.2% |    1.8ms | 3,191 | `replaceCallback`     | `Composer\Pcre\Preg`                |
|  3.8% |    0.1ms |     7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `dirname` (`<unknown>`)

|     % | CPU time | Calls | Caller                      | Location                                       |
| ----: | -------: | ----: | --------------------------- | ---------------------------------------------- |
| 99.3% |    1.8ms | 4,709 | `findShortestPath`          | `Composer\Util\Filesystem`                     |
|  0.3% |    6.0µs |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                   |
|  0.2% |    4.0µs |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |    1.0µs |     1 | `findShortestPathCode`      | `Composer\Util\Filesystem`                     |
|  0.1% |    1.0µs |     1 | `getLoader`                 | `ComposerAutoloaderInitComposerPhar1718050272` |

###### `rewind` (`FilterIterator`)

|     % | CPU time | Calls | Caller      | Location                                       |
| ----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 81.9% |    1.3ms |   146 | `next`      | `FilterIterator`                               |
| 18.1% |    0.3ms |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 15.5% |    0.3ms |    12 | `rewind`    | `FilterIterator`                               |

###### `explode` (`<unknown>`)

|     % | CPU time | Calls | Caller                | Location                                          |
| ----: | -------: | ----: | --------------------- | ------------------------------------------------- |
| 68.9% |    1.1ms | 2,485 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 24.4% |    0.4ms |   654 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  4.7% |    0.1ms |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.9% |   14.0µs |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |
|  0.6% |   10.0µs |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |

###### `valid` (`IteratorIterator`)

|     % | CPU time | Calls | Caller      | Location                                       |
| ----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 82.5% |    1.2ms | 3,159 | `next`      | `FilterIterator`                               |
| 16.9% |    0.2ms |   657 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.6% |    8.0µs |    18 | `rewind`    | `FilterIterator`                               |

###### `implode` (`<unknown>`)

|     % | CPU time | Calls | Caller                    | Location                                       |
| ----: | -------: | ----: | ------------------------- | ---------------------------------------------- |
| 72.4% |    1.0ms | 2,485 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 23.7% |    0.3ms |   654 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.3% |   31.0µs |    89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |
|  0.6% |    8.0µs |    19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |
|  0.1% |    2.0µs |     5 | `doWrite`                 | `Composer\IO\ConsoleIO`                        |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % | CPU time | Calls | Callee            | Location                                  |
| ----: | -------: | ----: | ----------------- | ----------------------------------------- |
| 99.5% |    1.01s |     1 | `run`             | `Composer\Console\Application`            |
|  0.2% |    1.9ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.2% |    1.8ms |     1 | `includeIfExists` | `<unknown>`                               |
|  0.1% |    0.9ms |     1 | `__construct`     | `Composer\Console\Application`            |
|  0.1% |    0.5ms |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % | CPU time | Calls | Callee | Location                                |
| -----: | -------: | ----: | ------ | --------------------------------------- |
| 100.0% |    1.01s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|     % | CPU time | Calls | Callee        | Location                                |
| ----: | -------: | ----: | ------------- | --------------------------------------- |
| 99.9% |    1.01s |     1 | `doRun`       | `Composer\Console\Application`          |
|  0.1% |    0.5ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
| <0.1% |    0.5ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
| <0.1% |    0.1ms |     1 | `configureIO` | `Symfony\Component\Console\Application` |
| <0.1% |   30.0µs |     2 | `putenv`      | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % | CPU time | Calls | Callee               | Location                                     |
| ----: | -------: | ----: | -------------------- | -------------------------------------------- |
| 98.2% |  990.2ms |     1 | `doRun`              | `Symfony\Component\Console\Application`      |
|  1.5% |   14.8ms |     2 | `find`               | `Symfony\Component\Console\Application`      |
|  0.2% |    2.4ms |     9 | `loadClass`          | `Composer\Autoload\ClassLoader`              |
| <0.1% |    0.2ms |     2 | `call`               | `Composer\Util\Silencer`                     |
| <0.1% |   31.0µs |     6 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Callee               | Location                                     |
| -----: | -------: | ----: | -------------------- | -------------------------------------------- |
| 100.0% |  989.8ms |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
|  <0.1% |    0.2ms |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
|  <0.1% |    0.1ms |     1 | `find`               | `Symfony\Component\Console\Application`      |
|  <0.1% |    0.1ms |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
|  <0.1% |   11.0µs |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Callee        | Location                                     |
| -----: | -------: | ----: | ------------- | -------------------------------------------- |
| 100.0% |  989.8ms |     1 | `run`         | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |    7.0µs |     1 | `getIterator` | `Symfony\Component\Console\Helper\HelperSet` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | CPU time | Calls | Callee                       | Location                                    |
| ----: | -------: | ----: | ---------------------------- | ------------------------------------------- |
| 96.6% |  956.0ms |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  3.4% |   33.5ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |    0.2ms |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |   23.0µs |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% |    8.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | CPU time | Calls | Callee      | Location                                   |
| -----: | -------: | ----: | ----------- | ------------------------------------------ |
| 100.0% |  955.7ms |     1 | `dump`      | `Composer\Autoload\AutoloadGenerator`      |
|  <0.1% |    0.2ms |     2 | `write`     | `Composer\IO\ConsoleIO`                    |
|  <0.1% |   42.0µs |     9 | `getOption` | `Symfony\Component\Console\Input\Input`    |
|  <0.1% |   37.0µs |     1 | `dispatch`  | `Composer\EventDispatcher\EventDispatcher` |
|  <0.1% |   33.0µs |     1 | `loadClass` | `Composer\Autoload\ClassLoader`            |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | CPU time | Calls | Callee                      | Location                                       |
| ----: | -------: | ----: | --------------------------- | ---------------------------------------------- |
| 92.7% |  886.0ms |     3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  6.8% |   65.1ms |   618 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% |    1.5ms |     1 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
| <0.1% |    0.5ms |     6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
| <0.1% |    0.3ms |   618 | `var_export`                | `<unknown>`                                    |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % | CPU time | Calls | Callee           | Location                                       |
| ----: | -------: | ----: | ---------------- | ---------------------------------------------- |
| 93.4% |  827.2ms |   654 | `findClasses`    | `Composer\ClassMapGenerator\PhpFileParser`     |
|  4.0% |   35.1ms |   654 | `next`           | `FilterIterator`                               |
|  1.1% |    9.8ms |   654 | `normalizePath`  | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |    2.6ms |   657 | `realpath`       | `<unknown>`                                    |
|  0.2% |    1.9ms |   654 | `isAbsolutePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % | CPU time | Calls | Callee                 | Location                                    |
| ----: | -------: | ----: | ---------------------- | ------------------------------------------- |
| 92.3% |  763.2ms |   654 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  4.8% |   39.7ms |   654 | `php_strip_whitespace` | `<unknown>`                                 |
|  1.3% |   10.9ms |   654 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  0.6% |    5.0ms |   654 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.1% |    0.8ms |   654 | `__construct`          | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | CPU time |   Calls | Callee       | Location                                    |
| ----: | -------: | ------: | ------------ | ------------------------------------------- |
| 77.6% |  592.2ms | 107,437 | `match`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  4.1% |   31.6ms |  90,259 | `strlen`     | `<unknown>`                                 |
|  2.2% |   17.0ms |  23,541 | `skipString` | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.2% |    9.4ms |  25,610 | `substr`     | `<unknown>`                                 |
|  0.3% |    2.3ms |     599 | `isMatch`    | `Composer\Pcre\Preg`                        |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | CPU time |   Calls | Callee                | Location             |
| ----: | -------: | ------: | --------------------- | -------------------- |
| 87.1% |  516.3ms | 107,467 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee              | Location             |
| ----: | -------: | ------: | ------------------- | -------------------- |
| 84.9% |  451.6ms | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee                  | Location             |
| ----: | -------: | ------: | ----------------------- | -------------------- |
| 64.2% |  290.1ms | 110,607 | `match`                 | `Composer\Pcre\Preg` |
|  9.0% |   40.6ms | 110,607 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee               | Location             |
| ----: | -------: | ------: | -------------------- | -------------------- |
| 43.8% |  131.9ms | 114,742 | `pregMatch`          | `Composer\Pcre\Preg` |
| 13.8% |   41.6ms | 114,742 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee       | Location    |
| ----: | -------: | ------: | ------------ | ----------- |
| 38.2% |   50.4ms | 114,742 | `preg_match` | `<unknown>` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|     % | CPU time | Calls | Callee             | Location                   |
| ----: | -------: | ----: | ------------------ | -------------------------- |
| 68.2% |   44.4ms |   617 | `findShortestPath` | `Composer\Util\Filesystem` |
| 23.7% |   15.4ms | 1,235 | `normalizePath`    | `Composer\Util\Filesystem` |
|  3.6% |    2.3ms | 1,235 | `isAbsolutePath`   | `Composer\Util\Filesystem` |
|  0.8% |    0.5ms | 1,236 | `strpos`           | `<unknown>`                |
|  0.5% |    0.3ms |   618 | `var_export`       | `<unknown>`                |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|     % | CPU time | Calls | Callee           | Location                   |
| ----: | -------: | ----: | ---------------- | -------------------------- |
| 35.1% |   15.6ms | 1,234 | `normalizePath`  | `Composer\Util\Filesystem` |
| 25.7% |   11.4ms | 3,475 | `isMatch`        | `Composer\Pcre\Preg`       |
|  4.1% |    1.8ms | 4,709 | `strpos`         | `<unknown>`                |
|  4.0% |    1.8ms | 4,709 | `dirname`        | `<unknown>`                |
|  3.0% |    1.3ms | 1,234 | `isAbsolutePath` | `Composer\Util\Filesystem` |

###### `next` (`FilterIterator`)

|     % | CPU time | Calls | Callee        | Location                                                           |
| ----: | -------: | ----: | ------------- | ------------------------------------------------------------------ |
| 86.7% |   30.4ms | 2,179 | `next`        | `FilterIterator`                                                   |
| 14.0% |    4.9ms |   831 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  9.6% |    3.4ms |   146 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  8.4% |    3.0ms |   685 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |
|  7.7% |    2.7ms |   685 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `getChildren` (`RecursiveDirectoryIterator`)

|     % | CPU time | Calls | Callee        | Location                                                       |
| ----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 94.0% |    2.5ms |   149 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `preg_replace_callback` (`<unknown>`)

|    % | CPU time | Calls | Callee               | Location          |
| ---: | -------: | ----: | -------------------- | ----------------- |
| 5.2% |    0.1ms |     3 | `Composer\{closure}` | `Composer\Config` |

###### `rewind` (`FilterIterator`)

|     % | CPU time | Calls | Callee    | Location                                                           |
| ----: | -------: | ----: | --------- | ------------------------------------------------------------------ |
| 41.0% |    0.7ms |   152 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 15.5% |    0.3ms |    12 | `rewind`  | `FilterIterator`                                                   |
| 12.1% |    0.2ms |   152 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  4.3% |    0.1ms |   152 | `key`     | `FilesystemIterator`                                               |
|  4.1% |    0.1ms |   152 | `rewind`  | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

## Memory growth

### Hottest functions

#### Self memory growth

Functions with the most memory growth within the function body, excluding callees.

|      % | Memory growth |   Calls |      Mean | Function               | Location                                                       |
| -----: | ------------: | ------: | --------: | ---------------------- | -------------------------------------------------------------- |
|  30.7% |      35.8 MiB | 116,194 |     323 B | `preg_match`           | `<unknown>`                                                    |
| -27.2% |     -31.7 MiB | 110,607 |    -301 B | `matchStrictGroups`    | `Composer\Pcre\Preg`                                           |
|  -7.3% |     -8.52 MiB |       3 | -2.84 MiB | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   6.6% |      7.76 MiB |     225 |  35.3 KiB | `{closure}`            | `Composer\Autoload`                                            |
|   5.7% |      6.66 MiB |     837 |  8.15 KiB | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  -2.9% |     -3.37 MiB | 110,607 |     -32 B | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                                           |
|  -2.5% |     -2.89 MiB |     654 | -4.53 KiB | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                     |
|   2.4% |      2.85 MiB |     654 |  4.47 KiB | `php_strip_whitespace` | `<unknown>`                                                    |
|  -2.4% |     -2.75 MiB |   2,833 |  -1,017 B | `next`                 | `FilterIterator`                                               |
|   1.6% |      1.85 MiB |   3,392 |     573 B | `explode`              | `<unknown>`                                                    |
|   1.6% |      1.83 MiB |   1,319 |  1.42 KiB | `preg_match_all`       | `<unknown>`                                                    |
|  -1.2% |     -1.39 MiB |     617 | -2.31 KiB | `findShortestPath`     | `Composer\Util\Filesystem`                                     |
|  -1.0% |     -1.21 MiB |     618 |    -2 KiB | `getPathCode`          | `Composer\Autoload\AutoloadGenerator`                          |
|   1.0% |      1.17 MiB |     149 |  8.05 KiB | `getChildren`          | `RecursiveDirectoryIterator`                                   |
|   1.0% |      1.12 MiB |  31,418 |    37.4 B | `substr`               | `<unknown>`                                                    |
|  -0.5% |      -583 KiB |       1 |  -583 KiB | `dump`                 | `Composer\Autoload\AutoloadGenerator`                          |
|   0.3% |       387 KiB |   1,242 |     319 B | `var_export`           | `<unknown>`                                                    |
|   0.3% |       326 KiB |   4,732 |    70.5 B | `dirname`              | `<unknown>`                                                    |
|   0.2% |       279 KiB |      13 |  21.4 KiB | `file_get_contents`    | `<unknown>`                                                    |
|   0.2% |       256 KiB |       5 |  51.2 KiB | `json_decode`          | `<unknown>`                                                    |

##### Categories

Categories accounting for at least 1.0% of self memory growth.

###### Ours

|      % | Memory growth |   Calls |      Mean | Function              | Location                                                       |
| -----: | ------------: | ------: | --------: | --------------------- | -------------------------------------------------------------- |
| -27.2% |     -31.7 MiB | 110,607 |    -301 B | `matchStrictGroups`   | `Composer\Pcre\Preg`                                           |
|  -7.3% |     -8.52 MiB |       3 | -2.84 MiB | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   6.6% |      7.76 MiB |     225 |  35.3 KiB | `{closure}`           | `Composer\Autoload`                                            |
|   5.7% |      6.66 MiB |     837 |  8.15 KiB | `current`             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  -2.9% |     -3.37 MiB | 110,607 |     -32 B | `isMatchStrictGroups` | `Composer\Pcre\Preg`                                           |
|  -2.5% |     -2.89 MiB |     654 | -4.53 KiB | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  -1.2% |     -1.39 MiB |     617 | -2.31 KiB | `findShortestPath`    | `Composer\Util\Filesystem`                                     |
|  -1.0% |     -1.21 MiB |     618 |    -2 KiB | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`                          |
|  -0.5% |      -583 KiB |       1 |  -583 KiB | `dump`                | `Composer\Autoload\AutoloadGenerator`                          |
|  -0.2% |      -220 KiB |       2 |  -110 KiB | `caFileUsable`        | `Composer\CaBundle\CaBundle`                                   |
|  -0.2% |      -182 KiB |       1 |  -182 KiB | `execute`             | `Composer\Command\DumpAutoloadCommand`                         |
|  -0.1% |      -158 KiB |     654 |    -248 B | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  -0.1% |      -144 KiB |       1 |  -144 KiB | `run`                 | `Symfony\Component\Console\Command\Command`                    |
|   0.1% |       112 KiB |   4,135 |    27.7 B | `isMatch`             | `Composer\Pcre\Preg`                                           |
|   0.1% |       101 KiB |   3,191 |    32.3 B | `replaceCallback`     | `Composer\Pcre\Preg`                                           |
|   0.1% |      61.1 KiB |      34 |   1.8 KiB | `__construct`         | `Symfony\Component\Console\Command\Command`                    |
|  <0.1% |        53 KiB |      10 |   5.3 KiB | `{closure}`           | `<unknown>`                                                    |
| >-0.1% |     -46.2 KiB |     226 |    -209 B | `findFile`            | `Composer\Autoload\ClassLoader`                                |
|  <0.1% |      40.3 KiB |     619 |    66.6 B | `addClass`            | `Composer\ClassMapGenerator\ClassMap`                          |
|  <0.1% |      40.2 KiB |     654 |    62.9 B | `add`                 | `Composer\ClassMapGenerator\FileList`                          |

###### Standard library

|     % | Memory growth |   Calls |     Mean | Function               | Location                     |
| ----: | ------------: | ------: | -------: | ---------------------- | ---------------------------- |
| 30.7% |      35.8 MiB | 116,194 |    323 B | `preg_match`           | `<unknown>`                  |
|  2.4% |      2.85 MiB |     654 | 4.47 KiB | `php_strip_whitespace` | `<unknown>`                  |
| -2.4% |     -2.75 MiB |   2,833 | -1,017 B | `next`                 | `FilterIterator`             |
|  1.6% |      1.85 MiB |   3,392 |    573 B | `explode`              | `<unknown>`                  |
|  1.6% |      1.83 MiB |   1,319 | 1.42 KiB | `preg_match_all`       | `<unknown>`                  |
|  1.0% |      1.17 MiB |     149 | 8.05 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  1.0% |      1.12 MiB |  31,418 |   37.4 B | `substr`               | `<unknown>`                  |
|  0.3% |       387 KiB |   1,242 |    319 B | `var_export`           | `<unknown>`                  |
|  0.3% |       326 KiB |   4,732 |   70.5 B | `dirname`              | `<unknown>`                  |
|  0.2% |       279 KiB |      13 | 21.4 KiB | `file_get_contents`    | `<unknown>`                  |
|  0.2% |       256 KiB |       5 | 51.2 KiB | `json_decode`          | `<unknown>`                  |
|  0.2% |       248 KiB |   3,272 |   77.5 B | `implode`              | `<unknown>`                  |
| -0.1% |      -157 KiB |      32 | -4.9 KiB | `fclose`               | `<unknown>`                  |
|  0.1% |       130 KiB |      15 | 8.63 KiB | `sprintf`              | `<unknown>`                  |
|  0.1% |       129 KiB |      28 | 4.61 KiB | `fread`                | `<unknown>`                  |
|  0.1% |      97.5 KiB |   7,577 |   13.2 B | `strtr`                | `<unknown>`                  |
|  0.1% |      85.6 KiB |      45 |  1.9 KiB | `preg_replace`         | `<unknown>`                  |
|  0.1% |      84.6 KiB |     710 |    122 B | `ltrim`                | `<unknown>`                  |
|  0.1% |      73.9 KiB |   1,674 |   45.2 B | `getFilename`          | `DirectoryIterator`          |
|  0.1% |      69.7 KiB |     837 |   85.3 B | `key`                  | `FilesystemIterator`         |

#### Total memory growth

Functions with the most memory growth within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|     % | Memory growth |   Calls |     Mean | Function            | Location                                                       |
| ----: | ------------: | ------: | -------: | ------------------- | -------------------------------------------------------------- |
| 30.7% |      35.8 MiB | 116,194 |    323 B | `preg_match`        | `<unknown>`                                                    |
| 30.6% |      35.8 MiB | 114,742 |    327 B | `match`             | `Composer\Pcre\Preg`                                           |
| 30.6% |      35.8 MiB | 114,742 |    327 B | `pregMatch`         | `Composer\Pcre\Preg`                                           |
|  7.5% |      8.78 MiB |       1 | 8.78 MiB | `main()`            | `<unknown>`                                                    |
|  6.8% |      7.88 MiB |       1 | 7.88 MiB | `run`               | `Symfony\Component\Console\Application`                        |
|  6.8% |      7.88 MiB |       1 | 7.88 MiB | `run`               | `Composer\Console\Application`                                 |
|  6.7% |      7.87 MiB |       1 | 7.87 MiB | `doRun`             | `Composer\Console\Application`                                 |
|  6.7% |      7.79 MiB |     226 | 35.3 KiB | `loadClass`         | `Composer\Autoload\ClassLoader`                                |
|  6.7% |      7.77 MiB |     225 | 35.3 KiB | `{closure}`         | `Composer\Autoload`                                            |
|  5.8% |      6.76 MiB |     837 | 8.27 KiB | `current`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  4.4% |      5.19 MiB |   2,833 | 1.88 KiB | `next`              | `FilterIterator`                                               |
|  4.2% |      4.93 MiB |       1 | 4.93 MiB | `doRun`             | `Symfony\Component\Console\Application`                        |
|  4.2% |      4.91 MiB |       1 | 4.91 MiB | `doRunCommand`      | `Symfony\Component\Console\Application`                        |
|  4.2% |      4.91 MiB |       1 | 4.91 MiB | `run`               | `Symfony\Component\Console\Command\Command`                    |
|  3.9% |      4.51 MiB |       1 | 4.51 MiB | `initialize`        | `Composer\Command\BaseCommand`                                 |
|  3.9% |       4.5 MiB |       2 | 2.25 MiB | `createComposer`    | `Composer\Factory`                                             |
|  3.9% |       4.5 MiB |       1 |  4.5 MiB | `tryComposer`       | `Composer\Command\BaseCommand`                                 |
|  3.9% |       4.5 MiB |       1 |  4.5 MiB | `getComposer`       | `Composer\Console\Application`                                 |
|  3.9% |       4.5 MiB |       1 |  4.5 MiB | `create`            | `Composer\Factory`                                             |
|  3.3% |      3.83 MiB | 110,607 |   36.4 B | `matchStrictGroups` | `Composer\Pcre\Preg`                                           |

##### Categories

Categories accounting for at least 1.0% of self memory growth.

###### Ours

|     % | Memory growth |   Calls |     Mean | Function            | Location                                                       |
| ----: | ------------: | ------: | -------: | ------------------- | -------------------------------------------------------------- |
| 30.6% |      35.8 MiB | 114,742 |    327 B | `match`             | `Composer\Pcre\Preg`                                           |
| 30.6% |      35.8 MiB | 114,742 |    327 B | `pregMatch`         | `Composer\Pcre\Preg`                                           |
|  7.5% |      8.78 MiB |       1 | 8.78 MiB | `main()`            | `<unknown>`                                                    |
|  6.8% |      7.88 MiB |       1 | 7.88 MiB | `run`               | `Symfony\Component\Console\Application`                        |
|  6.8% |      7.88 MiB |       1 | 7.88 MiB | `run`               | `Composer\Console\Application`                                 |
|  6.7% |      7.87 MiB |       1 | 7.87 MiB | `doRun`             | `Composer\Console\Application`                                 |
|  6.7% |      7.79 MiB |     226 | 35.3 KiB | `loadClass`         | `Composer\Autoload\ClassLoader`                                |
|  6.7% |      7.77 MiB |     225 | 35.3 KiB | `{closure}`         | `Composer\Autoload`                                            |
|  5.8% |      6.76 MiB |     837 | 8.27 KiB | `current`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  4.2% |      4.93 MiB |       1 | 4.93 MiB | `doRun`             | `Symfony\Component\Console\Application`                        |
|  4.2% |      4.91 MiB |       1 | 4.91 MiB | `doRunCommand`      | `Symfony\Component\Console\Application`                        |
|  4.2% |      4.91 MiB |       1 | 4.91 MiB | `run`               | `Symfony\Component\Console\Command\Command`                    |
|  3.9% |      4.51 MiB |       1 | 4.51 MiB | `initialize`        | `Composer\Command\BaseCommand`                                 |
|  3.9% |       4.5 MiB |       2 | 2.25 MiB | `createComposer`    | `Composer\Factory`                                             |
|  3.9% |       4.5 MiB |       1 |  4.5 MiB | `tryComposer`       | `Composer\Command\BaseCommand`                                 |
|  3.9% |       4.5 MiB |       1 |  4.5 MiB | `getComposer`       | `Composer\Console\Application`                                 |
|  3.9% |       4.5 MiB |       1 |  4.5 MiB | `create`            | `Composer\Factory`                                             |
|  3.3% |      3.83 MiB | 110,607 |   36.4 B | `matchStrictGroups` | `Composer\Pcre\Preg`                                           |
|  2.4% |      2.79 MiB |     654 | 4.37 KiB | `findClasses`       | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  2.0% |      2.34 MiB |       3 |  798 KiB | `find`              | `Symfony\Component\Console\Application`                        |

###### Standard library

|     % | Memory growth |   Calls |     Mean | Function               | Location                     |
| ----: | ------------: | ------: | -------: | ---------------------- | ---------------------------- |
| 30.7% |      35.8 MiB | 116,194 |    323 B | `preg_match`           | `<unknown>`                  |
|  4.4% |      5.19 MiB |   2,833 | 1.88 KiB | `next`                 | `FilterIterator`             |
|  2.4% |      2.85 MiB |     654 | 4.47 KiB | `php_strip_whitespace` | `<unknown>`                  |
|  1.6% |      1.85 MiB |   3,392 |    573 B | `explode`              | `<unknown>`                  |
|  1.6% |      1.83 MiB |   1,319 | 1.42 KiB | `preg_match_all`       | `<unknown>`                  |
|  1.1% |      1.27 MiB |     161 | 8.09 KiB | `rewind`               | `FilterIterator`             |
|  1.0% |      1.21 MiB |     149 |  8.3 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  1.0% |      1.12 MiB |  31,418 |   37.4 B | `substr`               | `<unknown>`                  |
|  0.3% |       387 KiB |   1,242 |    319 B | `var_export`           | `<unknown>`                  |
|  0.3% |       326 KiB |   4,732 |   70.5 B | `dirname`              | `<unknown>`                  |
|  0.2% |       279 KiB |      13 | 21.4 KiB | `file_get_contents`    | `<unknown>`                  |
|  0.2% |       256 KiB |       5 | 51.2 KiB | `json_decode`          | `<unknown>`                  |
|  0.2% |       248 KiB |   3,272 |   77.5 B | `implode`              | `<unknown>`                  |
| -0.1% |      -157 KiB |      32 | -4.9 KiB | `fclose`               | `<unknown>`                  |
|  0.1% |       130 KiB |      15 | 8.63 KiB | `sprintf`              | `<unknown>`                  |
|  0.1% |       129 KiB |      28 | 4.61 KiB | `fread`                | `<unknown>`                  |
|  0.1% |      97.5 KiB |   7,577 |   13.2 B | `strtr`                | `<unknown>`                  |
|  0.1% |      85.6 KiB |      45 |  1.9 KiB | `preg_replace`         | `<unknown>`                  |
|  0.1% |      84.6 KiB |     710 |    122 B | `ltrim`                | `<unknown>`                  |
|  0.1% |      73.9 KiB |   1,674 |   45.2 B | `getFilename`          | `DirectoryIterator`          |

##### Callers

Callers with the largest contribution to each function's total memory growth. Inlining can make caller attribution imprecise.

###### `preg_match` (`<unknown>`)

|     % | Memory growth |   Calls | Caller           | Location                                                       |
| ----: | ------------: | ------: | ---------------- | -------------------------------------------------------------- |
| 99.9% |      35.8 MiB | 114,742 | `pregMatch`      | `Composer\Pcre\Preg`                                           |
|  0.1% |      29.8 KiB |      40 | `parse`          | `JsonSchema\Uri\UriResolver`                                   |
| <0.1% |      2.95 KiB |      12 | `isRegex`        | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| <0.1% |         912 B |       2 | `parseStability` | `Composer\Semver\VersionParser`                                |
| <0.1% |         784 B |       4 | `normalize`      | `Composer\Semver\VersionParser`                                |

###### `match` (`Composer\Pcre\Preg`)

|     % | Memory growth |   Calls | Caller              | Location             |
| ----: | ------------: | ------: | ------------------- | -------------------- |
| 99.4% |      35.6 MiB | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  0.6% |       206 KiB |   4,135 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Caller  | Location             |
| -----: | ------------: | ------: | ------- | -------------------- |
| 100.0% |      35.8 MiB | 114,742 | `match` | `Composer\Pcre\Preg` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller | Location                       |
| -----: | ------------: | ----: | ------ | ------------------------------ |
| 100.0% |      7.88 MiB |     1 | `run`  | `Composer\Console\Application` |

###### `run` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Caller   | Location    |
| -----: | ------------: | ----: | -------- | ----------- |
| 100.0% |      7.88 MiB |     1 | `main()` | `<unknown>` |

###### `doRun` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Caller | Location                                |
| -----: | ------------: | ----: | ------ | --------------------------------------- |
| 100.0% |      7.87 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Memory growth | Calls | Caller                  | Location                       |
| ----: | ------------: | ----: | ----------------------- | ------------------------------ |
| 22.8% |      1.78 MiB |    31 | `getDefaultCommands`    | `Composer\Console\Application` |
| 18.5% |      1.44 MiB |    62 | `{closure}`             | `Composer\Autoload`            |
|  8.2% |       652 KiB |    11 | `createComposer`        | `Composer\Factory`             |
|  7.7% |       616 KiB |     9 | `doRun`                 | `Composer\Console\Application` |
|  6.9% |       553 KiB |    13 | `createDownloadManager` | `Composer\Factory`             |

###### `{closure}` (`Composer\Autoload`)

|      % | Memory growth | Calls | Caller      | Location                        |
| -----: | ------------: | ----: | ----------- | ------------------------------- |
| 100.0% |      7.77 MiB |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

|     % | Memory growth | Calls | Caller   | Location         |
| ----: | ------------: | ----: | -------- | ---------------- |
| 81.7% |      5.52 MiB |   685 | `next`   | `FilterIterator` |
| 18.3% |      1.24 MiB |   152 | `rewind` | `FilterIterator` |

###### `next` (`FilterIterator`)

|      % | Memory growth | Calls | Caller      | Location                                       |
| -----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |      5.19 MiB |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 100.0% |      5.19 MiB | 2,179 | `next`      | `FilterIterator`                               |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller  | Location                       |
| -----: | ------------: | ----: | ------- | ------------------------------ |
| 100.0% |      4.93 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller  | Location                                |
| -----: | ------------: | ----: | ------- | --------------------------------------- |
| 100.0% |      4.91 MiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Memory growth | Calls | Caller         | Location                                |
| -----: | ------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |      4.91 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % | Memory growth | Calls | Caller | Location                                    |
| -----: | ------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |      4.51 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `createComposer` (`Composer\Factory`)

|      % | Memory growth | Calls | Caller                 | Location           |
| -----: | ------------: | ----: | ---------------------- | ------------------ |
| 100.0% |       4.5 MiB |     1 | `create`               | `Composer\Factory` |
|   0.2% |      11.5 KiB |     1 | `createGlobalComposer` | `Composer\Factory` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Memory growth | Calls | Caller       | Location                       |
| -----: | ------------: | ----: | ------------ | ------------------------------ |
| 100.0% |       4.5 MiB |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Caller        | Location                       |
| -----: | ------------: | ----: | ------------- | ------------------------------ |
| 100.0% |       4.5 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `create` (`Composer\Factory`)

|      % | Memory growth | Calls | Caller        | Location                       |
| -----: | ------------: | ----: | ------------- | ------------------------------ |
| 100.0% |       4.5 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Caller                | Location             |
| -----: | ------------: | ------: | --------------------- | -------------------- |
| 100.0% |      3.83 MiB | 110,607 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Memory growth | Calls | Caller        | Location                                   |
| -----: | ------------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |      2.85 MiB |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | Memory growth | Calls | Caller      | Location                                       |
| -----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |      2.79 MiB |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller  | Location                                |
| -----: | ------------: | ----: | ------- | --------------------------------------- |
| 100.0% |      2.34 MiB |     2 | `doRun` | `Composer\Console\Application`          |
|  <0.1% |         128 B |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `explode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                | Location                                          |
| ----: | ------------: | ----: | --------------------- | ------------------------------------------------- |
| 72.8% |      1.35 MiB | 2,485 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 21.9% |       416 KiB |   654 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  3.8% |        72 KiB |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.7% |      12.9 KiB |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.5% |      10.2 KiB |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `preg_match_all` (`<unknown>`)

|     % | Memory growth | Calls | Caller                  | Location                                              |
| ----: | ------------: | ----: | ----------------------- | ----------------------------------------------------- |
| 98.8% |      1.81 MiB | 1,308 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  1.2% |      21.7 KiB |     5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
| <0.1% |         496 B |     6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `rewind` (`FilterIterator`)

|     % | Memory growth | Calls | Caller      | Location                                       |
| ----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 93.2% |      1.19 MiB |   146 | `next`      | `FilterIterator`                               |
|  6.8% |      87.9 KiB |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  6.7% |      86.9 KiB |    12 | `rewind`    | `FilterIterator`                               |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % | Memory growth | Calls | Caller        | Location                                                       |
| -----: | ------------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |      1.21 MiB |   149 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `substr` (`<unknown>`)

|     % | Memory growth |  Calls | Caller                  | Location                                       |
| ----: | ------------: | -----: | ----------------------- | ---------------------------------------------- |
| 71.8% |       824 KiB | 25,610 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| 12.5% |       144 KiB |  1,868 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  6.8% |      77.7 KiB |  1,234 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  5.5% |      63.1 KiB |    654 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.9% |      32.8 KiB |    668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |

###### `var_export` (`<unknown>`)

|     % | Memory growth | Calls | Caller                 | Location                              |
| ----: | ------------: | ----: | ---------------------- | ------------------------------------- |
| 40.0% |       155 KiB |   618 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
| 40.0% |       155 KiB |   618 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
| 19.9% |      77.1 KiB |     5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |
|  0.1% |         384 B |     1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `dirname` (`<unknown>`)

|     % | Memory growth | Calls | Caller                      | Location                                       |
| ----: | ------------: | ----: | --------------------------- | ---------------------------------------------- |
| 99.4% |       324 KiB | 4,709 | `findShortestPath`          | `Composer\Util\Filesystem`                     |
|  0.3% |       1,000 B |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                   |
|  0.1% |         440 B |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |         192 B |     1 | `getLoader`                 | `ComposerAutoloaderInitComposerPhar1718050272` |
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
| 97.3% |       249 KiB |     1 | `loadSchema`     | `JsonSchema\Uri\UriRetriever`  |
|  1.3% |      3.34 KiB |     2 | `parseJson`      | `Composer\Json\JsonFile`       |
|  0.7% |      1.81 KiB |     1 | `validateSchema` | `Composer\Json\JsonFile`       |
|  0.7% |      1.73 KiB |     1 | `doRun`          | `Composer\Console\Application` |

###### `implode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                    | Location                                       |
| ----: | ------------: | ----: | ------------------------- | ---------------------------------------------- |
| 72.0% |       178 KiB | 2,485 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 26.1% |      64.7 KiB |   654 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.7% |      1.63 KiB |     2 | `getTlsDefaults`          | `Composer\Util\StreamContextFactory`           |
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
| 100.0% |       129 KiB |    28 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `strtr` (`<unknown>`)

|     % | Memory growth | Calls | Caller                  | Location                                 |
| ----: | ------------: | ----: | ----------------------- | ---------------------------------------- |
| 82.2% |      80.1 KiB |     1 | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`    |
| 15.2% |      14.8 KiB |   227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`          |
|  1.1% |      1.03 KiB |    22 | `get`                   | `Composer\Config`                        |
|  0.1% |         128 B |     1 | `__construct`           | `Composer\Repository\ComposerRepository` |
|  0.1% |         128 B |   619 | `addClass`              | `Composer\ClassMapGenerator\ClassMap`    |

###### `preg_replace` (`<unknown>`)

|     % | Memory growth | Calls | Caller           | Location                        |
| ----: | ------------: | ----: | ---------------- | ------------------------------- |
| 98.5% |      84.4 KiB |     4 | `replace`        | `Composer\Pcre\Preg`            |
|  0.9% |         768 B |    36 | `normalizePath`  | `JsonSchema\Uri\UriResolver`    |
|  0.2% |         192 B |     2 | `translate`      | `JsonSchema\Uri\UriRetriever`   |
|  0.2% |         160 B |     2 | `parseStability` | `Composer\Semver\VersionParser` |
|  0.2% |         160 B |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`    |

###### `ltrim` (`<unknown>`)

|     % | Memory growth | Calls | Caller          | Location                                      |
| ----: | ------------: | ----: | --------------- | --------------------------------------------- |
| 99.5% |      84.1 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`         |
|  0.4% |         328 B |    89 | `__construct`   | `Symfony\Component\Console\Input\InputOption` |
|  0.1% |         128 B |   620 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`    |

###### `getFilename` (`DirectoryIterator`)

|     % | Memory growth | Calls | Caller    | Location                                                           |
| ----: | ------------: | ----: | --------- | ------------------------------------------------------------------ |
| 50.0% |        37 KiB |   837 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| 50.0% |        37 KiB |   837 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

##### Callees

Callees with the largest contribution to each function's total memory growth. Inlining can make callee attribution imprecise.

###### `match` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Callee               | Location             |
| -----: | ------------: | ------: | -------------------- | -------------------- |
| 100.0% |      35.8 MiB | 114,742 | `pregMatch`          | `Composer\Pcre\Preg` |
|  <0.1% |         128 B | 114,742 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Callee       | Location    |
| -----: | ------------: | ------: | ------------ | ----------- |
| 100.0% |      35.8 MiB | 114,742 | `preg_match` | `<unknown>` |

###### `main()` (`<unknown>`)

|     % | Memory growth | Calls | Callee            | Location                                     |
| ----: | ------------: | ----: | ----------------- | -------------------------------------------- |
| 89.7% |      7.88 MiB |     1 | `run`             | `Composer\Console\Application`               |
|  5.2% |       463 KiB |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`              |
|  1.5% |       136 KiB |     1 | `__construct`     | `Composer\Console\Application`               |
|  1.4% |       127 KiB |     1 | `includeIfExists` | `<unknown>`                                  |
|  1.1% |       102 KiB |     1 | `__construct`     | `Symfony\Component\Console\Input\ArrayInput` |

###### `run` (`Symfony\Component\Console\Application`)

|     % | Memory growth | Calls | Callee        | Location                                |
| ----: | ------------: | ----: | ------------- | --------------------------------------- |
| 99.9% |      7.87 MiB |     1 | `doRun`       | `Composer\Console\Application`          |
| <0.1% |      3.92 KiB |     1 | `configureIO` | `Symfony\Component\Console\Application` |
| <0.1% |      1.55 KiB |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
| <0.1% |         560 B |     2 | `putenv`      | `<unknown>`                             |
| <0.1% |         384 B |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |

###### `run` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Callee | Location                                |
| -----: | ------------: | ----: | ------ | --------------------------------------- |
| 100.0% |      7.88 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|     % | Memory growth | Calls | Callee        | Location                                |
| ----: | ------------: | ----: | ------------- | --------------------------------------- |
| 62.6% |      4.93 MiB |     1 | `doRun`       | `Symfony\Component\Console\Application` |
| 29.7% |      2.34 MiB |     2 | `find`        | `Symfony\Component\Console\Application` |
|  7.6% |       616 KiB |     9 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
| <0.1% |      1.94 KiB |     2 | `call`        | `Composer\Util\Silencer`                |
| <0.1% |      1.73 KiB |     1 | `json_decode` | `<unknown>`                             |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Memory growth | Calls | Callee      | Location                        |
| ----: | ------------: | ----: | ----------- | ------------------------------- |
| 99.6% |      7.77 MiB |   225 | `{closure}` | `Composer\Autoload`             |
|  0.4% |      29.6 KiB |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

|     % | Memory growth | Calls | Callee      | Location                        |
| ----: | ------------: | ----: | ----------- | ------------------------------- |
| 18.6% |      1.44 MiB |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

|     % | Memory growth | Calls | Callee        | Location                               |
| ----: | ------------: | ----: | ------------- | -------------------------------------- |
|  0.8% |      53.6 KiB |   837 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |
|  0.5% |        37 KiB |   837 | `getFilename` | `DirectoryIterator`                    |
|  0.1% |      7.41 KiB |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`        |
| <0.1% |         128 B |   152 | `getSubPath`  | `RecursiveDirectoryIterator`           |

###### `next` (`FilterIterator`)

|      % | Memory growth | Calls | Callee        | Location                                                           |
| -----: | ------------: | ----: | ------------- | ------------------------------------------------------------------ |
| 106.4% |      5.52 MiB |   685 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 100.0% |      5.19 MiB | 2,179 | `next`        | `FilterIterator`                                                   |
|  23.8% |      1.24 MiB |   146 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  22.9% |      1.19 MiB |   146 | `rewind`      | `FilterIterator`                                                   |
|   1.1% |      56.5 KiB |   685 | `key`         | `FilesystemIterator`                                               |

###### `doRun` (`Symfony\Component\Console\Application`)

|     % | Memory growth | Calls | Callee           | Location                                |
| ----: | ------------: | ----: | ---------------- | --------------------------------------- |
| 99.7% |      4.91 MiB |     1 | `doRunCommand`   | `Symfony\Component\Console\Application` |
|  0.2% |      9.71 KiB |     1 | `bind`           | `Symfony\Component\Console\Input\Input` |
|  0.1% |      5.38 KiB |     1 | `getDefinition`  | `Symfony\Component\Console\Application` |
| <0.1% |         128 B |     1 | `find`           | `Symfony\Component\Console\Application` |
| <0.1% |         128 B |     1 | `getCommandName` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Callee         | Location                                     |
| -----: | ------------: | ----: | -------------- | -------------------------------------------- |
| 100.0% |      4.91 MiB |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |         760 B |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|  <0.1% |         128 B |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | Memory growth | Calls | Callee                       | Location                                    |
| ----: | ------------: | ----: | ---------------------------- | ------------------------------------------- |
| 91.7% |      4.51 MiB |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| 11.0% |       552 KiB |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  0.1% |      4.09 KiB |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |      1.66 KiB |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% |         952 B |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `initialize` (`Composer\Command\BaseCommand`)

|     % | Memory growth | Calls | Callee               | Location                                     |
| ----: | ------------: | ----: | -------------------- | -------------------------------------------- |
| 99.9% |       4.5 MiB |     1 | `tryComposer`        | `Composer\Command\BaseCommand`               |
|  0.1% |      2.68 KiB |     1 | `loadClass`          | `Composer\Autoload\ClassLoader`              |
| <0.1% |         880 B |     3 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |
| <0.1% |         768 B |     4 | `getOption`          | `Symfony\Component\Console\Input\Input`      |
| <0.1% |         536 B |     1 | `dispatch`           | `Composer\EventDispatcher\EventDispatcher`   |

###### `createComposer` (`Composer\Factory`)

|     % | Memory growth | Calls | Callee                  | Location                                    |
| ----: | ------------: | ----: | ----------------------- | ------------------------------------------- |
| 24.0% |      1.08 MiB |     1 | `load`                  | `Composer\Package\Loader\RootPackageLoader` |
| 17.0% |       782 KiB |     1 | `validateSchema`        | `Composer\Json\JsonFile`                    |
| 15.1% |       694 KiB |     1 | `createHttpDownloader`  | `Composer\Factory`                          |
| 14.2% |       652 KiB |    11 | `loadClass`             | `Composer\Autoload\ClassLoader`             |
| 12.1% |       558 KiB |     1 | `createDownloadManager` | `Composer\Factory`                          |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Memory growth | Calls | Callee           | Location                                    |
| -----: | ------------: | ----: | ---------------- | ------------------------------------------- |
| 100.0% |       4.5 MiB |     1 | `getComposer`    | `Composer\Console\Application`              |
|  <0.1% |         128 B |     1 | `getApplication` | `Symfony\Component\Console\Command\Command` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Callee                     | Location                 |
| -----: | ------------: | ----: | -------------------------- | ------------------------ |
| 100.0% |       4.5 MiB |     1 | `create`                   | `Composer\Factory`       |
|  <0.1% |         128 B |     1 | `isInputCompletionProcess` | `Composer\Util\Platform` |

###### `create` (`Composer\Factory`)

|      % | Memory growth | Calls | Callee           | Location           |
| -----: | ------------: | ----: | ---------------- | ------------------ |
| 100.0% |       4.5 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Callee                  | Location             |
| -----: | ------------: | ------: | ----------------------- | -------------------- |
| 927.2% |      35.6 MiB | 110,607 | `match`                 | `Composer\Pcre\Preg` |
|  <0.1% |         128 B | 110,607 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | Memory growth | Calls | Callee                 | Location                                    |
| -----: | ------------: | ----: | ---------------------- | ------------------------------------------- |
| 102.4% |      2.85 MiB |   654 | `php_strip_whitespace` | `<unknown>`                                 |
|  47.5% |      1.33 MiB |   654 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  33.7% |       964 KiB |   654 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  18.0% |       513 KiB |   654 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|   1.1% |        31 KiB |   613 | `str_replace`          | `<unknown>`                                 |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Callee       | Location                                    |
| -----: | ------------: | ----: | ------------ | ------------------------------------------- |
| 100.0% |      2.34 MiB |     3 | `init`       | `Symfony\Component\Console\Application`     |
|  <0.1% |         384 B |     3 | `get`        | `Symfony\Component\Console\Application`     |
|  <0.1% |         256 B |   105 | `has`        | `Symfony\Component\Console\Application`     |
|  <0.1% |         128 B |   144 | `getAliases` | `Symfony\Component\Console\Command\Command` |

###### `rewind` (`FilterIterator`)

|     % | Memory growth | Calls | Callee        | Location                                                           |
| ----: | ------------: | ----: | ------------- | ------------------------------------------------------------------ |
| 97.1% |      1.24 MiB |   152 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  6.7% |      86.9 KiB |    12 | `rewind`      | `FilterIterator`                                                   |
|  2.0% |      26.1 KiB |     3 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  1.0% |      13.2 KiB |   152 | `key`         | `FilesystemIterator`                                               |
|  0.1% |         672 B |     3 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |

###### `getChildren` (`RecursiveDirectoryIterator`)

|    % | Memory growth | Calls | Callee        | Location                                                       |
| ---: | ------------: | ----: | ------------- | -------------------------------------------------------------- |
| 3.0% |      37.4 KiB |   149 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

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
| 84.6% |           8.03 MiB |     225 | 36.6 KiB | `{closure}`            | `Composer\Autoload`                                            |
|  4.4% |            429 KiB |       1 |  429 KiB | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                          |
|  3.7% |            360 KiB |     654 |    564 B | `php_strip_whitespace` | `<unknown>`                                                    |
|  2.4% |            230 KiB |       5 | 45.9 KiB | `json_decode`          | `<unknown>`                                                    |
|  2.0% |            192 KiB |      13 | 14.8 KiB | `file_get_contents`    | `<unknown>`                                                    |
|  1.4% |            138 KiB |      10 | 13.8 KiB | `{closure}`            | `<unknown>`                                                    |
|  0.9% |           84.3 KiB |       1 | 84.3 KiB | `loadClassLoader`      | `ComposerAutoloaderInitComposerPhar1718050272`                 |
|  0.2% |           23.2 KiB |   1,056 |   22.5 B | `expandRefs`           | `JsonSchema\SchemaStorage`                                     |
|  0.1% |             12 KiB |       1 |   12 KiB | `includeIfExists`      | `<unknown>`                                                    |
|  0.1% |           8.41 KiB |      40 |    215 B | `parse`                | `JsonSchema\Uri\UriResolver`                                   |
|  0.1% |           6.43 KiB |     837 |   7.87 B | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  0.1% |           5.55 KiB | 116,194 | 0.0489 B | `preg_match`           | `<unknown>`                                                    |
| <0.1% |           4.85 KiB |       1 | 4.85 KiB | `main()`               | `<unknown>`                                                    |
| <0.1% |           1.91 KiB |      19 |    103 B | `filter_var`           | `<unknown>`                                                    |
| <0.1% |            1,016 B |      53 |   19.2 B | `resolveRefSchema`     | `JsonSchema\SchemaStorage`                                     |
| <0.1% |              976 B |      23 |   42.4 B | `decodePropertyPaths`  | `JsonSchema\Entity\JsonPointer`                                |
| <0.1% |              704 B |   1,425 |  0.494 B | `is_object`            | `<unknown>`                                                    |
| <0.1% |              640 B |   1,080 |  0.593 B | `is_array`             | `<unknown>`                                                    |
| <0.1% |              640 B |     866 |  0.739 B | `property_exists`      | `<unknown>`                                                    |
| <0.1% |              504 B |       1 |    504 B | `loadSchema`           | `JsonSchema\Uri\UriRetriever`                                  |

##### Categories

Categories accounting for at least 1.0% of self peak memory growth.

###### Ours

|     % | Peak memory growth | Calls |     Mean | Function                | Location                                                       |
| ----: | -----------------: | ----: | -------: | ----------------------- | -------------------------------------------------------------- |
| 84.6% |           8.03 MiB |   225 | 36.6 KiB | `{closure}`             | `Composer\Autoload`                                            |
|  4.4% |            429 KiB |     1 |  429 KiB | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                          |
|  1.4% |            138 KiB |    10 | 13.8 KiB | `{closure}`             | `<unknown>`                                                    |
|  0.9% |           84.3 KiB |     1 | 84.3 KiB | `loadClassLoader`       | `ComposerAutoloaderInitComposerPhar1718050272`                 |
|  0.2% |           23.2 KiB | 1,056 |   22.5 B | `expandRefs`            | `JsonSchema\SchemaStorage`                                     |
|  0.1% |           8.41 KiB |    40 |    215 B | `parse`                 | `JsonSchema\Uri\UriResolver`                                   |
|  0.1% |           6.43 KiB |   837 |   7.87 B | `current`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
| <0.1% |           4.85 KiB |     1 | 4.85 KiB | `main()`                | `<unknown>`                                                    |
| <0.1% |            1,016 B |    53 |   19.2 B | `resolveRefSchema`      | `JsonSchema\SchemaStorage`                                     |
| <0.1% |              976 B |    23 |   42.4 B | `decodePropertyPaths`   | `JsonSchema\Entity\JsonPointer`                                |
| <0.1% |              504 B |     1 |    504 B | `loadSchema`            | `JsonSchema\Uri\UriRetriever`                                  |
| <0.1% |              208 B |   226 |   0.92 B | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                                |
| <0.1% |              160 B |    36 |   4.44 B | `encodePath`            | `JsonSchema\Entity\JsonPointer`                                |
| <0.1% |              144 B |    18 |      8 B | `generate`              | `JsonSchema\Uri\UriResolver`                                   |
| <0.1% |              128 B |    25 |   5.12 B | `__construct`           | `JsonSchema\Entity\JsonPointer`                                |
| <0.1% |              128 B |    45 |   2.84 B | `applyDefaultValues`    | `JsonSchema\Constraints\UndefinedConstraint`                   |
| <0.1% |              128 B |    20 |    6.4 B | `resolve`               | `JsonSchema\Uri\UriResolver`                                   |
| <0.1% |               96 B |    45 |   2.13 B | `check`                 | `JsonSchema\Constraints\UndefinedConstraint`                   |
| <0.1% |               40 B |     1 |     40 B | `resolvePointer`        | `JsonSchema\Uri\UriRetriever`                                  |
| <0.1% |               40 B |     5 |      8 B | `resolveRef`            | `JsonSchema\SchemaStorage`                                     |

###### Standard library

|     % | Peak memory growth |   Calls |      Mean | Function               | Location             |
| ----: | -----------------: | ------: | --------: | ---------------------- | -------------------- |
|  3.7% |            360 KiB |     654 |     564 B | `php_strip_whitespace` | `<unknown>`          |
|  2.4% |            230 KiB |       5 |  45.9 KiB | `json_decode`          | `<unknown>`          |
|  2.0% |            192 KiB |      13 |  14.8 KiB | `file_get_contents`    | `<unknown>`          |
|  0.1% |           5.55 KiB | 116,194 |  0.0489 B | `preg_match`           | `<unknown>`          |
| <0.1% |           1.91 KiB |      19 |     103 B | `filter_var`           | `<unknown>`          |
| <0.1% |              704 B |   1,425 |   0.494 B | `is_object`            | `<unknown>`          |
| <0.1% |              640 B |   1,080 |   0.593 B | `is_array`             | `<unknown>`          |
| <0.1% |              640 B |     866 |   0.739 B | `property_exists`      | `<unknown>`          |
| <0.1% |              480 B |   3,392 |   0.142 B | `explode`              | `<unknown>`          |
| <0.1% |              392 B |     876 |   0.447 B | `is_string`            | `<unknown>`          |
| <0.1% |              360 B |   7,577 |  0.0475 B | `strtr`                | `<unknown>`          |
| <0.1% |              128 B |       1 |     128 B | `json_last_error`      | `<unknown>`          |
| <0.1% |              112 B |  31,418 | 0.00356 B | `substr`               | `<unknown>`          |
| <0.1% |              104 B |     188 |   0.553 B | `array_key_exists`     | `<unknown>`          |
| <0.1% |               64 B |     837 |  0.0765 B | `__construct`          | `SplFileInfo`        |
| <0.1% |               40 B |   1,674 |  0.0239 B | `getFilename`          | `DirectoryIterator`  |
| <0.1% |               40 B |     837 |  0.0478 B | `key`                  | `FilesystemIterator` |
| <0.1% |               32 B |      10 |     3.2 B | `get_object_vars`      | `<unknown>`          |

#### Total peak memory growth

Functions with the most peak memory growth within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

##### Categories

Categories accounting for at least 1.0% of self peak memory growth.

###### Ours

|      % | Peak memory growth | Calls |     Mean | Function             | Location                                    |
| -----: | -----------------: | ----: | -------: | -------------------- | ------------------------------------------- |
| 100.0% |            9.5 MiB |     1 |  9.5 MiB | `main()`             | `<unknown>`                                 |
|  90.4% |           8.59 MiB |     1 | 8.59 MiB | `doRun`              | `Composer\Console\Application`              |
|  90.4% |           8.59 MiB |     1 | 8.59 MiB | `run`                | `Composer\Console\Application`              |
|  90.4% |           8.59 MiB |     1 | 8.59 MiB | `run`                | `Symfony\Component\Console\Application`     |
|  84.6% |           8.03 MiB |   226 | 36.4 KiB | `loadClass`          | `Composer\Autoload\ClassLoader`             |
|  84.6% |           8.03 MiB |   225 | 36.6 KiB | `{closure}`          | `Composer\Autoload`                         |
|  58.4% |           5.55 MiB |     1 | 5.55 MiB | `doRun`              | `Symfony\Component\Console\Application`     |
|  58.4% |           5.55 MiB |     1 | 5.55 MiB | `doRunCommand`       | `Symfony\Component\Console\Application`     |
|  58.4% |           5.55 MiB |     1 | 5.55 MiB | `run`                | `Symfony\Component\Console\Command\Command` |
|  47.6% |           4.52 MiB |     1 | 4.52 MiB | `create`             | `Composer\Factory`                          |
|  47.6% |           4.52 MiB |     2 | 2.26 MiB | `createComposer`     | `Composer\Factory`                          |
|  47.6% |           4.52 MiB |     1 | 4.52 MiB | `getComposer`        | `Composer\Console\Application`              |
|  47.6% |           4.52 MiB |     1 | 4.52 MiB | `initialize`         | `Composer\Command\BaseCommand`              |
|  47.6% |           4.52 MiB |     1 | 4.52 MiB | `tryComposer`        | `Composer\Command\BaseCommand`              |
|  24.1% |           2.29 MiB |     3 |  781 KiB | `find`               | `Symfony\Component\Console\Application`     |
|  24.1% |           2.29 MiB |   148 | 15.8 KiB | `init`               | `Symfony\Component\Console\Application`     |
|  23.9% |           2.27 MiB |     1 | 2.27 MiB | `getDefaultCommands` | `Composer\Console\Application`              |
|  13.6% |           1.29 MiB |     1 | 1.29 MiB | `load`               | `Composer\Package\Loader\RootPackageLoader` |
|  10.8% |           1.02 MiB |     1 | 1.02 MiB | `dump`               | `Composer\Autoload\AutoloadGenerator`       |
|  10.8% |           1.02 MiB |     1 | 1.02 MiB | `execute`            | `Composer\Command\DumpAutoloadCommand`      |

###### Standard library

|     % | Peak memory growth |   Calls |      Mean | Function               | Location             |
| ----: | -----------------: | ------: | --------: | ---------------------- | -------------------- |
|  3.7% |            360 KiB |     654 |     564 B | `php_strip_whitespace` | `<unknown>`          |
|  2.4% |            230 KiB |       5 |  45.9 KiB | `json_decode`          | `<unknown>`          |
|  2.0% |            192 KiB |      13 |  14.8 KiB | `file_get_contents`    | `<unknown>`          |
|  0.2% |           15.7 KiB |     161 |    99.7 B | `rewind`               | `FilterIterator`     |
|  0.1% |           6.57 KiB |   2,833 |    2.37 B | `next`                 | `FilterIterator`     |
|  0.1% |           5.55 KiB | 116,194 |  0.0489 B | `preg_match`           | `<unknown>`          |
| <0.1% |           1.91 KiB |      19 |     103 B | `filter_var`           | `<unknown>`          |
| <0.1% |              704 B |   1,425 |   0.494 B | `is_object`            | `<unknown>`          |
| <0.1% |              640 B |   1,080 |   0.593 B | `is_array`             | `<unknown>`          |
| <0.1% |              640 B |     866 |   0.739 B | `property_exists`      | `<unknown>`          |
| <0.1% |              480 B |   3,392 |   0.142 B | `explode`              | `<unknown>`          |
| <0.1% |              392 B |     876 |   0.447 B | `is_string`            | `<unknown>`          |
| <0.1% |              360 B |   7,577 |  0.0475 B | `strtr`                | `<unknown>`          |
| <0.1% |              264 B |      33 |       8 B | `array_map`            | `<unknown>`          |
| <0.1% |              128 B |       1 |     128 B | `json_last_error`      | `<unknown>`          |
| <0.1% |              112 B |  31,418 | 0.00356 B | `substr`               | `<unknown>`          |
| <0.1% |              104 B |     188 |   0.553 B | `array_key_exists`     | `<unknown>`          |
| <0.1% |               64 B |     837 |  0.0765 B | `__construct`          | `SplFileInfo`        |
| <0.1% |               40 B |   1,674 |  0.0239 B | `getFilename`          | `DirectoryIterator`  |
| <0.1% |               40 B |     837 |  0.0478 B | `key`                  | `FilesystemIterator` |

##### Callers

Callers with the largest contribution to each function's total peak memory growth. Inlining can make caller attribution imprecise.

###### `doRun` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           8.59 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller   | Location    |
| -----: | -----------------: | ----: | -------- | ----------- |
| 100.0% |           8.59 MiB |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                       |
| -----: | -----------------: | ----: | ------ | ------------------------------ |
| 100.0% |           8.59 MiB |     1 | `run`  | `Composer\Console\Application` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Peak memory growth | Calls | Caller               | Location                                |
| ----: | -----------------: | ----: | -------------------- | --------------------------------------- |
| 25.0% |           2.01 MiB |    31 | `getDefaultCommands` | `Composer\Console\Application`          |
| 10.7% |            878 KiB |    62 | `{closure}`          | `Composer\Autoload`                     |
|  9.4% |            776 KiB |     9 | `doRun`              | `Composer\Console\Application`          |
|  8.4% |            690 KiB |     3 | `__construct`        | `Composer\Util\HttpDownloader`          |
|  7.6% |            627 KiB |     1 | `createRepository`   | `Composer\Repository\RepositoryManager` |

###### `{closure}` (`Composer\Autoload`)

|      % | Peak memory growth | Calls | Caller      | Location                        |
| -----: | -----------------: | ----: | ----------- | ------------------------------- |
| 100.0% |           8.03 MiB |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller  | Location                       |
| -----: | -----------------: | ----: | ------- | ------------------------------ |
| 100.0% |           5.55 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller  | Location                                |
| -----: | -----------------: | ----: | ------- | --------------------------------------- |
| 100.0% |           5.55 MiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Peak memory growth | Calls | Caller         | Location                                |
| -----: | -----------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |           5.55 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `create` (`Composer\Factory`)

|      % | Peak memory growth | Calls | Caller        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           4.52 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `createComposer` (`Composer\Factory`)

|      % | Peak memory growth | Calls | Caller   | Location           |
| -----: | -----------------: | ----: | -------- | ------------------ |
| 100.0% |           4.52 MiB |     1 | `create` | `Composer\Factory` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           4.52 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Caller | Location                                    |
| -----: | -----------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |           4.52 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Caller       | Location                       |
| -----: | -----------------: | ----: | ------------ | ------------------------------ |
| 100.0% |           4.52 MiB |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller  | Location                       |
| -----: | -----------------: | ----: | ------- | ------------------------------ |
| 100.0% |           2.29 MiB |     2 | `doRun` | `Composer\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           2.29 MiB |     3 | `find` | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           2.27 MiB |     1 | `init` | `Symfony\Component\Console\Application` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

|      % | Peak memory growth | Calls | Caller           | Location           |
| -----: | -----------------: | ----: | ---------------- | ------------------ |
| 100.0% |           1.29 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | Peak memory growth | Calls | Caller    | Location                               |
| -----: | -----------------: | ----: | --------- | -------------------------------------- |
| 100.0% |           1.02 MiB |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Peak memory growth | Calls | Caller | Location                                    |
| -----: | -----------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |           1.02 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller        | Location                                   |
| -----: | -----------------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |            360 KiB |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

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
| 41.9% |           6.57 KiB |   146 | `next`      | `FilterIterator`                               |

###### `next` (`FilterIterator`)

|      % | Peak memory growth | Calls | Caller      | Location                                       |
| -----: | -----------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |           6.57 KiB | 2,179 | `next`      | `FilterIterator`                               |
| 100.0% |           6.57 KiB |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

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
| 85.2% |              600 B | 1,056 | `expandRefs` | `JsonSchema\SchemaStorage`                   |
| 14.8% |              104 B |    45 | `check`      | `JsonSchema\Constraints\UndefinedConstraint` |

###### `is_array` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                   |
| -----: | -----------------: | ----: | ------------ | -------------------------- |
| 100.0% |              640 B |   705 | `expandRefs` | `JsonSchema\SchemaStorage` |

###### `property_exists` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                   |
| -----: | -----------------: | ----: | ------------ | -------------------------- |
| 100.0% |              640 B |   702 | `expandRefs` | `JsonSchema\SchemaStorage` |

###### `explode` (`<unknown>`)

|     % | Peak memory growth | Calls | Caller                | Location                        |
| ----: | -----------------: | ----: | --------------------- | ------------------------------- |
| 78.3% |              376 B |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer` |
| 21.7% |              104 B |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer` |

###### `is_string` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                   |
| -----: | -----------------: | ----: | ------------ | -------------------------- |
| 100.0% |              392 B |    20 | `expandRefs` | `JsonSchema\SchemaStorage` |

###### `strtr` (`<unknown>`)

|     % | Peak memory growth | Calls | Caller                  | Location                        |
| ----: | -----------------: | ----: | ----------------------- | ------------------------------- |
| 48.9% |              176 B |    45 | `decodePath`            | `JsonSchema\Entity\JsonPointer` |
| 28.9% |              104 B |    36 | `encodePath`            | `JsonSchema\Entity\JsonPointer` |
| 22.2% |               80 B |   227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |

###### `array_map` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                | Location                        |
| -----: | -----------------: | ----: | --------------------- | ------------------------------- |
| 100.0% |              264 B |    19 | `encodePropertyPaths` | `JsonSchema\Entity\JsonPointer` |

###### `json_last_error` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                      |
| -----: | -----------------: | ----: | ------------ | ----------------------------- |
| 100.0% |              128 B |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever` |

###### `substr` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                  | Location                        |
| -----: | -----------------: | ----: | ----------------------- | ------------------------------- |
| 100.0% |              112 B |   668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |

###### `array_key_exists` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller     | Location                     |
| -----: | -----------------: | ----: | ---------- | ---------------------------- |
| 100.0% |              104 B |    36 | `generate` | `JsonSchema\Uri\UriResolver` |

###### `__construct` (`SplFileInfo`)

|      % | Peak memory growth | Calls | Caller        | Location                               |
| -----: | -----------------: | ----: | ------------- | -------------------------------------- |
| 100.0% |               64 B |   837 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |

###### `getFilename` (`DirectoryIterator`)

|      % | Peak memory growth | Calls | Caller   | Location                                                           |
| -----: | -----------------: | ----: | -------- | ------------------------------------------------------------------ |
| 100.0% |               40 B |   837 | `accept` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `key` (`FilesystemIterator`)

|      % | Peak memory growth | Calls | Caller   | Location         |
| -----: | -----------------: | ----: | -------- | ---------------- |
| 100.0% |               40 B |   152 | `rewind` | `FilterIterator` |

##### Callees

Callees with the largest contribution to each function's total peak memory growth. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % | Peak memory growth | Calls | Callee            | Location                                     |
| ----: | -----------------: | ----: | ----------------- | -------------------------------------------- |
| 90.4% |           8.59 MiB |     1 | `run`             | `Composer\Console\Application`               |
|  5.0% |            491 KiB |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`              |
|  2.4% |            234 KiB |     1 | `includeIfExists` | `<unknown>`                                  |
|  1.4% |            134 KiB |     1 | `__construct`     | `Symfony\Component\Console\Input\ArrayInput` |
|  0.7% |           65.3 KiB |     1 | `__construct`     | `Symfony\Component\Console\Output\Output`    |

###### `doRun` (`Composer\Console\Application`)

|     % | Peak memory growth | Calls | Callee      | Location                                |
| ----: | -----------------: | ----: | ----------- | --------------------------------------- |
| 64.5% |           5.55 MiB |     1 | `doRun`     | `Symfony\Component\Console\Application` |
| 26.6% |           2.29 MiB |     2 | `find`      | `Symfony\Component\Console\Application` |
|  8.8% |            776 KiB |     9 | `loadClass` | `Composer\Autoload\ClassLoader`         |

###### `run` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Callee | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           8.59 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee  | Location                       |
| -----: | -----------------: | ----: | ------- | ------------------------------ |
| 100.0% |           8.59 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|      % | Peak memory growth | Calls | Callee      | Location                        |
| -----: | -----------------: | ----: | ----------- | ------------------------------- |
| 100.0% |           8.03 MiB |   225 | `{closure}` | `Composer\Autoload`             |
|  <0.1% |              400 B |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

|     % | Peak memory growth | Calls | Callee      | Location                        |
| ----: | -----------------: | ----: | ----------- | ------------------------------- |
| 10.7% |            878 KiB |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee         | Location                                |
| -----: | -----------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |           5.55 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee | Location                                    |
| -----: | -----------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |           5.55 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | Peak memory growth | Calls | Callee       | Location                               |
| ----: | -----------------: | ----: | ------------ | -------------------------------------- |
| 81.5% |           4.52 MiB |     1 | `initialize` | `Composer\Command\BaseCommand`         |
| 18.5% |           1.02 MiB |     1 | `execute`    | `Composer\Command\DumpAutoloadCommand` |

###### `create` (`Composer\Factory`)

|      % | Peak memory growth | Calls | Callee           | Location           |
| -----: | -----------------: | ----: | ---------------- | ------------------ |
| 100.0% |           4.52 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `createComposer` (`Composer\Factory`)

|     % | Peak memory growth | Calls | Callee                  | Location                                    |
| ----: | -----------------: | ----: | ----------------------- | ------------------------------------------- |
| 28.5% |           1.29 MiB |     1 | `load`                  | `Composer\Package\Loader\RootPackageLoader` |
| 20.8% |            961 KiB |     1 | `createHttpDownloader`  | `Composer\Factory`                          |
| 15.8% |            734 KiB |     1 | `validateSchema`        | `Composer\Json\JsonFile`                    |
| 12.8% |            591 KiB |    11 | `loadClass`             | `Composer\Autoload\ClassLoader`             |
| 10.3% |            475 KiB |     1 | `createDownloadManager` | `Composer\Factory`                          |

###### `getComposer` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Callee   | Location           |
| -----: | -----------------: | ----: | -------- | ------------------ |
| 100.0% |           4.52 MiB |     1 | `create` | `Composer\Factory` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Callee        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           4.52 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Callee        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           4.52 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           2.29 MiB |     3 | `init` | `Symfony\Component\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

|     % | Peak memory growth | Calls | Callee               | Location                                |
| ----: | -----------------: | ----: | -------------------- | --------------------------------------- |
| 99.2% |           2.27 MiB |     1 | `getDefaultCommands` | `Composer\Console\Application`          |
|  0.8% |           19.3 KiB |    34 | `add`                | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

|     % | Peak memory growth | Calls | Callee               | Location                                    |
| ----: | -----------------: | ----: | -------------------- | ------------------------------------------- |
| 88.5% |           2.01 MiB |    31 | `loadClass`          | `Composer\Autoload\ClassLoader`             |
|  7.5% |            173 KiB |     1 | `getDefaultCommands` | `Symfony\Component\Console\Application`     |
|  4.1% |             95 KiB |    30 | `__construct`        | `Symfony\Component\Console\Command\Command` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

|     % | Peak memory growth | Calls | Callee                  | Location                                        |
| ----: | -----------------: | ----: | ----------------------- | ----------------------------------------------- |
| 47.6% |            627 KiB |     1 | `defaultRepos`          | `Composer\Repository\RepositoryFactory`         |
| 19.8% |            261 KiB |     1 | `loadClass`             | `Composer\Autoload\ClassLoader`                 |
| 18.5% |            244 KiB |     1 | `guessVersion`          | `Composer\Package\Version\VersionGuesser`       |
|  8.2% |            108 KiB |     1 | `hasPackageNamingError` | `Composer\Package\Loader\ValidatingArrayLoader` |
|  5.9% |           77.6 KiB |     1 | `load`                  | `Composer\Package\Loader\ArrayLoader`           |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | Peak memory growth | Calls | Callee          | Location                                       |
| ----: | -----------------: | ----: | --------------- | ---------------------------------------------- |
| 56.6% |            594 KiB |     3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 40.9% |            429 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
|  2.5% |           25.9 KiB |     1 | `loadClass`     | `Composer\Autoload\ClassLoader`                |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Peak memory growth | Calls | Callee | Location                              |
| -----: | -----------------: | ----: | ------ | ------------------------------------- |
| 100.0% |           1.02 MiB |     1 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `rewind` (`FilterIterator`)

|     % | Peak memory growth | Calls | Callee    | Location                                                           |
| ----: | -----------------: | ----: | --------- | ------------------------------------------------------------------ |
| 99.5% |           15.6 KiB |   152 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 58.1% |            9.1 KiB |    12 | `rewind`  | `FilterIterator`                                                   |
|  0.2% |               40 B |   152 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  0.2% |               40 B |   152 | `key`     | `FilesystemIterator`                                               |

###### `next` (`FilterIterator`)

|      % | Peak memory growth | Calls | Callee   | Location         |
| -----: | -----------------: | ----: | -------- | ---------------- |
| 100.0% |           6.57 KiB | 2,179 | `next`   | `FilterIterator` |
| 100.0% |           6.57 KiB |   146 | `rewind` | `FilterIterator` |

###### `array_map` (`<unknown>`)

|      % | Peak memory growth | Calls | Callee       | Location                        |
| -----: | -----------------: | ----: | ------------ | ------------------------------- |
| 100.0% |              264 B |    36 | `encodePath` | `JsonSchema\Entity\JsonPointer` |
