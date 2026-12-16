# Wall time, CPU, memory growth, and peak memory growth profile

Spent 1.38s, kept the CPU busy for 1.38s, raised memory use by 10.1 MiB, and raised peak memory use by 10.8 MiB.

| Category         |     % |    Time | CPU time | Memory growth | Peak memory growth |
| ---------------- | ----: | ------: | -------: | ------------: | -----------------: |
| Ours             | 85.5% |   1.18s |    1.13s |     -30.2 MiB |            185 KiB |
| Standard library | 12.1% | 167.0ms |  210.9ms |      30.4 MiB |            973 KiB |
| Compiler         |  2.4% |  33.8ms |   34.0ms |       9.9 MiB |           9.63 MiB |
| Unknown          | <0.1% |  18.0µs |   16.0µs |     -3.97 KiB |                0 B |
| Native           |  0.0% |     0ms |    1.0µs |         520 B |                0 B |

## Wall time

### Hottest functions

#### Self time

Functions with the most wall time spent within the function body, excluding callees.

|     % |    Time | Function                | Location                                       |
| ----: | ------: | ----------------------- | ---------------------------------------------- |
| 16.0% | 221.4ms | `match`                 | `Composer\Pcre\Preg`                           |
| 15.7% | 216.2ms | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
| 10.5% | 145.7ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  9.2% | 127.5ms | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  8.8% | 121.6ms | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  8.2% | 112.7ms | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  3.8% |  52.2ms | `preg_match`            | `<unknown>`                                    |
|  3.0% |  41.2ms | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  3.0% |  41.0ms | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  2.1% |  29.3ms | `php_strip_whitespace`  | `<unknown>`                                    |
|  1.3% |  17.9ms | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  1.2% |  16.7ms | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  1.2% |  16.4ms | `next`                  | `FilterIterator`                               |
|  1.1% |  15.6ms | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  0.8% |  10.9ms | `substr`                | `<unknown>`                                    |
|  0.7% |  10.2ms | `preg_match_all`        | `<unknown>`                                    |
|  0.7% |   9.1ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.6% |   8.5ms | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.4% |   6.0ms | `strpos`                | `<unknown>`                                    |
|  0.4% |   5.9ms | `replaceCallback`       | `Composer\Pcre\Preg`                           |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|     % |    Time | Function                | Location                                       |
| ----: | ------: | ----------------------- | ---------------------------------------------- |
| 16.0% | 221.4ms | `match`                 | `Composer\Pcre\Preg`                           |
| 15.7% | 216.2ms | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
| 10.5% | 145.7ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  9.2% | 127.5ms | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  8.8% | 121.6ms | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  8.2% | 112.7ms | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  3.0% |  41.2ms | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  3.0% |  41.0ms | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  1.3% |  17.9ms | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  1.2% |  16.7ms | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  1.1% |  15.6ms | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  0.7% |   9.1ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.6% |   8.5ms | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.4% |   5.9ms | `replaceCallback`       | `Composer\Pcre\Preg`                           |
|  0.3% |   4.8ms | `isMatch`               | `Composer\Pcre\Preg`                           |
|  0.3% |   4.8ms | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |   4.7ms | `matchAll`              | `Composer\Pcre\Preg`                           |
|  0.3% |   4.2ms | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.3% |   3.6ms | `expandRefs`            | `JsonSchema\SchemaStorage`                     |
|  0.2% |   3.4ms | `isAbsolutePath`        | `Composer\Util\Filesystem`                     |

###### Standard library

|    % |   Time | Function                | Location                     |
| ---: | -----: | ----------------------- | ---------------------------- |
| 3.8% | 52.2ms | `preg_match`            | `<unknown>`                  |
| 2.1% | 29.3ms | `php_strip_whitespace`  | `<unknown>`                  |
| 1.2% | 16.4ms | `next`                  | `FilterIterator`             |
| 0.8% | 10.9ms | `substr`                | `<unknown>`                  |
| 0.7% | 10.2ms | `preg_match_all`        | `<unknown>`                  |
| 0.4% |  6.0ms | `strpos`                | `<unknown>`                  |
| 0.2% |  3.0ms | `isDir`                 | `SplFileInfo`                |
| 0.2% |  2.9ms | `strtr`                 | `<unknown>`                  |
| 0.1% |  2.0ms | `realpath`              | `<unknown>`                  |
| 0.1% |  1.9ms | `proc_open`             | `<unknown>`                  |
| 0.1% |  1.8ms | `stream_get_contents`   | `<unknown>`                  |
| 0.1% |  1.7ms | `current`               | `IteratorIterator`           |
| 0.1% |  1.7ms | `dirname`               | `<unknown>`                  |
| 0.1% |  1.6ms | `preg_replace_callback` | `<unknown>`                  |
| 0.1% |  1.6ms | `__construct`           | `RecursiveDirectoryIterator` |
| 0.1% |  1.5ms | `explode`               | `<unknown>`                  |
| 0.1% |  1.4ms | `implode`               | `<unknown>`                  |
| 0.1% |  1.3ms | `valid`                 | `IteratorIterator`           |
| 0.1% |  1.1ms | `is_scalar`             | `<unknown>`                  |
| 0.1% |  1.1ms | `stream_select`         | `<unknown>`                  |

###### Compiler

|     % |  Time | Function                                    | Location    |
| ----: | ----: | ------------------------------------------- | ----------- |
|  0.1% | 1.5ms | `load::Autoload/AutoloadGenerator.php`      | `<unknown>` |
|  0.1% | 1.0ms | `load::Repository/ComposerRepository.php`   | `<unknown>` |
|  0.1% | 0.9ms | `load::Command/ShowCommand.php`             | `<unknown>` |
|  0.1% | 0.8ms | `load::console/Application.php`             | `<unknown>` |
| <0.1% | 0.7ms | `load::EventDispatcher/EventDispatcher.php` | `<unknown>` |
| <0.1% | 0.6ms | `load::Command/ConfigCommand.php`           | `<unknown>` |
| <0.1% | 0.6ms | `load::Http/CurlDownloader.php`             | `<unknown>` |
| <0.1% | 0.6ms | `load::process/Process.php`                 | `<unknown>` |
| <0.1% | 0.6ms | `load::Composer/Factory.php`                | `<unknown>` |
| <0.1% | 0.6ms | `load::Util/Filesystem.php`                 | `<unknown>` |
| <0.1% | 0.5ms | `load::Command/DiagnoseCommand.php`         | `<unknown>` |
| <0.1% | 0.5ms | `load::composer/autoload_classmap.php`      | `<unknown>` |
| <0.1% | 0.5ms | `load::Console/Application.php`             | `<unknown>` |
| <0.1% | 0.5ms | `load::Loader/ValidatingArrayLoader.php`    | `<unknown>` |
| <0.1% | 0.5ms | `load::src/VersionParser.php`               | `<unknown>` |
| <0.1% | 0.4ms | `load::Plugin/PluginManager.php`            | `<unknown>` |
| <0.1% | 0.4ms | `load::Command/RequireCommand.php`          | `<unknown>` |
| <0.1% | 0.4ms | `load::Repository/PlatformRepository.php`   | `<unknown>` |
| <0.1% | 0.4ms | `load::src/XdebugHandler.php`               | `<unknown>` |
| <0.1% | 0.4ms | `load::Downloader/FileDownloader.php`       | `<unknown>` |

#### Total time

Functions with the most wall time spent within the function and its callees, counting recursive calls once.

|      % |    Time | Function              | Location                                       |
| -----: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |   1.38s | `main()`              | `<unknown>`                                    |
|  99.6% |   1.38s | `run`                 | `Composer\Console\Application`                 |
|  99.6% |   1.38s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.5% |   1.37s | `doRun`               | `Composer\Console\Application`                 |
|  97.9% |   1.35s | `doRun`               | `Symfony\Component\Console\Application`        |
|  97.9% |   1.35s | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  97.8% |   1.35s | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  94.8% |   1.31s | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  94.7% |   1.31s | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  87.6% |   1.21s | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  81.8% |   1.13s | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  77.6% |   1.07s | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  64.6% | 892.7ms | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  57.5% | 794.7ms | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  48.3% | 667.2ms | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  30.8% | 425.8ms | `match`               | `Composer\Pcre\Preg`                           |
|  11.8% | 163.6ms | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   6.8% |  93.7ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   4.6% |  63.2ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |
|   3.8% |  52.2ms | `preg_match`          | `<unknown>`                                    |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|      % |    Time | Function              | Location                                       |
| -----: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |   1.38s | `main()`              | `<unknown>`                                    |
|  99.6% |   1.38s | `run`                 | `Composer\Console\Application`                 |
|  99.6% |   1.38s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.5% |   1.37s | `doRun`               | `Composer\Console\Application`                 |
|  97.9% |   1.35s | `doRun`               | `Symfony\Component\Console\Application`        |
|  97.9% |   1.35s | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  97.8% |   1.35s | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  94.8% |   1.31s | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  94.7% |   1.31s | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  87.6% |   1.21s | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  81.8% |   1.13s | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  77.6% |   1.07s | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  64.6% | 892.7ms | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  57.5% | 794.7ms | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  48.3% | 667.2ms | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  30.8% | 425.8ms | `match`               | `Composer\Pcre\Preg`                           |
|  11.8% | 163.6ms | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   6.8% |  93.7ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   4.6% |  63.2ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |
|   3.3% |  45.3ms | `normalizePath`       | `Composer\Util\Filesystem`                     |

###### Standard library

|    % |   Time | Function                | Location                     |
| ---: | -----: | ----------------------- | ---------------------------- |
| 3.8% | 52.2ms | `preg_match`            | `<unknown>`                  |
| 3.4% | 46.8ms | `next`                  | `FilterIterator`             |
| 2.1% | 29.3ms | `php_strip_whitespace`  | `<unknown>`                  |
| 0.8% | 10.9ms | `substr`                | `<unknown>`                  |
| 0.7% | 10.2ms | `preg_match_all`        | `<unknown>`                  |
| 0.4% |  6.0ms | `strpos`                | `<unknown>`                  |
| 0.2% |  3.0ms | `isDir`                 | `SplFileInfo`                |
| 0.2% |  2.9ms | `strtr`                 | `<unknown>`                  |
| 0.2% |  2.4ms | `rewind`                | `FilterIterator`             |
| 0.1% |  2.0ms | `getChildren`           | `RecursiveDirectoryIterator` |
| 0.1% |  2.0ms | `realpath`              | `<unknown>`                  |
| 0.1% |  1.9ms | `proc_open`             | `<unknown>`                  |
| 0.1% |  1.8ms | `stream_get_contents`   | `<unknown>`                  |
| 0.1% |  1.7ms | `current`               | `IteratorIterator`           |
| 0.1% |  1.7ms | `dirname`               | `<unknown>`                  |
| 0.1% |  1.7ms | `preg_replace_callback` | `<unknown>`                  |
| 0.1% |  1.6ms | `__construct`           | `RecursiveDirectoryIterator` |
| 0.1% |  1.5ms | `explode`               | `<unknown>`                  |
| 0.1% |  1.4ms | `implode`               | `<unknown>`                  |
| 0.1% |  1.3ms | `valid`                 | `IteratorIterator`           |

###### Compiler

|     % |  Time | Function                                    | Location    |
| ----: | ----: | ------------------------------------------- | ----------- |
|  0.1% | 1.5ms | `load::Autoload/AutoloadGenerator.php`      | `<unknown>` |
|  0.1% | 1.0ms | `load::Repository/ComposerRepository.php`   | `<unknown>` |
|  0.1% | 0.9ms | `load::Command/ShowCommand.php`             | `<unknown>` |
|  0.1% | 0.8ms | `load::console/Application.php`             | `<unknown>` |
| <0.1% | 0.7ms | `load::EventDispatcher/EventDispatcher.php` | `<unknown>` |
| <0.1% | 0.6ms | `load::Command/ConfigCommand.php`           | `<unknown>` |
| <0.1% | 0.6ms | `load::Http/CurlDownloader.php`             | `<unknown>` |
| <0.1% | 0.6ms | `load::process/Process.php`                 | `<unknown>` |
| <0.1% | 0.6ms | `load::Composer/Factory.php`                | `<unknown>` |
| <0.1% | 0.6ms | `load::Util/Filesystem.php`                 | `<unknown>` |
| <0.1% | 0.5ms | `load::Command/DiagnoseCommand.php`         | `<unknown>` |
| <0.1% | 0.5ms | `load::composer/autoload_classmap.php`      | `<unknown>` |
| <0.1% | 0.5ms | `load::Constraints/Constraint.php`          | `<unknown>` |
| <0.1% | 0.5ms | `load::Console/Application.php`             | `<unknown>` |
| <0.1% | 0.5ms | `load::Loader/ValidatingArrayLoader.php`    | `<unknown>` |
| <0.1% | 0.5ms | `load::src/VersionParser.php`               | `<unknown>` |
| <0.1% | 0.4ms | `load::Plugin/PluginManager.php`            | `<unknown>` |
| <0.1% | 0.4ms | `load::Command/RequireCommand.php`          | `<unknown>` |
| <0.1% | 0.4ms | `load::Repository/PlatformRepository.php`   | `<unknown>` |
| <0.1% | 0.4ms | `load::src/XdebugHandler.php`               | `<unknown>` |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % |  Time | Calls | Caller   | Location    |
| -----: | ----: | ----: | -------- | ----------- |
| 100.0% | 1.38s |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Caller | Location                       |
| -----: | ----: | ----: | ------ | ------------------------------ |
| 100.0% | 1.38s |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % |  Time | Calls | Caller | Location                                |
| -----: | ----: | ----: | ------ | --------------------------------------- |
| 100.0% | 1.37s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Caller  | Location                       |
| -----: | ----: | ----: | ------- | ------------------------------ |
| 100.0% | 1.35s |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Caller  | Location                                |
| -----: | ----: | ----: | ------- | --------------------------------------- |
| 100.0% | 1.35s |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % |  Time | Calls | Caller         | Location                                |
| -----: | ----: | ----: | -------------- | --------------------------------------- |
| 100.0% | 1.35s |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |  Time | Calls | Caller | Location                                    |
| -----: | ----: | ----: | ------ | ------------------------------------------- |
| 100.0% | 1.31s |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % |  Time | Calls | Caller    | Location                               |
| -----: | ----: | ----: | --------- | -------------------------------------- |
| 100.0% | 1.31s |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % |  Time | Calls | Caller | Location                              |
| -----: | ----: | ----: | ------ | ------------------------------------- |
| 100.0% | 1.21s |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % |  Time | Calls | Caller      | Location                                       |
| -----: | ----: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 1.13s |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % |  Time | Calls | Caller        | Location                                   |
| -----: | ----: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 1.07s |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Caller        | Location                                    |
| ----: | ------: | ------: | ------------- | ------------------------------------------- |
| 99.9% | 892.1ms | 107,437 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |   0.6ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Caller            | Location                                       |
| ----: | ------: | ------: | ----------------- | ---------------------------------------------- |
| 97.0% | 771.2ms | 107,467 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  2.3% |  18.2ms |   2,485 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.7% |   5.4ms |     654 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |  41.0µs |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % |    Time |   Calls | Caller                | Location             |
| -----: | ------: | ------: | --------------------- | -------------------- |
| 100.0% | 667.2ms | 110,607 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Caller              | Location             |
| ----: | ------: | ------: | ------------------- | -------------------- |
| 96.3% | 410.0ms | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.7% |  15.8ms |   4,135 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % |    Time |   Calls | Caller  | Location             |
| -----: | ------: | ------: | ------- | -------------------- |
| 100.0% | 163.6ms | 114,742 | `match` | `Composer\Pcre\Preg` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|      % |   Time | Calls | Caller | Location                              |
| -----: | -----: | ----: | ------ | ------------------------------------- |
| 100.0% | 93.7ms |   618 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|      % |   Time | Calls | Caller        | Location                              |
| -----: | -----: | ----: | ------------- | ------------------------------------- |
| 100.0% | 63.2ms |   617 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

###### `preg_match` (`<unknown>`)

|     % |   Time |   Calls | Caller         | Location                                                       |
| ----: | -----: | ------: | -------------- | -------------------------------------------------------------- |
| 97.5% | 50.9ms | 114,742 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
|  1.8% |  0.9ms |   1,342 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  0.2% |  0.1ms |       4 | `normalize`    | `Composer\Semver\VersionParser`                                |
|  0.2% |  0.1ms |      48 | `validateName` | `Symfony\Component\Console\Command\Command`                    |
|  0.1% |  0.1ms |      40 | `parse`        | `JsonSchema\Uri\UriResolver`                                   |

