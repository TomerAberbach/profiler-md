# Wall time, CPU, memory growth, and peak memory growth profile diff

Spent 1.38s → 1.45s (+69.52ms, +5.0%), kept the CPU busy for 1.38s → 1.45s (+68.88ms, +5.0%), raised memory use by 10.1 MiB (-1.46 KiB, ~0%), and raised peak memory use by 10.8 MiB (+5.023 KiB, ~0%).

| Category         |  Change |    Delta |             % |              Time |          CPU time |         Memory growth |  Peak memory growth |
| ---------------- | ------: | -------: | ------------: | ----------------: | ----------------: | --------------------: | ------------------: |
| Ours             |   +4.9% | +57.87ms | 85.5% → 85.4% |     1.18s → 1.24s |     1.13s → 1.18s | -30.2 MiB → -30.5 MiB |   185 KiB → 287 KiB |
| Standard library |   +7.4% | +12.42ms | 12.1% → 12.4% | 167.0ms → 179.4ms | 210.9ms → 230.3ms |   30.4 MiB → 30.7 MiB |   973 KiB → 787 KiB |
| Compiler         |   -2.4% |  -0.79ms |   2.4% → 2.3% |   33.8ms → 33.0ms |   34.0ms → 33.2ms |    9.9 MiB → 9.86 MiB | 9.63 MiB → 9.72 MiB |
| Unknown          | +100.0% | +18.00µs |         <0.1% |   18.0µs → 36.0µs |   16.0µs → 33.0µs |             -3.97 KiB |                 0 B |
| Native           |     new |  +1.00µs |  0.0% → <0.1% |       0ms → 1.0µs |             1.0µs |                 520 B |                 0 B |

## Wall time

### Hottest functions

#### Self time

##### Regressions

Functions with the largest increase in wall time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |             % |              Time |             Calls |            Mean | Function                | Location                                       |
| ------: | -------: | ------------: | ----------------: | ----------------: | --------------: | ----------------------- | ---------------------------------------------- |
| +475.8% | +16.38ms |   0.2% → 1.4% |    3.4ms → 19.8ms |     2,483 → 2,507 |   1.4µs → 7.9µs | `isAbsolutePath`        | `Composer\Util\Filesystem`                     |
|  +86.1% | +13.43ms |   1.1% → 2.0% |   15.6ms → 29.0ms |     2,485 → 2,509 |  6.3µs → 11.6µs | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  +24.9% |  +4.15ms |   1.2% → 1.4% |   16.7ms → 20.8ms |         617 → 623 | 27.0µs → 33.5µs | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|   +3.3% |  +3.97ms |   8.8% → 8.7% | 121.6ms → 125.5ms | 107,467 → 109,496 |           1.1µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|   +1.8% |  +3.95ms | 16.0% → 15.5% | 221.4ms → 225.4ms | 114,742 → 116,846 |           1.9µs | `match`                 | `Composer\Pcre\Preg`                           |
|   +1.5% |  +3.15ms | 15.7% → 15.1% | 216.2ms → 219.3ms | 110,607 → 112,666 |   2.0µs → 1.9µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
|   +1.7% |  +2.45ms | 10.5% → 10.2% | 145.7ms → 148.2ms |         654 → 660 |           0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|   +7.4% |  +2.19ms |   2.1% → 2.2% |   29.3ms → 31.5ms |         654 → 660 | 44.9µs → 47.8µs | `php_strip_whitespace`  | `<unknown>`                                    |
|   +1.7% |  +2.11ms |   9.2% → 8.9% | 127.5ms → 129.6ms | 110,607 → 112,666 |           1.2µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|   +4.9% |  +2.03ms |          3.0% |   41.0ms → 43.0ms | 110,607 → 112,666 |           0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|   +1.7% |  +1.95ms |   8.2% → 7.9% | 112.7ms → 114.7ms | 114,742 → 116,846 |           1.0µs | `pregMatch`             | `Composer\Pcre\Preg`                           |
|   +4.7% |  +1.93ms |          3.0% |   41.2ms → 43.2ms | 116,050 → 118,166 |           0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|   +3.1% |  +1.60ms |   3.8% → 3.7% |   52.2ms → 53.8ms | 116,194 → 118,310 |   0.4µs → 0.5µs | `preg_match`            | `<unknown>`                                    |
|  +83.4% |  +1.26ms |   0.1% → 0.2% |     1.5ms → 2.8ms |     3,392 → 3,422 |   0.4µs → 0.8µs | `explode`               | `<unknown>`                                    |
|  +40.1% |  +1.19ms |   0.2% → 0.3% |     3.0ms → 4.2ms |         837 → 844 |   3.5µs → 4.9µs | `isDir`                 | `SplFileInfo`                                  |
|   +5.9% |  +0.96ms |          1.2% |   16.4ms → 17.3ms |     2,833 → 2,858 |   5.8µs → 6.1µs | `next`                  | `FilterIterator`                               |
|  +10.0% |  +0.84ms |          0.6% |     8.5ms → 9.3ms |         654 → 660 | 13.0µs → 14.1µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +13.9% |  +0.82ms |   0.4% → 0.5% |     5.9ms → 6.7ms |     3,191 → 3,221 |   1.9µs → 2.1µs | `replaceCallback`       | `Composer\Pcre\Preg`                           |
|   +7.2% |  +0.79ms |          0.8% |   10.9ms → 11.7ms |   31,559 → 31,904 |   0.3µs → 0.4µs | `substr`                | `<unknown>`                                    |
|   +7.6% |  +0.69ms |          0.7% |     9.1ms → 9.8ms |                 3 |   3.0ms → 3.3ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### Ours

|  Change |    Delta |             % |              Time |             Calls |            Mean | Function                | Location                                                       |
| ------: | -------: | ------------: | ----------------: | ----------------: | --------------: | ----------------------- | -------------------------------------------------------------- |
| +475.8% | +16.38ms |   0.2% → 1.4% |    3.4ms → 19.8ms |     2,483 → 2,507 |   1.4µs → 7.9µs | `isAbsolutePath`        | `Composer\Util\Filesystem`                                     |
|  +86.1% | +13.43ms |   1.1% → 2.0% |   15.6ms → 29.0ms |     2,485 → 2,509 |  6.3µs → 11.6µs | `normalizePath`         | `Composer\Util\Filesystem`                                     |
|  +24.9% |  +4.15ms |   1.2% → 1.4% |   16.7ms → 20.8ms |         617 → 623 | 27.0µs → 33.5µs | `findShortestPath`      | `Composer\Util\Filesystem`                                     |
|   +3.3% |  +3.97ms |   8.8% → 8.7% | 121.6ms → 125.5ms | 107,467 → 109,496 |           1.1µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|   +1.8% |  +3.95ms | 16.0% → 15.5% | 221.4ms → 225.4ms | 114,742 → 116,846 |           1.9µs | `match`                 | `Composer\Pcre\Preg`                                           |
|   +1.5% |  +3.15ms | 15.7% → 15.1% | 216.2ms → 219.3ms | 110,607 → 112,666 |   2.0µs → 1.9µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                                           |
|   +1.7% |  +2.45ms | 10.5% → 10.2% | 145.7ms → 148.2ms |         654 → 660 |           0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|   +1.7% |  +2.11ms |   9.2% → 8.9% | 127.5ms → 129.6ms | 110,607 → 112,666 |           1.2µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                                           |
|   +4.9% |  +2.03ms |          3.0% |   41.0ms → 43.0ms | 110,607 → 112,666 |           0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                                           |
|   +1.7% |  +1.95ms |   8.2% → 7.9% | 112.7ms → 114.7ms | 114,742 → 116,846 |           1.0µs | `pregMatch`             | `Composer\Pcre\Preg`                                           |
|   +4.7% |  +1.93ms |          3.0% |   41.2ms → 43.2ms | 116,050 → 118,166 |           0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                                           |
|  +10.0% |  +0.84ms |          0.6% |     8.5ms → 9.3ms |         654 → 660 | 13.0µs → 14.1µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  +13.9% |  +0.82ms |   0.4% → 0.5% |     5.9ms → 6.7ms |     3,191 → 3,221 |   1.9µs → 2.1µs | `replaceCallback`       | `Composer\Pcre\Preg`                                           |
|   +7.6% |  +0.69ms |          0.7% |     9.1ms → 9.8ms |                 3 |   3.0ms → 3.3ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   +9.0% |  +0.43ms |   0.3% → 0.4% |     4.8ms → 5.2ms |         654 → 660 |   7.3µs → 7.9µs | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   +6.0% |  +0.25ms |          0.3% |     4.2ms → 4.4ms |         618 → 624 |   6.8µs → 7.1µs | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`                          |
|  +18.7% |  +0.23ms |          0.1% |     1.2ms → 1.5ms |                 1 |   1.2ms → 1.5ms | `dump`                  | `Composer\Autoload\AutoloadGenerator`                          |
|   +4.8% |  +0.23ms |          0.3% |     4.8ms → 5.0ms |     4,135 → 4,180 |           1.2µs | `isMatch`               | `Composer\Pcre\Preg`                                           |
|   +7.3% |  +0.18ms |          0.2% |     2.5ms → 2.7ms |         837 → 844 |   3.0µs → 3.1µs | `current`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|   +3.4% |  +0.16ms |          0.3% |     4.7ms → 4.9ms |     1,308 → 1,320 |   3.6µs → 3.7µs | `matchAll`              | `Composer\Pcre\Preg`                                           |

###### Standard library

|  Change |   Delta |           % |            Time |             Calls |            Mean | Function                | Location                     |
| ------: | ------: | ----------: | --------------: | ----------------: | --------------: | ----------------------- | ---------------------------- |
|   +7.4% | +2.19ms | 2.1% → 2.2% | 29.3ms → 31.5ms |         654 → 660 | 44.9µs → 47.8µs | `php_strip_whitespace`  | `<unknown>`                  |
|   +3.1% | +1.60ms | 3.8% → 3.7% | 52.2ms → 53.8ms | 116,194 → 118,310 |   0.4µs → 0.5µs | `preg_match`            | `<unknown>`                  |
|  +83.4% | +1.26ms | 0.1% → 0.2% |   1.5ms → 2.8ms |     3,392 → 3,422 |   0.4µs → 0.8µs | `explode`               | `<unknown>`                  |
|  +40.1% | +1.19ms | 0.2% → 0.3% |   3.0ms → 4.2ms |         837 → 844 |   3.5µs → 4.9µs | `isDir`                 | `SplFileInfo`                |
|   +5.9% | +0.96ms |        1.2% | 16.4ms → 17.3ms |     2,833 → 2,858 |   5.8µs → 6.1µs | `next`                  | `FilterIterator`             |
|   +7.2% | +0.79ms |        0.8% | 10.9ms → 11.7ms |   31,559 → 31,904 |   0.3µs → 0.4µs | `substr`                | `<unknown>`                  |
|  +36.8% | +0.57ms |        0.1% |   1.6ms → 2.1ms |         152 → 153 | 10.2µs → 13.9µs | `__construct`           | `RecursiveDirectoryIterator` |
|  +22.7% | +0.46ms | 0.1% → 0.2% |   2.0ms → 2.5ms |         675 → 681 |   3.0µs → 3.6µs | `realpath`              | `<unknown>`                  |
|  +14.1% | +0.41ms |        0.2% |   2.9ms → 3.3ms |     7,624 → 7,670 |           0.4µs | `strtr`                 | `<unknown>`                  |
|  +20.8% | +0.37ms |        0.1% |   1.8ms → 2.1ms |                18 |           0.1ms | `stream_get_contents`   | `<unknown>`                  |
|   +5.8% | +0.35ms |        0.4% |   6.0ms → 6.4ms |   16,713 → 16,881 |           0.4µs | `strpos`                | `<unknown>`                  |
|  +39.5% | +0.33ms |        0.1% |   0.8ms → 1.2ms |                 1 |   0.8ms → 1.2ms | `openssl_x509_parse`    | `<unknown>`                  |
|   +3.3% | +0.33ms |        0.7% | 10.2ms → 10.6ms |     1,460 → 1,376 |   7.0µs → 7.7µs | `preg_match_all`        | `<unknown>`                  |
|  +29.0% | +0.23ms |        0.1% |   0.8ms → 1.0ms |         837 → 844 |   0.9µs → 1.2µs | `next`                  | `DirectoryIterator`          |
|  +16.3% | +0.17ms |        0.1% |   1.1ms → 1.2ms |           43 → 48 | 24.7µs → 25.7µs | `stream_select`         | `<unknown>`                  |
|   +9.9% | +0.17ms |        0.1% |   1.7ms → 1.9ms |     4,732 → 4,786 |           0.4µs | `dirname`               | `<unknown>`                  |
|  +10.1% | +0.16ms |        0.1% |   1.6ms → 1.7ms |     3,198 → 3,228 |           0.5µs | `preg_replace_callback` | `<unknown>`                  |
|  +16.5% | +0.15ms |        0.1% |   0.9ms → 1.1ms |               240 |   3.9µs → 4.5µs | `file_exists`           | `<unknown>`                  |
|  +51.5% | +0.12ms |       <0.1% |   0.2ms → 0.4ms |                13 | 18.5µs → 28.1µs | `file_get_contents`     | `<unknown>`                  |
| +330.3% | +0.11ms |       <0.1% |  33.0µs → 0.1ms |                 1 |  33.0µs → 0.1ms | `curl_multi_init`       | `<unknown>`                  |

###### Compiler

|  Change |    Delta |            % |           Time | Calls |           Mean | Function                                     | Location    |
| ------: | -------: | -----------: | -------------: | ----: | -------------: | -------------------------------------------- | ----------- |
|  +59.3% |  +0.34ms | <0.1% → 0.1% |  0.6ms → 0.9ms |     1 |  0.6ms → 0.9ms | `load::process/Process.php`                  | `<unknown>` |
|  +30.0% |  +0.29ms |         0.1% |  1.0ms → 1.3ms |     1 |  1.0ms → 1.3ms | `load::Repository/ComposerRepository.php`    | `<unknown>` |
|  +34.8% |  +0.15ms |        <0.1% |  0.4ms → 0.6ms |     1 |  0.4ms → 0.6ms | `load::Plugin/PluginManager.php`             | `<unknown>` |
|  +39.0% |  +0.14ms |        <0.1% |  0.4ms → 0.5ms |     1 |  0.4ms → 0.5ms | `load::Command/CreateProjectCommand.php`     | `<unknown>` |
|  +20.4% |  +0.11ms |        <0.1% |  0.5ms → 0.7ms |     1 |  0.5ms → 0.7ms | `load::Command/DiagnoseCommand.php`          | `<unknown>` |
|  +17.6% |  +0.10ms |        <0.1% |  0.6ms → 0.7ms |     1 |  0.6ms → 0.7ms | `load::Http/CurlDownloader.php`              | `<unknown>` |
|  +45.5% |  +0.10ms |        <0.1% |  0.2ms → 0.3ms |     1 |  0.2ms → 0.3ms | `load::Util/AuthHelper.php`                  | `<unknown>` |
| +336.4% |  +0.07ms |        <0.1% | 22.0µs → 0.1ms |     1 | 22.0µs → 0.1ms | `load::Plugin/CommandEvent.php`              | `<unknown>` |
|  +36.6% |  +0.06ms |        <0.1% |          0.2ms |     1 |          0.2ms | `load::Composer/Cache.php`                   | `<unknown>` |
|  +81.3% |  +0.06ms |        <0.1% |          0.1ms |     2 | 37.5µs → 0.1ms | `load::Input/InputArgument.php`              | `<unknown>` |
|  +62.9% |  +0.06ms |        <0.1% |          0.1ms |     1 |          0.1ms | `load::src/PhpFileParser.php`                | `<unknown>` |
|  +25.5% |  +0.06ms |        <0.1% |  0.2ms → 0.3ms |     1 |  0.2ms → 0.3ms | `load::Command/UpdateCommand.php`            | `<unknown>` |
| +173.3% |  +0.05ms |        <0.1% | 30.0µs → 0.1ms |     1 | 30.0µs → 0.1ms | `load::finder/SplFileInfo.php`               | `<unknown>` |
| +231.8% |  +0.05ms |        <0.1% | 22.0µs → 0.1ms |     1 | 22.0µs → 0.1ms | `load::Plugin/PreCommandRunEvent.php`        | `<unknown>` |
|  +25.4% | +49.00µs |        <0.1% |          0.2ms |     1 |          0.2ms | `load::src/ClassMapGenerator.php`            | `<unknown>` |
|  +13.2% | +48.00µs |        <0.1% |          0.4ms |     1 |          0.4ms | `load::Downloader/GitDownloader.php`         | `<unknown>` |
|  +20.9% | +47.00µs |        <0.1% |  0.2ms → 0.3ms |     1 |  0.2ms → 0.3ms | `load::finder/Finder.php`                    | `<unknown>` |
|  +39.8% | +43.00µs |        <0.1% |  0.1ms → 0.2ms |     1 |  0.1ms → 0.2ms | `load::Constraints/CollectionConstraint.php` | `<unknown>` |
|  +20.2% | +41.00µs |        <0.1% |          0.2ms |     1 |          0.2ms | `load::Util/Svn.php`                         | `<unknown>` |
|  +24.5% | +36.00µs |        <0.1% |  0.1ms → 0.2ms |     1 |  0.1ms → 0.2ms | `load::Downloader/VcsDownloader.php`         | `<unknown>` |

##### Improvements

Functions with the largest decrease in wall time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |   Delta |            % |            Time |           Calls |            Mean | Function                                     | Location                                              |
| -----: | ------: | -----------: | --------------: | --------------: | --------------: | -------------------------------------------- | ----------------------------------------------------- |
| -51.4% | -0.76ms | 0.1% → <0.1% |   1.5ms → 0.7ms |               1 |   1.5ms → 0.7ms | `load::Autoload/AutoloadGenerator.php`       | `<unknown>`                                           |
| -20.4% | -0.74ms |  0.3% → 0.2% |   3.6ms → 2.9ms |   1,056 → 1,061 |   3.4µs → 2.7µs | `expandRefs`                                 | `JsonSchema\SchemaStorage`                            |
| -60.8% | -0.37ms |        <0.1% |   0.6ms → 0.2ms |         52 → 20 | 11.8µs → 12.1µs | `formatAndWrap`                              | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  -1.8% | -0.33ms |  1.3% → 1.2% | 17.9ms → 17.6ms | 23,541 → 23,586 |   0.8µs → 0.7µs | `skipString`                                 | `Composer\ClassMapGenerator\PhpFileCleaner`           |
| -30.4% | -0.20ms |        <0.1% |   0.7ms → 0.5ms |               1 |   0.7ms → 0.5ms | `load::EventDispatcher/EventDispatcher.php`  | `<unknown>`                                           |
| -42.7% | -0.20ms |        <0.1% |   0.5ms → 0.3ms |               1 |   0.5ms → 0.3ms | `load::src/VersionParser.php`                | `<unknown>`                                           |
| -49.9% | -0.18ms |        <0.1% |   0.4ms → 0.2ms |               1 |   0.4ms → 0.2ms | `load::Loader/RootPackageLoader.php`         | `<unknown>`                                           |
| -70.0% | -0.18ms |        <0.1% |   0.3ms → 0.1ms |               1 |   0.3ms → 0.1ms | `load::Downloader/FossilDownloader.php`      | `<unknown>`                                           |
| -28.7% | -0.16ms |        <0.1% |   0.6ms → 0.4ms |               1 |   0.6ms → 0.4ms | `load::Util/Filesystem.php`                  | `<unknown>`                                           |
| -65.3% | -0.16ms |        <0.1% |   0.2ms → 0.1ms |        256 → 96 |           0.9µs | `applyCurrentStyle`                          | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -61.4% | -0.15ms |        <0.1% |   0.2ms → 0.1ms |         54 → 22 |   4.4µs → 4.1µs | `handle`                                     | `Composer\Util\ErrorHandler`                          |
| -16.5% | -0.14ms | 0.1% → <0.1% |   0.8ms → 0.7ms |               1 |   0.8ms → 0.7ms | `load::console/Application.php`              | `<unknown>`                                           |
| -56.0% | -0.13ms |        <0.1% |   0.2ms → 0.1ms |         52 → 20 |   4.5µs → 5.2µs | `write`                                      | `Symfony\Component\Console\Output\Output`             |
|  -6.1% | -0.12ms |         0.1% |   1.9ms → 1.8ms |              10 |           0.2ms | `proc_open`                                  | `<unknown>`                                           |
| -44.4% | -0.11ms |        <0.1% |   0.3ms → 0.1ms |               1 |   0.3ms → 0.1ms | `load::Repository/RepositoryFactory.php`     | `<unknown>`                                           |
| -44.9% | -0.11ms |        <0.1% |   0.2ms → 0.1ms |               1 |   0.2ms → 0.1ms | `load::Command/CheckPlatformReqsCommand.php` | `<unknown>`                                           |
| -46.1% | -0.11ms |        <0.1% |   0.2ms → 0.1ms |               1 |   0.2ms → 0.1ms | `load::Archiver/ArchiveManager.php`          | `<unknown>`                                           |
| -53.1% | -0.10ms |        <0.1% |   0.2ms → 0.1ms |         59 → 27 |   3.3µs → 3.4µs | `doWrite`                                    | `Composer\IO\ConsoleIO`                               |
| -19.6% | -0.10ms |        <0.1% |   0.5ms → 0.4ms |               1 |   0.5ms → 0.4ms | `load::Loader/ValidatingArrayLoader.php`     | `<unknown>`                                           |
| -63.4% | -0.10ms |        <0.1% |   0.2ms → 0.1ms |               1 |   0.2ms → 0.1ms | `load::Util/Loop.php`                        | `<unknown>`                                           |

###### Ours

| Change |    Delta |           % |            Time |           Calls |            Mean | Function                | Location                                              |
| -----: | -------: | ----------: | --------------: | --------------: | --------------: | ----------------------- | ----------------------------------------------------- |
| -20.4% |  -0.74ms | 0.3% → 0.2% |   3.6ms → 2.9ms |   1,056 → 1,061 |   3.4µs → 2.7µs | `expandRefs`            | `JsonSchema\SchemaStorage`                            |
| -60.8% |  -0.37ms |       <0.1% |   0.6ms → 0.2ms |         52 → 20 | 11.8µs → 12.1µs | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  -1.8% |  -0.33ms | 1.3% → 1.2% | 17.9ms → 17.6ms | 23,541 → 23,586 |   0.8µs → 0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`           |
| -65.3% |  -0.16ms |       <0.1% |   0.2ms → 0.1ms |        256 → 96 |           0.9µs | `applyCurrentStyle`     | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -61.4% |  -0.15ms |       <0.1% |   0.2ms → 0.1ms |         54 → 22 |   4.4µs → 4.1µs | `handle`                | `Composer\Util\ErrorHandler`                          |
| -56.0% |  -0.13ms |       <0.1% |   0.2ms → 0.1ms |         52 → 20 |   4.5µs → 5.2µs | `write`                 | `Symfony\Component\Console\Output\Output`             |
| -53.1% |  -0.10ms |       <0.1% |   0.2ms → 0.1ms |         59 → 27 |   3.3µs → 3.4µs | `doWrite`               | `Composer\IO\ConsoleIO`                               |
| -70.2% |  -0.09ms |       <0.1% |  0.1ms → 37.0µs |         57 → 25 |   2.2µs → 1.5µs | `writeError`            | `Composer\IO\ConsoleIO`                               |
| -32.7% |  -0.09ms |       <0.1% |   0.3ms → 0.2ms |               8 | 32.5µs → 21.9µs | `start`                 | `Symfony\Component\Process\Process`                   |
| -14.3% |  -0.08ms |       <0.1% |   0.6ms → 0.5ms |             303 |   1.9µs → 1.6µs | `acceptValue`           | `Symfony\Component\Console\Input\InputOption`         |
| -27.2% |  -0.08ms |       <0.1% |   0.3ms → 0.2ms |               3 |           0.1ms | `find`                  | `Symfony\Component\Console\Application`               |
|  -4.1% |  -0.08ms |        0.1% |           1.9ms |             284 |   6.8µs → 6.6µs | `addOption`             | `Symfony\Component\Console\Input\InputDefinition`     |
| -30.6% |  -0.08ms |       <0.1% |   0.3ms → 0.2ms |               2 |           0.1ms | `validateProperties`    | `JsonSchema\Constraints\ObjectConstraint`             |
| -43.5% |  -0.08ms |       <0.1% |   0.2ms → 0.1ms |              23 |   7.7µs → 4.3µs | `decodePropertyPaths`   | `JsonSchema\Entity\JsonPointer`                       |
| -61.6% |  -0.07ms |       <0.1% |  0.1ms → 43.0µs |        104 → 40 |           1.1µs | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -14.2% |  -0.06ms |       <0.1% |           0.4ms |         46 → 48 |   9.2µs → 7.5µs | `readAndWrite`          | `Symfony\Component\Process\Pipes\UnixPipes`           |
| -66.3% |  -0.06ms |       <0.1% |  0.1ms → 30.0µs |         52 → 20 |   1.7µs → 1.5µs | `format`                | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -45.5% |  -0.06ms |       <0.1% |           0.1ms |             202 |   0.6µs → 0.3µs | `isValueOptional`       | `Symfony\Component\Console\Input\InputOption`         |
| -26.6% | -45.00µs |       <0.1% |   0.2ms → 0.1ms |             108 |   1.6µs → 1.1µs | `has`                   | `Symfony\Component\Console\Application`               |
| -15.7% | -44.00µs |       <0.1% |   0.3ms → 0.2ms |             100 |   2.8µs → 2.4µs | `getProperty`           | `JsonSchema\Constraints\ObjectConstraint`             |

###### Standard library

| Change |    Delta |            % |            Time |         Calls |           Mean | Function                | Location                     |
| -----: | -------: | -----------: | --------------: | ------------: | -------------: | ----------------------- | ---------------------------- |
|  -6.1% |  -0.12ms |         0.1% |   1.9ms → 1.8ms |            10 |          0.2ms | `proc_open`             | `<unknown>`                  |
| -74.4% |  -0.10ms |        <0.1% |  0.1ms → 33.0µs |             1 | 0.1ms → 33.0µs | `unlink`                | `<unknown>`                  |
| -30.5% |  -0.09ms |        <0.1% |   0.3ms → 0.2ms |             5 | 0.1ms → 42.0µs | `json_decode`           | `<unknown>`                  |
| -36.4% |  -0.08ms |        <0.1% |   0.2ms → 0.1ms |            17 | 12.6µs → 8.0µs | `is_file`               | `<unknown>`                  |
| -12.9% |  -0.07ms |        <0.1% |           0.5ms | 1,425 → 1,430 |  0.4µs → 0.3µs | `is_object`             | `<unknown>`                  |
| -13.0% | -49.00µs |        <0.1% |   0.4ms → 0.3ms |     866 → 868 |          0.4µs | `property_exists`       | `<unknown>`                  |
|  -2.3% | -40.00µs |         0.1% |           1.7ms | 5,012 → 5,056 |          0.3µs | `current`               | `IteratorIterator`           |
| -10.9% | -36.00µs |        <0.1% |           0.3ms |     837 → 844 |  0.4µs → 0.3µs | `hasChildren`           | `RecursiveDirectoryIterator` |
|  -4.6% | -36.00µs |         0.1% |   0.8ms → 0.7ms | 2,179 → 2,198 |  0.4µs → 0.3µs | `key`                   | `IteratorIterator`           |
| -77.3% | -34.00µs |        <0.1% | 44.0µs → 10.0µs |       51 → 19 |  0.9µs → 0.5µs | `ini_get`               | `<unknown>`                  |
|  -4.0% | -34.00µs |         0.1% |   0.9ms → 0.8ms |     161 → 162 |  5.3µs → 5.1µs | `rewind`                | `FilterIterator`             |
|  -4.5% | -32.00µs | 0.1% → <0.1% |           0.7ms | 1,674 → 1,688 |          0.4µs | `getFilename`           | `DirectoryIterator`          |
| -18.9% | -21.00µs |        <0.1% |           0.1ms |       31 → 32 |  3.6µs → 2.8µs | `proc_get_status`       | `<unknown>`                  |
| -32.8% | -19.00µs |        <0.1% |  0.1ms → 39.0µs |       67 → 35 |  0.9µs → 1.1µs | `filter_var`            | `<unknown>`                  |
| -23.4% | -18.00µs |        <0.1% |           0.1ms |     172 → 174 |  0.4µs → 0.3µs | `array_key_exists`      | `<unknown>`                  |
| -40.5% | -17.00µs |        <0.1% | 42.0µs → 25.0µs |       48 → 50 |  0.9µs → 0.5µs | `restore_error_handler` | `<unknown>`                  |
| -68.2% | -15.00µs |        <0.1% |  22.0µs → 7.0µs |       26 → 24 |  0.8µs → 0.3µs | `trim`                  | `<unknown>`                  |
| -38.2% | -13.00µs |        <0.1% | 34.0µs → 21.0µs |            68 |  0.5µs → 0.3µs | `__construct`           | `ReflectionProperty`         |
| -64.7% | -11.00µs |        <0.1% |  17.0µs → 6.0µs |       52 → 20 |          0.3µs | `is_iterable`           | `<unknown>`                  |
| -16.1% |  -9.00µs |        <0.1% |  0.1ms → 47.0µs |     152 → 153 |  0.4µs → 0.3µs | `getSubPath`            | `RecursiveDirectoryIterator` |

###### Compiler

| Change |   Delta |            % |          Time | Calls |          Mean | Function                                     | Location    |
| -----: | ------: | -----------: | ------------: | ----: | ------------: | -------------------------------------------- | ----------- |
| -51.4% | -0.76ms | 0.1% → <0.1% | 1.5ms → 0.7ms |     1 | 1.5ms → 0.7ms | `load::Autoload/AutoloadGenerator.php`       | `<unknown>` |
| -30.4% | -0.20ms |        <0.1% | 0.7ms → 0.5ms |     1 | 0.7ms → 0.5ms | `load::EventDispatcher/EventDispatcher.php`  | `<unknown>` |
| -42.7% | -0.20ms |        <0.1% | 0.5ms → 0.3ms |     1 | 0.5ms → 0.3ms | `load::src/VersionParser.php`                | `<unknown>` |
| -49.9% | -0.18ms |        <0.1% | 0.4ms → 0.2ms |     1 | 0.4ms → 0.2ms | `load::Loader/RootPackageLoader.php`         | `<unknown>` |
| -70.0% | -0.18ms |        <0.1% | 0.3ms → 0.1ms |     1 | 0.3ms → 0.1ms | `load::Downloader/FossilDownloader.php`      | `<unknown>` |
| -28.7% | -0.16ms |        <0.1% | 0.6ms → 0.4ms |     1 | 0.6ms → 0.4ms | `load::Util/Filesystem.php`                  | `<unknown>` |
| -16.5% | -0.14ms | 0.1% → <0.1% | 0.8ms → 0.7ms |     1 | 0.8ms → 0.7ms | `load::console/Application.php`              | `<unknown>` |
| -44.4% | -0.11ms |        <0.1% | 0.3ms → 0.1ms |     1 | 0.3ms → 0.1ms | `load::Repository/RepositoryFactory.php`     | `<unknown>` |
| -44.9% | -0.11ms |        <0.1% | 0.2ms → 0.1ms |     1 | 0.2ms → 0.1ms | `load::Command/CheckPlatformReqsCommand.php` | `<unknown>` |
| -46.1% | -0.11ms |        <0.1% | 0.2ms → 0.1ms |     1 | 0.2ms → 0.1ms | `load::Archiver/ArchiveManager.php`          | `<unknown>` |
| -19.6% | -0.10ms |        <0.1% | 0.5ms → 0.4ms |     1 | 0.5ms → 0.4ms | `load::Loader/ValidatingArrayLoader.php`     | `<unknown>` |
| -63.4% | -0.10ms |        <0.1% | 0.2ms → 0.1ms |     1 | 0.2ms → 0.1ms | `load::Util/Loop.php`                        | `<unknown>` |
| -21.4% | -0.09ms |        <0.1% | 0.4ms → 0.3ms |     1 | 0.4ms → 0.3ms | `load::src/XdebugHandler.php`                | `<unknown>` |
| -14.6% | -0.08ms |        <0.1% | 0.6ms → 0.5ms |     1 | 0.6ms → 0.5ms | `load::Composer/Factory.php`                 | `<unknown>` |
| -24.8% | -0.08ms |        <0.1% | 0.3ms → 0.2ms |     1 | 0.3ms → 0.2ms | `load::Version/VersionGuesser.php`           | `<unknown>` |
| -25.1% | -0.07ms |        <0.1% | 0.3ms → 0.2ms |     1 | 0.3ms → 0.2ms | `load::Constraints/UndefinedConstraint.php`  | `<unknown>` |
| -44.4% | -0.06ms |        <0.1% |         0.1ms |     1 |         0.1ms | `load::JsonSchema/SchemaStorage.php`         | `<unknown>` |
| -19.7% | -0.06ms |        <0.1% | 0.3ms → 0.2ms |     1 | 0.3ms → 0.2ms | `load::Loader/ArrayLoader.php`               | `<unknown>` |
| -10.7% | -0.06ms |        <0.1% |         0.5ms |     1 |         0.5ms | `load::Console/Application.php`              | `<unknown>` |
| -14.1% | -0.05ms |        <0.1% | 0.4ms → 0.3ms |     1 | 0.4ms → 0.3ms | `load::Downloader/FileDownloader.php`        | `<unknown>` |

#### Total time

Means divide by every call, including recursive ones.

##### Regressions

Functions with the largest increase in wall time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

###### Ours

|  Change |    Delta |             % |              Time |             Calls |              Mean | Function              | Location                                       |
| ------: | -------: | ------------: | ----------------: | ----------------: | ----------------: | --------------------- | ---------------------------------------------- |
|   +5.5% | +72.62ms | 94.8% → 95.2% |     1.31s → 1.38s |                 1 |     1.31s → 1.38s | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|   +5.5% | +72.53ms | 94.7% → 95.2% |     1.31s → 1.38s |                 1 |     1.31s → 1.38s | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|   +5.1% | +69.55ms | 99.6% → 99.7% |     1.38s → 1.45s |                 1 |     1.38s → 1.45s | `run`                 | `Symfony\Component\Console\Application`        |
|   +5.1% | +69.55ms | 99.6% → 99.7% |     1.38s → 1.45s |                 1 |     1.38s → 1.45s | `run`                 | `Composer\Console\Application`                 |
|   +5.0% | +69.52ms |        100.0% |     1.38s → 1.45s |                 1 |     1.38s → 1.45s | `main()`              | `<unknown>`                                    |
|   +5.1% | +69.38ms | 97.9% → 98.0% |     1.35s → 1.42s |                 1 |     1.35s → 1.42s | `doRun`               | `Symfony\Component\Console\Application`        |
|   +5.1% | +69.34ms |         97.9% |     1.35s → 1.42s |                 1 |     1.35s → 1.42s | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|   +5.1% | +69.34ms | 97.8% → 97.9% |     1.35s → 1.42s |                 1 |     1.35s → 1.42s | `run`                 | `Symfony\Component\Console\Command\Command`    |
|   +5.0% | +69.07ms |         99.5% |     1.37s → 1.44s |                 1 |     1.37s → 1.44s | `doRun`               | `Composer\Console\Application`                 |
|  +43.1% | +40.40ms |   6.8% → 9.2% |  93.7ms → 134.1ms |         618 → 624 |             0.2ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   +2.6% | +31.32ms | 87.6% → 85.5% |     1.21s → 1.24s |                 3 | 403.2ms → 413.6ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|   +2.2% | +24.35ms | 81.8% → 79.6% |     1.13s → 1.15s |         654 → 660 |             1.7ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|   +1.9% | +20.38ms | 77.6% → 75.3% |     1.07s → 1.09s |         654 → 660 |     1.6ms → 1.7ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +39.8% | +18.05ms |   3.3% → 4.4% |   45.3ms → 63.4ms |     2,485 → 2,509 |   18.2µs → 25.2µs | `normalizePath`       | `Composer\Util\Filesystem`                     |
|   +1.9% | +17.33ms | 64.6% → 62.7% | 892.7ms → 910.1ms | 107,467 → 109,496 |             8.3µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +26.0% | +16.45ms |   4.6% → 5.5% |   63.2ms → 79.6ms |         617 → 623 |             0.1ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |
| +348.4% | +16.45ms |   0.3% → 1.5% |    4.7ms → 21.2ms |     2,483 → 2,507 |     1.9µs → 8.4µs | `isAbsolutePath`      | `Composer\Util\Filesystem`                     |
|   +2.0% | +15.81ms | 57.5% → 55.9% | 794.7ms → 810.5ms | 110,607 → 112,666 |             7.2µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|   +2.1% | +13.70ms | 48.3% → 46.9% | 667.2ms → 680.9ms | 110,607 → 112,666 |             6.0µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|   +2.1% |  +9.15ms | 30.8% → 30.0% | 425.8ms → 434.9ms | 114,742 → 116,846 |             3.7µs | `match`               | `Composer\Pcre\Preg`                           |

###### Standard library

| Change |   Delta |           % |            Time |             Calls |            Mean | Function                | Location                     |
| -----: | ------: | ----------: | --------------: | ----------------: | --------------: | ----------------------- | ---------------------------- |
|  +8.5% | +3.99ms | 3.4% → 3.5% | 46.8ms → 50.8ms |     2,833 → 2,858 | 16.5µs → 17.8µs | `next`                  | `FilterIterator`             |
|  +7.4% | +2.19ms | 2.1% → 2.2% | 29.3ms → 31.5ms |         654 → 660 | 44.9µs → 47.8µs | `php_strip_whitespace`  | `<unknown>`                  |
|  +3.1% | +1.60ms | 3.8% → 3.7% | 52.2ms → 53.8ms | 116,194 → 118,310 |   0.4µs → 0.5µs | `preg_match`            | `<unknown>`                  |
| +83.4% | +1.26ms | 0.1% → 0.2% |   1.5ms → 2.8ms |     3,392 → 3,422 |   0.4µs → 0.8µs | `explode`               | `<unknown>`                  |
| +40.1% | +1.19ms | 0.2% → 0.3% |   3.0ms → 4.2ms |         837 → 844 |   3.5µs → 4.9µs | `isDir`                 | `SplFileInfo`                |
|  +7.2% | +0.79ms |        0.8% | 10.9ms → 11.7ms |   31,559 → 31,904 |   0.3µs → 0.4µs | `substr`                | `<unknown>`                  |
| +31.0% | +0.64ms | 0.1% → 0.2% |   2.0ms → 2.7ms |         149 → 150 | 13.8µs → 17.9µs | `getChildren`           | `RecursiveDirectoryIterator` |
| +36.8% | +0.57ms |        0.1% |   1.6ms → 2.1ms |         152 → 153 | 10.2µs → 13.9µs | `__construct`           | `RecursiveDirectoryIterator` |
| +22.7% | +0.46ms | 0.1% → 0.2% |   2.0ms → 2.5ms |         675 → 681 |   3.0µs → 3.6µs | `realpath`              | `<unknown>`                  |
| +14.1% | +0.41ms |        0.2% |   2.9ms → 3.3ms |     7,624 → 7,670 |           0.4µs | `strtr`                 | `<unknown>`                  |
| +20.8% | +0.37ms |        0.1% |   1.8ms → 2.1ms |                18 |           0.1ms | `stream_get_contents`   | `<unknown>`                  |
|  +5.8% | +0.35ms |        0.4% |   6.0ms → 6.4ms |   16,713 → 16,881 |           0.4µs | `strpos`                | `<unknown>`                  |
| +39.5% | +0.33ms |        0.1% |   0.8ms → 1.2ms |                 1 |   0.8ms → 1.2ms | `openssl_x509_parse`    | `<unknown>`                  |
|  +3.3% | +0.33ms |        0.7% | 10.2ms → 10.6ms |     1,460 → 1,376 |   7.0µs → 7.7µs | `preg_match_all`        | `<unknown>`                  |
| +29.0% | +0.23ms |        0.1% |   0.8ms → 1.0ms |         837 → 844 |   0.9µs → 1.2µs | `next`                  | `DirectoryIterator`          |
| +16.3% | +0.17ms |        0.1% |   1.1ms → 1.2ms |           43 → 48 | 24.7µs → 25.7µs | `stream_select`         | `<unknown>`                  |
|  +9.9% | +0.17ms |        0.1% |   1.7ms → 1.9ms |     4,732 → 4,786 |           0.4µs | `dirname`               | `<unknown>`                  |
|  +6.9% | +0.17ms |        0.2% |   2.4ms → 2.6ms |         161 → 162 | 14.9µs → 15.9µs | `rewind`                | `FilterIterator`             |
| +16.5% | +0.15ms |        0.1% |   0.9ms → 1.1ms |               240 |   3.9µs → 4.5µs | `file_exists`           | `<unknown>`                  |
|  +9.0% | +0.15ms |        0.1% |   1.7ms → 1.8ms |     3,198 → 3,228 |   0.5µs → 0.6µs | `preg_replace_callback` | `<unknown>`                  |

###### Compiler

|  Change |    Delta |            % |           Time | Calls |           Mean | Function                                  | Location    |
| ------: | -------: | -----------: | -------------: | ----: | -------------: | ----------------------------------------- | ----------- |
|  +59.3% |  +0.34ms | <0.1% → 0.1% |  0.6ms → 0.9ms |     1 |  0.6ms → 0.9ms | `load::process/Process.php`               | `<unknown>` |
|  +30.0% |  +0.29ms |         0.1% |  1.0ms → 1.3ms |     1 |  1.0ms → 1.3ms | `load::Repository/ComposerRepository.php` | `<unknown>` |
|  +34.8% |  +0.15ms |        <0.1% |  0.4ms → 0.6ms |     1 |  0.4ms → 0.6ms | `load::Plugin/PluginManager.php`          | `<unknown>` |
|  +39.0% |  +0.14ms |        <0.1% |  0.4ms → 0.5ms |     1 |  0.4ms → 0.5ms | `load::Command/CreateProjectCommand.php`  | `<unknown>` |
|  +20.4% |  +0.11ms |        <0.1% |  0.5ms → 0.7ms |     1 |  0.5ms → 0.7ms | `load::Command/DiagnoseCommand.php`       | `<unknown>` |
|  +17.6% |  +0.10ms |        <0.1% |  0.6ms → 0.7ms |     1 |  0.6ms → 0.7ms | `load::Http/CurlDownloader.php`           | `<unknown>` |
|  +45.5% |  +0.10ms |        <0.1% |  0.2ms → 0.3ms |     1 |  0.2ms → 0.3ms | `load::Util/AuthHelper.php`               | `<unknown>` |
| +336.4% |  +0.07ms |        <0.1% | 22.0µs → 0.1ms |     1 | 22.0µs → 0.1ms | `load::Plugin/CommandEvent.php`           | `<unknown>` |
|  +36.6% |  +0.06ms |        <0.1% |          0.2ms |     1 |          0.2ms | `load::Composer/Cache.php`                | `<unknown>` |
|  +81.3% |  +0.06ms |        <0.1% |          0.1ms |     2 | 37.5µs → 0.1ms | `load::Input/InputArgument.php`           | `<unknown>` |
|  +62.9% |  +0.06ms |        <0.1% |          0.1ms |     1 |          0.1ms | `load::src/PhpFileParser.php`             | `<unknown>` |
|  +25.5% |  +0.06ms |        <0.1% |  0.2ms → 0.3ms |     1 |  0.2ms → 0.3ms | `load::Command/UpdateCommand.php`         | `<unknown>` |
| +173.3% |  +0.05ms |        <0.1% | 30.0µs → 0.1ms |     1 | 30.0µs → 0.1ms | `load::finder/SplFileInfo.php`            | `<unknown>` |
| +231.8% |  +0.05ms |        <0.1% | 22.0µs → 0.1ms |     1 | 22.0µs → 0.1ms | `load::Plugin/PreCommandRunEvent.php`     | `<unknown>` |
|  +25.4% | +49.00µs |        <0.1% |          0.2ms |     1 |          0.2ms | `load::src/ClassMapGenerator.php`         | `<unknown>` |
|  +13.2% | +48.00µs |        <0.1% |          0.4ms |     1 |          0.4ms | `load::Downloader/GitDownloader.php`      | `<unknown>` |
|  +20.9% | +47.00µs |        <0.1% |  0.2ms → 0.3ms |     1 |  0.2ms → 0.3ms | `load::finder/Finder.php`                 | `<unknown>` |
|  +20.2% | +41.00µs |        <0.1% |          0.2ms |     1 |          0.2ms | `load::Util/Svn.php`                      | `<unknown>` |
|  +24.5% | +36.00µs |        <0.1% |  0.1ms → 0.2ms |     1 |  0.1ms → 0.2ms | `load::Downloader/VcsDownloader.php`      | `<unknown>` |
|  +18.4% | +35.00µs |        <0.1% |          0.2ms |     1 |          0.2ms | `load::Package/Package.php`               | `<unknown>` |

##### Improvements

Functions with the largest decrease in wall time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

###### Ours

| Change |   Delta |           % |            Time |         Calls |            Mean | Function                                                              | Location                                  |
| -----: | ------: | ----------: | --------------: | ------------: | --------------: | --------------------------------------------------------------------- | ----------------------------------------- |
| -24.3% | -3.38ms | 1.0% → 0.7% | 13.9ms → 10.5ms |             1 | 13.9ms → 10.5ms | `validateJsonSchema`                                                  | `Composer\Json\JsonFile`                  |
| -24.2% | -3.38ms | 1.0% → 0.7% | 13.9ms → 10.6ms |             1 | 13.9ms → 10.6ms | `validateSchema`                                                      | `Composer\Json\JsonFile`                  |
|  -8.0% | -3.36ms | 3.1% → 2.7% | 42.2ms → 38.8ms |             1 | 42.2ms → 38.8ms | `create`                                                              | `Composer\Factory`                        |
|  -8.0% | -3.36ms | 3.1% → 2.7% | 42.2ms → 38.8ms |             2 | 21.1ms → 19.4ms | `createComposer`                                                      | `Composer\Factory`                        |
|  -8.0% | -3.36ms | 3.1% → 2.7% | 42.2ms → 38.8ms |             1 | 42.2ms → 38.8ms | `getComposer`                                                         | `Composer\Console\Application`            |
|  -8.0% | -3.36ms | 3.1% → 2.7% | 42.2ms → 38.8ms |             1 | 42.2ms → 38.8ms | `tryComposer`                                                         | `Composer\Command\BaseCommand`            |
|  -7.7% | -3.28ms | 3.1% → 2.7% | 42.4ms → 39.1ms |             1 | 42.4ms → 39.1ms | `initialize`                                                          | `Composer\Command\BaseCommand`            |
| -20.4% | -2.45ms | 0.9% → 0.7% |  12.0ms → 9.6ms |             1 |  12.0ms → 9.6ms | `validate`                                                            | `JsonSchema\Validator`                    |
| -20.9% | -2.45ms | 0.8% → 0.6% |  11.7ms → 9.3ms |             1 |  11.7ms → 9.3ms | `check`                                                               | `JsonSchema\Constraints\SchemaConstraint` |
| -20.9% | -2.44ms | 0.8% → 0.6% |  11.7ms → 9.3ms |            45 |   0.3ms → 0.2ms | `checkUndefined`                                                      | `JsonSchema\Constraints\Constraint`       |
| -20.1% | -2.42ms | 0.9% → 0.7% |  12.0ms → 9.6ms |             1 |  12.0ms → 9.6ms | `check`                                                               | `JsonSchema\Validator`                    |
|  -6.1% | -2.20ms | 2.6% → 2.3% | 35.8ms → 33.6ms |           225 |   0.2ms → 0.1ms | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`       |
|  -5.4% | -2.09ms | 2.8% → 2.5% | 38.5ms → 36.5ms |           226 |           0.2ms | `loadClass`                                                           | `Composer\Autoload\ClassLoader`           |
| -65.0% | -1.42ms | 0.2% → 0.1% |   2.2ms → 0.8ms |       54 → 22 | 40.6µs → 34.8µs | `handle`                                                              | `Composer\Util\ErrorHandler`              |
| -21.2% | -1.37ms | 0.5% → 0.4% |   6.5ms → 5.1ms |             6 |   1.1ms → 0.9ms | `getSchema`                                                           | `JsonSchema\SchemaStorage`                |
| -20.7% | -1.37ms | 0.5% → 0.4% |   6.6ms → 5.2ms |             5 |   1.3ms → 1.0ms | `resolveRef`                                                          | `JsonSchema\SchemaStorage`                |
| -20.2% | -1.36ms | 0.5% → 0.4% |   6.8ms → 5.4ms |            53 |           0.1ms | `resolveRefSchema`                                                    | `JsonSchema\SchemaStorage`                |
| -20.2% | -1.34ms | 0.5% → 0.4% |   6.6ms → 5.3ms |             2 |   3.3ms → 2.6ms | `addSchema`                                                           | `JsonSchema\SchemaStorage`                |
| -20.3% | -1.22ms | 0.4% → 0.3% |   6.0ms → 4.8ms | 1,056 → 1,061 |   5.7µs → 4.5µs | `expandRefs`                                                          | `JsonSchema\SchemaStorage`                |
| -60.8% | -1.21ms |        0.1% |   2.0ms → 0.8ms |       57 → 25 | 34.8µs → 31.1µs | `writeError`                                                          | `Composer\IO\ConsoleIO`                   |

###### Standard library

| Change |    Delta |            % |            Time |         Calls |           Mean | Function                | Location                     |
| -----: | -------: | -----------: | --------------: | ------------: | -------------: | ----------------------- | ---------------------------- |
|  -6.1% |  -0.12ms |         0.1% |   1.9ms → 1.8ms |            10 |          0.2ms | `proc_open`             | `<unknown>`                  |
| -74.4% |  -0.10ms |        <0.1% |  0.1ms → 33.0µs |             1 | 0.1ms → 33.0µs | `unlink`                | `<unknown>`                  |
| -30.5% |  -0.09ms |        <0.1% |   0.3ms → 0.2ms |             5 | 0.1ms → 42.0µs | `json_decode`           | `<unknown>`                  |
| -36.4% |  -0.08ms |        <0.1% |   0.2ms → 0.1ms |            17 | 12.6µs → 8.0µs | `is_file`               | `<unknown>`                  |
| -12.9% |  -0.07ms |        <0.1% |           0.5ms | 1,425 → 1,430 |  0.4µs → 0.3µs | `is_object`             | `<unknown>`                  |
| -13.0% | -49.00µs |        <0.1% |   0.4ms → 0.3ms |     866 → 868 |          0.4µs | `property_exists`       | `<unknown>`                  |
|  -2.3% | -40.00µs |         0.1% |           1.7ms | 5,012 → 5,056 |          0.3µs | `current`               | `IteratorIterator`           |
| -10.9% | -36.00µs |        <0.1% |           0.3ms |     837 → 844 |  0.4µs → 0.3µs | `hasChildren`           | `RecursiveDirectoryIterator` |
|  -4.6% | -36.00µs |         0.1% |   0.8ms → 0.7ms | 2,179 → 2,198 |  0.4µs → 0.3µs | `key`                   | `IteratorIterator`           |
| -77.3% | -34.00µs |        <0.1% | 44.0µs → 10.0µs |       51 → 19 |  0.9µs → 0.5µs | `ini_get`               | `<unknown>`                  |
|  -4.5% | -32.00µs | 0.1% → <0.1% |           0.7ms | 1,674 → 1,688 |          0.4µs | `getFilename`           | `DirectoryIterator`          |
| -18.9% | -21.00µs |        <0.1% |           0.1ms |       31 → 32 |  3.6µs → 2.8µs | `proc_get_status`       | `<unknown>`                  |
| -32.8% | -19.00µs |        <0.1% |  0.1ms → 39.0µs |       67 → 35 |  0.9µs → 1.1µs | `filter_var`            | `<unknown>`                  |
| -23.4% | -18.00µs |        <0.1% |           0.1ms |     172 → 174 |  0.4µs → 0.3µs | `array_key_exists`      | `<unknown>`                  |
| -40.5% | -17.00µs |        <0.1% | 42.0µs → 25.0µs |       48 → 50 |  0.9µs → 0.5µs | `restore_error_handler` | `<unknown>`                  |
| -68.2% | -15.00µs |        <0.1% |  22.0µs → 7.0µs |       26 → 24 |  0.8µs → 0.3µs | `trim`                  | `<unknown>`                  |
|  -5.4% | -14.00µs |        <0.1% |   0.3ms → 0.2ms |            33 |  7.8µs → 7.4µs | `array_map`             | `<unknown>`                  |
| -38.2% | -13.00µs |        <0.1% | 34.0µs → 21.0µs |            68 |  0.5µs → 0.3µs | `__construct`           | `ReflectionProperty`         |
| -64.7% | -11.00µs |        <0.1% |  17.0µs → 6.0µs |       52 → 20 |          0.3µs | `is_iterable`           | `<unknown>`                  |
| -16.1% |  -9.00µs |        <0.1% |  0.1ms → 47.0µs |     152 → 153 |  0.4µs → 0.3µs | `getSubPath`            | `RecursiveDirectoryIterator` |

###### Compiler

| Change |   Delta |            % |           Time | Calls |           Mean | Function                                     | Location    |
| -----: | ------: | -----------: | -------------: | ----: | -------------: | -------------------------------------------- | ----------- |
| -51.4% | -0.76ms | 0.1% → <0.1% |  1.5ms → 0.7ms |     1 |  1.5ms → 0.7ms | `load::Autoload/AutoloadGenerator.php`       | `<unknown>` |
| -86.7% | -0.46ms |        <0.1% |  0.5ms → 0.1ms |     1 |  0.5ms → 0.1ms | `load::Constraints/Constraint.php`           | `<unknown>` |
| -70.3% | -0.27ms |        <0.1% |  0.4ms → 0.1ms |     1 |  0.4ms → 0.1ms | `load::Constraints/ObjectConstraint.php`     | `<unknown>` |
| -30.4% | -0.20ms |        <0.1% |  0.7ms → 0.5ms |     1 |  0.7ms → 0.5ms | `load::EventDispatcher/EventDispatcher.php`  | `<unknown>` |
| -42.7% | -0.20ms |        <0.1% |  0.5ms → 0.3ms |     1 |  0.5ms → 0.3ms | `load::src/VersionParser.php`                | `<unknown>` |
| -49.9% | -0.18ms |        <0.1% |  0.4ms → 0.2ms |     1 |  0.4ms → 0.2ms | `load::Loader/RootPackageLoader.php`         | `<unknown>` |
| -70.0% | -0.18ms |        <0.1% |  0.3ms → 0.1ms |     1 |  0.3ms → 0.1ms | `load::Downloader/FossilDownloader.php`      | `<unknown>` |
| -69.4% | -0.17ms |        <0.1% |  0.2ms → 0.1ms |     1 |  0.2ms → 0.1ms | `load::JsonSchema/SchemaStorage.php`         | `<unknown>` |
| -28.7% | -0.16ms |        <0.1% |  0.6ms → 0.4ms |     1 |  0.6ms → 0.4ms | `load::Util/Filesystem.php`                  | `<unknown>` |
| -91.2% | -0.15ms |        <0.1% | 0.2ms → 14.0µs |     1 | 0.2ms → 14.0µs | `load::Constraints/ConstraintInterface.php`  | `<unknown>` |
| -16.5% | -0.14ms | 0.1% → <0.1% |  0.8ms → 0.7ms |     1 |  0.8ms → 0.7ms | `load::console/Application.php`              | `<unknown>` |
| -63.5% | -0.13ms |        <0.1% |  0.2ms → 0.1ms |     1 |  0.2ms → 0.1ms | `load::Constraints/BaseConstraint.php`       | `<unknown>` |
| -36.2% | -0.12ms |        <0.1% |  0.3ms → 0.2ms |     1 |  0.3ms → 0.2ms | `load::Constraints/UndefinedConstraint.php`  | `<unknown>` |
| -44.4% | -0.11ms |        <0.1% |  0.3ms → 0.1ms |     1 |  0.3ms → 0.1ms | `load::Repository/RepositoryFactory.php`     | `<unknown>` |
| -44.9% | -0.11ms |        <0.1% |  0.2ms → 0.1ms |     1 |  0.2ms → 0.1ms | `load::Command/CheckPlatformReqsCommand.php` | `<unknown>` |
| -46.1% | -0.11ms |        <0.1% |  0.2ms → 0.1ms |     1 |  0.2ms → 0.1ms | `load::Archiver/ArchiveManager.php`          | `<unknown>` |
| -19.6% | -0.10ms |        <0.1% |  0.5ms → 0.4ms |     1 |  0.5ms → 0.4ms | `load::Loader/ValidatingArrayLoader.php`     | `<unknown>` |
| -63.4% | -0.10ms |        <0.1% |  0.2ms → 0.1ms |     1 |  0.2ms → 0.1ms | `load::Util/Loop.php`                        | `<unknown>` |
| -21.4% | -0.09ms |        <0.1% |  0.4ms → 0.3ms |     1 |  0.4ms → 0.3ms | `load::src/XdebugHandler.php`                | `<unknown>` |
| -59.6% | -0.08ms |        <0.1% |          0.1ms |     1 |          0.1ms | `load::Constraints/Factory.php`              | `<unknown>` |

##### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |    Delta |      % |          Time | Calls | Caller | Location                                    |
| -----: | -------: | -----: | ------------: | ----: | ------ | ------------------------------------------- |
|  +5.5% | +72.62ms | 100.0% | 1.31s → 1.38s |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |    Delta |      % |          Time | Calls | Caller    | Location                               |
| -----: | -------: | -----: | ------------: | ----: | --------- | -------------------------------------- |
|  +5.5% | +72.53ms | 100.0% | 1.31s → 1.38s |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |          Time | Calls | Caller | Location                       |
| -----: | -------: | -----: | ------------: | ----: | ------ | ------------------------------ |
|  +5.1% | +69.55ms | 100.0% | 1.38s → 1.45s |     1 | `run`  | `Composer\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |    Delta |      % |          Time | Calls | Caller   | Location    |
| -----: | -------: | -----: | ------------: | ----: | -------- | ----------- |
|  +5.1% | +69.55ms | 100.0% | 1.38s → 1.45s |     1 | `main()` | `<unknown>` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |          Time | Calls | Caller  | Location                       |
| -----: | -------: | -----: | ------------: | ----: | ------- | ------------------------------ |
|  +5.1% | +69.38ms | 100.0% | 1.35s → 1.42s |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |          Time | Calls | Caller  | Location                                |
| -----: | -------: | -----: | ------------: | ----: | ------- | --------------------------------------- |
|  +5.1% | +69.34ms | 100.0% | 1.35s → 1.42s |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |    Delta |      % |          Time | Calls | Caller         | Location                                |
| -----: | -------: | -----: | ------------: | ----: | -------------- | --------------------------------------- |
|  +5.1% | +69.34ms | 100.0% | 1.35s → 1.42s |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

| Change |    Delta |      % |          Time | Calls | Caller | Location                                |
| -----: | -------: | -----: | ------------: | ----: | ------ | --------------------------------------- |
|  +5.0% | +69.07ms | 100.0% | 1.37s → 1.44s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

| Change |    Delta |      % |             Time |     Calls | Caller | Location                              |
| -----: | -------: | -----: | ---------------: | --------: | ------ | ------------------------------------- |
| +43.1% | +40.40ms | 100.0% | 93.7ms → 134.1ms | 618 → 624 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |    Delta |      % |          Time | Calls | Caller | Location                              |
| -----: | -------: | -----: | ------------: | ----: | ------ | ------------------------------------- |
|  +2.6% | +31.32ms | 100.0% | 1.21s → 1.24s |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |    Delta |      % |          Time |     Calls | Caller      | Location                                       |
| -----: | -------: | -----: | ------------: | --------: | ----------- | ---------------------------------------------- |
|  +2.2% | +24.35ms | 100.0% | 1.13s → 1.15s | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |      % |          Time |     Calls | Caller        | Location                                   |
| -----: | -------: | -----: | ------------: | --------: | ------------- | ------------------------------------------ |
|  +1.9% | +20.38ms | 100.0% | 1.07s → 1.09s | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `normalizePath` (`Composer\Util\Filesystem`)

| Change |    Delta |             % |            Time |         Calls | Caller                 | Location                              |
| -----: | -------: | ------------: | --------------: | ------------: | ---------------------- | ------------------------------------- |
| +47.9% | +10.77ms | 49.6% → 52.5% | 22.5ms → 33.3ms | 1,234 → 1,246 | `findShortestPath`     | `Composer\Util\Filesystem`            |
| +32.3% |  +7.26ms | 49.6% → 46.9% | 22.5ms → 29.7ms | 1,235 → 1,247 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
|  +4.3% | +11.00µs |   0.6% → 0.4% |           0.3ms |            14 | `findShortestPathCode` | `Composer\Util\Filesystem`            |
|  +2.0% |  +2.00µs |          0.2% |           0.1ms |             2 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |     % |              Time |             Calls | Caller        | Location                                    |
| -----: | -------: | ----: | ----------------: | ----------------: | ------------- | ------------------------------------------- |
|  +2.0% | +17.41ms | 99.9% | 892.1ms → 909.5ms | 107,437 → 109,466 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
| -11.4% |  -0.07ms |  0.1% |             0.6ms |                30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `findShortestPath` (`Composer\Util\Filesystem`)

| Change |    Delta |      % |            Time |     Calls | Caller        | Location                              |
| -----: | -------: | -----: | --------------: | --------: | ------------- | ------------------------------------- |
| +26.0% | +16.45ms | 100.0% | 63.2ms → 79.6ms | 617 → 623 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

###### `isAbsolutePath` (`Composer\Util\Filesystem`)

|  Change |    Delta |             % |            Time |         Calls | Caller                 | Location                              |
| ------: | -------: | ------------: | --------------: | ------------: | ---------------------- | ------------------------------------- |
| +538.5% | +16.38ms | 64.4% → 91.7% |  3.0ms → 19.4ms | 1,235 → 1,247 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
|   +4.7% |  +0.08ms |  35.0% → 8.2% |           1.7ms | 1,234 → 1,246 | `findShortestPath`     | `Composer\Util\Filesystem`            |
|  -34.6% |  -9.00µs |   0.6% → 0.1% | 26.0µs → 17.0µs |            14 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |             % |              Time |             Calls | Caller            | Location                                       |
| -----: | -------: | ------------: | ----------------: | ----------------: | ----------------- | ---------------------------------------------- |
|  +1.7% | +13.37ms | 97.0% → 96.8% | 771.2ms → 784.5ms | 107,467 → 109,496 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| +13.0% |  +2.37ms |   2.3% → 2.5% |   18.2ms → 20.5ms |     2,485 → 2,509 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  +1.6% |  +0.09ms |          0.7% |             5.4ms |         654 → 660 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| -19.5% |  -8.00µs |         <0.1% |   41.0µs → 33.0µs |                 1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |      % |              Time |             Calls | Caller                | Location             |
| -----: | -------: | -----: | ----------------: | ----------------: | --------------------- | -------------------- |
|  +2.1% | +13.70ms | 100.0% | 667.2ms → 680.9ms | 110,607 → 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |   Delta |             % |              Time |             Calls | Caller              | Location             |
| -----: | ------: | ------------: | ----------------: | ----------------: | ------------------- | -------------------- |
|  +2.1% | +8.53ms | 96.3% → 96.2% | 410.0ms → 418.6ms | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  +4.0% | +0.62ms |   3.7% → 3.8% |   15.8ms → 16.4ms |     4,135 → 4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `next` (`FilterIterator`)

| Change |   Delta |             % |            Time |         Calls | Caller      | Location                                       |
| -----: | ------: | ------------: | --------------: | ------------: | ----------- | ---------------------------------------------- |
|  +8.5% | +3.99ms |        100.0% | 46.8ms → 50.8ms |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +9.7% | +3.82ms | 84.4% → 85.3% | 39.5ms → 43.3ms | 2,179 → 2,198 | `next`      | `FilterIterator`                               |

###### `php_strip_whitespace` (`<unknown>`)

| Change |   Delta |      % |            Time |     Calls | Caller        | Location                                   |
| -----: | ------: | -----: | --------------: | --------: | ------------- | ------------------------------------------ |
|  +7.4% | +2.19ms | 100.0% | 29.3ms → 31.5ms | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `preg_match` (`<unknown>`)

| Change |    Delta |             % |            Time |             Calls | Caller         | Location                                                       |
| -----: | -------: | ------------: | --------------: | ----------------: | -------------- | -------------------------------------------------------------- |
|  +2.7% |  +1.39ms | 97.5% → 97.2% | 50.9ms → 52.3ms | 114,742 → 116,846 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
| +16.6% |  +0.16ms |   1.8% → 2.0% |   0.9ms → 1.1ms |     1,342 → 1,354 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| +61.1% |  +0.06ms |   0.2% → 0.3% |   0.1ms → 0.2ms |                48 | `validateName` | `Symfony\Component\Console\Command\Command`                    |
| +48.5% | +16.00µs |          0.1% | 33.0µs → 49.0µs |                 1 | `check`        | `JsonSchema\Constraints\StringConstraint`                      |
| -16.7% | -16.00µs |   0.2% → 0.1% |           0.1ms |                 4 | `normalize`    | `Composer\Semver\VersionParser`                                |

###### `explode` (`<unknown>`)

|  Change |    Delta |             % |            Time |         Calls | Caller                | Location                                          |
| ------: | -------: | ------------: | --------------: | ------------: | --------------------- | ------------------------------------------------- |
| +120.8% |  +1.24ms | 67.6% → 81.4% |   1.0ms → 2.3ms | 2,485 → 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
|   +8.3% | +32.00µs | 25.4% → 15.0% |           0.4ms |     654 → 660 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|   -6.7% |  -5.00µs |   5.0% → 2.5% |           0.1ms |           194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|  -23.5% |  -4.00µs |   1.1% → 0.5% | 17.0µs → 13.0µs |            25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  +50.0% |  +3.00µs |   0.4% → 0.3% |   6.0µs → 9.0µs |            23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |

###### `isDir` (`SplFileInfo`)

| Change |   Delta |      % |          Time |     Calls | Caller   | Location                                                   |
| -----: | ------: | -----: | ------------: | --------: | -------- | ---------------------------------------------------------- |
| +40.1% | +1.19ms | 100.0% | 3.0ms → 4.2ms | 837 → 844 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

###### `substr` (`<unknown>`)

| Change |    Delta |             % |           Time |           Calls | Caller           | Location                                              |
| -----: | -------: | ------------: | -------------: | --------------: | ---------------- | ----------------------------------------------------- |
|  +7.3% |  +0.64ms | 80.6% → 80.7% |  8.8ms → 9.4ms | 25,610 → 26,003 | `clean`          | `Composer\ClassMapGenerator\PhpFileCleaner`           |
| +11.5% |  +0.07ms |   5.8% → 6.0% |  0.6ms → 0.7ms |   1,868 → 1,886 | `normalizePath`  | `Composer\Util\Filesystem`                            |
| -57.4% | -35.00µs |   0.6% → 0.2% | 0.1ms → 26.0µs |        156 → 60 | `formatAndWrap`  | `Symfony\Component\Console\Formatter\OutputFormatter` |
| +13.3% | +34.00µs |   2.4% → 2.5% |          0.3ms |       654 → 660 | `isAbsolutePath` | `Composer\ClassMapGenerator\ClassMapGenerator`        |
| +16.8% | +32.00µs |   1.7% → 1.9% |          0.2ms |       617 → 623 | `isAbsolutePath` | `Composer\Util\Filesystem`                            |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |   Delta |      % |          Time |     Calls | Caller        | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| +31.0% | +0.64ms | 100.0% | 2.0ms → 2.7ms | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `__construct` (`RecursiveDirectoryIterator`)

| Change |   Delta |      % |          Time |     Calls | Caller        | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| +36.8% | +0.57ms | 100.0% | 1.6ms → 2.1ms | 152 → 153 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `realpath` (`<unknown>`)

|  Change |   Delta |             % |          Time |     Calls | Caller           | Location                                       |
| ------: | ------: | ------------: | ------------: | --------: | ---------------- | ---------------------------------------------- |
|  +22.7% | +0.45ms | 99.0% → 98.9% | 2.0ms → 2.4ms | 657 → 663 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +100.0% | +3.00µs |   0.1% → 0.2% | 3.0µs → 6.0µs |         5 | `createComposer` | `Composer\Factory`                             |
|  +33.3% | +2.00µs |          0.3% | 6.0µs → 8.0µs |         6 | `dump`           | `Composer\Autoload\AutoloadGenerator`          |
|  -12.5% | -1.00µs |   0.4% → 0.3% | 8.0µs → 7.0µs |         1 | `translate`      | `JsonSchema\Uri\UriRetriever`                  |
| +100.0% | +1.00µs |  <0.1% → 0.1% | 1.0µs → 2.0µs |         1 | `validateCaFile` | `Composer\CaBundle\CaBundle`                   |

###### `strtr` (`<unknown>`)

| Change |    Delta |             % |            Time |         Calls | Caller             | Location                                              |
| -----: | -------: | ------------: | --------------: | ------------: | ------------------ | ----------------------------------------------------- |
| +30.8% |  +0.36ms | 39.6% → 45.4% |   1.2ms → 1.5ms | 3,475 → 3,517 | `findShortestPath` | `Composer\Util\Filesystem`                            |
|  +6.7% |  +0.06ms | 30.2% → 28.3% |           0.9ms | 2,485 → 2,509 | `normalizePath`    | `Composer\Util\Filesystem`                            |
| +10.4% | +28.00µs |   9.2% → 8.9% |           0.3ms |     619 → 625 | `addClass`         | `Composer\ClassMapGenerator\ClassMap`                 |
| -51.5% | -17.00µs |   1.1% → 0.5% | 33.0µs → 16.0µs |       52 → 20 | `formatAndWrap`    | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -56.0% | -14.00µs |   0.9% → 0.3% | 25.0µs → 11.0µs |            36 | `encodePath`       | `JsonSchema\Entity\JsonPointer`                       |

###### `stream_get_contents` (`<unknown>`)

| Change |   Delta |             % |          Time | Calls | Caller            | Location                             |
| -----: | ------: | ------------: | ------------: | ----: | ----------------- | ------------------------------------ |
| +21.1% | +0.37ms | 99.2% → 99.5% | 1.8ms → 2.1ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |
| -28.6% | -2.00µs |   0.4% → 0.2% | 7.0µs → 5.0µs |     8 | `getErrorOutput`  | `Symfony\Component\Process\Process`  |
| -28.6% | -2.00µs |   0.4% → 0.2% | 7.0µs → 5.0µs |     8 | `getOutput`       | `Symfony\Component\Process\Process`  |

###### `strpos` (`<unknown>`)

| Change |    Delta |             % |          Time |         Calls | Caller             | Location                                       |
| -----: | -------: | ------------: | ------------: | ------------: | ------------------ | ---------------------------------------------- |
|  +9.8% |  +0.16ms | 26.6% → 27.6% | 1.6ms → 1.8ms | 4,709 → 4,763 | `findShortestPath` | `Composer\Util\Filesystem`                     |
|  +7.7% |  +0.14ms | 29.3% → 29.8% | 1.8ms → 1.9ms | 4,970 → 5,018 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  +7.6% | +41.00µs |   8.9% → 9.1% | 0.5ms → 0.6ms | 1,308 → 1,320 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +3.2% | +35.00µs | 18.0% → 17.5% |         1.1ms | 3,100 → 3,130 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
|  -2.7% | -13.00µs |   8.1% → 7.4% |         0.5ms | 1,236 → 1,248 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator`          |

###### `openssl_x509_parse` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller           | Location                     |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ---------------------------- |
| +39.5% | +0.33ms | 100.0% | 0.8ms → 1.2ms |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle` |

###### `preg_match_all` (`<unknown>`)

| Change |    Delta |             % |            Time |         Calls | Caller                  | Location                                              |
| -----: | -------: | ------------: | --------------: | ------------: | ----------------------- | ----------------------------------------------------- |
|  +3.9% |  +0.39ms | 98.3% → 98.9% | 10.1ms → 10.4ms | 1,308 → 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
| -30.8% | -36.00µs |   1.1% → 0.8% |           0.1ms |       52 → 20 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -45.5% | -25.00µs |   0.5% → 0.3% |  0.1ms → 30.0µs |      100 → 36 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `next` (`DirectoryIterator`)

| Change |   Delta |      % |          Time |     Calls | Caller | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------ | -------------------------------------------------------------- |
| +29.0% | +0.23ms | 100.0% | 0.8ms → 1.0ms | 837 → 844 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `stream_select` (`<unknown>`)

| Change |    Delta |             % |            Time |   Calls | Caller         | Location                                        |
| -----: | -------: | ------------: | --------------: | ------: | -------------- | ----------------------------------------------- |
| +15.4% |  +0.16ms | 98.1% → 97.3% |   1.0ms → 1.2ms | 35 → 40 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes`     |
| +65.0% | +13.00µs |   1.9% → 2.7% | 20.0µs → 33.0µs |       8 | `write`        | `Symfony\Component\Process\Pipes\AbstractPipes` |

###### `dirname` (`<unknown>`)

|  Change |   Delta |             % |           Time |         Calls | Caller                      | Location                                       |
| ------: | ------: | ------------: | -------------: | ------------: | --------------------------- | ---------------------------------------------- |
|   +9.6% | +0.16ms | 99.1% → 98.8% |  1.7ms → 1.8ms | 4,709 → 4,763 | `findShortestPath`          | `Composer\Util\Filesystem`                     |
| +800.0% | +8.00µs |   0.1% → 0.5% |  1.0µs → 9.0µs |             1 | `getLoader`                 | `ComposerAutoloaderInitComposerPhar1724333316` |
|  -27.3% | -3.00µs |   0.6% → 0.4% | 11.0µs → 8.0µs |            14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                   |
| +100.0% | +2.00µs |   0.1% → 0.2% |  2.0µs → 4.0µs |             6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
| removed | -1.00µs |   0.1% → 0.0% |    1.0µs → 0ms |             1 | `findShortestPathCode`      | `Composer\Util\Filesystem`                     |

###### `rewind` (`FilterIterator`)

| Change |    Delta |             % |          Time |     Calls | Caller      | Location                                       |
| -----: | -------: | ------------: | ------------: | --------: | ----------- | ---------------------------------------------- |
| +47.2% |  +0.19ms | 16.5% → 22.7% | 0.4ms → 0.6ms |         3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +44.4% |  +0.15ms | 14.4% → 19.5% | 0.3ms → 0.5ms |        12 | `rewind`    | `FilterIterator`                               |
|  -1.1% | -22.00µs | 83.5% → 77.3% |         2.0ms | 146 → 147 | `next`      | `FilterIterator`                               |

###### `file_exists` (`<unknown>`)

|  Change |    Delta |             % |           Time | Calls | Caller                                            | Location                                 |
| ------: | -------: | ------------: | -------------: | ----: | ------------------------------------------------- | ---------------------------------------- |
|  +18.0% |  +0.15ms | 92.0% → 93.1% |  0.9ms → 1.0ms |   225 | `findFileWithExtension`                           | `Composer\Autoload\ClassLoader`          |
|     new | +25.00µs |   0.0% → 2.3% |   0ms → 25.0µs | 0 → 1 | `isDocker`                                        | `Composer\Util\Platform`                 |
| removed | -23.00µs |   2.5% → 0.0% |   23.0µs → 0ms | 1 → 0 | `doRun`                                           | `Composer\Console\Application`           |
|  -84.2% | -16.00µs |   2.1% → 0.3% | 19.0µs → 3.0µs |     1 | `{closure:Composer\Console\Application::doRun()}` | `Composer\Console\Application:353 → 349` |
| +125.0% |  +5.00µs |   0.4% → 0.8% |  4.0µs → 9.0µs |     1 | `includeIfExists`                                 | `<unknown>`                              |

###### `preg_replace_callback` (`<unknown>`)

| Change |    Delta |             % |           Time |         Calls | Caller                | Location                            |
| -----: | -------: | ------------: | -------------: | ------------: | --------------------- | ----------------------------------- |
|  +7.5% |  +0.12ms | 98.0% → 96.7% |  1.7ms → 1.8ms | 3,191 → 3,221 | `replaceCallback`     | `Composer\Pcre\Preg`                |
| +81.8% | +27.00µs |   2.0% → 3.3% | 33.0µs → 0.1ms |             7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `load::process/Process.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +59.3% | +0.34ms | 100.0% | 0.6ms → 0.9ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Repository/ComposerRepository.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +30.0% | +0.29ms | 100.0% | 1.0ms → 1.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/PluginManager.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +34.8% | +0.15ms | 100.0% | 0.4ms → 0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/CreateProjectCommand.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +39.0% | +0.14ms | 100.0% | 0.4ms → 0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/DiagnoseCommand.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +20.4% | +0.11ms | 100.0% | 0.5ms → 0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Http/CurlDownloader.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +17.6% | +0.10ms | 100.0% | 0.6ms → 0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/AuthHelper.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +45.5% | +0.10ms | 100.0% | 0.2ms → 0.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/CommandEvent.php` (`<unknown>`)

|  Change |   Delta |      % |           Time | Calls | Caller                                                                | Location                            |
| ------: | ------: | -----: | -------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +336.4% | +0.07ms | 100.0% | 22.0µs → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Composer/Cache.php` (`<unknown>`)

| Change |   Delta |      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +36.6% | +0.06ms | 100.0% | 0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Input/InputArgument.php` (`<unknown>`)

| Change |   Delta |      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +81.3% | +0.06ms | 100.0% | 0.1ms |     2 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/PhpFileParser.php` (`<unknown>`)

| Change |   Delta |      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +62.9% | +0.06ms | 100.0% | 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/UpdateCommand.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +25.5% | +0.06ms | 100.0% | 0.2ms → 0.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::finder/SplFileInfo.php` (`<unknown>`)

|  Change |   Delta |      % |           Time | Calls | Caller                                                                | Location                            |
| ------: | ------: | -----: | -------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +173.3% | +0.05ms | 100.0% | 30.0µs → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/PreCommandRunEvent.php` (`<unknown>`)

|  Change |   Delta |      % |           Time | Calls | Caller                                                                | Location                            |
| ------: | ------: | -----: | -------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +231.8% | +0.05ms | 100.0% | 22.0µs → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/ClassMapGenerator.php` (`<unknown>`)

| Change |    Delta |      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | -------: | -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +25.4% | +49.00µs | 100.0% | 0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/GitDownloader.php` (`<unknown>`)

| Change |    Delta |      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | -------: | -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +13.2% | +48.00µs | 100.0% | 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::finder/Finder.php` (`<unknown>`)

| Change |    Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | -------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +20.9% | +47.00µs | 100.0% | 0.2ms → 0.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Svn.php` (`<unknown>`)

| Change |    Delta |      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | -------: | -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +20.2% | +41.00µs | 100.0% | 0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/VcsDownloader.php` (`<unknown>`)

| Change |    Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | -------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +24.5% | +36.00µs | 100.0% | 0.1ms → 0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Package/Package.php` (`<unknown>`)

| Change |    Delta |      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | -------: | -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +18.4% | +35.00µs | 100.0% | 0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `validateJsonSchema` (`Composer\Json\JsonFile`)

| Change |   Delta |      % |            Time | Calls | Caller           | Location                 |
| -----: | ------: | -----: | --------------: | ----: | ---------------- | ------------------------ |
| -24.3% | -3.38ms | 100.0% | 13.9ms → 10.5ms |     1 | `validateSchema` | `Composer\Json\JsonFile` |

###### `validateSchema` (`Composer\Json\JsonFile`)

| Change |   Delta |      % |            Time | Calls | Caller           | Location           |
| -----: | ------: | -----: | --------------: | ----: | ---------------- | ------------------ |
| -24.2% | -3.38ms | 100.0% | 13.9ms → 10.6ms |     1 | `createComposer` | `Composer\Factory` |

###### `create` (`Composer\Factory`)

| Change |   Delta |      % |            Time | Calls | Caller        | Location                       |
| -----: | ------: | -----: | --------------: | ----: | ------------- | ------------------------------ |
|  -8.0% | -3.36ms | 100.0% | 42.2ms → 38.8ms |     1 | `getComposer` | `Composer\Console\Application` |

###### `createComposer` (`Composer\Factory`)

| Change |   Delta |           % |            Time | Calls | Caller                 | Location           |
| -----: | ------: | ----------: | --------------: | ----: | ---------------------- | ------------------ |
|  -8.0% | -3.36ms |      100.0% | 42.2ms → 38.8ms |     1 | `create`               | `Composer\Factory` |
| -70.9% | -0.11ms | 0.4% → 0.1% |  0.2ms → 44.0µs |     1 | `createGlobalComposer` | `Composer\Factory` |

###### `getComposer` (`Composer\Console\Application`)

| Change |   Delta |      % |            Time | Calls | Caller        | Location                       |
| -----: | ------: | -----: | --------------: | ----: | ------------- | ------------------------------ |
|  -8.0% | -3.36ms | 100.0% | 42.2ms → 38.8ms |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

| Change |   Delta |      % |            Time | Calls | Caller       | Location                       |
| -----: | ------: | -----: | --------------: | ----: | ------------ | ------------------------------ |
|  -8.0% | -3.36ms | 100.0% | 42.2ms → 38.8ms |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `initialize` (`Composer\Command\BaseCommand`)

| Change |   Delta |      % |            Time | Calls | Caller | Location                                    |
| -----: | ------: | -----: | --------------: | ----: | ------ | ------------------------------------------- |
|  -7.7% | -3.28ms | 100.0% | 42.4ms → 39.1ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `validate` (`JsonSchema\Validator`)

| Change |   Delta |      % |           Time | Calls | Caller  | Location               |
| -----: | ------: | -----: | -------------: | ----: | ------- | ---------------------- |
| -20.4% | -2.45ms | 100.0% | 12.0ms → 9.6ms |     1 | `check` | `JsonSchema\Validator` |

###### `check` (`JsonSchema\Constraints\SchemaConstraint`)

| Change |   Delta |      % |           Time | Calls | Caller     | Location               |
| -----: | ------: | -----: | -------------: | ----: | ---------- | ---------------------- |
| -20.9% | -2.45ms | 100.0% | 11.7ms → 9.3ms |     1 | `validate` | `JsonSchema\Validator` |

###### `checkUndefined` (`JsonSchema\Constraints\Constraint`)

| Change |   Delta |             % |           Time | Calls | Caller               | Location                                  |
| -----: | ------: | ------------: | -------------: | ----: | -------------------- | ----------------------------------------- |
| -20.9% | -2.44ms |        100.0% | 11.7ms → 9.3ms |     1 | `check`              | `JsonSchema\Constraints\SchemaConstraint` |
| -13.5% | -0.43ms | 27.3% → 29.9% |  3.2ms → 2.8ms |    44 | `validateProperties` | `JsonSchema\Constraints\ObjectConstraint` |

###### `check` (`JsonSchema\Validator`)

| Change |   Delta |      % |           Time | Calls | Caller               | Location                 |
| -----: | ------: | -----: | -------------: | ----: | -------------------- | ------------------------ |
| -20.1% | -2.42ms | 100.0% | 12.0ms → 9.6ms |     1 | `validateJsonSchema` | `Composer\Json\JsonFile` |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`Composer\Autoload\ClassLoader:575`)

| Change |   Delta |      % |            Time | Calls | Caller      | Location                        |
| -----: | ------: | -----: | --------------: | ----: | ----------- | ------------------------------- |
|  -6.1% | -2.20ms | 100.0% | 35.8ms → 33.6ms |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change |   Delta |             % |          Time | Calls | Caller                                                                | Location                                |
| -----: | ------: | ------------: | ------------: | ----: | --------------------------------------------------------------------- | --------------------------------------- |
| -30.4% | -1.35ms |  11.5% → 8.5% | 4.4ms → 3.1ms |    11 | `createComposer`                                                      | `Composer\Factory`                      |
| -41.0% | -0.74ms |   4.7% → 2.9% | 1.8ms → 1.1ms |     8 | `createInstanceFor`                                                   | `JsonSchema\Constraints\Factory`        |
| -78.1% | -0.69ms |   2.3% → 0.5% | 0.9ms → 0.2ms |     2 | `__construct`                                                         | `JsonSchema\Constraints\BaseConstraint` |
|  -6.8% | -0.46ms | 17.4% → 17.1% | 6.7ms → 6.2ms |    62 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`     |
| +32.8% | +0.35ms |   2.8% → 3.9% | 1.1ms → 1.4ms |     1 | `createRepository`                                                    | `Composer\Repository\RepositoryManager` |

###### `handle` (`Composer\Util\ErrorHandler`)

|  Change |   Delta |            % |        Time | Calls | Caller                                      | Location    |
| ------: | ------: | -----------: | ----------: | ----: | ------------------------------------------- | ----------- |
| removed | -0.41ms | 18.5% → 0.0% | 0.4ms → 0ms | 9 → 0 | `load::Constraints/Constraint.php`          | `<unknown>` |
| removed | -0.22ms | 10.2% → 0.0% | 0.2ms → 0ms | 5 → 0 | `load::Constraints/ObjectConstraint.php`    | `<unknown>` |
| removed | -0.13ms |  6.1% → 0.0% | 0.1ms → 0ms | 3 → 0 | `load::Constraints/ConstraintInterface.php` | `<unknown>` |
| removed | -0.13ms |  5.8% → 0.0% | 0.1ms → 0ms | 3 → 0 | `load::Constraints/BaseConstraint.php`      | `<unknown>` |
| removed | -0.11ms |  5.0% → 0.0% | 0.1ms → 0ms | 2 → 0 | `load::JsonSchema/SchemaStorage.php`        | `<unknown>` |

###### `getSchema` (`JsonSchema\SchemaStorage`)

| Change |   Delta |      % |          Time | Calls | Caller       | Location                   |
| -----: | ------: | -----: | ------------: | ----: | ------------ | -------------------------- |
| -21.2% | -1.37ms | 100.0% | 6.5ms → 5.1ms |     5 | `resolveRef` | `JsonSchema\SchemaStorage` |

###### `resolveRef` (`JsonSchema\SchemaStorage`)

| Change |   Delta |      % |          Time | Calls | Caller             | Location                   |
| -----: | ------: | -----: | ------------: | ----: | ------------------ | -------------------------- |
| -20.7% | -1.37ms | 100.0% | 6.6ms → 5.2ms |     5 | `resolveRefSchema` | `JsonSchema\SchemaStorage` |

###### `resolveRefSchema` (`JsonSchema\SchemaStorage`)

| Change |   Delta |           % |            Time | Calls | Caller           | Location                            |
| -----: | ------: | ----------: | --------------: | ----: | ---------------- | ----------------------------------- |
| -20.2% | -1.36ms |      100.0% |   6.8ms → 5.4ms |    45 | `checkUndefined` | `JsonSchema\Constraints\Constraint` |
|  -5.0% | -1.00µs | 0.3% → 0.4% | 20.0µs → 19.0µs |     8 | `resolveRef`     | `JsonSchema\SchemaStorage`          |

###### `addSchema` (`JsonSchema\SchemaStorage`)

| Change |    Delta |             % |          Time | Calls | Caller      | Location                   |
| -----: | -------: | ------------: | ------------: | ----: | ----------- | -------------------------- |
| -21.2% |  -1.37ms | 97.7% → 96.6% | 6.5ms → 5.1ms |     1 | `getSchema` | `JsonSchema\SchemaStorage` |
| +20.5% | +31.00µs |   2.3% → 3.4% |         0.2ms |     1 | `validate`  | `JsonSchema\Validator`     |

###### `expandRefs` (`JsonSchema\SchemaStorage`)

| Change |   Delta |             % |          Time |         Calls | Caller       | Location                   |
| -----: | ------: | ------------: | ------------: | ------------: | ------------ | -------------------------- |
| -21.3% | -1.25ms | 97.5% → 96.3% | 5.9ms → 4.6ms | 1,054 → 1,059 | `expandRefs` | `JsonSchema\SchemaStorage` |
| -20.3% | -1.22ms |        100.0% | 6.0ms → 4.8ms |             2 | `addSchema`  | `JsonSchema\SchemaStorage` |

###### `writeError` (`Composer\IO\ConsoleIO`)

| Change |   Delta |             % |           Time |   Calls | Caller                 | Location                              |
| -----: | ------: | ------------: | -------------: | ------: | ---------------------- | ------------------------------------- |
| -66.0% | -1.21ms | 92.0% → 79.8% |  1.8ms → 0.6ms | 47 → 15 | `handle`               | `Composer\Util\ErrorHandler`          |
|  +8.9% | +7.00µs |  4.0% → 11.1% |          0.1ms |       2 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
| -30.8% | -4.00µs |   0.7% → 1.2% | 13.0µs → 9.0µs |       2 | `doRun`                | `Composer\Console\Application`        |
|  -6.8% | -4.00µs |   3.0% → 7.1% |          0.1ms |       4 | `log`                  | `Composer\IO\BaseIO`                  |
| -20.0% | -1.00µs |   0.3% → 0.5% |  5.0µs → 4.0µs |       1 | `createGlobalComposer` | `Composer\Factory`                    |

###### `proc_open` (`<unknown>`)

| Change |   Delta |             % |          Time | Calls | Caller            | Location                             |
| -----: | ------: | ------------: | ------------: | ----: | ----------------- | ------------------------------------ |
| -13.9% | -0.22ms | 82.9% → 76.0% | 1.6ms → 1.4ms |     8 | `start`           | `Symfony\Component\Process\Process`  |
| +31.5% | +0.10ms | 17.1% → 24.0% | 0.3ms → 0.4ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `unlink` (`<unknown>`)

| Change |   Delta |      % |           Time | Calls | Caller                                            | Location                                 |
| -----: | ------: | -----: | -------------: | ----: | ------------------------------------------------- | ---------------------------------------- |
| -74.4% | -0.10ms | 100.0% | 0.1ms → 33.0µs |     1 | `{closure:Composer\Console\Application::doRun()}` | `Composer\Console\Application:353 → 349` |

###### `json_decode` (`<unknown>`)

| Change |   Delta |             % |            Time | Calls | Caller       | Location                       |
| -----: | ------: | ------------: | --------------: | ----: | ------------ | ------------------------------ |
| -35.6% | -0.10ms | 93.0% → 86.2% |   0.3ms → 0.2ms |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever`  |
| +41.7% | +5.00µs |   4.0% → 8.1% | 12.0µs → 17.0µs |     2 | `parseJson`  | `Composer\Json\JsonFile`       |
| +60.0% | +3.00µs |   1.7% → 3.8% |   5.0µs → 8.0µs |     1 | `doRun`      | `Composer\Console\Application` |

###### `is_file` (`<unknown>`)

|  Change |    Delta |             % |            Time | Calls | Caller           | Location                                       |
| ------: | -------: | ------------: | --------------: | ----: | ---------------- | ---------------------------------------------- |
|  -85.1% |  -0.10ms | 53.3% → 12.5% |  0.1ms → 17.0µs |     1 | `createComposer` | `Composer\Factory`                             |
| +120.0% | +12.00µs |  4.7% → 16.2% | 10.0µs → 22.0µs |     3 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +23.9% | +11.00µs | 21.5% → 41.9% |  46.0µs → 0.1ms |     2 | `isFile`         | `Composer\CaBundle\CaBundle`                   |
|  -11.1% |  -4.00µs | 16.8% → 23.5% | 36.0µs → 32.0µs |     9 | `exists`         | `Composer\Json\JsonFile`                       |
|  -20.0% |  -1.00µs |   2.3% → 2.9% |   5.0µs → 4.0µs |     1 | `doRun`          | `Composer\Console\Application`                 |

###### `is_object` (`<unknown>`)

|  Change |   Delta |             % |            Time |         Calls | Caller                  | Location                                          |
| ------: | ------: | ------------: | --------------: | ------------: | ----------------------- | ------------------------------------------------- |
|  -18.2% | -0.08ms | 79.6% → 74.7% |           0.4ms | 1,056 → 1,061 | `expandRefs`            | `JsonSchema\SchemaStorage`                        |
| +350.0% | +7.00µs |   0.4% → 1.9% |   2.0µs → 9.0µs |            15 | `getCallbackIdentifier` | `Composer\EventDispatcher\EventDispatcher`        |
|  -21.1% | -4.00µs |   3.5% → 3.2% | 19.0µs → 15.0µs |            45 | `check`                 | `JsonSchema\Constraints\UndefinedConstraint`      |
|  +14.3% | +4.00µs |   5.1% → 6.8% | 28.0µs → 32.0µs |           100 | `getProperty`           | `JsonSchema\Constraints\ObjectConstraint`         |
|  -28.6% | -4.00µs |   2.6% → 2.1% | 14.0µs → 10.0µs |            45 | `isObject`              | `JsonSchema\Constraints\TypeCheck\LooseTypeCheck` |

###### `property_exists` (`<unknown>`)

|  Change |   Delta |             % |            Time |     Calls | Caller        | Location                                  |
| ------: | ------: | ------------: | --------------: | --------: | ------------- | ----------------------------------------- |
|  -17.8% | -0.05ms | 80.6% → 76.1% |   0.3ms → 0.2ms | 702 → 704 | `expandRefs`  | `JsonSchema\SchemaStorage`                |
|  +12.5% | +5.00µs | 10.6% → 13.8% | 40.0µs → 45.0µs |       100 | `getProperty` | `JsonSchema\Constraints\ObjectConstraint` |
| +100.0% | +1.00µs |   0.3% → 0.6% |   1.0µs → 2.0µs |         2 | `addSchema`   | `JsonSchema\SchemaStorage`                |
|  -50.0% | -1.00µs |   0.5% → 0.3% |   2.0µs → 1.0µs |         1 | `validate`    | `JsonSchema\Validator`                    |

###### `current` (`IteratorIterator`)

|  Change |    Delta |             % |          Time |         Calls | Caller      | Location                                                   |
| ------: | -------: | ------------: | ------------: | ------------: | ----------- | ---------------------------------------------------------- |
|   -6.1% | -47.00µs | 45.2% → 43.5% | 0.8ms → 0.7ms | 2,167 → 2,186 | `next`      | `FilterIterator`                                           |
|  -15.4% | -38.00µs | 14.4% → 12.5% |         0.2ms |     688 → 694 | `accept`    | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |
|  +15.0% | +37.00µs | 14.4% → 17.0% | 0.2ms → 0.3ms |     837 → 844 | `accept`    | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |
|   +2.8% |  +6.00µs | 12.6% → 13.3% |         0.2ms |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator`             |
| +200.0% |  +4.00µs |   0.1% → 0.4% | 2.0µs → 6.0µs |            12 | `rewind`    | `FilterIterator`                                           |

###### `hasChildren` (`RecursiveDirectoryIterator`)

| Change |    Delta |      % |  Time |     Calls | Caller        | Location                                                       |
| -----: | -------: | -----: | ----: | --------: | ------------- | -------------------------------------------------------------- |
| -10.9% | -36.00µs | 100.0% | 0.3ms | 837 → 844 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `key` (`IteratorIterator`)

| Change |    Delta |             % |          Time |         Calls | Caller   | Location         |
| -----: | -------: | ------------: | ------------: | ------------: | -------- | ---------------- |
|  -5.0% | -39.00µs | 99.5% → 99.1% | 0.8ms → 0.7ms | 2,167 → 2,186 | `next`   | `FilterIterator` |
| +75.0% |  +3.00µs |   0.5% → 0.9% | 4.0µs → 7.0µs |            12 | `rewind` | `FilterIterator` |

###### `ini_get` (`<unknown>`)

|  Change |    Delta |             % |           Time |   Calls | Caller     | Location                       |
| ------: | -------: | ------------: | -------------: | ------: | ---------- | ------------------------------ |
|  -71.4% | -20.00µs | 63.6% → 80.0% | 28.0µs → 8.0µs | 48 → 16 | `handle`   | `Composer\Util\ErrorHandler`   |
| removed | -15.00µs |  34.1% → 0.0% |   15.0µs → 0ms |   1 → 0 | `doRun`    | `Composer\Console\Application` |
|     new |  +1.00µs |  0.0% → 10.0% |    0ms → 1.0µs |   0 → 1 | `isDocker` | `Composer\Util\Platform`       |

###### `getFilename` (`DirectoryIterator`)

| Change |    Delta |             % |  Time |     Calls | Caller    | Location                                                           |
| -----: | -------: | ------------: | ----: | --------: | --------- | ------------------------------------------------------------------ |
|  -4.8% | -16.00µs | 46.8% → 46.7% | 0.3ms | 837 → 844 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  -4.2% | -16.00µs | 53.2% → 53.3% | 0.4ms | 837 → 844 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `proc_get_status` (`<unknown>`)

| Change |    Delta |      % |  Time |   Calls | Caller         | Location                            |
| -----: | -------: | -----: | ----: | ------: | -------------- | ----------------------------------- |
| -18.9% | -21.00µs | 100.0% | 0.1ms | 31 → 32 | `updateStatus` | `Symfony\Component\Process\Process` |

###### `filter_var` (`<unknown>`)

| Change |    Delta |             % |            Time |   Calls | Caller    | Location                     |
| -----: | -------: | ------------: | --------------: | ------: | --------- | ---------------------------- |
| -43.3% | -13.00µs | 51.7% → 43.6% | 30.0µs → 17.0µs |      19 | `resolve` | `JsonSchema\Uri\UriResolver` |
| -21.4% |  -6.00µs | 48.3% → 56.4% | 28.0µs → 22.0µs | 48 → 16 | `handle`  | `Composer\Util\ErrorHandler` |

###### `array_key_exists` (`<unknown>`)

|  Change |    Delta |             % |            Time |     Calls | Caller        | Location                        |
| ------: | -------: | ------------: | --------------: | --------: | ------------- | ------------------------------- |
|  -23.4% | -11.00µs |         61.0% | 47.0µs → 36.0µs | 105 → 107 | `getEnv`      | `Composer\Util\Platform`        |
|  -42.9% |  -6.00µs | 18.2% → 13.6% |  14.0µs → 8.0µs |        25 | `__construct` | `JsonSchema\Entity\JsonPointer` |
|  -13.3% |  -2.00µs | 19.5% → 22.0% | 15.0µs → 13.0µs |        36 | `generate`    | `JsonSchema\Uri\UriResolver`    |
| +100.0% |  +1.00µs |   1.3% → 3.4% |   1.0µs → 2.0µs |         6 | `getSchema`   | `JsonSchema\SchemaStorage`      |

###### `restore_error_handler` (`<unknown>`)

|  Change |    Delta |             % |            Time |   Calls | Caller         | Location                                    |
| ------: | -------: | ------------: | --------------: | ------: | -------------- | ------------------------------------------- |
|  -40.0% | -16.00µs | 95.2% → 96.0% | 40.0µs → 24.0µs | 46 → 48 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |
| removed |  -1.00µs |   2.4% → 0.0% |     1.0µs → 0ms |       1 | `doRun`        | `Composer\Console\Application`              |

###### `trim` (`<unknown>`)

| Change |    Delta |             % |           Time | Calls | Caller                | Location                        |
| -----: | -------: | ------------: | -------------: | ----: | --------------------- | ------------------------------- |
| -71.4% | -15.00µs | 95.5% → 85.7% | 21.0µs → 6.0µs |    23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer` |

###### `array_map` (`<unknown>`)

| Change |    Delta |             % |            Time | Calls | Caller                | Location                                       |
| -----: | -------: | ------------: | --------------: | ----: | --------------------- | ---------------------------------------------- |
| -28.9% | -35.00µs | 46.9% → 35.2% |           0.1ms |    19 | `encodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                |
| +10.1% | +11.00µs | 42.2% → 49.2% |           0.1ms |     9 | `create`              | `Seld\Signal\SignalHandler`                    |
| +46.7% |  +7.00µs |   5.8% → 9.0% | 15.0µs → 22.0µs |     1 | `start`               | `Symfony\Component\Process\Process`            |
| +25.0% |  +3.00µs |   4.7% → 6.1% | 12.0µs → 15.0µs |     3 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `__construct` (`ReflectionProperty`)

| Change |   Delta |             % |            Time | Calls | Caller                  | Location                                    |
| -----: | ------: | ------------: | --------------: | ----: | ----------------------- | ------------------------------------------- |
| -38.9% | -7.00µs | 52.9% → 52.4% | 18.0µs → 11.0µs |    34 | `getDefaultName`        | `Symfony\Component\Console\Command\Command` |
| -37.5% | -6.00µs | 47.1% → 47.6% | 16.0µs → 10.0µs |    34 | `getDefaultDescription` | `Symfony\Component\Console\Command\Command` |

###### `is_iterable` (`<unknown>`)

| Change |    Delta |      % |           Time |   Calls | Caller  | Location                                  |
| -----: | -------: | -----: | -------------: | ------: | ------- | ----------------------------------------- |
| -64.7% | -11.00µs | 100.0% | 17.0µs → 6.0µs | 52 → 20 | `write` | `Symfony\Component\Console\Output\Output` |

###### `getSubPath` (`RecursiveDirectoryIterator`)

| Change |   Delta |      % |           Time |     Calls | Caller    | Location                                                       |
| -----: | ------: | -----: | -------------: | --------: | --------- | -------------------------------------------------------------- |
| -16.1% | -9.00µs | 100.0% | 0.1ms → 47.0µs | 152 → 153 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `load::Autoload/AutoloadGenerator.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -51.4% | -0.76ms | 100.0% | 1.5ms → 0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/Constraint.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -86.7% | -0.46ms | 100.0% | 0.5ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/ObjectConstraint.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -70.3% | -0.27ms | 100.0% | 0.4ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::EventDispatcher/EventDispatcher.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -30.4% | -0.20ms | 100.0% | 0.7ms → 0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/VersionParser.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -42.7% | -0.20ms | 100.0% | 0.5ms → 0.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Loader/RootPackageLoader.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -49.9% | -0.18ms | 100.0% | 0.4ms → 0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/FossilDownloader.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -70.0% | -0.18ms | 100.0% | 0.3ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::JsonSchema/SchemaStorage.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -69.4% | -0.17ms | 100.0% | 0.2ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Filesystem.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -28.7% | -0.16ms | 100.0% | 0.6ms → 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/ConstraintInterface.php` (`<unknown>`)

| Change |   Delta |      % |           Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | -------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -91.2% | -0.15ms | 100.0% | 0.2ms → 14.0µs |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::console/Application.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -16.5% | -0.14ms | 100.0% | 0.8ms → 0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/BaseConstraint.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -63.5% | -0.13ms | 100.0% | 0.2ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/UndefinedConstraint.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -36.2% | -0.12ms | 100.0% | 0.3ms → 0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Repository/RepositoryFactory.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -44.4% | -0.11ms | 100.0% | 0.3ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/CheckPlatformReqsCommand.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -44.9% | -0.11ms | 100.0% | 0.2ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Archiver/ArchiveManager.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -46.1% | -0.11ms | 100.0% | 0.2ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -19.6% | -0.10ms | 100.0% | 0.5ms → 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Loop.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -63.4% | -0.10ms | 100.0% | 0.2ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/XdebugHandler.php` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -21.4% | -0.09ms | 100.0% | 0.4ms → 0.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/Factory.php` (`<unknown>`)

| Change |   Delta |      % |  Time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ----: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -59.6% | -0.08ms | 100.0% | 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|  Change |    Delta |      % |           Time | Calls | Callee                     | Location                                |
| ------: | -------: | -----: | -------------: | ----: | -------------------------- | --------------------------------------- |
|   +5.5% | +72.53ms | 100.0% |  1.31s → 1.38s |     1 | `dump`                     | `Composer\Autoload\AutoloadGenerator`   |
| +194.9% |  +0.08ms |  <0.1% | 39.0µs → 0.1ms |     1 | `loadClass`                | `Composer\Autoload\ClassLoader`         |
|  +10.9% |  +6.00µs |  <0.1% |          0.1ms |     9 | `getOption`                | `Symfony\Component\Console\Input\Input` |
| +400.0% |  +4.00µs |  <0.1% |  1.0µs → 5.0µs |     1 | `setClassMapAuthoritative` | `Composer\Autoload\AutoloadGenerator`   |
|   -2.2% |  -3.00µs |  <0.1% |          0.1ms |     2 | `write`                    | `Composer\IO\ConsoleIO`                 |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|  Change |    Delta |             % |             Time |     Calls | Callee                      | Location                                       |
| ------: | -------: | ------------: | ---------------: | --------: | --------------------------- | ---------------------------------------------- |
|  +43.1% | +40.40ms |   7.2% → 9.7% | 93.7ms → 134.1ms | 618 → 624 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|   +2.6% | +31.32ms | 92.4% → 89.9% |    1.21s → 1.24s |         3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +18.6% |  +0.11ms |  <0.1% → 0.1% |    0.6ms → 0.7ms |         6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
| +104.8% |  +0.07ms |         <0.1% |            0.1ms |         2 | `ensureDirectoryExists`     | `Composer\Util\Filesystem`                     |
|  +28.8% |  +0.06ms |         <0.1% |    0.2ms → 0.3ms |         2 | `dispatchScript`            | `Composer\EventDispatcher\EventDispatcher`     |

###### `run` (`Symfony\Component\Console\Application`)

| Change |    Delta |     % |          Time | Calls | Callee        | Location                                |
| -----: | -------: | ----: | ------------: | ----: | ------------- | --------------------------------------- |
|  +5.0% | +69.07ms | 99.8% | 1.37s → 1.44s |     1 | `doRun`       | `Composer\Console\Application`          |
| +51.9% |  +0.60ms |  0.1% | 1.1ms → 1.7ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
| -12.2% |  -0.13ms |  0.1% | 1.0ms → 0.9ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
| +12.2% |  +9.00µs | <0.1% |         0.1ms |     1 | `configureIO` | `Symfony\Component\Console\Application` |
| -28.6% |  -2.00µs | <0.1% | 7.0µs → 5.0µs |     2 | `putenv`      | `<unknown>`                             |

###### `run` (`Composer\Console\Application`)

| Change |    Delta |      % |          Time | Calls | Callee | Location                                |
| -----: | -------: | -----: | ------------: | ----: | ------ | --------------------------------------- |
|  +5.1% | +69.55ms | 100.0% | 1.38s → 1.45s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `main()` (`<unknown>`)

| Change |    Delta |             % |          Time | Calls | Callee            | Location                                  |
| -----: | -------: | ------------: | ------------: | ----: | ----------------- | ----------------------------------------- |
|  +5.1% | +69.55ms | 99.6% → 99.7% | 1.38s → 1.45s |     1 | `run`             | `Composer\Console\Application`            |
| -12.5% |  -0.25ms |          0.1% | 2.0ms → 1.8ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
| +17.6% |  +0.16ms |          0.1% | 0.9ms → 1.1ms |     1 | `__construct`     | `Composer\Console\Application`            |
|  +6.8% |  +0.08ms |          0.1% | 1.2ms → 1.3ms |     1 | `includeIfExists` | `<unknown>`                               |
|  -6.8% | -40.00µs |         <0.1% | 0.6ms → 0.5ms |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |          Time | Calls | Callee               | Location                                     |
| -----: | -------: | -----: | ------------: | ----: | -------------------- | -------------------------------------------- |
|  +5.1% | +69.34ms | 100.0% | 1.35s → 1.42s |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
| +22.0% | +20.00µs |  <0.1% |         0.1ms |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
|  +3.5% | +12.00µs |  <0.1% | 0.3ms → 0.4ms |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
| +50.0% |  +1.00µs |  <0.1% | 2.0µs → 3.0µs |     1 | `getCommandName`     | `Symfony\Component\Console\Application`      |
| +12.5% |  +1.00µs |  <0.1% | 8.0µs → 9.0µs |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |          Time | Calls | Callee        | Location                                     |
| -----: | -------: | -----: | ------------: | ----: | ------------- | -------------------------------------------- |
|  +5.1% | +69.34ms | 100.0% | 1.35s → 1.42s |     1 | `run`         | `Symfony\Component\Console\Command\Command`  |
| +50.0% |  +2.00µs |  <0.1% | 4.0µs → 6.0µs |     1 | `getIterator` | `Symfony\Component\Console\Helper\HelperSet` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |    Delta |             % |            Time | Calls | Callee                       | Location                                    |
| -----: | -------: | ------------: | --------------: | ----: | ---------------------------- | ------------------------------------------- |
|  +5.5% | +72.62ms | 96.8% → 97.2% |   1.31s → 1.38s |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  -7.7% |  -3.28ms |   3.1% → 2.8% | 42.4ms → 39.1ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
|  -2.3% |  -6.00µs |         <0.1% |           0.3ms |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| +25.0% |  +2.00µs |         <0.1% |  8.0µs → 10.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |
|  +3.0% |  +1.00µs |         <0.1% | 33.0µs → 34.0µs |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |

###### `doRun` (`Composer\Console\Application`)

| Change |    Delta |             % |            Time | Calls | Callee      | Location                                |
| -----: | -------: | ------------: | --------------: | ----: | ----------- | --------------------------------------- |
|  +5.1% | +69.38ms | 98.4% → 98.5% |   1.35s → 1.42s |     1 | `doRun`     | `Symfony\Component\Console\Application` |
| -12.2% |  -0.33ms |          0.2% |   2.7ms → 2.3ms |     9 | `loadClass` | `Composer\Autoload\ClassLoader`         |
|  +1.0% |  +0.18ms |          1.3% | 18.3ms → 18.5ms |     2 | `find`      | `Symfony\Component\Console\Application` |
| -25.9% |  -0.12ms |         <0.1% |   0.5ms → 0.3ms |     2 | `call`      | `Composer\Util\Silencer`                |
|    new | +30.00µs |  0.0% → <0.1% |    0ms → 30.0µs | 0 → 1 | `isDocker`  | `Composer\Util\Platform`                |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|  Change |    Delta |             % |            Time |         Calls | Callee             | Location                   |
| ------: | -------: | ------------: | --------------: | ------------: | ------------------ | -------------------------- |
|  +26.0% | +16.45ms | 67.4% → 59.4% | 63.2ms → 79.6ms |     617 → 623 | `findShortestPath` | `Composer\Util\Filesystem` |
| +538.5% | +16.38ms |  3.2% → 14.5% |  3.0ms → 19.4ms | 1,235 → 1,247 | `isAbsolutePath`   | `Composer\Util\Filesystem` |
|  +32.3% |  +7.26ms | 24.0% → 22.2% | 22.5ms → 29.7ms | 1,235 → 1,247 | `normalizePath`    | `Composer\Util\Filesystem` |
|  +23.9% |  +0.08ms |          0.3% |   0.3ms → 0.4ms |     618 → 624 | `var_export`       | `<unknown>`                |
|   -2.7% | -13.00µs |   0.5% → 0.4% |           0.5ms | 1,236 → 1,248 | `strpos`           | `<unknown>`                |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |    Delta |             % |            Time |     Calls | Callee          | Location                                       |
| -----: | -------: | ------------: | --------------: | --------: | --------------- | ---------------------------------------------- |
|  +2.2% | +24.35ms | 93.4% → 93.0% |   1.13s → 1.15s | 654 → 660 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +8.5% |  +3.99ms |   3.9% → 4.1% | 46.8ms → 50.8ms | 654 → 660 | `next`          | `FilterIterator`                               |
|  +6.0% |  +0.83ms |          1.2% | 13.9ms → 14.8ms | 654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +22.7% |  +0.45ms |          0.2% |   2.0ms → 2.4ms | 657 → 663 | `realpath`      | `<unknown>`                                    |
| +47.2% |  +0.19ms |         <0.1% |   0.4ms → 0.6ms |         3 | `rewind`        | `FilterIterator`                               |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |    Delta |             % |            Time |     Calls | Callee                 | Location                                    |
| -----: | -------: | ------------: | --------------: | --------: | ---------------------- | ------------------------------------------- |
|  +1.9% | +20.38ms | 94.8% → 94.6% |   1.07s → 1.09s | 654 → 660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +7.4% |  +2.19ms |   2.6% → 2.7% | 29.3ms → 31.5ms | 654 → 660 | `php_strip_whitespace` | `<unknown>`                                 |
|  +3.7% |  +0.46ms |          1.1% | 12.2ms → 12.7ms | 654 → 660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  +4.5% |  +0.26ms |          0.5% |   5.8ms → 6.0ms | 654 → 660 | `matchAll`             | `Composer\Pcre\Preg`                        |
| +18.3% |  +0.08ms |         <0.1% |   0.4ms → 0.5ms | 654 → 660 | `getExtraTypes`        | `Composer\ClassMapGenerator\PhpFileParser`  |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |             % |              Time |             Calls | Callee       | Location                                    |
| -----: | -------: | ------------: | ----------------: | ----------------: | ------------ | ------------------------------------------- |
|  +2.0% | +17.41ms | 83.2% → 83.3% | 892.1ms → 909.5ms | 107,437 → 109,466 | `match`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +7.3% |  +0.64ms |   0.8% → 0.9% |     8.8ms → 9.4ms |   25,610 → 26,003 | `substr`     | `<unknown>`                                 |
|  -1.7% |  -0.31ms |   1.8% → 1.7% |   18.8ms → 18.5ms |   23,541 → 23,586 | `skipString` | `Composer\ClassMapGenerator\PhpFileCleaner` |
| +11.0% |  +0.14ms |          0.1% |     1.2ms → 1.4ms |         654 → 660 | `skipToPhp`  | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +3.3% |  +0.11ms |          0.3% |     3.3ms → 3.4ms |         599 → 602 | `isMatch`    | `Composer\Pcre\Preg`                        |

###### `normalizePath` (`Composer\Util\Filesystem`)

|  Change |   Delta |             % |            Time |         Calls | Callee                | Location             |
| ------: | ------: | ------------: | --------------: | ------------: | --------------------- | -------------------- |
|  +13.0% | +2.37ms | 40.1% → 32.4% | 18.2ms → 20.5ms | 2,485 → 2,509 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |
| +120.8% | +1.24ms |   2.3% → 3.6% |   1.0ms → 2.3ms | 2,485 → 2,509 | `explode`             | `<unknown>`          |
|  +12.3% | +0.77ms | 13.8% → 11.1% |   6.3ms → 7.0ms | 2,485 → 2,509 | `replaceCallback`     | `Composer\Pcre\Preg` |
|   +7.7% | +0.14ms |   3.9% → 3.0% |   1.8ms → 1.9ms | 4,970 → 5,018 | `strpos`              | `<unknown>`          |
|  +11.5% | +0.07ms |   1.4% → 1.1% |   0.6ms → 0.7ms | 1,868 → 1,886 | `substr`              | `<unknown>`          |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |             % |              Time |             Calls | Callee                | Location             |
| -----: | -------: | ------------: | ----------------: | ----------------: | --------------------- | -------------------- |
|  +1.7% | +13.37ms | 86.4% → 86.2% | 771.2ms → 784.5ms | 107,467 → 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `findShortestPath` (`Composer\Util\Filesystem`)

| Change |    Delta |             % |            Time |         Calls | Callee          | Location                   |
| -----: | -------: | ------------: | --------------: | ------------: | --------------- | -------------------------- |
| +47.9% | +10.77ms | 35.6% → 41.8% | 22.5ms → 33.3ms | 1,234 → 1,246 | `normalizePath` | `Composer\Util\Filesystem` |
|  +4.1% |  +0.68ms | 26.4% → 21.8% | 16.7ms → 17.3ms | 3,475 → 3,517 | `isMatch`       | `Composer\Pcre\Preg`       |
| +30.8% |  +0.36ms |   1.8% → 1.9% |   1.2ms → 1.5ms | 3,475 → 3,517 | `strtr`         | `<unknown>`                |
|  +9.6% |  +0.16ms |   2.7% → 2.3% |   1.7ms → 1.8ms | 4,709 → 4,763 | `dirname`       | `<unknown>`                |
|  +9.8% |  +0.16ms |   2.5% → 2.2% |   1.6ms → 1.8ms | 4,709 → 4,763 | `strpos`        | `<unknown>`                |

###### `isAbsolutePath` (`Composer\Util\Filesystem`)

| Change |    Delta |            % |  Time |         Calls | Callee   | Location    |
| -----: | -------: | -----------: | ----: | ------------: | -------- | ----------- |
|  +3.2% | +35.00µs | 23.1% → 5.3% | 1.1ms | 3,100 → 3,130 | `strpos` | `<unknown>` |
| +16.8% | +32.00µs |  4.0% → 1.0% | 0.2ms |     617 → 623 | `substr` | `<unknown>` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |     % |              Time |             Calls | Callee              | Location             |
| -----: | -------: | ----: | ----------------: | ----------------: | ------------------- | -------------------- |
|  +2.1% | +13.70ms | 84.0% | 667.2ms → 680.9ms | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |   Delta |           % |              Time |             Calls | Callee                  | Location             |
| -----: | ------: | ----------: | ----------------: | ----------------: | ----------------------- | -------------------- |
|  +2.1% | +8.53ms |       61.5% | 410.0ms → 418.6ms | 110,607 → 112,666 | `match`                 | `Composer\Pcre\Preg` |
|  +4.9% | +2.03ms | 6.1% → 6.3% |   41.0ms → 43.0ms | 110,607 → 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |   Delta |           % |              Time |             Calls | Callee               | Location             |
| -----: | ------: | ----------: | ----------------: | ----------------: | -------------------- | -------------------- |
|  +2.0% | +3.33ms |       38.4% | 163.6ms → 167.0ms | 114,742 → 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
|  +4.6% | +1.87ms | 9.6% → 9.8% |   40.7ms → 42.6ms | 114,742 → 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `next` (`FilterIterator`)

| Change |   Delta |             % |            Time |         Calls | Callee        | Location                                                           |
| -----: | ------: | ------------: | --------------: | ------------: | ------------- | ------------------------------------------------------------------ |
|  +9.7% | +3.82ms | 84.4% → 85.3% | 39.5ms → 43.3ms | 2,179 → 2,198 | `next`        | `FilterIterator`                                                   |
| +25.2% | +1.27ms | 10.8% → 12.5% |   5.1ms → 6.3ms |     831 → 838 | `accept`      | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`         |
| +25.3% | +0.75ms |   6.3% → 7.3% |   3.0ms → 3.7ms |     146 → 147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| +18.7% | +0.36ms |   4.1% → 4.5% |   1.9ms → 2.3ms |     837 → 844 | `next`        | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +7.8% | +0.28ms |   7.8% → 7.7% |   3.6ms → 3.9ms |     685 → 691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |   Delta |             % |          Time |     Calls | Callee        | Location                                                       |
| -----: | ------: | ------------: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| +31.9% | +0.58ms | 88.1% → 88.7% | 1.8ms → 2.4ms | 149 → 150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `rewind` (`FilterIterator`)

| Change |    Delta |             % |            Time |     Calls | Callee    | Location                                                       |
| -----: | -------: | ------------: | --------------: | --------: | --------- | -------------------------------------------------------------- |
| +44.4% |  +0.15ms | 14.4% → 19.5% |   0.3ms → 0.5ms |        12 | `rewind`  | `FilterIterator`                                               |
| +11.2% |  +0.10ms | 38.8% → 40.3% |   0.9ms → 1.0ms | 152 → 153 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
| +71.9% | +23.00µs |   1.3% → 2.1% |  32.0µs → 0.1ms |         3 | `accept`  | `Symfony\Component\Finder\Iterator\PathFilterIterator`         |
| +70.4% | +19.00µs |   1.1% → 1.8% | 27.0µs → 46.0µs |         3 | `accept`  | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`     |
| +45.5% | +15.00µs |   1.4% → 1.9% | 33.0µs → 48.0µs |         6 | `accept`  | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`     |

###### `preg_replace_callback` (`<unknown>`)

| Change |   Delta |           % |  Time | Calls | Callee                                 | Location              |
| -----: | ------: | ----------: | ----: | ----: | -------------------------------------- | --------------------- |
|  -4.5% | -6.00µs | 7.8% → 6.9% | 0.1ms |     3 | `{closure:Composer\Config::process()}` | `Composer\Config:531` |

###### `validateJsonSchema` (`Composer\Json\JsonFile`)

|  Change |   Delta |             % |           Time | Calls | Callee        | Location                                |
| ------: | ------: | ------------: | -------------: | ----: | ------------- | --------------------------------------- |
|  -20.1% | -2.42ms | 86.4% → 91.2% | 12.0ms → 9.6ms |     1 | `check`       | `JsonSchema\Validator`                  |
|  -52.8% | -0.84ms |  11.5% → 7.1% |  1.6ms → 0.8ms |     1 | `__construct` | `JsonSchema\Constraints\BaseConstraint` |
|  -44.2% | -0.13ms |   2.0% → 1.5% |  0.3ms → 0.2ms |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
|  +33.3% | +1.00µs |         <0.1% |  3.0µs → 4.0µs |     1 | `isValid`     | `JsonSchema\Constraints\BaseConstraint` |
| removed | -1.00µs |  <0.1% → 0.0% |    1.0µs → 0ms |     1 | `strpos`      | `<unknown>`                             |

###### `validateSchema` (`Composer\Json\JsonFile`)

| Change |   Delta |             % |            Time | Calls | Callee               | Location                 |
| -----: | ------: | ------------: | --------------: | ----: | -------------------- | ------------------------ |
| -24.3% | -3.38ms | 99.9% → 99.8% | 13.9ms → 10.5ms |     1 | `validateJsonSchema` | `Composer\Json\JsonFile` |
| +33.3% | +2.00µs |  <0.1% → 0.1% |   6.0µs → 8.0µs |     1 | `file_get_contents`  | `<unknown>`              |

###### `create` (`Composer\Factory`)

| Change |   Delta |      % |            Time | Calls | Callee           | Location           |
| -----: | ------: | -----: | --------------: | ----: | ---------------- | ------------------ |
|  -8.0% | -3.36ms | 100.0% | 42.2ms → 38.8ms |     1 | `createComposer` | `Composer\Factory` |

###### `createComposer` (`Composer\Factory`)

| Change |   Delta |             % |            Time | Calls | Callee                 | Location                                    |
| -----: | ------: | ------------: | --------------: | ----: | ---------------------- | ------------------------------------------- |
| -24.2% | -3.38ms | 33.1% → 27.2% | 13.9ms → 10.6ms |     1 | `validateSchema`       | `Composer\Json\JsonFile`                    |
| -30.4% | -1.35ms |  10.5% → 8.0% |   4.4ms → 3.1ms |    11 | `loadClass`            | `Composer\Autoload\ClassLoader`             |
|  +8.5% | +0.92ms | 25.7% → 30.3% | 10.8ms → 11.7ms |     1 | `load`                 | `Composer\Package\Loader\RootPackageLoader` |
| +26.8% | +0.85ms |  7.5% → 10.3% |   3.2ms → 4.0ms |     1 | `createHttpDownloader` | `Composer\Factory`                          |
| -34.5% | -0.26ms |   1.8% → 1.3% |   0.8ms → 0.5ms |     1 | `loadRootPackage`      | `Composer\Factory`                          |

###### `getComposer` (`Composer\Console\Application`)

| Change |   Delta |      % |            Time | Calls | Callee   | Location           |
| -----: | ------: | -----: | --------------: | ----: | -------- | ------------------ |
|  -8.0% | -3.36ms | 100.0% | 42.2ms → 38.8ms |     1 | `create` | `Composer\Factory` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

|  Change |   Delta |            % |            Time | Calls | Callee           | Location                                    |
| ------: | ------: | -----------: | --------------: | ----: | ---------------- | ------------------------------------------- |
|   -8.0% | -3.36ms |       100.0% | 42.2ms → 38.8ms |     1 | `getComposer`    | `Composer\Console\Application`              |
| removed | -1.00µs | <0.1% → 0.0% |     1.0µs → 0ms |     1 | `getApplication` | `Symfony\Component\Console\Command\Command` |

###### `initialize` (`Composer\Command\BaseCommand`)

|  Change |   Delta |             % |            Time | Calls | Callee        | Location                                   |
| ------: | ------: | ------------: | --------------: | ----: | ------------- | ------------------------------------------ |
|   -8.0% | -3.36ms | 99.5% → 99.2% | 42.2ms → 38.8ms |     1 | `tryComposer` | `Composer\Command\BaseCommand`             |
| +189.5% | +0.07ms |   0.1% → 0.3% |  38.0µs → 0.1ms |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`            |
|  +17.4% | +4.00µs |          0.1% | 23.0µs → 27.0µs |     9 | `hasOption`   | `Symfony\Component\Console\Input\Input`    |
|   +5.3% | +3.00µs |   0.1% → 0.2% |           0.1ms |     1 | `dispatch`    | `Composer\EventDispatcher\EventDispatcher` |
|  -37.5% | -3.00µs |         <0.1% |   8.0µs → 5.0µs |     1 | `getIO`       | `Composer\Command\BaseCommand`             |

###### `validate` (`JsonSchema\Validator`)

|  Change |    Delta |             % |           Time | Calls | Callee              | Location                                  |
| ------: | -------: | ------------: | -------------: | ----: | ------------------- | ----------------------------------------- |
|  -20.9% |  -2.45ms | 97.4% → 96.8% | 11.7ms → 9.3ms |     1 | `check`             | `JsonSchema\Constraints\SchemaConstraint` |
|  -29.9% | -41.00µs |   1.1% → 1.0% |          0.1ms |     1 | `createInstanceFor` | `JsonSchema\Constraints\Factory`          |
|  +20.5% | +31.00µs |   1.3% → 1.9% |          0.2ms |     1 | `addSchema`         | `JsonSchema\SchemaStorage`                |
| removed |  -1.00µs |  <0.1% → 0.0% |    1.0µs → 0ms |     1 | `addErrors`         | `JsonSchema\Constraints\BaseConstraint`   |
| removed |  -1.00µs |  <0.1% → 0.0% |    1.0µs → 0ms |     1 | `getConfig`         | `JsonSchema\Constraints\Factory`          |

###### `check` (`JsonSchema\Constraints\SchemaConstraint`)

|  Change |   Delta |            % |           Time | Calls | Callee           | Location                            |
| ------: | ------: | -----------: | -------------: | ----: | ---------------- | ----------------------------------- |
|  -20.9% | -2.44ms |        99.9% | 11.7ms → 9.3ms |     1 | `checkUndefined` | `JsonSchema\Constraints\Constraint` |
| removed | -1.00µs | <0.1% → 0.0% |    1.0µs → 0ms |     1 | `is_array`       | `<unknown>`                         |

###### `checkUndefined` (`JsonSchema\Constraints\Constraint`)

| Change |   Delta |             % |            Time | Calls | Callee              | Location                                     |
| -----: | ------: | ------------: | --------------: | ----: | ------------------- | -------------------------------------------- |
| -20.2% | -1.36ms | 57.6% → 58.1% |   6.8ms → 5.4ms |    45 | `resolveRefSchema`  | `JsonSchema\SchemaStorage`                   |
| -19.9% | -0.97ms | 41.5% → 42.0% |   4.9ms → 3.9ms |    45 | `check`             | `JsonSchema\Constraints\UndefinedConstraint` |
| -33.2% | -0.12ms |   3.1% → 2.6% |   0.4ms → 0.2ms |    45 | `createInstanceFor` | `JsonSchema\Constraints\Factory`             |
| -40.0% | -8.00µs |   0.2% → 0.1% | 20.0µs → 12.0µs |    45 | `getErrors`         | `JsonSchema\Constraints\BaseConstraint`      |

###### `check` (`JsonSchema\Validator`)

| Change |   Delta |              % |           Time | Calls | Callee     | Location               |
| -----: | ------: | -------------: | -------------: | ----: | ---------- | ---------------------- |
| -20.4% | -2.45ms | 100.0% → 99.6% | 12.0ms → 9.6ms |     1 | `validate` | `JsonSchema\Validator` |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`Composer\Autoload\ClassLoader:575`)

| Change |   Delta |             % |          Time | Calls | Callee                                    | Location                        |
| -----: | ------: | ------------: | ------------: | ----: | ----------------------------------------- | ------------------------------- |
| -51.4% | -0.76ms |   4.1% → 2.1% | 1.5ms → 0.7ms |     1 | `load::Autoload/AutoloadGenerator.php`    | `<unknown>`                     |
|  -6.8% | -0.46ms | 18.7% → 18.6% | 6.7ms → 6.2ms |    62 | `loadClass`                               | `Composer\Autoload\ClassLoader` |
| -86.7% | -0.46ms |   1.5% → 0.2% | 0.5ms → 0.1ms |     1 | `load::Constraints/Constraint.php`        | `<unknown>`                     |
| +59.3% | +0.34ms |   1.6% → 2.7% | 0.6ms → 0.9ms |     1 | `load::process/Process.php`               | `<unknown>`                     |
| +30.0% | +0.29ms |   2.7% → 3.8% | 1.0ms → 1.3ms |     1 | `load::Repository/ComposerRepository.php` | `<unknown>`                     |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change |   Delta |             % |            Time | Calls | Callee                                                                | Location                            |
| -----: | ------: | ------------: | --------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -6.1% | -2.20ms | 93.0% → 92.3% | 35.8ms → 33.6ms |   225 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |
|  +4.4% | +0.14ms |   8.2% → 9.0% |   3.1ms → 3.3ms |   226 | `findFile`                                                            | `Composer\Autoload\ClassLoader`     |

###### `handle` (`Composer\Util\ErrorHandler`)

| Change |    Delta |             % |            Time |   Calls | Callee       | Location                |
| -----: | -------: | ------------: | --------------: | ------: | ------------ | ----------------------- |
| -66.0% |  -1.21ms | 83.4% → 81.1% |   1.8ms → 0.6ms | 47 → 15 | `writeError` | `Composer\IO\ConsoleIO` |
| -67.6% | -48.00µs |   3.2% → 3.0% |  0.1ms → 23.0µs | 47 → 15 | `isVerbose`  | `Composer\IO\ConsoleIO` |
| -71.4% | -20.00µs |   1.3% → 1.0% |  28.0µs → 8.0µs | 48 → 16 | `ini_get`    | `<unknown>`             |
| -21.4% |  -6.00µs |   1.3% → 2.9% | 28.0µs → 22.0µs | 48 → 16 | `filter_var` | `<unknown>`             |

###### `getSchema` (`JsonSchema\SchemaStorage`)

|  Change |   Delta |     % |          Time | Calls | Callee             | Location                   |
| ------: | ------: | ----: | ------------: | ----: | ------------------ | -------------------------- |
|  -21.2% | -1.37ms | 99.8% | 6.5ms → 5.1ms |     1 | `addSchema`        | `JsonSchema\SchemaStorage` |
| +100.0% | +1.00µs | <0.1% | 1.0µs → 2.0µs |     6 | `array_key_exists` | `<unknown>`                |

###### `resolveRef` (`JsonSchema\SchemaStorage`)

| Change |   Delta |             % |            Time | Calls | Callee             | Location                        |
| -----: | ------: | ------------: | --------------: | ----: | ------------------ | ------------------------------- |
| -21.2% | -1.37ms | 97.9% → 97.2% |   6.5ms → 5.1ms |     5 | `getSchema`        | `JsonSchema\SchemaStorage`      |
|    new | +4.00µs |   0.0% → 0.1% |     0ms → 4.0µs |     8 | `is_object`        | `<unknown>`                     |
|  +3.0% | +2.00µs |   1.0% → 1.3% |           0.1ms |     5 | `__construct`      | `JsonSchema\Entity\JsonPointer` |
| -25.0% | -1.00µs |          0.1% |   4.0µs → 3.0µs |     5 | `getFilename`      | `JsonSchema\Entity\JsonPointer` |
|  -5.0% | -1.00µs |   0.3% → 0.4% | 20.0µs → 19.0µs |     8 | `resolveRefSchema` | `JsonSchema\SchemaStorage`      |

###### `resolveRefSchema` (`JsonSchema\SchemaStorage`)

|  Change |   Delta |             % |            Time | Calls | Callee            | Location                   |
| ------: | ------: | ------------: | --------------: | ----: | ----------------- | -------------------------- |
|  -20.7% | -1.37ms | 98.0% → 97.4% |   6.6ms → 5.2ms |     5 | `resolveRef`      | `JsonSchema\SchemaStorage` |
|  -50.0% | -2.00µs |  0.1% → <0.1% |   4.0µs → 2.0µs |    10 | `get_object_vars` | `<unknown>`                |
| +100.0% | +2.00µs |  <0.1% → 0.1% |   2.0µs → 4.0µs |     5 | `is_string`       | `<unknown>`                |
|   +6.3% | +1.00µs |   0.2% → 0.3% | 16.0µs → 17.0µs |    53 | `is_object`       | `<unknown>`                |

###### `addSchema` (`JsonSchema\SchemaStorage`)

|  Change |   Delta |             % |          Time | Calls | Callee            | Location                      |
| ------: | ------: | ------------: | ------------: | ----: | ----------------- | ----------------------------- |
|  -20.3% | -1.22ms | 91.2% → 91.1% | 6.0ms → 4.8ms |     2 | `expandRefs`      | `JsonSchema\SchemaStorage`    |
|  -20.9% | -0.12ms |   8.6% → 8.5% | 0.6ms → 0.5ms |     1 | `retrieve`        | `JsonSchema\Uri\UriRetriever` |
| +100.0% | +1.00µs |         <0.1% | 1.0µs → 2.0µs |     2 | `is_null`         | `<unknown>`                   |
| removed | -1.00µs |  <0.1% → 0.0% |   1.0µs → 0ms |     2 | `is_object`       | `<unknown>`                   |
| +100.0% | +1.00µs |         <0.1% | 1.0µs → 2.0µs |     2 | `property_exists` | `<unknown>`                   |

###### `expandRefs` (`JsonSchema\SchemaStorage`)

| Change |   Delta |             % |          Time |         Calls | Callee        | Location                        |
| -----: | ------: | ------------: | ------------: | ------------: | ------------- | ------------------------------- |
| -21.3% | -1.25ms | 97.5% → 96.3% | 5.9ms → 4.6ms | 1,054 → 1,059 | `expandRefs`  | `JsonSchema\SchemaStorage`      |
| -20.9% | -0.14ms | 11.0% → 10.9% | 0.7ms → 0.5ms |            19 | `resolve`     | `JsonSchema\Uri\UriResolver`    |
| -34.1% | -0.12ms |   6.0% → 5.0% | 0.4ms → 0.2ms |            19 | `__construct` | `JsonSchema\Entity\JsonPointer` |
| -25.6% | -0.08ms |   5.2% → 4.9% | 0.3ms → 0.2ms |            19 | `__toString`  | `JsonSchema\Entity\JsonPointer` |
| -18.2% | -0.08ms |   7.2% → 7.4% |         0.4ms | 1,056 → 1,061 | `is_object`   | `<unknown>`                     |

###### `writeError` (`Composer\IO\ConsoleIO`)

| Change |   Delta |             % |          Time |   Calls | Callee    | Location                |
| -----: | ------: | ------------: | ------------: | ------: | --------- | ----------------------- |
| -60.2% | -1.12ms | 93.8% → 95.2% | 1.9ms → 0.7ms | 57 → 25 | `doWrite` | `Composer\IO\ConsoleIO` |

###### `array_map` (`<unknown>`)

|  Change |    Delta |             % |           Time | Calls | Callee                                          | Location                            |
| ------: | -------: | ------------: | -------------: | ----: | ----------------------------------------------- | ----------------------------------- |
|  -29.9% | -23.00µs | 29.8% → 22.1% |          0.1ms |    36 | `encodePath`                                    | `JsonSchema\Entity\JsonPointer`     |
| +100.0% |  +9.00µs |   3.5% → 7.4% | 9.0µs → 18.0µs |     6 | `escapeArgument`                                | `Symfony\Component\Process\Process` |
|  +11.1% |  +8.00µs | 27.9% → 32.8% |          0.1ms |    27 | `{closure:Seld\Signal\SignalHandler::create()}` | `Seld\Signal\SignalHandler:366`     |
|  -42.9% |  -3.00µs |   2.7% → 1.6% |  7.0µs → 4.0µs |     9 | `preg_quote`                                    | `<unknown>`                         |

###### `load::Constraints/Constraint.php` (`<unknown>`)

|  Change |   Delta |            % |        Time | Calls | Callee   | Location                     |
| ------: | ------: | -----------: | ----------: | ----: | -------- | ---------------------------- |
| removed | -0.41ms | 77.1% → 0.0% | 0.4ms → 0ms | 9 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/ObjectConstraint.php` (`<unknown>`)

|  Change |   Delta |            % |        Time | Calls | Callee   | Location                     |
| ------: | ------: | -----------: | ----------: | ----: | -------- | ---------------------------- |
| removed | -0.22ms | 59.2% → 0.0% | 0.2ms → 0ms | 5 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::JsonSchema/SchemaStorage.php` (`<unknown>`)

|  Change |   Delta |            % |        Time | Calls | Callee   | Location                     |
| ------: | ------: | -----------: | ----------: | ----: | -------- | ---------------------------- |
| removed | -0.11ms | 44.9% → 0.0% | 0.1ms → 0ms | 2 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/ConstraintInterface.php` (`<unknown>`)

|  Change |   Delta |            % |        Time | Calls | Callee   | Location                     |
| ------: | ------: | -----------: | ----------: | ----: | -------- | ---------------------------- |
| removed | -0.13ms | 83.6% → 0.0% | 0.1ms → 0ms | 3 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/BaseConstraint.php` (`<unknown>`)

|  Change |   Delta |            % |        Time | Calls | Callee   | Location                     |
| ------: | ------: | -----------: | ----------: | ----: | -------- | ---------------------------- |
| removed | -0.13ms | 63.0% → 0.0% | 0.1ms → 0ms | 3 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/UndefinedConstraint.php` (`<unknown>`)

|  Change |    Delta |            % |         Time | Calls | Callee   | Location                     |
| ------: | -------: | -----------: | -----------: | ----: | -------- | ---------------------------- |
| removed | -47.00µs | 14.8% → 0.0% | 47.0µs → 0ms | 1 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/Factory.php` (`<unknown>`)

|  Change |   Delta |            % |        Time | Calls | Callee   | Location                     |
| ------: | ------: | -----------: | ----------: | ----: | -------- | ---------------------------- |
| removed | -0.08ms | 56.0% → 0.0% | 0.1ms → 0ms | 2 → 0 | `handle` | `Composer\Util\ErrorHandler` |

## CPU

### Hottest functions

#### Self CPU time

##### Regressions

Functions with the largest increase in CPU time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |             % |          CPU time |             Calls |            Mean | Function               | Location                                       |
| ------: | -------: | ------------: | ----------------: | ----------------: | --------------: | ---------------------- | ---------------------------------------------- |
| +528.2% | +16.40ms |   0.2% → 1.3% |    3.1ms → 19.5ms |     2,483 → 2,507 |   1.3µs → 7.8µs | `isAbsolutePath`       | `Composer\Util\Filesystem`                     |
|   +3.8% |  +7.56ms | 14.4% → 14.2% | 197.9ms → 205.5ms | 114,742 → 116,846 |   1.7µs → 1.8µs | `match`                | `Composer\Pcre\Preg`                           |
|  +64.0% |  +7.43ms |   0.8% → 1.3% |   11.6ms → 19.0ms |     2,485 → 2,509 |   4.7µs → 7.6µs | `normalizePath`        | `Composer\Util\Filesystem`                     |
| +145.0% |  +6.82ms |   0.3% → 0.8% |    4.7ms → 11.5ms |     7,624 → 7,670 |   0.6µs → 1.5µs | `strtr`                | `<unknown>`                                    |
|   +2.5% |  +4.89ms | 13.9% → 13.6% | 191.9ms → 196.8ms | 110,607 → 112,666 |           1.7µs | `matchStrictGroups`    | `Composer\Pcre\Preg`                           |
|   +4.3% |  +4.80ms |          8.0% | 110.7ms → 115.5ms |         654 → 660 |           0.2ms | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +36.4% |  +3.64ms |   0.7% → 0.9% |   10.0ms → 13.6ms |   16,713 → 16,881 |   0.6µs → 0.8µs | `strpos`               | `<unknown>`                                    |
|   +2.1% |  +2.55ms |   8.8% → 8.6% | 121.3ms → 123.8ms | 107,467 → 109,496 |           1.1µs | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|   +2.0% |  +2.49ms |   9.2% → 8.9% | 126.2ms → 128.7ms | 110,607 → 112,666 |           1.1µs | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                           |
|   +7.6% |  +2.25ms |          2.2% |   29.6ms → 31.9ms |         654 → 660 | 45.3µs → 48.3µs | `php_strip_whitespace` | `<unknown>`                                    |
|   +1.6% |  +1.85ms |   8.2% → 7.9% | 112.7ms → 114.6ms | 114,742 → 116,846 |           1.0µs | `pregMatch`            | `Composer\Pcre\Preg`                           |
|  +38.0% |  +1.21ms |   0.2% → 0.3% |     3.2ms → 4.4ms |         837 → 844 |   3.8µs → 5.2µs | `isDir`                | `SplFileInfo`                                  |
|  +49.7% |  +1.17ms |          0.2% |     2.3ms → 3.5ms |     3,392 → 3,422 |   0.7µs → 1.0µs | `explode`              | `<unknown>`                                    |
|   +8.9% |  +1.02ms |   0.8% → 0.9% |   11.4ms → 12.5ms |         617 → 623 | 18.5µs → 20.0µs | `findShortestPath`     | `Composer\Util\Filesystem`                     |
|  +16.7% |  +0.85ms |          0.4% |     5.1ms → 5.9ms |     3,191 → 3,221 |   1.6µs → 1.8µs | `replaceCallback`      | `Composer\Pcre\Preg`                           |
|   +4.6% |  +0.60ms |          0.9% |   13.0ms → 13.7ms |     2,833 → 2,858 |   4.6µs → 4.8µs | `next`                 | `FilterIterator`                               |
|   +9.4% |  +0.60ms |          0.5% |     6.4ms → 7.0ms |                 3 |   2.1ms → 2.3ms | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator` |
|   +9.4% |  +0.59ms |          0.5% |     6.3ms → 6.9ms |         654 → 660 |  9.7µs → 10.5µs | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +34.5% |  +0.57ms |   0.1% → 0.2% |     1.6ms → 2.2ms |         152 → 153 | 10.8µs → 14.5µs | `__construct`          | `RecursiveDirectoryIterator`                   |
|   +0.7% |  +0.55ms |   5.5% → 5.3% |   75.5ms → 76.1ms | 116,194 → 118,310 |           0.6µs | `preg_match`           | `<unknown>`                                    |

###### Ours

|  Change |    Delta |             % |          CPU time |             Calls |            Mean | Function              | Location                                                       |
| ------: | -------: | ------------: | ----------------: | ----------------: | --------------: | --------------------- | -------------------------------------------------------------- |
| +528.2% | +16.40ms |   0.2% → 1.3% |    3.1ms → 19.5ms |     2,483 → 2,507 |   1.3µs → 7.8µs | `isAbsolutePath`      | `Composer\Util\Filesystem`                                     |
|   +3.8% |  +7.56ms | 14.4% → 14.2% | 197.9ms → 205.5ms | 114,742 → 116,846 |   1.7µs → 1.8µs | `match`               | `Composer\Pcre\Preg`                                           |
|  +64.0% |  +7.43ms |   0.8% → 1.3% |   11.6ms → 19.0ms |     2,485 → 2,509 |   4.7µs → 7.6µs | `normalizePath`       | `Composer\Util\Filesystem`                                     |
|   +2.5% |  +4.89ms | 13.9% → 13.6% | 191.9ms → 196.8ms | 110,607 → 112,666 |           1.7µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                                           |
|   +4.3% |  +4.80ms |          8.0% | 110.7ms → 115.5ms |         654 → 660 |           0.2ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|   +2.1% |  +2.55ms |   8.8% → 8.6% | 121.3ms → 123.8ms | 107,467 → 109,496 |           1.1µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|   +2.0% |  +2.49ms |   9.2% → 8.9% | 126.2ms → 128.7ms | 110,607 → 112,666 |           1.1µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                                           |
|   +1.6% |  +1.85ms |   8.2% → 7.9% | 112.7ms → 114.6ms | 114,742 → 116,846 |           1.0µs | `pregMatch`           | `Composer\Pcre\Preg`                                           |
|   +8.9% |  +1.02ms |   0.8% → 0.9% |   11.4ms → 12.5ms |         617 → 623 | 18.5µs → 20.0µs | `findShortestPath`    | `Composer\Util\Filesystem`                                     |
|  +16.7% |  +0.85ms |          0.4% |     5.1ms → 5.9ms |     3,191 → 3,221 |   1.6µs → 1.8µs | `replaceCallback`     | `Composer\Pcre\Preg`                                           |
|   +9.4% |  +0.60ms |          0.5% |     6.4ms → 7.0ms |                 3 |   2.1ms → 2.3ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   +9.4% |  +0.59ms |          0.5% |     6.3ms → 6.9ms |         654 → 660 |  9.7µs → 10.5µs | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`                     |
|   +8.9% |  +0.43ms |          0.4% |     4.8ms → 5.3ms |     4,135 → 4,180 |   1.2µs → 1.3µs | `isMatch`             | `Composer\Pcre\Preg`                                           |
|   +9.7% |  +0.36ms |          0.3% |     3.7ms → 4.0ms |         654 → 660 |   5.6µs → 6.1µs | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   +9.5% |  +0.34ms |          0.3% |     3.6ms → 4.0ms |     1,308 → 1,320 |   2.8µs → 3.0µs | `matchAll`            | `Composer\Pcre\Preg`                                           |
|   +0.3% |  +0.21ms |   4.9% → 4.7% |   67.7ms → 67.9ms | 116,050 → 118,166 |           0.6µs | `checkOffsetCapture`  | `Composer\Pcre\Preg`                                           |
|   +7.8% |  +0.12ms |          0.1% |     1.6ms → 1.7ms |         837 → 844 |   1.9µs → 2.0µs | `accept`              | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`     |
|   +3.8% |  +0.12ms |          0.2% |     3.2ms → 3.3ms |         618 → 624 |   5.2µs → 5.4µs | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`                          |
|   +9.7% |  +0.12ms |          0.1% |     1.2ms → 1.3ms |         837 → 844 |   1.4µs → 1.5µs | `__construct`         | `Symfony\Component\Finder\SplFileInfo`                         |
|   +6.5% |  +0.12ms |          0.1% |     1.8ms → 1.9ms |     1,342 → 1,354 |   1.3µs → 1.4µs | `isAccepted`          | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |

###### Standard library

|  Change |   Delta |           % |        CPU time |             Calls |            Mean | Function                | Location                     |
| ------: | ------: | ----------: | --------------: | ----------------: | --------------: | ----------------------- | ---------------------------- |
| +145.0% | +6.82ms | 0.3% → 0.8% |  4.7ms → 11.5ms |     7,624 → 7,670 |   0.6µs → 1.5µs | `strtr`                 | `<unknown>`                  |
|  +36.4% | +3.64ms | 0.7% → 0.9% | 10.0ms → 13.6ms |   16,713 → 16,881 |   0.6µs → 0.8µs | `strpos`                | `<unknown>`                  |
|   +7.6% | +2.25ms |        2.2% | 29.6ms → 31.9ms |         654 → 660 | 45.3µs → 48.3µs | `php_strip_whitespace`  | `<unknown>`                  |
|  +38.0% | +1.21ms | 0.2% → 0.3% |   3.2ms → 4.4ms |         837 → 844 |   3.8µs → 5.2µs | `isDir`                 | `SplFileInfo`                |
|  +49.7% | +1.17ms |        0.2% |   2.3ms → 3.5ms |     3,392 → 3,422 |   0.7µs → 1.0µs | `explode`               | `<unknown>`                  |
|   +4.6% | +0.60ms |        0.9% | 13.0ms → 13.7ms |     2,833 → 2,858 |   4.6µs → 4.8µs | `next`                  | `FilterIterator`             |
|  +34.5% | +0.57ms | 0.1% → 0.2% |   1.6ms → 2.2ms |         152 → 153 | 10.8µs → 14.5µs | `__construct`           | `RecursiveDirectoryIterator` |
|   +0.7% | +0.55ms | 5.5% → 5.3% | 75.5ms → 76.1ms | 116,194 → 118,310 |           0.6µs | `preg_match`            | `<unknown>`                  |
|  +18.4% | +0.42ms |        0.2% |   2.3ms → 2.7ms |         675 → 681 |   3.4µs → 4.0µs | `realpath`              | `<unknown>`                  |
|  +39.4% | +0.33ms |        0.1% |   0.8ms → 1.2ms |                 1 |   0.8ms → 1.2ms | `openssl_x509_parse`    | `<unknown>`                  |
|   +3.0% | +0.32ms |        0.8% | 10.6ms → 10.9ms |     1,460 → 1,376 |   7.3µs → 7.9µs | `preg_match_all`        | `<unknown>`                  |
|  +23.5% | +0.25ms |        0.1% |   1.1ms → 1.3ms |     1,242 → 1,254 |   0.9µs → 1.0µs | `var_export`            | `<unknown>`                  |
|  +23.0% | +0.24ms |        0.1% |   1.0ms → 1.3ms |         837 → 844 |   1.3µs → 1.5µs | `next`                  | `DirectoryIterator`          |
|   +8.0% | +0.24ms |        0.2% |   3.0ms → 3.2ms |     5,012 → 5,056 |           0.6µs | `current`               | `IteratorIterator`           |
|   +8.3% | +0.19ms |        0.2% |   2.3ms → 2.5ms |     3,198 → 3,228 |   0.7µs → 0.8µs | `preg_replace_callback` | `<unknown>`                  |
|  +17.7% | +0.18ms |        0.1% |   1.0ms → 1.2ms |               240 |   4.1µs → 4.8µs | `file_exists`           | `<unknown>`                  |
|  +48.0% | +0.12ms |       <0.1% |   0.2ms → 0.4ms |                13 | 19.1µs → 28.2µs | `file_get_contents`     | `<unknown>`                  |
| +323.5% | +0.11ms |       <0.1% |  34.0µs → 0.1ms |                 1 |  34.0µs → 0.1ms | `curl_multi_init`       | `<unknown>`                  |
|   +5.0% | +0.11ms |        0.2% |   2.1ms → 2.2ms |     3,834 → 3,867 |           0.6µs | `valid`                 | `IteratorIterator`           |
|  +35.2% | +0.10ms |       <0.1% |   0.3ms → 0.4ms |                 9 | 32.2µs → 43.6µs | `file_put_contents`     | `<unknown>`                  |

###### Compiler

|  Change |    Delta |            % |       CPU time | Calls |           Mean | Function                                     | Location    |
| ------: | -------: | -----------: | -------------: | ----: | -------------: | -------------------------------------------- | ----------- |
|  +59.2% |  +0.34ms | <0.1% → 0.1% |  0.6ms → 0.9ms |     1 |  0.6ms → 0.9ms | `load::process/Process.php`                  | `<unknown>` |
|  +30.2% |  +0.30ms |         0.1% |  1.0ms → 1.3ms |     1 |  1.0ms → 1.3ms | `load::Repository/ComposerRepository.php`    | `<unknown>` |
|  +35.1% |  +0.15ms |        <0.1% |  0.4ms → 0.6ms |     1 |  0.4ms → 0.6ms | `load::Plugin/PluginManager.php`             | `<unknown>` |
|  +38.9% |  +0.14ms |        <0.1% |  0.4ms → 0.5ms |     1 |  0.4ms → 0.5ms | `load::Command/CreateProjectCommand.php`     | `<unknown>` |
|  +20.9% |  +0.11ms |        <0.1% |  0.5ms → 0.7ms |     1 |  0.5ms → 0.7ms | `load::Command/DiagnoseCommand.php`          | `<unknown>` |
|  +18.4% |  +0.11ms |        <0.1% |  0.6ms → 0.7ms |     1 |  0.6ms → 0.7ms | `load::Http/CurlDownloader.php`              | `<unknown>` |
|  +44.7% |  +0.10ms |        <0.1% |  0.2ms → 0.3ms |     1 |  0.2ms → 0.3ms | `load::Util/AuthHelper.php`                  | `<unknown>` |
| +321.7% |  +0.07ms |        <0.1% | 23.0µs → 0.1ms |     1 | 23.0µs → 0.1ms | `load::Plugin/CommandEvent.php`              | `<unknown>` |
|  +36.9% |  +0.07ms |        <0.1% |          0.2ms |     1 |          0.2ms | `load::Composer/Cache.php`                   | `<unknown>` |
|  +82.9% |  +0.06ms |        <0.1% |          0.1ms |     2 | 38.0µs → 0.1ms | `load::Input/InputArgument.php`              | `<unknown>` |
|  +25.8% |  +0.06ms |        <0.1% |  0.2ms → 0.3ms |     1 |  0.2ms → 0.3ms | `load::Command/UpdateCommand.php`            | `<unknown>` |
| +186.7% |  +0.06ms |        <0.1% | 30.0µs → 0.1ms |     1 | 30.0µs → 0.1ms | `load::finder/SplFileInfo.php`               | `<unknown>` |
|  +62.2% |  +0.06ms |        <0.1% |          0.1ms |     1 |          0.1ms | `load::src/PhpFileParser.php`                | `<unknown>` |
| +240.9% |  +0.05ms |        <0.1% | 22.0µs → 0.1ms |     1 | 22.0µs → 0.1ms | `load::Plugin/PreCommandRunEvent.php`        | `<unknown>` |
|  +13.7% |  +0.05ms |        <0.1% |          0.4ms |     1 |          0.4ms | `load::Downloader/GitDownloader.php`         | `<unknown>` |
|  +25.3% | +49.00µs |        <0.1% |          0.2ms |     1 |          0.2ms | `load::src/ClassMapGenerator.php`            | `<unknown>` |
|  +21.2% | +48.00µs |        <0.1% |  0.2ms → 0.3ms |     1 |  0.2ms → 0.3ms | `load::finder/Finder.php`                    | `<unknown>` |
|  +37.8% | +42.00µs |        <0.1% |  0.1ms → 0.2ms |     1 |  0.1ms → 0.2ms | `load::Constraints/CollectionConstraint.php` | `<unknown>` |
|  +19.5% | +40.00µs |        <0.1% |          0.2ms |     1 |          0.2ms | `load::Util/Svn.php`                         | `<unknown>` |
|  +25.0% | +37.00µs |        <0.1% |  0.1ms → 0.2ms |     1 |  0.1ms → 0.2ms | `load::Downloader/VcsDownloader.php`         | `<unknown>` |

##### Improvements

Functions with the largest decrease in CPU time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |   Delta |            % |        CPU time |             Calls |          Mean | Function                                     | Location                                              |
| -----: | ------: | -----------: | --------------: | ----------------: | ------------: | -------------------------------------------- | ----------------------------------------------------- |
|  -1.5% | -1.00ms |  4.8% → 4.5% | 66.8ms → 65.8ms | 110,607 → 112,666 |         0.6µs | `enforceNonNullMatches`                      | `Composer\Pcre\Preg`                                  |
| -51.5% | -0.76ms | 0.1% → <0.1% |   1.5ms → 0.7ms |                 1 | 1.5ms → 0.7ms | `load::Autoload/AutoloadGenerator.php`       | `<unknown>`                                           |
|  -2.5% | -0.57ms |  1.7% → 1.6% | 23.1ms → 22.5ms |   23,541 → 23,586 |         1.0µs | `skipString`                                 | `Composer\ClassMapGenerator\PhpFileCleaner`           |
| -15.6% | -0.44ms |         0.2% |   2.8ms → 2.4ms |     1,056 → 1,061 | 2.6µs → 2.2µs | `expandRefs`                                 | `JsonSchema\SchemaStorage`                            |
| -26.8% | -0.29ms |         0.1% |   1.1ms → 0.8ms |     1,425 → 1,430 | 0.8µs → 0.6µs | `is_object`                                  | `<unknown>`                                           |
| -61.2% | -0.28ms |        <0.1% |   0.5ms → 0.2ms |           52 → 20 | 8.8µs → 8.9µs | `formatAndWrap`                              | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -30.3% | -0.20ms |        <0.1% |   0.7ms → 0.5ms |                 1 | 0.7ms → 0.5ms | `load::EventDispatcher/EventDispatcher.php`  | `<unknown>`                                           |
| -42.9% | -0.20ms |        <0.1% |   0.5ms → 0.3ms |                 1 | 0.5ms → 0.3ms | `load::src/VersionParser.php`                | `<unknown>`                                           |
| -66.7% | -0.19ms |        <0.1% |   0.3ms → 0.1ms |          256 → 96 | 1.1µs → 1.0µs | `applyCurrentStyle`                          | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -50.1% | -0.18ms |        <0.1% |   0.4ms → 0.2ms |                 1 | 0.4ms → 0.2ms | `load::Loader/RootPackageLoader.php`         | `<unknown>`                                           |
| -69.8% | -0.18ms |        <0.1% |   0.3ms → 0.1ms |                 1 | 0.3ms → 0.1ms | `load::Downloader/FossilDownloader.php`      | `<unknown>`                                           |
| -28.8% | -0.16ms |        <0.1% |   0.6ms → 0.4ms |                 1 | 0.6ms → 0.4ms | `load::Util/Filesystem.php`                  | `<unknown>`                                           |
| -23.7% | -0.16ms |        <0.1% |   0.7ms → 0.5ms |         866 → 868 | 0.8µs → 0.6µs | `property_exists`                            | `<unknown>`                                           |
| -16.2% | -0.14ms | 0.1% → <0.1% |   0.8ms → 0.7ms |                 1 | 0.8ms → 0.7ms | `load::console/Application.php`              | `<unknown>`                                           |
| -67.7% | -0.13ms |        <0.1% |   0.2ms → 0.1ms |           54 → 22 | 3.5µs → 2.8µs | `handle`                                     | `Composer\Util\ErrorHandler`                          |
| -47.7% | -0.11ms |        <0.1% |   0.2ms → 0.1ms |                 1 | 0.2ms → 0.1ms | `load::Archiver/ArchiveManager.php`          | `<unknown>`                                           |
| -44.1% | -0.11ms |        <0.1% |   0.3ms → 0.1ms |                 1 | 0.3ms → 0.1ms | `load::Repository/RepositoryFactory.php`     | `<unknown>`                                           |
| -45.3% | -0.11ms |        <0.1% |   0.2ms → 0.1ms |                 1 | 0.2ms → 0.1ms | `load::Command/CheckPlatformReqsCommand.php` | `<unknown>`                                           |
| -56.0% | -0.11ms |        <0.1% |   0.2ms → 0.1ms |           59 → 27 | 3.2µs → 3.1µs | `doWrite`                                    | `Composer\IO\ConsoleIO`                               |
| -10.9% | -0.10ms |         0.1% |   0.9ms → 0.8ms |                10 |         0.1ms | `proc_open`                                  | `<unknown>`                                           |

###### Ours

| Change |    Delta |           % |        CPU time |             Calls |            Mean | Function                | Location                                              |
| -----: | -------: | ----------: | --------------: | ----------------: | --------------: | ----------------------- | ----------------------------------------------------- |
|  -1.5% |  -1.00ms | 4.8% → 4.5% | 66.8ms → 65.8ms | 110,607 → 112,666 |           0.6µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                                  |
|  -2.5% |  -0.57ms | 1.7% → 1.6% | 23.1ms → 22.5ms |   23,541 → 23,586 |           1.0µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`           |
| -15.6% |  -0.44ms |        0.2% |   2.8ms → 2.4ms |     1,056 → 1,061 |   2.6µs → 2.2µs | `expandRefs`            | `JsonSchema\SchemaStorage`                            |
| -61.2% |  -0.28ms |       <0.1% |   0.5ms → 0.2ms |           52 → 20 |   8.8µs → 8.9µs | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -66.7% |  -0.19ms |       <0.1% |   0.3ms → 0.1ms |          256 → 96 |   1.1µs → 1.0µs | `applyCurrentStyle`     | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -67.7% |  -0.13ms |       <0.1% |   0.2ms → 0.1ms |           54 → 22 |   3.5µs → 2.8µs | `handle`                | `Composer\Util\ErrorHandler`                          |
| -56.0% |  -0.11ms |       <0.1% |   0.2ms → 0.1ms |           59 → 27 |   3.2µs → 3.1µs | `doWrite`               | `Composer\IO\ConsoleIO`                               |
| -43.6% |  -0.10ms |       <0.1% |   0.2ms → 0.1ms |                 8 | 28.1µs → 15.9µs | `start`                 | `Symfony\Component\Process\Process`                   |
| -52.5% |  -0.10ms |       <0.1% |   0.2ms → 0.1ms |           52 → 20 |   3.5µs → 4.3µs | `write`                 | `Symfony\Component\Console\Output\Output`             |
| -49.7% |  -0.09ms |       <0.1% |   0.2ms → 0.1ms |               105 |   1.8µs → 0.9µs | `createInstanceFor`     | `JsonSchema\Constraints\Factory`                      |
| -42.3% |  -0.09ms |       <0.1% |   0.2ms → 0.1ms |               202 |   1.1µs → 0.6µs | `isValueOptional`       | `Symfony\Component\Console\Input\InputOption`         |
| -73.8% |  -0.09ms |       <0.1% |  0.1ms → 32.0µs |           57 → 25 |   2.1µs → 1.3µs | `writeError`            | `Composer\IO\ConsoleIO`                               |
| -59.3% |  -0.07ms |       <0.1% |           0.1ms |          104 → 40 |   1.2µs → 1.3µs | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -34.9% |  -0.07ms |       <0.1% |   0.2ms → 0.1ms |               108 |   1.7µs → 1.1µs | `has`                   | `Symfony\Component\Console\Application`               |
| -60.7% |  -0.05ms |       <0.1% |  0.1ms → 35.0µs |          152 → 56 |           0.6µs | `isDecorated`           | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -36.2% |  -0.05ms |       <0.1% |           0.1ms |                20 |   7.0µs → 4.5µs | `resolve`               | `JsonSchema\Uri\UriResolver`                          |
| -62.5% |  -0.05ms |       <0.1% |  0.1ms → 30.0µs |           52 → 20 |           1.5µs | `format`                | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -65.3% | -49.00µs |       <0.1% |  0.1ms → 26.0µs |                 1 |  0.1ms → 26.0µs | `load`                  | `Composer\Package\Loader\RootPackageLoader`           |
| -10.0% | -47.00µs |       <0.1% |   0.5ms → 0.4ms |               762 |           0.6µs | `getShortcut`           | `Symfony\Component\Console\Input\InputOption`         |
| -58.2% | -46.00µs |       <0.1% |  0.1ms → 33.0µs |          111 → 47 |           0.7µs | `getVerbosity`          | `Symfony\Component\Console\Output\Output`             |

###### Standard library

| Change |    Delta |           % |        CPU time |           Calls |           Mean | Function                | Location      |
| -----: | -------: | ----------: | --------------: | --------------: | -------------: | ----------------------- | ------------- |
| -26.8% |  -0.29ms |        0.1% |   1.1ms → 0.8ms |   1,425 → 1,430 |  0.8µs → 0.6µs | `is_object`             | `<unknown>`   |
| -23.7% |  -0.16ms |       <0.1% |   0.7ms → 0.5ms |       866 → 868 |  0.8µs → 0.6µs | `property_exists`       | `<unknown>`   |
| -10.9% |  -0.10ms |        0.1% |   0.9ms → 0.8ms |              10 |          0.1ms | `proc_open`             | `<unknown>`   |
| -74.1% |  -0.10ms |       <0.1% |  0.1ms → 35.0µs |               1 | 0.1ms → 35.0µs | `unlink`                | `<unknown>`   |
| -29.5% |  -0.09ms |       <0.1% |   0.3ms → 0.2ms |               5 | 0.1ms → 43.0µs | `json_decode`           | `<unknown>`   |
| -36.6% |  -0.08ms |       <0.1% |   0.2ms → 0.1ms |              17 | 13.4µs → 8.5µs | `is_file`               | `<unknown>`   |
|  -0.4% |  -0.07ms | 1.3% → 1.2% | 17.7ms → 17.6ms | 31,559 → 31,904 |          0.6µs | `substr`                | `<unknown>`   |
|  -9.5% |  -0.06ms |       <0.1% |   0.6ms → 0.5ms |       970 → 974 |          0.6µs | `is_array`              | `<unknown>`   |
| -21.8% |  -0.05ms |       <0.1% |           0.2ms |         43 → 48 |  5.3µs → 3.7µs | `stream_select`         | `<unknown>`   |
| -58.2% | -32.00µs |       <0.1% |  0.1ms → 23.0µs |         51 → 19 |  1.1µs → 1.2µs | `ini_get`               | `<unknown>`   |
| -20.8% | -30.00µs |       <0.1% |           0.1ms |       172 → 174 |  0.8µs → 0.7µs | `array_key_exists`      | `<unknown>`   |
| -20.6% | -26.00µs |       <0.1% |           0.1ms |         31 → 32 |  4.1µs → 3.1µs | `proc_get_status`       | `<unknown>`   |
| -30.3% | -23.00µs |       <0.1% |           0.1ms |         67 → 35 |  1.1µs → 1.5µs | `filter_var`            | `<unknown>`   |
| -34.3% | -23.00µs |       <0.1% |  0.1ms → 44.0µs |              18 |  3.7µs → 2.4µs | `stream_get_contents`   | `<unknown>`   |
| -56.8% | -21.00µs |       <0.1% | 37.0µs → 16.0µs |         52 → 20 |  0.7µs → 0.8µs | `is_iterable`           | `<unknown>`   |
|  -6.6% | -18.00µs |       <0.1% |           0.3ms |             444 |          0.6µs | `strrpos`               | `<unknown>`   |
| -23.9% | -17.00µs |       <0.1% |           0.1ms |              27 |  2.6µs → 2.0µs | `fread`                 | `<unknown>`   |
| -32.7% | -17.00µs |       <0.1% |  0.1ms → 35.0µs |         48 → 50 |  1.1µs → 0.7µs | `restore_error_handler` | `<unknown>`   |
|  -3.3% | -14.00µs |       <0.1% |           0.4ms |       654 → 660 |          0.6µs | `getPathname`           | `SplFileInfo` |
|  -3.7% | -14.00µs |       <0.1% |           0.4ms |       623 → 629 |          0.6µs | `substr_count`          | `<unknown>`   |

###### Compiler

| Change |   Delta |            % |      CPU time | Calls |          Mean | Function                                     | Location    |
| -----: | ------: | -----------: | ------------: | ----: | ------------: | -------------------------------------------- | ----------- |
| -51.5% | -0.76ms | 0.1% → <0.1% | 1.5ms → 0.7ms |     1 | 1.5ms → 0.7ms | `load::Autoload/AutoloadGenerator.php`       | `<unknown>` |
| -30.3% | -0.20ms |        <0.1% | 0.7ms → 0.5ms |     1 | 0.7ms → 0.5ms | `load::EventDispatcher/EventDispatcher.php`  | `<unknown>` |
| -42.9% | -0.20ms |        <0.1% | 0.5ms → 0.3ms |     1 | 0.5ms → 0.3ms | `load::src/VersionParser.php`                | `<unknown>` |
| -50.1% | -0.18ms |        <0.1% | 0.4ms → 0.2ms |     1 | 0.4ms → 0.2ms | `load::Loader/RootPackageLoader.php`         | `<unknown>` |
| -69.8% | -0.18ms |        <0.1% | 0.3ms → 0.1ms |     1 | 0.3ms → 0.1ms | `load::Downloader/FossilDownloader.php`      | `<unknown>` |
| -28.8% | -0.16ms |        <0.1% | 0.6ms → 0.4ms |     1 | 0.6ms → 0.4ms | `load::Util/Filesystem.php`                  | `<unknown>` |
| -16.2% | -0.14ms | 0.1% → <0.1% | 0.8ms → 0.7ms |     1 | 0.8ms → 0.7ms | `load::console/Application.php`              | `<unknown>` |
| -47.7% | -0.11ms |        <0.1% | 0.2ms → 0.1ms |     1 | 0.2ms → 0.1ms | `load::Archiver/ArchiveManager.php`          | `<unknown>` |
| -44.1% | -0.11ms |        <0.1% | 0.3ms → 0.1ms |     1 | 0.3ms → 0.1ms | `load::Repository/RepositoryFactory.php`     | `<unknown>` |
| -45.3% | -0.11ms |        <0.1% | 0.2ms → 0.1ms |     1 | 0.2ms → 0.1ms | `load::Command/CheckPlatformReqsCommand.php` | `<unknown>` |
| -63.9% | -0.10ms |        <0.1% | 0.2ms → 0.1ms |     1 | 0.2ms → 0.1ms | `load::Util/Loop.php`                        | `<unknown>` |
| -19.5% | -0.10ms |        <0.1% | 0.5ms → 0.4ms |     1 | 0.5ms → 0.4ms | `load::Loader/ValidatingArrayLoader.php`     | `<unknown>` |
| -21.3% | -0.09ms |        <0.1% | 0.4ms → 0.3ms |     1 | 0.4ms → 0.3ms | `load::src/XdebugHandler.php`                | `<unknown>` |
| -14.4% | -0.08ms |        <0.1% | 0.6ms → 0.5ms |     1 | 0.6ms → 0.5ms | `load::Composer/Factory.php`                 | `<unknown>` |
| -24.7% | -0.08ms |        <0.1% | 0.3ms → 0.2ms |     1 | 0.3ms → 0.2ms | `load::Version/VersionGuesser.php`           | `<unknown>` |
| -25.0% | -0.07ms |        <0.1% | 0.3ms → 0.2ms |     1 | 0.3ms → 0.2ms | `load::Constraints/UndefinedConstraint.php`  | `<unknown>` |
| -11.4% | -0.06ms |        <0.1% |         0.5ms |     1 |         0.5ms | `load::Console/Application.php`              | `<unknown>` |
| -20.1% | -0.06ms |        <0.1% | 0.3ms → 0.2ms |     1 | 0.3ms → 0.2ms | `load::Loader/ArrayLoader.php`               | `<unknown>` |
| -44.0% | -0.06ms |        <0.1% |         0.1ms |     1 |         0.1ms | `load::JsonSchema/SchemaStorage.php`         | `<unknown>` |
| -14.0% | -0.05ms |        <0.1% | 0.4ms → 0.3ms |     1 | 0.4ms → 0.3ms | `load::Downloader/FileDownloader.php`        | `<unknown>` |

#### Total CPU time

Means divide by every call, including recursive ones.

##### Regressions

Functions with the largest increase in CPU time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

###### Ours

|  Change |    Delta |             % |          CPU time |             Calls |              Mean | Function              | Location                                       |
| ------: | -------: | ------------: | ----------------: | ----------------: | ----------------: | --------------------- | ---------------------------------------------- |
|   +5.5% | +72.58ms | 95.0% → 95.5% |     1.31s → 1.38s |                 1 |     1.31s → 1.38s | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|   +5.5% | +72.48ms | 95.0% → 95.5% |     1.31s → 1.38s |                 1 |     1.31s → 1.38s | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|   +5.1% | +69.21ms | 98.0% → 98.1% |     1.35s → 1.42s |                 1 |     1.35s → 1.42s | `doRun`               | `Symfony\Component\Console\Application`        |
|   +5.1% | +69.18ms | 98.0% → 98.1% |     1.35s → 1.42s |                 1 |     1.35s → 1.42s | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|   +5.1% | +69.18ms | 98.0% → 98.1% |     1.35s → 1.42s |                 1 |     1.35s → 1.42s | `run`                 | `Symfony\Component\Console\Command\Command`    |
|   +5.0% | +68.91ms | 99.6% → 99.7% |     1.37s → 1.44s |                 1 |     1.37s → 1.44s | `run`                 | `Symfony\Component\Console\Application`        |
|   +5.0% | +68.91ms | 99.6% → 99.7% |     1.37s → 1.44s |                 1 |     1.37s → 1.44s | `run`                 | `Composer\Console\Application`                 |
|   +5.0% | +68.90ms |         99.6% |     1.37s → 1.44s |                 1 |     1.37s → 1.44s | `doRun`               | `Composer\Console\Application`                 |
|   +5.0% | +68.88ms |        100.0% |     1.38s → 1.45s |                 1 |     1.38s → 1.45s | `main()`              | `<unknown>`                                    |
|  +43.0% | +40.34ms |   6.8% → 9.3% |  93.9ms → 134.2ms |         618 → 624 |             0.2ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   +2.6% | +31.31ms | 87.8% → 85.8% |     1.21s → 1.24s |                 3 | 403.2ms → 413.6ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|   +2.2% | +24.38ms | 82.1% → 79.8% |     1.13s → 1.15s |         654 → 660 |             1.7ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|   +1.9% | +20.37ms | 77.8% → 75.5% |     1.07s → 1.09s |         654 → 660 |     1.6ms → 1.7ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +39.4% | +18.12ms |   3.3% → 4.4% |   45.9ms → 64.1ms |     2,485 → 2,509 |   18.5µs → 25.5µs | `normalizePath`       | `Composer\Util\Filesystem`                     |
| +308.6% | +16.44ms |   0.4% → 1.5% |    5.3ms → 21.8ms |     2,483 → 2,507 |     2.1µs → 8.7µs | `isAbsolutePath`      | `Composer\Util\Filesystem`                     |
|  +25.9% | +16.42ms |   4.6% → 5.5% |   63.3ms → 79.8ms |         617 → 623 |             0.1ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |
|   +1.7% | +15.85ms | 66.5% → 64.4% | 916.4ms → 932.2ms | 107,467 → 109,496 |             8.5µs | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|   +1.9% | +15.65ms | 59.5% → 57.7% | 819.5ms → 835.2ms | 110,607 → 112,666 |             7.4µs | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|   +1.9% | +13.16ms | 50.3% → 48.8% | 693.3ms → 706.5ms | 110,607 → 112,666 |             6.3µs | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|   +2.2% |  +9.92ms | 32.8% → 31.9% | 451.3ms → 461.2ms | 114,742 → 116,846 |             3.9µs | `match`               | `Composer\Pcre\Preg`                           |

###### Standard library

|  Change |   Delta |           % |        CPU time |             Calls |            Mean | Function                | Location                     |
| ------: | ------: | ----------: | --------------: | ----------------: | --------------: | ----------------------- | ---------------------------- |
| +145.0% | +6.82ms | 0.3% → 0.8% |  4.7ms → 11.5ms |     7,624 → 7,670 |   0.6µs → 1.5µs | `strtr`                 | `<unknown>`                  |
|   +8.5% | +3.97ms | 3.4% → 3.5% | 47.0ms → 50.9ms |     2,833 → 2,858 | 16.6µs → 17.8µs | `next`                  | `FilterIterator`             |
|  +36.4% | +3.64ms | 0.7% → 0.9% | 10.0ms → 13.6ms |   16,713 → 16,881 |   0.6µs → 0.8µs | `strpos`                | `<unknown>`                  |
|   +7.6% | +2.25ms |        2.2% | 29.6ms → 31.9ms |         654 → 660 | 45.3µs → 48.3µs | `php_strip_whitespace`  | `<unknown>`                  |
|  +38.0% | +1.21ms | 0.2% → 0.3% |   3.2ms → 4.4ms |         837 → 844 |   3.8µs → 5.2µs | `isDir`                 | `SplFileInfo`                |
|  +49.7% | +1.17ms |        0.2% |   2.3ms → 3.5ms |     3,392 → 3,422 |   0.7µs → 1.0µs | `explode`               | `<unknown>`                  |
|  +31.0% | +0.65ms |        0.2% |   2.1ms → 2.7ms |         149 → 150 | 14.1µs → 18.3µs | `getChildren`           | `RecursiveDirectoryIterator` |
|  +34.5% | +0.57ms | 0.1% → 0.2% |   1.6ms → 2.2ms |         152 → 153 | 10.8µs → 14.5µs | `__construct`           | `RecursiveDirectoryIterator` |
|   +0.7% | +0.55ms | 5.5% → 5.3% | 75.5ms → 76.1ms | 116,194 → 118,310 |           0.6µs | `preg_match`            | `<unknown>`                  |
|  +18.4% | +0.42ms |        0.2% |   2.3ms → 2.7ms |         675 → 681 |   3.4µs → 4.0µs | `realpath`              | `<unknown>`                  |
|  +39.4% | +0.33ms |        0.1% |   0.8ms → 1.2ms |                 1 |   0.8ms → 1.2ms | `openssl_x509_parse`    | `<unknown>`                  |
|   +3.0% | +0.32ms |        0.8% | 10.6ms → 10.9ms |     1,460 → 1,376 |   7.3µs → 7.9µs | `preg_match_all`        | `<unknown>`                  |
|  +23.5% | +0.25ms |        0.1% |   1.1ms → 1.3ms |     1,242 → 1,254 |   0.9µs → 1.0µs | `var_export`            | `<unknown>`                  |
|  +23.0% | +0.24ms |        0.1% |   1.0ms → 1.3ms |         837 → 844 |   1.3µs → 1.5µs | `next`                  | `DirectoryIterator`          |
|   +8.0% | +0.24ms |        0.2% |   3.0ms → 3.2ms |     5,012 → 5,056 |           0.6µs | `current`               | `IteratorIterator`           |
|   +7.6% | +0.19ms |        0.2% |   2.5ms → 2.7ms |     3,198 → 3,228 |           0.8µs | `preg_replace_callback` | `<unknown>`                  |
|  +17.7% | +0.18ms |        0.1% |   1.0ms → 1.2ms |               240 |   4.1µs → 4.8µs | `file_exists`           | `<unknown>`                  |
|   +6.5% | +0.16ms |        0.2% |   2.4ms → 2.6ms |         161 → 162 | 15.2µs → 16.1µs | `rewind`                | `FilterIterator`             |
|  +46.5% | +0.12ms |       <0.1% |   0.3ms → 0.4ms |                13 | 20.0µs → 29.3µs | `file_get_contents`     | `<unknown>`                  |
| +323.5% | +0.11ms |       <0.1% |  34.0µs → 0.1ms |                 1 |  34.0µs → 0.1ms | `curl_multi_init`       | `<unknown>`                  |

###### Compiler

|  Change |    Delta |            % |       CPU time | Calls |           Mean | Function                                  | Location    |
| ------: | -------: | -----------: | -------------: | ----: | -------------: | ----------------------------------------- | ----------- |
|  +59.2% |  +0.34ms | <0.1% → 0.1% |  0.6ms → 0.9ms |     1 |  0.6ms → 0.9ms | `load::process/Process.php`               | `<unknown>` |
|  +30.2% |  +0.30ms |         0.1% |  1.0ms → 1.3ms |     1 |  1.0ms → 1.3ms | `load::Repository/ComposerRepository.php` | `<unknown>` |
|  +35.1% |  +0.15ms |        <0.1% |  0.4ms → 0.6ms |     1 |  0.4ms → 0.6ms | `load::Plugin/PluginManager.php`          | `<unknown>` |
|  +38.9% |  +0.14ms |        <0.1% |  0.4ms → 0.5ms |     1 |  0.4ms → 0.5ms | `load::Command/CreateProjectCommand.php`  | `<unknown>` |
|  +20.9% |  +0.11ms |        <0.1% |  0.5ms → 0.7ms |     1 |  0.5ms → 0.7ms | `load::Command/DiagnoseCommand.php`       | `<unknown>` |
|  +18.4% |  +0.11ms |        <0.1% |  0.6ms → 0.7ms |     1 |  0.6ms → 0.7ms | `load::Http/CurlDownloader.php`           | `<unknown>` |
|  +44.7% |  +0.10ms |        <0.1% |  0.2ms → 0.3ms |     1 |  0.2ms → 0.3ms | `load::Util/AuthHelper.php`               | `<unknown>` |
| +321.7% |  +0.07ms |        <0.1% | 23.0µs → 0.1ms |     1 | 23.0µs → 0.1ms | `load::Plugin/CommandEvent.php`           | `<unknown>` |
|  +36.9% |  +0.07ms |        <0.1% |          0.2ms |     1 |          0.2ms | `load::Composer/Cache.php`                | `<unknown>` |
|  +82.9% |  +0.06ms |        <0.1% |          0.1ms |     2 | 38.0µs → 0.1ms | `load::Input/InputArgument.php`           | `<unknown>` |
|  +25.8% |  +0.06ms |        <0.1% |  0.2ms → 0.3ms |     1 |  0.2ms → 0.3ms | `load::Command/UpdateCommand.php`         | `<unknown>` |
| +186.7% |  +0.06ms |        <0.1% | 30.0µs → 0.1ms |     1 | 30.0µs → 0.1ms | `load::finder/SplFileInfo.php`            | `<unknown>` |
|  +62.2% |  +0.06ms |        <0.1% |          0.1ms |     1 |          0.1ms | `load::src/PhpFileParser.php`             | `<unknown>` |
| +240.9% |  +0.05ms |        <0.1% | 22.0µs → 0.1ms |     1 | 22.0µs → 0.1ms | `load::Plugin/PreCommandRunEvent.php`     | `<unknown>` |
|  +13.7% |  +0.05ms |        <0.1% |          0.4ms |     1 |          0.4ms | `load::Downloader/GitDownloader.php`      | `<unknown>` |
|  +25.3% | +49.00µs |        <0.1% |          0.2ms |     1 |          0.2ms | `load::src/ClassMapGenerator.php`         | `<unknown>` |
|  +21.2% | +48.00µs |        <0.1% |  0.2ms → 0.3ms |     1 |  0.2ms → 0.3ms | `load::finder/Finder.php`                 | `<unknown>` |
|  +19.5% | +40.00µs |        <0.1% |          0.2ms |     1 |          0.2ms | `load::Util/Svn.php`                      | `<unknown>` |
|  +25.0% | +37.00µs |        <0.1% |  0.1ms → 0.2ms |     1 |  0.1ms → 0.2ms | `load::Downloader/VcsDownloader.php`      | `<unknown>` |
|  +19.4% | +37.00µs |        <0.1% |          0.2ms |     1 |          0.2ms | `load::Package/Package.php`               | `<unknown>` |

##### Improvements

Functions with the largest decrease in CPU time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

###### Ours

| Change |   Delta |           % |        CPU time |         Calls |            Mean | Function                                                              | Location                                  |
| -----: | ------: | ----------: | --------------: | ------------: | --------------: | --------------------------------------------------------------------- | ----------------------------------------- |
|  -8.6% | -3.48ms | 2.9% → 2.6% | 40.5ms → 37.0ms |             1 | 40.5ms → 37.0ms | `create`                                                              | `Composer\Factory`                        |
|  -8.6% | -3.48ms | 2.9% → 2.6% | 40.5ms → 37.0ms |             2 | 20.2ms → 18.5ms | `createComposer`                                                      | `Composer\Factory`                        |
|  -8.6% | -3.48ms | 2.9% → 2.6% | 40.5ms → 37.0ms |             1 | 40.5ms → 37.0ms | `getComposer`                                                         | `Composer\Console\Application`            |
|  -8.6% | -3.48ms | 2.9% → 2.6% | 40.5ms → 37.0ms |             1 | 40.5ms → 37.0ms | `tryComposer`                                                         | `Composer\Command\BaseCommand`            |
|  -8.4% | -3.40ms | 3.0% → 2.6% | 40.7ms → 37.3ms |             1 | 40.7ms → 37.3ms | `initialize`                                                          | `Composer\Command\BaseCommand`            |
| -24.3% | -3.38ms | 1.0% → 0.7% | 13.9ms → 10.5ms |             1 | 13.9ms → 10.5ms | `validateJsonSchema`                                                  | `Composer\Json\JsonFile`                  |
| -24.2% | -3.38ms | 1.0% → 0.7% | 13.9ms → 10.6ms |             1 | 13.9ms → 10.6ms | `validateSchema`                                                      | `Composer\Json\JsonFile`                  |
| -20.4% | -2.45ms | 0.9% → 0.7% |  12.0ms → 9.6ms |             1 |  12.0ms → 9.6ms | `validate`                                                            | `JsonSchema\Validator`                    |
| -20.9% | -2.45ms | 0.9% → 0.6% |  11.7ms → 9.3ms |             1 |  11.7ms → 9.3ms | `check`                                                               | `JsonSchema\Constraints\SchemaConstraint` |
| -20.9% | -2.45ms | 0.9% → 0.6% |  11.7ms → 9.3ms |            45 |   0.3ms → 0.2ms | `checkUndefined`                                                      | `JsonSchema\Constraints\Constraint`       |
| -20.1% | -2.42ms | 0.9% → 0.7% |  12.0ms → 9.6ms |             1 |  12.0ms → 9.6ms | `check`                                                               | `JsonSchema\Validator`                    |
|  -6.2% | -2.22ms | 2.6% → 2.3% | 35.9ms → 33.7ms |           225 |   0.2ms → 0.1ms | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`       |
|  -5.4% | -2.08ms | 2.8% → 2.5% | 38.6ms → 36.5ms |           226 |           0.2ms | `loadClass`                                                           | `Composer\Autoload\ClassLoader`           |
| -65.1% | -1.43ms | 0.2% → 0.1% |   2.2ms → 0.8ms |       54 → 22 | 40.8µs → 35.0µs | `handle`                                                              | `Composer\Util\ErrorHandler`              |
| -20.3% | -1.37ms | 0.5% → 0.4% |   6.8ms → 5.4ms |            53 |           0.1ms | `resolveRefSchema`                                                    | `JsonSchema\SchemaStorage`                |
| -20.7% | -1.37ms | 0.5% → 0.4% |   6.6ms → 5.2ms |             5 |   1.3ms → 1.0ms | `resolveRef`                                                          | `JsonSchema\SchemaStorage`                |
| -21.1% | -1.37ms | 0.5% → 0.4% |   6.5ms → 5.1ms |             6 |   1.1ms → 0.9ms | `getSchema`                                                           | `JsonSchema\SchemaStorage`                |
| -20.2% | -1.34ms | 0.5% → 0.4% |   6.6ms → 5.3ms |             2 |   3.3ms → 2.6ms | `addSchema`                                                           | `JsonSchema\SchemaStorage`                |
| -20.3% | -1.22ms | 0.4% → 0.3% |   6.0ms → 4.8ms | 1,056 → 1,061 |   5.7µs → 4.5µs | `expandRefs`                                                          | `JsonSchema\SchemaStorage`                |
| -60.7% | -1.22ms |        0.1% |   2.0ms → 0.8ms |       57 → 25 | 35.1µs → 31.5µs | `writeError`                                                          | `Composer\IO\ConsoleIO`                   |

###### Standard library

| Change |    Delta |           % |        CPU time |           Calls |           Mean | Function                | Location      |
| -----: | -------: | ----------: | --------------: | --------------: | -------------: | ----------------------- | ------------- |
| -26.8% |  -0.29ms |        0.1% |   1.1ms → 0.8ms |   1,425 → 1,430 |  0.8µs → 0.6µs | `is_object`             | `<unknown>`   |
| -23.7% |  -0.16ms |       <0.1% |   0.7ms → 0.5ms |       866 → 868 |  0.8µs → 0.6µs | `property_exists`       | `<unknown>`   |
| -10.9% |  -0.10ms |        0.1% |   0.9ms → 0.8ms |              10 |          0.1ms | `proc_open`             | `<unknown>`   |
| -74.1% |  -0.10ms |       <0.1% |  0.1ms → 35.0µs |               1 | 0.1ms → 35.0µs | `unlink`                | `<unknown>`   |
| -29.5% |  -0.09ms |       <0.1% |   0.3ms → 0.2ms |               5 | 0.1ms → 43.0µs | `json_decode`           | `<unknown>`   |
| -36.6% |  -0.08ms |       <0.1% |   0.2ms → 0.1ms |              17 | 13.4µs → 8.5µs | `is_file`               | `<unknown>`   |
|  -0.4% |  -0.07ms | 1.3% → 1.2% | 17.7ms → 17.6ms | 31,559 → 31,904 |          0.6µs | `substr`                | `<unknown>`   |
|  -9.5% |  -0.06ms |       <0.1% |   0.6ms → 0.5ms |       970 → 974 |          0.6µs | `is_array`              | `<unknown>`   |
| -21.8% |  -0.05ms |       <0.1% |           0.2ms |         43 → 48 |  5.3µs → 3.7µs | `stream_select`         | `<unknown>`   |
| -58.2% | -32.00µs |       <0.1% |  0.1ms → 23.0µs |         51 → 19 |  1.1µs → 1.2µs | `ini_get`               | `<unknown>`   |
| -20.8% | -30.00µs |       <0.1% |           0.1ms |       172 → 174 |  0.8µs → 0.7µs | `array_key_exists`      | `<unknown>`   |
| -20.6% | -26.00µs |       <0.1% |           0.1ms |         31 → 32 |  4.1µs → 3.1µs | `proc_get_status`       | `<unknown>`   |
| -30.3% | -23.00µs |       <0.1% |           0.1ms |         67 → 35 |  1.1µs → 1.5µs | `filter_var`            | `<unknown>`   |
| -34.3% | -23.00µs |       <0.1% |  0.1ms → 44.0µs |              18 |  3.7µs → 2.4µs | `stream_get_contents`   | `<unknown>`   |
| -56.8% | -21.00µs |       <0.1% | 37.0µs → 16.0µs |         52 → 20 |  0.7µs → 0.8µs | `is_iterable`           | `<unknown>`   |
|  -6.6% | -18.00µs |       <0.1% |           0.3ms |             444 |          0.6µs | `strrpos`               | `<unknown>`   |
| -23.9% | -17.00µs |       <0.1% |           0.1ms |              27 |  2.6µs → 2.0µs | `fread`                 | `<unknown>`   |
| -32.7% | -17.00µs |       <0.1% |  0.1ms → 35.0µs |         48 → 50 |  1.1µs → 0.7µs | `restore_error_handler` | `<unknown>`   |
|  -3.3% | -14.00µs |       <0.1% |           0.4ms |       654 → 660 |          0.6µs | `getPathname`           | `SplFileInfo` |
|  -3.7% | -14.00µs |       <0.1% |           0.4ms |       623 → 629 |          0.6µs | `substr_count`          | `<unknown>`   |

###### Compiler

| Change |   Delta |            % |       CPU time | Calls |           Mean | Function                                     | Location    |
| -----: | ------: | -----------: | -------------: | ----: | -------------: | -------------------------------------------- | ----------- |
| -51.5% | -0.76ms | 0.1% → <0.1% |  1.5ms → 0.7ms |     1 |  1.5ms → 0.7ms | `load::Autoload/AutoloadGenerator.php`       | `<unknown>` |
| -86.5% | -0.46ms |        <0.1% |  0.5ms → 0.1ms |     1 |  0.5ms → 0.1ms | `load::Constraints/Constraint.php`           | `<unknown>` |
| -69.8% | -0.26ms |        <0.1% |  0.4ms → 0.1ms |     1 |  0.4ms → 0.1ms | `load::Constraints/ObjectConstraint.php`     | `<unknown>` |
| -30.3% | -0.20ms |        <0.1% |  0.7ms → 0.5ms |     1 |  0.7ms → 0.5ms | `load::EventDispatcher/EventDispatcher.php`  | `<unknown>` |
| -42.9% | -0.20ms |        <0.1% |  0.5ms → 0.3ms |     1 |  0.5ms → 0.3ms | `load::src/VersionParser.php`                | `<unknown>` |
| -50.1% | -0.18ms |        <0.1% |  0.4ms → 0.2ms |     1 |  0.4ms → 0.2ms | `load::Loader/RootPackageLoader.php`         | `<unknown>` |
| -69.8% | -0.18ms |        <0.1% |  0.3ms → 0.1ms |     1 |  0.3ms → 0.1ms | `load::Downloader/FossilDownloader.php`      | `<unknown>` |
| -69.5% | -0.17ms |        <0.1% |  0.2ms → 0.1ms |     1 |  0.2ms → 0.1ms | `load::JsonSchema/SchemaStorage.php`         | `<unknown>` |
| -28.8% | -0.16ms |        <0.1% |  0.6ms → 0.4ms |     1 |  0.6ms → 0.4ms | `load::Util/Filesystem.php`                  | `<unknown>` |
| -90.6% | -0.15ms |        <0.1% | 0.2ms → 15.0µs |     1 | 0.2ms → 15.0µs | `load::Constraints/ConstraintInterface.php`  | `<unknown>` |
| -16.2% | -0.14ms | 0.1% → <0.1% |  0.8ms → 0.7ms |     1 |  0.8ms → 0.7ms | `load::console/Application.php`              | `<unknown>` |
| -63.0% | -0.13ms |        <0.1% |  0.2ms → 0.1ms |     1 |  0.2ms → 0.1ms | `load::Constraints/BaseConstraint.php`       | `<unknown>` |
| -36.1% | -0.12ms |        <0.1% |  0.3ms → 0.2ms |     1 |  0.3ms → 0.2ms | `load::Constraints/UndefinedConstraint.php`  | `<unknown>` |
| -47.7% | -0.11ms |        <0.1% |  0.2ms → 0.1ms |     1 |  0.2ms → 0.1ms | `load::Archiver/ArchiveManager.php`          | `<unknown>` |
| -44.1% | -0.11ms |        <0.1% |  0.3ms → 0.1ms |     1 |  0.3ms → 0.1ms | `load::Repository/RepositoryFactory.php`     | `<unknown>` |
| -45.3% | -0.11ms |        <0.1% |  0.2ms → 0.1ms |     1 |  0.2ms → 0.1ms | `load::Command/CheckPlatformReqsCommand.php` | `<unknown>` |
| -63.9% | -0.10ms |        <0.1% |  0.2ms → 0.1ms |     1 |  0.2ms → 0.1ms | `load::Util/Loop.php`                        | `<unknown>` |
| -19.5% | -0.10ms |        <0.1% |  0.5ms → 0.4ms |     1 |  0.5ms → 0.4ms | `load::Loader/ValidatingArrayLoader.php`     | `<unknown>` |
| -21.3% | -0.09ms |        <0.1% |  0.4ms → 0.3ms |     1 |  0.4ms → 0.3ms | `load::src/XdebugHandler.php`                | `<unknown>` |
| -58.9% | -0.08ms |        <0.1% |          0.1ms |     1 |          0.1ms | `load::Constraints/Factory.php`              | `<unknown>` |

##### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |    Delta |      % |      CPU time | Calls | Caller | Location                                    |
| -----: | -------: | -----: | ------------: | ----: | ------ | ------------------------------------------- |
|  +5.5% | +72.58ms | 100.0% | 1.31s → 1.38s |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |    Delta |      % |      CPU time | Calls | Caller    | Location                               |
| -----: | -------: | -----: | ------------: | ----: | --------- | -------------------------------------- |
|  +5.5% | +72.48ms | 100.0% | 1.31s → 1.38s |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |      CPU time | Calls | Caller  | Location                       |
| -----: | -------: | -----: | ------------: | ----: | ------- | ------------------------------ |
|  +5.1% | +69.21ms | 100.0% | 1.35s → 1.42s |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |      CPU time | Calls | Caller  | Location                                |
| -----: | -------: | -----: | ------------: | ----: | ------- | --------------------------------------- |
|  +5.1% | +69.18ms | 100.0% | 1.35s → 1.42s |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |    Delta |      % |      CPU time | Calls | Caller         | Location                                |
| -----: | -------: | -----: | ------------: | ----: | -------------- | --------------------------------------- |
|  +5.1% | +69.18ms | 100.0% | 1.35s → 1.42s |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |      CPU time | Calls | Caller | Location                       |
| -----: | -------: | -----: | ------------: | ----: | ------ | ------------------------------ |
|  +5.0% | +68.91ms | 100.0% | 1.37s → 1.44s |     1 | `run`  | `Composer\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |    Delta |      % |      CPU time | Calls | Caller   | Location    |
| -----: | -------: | -----: | ------------: | ----: | -------- | ----------- |
|  +5.0% | +68.91ms | 100.0% | 1.37s → 1.44s |     1 | `main()` | `<unknown>` |

###### `doRun` (`Composer\Console\Application`)

| Change |    Delta |      % |      CPU time | Calls | Caller | Location                                |
| -----: | -------: | -----: | ------------: | ----: | ------ | --------------------------------------- |
|  +5.0% | +68.90ms | 100.0% | 1.37s → 1.44s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

| Change |    Delta |      % |         CPU time |     Calls | Caller | Location                              |
| -----: | -------: | -----: | ---------------: | --------: | ------ | ------------------------------------- |
| +43.0% | +40.34ms | 100.0% | 93.9ms → 134.2ms | 618 → 624 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |    Delta |      % |      CPU time | Calls | Caller | Location                              |
| -----: | -------: | -----: | ------------: | ----: | ------ | ------------------------------------- |
|  +2.6% | +31.31ms | 100.0% | 1.21s → 1.24s |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |    Delta |      % |      CPU time |     Calls | Caller      | Location                                       |
| -----: | -------: | -----: | ------------: | --------: | ----------- | ---------------------------------------------- |
|  +2.2% | +24.38ms | 100.0% | 1.13s → 1.15s | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |      % |      CPU time |     Calls | Caller        | Location                                   |
| -----: | -------: | -----: | ------------: | --------: | ------------- | ------------------------------------------ |
|  +1.9% | +20.37ms | 100.0% | 1.07s → 1.09s | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `normalizePath` (`Composer\Util\Filesystem`)

| Change |    Delta |             % |        CPU time |         Calls | Caller                 | Location                              |
| -----: | -------: | ------------: | --------------: | ------------: | ---------------------- | ------------------------------------- |
| +47.4% | +10.82ms | 49.7% → 52.5% | 22.8ms → 33.6ms | 1,234 → 1,246 | `findShortestPath`     | `Composer\Util\Filesystem`            |
| +32.0% |  +7.29ms | 49.5% → 46.9% | 22.8ms → 30.0ms | 1,235 → 1,247 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
|  +3.1% |  +8.00µs |   0.6% → 0.4% |           0.3ms |            14 | `findShortestPathCode` | `Composer\Util\Filesystem`            |
|  +1.0% |  +1.00µs |          0.2% |           0.1ms |             2 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |

###### `isAbsolutePath` (`Composer\Util\Filesystem`)

|  Change |    Delta |             % |        CPU time |         Calls | Caller                 | Location                              |
| ------: | -------: | ------------: | --------------: | ------------: | ---------------------- | ------------------------------------- |
| +493.2% | +16.40ms | 62.4% → 90.6% |  3.3ms → 19.7ms | 1,235 → 1,247 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
|   +2.0% | +39.00µs |  37.1% → 9.3% |           2.0ms | 1,234 → 1,246 | `findShortestPath`     | `Composer\Util\Filesystem`            |
|  -12.5% |  -3.00µs |   0.5% → 0.1% | 24.0µs → 21.0µs |            14 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

###### `findShortestPath` (`Composer\Util\Filesystem`)

| Change |    Delta |      % |        CPU time |     Calls | Caller        | Location                              |
| -----: | -------: | -----: | --------------: | --------: | ------------- | ------------------------------------- |
| +25.9% | +16.42ms | 100.0% | 63.3ms → 79.8ms | 617 → 623 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |     % |          CPU time |             Calls | Caller        | Location                                    |
| -----: | -------: | ----: | ----------------: | ----------------: | ------------- | ------------------------------------------- |
|  +1.7% | +15.92ms | 99.9% | 915.7ms → 931.6ms | 107,437 → 109,466 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
| -10.7% |  -0.07ms |  0.1% |     0.7ms → 0.6ms |                30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |             % |          CPU time |             Calls | Caller            | Location                                       |
| -----: | -------: | ------------: | ----------------: | ----------------: | ----------------- | ---------------------------------------------- |
|  +1.7% | +13.29ms | 97.0% → 96.8% | 795.1ms → 808.4ms | 107,467 → 109,496 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| +12.2% |  +2.29ms |   2.3% → 2.5% |   18.8ms → 21.1ms |     2,485 → 2,509 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  +1.4% |  +0.08ms |          0.7% |             5.6ms |         654 → 660 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| -21.4% |  -9.00µs |         <0.1% |   42.0µs → 33.0µs |                 1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |      % |          CPU time |             Calls | Caller                | Location             |
| -----: | -------: | -----: | ----------------: | ----------------: | --------------------- | -------------------- |
|  +1.9% | +13.16ms | 100.0% | 693.3ms → 706.5ms | 110,607 → 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |   Delta |             % |          CPU time |             Calls | Caller              | Location             |
| -----: | ------: | ------------: | ----------------: | ----------------: | ------------------- | -------------------- |
|  +2.1% | +9.27ms | 96.3% → 96.2% | 434.6ms → 443.9ms | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  +3.9% | +0.65ms |   3.7% → 3.8% |   16.7ms → 17.3ms |     4,135 → 4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `strtr` (`<unknown>`)

|  Change |    Delta |             % |        CPU time |         Calls | Caller             | Location                                              |
| ------: | -------: | ------------: | --------------: | ------------: | ------------------ | ----------------------------------------------------- |
| +448.1% |  +6.51ms | 30.9% → 69.1% |   1.5ms → 8.0ms | 2,485 → 2,509 | `normalizePath`    | `Composer\Util\Filesystem`                            |
|  +15.4% |  +0.30ms | 41.2% → 19.4% |   1.9ms → 2.2ms | 3,475 → 3,517 | `findShortestPath` | `Composer\Util\Filesystem`                            |
|   +7.8% | +33.00µs |   9.0% → 3.9% |   0.4ms → 0.5ms |     654 → 660 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator`        |
|  -58.7% | -27.00µs |   1.0% → 0.2% | 46.0µs → 19.0µs |       52 → 20 | `formatAndWrap`    | `Symfony\Component\Console\Formatter\OutputFormatter` |
|   +3.1% | +14.00µs |   9.5% → 4.0% |   0.4ms → 0.5ms |     619 → 625 | `addClass`         | `Composer\ClassMapGenerator\ClassMap`                 |

###### `next` (`FilterIterator`)

| Change |   Delta |             % |        CPU time |         Calls | Caller      | Location                                       |
| -----: | ------: | ------------: | --------------: | ------------: | ----------- | ---------------------------------------------- |
|  +8.5% | +3.97ms |        100.0% | 47.0ms → 50.9ms |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +9.7% | +3.84ms | 84.4% → 85.3% | 39.6ms → 43.5ms | 2,179 → 2,198 | `next`      | `FilterIterator`                               |

###### `strpos` (`<unknown>`)

|  Change |   Delta |             % |      CPU time |         Calls | Caller             | Location                                       |
| ------: | ------: | ------------: | ------------: | ------------: | ------------------ | ---------------------------------------------- |
| +125.6% | +3.46ms | 27.6% → 45.7% | 2.8ms → 6.2ms | 4,709 → 4,763 | `findShortestPath` | `Composer\Util\Filesystem`                     |
|   +8.8% | +0.07ms |   8.4% → 6.7% | 0.8ms → 0.9ms | 1,308 → 1,320 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|   +3.9% | +0.07ms | 18.4% → 14.0% | 1.8ms → 1.9ms | 3,100 → 3,130 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
|   -1.9% | -0.06ms | 29.4% → 21.1% |         2.9ms | 4,970 → 5,018 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|   +6.8% | +0.05ms |   7.5% → 5.9% |         0.8ms | 1,236 → 1,248 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator`          |

###### `php_strip_whitespace` (`<unknown>`)

| Change |   Delta |      % |        CPU time |     Calls | Caller        | Location                                   |
| -----: | ------: | -----: | --------------: | --------: | ------------- | ------------------------------------------ |
|  +7.6% | +2.25ms | 100.0% | 29.6ms → 31.9ms | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `isDir` (`SplFileInfo`)

| Change |   Delta |      % |      CPU time |     Calls | Caller   | Location                                                   |
| -----: | ------: | -----: | ------------: | --------: | -------- | ---------------------------------------------------------- |
| +38.0% | +1.21ms | 100.0% | 3.2ms → 4.4ms | 837 → 844 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

###### `explode` (`<unknown>`)

| Change |    Delta |             % |        CPU time |         Calls | Caller                | Location                                          |
| -----: | -------: | ------------: | --------------: | ------------: | --------------------- | ------------------------------------------------- |
| +67.9% |  +1.13ms | 70.7% → 79.2% |   1.7ms → 2.8ms | 2,485 → 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
| +12.5% |  +0.07ms | 22.1% → 16.6% |   0.5ms → 0.6ms |     654 → 660 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
| -11.5% | -14.00µs |   5.2% → 3.1% |           0.1ms |           194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
| -50.0% |  -9.00µs |   0.8% → 0.3% |  18.0µs → 9.0µs |            23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |
|  +5.9% |  +1.00µs |   0.7% → 0.5% | 17.0µs → 18.0µs |            25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |   Delta |      % |      CPU time |     Calls | Caller        | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| +31.0% | +0.65ms | 100.0% | 2.1ms → 2.7ms | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `__construct` (`RecursiveDirectoryIterator`)

| Change |   Delta |      % |      CPU time |     Calls | Caller        | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| +34.5% | +0.57ms | 100.0% | 1.6ms → 2.2ms | 152 → 153 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `preg_match` (`<unknown>`)

| Change |    Delta |             % |        CPU time |             Calls | Caller         | Location                                                       |
| -----: | -------: | ------------: | --------------: | ----------------: | -------------- | -------------------------------------------------------------- |
|  +0.4% |  +0.31ms | 97.8% → 97.5% | 73.8ms → 74.2ms | 114,742 → 116,846 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
| +13.2% |  +0.17ms |   1.7% → 1.9% |   1.3ms → 1.5ms |     1,342 → 1,354 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| +67.7% |  +0.07ms |   0.1% → 0.2% |   0.1ms → 0.2ms |                48 | `validateName` | `Symfony\Component\Console\Command\Command`                    |
| -18.4% | -18.00µs |          0.1% |           0.1ms |                 4 | `normalize`    | `Composer\Semver\VersionParser`                                |
| +47.1% | +16.00µs |  <0.1% → 0.1% |  34.0µs → 0.1ms |                 1 | `check`        | `JsonSchema\Constraints\StringConstraint`                      |

###### `realpath` (`<unknown>`)

|  Change |   Delta |             % |       CPU time |     Calls | Caller           | Location                                                  |
| ------: | ------: | ------------: | -------------: | --------: | ---------------- | --------------------------------------------------------- |
|  +18.6% | +0.42ms | 98.6% → 98.8% |  2.3ms → 2.7ms | 657 → 663 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator`            |
|  +33.3% | +2.00µs |          0.3% |  6.0µs → 8.0µs |         5 | `createComposer` | `Composer\Factory`                                        |
|  -50.0% | -2.00µs |   0.2% → 0.1% |  4.0µs → 2.0µs |         4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`                     |
| +100.0% | +1.00µs |  <0.1% → 0.1% |  1.0µs → 2.0µs |         1 | `configure`      | `Symfony\Component\Console\Command\DumpCompletionCommand` |
|  -10.0% | -1.00µs |   0.4% → 0.3% | 10.0µs → 9.0µs |         6 | `dump`           | `Composer\Autoload\AutoloadGenerator`                     |

###### `openssl_x509_parse` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller           | Location                     |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ---------------------------- |
| +39.4% | +0.33ms | 100.0% | 0.8ms → 1.2ms |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle` |

###### `preg_match_all` (`<unknown>`)

| Change |    Delta |             % |        CPU time |         Calls | Caller                  | Location                                              |
| -----: | -------: | ------------: | --------------: | ------------: | ----------------------- | ----------------------------------------------------- |
|  +3.8% |  +0.40ms | 98.0% → 98.8% | 10.4ms → 10.8ms | 1,308 → 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
| -32.8% | -43.00µs |   1.2% → 0.8% |           0.1ms |       52 → 20 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -48.1% | -39.00µs |   0.8% → 0.4% |  0.1ms → 42.0µs |      100 → 36 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `var_export` (`<unknown>`)

|  Change |    Delta |             % |       CPU time |     Calls | Caller                 | Location                              |
| ------: | -------: | ------------: | -------------: | --------: | ---------------------- | ------------------------------------- |
|  +38.5% |  +0.17ms | 40.4% → 45.3% |  0.4ms → 0.6ms | 618 → 624 | `dump`                 | `Composer\Autoload\AutoloadGenerator` |
|  +12.6% |  +0.06ms | 44.3% → 40.3% |          0.5ms | 618 → 624 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
| +566.7% | +17.00µs |   0.3% → 1.5% | 3.0µs → 20.0µs |         1 | `findShortestPathCode` | `Composer\Util\Filesystem`            |
|   +5.6% |  +9.00µs | 15.1% → 12.9% |          0.2ms |         5 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator` |

###### `next` (`DirectoryIterator`)

| Change |   Delta |      % |      CPU time |     Calls | Caller | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------ | -------------------------------------------------------------- |
| +23.0% | +0.24ms | 100.0% | 1.0ms → 1.3ms | 837 → 844 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `current` (`IteratorIterator`)

| Change |    Delta |             % |       CPU time |         Calls | Caller      | Location                                                   |
| -----: | -------: | ------------: | -------------: | ------------: | ----------- | ---------------------------------------------------------- |
| +17.4% |  +0.21ms | 39.9% → 43.3% |  1.2ms → 1.4ms | 2,167 → 2,186 | `next`      | `FilterIterator`                                           |
|  +8.8% | +35.00µs | 13.4% → 13.5% |          0.4ms |     654 → 660 | `accept`    | `Symfony\Component\Finder\Iterator\PathFilterIterator`     |
| -60.0% |  -6.00µs |   0.3% → 0.1% | 10.0µs → 4.0µs |            12 | `rewind`    | `FilterIterator`                                           |
|  +1.0% |  +4.00µs | 13.1% → 12.3% |          0.4ms |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator`             |
|  -0.6% |  -3.00µs | 18.1% → 16.7% |          0.5ms |     837 → 844 | `accept`    | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

###### `preg_replace_callback` (`<unknown>`)

| Change |    Delta |             % |       CPU time |         Calls | Caller                | Location                            |
| -----: | -------: | ------------: | -------------: | ------------: | --------------------- | ----------------------------------- |
|  +6.7% |  +0.16ms | 98.6% → 97.7% |  2.4ms → 2.6ms | 3,191 → 3,221 | `replaceCallback`     | `Composer\Pcre\Preg`                |
| +74.3% | +26.00µs |   1.4% → 2.3% | 35.0µs → 0.1ms |             7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `file_exists` (`<unknown>`)

|  Change |    Delta |             % |        CPU time | Calls | Caller                                            | Location                                 |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------------------------------- | ---------------------------------------- |
|  +19.1% |  +0.17ms | 91.9% → 92.9% |   0.9ms → 1.1ms |   225 | `findFileWithExtension`                           | `Composer\Autoload\ClassLoader`          |
|     new | +26.00µs |   0.0% → 2.2% |    0ms → 26.0µs | 0 → 1 | `isDocker`                                        | `Composer\Util\Platform`                 |
| removed | -23.00µs |   2.3% → 0.0% |    23.0µs → 0ms | 1 → 0 | `doRun`                                           | `Composer\Console\Application`           |
|  -78.9% | -15.00µs |   1.9% → 0.3% |  19.0µs → 4.0µs |     1 | `{closure:Composer\Console\Application::doRun()}` | `Composer\Console\Application:353 → 349` |
|  +41.7% |  +5.00µs |   1.2% → 1.5% | 12.0µs → 17.0µs |     3 | `dump`                                            | `Composer\Autoload\AutoloadGenerator`    |

###### `rewind` (`FilterIterator`)

| Change |    Delta |             % |      CPU time |     Calls | Caller      | Location                                       |
| -----: | -------: | ------------: | ------------: | --------: | ----------- | ---------------------------------------------- |
| +47.0% |  +0.19ms | 16.3% → 22.5% | 0.4ms → 0.6ms |         3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +44.4% |  +0.15ms | 14.2% → 19.3% | 0.3ms → 0.5ms |        12 | `rewind`    | `FilterIterator`                               |
|  -1.4% | -29.00µs | 83.7% → 77.5% |         2.0ms | 146 → 147 | `next`      | `FilterIterator`                               |

###### `file_get_contents` (`<unknown>`)

|  Change |    Delta |             % |        CPU time | Calls | Caller           | Location                                    |
| ------: | -------: | ------------: | --------------: | ----: | ---------------- | ------------------------------------------- |
| +168.1% |  +0.12ms | 27.7% → 50.7% |   0.1ms → 0.2ms |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`                |
|  +40.3% | +29.00µs | 27.7% → 26.5% |           0.1ms |     6 | `call`           | `Composer\Util\Silencer`                    |
|  -44.8% | -26.00µs |  22.3% → 8.4% |  0.1ms → 32.0µs |     1 | `retrieve`       | `JsonSchema\Uri\Retrievers\FileGetContents` |
|  -28.6% |  -4.00µs |   5.4% → 2.6% | 14.0µs → 10.0µs |     1 | `doRun`          | `Composer\Console\Application`              |
|  +18.2% |  +2.00µs |   4.2% → 3.4% | 11.0µs → 13.0µs |     1 | `createComposer` | `Composer\Factory`                          |

###### `curl_multi_init` (`<unknown>`)

|  Change |   Delta |      % |       CPU time | Calls | Caller        | Location                            |
| ------: | ------: | -----: | -------------: | ----: | ------------- | ----------------------------------- |
| +323.5% | +0.11ms | 100.0% | 34.0µs → 0.1ms |     1 | `__construct` | `Composer\Util\Http\CurlDownloader` |

###### `load::process/Process.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +59.2% | +0.34ms | 100.0% | 0.6ms → 0.9ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Repository/ComposerRepository.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +30.2% | +0.30ms | 100.0% | 1.0ms → 1.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/PluginManager.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +35.1% | +0.15ms | 100.0% | 0.4ms → 0.6ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/CreateProjectCommand.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +38.9% | +0.14ms | 100.0% | 0.4ms → 0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/DiagnoseCommand.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +20.9% | +0.11ms | 100.0% | 0.5ms → 0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Http/CurlDownloader.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +18.4% | +0.11ms | 100.0% | 0.6ms → 0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/AuthHelper.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +44.7% | +0.10ms | 100.0% | 0.2ms → 0.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/CommandEvent.php` (`<unknown>`)

|  Change |   Delta |      % |       CPU time | Calls | Caller                                                                | Location                            |
| ------: | ------: | -----: | -------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +321.7% | +0.07ms | 100.0% | 23.0µs → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Composer/Cache.php` (`<unknown>`)

| Change |   Delta |      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +36.9% | +0.07ms | 100.0% |    0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Input/InputArgument.php` (`<unknown>`)

| Change |   Delta |      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +82.9% | +0.06ms | 100.0% |    0.1ms |     2 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/UpdateCommand.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +25.8% | +0.06ms | 100.0% | 0.2ms → 0.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::finder/SplFileInfo.php` (`<unknown>`)

|  Change |   Delta |      % |       CPU time | Calls | Caller                                                                | Location                            |
| ------: | ------: | -----: | -------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +186.7% | +0.06ms | 100.0% | 30.0µs → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/PhpFileParser.php` (`<unknown>`)

| Change |   Delta |      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +62.2% | +0.06ms | 100.0% |    0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/PreCommandRunEvent.php` (`<unknown>`)

|  Change |   Delta |      % |       CPU time | Calls | Caller                                                                | Location                            |
| ------: | ------: | -----: | -------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +240.9% | +0.05ms | 100.0% | 22.0µs → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/GitDownloader.php` (`<unknown>`)

| Change |   Delta |      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +13.7% | +0.05ms | 100.0% |    0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/ClassMapGenerator.php` (`<unknown>`)

| Change |    Delta |      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +25.3% | +49.00µs | 100.0% |    0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::finder/Finder.php` (`<unknown>`)

| Change |    Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +21.2% | +48.00µs | 100.0% | 0.2ms → 0.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Svn.php` (`<unknown>`)

| Change |    Delta |      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +19.5% | +40.00µs | 100.0% |    0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/VcsDownloader.php` (`<unknown>`)

| Change |    Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +25.0% | +37.00µs | 100.0% | 0.1ms → 0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Package/Package.php` (`<unknown>`)

| Change |    Delta |      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | -------: | -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +19.4% | +37.00µs | 100.0% |    0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `create` (`Composer\Factory`)

| Change |   Delta |      % |        CPU time | Calls | Caller        | Location                       |
| -----: | ------: | -----: | --------------: | ----: | ------------- | ------------------------------ |
|  -8.6% | -3.48ms | 100.0% | 40.5ms → 37.0ms |     1 | `getComposer` | `Composer\Console\Application` |

###### `createComposer` (`Composer\Factory`)

| Change |   Delta |           % |        CPU time | Calls | Caller                 | Location           |
| -----: | ------: | ----------: | --------------: | ----: | ---------------------- | ------------------ |
|  -8.6% | -3.48ms |      100.0% | 40.5ms → 37.0ms |     1 | `create`               | `Composer\Factory` |
| -71.1% | -0.11ms | 0.4% → 0.1% |  0.2ms → 44.0µs |     1 | `createGlobalComposer` | `Composer\Factory` |

###### `getComposer` (`Composer\Console\Application`)

| Change |   Delta |      % |        CPU time | Calls | Caller        | Location                       |
| -----: | ------: | -----: | --------------: | ----: | ------------- | ------------------------------ |
|  -8.6% | -3.48ms | 100.0% | 40.5ms → 37.0ms |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

| Change |   Delta |      % |        CPU time | Calls | Caller       | Location                       |
| -----: | ------: | -----: | --------------: | ----: | ------------ | ------------------------------ |
|  -8.6% | -3.48ms | 100.0% | 40.5ms → 37.0ms |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `initialize` (`Composer\Command\BaseCommand`)

| Change |   Delta |      % |        CPU time | Calls | Caller | Location                                    |
| -----: | ------: | -----: | --------------: | ----: | ------ | ------------------------------------------- |
|  -8.4% | -3.40ms | 100.0% | 40.7ms → 37.3ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `validateJsonSchema` (`Composer\Json\JsonFile`)

| Change |   Delta |      % |        CPU time | Calls | Caller           | Location                 |
| -----: | ------: | -----: | --------------: | ----: | ---------------- | ------------------------ |
| -24.3% | -3.38ms | 100.0% | 13.9ms → 10.5ms |     1 | `validateSchema` | `Composer\Json\JsonFile` |

###### `validateSchema` (`Composer\Json\JsonFile`)

| Change |   Delta |      % |        CPU time | Calls | Caller           | Location           |
| -----: | ------: | -----: | --------------: | ----: | ---------------- | ------------------ |
| -24.2% | -3.38ms | 100.0% | 13.9ms → 10.6ms |     1 | `createComposer` | `Composer\Factory` |

###### `validate` (`JsonSchema\Validator`)

| Change |   Delta |      % |       CPU time | Calls | Caller  | Location               |
| -----: | ------: | -----: | -------------: | ----: | ------- | ---------------------- |
| -20.4% | -2.45ms | 100.0% | 12.0ms → 9.6ms |     1 | `check` | `JsonSchema\Validator` |

###### `check` (`JsonSchema\Constraints\SchemaConstraint`)

| Change |   Delta |      % |       CPU time | Calls | Caller     | Location               |
| -----: | ------: | -----: | -------------: | ----: | ---------- | ---------------------- |
| -20.9% | -2.45ms | 100.0% | 11.7ms → 9.3ms |     1 | `validate` | `JsonSchema\Validator` |

###### `checkUndefined` (`JsonSchema\Constraints\Constraint`)

| Change |   Delta |             % |       CPU time | Calls | Caller               | Location                                  |
| -----: | ------: | ------------: | -------------: | ----: | -------------------- | ----------------------------------------- |
| -20.9% | -2.45ms |        100.0% | 11.7ms → 9.3ms |     1 | `check`              | `JsonSchema\Constraints\SchemaConstraint` |
| -13.4% | -0.43ms | 27.4% → 30.0% |  3.2ms → 2.8ms |    44 | `validateProperties` | `JsonSchema\Constraints\ObjectConstraint` |

###### `check` (`JsonSchema\Validator`)

| Change |   Delta |      % |       CPU time | Calls | Caller               | Location                 |
| -----: | ------: | -----: | -------------: | ----: | -------------------- | ------------------------ |
| -20.1% | -2.42ms | 100.0% | 12.0ms → 9.6ms |     1 | `validateJsonSchema` | `Composer\Json\JsonFile` |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`Composer\Autoload\ClassLoader:575`)

| Change |   Delta |      % |        CPU time | Calls | Caller      | Location                        |
| -----: | ------: | -----: | --------------: | ----: | ----------- | ------------------------------- |
|  -6.2% | -2.22ms | 100.0% | 35.9ms → 33.7ms |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change |   Delta |             % |      CPU time | Calls | Caller                                                                | Location                                |
| -----: | ------: | ------------: | ------------: | ----: | --------------------------------------------------------------------- | --------------------------------------- |
| -30.4% | -1.35ms |  11.5% → 8.5% | 4.5ms → 3.1ms |    11 | `createComposer`                                                      | `Composer\Factory`                      |
| -40.9% | -0.74ms |   4.7% → 2.9% | 1.8ms → 1.1ms |     8 | `createInstanceFor`                                                   | `JsonSchema\Constraints\Factory`        |
| -78.1% | -0.69ms |   2.3% → 0.5% | 0.9ms → 0.2ms |     2 | `__construct`                                                         | `JsonSchema\Constraints\BaseConstraint` |
|  -6.9% | -0.47ms | 17.4% → 17.1% | 6.7ms → 6.3ms |    62 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`     |
|  +4.9% | +0.35ms | 18.6% → 20.7% | 7.2ms → 7.5ms |    31 | `getDefaultCommands`                                                  | `Composer\Console\Application`          |

###### `handle` (`Composer\Util\ErrorHandler`)

|  Change |   Delta |            % |    CPU time | Calls | Caller                                      | Location    |
| ------: | ------: | -----------: | ----------: | ----: | ------------------------------------------- | ----------- |
| removed | -0.41ms | 18.6% → 0.0% | 0.4ms → 0ms | 9 → 0 | `load::Constraints/Constraint.php`          | `<unknown>` |
| removed | -0.22ms | 10.1% → 0.0% | 0.2ms → 0ms | 5 → 0 | `load::Constraints/ObjectConstraint.php`    | `<unknown>` |
| removed | -0.13ms |  6.0% → 0.0% | 0.1ms → 0ms | 3 → 0 | `load::Constraints/ConstraintInterface.php` | `<unknown>` |
| removed | -0.13ms |  5.8% → 0.0% | 0.1ms → 0ms | 3 → 0 | `load::Constraints/BaseConstraint.php`      | `<unknown>` |
| removed | -0.11ms |  5.1% → 0.0% | 0.1ms → 0ms | 2 → 0 | `load::JsonSchema/SchemaStorage.php`        | `<unknown>` |

###### `resolveRefSchema` (`JsonSchema\SchemaStorage`)

| Change |   Delta |           % |        CPU time | Calls | Caller           | Location                            |
| -----: | ------: | ----------: | --------------: | ----: | ---------------- | ----------------------------------- |
| -20.3% | -1.37ms |      100.0% |   6.8ms → 5.4ms |    45 | `checkUndefined` | `JsonSchema\Constraints\Constraint` |
|  -4.3% | -1.00µs | 0.3% → 0.4% | 23.0µs → 22.0µs |     8 | `resolveRef`     | `JsonSchema\SchemaStorage`          |

###### `resolveRef` (`JsonSchema\SchemaStorage`)

| Change |   Delta |      % |      CPU time | Calls | Caller             | Location                   |
| -----: | ------: | -----: | ------------: | ----: | ------------------ | -------------------------- |
| -20.7% | -1.37ms | 100.0% | 6.6ms → 5.2ms |     5 | `resolveRefSchema` | `JsonSchema\SchemaStorage` |

###### `getSchema` (`JsonSchema\SchemaStorage`)

| Change |   Delta |      % |      CPU time | Calls | Caller       | Location                   |
| -----: | ------: | -----: | ------------: | ----: | ------------ | -------------------------- |
| -21.1% | -1.37ms | 100.0% | 6.5ms → 5.1ms |     5 | `resolveRef` | `JsonSchema\SchemaStorage` |

###### `addSchema` (`JsonSchema\SchemaStorage`)

| Change |    Delta |             % |      CPU time | Calls | Caller      | Location                   |
| -----: | -------: | ------------: | ------------: | ----: | ----------- | -------------------------- |
| -21.2% |  -1.37ms | 97.7% → 96.5% | 6.5ms → 5.1ms |     1 | `getSchema` | `JsonSchema\SchemaStorage` |
| +20.4% | +31.00µs |   2.3% → 3.5% |         0.2ms |     1 | `validate`  | `JsonSchema\Validator`     |

###### `expandRefs` (`JsonSchema\SchemaStorage`)

| Change |   Delta |             % |      CPU time |         Calls | Caller       | Location                   |
| -----: | ------: | ------------: | ------------: | ------------: | ------------ | -------------------------- |
| -21.2% | -1.25ms | 97.5% → 96.4% | 5.9ms → 4.6ms | 1,054 → 1,059 | `expandRefs` | `JsonSchema\SchemaStorage` |
| -20.3% | -1.22ms |        100.0% | 6.0ms → 4.8ms |             2 | `addSchema`  | `JsonSchema\SchemaStorage` |

###### `writeError` (`Composer\IO\ConsoleIO`)

| Change |   Delta |             % |        CPU time |   Calls | Caller           | Location                              |
| -----: | ------: | ------------: | --------------: | ------: | ---------------- | ------------------------------------- |
| -66.1% | -1.22ms | 91.9% → 79.2% |   1.8ms → 0.6ms | 47 → 15 | `handle`         | `Composer\Util\ErrorHandler`          |
|  +8.9% | +7.00µs |  3.9% → 10.9% |           0.1ms |       2 | `dump`           | `Composer\Autoload\AutoloadGenerator` |
| -33.3% | -5.00µs |   0.7% → 1.3% | 15.0µs → 10.0µs |       2 | `doRun`          | `Composer\Console\Application`        |
|  -3.3% | -2.00µs |   3.0% → 7.4% |           0.1ms |       4 | `log`            | `Composer\IO\BaseIO`                  |
| +33.3% | +1.00µs |   0.1% → 0.5% |   3.0µs → 4.0µs |       1 | `createComposer` | `Composer\Factory`                    |

###### `is_object` (`<unknown>`)

| Change |    Delta |             % |        CPU time |         Calls | Caller             | Location                                           |
| -----: | -------: | ------------: | --------------: | ------------: | ------------------ | -------------------------------------------------- |
| -30.4% |  -0.25ms | 76.5% → 72.7% |   0.8ms → 0.6ms | 1,056 → 1,061 | `expandRefs`       | `JsonSchema\SchemaStorage`                         |
| -46.9% | -23.00µs |   4.5% → 3.3% | 49.0µs → 26.0µs |            45 | `isObject`         | `JsonSchema\Constraints\TypeCheck\LooseTypeCheck`  |
| -27.3% |  -9.00µs |   3.1% → 3.0% | 33.0µs → 24.0µs |            53 | `resolveRefSchema` | `JsonSchema\SchemaStorage`                         |
| +14.8% |  +4.00µs |   2.5% → 3.9% | 27.0µs → 31.0µs |            45 | `check`            | `JsonSchema\Constraints\UndefinedConstraint`       |
| -13.3% |  -4.00µs |   2.8% → 3.3% | 30.0µs → 26.0µs |            47 | `isObject`         | `JsonSchema\Constraints\TypeCheck\StrictTypeCheck` |

###### `property_exists` (`<unknown>`)

| Change |    Delta |             % |        CPU time |     Calls | Caller             | Location                                  |
| -----: | -------: | ------------: | --------------: | --------: | ------------------ | ----------------------------------------- |
| -24.8% |  -0.13ms | 80.2% → 79.1% |   0.5ms → 0.4ms | 702 → 704 | `expandRefs`       | `JsonSchema\SchemaStorage`                |
| -24.1% | -20.00µs | 12.6% → 12.5% |           0.1ms |       100 | `getProperty`      | `JsonSchema\Constraints\ObjectConstraint` |
| -18.4% |  -7.00µs |   5.8% → 6.2% | 38.0µs → 31.0µs |        53 | `resolveRefSchema` | `JsonSchema\SchemaStorage`                |
| +40.0% |  +2.00µs |   0.8% → 1.4% |   5.0µs → 7.0µs |         8 | `resolveRef`       | `JsonSchema\SchemaStorage`                |

###### `proc_open` (`<unknown>`)

| Change |    Delta |             % |      CPU time | Calls | Caller            | Location                             |
| -----: | -------: | ------------: | ------------: | ----: | ----------------- | ------------------------------------ |
| -15.9% |  -0.12ms | 82.9% → 78.3% | 0.8ms → 0.7ms |     8 | `start`           | `Symfony\Component\Process\Process`  |
| +13.0% | +21.00µs | 17.1% → 21.7% |         0.2ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `unlink` (`<unknown>`)

| Change |   Delta |      % |       CPU time | Calls | Caller                                            | Location                                 |
| -----: | ------: | -----: | -------------: | ----: | ------------------------------------------------- | ---------------------------------------- |
| -74.1% | -0.10ms | 100.0% | 0.1ms → 35.0µs |     1 | `{closure:Composer\Console\Application::doRun()}` | `Composer\Console\Application:353 → 349` |

###### `json_decode` (`<unknown>`)

| Change |   Delta |             % |        CPU time | Calls | Caller       | Location                       |
| -----: | ------: | ------------: | --------------: | ----: | ------------ | ------------------------------ |
| -35.7% | -0.10ms | 92.8% → 84.7% |   0.3ms → 0.2ms |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever`  |
| +66.7% | +8.00µs |   3.9% → 9.3% | 12.0µs → 20.0µs |     2 | `parseJson`  | `Composer\Json\JsonFile`       |
| +50.0% | +3.00µs |   2.0% → 4.2% |   6.0µs → 9.0µs |     1 | `doRun`      | `Composer\Console\Application` |

###### `is_file` (`<unknown>`)

|  Change |    Delta |             % |        CPU time | Calls | Caller           | Location                                       |
| ------: | -------: | ------------: | --------------: | ----: | ---------------- | ---------------------------------------------- |
|  -85.5% |  -0.10ms | 51.5% → 11.8% |  0.1ms → 17.0µs |     1 | `createComposer` | `Composer\Factory`                             |
| +110.0% | +11.00µs |  4.4% → 14.6% | 10.0µs → 21.0µs |     3 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +20.0% | +10.00µs | 22.0% → 41.7% |           0.1ms |     2 | `isFile`         | `Composer\CaBundle\CaBundle`                   |
|  -16.7% |  -7.00µs | 18.5% → 24.3% | 42.0µs → 35.0µs |     9 | `exists`         | `Composer\Json\JsonFile`                       |
| +100.0% |  +3.00µs |   1.3% → 4.2% |   3.0µs → 6.0µs |     1 | `isReadable`     | `Composer\Util\Filesystem`                     |

###### `substr` (`<unknown>`)

| Change |    Delta |           % |       CPU time |         Calls | Caller             | Location                                              |
| -----: | -------: | ----------: | -------------: | ------------: | ------------------ | ----------------------------------------------------- |
| +16.8% |  +0.07ms | 2.3% → 2.7% |  0.4ms → 0.5ms |     654 → 660 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator`        |
|  -8.7% |  -0.07ms | 4.2% → 3.9% |  0.8ms → 0.7ms | 1,234 → 1,246 | `findShortestPath` | `Composer\Util\Filesystem`                            |
| -58.2% |  -0.05ms | 0.5% → 0.2% | 0.1ms → 38.0µs |      156 → 60 | `formatAndWrap`    | `Symfony\Component\Console\Formatter\OutputFormatter` |
| +12.6% | +47.00µs | 2.1% → 2.4% |          0.4ms |     654 → 660 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator`        |
|  -7.6% | -29.00µs | 2.2% → 2.0% |          0.4ms |     617 → 623 | `isAbsolutePath`   | `Composer\Util\Filesystem`                            |

###### `is_array` (`<unknown>`)

| Change |    Delta |             % |        CPU time |     Calls | Caller                   | Location                                           |
| -----: | -------: | ------------: | --------------: | --------: | ------------------------ | -------------------------------------------------- |
| -14.4% |  -0.06ms | 72.9% → 68.9% |           0.4ms | 705 → 709 | `expandRefs`             | `JsonSchema\SchemaStorage`                         |
| +44.8% | +13.00µs |   4.8% → 7.8% | 29.0µs → 42.0µs |        64 | `setSourceOfConfigValue` | `Composer\Config`                                  |
| -30.0% |  -3.00µs |   1.7% → 1.3% |  10.0µs → 7.0µs |        15 | `getCallbackIdentifier`  | `Composer\EventDispatcher\EventDispatcher`         |
|  -6.5% |  -2.00µs |   5.2% → 5.4% | 31.0µs → 29.0µs |        46 | `isArray`                | `JsonSchema\Constraints\TypeCheck\StrictTypeCheck` |
|    new |  +2.00µs |   0.0% → 0.4% |     0ms → 2.0µs |         3 | `isObject`               | `JsonSchema\Constraints\TypeCheck\LooseTypeCheck`  |

###### `stream_select` (`<unknown>`)

| Change |    Delta |             % |        CPU time |   Calls | Caller         | Location                                        |
| -----: | -------: | ------------: | --------------: | ------: | -------------- | ----------------------------------------------- |
| -30.8% |  -0.06ms | 90.8% → 80.4% |   0.2ms → 0.1ms | 35 → 40 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes`     |
| +66.7% | +14.00µs |  9.2% → 19.6% | 21.0µs → 35.0µs |       8 | `write`        | `Symfony\Component\Process\Pipes\AbstractPipes` |

###### `ini_get` (`<unknown>`)

|  Change |    Delta |             % |        CPU time |   Calls | Caller     | Location                       |
| ------: | -------: | ------------: | --------------: | ------: | ---------- | ------------------------------ |
|  -51.3% | -20.00µs | 70.9% → 82.6% | 39.0µs → 19.0µs | 48 → 16 | `handle`   | `Composer\Util\ErrorHandler`   |
| removed | -14.00µs |  25.5% → 0.0% |    14.0µs → 0ms |   1 → 0 | `doRun`    | `Composer\Console\Application` |
|     new |  +2.00µs |   0.0% → 8.7% |     0ms → 2.0µs |   0 → 1 | `isDocker` | `Composer\Util\Platform`       |

###### `array_key_exists` (`<unknown>`)

| Change |    Delta |             % |        CPU time |     Calls | Caller        | Location                        |
| -----: | -------: | ------------: | --------------: | --------: | ------------- | ------------------------------- |
| -16.9% | -15.00µs | 61.8% → 64.9% |           0.1ms | 105 → 107 | `getEnv`      | `Composer\Util\Platform`        |
| -43.8% | -14.00µs | 22.2% → 15.8% | 32.0µs → 18.0µs |        36 | `generate`    | `JsonSchema\Uri\UriResolver`    |
|  -5.3% |  -1.00µs | 13.2% → 15.8% | 19.0µs → 18.0µs |        25 | `__construct` | `JsonSchema\Entity\JsonPointer` |

###### `proc_get_status` (`<unknown>`)

| Change |    Delta |      % | CPU time |   Calls | Caller         | Location                            |
| -----: | -------: | -----: | -------: | ------: | -------------- | ----------------------------------- |
| -20.6% | -26.00µs | 100.0% |    0.1ms | 31 → 32 | `updateStatus` | `Symfony\Component\Process\Process` |

###### `filter_var` (`<unknown>`)

| Change |    Delta |             % |        CPU time |   Calls | Caller    | Location                     |
| -----: | -------: | ------------: | --------------: | ------: | --------- | ---------------------------- |
| -35.1% | -13.00µs | 48.7% → 45.3% | 37.0µs → 24.0µs |      19 | `resolve` | `JsonSchema\Uri\UriResolver` |
| -25.6% | -10.00µs | 51.3% → 54.7% | 39.0µs → 29.0µs | 48 → 16 | `handle`  | `Composer\Util\ErrorHandler` |

###### `stream_get_contents` (`<unknown>`)

| Change |    Delta |             % |        CPU time | Calls | Caller            | Location                             |
| -----: | -------: | ------------: | --------------: | ----: | ----------------- | ------------------------------------ |
| -43.8% | -21.00µs | 71.6% → 61.4% | 48.0µs → 27.0µs |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |
| -12.5% |  -1.00µs | 11.9% → 15.9% |   8.0µs → 7.0µs |     8 | `getErrorOutput`  | `Symfony\Component\Process\Process`  |
|  -9.1% |  -1.00µs | 16.4% → 22.7% | 11.0µs → 10.0µs |     8 | `getOutput`       | `Symfony\Component\Process\Process`  |

###### `is_iterable` (`<unknown>`)

| Change |    Delta |      % |        CPU time |   Calls | Caller  | Location                                  |
| -----: | -------: | -----: | --------------: | ------: | ------- | ----------------------------------------- |
| -56.8% | -21.00µs | 100.0% | 37.0µs → 16.0µs | 52 → 20 | `write` | `Symfony\Component\Console\Output\Output` |

###### `strrpos` (`<unknown>`)

| Change |    Delta |      % | CPU time | Calls | Caller                  | Location                        |
| -----: | -------: | -----: | -------: | ----: | ----------------------- | ------------------------------- |
|  -6.6% | -18.00µs | 100.0% |    0.3ms |   444 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |

###### `fread` (`<unknown>`)

| Change |    Delta |      % | CPU time | Calls | Caller         | Location                                    |
| -----: | -------: | -----: | -------: | ----: | -------------- | ------------------------------------------- |
| -23.9% | -17.00µs | 100.0% |    0.1ms |    27 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `restore_error_handler` (`<unknown>`)

| Change |    Delta |             % |       CPU time |   Calls | Caller         | Location                                    |
| -----: | -------: | ------------: | -------------: | ------: | -------------- | ------------------------------------------- |
| -34.0% | -17.00µs | 96.2% → 94.3% | 0.1ms → 33.0µs | 46 → 48 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `getPathname` (`SplFileInfo`)

| Change |    Delta |      % | CPU time |     Calls | Caller      | Location                                       |
| -----: | -------: | -----: | -------: | --------: | ----------- | ---------------------------------------------- |
|  -3.3% | -14.00µs | 100.0% |    0.4ms | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `substr_count` (`<unknown>`)

| Change |    Delta |             % |      CPU time |     Calls | Caller                 | Location                   |
| -----: | -------: | ------------: | ------------: | --------: | ---------------------- | -------------------------- |
|  -3.5% | -13.00µs | 98.9% → 99.2% |         0.4ms | 617 → 623 | `findShortestPath`     | `Composer\Util\Filesystem` |
| -25.0% |  -1.00µs |   1.1% → 0.8% | 4.0µs → 3.0µs |         6 | `findShortestPathCode` | `Composer\Util\Filesystem` |

###### `load::Autoload/AutoloadGenerator.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -51.5% | -0.76ms | 100.0% | 1.5ms → 0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/Constraint.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -86.5% | -0.46ms | 100.0% | 0.5ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/ObjectConstraint.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -69.8% | -0.26ms | 100.0% | 0.4ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::EventDispatcher/EventDispatcher.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -30.3% | -0.20ms | 100.0% | 0.7ms → 0.5ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/VersionParser.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -42.9% | -0.20ms | 100.0% | 0.5ms → 0.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Loader/RootPackageLoader.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -50.1% | -0.18ms | 100.0% | 0.4ms → 0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/FossilDownloader.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -69.8% | -0.18ms | 100.0% | 0.3ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::JsonSchema/SchemaStorage.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -69.5% | -0.17ms | 100.0% | 0.2ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Filesystem.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -28.8% | -0.16ms | 100.0% | 0.6ms → 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/ConstraintInterface.php` (`<unknown>`)

| Change |   Delta |      % |       CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | -------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -90.6% | -0.15ms | 100.0% | 0.2ms → 15.0µs |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::console/Application.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -16.2% | -0.14ms | 100.0% | 0.8ms → 0.7ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/BaseConstraint.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -63.0% | -0.13ms | 100.0% | 0.2ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/UndefinedConstraint.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -36.1% | -0.12ms | 100.0% | 0.3ms → 0.2ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Archiver/ArchiveManager.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -47.7% | -0.11ms | 100.0% | 0.2ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Repository/RepositoryFactory.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -44.1% | -0.11ms | 100.0% | 0.3ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/CheckPlatformReqsCommand.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -45.3% | -0.11ms | 100.0% | 0.2ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Loop.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -63.9% | -0.10ms | 100.0% | 0.2ms → 0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -19.5% | -0.10ms | 100.0% | 0.5ms → 0.4ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/XdebugHandler.php` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -21.3% | -0.09ms | 100.0% | 0.4ms → 0.3ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/Factory.php` (`<unknown>`)

| Change |   Delta |      % | CPU time | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | -------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -58.9% | -0.08ms | 100.0% |    0.1ms |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

|  Change |    Delta |      % |       CPU time | Calls | Callee                     | Location                                |
| ------: | -------: | -----: | -------------: | ----: | -------------------------- | --------------------------------------- |
|   +5.5% | +72.48ms | 100.0% |  1.31s → 1.38s |     1 | `dump`                     | `Composer\Autoload\AutoloadGenerator`   |
| +190.0% |  +0.08ms |  <0.1% | 40.0µs → 0.1ms |     1 | `loadClass`                | `Composer\Autoload\ClassLoader`         |
|  +14.0% |  +8.00µs |  <0.1% |          0.1ms |     9 | `getOption`                | `Symfony\Component\Console\Input\Input` |
| +400.0% |  +4.00µs |  <0.1% |  1.0µs → 5.0µs |     1 | `setApcu`                  | `Composer\Autoload\AutoloadGenerator`   |
| +200.0% |  +4.00µs |  <0.1% |  2.0µs → 6.0µs |     1 | `setClassMapAuthoritative` | `Composer\Autoload\AutoloadGenerator`   |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|  Change |    Delta |             % |         CPU time |     Calls | Callee                      | Location                                       |
| ------: | -------: | ------------: | ---------------: | --------: | --------------------------- | ---------------------------------------------- |
|  +43.0% | +40.34ms |   7.2% → 9.7% | 93.9ms → 134.2ms | 618 → 624 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|   +2.6% | +31.31ms | 92.4% → 89.9% |    1.21s → 1.24s |         3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +38.5% |  +0.17ms |         <0.1% |    0.4ms → 0.6ms | 618 → 624 | `var_export`                | `<unknown>`                                    |
|  +18.6% |  +0.11ms |  <0.1% → 0.1% |    0.6ms → 0.7ms |         6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
| +104.7% |  +0.07ms |         <0.1% |            0.1ms |         2 | `ensureDirectoryExists`     | `Composer\Util\Filesystem`                     |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |      CPU time | Calls | Callee           | Location                                |
| -----: | -------: | -----: | ------------: | ----: | ---------------- | --------------------------------------- |
|  +5.1% | +69.18ms | 100.0% | 1.35s → 1.42s |     1 | `doRunCommand`   | `Symfony\Component\Console\Application` |
| +23.1% | +21.00µs |  <0.1% |         0.1ms |     1 | `bind`           | `Symfony\Component\Console\Input\Input` |
|  +3.5% | +12.00µs |  <0.1% | 0.3ms → 0.4ms |     1 | `getDefinition`  | `Symfony\Component\Console\Application` |
|  -0.7% |  -1.00µs |  <0.1% |         0.2ms |     1 | `find`           | `Symfony\Component\Console\Application` |
| +33.3% |  +1.00µs |  <0.1% | 3.0µs → 4.0µs |     1 | `getCommandName` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |      CPU time | Calls | Callee | Location                                    |
| -----: | -------: | -----: | ------------: | ----: | ------ | ------------------------------------------- |
|  +5.1% | +69.18ms | 100.0% | 1.35s → 1.42s |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |    Delta |             % |        CPU time | Calls | Callee                       | Location                                    |
| -----: | -------: | ------------: | --------------: | ----: | ---------------------------- | ------------------------------------------- |
|  +5.5% | +72.58ms | 97.0% → 97.3% |   1.31s → 1.38s |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  -8.4% |  -3.40ms |   3.0% → 2.6% | 40.7ms → 37.3ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
|  -1.9% |  -5.00µs |         <0.1% |           0.3ms |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| +22.2% |  +2.00µs |         <0.1% |  9.0µs → 11.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `run` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |      CPU time | Calls | Callee        | Location                                |
| -----: | -------: | -----: | ------------: | ----: | ------------- | --------------------------------------- |
|  +5.0% | +68.90ms | 100.0% | 1.37s → 1.44s |     1 | `doRun`       | `Composer\Console\Application`          |
| +16.2% | +12.00µs |  <0.1% |         0.1ms |     1 | `configureIO` | `Symfony\Component\Console\Application` |
|  -5.8% |  -7.00µs |  <0.1% |         0.1ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
| -25.0% |  -2.00µs |  <0.1% | 8.0µs → 6.0µs |     2 | `putenv`      | `<unknown>`                             |
|  +0.6% |  +1.00µs |  <0.1% |         0.2ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |

###### `run` (`Composer\Console\Application`)

| Change |    Delta |      % |      CPU time | Calls | Callee | Location                                |
| -----: | -------: | -----: | ------------: | ----: | ------ | --------------------------------------- |
|  +5.0% | +68.91ms | 100.0% | 1.37s → 1.44s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

| Change |    Delta |             % |        CPU time | Calls | Callee      | Location                                |
| -----: | -------: | ------------: | --------------: | ----: | ----------- | --------------------------------------- |
|  +5.1% | +69.21ms | 98.4% → 98.5% |   1.35s → 1.42s |     1 | `doRun`     | `Symfony\Component\Console\Application` |
| -12.2% |  -0.33ms |          0.2% |   2.7ms → 2.4ms |     9 | `loadClass` | `Composer\Autoload\ClassLoader`         |
|  +1.0% |  +0.18ms |          1.3% | 18.3ms → 18.5ms |     2 | `find`      | `Symfony\Component\Console\Application` |
| -25.7% |  -0.12ms |         <0.1% |   0.5ms → 0.3ms |     2 | `call`      | `Composer\Util\Silencer`                |
|    new | +30.00µs |  0.0% → <0.1% |    0ms → 30.0µs | 0 → 1 | `isDocker`  | `Composer\Util\Platform`                |

###### `main()` (`<unknown>`)

| Change |    Delta |             % |      CPU time | Calls | Callee            | Location                                  |
| -----: | -------: | ------------: | ------------: | ----: | ----------------- | ----------------------------------------- |
|  +5.0% | +68.91ms | 99.6% → 99.7% | 1.37s → 1.44s |     1 | `run`             | `Composer\Console\Application`            |
| -12.5% |  -0.25ms |          0.1% | 2.0ms → 1.8ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
| +17.4% |  +0.16ms |          0.1% | 0.9ms → 1.1ms |     1 | `__construct`     | `Composer\Console\Application`            |
|  +6.8% |  +0.08ms |          0.1% | 1.2ms → 1.3ms |     1 | `includeIfExists` | `<unknown>`                               |
|  -6.8% | -40.00µs |         <0.1% | 0.6ms → 0.5ms |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|  Change |    Delta |             % |        CPU time |         Calls | Callee             | Location                   |
| ------: | -------: | ------------: | --------------: | ------------: | ------------------ | -------------------------- |
|  +25.9% | +16.42ms | 67.5% → 59.4% | 63.3ms → 79.8ms |     617 → 623 | `findShortestPath` | `Composer\Util\Filesystem` |
| +493.2% | +16.40ms |  3.5% → 14.7% |  3.3ms → 19.7ms | 1,235 → 1,247 | `isAbsolutePath`   | `Composer\Util\Filesystem` |
|  +32.0% |  +7.29ms | 24.2% → 22.4% | 22.8ms → 30.0ms | 1,235 → 1,247 | `normalizePath`    | `Composer\Util\Filesystem` |
|  +12.6% |  +0.06ms |   0.5% → 0.4% |           0.5ms |     618 → 624 | `var_export`       | `<unknown>`                |
|   +6.8% |  +0.05ms |   0.8% → 0.6% |           0.8ms | 1,236 → 1,248 | `strpos`           | `<unknown>`                |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |    Delta |             % |        CPU time |     Calls | Callee          | Location                                       |
| -----: | -------: | ------------: | --------------: | --------: | --------------- | ---------------------------------------------- |
|  +2.2% | +24.38ms | 93.5% → 93.1% |   1.13s → 1.15s | 654 → 660 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +8.5% |  +3.97ms |   3.9% → 4.1% | 47.0ms → 50.9ms | 654 → 660 | `next`          | `FilterIterator`                               |
|  +6.1% |  +0.86ms |          1.2% | 14.1ms → 15.0ms | 654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +18.6% |  +0.42ms |          0.2% |   2.3ms → 2.7ms | 657 → 663 | `realpath`      | `<unknown>`                                    |
| +47.0% |  +0.19ms |         <0.1% |   0.4ms → 0.6ms |         3 | `rewind`        | `FilterIterator`                               |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |    Delta |             % |        CPU time |     Calls | Callee                 | Location                                    |
| -----: | -------: | ------------: | --------------: | --------: | ---------------------- | ------------------------------------------- |
|  +1.9% | +20.37ms | 94.8% → 94.6% |   1.07s → 1.09s | 654 → 660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +7.6% |  +2.25ms |   2.6% → 2.8% | 29.6ms → 31.9ms | 654 → 660 | `php_strip_whitespace` | `<unknown>`                                 |
|  +3.6% |  +0.45ms |          1.1% | 12.4ms → 12.9ms | 654 → 660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  +5.6% |  +0.33ms |          0.5% |   5.9ms → 6.3ms | 654 → 660 | `matchAll`             | `Composer\Pcre\Preg`                        |
| +20.4% |  +0.13ms |          0.1% |   0.6ms → 0.8ms | 654 → 660 | `getExtraTypes`        | `Composer\ClassMapGenerator\PhpFileParser`  |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |             % |          CPU time |             Calls | Callee        | Location                                    |
| -----: | -------: | ------------: | ----------------: | ----------------: | ------------- | ------------------------------------------- |
|  +1.7% | +15.92ms | 85.4% → 85.3% | 915.7ms → 931.6ms | 107,437 → 109,466 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  -2.5% |  -0.61ms |   2.3% → 2.2% |   24.5ms → 23.9ms |   23,541 → 23,586 | `skipString`  | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +5.4% |  +0.19ms |          0.3% |     3.5ms → 3.7ms |         599 → 602 | `isMatch`     | `Composer\Pcre\Preg`                        |
|  +7.9% |  +0.11ms |          0.1% |     1.4ms → 1.5ms |         654 → 660 | `skipToPhp`   | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  -4.0% |  -0.07ms |   0.2% → 0.1% |     1.7ms → 1.6ms |                30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `normalizePath` (`Composer\Util\Filesystem`)

|  Change |   Delta |             % |        CPU time |         Calls | Callee                | Location             |
| ------: | ------: | ------------: | --------------: | ------------: | --------------------- | -------------------- |
| +448.1% | +6.51ms |  3.2% → 12.4% |   1.5ms → 8.0ms | 2,485 → 2,509 | `strtr`               | `<unknown>`          |
|  +12.2% | +2.29ms | 40.9% → 32.9% | 18.8ms → 21.1ms | 2,485 → 2,509 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |
|  +67.9% | +1.13ms |   3.6% → 4.3% |   1.7ms → 2.8ms | 2,485 → 2,509 | `explode`             | `<unknown>`          |
|  +11.6% | +0.79ms | 14.8% → 11.9% |   6.8ms → 7.6ms | 2,485 → 2,509 | `replaceCallback`     | `Composer\Pcre\Preg` |
|   -1.9% | -0.06ms |   6.4% → 4.5% |           2.9ms | 4,970 → 5,018 | `strpos`              | `<unknown>`          |

###### `isAbsolutePath` (`Composer\Util\Filesystem`)

| Change |    Delta |            % |      CPU time |         Calls | Callee   | Location    |
| -----: | -------: | -----------: | ------------: | ------------: | -------- | ----------- |
|  +3.9% |  +0.07ms | 34.6% → 8.8% | 1.8ms → 1.9ms | 3,100 → 3,130 | `strpos` | `<unknown>` |
|  -7.6% | -29.00µs |  7.2% → 1.6% |         0.4ms |     617 → 623 | `substr` | `<unknown>` |

###### `findShortestPath` (`Composer\Util\Filesystem`)

|  Change |    Delta |             % |        CPU time |         Calls | Callee          | Location                   |
| ------: | -------: | ------------: | --------------: | ------------: | --------------- | -------------------------- |
|  +47.4% | +10.82ms | 36.0% → 42.2% | 22.8ms → 33.6ms | 1,234 → 1,246 | `normalizePath` | `Composer\Util\Filesystem` |
| +125.6% |  +3.46ms |   4.4% → 7.8% |   2.8ms → 6.2ms | 4,709 → 4,763 | `strpos`        | `<unknown>`                |
|   +4.7% |  +0.82ms | 27.5% → 22.9% | 17.4ms → 18.3ms | 3,475 → 3,517 | `isMatch`       | `Composer\Pcre\Preg`       |
|  +15.4% |  +0.30ms |   3.1% → 2.8% |   1.9ms → 2.2ms | 3,475 → 3,517 | `strtr`         | `<unknown>`                |
|   -8.7% |  -0.07ms |   1.2% → 0.9% |   0.8ms → 0.7ms | 1,234 → 1,246 | `substr`        | `<unknown>`                |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |             % |          CPU time |             Calls | Callee                | Location             |
| -----: | -------: | ------------: | ----------------: | ----------------: | --------------------- | -------------------- |
|  +1.7% | +13.29ms | 86.8% → 86.7% | 795.1ms → 808.4ms | 107,467 → 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |     % |          CPU time |             Calls | Callee              | Location             |
| -----: | -------: | ----: | ----------------: | ----------------: | ------------------- | -------------------- |
|  +1.9% | +13.16ms | 84.6% | 693.3ms → 706.5ms | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |   Delta |             % |          CPU time |             Calls | Callee                  | Location             |
| -----: | ------: | ------------: | ----------------: | ----------------: | ----------------------- | -------------------- |
|  +2.1% | +9.27ms | 62.7% → 62.8% | 434.6ms → 443.9ms | 110,607 → 112,666 | `match`                 | `Composer\Pcre\Preg` |
|  -1.5% | -1.00ms |   9.6% → 9.3% |   66.8ms → 65.8ms | 110,607 → 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |   Delta |             % |          CPU time |             Calls | Callee               | Location             |
| -----: | ------: | ------------: | ----------------: | ----------------: | -------------------- | -------------------- |
|  +1.2% | +2.16ms | 41.3% → 40.9% | 186.5ms → 188.7ms | 114,742 → 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
|  +0.3% | +0.20ms | 14.8% → 14.5% |   66.8ms → 67.0ms | 114,742 → 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `next` (`FilterIterator`)

| Change |   Delta |             % |        CPU time |         Calls | Callee        | Location                                                           |
| -----: | ------: | ------------: | --------------: | ------------: | ------------- | ------------------------------------------------------------------ |
|  +9.7% | +3.84ms | 84.4% → 85.3% | 39.6ms → 43.5ms | 2,179 → 2,198 | `next`        | `FilterIterator`                                                   |
| +25.0% | +1.32ms | 11.2% → 12.9% |   5.3ms → 6.6ms |     831 → 838 | `accept`      | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`         |
| +24.3% | +0.73ms |   6.4% → 7.3% |   3.0ms → 3.7ms |     146 → 147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| +12.8% | +0.29ms |   4.9% → 5.1% |   2.3ms → 2.6ms |     837 → 844 | `next`        | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +7.3% | +0.28ms |   8.2% → 8.1% |   3.8ms → 4.1ms |     685 → 691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |   Delta |             % |      CPU time |     Calls | Callee        | Location                                                       |
| -----: | ------: | ------------: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| +31.7% | +0.59ms | 88.6% → 89.1% | 1.9ms → 2.4ms | 149 → 150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `preg_replace_callback` (`<unknown>`)

| Change |   Delta |           % | CPU time | Calls | Callee                                 | Location              |
| -----: | ------: | ----------: | -------: | ----: | -------------------------------------- | --------------------- |
|  -4.5% | -6.00µs | 5.4% → 4.8% |    0.1ms |     3 | `{closure:Composer\Config::process()}` | `Composer\Config:531` |

###### `rewind` (`FilterIterator`)

| Change |    Delta |             % |        CPU time |     Calls | Callee    | Location                                                       |
| -----: | -------: | ------------: | --------------: | --------: | --------- | -------------------------------------------------------------- |
| +44.4% |  +0.15ms | 14.2% → 19.3% |   0.3ms → 0.5ms |        12 | `rewind`  | `FilterIterator`                                               |
|  +9.3% |  +0.09ms | 40.2% → 41.3% |   1.0ms → 1.1ms | 152 → 153 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
| -21.6% | -24.00µs |   4.5% → 3.3% |           0.1ms | 152 → 153 | `valid`   | `DirectoryIterator`                                            |
| +63.6% | +21.00µs |   1.4% → 2.1% |  33.0µs → 0.1ms |         3 | `accept`  | `Symfony\Component\Finder\Iterator\PathFilterIterator`         |
| +60.7% | +17.00µs |   1.1% → 1.7% | 28.0µs → 45.0µs |         3 | `accept`  | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`     |

###### `file_get_contents` (`<unknown>`)

| Change |   Delta |           % |        CPU time | Calls | Callee   | Location                     |
| -----: | ------: | ----------: | --------------: | ----: | -------- | ---------------------------- |
| +16.7% | +2.00µs | 4.6% → 3.7% | 12.0µs → 14.0µs |     6 | `handle` | `Composer\Util\ErrorHandler` |

###### `create` (`Composer\Factory`)

| Change |   Delta |      % |        CPU time | Calls | Callee           | Location           |
| -----: | ------: | -----: | --------------: | ----: | ---------------- | ------------------ |
|  -8.6% | -3.48ms | 100.0% | 40.5ms → 37.0ms |     1 | `createComposer` | `Composer\Factory` |

###### `createComposer` (`Composer\Factory`)

| Change |   Delta |             % |        CPU time | Calls | Callee                 | Location                                    |
| -----: | ------: | ------------: | --------------: | ----: | ---------------------- | ------------------------------------------- |
| -24.2% | -3.38ms | 34.5% → 28.6% | 13.9ms → 10.6ms |     1 | `validateSchema`       | `Composer\Json\JsonFile`                    |
| -30.4% | -1.35ms |  11.0% → 8.4% |   4.5ms → 3.1ms |    11 | `loadClass`            | `Composer\Autoload\ClassLoader`             |
| +26.8% | +0.85ms |  7.8% → 10.8% |   3.2ms → 4.0ms |     1 | `createHttpDownloader` | `Composer\Factory`                          |
|  +8.8% | +0.80ms | 22.6% → 26.9% |   9.1ms → 9.9ms |     1 | `load`                 | `Composer\Package\Loader\RootPackageLoader` |
| -34.6% | -0.26ms |   1.9% → 1.4% |   0.8ms → 0.5ms |     1 | `loadRootPackage`      | `Composer\Factory`                          |

###### `getComposer` (`Composer\Console\Application`)

| Change |   Delta |      % |        CPU time | Calls | Callee   | Location           |
| -----: | ------: | -----: | --------------: | ----: | -------- | ------------------ |
|  -8.6% | -3.48ms | 100.0% | 40.5ms → 37.0ms |     1 | `create` | `Composer\Factory` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

| Change |   Delta |      % |        CPU time | Calls | Callee        | Location                       |
| -----: | ------: | -----: | --------------: | ----: | ------------- | ------------------------------ |
|  -8.6% | -3.48ms | 100.0% | 40.5ms → 37.0ms |     1 | `getComposer` | `Composer\Console\Application` |

###### `initialize` (`Composer\Command\BaseCommand`)

|  Change |   Delta |             % |        CPU time | Calls | Callee        | Location                                   |
| ------: | ------: | ------------: | --------------: | ----: | ------------- | ------------------------------------------ |
|   -8.6% | -3.48ms | 99.4% → 99.2% | 40.5ms → 37.0ms |     1 | `tryComposer` | `Composer\Command\BaseCommand`             |
| +184.6% | +0.07ms |   0.1% → 0.3% |  39.0µs → 0.1ms |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`            |
|   +8.9% | +5.00µs |   0.1% → 0.2% |           0.1ms |     1 | `dispatch`    | `Composer\EventDispatcher\EventDispatcher` |
|  +19.2% | +5.00µs |          0.1% | 26.0µs → 31.0µs |     9 | `hasOption`   | `Symfony\Component\Console\Input\Input`    |
|  -37.5% | -3.00µs |         <0.1% |   8.0µs → 5.0µs |     1 | `getIO`       | `Composer\Command\BaseCommand`             |

###### `validateJsonSchema` (`Composer\Json\JsonFile`)

| Change |   Delta |             % |       CPU time | Calls | Callee        | Location                                |
| -----: | ------: | ------------: | -------------: | ----: | ------------- | --------------------------------------- |
| -20.1% | -2.42ms | 86.4% → 91.2% | 12.0ms → 9.6ms |     1 | `check`       | `JsonSchema\Validator`                  |
| -52.8% | -0.84ms |  11.5% → 7.2% |  1.6ms → 0.8ms |     1 | `__construct` | `JsonSchema\Constraints\BaseConstraint` |
| -44.4% | -0.13ms |   2.0% → 1.5% |  0.3ms → 0.2ms |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
| +33.3% | +1.00µs |         <0.1% |  3.0µs → 4.0µs |     1 | `isValid`     | `JsonSchema\Constraints\BaseConstraint` |
|    new | +1.00µs |  0.0% → <0.1% |    0ms → 1.0µs |     1 | `strpos`      | `<unknown>`                             |

###### `validateSchema` (`Composer\Json\JsonFile`)

| Change |   Delta |             % |        CPU time | Calls | Callee               | Location                 |
| -----: | ------: | ------------: | --------------: | ----: | -------------------- | ------------------------ |
| -24.3% | -3.38ms | 99.9% → 99.8% | 13.9ms → 10.5ms |     1 | `validateJsonSchema` | `Composer\Json\JsonFile` |
| +14.3% | +1.00µs |          0.1% |   7.0µs → 8.0µs |     1 | `file_get_contents`  | `<unknown>`              |

###### `validate` (`JsonSchema\Validator`)

|  Change |    Delta |             % |       CPU time | Calls | Callee              | Location                                  |
| ------: | -------: | ------------: | -------------: | ----: | ------------------- | ----------------------------------------- |
|  -20.9% |  -2.45ms | 97.4% → 96.8% | 11.7ms → 9.3ms |     1 | `check`             | `JsonSchema\Constraints\SchemaConstraint` |
|  -29.2% | -40.00µs |   1.1% → 1.0% |          0.1ms |     1 | `createInstanceFor` | `JsonSchema\Constraints\Factory`          |
|  +20.4% | +31.00µs |   1.3% → 1.9% |          0.2ms |     1 | `addSchema`         | `JsonSchema\SchemaStorage`                |
| removed |  -1.00µs |  <0.1% → 0.0% |    1.0µs → 0ms |     1 | `getErrors`         | `JsonSchema\Constraints\BaseConstraint`   |
|     new |  +1.00µs |  0.0% → <0.1% |    0ms → 1.0µs |     1 | `is_array`          | `<unknown>`                               |

###### `check` (`JsonSchema\Constraints\SchemaConstraint`)

| Change |   Delta |              % |       CPU time | Calls | Callee           | Location                            |
| -----: | ------: | -------------: | -------------: | ----: | ---------------- | ----------------------------------- |
| -20.9% | -2.45ms | 100.0% → 99.9% | 11.7ms → 9.3ms |     1 | `checkUndefined` | `JsonSchema\Constraints\Constraint` |
|    new | +1.00µs |   0.0% → <0.1% |    0ms → 1.0µs |     1 | `is_array`       | `<unknown>`                         |

###### `checkUndefined` (`JsonSchema\Constraints\Constraint`)

| Change |   Delta |             % |        CPU time | Calls | Callee              | Location                                     |
| -----: | ------: | ------------: | --------------: | ----: | ------------------- | -------------------------------------------- |
| -20.3% | -1.37ms | 57.8% → 58.3% |   6.8ms → 5.4ms |    45 | `resolveRefSchema`  | `JsonSchema\SchemaStorage`                   |
| -19.9% | -0.97ms | 41.5% → 42.0% |   4.9ms → 3.9ms |    45 | `check`             | `JsonSchema\Constraints\UndefinedConstraint` |
| -31.1% | -0.12ms |   3.2% → 2.8% |   0.4ms → 0.3ms |    45 | `createInstanceFor` | `JsonSchema\Constraints\Factory`             |
| -10.3% | -3.00µs |   0.2% → 0.3% | 29.0µs → 26.0µs |    45 | `getErrors`         | `JsonSchema\Constraints\BaseConstraint`      |
|  +4.0% | +1.00µs |   0.2% → 0.3% | 25.0µs → 26.0µs |    45 | `addErrors`         | `JsonSchema\Constraints\BaseConstraint`      |

###### `check` (`JsonSchema\Validator`)

| Change |   Delta |              % |       CPU time | Calls | Callee     | Location               |
| -----: | ------: | -------------: | -------------: | ----: | ---------- | ---------------------- |
| -20.4% | -2.45ms | 100.0% → 99.6% | 12.0ms → 9.6ms |     1 | `validate` | `JsonSchema\Validator` |

###### `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` (`Composer\Autoload\ClassLoader:575`)

| Change |   Delta |             % |      CPU time | Calls | Callee                                    | Location                        |
| -----: | ------: | ------------: | ------------: | ----: | ----------------------------------------- | ------------------------------- |
| -51.5% | -0.76ms |   4.1% → 2.1% | 1.5ms → 0.7ms |     1 | `load::Autoload/AutoloadGenerator.php`    | `<unknown>`                     |
|  -6.9% | -0.47ms | 18.7% → 18.6% | 6.7ms → 6.3ms |    62 | `loadClass`                               | `Composer\Autoload\ClassLoader` |
| -86.5% | -0.46ms |   1.5% → 0.2% | 0.5ms → 0.1ms |     1 | `load::Constraints/Constraint.php`        | `<unknown>`                     |
| +59.2% | +0.34ms |   1.6% → 2.7% | 0.6ms → 0.9ms |     1 | `load::process/Process.php`               | `<unknown>`                     |
| +30.2% | +0.30ms |   2.7% → 3.8% | 1.0ms → 1.3ms |     1 | `load::Repository/ComposerRepository.php` | `<unknown>`                     |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change |   Delta |             % |        CPU time | Calls | Callee                                                                | Location                            |
| -----: | ------: | ------------: | --------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -6.2% | -2.22ms | 93.0% → 92.3% | 35.9ms → 33.7ms |   225 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |
|  +5.0% | +0.16ms |   8.3% → 9.3% |   3.2ms → 3.4ms |   226 | `findFile`                                                            | `Composer\Autoload\ClassLoader`     |

###### `handle` (`Composer\Util\ErrorHandler`)

| Change |    Delta |             % |        CPU time |   Calls | Callee       | Location                |
| -----: | -------: | ------------: | --------------: | ------: | ------------ | ----------------------- |
| -66.1% |  -1.22ms | 83.5% → 81.0% |   1.8ms → 0.6ms | 47 → 15 | `writeError` | `Composer\IO\ConsoleIO` |
| -65.2% |  -0.06ms |          4.2% |  0.1ms → 32.0µs | 47 → 15 | `isVerbose`  | `Composer\IO\ConsoleIO` |
| -51.3% | -20.00µs |   1.8% → 2.5% | 39.0µs → 19.0µs | 48 → 16 | `ini_get`    | `<unknown>`             |
| -25.6% | -10.00µs |   1.8% → 3.8% | 39.0µs → 29.0µs | 48 → 16 | `filter_var` | `<unknown>`             |

###### `resolveRefSchema` (`JsonSchema\SchemaStorage`)

| Change |   Delta |             % |        CPU time | Calls | Callee            | Location                   |
| -----: | ------: | ------------: | --------------: | ----: | ----------------- | -------------------------- |
| -20.7% | -1.37ms | 97.8% → 97.3% |   6.6ms → 5.2ms |     5 | `resolveRef`      | `JsonSchema\SchemaStorage` |
| -27.3% | -9.00µs |   0.5% → 0.4% | 33.0µs → 24.0µs |    53 | `is_object`       | `<unknown>`                |
| -18.4% | -7.00µs |          0.6% | 38.0µs → 31.0µs |    53 | `property_exists` | `<unknown>`                |
| -66.7% | -2.00µs |         <0.1% |   3.0µs → 1.0µs |     5 | `is_string`       | `<unknown>`                |

###### `resolveRef` (`JsonSchema\SchemaStorage`)

| Change |   Delta |             % |      CPU time | Calls | Callee            | Location                        |
| -----: | ------: | ------------: | ------------: | ----: | ----------------- | ------------------------------- |
| -21.1% | -1.37ms | 97.8% → 97.3% | 6.5ms → 5.1ms |     5 | `getSchema`       | `JsonSchema\SchemaStorage`      |
|  +2.9% | +2.00µs |   1.1% → 1.4% |         0.1ms |     5 | `__construct`     | `JsonSchema\Entity\JsonPointer` |
| +40.0% | +2.00µs |          0.1% | 5.0µs → 7.0µs |     8 | `is_object`       | `<unknown>`                     |
| +40.0% | +2.00µs |          0.1% | 5.0µs → 7.0µs |     8 | `property_exists` | `<unknown>`                     |
| +50.0% | +1.00µs |  <0.1% → 0.1% | 2.0µs → 3.0µs |     5 | `getFilename`     | `JsonSchema\Entity\JsonPointer` |

###### `getSchema` (`JsonSchema\SchemaStorage`)

| Change |   Delta |     % |      CPU time | Calls | Callee      | Location                   |
| -----: | ------: | ----: | ------------: | ----: | ----------- | -------------------------- |
| -21.2% | -1.37ms | 99.8% | 6.5ms → 5.1ms |     1 | `addSchema` | `JsonSchema\SchemaStorage` |

###### `addSchema` (`JsonSchema\SchemaStorage`)

|  Change |   Delta |             % |      CPU time | Calls | Callee       | Location                      |
| ------: | ------: | ------------: | ------------: | ----: | ------------ | ----------------------------- |
|  -20.3% | -1.22ms | 91.2% → 91.1% | 6.0ms → 4.8ms |     2 | `expandRefs` | `JsonSchema\SchemaStorage`    |
|  -20.7% | -0.12ms |   8.6% → 8.5% | 0.6ms → 0.5ms |     1 | `retrieve`   | `JsonSchema\Uri\UriRetriever` |
| +100.0% | +1.00µs |         <0.1% | 1.0µs → 2.0µs |     2 | `is_null`    | `<unknown>`                   |

###### `expandRefs` (`JsonSchema\SchemaStorage`)

| Change |   Delta |             % |      CPU time |         Calls | Callee            | Location                        |
| -----: | ------: | ------------: | ------------: | ------------: | ----------------- | ------------------------------- |
| -21.2% | -1.25ms | 97.5% → 96.4% | 5.9ms → 4.6ms | 1,054 → 1,059 | `expandRefs`      | `JsonSchema\SchemaStorage`      |
| -30.4% | -0.25ms | 13.7% → 12.0% | 0.8ms → 0.6ms | 1,056 → 1,061 | `is_object`       | `<unknown>`                     |
| -21.7% | -0.15ms | 11.2% → 11.0% | 0.7ms → 0.5ms |            19 | `resolve`         | `JsonSchema\Uri\UriResolver`    |
| -24.8% | -0.13ms |   8.8% → 8.3% | 0.5ms → 0.4ms |     702 → 704 | `property_exists` | `<unknown>`                     |
| -33.2% | -0.12ms |   6.2% → 5.2% | 0.4ms → 0.2ms |            19 | `__construct`     | `JsonSchema\Entity\JsonPointer` |

###### `writeError` (`Composer\IO\ConsoleIO`)

| Change |   Delta |             % |      CPU time |   Calls | Callee    | Location                |
| -----: | ------: | ------------: | ------------: | ------: | --------- | ----------------------- |
| -59.8% | -1.13ms | 93.9% → 95.9% | 1.9ms → 0.8ms | 57 → 25 | `doWrite` | `Composer\IO\ConsoleIO` |

###### `load::Constraints/Constraint.php` (`<unknown>`)

|  Change |   Delta |            % |    CPU time | Calls | Callee   | Location                     |
| ------: | ------: | -----------: | ----------: | ----: | -------- | ---------------------------- |
| removed | -0.41ms | 77.9% → 0.0% | 0.4ms → 0ms | 9 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/ObjectConstraint.php` (`<unknown>`)

|  Change |   Delta |            % |    CPU time | Calls | Callee   | Location                     |
| ------: | ------: | -----------: | ----------: | ----: | -------- | ---------------------------- |
| removed | -0.22ms | 59.2% → 0.0% | 0.2ms → 0ms | 5 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::JsonSchema/SchemaStorage.php` (`<unknown>`)

|  Change |   Delta |            % |    CPU time | Calls | Callee   | Location                     |
| ------: | ------: | -----------: | ----------: | ----: | -------- | ---------------------------- |
| removed | -0.11ms | 45.5% → 0.0% | 0.1ms → 0ms | 2 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/ConstraintInterface.php` (`<unknown>`)

|  Change |   Delta |            % |    CPU time | Calls | Callee   | Location                     |
| ------: | ------: | -----------: | ----------: | ----: | -------- | ---------------------------- |
| removed | -0.13ms | 83.1% → 0.0% | 0.1ms → 0ms | 3 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/BaseConstraint.php` (`<unknown>`)

|  Change |   Delta |            % |    CPU time | Calls | Callee   | Location                     |
| ------: | ------: | -----------: | ----------: | ----: | -------- | ---------------------------- |
| removed | -0.13ms | 63.5% → 0.0% | 0.1ms → 0ms | 3 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/UndefinedConstraint.php` (`<unknown>`)

|  Change |    Delta |            % |     CPU time | Calls | Callee   | Location                     |
| ------: | -------: | -----------: | -----------: | ----: | -------- | ---------------------------- |
| removed | -47.00µs | 14.7% → 0.0% | 47.0µs → 0ms | 1 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/Factory.php` (`<unknown>`)

|  Change |   Delta |            % |    CPU time | Calls | Callee   | Location                     |
| ------: | ------: | -----------: | ----------: | ----: | -------- | ---------------------------- |
| removed | -0.08ms | 56.7% → 0.0% | 0.1ms → 0ms | 2 → 0 | `handle` | `Composer\Util\ErrorHandler` |

## Memory growth

### Hottest functions

#### Self memory growth

##### Regressions

Functions with the largest increase in memory growth within the function body, excluding callees. Categories account for at least 1.0% of self memory growth on the base or the current side.

|   Change |        Delta |             % |         Memory growth |             Calls |                  Mean | Function                                                              | Location                                                           |
| -------: | -----------: | ------------: | --------------------: | ----------------: | --------------------: | --------------------------------------------------------------------- | ------------------------------------------------------------------ |
|    +1.8% | +406.835 KiB | 24.2% → 24.4% |   22.5 MiB → 22.9 MiB | 116,194 → 118,310 |                 203 B | `preg_match`                                                          | `<unknown>`                                                        |
|  +565.2% |     +320 KiB |   0.1% → 0.4% |    56.6 KiB → 377 KiB |                 1 |    56.6 KiB → 377 KiB | `load::Util/AuthHelper.php`                                           | `<unknown>`                                                        |
|   +61.9% |   +84.25 KiB |         -0.1% |  -136 KiB → -51.9 KiB |           52 → 20 |  -2.62 KiB → -2.6 KiB | `format`                                                              | `Symfony\Component\Console\Formatter\OutputFormatter`              |
| +2290.8% |      +80 KiB |  <0.1% → 0.1% |   3.49 KiB → 83.5 KiB |         152 → 153 |        23.5 B → 559 B | `__construct`                                                         | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| +3486.0% |      +64 KiB |  <0.1% → 0.1% |   1.84 KiB → 65.8 KiB |                 3 |      627 B → 21.9 KiB | `getPackages`                                                         | `Composer\Repository\ArrayRepository`                              |
|  +120.7% |      +64 KiB |          0.1% |      53 KiB → 117 KiB |                 1 |      53 KiB → 117 KiB | `load::Command/BaseDependencyCommand.php`                             | `<unknown>`                                                        |
|  +439.2% |      +64 KiB |  <0.1% → 0.1% |   14.6 KiB → 78.6 KiB |                 1 |   14.6 KiB → 78.6 KiB | `load::Downloader/RarDownloader.php`                                  | `<unknown>`                                                        |
| +2333.9% |      +64 KiB |  <0.1% → 0.1% |   2.74 KiB → 66.7 KiB |                 1 |   2.74 KiB → 66.7 KiB | `load::Helper/HelperInterface.php`                                    | `<unknown>`                                                        |
|  +561.1% |      +64 KiB |  <0.1% → 0.1% |   11.4 KiB → 75.4 KiB |                 1 |   11.4 KiB → 75.4 KiB | `load::Iterator/MultiplePcreFilterIterator.php`                       | `<unknown>`                                                        |
|  +634.5% |      +64 KiB |  <0.1% → 0.1% |   10.1 KiB → 74.1 KiB |                 1 |   10.1 KiB → 74.1 KiB | `load::TypeCheck/LooseTypeCheck.php`                                  | `<unknown>`                                                        |
|    +0.8% |  +57.265 KiB |          7.2% |   6.67 MiB → 6.73 MiB |         837 → 844 |              8.16 KiB | `current`                                                             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|    +3.8% |  +56.625 KiB | -1.6% → -1.5% | -1.44 MiB → -1.39 MiB |               225 | -6.57 KiB → -6.32 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`                                |
| +1283.2% |      +40 KiB |         <0.1% |   3.12 KiB → 43.1 KiB |                93 |        34.3 B → 475 B | `getTypeCheck`                                                        | `JsonSchema\Constraints\Constraint`                                |
|    +1.1% |  +30.875 KiB |          3.1% |   2.86 MiB → 2.89 MiB |         654 → 660 |   4.47 KiB → 4.48 KiB | `php_strip_whitespace`                                                | `<unknown>`                                                        |
|   +76.4% |    +30.5 KiB |        >-0.1% | -39.9 KiB → -9.42 KiB |           59 → 27 |       -693 B → -357 B | `doWrite`                                                             | `Composer\IO\ConsoleIO`                                            |
|  +178.6% |      +20 KiB |         <0.1% |   11.2 KiB → 31.2 KiB |                28 |      409 B → 1.11 KiB | `__construct`                                                         | `Composer\Console\Input\InputArgument`                             |
|    +1.0% |  +14.312 KiB |          1.5% |    1.4 MiB → 1.41 MiB |     3,392 → 3,422 |         431 B → 432 B | `explode`                                                             | `<unknown>`                                                        |
|    +0.6% |   +8.351 KiB |          1.5% |   1.36 MiB → 1.37 MiB |   31,559 → 31,904 |       45.3 B → 45.1 B | `substr`                                                              | `<unknown>`                                                        |
|    +6.1% |   +8.187 KiB |          0.1% |     133 KiB → 142 KiB |                 1 |     133 KiB → 142 KiB | `load::Repository/PlatformRepository.php`                             | `<unknown>`                                                        |
|    +0.7% |   +8.054 KiB |          1.3% |   1.17 MiB → 1.18 MiB |         149 → 150 |              8.06 KiB | `getChildren`                                                         | `RecursiveDirectoryIterator`                                       |

###### Ours

|   Change |       Delta |             % |         Memory growth |         Calls |                  Mean | Function                                                              | Location                                                           |
| -------: | ----------: | ------------: | --------------------: | ------------: | --------------------: | --------------------------------------------------------------------- | ------------------------------------------------------------------ |
|   +61.9% |  +84.25 KiB |         -0.1% |  -136 KiB → -51.9 KiB |       52 → 20 |  -2.62 KiB → -2.6 KiB | `format`                                                              | `Symfony\Component\Console\Formatter\OutputFormatter`              |
| +2290.8% |     +80 KiB |  <0.1% → 0.1% |   3.49 KiB → 83.5 KiB |     152 → 153 |        23.5 B → 559 B | `__construct`                                                         | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| +3486.0% |     +64 KiB |  <0.1% → 0.1% |   1.84 KiB → 65.8 KiB |             3 |      627 B → 21.9 KiB | `getPackages`                                                         | `Composer\Repository\ArrayRepository`                              |
|    +0.8% | +57.265 KiB |          7.2% |   6.67 MiB → 6.73 MiB |     837 → 844 |              8.16 KiB | `current`                                                             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|    +3.8% | +56.625 KiB | -1.6% → -1.5% | -1.44 MiB → -1.39 MiB |           225 | -6.57 KiB → -6.32 KiB | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`                                |
| +1283.2% |     +40 KiB |         <0.1% |   3.12 KiB → 43.1 KiB |            93 |        34.3 B → 475 B | `getTypeCheck`                                                        | `JsonSchema\Constraints\Constraint`                                |
|   +76.4% |   +30.5 KiB |        >-0.1% | -39.9 KiB → -9.42 KiB |       59 → 27 |       -693 B → -357 B | `doWrite`                                                             | `Composer\IO\ConsoleIO`                                            |
|  +178.6% |     +20 KiB |         <0.1% |   11.2 KiB → 31.2 KiB |            28 |      409 B → 1.11 KiB | `__construct`                                                         | `Composer\Console\Input\InputArgument`                             |
|   +75.3% |  +2.312 KiB |        >-0.1% |    -3.07 KiB → -776 B |       52 → 20 |     -60.5 B → -38.8 B | `formatAndWrap`                                                       | `Symfony\Component\Console\Formatter\OutputFormatter`              |
|   +10.5% |  +2.265 KiB |         <0.1% |   21.6 KiB → 23.9 KiB |       46 → 48 |         481 B → 509 B | `readAndWrite`                                                        | `Symfony\Component\Process\Pipes\UnixPipes`                        |
|  +148.9% |   +2.14 KiB |         <0.1% |   1.44 KiB → 3.58 KiB |             1 |   1.44 KiB → 3.58 KiB | `createObject`                                                        | `Composer\Package\Loader\ArrayLoader`                              |
|    +1.1% |  +1.312 KiB |          0.1% |     117 KiB → 118 KiB | 4,135 → 4,180 |                28.9 B | `isMatch`                                                             | `Composer\Pcre\Preg`                                               |
|      new |  +1.187 KiB |  0.0% → <0.1% |        0 B → 1.19 KiB |         0 → 2 |           0 B → 608 B | `loadComposerAuthEnv`                                                 | `Composer\Factory`                                                 |
|    +0.9% |      +960 B |          0.1% |     104 KiB → 105 KiB | 3,191 → 3,221 |       33.4 B → 33.3 B | `replaceCallback`                                                     | `Composer\Pcre\Preg`                                               |
|      new |      +744 B |  0.0% → <0.1% |           0 B → 744 B |         0 → 1 |           0 B → 744 B | `isDocker`                                                            | `Composer\Util\Platform`                                           |
|    +0.3% |      +704 B |         -0.2% |              -233 KiB |             1 |              -233 KiB | `getStaticFile`                                                       | `Composer\Autoload\AutoloadGenerator`                              |
|    +0.6% |      +256 B |         <0.1% |   38.6 KiB → 38.8 KiB |     149 → 150 |                 265 B | `getChildren`                                                         | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|    +0.9% |      +240 B |         <0.1% |     24.8 KiB → 25 KiB | 2,485 → 2,509 |                10.2 B | `normalizePath`                                                       | `Composer\Util\Filesystem`                                         |
|    +0.9% |      +192 B |         <0.1% |   21.1 KiB → 21.3 KiB |     654 → 660 |                33.1 B | `matchAllStrictGroups`                                                | `Composer\Pcre\Preg`                                               |
|    +1.5% |      +160 B |         <0.1% |   10.4 KiB → 10.6 KiB | 1,056 → 1,061 |       10.1 B → 10.2 B | `expandRefs`                                                          | `JsonSchema\SchemaStorage`                                         |

###### Standard library

| Change |        Delta |             % |       Memory growth |             Calls |                Mean | Function               | Location                     |
| -----: | -----------: | ------------: | ------------------: | ----------------: | ------------------: | ---------------------- | ---------------------------- |
|  +1.8% | +406.835 KiB | 24.2% → 24.4% | 22.5 MiB → 22.9 MiB | 116,194 → 118,310 |               203 B | `preg_match`           | `<unknown>`                  |
|  +1.1% |  +30.875 KiB |          3.1% | 2.86 MiB → 2.89 MiB |         654 → 660 | 4.47 KiB → 4.48 KiB | `php_strip_whitespace` | `<unknown>`                  |
|  +1.0% |  +14.312 KiB |          1.5% |  1.4 MiB → 1.41 MiB |     3,392 → 3,422 |       431 B → 432 B | `explode`              | `<unknown>`                  |
|  +0.6% |   +8.351 KiB |          1.5% | 1.36 MiB → 1.37 MiB |   31,559 → 31,904 |     45.3 B → 45.1 B | `substr`               | `<unknown>`                  |
|  +0.7% |   +8.054 KiB |          1.3% | 1.17 MiB → 1.18 MiB |         149 → 150 |            8.06 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  +4.7% |       +4 KiB |          0.1% | 85.9 KiB → 89.9 KiB |         710 → 716 |       124 B → 129 B | `ltrim`                | `<unknown>`                  |
|  +4.6% |       +4 KiB |          0.1% | 87.4 KiB → 91.4 KiB |                45 | 1.94 KiB → 2.03 KiB | `preg_replace`         | `<unknown>`                  |
|  +3.8% |       +4 KiB |          0.1% |   104 KiB → 108 KiB |     7,624 → 7,670 |       14 B → 14.4 B | `strtr`                | `<unknown>`                  |
|  +1.2% |   +3.953 KiB |          0.3% |   328 KiB → 332 KiB |     4,732 → 4,786 |              71.1 B | `dirname`              | `<unknown>`                  |
|  +1.1% |   +2.687 KiB |          0.3% |   254 KiB → 257 KiB |     3,319 → 3,317 |     78.4 B → 79.3 B | `implode`              | `<unknown>`                  |
|  +0.7% |    +1.25 KiB |          0.2% |   188 KiB → 189 KiB |     1,242 → 1,254 |               155 B | `var_export`           | `<unknown>`                  |
|    new |   +1.234 KiB |  0.0% → <0.1% |      0 B → 1.23 KiB |             0 → 2 |         0 B → 632 B | `bin2hex`              | `<unknown>`                  |
|    new |   +1.218 KiB |  0.0% → <0.1% |      0 B → 1.22 KiB |             0 → 2 |         0 B → 624 B | `random_bytes`         | `<unknown>`                  |
|    new |   +1.203 KiB |  0.0% → <0.1% |       0 B → 1.2 KiB |             0 → 2 |         0 B → 616 B | `hash`                 | `<unknown>`                  |
|  +3.2% |     +1,000 B |         <0.1% | 30.8 KiB → 31.8 KiB |           31 → 32 |             1,018 B | `proc_get_status`      | `<unknown>`                  |
|  +0.3% |       +816 B |          0.3% |   243 KiB → 244 KiB |                 5 | 48.6 KiB → 48.7 KiB | `json_decode`          | `<unknown>`                  |
|  +1.0% |       +800 B |          0.1% | 74.9 KiB → 75.6 KiB |     1,674 → 1,688 |     45.8 B → 45.9 B | `getFilename`          | `DirectoryIterator`          |
|  +1.0% |       +704 B |          0.1% |   68.3 KiB → 69 KiB |         675 → 681 |               104 B | `realpath`             | `<unknown>`                  |
|  +6.3% |       +568 B |         <0.1% |  8.8 KiB → 9.36 KiB |         839 → 848 |     10.7 B → 11.3 B | `in_array`             | `<unknown>`                  |
|  +1.0% |       +544 B |          0.1% |   54 KiB → 54.5 KiB |         837 → 844 |       66 B → 66.1 B | `__construct`          | `SplFileInfo`                |

###### Compiler

|   Change |      Delta |            % |       Memory growth | Calls |                Mean | Function                                        | Location    |
| -------: | ---------: | -----------: | ------------------: | ----: | ------------------: | ----------------------------------------------- | ----------- |
|  +565.2% |   +320 KiB |  0.1% → 0.4% |  56.6 KiB → 377 KiB |     1 |  56.6 KiB → 377 KiB | `load::Util/AuthHelper.php`                     | `<unknown>` |
|  +120.7% |    +64 KiB |         0.1% |    53 KiB → 117 KiB |     1 |    53 KiB → 117 KiB | `load::Command/BaseDependencyCommand.php`       | `<unknown>` |
|  +439.2% |    +64 KiB | <0.1% → 0.1% | 14.6 KiB → 78.6 KiB |     1 | 14.6 KiB → 78.6 KiB | `load::Downloader/RarDownloader.php`            | `<unknown>` |
| +2333.9% |    +64 KiB | <0.1% → 0.1% | 2.74 KiB → 66.7 KiB |     1 | 2.74 KiB → 66.7 KiB | `load::Helper/HelperInterface.php`              | `<unknown>` |
|  +561.1% |    +64 KiB | <0.1% → 0.1% | 11.4 KiB → 75.4 KiB |     1 | 11.4 KiB → 75.4 KiB | `load::Iterator/MultiplePcreFilterIterator.php` | `<unknown>` |
|  +634.5% |    +64 KiB | <0.1% → 0.1% | 10.1 KiB → 74.1 KiB |     1 | 10.1 KiB → 74.1 KiB | `load::TypeCheck/LooseTypeCheck.php`            | `<unknown>` |
|    +6.1% | +8.187 KiB |         0.1% |   133 KiB → 142 KiB |     1 |   133 KiB → 142 KiB | `load::Repository/PlatformRepository.php`       | `<unknown>` |
|   +11.5% | +5.664 KiB |         0.1% | 49.3 KiB → 54.9 KiB |     1 | 49.3 KiB → 54.9 KiB | `load::Downloader/PathDownloader.php`           | `<unknown>` |
|    +7.7% |  +5.25 KiB |         0.1% | 68.4 KiB → 73.6 KiB |     1 | 68.4 KiB → 73.6 KiB | `load::Package/Locker.php`                      | `<unknown>` |
|    +4.3% | +5.242 KiB |         0.1% |   121 KiB → 126 KiB |     1 |   121 KiB → 126 KiB | `load::Util/Filesystem.php`                     | `<unknown>` |
|    +2.5% | +2.953 KiB |         0.1% |   119 KiB → 122 KiB |     1 |   119 KiB → 122 KiB | `load::Util/Platform.php`                       | `<unknown>` |
|    +1.9% | +1.421 KiB |         0.1% | 73.3 KiB → 74.7 KiB |     1 | 73.3 KiB → 74.7 KiB | `load::src/VersionParser.php`                   | `<unknown>` |
|    +2.8% | +1.296 KiB |        <0.1% | 45.6 KiB → 46.9 KiB |     1 | 45.6 KiB → 46.9 KiB | `load::polyfill-mbstring/bootstrap.php`         | `<unknown>` |
|    +2.3% | +1.296 KiB |         0.1% | 55.4 KiB → 56.7 KiB |     1 | 55.4 KiB → 56.7 KiB | `load::polyfill-mbstring/bootstrap80.php`       | `<unknown>` |
|    +0.5% | +1.109 KiB |         0.2% |   205 KiB → 206 KiB |     1 |   205 KiB → 206 KiB | `load::composer/autoload_classmap.php`          | `<unknown>` |
|    +0.4% |     +968 B |         0.3% |   269 KiB → 270 KiB |     1 |   269 KiB → 270 KiB | `load::Command/ShowCommand.php`                 | `<unknown>` |
|    +0.5% |     +832 B |         0.2% |   162 KiB → 163 KiB |     1 |   162 KiB → 163 KiB | `load::Util/RemoteFilesystem.php`               | `<unknown>` |
|    +1.0% |     +536 B |         0.1% | 54.6 KiB → 55.1 KiB |     1 | 54.6 KiB → 55.1 KiB | `load::src/Preg.php`                            | `<unknown>` |
|    +0.5% |     +424 B |         0.1% | 86.4 KiB → 86.9 KiB |     1 | 86.4 KiB → 86.9 KiB | `load::Installer/InstallationManager.php`       | `<unknown>` |
|    +0.3% |     +360 B |         0.1% |             128 KiB |     1 |             128 KiB | `load::Package/Package.php`                     | `<unknown>` |

##### Improvements

Functions with the largest decrease in memory growth within the function body, excluding callees. Categories account for at least 1.0% of self memory growth on the base or the current side.

| Change |        Delta |               % |         Memory growth |             Calls |                  Mean | Function                                | Location                                       |
| -----: | -----------: | --------------: | --------------------: | ----------------: | --------------------: | --------------------------------------- | ---------------------------------------------- |
|  -1.8% | -336.945 KiB | -19.9% → -20.1% | -18.5 MiB → -18.9 MiB | 110,607 → 112,666 |       -176 B → -175 B | `matchStrictGroups`                     | `Composer\Pcre\Preg`                           |
| -70.0% | -320.125 KiB |     0.5% → 0.1% |     457 KiB → 137 KiB |                 1 |     457 KiB → 137 KiB | `load::Http/CurlDownloader.php`         | `<unknown>`                                    |
|  -1.0% |  -82.187 KiB |           -8.4% | -7.83 MiB → -7.91 MiB |                 3 | -2.61 MiB → -2.64 MiB | `scanPaths`                             | `Composer\ClassMapGenerator\ClassMapGenerator` |
| -52.5% |  -79.296 KiB |     0.2% → 0.1% |    151 KiB → 71.7 KiB |         837 → 844 |          185 B → 87 B | `key`                                   | `FilesystemIterator`                           |
|  -5.1% |  -73.328 KiB |     1.5% → 1.4% |   1.42 MiB → 1.34 MiB |     1,460 → 1,376 |       1,017 B → 1 KiB | `preg_match_all`                        | `<unknown>`                                    |
|  -1.9% |  -64.343 KiB |   -3.6% → -3.7% | -3.37 MiB → -3.44 MiB | 110,607 → 112,666 |                 -32 B | `isMatchStrictGroups`                   | `Composer\Pcre\Preg`                           |
| -95.7% |      -64 KiB |    0.1% → <0.1% |   66.9 KiB → 2.89 KiB |                45 |     1.49 KiB → 65.8 B | `check`                                 | `JsonSchema\Constraints\UndefinedConstraint`   |
| -60.7% |      -64 KiB |    0.1% → <0.1% |    105 KiB → 41.4 KiB |                 1 |    105 KiB → 41.4 KiB | `load::Command/CompletionTrait.php`     | `<unknown>`                                    |
| -65.1% |      -64 KiB |    0.1% → <0.1% |   98.3 KiB → 34.3 KiB |                 1 |   98.3 KiB → 34.3 KiB | `load::Command/ReinstallCommand.php`    | `<unknown>`                                    |
| -83.9% |      -64 KiB |    0.1% → <0.1% |   76.3 KiB → 12.3 KiB |                 1 |   76.3 KiB → 12.3 KiB | `load::Downloader/GzipDownloader.php`   | `<unknown>`                                    |
| -92.4% |      -64 KiB |    0.1% → <0.1% |   69.3 KiB → 5.27 KiB |                 1 |   69.3 KiB → 5.27 KiB | `load::Iterator/PathFilterIterator.php` | `<unknown>`                                    |
| -84.5% |      -64 KiB |    0.1% → <0.1% |   75.7 KiB → 11.7 KiB |                 1 |   75.7 KiB → 11.7 KiB | `load::Util/ErrorHandler.php`           | `<unknown>`                                    |
| -81.8% |      -64 KiB |    0.1% → <0.1% |   78.2 KiB → 14.2 KiB |                 1 |   78.2 KiB → 14.2 KiB | `load::Util/PackageSorter.php`          | `<unknown>`                                    |
| -64.6% |      -40 KiB |    0.1% → <0.1% |       62 KiB → 22 KiB |               105 |         604 B → 214 B | `createInstanceFor`                     | `JsonSchema\Constraints\Factory`               |
|  -1.0% |  -30.875 KiB |           -3.1% | -2.89 MiB → -2.92 MiB |         654 → 660 |             -4.52 KiB | `findClasses`                           | `Composer\ClassMapGenerator\PhpFileParser`     |
| -91.9% |      -20 KiB |           <0.1% |   21.8 KiB → 1.77 KiB |                 1 |   21.8 KiB → 1.77 KiB | `suggestInstalledPackage`               | `Composer\Command\HomeCommand`                 |
| -81.6% |  -19.242 KiB |           <0.1% |   23.6 KiB → 4.34 KiB |           54 → 22 |         447 B → 202 B | `handle`                                | `Composer\Util\ErrorHandler`                   |
|  -0.6% |      -17 KiB |   -3.0% → -2.9% | -2.75 MiB → -2.76 MiB |     2,833 → 2,858 |   -1,016 B → -1,013 B | `next`                                  | `FilterIterator`                               |
|  -3.1% |   -14.57 KiB |           -0.5% |   -473 KiB → -487 KiB |                 1 |   -473 KiB → -487 KiB | `dump`                                  | `Composer\Autoload\AutoloadGenerator`          |
|  -1.1% |  -14.132 KiB |           -1.3% | -1.23 MiB → -1.24 MiB |         617 → 623 | -2.03 KiB → -2.04 KiB | `findShortestPath`                      | `Composer\Util\Filesystem`                     |

###### Ours

| Change |        Delta |               % |         Memory growth |             Calls |                  Mean | Function                                                              | Location                                              |
| -----: | -----------: | --------------: | --------------------: | ----------------: | --------------------: | --------------------------------------------------------------------- | ----------------------------------------------------- |
|  -1.8% | -336.945 KiB | -19.9% → -20.1% | -18.5 MiB → -18.9 MiB | 110,607 → 112,666 |       -176 B → -175 B | `matchStrictGroups`                                                   | `Composer\Pcre\Preg`                                  |
|  -1.0% |  -82.187 KiB |           -8.4% | -7.83 MiB → -7.91 MiB |                 3 | -2.61 MiB → -2.64 MiB | `scanPaths`                                                           | `Composer\ClassMapGenerator\ClassMapGenerator`        |
|  -1.9% |  -64.343 KiB |   -3.6% → -3.7% | -3.37 MiB → -3.44 MiB | 110,607 → 112,666 |                 -32 B | `isMatchStrictGroups`                                                 | `Composer\Pcre\Preg`                                  |
| -95.7% |      -64 KiB |    0.1% → <0.1% |   66.9 KiB → 2.89 KiB |                45 |     1.49 KiB → 65.8 B | `check`                                                               | `JsonSchema\Constraints\UndefinedConstraint`          |
| -64.6% |      -40 KiB |    0.1% → <0.1% |       62 KiB → 22 KiB |               105 |         604 B → 214 B | `createInstanceFor`                                                   | `JsonSchema\Constraints\Factory`                      |
|  -1.0% |  -30.875 KiB |           -3.1% | -2.89 MiB → -2.92 MiB |         654 → 660 |             -4.52 KiB | `findClasses`                                                         | `Composer\ClassMapGenerator\PhpFileParser`            |
| -91.9% |      -20 KiB |           <0.1% |   21.8 KiB → 1.77 KiB |                 1 |   21.8 KiB → 1.77 KiB | `suggestInstalledPackage`                                             | `Composer\Command\HomeCommand`                        |
| -81.6% |  -19.242 KiB |           <0.1% |   23.6 KiB → 4.34 KiB |           54 → 22 |         447 B → 202 B | `handle`                                                              | `Composer\Util\ErrorHandler`                          |
|  -3.1% |   -14.57 KiB |           -0.5% |   -473 KiB → -487 KiB |                 1 |   -473 KiB → -487 KiB | `dump`                                                                | `Composer\Autoload\AutoloadGenerator`                 |
|  -1.1% |  -14.132 KiB |           -1.3% | -1.23 MiB → -1.24 MiB |         617 → 623 | -2.03 KiB → -2.04 KiB | `findShortestPath`                                                    | `Composer\Util\Filesystem`                            |
| -78.2% |      -13 KiB |           <0.1% |   16.6 KiB → 3.62 KiB |           52 → 20 |         327 B → 185 B | `doWrite`                                                             | `Symfony\Component\Console\Output\BufferedOutput`     |
|  -1.1% |  -10.687 KiB |           -1.0% | -989 KiB → -1,000 KiB |         618 → 624 |              -1.6 KiB | `getPathCode`                                                         | `Composer\Autoload\AutoloadGenerator`                 |
| -57.3% |    -6.75 KiB |           <0.1% |   11.8 KiB → 5.04 KiB |           52 → 20 |         232 B → 258 B | `write`                                                               | `Symfony\Component\Console\Output\Output`             |
|  -1.5% |   -2.593 KiB |           -0.2% |   -173 KiB → -176 KiB |                10 | -17.3 KiB → -17.6 KiB | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `ComposerAutoloaderInitComposerPhar1724333316:35`     |
| -45.1% |    -2.14 KiB |           <0.1% |    4.74 KiB → 2.6 KiB |                 1 |    4.74 KiB → 2.6 KiB | `configure`                                                           | `Composer\Command\InitCommand`                        |
|  -0.6% |   -2.085 KiB |           -0.4% |   -354 KiB → -356 KiB |         654 → 660 |       -554 B → -552 B | `clean`                                                               | `Composer\ClassMapGenerator\PhpFileCleaner`           |
| -52.1% |       -2 KiB |           <0.1% |   3.84 KiB → 1.84 KiB |          104 → 40 |         37.8 B → 47 B | `createStyleFromString`                                               | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -13.5% |   -1.226 KiB |          >-0.1% | -9.05 KiB → -10.3 KiB |           46 → 48 |       -202 B → -219 B | `readPipes`                                                           | `Symfony\Component\Process\Process`                   |
|  -0.8% |   -1.171 KiB |           -0.1% |   -142 KiB → -143 KiB |                 1 |   -142 KiB → -143 KiB | `run`                                                                 | `Symfony\Component\Console\Command\Command`           |
|  -5.1% |    -1.07 KiB |          >-0.1% |   -20.9 KiB → -22 KiB |           55 → 56 |       -390 B → -402 B | `updateStatus`                                                        | `Symfony\Component\Process\Process`                   |

###### Standard library

|  Change |       Delta |             % |         Memory growth |         Calls |                Mean | Function                | Location             |
| ------: | ----------: | ------------: | --------------------: | ------------: | ------------------: | ----------------------- | -------------------- |
|  -52.5% | -79.296 KiB |   0.2% → 0.1% |    151 KiB → 71.7 KiB |     837 → 844 |        185 B → 87 B | `key`                   | `FilesystemIterator` |
|   -5.1% | -73.328 KiB |   1.5% → 1.4% |   1.42 MiB → 1.34 MiB | 1,460 → 1,376 |     1,017 B → 1 KiB | `preg_match_all`        | `<unknown>`          |
|   -0.6% |     -17 KiB | -3.0% → -2.9% | -2.75 MiB → -2.76 MiB | 2,833 → 2,858 | -1,016 B → -1,013 B | `next`                  | `FilterIterator`     |
| removed |  -2.437 KiB |  <0.1% → 0.0% |        2.44 KiB → 0 B |         4 → 0 |         624 B → 0 B | `md5`                   | `<unknown>`          |
|   -1.1% |      -720 B |         -0.1% | -66.2 KiB → -66.9 KiB |     837 → 844 |     -81 B → -81.2 B | `next`                  | `DirectoryIterator`  |
|  -22.7% |      -656 B |         <0.1% |   2.83 KiB → 2.19 KiB |            48 |     60.3 B → 46.7 B | `microtime`             | `<unknown>`          |
| removed |      -608 B |  <0.1% → 0.0% |           608 B → 0 B |         1 → 0 |         608 B → 0 B | `uniqid`                | `<unknown>`          |
|  -20.1% |      -568 B |         <0.1% |    2.76 KiB → 2.2 KiB |     630 → 633 |     4.48 B → 3.56 B | `assert`                | `<unknown>`          |
|  -19.8% |      -552 B |         <0.1% |   2.73 KiB → 2.19 KiB |       26 → 24 |      107 B → 93.3 B | `trim`                  | `<unknown>`          |
|   -4.8% |      -432 B |        >-0.1% | -8.75 KiB → -9.17 KiB |       48 → 50 |     -187 B → -188 B | `restore_error_handler` | `<unknown>`          |
|  -31.6% |      -200 B |         <0.1% |         632 B → 432 B |       43 → 48 |        14.7 B → 9 B | `stream_select`         | `<unknown>`          |
|   -2.4% |       -48 B |        >-0.1% | -1.91 KiB → -1.96 KiB |     161 → 162 |   -12.2 B → -12.4 B | `rewind`                | `FilterIterator`     |
|   -0.1% |       -16 B |         <0.1% |              15.8 KiB |     864 → 869 |     18.8 B → 18.6 B | `is_string`             | `<unknown>`          |

###### Compiler

| Change |        Delta |            % |       Memory growth | Calls |                Mean | Function                                    | Location    |
| -----: | -----------: | -----------: | ------------------: | ----: | ------------------: | ------------------------------------------- | ----------- |
| -70.0% | -320.125 KiB |  0.5% → 0.1% |   457 KiB → 137 KiB |     1 |   457 KiB → 137 KiB | `load::Http/CurlDownloader.php`             | `<unknown>` |
| -60.7% |      -64 KiB | 0.1% → <0.1% |  105 KiB → 41.4 KiB |     1 |  105 KiB → 41.4 KiB | `load::Command/CompletionTrait.php`         | `<unknown>` |
| -65.1% |      -64 KiB | 0.1% → <0.1% | 98.3 KiB → 34.3 KiB |     1 | 98.3 KiB → 34.3 KiB | `load::Command/ReinstallCommand.php`        | `<unknown>` |
| -83.9% |      -64 KiB | 0.1% → <0.1% | 76.3 KiB → 12.3 KiB |     1 | 76.3 KiB → 12.3 KiB | `load::Downloader/GzipDownloader.php`       | `<unknown>` |
| -92.4% |      -64 KiB | 0.1% → <0.1% | 69.3 KiB → 5.27 KiB |     1 | 69.3 KiB → 5.27 KiB | `load::Iterator/PathFilterIterator.php`     | `<unknown>` |
| -84.5% |      -64 KiB | 0.1% → <0.1% | 75.7 KiB → 11.7 KiB |     1 | 75.7 KiB → 11.7 KiB | `load::Util/ErrorHandler.php`               | `<unknown>` |
| -81.8% |      -64 KiB | 0.1% → <0.1% | 78.2 KiB → 14.2 KiB |     1 | 78.2 KiB → 14.2 KiB | `load::Util/PackageSorter.php`              | `<unknown>` |
|  -2.8% |   -4.148 KiB |  0.2% → 0.1% |   147 KiB → 143 KiB |     1 |   147 KiB → 143 KiB | `load::Console/Application.php`             | `<unknown>` |
|  -0.8% |       -832 B |         0.1% |   105 KiB → 104 KiB |     1 |   105 KiB → 104 KiB | `load::Command/InitCommand.php`             | `<unknown>` |
|  -0.6% |       -696 B |         0.1% |             119 KiB |     1 |             119 KiB | `load::EventDispatcher/EventDispatcher.php` | `<unknown>` |
|  -0.7% |       -648 B |         0.1% | 96.3 KiB → 95.7 KiB |     1 | 96.3 KiB → 95.7 KiB | `load::Composer/Config.php`                 | `<unknown>` |
|  -5.0% |       -616 B |        <0.1% | 12.1 KiB → 11.5 KiB |     1 | 12.1 KiB → 11.5 KiB | `load::Package/Link.php`                    | `<unknown>` |
|  -0.9% |       -568 B |         0.1% | 65.2 KiB → 64.6 KiB |     1 | 65.2 KiB → 64.6 KiB | `load::Util/ProcessExecutor.php`            | `<unknown>` |
|  -0.3% |       -416 B |         0.1% |             136 KiB |     1 |             136 KiB | `load::Composer/Factory.php`                | `<unknown>` |
|  -1.7% |       -384 B |        <0.1% | 22.7 KiB → 22.4 KiB |     1 | 22.7 KiB → 22.4 KiB | `load::Util/Url.php`                        | `<unknown>` |
|  -0.1% |       -112 B |  0.2% → 0.1% |             144 KiB |     1 |             144 KiB | `load::Command/DiagnoseCommand.php`         | `<unknown>` |
|  -0.1% |       -112 B |         0.1% | 78.5 KiB → 78.4 KiB |     1 | 78.5 KiB → 78.4 KiB | `load::Util/HttpDownloader.php`             | `<unknown>` |
|  -0.2% |        -96 B |         0.1% | 51.6 KiB → 51.5 KiB |     1 | 51.6 KiB → 51.5 KiB | `load::Composer/Cache.php`                  | `<unknown>` |
|  -0.2% |        -80 B |        <0.1% |            36.7 KiB |     1 |            36.7 KiB | `load::Downloader/ArchiveDownloader.php`    | `<unknown>` |
|  -0.3% |        -64 B |        <0.1% |            18.3 KiB |     1 |            18.3 KiB | `load::Constraints/BaseConstraint.php`      | `<unknown>` |

#### Total memory growth

Means divide by every call, including recursive ones.

##### Regressions

Functions with the largest increase in memory growth within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self memory growth on the base or the current side.

|   Change |        Delta |             % |       Memory growth |             Calls |                Mean | Function                                        | Location                                                           |
| -------: | -----------: | ------------: | ------------------: | ----------------: | ------------------: | ----------------------------------------------- | ------------------------------------------------------------------ |
|    +1.8% | +406.835 KiB | 24.1% → 24.3% | 22.5 MiB → 22.9 MiB | 114,742 → 116,846 |               205 B | `match`                                         | `Composer\Pcre\Preg`                                               |
|    +1.8% | +406.835 KiB | 24.1% → 24.3% | 22.5 MiB → 22.8 MiB | 114,742 → 116,846 |               205 B | `pregMatch`                                     | `Composer\Pcre\Preg`                                               |
|    +1.8% | +406.835 KiB | 24.2% → 24.4% | 22.5 MiB → 22.9 MiB | 116,194 → 118,310 |               203 B | `preg_match`                                    | `<unknown>`                                                        |
|  +644.4% |     +320 KiB |   0.1% → 0.4% |  49.7 KiB → 370 KiB |                 1 |  49.7 KiB → 370 KiB | `__construct`                                   | `Composer\Util\Http\CurlDownloader`                                |
|  +565.2% |     +320 KiB |   0.1% → 0.4% |  56.6 KiB → 377 KiB |                 1 |  56.6 KiB → 377 KiB | `load::Util/AuthHelper.php`                     | `<unknown>`                                                        |
|    +6.8% |  +88.664 KiB |          1.4% | 1.26 MiB → 1.35 MiB |         149 → 150 | 8.69 KiB → 9.22 KiB | `getChildren`                                   | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  +366.0% |  +80.109 KiB |  <0.1% → 0.1% |  21.9 KiB → 102 KiB |         152 → 153 |       147 B → 683 B | `__construct`                                   | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|    +1.8% |    +67.5 KiB |          4.0% | 3.73 MiB → 3.79 MiB | 110,607 → 112,666 |     35.4 B → 35.3 B | `matchStrictGroups`                             | `Composer\Pcre\Preg`                                               |
| +1728.3% |      +64 KiB |  <0.1% → 0.1% |  3.7 KiB → 67.7 KiB |                 3 | 1.23 KiB → 22.6 KiB | `getPackages`                                   | `Composer\Repository\ArrayRepository`                              |
|  +120.7% |      +64 KiB |          0.1% |    53 KiB → 117 KiB |                 1 |    53 KiB → 117 KiB | `load::Command/BaseDependencyCommand.php`       | `<unknown>`                                                        |
|  +439.2% |      +64 KiB |  <0.1% → 0.1% | 14.6 KiB → 78.6 KiB |                 1 | 14.6 KiB → 78.6 KiB | `load::Downloader/RarDownloader.php`            | `<unknown>`                                                        |
| +2333.9% |      +64 KiB |  <0.1% → 0.1% | 2.74 KiB → 66.7 KiB |                 1 | 2.74 KiB → 66.7 KiB | `load::Helper/HelperInterface.php`              | `<unknown>`                                                        |
|  +561.1% |      +64 KiB |  <0.1% → 0.1% | 11.4 KiB → 75.4 KiB |                 1 | 11.4 KiB → 75.4 KiB | `load::Iterator/MultiplePcreFilterIterator.php` | `<unknown>`                                                        |
|  +634.5% |      +64 KiB |  <0.1% → 0.1% | 10.1 KiB → 74.1 KiB |                 1 | 10.1 KiB → 74.1 KiB | `load::TypeCheck/LooseTypeCheck.php`            | `<unknown>`                                                        |
|    +0.8% |  +58.187 KiB |          7.3% | 6.77 MiB → 6.83 MiB |         837 → 844 |            8.28 KiB | `current`                                       | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|   +25.1% |  +56.835 KiB |   0.2% → 0.3% |   227 KiB → 284 KiB |                45 |  5.04 KiB → 6.3 KiB | `validateTypes`                                 | `JsonSchema\Constraints\UndefinedConstraint`                       |
|    +0.9% |  +49.804 KiB |          5.7% | 5.29 MiB → 5.34 MiB |     2,833 → 2,858 |            1.91 KiB | `next`                                          | `FilterIterator`                                                   |
|  +330.3% |      +40 KiB |  <0.1% → 0.1% | 12.1 KiB → 52.1 KiB |                93 |       133 B → 574 B | `getTypeCheck`                                  | `JsonSchema\Constraints\Constraint`                                |
|    +1.1% |  +30.875 KiB |          3.1% | 2.86 MiB → 2.89 MiB |         654 → 660 | 4.47 KiB → 4.48 KiB | `php_strip_whitespace`                          | `<unknown>`                                                        |
|    +1.3% |  +28.125 KiB |          2.4% | 2.19 MiB → 2.22 MiB |         654 → 660 | 3.43 KiB → 3.44 KiB | `findClasses`                                   | `Composer\ClassMapGenerator\PhpFileParser`                         |

###### Ours

|   Change |        Delta |             % |       Memory growth |             Calls |                Mean | Function            | Location                                                           |
| -------: | -----------: | ------------: | ------------------: | ----------------: | ------------------: | ------------------- | ------------------------------------------------------------------ |
|    +1.8% | +406.835 KiB | 24.1% → 24.3% | 22.5 MiB → 22.9 MiB | 114,742 → 116,846 |               205 B | `match`             | `Composer\Pcre\Preg`                                               |
|    +1.8% | +406.835 KiB | 24.1% → 24.3% | 22.5 MiB → 22.8 MiB | 114,742 → 116,846 |               205 B | `pregMatch`         | `Composer\Pcre\Preg`                                               |
|  +644.4% |     +320 KiB |   0.1% → 0.4% |  49.7 KiB → 370 KiB |                 1 |  49.7 KiB → 370 KiB | `__construct`       | `Composer\Util\Http\CurlDownloader`                                |
|    +6.8% |  +88.664 KiB |          1.4% | 1.26 MiB → 1.35 MiB |         149 → 150 | 8.69 KiB → 9.22 KiB | `getChildren`       | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  +366.0% |  +80.109 KiB |  <0.1% → 0.1% |  21.9 KiB → 102 KiB |         152 → 153 |       147 B → 683 B | `__construct`       | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|    +1.8% |    +67.5 KiB |          4.0% | 3.73 MiB → 3.79 MiB | 110,607 → 112,666 |     35.4 B → 35.3 B | `matchStrictGroups` | `Composer\Pcre\Preg`                                               |
| +1728.3% |      +64 KiB |  <0.1% → 0.1% |  3.7 KiB → 67.7 KiB |                 3 | 1.23 KiB → 22.6 KiB | `getPackages`       | `Composer\Repository\ArrayRepository`                              |
|    +0.8% |  +58.187 KiB |          7.3% | 6.77 MiB → 6.83 MiB |         837 → 844 |            8.28 KiB | `current`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|   +25.1% |  +56.835 KiB |   0.2% → 0.3% |   227 KiB → 284 KiB |                45 |  5.04 KiB → 6.3 KiB | `validateTypes`     | `JsonSchema\Constraints\UndefinedConstraint`                       |
|  +330.3% |      +40 KiB |  <0.1% → 0.1% | 12.1 KiB → 52.1 KiB |                93 |       133 B → 574 B | `getTypeCheck`      | `JsonSchema\Constraints\Constraint`                                |
|    +1.3% |  +28.125 KiB |          2.4% | 2.19 MiB → 2.22 MiB |         654 → 660 | 3.43 KiB → 3.44 KiB | `findClasses`       | `Composer\ClassMapGenerator\PhpFileParser`                         |
|  +169.3% |      +20 KiB |         <0.1% | 11.8 KiB → 31.8 KiB |                28 |    432 B → 1.14 KiB | `__construct`       | `Composer\Console\Input\InputArgument`                             |
|    +1.4% |   +17.39 KiB |          1.3% | 1.19 MiB → 1.21 MiB |                 1 | 1.19 MiB → 1.21 MiB | `load`              | `Composer\Package\Loader\RootPackageLoader`                        |
|    +1.1% |   +16.96 KiB |          1.7% | 1.57 MiB → 1.59 MiB |     2,485 → 2,509 |               663 B | `normalizePath`     | `Composer\Util\Filesystem`                                         |
|    +1.7% |  +15.234 KiB |          0.9% |   872 KiB → 887 KiB |         654 → 660 | 1.33 KiB → 1.34 KiB | `clean`             | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|    +3.2% |  +13.796 KiB |          0.5% |   435 KiB → 449 KiB |                 1 |   435 KiB → 449 KiB | `getStaticFile`     | `Composer\Autoload\AutoloadGenerator`                              |
|    +0.9% |  +12.421 KiB |          1.4% | 1.28 MiB → 1.29 MiB |     1,308 → 1,320 |               1 KiB | `matchAll`          | `Composer\Pcre\Preg`                                               |
|    +5.7% |  +10.914 KiB |          0.2% |   191 KiB → 202 KiB |                 1 |   191 KiB → 202 KiB | `createObject`      | `Composer\Package\Loader\ArrayLoader`                              |
|    +5.5% |  +10.914 KiB |          0.2% |   198 KiB → 209 KiB |                 1 |   198 KiB → 209 KiB | `load`              | `Composer\Package\Loader\ArrayLoader`                              |
|    +0.7% |   +8.304 KiB |          1.3% | 1.21 MiB → 1.22 MiB |         149 → 150 |            8.31 KiB | `getChildren`       | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### Standard library

| Change |        Delta |             % |       Memory growth |             Calls |                Mean | Function               | Location                     |
| -----: | -----------: | ------------: | ------------------: | ----------------: | ------------------: | ---------------------- | ---------------------------- |
|  +1.8% | +406.835 KiB | 24.2% → 24.4% | 22.5 MiB → 22.9 MiB | 116,194 → 118,310 |               203 B | `preg_match`           | `<unknown>`                  |
|  +0.9% |  +49.804 KiB |          5.7% | 5.29 MiB → 5.34 MiB |     2,833 → 2,858 |            1.91 KiB | `next`                 | `FilterIterator`             |
|  +1.1% |  +30.875 KiB |          3.1% | 2.86 MiB → 2.89 MiB |         654 → 660 | 4.47 KiB → 4.48 KiB | `php_strip_whitespace` | `<unknown>`                  |
|  +1.0% |  +14.312 KiB |          1.5% |  1.4 MiB → 1.41 MiB |     3,392 → 3,422 |       431 B → 432 B | `explode`              | `<unknown>`                  |
|  +0.6% |   +8.359 KiB |          1.4% |             1.3 MiB |         161 → 162 | 8.24 KiB → 8.25 KiB | `rewind`               | `FilterIterator`             |
|  +0.6% |   +8.351 KiB |          1.5% | 1.36 MiB → 1.37 MiB |   31,559 → 31,904 |     45.3 B → 45.1 B | `substr`               | `<unknown>`                  |
|  +0.7% |   +8.304 KiB |          1.3% | 1.21 MiB → 1.22 MiB |         149 → 150 |            8.31 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  +4.7% |       +4 KiB |          0.1% | 85.9 KiB → 89.9 KiB |         710 → 716 |       124 B → 129 B | `ltrim`                | `<unknown>`                  |
|  +4.6% |       +4 KiB |          0.1% | 87.4 KiB → 91.4 KiB |                45 | 1.94 KiB → 2.03 KiB | `preg_replace`         | `<unknown>`                  |
|  +3.8% |       +4 KiB |          0.1% |   104 KiB → 108 KiB |     7,624 → 7,670 |       14 B → 14.4 B | `strtr`                | `<unknown>`                  |
|  +1.2% |   +3.953 KiB |          0.3% |   328 KiB → 332 KiB |     4,732 → 4,786 |              71.1 B | `dirname`              | `<unknown>`                  |
|  +1.1% |   +2.687 KiB |          0.3% |   254 KiB → 257 KiB |     3,319 → 3,317 |     78.4 B → 79.3 B | `implode`              | `<unknown>`                  |
|  +0.7% |    +1.25 KiB |          0.2% |   188 KiB → 189 KiB |     1,242 → 1,254 |               155 B | `var_export`           | `<unknown>`                  |
|    new |   +1.234 KiB |  0.0% → <0.1% |      0 B → 1.23 KiB |             0 → 2 |         0 B → 632 B | `bin2hex`              | `<unknown>`                  |
|    new |   +1.218 KiB |  0.0% → <0.1% |      0 B → 1.22 KiB |             0 → 2 |         0 B → 624 B | `random_bytes`         | `<unknown>`                  |
|    new |   +1.203 KiB |  0.0% → <0.1% |       0 B → 1.2 KiB |             0 → 2 |         0 B → 616 B | `hash`                 | `<unknown>`                  |
|  +3.2% |     +1,000 B |         <0.1% | 30.8 KiB → 31.8 KiB |           31 → 32 |             1,018 B | `proc_get_status`      | `<unknown>`                  |
|  +0.3% |       +816 B |          0.3% |   243 KiB → 244 KiB |                 5 | 48.6 KiB → 48.7 KiB | `json_decode`          | `<unknown>`                  |
|  +1.0% |       +800 B |          0.1% | 74.9 KiB → 75.6 KiB |     1,674 → 1,688 |     45.8 B → 45.9 B | `getFilename`          | `DirectoryIterator`          |
|  +1.0% |       +704 B |          0.1% |   68.3 KiB → 69 KiB |         675 → 681 |               104 B | `realpath`             | `<unknown>`                  |

###### Compiler

|   Change |      Delta |            % |       Memory growth | Calls |                Mean | Function                                        | Location    |
| -------: | ---------: | -----------: | ------------------: | ----: | ------------------: | ----------------------------------------------- | ----------- |
|  +565.2% |   +320 KiB |  0.1% → 0.4% |  56.6 KiB → 377 KiB |     1 |  56.6 KiB → 377 KiB | `load::Util/AuthHelper.php`                     | `<unknown>` |
|  +120.7% |    +64 KiB |         0.1% |    53 KiB → 117 KiB |     1 |    53 KiB → 117 KiB | `load::Command/BaseDependencyCommand.php`       | `<unknown>` |
|  +439.2% |    +64 KiB | <0.1% → 0.1% | 14.6 KiB → 78.6 KiB |     1 | 14.6 KiB → 78.6 KiB | `load::Downloader/RarDownloader.php`            | `<unknown>` |
| +2333.9% |    +64 KiB | <0.1% → 0.1% | 2.74 KiB → 66.7 KiB |     1 | 2.74 KiB → 66.7 KiB | `load::Helper/HelperInterface.php`              | `<unknown>` |
|  +561.1% |    +64 KiB | <0.1% → 0.1% | 11.4 KiB → 75.4 KiB |     1 | 11.4 KiB → 75.4 KiB | `load::Iterator/MultiplePcreFilterIterator.php` | `<unknown>` |
|  +634.5% |    +64 KiB | <0.1% → 0.1% | 10.1 KiB → 74.1 KiB |     1 | 10.1 KiB → 74.1 KiB | `load::TypeCheck/LooseTypeCheck.php`            | `<unknown>` |
|    +6.1% | +8.187 KiB |         0.1% |   133 KiB → 142 KiB |     1 |   133 KiB → 142 KiB | `load::Repository/PlatformRepository.php`       | `<unknown>` |
|   +11.5% | +5.664 KiB |         0.1% | 49.3 KiB → 54.9 KiB |     1 | 49.3 KiB → 54.9 KiB | `load::Downloader/PathDownloader.php`           | `<unknown>` |
|    +7.7% |  +5.25 KiB |         0.1% | 68.4 KiB → 73.6 KiB |     1 | 68.4 KiB → 73.6 KiB | `load::Package/Locker.php`                      | `<unknown>` |
|    +4.3% | +5.242 KiB |         0.1% |   121 KiB → 126 KiB |     1 |   121 KiB → 126 KiB | `load::Util/Filesystem.php`                     | `<unknown>` |
|    +2.5% | +2.953 KiB |         0.1% |   119 KiB → 122 KiB |     1 |   119 KiB → 122 KiB | `load::Util/Platform.php`                       | `<unknown>` |
|    +1.9% | +1.421 KiB |         0.1% | 73.3 KiB → 74.7 KiB |     1 | 73.3 KiB → 74.7 KiB | `load::src/VersionParser.php`                   | `<unknown>` |
|    +2.8% | +1.296 KiB |        <0.1% | 45.6 KiB → 46.9 KiB |     1 | 45.6 KiB → 46.9 KiB | `load::polyfill-mbstring/bootstrap.php`         | `<unknown>` |
|    +2.3% | +1.296 KiB |         0.1% | 55.4 KiB → 56.7 KiB |     1 | 55.4 KiB → 56.7 KiB | `load::polyfill-mbstring/bootstrap80.php`       | `<unknown>` |
|    +0.5% | +1.109 KiB |         0.2% |   205 KiB → 206 KiB |     1 |   205 KiB → 206 KiB | `load::composer/autoload_classmap.php`          | `<unknown>` |
|    +0.4% |     +968 B |         0.3% |   269 KiB → 270 KiB |     1 |   269 KiB → 270 KiB | `load::Command/ShowCommand.php`                 | `<unknown>` |
|    +0.5% |     +832 B |         0.2% |   162 KiB → 163 KiB |     1 |   162 KiB → 163 KiB | `load::Util/RemoteFilesystem.php`               | `<unknown>` |
|    +1.0% |     +536 B |         0.1% | 54.6 KiB → 55.1 KiB |     1 | 54.6 KiB → 55.1 KiB | `load::src/Preg.php`                            | `<unknown>` |
|    +0.5% |     +424 B |         0.1% | 86.4 KiB → 86.9 KiB |     1 | 86.4 KiB → 86.9 KiB | `load::Installer/InstallationManager.php`       | `<unknown>` |
|    +0.3% |     +360 B |         0.1% |             128 KiB |     1 |             128 KiB | `load::Package/Package.php`                     | `<unknown>` |

##### Improvements

Functions with the largest decrease in memory growth within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self memory growth on the base or the current side.

|   Change |        Delta |              % |        Memory growth |         Calls |                Mean | Function                                | Location                                              |
| -------: | -----------: | -------------: | -------------------: | ------------: | ------------------: | --------------------------------------- | ----------------------------------------------------- |
|   -70.0% | -320.125 KiB |    0.5% → 0.1% |    457 KiB → 137 KiB |             1 |   457 KiB → 137 KiB | `load::Http/CurlDownloader.php`         | `<unknown>`                                           |
|   -57.9% |  -96.125 KiB |    0.2% → 0.1% |   166 KiB → 69.8 KiB |       52 → 20 | 3.19 KiB → 3.49 KiB | `formatAndWrap`                         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|   -52.5% |  -79.296 KiB |    0.2% → 0.1% |   151 KiB → 71.7 KiB |     837 → 844 |        185 B → 87 B | `key`                                   | `FilesystemIterator`                                  |
|    -5.1% |  -73.328 KiB |    1.5% → 1.4% |  1.42 MiB → 1.34 MiB | 1,460 → 1,376 |     1,017 B → 1 KiB | `preg_match_all`                        | `<unknown>`                                           |
|   -60.7% |      -64 KiB |   0.1% → <0.1% |   105 KiB → 41.4 KiB |             1 |  105 KiB → 41.4 KiB | `load::Command/CompletionTrait.php`     | `<unknown>`                                           |
|   -65.1% |      -64 KiB |   0.1% → <0.1% |  98.3 KiB → 34.3 KiB |             1 | 98.3 KiB → 34.3 KiB | `load::Command/ReinstallCommand.php`    | `<unknown>`                                           |
|   -83.9% |      -64 KiB |   0.1% → <0.1% |  76.3 KiB → 12.3 KiB |             1 | 76.3 KiB → 12.3 KiB | `load::Downloader/GzipDownloader.php`   | `<unknown>`                                           |
|   -92.4% |      -64 KiB |   0.1% → <0.1% |  69.3 KiB → 5.27 KiB |             1 | 69.3 KiB → 5.27 KiB | `load::Iterator/PathFilterIterator.php` | `<unknown>`                                           |
|   -84.5% |      -64 KiB |   0.1% → <0.1% |  75.7 KiB → 11.7 KiB |             1 | 75.7 KiB → 11.7 KiB | `load::Util/ErrorHandler.php`           | `<unknown>`                                           |
|   -81.8% |      -64 KiB |   0.1% → <0.1% |  78.2 KiB → 14.2 KiB |             1 | 78.2 KiB → 14.2 KiB | `load::Util/PackageSorter.php`          | `<unknown>`                                           |
|   -20.3% |  -53.125 KiB |    0.3% → 0.2% |    261 KiB → 208 KiB |           105 | 2.49 KiB → 1.98 KiB | `createInstanceFor`                     | `JsonSchema\Constraints\Factory`                      |
| -1530.9% |   -32.89 KiB | <0.1% → >-0.1% | 2.15 KiB → -30.7 KiB |       55 → 56 |       40 B → -562 B | `updateStatus`                          | `Symfony\Component\Process\Process`                   |
|   -53.3% |  -31.625 KiB |   0.1% → <0.1% |  59.3 KiB → 27.7 KiB |       52 → 20 | 1.14 KiB → 1.38 KiB | `write`                                 | `Symfony\Component\Console\Output\Output`             |
|   -91.9% |      -20 KiB |          <0.1% |  21.8 KiB → 1.77 KiB |             1 | 21.8 KiB → 1.77 KiB | `suggestInstalledPackage`               | `Composer\Command\HomeCommand`                        |
|    -1.9% |  -19.289 KiB |    1.1% → 1.0% |  1,003 KiB → 984 KiB |             1 | 1,003 KiB → 984 KiB | `validateJsonSchema`                    | `Composer\Json\JsonFile`                              |
|    -1.9% |  -19.289 KiB |    1.1% → 1.0% |  1,007 KiB → 988 KiB |             1 | 1,007 KiB → 988 KiB | `validateSchema`                        | `Composer\Json\JsonFile`                              |
|   -76.1% |  -18.289 KiB |         >-0.1% |  -24 KiB → -42.3 KiB |       55 → 56 |     -447 B → -774 B | `isRunning`                             | `Symfony\Component\Process\Process`                   |
|   -49.3% |  -16.867 KiB |          <0.1% |  34.2 KiB → 17.3 KiB |       54 → 22 |       648 B → 807 B | `handle`                                | `Composer\Util\ErrorHandler`                          |
|   -78.2% |      -13 KiB |          <0.1% |  16.6 KiB → 3.62 KiB |       52 → 20 |       327 B → 185 B | `doWrite`                               | `Symfony\Component\Console\Output\BufferedOutput`     |
|   -39.9% |  -11.875 KiB |          <0.1% |  29.7 KiB → 17.9 KiB |       52 → 20 |       586 B → 915 B | `format`                                | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### Ours

|   Change |       Delta |              % |        Memory growth |   Calls |                Mean | Function                  | Location                                              |
| -------: | ----------: | -------------: | -------------------: | ------: | ------------------: | ------------------------- | ----------------------------------------------------- |
|   -57.9% | -96.125 KiB |    0.2% → 0.1% |   166 KiB → 69.8 KiB | 52 → 20 | 3.19 KiB → 3.49 KiB | `formatAndWrap`           | `Symfony\Component\Console\Formatter\OutputFormatter` |
|   -20.3% | -53.125 KiB |    0.3% → 0.2% |    261 KiB → 208 KiB |     105 | 2.49 KiB → 1.98 KiB | `createInstanceFor`       | `JsonSchema\Constraints\Factory`                      |
| -1530.9% |  -32.89 KiB | <0.1% → >-0.1% | 2.15 KiB → -30.7 KiB | 55 → 56 |       40 B → -562 B | `updateStatus`            | `Symfony\Component\Process\Process`                   |
|   -53.3% | -31.625 KiB |   0.1% → <0.1% |  59.3 KiB → 27.7 KiB | 52 → 20 | 1.14 KiB → 1.38 KiB | `write`                   | `Symfony\Component\Console\Output\Output`             |
|   -91.9% |     -20 KiB |          <0.1% |  21.8 KiB → 1.77 KiB |       1 | 21.8 KiB → 1.77 KiB | `suggestInstalledPackage` | `Composer\Command\HomeCommand`                        |
|    -1.9% | -19.289 KiB |    1.1% → 1.0% |  1,003 KiB → 984 KiB |       1 | 1,003 KiB → 984 KiB | `validateJsonSchema`      | `Composer\Json\JsonFile`                              |
|    -1.9% | -19.289 KiB |    1.1% → 1.0% |  1,007 KiB → 988 KiB |       1 | 1,007 KiB → 988 KiB | `validateSchema`          | `Composer\Json\JsonFile`                              |
|   -76.1% | -18.289 KiB |         >-0.1% |  -24 KiB → -42.3 KiB | 55 → 56 |     -447 B → -774 B | `isRunning`               | `Symfony\Component\Process\Process`                   |
|   -49.3% | -16.867 KiB |          <0.1% |  34.2 KiB → 17.3 KiB | 54 → 22 |       648 B → 807 B | `handle`                  | `Composer\Util\ErrorHandler`                          |
|   -78.2% |     -13 KiB |          <0.1% |  16.6 KiB → 3.62 KiB | 52 → 20 |       327 B → 185 B | `doWrite`                 | `Symfony\Component\Console\Output\BufferedOutput`     |
|   -39.9% | -11.875 KiB |          <0.1% |  29.7 KiB → 17.9 KiB | 52 → 20 |       586 B → 915 B | `format`                  | `Symfony\Component\Console\Formatter\OutputFormatter` |
|   -16.6% | -10.468 KiB |           0.1% |    63 KiB → 52.5 KiB |       1 |   63 KiB → 52.5 KiB | `configure`               | `Composer\Command\InitCommand`                        |
|    -2.2% | -10.429 KiB |           0.5% |    474 KiB → 464 KiB |      34 | 13.9 KiB → 13.6 KiB | `__construct`             | `Symfony\Component\Console\Command\Command`           |
|    -0.4% | -10.367 KiB |    2.8% → 2.7% |  2.57 MiB → 2.56 MiB |       3 |   877 KiB → 873 KiB | `find`                    | `Symfony\Component\Console\Application`               |
|    -0.4% | -10.367 KiB |           2.7% |   2.51 MiB → 2.5 MiB |       1 |  2.51 MiB → 2.5 MiB | `getDefaultCommands`      | `Composer\Console\Application`                        |
|    -0.4% | -10.367 KiB |    2.8% → 2.7% |  2.56 MiB → 2.55 MiB |     148 |            17.7 KiB | `init`                    | `Symfony\Component\Console\Application`               |
|    -8.2% |  -9.171 KiB |           0.1% |    111 KiB → 102 KiB |       9 | 12.4 KiB → 11.4 KiB | `__construct`             | `JsonSchema\Constraints\BaseConstraint`               |
|    -0.9% |  -8.171 KiB |           0.9% |    862 KiB → 854 KiB |       1 |   862 KiB → 854 KiB | `check`                   | `JsonSchema\Validator`                                |
|    -0.9% |  -8.171 KiB |           0.9% |    862 KiB → 854 KiB |       1 |   862 KiB → 854 KiB | `validate`                | `JsonSchema\Validator`                                |
|    -2.3% |  -7.796 KiB |    0.4% → 0.3% |    343 KiB → 336 KiB |      45 | 7.63 KiB → 7.46 KiB | `check`                   | `JsonSchema\Constraints\UndefinedConstraint`          |

###### Standard library

|  Change |       Delta |            % |         Memory growth |         Calls |            Mean | Function                | Location             |
| ------: | ----------: | -----------: | --------------------: | ------------: | --------------: | ----------------------- | -------------------- |
|  -52.5% | -79.296 KiB |  0.2% → 0.1% |    151 KiB → 71.7 KiB |     837 → 844 |    185 B → 87 B | `key`                   | `FilesystemIterator` |
|   -5.1% | -73.328 KiB |  1.5% → 1.4% |   1.42 MiB → 1.34 MiB | 1,460 → 1,376 | 1,017 B → 1 KiB | `preg_match_all`        | `<unknown>`          |
| removed |  -2.437 KiB | <0.1% → 0.0% |        2.44 KiB → 0 B |         4 → 0 |     624 B → 0 B | `md5`                   | `<unknown>`          |
|  -10.4% |  -1.234 KiB |        <0.1% |   11.9 KiB → 10.6 KiB | 3,198 → 3,228 |  3.8 B → 3.38 B | `preg_replace_callback` | `<unknown>`          |
|   -1.1% |      -720 B |        -0.1% | -66.2 KiB → -66.9 KiB |     837 → 844 | -81 B → -81.2 B | `next`                  | `DirectoryIterator`  |
|  -22.7% |      -656 B |        <0.1% |   2.83 KiB → 2.19 KiB |            48 | 60.3 B → 46.7 B | `microtime`             | `<unknown>`          |
| removed |      -608 B | <0.1% → 0.0% |           608 B → 0 B |         1 → 0 |     608 B → 0 B | `uniqid`                | `<unknown>`          |
|  -20.1% |      -568 B |        <0.1% |    2.76 KiB → 2.2 KiB |     630 → 633 | 4.48 B → 3.56 B | `assert`                | `<unknown>`          |
|  -19.8% |      -552 B |        <0.1% |   2.73 KiB → 2.19 KiB |       26 → 24 |  107 B → 93.3 B | `trim`                  | `<unknown>`          |
|   -4.8% |      -432 B |       >-0.1% | -8.75 KiB → -9.17 KiB |       48 → 50 | -187 B → -188 B | `restore_error_handler` | `<unknown>`          |
|  -31.6% |      -200 B |        <0.1% |         632 B → 432 B |       43 → 48 |    14.7 B → 9 B | `stream_select`         | `<unknown>`          |
|   -0.1% |       -16 B |        <0.1% |              15.8 KiB |     864 → 869 | 18.8 B → 18.6 B | `is_string`             | `<unknown>`          |

###### Compiler

| Change |        Delta |            % |       Memory growth | Calls |                Mean | Function                                     | Location    |
| -----: | -----------: | -----------: | ------------------: | ----: | ------------------: | -------------------------------------------- | ----------- |
| -70.0% | -320.125 KiB |  0.5% → 0.1% |   457 KiB → 137 KiB |     1 |   457 KiB → 137 KiB | `load::Http/CurlDownloader.php`              | `<unknown>` |
| -60.7% |      -64 KiB | 0.1% → <0.1% |  105 KiB → 41.4 KiB |     1 |  105 KiB → 41.4 KiB | `load::Command/CompletionTrait.php`          | `<unknown>` |
| -65.1% |      -64 KiB | 0.1% → <0.1% | 98.3 KiB → 34.3 KiB |     1 | 98.3 KiB → 34.3 KiB | `load::Command/ReinstallCommand.php`         | `<unknown>` |
| -83.9% |      -64 KiB | 0.1% → <0.1% | 76.3 KiB → 12.3 KiB |     1 | 76.3 KiB → 12.3 KiB | `load::Downloader/GzipDownloader.php`        | `<unknown>` |
| -92.4% |      -64 KiB | 0.1% → <0.1% | 69.3 KiB → 5.27 KiB |     1 | 69.3 KiB → 5.27 KiB | `load::Iterator/PathFilterIterator.php`      | `<unknown>` |
| -84.5% |      -64 KiB | 0.1% → <0.1% | 75.7 KiB → 11.7 KiB |     1 | 75.7 KiB → 11.7 KiB | `load::Util/ErrorHandler.php`                | `<unknown>` |
| -81.8% |      -64 KiB | 0.1% → <0.1% | 78.2 KiB → 14.2 KiB |     1 | 78.2 KiB → 14.2 KiB | `load::Util/PackageSorter.php`               | `<unknown>` |
| -23.2% |   -6.867 KiB |        <0.1% | 29.6 KiB → 22.7 KiB |     1 | 29.6 KiB → 22.7 KiB | `load::Constraints/Constraint.php`           | `<unknown>` |
| -12.0% |   -4.632 KiB |        <0.1% | 38.5 KiB → 33.9 KiB |     1 | 38.5 KiB → 33.9 KiB | `load::Constraints/ObjectConstraint.php`     | `<unknown>` |
|  -2.8% |   -4.148 KiB |  0.2% → 0.1% |   147 KiB → 143 KiB |     1 |   147 KiB → 143 KiB | `load::Console/Application.php`              | `<unknown>` |
|  -9.6% |   -1.945 KiB |        <0.1% | 20.2 KiB → 18.3 KiB |     1 | 20.2 KiB → 18.3 KiB | `load::Constraints/BaseConstraint.php`       | `<unknown>` |
|  -5.6% |   -1.117 KiB |        <0.1% | 19.9 KiB → 18.8 KiB |     1 | 19.9 KiB → 18.8 KiB | `load::Constraints/Factory.php`              | `<unknown>` |
|  -0.8% |       -832 B |         0.1% |   105 KiB → 104 KiB |     1 |   105 KiB → 104 KiB | `load::Command/InitCommand.php`              | `<unknown>` |
|  -4.1% |       -712 B |        <0.1% | 16.9 KiB → 16.2 KiB |     1 | 16.9 KiB → 16.2 KiB | `load::Constraints/SchemaConstraint.php`     | `<unknown>` |
|  -0.6% |       -696 B |         0.1% |             119 KiB |     1 |             119 KiB | `load::EventDispatcher/EventDispatcher.php`  | `<unknown>` |
|  -0.7% |       -648 B |         0.1% | 96.3 KiB → 95.7 KiB |     1 | 96.3 KiB → 95.7 KiB | `load::Composer/Config.php`                  | `<unknown>` |
|  -2.9% |       -648 B |        <0.1% |   21.6 KiB → 21 KiB |     1 |   21.6 KiB → 21 KiB | `load::Constraints/CollectionConstraint.php` | `<unknown>` |
| -14.2% |       -648 B |        <0.1% | 4.46 KiB → 3.83 KiB |     1 | 4.46 KiB → 3.83 KiB | `load::Constraints/ConstraintInterface.php`  | `<unknown>` |
|  -7.0% |       -648 B |        <0.1% |    9 KiB → 8.37 KiB |     1 |    9 KiB → 8.37 KiB | `load::Constraints/EnumConstraint.php`       | `<unknown>` |
|  -1.4% |       -648 B |        <0.1% | 45.4 KiB → 44.8 KiB |     1 | 45.4 KiB → 44.8 KiB | `load::Constraints/FormatConstraint.php`     | `<unknown>` |

##### Callers

Callers with the largest change in contribution to each function's total memory growth. Inlining can make caller attribution imprecise.

###### `match` (`Composer\Pcre\Preg`)

| Change |        Delta |     % |       Memory growth |             Calls | Caller              | Location             |
| -----: | -----------: | ----: | ------------------: | ----------------: | ------------------- | -------------------- |
|  +1.8% | +404.445 KiB | 99.1% | 22.3 MiB → 22.6 MiB | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  +1.2% |    +2.39 KiB |  0.9% |   207 KiB → 210 KiB |     4,135 → 4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |        Delta |      % |       Memory growth |             Calls | Caller  | Location             |
| -----: | -----------: | -----: | ------------------: | ----------------: | ------- | -------------------- |
|  +1.8% | +406.835 KiB | 100.0% | 22.5 MiB → 22.8 MiB | 114,742 → 116,846 | `match` | `Composer\Pcre\Preg` |

###### `preg_match` (`<unknown>`)

| Change |        Delta |     % |       Memory growth |             Calls | Caller      | Location             |
| -----: | -----------: | ----: | ------------------: | ----------------: | ----------- | -------------------- |
|  +1.8% | +406.835 KiB | 99.9% | 22.5 MiB → 22.8 MiB | 114,742 → 116,846 | `pregMatch` | `Composer\Pcre\Preg` |

###### `__construct` (`Composer\Util\Http\CurlDownloader`)

|  Change |    Delta |      % |      Memory growth | Calls | Caller        | Location                       |
| ------: | -------: | -----: | -----------------: | ----: | ------------- | ------------------------------ |
| +644.4% | +320 KiB | 100.0% | 49.7 KiB → 370 KiB |     1 | `__construct` | `Composer\Util\HttpDownloader` |

###### `load::Util/AuthHelper.php` (`<unknown>`)

|  Change |    Delta |      % |      Memory growth | Calls | Caller                                                                | Location                            |
| ------: | -------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +565.2% | +320 KiB | 100.0% | 56.6 KiB → 377 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `getChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |       Delta |             % |       Memory growth |     Calls | Caller | Location         |
| -----: | ----------: | ------------: | ------------------: | --------: | ------ | ---------------- |
|  +7.0% | +88.664 KiB | 97.9% → 98.1% | 1.24 MiB → 1.32 MiB | 146 → 147 | `next` | `FilterIterator` |

###### `__construct` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

|  Change |       Delta |             % |       Memory growth |     Calls | Caller        | Location                                                           |
| ------: | ----------: | ------------: | ------------------: | --------: | ------------- | ------------------------------------------------------------------ |
| +472.8% | +80.109 KiB | 77.4% → 95.2% | 16.9 KiB → 97.1 KiB | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |     Delta |      % |       Memory growth |             Calls | Caller                | Location             |
| -----: | --------: | -----: | ------------------: | ----------------: | --------------------- | -------------------- |
|  +1.8% | +67.5 KiB | 100.0% | 3.73 MiB → 3.79 MiB | 110,607 → 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `getPackages` (`Composer\Repository\ArrayRepository`)

|   Change |   Delta |             % |       Memory growth | Calls | Caller           | Location                        |
| -------: | ------: | ------------: | ------------------: | ----: | ---------------- | ------------------------------- |
| +2544.1% | +64 KiB | 67.9% → 98.2% | 2.52 KiB → 66.5 KiB |     1 | `loadRepository` | `Composer\Plugin\PluginManager` |

###### `load::Command/BaseDependencyCommand.php` (`<unknown>`)

|  Change |   Delta |      % |    Memory growth | Calls | Caller                                                                | Location                            |
| ------: | ------: | -----: | ---------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +120.7% | +64 KiB | 100.0% | 53 KiB → 117 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/RarDownloader.php` (`<unknown>`)

|  Change |   Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| ------: | ------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +439.2% | +64 KiB | 100.0% | 14.6 KiB → 78.6 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Helper/HelperInterface.php` (`<unknown>`)

|   Change |   Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -------: | ------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +2333.9% | +64 KiB | 100.0% | 2.74 KiB → 66.7 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Iterator/MultiplePcreFilterIterator.php` (`<unknown>`)

|  Change |   Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| ------: | ------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +561.1% | +64 KiB | 100.0% | 11.4 KiB → 75.4 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::TypeCheck/LooseTypeCheck.php` (`<unknown>`)

|  Change |   Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| ------: | ------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +634.5% | +64 KiB | 100.0% | 10.1 KiB → 74.1 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |       Delta |     % |       Memory growth |     Calls | Caller   | Location         |
| -----: | ----------: | ----: | ------------------: | --------: | -------- | ---------------- |
|  +0.9% | +49.875 KiB | 81.7% | 5.53 MiB → 5.58 MiB | 685 → 691 | `next`   | `FilterIterator` |
|  +0.7% |  +8.312 KiB | 18.3% | 1.24 MiB → 1.25 MiB | 152 → 153 | `rewind` | `FilterIterator` |

###### `validateTypes` (`JsonSchema\Constraints\UndefinedConstraint`)

| Change |       Delta |      % |     Memory growth | Calls | Caller  | Location                                     |
| -----: | ----------: | -----: | ----------------: | ----: | ------- | -------------------------------------------- |
| +25.1% | +56.835 KiB | 100.0% | 227 KiB → 284 KiB |    45 | `check` | `JsonSchema\Constraints\UndefinedConstraint` |

###### `next` (`FilterIterator`)

| Change |       Delta |      % |       Memory growth |         Calls | Caller      | Location                                       |
| -----: | ----------: | -----: | ------------------: | ------------: | ----------- | ---------------------------------------------- |
|  +0.9% | +49.804 KiB |  99.9% | 5.28 MiB → 5.33 MiB | 2,179 → 2,198 | `next`      | `FilterIterator`                               |
|  +0.9% | +49.804 KiB | 100.0% | 5.29 MiB → 5.34 MiB |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `getTypeCheck` (`JsonSchema\Constraints\Constraint`)

|   Change |   Delta |             % |       Memory growth | Calls | Caller          | Location                                     |
| -------: | ------: | ------------: | ------------------: | ----: | --------------- | -------------------------------------------- |
| +2160.3% | +40 KiB | 15.3% → 80.3% | 1.85 KiB → 41.9 KiB |    45 | `validateTypes` | `JsonSchema\Constraints\UndefinedConstraint` |

###### `php_strip_whitespace` (`<unknown>`)

| Change |       Delta |      % |       Memory growth |     Calls | Caller        | Location                                   |
| -----: | ----------: | -----: | ------------------: | --------: | ------------- | ------------------------------------------ |
|  +1.1% | +30.875 KiB | 100.0% | 2.86 MiB → 2.89 MiB | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |       Delta |      % |       Memory growth |     Calls | Caller      | Location                                       |
| -----: | ----------: | -----: | ------------------: | --------: | ----------- | ---------------------------------------------- |
|  +1.3% | +28.125 KiB | 100.0% | 2.19 MiB → 2.22 MiB | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `__construct` (`Composer\Console\Input\InputArgument`)

|   Change |   Delta |            % |    Memory growth | Calls | Caller      | Location                       |
| -------: | ------: | -----------: | ---------------: | ----: | ----------- | ------------------------------ |
| +3413.3% | +20 KiB | 5.0% → 64.7% | 600 B → 20.6 KiB |     1 | `configure` | `Composer\Command\HomeCommand` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change |      Delta |      % |       Memory growth | Calls | Caller           | Location           |
| -----: | ---------: | -----: | ------------------: | ----: | ---------------- | ------------------ |
|  +1.4% | +17.39 KiB | 100.0% | 1.19 MiB → 1.21 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `normalizePath` (`Composer\Util\Filesystem`)

| Change |      Delta |     % |     Memory growth |         Calls | Caller             | Location                              |
| -----: | ---------: | ----: | ----------------: | ------------: | ------------------ | ------------------------------------- |
|  +1.1% | +9.468 KiB | 54.5% | 877 KiB → 886 KiB | 1,235 → 1,247 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator` |
|  +1.0% | +7.492 KiB | 44.7% | 719 KiB → 726 KiB | 1,234 → 1,246 | `findShortestPath` | `Composer\Util\Filesystem`            |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |       Delta |      % |     Memory growth |     Calls | Caller        | Location                                   |
| -----: | ----------: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
|  +1.7% | +15.234 KiB | 100.0% | 872 KiB → 887 KiB | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `getStaticFile` (`Composer\Autoload\AutoloadGenerator`)

| Change |       Delta |      % |     Memory growth | Calls | Caller | Location                              |
| -----: | ----------: | -----: | ----------------: | ----: | ------ | ------------------------------------- |
|  +3.2% | +13.796 KiB | 100.0% | 435 KiB → 449 KiB |     1 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `matchAll` (`Composer\Pcre\Preg`)

| Change |      Delta |     % |         Memory growth |     Calls | Caller                 | Location                                   |
| -----: | ---------: | ----: | --------------------: | --------: | ---------------------- | ------------------------------------------ |
|  +0.9% | +9.539 KiB | 77.0% | 1,011 KiB → 1,020 KiB | 654 → 660 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser` |
|  +1.0% | +2.882 KiB | 23.0% |     301 KiB → 304 KiB | 654 → 660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                       |

###### `createObject` (`Composer\Package\Loader\ArrayLoader`)

| Change |       Delta |      % |     Memory growth | Calls | Caller | Location                              |
| -----: | ----------: | -----: | ----------------: | ----: | ------ | ------------------------------------- |
|  +5.7% | +10.914 KiB | 100.0% | 191 KiB → 202 KiB |     1 | `load` | `Composer\Package\Loader\ArrayLoader` |

###### `load` (`Composer\Package\Loader\ArrayLoader`)

| Change |       Delta |      % |     Memory growth | Calls | Caller | Location                                    |
| -----: | ----------: | -----: | ----------------: | ----: | ------ | ------------------------------------------- |
|  +5.5% | +10.914 KiB | 100.0% | 198 KiB → 209 KiB |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `getChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |      Delta |      % |       Memory growth |     Calls | Caller        | Location                                                           |
| -----: | ---------: | -----: | ------------------: | --------: | ------------- | ------------------------------------------------------------------ |
|  +0.7% | +8.304 KiB | 100.0% | 1.21 MiB → 1.22 MiB | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `explode` (`<unknown>`)

| Change |       Delta |     % |       Memory growth |         Calls | Caller          | Location                                       |
| -----: | ----------: | ----: | ------------------: | ------------: | --------------- | ---------------------------------------------- |
|  +1.1% | +10.992 KiB | 72.5% | 1.01 MiB → 1.02 MiB | 2,485 → 2,509 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  +1.0% |   +3.32 KiB | 23.0% |   328 KiB → 331 KiB |     654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `rewind` (`FilterIterator`)

| Change |      Delta |     % |      Memory growth |     Calls | Caller | Location         |
| -----: | ---------: | ----: | -----------------: | --------: | ------ | ---------------- |
|  +0.7% | +8.359 KiB | 91.8% | 1.19 MiB → 1.2 MiB | 146 → 147 | `next` | `FilterIterator` |

###### `substr` (`<unknown>`)

| Change |       Delta |             % |       Memory growth |           Calls | Caller             | Location                                              |
| -----: | ----------: | ------------: | ------------------: | --------------: | ------------------ | ----------------------------------------------------- |
|  +1.5% |  +15.71 KiB | 73.4% → 74.1% |    1 MiB → 1.02 MiB | 25,610 → 26,003 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner`           |
| -73.3% | -10.687 KiB |   1.0% → 0.3% |  14.6 KiB → 3.9 KiB |        156 → 60 | `formatAndWrap`    | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  +1.1% |  +1.671 KiB | 10.9% → 11.0% |   153 KiB → 155 KiB |   1,868 → 1,886 | `normalizePath`    | `Composer\Util\Filesystem`                            |
|  +1.1% |      +960 B |          6.3% | 87.7 KiB → 88.6 KiB |   1,234 → 1,246 | `findShortestPath` | `Composer\Util\Filesystem`                            |
|  +1.1% |      +736 B |          4.9% | 68.1 KiB → 68.8 KiB |       654 → 660 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator`        |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |      Delta |      % |       Memory growth |     Calls | Caller        | Location                                                       |
| -----: | ---------: | -----: | ------------------: | --------: | ------------- | -------------------------------------------------------------- |
|  +0.7% | +8.304 KiB | 100.0% | 1.21 MiB → 1.22 MiB | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `ltrim` (`<unknown>`)

| Change |  Delta |     % |       Memory growth | Calls | Caller          | Location                              |
| -----: | -----: | ----: | ------------------: | ----: | --------------- | ------------------------------------- |
|  +4.7% | +4 KiB | 98.5% | 84.6 KiB → 88.6 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `preg_replace` (`<unknown>`)

| Change |  Delta |             % |       Memory growth | Calls | Caller    | Location             |
| -----: | -----: | ------------: | ------------------: | ----: | --------- | -------------------- |
|  +4.7% | +4 KiB | 96.8% → 97.0% | 84.7 KiB → 88.7 KiB |     4 | `replace` | `Composer\Pcre\Preg` |

###### `strtr` (`<unknown>`)

| Change |  Delta |             % |       Memory growth | Calls | Caller          | Location                              |
| -----: | -----: | ------------: | ------------------: | ----: | --------------- | ------------------------------------- |
|  +5.0% | +4 KiB | 77.3% → 78.2% | 80.6 KiB → 84.6 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `dirname` (`<unknown>`)

| Change |      Delta |     % |     Memory growth |         Calls | Caller             | Location                   |
| -----: | ---------: | ----: | ----------------: | ------------: | ------------------ | -------------------------- |
|  +1.2% | +3.953 KiB | 98.8% | 324 KiB → 328 KiB | 4,709 → 4,763 | `findShortestPath` | `Composer\Util\Filesystem` |

###### `implode` (`<unknown>`)

| Change |  Delta |             % |       Memory growth |         Calls | Caller          | Location                                       |
| -----: | -----: | ------------: | ------------------: | ------------: | --------------- | ---------------------------------------------- |
|  +1.1% | +2 KiB | 70.3% → 70.4% |   179 KiB → 181 KiB | 2,485 → 2,509 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  +1.1% | +704 B |         25.6% | 65.1 KiB → 65.8 KiB |     654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `var_export` (`<unknown>`)

| Change |  Delta |             % |       Memory growth |     Calls | Caller        | Location                              |
| -----: | -----: | ------------: | ------------------: | --------: | ------------- | ------------------------------------- |
|  +1.1% | +704 B | 32.2% → 32.3% | 60.5 KiB → 61.2 KiB | 618 → 624 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |
|  +1.1% | +576 B | 26.7% → 26.8% | 50.2 KiB → 50.8 KiB | 618 → 624 | `dump`        | `Composer\Autoload\AutoloadGenerator` |

###### `bin2hex` (`<unknown>`)

| Change |  Delta |            % | Memory growth | Calls | Caller                                            | Location                              |
| -----: | -----: | -----------: | ------------: | ----: | ------------------------------------------------- | ------------------------------------- |
|    new | +648 B | 0.0% → 51.3% |   0 B → 648 B | 0 → 1 | `{closure:Composer\Console\Application::doRun()}` | `Composer\Console\Application:349`    |
|    new | +616 B | 0.0% → 48.7% |   0 B → 616 B | 0 → 1 | `dump`                                            | `Composer\Autoload\AutoloadGenerator` |

###### `random_bytes` (`<unknown>`)

| Change |  Delta |            % | Memory growth | Calls | Caller                                            | Location                              |
| -----: | -----: | -----------: | ------------: | ----: | ------------------------------------------------- | ------------------------------------- |
|    new | +632 B | 0.0% → 50.6% |   0 B → 632 B | 0 → 1 | `{closure:Composer\Console\Application::doRun()}` | `Composer\Console\Application:349`    |
|    new | +616 B | 0.0% → 49.4% |   0 B → 616 B | 0 → 1 | `dump`                                            | `Composer\Autoload\AutoloadGenerator` |

###### `hash` (`<unknown>`)

| Change |  Delta |            % | Memory growth | Calls | Caller           | Location                  |
| -----: | -----: | -----------: | ------------: | ----: | ---------------- | ------------------------- |
|    new | +616 B | 0.0% → 50.0% |   0 B → 616 B | 0 → 1 | `__construct`    | `Composer\Package\Locker` |
|    new | +616 B | 0.0% → 50.0% |   0 B → 616 B | 0 → 1 | `getContentHash` | `Composer\Package\Locker` |

###### `proc_get_status` (`<unknown>`)

| Change |    Delta |      % |       Memory growth |   Calls | Caller         | Location                            |
| -----: | -------: | -----: | ------------------: | ------: | -------------- | ----------------------------------- |
|  +3.2% | +1,000 B | 100.0% | 30.8 KiB → 31.8 KiB | 31 → 32 | `updateStatus` | `Symfony\Component\Process\Process` |

###### `json_decode` (`<unknown>`)

| Change |  Delta |     % |     Memory growth | Calls | Caller       | Location                      |
| -----: | -----: | ----: | ----------------: | ----: | ------------ | ----------------------------- |
|  +0.3% | +816 B | 96.9% | 235 KiB → 236 KiB |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever` |

###### `getFilename` (`DirectoryIterator`)

| Change |  Delta |     % |       Memory growth |     Calls | Caller    | Location                                                           |
| -----: | -----: | ----: | ------------------: | --------: | --------- | ------------------------------------------------------------------ |
|  +1.0% | +400 B | 50.0% | 37.4 KiB → 37.8 KiB | 837 → 844 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  +1.0% | +400 B | 50.0% | 37.4 KiB → 37.8 KiB | 837 → 844 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `realpath` (`<unknown>`)

| Change |  Delta |             % |       Memory growth |     Calls | Caller      | Location                                       |
| -----: | -----: | ------------: | ------------------: | --------: | ----------- | ---------------------------------------------- |
|  +1.1% | +704 B | 93.8% → 93.9% | 64.1 KiB → 64.8 KiB | 657 → 663 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `load::Repository/PlatformRepository.php` (`<unknown>`)

| Change |      Delta |      % |     Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +6.1% | +8.187 KiB | 100.0% | 133 KiB → 142 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/PathDownloader.php` (`<unknown>`)

| Change |      Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +11.5% | +5.664 KiB | 100.0% | 49.3 KiB → 54.9 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Package/Locker.php` (`<unknown>`)

| Change |     Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | --------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +7.7% | +5.25 KiB | 100.0% | 68.4 KiB → 73.6 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Filesystem.php` (`<unknown>`)

| Change |      Delta |      % |     Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +4.3% | +5.242 KiB | 100.0% | 121 KiB → 126 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Platform.php` (`<unknown>`)

| Change |      Delta |      % |     Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +2.5% | +2.953 KiB | 100.0% | 119 KiB → 122 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/VersionParser.php` (`<unknown>`)

| Change |      Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +1.9% | +1.421 KiB | 100.0% | 73.3 KiB → 74.7 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::polyfill-mbstring/bootstrap.php` (`<unknown>`)

| Change |      Delta |      % |       Memory growth | Calls | Caller                                                                | Location                                          |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ------------------------------------------------- |
|  +2.8% | +1.296 KiB | 100.0% | 45.6 KiB → 46.9 KiB |     1 | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `ComposerAutoloaderInitComposerPhar1724333316:35` |

###### `load::polyfill-mbstring/bootstrap80.php` (`<unknown>`)

| Change |      Delta |      % |       Memory growth | Calls | Caller                                                                | Location                                          |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ------------------------------------------------- |
|  +2.3% | +1.296 KiB | 100.0% | 55.4 KiB → 56.7 KiB |     1 | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `ComposerAutoloaderInitComposerPhar1724333316:35` |

###### `load::composer/autoload_classmap.php` (`<unknown>`)

| Change |      Delta |      % |     Memory growth | Calls | Caller          | Location                              |
| -----: | ---------: | -----: | ----------------: | ----: | --------------- | ------------------------------------- |
|  +0.5% | +1.109 KiB | 100.0% | 205 KiB → 206 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `load::Command/ShowCommand.php` (`<unknown>`)

| Change |  Delta |      % |     Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +0.4% | +968 B | 100.0% | 269 KiB → 270 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/RemoteFilesystem.php` (`<unknown>`)

| Change |  Delta |      % |     Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +0.5% | +832 B | 100.0% | 162 KiB → 163 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/Preg.php` (`<unknown>`)

| Change |  Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +1.0% | +536 B | 100.0% | 54.6 KiB → 55.1 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Installer/InstallationManager.php` (`<unknown>`)

| Change |  Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +0.5% | +424 B | 100.0% | 86.4 KiB → 86.9 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Package/Package.php` (`<unknown>`)

| Change |  Delta |      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +0.3% | +360 B | 100.0% |       128 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Http/CurlDownloader.php` (`<unknown>`)

| Change |        Delta |      % |     Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------: | -----: | ----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -70.0% | -320.125 KiB | 100.0% | 457 KiB → 137 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `formatAndWrap` (`Symfony\Component\Console\Formatter\OutputFormatter`)

| Change |       Delta |      % |      Memory growth |   Calls | Caller   | Location                                              |
| -----: | ----------: | -----: | -----------------: | ------: | -------- | ----------------------------------------------------- |
| -57.9% | -96.125 KiB | 100.0% | 166 KiB → 69.8 KiB | 52 → 20 | `format` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `key` (`FilesystemIterator`)

| Change |      Delta |             % |      Memory growth |     Calls | Caller   | Location         |
| -----: | ---------: | ------------: | -----------------: | --------: | -------- | ---------------- |
| -58.0% | -79.39 KiB | 90.7% → 80.3% | 137 KiB → 57.5 KiB | 685 → 691 | `next`   | `FilterIterator` |
|  +0.7% |      +96 B |  9.3% → 19.7% |  14 KiB → 14.1 KiB | 152 → 153 | `rewind` | `FilterIterator` |

###### `preg_match_all` (`<unknown>`)

| Change |       Delta |             % |       Memory growth |         Calls | Caller                  | Location                                              |
| -----: | ----------: | ------------: | ------------------: | ------------: | ----------------------- | ----------------------------------------------------- |
| -61.2% |  -82.25 KiB |   9.3% → 3.8% |  134 KiB → 52.2 KiB |       52 → 20 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  +0.9% | +12.421 KiB | 90.3% → 96.0% | 1.28 MiB → 1.29 MiB | 1,308 → 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
| -57.8% |    -3.5 KiB |   0.4% → 0.2% | 6.05 KiB → 2.55 KiB |      100 → 36 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `load::Command/CompletionTrait.php` (`<unknown>`)

| Change |   Delta |      % |      Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -60.7% | -64 KiB | 100.0% | 105 KiB → 41.4 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/ReinstallCommand.php` (`<unknown>`)

| Change |   Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -65.1% | -64 KiB | 100.0% | 98.3 KiB → 34.3 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/GzipDownloader.php` (`<unknown>`)

| Change |   Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -83.9% | -64 KiB | 100.0% | 76.3 KiB → 12.3 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Iterator/PathFilterIterator.php` (`<unknown>`)

| Change |   Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -92.4% | -64 KiB | 100.0% | 69.3 KiB → 5.27 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/ErrorHandler.php` (`<unknown>`)

| Change |   Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -84.5% | -64 KiB | 100.0% | 75.7 KiB → 11.7 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/PackageSorter.php` (`<unknown>`)

| Change |   Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -81.8% | -64 KiB | 100.0% | 78.2 KiB → 14.2 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `createInstanceFor` (`JsonSchema\Constraints\Factory`)

| Change |      Delta |             % |       Memory growth | Calls | Caller               | Location                                  |
| -----: | ---------: | ------------: | ------------------: | ----: | -------------------- | ----------------------------------------- |
| -96.4% |    -40 KiB |  15.9% → 0.7% | 41.5 KiB → 1.48 KiB |     2 | `validateProperties` | `JsonSchema\Constraints\ObjectConstraint` |
| -12.6% | -4.632 KiB | 14.1% → 15.4% | 36.7 KiB → 32.1 KiB |    42 | `checkObject`        | `JsonSchema\Constraints\Constraint`       |
|  -7.4% | -4.632 KiB | 23.8% → 27.7% | 62.3 KiB → 57.7 KiB |    45 | `checkUndefined`     | `JsonSchema\Constraints\Constraint`       |
|  -4.4% |     -712 B |   6.1% → 7.3% | 15.9 KiB → 15.2 KiB |     1 | `validate`           | `JsonSchema\Validator`                    |
|  -3.4% |     -648 B |   7.1% → 8.6% | 18.5 KiB → 17.9 KiB |     1 | `checkArray`         | `JsonSchema\Constraints\Constraint`       |

###### `updateStatus` (`Symfony\Component\Process\Process`)

| Change |       Delta |                  % |         Memory growth |   Calls | Caller      | Location                            |
| -----: | ----------: | -----------------: | --------------------: | ------: | ----------- | ----------------------------------- |
| -69.3% | -18.289 KiB | -1228.0% → -145.3% | -26.4 KiB → -44.7 KiB | 15 → 16 | `isRunning` | `Symfony\Component\Process\Process` |
| -96.1% | -14.601 KiB |      706.9% → 1.9% |      15.2 KiB → 600 B |       8 | `wait`      | `Symfony\Component\Process\Process` |

###### `write` (`Symfony\Component\Console\Output\Output`)

| Change |       Delta |      % |       Memory growth |   Calls | Caller    | Location                |
| -----: | ----------: | -----: | ------------------: | ------: | --------- | ----------------------- |
| -53.3% | -31.625 KiB | 100.0% | 59.3 KiB → 27.7 KiB | 52 → 20 | `doWrite` | `Composer\IO\ConsoleIO` |

###### `suggestInstalledPackage` (`Composer\Command\HomeCommand`)

| Change |   Delta |      % |       Memory growth | Calls | Caller      | Location                       |
| -----: | ------: | -----: | ------------------: | ----: | ----------- | ------------------------------ |
| -91.9% | -20 KiB | 100.0% | 21.8 KiB → 1.77 KiB |     1 | `configure` | `Composer\Command\HomeCommand` |

###### `validateJsonSchema` (`Composer\Json\JsonFile`)

| Change |       Delta |      % |       Memory growth | Calls | Caller           | Location                 |
| -----: | ----------: | -----: | ------------------: | ----: | ---------------- | ------------------------ |
|  -1.9% | -19.289 KiB | 100.0% | 1,003 KiB → 984 KiB |     1 | `validateSchema` | `Composer\Json\JsonFile` |

###### `validateSchema` (`Composer\Json\JsonFile`)

| Change |       Delta |      % |       Memory growth | Calls | Caller           | Location           |
| -----: | ----------: | -----: | ------------------: | ----: | ---------------- | ------------------ |
|  -1.9% | -19.289 KiB | 100.0% | 1,007 KiB → 988 KiB |     1 | `createComposer` | `Composer\Factory` |

###### `isRunning` (`Symfony\Component\Process\Process`)

| Change |       Delta |                 % |       Memory growth |   Calls | Caller | Location                            |
| -----: | ----------: | ----------------: | ------------------: | ------: | ------ | ----------------------------------- |
| -71.0% | -18.289 KiB | -107.2% → -104.1% | -25.8 KiB → -44 KiB | 23 → 24 | `wait` | `Symfony\Component\Process\Process` |

###### `handle` (`Composer\Util\ErrorHandler`)

|  Change |      Delta |             % |       Memory growth | Calls | Caller                                   | Location                 |
| ------: | ---------: | ------------: | ------------------: | ----: | ---------------------------------------- | ------------------------ |
| removed | -6.804 KiB |  19.9% → 0.0% |       6.8 KiB → 0 B | 9 → 0 | `load::Constraints/Constraint.php`       | `<unknown>`              |
| removed |  -4.57 KiB |  13.4% → 0.0% |      4.57 KiB → 0 B | 5 → 0 | `load::Constraints/ObjectConstraint.php` | `<unknown>`              |
|  +21.7% | +2.562 KiB | 34.6% → 83.1% | 11.8 KiB → 14.4 KiB |    15 | `suppress`                               | `Composer\Util\Silencer` |
| removed | -1.882 KiB |   5.5% → 0.0% |      1.88 KiB → 0 B | 3 → 0 | `load::Constraints/BaseConstraint.php`   | `<unknown>`              |
| removed | -1.054 KiB |   3.1% → 0.0% |      1.05 KiB → 0 B | 2 → 0 | `load::Constraints/Factory.php`          | `<unknown>`              |

###### `doWrite` (`Symfony\Component\Console\Output\BufferedOutput`)

| Change |   Delta |      % |       Memory growth |   Calls | Caller  | Location                                  |
| -----: | ------: | -----: | ------------------: | ------: | ------- | ----------------------------------------- |
| -78.2% | -13 KiB | 100.0% | 16.6 KiB → 3.62 KiB | 52 → 20 | `write` | `Symfony\Component\Console\Output\Output` |

###### `format` (`Symfony\Component\Console\Formatter\OutputFormatter`)

| Change |       Delta |      % |       Memory growth |   Calls | Caller  | Location                                  |
| -----: | ----------: | -----: | ------------------: | ------: | ------- | ----------------------------------------- |
| -39.9% | -11.875 KiB | 100.0% | 29.7 KiB → 17.9 KiB | 52 → 20 | `write` | `Symfony\Component\Console\Output\Output` |

###### `configure` (`Composer\Command\InitCommand`)

| Change |       Delta |      % |     Memory growth | Calls | Caller        | Location                                    |
| -----: | ----------: | -----: | ----------------: | ----: | ------------- | ------------------------------------------- |
| -16.6% | -10.468 KiB | 100.0% | 63 KiB → 52.5 KiB |     1 | `__construct` | `Symfony\Component\Console\Command\Command` |

###### `__construct` (`Symfony\Component\Console\Command\Command`)

| Change |       Delta |             % |     Memory growth | Calls | Caller               | Location                       |
| -----: | ----------: | ------------: | ----------------: | ----: | -------------------- | ------------------------------ |
|  -2.7% | -10.429 KiB | 80.8% → 80.4% | 383 KiB → 373 KiB |    30 | `getDefaultCommands` | `Composer\Console\Application` |

###### `find` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |       Memory growth | Calls | Caller  | Location                       |
| -----: | ----------: | -----: | ------------------: | ----: | ------- | ------------------------------ |
|  -0.4% | -10.367 KiB | 100.0% | 2.57 MiB → 2.56 MiB |     2 | `doRun` | `Composer\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change |       Delta |      % |      Memory growth | Calls | Caller | Location                                |
| -----: | ----------: | -----: | -----------------: | ----: | ------ | --------------------------------------- |
|  -0.4% | -10.367 KiB | 100.0% | 2.51 MiB → 2.5 MiB |     1 | `init` | `Symfony\Component\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |       Memory growth | Calls | Caller | Location                                |
| -----: | ----------: | -----: | ------------------: | ----: | ------ | --------------------------------------- |
|  -0.4% | -10.367 KiB | 100.0% | 2.56 MiB → 2.55 MiB |     3 | `find` | `Symfony\Component\Console\Application` |

###### `__construct` (`JsonSchema\Constraints\BaseConstraint`)

| Change |      Delta |             % |     Memory growth | Calls | Caller               | Location                 |
| -----: | ---------: | ------------: | ----------------: | ----: | -------------------- | ------------------------ |
|  -8.3% | -9.171 KiB | 99.5% → 99.4% | 111 KiB → 102 KiB |     1 | `validateJsonSchema` | `Composer\Json\JsonFile` |

###### `check` (`JsonSchema\Validator`)

| Change |      Delta |      % |     Memory growth | Calls | Caller               | Location                 |
| -----: | ---------: | -----: | ----------------: | ----: | -------------------- | ------------------------ |
|  -0.9% | -8.171 KiB | 100.0% | 862 KiB → 854 KiB |     1 | `validateJsonSchema` | `Composer\Json\JsonFile` |

###### `validate` (`JsonSchema\Validator`)

| Change |      Delta |      % |     Memory growth | Calls | Caller  | Location               |
| -----: | ---------: | -----: | ----------------: | ----: | ------- | ---------------------- |
|  -0.9% | -8.171 KiB | 100.0% | 862 KiB → 854 KiB |     1 | `check` | `JsonSchema\Validator` |

###### `check` (`JsonSchema\Constraints\UndefinedConstraint`)

| Change |      Delta |      % |     Memory growth | Calls | Caller           | Location                            |
| -----: | ---------: | -----: | ----------------: | ----: | ---------------- | ----------------------------------- |
|  -2.3% | -7.796 KiB | 100.0% | 343 KiB → 336 KiB |    45 | `checkUndefined` | `JsonSchema\Constraints\Constraint` |

###### `md5` (`<unknown>`)

|  Change |  Delta |            % | Memory growth | Calls | Caller                                            | Location                              |
| ------: | -----: | -----------: | ------------: | ----: | ------------------------------------------------- | ------------------------------------- |
| removed | -648 B | 26.0% → 0.0% |   648 B → 0 B | 1 → 0 | `{closure:Composer\Console\Application::doRun()}` | `Composer\Console\Application:353`    |
| removed | -616 B | 24.7% → 0.0% |   616 B → 0 B | 1 → 0 | `__construct`                                     | `Composer\Package\Locker`             |
| removed | -616 B | 24.7% → 0.0% |   616 B → 0 B | 1 → 0 | `dump`                                            | `Composer\Autoload\AutoloadGenerator` |
| removed | -616 B | 24.7% → 0.0% |   616 B → 0 B | 1 → 0 | `getContentHash`                                  | `Composer\Package\Locker`             |

###### `preg_replace_callback` (`<unknown>`)

| Change |      Delta |             % |       Memory growth |         Calls | Caller            | Location             |
| -----: | ---------: | ------------: | ------------------: | ------------: | ----------------- | -------------------- |
| -10.9% | -1.234 KiB | 95.2% → 94.6% | 11.3 KiB → 10.1 KiB | 3,191 → 3,221 | `replaceCallback` | `Composer\Pcre\Preg` |

###### `next` (`DirectoryIterator`)

| Change |  Delta |       % |         Memory growth |     Calls | Caller | Location                                                       |
| -----: | -----: | ------: | --------------------: | --------: | ------ | -------------------------------------------------------------- |
|  -1.1% | -720 B | -100.0% | -66.2 KiB → -66.9 KiB | 837 → 844 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `microtime` (`<unknown>`)

|  Change |  Delta |            % | Memory growth | Calls | Caller                                            | Location                           |
| ------: | -----: | -----------: | ------------: | ----: | ------------------------------------------------- | ---------------------------------- |
| removed | -656 B | 22.7% → 0.0% |   656 B → 0 B | 1 → 0 | `{closure:Composer\Console\Application::doRun()}` | `Composer\Console\Application:353` |

###### `uniqid` (`<unknown>`)

|  Change |  Delta |             % | Memory growth | Calls | Caller | Location                              |
| ------: | -----: | ------------: | ------------: | ----: | ------ | ------------------------------------- |
| removed | -608 B | 100.0% → 0.0% |   608 B → 0 B | 1 → 0 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `assert` (`<unknown>`)

|  Change |  Delta |            % | Memory growth | Calls | Caller                                 | Location              |
| ------: | -----: | -----------: | ------------: | ----: | -------------------------------------- | --------------------- |
| removed | -568 B | 20.1% → 0.0% |   568 B → 0 B | 3 → 0 | `{closure:Composer\Config::process()}` | `Composer\Config:531` |

###### `trim` (`<unknown>`)

|  Change |  Delta |            % | Memory growth | Calls | Caller            | Location           |
| ------: | -----: | -----------: | ------------: | ----: | ----------------- | ------------------ |
| removed | -552 B | 19.8% → 0.0% |   552 B → 0 B | 2 → 0 | `getComposerFile` | `Composer\Factory` |

###### `restore_error_handler` (`<unknown>`)

| Change |  Delta |                 % |         Memory growth |   Calls | Caller         | Location                                    |
| -----: | -----: | ----------------: | --------------------: | ------: | -------------- | ------------------------------------------- |
|  -4.6% | -432 B | -104.4% → -104.2% | -9.13 KiB → -9.55 KiB | 46 → 48 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `stream_select` (`<unknown>`)

| Change |  Delta |                 % |      Memory growth |   Calls | Caller         | Location                                    |
| -----: | -----: | ----------------: | -----------------: | ------: | -------------- | ------------------------------------------- |
| -24.0% | -200 B | -131.6% → -238.9% | -832 B → -1.01 KiB | 35 → 40 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `is_string` (`<unknown>`)

|  Change |  Delta |           % | Memory growth | Calls | Caller                                 | Location              |
| ------: | -----: | ----------: | ------------: | ----: | -------------------------------------- | --------------------- |
| removed | -568 B | 3.5% → 0.0% |   568 B → 0 B | 3 → 0 | `{closure:Composer\Config::process()}` | `Composer\Config:531` |
|     new | +552 B | 0.0% → 3.4% |   0 B → 552 B | 0 → 2 | `getComposerFile`                      | `Composer\Factory`    |

###### `load::Constraints/Constraint.php` (`<unknown>`)

| Change |      Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -23.2% | -6.867 KiB | 100.0% | 29.6 KiB → 22.7 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/ObjectConstraint.php` (`<unknown>`)

| Change |      Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -12.0% | -4.632 KiB | 100.0% | 38.5 KiB → 33.9 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Console/Application.php` (`<unknown>`)

| Change |      Delta |      % |     Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -2.8% | -4.148 KiB | 100.0% | 147 KiB → 143 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/BaseConstraint.php` (`<unknown>`)

| Change |      Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -9.6% | -1.945 KiB | 100.0% | 20.2 KiB → 18.3 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/Factory.php` (`<unknown>`)

| Change |      Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -5.6% | -1.117 KiB | 100.0% | 19.9 KiB → 18.8 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/InitCommand.php` (`<unknown>`)

| Change |  Delta |      % |     Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -0.8% | -832 B | 100.0% | 105 KiB → 104 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/SchemaConstraint.php` (`<unknown>`)

| Change |  Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -4.1% | -712 B | 100.0% | 16.9 KiB → 16.2 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::EventDispatcher/EventDispatcher.php` (`<unknown>`)

| Change |  Delta |      % | Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -0.6% | -696 B | 100.0% |       119 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Composer/Config.php` (`<unknown>`)

| Change |  Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -0.7% | -648 B | 100.0% | 96.3 KiB → 95.7 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/CollectionConstraint.php` (`<unknown>`)

| Change |  Delta |      % |     Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -2.9% | -648 B | 100.0% | 21.6 KiB → 21 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/ConstraintInterface.php` (`<unknown>`)

| Change |  Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -14.2% | -648 B | 100.0% | 4.46 KiB → 3.83 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/EnumConstraint.php` (`<unknown>`)

| Change |  Delta |      % |    Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ---------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -7.0% | -648 B | 100.0% | 9 KiB → 8.37 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/FormatConstraint.php` (`<unknown>`)

| Change |  Delta |      % |       Memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -1.4% | -648 B | 100.0% | 45.4 KiB → 44.8 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### Callees

Callees with the largest change in contribution to each function's total memory growth. Inlining can make callee attribution imprecise.

###### `match` (`Composer\Pcre\Preg`)

| Change |        Delta |      % |       Memory growth |             Calls | Callee      | Location             |
| -----: | -----------: | -----: | ------------------: | ----------------: | ----------- | -------------------- |
|  +1.8% | +406.835 KiB | 100.0% | 22.5 MiB → 22.8 MiB | 114,742 → 116,846 | `pregMatch` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |        Delta |      % |       Memory growth |             Calls | Callee       | Location    |
| -----: | -----------: | -----: | ------------------: | ----------------: | ------------ | ----------- |
|  +1.8% | +406.835 KiB | 100.0% | 22.5 MiB → 22.8 MiB | 114,742 → 116,846 | `preg_match` | `<unknown>` |

###### `__construct` (`Composer\Util\Http\CurlDownloader`)

|  Change |    Delta |             % |      Memory growth | Calls | Callee      | Location                        |
| ------: | -------: | ------------: | -----------------: | ----: | ----------- | ------------------------------- |
| +719.7% | +320 KiB | 89.5% → 98.6% | 44.5 KiB → 364 KiB |     1 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `getChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

|  Change |       Delta |             % |       Memory growth |     Calls | Callee        | Location                                                           |
| ------: | ----------: | ------------: | ------------------: | --------: | ------------- | ------------------------------------------------------------------ |
| +472.8% | +80.109 KiB |   1.3% → 7.0% | 16.9 KiB → 97.1 KiB | 149 → 150 | `__construct` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|   +0.7% |  +8.304 KiB | 95.7% → 90.2% | 1.21 MiB → 1.22 MiB | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `__construct` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |  Delta |             % |       Memory growth |     Calls | Callee        | Location         |
| -----: | -----: | ------------: | ------------------: | --------: | ------------- | ---------------- |
|  +0.6% | +112 B | 78.8% → 17.0% | 17.2 KiB → 17.4 KiB | 152 → 153 | `__construct` | `FilterIterator` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |        Delta |               % |       Memory growth |             Calls | Callee  | Location             |
| -----: | -----------: | --------------: | ------------------: | ----------------: | ------- | -------------------- |
|  +1.8% | +404.445 KiB | 596.7% → 596.8% | 22.3 MiB → 22.6 MiB | 110,607 → 112,666 | `match` | `Composer\Pcre\Preg` |

###### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |  Delta |    % |       Memory growth |     Calls | Callee        | Location                               |
| -----: | -----: | ---: | ------------------: | --------: | ------------- | -------------------------------------- |
|  +1.0% | +544 B | 0.8% | 54.6 KiB → 55.2 KiB | 837 → 844 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |
|  +1.0% | +400 B | 0.5% | 37.4 KiB → 37.8 KiB | 837 → 844 | `getFilename` | `DirectoryIterator`                    |

###### `validateTypes` (`JsonSchema\Constraints\UndefinedConstraint`)

|   Change |      Delta |             % |       Memory growth | Calls | Callee         | Location                            |
| -------: | ---------: | ------------: | ------------------: | ----: | -------------- | ----------------------------------- |
|  +757.1% |    +64 KiB |  3.7% → 25.5% | 8.45 KiB → 72.5 KiB |     1 | `loadClass`    | `Composer\Autoload\ClassLoader`     |
| +2160.3% |    +40 KiB |  0.8% → 14.8% | 1.85 KiB → 41.9 KiB |    45 | `getTypeCheck` | `JsonSchema\Constraints\Constraint` |
|    -3.4% | -7.164 KiB | 94.1% → 72.7% |   213 KiB → 206 KiB |    42 | `checkObject`  | `JsonSchema\Constraints\Constraint` |
|    -2.3% | -1.265 KiB | 24.1% → 18.9% | 54.7 KiB → 53.5 KiB |     2 | `checkString`  | `JsonSchema\Constraints\Constraint` |
|    -3.0% |     -648 B |   9.3% → 7.2% | 21.1 KiB → 20.5 KiB |     1 | `checkArray`   | `JsonSchema\Constraints\Constraint` |

###### `next` (`FilterIterator`)

| Change |       Delta |             % |       Memory growth |         Calls | Callee        | Location                                                           |
| -----: | ----------: | ------------: | ------------------: | ------------: | ------------- | ------------------------------------------------------------------ |
|  +7.0% | +88.664 KiB | 23.4% → 24.8% | 1.24 MiB → 1.32 MiB |     146 → 147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| -58.0% |  -79.39 KiB |   2.5% → 1.1% |  137 KiB → 57.5 KiB |     685 → 691 | `key`         | `FilesystemIterator`                                               |
|  +0.9% | +49.875 KiB |        104.5% | 5.53 MiB → 5.58 MiB |     685 → 691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +0.9% | +49.804 KiB |         99.9% | 5.28 MiB → 5.33 MiB | 2,179 → 2,198 | `next`        | `FilterIterator`                                                   |
|  +0.7% |  +8.359 KiB | 22.5% → 22.4% |  1.19 MiB → 1.2 MiB |     146 → 147 | `rewind`      | `FilterIterator`                                                   |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |       Delta |               % |         Memory growth |     Calls | Callee                 | Location                                    |
| -----: | ----------: | --------------: | --------------------: | --------: | ---------------------- | ------------------------------------------- |
|  +1.1% | +30.875 KiB | 130.5% → 130.2% |   2.86 MiB → 2.89 MiB | 654 → 660 | `php_strip_whitespace` | `<unknown>`                                 |
|  +1.7% | +15.234 KiB |   38.9% → 39.1% |     872 KiB → 887 KiB | 654 → 660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +0.9% |  +9.539 KiB |   45.1% → 45.0% | 1,011 KiB → 1,020 KiB | 654 → 660 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  +1.0% |   +3.07 KiB |           14.4% |     323 KiB → 326 KiB | 654 → 660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  +0.9% |      +288 B |            1.4% |   31.5 KiB → 31.7 KiB | 613 → 619 | `str_replace`          | `<unknown>`                                 |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change |       Delta |             % |     Memory growth | Calls | Callee                  | Location                                        |
| -----: | ----------: | ------------: | ----------------: | ----: | ----------------------- | ----------------------------------------------- |
|  +5.5% | +10.914 KiB | 16.2% → 16.8% | 198 KiB → 209 KiB |     1 | `load`                  | `Composer\Package\Loader\ArrayLoader`           |
|  +5.3% |  +8.187 KiB | 12.6% → 13.1% | 154 KiB → 163 KiB |     1 | `hasPackageNamingError` | `Composer\Package\Loader\ValidatingArrayLoader` |
|  -0.5% |  -1.703 KiB | 26.5% → 26.0% | 324 KiB → 323 KiB |     1 | `defaultRepos`          | `Composer\Repository\RepositoryFactory`         |
|    ~0% |        -8 B | 36.1% → 35.6% |           442 KiB |     1 | `guessVersion`          | `Composer\Package\Version\VersionGuesser`       |

###### `normalizePath` (`Composer\Util\Filesystem`)

| Change |       Delta |     % |       Memory growth |         Calls | Callee                | Location             |
| -----: | ----------: | ----: | ------------------: | ------------: | --------------------- | -------------------- |
|  +1.1% | +10.992 KiB | 64.4% | 1.01 MiB → 1.02 MiB | 2,485 → 2,509 | `explode`             | `<unknown>`          |
|  +1.1% |      +2 KiB | 11.1% |   179 KiB → 181 KiB | 2,485 → 2,509 | `implode`             | `<unknown>`          |
|  +1.1% |  +1.671 KiB |  9.5% |   153 KiB → 155 KiB | 1,868 → 1,886 | `substr`              | `<unknown>`          |
|  +1.0% |  +1.312 KiB |  8.5% |   136 KiB → 138 KiB | 2,485 → 2,509 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |
|  +1.0% |      +768 B |  4.9% |   78.2 KiB → 79 KiB | 2,485 → 2,509 | `replaceCallback`     | `Composer\Pcre\Preg` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |      Delta |               % |       Memory growth |             Calls | Callee    | Location                                    |
| -----: | ---------: | --------------: | ------------------: | ----------------: | --------- | ------------------------------------------- |
|  +1.5% | +15.71 KiB | 117.5% → 117.3% |    1 MiB → 1.02 MiB |   25,610 → 26,003 | `substr`  | `<unknown>`                                 |
|  +0.8% | +1.515 KiB |   20.9% → 20.7% |   182 KiB → 183 KiB | 107,437 → 109,466 | `match`   | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +0.9% |      +96 B |            1.2% | 10.5 KiB → 10.6 KiB |         599 → 602 | `isMatch` | `Composer\Pcre\Preg`                        |

###### `getStaticFile` (`Composer\Autoload\AutoloadGenerator`)

| Change |      Delta |             % |       Memory growth | Calls | Callee                                 | Location             |
| -----: | ---------: | ------------: | ------------------: | ----: | -------------------------------------- | -------------------- |
|  +4.7% |     +4 KiB | 19.4% → 19.7% | 84.6 KiB → 88.6 KiB |     1 | `ltrim`                                | `<unknown>`          |
|  +4.7% |     +4 KiB | 19.5% → 19.8% | 84.6 KiB → 88.6 KiB |     1 | `replace`                              | `Composer\Pcre\Preg` |
|  +5.0% |     +4 KiB | 18.5% → 18.8% | 80.6 KiB → 84.6 KiB |     1 | `strtr`                                | `<unknown>`          |
|  +0.5% | +1.109 KiB | 47.1% → 45.9% |   205 KiB → 206 KiB |     1 | `load::composer/autoload_classmap.php` | `<unknown>`          |

###### `matchAll` (`Composer\Pcre\Preg`)

| Change |       Delta |     % |       Memory growth |         Calls | Callee           | Location    |
| -----: | ----------: | ----: | ------------------: | ------------: | ---------------- | ----------- |
|  +0.9% | +12.421 KiB | 99.8% | 1.28 MiB → 1.29 MiB | 1,308 → 1,320 | `preg_match_all` | `<unknown>` |

###### `createObject` (`Composer\Package\Loader\ArrayLoader`)

| Change |      Delta |             % |     Memory growth | Calls | Callee      | Location                        |
| -----: | ---------: | ------------: | ----------------: | ----: | ----------- | ------------------------------- |
|  +4.9% | +8.773 KiB | 94.3% → 93.5% | 180 KiB → 189 KiB | 1 → 2 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `load` (`Composer\Package\Loader\ArrayLoader`)

| Change |       Delta |             % |     Memory growth | Calls | Callee         | Location                              |
| -----: | ----------: | ------------: | ----------------: | ----: | -------------- | ------------------------------------- |
|  +5.7% | +10.914 KiB | 96.8% → 96.9% | 191 KiB → 202 KiB |     1 | `createObject` | `Composer\Package\Loader\ArrayLoader` |

###### `getChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |      Delta |     % |       Memory growth |     Calls | Callee        | Location                     |
| -----: | ---------: | ----: | ------------------: | --------: | ------------- | ---------------------------- |
|  +0.7% | +8.304 KiB | 99.9% | 1.21 MiB → 1.22 MiB | 149 → 150 | `getChildren` | `RecursiveDirectoryIterator` |

###### `rewind` (`FilterIterator`)

| Change |      Delta |     % |       Memory growth |     Calls | Callee    | Location                                                       |
| -----: | ---------: | ----: | ------------------: | --------: | --------- | -------------------------------------------------------------- |
|  +0.7% | +8.312 KiB | 95.7% | 1.24 MiB → 1.25 MiB | 152 → 153 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  +0.7% |      +96 B |  1.1% |   14 KiB → 14.1 KiB | 152 → 153 | `key`     | `FilesystemIterator`                                           |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |  Delta |    % |       Memory growth |     Calls | Callee        | Location                                                       |
| -----: | -----: | ---: | ------------------: | --------: | ------------- | -------------------------------------------------------------- |
|  +0.7% | +256 B | 3.1% | 37.9 KiB → 38.1 KiB | 149 → 150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `formatAndWrap` (`Symfony\Component\Console\Formatter\OutputFormatter`)

| Change |       Delta |             % |       Memory growth |    Calls | Callee                  | Location                                              |
| -----: | ----------: | ------------: | ------------------: | -------: | ----------------------- | ----------------------------------------------------- |
| -61.2% |  -82.25 KiB | 81.0% → 74.7% |  134 KiB → 52.2 KiB |  52 → 20 | `preg_match_all`        | `<unknown>`                                           |
| -73.3% | -10.687 KiB |   8.8% → 5.6% |  14.6 KiB → 3.9 KiB | 156 → 60 | `substr`                | `<unknown>`                                           |
| -55.6% |    -5.5 KiB |   6.0% → 6.3% | 9.89 KiB → 4.39 KiB | 104 → 40 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `createInstanceFor` (`JsonSchema\Constraints\Factory`)

| Change |       Delta |             % |     Memory growth | Calls | Callee      | Location                        |
| -----: | ----------: | ------------: | ----------------: | ----: | ----------- | ------------------------------- |
|  -6.6% | -13.125 KiB | 76.1% → 89.2% | 199 KiB → 186 KiB |     8 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `updateStatus` (`Symfony\Component\Process\Process`)

|  Change |       Delta |                % |        Memory growth |   Calls | Callee            | Location                            |
| ------: | ----------: | ---------------: | -------------------: | ------: | ----------------- | ----------------------------------- |
| -360.0% | -32.796 KiB |  424.0% → -77.1% | 9.11 KiB → -23.7 KiB | 31 → 32 | `readPipes`       | `Symfony\Component\Process\Process` |
|   +3.2% |    +1,000 B | 1434.9% → 103.5% |  30.8 KiB → 31.8 KiB | 31 → 32 | `proc_get_status` | `<unknown>`                         |

###### `write` (`Symfony\Component\Console\Output\Output`)

| Change |       Delta |             % |       Memory growth |   Calls | Callee    | Location                                              |
| -----: | ----------: | ------------: | ------------------: | ------: | --------- | ----------------------------------------------------- |
| -78.2% |     -13 KiB | 28.0% → 13.1% | 16.6 KiB → 3.62 KiB | 52 → 20 | `doWrite` | `Symfony\Component\Console\Output\BufferedOutput`     |
| -39.9% | -11.875 KiB | 50.2% → 64.6% | 29.7 KiB → 17.9 KiB | 52 → 20 | `format`  | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `validateJsonSchema` (`Composer\Json\JsonFile`)

| Change |      Delta |             % |     Memory growth | Calls | Callee        | Location                                |
| -----: | ---------: | ------------: | ----------------: | ----: | ------------- | --------------------------------------- |
|  -8.3% | -9.171 KiB | 11.0% → 10.3% | 111 KiB → 102 KiB |     1 | `__construct` | `JsonSchema\Constraints\BaseConstraint` |
|  -0.9% | -8.171 KiB | 86.0% → 86.8% | 862 KiB → 854 KiB |     1 | `check`       | `JsonSchema\Validator`                  |
|  -7.2% | -1.945 KiB |   2.7% → 2.5% | 26.9 KiB → 25 KiB |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`         |

###### `validateSchema` (`Composer\Json\JsonFile`)

| Change |       Delta |     % |       Memory growth | Calls | Callee               | Location                 |
| -----: | ----------: | ----: | ------------------: | ----: | -------------------- | ------------------------ |
|  -1.9% | -19.289 KiB | 99.6% | 1,003 KiB → 984 KiB |     1 | `validateJsonSchema` | `Composer\Json\JsonFile` |

###### `isRunning` (`Symfony\Component\Process\Process`)

| Change |       Delta |                 % |         Memory growth |   Calls | Callee         | Location                            |
| -----: | ----------: | ----------------: | --------------------: | ------: | -------------- | ----------------------------------- |
| -69.3% | -18.289 KiB | -109.8% → -105.6% | -26.4 KiB → -44.7 KiB | 15 → 16 | `updateStatus` | `Symfony\Component\Process\Process` |

###### `handle` (`Composer\Util\ErrorHandler`)

| Change |      Delta |             % |       Memory growth |   Calls | Callee       | Location                |
| -----: | ---------: | ------------: | ------------------: | ------: | ------------ | ----------------------- |
| +30.4% | +2.375 KiB | 22.8% → 58.8% | 7.81 KiB → 10.2 KiB | 47 → 15 | `writeError` | `Composer\IO\ConsoleIO` |

###### `format` (`Symfony\Component\Console\Formatter\OutputFormatter`)

| Change |       Delta |               % |      Memory growth |   Calls | Callee          | Location                                              |
| -----: | ----------: | --------------: | -----------------: | ------: | --------------- | ----------------------------------------------------- |
| -57.9% | -96.125 KiB | 557.9% → 390.7% | 166 KiB → 69.8 KiB | 52 → 20 | `formatAndWrap` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `configure` (`Composer\Command\InitCommand`)

| Change |      Delta |             % |       Memory growth | Calls | Callee      | Location                        |
| -----: | ---------: | ------------: | ------------------: | ----: | ----------- | ------------------------------- |
| -16.4% | -8.328 KiB | 80.8% → 81.0% | 50.9 KiB → 42.6 KiB | 2 → 1 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `__construct` (`Symfony\Component\Console\Command\Command`)

| Change |       Delta |             % |       Memory growth | Calls | Callee      | Location                          |
| -----: | ----------: | ------------: | ------------------: | ----: | ----------- | --------------------------------- |
| -16.6% | -10.468 KiB | 13.3% → 11.3% |   63 KiB → 52.5 KiB |     1 | `configure` | `Composer\Command\InitCommand`    |
|  +0.1% |       +40 B | 13.3% → 13.6% | 62.8 KiB → 62.9 KiB |     1 | `configure` | `Composer\Command\InstallCommand` |

###### `find` (`Symfony\Component\Console\Application`)

| Change |       Delta |     % |       Memory growth | Calls | Callee | Location                                |
| -----: | ----------: | ----: | ------------------: | ----: | ------ | --------------------------------------- |
|  -0.4% | -10.367 KiB | 99.8% | 2.56 MiB → 2.55 MiB |     3 | `init` | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change |       Delta |             % |     Memory growth | Calls | Callee        | Location                                    |
| -----: | ----------: | ------------: | ----------------: | ----: | ------------- | ------------------------------------------- |
|  -2.7% | -10.429 KiB | 14.9% → 14.5% | 383 KiB → 373 KiB |    30 | `__construct` | `Symfony\Component\Console\Command\Command` |
|    ~0% |       +64 B | 76.4% → 76.7% |          1.92 MiB |    31 | `loadClass`   | `Composer\Autoload\ClassLoader`             |

###### `init` (`Symfony\Component\Console\Application`)

| Change |       Delta |     % |      Memory growth | Calls | Callee               | Location                       |
| -----: | ----------: | ----: | -----------------: | ----: | -------------------- | ------------------------------ |
|  -0.4% | -10.367 KiB | 98.0% | 2.51 MiB → 2.5 MiB |     1 | `getDefaultCommands` | `Composer\Console\Application` |

###### `__construct` (`JsonSchema\Constraints\BaseConstraint`)

| Change |      Delta |             % |       Memory growth | Calls | Callee        | Location                         |
| -----: | ---------: | ------------: | ------------------: | ----: | ------------- | -------------------------------- |
| -19.6% | -8.617 KiB | 39.5% → 34.7% |   44 KiB → 35.4 KiB |     2 | `loadClass`   | `Composer\Autoload\ClassLoader`  |
|  -0.8% |     -568 B | 59.6% → 64.4% | 66.4 KiB → 65.8 KiB |     1 | `__construct` | `JsonSchema\Constraints\Factory` |

###### `check` (`JsonSchema\Validator`)

| Change |      Delta |     % |     Memory growth | Calls | Callee     | Location               |
| -----: | ---------: | ----: | ----------------: | ----: | ---------- | ---------------------- |
|  -0.9% | -8.171 KiB | 99.9% | 862 KiB → 854 KiB |     1 | `validate` | `JsonSchema\Validator` |

###### `validate` (`JsonSchema\Validator`)

| Change |      Delta |     % |       Memory growth | Calls | Callee              | Location                                  |
| -----: | ---------: | ----: | ------------------: | ----: | ------------------- | ----------------------------------------- |
|  -0.9% | -7.476 KiB | 93.6% |   807 KiB → 799 KiB |     1 | `check`             | `JsonSchema\Constraints\SchemaConstraint` |
|  -4.4% |     -712 B |  1.8% | 15.9 KiB → 15.2 KiB |     1 | `createInstanceFor` | `JsonSchema\Constraints\Factory`          |

###### `check` (`JsonSchema\Constraints\UndefinedConstraint`)

| Change |       Delta |             % |       Memory growth | Calls | Callee                     | Location                                     |
| -----: | ----------: | ------------: | ------------------: | ----: | -------------------------- | -------------------------------------------- |
| +25.1% | +56.835 KiB | 66.1% → 84.5% |   227 KiB → 284 KiB |    45 | `validateTypes`            | `JsonSchema\Constraints\UndefinedConstraint` |
|  -1.2% |      -648 B | 15.1% → 15.2% | 51.7 KiB → 51.1 KiB |    45 | `validateCommonProperties` | `JsonSchema\Constraints\UndefinedConstraint` |

###### `preg_replace_callback` (`<unknown>`)

| Change |      Delta |             % |       Memory growth | Calls | Callee                                 | Location              |
| -----: | ---------: | ------------: | ------------------: | ----: | -------------------------------------- | --------------------- |
| -12.0% | -1.234 KiB | 86.7% → 85.1% | 10.3 KiB → 9.06 KiB |     3 | `{closure:Composer\Config::process()}` | `Composer\Config:531` |

###### `load::Constraints/Constraint.php` (`<unknown>`)

|  Change |      Delta |            % | Memory growth | Calls | Callee   | Location                     |
| ------: | ---------: | -----------: | ------------: | ----: | -------- | ---------------------------- |
| removed | -6.804 KiB | 23.0% → 0.0% | 6.8 KiB → 0 B | 9 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/ObjectConstraint.php` (`<unknown>`)

|  Change |     Delta |            % |  Memory growth | Calls | Callee   | Location                     |
| ------: | --------: | -----------: | -------------: | ----: | -------- | ---------------------------- |
| removed | -4.57 KiB | 11.9% → 0.0% | 4.57 KiB → 0 B | 5 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/BaseConstraint.php` (`<unknown>`)

|  Change |      Delta |           % |  Memory growth | Calls | Callee   | Location                     |
| ------: | ---------: | ----------: | -------------: | ----: | -------- | ---------------------------- |
| removed | -1.882 KiB | 9.3% → 0.0% | 1.88 KiB → 0 B | 3 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/Factory.php` (`<unknown>`)

|  Change |      Delta |           % |  Memory growth | Calls | Callee   | Location                     |
| ------: | ---------: | ----------: | -------------: | ----: | -------- | ---------------------------- |
| removed | -1.054 KiB | 5.3% → 0.0% | 1.05 KiB → 0 B | 2 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/SchemaConstraint.php` (`<unknown>`)

|  Change |  Delta |           % | Memory growth | Calls | Callee   | Location                     |
| ------: | -----: | ----------: | ------------: | ----: | -------- | ---------------------------- |
| removed | -648 B | 3.8% → 0.0% |   648 B → 0 B | 1 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/CollectionConstraint.php` (`<unknown>`)

|  Change |  Delta |           % | Memory growth | Calls | Callee   | Location                     |
| ------: | -----: | ----------: | ------------: | ----: | -------- | ---------------------------- |
| removed | -584 B | 2.6% → 0.0% |   584 B → 0 B | 2 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/ConstraintInterface.php` (`<unknown>`)

|  Change |  Delta |            % | Memory growth | Calls | Callee   | Location                     |
| ------: | -----: | -----------: | ------------: | ----: | -------- | ---------------------------- |
| removed | -584 B | 12.8% → 0.0% |   584 B → 0 B | 3 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/EnumConstraint.php` (`<unknown>`)

|  Change |  Delta |           % | Memory growth | Calls | Callee   | Location                     |
| ------: | -----: | ----------: | ------------: | ----: | -------- | ---------------------------- |
| removed | -584 B | 6.3% → 0.0% |   584 B → 0 B | 1 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/FormatConstraint.php` (`<unknown>`)

|  Change |  Delta |           % | Memory growth | Calls | Callee   | Location                     |
| ------: | -----: | ----------: | ------------: | ----: | -------- | ---------------------------- |
| removed | -584 B | 1.3% → 0.0% |   584 B → 0 B | 1 → 0 | `handle` | `Composer\Util\ErrorHandler` |

## Peak memory growth

### Hottest functions

#### Self peak memory growth

##### Regressions

Functions with the largest increase in peak memory growth within the function body, excluding callees. Categories account for at least 1.0% of self peak memory growth on the base or the current side.

|    Change |        Delta |            % |  Peak memory growth |     Calls |                Mean | Function                                        | Location                                                           |
| --------: | -----------: | -----------: | ------------------: | --------: | ------------------: | ----------------------------------------------- | ------------------------------------------------------------------ |
|       new | +560.781 KiB |  0.0% → 5.1% |       0 B → 561 KiB |         1 |       0 B → 561 KiB | `load::Util/AuthHelper.php`                     | `<unknown>`                                                        |
|       new | +149.921 KiB |  0.0% → 1.4% |       0 B → 150 KiB | 152 → 153 |       0 B → 1,003 B | `__construct`                                   | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|       new |  +64.937 KiB |  0.0% → 0.6% |      0 B → 64.9 KiB |         1 |      0 B → 64.9 KiB | `load::EventDispatcher/EventDispatcher.php`     | `<unknown>`                                                        |
|   +557.2% |  +62.335 KiB |  0.1% → 0.7% | 11.2 KiB → 73.5 KiB |         1 | 11.2 KiB → 73.5 KiB | `load::Iterator/MultiplePcreFilterIterator.php` | `<unknown>`                                                        |
|   +164.0% |  +60.804 KiB |  0.3% → 0.9% | 37.1 KiB → 97.9 KiB |         1 | 37.1 KiB → 97.9 KiB | `load::Command/BumpCommand.php`                 | `<unknown>`                                                        |
| +11436.8% |  +50.929 KiB | <0.1% → 0.5% |    456 B → 51.4 KiB |        93 |       4.9 B → 566 B | `getTypeCheck`                                  | `JsonSchema\Constraints\Constraint`                                |
|    +63.4% |  +29.539 KiB |  0.4% → 0.7% | 46.6 KiB → 76.1 KiB |         1 | 46.6 KiB → 76.1 KiB | `load::TypeCheck/LooseTypeCheck.php`            | `<unknown>`                                                        |
|    +65.8% |  +21.234 KiB |  0.3% → 0.5% | 32.3 KiB → 53.5 KiB |         1 | 32.3 KiB → 53.5 KiB | `load::polyfill-mbstring/bootstrap80.php`       | `<unknown>`                                                        |
|    +31.0% |  +10.101 KiB |  0.3% → 0.4% | 32.5 KiB → 42.6 KiB |         1 | 32.5 KiB → 42.6 KiB | `load::src/VersionParser.php`                   | `<unknown>`                                                        |
|    +36.2% |   +9.695 KiB |  0.2% → 0.3% | 26.8 KiB → 36.5 KiB |         1 | 26.8 KiB → 36.5 KiB | `load::Constraints/ObjectConstraint.php`        | `<unknown>`                                                        |
|    +72.4% |   +8.375 KiB |  0.1% → 0.2% | 11.6 KiB → 19.9 KiB |         1 | 11.6 KiB → 19.9 KiB | `load::Constraints/Constraint.php`              | `<unknown>`                                                        |
|   +105.9% |   +7.531 KiB |         0.1% | 7.11 KiB → 14.6 KiB |         1 | 7.11 KiB → 14.6 KiB | `load::Util/Git.php`                            | `<unknown>`                                                        |
|     +7.2% |   +6.898 KiB |         0.9% |  95.4 KiB → 102 KiB |         1 |  95.4 KiB → 102 KiB | `load::Downloader/PathDownloader.php`           | `<unknown>`                                                        |
|       new |   +6.179 KiB |  0.0% → 0.1% |      0 B → 6.18 KiB |         1 |      0 B → 6.18 KiB | `load::Package/Link.php`                        | `<unknown>`                                                        |
|     +6.3% |   +5.703 KiB |  0.8% → 0.9% | 89.9 KiB → 95.6 KiB |         1 | 89.9 KiB → 95.6 KiB | `load::Package/Locker.php`                      | `<unknown>`                                                        |
|     +1.2% |   +5.359 KiB |         4.2% |   460 KiB → 466 KiB |         1 |   460 KiB → 466 KiB | `load::composer/autoload_classmap.php`          | `<unknown>`                                                        |
|     +5.2% |   +4.968 KiB |         0.9% |  96.2 KiB → 101 KiB |         1 |  96.2 KiB → 101 KiB | `load::Util/Filesystem.php`                     | `<unknown>`                                                        |
|     +0.8% |   +4.656 KiB |         5.3% |   584 KiB → 588 KiB |         1 |   584 KiB → 588 KiB | `load::Repository/ComposerRepository.php`       | `<unknown>`                                                        |
|    +34.7% |   +4.328 KiB |  0.1% → 0.2% | 12.5 KiB → 16.8 KiB |         1 | 12.5 KiB → 16.8 KiB | `load::JsonSchema/SchemaStorage.php`            | `<unknown>`                                                        |
|     +3.5% |   +3.585 KiB |  0.9% → 1.0% |   104 KiB → 107 KiB |         1 |   104 KiB → 107 KiB | `load::Constraints/UndefinedConstraint.php`     | `<unknown>`                                                        |

###### Compiler

|  Change |        Delta |           % |  Peak memory growth | Calls |                Mean | Function                                        | Location    |
| ------: | -----------: | ----------: | ------------------: | ----: | ------------------: | ----------------------------------------------- | ----------- |
|     new | +560.781 KiB | 0.0% → 5.1% |       0 B → 561 KiB |     1 |       0 B → 561 KiB | `load::Util/AuthHelper.php`                     | `<unknown>` |
|     new |  +64.937 KiB | 0.0% → 0.6% |      0 B → 64.9 KiB |     1 |      0 B → 64.9 KiB | `load::EventDispatcher/EventDispatcher.php`     | `<unknown>` |
| +557.2% |  +62.335 KiB | 0.1% → 0.7% | 11.2 KiB → 73.5 KiB |     1 | 11.2 KiB → 73.5 KiB | `load::Iterator/MultiplePcreFilterIterator.php` | `<unknown>` |
| +164.0% |  +60.804 KiB | 0.3% → 0.9% | 37.1 KiB → 97.9 KiB |     1 | 37.1 KiB → 97.9 KiB | `load::Command/BumpCommand.php`                 | `<unknown>` |
|  +63.4% |  +29.539 KiB | 0.4% → 0.7% | 46.6 KiB → 76.1 KiB |     1 | 46.6 KiB → 76.1 KiB | `load::TypeCheck/LooseTypeCheck.php`            | `<unknown>` |
|  +65.8% |  +21.234 KiB | 0.3% → 0.5% | 32.3 KiB → 53.5 KiB |     1 | 32.3 KiB → 53.5 KiB | `load::polyfill-mbstring/bootstrap80.php`       | `<unknown>` |
|  +31.0% |  +10.101 KiB | 0.3% → 0.4% | 32.5 KiB → 42.6 KiB |     1 | 32.5 KiB → 42.6 KiB | `load::src/VersionParser.php`                   | `<unknown>` |
|  +36.2% |   +9.695 KiB | 0.2% → 0.3% | 26.8 KiB → 36.5 KiB |     1 | 26.8 KiB → 36.5 KiB | `load::Constraints/ObjectConstraint.php`        | `<unknown>` |
|  +72.4% |   +8.375 KiB | 0.1% → 0.2% | 11.6 KiB → 19.9 KiB |     1 | 11.6 KiB → 19.9 KiB | `load::Constraints/Constraint.php`              | `<unknown>` |
| +105.9% |   +7.531 KiB |        0.1% | 7.11 KiB → 14.6 KiB |     1 | 7.11 KiB → 14.6 KiB | `load::Util/Git.php`                            | `<unknown>` |
|   +7.2% |   +6.898 KiB |        0.9% |  95.4 KiB → 102 KiB |     1 |  95.4 KiB → 102 KiB | `load::Downloader/PathDownloader.php`           | `<unknown>` |
|     new |   +6.179 KiB | 0.0% → 0.1% |      0 B → 6.18 KiB |     1 |      0 B → 6.18 KiB | `load::Package/Link.php`                        | `<unknown>` |
|   +6.3% |   +5.703 KiB | 0.8% → 0.9% | 89.9 KiB → 95.6 KiB |     1 | 89.9 KiB → 95.6 KiB | `load::Package/Locker.php`                      | `<unknown>` |
|   +1.2% |   +5.359 KiB |        4.2% |   460 KiB → 466 KiB |     1 |   460 KiB → 466 KiB | `load::composer/autoload_classmap.php`          | `<unknown>` |
|   +5.2% |   +4.968 KiB |        0.9% |  96.2 KiB → 101 KiB |     1 |  96.2 KiB → 101 KiB | `load::Util/Filesystem.php`                     | `<unknown>` |
|   +0.8% |   +4.656 KiB |        5.3% |   584 KiB → 588 KiB |     1 |   584 KiB → 588 KiB | `load::Repository/ComposerRepository.php`       | `<unknown>` |
|  +34.7% |   +4.328 KiB | 0.1% → 0.2% | 12.5 KiB → 16.8 KiB |     1 | 12.5 KiB → 16.8 KiB | `load::JsonSchema/SchemaStorage.php`            | `<unknown>` |
|   +3.5% |   +3.585 KiB | 0.9% → 1.0% |   104 KiB → 107 KiB |     1 |   104 KiB → 107 KiB | `load::Constraints/UndefinedConstraint.php`     | `<unknown>` |
|   +6.1% |   +3.523 KiB | 0.5% → 0.6% | 58.2 KiB → 61.7 KiB |     1 | 58.2 KiB → 61.7 KiB | `load::Constraints/FormatConstraint.php`        | `<unknown>` |
|  +22.4% |   +3.523 KiB | 0.1% → 0.2% | 15.7 KiB → 19.3 KiB |     1 | 15.7 KiB → 19.3 KiB | `load::Constraints/StringConstraint.php`        | `<unknown>` |

###### Standard library

|  Change |  Delta |     % | Peak memory growth | Calls |              Mean | Function      | Location    |
| ------: | -----: | ----: | -----------------: | ----: | ----------------: | ------------- | ----------- |
|   +0.3% | +816 B |  2.1% |  230 KiB → 231 KiB |     5 | 46 KiB → 46.1 KiB | `json_decode` | `<unknown>` |
| +228.6% | +128 B | <0.1% |       56 B → 184 B |     9 |   6.22 B → 20.4 B | `array_keys`  | `<unknown>` |

###### Ours

|    Change |        Delta |            % |  Peak memory growth |         Calls |          Mean | Function             | Location                                                           |
| --------: | -----------: | -----------: | ------------------: | ------------: | ------------: | -------------------- | ------------------------------------------------------------------ |
|       new | +149.921 KiB |  0.0% → 1.4% |       0 B → 150 KiB |     152 → 153 | 0 B → 1,003 B | `__construct`        | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| +11436.8% |  +50.929 KiB | <0.1% → 0.5% |    456 B → 51.4 KiB |            93 | 4.9 B → 566 B | `getTypeCheck`       | `JsonSchema\Constraints\Constraint`                                |
|       new |    +1.14 KiB | 0.0% → <0.1% |      0 B → 1.14 KiB |           284 |  0 B → 4.11 B | `addOption`          | `Symfony\Component\Console\Input\InputDefinition`                  |
|       new |       +752 B | 0.0% → <0.1% |         0 B → 752 B |            67 |  0 B → 11.2 B | `setDefinition`      | `Symfony\Component\Console\Input\InputDefinition`                  |
|       new |       +296 B | 0.0% → <0.1% |         0 B → 296 B |             1 |   0 B → 296 B | `configure`          | `Composer\Command\ReinstallCommand`                                |
|     +0.4% |       +160 B |         0.4% | 39.9 KiB → 40.1 KiB | 1,056 → 1,061 |        38.7 B | `expandRefs`         | `JsonSchema\SchemaStorage`                                         |
|       new |       +160 B | 0.0% → <0.1% |         0 B → 160 B |             1 |   0 B → 160 B | `getDefaultCommands` | `Composer\Console\Application`                                     |
|       new |       +120 B | 0.0% → <0.1% |         0 B → 120 B |            34 |  0 B → 3.53 B | `addArgument`        | `Symfony\Component\Console\Input\InputDefinition`                  |
|       new |        +96 B | 0.0% → <0.1% |          0 B → 96 B |            69 |  0 B → 1.39 B | `addArguments`       | `Symfony\Component\Console\Input\InputDefinition`                  |
|       new |        +96 B | 0.0% → <0.1% |          0 B → 96 B |            69 |  0 B → 1.39 B | `addOptions`         | `Symfony\Component\Console\Input\InputDefinition`                  |
|       new |        +96 B | 0.0% → <0.1% |          0 B → 96 B |            68 |  0 B → 1.41 B | `setArguments`       | `Symfony\Component\Console\Input\InputDefinition`                  |
|       new |        +96 B | 0.0% → <0.1% |          0 B → 96 B |            30 |   0 B → 3.2 B | `setDefinition`      | `Symfony\Component\Console\Command\Command`                        |
|       new |        +96 B | 0.0% → <0.1% |          0 B → 96 B |            68 |  0 B → 1.41 B | `setOptions`         | `Symfony\Component\Console\Input\InputDefinition`                  |
|       new |        +64 B | 0.0% → <0.1% |          0 B → 64 B |            34 |  0 B → 1.88 B | `__construct`        | `Symfony\Component\Console\Command\Command`                        |

##### Improvements

Functions with the largest decrease in peak memory growth within the function body, excluding callees. Categories account for at least 1.0% of self peak memory growth on the base or the current side.

|  Change |        Delta |            % |  Peak memory growth |         Calls |                Mean | Function                                     | Location                                              |
| ------: | -----------: | -----------: | ------------------: | ------------: | ------------------: | -------------------------------------------- | ----------------------------------------------------- |
|  -88.7% | -634.132 KiB |  6.5% → 0.7% |  715 KiB → 81.2 KiB |             1 |  715 KiB → 81.2 KiB | `load::Http/CurlDownloader.php`              | `<unknown>`                                           |
| removed |  -134.14 KiB |  1.2% → 0.0% |       134 KiB → 0 B |     837 → 844 |         164 B → 0 B | `key`                                        | `FilesystemIterator`                                  |
|  -51.2% |      -64 KiB |  1.1% → 0.6% |    125 KiB → 61 KiB |             1 |    125 KiB → 61 KiB | `load::Command/ReinstallCommand.php`         | `<unknown>`                                           |
|  -88.7% |  -62.335 KiB |  0.6% → 0.1% | 70.3 KiB → 7.94 KiB |             1 | 70.3 KiB → 7.94 KiB | `load::Iterator/PathFilterIterator.php`      | `<unknown>`                                           |
| removed |  -42.789 KiB |  0.4% → 0.0% |      42.8 KiB → 0 B |           105 |         417 B → 0 B | `createInstanceFor`                          | `JsonSchema\Constraints\Factory`                      |
|  -84.7% |  -36.101 KiB |  0.4% → 0.1% | 42.6 KiB → 6.53 KiB | 1,460 → 1,376 |     29.9 B → 4.86 B | `preg_match_all`                             | `<unknown>`                                           |
|  -13.2% |  -27.421 KiB |  1.9% → 1.6% |   207 KiB → 180 KiB |             1 |   207 KiB → 180 KiB | `load::Console/Application.php`              | `<unknown>`                                           |
|  -96.5% |  -27.148 KiB | 0.3% → <0.1% |  28.1 KiB → 1,016 B |            45 |      640 B → 22.6 B | `check`                                      | `JsonSchema\Constraints\UndefinedConstraint`          |
|   -4.6% |  -15.781 KiB |  3.1% → 3.0% |   343 KiB → 328 KiB |     654 → 660 |       538 B → 508 B | `php_strip_whitespace`                       | `<unknown>`                                           |
|  -92.7% |   -13.14 KiB | 0.1% → <0.1% | 14.2 KiB → 1.03 KiB |       52 → 20 |      279 B → 52.8 B | `formatAndWrap`                              | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  -23.5% |  -10.562 KiB |  0.4% → 0.3% | 44.9 KiB → 34.4 KiB |             1 | 44.9 KiB → 34.4 KiB | `load::Command/InstallCommand.php`           | `<unknown>`                                           |
|   -1.6% |   -4.945 KiB |         2.7% |   303 KiB → 298 KiB |             1 |   303 KiB → 298 KiB | `load::Autoload/AutoloadGenerator.php`       | `<unknown>`                                           |
|  -89.5% |   -4.796 KiB |        <0.1% |    5.36 KiB → 576 B |      256 → 96 |        21.4 B → 6 B | `applyCurrentStyle`                          | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  -95.3% |   -4.781 KiB |        <0.1% |    5.02 KiB → 240 B |       54 → 22 |     95.1 B → 10.9 B | `handle`                                     | `Composer\Util\ErrorHandler`                          |
|   -2.3% |   -4.343 KiB |  1.7% → 1.6% |   185 KiB → 181 KiB |             1 |   185 KiB → 181 KiB | `load::Plugin/PluginManager.php`             | `<unknown>`                                           |
|  -88.3% |   -2.945 KiB |        <0.1% |    3.34 KiB → 400 B |       52 → 20 |       65.7 B → 20 B | `write`                                      | `Symfony\Component\Console\Output\Output`             |
|   -8.6% |   -2.906 KiB |         0.3% | 33.7 KiB → 30.8 KiB |             1 | 33.7 KiB → 30.8 KiB | `load::Constraints/CollectionConstraint.php` | `<unknown>`                                           |
| removed |   -1.671 KiB | <0.1% → 0.0% |      1.67 KiB → 0 B |       52 → 20 |        32.9 B → 0 B | `doWrite`                                    | `Symfony\Component\Console\Output\BufferedOutput`     |
|   -2.0% |   -1.281 KiB |         0.6% | 63.8 KiB → 62.5 KiB |             1 | 63.8 KiB → 62.5 KiB | `load::Installer/InstallationManager.php`    | `<unknown>`                                           |
|   -1.1% |   -1.273 KiB |         1.0% |   115 KiB → 114 KiB |             1 |   115 KiB → 114 KiB | `load::Composer/Config.php`                  | `<unknown>`                                           |

###### Compiler

|  Change |        Delta |            % |  Peak memory growth | Calls |                Mean | Function                                     | Location    |
| ------: | -----------: | -----------: | ------------------: | ----: | ------------------: | -------------------------------------------- | ----------- |
|  -88.7% | -634.132 KiB |  6.5% → 0.7% |  715 KiB → 81.2 KiB |     1 |  715 KiB → 81.2 KiB | `load::Http/CurlDownloader.php`              | `<unknown>` |
|  -51.2% |      -64 KiB |  1.1% → 0.6% |    125 KiB → 61 KiB |     1 |    125 KiB → 61 KiB | `load::Command/ReinstallCommand.php`         | `<unknown>` |
|  -88.7% |  -62.335 KiB |  0.6% → 0.1% | 70.3 KiB → 7.94 KiB |     1 | 70.3 KiB → 7.94 KiB | `load::Iterator/PathFilterIterator.php`      | `<unknown>` |
|  -13.2% |  -27.421 KiB |  1.9% → 1.6% |   207 KiB → 180 KiB |     1 |   207 KiB → 180 KiB | `load::Console/Application.php`              | `<unknown>` |
|  -23.5% |  -10.562 KiB |  0.4% → 0.3% | 44.9 KiB → 34.4 KiB |     1 | 44.9 KiB → 34.4 KiB | `load::Command/InstallCommand.php`           | `<unknown>` |
|   -1.6% |   -4.945 KiB |         2.7% |   303 KiB → 298 KiB |     1 |   303 KiB → 298 KiB | `load::Autoload/AutoloadGenerator.php`       | `<unknown>` |
|   -2.3% |   -4.343 KiB |  1.7% → 1.6% |   185 KiB → 181 KiB |     1 |   185 KiB → 181 KiB | `load::Plugin/PluginManager.php`             | `<unknown>` |
|   -8.6% |   -2.906 KiB |         0.3% | 33.7 KiB → 30.8 KiB |     1 | 33.7 KiB → 30.8 KiB | `load::Constraints/CollectionConstraint.php` | `<unknown>` |
|   -2.0% |   -1.281 KiB |         0.6% | 63.8 KiB → 62.5 KiB |     1 | 63.8 KiB → 62.5 KiB | `load::Installer/InstallationManager.php`    | `<unknown>` |
|   -1.1% |   -1.273 KiB |         1.0% |   115 KiB → 114 KiB |     1 |   115 KiB → 114 KiB | `load::Composer/Config.php`                  | `<unknown>` |
|   -0.4% |       -792 B |         2.0% |   219 KiB → 218 KiB |     1 |   219 KiB → 218 KiB | `load::Command/DiagnoseCommand.php`          | `<unknown>` |
|   -2.3% |       -600 B |         0.2% | 25.2 KiB → 24.6 KiB |     1 | 25.2 KiB → 24.6 KiB | `load::Command/PackageDiscoveryTrait.php`    | `<unknown>` |
| removed |       -584 B | <0.1% → 0.0% |         584 B → 0 B |     1 |         584 B → 0 B | `load::Constraints/EnumConstraint.php`       | `<unknown>` |
|   -0.1% |       -472 B |         4.7% |   520 KiB → 519 KiB |     1 |   520 KiB → 519 KiB | `load::Command/ShowCommand.php`              | `<unknown>` |
|   -2.2% |       -328 B |         0.1% | 14.6 KiB → 14.3 KiB |     1 | 14.6 KiB → 14.3 KiB | `load::IO/ConsoleIO.php`                     | `<unknown>` |
|   -1.0% |       -328 B |         0.3% | 33.5 KiB → 33.1 KiB |     1 | 33.5 KiB → 33.1 KiB | `load::Uri/UriRetriever.php`                 | `<unknown>` |
|   -0.6% |       -264 B |         0.4% | 46.4 KiB → 46.2 KiB |     1 | 46.4 KiB → 46.2 KiB | `load::Version/VersionGuesser.php`           | `<unknown>` |
|  -21.5% |       -256 B |        <0.1% |    1.16 KiB → 936 B |     1 |    1.16 KiB → 936 B | `load::Downloader/FossilDownloader.php`      | `<unknown>` |
|     ~0% |        -72 B |         3.3% |   369 KiB → 368 KiB |     1 |   369 KiB → 368 KiB | `load::Command/ConfigCommand.php`            | `<unknown>` |
|     ~0% |        -64 B |         1.4% |             157 KiB |     1 |             157 KiB | `load::Command/InitCommand.php`              | `<unknown>` |

###### Standard library

|  Change |       Delta |           % |  Peak memory growth |           Calls |                   Mean | Function               | Location             |
| ------: | ----------: | ----------: | ------------------: | --------------: | ---------------------: | ---------------------- | -------------------- |
| removed | -134.14 KiB | 1.2% → 0.0% |       134 KiB → 0 B |       837 → 844 |            164 B → 0 B | `key`                  | `FilesystemIterator` |
|  -84.7% | -36.101 KiB | 0.4% → 0.1% | 42.6 KiB → 6.53 KiB |   1,460 → 1,376 |        29.9 B → 4.86 B | `preg_match_all`       | `<unknown>`          |
|   -4.6% | -15.781 KiB | 3.1% → 3.0% |   343 KiB → 328 KiB |       654 → 660 |          538 B → 508 B | `php_strip_whitespace` | `<unknown>`          |
|   -2.2% |      -120 B |       <0.1% | 5.23 KiB → 5.11 KiB |       970 → 974 |        5.52 B → 5.37 B | `is_array`             | `<unknown>`          |
|  -50.0% |       -24 B |       <0.1% |         48 B → 24 B | 31,559 → 31,904 | 0.00152 B → 0.000752 B | `substr`               | `<unknown>`          |

###### Ours

|  Change |       Delta |            % |  Peak memory growth |    Calls |            Mean | Function                | Location                                              |
| ------: | ----------: | -----------: | ------------------: | -------: | --------------: | ----------------------- | ----------------------------------------------------- |
| removed | -42.789 KiB |  0.4% → 0.0% |      42.8 KiB → 0 B |      105 |     417 B → 0 B | `createInstanceFor`     | `JsonSchema\Constraints\Factory`                      |
|  -96.5% | -27.148 KiB | 0.3% → <0.1% |  28.1 KiB → 1,016 B |       45 |  640 B → 22.6 B | `check`                 | `JsonSchema\Constraints\UndefinedConstraint`          |
|  -92.7% |  -13.14 KiB | 0.1% → <0.1% | 14.2 KiB → 1.03 KiB |  52 → 20 |  279 B → 52.8 B | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  -89.5% |  -4.796 KiB |        <0.1% |    5.36 KiB → 576 B | 256 → 96 |    21.4 B → 6 B | `applyCurrentStyle`     | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  -95.3% |  -4.781 KiB |        <0.1% |    5.02 KiB → 240 B |  54 → 22 | 95.1 B → 10.9 B | `handle`                | `Composer\Util\ErrorHandler`                          |
|  -88.3% |  -2.945 KiB |        <0.1% |    3.34 KiB → 400 B |  52 → 20 |   65.7 B → 20 B | `write`                 | `Symfony\Component\Console\Output\Output`             |
| removed |  -1.671 KiB | <0.1% → 0.0% |      1.67 KiB → 0 B |  52 → 20 |    32.9 B → 0 B | `doWrite`               | `Symfony\Component\Console\Output\BufferedOutput`     |
|  -84.6% |  -1.203 KiB |        <0.1% |    1.42 KiB → 224 B |  52 → 20 |   28 B → 11.2 B | `format`                | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  -90.5% |      -912 B |        <0.1% |      1,008 B → 96 B |  59 → 27 | 17.1 B → 3.56 B | `doWrite`               | `Composer\IO\ConsoleIO`                               |
| removed |      -720 B | <0.1% → 0.0% |         720 B → 0 B |       45 |      16 B → 0 B | `validateTypes`         | `JsonSchema\Constraints\UndefinedConstraint`          |
| removed |      -696 B | <0.1% → 0.0% |         696 B → 0 B |       46 |    15.1 B → 0 B | `isArray`               | `JsonSchema\Constraints\TypeCheck\StrictTypeCheck`    |
|  -85.2% |      -368 B |        <0.1% |        432 B → 64 B |  57 → 25 | 7.58 B → 2.56 B | `writeError`            | `Composer\IO\ConsoleIO`                               |
|  -18.3% |       -88 B |        <0.1% |       480 B → 392 B |      226 | 2.12 B → 1.73 B | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                       |

#### Total peak memory growth

Means divide by every call, including recursive ones.

##### Regressions

Functions with the largest increase in peak memory growth within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self peak memory growth on the base or the current side.

|  Change |        Delta |             % |  Peak memory growth |         Calls |                Mean | Function                                                              | Location                                                           |
| ------: | -----------: | ------------: | ------------------: | ------------: | ------------------: | --------------------------------------------------------------------- | ------------------------------------------------------------------ |
|     new | +560.781 KiB |   0.0% → 5.1% |       0 B → 561 KiB |             1 |       0 B → 561 KiB | `__construct`                                                         | `Composer\Util\Http\CurlDownloader`                                |
|     new | +560.781 KiB |   0.0% → 5.1% |       0 B → 561 KiB |             1 |       0 B → 561 KiB | `load::Util/AuthHelper.php`                                           | `<unknown>`                                                        |
|     new | +149.921 KiB |   0.0% → 1.4% |       0 B → 150 KiB |     152 → 153 |       0 B → 1,003 B | `__construct`                                                         | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|     new | +149.921 KiB |   0.0% → 1.4% |       0 B → 150 KiB |     149 → 150 |       0 B → 1,023 B | `getChildren`                                                         | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|     new |  +64.937 KiB |   0.0% → 0.6% |      0 B → 64.9 KiB |             1 |      0 B → 64.9 KiB | `load::EventDispatcher/EventDispatcher.php`                           | `<unknown>`                                                        |
| +557.2% |  +62.335 KiB |   0.1% → 0.7% | 11.2 KiB → 73.5 KiB |             1 | 11.2 KiB → 73.5 KiB | `load::Iterator/MultiplePcreFilterIterator.php`                       | `<unknown>`                                                        |
| +164.0% |  +60.804 KiB |   0.3% → 0.9% | 37.1 KiB → 97.9 KiB |             1 | 37.1 KiB → 97.9 KiB | `load::Command/BumpCommand.php`                                       | `<unknown>`                                                        |
| +109.6% |  +50.929 KiB |   0.4% → 0.9% | 46.5 KiB → 97.4 KiB |            93 |    512 B → 1.05 KiB | `getTypeCheck`                                                        | `JsonSchema\Constraints\Constraint`                                |
|  +63.4% |  +29.539 KiB |   0.4% → 0.7% | 46.6 KiB → 76.1 KiB |             1 | 46.6 KiB → 76.1 KiB | `load::TypeCheck/LooseTypeCheck.php`                                  | `<unknown>`                                                        |
|  +10.9% |  +23.031 KiB |   1.9% → 2.1% |   211 KiB → 234 KiB |             1 |   211 KiB → 234 KiB | `getLoader`                                                           | `ComposerAutoloaderInitComposerPhar1724333316`                     |
|  +10.3% |  +23.031 KiB |   2.0% → 2.2% |   224 KiB → 247 KiB |             1 |   224 KiB → 247 KiB | `includeIfExists`                                                     | `<unknown>`                                                        |
|  +18.4% |  +23.031 KiB |   1.1% → 1.3% |   125 KiB → 148 KiB |            10 | 12.5 KiB → 14.8 KiB | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `ComposerAutoloaderInitComposerPhar1724333316:35`                  |
|  +65.8% |  +21.234 KiB |   0.3% → 0.5% | 32.3 KiB → 53.5 KiB |             1 | 32.3 KiB → 53.5 KiB | `load::polyfill-mbstring/bootstrap80.php`                             | `<unknown>`                                                        |
|   +7.8% |  +19.984 KiB |   2.3% → 2.5% |   256 KiB → 276 KiB |            45 | 5.68 KiB → 6.13 KiB | `validateTypes`                                                       | `JsonSchema\Constraints\UndefinedConstraint`                       |
|   +1.4% |  +19.093 KiB | 12.8% → 12.9% | 1.38 MiB → 1.39 MiB |             1 | 1.38 MiB → 1.39 MiB | `load`                                                                | `Composer\Package\Loader\RootPackageLoader`                        |
|  +11.8% |  +15.781 KiB |   1.2% → 1.4% |   134 KiB → 150 KiB | 2,833 → 2,858 |     48.5 B → 53.7 B | `next`                                                                | `FilterIterator`                                                   |
|   +0.2% |   +10.75 KiB | 59.6% → 59.7% | 6.41 MiB → 6.42 MiB |             1 | 6.41 MiB → 6.42 MiB | `doRun`                                                               | `Symfony\Component\Console\Application`                            |
|   +0.2% |   +10.75 KiB | 59.6% → 59.7% | 6.41 MiB → 6.42 MiB |             1 | 6.41 MiB → 6.42 MiB | `doRunCommand`                                                        | `Symfony\Component\Console\Application`                            |
|   +0.2% |   +10.75 KiB | 59.6% → 59.7% | 6.41 MiB → 6.42 MiB |             1 | 6.41 MiB → 6.42 MiB | `run`                                                                 | `Symfony\Component\Console\Command\Command`                        |
|  +31.0% |  +10.101 KiB |   0.3% → 0.4% | 32.5 KiB → 42.6 KiB |             1 | 32.5 KiB → 42.6 KiB | `load::src/VersionParser.php`                                         | `<unknown>`                                                        |

###### Compiler

|  Change |        Delta |           % |  Peak memory growth | Calls |                Mean | Function                                        | Location    |
| ------: | -----------: | ----------: | ------------------: | ----: | ------------------: | ----------------------------------------------- | ----------- |
|     new | +560.781 KiB | 0.0% → 5.1% |       0 B → 561 KiB |     1 |       0 B → 561 KiB | `load::Util/AuthHelper.php`                     | `<unknown>` |
|     new |  +64.937 KiB | 0.0% → 0.6% |      0 B → 64.9 KiB |     1 |      0 B → 64.9 KiB | `load::EventDispatcher/EventDispatcher.php`     | `<unknown>` |
| +557.2% |  +62.335 KiB | 0.1% → 0.7% | 11.2 KiB → 73.5 KiB |     1 | 11.2 KiB → 73.5 KiB | `load::Iterator/MultiplePcreFilterIterator.php` | `<unknown>` |
| +164.0% |  +60.804 KiB | 0.3% → 0.9% | 37.1 KiB → 97.9 KiB |     1 | 37.1 KiB → 97.9 KiB | `load::Command/BumpCommand.php`                 | `<unknown>` |
|  +63.4% |  +29.539 KiB | 0.4% → 0.7% | 46.6 KiB → 76.1 KiB |     1 | 46.6 KiB → 76.1 KiB | `load::TypeCheck/LooseTypeCheck.php`            | `<unknown>` |
|  +65.8% |  +21.234 KiB | 0.3% → 0.5% | 32.3 KiB → 53.5 KiB |     1 | 32.3 KiB → 53.5 KiB | `load::polyfill-mbstring/bootstrap80.php`       | `<unknown>` |
|  +31.0% |  +10.101 KiB | 0.3% → 0.4% | 32.5 KiB → 42.6 KiB |     1 | 32.5 KiB → 42.6 KiB | `load::src/VersionParser.php`                   | `<unknown>` |
| +105.9% |   +7.531 KiB |        0.1% | 7.11 KiB → 14.6 KiB |     1 | 7.11 KiB → 14.6 KiB | `load::Util/Git.php`                            | `<unknown>` |
|   +7.2% |   +6.898 KiB |        0.9% |  95.4 KiB → 102 KiB |     1 |  95.4 KiB → 102 KiB | `load::Downloader/PathDownloader.php`           | `<unknown>` |
|     new |   +6.179 KiB | 0.0% → 0.1% |      0 B → 6.18 KiB |     1 |      0 B → 6.18 KiB | `load::Package/Link.php`                        | `<unknown>` |
|   +6.3% |   +5.703 KiB | 0.8% → 0.9% | 89.9 KiB → 95.6 KiB |     1 | 89.9 KiB → 95.6 KiB | `load::Package/Locker.php`                      | `<unknown>` |
|   +1.2% |   +5.359 KiB |        4.2% |   460 KiB → 466 KiB |     1 |   460 KiB → 466 KiB | `load::composer/autoload_classmap.php`          | `<unknown>` |
|   +5.2% |   +4.968 KiB |        0.9% |  96.2 KiB → 101 KiB |     1 |  96.2 KiB → 101 KiB | `load::Util/Filesystem.php`                     | `<unknown>` |
|   +0.8% |   +4.656 KiB |        5.3% |   584 KiB → 588 KiB |     1 |   584 KiB → 588 KiB | `load::Repository/ComposerRepository.php`       | `<unknown>` |
|   +1.6% |   +3.273 KiB |        1.9% |   209 KiB → 213 KiB |     1 |   209 KiB → 213 KiB | `load::Util/Platform.php`                       | `<unknown>` |
|   +0.4% |    +2.07 KiB |        4.3% |   476 KiB → 478 KiB |     1 |   476 KiB → 478 KiB | `load::Command/CreateProjectCommand.php`        | `<unknown>` |
|   +1.9% |   +1.796 KiB | 0.8% → 0.9% | 92.7 KiB → 94.5 KiB |     1 | 92.7 KiB → 94.5 KiB | `load::polyfill-mbstring/bootstrap.php`         | `<unknown>` |
|   +1.2% |       +992 B |        0.8% | 84.2 KiB → 85.1 KiB |     1 | 84.2 KiB → 85.1 KiB | `load::Util/ProcessExecutor.php`                | `<unknown>` |
|   +1.9% |       +856 B |        0.4% | 44.4 KiB → 45.2 KiB |     1 | 44.4 KiB → 45.2 KiB | `load::src/Preg.php`                            | `<unknown>` |
|   +0.4% |       +680 B |        1.7% |   185 KiB → 186 KiB |     1 |   185 KiB → 186 KiB | `load::src/XdebugHandler.php`                   | `<unknown>` |

###### Standard library

|  Change |       Delta |           % | Peak memory growth |         Calls |              Mean | Function      | Location         |
| ------: | ----------: | ----------: | -----------------: | ------------: | ----------------: | ------------- | ---------------- |
|  +11.8% | +15.781 KiB | 1.2% → 1.4% |  134 KiB → 150 KiB | 2,833 → 2,858 |   48.5 B → 53.7 B | `next`        | `FilterIterator` |
|   +0.3% |      +816 B |        2.1% |  230 KiB → 231 KiB |             5 | 46 KiB → 46.1 KiB | `json_decode` | `<unknown>`      |
| +228.6% |      +128 B |       <0.1% |       56 B → 184 B |             9 |   6.22 B → 20.4 B | `array_keys`  | `<unknown>`      |

###### Ours

|  Change |        Delta |             % |  Peak memory growth |     Calls |                Mean | Function                                                              | Location                                                           |
| ------: | -----------: | ------------: | ------------------: | --------: | ------------------: | --------------------------------------------------------------------- | ------------------------------------------------------------------ |
|     new | +560.781 KiB |   0.0% → 5.1% |       0 B → 561 KiB |         1 |       0 B → 561 KiB | `__construct`                                                         | `Composer\Util\Http\CurlDownloader`                                |
|     new | +149.921 KiB |   0.0% → 1.4% |       0 B → 150 KiB | 152 → 153 |       0 B → 1,003 B | `__construct`                                                         | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|     new | +149.921 KiB |   0.0% → 1.4% |       0 B → 150 KiB | 149 → 150 |       0 B → 1,023 B | `getChildren`                                                         | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| +109.6% |  +50.929 KiB |   0.4% → 0.9% | 46.5 KiB → 97.4 KiB |        93 |    512 B → 1.05 KiB | `getTypeCheck`                                                        | `JsonSchema\Constraints\Constraint`                                |
|  +10.9% |  +23.031 KiB |   1.9% → 2.1% |   211 KiB → 234 KiB |         1 |   211 KiB → 234 KiB | `getLoader`                                                           | `ComposerAutoloaderInitComposerPhar1724333316`                     |
|  +18.4% |  +23.031 KiB |   1.1% → 1.3% |   125 KiB → 148 KiB |        10 | 12.5 KiB → 14.8 KiB | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `ComposerAutoloaderInitComposerPhar1724333316:35`                  |
|   +7.8% |  +19.984 KiB |   2.3% → 2.5% |   256 KiB → 276 KiB |        45 | 5.68 KiB → 6.13 KiB | `validateTypes`                                                       | `JsonSchema\Constraints\UndefinedConstraint`                       |
|   +1.4% |  +19.093 KiB | 12.8% → 12.9% | 1.38 MiB → 1.39 MiB |         1 | 1.38 MiB → 1.39 MiB | `load`                                                                | `Composer\Package\Loader\RootPackageLoader`                        |
|   +0.2% |   +10.75 KiB | 59.6% → 59.7% | 6.41 MiB → 6.42 MiB |         1 | 6.41 MiB → 6.42 MiB | `doRun`                                                               | `Symfony\Component\Console\Application`                            |
|   +0.2% |   +10.75 KiB | 59.6% → 59.7% | 6.41 MiB → 6.42 MiB |         1 | 6.41 MiB → 6.42 MiB | `doRunCommand`                                                        | `Symfony\Component\Console\Application`                            |
|   +0.2% |   +10.75 KiB | 59.6% → 59.7% | 6.41 MiB → 6.42 MiB |         1 | 6.41 MiB → 6.42 MiB | `run`                                                                 | `Symfony\Component\Console\Command\Command`                        |
|   +0.1% |   +9.171 KiB | 90.9% → 91.0% |            9.79 MiB |         1 |            9.79 MiB | `doRun`                                                               | `Composer\Console\Application`                                     |
|   +0.1% |   +9.171 KiB | 90.9% → 91.0% |            9.79 MiB |         1 |            9.79 MiB | `run`                                                                 | `Composer\Console\Application`                                     |
|   +0.1% |   +9.171 KiB | 90.9% → 91.0% |            9.79 MiB |         1 |            9.79 MiB | `run`                                                                 | `Symfony\Component\Console\Application`                            |
|   +2.4% |    +7.57 KiB |   2.9% → 3.0% |   318 KiB → 325 KiB |         1 |   318 KiB → 325 KiB | `guessGitVersion`                                                     | `Composer\Package\Version\VersionGuesser`                          |
|   +2.4% |    +7.57 KiB |   2.9% → 3.0% |   318 KiB → 325 KiB |         1 |   318 KiB → 325 KiB | `guessVersion`                                                        | `Composer\Package\Version\VersionGuesser`                          |
|   +1.3% |   +6.937 KiB |   4.8% → 4.9% |   534 KiB → 541 KiB |         1 |   534 KiB → 541 KiB | `createDownloadManager`                                               | `Composer\Factory`                                                 |
|   +4.4% |   +6.257 KiB |          1.3% |   142 KiB → 148 KiB |         1 |   142 KiB → 148 KiB | `createObject`                                                        | `Composer\Package\Loader\ArrayLoader`                              |
|   +4.4% |   +6.257 KiB |          1.3% |   142 KiB → 148 KiB |         1 |   142 KiB → 148 KiB | `load`                                                                | `Composer\Package\Loader\ArrayLoader`                              |
|   +0.4% |   +5.976 KiB |         12.6% | 1.35 MiB → 1.36 MiB |         1 | 1.35 MiB → 1.36 MiB | `dump`                                                                | `Composer\Autoload\AutoloadGenerator`                              |

##### Improvements

Functions with the largest decrease in peak memory growth within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self peak memory growth on the base or the current side.

|  Change |        Delta |           % |  Peak memory growth |         Calls |                Mean | Function                                | Location                                              |
| ------: | -----------: | ----------: | ------------------: | ------------: | ------------------: | --------------------------------------- | ----------------------------------------------------- |
|  -88.7% | -634.132 KiB | 6.5% → 0.7% |  715 KiB → 81.2 KiB |             1 |  715 KiB → 81.2 KiB | `load::Http/CurlDownloader.php`         | `<unknown>`                                           |
| removed |  -134.14 KiB | 1.2% → 0.0% |       134 KiB → 0 B |     837 → 844 |         164 B → 0 B | `key`                                   | `FilesystemIterator`                                  |
|   -7.9% |  -73.351 KiB | 8.4% → 7.7% |   925 KiB → 851 KiB |             1 |   925 KiB → 851 KiB | `__construct`                           | `Composer\Util\HttpDownloader`                        |
|   -7.3% |  -73.109 KiB | 9.1% → 8.4% |   999 KiB → 925 KiB |             1 |   999 KiB → 925 KiB | `createHttpDownloader`                  | `Composer\Factory`                                    |
|  -87.8% |   -65.89 KiB | 0.7% → 0.1% |   75 KiB → 9.13 KiB |       54 → 22 |    1.39 KiB → 425 B | `handle`                                | `Composer\Util\ErrorHandler`                          |
|  -51.2% |      -64 KiB | 1.1% → 0.6% |    125 KiB → 61 KiB |             1 |    125 KiB → 61 KiB | `load::Command/ReinstallCommand.php`    | `<unknown>`                                           |
|  -88.7% |  -62.335 KiB | 0.6% → 0.1% | 70.3 KiB → 7.94 KiB |             1 | 70.3 KiB → 7.94 KiB | `load::Iterator/PathFilterIterator.php` | `<unknown>`                                           |
|  -87.3% |  -61.109 KiB | 0.6% → 0.1% |   70 KiB → 8.89 KiB |       57 → 25 |    1.23 KiB → 364 B | `writeError`                            | `Composer\IO\ConsoleIO`                               |
|  -87.3% |   -60.75 KiB | 0.6% → 0.1% | 69.6 KiB → 8.83 KiB |       59 → 27 |    1.18 KiB → 335 B | `doWrite`                               | `Composer\IO\ConsoleIO`                               |
|  -15.8% |  -60.421 KiB | 3.5% → 2.9% |   383 KiB → 322 KiB |           105 | 3.64 KiB → 3.07 KiB | `createInstanceFor`                     | `JsonSchema\Constraints\Factory`                      |
|  -87.3% |  -59.859 KiB | 0.6% → 0.1% | 68.6 KiB → 8.73 KiB |       52 → 20 |    1.32 KiB → 447 B | `write`                                 | `Symfony\Component\Console\Output\Output`             |
|  -86.9% |  -55.242 KiB | 0.6% → 0.1% | 63.6 KiB → 8.34 KiB |       52 → 20 |    1.22 KiB → 427 B | `format`                                | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  -86.9% |  -54.039 KiB | 0.6% → 0.1% | 62.2 KiB → 8.13 KiB |       52 → 20 |     1.2 KiB → 416 B | `formatAndWrap`                         | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  -84.7% |  -36.101 KiB | 0.4% → 0.1% | 42.6 KiB → 6.53 KiB | 1,460 → 1,376 |     29.9 B → 4.86 B | `preg_match_all`                        | `<unknown>`                                           |
|  -13.2% |  -27.421 KiB | 1.9% → 1.6% |   207 KiB → 180 KiB |             1 |   207 KiB → 180 KiB | `load::Console/Application.php`         | `<unknown>`                                           |
|   -2.1% |  -19.601 KiB | 8.6% → 8.4% |   943 KiB → 924 KiB |             1 |   943 KiB → 924 KiB | `validateJsonSchema`                    | `Composer\Json\JsonFile`                              |
|   -2.1% |  -19.601 KiB | 8.6% → 8.4% |   943 KiB → 924 KiB |             1 |   943 KiB → 924 KiB | `validateSchema`                        | `Composer\Json\JsonFile`                              |
|   -4.1% |  -15.781 KiB | 3.5% → 3.3% |   381 KiB → 365 KiB |     654 → 660 |       596 B → 566 B | `findClasses`                           | `Composer\ClassMapGenerator\PhpFileParser`            |
|   -4.6% |  -15.781 KiB | 3.1% → 3.0% |   343 KiB → 328 KiB |     654 → 660 |       538 B → 508 B | `php_strip_whitespace`                  | `<unknown>`                                           |
|  -11.4% |  -11.429 KiB | 0.9% → 0.8% |    100 KiB → 89 KiB |             9 | 11.2 KiB → 9.89 KiB | `__construct`                           | `JsonSchema\Constraints\BaseConstraint`               |

###### Compiler

| Change |        Delta |            % |  Peak memory growth | Calls |                Mean | Function                                     | Location    |
| -----: | -----------: | -----------: | ------------------: | ----: | ------------------: | -------------------------------------------- | ----------- |
| -88.7% | -634.132 KiB |  6.5% → 0.7% |  715 KiB → 81.2 KiB |     1 |  715 KiB → 81.2 KiB | `load::Http/CurlDownloader.php`              | `<unknown>` |
| -51.2% |      -64 KiB |  1.1% → 0.6% |    125 KiB → 61 KiB |     1 |    125 KiB → 61 KiB | `load::Command/ReinstallCommand.php`         | `<unknown>` |
| -88.7% |  -62.335 KiB |  0.6% → 0.1% | 70.3 KiB → 7.94 KiB |     1 | 70.3 KiB → 7.94 KiB | `load::Iterator/PathFilterIterator.php`      | `<unknown>` |
| -13.2% |  -27.421 KiB |  1.9% → 1.6% |   207 KiB → 180 KiB |     1 |   207 KiB → 180 KiB | `load::Console/Application.php`              | `<unknown>` |
| -23.5% |  -10.562 KiB |  0.4% → 0.3% | 44.9 KiB → 34.4 KiB |     1 | 44.9 KiB → 34.4 KiB | `load::Command/InstallCommand.php`           | `<unknown>` |
| -23.0% |   -9.203 KiB |  0.4% → 0.3% |   40 KiB → 30.8 KiB |     1 |   40 KiB → 30.8 KiB | `load::Constraints/CollectionConstraint.php` | `<unknown>` |
| -25.6% |   -6.867 KiB |         0.2% | 26.8 KiB → 19.9 KiB |     1 | 26.8 KiB → 19.9 KiB | `load::Constraints/Constraint.php`           | `<unknown>` |
|  -1.6% |   -4.945 KiB |         2.7% |   303 KiB → 298 KiB |     1 |   303 KiB → 298 KiB | `load::Autoload/AutoloadGenerator.php`       | `<unknown>` |
| -11.3% |   -4.632 KiB |  0.4% → 0.3% | 41.1 KiB → 36.5 KiB |     1 | 41.1 KiB → 36.5 KiB | `load::Constraints/ObjectConstraint.php`     | `<unknown>` |
|  -2.3% |   -4.343 KiB |  1.7% → 1.6% |   185 KiB → 181 KiB |     1 |   185 KiB → 181 KiB | `load::Plugin/PluginManager.php`             | `<unknown>` |
| -44.9% |   -3.375 KiB | 0.1% → <0.1% | 7.52 KiB → 4.15 KiB |     1 | 7.52 KiB → 4.15 KiB | `load::Constraints/Factory.php`              | `<unknown>` |
|  -2.0% |   -1.281 KiB |         0.6% | 63.8 KiB → 62.5 KiB |     1 | 63.8 KiB → 62.5 KiB | `load::Installer/InstallationManager.php`    | `<unknown>` |
|  -1.1% |   -1.273 KiB |         1.0% |   115 KiB → 114 KiB |     1 |   115 KiB → 114 KiB | `load::Composer/Config.php`                  | `<unknown>` |
|  -0.4% |       -792 B |         2.0% |   219 KiB → 218 KiB |     1 |   219 KiB → 218 KiB | `load::Command/DiagnoseCommand.php`          | `<unknown>` |
|  -2.3% |       -712 B |         0.3% | 30.1 KiB → 29.4 KiB |     1 | 30.1 KiB → 29.4 KiB | `load::Constraints/SchemaConstraint.php`     | `<unknown>` |
|  -1.0% |       -648 B |         0.6% | 62.4 KiB → 61.7 KiB |     1 | 62.4 KiB → 61.7 KiB | `load::Constraints/FormatConstraint.php`     | `<unknown>` |
|  -3.2% |       -648 B |         0.2% | 19.9 KiB → 19.3 KiB |     1 | 19.9 KiB → 19.3 KiB | `load::Constraints/StringConstraint.php`     | `<unknown>` |
|  -1.7% |       -648 B |         0.3% | 37.9 KiB → 37.2 KiB |     1 | 37.9 KiB → 37.2 KiB | `load::Constraints/TypeConstraint.php`       | `<unknown>` |
|  -0.6% |       -648 B |         1.0% |   108 KiB → 107 KiB |     1 |   108 KiB → 107 KiB | `load::Constraints/UndefinedConstraint.php`  | `<unknown>` |
|  -2.3% |       -600 B |         0.2% | 25.2 KiB → 24.6 KiB |     1 | 25.2 KiB → 24.6 KiB | `load::Command/PackageDiscoveryTrait.php`    | `<unknown>` |

###### Standard library

|  Change |       Delta |           % |  Peak memory growth |           Calls |                   Mean | Function               | Location             |
| ------: | ----------: | ----------: | ------------------: | --------------: | ---------------------: | ---------------------- | -------------------- |
| removed | -134.14 KiB | 1.2% → 0.0% |       134 KiB → 0 B |       837 → 844 |            164 B → 0 B | `key`                  | `FilesystemIterator` |
|  -84.7% | -36.101 KiB | 0.4% → 0.1% | 42.6 KiB → 6.53 KiB |   1,460 → 1,376 |        29.9 B → 4.86 B | `preg_match_all`       | `<unknown>`          |
|   -4.6% | -15.781 KiB | 3.1% → 3.0% |   343 KiB → 328 KiB |       654 → 660 |          538 B → 508 B | `php_strip_whitespace` | `<unknown>`          |
|   -2.2% |      -120 B |       <0.1% | 5.23 KiB → 5.11 KiB |       970 → 974 |        5.52 B → 5.37 B | `is_array`             | `<unknown>`          |
|  -50.0% |       -24 B |       <0.1% |         48 B → 24 B | 31,559 → 31,904 | 0.00152 B → 0.000752 B | `substr`               | `<unknown>`          |

###### Ours

| Change |       Delta |             % |  Peak memory growth |     Calls |                Mean | Function               | Location                                              |
| -----: | ----------: | ------------: | ------------------: | --------: | ------------------: | ---------------------- | ----------------------------------------------------- |
|  -7.9% | -73.351 KiB |   8.4% → 7.7% |   925 KiB → 851 KiB |         1 |   925 KiB → 851 KiB | `__construct`          | `Composer\Util\HttpDownloader`                        |
|  -7.3% | -73.109 KiB |   9.1% → 8.4% |   999 KiB → 925 KiB |         1 |   999 KiB → 925 KiB | `createHttpDownloader` | `Composer\Factory`                                    |
| -87.8% |  -65.89 KiB |   0.7% → 0.1% |   75 KiB → 9.13 KiB |   54 → 22 |    1.39 KiB → 425 B | `handle`               | `Composer\Util\ErrorHandler`                          |
| -87.3% | -61.109 KiB |   0.6% → 0.1% |   70 KiB → 8.89 KiB |   57 → 25 |    1.23 KiB → 364 B | `writeError`           | `Composer\IO\ConsoleIO`                               |
| -87.3% |  -60.75 KiB |   0.6% → 0.1% | 69.6 KiB → 8.83 KiB |   59 → 27 |    1.18 KiB → 335 B | `doWrite`              | `Composer\IO\ConsoleIO`                               |
| -15.8% | -60.421 KiB |   3.5% → 2.9% |   383 KiB → 322 KiB |       105 | 3.64 KiB → 3.07 KiB | `createInstanceFor`    | `JsonSchema\Constraints\Factory`                      |
| -87.3% | -59.859 KiB |   0.6% → 0.1% | 68.6 KiB → 8.73 KiB |   52 → 20 |    1.32 KiB → 447 B | `write`                | `Symfony\Component\Console\Output\Output`             |
| -86.9% | -55.242 KiB |   0.6% → 0.1% | 63.6 KiB → 8.34 KiB |   52 → 20 |    1.22 KiB → 427 B | `format`               | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -86.9% | -54.039 KiB |   0.6% → 0.1% | 62.2 KiB → 8.13 KiB |   52 → 20 |     1.2 KiB → 416 B | `formatAndWrap`        | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  -2.1% | -19.601 KiB |   8.6% → 8.4% |   943 KiB → 924 KiB |         1 |   943 KiB → 924 KiB | `validateJsonSchema`   | `Composer\Json\JsonFile`                              |
|  -2.1% | -19.601 KiB |   8.6% → 8.4% |   943 KiB → 924 KiB |         1 |   943 KiB → 924 KiB | `validateSchema`       | `Composer\Json\JsonFile`                              |
|  -4.1% | -15.781 KiB |   3.5% → 3.3% |   381 KiB → 365 KiB | 654 → 660 |       596 B → 566 B | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`            |
| -11.4% | -11.429 KiB |   0.9% → 0.8% |    100 KiB → 89 KiB |         9 | 11.2 KiB → 9.89 KiB | `__construct`          | `JsonSchema\Constraints\BaseConstraint`               |
|  -0.4% | -10.398 KiB | 23.8% → 23.7% | 2.56 MiB → 2.55 MiB |         3 |   875 KiB → 872 KiB | `find`                 | `Symfony\Component\Console\Application`               |
|  -0.4% | -10.398 KiB | 23.6% → 23.5% | 2.54 MiB → 2.53 MiB |         1 | 2.54 MiB → 2.53 MiB | `getDefaultCommands`   | `Composer\Console\Application`                        |
|  -0.4% | -10.398 KiB | 23.8% → 23.7% | 2.56 MiB → 2.55 MiB |       148 |            17.7 KiB | `init`                 | `Symfony\Component\Console\Application`               |
| -23.0% |  -9.203 KiB |   0.4% → 0.3% |   40 KiB → 30.8 KiB |         1 |   40 KiB → 30.8 KiB | `checkArray`           | `JsonSchema\Constraints\Constraint`                   |
|  -1.0% |  -8.171 KiB |          7.6% |   843 KiB → 835 KiB |         1 |   843 KiB → 835 KiB | `check`                | `JsonSchema\Validator`                                |
|  -1.0% |  -8.171 KiB |          7.6% |   843 KiB → 835 KiB |         1 |   843 KiB → 835 KiB | `validate`             | `JsonSchema\Validator`                                |
|  -2.1% |  -7.796 KiB |   3.4% → 3.3% |   372 KiB → 364 KiB |        45 | 8.26 KiB → 8.09 KiB | `check`                | `JsonSchema\Constraints\UndefinedConstraint`          |

##### Callers

Callers with the largest change in contribution to each function's total peak memory growth. Inlining can make caller attribution imprecise.

###### `__construct` (`Composer\Util\Http\CurlDownloader`)

| Change |        Delta |             % | Peak memory growth | Calls | Caller        | Location                       |
| -----: | -----------: | ------------: | -----------------: | ----: | ------------- | ------------------------------ |
|    new | +560.781 KiB | 0.0% → 100.0% |      0 B → 561 KiB |     1 | `__construct` | `Composer\Util\HttpDownloader` |

###### `load::Util/AuthHelper.php` (`<unknown>`)

| Change |        Delta |             % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------: | ------------: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|    new | +560.781 KiB | 0.0% → 100.0% |      0 B → 561 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `__construct` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |        Delta |             % | Peak memory growth |     Calls | Caller        | Location                                                           |
| -----: | -----------: | ------------: | -----------------: | --------: | ------------- | ------------------------------------------------------------------ |
|    new | +149.921 KiB | 0.0% → 100.0% |      0 B → 150 KiB | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `getChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |        Delta |             % | Peak memory growth |     Calls | Caller | Location         |
| -----: | -----------: | ------------: | -----------------: | --------: | ------ | ---------------- |
|    new | +149.921 KiB | 0.0% → 100.0% |      0 B → 150 KiB | 146 → 147 | `next` | `FilterIterator` |

###### `load::EventDispatcher/EventDispatcher.php` (`<unknown>`)

| Change |       Delta |             % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ----------: | ------------: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|    new | +64.937 KiB | 0.0% → 100.0% |     0 B → 64.9 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Iterator/MultiplePcreFilterIterator.php` (`<unknown>`)

|  Change |       Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| ------: | ----------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +557.2% | +62.335 KiB | 100.0% | 11.2 KiB → 73.5 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/BumpCommand.php` (`<unknown>`)

|  Change |       Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| ------: | ----------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +164.0% | +60.804 KiB | 100.0% | 37.1 KiB → 97.9 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `getTypeCheck` (`JsonSchema\Constraints\Constraint`)

|    Change |       Delta |            % | Peak memory growth | Calls | Caller          | Location                                     |
| --------: | ----------: | -----------: | -----------------: | ----: | --------------- | -------------------------------------------- |
| +13870.2% | +50.929 KiB | 0.8% → 52.7% |   376 B → 51.3 KiB |    45 | `validateTypes` | `JsonSchema\Constraints\UndefinedConstraint` |

###### `load::TypeCheck/LooseTypeCheck.php` (`<unknown>`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ----------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +63.4% | +29.539 KiB | 100.0% | 46.6 KiB → 76.1 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `getLoader` (`ComposerAutoloaderInitComposerPhar1724333316`)

| Change |       Delta |      % | Peak memory growth | Calls | Caller            | Location    |
| -----: | ----------: | -----: | -----------------: | ----: | ----------------- | ----------- |
| +10.9% | +23.031 KiB | 100.0% |  211 KiB → 234 KiB |     1 | `includeIfExists` | `<unknown>` |

###### `includeIfExists` (`<unknown>`)

| Change |       Delta |      % | Peak memory growth | Calls | Caller   | Location    |
| -----: | ----------: | -----: | -----------------: | ----: | -------- | ----------- |
| +10.3% | +23.031 KiB | 100.0% |  224 KiB → 247 KiB |     1 | `main()` | `<unknown>` |

###### `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` (`ComposerAutoloaderInitComposerPhar1724333316:35`)

| Change |       Delta |      % | Peak memory growth | Calls | Caller      | Location                                       |
| -----: | ----------: | -----: | -----------------: | ----: | ----------- | ---------------------------------------------- |
| +18.4% | +23.031 KiB | 100.0% |  125 KiB → 148 KiB |    10 | `getLoader` | `ComposerAutoloaderInitComposerPhar1724333316` |

###### `load::polyfill-mbstring/bootstrap80.php` (`<unknown>`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                                          |
| -----: | ----------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ------------------------------------------------- |
| +65.8% | +21.234 KiB | 100.0% | 32.3 KiB → 53.5 KiB |     1 | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `ComposerAutoloaderInitComposerPhar1724333316:35` |

###### `validateTypes` (`JsonSchema\Constraints\UndefinedConstraint`)

| Change |       Delta |      % | Peak memory growth | Calls | Caller  | Location                                     |
| -----: | ----------: | -----: | -----------------: | ----: | ------- | -------------------------------------------- |
|  +7.8% | +19.984 KiB | 100.0% |  256 KiB → 276 KiB |    45 | `check` | `JsonSchema\Constraints\UndefinedConstraint` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller           | Location           |
| -----: | ----------: | -----: | ------------------: | ----: | ---------------- | ------------------ |
|  +1.4% | +19.093 KiB | 100.0% | 1.38 MiB → 1.39 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `next` (`FilterIterator`)

| Change |       Delta |      % | Peak memory growth |         Calls | Caller      | Location                                       |
| -----: | ----------: | -----: | -----------------: | ------------: | ----------- | ---------------------------------------------- |
| +11.8% | +15.781 KiB | 100.0% |  134 KiB → 150 KiB | 2,179 → 2,198 | `next`      | `FilterIterator`                               |
| +11.8% | +15.781 KiB | 100.0% |  134 KiB → 150 KiB |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller  | Location                       |
| -----: | ---------: | -----: | ------------------: | ----: | ------- | ------------------------------ |
|  +0.2% | +10.75 KiB | 100.0% | 6.41 MiB → 6.42 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller  | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | ------- | --------------------------------------- |
|  +0.2% | +10.75 KiB | 100.0% | 6.41 MiB → 6.42 MiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller         | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | -------------- | --------------------------------------- |
|  +0.2% | +10.75 KiB | 100.0% | 6.41 MiB → 6.42 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `load::src/VersionParser.php` (`<unknown>`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ----------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +31.0% | +10.101 KiB | 100.0% | 32.5 KiB → 42.6 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Git.php` (`<unknown>`)

|  Change |      Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| ------: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| +105.9% | +7.531 KiB | 100.0% | 7.11 KiB → 14.6 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Downloader/PathDownloader.php` (`<unknown>`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +7.2% | +6.898 KiB | 100.0% | 95.4 KiB → 102 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Package/Link.php` (`<unknown>`)

| Change |      Delta |             % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | ------------: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|    new | +6.179 KiB | 0.0% → 100.0% |     0 B → 6.18 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Package/Locker.php` (`<unknown>`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +6.3% | +5.703 KiB | 100.0% | 89.9 KiB → 95.6 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::composer/autoload_classmap.php` (`<unknown>`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller          | Location                              |
| -----: | ---------: | -----: | -----------------: | ----: | --------------- | ------------------------------------- |
|  +1.2% | +5.359 KiB | 100.0% |  460 KiB → 466 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `load::Util/Filesystem.php` (`<unknown>`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +5.2% | +4.968 KiB | 100.0% | 96.2 KiB → 101 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Repository/ComposerRepository.php` (`<unknown>`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +0.8% | +4.656 KiB | 100.0% |  584 KiB → 588 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Util/Platform.php` (`<unknown>`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +1.6% | +3.273 KiB | 100.0% |  209 KiB → 213 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/CreateProjectCommand.php` (`<unknown>`)

| Change |     Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | --------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +0.4% | +2.07 KiB | 100.0% |  476 KiB → 478 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::polyfill-mbstring/bootstrap.php` (`<unknown>`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                                          |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ------------------------------------------------- |
|  +1.9% | +1.796 KiB | 100.0% | 92.7 KiB → 94.5 KiB |     1 | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `ComposerAutoloaderInitComposerPhar1724333316:35` |

###### `load::Util/ProcessExecutor.php` (`<unknown>`)

| Change |  Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +1.2% | +992 B | 100.0% | 84.2 KiB → 85.1 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/Preg.php` (`<unknown>`)

| Change |  Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +1.9% | +856 B | 100.0% | 44.4 KiB → 45.2 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::src/XdebugHandler.php` (`<unknown>`)

| Change |  Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  +0.4% | +680 B | 100.0% |  185 KiB → 186 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `json_decode` (`<unknown>`)

| Change |  Delta |      % | Peak memory growth | Calls | Caller       | Location                      |
| -----: | -----: | -----: | -----------------: | ----: | ------------ | ----------------------------- |
|  +0.3% | +816 B | 100.0% |  230 KiB → 231 KiB |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever` |

###### `array_keys` (`<unknown>`)

|  Change |  Delta |      % | Peak memory growth | Calls | Caller   | Location           |
| ------: | -----: | -----: | -----------------: | ----: | -------- | ------------------ |
| +228.6% | +128 B | 100.0% |       56 B → 184 B |     2 | `useXdg` | `Composer\Factory` |

###### `doRun` (`Composer\Console\Application`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller | Location                                |
| -----: | ---------: | -----: | -----------------: | ----: | ------ | --------------------------------------- |
|  +0.1% | +9.171 KiB | 100.0% |           9.79 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller   | Location    |
| -----: | ---------: | -----: | -----------------: | ----: | -------- | ----------- |
|  +0.1% | +9.171 KiB | 100.0% |           9.79 MiB |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller | Location                       |
| -----: | ---------: | -----: | -----------------: | ----: | ------ | ------------------------------ |
|  +0.1% | +9.171 KiB | 100.0% |           9.79 MiB |     1 | `run`  | `Composer\Console\Application` |

###### `guessGitVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |     Delta |      % | Peak memory growth | Calls | Caller         | Location                                  |
| -----: | --------: | -----: | -----------------: | ----: | -------------- | ----------------------------------------- |
|  +2.4% | +7.57 KiB | 100.0% |  318 KiB → 325 KiB |     1 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |     Delta |      % | Peak memory growth | Calls | Caller | Location                                    |
| -----: | --------: | -----: | -----------------: | ----: | ------ | ------------------------------------------- |
|  +2.4% | +7.57 KiB | 100.0% |  318 KiB → 325 KiB |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `createDownloadManager` (`Composer\Factory`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller           | Location           |
| -----: | ---------: | -----: | -----------------: | ----: | ---------------- | ------------------ |
|  +1.3% | +6.937 KiB | 100.0% |  534 KiB → 541 KiB |     1 | `createComposer` | `Composer\Factory` |

###### `createObject` (`Composer\Package\Loader\ArrayLoader`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller | Location                              |
| -----: | ---------: | -----: | -----------------: | ----: | ------ | ------------------------------------- |
|  +4.4% | +6.257 KiB | 100.0% |  142 KiB → 148 KiB |     1 | `load` | `Composer\Package\Loader\ArrayLoader` |

###### `load` (`Composer\Package\Loader\ArrayLoader`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller | Location                                    |
| -----: | ---------: | -----: | -----------------: | ----: | ------ | ------------------------------------------- |
|  +4.4% | +6.257 KiB | 100.0% |  142 KiB → 148 KiB |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller    | Location                               |
| -----: | ---------: | -----: | ------------------: | ----: | --------- | -------------------------------------- |
|  +0.4% | +5.976 KiB | 100.0% | 1.35 MiB → 1.36 MiB |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `load::Http/CurlDownloader.php` (`<unknown>`)

| Change |        Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -88.7% | -634.132 KiB | 100.0% | 715 KiB → 81.2 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `key` (`FilesystemIterator`)

|  Change |       Delta |             % | Peak memory growth |     Calls | Caller | Location         |
| ------: | ----------: | ------------: | -----------------: | --------: | ------ | ---------------- |
| removed | -134.14 KiB | 100.0% → 0.0% |      134 KiB → 0 B | 685 → 691 | `next` | `FilterIterator` |

###### `__construct` (`Composer\Util\HttpDownloader`)

| Change |       Delta |      % | Peak memory growth | Calls | Caller                 | Location           |
| -----: | ----------: | -----: | -----------------: | ----: | ---------------------- | ------------------ |
|  -7.9% | -73.351 KiB | 100.0% |  925 KiB → 851 KiB |     1 | `createHttpDownloader` | `Composer\Factory` |

###### `createHttpDownloader` (`Composer\Factory`)

| Change |       Delta |      % | Peak memory growth | Calls | Caller           | Location           |
| -----: | ----------: | -----: | -----------------: | ----: | ---------------- | ------------------ |
|  -7.3% | -73.109 KiB | 100.0% |  999 KiB → 925 KiB |     1 | `createComposer` | `Composer\Factory` |

###### `handle` (`Composer\Util\ErrorHandler`)

|  Change |       Delta |            % | Peak memory growth | Calls | Caller                                       | Location    |
| ------: | ----------: | -----------: | -----------------: | ----: | -------------------------------------------- | ----------- |
| removed | -15.242 KiB | 20.3% → 0.0% |     15.2 KiB → 0 B | 9 → 0 | `load::Constraints/Constraint.php`           | `<unknown>` |
| removed | -14.328 KiB | 19.1% → 0.0% |     14.3 KiB → 0 B | 5 → 0 | `load::Constraints/ObjectConstraint.php`     | `<unknown>` |
| removed |  -6.296 KiB |  8.4% → 0.0% |      6.3 KiB → 0 B | 2 → 0 | `load::Constraints/CollectionConstraint.php` | `<unknown>` |
| removed |  -4.882 KiB |  6.5% → 0.0% |     4.88 KiB → 0 B | 2 → 0 | `load::JsonSchema/SchemaStorage.php`         | `<unknown>` |
| removed |  -4.359 KiB |  5.8% → 0.0% |     4.36 KiB → 0 B | 2 → 0 | `load::Constraints/Factory.php`              | `<unknown>` |

###### `load::Command/ReinstallCommand.php` (`<unknown>`)

| Change |   Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -51.2% | -64 KiB | 100.0% |   125 KiB → 61 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Iterator/PathFilterIterator.php` (`<unknown>`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ----------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -88.7% | -62.335 KiB | 100.0% | 70.3 KiB → 7.94 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `writeError` (`Composer\IO\ConsoleIO`)

| Change |       Delta |      % | Peak memory growth |   Calls | Caller   | Location                     |
| -----: | ----------: | -----: | -----------------: | ------: | -------- | ---------------------------- |
| -87.3% | -61.109 KiB | 100.0% |  70 KiB → 8.89 KiB | 47 → 15 | `handle` | `Composer\Util\ErrorHandler` |

###### `doWrite` (`Composer\IO\ConsoleIO`)

| Change |      Delta |      % |  Peak memory growth |   Calls | Caller       | Location                |
| -----: | ---------: | -----: | ------------------: | ------: | ------------ | ----------------------- |
| -87.3% | -60.75 KiB | 100.0% | 69.6 KiB → 8.83 KiB | 57 → 25 | `writeError` | `Composer\IO\ConsoleIO` |

###### `createInstanceFor` (`JsonSchema\Constraints\Factory`)

|  Change |       Delta |             % |  Peak memory growth | Calls | Caller               | Location                                  |
| ------: | ----------: | ------------: | ------------------: | ----: | -------------------- | ----------------------------------------- |
| removed | -42.789 KiB |  11.2% → 0.0% |      42.8 KiB → 0 B |     2 | `validateProperties` | `JsonSchema\Constraints\ObjectConstraint` |
|  -23.0% |  -9.203 KiB |  10.5% → 9.6% |   40 KiB → 30.8 KiB |     1 | `checkArray`         | `JsonSchema\Constraints\Constraint`       |
|  -11.3% |  -4.632 KiB | 10.7% → 11.3% | 41.1 KiB → 36.5 KiB |    42 | `checkObject`        | `JsonSchema\Constraints\Constraint`       |
|   -2.3% |      -712 B |   7.9% → 9.1% | 30.1 KiB → 29.4 KiB |     1 | `validate`           | `JsonSchema\Validator`                    |
|   -1.0% |      -648 B | 16.3% → 19.2% | 62.4 KiB → 61.7 KiB |     2 | `checkFormat`        | `JsonSchema\Constraints\Constraint`       |

###### `write` (`Symfony\Component\Console\Output\Output`)

| Change |       Delta |      % |  Peak memory growth |   Calls | Caller    | Location                |
| -----: | ----------: | -----: | ------------------: | ------: | --------- | ----------------------- |
| -87.3% | -59.859 KiB | 100.0% | 68.6 KiB → 8.73 KiB | 52 → 20 | `doWrite` | `Composer\IO\ConsoleIO` |

###### `format` (`Symfony\Component\Console\Formatter\OutputFormatter`)

| Change |       Delta |      % |  Peak memory growth |   Calls | Caller  | Location                                  |
| -----: | ----------: | -----: | ------------------: | ------: | ------- | ----------------------------------------- |
| -86.9% | -55.242 KiB | 100.0% | 63.6 KiB → 8.34 KiB | 52 → 20 | `write` | `Symfony\Component\Console\Output\Output` |

###### `formatAndWrap` (`Symfony\Component\Console\Formatter\OutputFormatter`)

| Change |       Delta |      % |  Peak memory growth |   Calls | Caller   | Location                                              |
| -----: | ----------: | -----: | ------------------: | ------: | -------- | ----------------------------------------------------- |
| -86.9% | -54.039 KiB | 100.0% | 62.2 KiB → 8.13 KiB | 52 → 20 | `format` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `preg_match_all` (`<unknown>`)

| Change |       Delta |      % |  Peak memory growth |   Calls | Caller          | Location                                              |
| -----: | ----------: | -----: | ------------------: | ------: | --------------- | ----------------------------------------------------- |
| -84.7% | -36.101 KiB | 100.0% | 42.6 KiB → 6.53 KiB | 52 → 20 | `formatAndWrap` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `load::Console/Application.php` (`<unknown>`)

| Change |       Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ----------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -13.2% | -27.421 KiB | 100.0% |  207 KiB → 180 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `validateJsonSchema` (`Composer\Json\JsonFile`)

| Change |       Delta |      % | Peak memory growth | Calls | Caller           | Location                 |
| -----: | ----------: | -----: | -----------------: | ----: | ---------------- | ------------------------ |
|  -2.1% | -19.601 KiB | 100.0% |  943 KiB → 924 KiB |     1 | `validateSchema` | `Composer\Json\JsonFile` |

###### `validateSchema` (`Composer\Json\JsonFile`)

| Change |       Delta |      % | Peak memory growth | Calls | Caller           | Location           |
| -----: | ----------: | -----: | -----------------: | ----: | ---------------- | ------------------ |
|  -2.1% | -19.601 KiB | 100.0% |  943 KiB → 924 KiB |     1 | `createComposer` | `Composer\Factory` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |       Delta |      % | Peak memory growth |     Calls | Caller      | Location                                       |
| -----: | ----------: | -----: | -----------------: | --------: | ----------- | ---------------------------------------------- |
|  -4.1% | -15.781 KiB | 100.0% |  381 KiB → 365 KiB | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `php_strip_whitespace` (`<unknown>`)

| Change |       Delta |      % | Peak memory growth |     Calls | Caller        | Location                                   |
| -----: | ----------: | -----: | -----------------: | --------: | ------------- | ------------------------------------------ |
|  -4.6% | -15.781 KiB | 100.0% |  343 KiB → 328 KiB | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `__construct` (`JsonSchema\Constraints\BaseConstraint`)

| Change |       Delta |      % | Peak memory growth | Calls | Caller               | Location                 |
| -----: | ----------: | -----: | -----------------: | ----: | -------------------- | ------------------------ |
| -11.4% | -11.429 KiB | 100.0% |   100 KiB → 89 KiB |     1 | `validateJsonSchema` | `Composer\Json\JsonFile` |

###### `load::Command/InstallCommand.php` (`<unknown>`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ----------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -23.5% | -10.562 KiB | 100.0% | 44.9 KiB → 34.4 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/CollectionConstraint.php` (`<unknown>`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -23.0% | -9.203 KiB | 100.0% |  40 KiB → 30.8 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/Constraint.php` (`<unknown>`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -25.6% | -6.867 KiB | 100.0% | 26.8 KiB → 19.9 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Autoload/AutoloadGenerator.php` (`<unknown>`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -1.6% | -4.945 KiB | 100.0% |  303 KiB → 298 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/ObjectConstraint.php` (`<unknown>`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -11.3% | -4.632 KiB | 100.0% | 41.1 KiB → 36.5 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Plugin/PluginManager.php` (`<unknown>`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -2.3% | -4.343 KiB | 100.0% |  185 KiB → 181 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/Factory.php` (`<unknown>`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
| -44.9% | -3.375 KiB | 100.0% | 7.52 KiB → 4.15 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Installer/InstallationManager.php` (`<unknown>`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -2.0% | -1.281 KiB | 100.0% | 63.8 KiB → 62.5 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Composer/Config.php` (`<unknown>`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | ---------: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -1.1% | -1.273 KiB | 100.0% |  115 KiB → 114 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/DiagnoseCommand.php` (`<unknown>`)

| Change |  Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -0.4% | -792 B | 100.0% |  219 KiB → 218 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/SchemaConstraint.php` (`<unknown>`)

| Change |  Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -2.3% | -712 B | 100.0% | 30.1 KiB → 29.4 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/FormatConstraint.php` (`<unknown>`)

| Change |  Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -1.0% | -648 B | 100.0% | 62.4 KiB → 61.7 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/StringConstraint.php` (`<unknown>`)

| Change |  Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -3.2% | -648 B | 100.0% | 19.9 KiB → 19.3 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/TypeConstraint.php` (`<unknown>`)

| Change |  Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -1.7% | -648 B | 100.0% | 37.9 KiB → 37.2 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Constraints/UndefinedConstraint.php` (`<unknown>`)

| Change |  Delta |      % | Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | -----------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -0.6% | -648 B | 100.0% |  108 KiB → 107 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `load::Command/PackageDiscoveryTrait.php` (`<unknown>`)

| Change |  Delta |      % |  Peak memory growth | Calls | Caller                                                                | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | --------------------------------------------------------------------- | ----------------------------------- |
|  -2.3% | -600 B | 100.0% | 25.2 KiB → 24.6 KiB |     1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

###### `is_array` (`<unknown>`)

|  Change |  Delta |           % | Peak memory growth | Calls | Caller    | Location                                           |
| ------: | -----: | ----------: | -----------------: | ----: | --------- | -------------------------------------------------- |
| removed | -312 B | 5.8% → 0.0% |        312 B → 0 B |    46 | `isArray` | `JsonSchema\Constraints\TypeCheck\StrictTypeCheck` |
| +266.7% | +192 B | 1.3% → 5.0% |       72 B → 264 B |     1 | `merge`   | `Composer\Config`                                  |

###### `substr` (`<unknown>`)

| Change | Delta |      % | Peak memory growth | Calls | Caller                  | Location                        |
| -----: | ----: | -----: | -----------------: | ----: | ----------------------- | ------------------------------- |
| -50.0% | -24 B | 100.0% |        48 B → 24 B |   668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |

###### `find` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller  | Location                       |
| -----: | ----------: | -----: | ------------------: | ----: | ------- | ------------------------------ |
|  -0.4% | -10.398 KiB | 100.0% | 2.56 MiB → 2.55 MiB |     2 | `doRun` | `Composer\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller | Location                                |
| -----: | ----------: | -----: | ------------------: | ----: | ------ | --------------------------------------- |
|  -0.4% | -10.398 KiB | 100.0% | 2.54 MiB → 2.53 MiB |     1 | `init` | `Symfony\Component\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller | Location                                |
| -----: | ----------: | -----: | ------------------: | ----: | ------ | --------------------------------------- |
|  -0.4% | -10.398 KiB | 100.0% | 2.56 MiB → 2.55 MiB |     3 | `find` | `Symfony\Component\Console\Application` |

###### `checkArray` (`JsonSchema\Constraints\Constraint`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller          | Location                                     |
| -----: | ---------: | -----: | -----------------: | ----: | --------------- | -------------------------------------------- |
| -23.0% | -9.203 KiB | 100.0% |  40 KiB → 30.8 KiB |     1 | `validateTypes` | `JsonSchema\Constraints\UndefinedConstraint` |

###### `check` (`JsonSchema\Validator`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller               | Location                 |
| -----: | ---------: | -----: | -----------------: | ----: | -------------------- | ------------------------ |
|  -1.0% | -8.171 KiB | 100.0% |  843 KiB → 835 KiB |     1 | `validateJsonSchema` | `Composer\Json\JsonFile` |

###### `validate` (`JsonSchema\Validator`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller  | Location               |
| -----: | ---------: | -----: | -----------------: | ----: | ------- | ---------------------- |
|  -1.0% | -8.171 KiB | 100.0% |  843 KiB → 835 KiB |     1 | `check` | `JsonSchema\Validator` |

###### `check` (`JsonSchema\Constraints\UndefinedConstraint`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller           | Location                            |
| -----: | ---------: | -----: | -----------------: | ----: | ---------------- | ----------------------------------- |
|  -2.1% | -7.796 KiB | 100.0% |  372 KiB → 364 KiB |    45 | `checkUndefined` | `JsonSchema\Constraints\Constraint` |

##### Callees

Callees with the largest change in contribution to each function's total peak memory growth. Inlining can make callee attribution imprecise.

###### `__construct` (`Composer\Util\Http\CurlDownloader`)

| Change |        Delta |             % | Peak memory growth | Calls | Callee      | Location                        |
| -----: | -----------: | ------------: | -----------------: | ----: | ----------- | ------------------------------- |
|    new | +560.781 KiB | 0.0% → 100.0% |      0 B → 561 KiB |     1 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `getChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |        Delta |             % | Peak memory growth |     Calls | Callee        | Location                                                           |
| -----: | -----------: | ------------: | -----------------: | --------: | ------------- | ------------------------------------------------------------------ |
|    new | +149.921 KiB | 0.0% → 100.0% |      0 B → 150 KiB | 149 → 150 | `__construct` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `getLoader` (`ComposerAutoloaderInitComposerPhar1724333316`)

| Change |       Delta |             % | Peak memory growth | Calls | Callee                                                                | Location                                          |
| -----: | ----------: | ------------: | -----------------: | ----: | --------------------------------------------------------------------- | ------------------------------------------------- |
| +18.4% | +23.031 KiB | 59.3% → 63.3% |  125 KiB → 148 KiB |    10 | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `ComposerAutoloaderInitComposerPhar1724333316:35` |

###### `includeIfExists` (`<unknown>`)

| Change |       Delta |             % | Peak memory growth | Calls | Callee      | Location                                       |
| -----: | ----------: | ------------: | -----------------: | ----: | ----------- | ---------------------------------------------- |
| +10.9% | +23.031 KiB | 93.9% → 94.5% |  211 KiB → 234 KiB |     1 | `getLoader` | `ComposerAutoloaderInitComposerPhar1724333316` |

###### `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` (`ComposerAutoloaderInitComposerPhar1724333316:35`)

| Change |       Delta |             % |  Peak memory growth | Calls | Callee                                    | Location    |
| -----: | ----------: | ------------: | ------------------: | ----: | ----------------------------------------- | ----------- |
| +65.8% | +21.234 KiB | 25.8% → 36.2% | 32.3 KiB → 53.5 KiB |     1 | `load::polyfill-mbstring/bootstrap80.php` | `<unknown>` |
|  +1.9% |  +1.796 KiB | 74.2% → 63.8% | 92.7 KiB → 94.5 KiB |     1 | `load::polyfill-mbstring/bootstrap.php`   | `<unknown>` |

###### `validateTypes` (`JsonSchema\Constraints\UndefinedConstraint`)

|    Change |       Delta |             % |  Peak memory growth | Calls | Callee         | Location                            |
| --------: | ----------: | ------------: | ------------------: | ----: | -------------- | ----------------------------------- |
| +13870.2% | +50.929 KiB |  0.1% → 18.6% |    376 B → 51.3 KiB |    45 | `getTypeCheck` | `JsonSchema\Constraints\Constraint` |
|    +62.3% | +29.203 KiB | 18.3% → 27.6% | 46.9 KiB → 76.1 KiB |     1 | `loadClass`    | `Composer\Autoload\ClassLoader`     |
|    -23.0% |  -9.203 KiB | 15.6% → 11.2% |   40 KiB → 30.8 KiB |     1 | `checkArray`   | `JsonSchema\Constraints\Constraint` |
|     -3.5% |  -7.164 KiB | 80.9% → 72.4% |   207 KiB → 200 KiB |    42 | `checkObject`  | `JsonSchema\Constraints\Constraint` |
|     -1.5% |  -1.265 KiB | 32.2% → 29.4% |   82.3 KiB → 81 KiB |     2 | `checkString`  | `JsonSchema\Constraints\Constraint` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change |      Delta |             % | Peak memory growth | Calls | Callee                  | Location                                        |
| -----: | ---------: | ------------: | -----------------: | ----: | ----------------------- | ----------------------------------------------- |
|  +2.4% |  +7.57 KiB | 22.6% → 22.8% |  318 KiB → 325 KiB |     1 | `guessVersion`          | `Composer\Package\Version\VersionGuesser`       |
|  +4.4% | +6.257 KiB | 10.1% → 10.4% |  142 KiB → 148 KiB |     1 | `load`                  | `Composer\Package\Loader\ArrayLoader`           |
|  +0.8% | +4.656 KiB | 41.4% → 41.2% |  584 KiB → 588 KiB |     1 | `defaultRepos`          | `Composer\Repository\RepositoryFactory`         |
|  +0.6% |     +624 B |   7.6% → 7.5% |            107 KiB |     1 | `hasPackageNamingError` | `Composer\Package\Loader\ValidatingArrayLoader` |

###### `next` (`FilterIterator`)

|  Change |        Delta |             % | Peak memory growth |         Calls | Callee        | Location                                                           |
| ------: | -----------: | ------------: | -----------------: | ------------: | ------------- | ------------------------------------------------------------------ |
|     new | +149.921 KiB | 0.0% → 100.0% |      0 B → 150 KiB |     146 → 147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| removed |  -134.14 KiB | 100.0% → 0.0% |      134 KiB → 0 B |     685 → 691 | `key`         | `FilesystemIterator`                                               |
|  +11.8% |  +15.781 KiB |        100.0% |  134 KiB → 150 KiB | 2,179 → 2,198 | `next`        | `FilterIterator`                                                   |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Callee         | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | -------------- | --------------------------------------- |
|  +0.2% | +10.75 KiB | 100.0% | 6.41 MiB → 6.42 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Callee | Location                                    |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | ------------------------------------------- |
|  +0.2% | +10.75 KiB | 100.0% | 6.41 MiB → 6.42 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |      Delta |     % | Peak memory growth | Calls | Callee       | Location                               |
| -----: | ---------: | ----: | -----------------: | ----: | ------------ | -------------------------------------- |
|  +0.4% | +5.976 KiB | 21.5% |           1.38 MiB |     1 | `execute`    | `Composer\Command\DumpAutoloadCommand` |
|  +0.1% | +4.773 KiB | 78.5% |           5.04 MiB |     1 | `initialize` | `Composer\Command\BaseCommand`         |

###### `doRun` (`Composer\Console\Application`)

| Change |       Delta |             % |  Peak memory growth | Calls | Callee      | Location                                |
| -----: | ----------: | ------------: | ------------------: | ----: | ----------- | --------------------------------------- |
|  +0.2% |  +10.75 KiB | 65.5% → 65.6% | 6.41 MiB → 6.42 MiB |     1 | `doRun`     | `Symfony\Component\Console\Application` |
|  -0.4% | -10.398 KiB | 26.2% → 26.1% | 2.56 MiB → 2.55 MiB |     2 | `find`      | `Symfony\Component\Console\Application` |
|  +1.1% |   +8.82 KiB |          8.3% |   828 KiB → 836 KiB |     9 | `loadClass` | `Composer\Autoload\ClassLoader`         |

###### `run` (`Composer\Console\Application`)

| Change |      Delta |      % | Peak memory growth | Calls | Callee | Location                                |
| -----: | ---------: | -----: | -----------------: | ----: | ------ | --------------------------------------- |
|  +0.1% | +9.171 KiB | 100.0% |           9.79 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % | Peak memory growth | Calls | Callee  | Location                       |
| -----: | ---------: | -----: | -----------------: | ----: | ------- | ------------------------------ |
|  +0.1% | +9.171 KiB | 100.0% |           9.79 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `guessGitVersion` (`Composer\Package\Version\VersionGuesser`)

|  Change |      Delta |             % |  Peak memory growth | Calls | Callee      | Location                        |
| ------: | ---------: | ------------: | ------------------: | ----: | ----------- | ------------------------------- |
| +105.9% | +7.531 KiB |   2.2% → 4.5% | 7.11 KiB → 14.6 KiB |     1 | `loadClass` | `Composer\Autoload\ClassLoader` |
|     ~0% |      +40 B | 97.8% → 95.5% |             311 KiB |     2 | `execute`   | `Composer\Util\ProcessExecutor` |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |     Delta |      % | Peak memory growth | Calls | Callee            | Location                                  |
| -----: | --------: | -----: | -----------------: | ----: | ----------------- | ----------------------------------------- |
|  +2.4% | +7.57 KiB | 100.0% |  318 KiB → 325 KiB |     1 | `guessGitVersion` | `Composer\Package\Version\VersionGuesser` |

###### `createDownloadManager` (`Composer\Factory`)

| Change |      Delta |      % | Peak memory growth | Calls | Callee      | Location                        |
| -----: | ---------: | -----: | -----------------: | ----: | ----------- | ------------------------------- |
|  +1.3% | +6.937 KiB | 100.0% |  534 KiB → 541 KiB |    13 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `createObject` (`Composer\Package\Loader\ArrayLoader`)

| Change |      Delta |      % | Peak memory growth | Calls | Callee      | Location                        |
| -----: | ---------: | -----: | -----------------: | ----: | ----------- | ------------------------------- |
|  +4.4% | +6.257 KiB | 100.0% |  142 KiB → 148 KiB | 1 → 2 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `load` (`Composer\Package\Loader\ArrayLoader`)

| Change |      Delta |      % | Peak memory growth | Calls | Callee         | Location                              |
| -----: | ---------: | -----: | -----------------: | ----: | -------------- | ------------------------------------- |
|  +4.4% | +6.257 KiB | 100.0% |  142 KiB → 148 KiB |     1 | `createObject` | `Composer\Package\Loader\ArrayLoader` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |      Delta |             % | Peak memory growth | Calls | Callee          | Location                                       |
| -----: | ---------: | ------------: | -----------------: | ----: | --------------- | ---------------------------------------------- |
|  +1.2% | +5.359 KiB | 33.3% → 33.5% |  460 KiB → 466 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
|  +0.1% |     +632 B | 57.2% → 57.0% |  791 KiB → 792 KiB |     3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `__construct` (`Composer\Util\HttpDownloader`)

| Change |        Delta |            % | Peak memory growth | Calls | Callee        | Location                            |
| -----: | -----------: | -----------: | -----------------: | ----: | ------------- | ----------------------------------- |
| -88.7% | -634.132 KiB | 77.4% → 9.5% | 715 KiB → 81.2 KiB |     3 | `loadClass`   | `Composer\Autoload\ClassLoader`     |
|    new | +560.781 KiB | 0.0% → 65.9% |      0 B → 561 KiB |     1 | `__construct` | `Composer\Util\Http\CurlDownloader` |

###### `createHttpDownloader` (`Composer\Factory`)

| Change |       Delta |             % | Peak memory growth | Calls | Callee        | Location                        |
| -----: | ----------: | ------------: | -----------------: | ----: | ------------- | ------------------------------- |
|  -7.9% | -73.351 KiB | 92.6% → 92.0% |  925 KiB → 851 KiB |     1 | `__construct` | `Composer\Util\HttpDownloader`  |
|  +0.3% |      +248 B |   7.4% → 8.0% |  74 KiB → 74.3 KiB |     1 | `loadClass`   | `Composer\Autoload\ClassLoader` |

###### `handle` (`Composer\Util\ErrorHandler`)

| Change |       Delta |             % | Peak memory growth |   Calls | Callee       | Location                |
| -----: | ----------: | ------------: | -----------------: | ------: | ------------ | ----------------------- |
| -87.3% | -61.109 KiB | 93.3% → 97.4% |  70 KiB → 8.89 KiB | 47 → 15 | `writeError` | `Composer\IO\ConsoleIO` |

###### `writeError` (`Composer\IO\ConsoleIO`)

| Change |      Delta |             % |  Peak memory growth |   Calls | Callee    | Location                |
| -----: | ---------: | ------------: | ------------------: | ------: | --------- | ----------------------- |
| -87.3% | -60.75 KiB | 99.4% → 99.3% | 69.6 KiB → 8.83 KiB | 57 → 25 | `doWrite` | `Composer\IO\ConsoleIO` |

###### `doWrite` (`Composer\IO\ConsoleIO`)

| Change |       Delta |             % |  Peak memory growth |   Calls | Callee  | Location                                  |
| -----: | ----------: | ------------: | ------------------: | ------: | ------- | ----------------------------------------- |
| -87.3% | -59.859 KiB | 98.6% → 98.9% | 68.6 KiB → 8.73 KiB | 52 → 20 | `write` | `Symfony\Component\Console\Output\Output` |

###### `createInstanceFor` (`JsonSchema\Constraints\Factory`)

| Change |       Delta |              % | Peak memory growth | Calls | Callee      | Location                        |
| -----: | ----------: | -------------: | -----------------: | ----: | ----------- | ------------------------------- |
|  -5.2% | -17.632 KiB | 88.8% → 100.0% |  340 KiB → 322 KiB |     8 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `write` (`Symfony\Component\Console\Output\Output`)

|  Change |       Delta |             % |  Peak memory growth |   Calls | Callee    | Location                                              |
| ------: | ----------: | ------------: | ------------------: | ------: | --------- | ----------------------------------------------------- |
|  -86.9% | -55.242 KiB | 92.7% → 95.5% | 63.6 KiB → 8.34 KiB | 52 → 20 | `format`  | `Symfony\Component\Console\Formatter\OutputFormatter` |
| removed |  -1.671 KiB |   2.4% → 0.0% |      1.67 KiB → 0 B | 52 → 20 | `doWrite` | `Symfony\Component\Console\Output\BufferedOutput`     |

###### `format` (`Symfony\Component\Console\Formatter\OutputFormatter`)

| Change |       Delta |             % |  Peak memory growth |   Calls | Callee          | Location                                              |
| -----: | ----------: | ------------: | ------------------: | ------: | --------------- | ----------------------------------------------------- |
| -86.9% | -54.039 KiB | 97.8% → 97.4% | 62.2 KiB → 8.13 KiB | 52 → 20 | `formatAndWrap` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `formatAndWrap` (`Symfony\Component\Console\Formatter\OutputFormatter`)

| Change |       Delta |             % |  Peak memory growth |    Calls | Callee              | Location                                              |
| -----: | ----------: | ------------: | ------------------: | -------: | ------------------- | ----------------------------------------------------- |
| -84.7% | -36.101 KiB | 68.6% → 80.4% | 42.6 KiB → 6.53 KiB |  52 → 20 | `preg_match_all`    | `<unknown>`                                           |
| -89.5% |  -4.796 KiB |   8.6% → 6.9% |    5.36 KiB → 576 B | 256 → 96 | `applyCurrentStyle` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `validateJsonSchema` (`Composer\Json\JsonFile`)

| Change |       Delta |             % | Peak memory growth | Calls | Callee        | Location                                |
| -----: | ----------: | ------------: | -----------------: | ----: | ------------- | --------------------------------------- |
| -11.4% | -11.429 KiB |  10.7% → 9.6% |   100 KiB → 89 KiB |     1 | `__construct` | `JsonSchema\Constraints\BaseConstraint` |
|  -1.0% |  -8.171 KiB | 89.3% → 90.4% |  843 KiB → 835 KiB |     1 | `check`       | `JsonSchema\Validator`                  |

###### `validateSchema` (`Composer\Json\JsonFile`)

| Change |       Delta |      % | Peak memory growth | Calls | Callee               | Location                 |
| -----: | ----------: | -----: | -----------------: | ----: | -------------------- | ------------------------ |
|  -2.1% | -19.601 KiB | 100.0% |  943 KiB → 924 KiB |     1 | `validateJsonSchema` | `Composer\Json\JsonFile` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |       Delta |             % | Peak memory growth |     Calls | Callee                 | Location    |
| -----: | ----------: | ------------: | -----------------: | --------: | ---------------------- | ----------- |
|  -4.6% | -15.781 KiB | 90.2% → 89.8% |  343 KiB → 328 KiB | 654 → 660 | `php_strip_whitespace` | `<unknown>` |

###### `__construct` (`JsonSchema\Constraints\BaseConstraint`)

| Change |       Delta |             % |  Peak memory growth | Calls | Callee        | Location                         |
| -----: | ----------: | ------------: | ------------------: | ----: | ------------- | -------------------------------- |
| -30.5% | -10.554 KiB | 34.5% → 27.0% | 34.6 KiB → 24.1 KiB |     2 | `loadClass`   | `Composer\Autoload\ClassLoader`  |
|  -1.3% |      -896 B | 65.5% → 73.0% |   65.8 KiB → 65 KiB |     1 | `__construct` | `JsonSchema\Constraints\Factory` |

###### `load::Constraints/CollectionConstraint.php` (`<unknown>`)

|  Change |      Delta |            % | Peak memory growth | Calls | Callee   | Location                     |
| ------: | ---------: | -----------: | -----------------: | ----: | -------- | ---------------------------- |
| removed | -6.296 KiB | 15.7% → 0.0% |      6.3 KiB → 0 B | 2 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/Constraint.php` (`<unknown>`)

|  Change |       Delta |            % | Peak memory growth | Calls | Callee   | Location                     |
| ------: | ----------: | -----------: | -----------------: | ----: | -------- | ---------------------------- |
| removed | -15.242 KiB | 56.9% → 0.0% |     15.2 KiB → 0 B | 9 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/ObjectConstraint.php` (`<unknown>`)

|  Change |       Delta |            % | Peak memory growth | Calls | Callee   | Location                     |
| ------: | ----------: | -----------: | -----------------: | ----: | -------- | ---------------------------- |
| removed | -14.328 KiB | 34.9% → 0.0% |     14.3 KiB → 0 B | 5 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/Factory.php` (`<unknown>`)

|  Change |      Delta |            % | Peak memory growth | Calls | Callee   | Location                     |
| ------: | ---------: | -----------: | -----------------: | ----: | -------- | ---------------------------- |
| removed | -4.359 KiB | 57.9% → 0.0% |     4.36 KiB → 0 B | 2 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/SchemaConstraint.php` (`<unknown>`)

|  Change |      Delta |            % | Peak memory growth | Calls | Callee   | Location                     |
| ------: | ---------: | -----------: | -----------------: | ----: | -------- | ---------------------------- |
| removed | -4.156 KiB | 13.8% → 0.0% |     4.16 KiB → 0 B | 1 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/FormatConstraint.php` (`<unknown>`)

|  Change |      Delta |           % | Peak memory growth | Calls | Callee   | Location                     |
| ------: | ---------: | ----------: | -----------------: | ----: | -------- | ---------------------------- |
| removed | -4.156 KiB | 6.7% → 0.0% |     4.16 KiB → 0 B | 1 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/StringConstraint.php` (`<unknown>`)

|  Change |      Delta |            % | Peak memory growth | Calls | Callee   | Location                     |
| ------: | ---------: | -----------: | -----------------: | ----: | -------- | ---------------------------- |
| removed | -4.156 KiB | 20.9% → 0.0% |     4.16 KiB → 0 B | 1 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/TypeConstraint.php` (`<unknown>`)

|  Change |      Delta |            % | Peak memory growth | Calls | Callee   | Location                     |
| ------: | ---------: | -----------: | -----------------: | ----: | -------- | ---------------------------- |
| removed | -4.156 KiB | 11.0% → 0.0% |     4.16 KiB → 0 B | 1 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `load::Constraints/UndefinedConstraint.php` (`<unknown>`)

|  Change |      Delta |           % | Peak memory growth | Calls | Callee   | Location                     |
| ------: | ---------: | ----------: | -----------------: | ----: | -------- | ---------------------------- |
| removed | -4.218 KiB | 3.9% → 0.0% |     4.22 KiB → 0 B | 1 → 0 | `handle` | `Composer\Util\ErrorHandler` |

###### `find` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |  Peak memory growth | Calls | Callee | Location                                |
| -----: | ----------: | -----: | ------------------: | ----: | ------ | --------------------------------------- |
|  -0.4% | -10.398 KiB | 100.0% | 2.56 MiB → 2.55 MiB |     3 | `init` | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change |       Delta |             % |  Peak memory growth | Calls | Callee               | Location                                    |
| -----: | ----------: | ------------: | ------------------: | ----: | -------------------- | ------------------------------------------- |
|  -0.6% | -13.375 KiB | 87.8% → 87.7% | 2.23 MiB → 2.21 MiB |    31 | `loadClass`          | `Composer\Autoload\ClassLoader`             |
|  +2.9% |  +2.851 KiB |   3.8% → 3.9% |  97.6 KiB → 100 KiB |    30 | `__construct`        | `Symfony\Component\Console\Command\Command` |
|    ~0% |       -32 B |          8.4% |             218 KiB |     1 | `getDefaultCommands` | `Symfony\Component\Console\Application`     |

###### `init` (`Symfony\Component\Console\Application`)

| Change |       Delta |     % |  Peak memory growth | Calls | Callee               | Location                       |
| -----: | ----------: | ----: | ------------------: | ----: | -------------------- | ------------------------------ |
|  -0.4% | -10.398 KiB | 98.9% | 2.54 MiB → 2.53 MiB |     1 | `getDefaultCommands` | `Composer\Console\Application` |

###### `checkArray` (`JsonSchema\Constraints\Constraint`)

| Change |      Delta |      % | Peak memory growth | Calls | Callee              | Location                         |
| -----: | ---------: | -----: | -----------------: | ----: | ------------------- | -------------------------------- |
| -23.0% | -9.203 KiB | 100.0% |  40 KiB → 30.8 KiB |     1 | `createInstanceFor` | `JsonSchema\Constraints\Factory` |

###### `check` (`JsonSchema\Validator`)

| Change |      Delta |      % | Peak memory growth | Calls | Callee     | Location               |
| -----: | ---------: | -----: | -----------------: | ----: | ---------- | ---------------------- |
|  -1.0% | -8.171 KiB | 100.0% |  843 KiB → 835 KiB |     1 | `validate` | `JsonSchema\Validator` |

###### `validate` (`JsonSchema\Validator`)

| Change |      Delta |           % |  Peak memory growth | Calls | Callee              | Location                                  |
| -----: | ---------: | ----------: | ------------------: | ----: | ------------------- | ----------------------------------------- |
|  -0.9% | -7.476 KiB |       94.3% |   795 KiB → 787 KiB |     1 | `check`             | `JsonSchema\Constraints\SchemaConstraint` |
|  -2.3% |     -712 B | 3.6% → 3.5% | 30.1 KiB → 29.4 KiB |     1 | `createInstanceFor` | `JsonSchema\Constraints\Factory`          |

###### `check` (`JsonSchema\Constraints\UndefinedConstraint`)

| Change |       Delta |             % |  Peak memory growth | Calls | Callee                     | Location                                     |
| -----: | ----------: | ------------: | ------------------: | ----: | -------------------------- | -------------------------------------------- |
|  +7.8% | +19.984 KiB | 68.8% → 75.8% |   256 KiB → 276 KiB |    45 | `validateTypes`            | `JsonSchema\Constraints\UndefinedConstraint` |
|  -0.7% |      -648 B | 23.2% → 23.5% | 86.1 KiB → 85.5 KiB |    45 | `validateCommonProperties` | `JsonSchema\Constraints\UndefinedConstraint` |
