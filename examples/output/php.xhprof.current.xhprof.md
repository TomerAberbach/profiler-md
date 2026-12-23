# Wall time, CPU, memory growth, and peak memory growth profile

Spent 1.45s, kept the CPU busy for 1.45s, raised memory use by 10.1 MiB, and raised peak memory use by 10.8 MiB.

| Category         |     % |    Time | CPU time | Memory growth | Peak memory growth |
| ---------------- | ----: | ------: | -------: | ------------: | -----------------: |
| Ours             | 85.4% |   1.24s |    1.18s |     -30.5 MiB |            287 KiB |
| Standard library | 12.4% | 179.4ms |  230.3ms |      30.7 MiB |            787 KiB |
| Compiler         |  2.3% |  33.0ms |   33.2ms |      9.86 MiB |           9.72 MiB |
| Unknown          | <0.1% |  36.0µs |   33.0µs |     -3.97 KiB |                0 B |
| Native           | <0.1% |   1.0µs |    1.0µs |         520 B |                0 B |

## Wall time

### Hottest functions

#### Self time

Functions with the most wall time spent within the function body, excluding callees.

|     % |    Time |   Calls |   Mean | Function                | Location                                       |
| ----: | ------: | ------: | -----: | ----------------------- | ---------------------------------------------- |
| 15.5% | 225.4ms | 116,846 |  1.9µs | `match`                 | `Composer\Pcre\Preg`                           |
| 15.1% | 219.3ms | 112,666 |  1.9µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
| 10.2% | 148.2ms |     660 |  0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  8.9% | 129.6ms | 112,666 |  1.2µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  8.7% | 125.5ms | 109,496 |  1.1µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  7.9% | 114.7ms | 116,846 |  1.0µs | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  3.7% |  53.8ms | 118,310 |  0.5µs | `preg_match`            | `<unknown>`                                    |
|  3.0% |  43.2ms | 118,166 |  0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  3.0% |  43.0ms | 112,666 |  0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  2.2% |  31.5ms |     660 | 47.8µs | `php_strip_whitespace`  | `<unknown>`                                    |
|  2.0% |  29.0ms |   2,509 | 11.6µs | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  1.4% |  20.8ms |     623 | 33.5µs | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  1.4% |  19.8ms |   2,507 |  7.9µs | `isAbsolutePath`        | `Composer\Util\Filesystem`                     |
|  1.2% |  17.6ms |  23,586 |  0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  1.2% |  17.3ms |   2,858 |  6.1µs | `next`                  | `FilterIterator`                               |
|  0.8% |  11.7ms |  31,904 |  0.4µs | `substr`                | `<unknown>`                                    |
|  0.7% |  10.6ms |   1,376 |  7.7µs | `preg_match_all`        | `<unknown>`                                    |
|  0.7% |   9.8ms |       3 |  3.3ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.6% |   9.3ms |     660 | 14.1µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.5% |   6.7ms |   3,221 |  2.1µs | `replaceCallback`       | `Composer\Pcre\Preg`                           |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|     % |    Time |   Calls |   Mean | Function                | Location                                       |
| ----: | ------: | ------: | -----: | ----------------------- | ---------------------------------------------- |
| 15.5% | 225.4ms | 116,846 |  1.9µs | `match`                 | `Composer\Pcre\Preg`                           |
| 15.1% | 219.3ms | 112,666 |  1.9µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
| 10.2% | 148.2ms |     660 |  0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  8.9% | 129.6ms | 112,666 |  1.2µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  8.7% | 125.5ms | 109,496 |  1.1µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  7.9% | 114.7ms | 116,846 |  1.0µs | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  3.0% |  43.2ms | 118,166 |  0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  3.0% |  43.0ms | 112,666 |  0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  2.0% |  29.0ms |   2,509 | 11.6µs | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  1.4% |  20.8ms |     623 | 33.5µs | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  1.4% |  19.8ms |   2,507 |  7.9µs | `isAbsolutePath`        | `Composer\Util\Filesystem`                     |
|  1.2% |  17.6ms |  23,586 |  0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  0.7% |   9.8ms |       3 |  3.3ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.6% |   9.3ms |     660 | 14.1µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.5% |   6.7ms |   3,221 |  2.1µs | `replaceCallback`       | `Composer\Pcre\Preg`                           |
|  0.4% |   5.2ms |     660 |  7.9µs | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |   5.0ms |   4,180 |  1.2µs | `isMatch`               | `Composer\Pcre\Preg`                           |
|  0.3% |   4.9ms |   1,320 |  3.7µs | `matchAll`              | `Composer\Pcre\Preg`                           |
|  0.3% |   4.4ms |     624 |  7.1µs | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% |   2.9ms |   1,061 |  2.7µs | `expandRefs`            | `JsonSchema\SchemaStorage`                     |

###### Standard library

|    % |   Time |   Calls |   Mean | Function                | Location                     |
| ---: | -----: | ------: | -----: | ----------------------- | ---------------------------- |
| 3.7% | 53.8ms | 118,310 |  0.5µs | `preg_match`            | `<unknown>`                  |
| 2.2% | 31.5ms |     660 | 47.8µs | `php_strip_whitespace`  | `<unknown>`                  |
| 1.2% | 17.3ms |   2,858 |  6.1µs | `next`                  | `FilterIterator`             |
| 0.8% | 11.7ms |  31,904 |  0.4µs | `substr`                | `<unknown>`                  |
| 0.7% | 10.6ms |   1,376 |  7.7µs | `preg_match_all`        | `<unknown>`                  |
| 0.4% |  6.4ms |  16,881 |  0.4µs | `strpos`                | `<unknown>`                  |
| 0.3% |  4.2ms |     844 |  4.9µs | `isDir`                 | `SplFileInfo`                |
| 0.2% |  3.3ms |   7,670 |  0.4µs | `strtr`                 | `<unknown>`                  |
| 0.2% |  2.8ms |   3,422 |  0.8µs | `explode`               | `<unknown>`                  |
| 0.2% |  2.5ms |     681 |  3.6µs | `realpath`              | `<unknown>`                  |
| 0.1% |  2.1ms |      18 |  0.1ms | `stream_get_contents`   | `<unknown>`                  |
| 0.1% |  2.1ms |     153 | 13.9µs | `__construct`           | `RecursiveDirectoryIterator` |
| 0.1% |  1.9ms |   4,786 |  0.4µs | `dirname`               | `<unknown>`                  |
| 0.1% |  1.8ms |      10 |  0.2ms | `proc_open`             | `<unknown>`                  |
| 0.1% |  1.7ms |   3,228 |  0.5µs | `preg_replace_callback` | `<unknown>`                  |
| 0.1% |  1.7ms |   5,056 |  0.3µs | `current`               | `IteratorIterator`           |
| 0.1% |  1.4ms |   3,317 |  0.4µs | `implode`               | `<unknown>`                  |
| 0.1% |  1.3ms |   3,867 |  0.3µs | `valid`                 | `IteratorIterator`           |
| 0.1% |  1.2ms |      48 | 25.7µs | `stream_select`         | `<unknown>`                  |
| 0.1% |  1.2ms |       1 |  1.2ms | `openssl_x509_parse`    | `<unknown>`                  |

###### Compiler

|     % |  Time | Calls |  Mean | Function                                    | Location    |
| ----: | ----: | ----: | ----: | ------------------------------------------- | ----------- |
|  0.1% | 1.3ms |     1 | 1.3ms | `load::Repository/ComposerRepository.php`   | `<unknown>` |
|  0.1% | 0.9ms |     1 | 0.9ms | `load::Command/ShowCommand.php`             | `<unknown>` |
|  0.1% | 0.9ms |     1 | 0.9ms | `load::process/Process.php`                 | `<unknown>` |
| <0.1% | 0.7ms |     1 | 0.7ms | `load::Autoload/AutoloadGenerator.php`      | `<unknown>` |
| <0.1% | 0.7ms |     1 | 0.7ms | `load::console/Application.php`             | `<unknown>` |
| <0.1% | 0.7ms |     1 | 0.7ms | `load::Http/CurlDownloader.php`             | `<unknown>` |
| <0.1% | 0.7ms |     1 | 0.7ms | `load::Command/DiagnoseCommand.php`         | `<unknown>` |
| <0.1% | 0.6ms |     1 | 0.6ms | `load::Command/ConfigCommand.php`           | `<unknown>` |
| <0.1% | 0.6ms |     1 | 0.6ms | `load::Plugin/PluginManager.php`            | `<unknown>` |
| <0.1% | 0.6ms |     1 | 0.6ms | `load::composer/autoload_classmap.php`      | `<unknown>` |
| <0.1% | 0.5ms |     1 | 0.5ms | `load::Command/CreateProjectCommand.php`    | `<unknown>` |
| <0.1% | 0.5ms |     1 | 0.5ms | `load::Composer/Factory.php`                | `<unknown>` |
| <0.1% | 0.5ms |     1 | 0.5ms | `load::Console/Application.php`             | `<unknown>` |
| <0.1% | 0.5ms |     1 | 0.5ms | `load::EventDispatcher/EventDispatcher.php` | `<unknown>` |
| <0.1% | 0.4ms |     1 | 0.4ms | `load::Repository/PlatformRepository.php`   | `<unknown>` |
| <0.1% | 0.4ms |     1 | 0.4ms | `load::Downloader/GitDownloader.php`        | `<unknown>` |
| <0.1% | 0.4ms |     1 | 0.4ms | `load::Command/RequireCommand.php`          | `<unknown>` |
| <0.1% | 0.4ms |     1 | 0.4ms | `load::Loader/ValidatingArrayLoader.php`    | `<unknown>` |
| <0.1% | 0.4ms |     1 | 0.4ms | `load::Util/Filesystem.php`                 | `<unknown>` |
| <0.1% | 0.4ms |     1 | 0.4ms | `load::Util/RemoteFilesystem.php`           | `<unknown>` |

#### Total time

Functions with the most wall time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|      % |    Time |   Calls |    Mean | Function              | Location                                       |
| -----: | ------: | ------: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |   1.45s |       1 |   1.45s | `main()`              | `<unknown>`                                    |
|  99.7% |   1.45s |       1 |   1.45s | `run`                 | `Composer\Console\Application`                 |
|  99.7% |   1.45s |       1 |   1.45s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.5% |   1.44s |       1 |   1.44s | `doRun`               | `Composer\Console\Application`                 |
|  98.0% |   1.42s |       1 |   1.42s | `doRun`               | `Symfony\Component\Console\Application`        |
|  97.9% |   1.42s |       1 |   1.42s | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  97.9% |   1.42s |       1 |   1.42s | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  95.2% |   1.38s |       1 |   1.38s | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  95.2% |   1.38s |       1 |   1.38s | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  85.5% |   1.24s |       3 | 413.6ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  79.6% |   1.15s |     660 |   1.7ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  75.3% |   1.09s |     660 |   1.7ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  62.7% | 910.1ms | 109,496 |   8.3µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  55.9% | 810.5ms | 112,666 |   7.2µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  46.9% | 680.9ms | 112,666 |   6.0µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  30.0% | 434.9ms | 116,846 |   3.7µs | `match`               | `Composer\Pcre\Preg`                           |
|  11.5% | 167.0ms | 116,846 |   1.4µs | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   9.2% | 134.1ms |     624 |   0.2ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   5.5% |  79.6ms |     623 |   0.1ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |
|   4.4% |  63.4ms |   2,509 |  25.2µs | `normalizePath`       | `Composer\Util\Filesystem`                     |

###### Standard library

|    % |   Time |   Calls |   Mean | Function                | Location                     |
| ---: | -----: | ------: | -----: | ----------------------- | ---------------------------- |
| 3.7% | 53.8ms | 118,310 |  0.5µs | `preg_match`            | `<unknown>`                  |
| 3.5% | 50.8ms |   2,858 | 17.8µs | `next`                  | `FilterIterator`             |
| 2.2% | 31.5ms |     660 | 47.8µs | `php_strip_whitespace`  | `<unknown>`                  |
| 0.8% | 11.7ms |  31,904 |  0.4µs | `substr`                | `<unknown>`                  |
| 0.7% | 10.6ms |   1,376 |  7.7µs | `preg_match_all`        | `<unknown>`                  |
| 0.4% |  6.4ms |  16,881 |  0.4µs | `strpos`                | `<unknown>`                  |
| 0.3% |  4.2ms |     844 |  4.9µs | `isDir`                 | `SplFileInfo`                |
| 0.2% |  3.3ms |   7,670 |  0.4µs | `strtr`                 | `<unknown>`                  |
| 0.2% |  2.8ms |   3,422 |  0.8µs | `explode`               | `<unknown>`                  |
| 0.2% |  2.7ms |     150 | 17.9µs | `getChildren`           | `RecursiveDirectoryIterator` |
| 0.2% |  2.6ms |     162 | 15.9µs | `rewind`                | `FilterIterator`             |
| 0.2% |  2.5ms |     681 |  3.6µs | `realpath`              | `<unknown>`                  |
| 0.1% |  2.1ms |      18 |  0.1ms | `stream_get_contents`   | `<unknown>`                  |
| 0.1% |  2.1ms |     153 | 13.9µs | `__construct`           | `RecursiveDirectoryIterator` |
| 0.1% |  1.9ms |   4,786 |  0.4µs | `dirname`               | `<unknown>`                  |
| 0.1% |  1.8ms |   3,228 |  0.6µs | `preg_replace_callback` | `<unknown>`                  |
| 0.1% |  1.8ms |      10 |  0.2ms | `proc_open`             | `<unknown>`                  |
| 0.1% |  1.7ms |   5,056 |  0.3µs | `current`               | `IteratorIterator`           |
| 0.1% |  1.4ms |   3,317 |  0.4µs | `implode`               | `<unknown>`                  |
| 0.1% |  1.3ms |   3,867 |  0.3µs | `valid`                 | `IteratorIterator`           |

###### Compiler

|     % |  Time | Calls |  Mean | Function                                    | Location    |
| ----: | ----: | ----: | ----: | ------------------------------------------- | ----------- |
|  0.1% | 1.3ms |     1 | 1.3ms | `load::Repository/ComposerRepository.php`   | `<unknown>` |
|  0.1% | 0.9ms |     1 | 0.9ms | `load::Command/ShowCommand.php`             | `<unknown>` |
|  0.1% | 0.9ms |     1 | 0.9ms | `load::process/Process.php`                 | `<unknown>` |
| <0.1% | 0.7ms |     1 | 0.7ms | `load::Autoload/AutoloadGenerator.php`      | `<unknown>` |
| <0.1% | 0.7ms |     1 | 0.7ms | `load::console/Application.php`             | `<unknown>` |
| <0.1% | 0.7ms |     1 | 0.7ms | `load::Http/CurlDownloader.php`             | `<unknown>` |
| <0.1% | 0.7ms |     1 | 0.7ms | `load::Command/DiagnoseCommand.php`         | `<unknown>` |
| <0.1% | 0.6ms |     1 | 0.6ms | `load::Command/ConfigCommand.php`           | `<unknown>` |
| <0.1% | 0.6ms |     1 | 0.6ms | `load::Plugin/PluginManager.php`            | `<unknown>` |
| <0.1% | 0.6ms |     1 | 0.6ms | `load::composer/autoload_classmap.php`      | `<unknown>` |
| <0.1% | 0.5ms |     1 | 0.5ms | `load::Command/CreateProjectCommand.php`    | `<unknown>` |
| <0.1% | 0.5ms |     1 | 0.5ms | `load::Composer/Factory.php`                | `<unknown>` |
| <0.1% | 0.5ms |     1 | 0.5ms | `load::Console/Application.php`             | `<unknown>` |
| <0.1% | 0.5ms |     1 | 0.5ms | `load::EventDispatcher/EventDispatcher.php` | `<unknown>` |
| <0.1% | 0.4ms |     1 | 0.4ms | `load::Repository/PlatformRepository.php`   | `<unknown>` |
| <0.1% | 0.4ms |     1 | 0.4ms | `load::Downloader/GitDownloader.php`        | `<unknown>` |
| <0.1% | 0.4ms |     1 | 0.4ms | `load::Command/RequireCommand.php`          | `<unknown>` |
| <0.1% | 0.4ms |     1 | 0.4ms | `load::Loader/ValidatingArrayLoader.php`    | `<unknown>` |
| <0.1% | 0.4ms |     1 | 0.4ms | `load::Util/Filesystem.php`                 | `<unknown>` |
| <0.1% | 0.4ms |     1 | 0.4ms | `load::Util/RemoteFilesystem.php`           | `<unknown>` |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % |  Time | Calls | Caller   | Location    |
| -----: | ----: | ----: | -------- | ----------- |
| 100.0% | 1.45s |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Caller | Location                       |
| -----: | ----: | ----: | ------ | ------------------------------ |
| 100.0% | 1.45s |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % |  Time | Calls | Caller | Location                                |
| -----: | ----: | ----: | ------ | --------------------------------------- |
| 100.0% | 1.44s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Caller  | Location                       |
| -----: | ----: | ----: | ------- | ------------------------------ |
| 100.0% | 1.42s |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Caller  | Location                                |
| -----: | ----: | ----: | ------- | --------------------------------------- |
| 100.0% | 1.42s |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % |  Time | Calls | Caller         | Location                                |
| -----: | ----: | ----: | -------------- | --------------------------------------- |
| 100.0% | 1.42s |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |  Time | Calls | Caller | Location                                    |
| -----: | ----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 1.38s |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % |  Time | Calls | Caller    | Location                               |
| -----: | ----: | ----: | --------- | -------------------------------------- |
| 100.0% | 1.38s |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % |  Time | Calls | Caller | Location                              |
| -----: | ----: | ----: | ------ | ------------------------------------- |
| 100.0% | 1.24s |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % |  Time | Calls | Caller      | Location                                       |
| -----: | ----: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 1.15s |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % |  Time | Calls | Caller        | Location                                   |
| -----: | ----: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 1.09s |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Caller        | Location                                    |
| ----: | ------: | ------: | ------------- | ------------------------------------------- |
| 99.9% | 909.5ms | 109,466 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |   0.6ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Caller            | Location                                       |
| ----: | ------: | ------: | ----------------- | ---------------------------------------------- |
| 96.8% | 784.5ms | 109,496 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  2.5% |  20.5ms |   2,509 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.7% |   5.4ms |     660 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |  33.0µs |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % |    Time |   Calls | Caller                | Location             |
| -----: | ------: | ------: | --------------------- | -------------------- |
| 100.0% | 680.9ms | 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Caller              | Location             |
| ----: | ------: | ------: | ------------------- | -------------------- |
| 96.2% | 418.6ms | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.8% |  16.4ms |   4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % |    Time |   Calls | Caller  | Location             |
| -----: | ------: | ------: | ------- | -------------------- |
| 100.0% | 167.0ms | 116,846 | `match` | `Composer\Pcre\Preg` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|      % |    Time | Calls | Caller | Location                              |
| -----: | ------: | ----: | ------ | ------------------------------------- |
| 100.0% | 134.1ms |   624 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|      % |   Time | Calls | Caller        | Location                              |
| -----: | -----: | ----: | ------------- | ------------------------------------- |
| 100.0% | 79.6ms |   623 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

###### `normalizePath` (`Composer\Util\Filesystem`)