###### `next` (`FilterIterator`)

|      % |   Time | Calls | Caller      | Location                                       |
| -----: | -----: | ----: | ----------- | ---------------------------------------------- |
| 100.0% | 46.8ms |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  84.4% | 39.5ms | 2,179 | `next`      | `FilterIterator`                               |

###### `normalizePath` (`Composer\Util\Filesystem`)

|     % |   Time | Calls | Caller                 | Location                              |
| ----: | -----: | ----: | ---------------------- | ------------------------------------- |
| 49.6% | 22.5ms | 1,234 | `findShortestPath`     | `Composer\Util\Filesystem`            |
| 49.6% | 22.5ms | 1,235 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
|  0.6% |  0.3ms |    14 | `findShortestPathCode` | `Composer\Util\Filesystem`            |
|  0.2% |  0.1ms |     2 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |

###### `php_strip_whitespace` (`<unknown>`)

|      % |   Time | Calls | Caller        | Location                                   |
| -----: | -----: | ----: | ------------- | ------------------------------------------ |
| 100.0% | 29.3ms |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `substr` (`<unknown>`)

|     % |  Time |  Calls | Caller                  | Location                                       |
| ----: | ----: | -----: | ----------------------- | ---------------------------------------------- |
| 80.6% | 8.8ms | 25,610 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  5.8% | 0.6ms |  1,868 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  4.0% | 0.4ms |  1,234 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  2.4% | 0.3ms |    654 | `isAbsolutePath`        | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.3% | 0.3ms |    668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |

###### `preg_match_all` (`<unknown>`)

|     % |   Time | Calls | Caller                  | Location                                              |
| ----: | -----: | ----: | ----------------------- | ----------------------------------------------------- |
| 98.3% | 10.1ms | 1,308 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  1.1% |  0.1ms |    52 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.5% |  0.1ms |   100 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `strpos` (`<unknown>`)

|     % |  Time | Calls | Caller             | Location                                       |
| ----: | ----: | ----: | ------------------ | ---------------------------------------------- |
| 29.3% | 1.8ms | 4,970 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| 26.6% | 1.6ms | 4,709 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 18.0% | 1.1ms | 3,100 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
|  8.9% | 0.5ms | 1,308 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  8.6% | 0.5ms | 1,308 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `isDir` (`SplFileInfo`)

|      % |  Time | Calls | Caller   | Location                                                   |
| -----: | ----: | ----: | -------- | ---------------------------------------------------------- |
| 100.0% | 3.0ms |   837 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

###### `strtr` (`<unknown>`)

|     % |  Time | Calls | Caller             | Location                                       |
| ----: | ----: | ----: | ------------------ | ---------------------------------------------- |
| 39.6% | 1.2ms | 3,475 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 30.2% | 0.9ms | 2,485 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  9.2% | 0.3ms |   619 | `addClass`         | `Composer\ClassMapGenerator\ClassMap`          |
|  8.8% | 0.3ms |   654 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  5.0% | 0.1ms |     1 | `getStaticFile`    | `Composer\Autoload\AutoloadGenerator`          |

###### `rewind` (`FilterIterator`)

|     % |  Time | Calls | Caller      | Location                                       |
| ----: | ----: | ----: | ----------- | ---------------------------------------------- |
| 83.5% | 2.0ms |   146 | `next`      | `FilterIterator`                               |
| 16.5% | 0.4ms |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 14.4% | 0.3ms |    12 | `rewind`    | `FilterIterator`                               |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 2.0ms |   149 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `realpath` (`<unknown>`)

|     % |  Time | Calls | Caller           | Location                                       |
| ----: | ----: | ----: | ---------------- | ---------------------------------------------- |
| 99.0% | 2.0ms |   657 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.4% | 8.0µs |     1 | `translate`      | `JsonSchema\Uri\UriRetriever`                  |
|  0.3% | 6.0µs |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% | 3.0µs |     5 | `createComposer` | `Composer\Factory`                             |
|  0.1% | 2.0µs |     4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`          |

###### `proc_open` (`<unknown>`)

|     % |  Time | Calls | Caller            | Location                             |
| ----: | ----: | ----: | ----------------- | ------------------------------------ |
| 82.9% | 1.6ms |     8 | `start`           | `Symfony\Component\Process\Process`  |
| 17.1% | 0.3ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `stream_get_contents` (`<unknown>`)

|     % |  Time | Calls | Caller            | Location                             |
| ----: | ----: | ----: | ----------------- | ------------------------------------ |
| 99.2% | 1.8ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |
|  0.4% | 7.0µs |     8 | `getOutput`       | `Symfony\Component\Process\Process`  |
|  0.4% | 7.0µs |     8 | `getErrorOutput`  | `Symfony\Component\Process\Process`  |

###### `current` (`IteratorIterator`)

|     % |  Time | Calls | Caller      | Location                                                   |
| ----: | ----: | ----: | ----------- | ---------------------------------------------------------- |
| 45.2% | 0.8ms | 2,167 | `next`      | `FilterIterator`                                           |
| 14.4% | 0.2ms |   837 | `accept`    | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |
| 14.4% | 0.2ms |   688 | `accept`    | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |
| 13.2% | 0.2ms |   654 | `accept`    | `Symfony\Component\Finder\Iterator\PathFilterIterator`     |
| 12.6% | 0.2ms |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator`             |

###### `dirname` (`<unknown>`)

|     % |   Time | Calls | Caller                      | Location                                       |
| ----: | -----: | ----: | --------------------------- | ---------------------------------------------- |
| 99.1% |  1.7ms | 4,709 | `findShortestPath`          | `Composer\Util\Filesystem`                     |
|  0.6% | 11.0µs |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                   |
|  0.1% |  2.0µs |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |  1.0µs |     1 | `getLoader`                 | `ComposerAutoloaderInitComposerPhar1718050272` |
|  0.1% |  1.0µs |     1 | `createComposer`            | `Composer\Factory`                             |

###### `preg_replace_callback` (`<unknown>`)

|     % |   Time | Calls | Caller                | Location                            |
| ----: | -----: | ----: | --------------------- | ----------------------------------- |
| 98.0% |  1.7ms | 3,191 | `replaceCallback`     | `Composer\Pcre\Preg`                |
|  2.0% | 33.0µs |     7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `__construct` (`RecursiveDirectoryIterator`)

|      % |  Time | Calls | Caller        | Location                                                       |
| -----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% | 1.6ms |   152 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `explode` (`<unknown>`)

|     % |   Time | Calls | Caller                | Location                                          |
| ----: | -----: | ----: | --------------------- | ------------------------------------------------- |
| 67.6% |  1.0ms | 2,485 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 25.4% |  0.4ms |   654 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  5.0% |  0.1ms |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  1.1% | 17.0µs |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.4% |  6.0µs |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `load::Autoload/AutoloadGenerator.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 1.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `implode` (`<unknown>`)

|     % |   Time | Calls | Caller                    | Location                                       |
| ----: | -----: | ----: | ------------------------- | ---------------------------------------------- |
| 70.8% |  1.0ms | 2,485 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 23.9% |  0.3ms |   654 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.0% | 29.0µs |    89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |
|  1.5% | 21.0µs |    52 | `doWrite`                 | `Composer\IO\ConsoleIO`                        |
|  1.1% | 15.0µs |    19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |

###### `valid` (`IteratorIterator`)

|     % |  Time | Calls | Caller      | Location                                       |
| ----: | ----: | ----: | ----------- | ---------------------------------------------- |
| 81.9% | 1.1ms | 3,159 | `next`      | `FilterIterator`                               |
| 17.9% | 0.2ms |   657 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% | 2.0µs |    18 | `rewind`    | `FilterIterator`                               |

###### `load::Repository/ComposerRepository.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 1.0ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/ShowCommand.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.9ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::console/Application.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.8ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::EventDispatcher/EventDispatcher.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/ConfigCommand.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Http/CurlDownloader.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::process/Process.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Composer/Factory.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Filesystem.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/DiagnoseCommand.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::composer/autoload_classmap.php` (`<unknown>`)

|      % |  Time | Calls | Caller          | Location                              |
| -----: | ----: | ----: | --------------- | ------------------------------------- |
| 100.0% | 0.5ms |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `load::Constraints/Constraint.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Console/Application.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/VersionParser.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/PluginManager.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/RequireCommand.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Repository/PlatformRepository.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/XdebugHandler.php` (`<unknown>`)

|      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% | 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % |  Time | Calls | Callee            | Location                                  |
| ----: | ----: | ----: | ----------------- | ----------------------------------------- |
| 99.6% | 1.38s |     1 | `run`             | `Composer\Console\Application`            |
|  0.1% | 2.0ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.1% | 1.2ms |     1 | `includeIfExists` | `<unknown>`                               |
|  0.1% | 0.9ms |     1 | `__construct`     | `Composer\Console\Application`            |
| <0.1% | 0.6ms |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % |  Time | Calls | Callee | Location                                |
| -----: | ----: | ----: | ------ | --------------------------------------- |
| 100.0% | 1.38s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|     % |  Time | Calls | Callee        | Location                                |
| ----: | ----: | ----: | ------------- | --------------------------------------- |
| 99.8% | 1.37s |     1 | `doRun`       | `Composer\Console\Application`          |
|  0.1% | 1.1ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
|  0.1% | 1.0ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
| <0.1% | 0.1ms |     1 | `configureIO` | `Symfony\Component\Console\Application` |
| <0.1% | 7.0µs |     2 | `putenv`      | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % |   Time | Calls | Callee               | Location                                     |
| ----: | -----: | ----: | -------------------- | -------------------------------------------- |
| 98.4% |  1.35s |     1 | `doRun`              | `Symfony\Component\Console\Application`      |
|  1.3% | 18.3ms |     2 | `find`               | `Symfony\Component\Console\Application`      |
|  0.2% |  2.7ms |     9 | `loadClass`          | `Composer\Autoload\ClassLoader`              |
| <0.1% |  0.5ms |     2 | `call`               | `Composer\Util\Silencer`                     |
| <0.1% | 30.0µs |     6 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Callee               | Location                                     |
| -----: | ----: | ----: | -------------------- | -------------------------------------------- |
| 100.0% | 1.35s |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
|  <0.1% | 0.3ms |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
|  <0.1% | 0.2ms |     1 | `find`               | `Symfony\Component\Console\Application`      |
|  <0.1% | 0.1ms |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
|  <0.1% | 8.0µs |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % |  Time | Calls | Callee        | Location                                     |
| -----: | ----: | ----: | ------------- | -------------------------------------------- |
| 100.0% | 1.35s |     1 | `run`         | `Symfony\Component\Console\Command\Command`  |
|  <0.1% | 4.0µs |     1 | `getIterator` | `Symfony\Component\Console\Helper\HelperSet` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % |   Time | Calls | Callee                       | Location                                    |
| ----: | -----: | ----: | ---------------------------- | ------------------------------------------- |
| 96.8% |  1.31s |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  3.1% | 42.4ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |  0.3ms |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% | 33.0µs |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% |  8.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % |   Time | Calls | Callee      | Location                                   |
| -----: | -----: | ----: | ----------- | ------------------------------------------ |
| 100.0% |  1.31s |     1 | `dump`      | `Composer\Autoload\AutoloadGenerator`      |
|  <0.1% |  0.1ms |     2 | `write`     | `Composer\IO\ConsoleIO`                    |
|  <0.1% |  0.1ms |     1 | `dispatch`  | `Composer\EventDispatcher\EventDispatcher` |
|  <0.1% |  0.1ms |     9 | `getOption` | `Symfony\Component\Console\Input\Input`    |
|  <0.1% | 39.0µs |     1 | `loadClass` | `Composer\Autoload\ClassLoader`            |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % |   Time | Calls | Callee                      | Location                                       |
| ----: | -----: | ----: | --------------------------- | ---------------------------------------------- |
| 92.4% |  1.21s |     3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  7.2% | 93.7ms |   618 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |  1.4ms |     1 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
| <0.1% |  0.6ms |     6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
| <0.1% |  0.3ms |   618 | `var_export`                | `<unknown>`                                    |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % |   Time | Calls | Callee           | Location                                       |
| ----: | -----: | ----: | ---------------- | ---------------------------------------------- |
| 93.4% |  1.13s |   654 | `findClasses`    | `Composer\ClassMapGenerator\PhpFileParser`     |
|  3.9% | 46.8ms |   654 | `next`           | `FilterIterator`                               |
|  1.2% | 13.9ms |   654 | `normalizePath`  | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |  2.4ms |   654 | `isAbsolutePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |  2.0ms |   657 | `realpath`       | `<unknown>`                                    |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % |   Time | Calls | Callee                 | Location                                    |
| ----: | -----: | ----: | ---------------------- | ------------------------------------------- |
| 94.8% |  1.07s |   654 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  2.6% | 29.3ms |   654 | `php_strip_whitespace` | `<unknown>`                                 |
|  1.1% | 12.2ms |   654 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  0.5% |  5.8ms |   654 | `matchAll`             | `Composer\Pcre\Preg`                        |
| <0.1% |  0.5ms |   613 | `str_replace`          | `<unknown>`                                 |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Callee        | Location                                    |
| ----: | ------: | ------: | ------------- | ------------------------------------------- |
| 83.2% | 892.1ms | 107,437 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.8% |  18.8ms |  23,541 | `skipString`  | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.8% |   8.8ms |  25,610 | `substr`      | `<unknown>`                                 |
|  0.3% |   3.3ms |     599 | `isMatch`     | `Composer\Pcre\Preg`                        |
|  0.2% |   1.7ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % |    Time |   Calls | Callee                | Location             |
| ----: | ------: | ------: | --------------------- | -------------------- |
| 86.4% | 771.2ms | 107,467 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Callee              | Location             |
| ----: | ------: | ------: | ------------------- | -------------------- |
| 84.0% | 667.2ms | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Callee                  | Location             |
| ----: | ------: | ------: | ----------------------- | -------------------- |
| 61.5% | 410.0ms | 110,607 | `match`                 | `Composer\Pcre\Preg` |
|  6.1% |  41.0ms | 110,607 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % |    Time |   Calls | Callee               | Location             |
| ----: | ------: | ------: | -------------------- | -------------------- |
| 38.4% | 163.6ms | 114,742 | `pregMatch`          | `Composer\Pcre\Preg` |
|  9.6% |  40.7ms | 114,742 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|     % |   Time |   Calls | Callee       | Location    |
| ----: | -----: | ------: | ------------ | ----------- |
| 31.1% | 50.9ms | 114,742 | `preg_match` | `<unknown>` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|     % |   Time | Calls | Callee             | Location                   |
| ----: | -----: | ----: | ------------------ | -------------------------- |
| 67.4% | 63.2ms |   617 | `findShortestPath` | `Composer\Util\Filesystem` |
| 24.0% | 22.5ms | 1,235 | `normalizePath`    | `Composer\Util\Filesystem` |
|  3.2% |  3.0ms | 1,235 | `isAbsolutePath`   | `Composer\Util\Filesystem` |
|  0.5% |  0.5ms | 1,236 | `strpos`           | `<unknown>`                |
|  0.3% |  0.3ms |   618 | `var_export`       | `<unknown>`                |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|     % |   Time | Calls | Callee           | Location                   |
| ----: | -----: | ----: | ---------------- | -------------------------- |
| 35.6% | 22.5ms | 1,234 | `normalizePath`  | `Composer\Util\Filesystem` |
| 26.4% | 16.7ms | 3,475 | `isMatch`        | `Composer\Pcre\Preg`       |
|  2.7% |  1.7ms | 4,709 | `dirname`        | `<unknown>`                |
|  2.6% |  1.7ms | 1,234 | `isAbsolutePath` | `Composer\Util\Filesystem` |
|  2.5% |  1.6ms | 4,709 | `strpos`         | `<unknown>`                |

###### `next` (`FilterIterator`)

|     % |   Time | Calls | Callee    | Location                                                       |
| ----: | -----: | ----: | --------- | -------------------------------------------------------------- |
| 84.4% | 39.5ms | 2,179 | `next`    | `FilterIterator`                                               |
| 10.8% |  5.1ms |   831 | `accept`  | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`     |
|  8.5% |  4.0ms |   685 | `accept`  | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`     |
|  7.8% |  3.6ms |   651 | `accept`  | `Symfony\Component\Finder\Iterator\PathFilterIterator`         |
|  7.8% |  3.6ms |   685 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `normalizePath` (`Composer\Util\Filesystem`)

|     % |   Time | Calls | Callee                | Location             |
| ----: | -----: | ----: | --------------------- | -------------------- |
| 40.1% | 18.2ms | 2,485 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |
| 13.8% |  6.3ms | 2,485 | `replaceCallback`     | `Composer\Pcre\Preg` |
|  3.9% |  1.8ms | 4,970 | `strpos`              | `<unknown>`          |
|  2.3% |  1.0ms | 2,485 | `explode`             | `<unknown>`          |
|  2.2% |  1.0ms | 2,485 | `implode`             | `<unknown>`          |

###### `rewind` (`FilterIterator`)

|     % |  Time | Calls | Callee        | Location                                                           |
| ----: | ----: | ----: | ------------- | ------------------------------------------------------------------ |
| 38.8% | 0.9ms |   152 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 14.4% | 0.3ms |    12 | `rewind`      | `FilterIterator`                                                   |
| 10.9% | 0.3ms |   152 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  2.7% | 0.1ms |     3 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  2.6% | 0.1ms |   152 | `rewind`      | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `getChildren` (`RecursiveDirectoryIterator`)

|     % |  Time | Calls | Callee        | Location                                                       |
| ----: | ----: | ----: | ------------- | -------------------------------------------------------------- |
| 88.1% | 1.8ms |   149 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `preg_replace_callback` (`<unknown>`)

|    % |  Time | Calls | Callee                                 | Location              |
| ---: | ----: | ----: | -------------------------------------- | --------------------- |
| 7.8% | 0.1ms |     3 | `{closure:Composer\Config::process()}` | `Composer\Config:531` |

###### `load::Constraints/Constraint.php` (`<unknown>`)

|     % |  Time | Calls | Callee   | Location                     |
| ----: | ----: | ----: | -------- | ---------------------------- |
| 77.1% | 0.4ms |     9 | `handle` | `Composer\Util\ErrorHandler` |

## CPU

### Hottest functions

#### Self CPU time

Functions with the most CPU time spent within the function body, excluding callees.

|     % | CPU time | Function                | Location                                       |
| ----: | -------: | ----------------------- | ---------------------------------------------- |
| 14.4% |  197.9ms | `match`                 | `Composer\Pcre\Preg`                           |
| 13.9% |  191.9ms | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
|  9.2% |  126.2ms | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  8.8% |  121.3ms | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  8.2% |  112.7ms | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  8.0% |  110.7ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  5.5% |   75.5ms | `preg_match`            | `<unknown>`                                    |
|  4.9% |   67.7ms | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  4.8% |   66.8ms | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  2.2% |   29.6ms | `php_strip_whitespace`  | `<unknown>`                                    |
|  1.7% |   23.1ms | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  1.3% |   17.7ms | `substr`                | `<unknown>`                                    |
|  0.9% |   13.0ms | `next`                  | `FilterIterator`                               |
|  0.8% |   11.6ms | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  0.8% |   11.4ms | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  0.8% |   10.6ms | `preg_match_all`        | `<unknown>`                                    |
|  0.7% |   10.0ms | `strpos`                | `<unknown>`                                    |
|  0.5% |    6.4ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.5% |    6.3ms | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.4% |    5.1ms | `replaceCallback`       | `Composer\Pcre\Preg`                           |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|     % | CPU time | Function                | Location                                       |
| ----: | -------: | ----------------------- | ---------------------------------------------- |
| 14.4% |  197.9ms | `match`                 | `Composer\Pcre\Preg`                           |
| 13.9% |  191.9ms | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
|  9.2% |  126.2ms | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  8.8% |  121.3ms | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  8.2% |  112.7ms | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  8.0% |  110.7ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  4.9% |   67.7ms | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  4.8% |   66.8ms | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  1.7% |   23.1ms | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  0.8% |   11.6ms | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  0.8% |   11.4ms | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  0.5% |    6.4ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.5% |    6.3ms | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.4% |    5.1ms | `replaceCallback`       | `Composer\Pcre\Preg`                           |
|  0.4% |    4.8ms | `isMatch`               | `Composer\Pcre\Preg`                           |
|  0.3% |    3.7ms | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |    3.6ms | `matchAll`              | `Composer\Pcre\Preg`                           |
|  0.2% |    3.2ms | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% |    3.1ms | `isAbsolutePath`        | `Composer\Util\Filesystem`                     |
|  0.2% |    2.8ms | `expandRefs`            | `JsonSchema\SchemaStorage`                     |

###### Standard library

|    % | CPU time | Function                | Location                     |
| ---: | -------: | ----------------------- | ---------------------------- |
| 5.5% |   75.5ms | `preg_match`            | `<unknown>`                  |
| 2.2% |   29.6ms | `php_strip_whitespace`  | `<unknown>`                  |
| 1.3% |   17.7ms | `substr`                | `<unknown>`                  |
| 0.9% |   13.0ms | `next`                  | `FilterIterator`             |
| 0.8% |   10.6ms | `preg_match_all`        | `<unknown>`                  |
| 0.7% |   10.0ms | `strpos`                | `<unknown>`                  |
| 0.3% |    4.7ms | `strtr`                 | `<unknown>`                  |
| 0.2% |    3.2ms | `isDir`                 | `SplFileInfo`                |
| 0.2% |    3.0ms | `current`               | `IteratorIterator`           |
| 0.2% |    2.8ms | `dirname`               | `<unknown>`                  |
| 0.2% |    2.3ms | `explode`               | `<unknown>`                  |
| 0.2% |    2.3ms | `preg_replace_callback` | `<unknown>`                  |
| 0.2% |    2.3ms | `realpath`              | `<unknown>`                  |
| 0.2% |    2.2ms | `implode`               | `<unknown>`                  |
| 0.2% |    2.1ms | `valid`                 | `IteratorIterator`           |
| 0.1% |    1.9ms | `is_scalar`             | `<unknown>`                  |
| 0.1% |    1.6ms | `__construct`           | `RecursiveDirectoryIterator` |
| 0.1% |    1.2ms | `key`                   | `IteratorIterator`           |
| 0.1% |    1.2ms | `getFilename`           | `DirectoryIterator`          |
| 0.1% |    1.1ms | `is_object`             | `<unknown>`                  |

###### Compiler

|     % | CPU time | Function                                    | Location    |
| ----: | -------: | ------------------------------------------- | ----------- |
|  0.1% |    1.5ms | `load::Autoload/AutoloadGenerator.php`      | `<unknown>` |
|  0.1% |    1.0ms | `load::Repository/ComposerRepository.php`   | `<unknown>` |
|  0.1% |    0.9ms | `load::Command/ShowCommand.php`             | `<unknown>` |
|  0.1% |    0.8ms | `load::console/Application.php`             | `<unknown>` |
| <0.1% |    0.7ms | `load::EventDispatcher/EventDispatcher.php` | `<unknown>` |
| <0.1% |    0.6ms | `load::Command/ConfigCommand.php`           | `<unknown>` |
| <0.1% |    0.6ms | `load::Http/CurlDownloader.php`             | `<unknown>` |
| <0.1% |    0.6ms | `load::process/Process.php`                 | `<unknown>` |
| <0.1% |    0.6ms | `load::Util/Filesystem.php`                 | `<unknown>` |
| <0.1% |    0.6ms | `load::Composer/Factory.php`                | `<unknown>` |
| <0.1% |    0.5ms | `load::Command/DiagnoseCommand.php`         | `<unknown>` |
| <0.1% |    0.5ms | `load::composer/autoload_classmap.php`      | `<unknown>` |
| <0.1% |    0.5ms | `load::Console/Application.php`             | `<unknown>` |
| <0.1% |    0.5ms | `load::Loader/ValidatingArrayLoader.php`    | `<unknown>` |
| <0.1% |    0.5ms | `load::src/VersionParser.php`               | `<unknown>` |
| <0.1% |    0.4ms | `load::Plugin/PluginManager.php`            | `<unknown>` |
| <0.1% |    0.4ms | `load::Command/RequireCommand.php`          | `<unknown>` |
| <0.1% |    0.4ms | `load::Repository/PlatformRepository.php`   | `<unknown>` |
| <0.1% |    0.4ms | `load::src/XdebugHandler.php`               | `<unknown>` |
| <0.1% |    0.4ms | `load::Downloader/FileDownloader.php`       | `<unknown>` |

#### Total CPU time

Functions with the most CPU time spent within the function and its callees, counting recursive calls once.

|      % | CPU time | Function              | Location                                       |
| -----: | -------: | --------------------- | ---------------------------------------------- |
| 100.0% |    1.38s | `main()`              | `<unknown>`                                    |
|  99.6% |    1.37s | `run`                 | `Composer\Console\Application`                 |
|  99.6% |    1.37s | `run`                 | `Symfony\Component\Console\Application`        |
|  99.6% |    1.37s | `doRun`               | `Composer\Console\Application`                 |
|  98.0% |    1.35s | `doRun`               | `Symfony\Component\Console\Application`        |
|  98.0% |    1.35s | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  98.0% |    1.35s | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  95.0% |    1.31s | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  95.0% |    1.31s | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  87.8% |    1.21s | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  82.1% |    1.13s | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  77.8% |    1.07s | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  66.5% |  916.4ms | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  59.5% |  819.5ms | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  50.3% |  693.3ms | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  32.8% |  451.3ms | `match`               | `Composer\Pcre\Preg`                           |
|  13.5% |  186.5ms | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   6.8% |   93.9ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   5.5% |   75.5ms | `preg_match`          | `<unknown>`                                    |
|   4.9% |   67.7ms | `checkOffsetCapture`  | `Composer\Pcre\Preg`                           |

##### Categories

Categories accounting for at least 1.0% of self time.

###### Ours

|      % | CPU time | Function                | Location                                       |
| -----: | -------: | ----------------------- | ---------------------------------------------- |
| 100.0% |    1.38s | `main()`                | `<unknown>`                                    |
|  99.6% |    1.37s | `run`                   | `Composer\Console\Application`                 |
|  99.6% |    1.37s | `run`                   | `Symfony\Component\Console\Application`        |
|  99.6% |    1.37s | `doRun`                 | `Composer\Console\Application`                 |
|  98.0% |    1.35s | `doRun`                 | `Symfony\Component\Console\Application`        |
|  98.0% |    1.35s | `doRunCommand`          | `Symfony\Component\Console\Application`        |
|  98.0% |    1.35s | `run`                   | `Symfony\Component\Console\Command\Command`    |
|  95.0% |    1.31s | `execute`               | `Composer\Command\DumpAutoloadCommand`         |
|  95.0% |    1.31s | `dump`                  | `Composer\Autoload\AutoloadGenerator`          |
|  87.8% |    1.21s | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  82.1% |    1.13s | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  77.8% |    1.07s | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  66.5% |  916.4ms | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  59.5% |  819.5ms | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  50.3% |  693.3ms | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
|  32.8% |  451.3ms | `match`                 | `Composer\Pcre\Preg`                           |
|  13.5% |  186.5ms | `pregMatch`             | `Composer\Pcre\Preg`                           |
|   6.8% |   93.9ms | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`          |
|   4.9% |   67.7ms | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|   4.8% |   66.8ms | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |

###### Standard library

|    % | CPU time | Function                | Location                     |
| ---: | -------: | ----------------------- | ---------------------------- |
| 5.5% |   75.5ms | `preg_match`            | `<unknown>`                  |
| 3.4% |   47.0ms | `next`                  | `FilterIterator`             |
| 2.2% |   29.6ms | `php_strip_whitespace`  | `<unknown>`                  |
| 1.3% |   17.7ms | `substr`                | `<unknown>`                  |
| 0.8% |   10.6ms | `preg_match_all`        | `<unknown>`                  |
| 0.7% |   10.0ms | `strpos`                | `<unknown>`                  |
| 0.3% |    4.7ms | `strtr`                 | `<unknown>`                  |
| 0.2% |    3.2ms | `isDir`                 | `SplFileInfo`                |
| 0.2% |    3.0ms | `current`               | `IteratorIterator`           |
| 0.2% |    2.8ms | `dirname`               | `<unknown>`                  |
| 0.2% |    2.5ms | `preg_replace_callback` | `<unknown>`                  |
| 0.2% |    2.4ms | `rewind`                | `FilterIterator`             |
| 0.2% |    2.3ms | `explode`               | `<unknown>`                  |
| 0.2% |    2.3ms | `realpath`              | `<unknown>`                  |
| 0.2% |    2.2ms | `implode`               | `<unknown>`                  |
| 0.2% |    2.1ms | `valid`                 | `IteratorIterator`           |
| 0.2% |    2.1ms | `getChildren`           | `RecursiveDirectoryIterator` |
| 0.1% |    1.9ms | `is_scalar`             | `<unknown>`                  |
| 0.1% |    1.6ms | `__construct`           | `RecursiveDirectoryIterator` |
| 0.1% |    1.2ms | `key`                   | `IteratorIterator`           |

###### Compiler

|     % | CPU time | Function                                    | Location    |
| ----: | -------: | ------------------------------------------- | ----------- |
|  0.1% |    1.5ms | `load::Autoload/AutoloadGenerator.php`      | `<unknown>` |
|  0.1% |    1.0ms | `load::Repository/ComposerRepository.php`   | `<unknown>` |
|  0.1% |    0.9ms | `load::Command/ShowCommand.php`             | `<unknown>` |
|  0.1% |    0.8ms | `load::console/Application.php`             | `<unknown>` |
| <0.1% |    0.7ms | `load::EventDispatcher/EventDispatcher.php` | `<unknown>` |
| <0.1% |    0.6ms | `load::Command/ConfigCommand.php`           | `<unknown>` |
| <0.1% |    0.6ms | `load::Http/CurlDownloader.php`             | `<unknown>` |
| <0.1% |    0.6ms | `load::process/Process.php`                 | `<unknown>` |
| <0.1% |    0.6ms | `load::Util/Filesystem.php`                 | `<unknown>` |
| <0.1% |    0.6ms | `load::Composer/Factory.php`                | `<unknown>` |
| <0.1% |    0.5ms | `load::Command/DiagnoseCommand.php`         | `<unknown>` |
| <0.1% |    0.5ms | `load::composer/autoload_classmap.php`      | `<unknown>` |
| <0.1% |    0.5ms | `load::Console/Application.php`             | `<unknown>` |
| <0.1% |    0.5ms | `load::Constraints/Constraint.php`          | `<unknown>` |
| <0.1% |    0.5ms | `load::Loader/ValidatingArrayLoader.php`    | `<unknown>` |
| <0.1% |    0.5ms | `load::src/VersionParser.php`               | `<unknown>` |
| <0.1% |    0.4ms | `load::Plugin/PluginManager.php`            | `<unknown>` |
| <0.1% |    0.4ms | `load::Command/RequireCommand.php`          | `<unknown>` |
| <0.1% |    0.4ms | `load::Repository/PlatformRepository.php`   | `<unknown>` |
| <0.1% |    0.4ms | `load::src/XdebugHandler.php`               | `<unknown>` |

##### Callers

Callers with the largest contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `run` (`Composer\Console\Application`)

|      % | CPU time | Calls | Caller   | Location    |
| -----: | -------: | ----: | -------- | ----------- |
| 100.0% |    1.37s |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Caller | Location                       |
| -----: | -------: | ----: | ------ | ------------------------------ |
| 100.0% |    1.37s |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % | CPU time | Calls | Caller | Location                                |
| -----: | -------: | ----: | ------ | --------------------------------------- |
| 100.0% |    1.37s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Caller  | Location                       |
| -----: | -------: | ----: | ------- | ------------------------------ |
| 100.0% |    1.35s |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Caller  | Location                                |
| -----: | -------: | ----: | ------- | --------------------------------------- |
| 100.0% |    1.35s |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | CPU time | Calls | Caller         | Location                                |
| -----: | -------: | ----: | -------------- | --------------------------------------- |
| 100.0% |    1.35s |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | CPU time | Calls | Caller | Location                                    |
| -----: | -------: | ----: | ------ | ------------------------------------------- |
| 100.0% |    1.31s |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | CPU time | Calls | Caller    | Location                               |
| -----: | -------: | ----: | --------- | -------------------------------------- |
| 100.0% |    1.31s |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | CPU time | Calls | Caller | Location                              |
| -----: | -------: | ----: | ------ | ------------------------------------- |
| 100.0% |    1.21s |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | CPU time | Calls | Caller      | Location                                       |
| -----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |    1.13s |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | CPU time | Calls | Caller        | Location                                   |
| -----: | -------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |    1.07s |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | CPU time |   Calls | Caller        | Location                                    |
| ----: | -------: | ------: | ------------- | ------------------------------------------- |
| 99.9% |  915.7ms | 107,437 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |    0.7ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Caller            | Location                                       |
| ----: | -------: | ------: | ----------------- | ---------------------------------------------- |
| 97.0% |  795.1ms | 107,467 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  2.3% |   18.8ms |   2,485 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  0.7% |    5.6ms |     654 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| <0.1% |   42.0µs |       1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | CPU time |   Calls | Caller                | Location             |
| -----: | -------: | ------: | --------------------- | -------------------- |
| 100.0% |  693.3ms | 110,607 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Caller              | Location             |
| ----: | -------: | ------: | ------------------- | -------------------- |
| 96.3% |  434.6ms | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.7% |   16.7ms |   4,135 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | CPU time |   Calls | Caller  | Location             |
| -----: | -------: | ------: | ------- | -------------------- |
| 100.0% |  186.5ms | 114,742 | `match` | `Composer\Pcre\Preg` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|      % | CPU time | Calls | Caller | Location                              |
| -----: | -------: | ----: | ------ | ------------------------------------- |
| 100.0% |   93.9ms |   618 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `preg_match` (`<unknown>`)

|     % | CPU time |   Calls | Caller         | Location                                                       |
| ----: | -------: | ------: | -------------- | -------------------------------------------------------------- |
| 97.8% |   73.8ms | 114,742 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
|  1.7% |    1.3ms |   1,342 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  0.1% |    0.1ms |      48 | `validateName` | `Symfony\Component\Console\Command\Command`                    |
|  0.1% |    0.1ms |       4 | `normalize`    | `Composer\Semver\VersionParser`                                |
|  0.1% |    0.1ms |      40 | `parse`        | `JsonSchema\Uri\UriResolver`                                   |

###### `checkOffsetCapture` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Caller     | Location             |
| ----: | -------: | ------: | ---------- | -------------------- |
| 98.7% |   66.8ms | 114,742 | `match`    | `Composer\Pcre\Preg` |
|  1.3% |    0.9ms |   1,308 | `matchAll` | `Composer\Pcre\Preg` |

###### `enforceNonNullMatches` (`Composer\Pcre\Preg`)

|      % | CPU time |   Calls | Caller              | Location             |
| -----: | -------: | ------: | ------------------- | -------------------- |
| 100.0% |   66.8ms | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `next` (`FilterIterator`)

|      % | CPU time | Calls | Caller      | Location                                       |
| -----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |   47.0ms |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  84.4% |   39.6ms | 2,179 | `next`      | `FilterIterator`                               |

###### `php_strip_whitespace` (`<unknown>`)

|      % | CPU time | Calls | Caller        | Location                                   |
| -----: | -------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |   29.6ms |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `substr` (`<unknown>`)

|     % | CPU time |  Calls | Caller                  | Location                                       |
| ----: | -------: | -----: | ----------------------- | ---------------------------------------------- |
| 79.9% |   14.1ms | 25,610 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  6.3% |    1.1ms |  1,868 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  4.2% |    0.8ms |  1,234 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  2.3% |    0.4ms |    654 | `isAbsolutePath`        | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.2% |    0.4ms |    668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |

###### `preg_match_all` (`<unknown>`)

|     % | CPU time | Calls | Caller                  | Location                                              |
| ----: | -------: | ----: | ----------------------- | ----------------------------------------------------- |
| 98.0% |   10.4ms | 1,308 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  1.2% |    0.1ms |    52 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.8% |    0.1ms |   100 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `strpos` (`<unknown>`)

|     % | CPU time | Calls | Caller             | Location                                       |
| ----: | -------: | ----: | ------------------ | ---------------------------------------------- |
| 29.4% |    2.9ms | 4,970 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| 27.6% |    2.8ms | 4,709 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 18.4% |    1.8ms | 3,100 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
|  8.4% |    0.8ms | 1,308 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  8.2% |    0.8ms | 1,308 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `strtr` (`<unknown>`)

|     % | CPU time | Calls | Caller                  | Location                                       |
| ----: | -------: | ----: | ----------------------- | ---------------------------------------------- |
| 41.2% |    1.9ms | 3,475 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
| 30.9% |    1.5ms | 2,485 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  9.5% |    0.4ms |   619 | `addClass`              | `Composer\ClassMapGenerator\ClassMap`          |
|  9.0% |    0.4ms |   654 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  3.8% |    0.2ms |   227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |

###### `isDir` (`SplFileInfo`)

|      % | CPU time | Calls | Caller   | Location                                                   |
| -----: | -------: | ----: | -------- | ---------------------------------------------------------- |
| 100.0% |    3.2ms |   837 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

###### `current` (`IteratorIterator`)

|     % | CPU time | Calls | Caller      | Location                                                   |
| ----: | -------: | ----: | ----------- | ---------------------------------------------------------- |
| 39.9% |    1.2ms | 2,167 | `next`      | `FilterIterator`                                           |
| 18.1% |    0.5ms |   837 | `accept`    | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |
| 15.2% |    0.4ms |   688 | `accept`    | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |
| 13.4% |    0.4ms |   654 | `accept`    | `Symfony\Component\Finder\Iterator\PathFilterIterator`     |
| 13.1% |    0.4ms |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator`             |