|     % |   Time | Calls | Caller                 | Location                              |
| ----: | -----: | ----: | ---------------------- | ------------------------------------- |
| 52.5% | 33.3ms | 1,246 | `findShortestPath`     | `Composer\Util\Filesystem`            |
| 46.9% | 29.7ms | 1,247 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
|  0.4% |  0.3ms |    14 | `findShortestPathCode` | `Composer\Util\Filesystem`            |
|  0.2% |  0.1ms |     2 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |

###### `preg_match` (`<unknown>`)

|     % |   Time |   Calls | Caller         | Location                                                       |
| ----: | -----: | ------: | -------------- | -------------------------------------------------------------- |
| 97.2% | 52.3ms | 116,846 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
|  2.0% |  1.1ms |   1,354 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  0.3% |  0.2ms |      48 | `validateName` | `Symfony\Component\Console\Command\Command`                    |
|  0.1% |  0.1ms |       4 | `normalize`    | `Composer\Semver\VersionParser`                                |
|  0.1% |  0.1ms |      40 | `parse`        | `JsonSchema\Uri\UriResolver`                                   |

###### `next` (`FilterIterator`)

|      % |   Time | Calls | Caller      | Location                                       |
| -----: | -----: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 50.8ms |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  85.3% | 43.3ms | 2,198 | `next`      | `FilterIterator`                               |

###### `php_strip_whitespace` (`<unknown>`)

|      % |   Time | Calls | Caller        | Location                                   |
| -----: | -----: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 31.5ms |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `substr` (`<unknown>`)

|     % |  Time |  Calls | Caller             | Location                                       |
| ----: | ----: | -----: | ------------------ | ---------------------------------------------- |
| 80.7% | 9.4ms | 26,003 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  6.0% | 0.7ms |  1,886 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  4.0% | 0.5ms |  1,246 | `findShortestPath` | `Composer\Util\Filesystem`                     |
|  2.5% | 0.3ms |    660 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.2% | 0.3ms |    660 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_match_all` (`<unknown>`)

|     % |   Time | Calls | Caller                  | Location                                              |
| ----: | -----: | ----: | ----------------------- | ----------------------------------------------------- |
| 98.9% | 10.4ms | 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  0.8% |  0.1ms |    20 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.3% | 30.0µs |    36 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `strpos` (`<unknown>`)

|     % |  Time | Calls | Caller             | Location                                       |
| ----: | ----: | ----: | ------------------ | ---------------------------------------------- |
| 29.8% | 1.9ms | 5,018 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| 27.6% | 1.8ms | 4,763 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 17.5% | 1.1ms | 3,130 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
|  9.1% | 0.6ms | 1,320 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  8.2% | 0.5ms | 1,320 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `isDir` (`SplFileInfo`)

|      % |  Time | Calls | Caller   | Location                                                   |
| -----: | ----: | ----: | -------- | ---------------------------------------------------------- |
| 100.0% | 4.2ms |   844 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

###### `strtr` (`<unknown>`)

|     % |  Time | Calls | Caller             | Location                                       |
| ----: | ----: | ----: | ------------------ | ---------------------------------------------- |
| 45.4% | 1.5ms | 3,517 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 28.3% | 0.9ms | 2,509 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  8.9% | 0.3ms |   625 | `addClass`         | `Composer\ClassMapGenerator\ClassMap`          |
|  8.0% | 0.3ms |   660 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  4.3% | 0.1ms |     1 | `getStaticFile`    | `Composer\Autoload\AutoloadGenerator`          |

###### `explode` (`<unknown>`)

|     % |   Time | Calls | Caller                | Location                                          |
| ----: | -----: | ----: | --------------------- | ------------------------------------------------- |
| 81.4% |  2.3ms | 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 15.0% |  0.4ms |   660 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  2.5% |  0.1ms |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.5% | 13.0µs |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.3% |  9.0µs |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 2.7ms |   150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `rewind` (`FilterIterator`)

|     % |  Time | Calls | Caller      | Location                                       |
| ----: | ----: | ----: | ----------- | ---------------------------------------------- |
| 77.3% | 2.0ms |   147 | `next`      | `FilterIterator`                               |
| 22.7% | 0.6ms |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 19.5% | 0.5ms |    12 | `rewind`    | `FilterIterator`                               |

###### `realpath` (`<unknown>`)

|     % |  Time | Calls | Caller           | Location                                       |
| ----: | ----: | ----: | ---------------- | ---------------------------------------------- |
| 98.9% | 2.4ms |   663 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% | 8.0µs |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.3% | 7.0µs |     1 | `translate`      | `JsonSchema\Uri\UriRetriever`                  |
|  0.2% | 6.0µs |     5 | `createComposer` | `Composer\Factory`                             |
|  0.1% | 2.0µs |     4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`          |

###### `stream_get_contents` (`<unknown>`)

|     % |  Time | Calls | Caller            | Location                             |
| ----: | ----: | ----: | ----------------- | ------------------------------------ |
| 99.5% | 2.1ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |
|  0.2% | 5.0µs |     8 | `getErrorOutput`  | `Symfony\Component\Process\Process`  |
|  0.2% | 5.0µs |     8 | `getOutput`       | `Symfony\Component\Process\Process`  |

###### `__construct` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 2.1ms |   153 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `dirname` (`<unknown>`)

|     % |  Time | Calls | Caller                      | Location                                       |
| ----: | ----: | ----: | --------------------------- | ---------------------------------------------- |
| 98.8% | 1.8ms | 4,763 | `findShortestPath`          | `Composer\Util\Filesystem`                     |
|  0.5% | 9.0µs |     1 | `getLoader`                 | `ComposerAutoloaderInitComposerPhar1724333316` |
|  0.4% | 8.0µs |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                   |
|  0.2% | 4.0µs |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% | 1.0µs |     1 | `createComposer`            | `Composer\Factory`                             |

###### `preg_replace_callback` (`<unknown>`)

|     % |  Time | Calls | Caller                | Location                            |
| ----: | ----: | ----: | --------------------- | ----------------------------------- |
| 96.7% | 1.8ms | 3,221 | `replaceCallback`     | `Composer\Pcre\Preg`                |
|  3.3% | 0.1ms |     7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `proc_open` (`<unknown>`)

|     % |  Time | Calls | Caller            | Location                             |
| ----: | ----: | ----: | ----------------- | ------------------------------------ |
| 76.0% | 1.4ms |     8 | `start`           | `Symfony\Component\Process\Process`  |
| 24.0% | 0.4ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `current` (`IteratorIterator`)