###### `dirname` (`<unknown>`)

|     % | CPU time | Calls | Caller                      | Location                                       |
| ----: | -------: | ----: | --------------------------- | ---------------------------------------------- |
| 99.2% |    2.8ms | 4,709 | `findShortestPath`          | `Composer\Util\Filesystem`                     |
|  0.5% |   14.0µs |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                   |
|  0.1% |    4.0µs |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |    2.0µs |     1 | `findShortestPathCode`      | `Composer\Util\Filesystem`                     |
| <0.1% |    1.0µs |     1 | `getLoader`                 | `ComposerAutoloaderInitComposerPhar1718050272` |

###### `preg_replace_callback` (`<unknown>`)

|     % | CPU time | Calls | Caller                | Location                            |
| ----: | -------: | ----: | --------------------- | ----------------------------------- |
| 98.6% |    2.4ms | 3,191 | `replaceCallback`     | `Composer\Pcre\Preg`                |
|  1.4% |   35.0µs |     7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `rewind` (`FilterIterator`)

|     % | CPU time | Calls | Caller      | Location                                       |
| ----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 83.7% |    2.0ms |   146 | `next`      | `FilterIterator`                               |
| 16.3% |    0.4ms |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 14.2% |    0.3ms |    12 | `rewind`    | `FilterIterator`                               |

###### `explode` (`<unknown>`)

|     % | CPU time | Calls | Caller                | Location                                          |
| ----: | -------: | ----: | --------------------- | ------------------------------------------------- |
| 70.7% |    1.7ms | 2,485 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 22.1% |    0.5ms |   654 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  5.2% |    0.1ms |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.8% |   18.0µs |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |
|  0.7% |   17.0µs |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |

###### `realpath` (`<unknown>`)

|     % | CPU time | Calls | Caller           | Location                                       |
| ----: | -------: | ----: | ---------------- | ---------------------------------------------- |
| 98.6% |    2.3ms |   657 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.4% |   10.0µs |     6 | `dump`           | `Composer\Autoload\AutoloadGenerator`          |
|  0.3% |    8.0µs |     1 | `translate`      | `JsonSchema\Uri\UriRetriever`                  |
|  0.3% |    6.0µs |     5 | `createComposer` | `Composer\Factory`                             |
|  0.2% |    4.0µs |     4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`          |

###### `implode` (`<unknown>`)

|     % | CPU time | Calls | Caller                    | Location                                       |
| ----: | -------: | ----: | ------------------------- | ---------------------------------------------- |
| 71.9% |    1.6ms | 2,485 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 23.1% |    0.5ms |   654 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.3% |   49.0µs |    89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |
|  1.4% |   31.0µs |    52 | `doWrite`                 | `Composer\IO\ConsoleIO`                        |
|  0.6% |   13.0µs |    19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |

###### `valid` (`IteratorIterator`)

|     % | CPU time | Calls | Caller      | Location                                       |
| ----: | -------: | ----: | ----------- | ---------------------------------------------- |
| 81.7% |    1.7ms | 3,159 | `next`      | `FilterIterator`                               |
| 17.6% |    0.4ms |   657 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.7% |   15.0µs |    18 | `rewind`    | `FilterIterator`                               |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % | CPU time | Calls | Caller        | Location                                                       |
| -----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |    2.1ms |   149 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `is_scalar` (`<unknown>`)

|     % | CPU time | Calls | Caller            | Location                              |
| ----: | -------: | ----: | ----------------- | ------------------------------------- |
| 99.8% |    1.9ms | 3,191 | `replaceCallback` | `Composer\Pcre\Preg`                  |
|  0.1% |    2.0µs |     4 | `replace`         | `Composer\Pcre\Preg`                  |
|  0.1% |    1.0µs |     1 | `createObject`    | `Composer\Package\Loader\ArrayLoader` |

###### `__construct` (`RecursiveDirectoryIterator`)

|      % | CPU time | Calls | Caller        | Location                                                       |
| -----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |    1.6ms |   152 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `load::Autoload/AutoloadGenerator.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    1.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `key` (`IteratorIterator`)

|     % | CPU time | Calls | Caller   | Location         |
| ----: | -------: | ----: | -------- | ---------------- |
| 99.4% |    1.2ms | 2,167 | `next`   | `FilterIterator` |
|  0.6% |    7.0µs |    12 | `rewind` | `FilterIterator` |

###### `load::Repository/ComposerRepository.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    1.0ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/ShowCommand.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.9ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::console/Application.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.8ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::EventDispatcher/EventDispatcher.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/ConfigCommand.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Http/CurlDownloader.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::process/Process.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Filesystem.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Composer/Factory.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/DiagnoseCommand.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::composer/autoload_classmap.php` (`<unknown>`)

|      % | CPU time | Calls | Caller          | Location                              |
| -----: | -------: | ----: | --------------- | ------------------------------------- |
| 100.0% |    0.5ms |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `load::Console/Application.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/Constraint.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/VersionParser.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/PluginManager.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/RequireCommand.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Repository/PlatformRepository.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/XdebugHandler.php` (`<unknown>`)

|      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |    0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### Callees

Callees with the largest contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % | CPU time | Calls | Callee            | Location                                  |
| ----: | -------: | ----: | ----------------- | ----------------------------------------- |
| 99.6% |    1.37s |     1 | `run`             | `Composer\Console\Application`            |
|  0.1% |    2.0ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.1% |    1.2ms |     1 | `includeIfExists` | `<unknown>`                               |
|  0.1% |    0.9ms |     1 | `__construct`     | `Composer\Console\Application`            |
| <0.1% |    0.6ms |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Composer\Console\Application`)

|      % | CPU time | Calls | Callee | Location                                |
| -----: | -------: | ----: | ------ | --------------------------------------- |
| 100.0% |    1.37s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Callee        | Location                                |
| -----: | -------: | ----: | ------------- | --------------------------------------- |
| 100.0% |    1.37s |     1 | `doRun`       | `Composer\Console\Application`          |
|  <0.1% |    0.2ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
|  <0.1% |    0.1ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
|  <0.1% |    0.1ms |     1 | `configureIO` | `Symfony\Component\Console\Application` |
|  <0.1% |    8.0µs |     2 | `putenv`      | `<unknown>`                             |

###### `doRun` (`Composer\Console\Application`)

|     % | CPU time | Calls | Callee        | Location                                |
| ----: | -------: | ----: | ------------- | --------------------------------------- |
| 98.4% |    1.35s |     1 | `doRun`       | `Symfony\Component\Console\Application` |
|  1.3% |   18.3ms |     2 | `find`        | `Symfony\Component\Console\Application` |
|  0.2% |    2.7ms |     9 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
| <0.1% |    0.5ms |     2 | `call`        | `Composer\Util\Silencer`                |
| <0.1% |   30.0µs |     1 | `getInstance` | `Composer\Util\Http\ProxyManager`       |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Callee               | Location                                     |
| -----: | -------: | ----: | -------------------- | -------------------------------------------- |
| 100.0% |    1.35s |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
|  <0.1% |    0.3ms |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
|  <0.1% |    0.2ms |     1 | `find`               | `Symfony\Component\Console\Application`      |
|  <0.1% |    0.1ms |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
|  <0.1% |    9.0µs |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | CPU time | Calls | Callee         | Location                                     |
| -----: | -------: | ----: | -------------- | -------------------------------------------- |
| 100.0% |    1.35s |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |    5.0µs |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|  <0.1% |    1.0µs |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | CPU time | Calls | Callee                       | Location                                    |
| ----: | -------: | ----: | ---------------------------- | ------------------------------------------- |
| 97.0% |    1.31s |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  3.0% |   40.7ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| <0.1% |    0.3ms |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| <0.1% |   34.0µs |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| <0.1% |    9.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | CPU time | Calls | Callee      | Location                                   |
| -----: | -------: | ----: | ----------- | ------------------------------------------ |
| 100.0% |    1.31s |     1 | `dump`      | `Composer\Autoload\AutoloadGenerator`      |
|  <0.1% |    0.1ms |     2 | `write`     | `Composer\IO\ConsoleIO`                    |
|  <0.1% |    0.1ms |     9 | `getOption` | `Symfony\Component\Console\Input\Input`    |
|  <0.1% |    0.1ms |     1 | `dispatch`  | `Composer\EventDispatcher\EventDispatcher` |
|  <0.1% |   40.0µs |     1 | `loadClass` | `Composer\Autoload\ClassLoader`            |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | CPU time | Calls | Callee                      | Location                                       |
| ----: | -------: | ----: | --------------------------- | ---------------------------------------------- |
| 92.4% |    1.21s |     3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  7.2% |   93.9ms |   618 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |    1.4ms |     1 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
| <0.1% |    0.6ms |     6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
| <0.1% |    0.4ms |   618 | `var_export`                | `<unknown>`                                    |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % | CPU time | Calls | Callee           | Location                                       |
| ----: | -------: | ----: | ---------------- | ---------------------------------------------- |
| 93.5% |    1.13s |   654 | `findClasses`    | `Composer\ClassMapGenerator\PhpFileParser`     |
|  3.9% |   47.0ms |   654 | `next`           | `FilterIterator`                               |
|  1.2% |   14.1ms |   654 | `normalizePath`  | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |    2.7ms |   654 | `isAbsolutePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |    2.3ms |   657 | `realpath`       | `<unknown>`                                    |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % | CPU time | Calls | Callee                 | Location                                    |
| ----: | -------: | ----: | ---------------------- | ------------------------------------------- |
| 94.8% |    1.07s |   654 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  2.6% |   29.6ms |   654 | `php_strip_whitespace` | `<unknown>`                                 |
|  1.1% |   12.4ms |   654 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  0.5% |    5.9ms |   654 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.1% |    0.8ms | 1,308 | `count`                | `<unknown>`                                 |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | CPU time |   Calls | Callee        | Location                                    |
| ----: | -------: | ------: | ------------- | ------------------------------------------- |
| 85.4% |  915.7ms | 107,437 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  2.3% |   24.5ms |  23,541 | `skipString`  | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.3% |   14.1ms |  25,610 | `substr`      | `<unknown>`                                 |
|  0.3% |    3.5ms |     599 | `isMatch`     | `Composer\Pcre\Preg`                        |
|  0.2% |    1.7ms |      30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | CPU time |   Calls | Callee                | Location             |
| ----: | -------: | ------: | --------------------- | -------------------- |
| 86.8% |  795.1ms | 107,467 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee              | Location             |
| ----: | -------: | ------: | ------------------- | -------------------- |
| 84.6% |  693.3ms | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee                  | Location             |
| ----: | -------: | ------: | ----------------------- | -------------------- |
| 62.7% |  434.6ms | 110,607 | `match`                 | `Composer\Pcre\Preg` |
|  9.6% |   66.8ms | 110,607 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee               | Location             |
| ----: | -------: | ------: | -------------------- | -------------------- |
| 41.3% |  186.5ms | 114,742 | `pregMatch`          | `Composer\Pcre\Preg` |
| 14.8% |   66.8ms | 114,742 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|     % | CPU time |   Calls | Callee       | Location    |
| ----: | -------: | ------: | ------------ | ----------- |
| 39.6% |   73.8ms | 114,742 | `preg_match` | `<unknown>` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|     % | CPU time | Calls | Callee             | Location                   |
| ----: | -------: | ----: | ------------------ | -------------------------- |
| 67.5% |   63.3ms |   617 | `findShortestPath` | `Composer\Util\Filesystem` |
| 24.2% |   22.8ms | 1,235 | `normalizePath`    | `Composer\Util\Filesystem` |
|  3.5% |    3.3ms | 1,235 | `isAbsolutePath`   | `Composer\Util\Filesystem` |
|  0.8% |    0.8ms | 1,236 | `strpos`           | `<unknown>`                |
|  0.5% |    0.5ms |   618 | `var_export`       | `<unknown>`                |

###### `next` (`FilterIterator`)

|     % | CPU time | Calls | Callee    | Location                                                       |
| ----: | -------: | ----: | --------- | -------------------------------------------------------------- |
| 84.4% |   39.6ms | 2,179 | `next`    | `FilterIterator`                                               |
| 11.2% |    5.3ms |   831 | `accept`  | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`     |
|  9.0% |    4.2ms |   685 | `accept`  | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`     |
|  8.2% |    3.8ms |   685 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  8.1% |    3.8ms |   651 | `accept`  | `Symfony\Component\Finder\Iterator\PathFilterIterator`         |

###### `preg_replace_callback` (`<unknown>`)

|    % | CPU time | Calls | Callee                                 | Location              |
| ---: | -------: | ----: | -------------------------------------- | --------------------- |
| 5.4% |    0.1ms |     3 | `{closure:Composer\Config::process()}` | `Composer\Config:531` |

###### `rewind` (`FilterIterator`)

|     % | CPU time | Calls | Callee    | Location                                                           |
| ----: | -------: | ----: | --------- | ------------------------------------------------------------------ |
| 40.2% |    1.0ms |   152 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| 14.2% |    0.3ms |    12 | `rewind`  | `FilterIterator`                                                   |
| 12.2% |    0.3ms |   152 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  4.5% |    0.1ms |   152 | `valid`   | `DirectoryIterator`                                                |
|  4.4% |    0.1ms |   152 | `key`     | `FilesystemIterator`                                               |

###### `getChildren` (`RecursiveDirectoryIterator`)

|     % | CPU time | Calls | Callee        | Location                                                       |
| ----: | -------: | ----: | ------------- | -------------------------------------------------------------- |
| 88.6% |    1.9ms |   149 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `load::Constraints/Constraint.php` (`<unknown>`)

|     % | CPU time | Calls | Callee   | Location                     |
| ----: | -------: | ----: | -------- | ---------------------------- |
| 77.9% |    0.4ms |     9 | `handle` | `Composer\Util\ErrorHandler` |

## Memory growth

### Hottest functions

#### Self memory growth

Functions with the most memory growth within the function body, excluding callees.

|      % | Memory growth | Function                                                              | Location                                                       |
| -----: | ------------: | --------------------------------------------------------------------- | -------------------------------------------------------------- |
|  24.2% |      22.5 MiB | `preg_match`                                                          | `<unknown>`                                                    |
| -19.9% |     -18.5 MiB | `matchStrictGroups`                                                   | `Composer\Pcre\Preg`                                           |
|  -8.4% |     -7.83 MiB | `scanPaths`                                                           | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   7.2% |      6.67 MiB | `current`                                                             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  -3.6% |     -3.37 MiB | `isMatchStrictGroups`                                                 | `Composer\Pcre\Preg`                                           |
|  -3.1% |     -2.89 MiB | `findClasses`                                                         | `Composer\ClassMapGenerator\PhpFileParser`                     |
|   3.1% |      2.86 MiB | `php_strip_whitespace`                                                | `<unknown>`                                                    |
|  -3.0% |     -2.75 MiB | `next`                                                                | `FilterIterator`                                               |
|  -1.6% |     -1.44 MiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`                            |
|   1.5% |      1.42 MiB | `preg_match_all`                                                      | `<unknown>`                                                    |
|   1.5% |       1.4 MiB | `explode`                                                             | `<unknown>`                                                    |
|   1.5% |      1.36 MiB | `substr`                                                              | `<unknown>`                                                    |
|  -1.3% |     -1.23 MiB | `findShortestPath`                                                    | `Composer\Util\Filesystem`                                     |
|   1.3% |      1.17 MiB | `getChildren`                                                         | `RecursiveDirectoryIterator`                                   |
|  -1.0% |      -989 KiB | `getPathCode`                                                         | `Composer\Autoload\AutoloadGenerator`                          |
|  -0.5% |      -473 KiB | `dump`                                                                | `Composer\Autoload\AutoloadGenerator`                          |
|   0.5% |       457 KiB | `load::Http/CurlDownloader.php`                                       | `<unknown>`                                                    |
|  -0.4% |      -354 KiB | `clean`                                                               | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|   0.3% |       328 KiB | `dirname`                                                             | `<unknown>`                                                    |
|   0.3% |       302 KiB | `load::console/Application.php`                                       | `<unknown>`                                                    |

##### Categories

Categories accounting for at least 1.0% of self memory growth.

###### Ours

|      % | Memory growth | Function                                                              | Location                                                       |
| -----: | ------------: | --------------------------------------------------------------------- | -------------------------------------------------------------- |
| -19.9% |     -18.5 MiB | `matchStrictGroups`                                                   | `Composer\Pcre\Preg`                                           |
|  -8.4% |     -7.83 MiB | `scanPaths`                                                           | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   7.2% |      6.67 MiB | `current`                                                             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  -3.6% |     -3.37 MiB | `isMatchStrictGroups`                                                 | `Composer\Pcre\Preg`                                           |
|  -3.1% |     -2.89 MiB | `findClasses`                                                         | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  -1.6% |     -1.44 MiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`                            |
|  -1.3% |     -1.23 MiB | `findShortestPath`                                                    | `Composer\Util\Filesystem`                                     |
|  -1.0% |      -989 KiB | `getPathCode`                                                         | `Composer\Autoload\AutoloadGenerator`                          |
|  -0.5% |      -473 KiB | `dump`                                                                | `Composer\Autoload\AutoloadGenerator`                          |
|  -0.4% |      -354 KiB | `clean`                                                               | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  -0.2% |      -233 KiB | `getStaticFile`                                                       | `Composer\Autoload\AutoloadGenerator`                          |
|  -0.2% |      -219 KiB | `caFileUsable`                                                        | `Composer\CaBundle\CaBundle`                                   |
|  -0.2% |      -180 KiB | `execute`                                                             | `Composer\Command\DumpAutoloadCommand`                         |
|  -0.2% |      -173 KiB | `{closure:ComposerAutoloaderInitComposerPhar1718050272::getLoader()}` | `ComposerAutoloaderInitComposerPhar1718050272:35`              |
|  -0.1% |      -142 KiB | `run`                                                                 | `Symfony\Component\Console\Command\Command`                    |
|  -0.1% |      -136 KiB | `format`                                                              | `Symfony\Component\Console\Formatter\OutputFormatter`          |
|   0.1% |       117 KiB | `isMatch`                                                             | `Composer\Pcre\Preg`                                           |
|   0.1% |       104 KiB | `replaceCallback`                                                     | `Composer\Pcre\Preg`                                           |
|   0.1% |      66.9 KiB | `check`                                                               | `JsonSchema\Constraints\UndefinedConstraint`                   |
|   0.1% |        62 KiB | `createInstanceFor`                                                   | `JsonSchema\Constraints\Factory`                               |

###### Standard library

|     % | Memory growth | Function               | Location                     |
| ----: | ------------: | ---------------------- | ---------------------------- |
| 24.2% |      22.5 MiB | `preg_match`           | `<unknown>`                  |
|  3.1% |      2.86 MiB | `php_strip_whitespace` | `<unknown>`                  |
| -3.0% |     -2.75 MiB | `next`                 | `FilterIterator`             |
|  1.5% |      1.42 MiB | `preg_match_all`       | `<unknown>`                  |
|  1.5% |       1.4 MiB | `explode`              | `<unknown>`                  |
|  1.5% |      1.36 MiB | `substr`               | `<unknown>`                  |
|  1.3% |      1.17 MiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  0.3% |       328 KiB | `dirname`              | `<unknown>`                  |
|  0.3% |       282 KiB | `file_get_contents`    | `<unknown>`                  |
|  0.3% |       254 KiB | `implode`              | `<unknown>`                  |
|  0.3% |       243 KiB | `json_decode`          | `<unknown>`                  |
|  0.2% |       188 KiB | `var_export`           | `<unknown>`                  |
| -0.2% |      -171 KiB | `fclose`               | `<unknown>`                  |
|  0.2% |       151 KiB | `key`                  | `FilesystemIterator`         |
|  0.1% |       133 KiB | `sprintf`              | `<unknown>`                  |
|  0.1% |       130 KiB | `fread`                | `<unknown>`                  |
|  0.1% |       104 KiB | `strtr`                | `<unknown>`                  |
|  0.1% |      87.4 KiB | `preg_replace`         | `<unknown>`                  |
|  0.1% |      85.9 KiB | `ltrim`                | `<unknown>`                  |
|  0.1% |      74.9 KiB | `getFilename`          | `DirectoryIterator`          |

###### Compiler

|    % | Memory growth | Function                                    | Location    |
| ---: | ------------: | ------------------------------------------- | ----------- |
| 0.5% |       457 KiB | `load::Http/CurlDownloader.php`             | `<unknown>` |
| 0.3% |       302 KiB | `load::console/Application.php`             | `<unknown>` |
| 0.3% |       276 KiB | `load::Repository/ComposerRepository.php`   | `<unknown>` |
| 0.3% |       269 KiB | `load::Command/ShowCommand.php`             | `<unknown>` |
| 0.3% |       261 KiB | `load::Command/CreateProjectCommand.php`    | `<unknown>` |
| 0.2% |       235 KiB | `load::process/Process.php`                 | `<unknown>` |
| 0.2% |       205 KiB | `load::composer/autoload_classmap.php`      | `<unknown>` |
| 0.2% |       196 KiB | `load::Command/ConfigCommand.php`           | `<unknown>` |
| 0.2% |       185 KiB | `load::Autoload/AutoloadGenerator.php`      | `<unknown>` |
| 0.2% |       162 KiB | `load::Util/RemoteFilesystem.php`           | `<unknown>` |
| 0.2% |       147 KiB | `load::Console/Application.php`             | `<unknown>` |
| 0.2% |       144 KiB | `load::Command/DiagnoseCommand.php`         | `<unknown>` |
| 0.1% |       136 KiB | `load::Composer/Factory.php`                | `<unknown>` |
| 0.1% |       133 KiB | `load::Repository/PlatformRepository.php`   | `<unknown>` |
| 0.1% |       128 KiB | `load::Package/Package.php`                 | `<unknown>` |
| 0.1% |       121 KiB | `load::Util/Filesystem.php`                 | `<unknown>` |
| 0.1% |       119 KiB | `load::EventDispatcher/EventDispatcher.php` | `<unknown>` |
| 0.1% |       119 KiB | `load::Loader/ValidatingArrayLoader.php`    | `<unknown>` |
| 0.1% |       119 KiB | `load::Util/Platform.php`                   | `<unknown>` |
| 0.1% |       118 KiB | `load::Plugin/PluginManager.php`            | `<unknown>` |

#### Total memory growth

Functions with the most memory growth within the function and its callees, counting recursive calls once.

|     % | Memory growth | Function                                                              | Location                                                       |
| ----: | ------------: | --------------------------------------------------------------------- | -------------------------------------------------------------- |
| 24.2% |      22.5 MiB | `preg_match`                                                          | `<unknown>`                                                    |
| 24.1% |      22.5 MiB | `match`                                                               | `Composer\Pcre\Preg`                                           |
| 24.1% |      22.5 MiB | `pregMatch`                                                           | `Composer\Pcre\Preg`                                           |
| 10.8% |      10.1 MiB | `main()`                                                              | `<unknown>`                                                    |
|  9.8% |      9.11 MiB | `run`                                                                 | `Symfony\Component\Console\Application`                        |
|  9.8% |      9.11 MiB | `run`                                                                 | `Composer\Console\Application`                                 |
|  9.8% |      9.09 MiB | `doRun`                                                               | `Composer\Console\Application`                                 |
|  8.6% |      8.02 MiB | `loadClass`                                                           | `Composer\Autoload\ClassLoader`                                |
|  8.6% |      7.96 MiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`                            |
|  7.3% |      6.77 MiB | `current`                                                             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  6.3% |      5.85 MiB | `doRun`                                                               | `Symfony\Component\Console\Application`                        |
|  6.3% |      5.82 MiB | `doRunCommand`                                                        | `Symfony\Component\Console\Application`                        |
|  6.3% |      5.82 MiB | `run`                                                                 | `Symfony\Component\Console\Command\Command`                    |
|  5.7% |      5.29 MiB | `next`                                                                | `FilterIterator`                                               |
|  5.5% |      5.12 MiB | `initialize`                                                          | `Composer\Command\BaseCommand`                                 |
|  5.5% |       5.1 MiB | `tryComposer`                                                         | `Composer\Command\BaseCommand`                                 |
|  5.5% |       5.1 MiB | `getComposer`                                                         | `Composer\Console\Application`                                 |
|  5.5% |       5.1 MiB | `createComposer`                                                      | `Composer\Factory`                                             |
|  5.5% |       5.1 MiB | `create`                                                              | `Composer\Factory`                                             |
|  4.0% |      3.73 MiB | `matchStrictGroups`                                                   | `Composer\Pcre\Preg`                                           |

##### Categories

Categories accounting for at least 1.0% of self memory growth.

###### Ours

|     % | Memory growth | Function                                                              | Location                                                       |
| ----: | ------------: | --------------------------------------------------------------------- | -------------------------------------------------------------- |
| 24.1% |      22.5 MiB | `match`                                                               | `Composer\Pcre\Preg`                                           |
| 24.1% |      22.5 MiB | `pregMatch`                                                           | `Composer\Pcre\Preg`                                           |
| 10.8% |      10.1 MiB | `main()`                                                              | `<unknown>`                                                    |
|  9.8% |      9.11 MiB | `run`                                                                 | `Symfony\Component\Console\Application`                        |
|  9.8% |      9.11 MiB | `run`                                                                 | `Composer\Console\Application`                                 |
|  9.8% |      9.09 MiB | `doRun`                                                               | `Composer\Console\Application`                                 |
|  8.6% |      8.02 MiB | `loadClass`                                                           | `Composer\Autoload\ClassLoader`                                |
|  8.6% |      7.96 MiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`                            |
|  7.3% |      6.77 MiB | `current`                                                             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  6.3% |      5.85 MiB | `doRun`                                                               | `Symfony\Component\Console\Application`                        |
|  6.3% |      5.82 MiB | `doRunCommand`                                                        | `Symfony\Component\Console\Application`                        |
|  6.3% |      5.82 MiB | `run`                                                                 | `Symfony\Component\Console\Command\Command`                    |
|  5.5% |      5.12 MiB | `initialize`                                                          | `Composer\Command\BaseCommand`                                 |
|  5.5% |       5.1 MiB | `tryComposer`                                                         | `Composer\Command\BaseCommand`                                 |
|  5.5% |       5.1 MiB | `getComposer`                                                         | `Composer\Console\Application`                                 |
|  5.5% |       5.1 MiB | `createComposer`                                                      | `Composer\Factory`                                             |
|  5.5% |       5.1 MiB | `create`                                                              | `Composer\Factory`                                             |
|  4.0% |      3.73 MiB | `matchStrictGroups`                                                   | `Composer\Pcre\Preg`                                           |
|  2.8% |      2.57 MiB | `find`                                                                | `Symfony\Component\Console\Application`                        |
|  2.8% |      2.56 MiB | `init`                                                                | `Symfony\Component\Console\Application`                        |

###### Standard library

|     % | Memory growth | Function               | Location                     |
| ----: | ------------: | ---------------------- | ---------------------------- |
| 24.2% |      22.5 MiB | `preg_match`           | `<unknown>`                  |
|  5.7% |      5.29 MiB | `next`                 | `FilterIterator`             |
|  3.1% |      2.86 MiB | `php_strip_whitespace` | `<unknown>`                  |
|  1.5% |      1.42 MiB | `preg_match_all`       | `<unknown>`                  |
|  1.5% |       1.4 MiB | `explode`              | `<unknown>`                  |
|  1.5% |      1.36 MiB | `substr`               | `<unknown>`                  |
|  1.4% |       1.3 MiB | `rewind`               | `FilterIterator`             |
|  1.3% |      1.21 MiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  0.3% |       328 KiB | `dirname`              | `<unknown>`                  |
|  0.3% |       283 KiB | `file_get_contents`    | `<unknown>`                  |
|  0.3% |       254 KiB | `implode`              | `<unknown>`                  |
|  0.3% |       243 KiB | `json_decode`          | `<unknown>`                  |
|  0.2% |       188 KiB | `var_export`           | `<unknown>`                  |
| -0.2% |      -171 KiB | `fclose`               | `<unknown>`                  |
|  0.2% |       151 KiB | `key`                  | `FilesystemIterator`         |
|  0.1% |       133 KiB | `sprintf`              | `<unknown>`                  |
|  0.1% |       130 KiB | `fread`                | `<unknown>`                  |
|  0.1% |       104 KiB | `strtr`                | `<unknown>`                  |
|  0.1% |      87.4 KiB | `preg_replace`         | `<unknown>`                  |
|  0.1% |      85.9 KiB | `ltrim`                | `<unknown>`                  |