|     % |  Time | Calls | Caller      | Location                                                   |
| ----: | ----: | ----: | ----------- | ---------------------------------------------------------- |
| 43.5% | 0.7ms | 2,186 | `next`      | `FilterIterator`                                           |
| 17.0% | 0.3ms |   844 | `accept`    | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |
| 13.4% | 0.2ms |   660 | `accept`    | `Symfony\Component\Finder\Iterator\PathFilterIterator`     |
| 13.3% | 0.2ms |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator`             |
| 12.5% | 0.2ms |   694 | `accept`    | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |

###### `implode` (`<unknown>`)

|     % |   Time | Calls | Caller                    | Location                                       |
| ----: | -----: | ----: | ------------------------- | ---------------------------------------------- |
| 69.8% |  1.0ms | 2,509 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 26.1% |  0.4ms |   660 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.5% | 35.0µs |    89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |
|  0.6% |  8.0µs |    20 | `doWrite`                 | `Composer\IO\ConsoleIO`                        |
|  0.4% |  6.0µs |    19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |

###### `valid` (`IteratorIterator`)

|     % |  Time | Calls | Caller      | Location                                       |
| ----: | ----: | ----: | ----------- | ---------------------------------------------- |
| 81.6% | 1.1ms | 3,186 | `next`      | `FilterIterator`                               |
| 17.7% | 0.2ms |   663 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.7% | 9.0µs |    18 | `rewind`    | `FilterIterator`                               |

###### `load::Repository/ComposerRepository.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 1.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/ShowCommand.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.9ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::process/Process.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.9ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Autoload/AutoloadGenerator.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::console/Application.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Http/CurlDownloader.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/DiagnoseCommand.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/ConfigCommand.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/PluginManager.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::composer/autoload_classmap.php` (`<unknown>`)

|      % |  Time | Calls | Caller          | Location                              |
| -----: | ----: | ----: | --------------- | ------------------------------------- |
| 100.0% | 0.6ms |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `load::Command/CreateProjectCommand.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Composer/Factory.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Console/Application.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::EventDispatcher/EventDispatcher.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Repository/PlatformRepository.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/GitDownloader.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/RequireCommand.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Filesystem.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/RemoteFilesystem.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % |  Time | Calls | Callee            | Location                                  |
| ----: | ----: | ----: | ----------------- | ----------------------------------------- |
| 99.7% | 1.45s |     1 | `run`             | `Composer\Console\Application`            |
|  0.1% | 1.8ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.1% | 1.3ms |     1 | `includeIfExists` | `<unknown>`                               |
|  0.1% | 1.1ms |     1 | `__construct`     | `Composer\Console\Application`            |
| <0.1% | 0.5ms |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % |  Time | Calls | Callee | Location                                |
| -----: | ----: | ----: | ------ | --------------------------------------- |
| 100.0% | 1.45s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|     % |  Time | Calls | Callee        | Location                                |
| ----: | ----: | ----: | ------------- | --------------------------------------- |
| 99.8% | 1.44s |     1 | `doRun`       | `Composer\Console\Application`          |
|  0.1% | 1.7ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
|  0.1% | 0.9ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
| <0.1% | 0.1ms |     1 | `configureIO` | `Symfony\Component\Console\Application` |
| <0.1% | 5.0µs |     2 | `putenv`      | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % |   Time | Calls | Callee        | Location                                |
| ----: | -----: | ----: | ------------- | --------------------------------------- |
| 98.5% |  1.42s |     1 | `doRun`       | `Symfony\Component\Console\Application` |
|  1.3% | 18.5ms |     2 | `find`        | `Symfony\Component\Console\Application` |
|  0.2% |  2.3ms |     9 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
| <0.1% |  0.3ms |     2 | `call`        | `Composer\Util\Silencer`                |
| <0.1% | 31.0µs |     1 | `getInstance` | `Composer\Util\Http\ProxyManager`       |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Callee               | Location                                     |
| -----: | ----: | ----: | -------------------- | -------------------------------------------- |
| 100.0% | 1.42s |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
|  <0.1% | 0.4ms |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
|  <0.1% | 0.2ms |     1 | `find`               | `Symfony\Component\Console\Application`      |
|  <0.1% | 0.1ms |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
|  <0.1% | 9.0µs |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Callee        | Location                                     |
| -----: | ----: | ----: | ------------- | -------------------------------------------- |
| 100.0% | 1.42s |     1 | `run`         | `Symfony\Component\Console\Command\Command`  |
|  <0.1% | 6.0µs |     1 | `getIterator` | `Symfony\Component\Console\Helper\HelperSet` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % |   Time | Calls | Callee                       | Location                                    |
| ----: | -----: | ----: | ---------------------------- | ------------------------------------------- |
| 97.2% |  1.38s |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  2.8% | 39.1ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |  0.3ms |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% | 34.0µs |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% | 10.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |  Time | Calls | Callee      | Location                                   |
| -----: | ----: | ----: | ----------- | ------------------------------------------ |
| 100.0% | 1.38s |     1 | `dump`      | `Composer\Autoload\AutoloadGenerator`      |
|  <0.1% | 0.1ms |     2 | `write`     | `Composer\IO\ConsoleIO`                    |
|  <0.1% | 0.1ms |     1 | `loadClass` | `Composer\Autoload\ClassLoader`            |
|  <0.1% | 0.1ms |     9 | `getOption` | `Symfony\Component\Console\Input\Input`    |
|  <0.1% | 0.1ms |     1 | `dispatch`  | `Composer\EventDispatcher\EventDispatcher` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % |    Time | Calls | Callee                      | Location                                       |
| ----: | ------: | ----: | --------------------------- | ---------------------------------------------- |
| 89.9% |   1.24s |     3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  9.7% | 134.1ms |   624 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |   1.4ms |     1 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |   0.7ms |     6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
| <0.1% |   0.3ms |   624 | `var_export`                | `<unknown>`                                    |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % |   Time | Calls | Callee           | Location                                       |
| ----: | -----: | ----: | ---------------- | ---------------------------------------------- |
| 93.0% |  1.15s |   660 | `findClasses`    | `Composer\ClassMapGenerator\PhpFileParser`     |
|  4.1% | 50.8ms |   660 | `next`           | `FilterIterator`                               |
|  1.2% | 14.8ms |   660 | `normalizePath`  | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |  2.6ms |   660 | `isAbsolutePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |  2.4ms |   663 | `realpath`       | `<unknown>`                                    |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % |   Time | Calls | Callee                 | Location                                    |
| ----: | -----: | ----: | ---------------------- | ------------------------------------------- |
| 94.6% |  1.09s |   660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  2.7% | 31.5ms |   660 | `php_strip_whitespace` | `<unknown>`                                 |
|  1.1% | 12.7ms |   660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  0.5% |  6.0ms |   660 | `matchAll`             | `Composer\Pcre\Preg`                        |
| <0.1% |  0.5ms |   619 | `str_replace`          | `<unknown>`                                 |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Callee        | Location                                    |
| ----: | ------: | ------: | ------------- | ------------------------------------------- |
| 83.3% | 909.5ms | 109,466 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.7% |  18.5ms |  23,586 | `skipString`  | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.9% |   9.4ms |  26,003 | `substr`      | `<unknown>`                                 |
|  0.3% |   3.4ms |     602 | `isMatch`     | `Composer\Pcre\Preg`                        |
|  0.1% |   1.6ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Callee                | Location             |
| ----: | ------: | ------: | --------------------- | -------------------- |
| 86.2% | 784.5ms | 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Callee              | Location             |
| ----: | ------: | ------: | ------------------- | -------------------- |
| 84.0% | 680.9ms | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Callee                  | Location             |
| ----: | ------: | ------: | ----------------------- | -------------------- |
| 61.5% | 418.6ms | 112,666 | `match`                 | `Composer\Pcre\Preg` |
|  6.3% |  43.0ms | 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Callee               | Location             |
| ----: | ------: | ------: | -------------------- | -------------------- |
| 38.4% | 167.0ms | 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
|  9.8% |  42.6ms | 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Callee       | Location    |
| ----: | -----: | ------: | ------------ | ----------- |
| 31.3% | 52.3ms | 116,846 | `preg_match` | `<unknown>` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|     % |   Time | Calls | Callee             | Location                   |
| ----: | -----: | ----: | ------------------ | -------------------------- |
| 59.4% | 79.6ms |   623 | `findShortestPath` | `Composer\Util\Filesystem` |
| 22.2% | 29.7ms | 1,247 | `normalizePath`    | `Composer\Util\Filesystem` |
| 14.5% | 19.4ms | 1,247 | `isAbsolutePath`   | `Composer\Util\Filesystem` |
|  0.4% |  0.5ms | 1,248 | `strpos`           | `<unknown>`                |
|  0.3% |  0.4ms |   624 | `var_export`       | `<unknown>`                |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|     % |   Time | Calls | Callee           | Location                   |
| ----: | -----: | ----: | ---------------- | -------------------------- |
| 41.8% | 33.3ms | 1,246 | `normalizePath`  | `Composer\Util\Filesystem` |
| 21.8% | 17.3ms | 3,517 | `isMatch`        | `Composer\Pcre\Preg`       |
|  2.3% |  1.8ms | 4,763 | `dirname`        | `<unknown>`                |
|  2.2% |  1.8ms | 4,763 | `strpos`         | `<unknown>`                |
|  2.2% |  1.7ms | 1,246 | `isAbsolutePath` | `Composer\Util\Filesystem` |

###### `normalizePath` (`Composer\Util\Filesystem`)

|     % |   Time | Calls | Callee                | Location             |
| ----: | -----: | ----: | --------------------- | -------------------- |
| 32.4% | 20.5ms | 2,509 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |
| 11.1% |  7.0ms | 2,509 | `replaceCallback`     | `Composer\Pcre\Preg` |
|  3.6% |  2.3ms | 2,509 | `explode`             | `<unknown>`          |
|  3.0% |  1.9ms | 5,018 | `strpos`              | `<unknown>`          |
|  1.6% |  1.0ms | 2,509 | `implode`             | `<unknown>`          |

###### `next` (`FilterIterator`)

|     % |   Time | Calls | Callee    | Location                                                       |
| ----: | -----: | ----: | --------- | -------------------------------------------------------------- |
| 85.3% | 43.3ms | 2,198 | `next`    | `FilterIterator`                                               |
| 12.5% |  6.3ms |   838 | `accept`  | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`     |
|  8.3% |  4.2ms |   691 | `accept`  | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`     |
|  7.7% |  3.9ms |   691 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  7.4% |  3.7ms |   657 | `accept`  | `Symfony\Component\Finder\Iterator\PathFilterIterator`         |

###### `getChildren` (`RecursiveDirectoryIterator`)

|     % |  Time | Calls | Callee        | Location                                                       |
| ----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 88.7% | 2.4ms |   150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `rewind` (`FilterIterator`)

|     % |  Time | Calls | Callee        | Location                                                           |
| ----: | ----: | ----: | ------------- | ------------------------------------------------------------------ |
| 40.3% | 1.0ms |   153 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 19.5% | 0.5ms |    12 | `rewind`      | `FilterIterator`                                                   |
| 10.0% | 0.3ms |   153 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  2.9% | 0.1ms |     3 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  2.7% | 0.1ms |   153 | `key`         | `FilesystemIterator`                                               |

###### `preg_replace_callback` (`<unknown>`)

|    % |  Time | Calls | Callee                                 | Location              |
| ---: | ----: | ----: | -------------------------------------- | --------------------- |
| 6.9% | 0.1ms |     3 | `{closure:Composer\Config::process()}` | `Composer\Config:531` |

## CPU

### Hottest functions

#### Self CPU time

Functions with the most CPU time spent within the function body, excluding callees.

|     % | CPU time |   Calls |   Mean | Function                | Location                                       |
| ----: | -------: | ------: | -----: | ----------------------- | ---------------------------------------------- |
| 14.2% |  205.5ms | 116,846 |  1.8µs | `match`                 | `Composer\Pcre\Preg`                           |
| 13.6% |  196.8ms | 112,666 |  1.7µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
|  8.9% |  128.7ms | 112,666 |  1.1µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  8.6% |  123.8ms | 109,496 |  1.1µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  8.0% |  115.5ms |     660 |  0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  7.9% |  114.6ms | 116,846 |  1.0µs | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  5.3% |   76.1ms | 118,310 |  0.6µs | `preg_match`            | `<unknown>`                                    |
|  4.7% |   67.9ms | 118,166 |  0.6µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  4.5% |   65.8ms | 112,666 |  0.6µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  2.2% |   31.9ms |     660 | 48.3µs | `php_strip_whitespace`  | `<unknown>`                                    |
|  1.6% |   22.5ms |  23,586 |  1.0µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  1.3% |   19.5ms |   2,507 |  7.8µs | `isAbsolutePath`        | `Composer\Util\Filesystem`                     |
|  1.3% |   19.0ms |   2,509 |  7.6µs | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  1.2% |   17.6ms |  31,904 |  0.6µs | `substr`                | `<unknown>`                                    |
|  0.9% |   13.7ms |   2,858 |  4.8µs | `next`                  | `FilterIterator`                               |
|  0.9% |   13.6ms |  16,881 |  0.8µs | `strpos`                | `<unknown>`                                    |
|  0.9% |   12.5ms |     623 | 20.0µs | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  0.8% |   11.5ms |   7,670 |  1.5µs | `strtr`                 | `<unknown>`                                    |
|  0.8% |   10.9ms |   1,376 |  7.9µs | `preg_match_all`        | `<unknown>`                                    |
|  0.5% |    7.0ms |       3 |  2.3ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|     % | CPU time |   Calls |   Mean | Function                | Location                                       |
| ----: | -------: | ------: | -----: | ----------------------- | ---------------------------------------------- |
| 14.2% |  205.5ms | 116,846 |  1.8µs | `match`                 | `Composer\Pcre\Preg`                           |
| 13.6% |  196.8ms | 112,666 |  1.7µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
|  8.9% |  128.7ms | 112,666 |  1.1µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  8.6% |  123.8ms | 109,496 |  1.1µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  8.0% |  115.5ms |     660 |  0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  7.9% |  114.6ms | 116,846 |  1.0µs | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  4.7% |   67.9ms | 118,166 |  0.6µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  4.5% |   65.8ms | 112,666 |  0.6µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  1.6% |   22.5ms |  23,586 |  1.0µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  1.3% |   19.5ms |   2,507 |  7.8µs | `isAbsolutePath`        | `Composer\Util\Filesystem`                     |
|  1.3% |   19.0ms |   2,509 |  7.6µs | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  0.9% |   12.5ms |     623 | 20.0µs | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  0.5% |    7.0ms |       3 |  2.3ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.5% |    6.9ms |     660 | 10.5µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.4% |    5.9ms |   3,221 |  1.8µs | `replaceCallback`       | `Composer\Pcre\Preg`                           |
|  0.4% |    5.3ms |   4,180 |  1.3µs | `isMatch`               | `Composer\Pcre\Preg`                           |
|  0.3% |    4.0ms |     660 |  6.1µs | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |    4.0ms |   1,320 |  3.0µs | `matchAll`              | `Composer\Pcre\Preg`                           |
|  0.2% |    3.3ms |     624 |  5.4µs | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% |    2.4ms |   3,507 |  0.7µs | `peek`                  | `Composer\ClassMapGenerator\PhpFileCleaner`    |

###### Standard library

|    % | CPU time |   Calls |   Mean | Function                | Location                     |
| ---: | -------: | ------: | -----: | ----------------------- | ---------------------------- |
| 5.3% |   76.1ms | 118,310 |  0.6µs | `preg_match`            | `<unknown>`                  |
| 2.2% |   31.9ms |     660 | 48.3µs | `php_strip_whitespace`  | `<unknown>`                  |
| 1.2% |   17.6ms |  31,904 |  0.6µs | `substr`                | `<unknown>`                  |
| 0.9% |   13.7ms |   2,858 |  4.8µs | `next`                  | `FilterIterator`             |
| 0.9% |   13.6ms |  16,881 |  0.8µs | `strpos`                | `<unknown>`                  |
| 0.8% |   11.5ms |   7,670 |  1.5µs | `strtr`                 | `<unknown>`                  |
| 0.8% |   10.9ms |   1,376 |  7.9µs | `preg_match_all`        | `<unknown>`                  |
| 0.3% |    4.4ms |     844 |  5.2µs | `isDir`                 | `SplFileInfo`                |
| 0.2% |    3.5ms |   3,422 |  1.0µs | `explode`               | `<unknown>`                  |
| 0.2% |    3.2ms |   5,056 |  0.6µs | `current`               | `IteratorIterator`           |
| 0.2% |    2.9ms |   4,786 |  0.6µs | `dirname`               | `<unknown>`                  |
| 0.2% |    2.7ms |     681 |  4.0µs | `realpath`              | `<unknown>`                  |
| 0.2% |    2.5ms |   3,228 |  0.8µs | `preg_replace_callback` | `<unknown>`                  |
| 0.2% |    2.2ms |   3,867 |  0.6µs | `valid`                 | `IteratorIterator`           |
| 0.2% |    2.2ms |   3,317 |  0.7µs | `implode`               | `<unknown>`                  |
| 0.2% |    2.2ms |     153 | 14.5µs | `__construct`           | `RecursiveDirectoryIterator` |
| 0.1% |    1.9ms |   3,227 |  0.6µs | `is_scalar`             | `<unknown>`                  |
| 0.1% |    1.3ms |   1,254 |  1.0µs | `var_export`            | `<unknown>`                  |
| 0.1% |    1.3ms |     844 |  1.5µs | `next`                  | `DirectoryIterator`          |
| 0.1% |    1.3ms |   2,198 |  0.6µs | `key`                   | `IteratorIterator`           |

###### Compiler

|     % | CPU time | Calls |  Mean | Function                                    | Location    |
| ----: | -------: | ----: | ----: | ------------------------------------------- | ----------- |
|  0.1% |    1.3ms |     1 | 1.3ms | `load::Repository/ComposerRepository.php`   | `<unknown>` |
|  0.1% |    0.9ms |     1 | 0.9ms | `load::Command/ShowCommand.php`             | `<unknown>` |
|  0.1% |    0.9ms |     1 | 0.9ms | `load::process/Process.php`                 | `<unknown>` |
| <0.1% |    0.7ms |     1 | 0.7ms | `load::Autoload/AutoloadGenerator.php`      | `<unknown>` |
| <0.1% |    0.7ms |     1 | 0.7ms | `load::console/Application.php`             | `<unknown>` |
| <0.1% |    0.7ms |     1 | 0.7ms | `load::Http/CurlDownloader.php`             | `<unknown>` |
| <0.1% |    0.7ms |     1 | 0.7ms | `load::Command/DiagnoseCommand.php`         | `<unknown>` |
| <0.1% |    0.6ms |     1 | 0.6ms | `load::Command/ConfigCommand.php`           | `<unknown>` |
| <0.1% |    0.6ms |     1 | 0.6ms | `load::Plugin/PluginManager.php`            | `<unknown>` |
| <0.1% |    0.6ms |     1 | 0.6ms | `load::composer/autoload_classmap.php`      | `<unknown>` |
| <0.1% |    0.5ms |     1 | 0.5ms | `load::Command/CreateProjectCommand.php`    | `<unknown>` |
| <0.1% |    0.5ms |     1 | 0.5ms | `load::Composer/Factory.php`                | `<unknown>` |
| <0.1% |    0.5ms |     1 | 0.5ms | `load::Console/Application.php`             | `<unknown>` |
| <0.1% |    0.5ms |     1 | 0.5ms | `load::EventDispatcher/EventDispatcher.php` | `<unknown>` |
| <0.1% |    0.4ms |     1 | 0.4ms | `load::Repository/PlatformRepository.php`   | `<unknown>` |
| <0.1% |    0.4ms |     1 | 0.4ms | `load::Downloader/GitDownloader.php`        | `<unknown>` |
| <0.1% |    0.4ms |     1 | 0.4ms | `load::Loader/ValidatingArrayLoader.php`    | `<unknown>` |
| <0.1% |    0.4ms |     1 | 0.4ms | `load::Command/RequireCommand.php`          | `<unknown>` |
| <0.1% |    0.4ms |     1 | 0.4ms | `load::Util/Filesystem.php`                 | `<unknown>` |
| <0.1% |    0.4ms |     1 | 0.4ms | `load::Util/RemoteFilesystem.php`           | `<unknown>` |

#### Total CPU time

Functions with the most CPU time spent within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|      % | CPU time |   Calls |    Mean | Function              | Location                                       |
| -----: | -------: | ------: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |    1.45s |       1 |   1.45s | `main()`              | `<unknown>`                                    |
|  99.7% |    1.44s |       1 |   1.44s | `run`                 | `Composer\Console\Application`                 |
|  99.7% |    1.44s |       1 |   1.44s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.6% |    1.44s |       1 |   1.44s | `doRun`               | `Composer\Console\Application`                 |
|  98.1% |    1.42s |       1 |   1.42s | `doRun`               | `Symfony\Component\Console\Application`        |
|  98.1% |    1.42s |       1 |   1.42s | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  98.1% |    1.42s |       1 |   1.42s | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  95.5% |    1.38s |       1 |   1.38s | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  95.5% |    1.38s |       1 |   1.38s | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  85.8% |    1.24s |       3 | 413.6ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  79.8% |    1.15s |     660 |   1.7ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  75.5% |    1.09s |     660 |   1.7ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  64.4% |  932.2ms | 109,496 |   8.5µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  57.7% |  835.2ms | 112,666 |   7.4µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  48.8% |  706.5ms | 112,666 |   6.3µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  31.9% |  461.2ms | 116,846 |   3.9µs | `match`               | `Composer\Pcre\Preg`                           |
|  13.0% |  188.7ms | 116,846 |   1.6µs | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   9.3% |  134.2ms |     624 |   0.2ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   5.5% |   79.8ms |     623 |   0.1ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |
|   5.3% |   76.1ms | 118,310 |   0.6µs | `preg_match`          | `<unknown>`                                    |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|      % | CPU time |   Calls |    Mean | Function              | Location                                       |
| -----: | -------: | ------: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |    1.45s |       1 |   1.45s | `main()`              | `<unknown>`                                    |
|  99.7% |    1.44s |       1 |   1.44s | `run`                 | `Composer\Console\Application`                 |
|  99.7% |    1.44s |       1 |   1.44s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.6% |    1.44s |       1 |   1.44s | `doRun`               | `Composer\Console\Application`                 |
|  98.1% |    1.42s |       1 |   1.42s | `doRun`               | `Symfony\Component\Console\Application`        |
|  98.1% |    1.42s |       1 |   1.42s | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  98.1% |    1.42s |       1 |   1.42s | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  95.5% |    1.38s |       1 |   1.38s | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  95.5% |    1.38s |       1 |   1.38s | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  85.8% |    1.24s |       3 | 413.6ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  79.8% |    1.15s |     660 |   1.7ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  75.5% |    1.09s |     660 |   1.7ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  64.4% |  932.2ms | 109,496 |   8.5µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  57.7% |  835.2ms | 112,666 |   7.4µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  48.8% |  706.5ms | 112,666 |   6.3µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  31.9% |  461.2ms | 116,846 |   3.9µs | `match`               | `Composer\Pcre\Preg`                           |
|  13.0% |  188.7ms | 116,846 |   1.6µs | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   9.3% |  134.2ms |     624 |   0.2ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   5.5% |   79.8ms |     623 |   0.1ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |
|   4.7% |   67.9ms | 118,166 |   0.6µs | `checkOffsetCapture`  | `Composer\Pcre\Preg`                           |

###### Standard library

|    % | CPU time |   Calls |   Mean | Function                | Location                     |
| ---: | -------: | ------: | -----: | ----------------------- | ---------------------------- |
| 5.3% |   76.1ms | 118,310 |  0.6µs | `preg_match`            | `<unknown>`                  |
| 3.5% |   50.9ms |   2,858 | 17.8µs | `next`                  | `FilterIterator`             |
| 2.2% |   31.9ms |     660 | 48.3µs | `php_strip_whitespace`  | `<unknown>`                  |
| 1.2% |   17.6ms |  31,904 |  0.6µs | `substr`                | `<unknown>`                  |
| 0.9% |   13.6ms |  16,881 |  0.8µs | `strpos`                | `<unknown>`                  |
| 0.8% |   11.5ms |   7,670 |  1.5µs | `strtr`                 | `<unknown>`                  |
| 0.8% |   10.9ms |   1,376 |  7.9µs | `preg_match_all`        | `<unknown>`                  |
| 0.3% |    4.4ms |     844 |  5.2µs | `isDir`                 | `SplFileInfo`                |
| 0.2% |    3.5ms |   3,422 |  1.0µs | `explode`               | `<unknown>`                  |
| 0.2% |    3.2ms |   5,056 |  0.6µs | `current`               | `IteratorIterator`           |
| 0.2% |    2.9ms |   4,786 |  0.6µs | `dirname`               | `<unknown>`                  |
| 0.2% |    2.7ms |     150 | 18.3µs | `getChildren`           | `RecursiveDirectoryIterator` |
| 0.2% |    2.7ms |     681 |  4.0µs | `realpath`              | `<unknown>`                  |
| 0.2% |    2.7ms |   3,228 |  0.8µs | `preg_replace_callback` | `<unknown>`                  |
| 0.2% |    2.6ms |     162 | 16.1µs | `rewind`                | `FilterIterator`             |
| 0.2% |    2.2ms |   3,867 |  0.6µs | `valid`                 | `IteratorIterator`           |
| 0.2% |    2.2ms |   3,317 |  0.7µs | `implode`               | `<unknown>`                  |
| 0.2% |    2.2ms |     153 | 14.5µs | `__construct`           | `RecursiveDirectoryIterator` |
| 0.1% |    1.9ms |   3,227 |  0.6µs | `is_scalar`             | `<unknown>`                  |
| 0.1% |    1.3ms |   1,254 |  1.0µs | `var_export`            | `<unknown>`                  |

###### Compiler

|     % | CPU time | Calls |  Mean | Function                                    | Location    |
| ----: | -------: | ----: | ----: | ------------------------------------------- | ----------- |
|  0.1% |    1.3ms |     1 | 1.3ms | `load::Repository/ComposerRepository.php`   | `<unknown>` |
|  0.1% |    0.9ms |     1 | 0.9ms | `load::Command/ShowCommand.php`             | `<unknown>` |
|  0.1% |    0.9ms |     1 | 0.9ms | `load::process/Process.php`                 | `<unknown>` |
| <0.1% |    0.7ms |     1 | 0.7ms | `load::Autoload/AutoloadGenerator.php`      | `<unknown>` |
| <0.1% |    0.7ms |     1 | 0.7ms | `load::console/Application.php`             | `<unknown>` |
| <0.1% |    0.7ms |     1 | 0.7ms | `load::Http/CurlDownloader.php`             | `<unknown>` |
| <0.1% |    0.7ms |     1 | 0.7ms | `load::Command/DiagnoseCommand.php`         | `<unknown>` |
| <0.1% |    0.6ms |     1 | 0.6ms | `load::Command/ConfigCommand.php`           | `<unknown>` |
| <0.1% |    0.6ms |     1 | 0.6ms | `load::Plugin/PluginManager.php`            | `<unknown>` |
| <0.1% |    0.6ms |     1 | 0.6ms | `load::composer/autoload_classmap.php`      | `<unknown>` |
| <0.1% |    0.5ms |     1 | 0.5ms | `load::Command/CreateProjectCommand.php`    | `<unknown>` |
| <0.1% |    0.5ms |     1 | 0.5ms | `load::Composer/Factory.php`                | `<unknown>` |
| <0.1% |    0.5ms |     1 | 0.5ms | `load::Console/Application.php`             | `<unknown>` |
| <0.1% |    0.5ms |     1 | 0.5ms | `load::EventDispatcher/EventDispatcher.php` | `<unknown>` |
| <0.1% |    0.4ms |     1 | 0.4ms | `load::Repository/PlatformRepository.php`   | `<unknown>` |
| <0.1% |    0.4ms |     1 | 0.4ms | `load::Downloader/GitDownloader.php`        | `<unknown>` |
| <0.1% |    0.4ms |     1 | 0.4ms | `load::Loader/ValidatingArrayLoader.php`    | `<unknown>` |
| <0.1% |    0.4ms |     1 | 0.4ms | `load::Command/RequireCommand.php`          | `<unknown>` |
| <0.1% |    0.4ms |     1 | 0.4ms | `load::Util/Filesystem.php`                 | `<unknown>` |
| <0.1% |    0.4ms |     1 | 0.4ms | `load::Util/RemoteFilesystem.php`           | `<unknown>` |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % | CPU time | Calls | Caller   | Location    |
| -----: | -------: | ----: | -------- | ----------- |
| 100.0% |    1.44s |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Caller | Location                       |
| -----: | -------: | ----: | ------ | ------------------------------ |
| 100.0% |    1.44s |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % | CPU time | Calls | Caller | Location                                |
| -----: | -------: | ----: | ------ | --------------------------------------- |
| 100.0% |    1.44s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Caller  | Location                       |
| -----: | -------: | ----: | ------- | ------------------------------ |
| 100.0% |    1.42s |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Caller  | Location                                |
| -----: | -------: | ----: | ------- | --------------------------------------- |
| 100.0% |    1.42s |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | CPU time | Calls | Caller         | Location                                |
| -----: | -------: | ----: | -------------- | --------------------------------------- |
| 100.0% |    1.42s |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | CPU time | Calls | Caller | Location                                    |
| -----: | -------: | ----: | ------ | ------------------------------------------- |
| 100.0% |    1.38s |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | CPU time | Calls | Caller    | Location                               |
| -----: | -------: | ----: | --------- | -------------------------------------- |
| 100.0% |    1.38s |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | CPU time | Calls | Caller | Location                              |
| -----: | -------: | ----: | ------ | ------------------------------------- |
| 100.0% |    1.24s |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | CPU time | Calls | Caller      | Location                                       |
| -----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |    1.15s |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | CPU time | Calls | Caller        | Location                                   |
| -----: | -------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |    1.09s |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | CPU time |   Calls | Caller        | Location                                    |
| ----: | -------: | ------: | ------------- | ------------------------------------------- |
| 99.9% |  931.6ms | 109,466 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |    0.6ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Caller            | Location                                       |
| ----: | -------: | ------: | ----------------- | ---------------------------------------------- |
| 96.8% |  808.4ms | 109,496 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  2.5% |   21.1ms |   2,509 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.7% |    5.6ms |     660 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |   33.0µs |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | CPU time |   Calls | Caller                | Location             |
| -----: | -------: | ------: | --------------------- | -------------------- |
| 100.0% |  706.5ms | 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Caller              | Location             |
| ----: | -------: | ------: | ------------------- | -------------------- |
| 96.2% |  443.9ms | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.8% |   17.3ms |   4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | CPU time |   Calls | Caller  | Location             |
| -----: | -------: | ------: | ------- | -------------------- |
| 100.0% |  188.7ms | 116,846 | `match` | `Composer\Pcre\Preg` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|      % | CPU time | Calls | Caller | Location                              |
| -----: | -------: | ----: | ------ | ------------------------------------- |
| 100.0% |  134.2ms |   624 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|      % | CPU time | Calls | Caller        | Location                              |
| -----: | -------: | ----: | ------------- | ------------------------------------- |
| 100.0% |   79.8ms |   623 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

###### `preg_match` (`<unknown>`)

|     % | CPU time |   Calls | Caller         | Location                                                       |
| ----: | -------: | ------: | -------------- | -------------------------------------------------------------- |
| 97.5% |   74.2ms | 116,846 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
|  1.9% |    1.5ms |   1,354 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  0.2% |    0.2ms |      48 | `validateName` | `Symfony\Component\Console\Command\Command`                    |
|  0.1% |    0.1ms |       4 | `normalize`    | `Composer\Semver\VersionParser`                                |
|  0.1% |    0.1ms |      40 | `parse`        | `JsonSchema\Uri\UriResolver`                                   |

###### `checkOffsetCapture` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Caller     | Location             |
| ----: | -------: | ------: | ---------- | -------------------- |
| 98.7% |   67.0ms | 116,846 | `match`    | `Composer\Pcre\Preg` |
|  1.3% |    0.9ms |   1,320 | `matchAll` | `Composer\Pcre\Preg` |

###### `next` (`FilterIterator`)

|      % | CPU time | Calls | Caller      | Location                                       |
| -----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |   50.9ms |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  85.3% |   43.5ms | 2,198 | `next`      | `FilterIterator`                               |

###### `php_strip_whitespace` (`<unknown>`)

|      % | CPU time | Calls | Caller        | Location                                   |
| -----: | -------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |   31.9ms |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `substr` (`<unknown>`)

|     % | CPU time |  Calls | Caller             | Location                                       |
| ----: | -------: | -----: | ------------------ | ---------------------------------------------- |
| 80.2% |   14.2ms | 26,003 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  6.2% |    1.1ms |  1,886 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  3.9% |    0.7ms |  1,246 | `findShortestPath` | `Composer\Util\Filesystem`                     |
|  2.7% |    0.5ms |    660 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.4% |    0.4ms |    660 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `strpos` (`<unknown>`)

|     % | CPU time | Calls | Caller             | Location                                       |
| ----: | -------: | ----: | ------------------ | ---------------------------------------------- |
| 45.7% |    6.2ms | 4,763 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 21.1% |    2.9ms | 5,018 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| 14.0% |    1.9ms | 3,130 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
|  6.7% |    0.9ms | 1,320 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  6.1% |    0.8ms | 1,320 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `strtr` (`<unknown>`)

|     % | CPU time | Calls | Caller                  | Location                                       |
| ----: | -------: | ----: | ----------------------- | ---------------------------------------------- |
| 69.1% |    8.0ms | 2,509 | `normalizePath`         | `Composer\Util\Filesystem`                     |
| 19.4% |    2.2ms | 3,517 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  4.0% |    0.5ms |   625 | `addClass`              | `Composer\ClassMapGenerator\ClassMap`          |
|  3.9% |    0.5ms |   660 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  1.5% |    0.2ms |   227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |

###### `preg_match_all` (`<unknown>`)

|     % | CPU time | Calls | Caller                  | Location                                              |
| ----: | -------: | ----: | ----------------------- | ----------------------------------------------------- |
| 98.8% |   10.8ms | 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  0.8% |    0.1ms |    20 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.4% |   42.0µs |    36 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `isDir` (`SplFileInfo`)

|      % | CPU time | Calls | Caller   | Location                                                   |
| -----: | -------: | ----: | -------- | ---------------------------------------------------------- |
| 100.0% |    4.4ms |   844 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

###### `explode` (`<unknown>`)

|     % | CPU time | Calls | Caller                | Location                                          |
| ----: | -------: | ----: | --------------------- | ------------------------------------------------- |
| 79.2% |    2.8ms | 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 16.6% |    0.6ms |   660 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  3.1% |    0.1ms |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.5% |   18.0µs |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.3% |    9.0µs |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `current` (`IteratorIterator`)

|     % | CPU time | Calls | Caller      | Location                                                   |
| ----: | -------: | ----: | ----------- | ---------------------------------------------------------- |
| 43.3% |    1.4ms | 2,186 | `next`      | `FilterIterator`                                           |
| 16.7% |    0.5ms |   844 | `accept`    | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |
| 14.1% |    0.5ms |   694 | `accept`    | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |
| 13.5% |    0.4ms |   660 | `accept`    | `Symfony\Component\Finder\Iterator\PathFilterIterator`     |
| 12.3% |    0.4ms |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator`             |