###### Compiler

|    % | Memory growth | Function                                    | Location    |
| ---: | ------------: | ------------------------------------------- | ----------- |
| 0.5% |       457 KiB | `load::Http/CurlDownloader.php`             | `<unknown>` |
| 0.3% |       302 KiB | `load::console/Application.php`             | `<unknown>` |
| 0.3% |       276 KiB | `load::Repository/ComposerRepository.php`   | `<unknown>` |
| 0.3% |       269 KiB | `load::Command/ShowCommand.php`             | `<unknown>` |
| 0.3% |       261 KiB | `load::Command/CreateProjectCommand.php`    | `<unknown>` |
| 0.2% |       235 KiB | `load::process/Process.php`                 | `<unknown>` |
| 0.2% |       205 KiB | `load::composer/autoload_classmap.php`      | `<unknown>` |
| 0.2% |       196 KiB | `load::Command/ConfigCommand.php`           | `<unknown>` |
| 0.2% |       185 KiB | `load::Autoload/AutoloadGenerator.php`      | `<unknown>` |
| 0.2% |       162 KiB | `load::Util/RemoteFilesystem.php`           | `<unknown>` |
| 0.2% |       147 KiB | `load::Console/Application.php`             | `<unknown>` |
| 0.2% |       144 KiB | `load::Command/DiagnoseCommand.php`         | `<unknown>` |
| 0.1% |       136 KiB | `load::Composer/Factory.php`                | `<unknown>` |
| 0.1% |       133 KiB | `load::Repository/PlatformRepository.php`   | `<unknown>` |
| 0.1% |       128 KiB | `load::Package/Package.php`                 | `<unknown>` |
| 0.1% |       121 KiB | `load::Util/Filesystem.php`                 | `<unknown>` |
| 0.1% |       119 KiB | `load::EventDispatcher/EventDispatcher.php` | `<unknown>` |
| 0.1% |       119 KiB | `load::Loader/ValidatingArrayLoader.php`    | `<unknown>` |
| 0.1% |       119 KiB | `load::Util/Platform.php`                   | `<unknown>` |
| 0.1% |       118 KiB | `load::Plugin/PluginManager.php`            | `<unknown>` |

##### Callers

Callers with the largest contribution to each function's total memory growth. Inlining can make caller attribution imprecise.

###### `preg_match` (`<unknown>`)

|     % | Memory growth |   Calls | Caller           | Location                                                       |
| ----: | ------------: | ------: | ---------------- | -------------------------------------------------------------- |
| 99.9% |      22.5 MiB | 114,742 | `pregMatch`      | `Composer\Pcre\Preg`                                           |
|  0.1% |      22.4 KiB |      40 | `parse`          | `JsonSchema\Uri\UriResolver`                                   |
| <0.1% |      2.45 KiB |      12 | `isRegex`        | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| <0.1% |       1,000 B |       2 | `parseStability` | `Composer\Semver\VersionParser`                                |
| <0.1% |         944 B |       4 | `normalize`      | `Composer\Semver\VersionParser`                                |

###### `match` (`Composer\Pcre\Preg`)

|     % | Memory growth |   Calls | Caller              | Location             |
| ----: | ------------: | ------: | ------------------- | -------------------- |
| 99.1% |      22.3 MiB | 110,607 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  0.9% |       207 KiB |   4,135 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Caller  | Location             |
| -----: | ------------: | ------: | ------- | -------------------- |
| 100.0% |      22.5 MiB | 114,742 | `match` | `Composer\Pcre\Preg` |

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
| 23.9% |      1.92 MiB |    31 | `getDefaultCommands`                                                  | `Composer\Console\Application`      |
| 16.9% |      1.36 MiB |    62 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |
|  8.0% |       658 KiB |    11 | `createComposer`                                                      | `Composer\Factory`                  |
|  7.6% |       621 KiB |     9 | `doRun`                                                               | `Composer\Console\Application`      |
|  7.4% |       611 KiB |     3 | `__construct`                                                         | `Composer\Util\HttpDownloader`      |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`Composer\Autoload\ClassLoader:575`)

|      % | Memory growth | Calls | Caller      | Location                        |
| -----: | ------------: | ----: | ----------- | ------------------------------- |
| 100.0% |      7.96 MiB |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

|     % | Memory growth | Calls | Caller   | Location         |
| ----: | ------------: | ----: | -------- | ---------------- |
| 81.7% |      5.53 MiB |   685 | `next`   | `FilterIterator` |
| 18.3% |      1.24 MiB |   152 | `rewind` | `FilterIterator` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller  | Location                       |
| -----: | ------------: | ----: | ------- | ------------------------------ |
| 100.0% |      5.85 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller  | Location                                |
| -----: | ------------: | ----: | ------- | --------------------------------------- |
| 100.0% |      5.82 MiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Memory growth | Calls | Caller         | Location                                |
| -----: | ------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |      5.82 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `next` (`FilterIterator`)

|      % | Memory growth | Calls | Caller      | Location                                       |
| -----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |      5.29 MiB |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  99.9% |      5.28 MiB | 2,179 | `next`      | `FilterIterator`                               |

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
| 100.0% |      3.73 MiB | 110,607 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Memory growth | Calls | Caller        | Location                                   |
| -----: | ------------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |      2.86 MiB |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller  | Location                                |
| -----: | ------------: | ----: | ------- | --------------------------------------- |
| 100.0% |      2.57 MiB |     2 | `doRun` | `Composer\Console\Application`          |
|  <0.1% |         600 B |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Caller | Location                                |
| -----: | ------------: | ----: | ------ | --------------------------------------- |
| 100.0% |      2.56 MiB |     3 | `find` | `Symfony\Component\Console\Application` |
|  <0.1% |         600 B |    34 | `add`  | `Symfony\Component\Console\Application` |
|  <0.1% |         600 B |   108 | `has`  | `Symfony\Component\Console\Application` |
|  <0.1% |         600 B |     3 | `get`  | `Symfony\Component\Console\Application` |

###### `preg_match_all` (`<unknown>`)

|     % | Memory growth | Calls | Caller                  | Location                                              |
| ----: | ------------: | ----: | ----------------------- | ----------------------------------------------------- |
| 90.3% |      1.28 MiB | 1,308 | `matchAll`              | `Composer\Pcre\Preg`                                  |
|  9.3% |       134 KiB |    52 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.4% |      6.05 KiB |   100 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `explode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                | Location                                          |
| ----: | ------------: | ----: | --------------------- | ------------------------------------------------- |
| 72.5% |      1.01 MiB | 2,485 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| 23.0% |       328 KiB |   654 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  3.0% |      42.3 KiB |   194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  0.7% |      9.59 KiB |    25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  0.5% |       7.4 KiB |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `substr` (`<unknown>`)

|     % | Memory growth |  Calls | Caller                  | Location                                       |
| ----: | ------------: | -----: | ----------------------- | ---------------------------------------------- |
| 73.4% |         1 MiB | 25,610 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| 10.9% |       153 KiB |  1,868 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  6.3% |      87.7 KiB |  1,234 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  4.9% |      68.1 KiB |    654 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  2.6% |      36.9 KiB |    668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |

###### `rewind` (`FilterIterator`)

|     % | Memory growth | Calls | Caller      | Location                                       |
| ----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| 91.8% |      1.19 MiB |   146 | `next`      | `FilterIterator`                               |
|  8.2% |       109 KiB |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  7.9% |       104 KiB |    12 | `rewind`    | `FilterIterator`                               |

###### `getChildren` (`RecursiveDirectoryIterator`)

|      % | Memory growth | Calls | Caller        | Location                                                       |
| -----: | ------------: | ----: | ------------- | -------------------------------------------------------------- |
| 100.0% |      1.21 MiB |   149 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `load::Http/CurlDownloader.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       457 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `dirname` (`<unknown>`)

|     % | Memory growth | Calls | Caller                      | Location                                       |
| ----: | ------------: | ----: | --------------------------- | ---------------------------------------------- |
| 98.8% |       324 KiB | 4,709 | `findShortestPath`          | `Composer\Util\Filesystem`                     |
|  0.4% |      1.41 KiB |    14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                   |
|  0.3% |         880 B |     6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.2% |         632 B |     1 | `getLoader`                 | `ComposerAutoloaderInitComposerPhar1718050272` |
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
|  0.3% |         936 B |     1 | `doRun`          | `Composer\Console\Application`              |

###### `load::Repository/ComposerRepository.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       276 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/ShowCommand.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       269 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/CreateProjectCommand.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       261 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `implode` (`<unknown>`)

|     % | Memory growth | Calls | Caller                    | Location                                       |
| ----: | ------------: | ----: | ------------------------- | ---------------------------------------------- |
| 70.3% |       179 KiB | 2,485 | `normalizePath`           | `Composer\Util\Filesystem`                     |
| 25.6% |      65.1 KiB |   654 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.8% |      2.05 KiB |     2 | `getTlsDefaults`          | `Composer\Util\StreamContextFactory`           |
|  0.6% |      1.59 KiB |    19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |
|  0.3% |         728 B |    89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |

###### `json_decode` (`<unknown>`)

|     % | Memory growth | Calls | Caller           | Location                       |
| ----: | ------------: | ----: | ---------------- | ------------------------------ |
| 96.9% |       235 KiB |     1 | `loadSchema`     | `JsonSchema\Uri\UriRetriever`  |
|  1.4% |      3.45 KiB |     2 | `parseJson`      | `Composer\Json\JsonFile`       |
|  0.9% |      2.07 KiB |     1 | `validateSchema` | `Composer\Json\JsonFile`       |
|  0.8% |      1.99 KiB |     1 | `doRun`          | `Composer\Console\Application` |

###### `load::process/Process.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       235 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::composer/autoload_classmap.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller          | Location                              |
| -----: | ------------: | ----: | --------------- | ------------------------------------- |
| 100.0% |       205 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `load::Command/ConfigCommand.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       196 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `var_export` (`<unknown>`)

|     % | Memory growth | Calls | Caller                 | Location                              |
| ----: | ------------: | ----: | ---------------------- | ------------------------------------- |
| 40.8% |      76.8 KiB |     5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |
| 32.2% |      60.5 KiB |   618 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
| 26.7% |      50.2 KiB |   618 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
|  0.3% |         616 B |     1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `load::Autoload/AutoloadGenerator.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       185 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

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
| 100.0% |       162 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `key` (`FilesystemIterator`)

|     % | Memory growth | Calls | Caller   | Location         |
| ----: | ------------: | ----: | -------- | ---------------- |
| 90.7% |       137 KiB |   685 | `next`   | `FilterIterator` |
|  9.3% |        14 KiB |   152 | `rewind` | `FilterIterator` |

###### `load::Console/Application.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       147 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/DiagnoseCommand.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       144 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Composer/Factory.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       136 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Repository/PlatformRepository.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       133 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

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
| 100.0% |       121 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::EventDispatcher/EventDispatcher.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       119 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       119 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Platform.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       119 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/PluginManager.php` (`<unknown>`)

|      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       118 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `strtr` (`<unknown>`)

|     % | Memory growth | Calls | Caller                  | Location                                              |
| ----: | ------------: | ----: | ----------------------- | ----------------------------------------------------- |
| 77.3% |      80.6 KiB |     1 | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                 |
| 14.7% |      15.3 KiB |   227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                       |
|  1.7% |      1.81 KiB |    22 | `get`                   | `Composer\Config`                                     |
|  0.5% |         584 B |    52 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.5% |         568 B |     1 | `__construct`           | `Composer\Repository\ComposerRepository`              |

###### `preg_replace` (`<unknown>`)

|     % | Memory growth | Calls | Caller           | Location                        |
| ----: | ------------: | ----: | ---------------- | ------------------------------- |
| 96.8% |      84.7 KiB |     4 | `replace`        | `Composer\Pcre\Preg`            |
|  1.3% |      1.12 KiB |    36 | `normalizePath`  | `JsonSchema\Uri\UriResolver`    |
|  0.6% |         568 B |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`    |
|  0.6% |         568 B |     2 | `parseStability` | `Composer\Semver\VersionParser` |
|  0.6% |         552 B |     2 | `translate`      | `JsonSchema\Uri\UriRetriever`   |

###### `ltrim` (`<unknown>`)

|     % | Memory growth | Calls | Caller          | Location                                      |
| ----: | ------------: | ----: | --------------- | --------------------------------------------- |
| 98.5% |      84.6 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`         |
|  0.9% |         768 B |    89 | `__construct`   | `Symfony\Component\Console\Input\InputOption` |
|  0.6% |         568 B |   620 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`    |

##### Callees

Callees with the largest contribution to each function's total memory growth. Inlining can make callee attribution imprecise.

###### `match` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Callee               | Location             |
| -----: | ------------: | ------: | -------------------- | -------------------- |
| 100.0% |      22.5 MiB | 114,742 | `pregMatch`          | `Composer\Pcre\Preg` |
|  <0.1% |         568 B | 114,742 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Callee       | Location    |
| -----: | ------------: | ------: | ------------ | ----------- |
| 100.0% |      22.5 MiB | 114,742 | `preg_match` | `<unknown>` |

###### `main()` (`<unknown>`)

|     % | Memory growth | Calls | Callee            | Location                                     |
| ----: | ------------: | ----: | ----------------- | -------------------------------------------- |
| 90.3% |      9.11 MiB |     1 | `run`             | `Composer\Console\Application`               |
|  4.6% |       476 KiB |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`              |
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
| 64.4% |      5.85 MiB |     1 | `doRun`       | `Symfony\Component\Console\Application` |
| 28.3% |      2.57 MiB |     2 | `find`        | `Symfony\Component\Console\Application` |
|  6.7% |       621 KiB |     9 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
|  0.2% |      20.3 KiB |     2 | `call`        | `Composer\Util\Silencer`                |
| <0.1% |      4.54 KiB |     1 | `getInstance` | `Composer\Util\Http\ProxyManager`       |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Memory growth | Calls | Callee                                                                | Location                            |
| ----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 99.2% |      7.96 MiB |   225 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |
|  0.4% |      32.3 KiB |   226 | `findFile`                                                            | `Composer\Autoload\ClassLoader`     |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`Composer\Autoload\ClassLoader:575`)

|     % | Memory growth | Calls | Callee                                    | Location                        |
| ----: | ------------: | ----: | ----------------------------------------- | ------------------------------- |
| 17.0% |      1.36 MiB |    62 | `loadClass`                               | `Composer\Autoload\ClassLoader` |
|  5.6% |       457 KiB |     1 | `load::Http/CurlDownloader.php`           | `<unknown>`                     |
|  3.7% |       302 KiB |     1 | `load::console/Application.php`           | `<unknown>`                     |
|  3.4% |       276 KiB |     1 | `load::Repository/ComposerRepository.php` | `<unknown>`                     |
|  3.3% |       269 KiB |     1 | `load::Command/ShowCommand.php`           | `<unknown>`                     |

###### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

|     % | Memory growth | Calls | Callee        | Location                               |
| ----: | ------------: | ----: | ------------- | -------------------------------------- |
|  0.8% |      54.6 KiB |   837 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |
|  0.5% |      37.4 KiB |   837 | `getFilename` | `DirectoryIterator`                    |
|  0.1% |      8.65 KiB |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`        |
| <0.1% |         632 B |   152 | `getSubPath`  | `RecursiveDirectoryIterator`           |

###### `doRun` (`Symfony\Component\Console\Application`)

|     % | Memory growth | Calls | Callee               | Location                                     |
| ----: | ------------: | ----: | -------------------- | -------------------------------------------- |
| 99.5% |      5.82 MiB |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
|  0.3% |        16 KiB |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
|  0.2% |      10.3 KiB |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
| <0.1% |         632 B |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |
| <0.1% |         600 B |     1 | `getCommandName`     | `Symfony\Component\Console\Application`      |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Memory growth | Calls | Callee         | Location                                     |
| -----: | ------------: | ----: | -------------- | -------------------------------------------- |
| 100.0% |      5.82 MiB |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
|  <0.1% |      1.77 KiB |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|  <0.1% |         632 B |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

|     % | Memory growth | Calls | Callee                       | Location                                    |
| ----: | ------------: | ----: | ---------------------------- | ------------------------------------------- |
| 87.9% |      5.12 MiB |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| 14.1% |       838 KiB |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  0.2% |      9.04 KiB |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
|  0.1% |      7.11 KiB |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
|  0.1% |      3.23 KiB |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `next` (`FilterIterator`)

|      % | Memory growth | Calls | Callee        | Location                                                           |
| -----: | ------------: | ----: | ------------- | ------------------------------------------------------------------ |
| 104.5% |      5.53 MiB |   685 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  99.9% |      5.28 MiB | 2,179 | `next`        | `FilterIterator`                                                   |
|  23.4% |      1.24 MiB |   146 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  22.5% |      1.19 MiB |   146 | `rewind`      | `FilterIterator`                                                   |
|   2.5% |       137 KiB |   685 | `key`         | `FilesystemIterator`                                               |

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
| 23.4% |      1.19 MiB |     1 | `load`                  | `Composer\Package\Loader\RootPackageLoader` |
| 19.3% |     1,007 KiB |     1 | `validateSchema`        | `Composer\Json\JsonFile`                    |
| 15.1% |       791 KiB |     1 | `createHttpDownloader`  | `Composer\Factory`                          |
| 12.6% |       658 KiB |    11 | `loadClass`             | `Composer\Autoload\ClassLoader`             |
| 11.2% |       582 KiB |     1 | `createDownloadManager` | `Composer\Factory`                          |

###### `create` (`Composer\Factory`)

|      % | Memory growth | Calls | Callee           | Location           |
| -----: | ------------: | ----: | ---------------- | ------------------ |
| 100.0% |       5.1 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Memory growth |   Calls | Callee                  | Location             |
| -----: | ------------: | ------: | ----------------------- | -------------------- |
| 596.7% |      22.3 MiB | 110,607 | `match`                 | `Composer\Pcre\Preg` |
|  <0.1% |         584 B | 110,607 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `find` (`Symfony\Component\Console\Application`)

|     % | Memory growth | Calls | Callee       | Location                                    |
| ----: | ------------: | ----: | ------------ | ------------------------------------------- |
| 99.8% |      2.56 MiB |     3 | `init`       | `Symfony\Component\Console\Application`     |
|  0.1% |      1.87 KiB |     3 | `get`        | `Symfony\Component\Console\Application`     |
| <0.1% |      1.23 KiB |   105 | `has`        | `Symfony\Component\Console\Application`     |
| <0.1% |         600 B |   144 | `getAliases` | `Symfony\Component\Console\Command\Command` |

###### `init` (`Symfony\Component\Console\Application`)

|     % | Memory growth | Calls | Callee               | Location                                |
| ----: | ------------: | ----: | -------------------- | --------------------------------------- |
| 98.0% |      2.51 MiB |     1 | `getDefaultCommands` | `Composer\Console\Application`          |
|  2.0% |      51.4 KiB |    34 | `add`                | `Symfony\Component\Console\Application` |

###### `rewind` (`FilterIterator`)

|     % | Memory growth | Calls | Callee        | Location                                                           |
| ----: | ------------: | ----: | ------------- | ------------------------------------------------------------------ |
| 95.7% |      1.24 MiB |   152 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  7.9% |       104 KiB |    12 | `rewind`      | `FilterIterator`                                                   |
|  2.0% |      26.6 KiB |     3 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  1.1% |        14 KiB |   152 | `key`         | `FilesystemIterator`                                               |
|  0.2% |      3.23 KiB |     3 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |

###### `getChildren` (`RecursiveDirectoryIterator`)

|    % | Memory growth | Calls | Callee        | Location                                                       |
| ---: | ------------: | ----: | ------------- | -------------------------------------------------------------- |
| 3.1% |      37.9 KiB |   149 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `file_get_contents` (`<unknown>`)

|    % | Memory growth | Calls | Callee   | Location                     |
| ---: | ------------: | ----: | -------- | ---------------------------- |
| 0.4% |      1.14 KiB |     6 | `handle` | `Composer\Util\ErrorHandler` |

## Peak memory growth

### Hottest functions

#### Self peak memory growth

Functions with the most peak memory growth within the function body, excluding callees.

|    % | Peak memory growth | Function                                  | Location    |
| ---: | -----------------: | ----------------------------------------- | ----------- |
| 6.5% |            715 KiB | `load::Http/CurlDownloader.php`           | `<unknown>` |
| 5.3% |            584 KiB | `load::Repository/ComposerRepository.php` | `<unknown>` |
| 4.7% |            520 KiB | `load::Command/ShowCommand.php`           | `<unknown>` |
| 4.3% |            476 KiB | `load::Command/CreateProjectCommand.php`  | `<unknown>` |
| 4.2% |            460 KiB | `load::composer/autoload_classmap.php`    | `<unknown>` |
| 3.3% |            369 KiB | `load::Command/ConfigCommand.php`         | `<unknown>` |
| 3.1% |            343 KiB | `php_strip_whitespace`                    | `<unknown>` |
| 2.9% |            317 KiB | `load::console/Application.php`           | `<unknown>` |
| 2.8% |            311 KiB | `load::process/Process.php`               | `<unknown>` |
| 2.7% |            303 KiB | `load::Autoload/AutoloadGenerator.php`    | `<unknown>` |
| 2.3% |            259 KiB | `load::Loader/ValidatingArrayLoader.php`  | `<unknown>` |
| 2.1% |            230 KiB | `json_decode`                             | `<unknown>` |
| 2.0% |            219 KiB | `load::Command/DiagnoseCommand.php`       | `<unknown>` |
| 1.9% |            209 KiB | `load::Util/Platform.php`                 | `<unknown>` |
| 1.9% |            207 KiB | `load::Console/Application.php`           | `<unknown>` |
| 1.8% |            199 KiB | `file_get_contents`                       | `<unknown>` |
| 1.7% |            188 KiB | `load::Composer/Factory.php`              | `<unknown>` |
| 1.7% |            185 KiB | `load::Plugin/PluginManager.php`          | `<unknown>` |
| 1.7% |            185 KiB | `load::src/XdebugHandler.php`             | `<unknown>` |
| 1.4% |            157 KiB | `load::Command/InitCommand.php`           | `<unknown>` |

##### Categories

Categories accounting for at least 1.0% of self peak memory growth.

###### Compiler

|    % | Peak memory growth | Function                                  | Location    |
| ---: | -----------------: | ----------------------------------------- | ----------- |
| 6.5% |            715 KiB | `load::Http/CurlDownloader.php`           | `<unknown>` |
| 5.3% |            584 KiB | `load::Repository/ComposerRepository.php` | `<unknown>` |
| 4.7% |            520 KiB | `load::Command/ShowCommand.php`           | `<unknown>` |
| 4.3% |            476 KiB | `load::Command/CreateProjectCommand.php`  | `<unknown>` |
| 4.2% |            460 KiB | `load::composer/autoload_classmap.php`    | `<unknown>` |
| 3.3% |            369 KiB | `load::Command/ConfigCommand.php`         | `<unknown>` |
| 2.9% |            317 KiB | `load::console/Application.php`           | `<unknown>` |
| 2.8% |            311 KiB | `load::process/Process.php`               | `<unknown>` |
| 2.7% |            303 KiB | `load::Autoload/AutoloadGenerator.php`    | `<unknown>` |
| 2.3% |            259 KiB | `load::Loader/ValidatingArrayLoader.php`  | `<unknown>` |
| 2.0% |            219 KiB | `load::Command/DiagnoseCommand.php`       | `<unknown>` |
| 1.9% |            209 KiB | `load::Util/Platform.php`                 | `<unknown>` |
| 1.9% |            207 KiB | `load::Console/Application.php`           | `<unknown>` |
| 1.7% |            188 KiB | `load::Composer/Factory.php`              | `<unknown>` |
| 1.7% |            185 KiB | `load::Plugin/PluginManager.php`          | `<unknown>` |
| 1.7% |            185 KiB | `load::src/XdebugHandler.php`             | `<unknown>` |
| 1.4% |            157 KiB | `load::Command/InitCommand.php`           | `<unknown>` |
| 1.4% |            157 KiB | `load::Downloader/GitDownloader.php`      | `<unknown>` |
| 1.3% |            147 KiB | `load::Input/InputDefinition.php`         | `<unknown>` |
| 1.3% |            146 KiB | `load::Downloader/FileDownloader.php`     | `<unknown>` |

###### Standard library

|     % | Peak memory growth | Function                | Location             |
| ----: | -----------------: | ----------------------- | -------------------- |
|  3.1% |            343 KiB | `php_strip_whitespace`  | `<unknown>`          |
|  2.1% |            230 KiB | `json_decode`           | `<unknown>`          |
|  1.8% |            199 KiB | `file_get_contents`     | `<unknown>`          |
|  1.2% |            134 KiB | `key`                   | `FilesystemIterator` |
|  0.4% |           42.6 KiB | `preg_match_all`        | `<unknown>`          |
| <0.1% |           5.23 KiB | `is_array`              | `<unknown>`          |
| <0.1% |           4.21 KiB | `preg_match`            | `<unknown>`          |
| <0.1% |           2.91 KiB | `is_object`             | `<unknown>`          |
| <0.1% |           2.43 KiB | `property_exists`       | `<unknown>`          |
| <0.1% |           1.72 KiB | `openssl_x509_parse`    | `<unknown>`          |
| <0.1% |           1.38 KiB | `is_string`             | `<unknown>`          |
| <0.1% |           1.37 KiB | `array_map`             | `<unknown>`          |
| <0.1% |              704 B | `preg_replace_callback` | `<unknown>`          |
| <0.1% |              568 B | `json_last_error`       | `<unknown>`          |
| <0.1% |              536 B | `in_array`              | `<unknown>`          |
| <0.1% |              408 B | `array_key_exists`      | `<unknown>`          |
| <0.1% |              392 B | `get_object_vars`       | `<unknown>`          |
| <0.1% |              384 B | `filter_var`            | `<unknown>`          |
| <0.1% |              312 B | `is_null`               | `<unknown>`          |
| <0.1% |              296 B | `strtr`                 | `<unknown>`          |

###### Ours

|     % | Peak memory growth | Function              | Location                                              |
| ----: | -----------------: | --------------------- | ----------------------------------------------------- |
|  0.4% |           42.8 KiB | `createInstanceFor`   | `JsonSchema\Constraints\Factory`                      |
|  0.4% |           39.9 KiB | `expandRefs`          | `JsonSchema\SchemaStorage`                            |
|  0.3% |           28.1 KiB | `check`               | `JsonSchema\Constraints\UndefinedConstraint`          |
|  0.1% |           14.2 KiB | `formatAndWrap`       | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  0.1% |           10.5 KiB | `parse`               | `JsonSchema\Uri\UriResolver`                          |
| <0.1% |           5.36 KiB | `applyCurrentStyle`   | `Symfony\Component\Console\Formatter\OutputFormatter` |
| <0.1% |           5.02 KiB | `handle`              | `Composer\Util\ErrorHandler`                          |
| <0.1% |           3.53 KiB | `merge`               | `Composer\Config`                                     |
| <0.1% |           3.34 KiB | `write`               | `Symfony\Component\Console\Output\Output`             |
| <0.1% |           2.11 KiB | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                       |
| <0.1% |           1.95 KiB | `resolve`             | `JsonSchema\Uri\UriResolver`                          |
| <0.1% |           1.67 KiB | `doWrite`             | `Symfony\Component\Console\Output\BufferedOutput`     |
| <0.1% |           1.45 KiB | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`        |
| <0.1% |           1.45 KiB | `encodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                       |
| <0.1% |           1.43 KiB | `resolveRefSchema`    | `JsonSchema\SchemaStorage`                            |
| <0.1% |           1.43 KiB | `replaceCallback`     | `Composer\Pcre\Preg`                                  |
| <0.1% |           1.42 KiB | `format`              | `Symfony\Component\Console\Formatter\OutputFormatter` |
| <0.1% |            1.2 KiB | `process`             | `Composer\Config`                                     |
| <0.1% |           1.08 KiB | `createConfig`        | `Composer\Factory`                                    |
| <0.1% |           1.06 KiB | `loadSchema`          | `JsonSchema\Uri\UriRetriever`                         |

#### Total peak memory growth

Functions with the most peak memory growth within the function and its callees, counting recursive calls once.

##### Categories

Categories accounting for at least 1.0% of self peak memory growth.

###### Compiler

|    % | Peak memory growth | Function                                  | Location    |
| ---: | -----------------: | ----------------------------------------- | ----------- |
| 6.5% |            715 KiB | `load::Http/CurlDownloader.php`           | `<unknown>` |
| 5.3% |            584 KiB | `load::Repository/ComposerRepository.php` | `<unknown>` |
| 4.7% |            520 KiB | `load::Command/ShowCommand.php`           | `<unknown>` |
| 4.3% |            476 KiB | `load::Command/CreateProjectCommand.php`  | `<unknown>` |
| 4.2% |            460 KiB | `load::composer/autoload_classmap.php`    | `<unknown>` |
| 3.3% |            369 KiB | `load::Command/ConfigCommand.php`         | `<unknown>` |
| 2.9% |            317 KiB | `load::console/Application.php`           | `<unknown>` |
| 2.8% |            311 KiB | `load::process/Process.php`               | `<unknown>` |
| 2.7% |            303 KiB | `load::Autoload/AutoloadGenerator.php`    | `<unknown>` |
| 2.3% |            259 KiB | `load::Loader/ValidatingArrayLoader.php`  | `<unknown>` |
| 2.0% |            219 KiB | `load::Command/DiagnoseCommand.php`       | `<unknown>` |
| 1.9% |            209 KiB | `load::Util/Platform.php`                 | `<unknown>` |
| 1.9% |            207 KiB | `load::Console/Application.php`           | `<unknown>` |
| 1.7% |            188 KiB | `load::Composer/Factory.php`              | `<unknown>` |
| 1.7% |            185 KiB | `load::Plugin/PluginManager.php`          | `<unknown>` |
| 1.7% |            185 KiB | `load::src/XdebugHandler.php`             | `<unknown>` |
| 1.4% |            157 KiB | `load::Command/InitCommand.php`           | `<unknown>` |
| 1.4% |            157 KiB | `load::Downloader/GitDownloader.php`      | `<unknown>` |
| 1.3% |            147 KiB | `load::Input/InputDefinition.php`         | `<unknown>` |
| 1.3% |            146 KiB | `load::Downloader/FileDownloader.php`     | `<unknown>` |

###### Standard library

|     % | Peak memory growth | Function                | Location             |
| ----: | -----------------: | ----------------------- | -------------------- |
|  3.1% |            343 KiB | `php_strip_whitespace`  | `<unknown>`          |
|  2.1% |            230 KiB | `json_decode`           | `<unknown>`          |
|  1.8% |            199 KiB | `file_get_contents`     | `<unknown>`          |
|  1.2% |            134 KiB | `key`                   | `FilesystemIterator` |
|  1.2% |            134 KiB | `next`                  | `FilterIterator`     |
|  0.4% |           42.6 KiB | `preg_match_all`        | `<unknown>`          |
|  0.1% |           14.3 KiB | `rewind`                | `FilterIterator`     |
| <0.1% |           5.23 KiB | `is_array`              | `<unknown>`          |
| <0.1% |           4.21 KiB | `preg_match`            | `<unknown>`          |
| <0.1% |           2.91 KiB | `is_object`             | `<unknown>`          |
| <0.1% |           2.43 KiB | `property_exists`       | `<unknown>`          |
| <0.1% |           2.26 KiB | `array_map`             | `<unknown>`          |
| <0.1% |           1.72 KiB | `openssl_x509_parse`    | `<unknown>`          |
| <0.1% |           1.38 KiB | `is_string`             | `<unknown>`          |
| <0.1% |              704 B | `preg_replace_callback` | `<unknown>`          |
| <0.1% |              568 B | `json_last_error`       | `<unknown>`          |
| <0.1% |              536 B | `in_array`              | `<unknown>`          |
| <0.1% |              408 B | `array_key_exists`      | `<unknown>`          |
| <0.1% |              392 B | `get_object_vars`       | `<unknown>`          |
| <0.1% |              384 B | `filter_var`            | `<unknown>`          |

###### Ours