###### `dirname` (`<unknown>`)

|     % | CPU time | Calls | Caller                      | Location                                       |
| ----: | -------: | ----: | --------------------------- | ---------------------------------------------- |
| 99.2% |    2.8ms | 4,763 | `findShortestPath`          | `Composer\Util\Filesystem`                     |
|  0.3% |    9.0µs |     1 | `getLoader`                 | `ComposerAutoloaderInitComposerPhar1724333316` |
|  0.2% |    7.0µs |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                   |
|  0.2% |    5.0µs |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
| <0.1% |    1.0µs |     1 | `createComposer`            | `Composer\Factory`                             |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % | CPU time | Calls | Caller        | Location                                                       |
| -----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |    2.7ms |   150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `realpath` (`<unknown>`)

|     % | CPU time | Calls | Caller           | Location                                       |
| ----: | -------: | ----: | ---------------- | ---------------------------------------------- |
| 98.8% |    2.7ms |   663 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |    9.0µs |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.3% |    8.0µs |     5 | `createComposer` | `Composer\Factory`                             |
|  0.3% |    8.0µs |     1 | `translate`      | `JsonSchema\Uri\UriRetriever`                  |
|  0.1% |    3.0µs |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`                   |

###### `preg_replace_callback` (`<unknown>`)

|     % | CPU time | Calls | Caller                | Location                            |
| ----: | -------: | ----: | --------------------- | ----------------------------------- |
| 97.7% |    2.6ms | 3,221 | `replaceCallback`     | `Composer\Pcre\Preg`                |
|  2.3% |    0.1ms |     7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `rewind` (`FilterIterator`)

|     % | CPU time | Calls | Caller      | Location                                       |
| ----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 77.5% |    2.0ms |   147 | `next`      | `FilterIterator`                               |
| 22.5% |    0.6ms |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 19.3% |    0.5ms |    12 | `rewind`    | `FilterIterator`                               |

###### `valid` (`IteratorIterator`)

|     % | CPU time | Calls | Caller      | Location                                       |
| ----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 81.8% |    1.8ms | 3,186 | `next`      | `FilterIterator`                               |
| 17.8% |    0.4ms |   663 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.4% |    8.0µs |    18 | `rewind`    | `FilterIterator`                               |

###### `implode` (`<unknown>`)

|     % | CPU time | Calls | Caller                    | Location                                       |
| ----: | -------: | ----: | ------------------------- | ---------------------------------------------- |
| 72.3% |    1.6ms | 2,509 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 23.2% |    0.5ms |   660 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.4% |    0.1ms |    89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |
|  0.7% |   16.0µs |    19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |
|  0.5% |   12.0µs |    20 | `doWrite`                 | `Composer\IO\ConsoleIO`                        |

###### `__construct` (`RecursiveDirectoryIterator`)

|      % | CPU time | Calls | Caller        | Location                                                       |
| -----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |    2.2ms |   153 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `is_scalar` (`<unknown>`)

|     % | CPU time | Calls | Caller            | Location                              |
| ----: | -------: | ----: | ----------------- | ------------------------------------- |
| 99.6% |    1.9ms | 3,221 | `replaceCallback` | `Composer\Pcre\Preg`                  |
|  0.3% |    5.0µs |     4 | `replace`         | `Composer\Pcre\Preg`                  |
|  0.1% |    1.0µs |     1 | `createObject`    | `Composer\Package\Loader\ArrayLoader` |
|  0.1% |    1.0µs |     1 | `getBranchAlias`  | `Composer\Package\Loader\ArrayLoader` |

###### `var_export` (`<unknown>`)

|     % | CPU time | Calls | Caller                 | Location                              |
| ----: | -------: | ----: | ---------------------- | ------------------------------------- |
| 45.3% |    0.6ms |   624 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
| 40.3% |    0.5ms |   624 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
| 12.9% |    0.2ms |     5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |
|  1.5% |   20.0µs |     1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `load::Repository/ComposerRepository.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    1.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/ShowCommand.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.9ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::process/Process.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.9ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Autoload/AutoloadGenerator.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::console/Application.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Http/CurlDownloader.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/DiagnoseCommand.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/ConfigCommand.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/PluginManager.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::composer/autoload_classmap.php` (`<unknown>`)

|      % | CPU time | Calls | Caller          | Location                              |
| -----: | -------: | ----: | --------------- | ------------------------------------- |
| 100.0% |    0.6ms |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `load::Command/CreateProjectCommand.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Composer/Factory.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Console/Application.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::EventDispatcher/EventDispatcher.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Repository/PlatformRepository.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/GitDownloader.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/RequireCommand.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Filesystem.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/RemoteFilesystem.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % | CPU time | Calls | Callee            | Location                                  |
| ----: | -------: | ----: | ----------------- | ----------------------------------------- |
| 99.7% |    1.44s |     1 | `run`             | `Composer\Console\Application`            |
|  0.1% |    1.8ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.1% |    1.3ms |     1 | `includeIfExists` | `<unknown>`                               |
|  0.1% |    1.1ms |     1 | `__construct`     | `Composer\Console\Application`            |
| <0.1% |    0.5ms |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % | CPU time | Calls | Callee | Location                                |
| -----: | -------: | ----: | ------ | --------------------------------------- |
| 100.0% |    1.44s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Callee        | Location                                |
| -----: | -------: | ----: | ------------- | --------------------------------------- |
| 100.0% |    1.44s |     1 | `doRun`       | `Composer\Console\Application`          |
|  <0.1% |    0.2ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
|  <0.1% |    0.1ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
|  <0.1% |    0.1ms |     1 | `configureIO` | `Symfony\Component\Console\Application` |
|  <0.1% |    6.0µs |     2 | `putenv`      | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % | CPU time | Calls | Callee        | Location                                |
| ----: | -------: | ----: | ------------- | --------------------------------------- |
| 98.5% |    1.42s |     1 | `doRun`       | `Symfony\Component\Console\Application` |
|  1.3% |   18.5ms |     2 | `find`        | `Symfony\Component\Console\Application` |
|  0.2% |    2.4ms |     9 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
| <0.1% |    0.3ms |     2 | `call`        | `Composer\Util\Silencer`                |
| <0.1% |   32.0µs |     1 | `getInstance` | `Composer\Util\Http\ProxyManager`       |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Callee               | Location                                     |
| -----: | -------: | ----: | -------------------- | -------------------------------------------- |
| 100.0% |    1.42s |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
|  <0.1% |    0.4ms |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
|  <0.1% |    0.2ms |     1 | `find`               | `Symfony\Component\Console\Application`      |
|  <0.1% |    0.1ms |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
|  <0.1% |    9.0µs |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Callee         | Location                                     |
| -----: | -------: | ----: | -------------- | -------------------------------------------- |
| 100.0% |    1.42s |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |    5.0µs |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|  <0.1% |    1.0µs |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | CPU time | Calls | Callee                       | Location                                    |
| ----: | -------: | ----: | ---------------------------- | ------------------------------------------- |
| 97.3% |    1.38s |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  2.6% |   37.3ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |    0.3ms |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |   34.0µs |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% |   11.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | CPU time | Calls | Callee      | Location                                   |
| -----: | -------: | ----: | ----------- | ------------------------------------------ |
| 100.0% |    1.38s |     1 | `dump`      | `Composer\Autoload\AutoloadGenerator`      |
|  <0.1% |    0.1ms |     2 | `write`     | `Composer\IO\ConsoleIO`                    |
|  <0.1% |    0.1ms |     1 | `loadClass` | `Composer\Autoload\ClassLoader`            |
|  <0.1% |    0.1ms |     9 | `getOption` | `Symfony\Component\Console\Input\Input`    |
|  <0.1% |    0.1ms |     1 | `dispatch`  | `Composer\EventDispatcher\EventDispatcher` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | CPU time | Calls | Callee                      | Location                                       |
| ----: | -------: | ----: | --------------------------- | ---------------------------------------------- |
| 89.9% |    1.24s |     3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  9.7% |  134.2ms |   624 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |    1.4ms |     1 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |    0.7ms |     6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
| <0.1% |    0.6ms |   624 | `var_export`                | `<unknown>`                                    |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % | CPU time | Calls | Callee           | Location                                       |
| ----: | -------: | ----: | ---------------- | ---------------------------------------------- |
| 93.1% |    1.15s |   660 | `findClasses`    | `Composer\ClassMapGenerator\PhpFileParser`     |
|  4.1% |   50.9ms |   660 | `next`           | `FilterIterator`                               |
|  1.2% |   15.0ms |   660 | `normalizePath`  | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |    2.8ms |   660 | `isAbsolutePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |    2.7ms |   663 | `realpath`       | `<unknown>`                                    |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % | CPU time | Calls | Callee                 | Location                                    |
| ----: | -------: | ----: | ---------------------- | ------------------------------------------- |
| 94.6% |    1.09s |   660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  2.8% |   31.9ms |   660 | `php_strip_whitespace` | `<unknown>`                                 |
|  1.1% |   12.9ms |   660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  0.5% |    6.3ms |   660 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.1% |    0.8ms | 1,320 | `count`                | `<unknown>`                                 |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | CPU time |   Calls | Callee        | Location                                    |
| ----: | -------: | ------: | ------------- | ------------------------------------------- |
| 85.3% |  931.6ms | 109,466 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  2.2% |   23.9ms |  23,586 | `skipString`  | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.3% |   14.2ms |  26,003 | `substr`      | `<unknown>`                                 |
|  0.3% |    3.7ms |     602 | `isMatch`     | `Composer\Pcre\Preg`                        |
|  0.1% |    1.6ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | CPU time |   Calls | Callee                | Location             |
| ----: | -------: | ------: | --------------------- | -------------------- |
| 86.7% |  808.4ms | 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee              | Location             |
| ----: | -------: | ------: | ------------------- | -------------------- |
| 84.6% |  706.5ms | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee                  | Location             |
| ----: | -------: | ------: | ----------------------- | -------------------- |
| 62.8% |  443.9ms | 112,666 | `match`                 | `Composer\Pcre\Preg` |
|  9.3% |   65.8ms | 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee               | Location             |
| ----: | -------: | ------: | -------------------- | -------------------- |
| 40.9% |  188.7ms | 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
| 14.5% |   67.0ms | 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee       | Location    |
| ----: | -------: | ------: | ------------ | ----------- |
| 39.3% |   74.2ms | 116,846 | `preg_match` | `<unknown>` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|     % | CPU time | Calls | Callee             | Location                   |
| ----: | -------: | ----: | ------------------ | -------------------------- |
| 59.4% |   79.8ms |   623 | `findShortestPath` | `Composer\Util\Filesystem` |
| 22.4% |   30.0ms | 1,247 | `normalizePath`    | `Composer\Util\Filesystem` |
| 14.7% |   19.7ms | 1,247 | `isAbsolutePath`   | `Composer\Util\Filesystem` |
|  0.6% |    0.8ms | 1,248 | `strpos`           | `<unknown>`                |
|  0.4% |    0.5ms |   624 | `var_export`       | `<unknown>`                |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|     % | CPU time | Calls | Callee          | Location                   |
| ----: | -------: | ----: | --------------- | -------------------------- |
| 42.2% |   33.6ms | 1,246 | `normalizePath` | `Composer\Util\Filesystem` |
| 22.9% |   18.3ms | 3,517 | `isMatch`       | `Composer\Pcre\Preg`       |
|  7.8% |    6.2ms | 4,763 | `strpos`        | `<unknown>`                |
|  3.5% |    2.8ms | 4,763 | `dirname`       | `<unknown>`                |
|  2.8% |    2.2ms | 3,517 | `strtr`         | `<unknown>`                |

###### `next` (`FilterIterator`)

|     % | CPU time | Calls | Callee    | Location                                                       |
| ----: | -------: | ----: | --------- | -------------------------------------------------------------- |
| 85.3% |   43.5ms | 2,198 | `next`    | `FilterIterator`                                               |
| 12.9% |    6.6ms |   838 | `accept`  | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`     |
|  8.7% |    4.4ms |   691 | `accept`  | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`     |
|  8.1% |    4.1ms |   691 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  7.6% |    3.9ms |   657 | `accept`  | `Symfony\Component\Finder\Iterator\PathFilterIterator`         |

###### `getChildren` (`RecursiveDirectoryIterator`)

|     % | CPU time | Calls | Callee        | Location                                                       |
| ----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 89.1% |    2.4ms |   150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `preg_replace_callback` (`<unknown>`)

|    % | CPU time | Calls | Callee                                 | Location              |
| ---: | -------: | ----: | -------------------------------------- | --------------------- |
| 4.8% |    0.1ms |     3 | `{closure:Composer\Config::process()}` | `Composer\Config:531` |

###### `rewind` (`FilterIterator`)

|     % | CPU time | Calls | Callee    | Location                                                           |
| ----: | -------: | ----: | --------- | ------------------------------------------------------------------ |
| 41.3% |    1.1ms |   153 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 19.3% |    0.5ms |    12 | `rewind`  | `FilterIterator`                                                   |
| 11.8% |    0.3ms |   153 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  4.2% |    0.1ms |   153 | `rewind`  | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  3.8% |    0.1ms |   153 | `key`     | `FilesystemIterator`                                               |

## Memory growth

### Hottest functions

#### Self memory growth

Functions with the most memory growth within the function body, excluding callees.

|      % | Memory growth |   Calls |      Mean | Function                                                              | Location                                                       |
| -----: | ------------: | ------: | --------: | --------------------------------------------------------------------- | -------------------------------------------------------------- |
|  24.4% |      22.9 MiB | 118,310 |     203 B | `preg_match`                                                          | `<unknown>`                                                    |
| -20.1% |     -18.9 MiB | 112,666 |    -175 B | `matchStrictGroups`                                                   | `Composer\Pcre\Preg`                                           |
|  -8.4% |     -7.91 MiB |       3 | -2.64 MiB | `scanPaths`                                                           | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   7.2% |      6.73 MiB |     844 |  8.16 KiB | `current`                                                             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  -3.7% |     -3.44 MiB | 112,666 |     -32 B | `isMatchStrictGroups`                                                 | `Composer\Pcre\Preg`                                           |
|  -3.1% |     -2.92 MiB |     660 | -4.52 KiB | `findClasses`                                                         | `Composer\ClassMapGenerator\PhpFileParser`                     |
|   3.1% |      2.89 MiB |     660 |  4.48 KiB | `php_strip_whitespace`                                                | `<unknown>`                                                    |
|  -2.9% |     -2.76 MiB |   2,858 |  -1,013 B | `next`                                                                | `FilterIterator`                                               |
|   1.5% |      1.41 MiB |   3,422 |     432 B | `explode`                                                             | `<unknown>`                                                    |
|  -1.5% |     -1.39 MiB |     225 | -6.32 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`                            |
|   1.5% |      1.37 MiB |  31,904 |    45.1 B | `substr`                                                              | `<unknown>`                                                    |
|   1.4% |      1.34 MiB |   1,376 |     1 KiB | `preg_match_all`                                                      | `<unknown>`                                                    |
|  -1.3% |     -1.24 MiB |     623 | -2.04 KiB | `findShortestPath`                                                    | `Composer\Util\Filesystem`                                     |
|   1.3% |      1.18 MiB |     150 |  8.06 KiB | `getChildren`                                                         | `RecursiveDirectoryIterator`                                   |
|  -1.0% |    -1,000 KiB |     624 |  -1.6 KiB | `getPathCode`                                                         | `Composer\Autoload\AutoloadGenerator`                          |
|  -0.5% |      -487 KiB |       1 |  -487 KiB | `dump`                                                                | `Composer\Autoload\AutoloadGenerator`                          |
|   0.4% |       377 KiB |       1 |   377 KiB | `load::Util/AuthHelper.php`                                           | `<unknown>`                                                    |
|  -0.4% |      -356 KiB |     660 |    -552 B | `clean`                                                               | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|   0.3% |       332 KiB |   4,786 |    71.1 B | `dirname`                                                             | `<unknown>`                                                    |
|   0.3% |       302 KiB |       1 |   302 KiB | `load::console/Application.php`                                       | `<unknown>`                                                    |

##### Categories

Categories accounting for at least 1.0% of self memory growth.

###### Ours

|      % | Memory growth |   Calls |      Mean | Function                                                              | Location                                                           |
| -----: | ------------: | ------: | --------: | --------------------------------------------------------------------- | ------------------------------------------------------------------ |
| -20.1% |     -18.9 MiB | 112,666 |    -175 B | `matchStrictGroups`                                                   | `Composer\Pcre\Preg`                                               |
|  -8.4% |     -7.91 MiB |       3 | -2.64 MiB | `scanPaths`                                                           | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|   7.2% |      6.73 MiB |     844 |  8.16 KiB | `current`                                                             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  -3.7% |     -3.44 MiB | 112,666 |     -32 B | `isMatchStrictGroups`                                                 | `Composer\Pcre\Preg`                                               |
|  -3.1% |     -2.92 MiB |     660 | -4.52 KiB | `findClasses`                                                         | `Composer\ClassMapGenerator\PhpFileParser`                         |
|  -1.5% |     -1.39 MiB |     225 | -6.32 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`                                |
|  -1.3% |     -1.24 MiB |     623 | -2.04 KiB | `findShortestPath`                                                    | `Composer\Util\Filesystem`                                         |
|  -1.0% |    -1,000 KiB |     624 |  -1.6 KiB | `getPathCode`                                                         | `Composer\Autoload\AutoloadGenerator`                              |
|  -0.5% |      -487 KiB |       1 |  -487 KiB | `dump`                                                                | `Composer\Autoload\AutoloadGenerator`                              |
|  -0.4% |      -356 KiB |     660 |    -552 B | `clean`                                                               | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|  -0.2% |      -233 KiB |       1 |  -233 KiB | `getStaticFile`                                                       | `Composer\Autoload\AutoloadGenerator`                              |
|  -0.2% |      -219 KiB |       2 |  -110 KiB | `caFileUsable`                                                        | `Composer\CaBundle\CaBundle`                                       |
|  -0.2% |      -181 KiB |       1 |  -181 KiB | `execute`                                                             | `Composer\Command\DumpAutoloadCommand`                             |
|  -0.2% |      -176 KiB |      10 | -17.6 KiB | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `ComposerAutoloaderInitComposerPhar1724333316:35`                  |
|  -0.1% |      -143 KiB |       1 |  -143 KiB | `run`                                                                 | `Symfony\Component\Console\Command\Command`                        |
|   0.1% |       118 KiB |   4,180 |    28.9 B | `isMatch`                                                             | `Composer\Pcre\Preg`                                               |
|   0.1% |       105 KiB |   3,221 |    33.3 B | `replaceCallback`                                                     | `Composer\Pcre\Preg`                                               |
|   0.1% |      83.5 KiB |     153 |     559 B | `__construct`                                                         | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|   0.1% |      65.8 KiB |       3 |  21.9 KiB | `getPackages`                                                         | `Composer\Repository\ArrayRepository`                              |
|  -0.1% |     -51.9 KiB |      20 |  -2.6 KiB | `format`                                                              | `Symfony\Component\Console\Formatter\OutputFormatter`              |

###### Standard library

|     % | Memory growth |   Calls |      Mean | Function               | Location                     |
| ----: | ------------: | ------: | --------: | ---------------------- | ---------------------------- |
| 24.4% |      22.9 MiB | 118,310 |     203 B | `preg_match`           | `<unknown>`                  |
|  3.1% |      2.89 MiB |     660 |  4.48 KiB | `php_strip_whitespace` | `<unknown>`                  |
| -2.9% |     -2.76 MiB |   2,858 |  -1,013 B | `next`                 | `FilterIterator`             |
|  1.5% |      1.41 MiB |   3,422 |     432 B | `explode`              | `<unknown>`                  |
|  1.5% |      1.37 MiB |  31,904 |    45.1 B | `substr`               | `<unknown>`                  |
|  1.4% |      1.34 MiB |   1,376 |     1 KiB | `preg_match_all`       | `<unknown>`                  |
|  1.3% |      1.18 MiB |     150 |  8.06 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  0.3% |       332 KiB |   4,786 |    71.1 B | `dirname`              | `<unknown>`                  |
|  0.3% |       282 KiB |      13 |  21.7 KiB | `file_get_contents`    | `<unknown>`                  |
|  0.3% |       257 KiB |   3,317 |    79.3 B | `implode`              | `<unknown>`                  |
|  0.3% |       244 KiB |       5 |  48.7 KiB | `json_decode`          | `<unknown>`                  |
|  0.2% |       189 KiB |   1,254 |     155 B | `var_export`           | `<unknown>`                  |
| -0.2% |      -171 KiB |      32 | -5.34 KiB | `fclose`               | `<unknown>`                  |
|  0.1% |       133 KiB |      15 |  8.88 KiB | `sprintf`              | `<unknown>`                  |
|  0.1% |       130 KiB |      27 |   4.8 KiB | `fread`                | `<unknown>`                  |
|  0.1% |       108 KiB |   7,670 |    14.4 B | `strtr`                | `<unknown>`                  |
|  0.1% |      91.4 KiB |      45 |  2.03 KiB | `preg_replace`         | `<unknown>`                  |
|  0.1% |      89.9 KiB |     716 |     129 B | `ltrim`                | `<unknown>`                  |
|  0.1% |      75.6 KiB |   1,688 |    45.9 B | `getFilename`          | `DirectoryIterator`          |
|  0.1% |      71.7 KiB |     844 |      87 B | `key`                  | `FilesystemIterator`         |

###### Compiler

|    % | Memory growth | Calls |    Mean | Function                                    | Location    |
| ---: | ------------: | ----: | ------: | ------------------------------------------- | ----------- |
| 0.4% |       377 KiB |     1 | 377 KiB | `load::Util/AuthHelper.php`                 | `<unknown>` |
| 0.3% |       302 KiB |     1 | 302 KiB | `load::console/Application.php`             | `<unknown>` |
| 0.3% |       276 KiB |     1 | 276 KiB | `load::Repository/ComposerRepository.php`   | `<unknown>` |
| 0.3% |       270 KiB |     1 | 270 KiB | `load::Command/ShowCommand.php`             | `<unknown>` |
| 0.3% |       261 KiB |     1 | 261 KiB | `load::Command/CreateProjectCommand.php`    | `<unknown>` |
| 0.2% |       235 KiB |     1 | 235 KiB | `load::process/Process.php`                 | `<unknown>` |
| 0.2% |       206 KiB |     1 | 206 KiB | `load::composer/autoload_classmap.php`      | `<unknown>` |
| 0.2% |       196 KiB |     1 | 196 KiB | `load::Command/ConfigCommand.php`           | `<unknown>` |
| 0.2% |       186 KiB |     1 | 186 KiB | `load::Autoload/AutoloadGenerator.php`      | `<unknown>` |
| 0.2% |       163 KiB |     1 | 163 KiB | `load::Util/RemoteFilesystem.php`           | `<unknown>` |
| 0.1% |       144 KiB |     1 | 144 KiB | `load::Command/DiagnoseCommand.php`         | `<unknown>` |
| 0.1% |       143 KiB |     1 | 143 KiB | `load::Console/Application.php`             | `<unknown>` |
| 0.1% |       142 KiB |     1 | 142 KiB | `load::Repository/PlatformRepository.php`   | `<unknown>` |
| 0.1% |       137 KiB |     1 | 137 KiB | `load::Http/CurlDownloader.php`             | `<unknown>` |
| 0.1% |       136 KiB |     1 | 136 KiB | `load::Composer/Factory.php`                | `<unknown>` |
| 0.1% |       128 KiB |     1 | 128 KiB | `load::Package/Package.php`                 | `<unknown>` |
| 0.1% |       126 KiB |     1 | 126 KiB | `load::Util/Filesystem.php`                 | `<unknown>` |
| 0.1% |       122 KiB |     1 | 122 KiB | `load::Util/Platform.php`                   | `<unknown>` |
| 0.1% |       119 KiB |     1 | 119 KiB | `load::Loader/ValidatingArrayLoader.php`    | `<unknown>` |
| 0.1% |       119 KiB |     1 | 119 KiB | `load::EventDispatcher/EventDispatcher.php` | `<unknown>` |

#### Total memory growth

Functions with the most memory growth within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

|     % | Memory growth |   Calls |     Mean | Function                                                              | Location                                                       |
| ----: | ------------: | ------: | -------: | --------------------------------------------------------------------- | -------------------------------------------------------------- |
| 24.4% |      22.9 MiB | 118,310 |    203 B | `preg_match`                                                          | `<unknown>`                                                    |
| 24.3% |      22.9 MiB | 116,846 |    205 B | `match`                                                               | `Composer\Pcre\Preg`                                           |
| 24.3% |      22.8 MiB | 116,846 |    205 B | `pregMatch`                                                           | `Composer\Pcre\Preg`                                           |
| 10.7% |      10.1 MiB |       1 | 10.1 MiB | `main()`                                                              | `<unknown>`                                                    |
|  9.7% |      9.11 MiB |       1 | 9.11 MiB | `run`                                                                 | `Symfony\Component\Console\Application`                        |
|  9.7% |      9.11 MiB |       1 | 9.11 MiB | `run`                                                                 | `Composer\Console\Application`                                 |
|  9.7% |      9.09 MiB |       1 | 9.09 MiB | `doRun`                                                               | `Composer\Console\Application`                                 |
|  8.5% |      8.02 MiB |     226 | 36.3 KiB | `loadClass`                                                           | `Composer\Autoload\ClassLoader`                                |
|  8.5% |      7.95 MiB |     225 | 36.2 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`                            |
|  7.3% |      6.83 MiB |     844 | 8.28 KiB | `current`                                                             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  6.2% |      5.86 MiB |       1 | 5.86 MiB | `doRun`                                                               | `Symfony\Component\Console\Application`                        |
|  6.2% |      5.83 MiB |       1 | 5.83 MiB | `doRunCommand`                                                        | `Symfony\Component\Console\Application`                        |
|  6.2% |      5.83 MiB |       1 | 5.83 MiB | `run`                                                                 | `Symfony\Component\Console\Command\Command`                    |
|  5.7% |      5.34 MiB |   2,858 | 1.91 KiB | `next`                                                                | `FilterIterator`                                               |
|  5.5% |      5.12 MiB |       1 | 5.12 MiB | `initialize`                                                          | `Composer\Command\BaseCommand`                                 |
|  5.4% |       5.1 MiB |       1 |  5.1 MiB | `tryComposer`                                                         | `Composer\Command\BaseCommand`                                 |
|  5.4% |       5.1 MiB |       1 |  5.1 MiB | `getComposer`                                                         | `Composer\Console\Application`                                 |
|  5.4% |       5.1 MiB |       2 | 2.55 MiB | `createComposer`                                                      | `Composer\Factory`                                             |
|  5.4% |       5.1 MiB |       1 |  5.1 MiB | `create`                                                              | `Composer\Factory`                                             |
|  4.0% |      3.79 MiB | 112,666 |   35.3 B | `matchStrictGroups`                                                   | `Composer\Pcre\Preg`                                           |

##### Categories

Categories accounting for at least 1.0% of self memory growth.

###### Ours

|     % | Memory growth |   Calls |     Mean | Function                                                              | Location                                                       |
| ----: | ------------: | ------: | -------: | --------------------------------------------------------------------- | -------------------------------------------------------------- |
| 24.3% |      22.9 MiB | 116,846 |    205 B | `match`                                                               | `Composer\Pcre\Preg`                                           |
| 24.3% |      22.8 MiB | 116,846 |    205 B | `pregMatch`                                                           | `Composer\Pcre\Preg`                                           |
| 10.7% |      10.1 MiB |       1 | 10.1 MiB | `main()`                                                              | `<unknown>`                                                    |
|  9.7% |      9.11 MiB |       1 | 9.11 MiB | `run`                                                                 | `Symfony\Component\Console\Application`                        |
|  9.7% |      9.11 MiB |       1 | 9.11 MiB | `run`                                                                 | `Composer\Console\Application`                                 |
|  9.7% |      9.09 MiB |       1 | 9.09 MiB | `doRun`                                                               | `Composer\Console\Application`                                 |
|  8.5% |      8.02 MiB |     226 | 36.3 KiB | `loadClass`                                                           | `Composer\Autoload\ClassLoader`                                |
|  8.5% |      7.95 MiB |     225 | 36.2 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`                            |
|  7.3% |      6.83 MiB |     844 | 8.28 KiB | `current`                                                             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  6.2% |      5.86 MiB |       1 | 5.86 MiB | `doRun`                                                               | `Symfony\Component\Console\Application`                        |
|  6.2% |      5.83 MiB |       1 | 5.83 MiB | `doRunCommand`                                                        | `Symfony\Component\Console\Application`                        |
|  6.2% |      5.83 MiB |       1 | 5.83 MiB | `run`                                                                 | `Symfony\Component\Console\Command\Command`                    |
|  5.5% |      5.12 MiB |       1 | 5.12 MiB | `initialize`                                                          | `Composer\Command\BaseCommand`                                 |
|  5.4% |       5.1 MiB |       1 |  5.1 MiB | `tryComposer`                                                         | `Composer\Command\BaseCommand`                                 |
|  5.4% |       5.1 MiB |       1 |  5.1 MiB | `getComposer`                                                         | `Composer\Console\Application`                                 |
|  5.4% |       5.1 MiB |       2 | 2.55 MiB | `createComposer`                                                      | `Composer\Factory`                                             |
|  5.4% |       5.1 MiB |       1 |  5.1 MiB | `create`                                                              | `Composer\Factory`                                             |
|  4.0% |      3.79 MiB | 112,666 |   35.3 B | `matchStrictGroups`                                                   | `Composer\Pcre\Preg`                                           |
|  2.7% |      2.56 MiB |       3 |  873 KiB | `find`                                                                | `Symfony\Component\Console\Application`                        |
|  2.7% |      2.55 MiB |     148 | 17.7 KiB | `init`                                                                | `Symfony\Component\Console\Application`                        |

###### Standard library

|     % | Memory growth |   Calls |      Mean | Function               | Location                     |
| ----: | ------------: | ------: | --------: | ---------------------- | ---------------------------- |
| 24.4% |      22.9 MiB | 118,310 |     203 B | `preg_match`           | `<unknown>`                  |
|  5.7% |      5.34 MiB |   2,858 |  1.91 KiB | `next`                 | `FilterIterator`             |
|  3.1% |      2.89 MiB |     660 |  4.48 KiB | `php_strip_whitespace` | `<unknown>`                  |
|  1.5% |      1.41 MiB |   3,422 |     432 B | `explode`              | `<unknown>`                  |
|  1.5% |      1.37 MiB |  31,904 |    45.1 B | `substr`               | `<unknown>`                  |
|  1.4% |      1.34 MiB |   1,376 |     1 KiB | `preg_match_all`       | `<unknown>`                  |
|  1.4% |       1.3 MiB |     162 |  8.25 KiB | `rewind`               | `FilterIterator`             |
|  1.3% |      1.22 MiB |     150 |  8.31 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  0.3% |       332 KiB |   4,786 |    71.1 B | `dirname`              | `<unknown>`                  |
|  0.3% |       283 KiB |      13 |  21.8 KiB | `file_get_contents`    | `<unknown>`                  |
|  0.3% |       257 KiB |   3,317 |    79.3 B | `implode`              | `<unknown>`                  |
|  0.3% |       244 KiB |       5 |  48.7 KiB | `json_decode`          | `<unknown>`                  |
|  0.2% |       189 KiB |   1,254 |     155 B | `var_export`           | `<unknown>`                  |
| -0.2% |      -171 KiB |      32 | -5.34 KiB | `fclose`               | `<unknown>`                  |
|  0.1% |       133 KiB |      15 |  8.88 KiB | `sprintf`              | `<unknown>`                  |
|  0.1% |       130 KiB |      27 |   4.8 KiB | `fread`                | `<unknown>`                  |
|  0.1% |       108 KiB |   7,670 |    14.4 B | `strtr`                | `<unknown>`                  |
|  0.1% |      91.4 KiB |      45 |  2.03 KiB | `preg_replace`         | `<unknown>`                  |
|  0.1% |      89.9 KiB |     716 |     129 B | `ltrim`                | `<unknown>`                  |
|  0.1% |      75.6 KiB |   1,688 |    45.9 B | `getFilename`          | `DirectoryIterator`          |

###### Compiler

|    % | Memory growth | Calls |    Mean | Function                                    | Location    |
| ---: | ------------: | ----: | ------: | ------------------------------------------- | ----------- |
| 0.4% |       377 KiB |     1 | 377 KiB | `load::Util/AuthHelper.php`                 | `<unknown>` |
| 0.3% |       302 KiB |     1 | 302 KiB | `load::console/Application.php`             | `<unknown>` |
| 0.3% |       276 KiB |     1 | 276 KiB | `load::Repository/ComposerRepository.php`   | `<unknown>` |
| 0.3% |       270 KiB |     1 | 270 KiB | `load::Command/ShowCommand.php`             | `<unknown>` |
| 0.3% |       261 KiB |     1 | 261 KiB | `load::Command/CreateProjectCommand.php`    | `<unknown>` |
| 0.2% |       235 KiB |     1 | 235 KiB | `load::process/Process.php`                 | `<unknown>` |
| 0.2% |       206 KiB |     1 | 206 KiB | `load::composer/autoload_classmap.php`      | `<unknown>` |
| 0.2% |       196 KiB |     1 | 196 KiB | `load::Command/ConfigCommand.php`           | `<unknown>` |
| 0.2% |       186 KiB |     1 | 186 KiB | `load::Autoload/AutoloadGenerator.php`      | `<unknown>` |
| 0.2% |       163 KiB |     1 | 163 KiB | `load::Util/RemoteFilesystem.php`           | `<unknown>` |
| 0.1% |       144 KiB |     1 | 144 KiB | `load::Command/DiagnoseCommand.php`         | `<unknown>` |
| 0.1% |       143 KiB |     1 | 143 KiB | `load::Console/Application.php`             | `<unknown>` |
| 0.1% |       142 KiB |     1 | 142 KiB | `load::Repository/PlatformRepository.php`   | `<unknown>` |
| 0.1% |       137 KiB |     1 | 137 KiB | `load::Http/CurlDownloader.php`             | `<unknown>` |
| 0.1% |       136 KiB |     1 | 136 KiB | `load::Composer/Factory.php`                | `<unknown>` |
| 0.1% |       128 KiB |     1 | 128 KiB | `load::Package/Package.php`                 | `<unknown>` |
| 0.1% |       126 KiB |     1 | 126 KiB | `load::Util/Filesystem.php`                 | `<unknown>` |
| 0.1% |       122 KiB |     1 | 122 KiB | `load::Util/Platform.php`                   | `<unknown>` |
| 0.1% |       119 KiB |     1 | 119 KiB | `load::Loader/ValidatingArrayLoader.php`    | `<unknown>` |
| 0.1% |       119 KiB |     1 | 119 KiB | `load::EventDispatcher/EventDispatcher.php` | `<unknown>` |

##### Callers

Callers with the largest contribution to each function's total memory growth. Inlining can make caller attribution imprecise.

###### `preg_match` (`<unknown>`)

|     % | Memory growth |   Calls | Caller           | Location                                                       |
| ----: | ------------: | ------: | ---------------- | -------------------------------------------------------------- |
| 99.9% |      22.8 MiB | 116,846 | `pregMatch`      | `Composer\Pcre\Preg`                                           |
|  0.1% |      22.4 KiB |      40 | `parse`          | `JsonSchema\Uri\UriResolver`                                   |
| <0.1% |      2.45 KiB |      12 | `isRegex`        | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| <0.1% |       1,000 B |       2 | `parseStability` | `Composer\Semver\VersionParser`                                |
| <0.1% |         944 B |       4 | `normalize`      | `Composer\Semver\VersionParser`                                |

###### `match` (`Composer\Pcre\Preg`)

|     % | Memory growth |   Calls | Caller              | Location             |
| ----: | ------------: | ------: | ------------------- | -------------------- |
| 99.1% |      22.6 MiB | 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  0.9% |       210 KiB |   4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Caller  | Location             |
| -----: | ------------: | ------: | ------- | -------------------- |
| 100.0% |      22.8 MiB | 116,846 | `match` | `Composer\Pcre\Preg` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller | Location                       |
| -----: | ------------: | ----: | ------ | ------------------------------ |
| 100.0% |      9.11 MiB |     1 | `run`  | `Composer\Console\Application` |

###### `run` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Caller   | Location    |
| -----: | ------------: | ----: | -------- | ----------- |
| 100.0% |      9.11 MiB |     1 | `main()` | `<unknown>` |

###### `doRun` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Caller | Location                                |
| -----: | ------------: | ----: | ------ | --------------------------------------- |
| 100.0% |      9.09 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Memory growth | Calls | Caller                                                                | Location                            |
| ----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 24.0% |      1.92 MiB |    31 | `getDefaultCommands`                                                  | `Composer\Console\Application`      |
| 18.5% |      1.48 MiB |    62 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |
|  8.0% |       660 KiB |    11 | `createComposer`                                                      | `Composer\Factory`                  |
|  7.7% |       629 KiB |     9 | `doRun`                                                               | `Composer\Console\Application`      |
|  6.9% |       568 KiB |    13 | `createDownloadManager`                                               | `Composer\Factory`                  |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`Composer\Autoload\ClassLoader:575`)

|      % | Memory growth | Calls | Caller      | Location                        |
| -----: | ------------: | ----: | ----------- | ------------------------------- |
| 100.0% |      7.95 MiB |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

|     % | Memory growth | Calls | Caller   | Location         |
| ----: | ------------: | ----: | -------- | ---------------- |
| 81.7% |      5.58 MiB |   691 | `next`   | `FilterIterator` |
| 18.3% |      1.25 MiB |   153 | `rewind` | `FilterIterator` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller  | Location                       |
| -----: | ------------: | ----: | ------- | ------------------------------ |
| 100.0% |      5.86 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller  | Location                                |
| -----: | ------------: | ----: | ------- | --------------------------------------- |
| 100.0% |      5.83 MiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Memory growth | Calls | Caller         | Location                                |
| -----: | ------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |      5.83 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `next` (`FilterIterator`)

|      % | Memory growth | Calls | Caller      | Location                                       |
| -----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |      5.34 MiB |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  99.9% |      5.33 MiB | 2,198 | `next`      | `FilterIterator`                               |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % | Memory growth | Calls | Caller | Location                                    |
| -----: | ------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |      5.12 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Memory growth | Calls | Caller       | Location                       |
| -----: | ------------: | ----: | ------------ | ------------------------------ |
| 100.0% |       5.1 MiB |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Caller        | Location                       |
| -----: | ------------: | ----: | ------------- | ------------------------------ |
| 100.0% |       5.1 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `createComposer` (`Composer\Factory`)

|      % | Memory growth | Calls | Caller                 | Location           |
| -----: | ------------: | ----: | ---------------------- | ------------------ |
| 100.0% |       5.1 MiB |     1 | `create`               | `Composer\Factory` |
|   0.2% |      12.1 KiB |     1 | `createGlobalComposer` | `Composer\Factory` |

###### `create` (`Composer\Factory`)

|      % | Memory growth | Calls | Caller        | Location                       |
| -----: | ------------: | ----: | ------------- | ------------------------------ |
| 100.0% |       5.1 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Caller                | Location             |
| -----: | ------------: | ------: | --------------------- | -------------------- |
| 100.0% |      3.79 MiB | 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Memory growth | Calls | Caller        | Location                                   |
| -----: | ------------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |      2.89 MiB |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller  | Location                                |
| -----: | ------------: | ----: | ------- | --------------------------------------- |
| 100.0% |      2.56 MiB |     2 | `doRun` | `Composer\Console\Application`          |
|  <0.1% |         600 B |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller | Location                                |
| -----: | ------------: | ----: | ------ | --------------------------------------- |
| 100.0% |      2.55 MiB |     3 | `find` | `Symfony\Component\Console\Application` |
|  <0.1% |         600 B |    34 | `add`  | `Symfony\Component\Console\Application` |
|  <0.1% |         600 B |     3 | `get`  | `Symfony\Component\Console\Application` |
|  <0.1% |         600 B |   108 | `has`  | `Symfony\Component\Console\Application` |

###### `explode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                | Location                                          |
| ----: | ------------: | ----: | --------------------- | ------------------------------------------------- |
| 72.5% |      1.02 MiB | 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 23.0% |       331 KiB |   660 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  2.9% |      42.3 KiB |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.7% |      9.59 KiB |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.5% |       7.4 KiB |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `substr` (`<unknown>`)