|      % | Peak memory growth | Function                                                              | Location                                    |
| -----: | -----------------: | --------------------------------------------------------------------- | ------------------------------------------- |
| 100.0% |           10.8 MiB | `main()`                                                              | `<unknown>`                                 |
|  90.9% |           9.79 MiB | `run`                                                                 | `Symfony\Component\Console\Application`     |
|  90.9% |           9.79 MiB | `doRun`                                                               | `Composer\Console\Application`              |
|  90.9% |           9.79 MiB | `run`                                                                 | `Composer\Console\Application`              |
|  83.9% |           9.03 MiB | `loadClass`                                                           | `Composer\Autoload\ClassLoader`             |
|  83.8% |           9.02 MiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`         |
|  59.6% |           6.41 MiB | `doRun`                                                               | `Symfony\Component\Console\Application`     |
|  59.6% |           6.41 MiB | `doRunCommand`                                                        | `Symfony\Component\Console\Application`     |
|  59.6% |           6.41 MiB | `run`                                                                 | `Symfony\Component\Console\Command\Command` |
|  46.8% |           5.04 MiB | `initialize`                                                          | `Composer\Command\BaseCommand`              |
|  46.7% |           5.03 MiB | `tryComposer`                                                         | `Composer\Command\BaseCommand`              |
|  46.7% |           5.03 MiB | `getComposer`                                                         | `Composer\Console\Application`              |
|  46.7% |           5.03 MiB | `createComposer`                                                      | `Composer\Factory`                          |
|  46.7% |           5.03 MiB | `create`                                                              | `Composer\Factory`                          |
|  23.8% |           2.56 MiB | `init`                                                                | `Symfony\Component\Console\Application`     |
|  23.8% |           2.56 MiB | `find`                                                                | `Symfony\Component\Console\Application`     |
|  23.6% |           2.54 MiB | `getDefaultCommands`                                                  | `Composer\Console\Application`              |
|  12.8% |           1.38 MiB | `execute`                                                             | `Composer\Command\DumpAutoloadCommand`      |
|  12.8% |           1.38 MiB | `load`                                                                | `Composer\Package\Loader\RootPackageLoader` |
|  12.6% |           1.35 MiB | `dump`                                                                | `Composer\Autoload\AutoloadGenerator`       |

##### Callers

Callers with the largest contribution to each function's total peak memory growth. Inlining can make caller attribution imprecise.

###### `run` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                       |
| -----: | -----------------: | ----: | ------ | ------------------------------ |
| 100.0% |           9.79 MiB |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           9.79 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller   | Location    |
| -----: | -----------------: | ----: | -------- | ----------- |
| 100.0% |           9.79 MiB |     1 | `main()` | `<unknown>` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|     % | Peak memory growth | Calls | Caller                                                                | Location                            |
| ----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 24.7% |           2.23 MiB |    31 | `getDefaultCommands`                                                  | `Composer\Console\Application`      |
| 10.4% |            962 KiB |    62 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |
|  9.0% |            828 KiB |     9 | `doRun`                                                               | `Composer\Console\Application`      |
|  7.7% |            715 KiB |     3 | `__construct`                                                         | `Composer\Util\HttpDownloader`      |
|  6.9% |            641 KiB |    11 | `createComposer`                                                      | `Composer\Factory`                  |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`Composer\Autoload\ClassLoader:575`)

|      % | Peak memory growth | Calls | Caller      | Location                        |
| -----: | -----------------: | ----: | ----------- | ------------------------------- |
| 100.0% |           9.02 MiB |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller  | Location                       |
| -----: | -----------------: | ----: | ------- | ------------------------------ |
| 100.0% |           6.41 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller  | Location                                |
| -----: | -----------------: | ----: | ------- | --------------------------------------- |
| 100.0% |           6.41 MiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Peak memory growth | Calls | Caller         | Location                                |
| -----: | -----------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |           6.41 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `initialize` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Caller | Location                                    |
| -----: | -----------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |           5.04 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Caller       | Location                       |
| -----: | -----------------: | ----: | ------------ | ------------------------------ |
| 100.0% |           5.03 MiB |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           5.03 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `createComposer` (`Composer\Factory`)

|      % | Peak memory growth | Calls | Caller   | Location           |
| -----: | -----------------: | ----: | -------- | ------------------ |
| 100.0% |           5.03 MiB |     1 | `create` | `Composer\Factory` |

###### `create` (`Composer\Factory`)

|      % | Peak memory growth | Calls | Caller        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           5.03 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           2.56 MiB |     3 | `find` | `Symfony\Component\Console\Application` |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Caller  | Location                       |
| -----: | -----------------: | ----: | ------- | ------------------------------ |
| 100.0% |           2.56 MiB |     2 | `doRun` | `Composer\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Caller | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           2.54 MiB |     1 | `init` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Peak memory growth | Calls | Caller | Location                                    |
| -----: | -----------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |           1.38 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

|      % | Peak memory growth | Calls | Caller           | Location           |
| -----: | -----------------: | ----: | ---------------- | ------------------ |
| 100.0% |           1.38 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | Peak memory growth | Calls | Caller    | Location                               |
| -----: | -----------------: | ----: | --------- | -------------------------------------- |
| 100.0% |           1.35 MiB |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `load::Http/CurlDownloader.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            715 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Repository/ComposerRepository.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            584 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/ShowCommand.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            520 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/CreateProjectCommand.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            476 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::composer/autoload_classmap.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller          | Location                              |
| -----: | -----------------: | ----: | --------------- | ------------------------------------- |
| 100.0% |            460 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `load::Command/ConfigCommand.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            369 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `php_strip_whitespace` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller        | Location                                   |
| -----: | -----------------: | ----: | ------------- | ------------------------------------------ |
| 100.0% |            343 KiB |   654 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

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
| 100.0% |            303 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            259 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `json_decode` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                      |
| -----: | -----------------: | ----: | ------------ | ----------------------------- |
| 100.0% |            230 KiB |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever` |

###### `load::Command/DiagnoseCommand.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            219 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Platform.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            209 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Console/Application.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            207 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `file_get_contents` (`<unknown>`)

|     % | Peak memory growth | Calls | Caller           | Location                                    |
| ----: | -----------------: | ----: | ---------------- | ------------------------------------------- |
| 98.2% |            195 KiB |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`                |
|  1.8% |           3.49 KiB |     1 | `retrieve`       | `JsonSchema\Uri\Retrievers\FileGetContents` |

###### `load::Composer/Factory.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            188 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/PluginManager.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            185 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/XdebugHandler.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            185 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/InitCommand.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            157 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/GitDownloader.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            157 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Input/InputDefinition.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            147 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/FileDownloader.php` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |            146 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `key` (`FilesystemIterator`)

|      % | Peak memory growth | Calls | Caller | Location         |
| -----: | -----------------: | ----: | ------ | ---------------- |
| 100.0% |            134 KiB |   685 | `next` | `FilterIterator` |

###### `next` (`FilterIterator`)

|      % | Peak memory growth | Calls | Caller      | Location                                       |
| -----: | -----------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |            134 KiB |   654 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 100.0% |            134 KiB | 2,179 | `next`      | `FilterIterator`                               |

###### `preg_match_all` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller          | Location                                              |
| -----: | -----------------: | ----: | --------------- | ----------------------------------------------------- |
| 100.0% |           42.6 KiB |    52 | `formatAndWrap` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `rewind` (`FilterIterator`)

|      % | Peak memory growth | Calls | Caller      | Location                                       |
| -----: | -----------------: | ----: | ----------- | ---------------------------------------------- |
| 100.0% |           14.3 KiB |     3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 100.0% |           14.3 KiB |    12 | `rewind`    | `FilterIterator`                               |

###### `is_array` (`<unknown>`)

|     % | Peak memory growth | Calls | Caller       | Location                                           |
| ----: | -----------------: | ----: | ------------ | -------------------------------------------------- |
| 92.8% |           4.85 KiB |   705 | `expandRefs` | `JsonSchema\SchemaStorage`                         |
|  5.8% |              312 B |    46 | `isArray`    | `JsonSchema\Constraints\TypeCheck\StrictTypeCheck` |
|  1.3% |               72 B |     1 | `merge`      | `Composer\Config`                                  |

###### `preg_match` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller  | Location                     |
| -----: | -----------------: | ----: | ------- | ---------------------------- |
| 100.0% |           4.21 KiB |    40 | `parse` | `JsonSchema\Uri\UriResolver` |

###### `is_object` (`<unknown>`)

|     % | Peak memory growth | Calls | Caller       | Location                                     |
| ----: | -----------------: | ----: | ------------ | -------------------------------------------- |
| 80.9% |           2.35 KiB | 1,056 | `expandRefs` | `JsonSchema\SchemaStorage`                   |
| 19.1% |              568 B |    45 | `check`      | `JsonSchema\Constraints\UndefinedConstraint` |

###### `property_exists` (`<unknown>`)

|      % | Peak memory growth | Calls | Caller       | Location                   |
| -----: | -----------------: | ----: | ------------ | -------------------------- |
| 100.0% |           2.43 KiB |   702 | `expandRefs` | `JsonSchema\SchemaStorage` |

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
| 100.0% |              704 B | 3,191 | `replaceCallback` | `Composer\Pcre\Preg` |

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

##### Callees

Callees with the largest contribution to each function's total peak memory growth. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

|     % | Peak memory growth | Calls | Callee            | Location                                     |
| ----: | -----------------: | ----: | ----------------- | -------------------------------------------- |
| 90.9% |           9.79 MiB |     1 | `run`             | `Composer\Console\Application`               |
|  4.9% |            542 KiB |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`              |
|  2.0% |            224 KiB |     1 | `includeIfExists` | `<unknown>`                                  |
|  1.3% |            147 KiB |     1 | `__construct`     | `Symfony\Component\Console\Input\ArrayInput` |
|  0.7% |           81.1 KiB |     1 | `__construct`     | `Symfony\Component\Console\Output\Output`    |

###### `run` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee  | Location                       |
| -----: | -----------------: | ----: | ------- | ------------------------------ |
| 100.0% |           9.79 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|     % | Peak memory growth | Calls | Callee      | Location                                |
| ----: | -----------------: | ----: | ----------- | --------------------------------------- |
| 65.5% |           6.41 MiB |     1 | `doRun`     | `Symfony\Component\Console\Application` |
| 26.2% |           2.56 MiB |     2 | `find`      | `Symfony\Component\Console\Application` |
|  8.3% |            828 KiB |     9 | `loadClass` | `Composer\Autoload\ClassLoader`         |

###### `run` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Callee | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           9.79 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

|      % | Peak memory growth | Calls | Callee                                                                | Location                            |
| -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |           9.02 MiB |   225 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |
|  <0.1% |              912 B |   226 | `findFile`                                                            | `Composer\Autoload\ClassLoader`     |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`Composer\Autoload\ClassLoader:575`)

|     % | Peak memory growth | Calls | Callee                                    | Location                        |
| ----: | -----------------: | ----: | ----------------------------------------- | ------------------------------- |
| 10.4% |            962 KiB |    62 | `loadClass`                               | `Composer\Autoload\ClassLoader` |
|  7.7% |            715 KiB |     1 | `load::Http/CurlDownloader.php`           | `<unknown>`                     |
|  6.3% |            584 KiB |     1 | `load::Repository/ComposerRepository.php` | `<unknown>`                     |
|  5.6% |            520 KiB |     1 | `load::Command/ShowCommand.php`           | `<unknown>`                     |
|  5.1% |            476 KiB |     1 | `load::Command/CreateProjectCommand.php`  | `<unknown>`                     |

###### `doRun` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee         | Location                                |
| -----: | -----------------: | ----: | -------------- | --------------------------------------- |
| 100.0% |           6.41 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee | Location                                    |
| -----: | -----------------: | ----: | ------ | ------------------------------------------- |
| 100.0% |           6.41 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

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

###### `tryComposer` (`Composer\Command\BaseCommand`)

|      % | Peak memory growth | Calls | Callee        | Location                       |
| -----: | -----------------: | ----: | ------------- | ------------------------------ |
| 100.0% |           5.03 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `getComposer` (`Composer\Console\Application`)

|      % | Peak memory growth | Calls | Callee   | Location           |
| -----: | -----------------: | ----: | -------- | ------------------ |
| 100.0% |           5.03 MiB |     1 | `create` | `Composer\Factory` |

###### `createComposer` (`Composer\Factory`)

|     % | Peak memory growth | Calls | Callee                  | Location                                    |
| ----: | -----------------: | ----: | ----------------------- | ------------------------------------------- |
| 27.4% |           1.38 MiB |     1 | `load`                  | `Composer\Package\Loader\RootPackageLoader` |
| 19.4% |            999 KiB |     1 | `createHttpDownloader`  | `Composer\Factory`                          |
| 18.3% |            943 KiB |     1 | `validateSchema`        | `Composer\Json\JsonFile`                    |
| 12.5% |            641 KiB |    11 | `loadClass`             | `Composer\Autoload\ClassLoader`             |
| 10.4% |            534 KiB |     1 | `createDownloadManager` | `Composer\Factory`                          |

###### `create` (`Composer\Factory`)

|      % | Peak memory growth | Calls | Callee           | Location           |
| -----: | -----------------: | ----: | ---------------- | ------------------ |
| 100.0% |           5.03 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `init` (`Symfony\Component\Console\Application`)

|     % | Peak memory growth | Calls | Callee               | Location                                |
| ----: | -----------------: | ----: | -------------------- | --------------------------------------- |
| 98.9% |           2.54 MiB |     1 | `getDefaultCommands` | `Composer\Console\Application`          |
|  1.1% |           27.7 KiB |    34 | `add`                | `Symfony\Component\Console\Application` |

###### `find` (`Symfony\Component\Console\Application`)

|      % | Peak memory growth | Calls | Callee | Location                                |
| -----: | -----------------: | ----: | ------ | --------------------------------------- |
| 100.0% |           2.56 MiB |     3 | `init` | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

|     % | Peak memory growth | Calls | Callee               | Location                                    |
| ----: | -----------------: | ----: | -------------------- | ------------------------------------------- |
| 87.8% |           2.23 MiB |    31 | `loadClass`          | `Composer\Autoload\ClassLoader`             |
|  8.4% |            218 KiB |     1 | `getDefaultCommands` | `Symfony\Component\Console\Application`     |
|  3.8% |           97.6 KiB |    30 | `__construct`        | `Symfony\Component\Console\Command\Command` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|     % | Peak memory growth | Calls | Callee      | Location                              |
| ----: | -----------------: | ----: | ----------- | ------------------------------------- |
| 98.2% |           1.35 MiB |     1 | `dump`      | `Composer\Autoload\AutoloadGenerator` |
|  1.8% |           24.9 KiB |     1 | `loadClass` | `Composer\Autoload\ClassLoader`       |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

|     % | Peak memory growth | Calls | Callee                  | Location                                        |
| ----: | -----------------: | ----: | ----------------------- | ----------------------------------------------- |
| 41.4% |            584 KiB |     1 | `defaultRepos`          | `Composer\Repository\RepositoryFactory`         |
| 22.6% |            318 KiB |     1 | `guessVersion`          | `Composer\Package\Version\VersionGuesser`       |
| 18.4% |            259 KiB |     1 | `loadClass`             | `Composer\Autoload\ClassLoader`                 |
| 10.1% |            142 KiB |     1 | `load`                  | `Composer\Package\Loader\ArrayLoader`           |
|  7.6% |            107 KiB |     1 | `hasPackageNamingError` | `Composer\Package\Loader\ValidatingArrayLoader` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | Peak memory growth | Calls | Callee           | Location                                       |
| ----: | -----------------: | ----: | ---------------- | ---------------------------------------------- |
| 57.2% |            791 KiB |     3 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 33.3% |            460 KiB |     1 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`          |
|  6.8% |           94.6 KiB |     1 | `loadClass`      | `Composer\Autoload\ClassLoader`                |
|  2.7% |           37.8 KiB |     2 | `dispatchScript` | `Composer\EventDispatcher\EventDispatcher`     |

###### `next` (`FilterIterator`)

|      % | Peak memory growth | Calls | Callee | Location             |
| -----: | -----------------: | ----: | ------ | -------------------- |
| 100.0% |            134 KiB |   685 | `key`  | `FilesystemIterator` |
| 100.0% |            134 KiB | 2,179 | `next` | `FilterIterator`     |

###### `rewind` (`FilterIterator`)

|      % | Peak memory growth | Calls | Callee    | Location                                                       |
| -----: | -----------------: | ----: | --------- | -------------------------------------------------------------- |
| 100.0% |           14.3 KiB |   152 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
| 100.0% |           14.3 KiB |    12 | `rewind`  | `FilterIterator`                                               |

###### `array_map` (`<unknown>`)

|     % | Peak memory growth | Calls | Callee       | Location                        |
| ----: | -----------------: | ----: | ------------ | ------------------------------- |
| 39.4% |              912 B |    36 | `encodePath` | `JsonSchema\Entity\JsonPointer` |