|     % | Memory growth |  Calls | Caller                  | Location                                       |
| ----: | ------------: | -----: | ----------------------- | ---------------------------------------------- |
| 74.1% |      1.02 MiB | 26,003 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| 11.0% |       155 KiB |  1,886 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  6.3% |      88.6 KiB |  1,246 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  4.9% |      68.8 KiB |    660 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.6% |      36.9 KiB |    668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |

###### `preg_match_all` (`<unknown>`)

|     % | Memory growth | Calls | Caller                  | Location                                              |
| ----: | ------------: | ----: | ----------------------- | ----------------------------------------------------- |
| 96.0% |      1.29 MiB | 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  3.8% |      52.2 KiB |    20 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.2% |      2.55 KiB |    36 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `rewind` (`FilterIterator`)

|     % | Memory growth | Calls | Caller      | Location                                       |
| ----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 91.8% |       1.2 MiB |   147 | `next`      | `FilterIterator`                               |
|  8.2% |       109 KiB |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  7.8% |       104 KiB |    12 | `rewind`    | `FilterIterator`                               |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % | Memory growth | Calls | Caller        | Location                                                       |
| -----: | ------------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |      1.22 MiB |   150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `load::Util/AuthHelper.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       377 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `dirname` (`<unknown>`)

|     % | Memory growth | Calls | Caller                      | Location                                       |
| ----: | ------------: | ----: | --------------------------- | ---------------------------------------------- |
| 98.8% |       328 KiB | 4,763 | `findShortestPath`          | `Composer\Util\Filesystem`                     |
|  0.4% |      1.41 KiB |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                   |
|  0.3% |         880 B |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% |         632 B |     1 | `getLoader`                 | `ComposerAutoloaderInitComposerPhar1724333316` |
|  0.2% |         624 B |     1 | `findShortestPathCode`      | `Composer\Util\Filesystem`                     |

###### `load::console/Application.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       302 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `file_get_contents` (`<unknown>`)

|     % | Memory growth | Calls | Caller           | Location                                    |
| ----: | ------------: | ----: | ---------------- | ------------------------------------------- |
| 77.9% |       221 KiB |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`                |
| 20.0% |      56.6 KiB |     1 | `retrieve`       | `JsonSchema\Uri\Retrievers\FileGetContents` |
|  0.6% |      1.74 KiB |     6 | `call`           | `Composer\Util\Silencer`                    |
|  0.3% |         952 B |     1 | `validateSchema` | `Composer\Json\JsonFile`                    |
|  0.3% |         936 B |     1 | `createComposer` | `Composer\Factory`                          |

###### `load::Repository/ComposerRepository.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       276 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/ShowCommand.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       270 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/CreateProjectCommand.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       261 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `implode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                    | Location                                       |
| ----: | ------------: | ----: | ------------------------- | ---------------------------------------------- |
| 70.4% |       181 KiB | 2,509 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 25.6% |      65.8 KiB |   660 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.8% |      2.05 KiB |     2 | `getTlsDefaults`          | `Composer\Util\StreamContextFactory`           |
|  0.6% |      1.59 KiB |    19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |
|  0.3% |         728 B |    89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |

###### `json_decode` (`<unknown>`)

|     % | Memory growth | Calls | Caller           | Location                       |
| ----: | ------------: | ----: | ---------------- | ------------------------------ |
| 96.9% |       236 KiB |     1 | `loadSchema`     | `JsonSchema\Uri\UriRetriever`  |
|  1.4% |      3.45 KiB |     2 | `parseJson`      | `Composer\Json\JsonFile`       |
|  0.8% |      2.07 KiB |     1 | `validateSchema` | `Composer\Json\JsonFile`       |
|  0.8% |      1.99 KiB |     1 | `doRun`          | `Composer\Console\Application` |

###### `load::process/Process.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       235 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::composer/autoload_classmap.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller          | Location                              |
| -----: | ------------: | ----: | --------------- | ------------------------------------- |
| 100.0% |       206 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `load::Command/ConfigCommand.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       196 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `var_export` (`<unknown>`)

|     % | Memory growth | Calls | Caller                 | Location                              |
| ----: | ------------: | ----: | ---------------------- | ------------------------------------- |
| 40.6% |      76.8 KiB |     5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |
| 32.3% |      61.2 KiB |   624 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
| 26.8% |      50.8 KiB |   624 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
|  0.3% |         616 B |     1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `load::Autoload/AutoloadGenerator.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       186 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `fclose` (`<unknown>`)

|      % | Memory growth | Calls | Caller            | Location                                        |
| -----: | ------------: | ----: | ----------------- | ----------------------------------------------- |
| -78.3% |      -134 KiB |    16 | `readAndWrite`    | `Symfony\Component\Process\Pipes\UnixPipes`     |
| -10.1% |     -17.3 KiB |     4 | `safeCopy`        | `Composer\Util\Filesystem`                      |
| -10.0% |     -17.1 KiB |     4 | `readFromProcess` | `Symfony\Component\Console\Terminal`            |
|  -1.6% |      -2.7 KiB |     8 | `write`           | `Symfony\Component\Process\Pipes\AbstractPipes` |

###### `load::Util/RemoteFilesystem.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       163 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/DiagnoseCommand.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       144 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Console/Application.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       143 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Repository/PlatformRepository.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       142 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Http/CurlDownloader.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       137 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Composer/Factory.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       136 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `sprintf` (`<unknown>`)

|     % | Memory growth | Calls | Caller          | Location                                     |
| ----: | ------------: | ----: | --------------- | -------------------------------------------- |
| 93.5% |       125 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`        |
|  1.3% |      1.79 KiB |     4 | `set`           | `Symfony\Component\Console\Color`            |
|  1.3% |      1.79 KiB |     4 | `unset`         | `Symfony\Component\Console\Color`            |
|  0.7% |         888 B |     1 | `addLongOption` | `Symfony\Component\Console\Input\ArrayInput` |
|  0.7% |         888 B |     1 | `load`          | `Composer\Package\Loader\RootPackageLoader`  |

###### `fread` (`<unknown>`)

|      % | Memory growth | Calls | Caller         | Location                                    |
| -----: | ------------: | ----: | -------------- | ------------------------------------------- |
| 100.0% |       130 KiB |    27 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `load::Package/Package.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       128 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Filesystem.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       126 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Platform.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       122 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       119 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::EventDispatcher/EventDispatcher.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       119 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `strtr` (`<unknown>`)

|     % | Memory growth | Calls | Caller                  | Location                                              |
| ----: | ------------: | ----: | ----------------------- | ----------------------------------------------------- |
| 78.2% |      84.6 KiB |     1 | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                 |
| 14.1% |      15.3 KiB |   227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                       |
|  1.7% |      1.81 KiB |    22 | `get`                   | `Composer\Config`                                     |
|  0.5% |         584 B |    20 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.5% |         568 B |     1 | `__construct`           | `Composer\Repository\ComposerRepository`              |

###### `preg_replace` (`<unknown>`)

|     % | Memory growth | Calls | Caller           | Location                        |
| ----: | ------------: | ----: | ---------------- | ------------------------------- |
| 97.0% |      88.7 KiB |     4 | `replace`        | `Composer\Pcre\Preg`            |
|  1.2% |      1.12 KiB |    36 | `normalizePath`  | `JsonSchema\Uri\UriResolver`    |
|  0.6% |         568 B |     2 | `parseStability` | `Composer\Semver\VersionParser` |
|  0.6% |         568 B |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`    |
|  0.6% |         552 B |     2 | `translate`      | `JsonSchema\Uri\UriRetriever`   |

###### `ltrim` (`<unknown>`)

|     % | Memory growth | Calls | Caller          | Location                                      |
| ----: | ------------: | ----: | --------------- | --------------------------------------------- |
| 98.5% |      88.6 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`         |
|  0.8% |         768 B |    89 | `__construct`   | `Symfony\Component\Console\Input\InputOption` |
|  0.6% |         568 B |   626 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`    |

###### `getFilename` (`DirectoryIterator`)

|     % | Memory growth | Calls | Caller    | Location                                                           |
| ----: | ------------: | ----: | --------- | ------------------------------------------------------------------ |
| 50.0% |      37.8 KiB |   844 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| 50.0% |      37.8 KiB |   844 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

##### Callees

Callees with the largest contribution to each function's total memory growth. Inlining can make callee attribution imprecise.

###### `match` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Callee               | Location             |
| -----: | ------------: | ------: | -------------------- | -------------------- |
| 100.0% |      22.8 MiB | 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
|  <0.1% |         568 B | 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Callee       | Location    |
| -----: | ------------: | ------: | ------------ | ----------- |
| 100.0% |      22.8 MiB | 116,846 | `preg_match` | `<unknown>` |

###### `main()` (`<unknown>`)

|     % | Memory growth | Calls | Callee            | Location                                     |
| ----: | ------------: | ----: | ----------------- | -------------------------------------------- |
| 90.4% |      9.11 MiB |     1 | `run`             | `Composer\Console\Application`               |
|  4.6% |       471 KiB |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`              |
|  1.6% |       160 KiB |     1 | `__construct`     | `Composer\Console\Application`               |
|  1.4% |       147 KiB |     1 | `includeIfExists` | `<unknown>`                                  |
|  1.0% |       107 KiB |     1 | `__construct`     | `Symfony\Component\Console\Input\ArrayInput` |

###### `run` (`Symfony\Component\Console\Application`)

|     % | Memory growth | Calls | Callee        | Location                                |
| ----: | ------------: | ----: | ------------- | --------------------------------------- |
| 99.8% |      9.09 MiB |     1 | `doRun`       | `Composer\Console\Application`          |
|  0.1% |      7.73 KiB |     1 | `configureIO` | `Symfony\Component\Console\Application` |
|  0.1% |      7.02 KiB |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
| <0.1% |      1.84 KiB |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
| <0.1% |         984 B |     2 | `putenv`      | `<unknown>`                             |

###### `run` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Callee | Location                                |
| -----: | ------------: | ----: | ------ | --------------------------------------- |
| 100.0% |      9.11 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|     % | Memory growth | Calls | Callee        | Location                                |
| ----: | ------------: | ----: | ------------- | --------------------------------------- |
| 64.4% |      5.86 MiB |     1 | `doRun`       | `Symfony\Component\Console\Application` |
| 28.1% |      2.56 MiB |     2 | `find`        | `Symfony\Component\Console\Application` |
|  6.8% |       629 KiB |     9 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
|  0.2% |      20.8 KiB |     2 | `call`        | `Composer\Util\Silencer`                |
| <0.1% |      4.54 KiB |     1 | `getInstance` | `Composer\Util\Http\ProxyManager`       |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Memory growth | Calls | Callee                                                                | Location                            |
| ----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 99.2% |      7.95 MiB |   225 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |
|  0.4% |      32.3 KiB |   226 | `findFile`                                                            | `Composer\Autoload\ClassLoader`     |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`Composer\Autoload\ClassLoader:575`)

|     % | Memory growth | Calls | Callee                                    | Location                        |
| ----: | ------------: | ----: | ----------------------------------------- | ------------------------------- |
| 18.6% |      1.48 MiB |    62 | `loadClass`                               | `Composer\Autoload\ClassLoader` |
|  4.6% |       377 KiB |     1 | `load::Util/AuthHelper.php`               | `<unknown>`                     |
|  3.7% |       302 KiB |     1 | `load::console/Application.php`           | `<unknown>`                     |
|  3.4% |       276 KiB |     1 | `load::Repository/ComposerRepository.php` | `<unknown>`                     |
|  3.3% |       270 KiB |     1 | `load::Command/ShowCommand.php`           | `<unknown>`                     |

###### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

|     % | Memory growth | Calls | Callee        | Location                               |
| ----: | ------------: | ----: | ------------- | -------------------------------------- |
|  0.8% |      55.2 KiB |   844 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |
|  0.5% |      37.8 KiB |   844 | `getFilename` | `DirectoryIterator`                    |
|  0.1% |      8.65 KiB |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`        |
| <0.1% |         632 B |   153 | `getSubPath`  | `RecursiveDirectoryIterator`           |

###### `doRun` (`Symfony\Component\Console\Application`)

|     % | Memory growth | Calls | Callee               | Location                                     |
| ----: | ------------: | ----: | -------------------- | -------------------------------------------- |
| 99.5% |      5.83 MiB |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
|  0.3% |        16 KiB |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
|  0.2% |      10.3 KiB |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
| <0.1% |         632 B |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |
| <0.1% |         600 B |     1 | `find`               | `Symfony\Component\Console\Application`      |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Callee         | Location                                     |
| -----: | ------------: | ----: | -------------- | -------------------------------------------- |
| 100.0% |      5.83 MiB |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |      1.77 KiB |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|  <0.1% |         632 B |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | Memory growth | Calls | Callee                       | Location                                    |
| ----: | ------------: | ----: | ---------------------------- | ------------------------------------------- |
| 88.0% |      5.12 MiB |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| 14.0% |       838 KiB |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  0.2% |      9.04 KiB |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
|  0.1% |      7.11 KiB |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
|  0.1% |      3.23 KiB |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `next` (`FilterIterator`)

|      % | Memory growth | Calls | Callee        | Location                                                           |
| -----: | ------------: | ----: | ------------- | ------------------------------------------------------------------ |
| 104.5% |      5.58 MiB |   691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  99.9% |      5.33 MiB | 2,198 | `next`        | `FilterIterator`                                                   |
|  24.8% |      1.32 MiB |   147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  22.4% |       1.2 MiB |   147 | `rewind`      | `FilterIterator`                                                   |
|  -1.2% |     -66.3 KiB |   844 | `next`        | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `initialize` (`Composer\Command\BaseCommand`)

|     % | Memory growth | Calls | Callee        | Location                                |
| ----: | ------------: | ----: | ------------- | --------------------------------------- |
| 99.6% |       5.1 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand`          |
|  0.1% |      3.83 KiB |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
|  0.1% |       3.3 KiB |     4 | `getOption`   | `Symfony\Component\Console\Input\Input` |
| <0.1% |      1.95 KiB |     9 | `hasOption`   | `Symfony\Component\Console\Input\Input` |
| <0.1% |      1.85 KiB |     1 | `getIO`       | `Composer\Command\BaseCommand`          |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Memory growth | Calls | Callee           | Location                                    |
| -----: | ------------: | ----: | ---------------- | ------------------------------------------- |
| 100.0% |       5.1 MiB |     1 | `getComposer`    | `Composer\Console\Application`              |
|  <0.1% |         600 B |     1 | `getApplication` | `Symfony\Component\Console\Command\Command` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Memory growth | Calls | Callee                     | Location                 |
| -----: | ------------: | ----: | -------------------------- | ------------------------ |
| 100.0% |       5.1 MiB |     1 | `create`                   | `Composer\Factory`       |
|  <0.1% |         600 B |     1 | `isInputCompletionProcess` | `Composer\Util\Platform` |

###### `createComposer` (`Composer\Factory`)

|     % | Memory growth | Calls | Callee                  | Location                                    |
| ----: | ------------: | ----: | ----------------------- | ------------------------------------------- |
| 23.8% |      1.21 MiB |     1 | `load`                  | `Composer\Package\Loader\RootPackageLoader` |
| 18.9% |       988 KiB |     1 | `validateSchema`        | `Composer\Json\JsonFile`                    |
| 15.1% |       791 KiB |     1 | `createHttpDownloader`  | `Composer\Factory`                          |
| 12.6% |       660 KiB |    11 | `loadClass`             | `Composer\Autoload\ClassLoader`             |
| 11.2% |       584 KiB |     1 | `createDownloadManager` | `Composer\Factory`                          |

###### `create` (`Composer\Factory`)

|      % | Memory growth | Calls | Callee           | Location           |
| -----: | ------------: | ----: | ---------------- | ------------------ |
| 100.0% |       5.1 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Callee                  | Location             |
| -----: | ------------: | ------: | ----------------------- | -------------------- |
| 596.8% |      22.6 MiB | 112,666 | `match`                 | `Composer\Pcre\Preg` |
|  <0.1% |         584 B | 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `find` (`Symfony\Component\Console\Application`)

|     % | Memory growth | Calls | Callee       | Location                                    |
| ----: | ------------: | ----: | ------------ | ------------------------------------------- |
| 99.8% |      2.55 MiB |     3 | `init`       | `Symfony\Component\Console\Application`     |
|  0.1% |      1.87 KiB |     3 | `get`        | `Symfony\Component\Console\Application`     |
| <0.1% |      1.23 KiB |   105 | `has`        | `Symfony\Component\Console\Application`     |
| <0.1% |         600 B |   144 | `getAliases` | `Symfony\Component\Console\Command\Command` |

###### `init` (`Symfony\Component\Console\Application`)

|     % | Memory growth | Calls | Callee               | Location                                |
| ----: | ------------: | ----: | -------------------- | --------------------------------------- |
| 98.0% |       2.5 MiB |     1 | `getDefaultCommands` | `Composer\Console\Application`          |
|  2.0% |      51.4 KiB |    34 | `add`                | `Symfony\Component\Console\Application` |

###### `rewind` (`FilterIterator`)

|     % | Memory growth | Calls | Callee        | Location                                                           |
| ----: | ------------: | ----: | ------------- | ------------------------------------------------------------------ |
| 95.7% |      1.25 MiB |   153 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  7.8% |       104 KiB |    12 | `rewind`      | `FilterIterator`                                                   |
|  2.0% |      26.6 KiB |     3 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  1.1% |      14.1 KiB |   153 | `key`         | `FilesystemIterator`                                               |
|  0.2% |      3.23 KiB |     3 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |

###### `getChildren` (`RecursiveDirectoryIterator`)

|    % | Memory growth | Calls | Callee        | Location                                                       |
| ---: | ------------: | ----: | ------------- | -------------------------------------------------------------- |
| 3.1% |      38.1 KiB |   150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `file_get_contents` (`<unknown>`)

|    % | Memory growth | Calls | Callee   | Location                     |
| ---: | ------------: | ----: | -------- | ---------------------------- |
| 0.4% |      1.14 KiB |     6 | `handle` | `Composer\Util\ErrorHandler` |

## Peak memory growth

### Hottest functions

#### Self peak memory growth

Functions with the most peak memory growth within the function body, excluding callees.

|    % | Peak memory growth | Calls |     Mean | Function                                  | Location    |
| ---: | -----------------: | ----: | -------: | ----------------------------------------- | ----------- |
| 5.3% |            588 KiB |     1 |  588 KiB | `load::Repository/ComposerRepository.php` | `<unknown>` |
| 5.1% |            561 KiB |     1 |  561 KiB | `load::Util/AuthHelper.php`               | `<unknown>` |
| 4.7% |            519 KiB |     1 |  519 KiB | `load::Command/ShowCommand.php`           | `<unknown>` |
| 4.3% |            478 KiB |     1 |  478 KiB | `load::Command/CreateProjectCommand.php`  | `<unknown>` |
| 4.2% |            466 KiB |     1 |  466 KiB | `load::composer/autoload_classmap.php`    | `<unknown>` |
| 3.3% |            368 KiB |     1 |  368 KiB | `load::Command/ConfigCommand.php`         | `<unknown>` |
| 3.0% |            328 KiB |   660 |    508 B | `php_strip_whitespace`                    | `<unknown>` |
| 2.9% |            317 KiB |     1 |  317 KiB | `load::console/Application.php`           | `<unknown>` |
| 2.8% |            311 KiB |     1 |  311 KiB | `load::process/Process.php`               | `<unknown>` |
| 2.7% |            298 KiB |     1 |  298 KiB | `load::Autoload/AutoloadGenerator.php`    | `<unknown>` |
| 2.3% |            259 KiB |     1 |  259 KiB | `load::Loader/ValidatingArrayLoader.php`  | `<unknown>` |
| 2.1% |            231 KiB |     5 | 46.1 KiB | `json_decode`                             | `<unknown>` |
| 2.0% |            218 KiB |     1 |  218 KiB | `load::Command/DiagnoseCommand.php`       | `<unknown>` |
| 1.9% |            213 KiB |     1 |  213 KiB | `load::Util/Platform.php`                 | `<unknown>` |
| 1.8% |            199 KiB |    13 | 15.3 KiB | `file_get_contents`                       | `<unknown>` |
| 1.7% |            189 KiB |     1 |  189 KiB | `load::Composer/Factory.php`              | `<unknown>` |
| 1.7% |            186 KiB |     1 |  186 KiB | `load::src/XdebugHandler.php`             | `<unknown>` |
| 1.6% |            181 KiB |     1 |  181 KiB | `load::Plugin/PluginManager.php`          | `<unknown>` |
| 1.6% |            180 KiB |     1 |  180 KiB | `load::Console/Application.php`           | `<unknown>` |
| 1.4% |            157 KiB |     1 |  157 KiB | `load::Command/InitCommand.php`           | `<unknown>` |

##### Categories

Categories accounting for at least 1.0% of self peak memory growth.

###### Compiler

|    % | Peak memory growth | Calls |    Mean | Function                                  | Location    |
| ---: | -----------------: | ----: | ------: | ----------------------------------------- | ----------- |
| 5.3% |            588 KiB |     1 | 588 KiB | `load::Repository/ComposerRepository.php` | `<unknown>` |
| 5.1% |            561 KiB |     1 | 561 KiB | `load::Util/AuthHelper.php`               | `<unknown>` |
| 4.7% |            519 KiB |     1 | 519 KiB | `load::Command/ShowCommand.php`           | `<unknown>` |
| 4.3% |            478 KiB |     1 | 478 KiB | `load::Command/CreateProjectCommand.php`  | `<unknown>` |
| 4.2% |            466 KiB |     1 | 466 KiB | `load::composer/autoload_classmap.php`    | `<unknown>` |
| 3.3% |            368 KiB |     1 | 368 KiB | `load::Command/ConfigCommand.php`         | `<unknown>` |
| 2.9% |            317 KiB |     1 | 317 KiB | `load::console/Application.php`           | `<unknown>` |
| 2.8% |            311 KiB |     1 | 311 KiB | `load::process/Process.php`               | `<unknown>` |
| 2.7% |            298 KiB |     1 | 298 KiB | `load::Autoload/AutoloadGenerator.php`    | `<unknown>` |
| 2.3% |            259 KiB |     1 | 259 KiB | `load::Loader/ValidatingArrayLoader.php`  | `<unknown>` |
| 2.0% |            218 KiB |     1 | 218 KiB | `load::Command/DiagnoseCommand.php`       | `<unknown>` |
| 1.9% |            213 KiB |     1 | 213 KiB | `load::Util/Platform.php`                 | `<unknown>` |
| 1.7% |            189 KiB |     1 | 189 KiB | `load::Composer/Factory.php`              | `<unknown>` |
| 1.7% |            186 KiB |     1 | 186 KiB | `load::src/XdebugHandler.php`             | `<unknown>` |
| 1.6% |            181 KiB |     1 | 181 KiB | `load::Plugin/PluginManager.php`          | `<unknown>` |
| 1.6% |            180 KiB |     1 | 180 KiB | `load::Console/Application.php`           | `<unknown>` |
| 1.4% |            157 KiB |     1 | 157 KiB | `load::Command/InitCommand.php`           | `<unknown>` |
| 1.4% |            157 KiB |     1 | 157 KiB | `load::Downloader/GitDownloader.php`      | `<unknown>` |
| 1.3% |            147 KiB |     1 | 147 KiB | `load::Input/InputDefinition.php`         | `<unknown>` |
| 1.3% |            146 KiB |     1 | 146 KiB | `load::Downloader/FileDownloader.php`     | `<unknown>` |

###### Standard library

|     % | Peak memory growth |   Calls |     Mean | Function                | Location    |
| ----: | -----------------: | ------: | -------: | ----------------------- | ----------- |
|  3.0% |            328 KiB |     660 |    508 B | `php_strip_whitespace`  | `<unknown>` |
|  2.1% |            231 KiB |       5 | 46.1 KiB | `json_decode`           | `<unknown>` |
|  1.8% |            199 KiB |      13 | 15.3 KiB | `file_get_contents`     | `<unknown>` |
|  0.1% |           6.53 KiB |   1,376 |   4.86 B | `preg_match_all`        | `<unknown>` |
| <0.1% |           5.11 KiB |     974 |   5.37 B | `is_array`              | `<unknown>` |
| <0.1% |           4.21 KiB | 118,310 | 0.0364 B | `preg_match`            | `<unknown>` |
| <0.1% |           2.91 KiB |   1,430 |   2.08 B | `is_object`             | `<unknown>` |
| <0.1% |           2.43 KiB |     868 |   2.87 B | `property_exists`       | `<unknown>` |
| <0.1% |           1.72 KiB |       1 | 1.72 KiB | `openssl_x509_parse`    | `<unknown>` |
| <0.1% |           1.38 KiB |     869 |   1.63 B | `is_string`             | `<unknown>` |
| <0.1% |           1.37 KiB |      33 |   42.4 B | `array_map`             | `<unknown>` |
| <0.1% |              704 B |   3,228 |  0.218 B | `preg_replace_callback` | `<unknown>` |
| <0.1% |              568 B |       1 |    568 B | `json_last_error`       | `<unknown>` |
| <0.1% |              536 B |     848 |  0.632 B | `in_array`              | `<unknown>` |
| <0.1% |              408 B |     174 |   2.34 B | `array_key_exists`      | `<unknown>` |
| <0.1% |              392 B |      10 |   39.2 B | `get_object_vars`       | `<unknown>` |
| <0.1% |              384 B |      35 |     11 B | `filter_var`            | `<unknown>` |
| <0.1% |              312 B |      69 |   4.52 B | `is_null`               | `<unknown>` |
| <0.1% |              296 B |   3,227 | 0.0917 B | `is_scalar`             | `<unknown>` |
| <0.1% |              296 B |   7,670 | 0.0386 B | `strtr`                 | `<unknown>` |

###### Ours

|     % | Peak memory growth | Calls |     Mean | Function              | Location                                                           |
| ----: | -----------------: | ----: | -------: | --------------------- | ------------------------------------------------------------------ |
|  1.4% |            150 KiB |   153 |  1,003 B | `__construct`         | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  0.5% |           51.4 KiB |    93 |    566 B | `getTypeCheck`        | `JsonSchema\Constraints\Constraint`                                |
|  0.4% |           40.1 KiB | 1,061 |   38.7 B | `expandRefs`          | `JsonSchema\SchemaStorage`                                         |
|  0.1% |           10.5 KiB |    40 |    268 B | `parse`               | `JsonSchema\Uri\UriResolver`                                       |
| <0.1% |           3.53 KiB |     2 | 1.77 KiB | `merge`               | `Composer\Config`                                                  |
| <0.1% |           2.11 KiB |    23 |   93.9 B | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                                    |
| <0.1% |           1.95 KiB |    20 |   99.6 B | `resolve`             | `JsonSchema\Uri\UriResolver`                                       |
| <0.1% |           1.45 KiB |   660 |   2.25 B | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
| <0.1% |           1.45 KiB |    19 |   77.9 B | `encodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                                    |
| <0.1% |           1.43 KiB | 3,221 |  0.455 B | `replaceCallback`     | `Composer\Pcre\Preg`                                               |
| <0.1% |           1.43 KiB |    53 |   27.6 B | `resolveRefSchema`    | `JsonSchema\SchemaStorage`                                         |
| <0.1% |            1.2 KiB |    40 |   30.6 B | `process`             | `Composer\Config`                                                  |
| <0.1% |           1.14 KiB |   284 |   4.11 B | `addOption`           | `Symfony\Component\Console\Input\InputDefinition`                  |
| <0.1% |           1.08 KiB |     1 | 1.08 KiB | `createConfig`        | `Composer\Factory`                                                 |
| <0.1% |           1.06 KiB |     1 | 1.06 KiB | `loadSchema`          | `JsonSchema\Uri\UriRetriever`                                      |
| <0.1% |           1.03 KiB |    20 |   52.8 B | `formatAndWrap`       | `Symfony\Component\Console\Formatter\OutputFormatter`              |
| <0.1% |            1,016 B |    45 |   22.6 B | `check`               | `JsonSchema\Constraints\UndefinedConstraint`                       |
| <0.1% |              912 B |    50 |   18.2 B | `get`                 | `Composer\Config`                                                  |
| <0.1% |              888 B |     5 |    178 B | `resolveRef`          | `JsonSchema\SchemaStorage`                                         |
| <0.1% |              768 B |    25 |   30.7 B | `expandPath`          | `Composer\Util\Platform`                                           |

#### Total peak memory growth

Functions with the most peak memory growth within the function and its callees, counting recursive calls once. Means divide by every call, including recursive ones.

##### Categories

Categories accounting for at least 1.0% of self peak memory growth.

###### Compiler

|    % | Peak memory growth | Calls |    Mean | Function                                  | Location    |
| ---: | -----------------: | ----: | ------: | ----------------------------------------- | ----------- |
| 5.3% |            588 KiB |     1 | 588 KiB | `load::Repository/ComposerRepository.php` | `<unknown>` |
| 5.1% |            561 KiB |     1 | 561 KiB | `load::Util/AuthHelper.php`               | `<unknown>` |
| 4.7% |            519 KiB |     1 | 519 KiB | `load::Command/ShowCommand.php`           | `<unknown>` |
| 4.3% |            478 KiB |     1 | 478 KiB | `load::Command/CreateProjectCommand.php`  | `<unknown>` |
| 4.2% |            466 KiB |     1 | 466 KiB | `load::composer/autoload_classmap.php`    | `<unknown>` |
| 3.3% |            368 KiB |     1 | 368 KiB | `load::Command/ConfigCommand.php`         | `<unknown>` |
| 2.9% |            317 KiB |     1 | 317 KiB | `load::console/Application.php`           | `<unknown>` |
| 2.8% |            311 KiB |     1 | 311 KiB | `load::process/Process.php`               | `<unknown>` |
| 2.7% |            298 KiB |     1 | 298 KiB | `load::Autoload/AutoloadGenerator.php`    | `<unknown>` |
| 2.3% |            259 KiB |     1 | 259 KiB | `load::Loader/ValidatingArrayLoader.php`  | `<unknown>` |
| 2.0% |            218 KiB |     1 | 218 KiB | `load::Command/DiagnoseCommand.php`       | `<unknown>` |
| 1.9% |            213 KiB |     1 | 213 KiB | `load::Util/Platform.php`                 | `<unknown>` |
| 1.7% |            189 KiB |     1 | 189 KiB | `load::Composer/Factory.php`              | `<unknown>` |
| 1.7% |            186 KiB |     1 | 186 KiB | `load::src/XdebugHandler.php`             | `<unknown>` |
| 1.6% |            181 KiB |     1 | 181 KiB | `load::Plugin/PluginManager.php`          | `<unknown>` |
| 1.6% |            180 KiB |     1 | 180 KiB | `load::Console/Application.php`           | `<unknown>` |
| 1.4% |            157 KiB |     1 | 157 KiB | `load::Command/InitCommand.php`           | `<unknown>` |
| 1.4% |            157 KiB |     1 | 157 KiB | `load::Downloader/GitDownloader.php`      | `<unknown>` |
| 1.3% |            147 KiB |     1 | 147 KiB | `load::Input/InputDefinition.php`         | `<unknown>` |
| 1.3% |            146 KiB |     1 | 146 KiB | `load::Downloader/FileDownloader.php`     | `<unknown>` |

###### Standard library

|     % | Peak memory growth |   Calls |     Mean | Function                | Location         |
| ----: | -----------------: | ------: | -------: | ----------------------- | ---------------- |
|  3.0% |            328 KiB |     660 |    508 B | `php_strip_whitespace`  | `<unknown>`      |
|  2.1% |            231 KiB |       5 | 46.1 KiB | `json_decode`           | `<unknown>`      |
|  1.8% |            199 KiB |      13 | 15.3 KiB | `file_get_contents`     | `<unknown>`      |
|  1.4% |            150 KiB |   2,858 |   53.7 B | `next`                  | `FilterIterator` |
|  0.1% |           14.3 KiB |     162 |   90.2 B | `rewind`                | `FilterIterator` |
|  0.1% |           6.53 KiB |   1,376 |   4.86 B | `preg_match_all`        | `<unknown>`      |
| <0.1% |           5.11 KiB |     974 |   5.37 B | `is_array`              | `<unknown>`      |
| <0.1% |           4.21 KiB | 118,310 | 0.0364 B | `preg_match`            | `<unknown>`      |
| <0.1% |           2.91 KiB |   1,430 |   2.08 B | `is_object`             | `<unknown>`      |
| <0.1% |           2.43 KiB |     868 |   2.87 B | `property_exists`       | `<unknown>`      |
| <0.1% |           2.26 KiB |      33 |   70.1 B | `array_map`             | `<unknown>`      |
| <0.1% |           1.72 KiB |       1 | 1.72 KiB | `openssl_x509_parse`    | `<unknown>`      |
| <0.1% |           1.38 KiB |     869 |   1.63 B | `is_string`             | `<unknown>`      |
| <0.1% |              704 B |   3,228 |  0.218 B | `preg_replace_callback` | `<unknown>`      |
| <0.1% |              568 B |       1 |    568 B | `json_last_error`       | `<unknown>`      |
| <0.1% |              536 B |     848 |  0.632 B | `in_array`              | `<unknown>`      |
| <0.1% |              408 B |     174 |   2.34 B | `array_key_exists`      | `<unknown>`      |
| <0.1% |              392 B |      10 |   39.2 B | `get_object_vars`       | `<unknown>`      |
| <0.1% |              384 B |      35 |     11 B | `filter_var`            | `<unknown>`      |
| <0.1% |              312 B |      69 |   4.52 B | `is_null`               | `<unknown>`      |

###### Ours

|      % | Peak memory growth | Calls |     Mean | Function                                                              | Location                                    |
| -----: | -----------------: | ----: | -------: | --------------------------------------------------------------------- | ------------------------------------------- |
| 100.0% |           10.8 MiB |     1 | 10.8 MiB | `main()`                                                              | `<unknown>`                                 |
|  91.0% |           9.79 MiB |     1 | 9.79 MiB | `doRun`                                                               | `Composer\Console\Application`              |
|  91.0% |           9.79 MiB |     1 | 9.79 MiB | `run`                                                                 | `Composer\Console\Application`              |
|  91.0% |           9.79 MiB |     1 | 9.79 MiB | `run`                                                                 | `Symfony\Component\Console\Application`     |
|  83.8% |           9.02 MiB |   226 | 40.9 KiB | `loadClass`                                                           | `Composer\Autoload\ClassLoader`             |
|  83.7% |           9.02 MiB |   225 |   41 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`         |
|  59.7% |           6.42 MiB |     1 | 6.42 MiB | `doRun`                                                               | `Symfony\Component\Console\Application`     |
|  59.7% |           6.42 MiB |     1 | 6.42 MiB | `doRunCommand`                                                        | `Symfony\Component\Console\Application`     |
|  59.7% |           6.42 MiB |     1 | 6.42 MiB | `run`                                                                 | `Symfony\Component\Console\Command\Command` |
|  46.8% |           5.04 MiB |     1 | 5.04 MiB | `initialize`                                                          | `Composer\Command\BaseCommand`              |
|  46.7% |           5.03 MiB |     1 | 5.03 MiB | `create`                                                              | `Composer\Factory`                          |
|  46.7% |           5.03 MiB |     2 | 2.52 MiB | `createComposer`                                                      | `Composer\Factory`                          |
|  46.7% |           5.03 MiB |     1 | 5.03 MiB | `getComposer`                                                         | `Composer\Console\Application`              |
|  46.7% |           5.03 MiB |     1 | 5.03 MiB | `tryComposer`                                                         | `Composer\Command\BaseCommand`              |
|  23.7% |           2.55 MiB |     3 |  872 KiB | `find`                                                                | `Symfony\Component\Console\Application`     |
|  23.7% |           2.55 MiB |   148 | 17.7 KiB | `init`                                                                | `Symfony\Component\Console\Application`     |
|  23.5% |           2.53 MiB |     1 | 2.53 MiB | `getDefaultCommands`                                                  | `Composer\Console\Application`              |
|  12.9% |           1.39 MiB |     1 | 1.39 MiB | `load`                                                                | `Composer\Package\Loader\RootPackageLoader` |
|  12.8% |           1.38 MiB |     1 | 1.38 MiB | `execute`                                                             | `Composer\Command\DumpAutoloadCommand`      |
|  12.6% |           1.36 MiB |     1 | 1.36 MiB | `dump`                                                                | `Composer\Autoload\AutoloadGenerator`       |

##### Callers

Callers with the largest contribution to each function's total peak memory growth. Inlining can make caller attribution imprecise.

###### `doRun` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           9.79 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller   | Location    |
| -----: | -----------------: | ----: | -------- | ----------- |
| 100.0% |           9.79 MiB |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                       |
| -----: | -----------------: | ----: | ------ | ------------------------------ |
| 100.0% |           9.79 MiB |     1 | `run`  | `Composer\Console\Application` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Peak memory growth | Calls | Caller                                                                | Location                                |
| ----: | -----------------: | ----: | --------------------------------------------------------------------- | --------------------------------------- |
| 24.6% |           2.21 MiB |    31 | `getDefaultCommands`                                                  | `Composer\Console\Application`          |
| 11.2% |           1.01 MiB |    62 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`     |
|  9.1% |            836 KiB |     9 | `doRun`                                                               | `Composer\Console\Application`          |
|  7.7% |            715 KiB |    11 | `createComposer`                                                      | `Composer\Factory`                      |
|  6.4% |            588 KiB |     1 | `createRepository`                                                    | `Composer\Repository\RepositoryManager` |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`Composer\Autoload\ClassLoader:575`)

|      % | Peak memory growth | Calls | Caller      | Location                        |
| -----: | -----------------: | ----: | ----------- | ------------------------------- |
| 100.0% |           9.02 MiB |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller  | Location                       |
| -----: | -----------------: | ----: | ------- | ------------------------------ |
| 100.0% |           6.42 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller  | Location                                |
| -----: | -----------------: | ----: | ------- | --------------------------------------- |
| 100.0% |           6.42 MiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Peak memory growth | Calls | Caller         | Location                                |
| -----: | -----------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |           6.42 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Caller | Location                                    |
| -----: | -----------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |           5.04 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `create` (`Composer\Factory`)

|      % | Peak memory growth | Calls | Caller        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           5.03 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `createComposer` (`Composer\Factory`)

|      % | Peak memory growth | Calls | Caller   | Location           |
| -----: | -----------------: | ----: | -------- | ------------------ |
| 100.0% |           5.03 MiB |     1 | `create` | `Composer\Factory` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           5.03 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Caller       | Location                       |
| -----: | -----------------: | ----: | ------------ | ------------------------------ |
| 100.0% |           5.03 MiB |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller  | Location                       |
| -----: | -----------------: | ----: | ------- | ------------------------------ |
| 100.0% |           2.55 MiB |     2 | `doRun` | `Composer\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           2.55 MiB |     3 | `find` | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           2.53 MiB |     1 | `init` | `Symfony\Component\Console\Application` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

|      % | Peak memory growth | Calls | Caller           | Location           |
| -----: | -----------------: | ----: | ---------------- | ------------------ |
| 100.0% |           1.39 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Peak memory growth | Calls | Caller | Location                                    |
| -----: | -----------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |           1.38 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | Peak memory growth | Calls | Caller    | Location                               |
| -----: | -----------------: | ----: | --------- | -------------------------------------- |
| 100.0% |           1.36 MiB |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `load::Repository/ComposerRepository.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            588 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/AuthHelper.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            561 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/ShowCommand.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            519 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/CreateProjectCommand.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            478 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::composer/autoload_classmap.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller          | Location                              |
| -----: | -----------------: | ----: | --------------- | ------------------------------------- |
| 100.0% |            466 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `load::Command/ConfigCommand.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            368 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller        | Location                                   |
| -----: | -----------------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |            328 KiB |   660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `load::console/Application.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            317 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::process/Process.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            311 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Autoload/AutoloadGenerator.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            298 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            259 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `json_decode` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                      |
| -----: | -----------------: | ----: | ------------ | ----------------------------- |
| 100.0% |            231 KiB |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever` |

###### `load::Command/DiagnoseCommand.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            218 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Platform.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            213 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `file_get_contents` (`<unknown>`)

|     % | Peak memory growth | Calls | Caller           | Location                                    |
| ----: | -----------------: | ----: | ---------------- | ------------------------------------------- |
| 98.2% |            195 KiB |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`                |
|  1.8% |           3.49 KiB |     1 | `retrieve`       | `JsonSchema\Uri\Retrievers\FileGetContents` |

###### `load::Composer/Factory.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            189 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/XdebugHandler.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            186 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/PluginManager.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            181 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Console/Application.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            180 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/InitCommand.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            157 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/GitDownloader.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            157 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `next` (`FilterIterator`)

|      % | Peak memory growth | Calls | Caller      | Location                                       |
| -----: | -----------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |            150 KiB | 2,198 | `next`      | `FilterIterator`                               |
| 100.0% |            150 KiB |   660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `load::Input/InputDefinition.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            147 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/FileDownloader.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            146 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `rewind` (`FilterIterator`)

|      % | Peak memory growth | Calls | Caller      | Location                                       |
| -----: | -----------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |           14.3 KiB |    12 | `rewind`    | `FilterIterator`                               |
| 100.0% |           14.3 KiB |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_match_all` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller          | Location                                              |
| -----: | -----------------: | ----: | --------------- | ----------------------------------------------------- |
| 100.0% |           6.53 KiB |    20 | `formatAndWrap` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `is_array` (`<unknown>`)

|     % | Peak memory growth | Calls | Caller       | Location                   |
| ----: | -----------------: | ----: | ------------ | -------------------------- |
| 95.0% |           4.85 KiB |   709 | `expandRefs` | `JsonSchema\SchemaStorage` |
|  5.0% |              264 B |     1 | `merge`      | `Composer\Config`          |

###### `preg_match` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller  | Location                     |
| -----: | -----------------: | ----: | ------- | ---------------------------- |
| 100.0% |           4.21 KiB |    40 | `parse` | `JsonSchema\Uri\UriResolver` |

###### `is_object` (`<unknown>`)

|     % | Peak memory growth | Calls | Caller       | Location                                     |
| ----: | -----------------: | ----: | ------------ | -------------------------------------------- |
| 80.9% |           2.35 KiB | 1,061 | `expandRefs` | `JsonSchema\SchemaStorage`                   |
| 19.1% |              568 B |    45 | `check`      | `JsonSchema\Constraints\UndefinedConstraint` |

###### `property_exists` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                   |
| -----: | -----------------: | ----: | ------------ | -------------------------- |
| 100.0% |           2.43 KiB |   704 | `expandRefs` | `JsonSchema\SchemaStorage` |

###### `array_map` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                | Location                        |
| -----: | -----------------: | ----: | --------------------- | ------------------------------- |
| 100.0% |           2.26 KiB |    19 | `encodePropertyPaths` | `JsonSchema\Entity\JsonPointer` |

###### `openssl_x509_parse` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller           | Location                     |
| -----: | -----------------: | ----: | ---------------- | ---------------------------- |
| 100.0% |           1.72 KiB |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle` |

###### `is_string` (`<unknown>`)

|     % | Peak memory growth | Calls | Caller       | Location                   |
| ----: | -----------------: | ----: | ------------ | -------------------------- |
| 80.2% |           1.11 KiB |    20 | `expandRefs` | `JsonSchema\SchemaStorage` |
| 19.8% |              280 B |    40 | `process`    | `Composer\Config`          |

###### `preg_replace_callback` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller            | Location             |
| -----: | -----------------: | ----: | ----------------- | -------------------- |
| 100.0% |              704 B | 3,221 | `replaceCallback` | `Composer\Pcre\Preg` |

###### `json_last_error` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                      |
| -----: | -----------------: | ----: | ------------ | ----------------------------- |
| 100.0% |              568 B |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever` |

###### `in_array` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller  | Location          |
| -----: | -----------------: | ----: | ------- | ----------------- |
| 100.0% |              536 B |     9 | `merge` | `Composer\Config` |

###### `array_key_exists` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller     | Location                     |
| -----: | -----------------: | ----: | ---------- | ---------------------------- |
| 100.0% |              408 B |    36 | `generate` | `JsonSchema\Uri\UriResolver` |

###### `get_object_vars` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller             | Location                   |
| -----: | -----------------: | ----: | ------------------ | -------------------------- |
| 100.0% |              392 B |    10 | `resolveRefSchema` | `JsonSchema\SchemaStorage` |

###### `filter_var` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller    | Location                     |
| -----: | -----------------: | ----: | --------- | ---------------------------- |
| 100.0% |              384 B |    19 | `resolve` | `JsonSchema\Uri\UriResolver` |

###### `is_null` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller  | Location                                     |
| -----: | -----------------: | ----: | ------- | -------------------------------------------- |
| 100.0% |              312 B |    45 | `check` | `JsonSchema\Constraints\UndefinedConstraint` |

##### Callees

Callees with the largest contribution to each function's total peak memory growth. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % | Peak memory growth | Calls | Callee            | Location                                     |
| ----: | -----------------: | ----: | ----------------- | -------------------------------------------- |
| 91.0% |           9.79 MiB |     1 | `run`             | `Composer\Console\Application`               |
|  4.7% |            515 KiB |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`              |
|  2.2% |            247 KiB |     1 | `includeIfExists` | `<unknown>`                                  |
|  1.3% |            147 KiB |     1 | `__construct`     | `Symfony\Component\Console\Input\ArrayInput` |
|  0.7% |           81.1 KiB |     1 | `__construct`     | `Symfony\Component\Console\Output\Output`    |

###### `doRun` (`Composer\Console\Application`)

|     % | Peak memory growth | Calls | Callee      | Location                                |
| ----: | -----------------: | ----: | ----------- | --------------------------------------- |
| 65.6% |           6.42 MiB |     1 | `doRun`     | `Symfony\Component\Console\Application` |
| 26.1% |           2.55 MiB |     2 | `find`      | `Symfony\Component\Console\Application` |
|  8.3% |            836 KiB |     9 | `loadClass` | `Composer\Autoload\ClassLoader`         |

###### `run` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Callee | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           9.79 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee  | Location                       |
| -----: | -----------------: | ----: | ------- | ------------------------------ |
| 100.0% |           9.79 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|      % | Peak memory growth | Calls | Callee                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |           9.02 MiB |   225 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |
|  <0.1% |              800 B |   226 | `findFile`                                                            | `Composer\Autoload\ClassLoader`     |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`Composer\Autoload\ClassLoader:575`)

|     % | Peak memory growth | Calls | Callee                                    | Location                        |
| ----: | -----------------: | ----: | ----------------------------------------- | ------------------------------- |
| 11.2% |           1.01 MiB |    62 | `loadClass`                               | `Composer\Autoload\ClassLoader` |
|  6.4% |            588 KiB |     1 | `load::Repository/ComposerRepository.php` | `<unknown>`                     |
|  6.1% |            561 KiB |     1 | `load::Util/AuthHelper.php`               | `<unknown>`                     |
|  5.6% |            519 KiB |     1 | `load::Command/ShowCommand.php`           | `<unknown>`                     |
|  5.2% |            478 KiB |     1 | `load::Command/CreateProjectCommand.php`  | `<unknown>`                     |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee         | Location                                |
| -----: | -----------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |           6.42 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee | Location                                    |
| -----: | -----------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |           6.42 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | Peak memory growth | Calls | Callee       | Location                               |
| ----: | -----------------: | ----: | ------------ | -------------------------------------- |
| 78.5% |           5.04 MiB |     1 | `initialize` | `Composer\Command\BaseCommand`         |
| 21.5% |           1.38 MiB |     1 | `execute`    | `Composer\Command\DumpAutoloadCommand` |

###### `initialize` (`Composer\Command\BaseCommand`)

|     % | Peak memory growth | Calls | Callee        | Location                        |
| ----: | -----------------: | ----: | ------------- | ------------------------------- |
| 99.8% |           5.03 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand`  |
|  0.2% |             12 KiB |     1 | `loadClass`   | `Composer\Autoload\ClassLoader` |

###### `create` (`Composer\Factory`)

|      % | Peak memory growth | Calls | Callee           | Location           |
| -----: | -----------------: | ----: | ---------------- | ------------------ |
| 100.0% |           5.03 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `createComposer` (`Composer\Factory`)

|     % | Peak memory growth | Calls | Callee                  | Location                                    |
| ----: | -----------------: | ----: | ----------------------- | ------------------------------------------- |
| 27.7% |           1.39 MiB |     1 | `load`                  | `Composer\Package\Loader\RootPackageLoader` |
| 18.0% |            925 KiB |     1 | `createHttpDownloader`  | `Composer\Factory`                          |
| 17.9% |            924 KiB |     1 | `validateSchema`        | `Composer\Json\JsonFile`                    |
| 13.9% |            715 KiB |    11 | `loadClass`             | `Composer\Autoload\ClassLoader`             |
| 10.5% |            541 KiB |     1 | `createDownloadManager` | `Composer\Factory`                          |

###### `getComposer` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Callee   | Location           |
| -----: | -----------------: | ----: | -------- | ------------------ |
| 100.0% |           5.03 MiB |     1 | `create` | `Composer\Factory` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Callee        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           5.03 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           2.55 MiB |     3 | `init` | `Symfony\Component\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

|     % | Peak memory growth | Calls | Callee               | Location                                |
| ----: | -----------------: | ----: | -------------------- | --------------------------------------- |
| 98.9% |           2.53 MiB |     1 | `getDefaultCommands` | `Composer\Console\Application`          |
|  1.1% |           27.7 KiB |    34 | `add`                | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

|     % | Peak memory growth | Calls | Callee               | Location                                    |
| ----: | -----------------: | ----: | -------------------- | ------------------------------------------- |
| 87.7% |           2.21 MiB |    31 | `loadClass`          | `Composer\Autoload\ClassLoader`             |
|  8.4% |            218 KiB |     1 | `getDefaultCommands` | `Symfony\Component\Console\Application`     |
|  3.9% |            100 KiB |    30 | `__construct`        | `Symfony\Component\Console\Command\Command` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

|     % | Peak memory growth | Calls | Callee                  | Location                                        |
| ----: | -----------------: | ----: | ----------------------- | ----------------------------------------------- |
| 41.2% |            588 KiB |     1 | `defaultRepos`          | `Composer\Repository\RepositoryFactory`         |
| 22.8% |            325 KiB |     1 | `guessVersion`          | `Composer\Package\Version\VersionGuesser`       |
| 18.1% |            259 KiB |     1 | `loadClass`             | `Composer\Autoload\ClassLoader`                 |
| 10.4% |            148 KiB |     1 | `load`                  | `Composer\Package\Loader\ArrayLoader`           |
|  7.5% |            107 KiB |     1 | `hasPackageNamingError` | `Composer\Package\Loader\ValidatingArrayLoader` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|     % | Peak memory growth | Calls | Callee      | Location                              |
| ----: | -----------------: | ----: | ----------- | ------------------------------------- |
| 98.2% |           1.36 MiB |     1 | `dump`      | `Composer\Autoload\AutoloadGenerator` |
|  1.8% |           24.9 KiB |     1 | `loadClass` | `Composer\Autoload\ClassLoader`       |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | Peak memory growth | Calls | Callee           | Location                                       |
| ----: | -----------------: | ----: | ---------------- | ---------------------------------------------- |
| 57.0% |            792 KiB |     3 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 33.5% |            466 KiB |     1 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`          |
|  6.8% |           94.6 KiB |     1 | `loadClass`      | `Composer\Autoload\ClassLoader`                |
|  2.7% |           37.8 KiB |     2 | `dispatchScript` | `Composer\EventDispatcher\EventDispatcher`     |

###### `next` (`FilterIterator`)

|      % | Peak memory growth | Calls | Callee        | Location                                                           |
| -----: | -----------------: | ----: | ------------- | ------------------------------------------------------------------ |
| 100.0% |            150 KiB |   147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| 100.0% |            150 KiB | 2,198 | `next`        | `FilterIterator`                                                   |

###### `rewind` (`FilterIterator`)

|      % | Peak memory growth | Calls | Callee    | Location                                                       |
| -----: | -----------------: | ----: | --------- | -------------------------------------------------------------- |
| 100.0% |           14.3 KiB |   153 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
| 100.0% |           14.3 KiB |    12 | `rewind`  | `FilterIterator`                                               |

###### `array_map` (`<unknown>`)

|     % | Peak memory growth | Calls | Callee       | Location                        |
| ----: | -----------------: | ----: | ------------ | ------------------------------- |
| 39.4% |              912 B |    36 | `encodePath` | `JsonSchema\Entity\JsonPointer` |
