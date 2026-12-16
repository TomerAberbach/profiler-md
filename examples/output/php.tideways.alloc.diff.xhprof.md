# Wall time, allocated heap, allocation, and deallocation profile diff

Spent 317.0ms → 328.9ms (+11.93ms, +3.8%), allocated 1.18 GiB → 1.19 GiB (+4.573 MiB, +0.4%), recorded 1,114,992 → 1,129,141 allocations (+14,149 allocations, +1.3%), and recorded 1,086,771 → 1,100,858 deallocations (+14,087 deallocations, +1.3%).

| Category         | Change |   Delta |             % |              Time |                Size |       Allocations |     Deallocations |
| ---------------- | -----: | ------: | ------------: | ----------------: | ------------------: | ----------------: | ----------------: |
| Ours             |  +3.2% | +7.02ms | 68.9% → 68.5% | 218.4ms → 225.4ms | 1.11 GiB → 1.12 GiB | 555,788 → 562,528 | 881,751 → 894,225 |
| Standard library |  +5.0% | +4.91ms | 31.1% → 31.4% |  98.5ms → 103.4ms | 72.9 MiB → 73.8 MiB | 559,006 → 566,415 | 204,860 → 206,473 |
| Unknown          |  +7.5% | +5.00µs |         <0.1% |             0.1ms |            93.6 KiB |               197 |               160 |
| Native           |   0.0% |     0ms |         <0.1% |             1.0µs |               128 B |                 1 |                 0 |

## Wall time

### Hottest functions

#### Self time

##### Regressions

Functions with the largest increase in wall time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |   Delta |             % |            Time | Function                | Location                                    |
| -----: | ------: | ------------: | --------------: | ----------------------- | ------------------------------------------- |
|  +6.8% | +3.06ms | 14.1% → 14.5% | 44.7ms → 47.8ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
| +15.4% | +2.89ms |   5.9% → 6.6% | 18.7ms → 21.6ms | `preg_match`            | `<unknown>`                                 |
| +64.9% | +1.79ms |   0.9% → 1.4% |   2.8ms → 4.6ms | `strlen`                | `<unknown>`                                 |
|  +7.4% | +1.62ms |   7.0% → 7.2% | 22.0ms → 23.6ms | `match`                 | `Composer\Pcre\Preg`                        |
|  +8.2% | +0.92ms |   3.5% → 3.7% | 11.2ms → 12.1ms | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +2.8% | +0.87ms |   9.7% → 9.6% | 30.7ms → 31.6ms | `matchStrictGroups`     | `Composer\Pcre\Preg`                        |
| +28.6% | +0.64ms |   0.7% → 0.9% |   2.2ms → 2.9ms | `substr`                | `<unknown>`                                 |
| +77.0% | +0.60ms |   0.2% → 0.4% |   0.8ms → 1.4ms | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`       |
|  +1.6% | +0.58ms | 11.4% → 11.1% | 36.1ms → 36.7ms | `php_strip_whitespace`  | `<unknown>`                                 |
|  +3.4% | +0.43ms |   4.1% → 4.0% | 12.9ms → 13.3ms | `pregMatch`             | `Composer\Pcre\Preg`                        |
|  +6.8% | +0.34ms |          1.6% |   4.9ms → 5.3ms | `enforceNonNullMatches` | `Composer\Pcre\Preg`                        |
| +31.3% | +0.30ms |   0.3% → 0.4% |   1.0ms → 1.3ms | `strpos`                | `<unknown>`                                 |
|  +9.0% | +0.24ms |   0.8% → 0.9% |   2.6ms → 2.9ms | `findShortestPath`      | `Composer\Util\Filesystem`                  |
|  +2.9% | +0.22ms |          2.4% |   7.5ms → 7.7ms | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +7.4% | +0.14ms |          0.6% |   1.9ms → 2.0ms | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`  |
| +37.7% | +0.13ms |          0.1% |   0.3ms → 0.5ms | `dirname`               | `<unknown>`                                 |
|  +5.6% | +0.13ms |          0.7% |   2.2ms → 2.4ms | `stream_get_contents`   | `<unknown>`                                 |
| +18.0% | +0.12ms |          0.2% |   0.7ms → 0.8ms | `var_export`            | `<unknown>`                                 |
|  +3.9% | +0.10ms |          0.8% |   2.6ms → 2.8ms | `normalizePath`         | `Composer\Util\Filesystem`                  |
|  +3.9% | +0.10ms |          0.8% |   2.4ms → 2.5ms | `next`                  | `FilterIterator`                            |

###### Ours

| Change |    Delta |             % |            Time | Function                | Location                                                       |
| -----: | -------: | ------------: | --------------: | ----------------------- | -------------------------------------------------------------- |
|  +6.8% |  +3.06ms | 14.1% → 14.5% | 44.7ms → 47.8ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  +7.4% |  +1.62ms |   7.0% → 7.2% | 22.0ms → 23.6ms | `match`                 | `Composer\Pcre\Preg`                                           |
|  +8.2% |  +0.92ms |   3.5% → 3.7% | 11.2ms → 12.1ms | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  +2.8% |  +0.87ms |   9.7% → 9.6% | 30.7ms → 31.6ms | `matchStrictGroups`     | `Composer\Pcre\Preg`                                           |
| +77.0% |  +0.60ms |   0.2% → 0.4% |   0.8ms → 1.4ms | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                          |
|  +3.4% |  +0.43ms |   4.1% → 4.0% | 12.9ms → 13.3ms | `pregMatch`             | `Composer\Pcre\Preg`                                           |
|  +6.8% |  +0.34ms |          1.6% |   4.9ms → 5.3ms | `enforceNonNullMatches` | `Composer\Pcre\Preg`                                           |
|  +9.0% |  +0.24ms |   0.8% → 0.9% |   2.6ms → 2.9ms | `findShortestPath`      | `Composer\Util\Filesystem`                                     |
|  +2.9% |  +0.22ms |          2.4% |   7.5ms → 7.7ms | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  +7.4% |  +0.14ms |          0.6% |   1.9ms → 2.0ms | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  +3.9% |  +0.10ms |          0.8% |   2.6ms → 2.8ms | `normalizePath`         | `Composer\Util\Filesystem`                                     |
|  +3.5% |  +0.08ms |          0.7% |   2.2ms → 2.3ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  +7.2% |  +0.07ms |          0.3% |   0.9ms → 1.0ms | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`                          |
|  +6.5% |  +0.06ms |          0.3% |           0.9ms | `{closure}`             | `<unknown>`                                                    |
|  +8.6% |  +0.05ms |          0.2% |           0.6ms | `isMatch`               | `Composer\Pcre\Preg`                                           |
|  +5.8% | +48.00µs |          0.3% |   0.8ms → 0.9ms | `replaceCallback`       | `Composer\Pcre\Preg`                                           |
|  +7.7% | +47.00µs |          0.2% |   0.6ms → 0.7ms | `current`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
| +11.1% | +45.00µs |          0.1% |           0.4ms | `dump`                  | `Composer\Autoload\AutoloadGenerator`                          |
| +16.7% | +45.00µs |          0.1% |           0.3ms | `peek`                  | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  +4.0% | +43.00µs |          0.3% |           1.1ms | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`                 |

###### Standard library

| Change |    Delta |             % |            Time | Function               | Location             |
| -----: | -------: | ------------: | --------------: | ---------------------- | -------------------- |
| +15.4% |  +2.89ms |   5.9% → 6.6% | 18.7ms → 21.6ms | `preg_match`           | `<unknown>`          |
| +64.9% |  +1.79ms |   0.9% → 1.4% |   2.8ms → 4.6ms | `strlen`               | `<unknown>`          |
| +28.6% |  +0.64ms |   0.7% → 0.9% |   2.2ms → 2.9ms | `substr`               | `<unknown>`          |
|  +1.6% |  +0.58ms | 11.4% → 11.1% | 36.1ms → 36.7ms | `php_strip_whitespace` | `<unknown>`          |
| +31.3% |  +0.30ms |   0.3% → 0.4% |   1.0ms → 1.3ms | `strpos`               | `<unknown>`          |
| +37.7% |  +0.13ms |          0.1% |   0.3ms → 0.5ms | `dirname`              | `<unknown>`          |
|  +5.6% |  +0.13ms |          0.7% |   2.2ms → 2.4ms | `stream_get_contents`  | `<unknown>`          |
| +18.0% |  +0.12ms |          0.2% |   0.7ms → 0.8ms | `var_export`           | `<unknown>`          |
|  +3.9% |  +0.10ms |          0.8% |   2.4ms → 2.5ms | `next`                 | `FilterIterator`     |
| +63.1% |  +0.09ms |  <0.1% → 0.1% |   0.1ms → 0.2ms | `getFilename`          | `DirectoryIterator`  |
| +85.7% |  +0.08ms |  <0.1% → 0.1% |   0.1ms → 0.2ms | `is_scalar`            | `<unknown>`          |
|  +0.6% |  +0.07ms |   3.2% → 3.1% |          10.3ms | `preg_match_all`       | `<unknown>`          |
|  +5.2% |  +0.06ms |   0.3% → 0.4% |   1.1ms → 1.2ms | `explode`              | `<unknown>`          |
| +13.8% |  +0.06ms |          0.1% |   0.4ms → 0.5ms | `next`                 | `DirectoryIterator`  |
| +58.9% |  +0.05ms |         <0.1% |           0.1ms | `key`                  | `FilesystemIterator` |
|  +8.3% |  +0.05ms |          0.2% |           0.6ms | `strtr`                | `<unknown>`          |
| +25.4% | +45.00µs |          0.1% |           0.2ms | `__construct`          | `SplFileInfo`        |
|  +2.7% | +44.00µs |          0.5% |           1.7ms | `realpath`             | `<unknown>`          |
| +16.4% | +42.00µs |          0.1% |           0.3ms | `pathinfo`             | `<unknown>`          |
| +60.0% | +39.00µs |         <0.1% |           0.1ms | `isDir`                | `SplFileInfo`        |

##### Improvements

Functions with the largest decrease in wall time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |    Delta |             % |            Time | Function                | Location                                        |
| -----: | -------: | ------------: | --------------: | ----------------------- | ----------------------------------------------- |
|  -5.0% |  -1.80ms | 11.4% → 10.4% | 36.1ms → 34.3ms | `{closure}`             | `Composer\Autoload`                             |
| -43.0% |  -0.68ms |   0.5% → 0.3% |   1.6ms → 0.9ms | `openssl_x509_parse`    | `<unknown>`                                     |
| -21.4% |  -0.67ms |   1.0% → 0.7% |   3.1ms → 2.5ms | `stream_select`         | `<unknown>`                                     |
| -18.9% |  -0.60ms |   1.0% → 0.8% |   3.2ms → 2.6ms | `proc_open`             | `<unknown>`                                     |
| -11.5% |  -0.25ms |   0.7% → 0.6% |   2.1ms → 1.9ms | `hasChildren`           | `RecursiveDirectoryIterator`                    |
| -21.4% |  -0.16ms |          0.2% |   0.8ms → 0.6ms | `file_exists`           | `<unknown>`                                     |
| -58.8% |  -0.10ms |  0.1% → <0.1% |   0.2ms → 0.1ms | `mkdir`                 | `<unknown>`                                     |
| -69.6% |  -0.08ms |         <0.1% |  0.1ms → 34.0µs | `is_readable`           | `<unknown>`                                     |
| -76.6% | -49.00µs |         <0.1% |  0.1ms → 15.0µs | `dispatchScript`        | `Composer\EventDispatcher\EventDispatcher`      |
|  -0.9% | -48.00µs |   1.7% → 1.6% |           5.2ms | `checkOffsetCapture`    | `Composer\Pcre\Preg`                            |
| -12.2% | -46.00µs |          0.1% |   0.4ms → 0.3ms | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                 |
| -14.9% | -45.00µs |          0.1% |           0.3ms | `file_get_contents`     | `<unknown>`                                     |
|  -7.4% | -41.00µs |          0.2% |   0.6ms → 0.5ms | `preg_replace_callback` | `<unknown>`                                     |
| -79.2% | -38.00µs |         <0.1% | 48.0µs → 10.0µs | `isRunning`             | `Symfony\Component\Process\Process`             |
| -20.2% | -37.00µs |  0.1% → <0.1% |   0.2ms → 0.1ms | `skipHeredoc`           | `Composer\ClassMapGenerator\PhpFileCleaner`     |
| -29.3% | -29.00µs |         <0.1% |           0.1ms | `get`                   | `Composer\Config`                               |
| -20.7% | -29.00µs |         <0.1% |           0.1ms | `findFile`              | `Composer\Autoload\ClassLoader`                 |
| -37.0% | -27.00µs |         <0.1% |  0.1ms → 46.0µs | `write`                 | `Symfony\Component\Process\Pipes\AbstractPipes` |
| -18.7% | -26.00µs |         <0.1% |           0.1ms | `readAndWrite`          | `Symfony\Component\Process\Pipes\UnixPipes`     |
| -57.8% | -26.00µs |         <0.1% | 45.0µs → 19.0µs | `wait`                  | `Symfony\Component\Process\Process`             |

###### Ours

| Change |    Delta |             % |            Time | Function                | Location                                              |
| -----: | -------: | ------------: | --------------: | ----------------------- | ----------------------------------------------------- |
|  -5.0% |  -1.80ms | 11.4% → 10.4% | 36.1ms → 34.3ms | `{closure}`             | `Composer\Autoload`                                   |
| -76.6% | -49.00µs |         <0.1% |  0.1ms → 15.0µs | `dispatchScript`        | `Composer\EventDispatcher\EventDispatcher`            |
|  -0.9% | -48.00µs |   1.7% → 1.6% |           5.2ms | `checkOffsetCapture`    | `Composer\Pcre\Preg`                                  |
| -12.2% | -46.00µs |          0.1% |   0.4ms → 0.3ms | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                       |
| -79.2% | -38.00µs |         <0.1% | 48.0µs → 10.0µs | `isRunning`             | `Symfony\Component\Process\Process`                   |
| -20.2% | -37.00µs |  0.1% → <0.1% |   0.2ms → 0.1ms | `skipHeredoc`           | `Composer\ClassMapGenerator\PhpFileCleaner`           |
| -29.3% | -29.00µs |         <0.1% |           0.1ms | `get`                   | `Composer\Config`                                     |
| -20.7% | -29.00µs |         <0.1% |           0.1ms | `findFile`              | `Composer\Autoload\ClassLoader`                       |
| -37.0% | -27.00µs |         <0.1% |  0.1ms → 46.0µs | `write`                 | `Symfony\Component\Process\Pipes\AbstractPipes`       |
| -18.7% | -26.00µs |         <0.1% |           0.1ms | `readAndWrite`          | `Symfony\Component\Process\Pipes\UnixPipes`           |
| -57.8% | -26.00µs |         <0.1% | 45.0µs → 19.0µs | `wait`                  | `Symfony\Component\Process\Process`                   |
| -22.0% | -22.00µs |         <0.1% |           0.1ms | `createComposer`        | `Composer\Factory`                                    |
| -13.0% | -20.00µs |         <0.1% |   0.2ms → 0.1ms | `updateStatus`          | `Symfony\Component\Process\Process`                   |
| -87.0% | -20.00µs |         <0.1% |  23.0µs → 3.0µs | `parseAutoloads`        | `Composer\Autoload\AutoloadGenerator`                 |
| -14.2% | -16.00µs |         <0.1% |           0.1ms | `__construct`           | `Composer\ClassMapGenerator\PhpFileCleaner`           |
| -31.3% | -15.00µs |         <0.1% | 48.0µs → 33.0µs | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
| -11.2% | -14.00µs |         <0.1% |           0.1ms | `contains`              | `Composer\ClassMapGenerator\FileList`                 |
| -44.8% | -13.00µs |         <0.1% | 29.0µs → 16.0µs | `validateProperties`    | `JsonSchema\Constraints\ObjectConstraint`             |
|  -4.0% | -12.00µs |          0.1% |           0.3ms | `start`                 | `Symfony\Component\Process\Process`                   |
|  -4.8% | -10.00µs |          0.1% |           0.2ms | `skipToPhp`             | `Composer\ClassMapGenerator\PhpFileCleaner`           |

###### Standard library

|  Change |    Delta |            % |            Time | Function                | Location                     |
| ------: | -------: | -----------: | --------------: | ----------------------- | ---------------------------- |
|  -43.0% |  -0.68ms |  0.5% → 0.3% |   1.6ms → 0.9ms | `openssl_x509_parse`    | `<unknown>`                  |
|  -21.4% |  -0.67ms |  1.0% → 0.7% |   3.1ms → 2.5ms | `stream_select`         | `<unknown>`                  |
|  -18.9% |  -0.60ms |  1.0% → 0.8% |   3.2ms → 2.6ms | `proc_open`             | `<unknown>`                  |
|  -11.5% |  -0.25ms |  0.7% → 0.6% |   2.1ms → 1.9ms | `hasChildren`           | `RecursiveDirectoryIterator` |
|  -21.4% |  -0.16ms |         0.2% |   0.8ms → 0.6ms | `file_exists`           | `<unknown>`                  |
|  -58.8% |  -0.10ms | 0.1% → <0.1% |   0.2ms → 0.1ms | `mkdir`                 | `<unknown>`                  |
|  -69.6% |  -0.08ms |        <0.1% |  0.1ms → 34.0µs | `is_readable`           | `<unknown>`                  |
|  -14.9% | -45.00µs |         0.1% |           0.3ms | `file_get_contents`     | `<unknown>`                  |
|   -7.4% | -41.00µs |         0.2% |   0.6ms → 0.5ms | `preg_replace_callback` | `<unknown>`                  |
|  -13.1% | -23.00µs | 0.1% → <0.1% |           0.2ms | `proc_get_status`       | `<unknown>`                  |
|   -1.6% | -17.00µs |         0.3% |           1.1ms | `__construct`           | `RecursiveDirectoryIterator` |
|  -28.9% | -13.00µs |        <0.1% | 45.0µs → 32.0µs | `is_array`              | `<unknown>`                  |
|  -28.9% | -11.00µs |        <0.1% | 38.0µs → 27.0µs | `strrpos`               | `<unknown>`                  |
|  -15.5% |  -9.00µs |        <0.1% |  0.1ms → 49.0µs | `is_file`               | `<unknown>`                  |
|  -15.3% |  -9.00µs |        <0.1% |           0.1ms | `fopen`                 | `<unknown>`                  |
| removed |  -9.00µs | <0.1% → 0.0% |     9.0µs → 0ms | `uniqid`                | `<unknown>`                  |
|  -81.8% |  -9.00µs |        <0.1% |  11.0µs → 2.0µs | `random_int`            | `<unknown>`                  |
| removed |  -8.00µs | <0.1% → 0.0% |     8.0µs → 0ms | `md5`                   | `<unknown>`                  |
|  -38.9% |  -7.00µs |        <0.1% | 18.0µs → 11.0µs | `getAttributes`         | `ReflectionClass`            |
|   -8.6% |  -6.00µs |        <0.1% |           0.1ms | `is_int`                | `<unknown>`                  |

#### Total time

##### Regressions

Functions with the largest increase in wall time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

| Change |    Delta |             % |              Time | Function              | Location                                       |
| -----: | -------: | ------------: | ----------------: | --------------------- | ---------------------------------------------- |
|  +5.8% | +15.12ms | 82.7% → 84.3% | 262.1ms → 277.2ms | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  +5.7% | +15.08ms | 82.8% → 84.3% | 262.3ms → 277.4ms | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  +5.6% | +13.54ms | 76.9% → 78.2% | 243.8ms → 257.3ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +6.0% | +13.34ms | 70.7% → 72.2% | 224.0ms → 237.3ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +7.1% | +12.41ms | 54.9% → 56.7% | 174.0ms → 186.5ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +3.8% | +11.93ms |        100.0% | 317.0ms → 328.9ms | `main()`              | `<unknown>`                                    |
|  +3.8% | +11.78ms | 98.5% → 98.6% | 312.4ms → 324.1ms | `run`                 | `Symfony\Component\Console\Application`        |
|  +3.8% | +11.78ms |         98.6% | 312.4ms → 324.1ms | `run`                 | `Composer\Console\Application`                 |
|  +3.8% | +11.64ms |         97.6% | 309.3ms → 321.0ms | `doRun`               | `Composer\Console\Application`                 |
|  +3.8% | +11.22ms | 93.3% → 93.4% | 295.8ms → 307.0ms | `doRun`               | `Symfony\Component\Console\Application`        |
|  +3.8% | +11.18ms |         93.3% | 295.7ms → 306.9ms | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  +3.8% | +11.18ms |         93.3% | 295.7ms → 306.9ms | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  +5.8% |  +6.72ms | 36.5% → 37.2% | 115.6ms → 122.4ms | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +5.6% |  +6.02ms | 33.8% → 34.4% | 107.3ms → 113.3ms | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  +6.6% |  +6.00ms | 28.9% → 29.6% |   91.5ms → 97.5ms | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  +8.5% |  +4.93ms | 18.3% → 19.1% |   58.0ms → 63.0ms | `match`               | `Composer\Pcre\Preg`                           |
| +10.9% |  +3.35ms |  9.7% → 10.4% |   30.9ms → 34.2ms | `pregMatch`           | `Composer\Pcre\Preg`                           |
| +15.4% |  +2.89ms |   5.9% → 6.6% |   18.7ms → 21.6ms | `preg_match`          | `<unknown>`                                    |
| +64.9% |  +1.79ms |   0.9% → 1.4% |     2.8ms → 4.6ms | `strlen`              | `<unknown>`                                    |
| +10.2% |  +1.45ms |   4.5% → 4.8% |   14.2ms → 15.6ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |

###### Ours

| Change |    Delta |             % |              Time | Function              | Location                                       |
| -----: | -------: | ------------: | ----------------: | --------------------- | ---------------------------------------------- |
|  +5.8% | +15.12ms | 82.7% → 84.3% | 262.1ms → 277.2ms | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  +5.7% | +15.08ms | 82.8% → 84.3% | 262.3ms → 277.4ms | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  +5.6% | +13.54ms | 76.9% → 78.2% | 243.8ms → 257.3ms | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +6.0% | +13.34ms | 70.7% → 72.2% | 224.0ms → 237.3ms | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +7.1% | +12.41ms | 54.9% → 56.7% | 174.0ms → 186.5ms | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +3.8% | +11.93ms |        100.0% | 317.0ms → 328.9ms | `main()`              | `<unknown>`                                    |
|  +3.8% | +11.78ms | 98.5% → 98.6% | 312.4ms → 324.1ms | `run`                 | `Symfony\Component\Console\Application`        |
|  +3.8% | +11.78ms |         98.6% | 312.4ms → 324.1ms | `run`                 | `Composer\Console\Application`                 |
|  +3.8% | +11.64ms |         97.6% | 309.3ms → 321.0ms | `doRun`               | `Composer\Console\Application`                 |
|  +3.8% | +11.22ms | 93.3% → 93.4% | 295.8ms → 307.0ms | `doRun`               | `Symfony\Component\Console\Application`        |
|  +3.8% | +11.18ms |         93.3% | 295.7ms → 306.9ms | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  +3.8% | +11.18ms |         93.3% | 295.7ms → 306.9ms | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  +5.8% |  +6.72ms | 36.5% → 37.2% | 115.6ms → 122.4ms | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +5.6% |  +6.02ms | 33.8% → 34.4% | 107.3ms → 113.3ms | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  +6.6% |  +6.00ms | 28.9% → 29.6% |   91.5ms → 97.5ms | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  +8.5% |  +4.93ms | 18.3% → 19.1% |   58.0ms → 63.0ms | `match`               | `Composer\Pcre\Preg`                           |
| +10.9% |  +3.35ms |  9.7% → 10.4% |   30.9ms → 34.2ms | `pregMatch`           | `Composer\Pcre\Preg`                           |
| +10.2% |  +1.45ms |   4.5% → 4.8% |   14.2ms → 15.6ms | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
| +10.8% |  +0.97ms |   2.8% → 3.0% |     9.0ms → 9.9ms | `findShortestPath`    | `Composer\Util\Filesystem`                     |
| +51.5% |  +0.73ms |   0.4% → 0.7% |     1.4ms → 2.1ms | `getStaticFile`       | `Composer\Autoload\AutoloadGenerator`          |

###### Standard library

| Change |    Delta |             % |            Time | Function               | Location             |
| -----: | -------: | ------------: | --------------: | ---------------------- | -------------------- |
| +15.4% |  +2.89ms |   5.9% → 6.6% | 18.7ms → 21.6ms | `preg_match`           | `<unknown>`          |
| +64.9% |  +1.79ms |   0.9% → 1.4% |   2.8ms → 4.6ms | `strlen`               | `<unknown>`          |
| +28.6% |  +0.64ms |   0.7% → 0.9% |   2.2ms → 2.9ms | `substr`               | `<unknown>`          |
|  +1.6% |  +0.58ms | 11.4% → 11.1% | 36.1ms → 36.7ms | `php_strip_whitespace` | `<unknown>`          |
|  +4.5% |  +0.45ms |          3.2% | 10.0ms → 10.4ms | `next`                 | `FilterIterator`     |
| +31.3% |  +0.30ms |   0.3% → 0.4% |   1.0ms → 1.3ms | `strpos`               | `<unknown>`          |
| +37.7% |  +0.13ms |          0.1% |   0.3ms → 0.5ms | `dirname`              | `<unknown>`          |
|  +5.6% |  +0.13ms |          0.7% |   2.2ms → 2.4ms | `stream_get_contents`  | `<unknown>`          |
| +18.0% |  +0.12ms |          0.2% |   0.7ms → 0.8ms | `var_export`           | `<unknown>`          |
| +63.1% |  +0.09ms |  <0.1% → 0.1% |   0.1ms → 0.2ms | `getFilename`          | `DirectoryIterator`  |
| +85.7% |  +0.08ms |  <0.1% → 0.1% |   0.1ms → 0.2ms | `is_scalar`            | `<unknown>`          |
|  +0.6% |  +0.07ms |   3.2% → 3.1% |          10.3ms | `preg_match_all`       | `<unknown>`          |
|  +5.2% |  +0.06ms |   0.3% → 0.4% |   1.1ms → 1.2ms | `explode`              | `<unknown>`          |
| +13.8% |  +0.06ms |          0.1% |   0.4ms → 0.5ms | `next`                 | `DirectoryIterator`  |
| +58.9% |  +0.05ms |         <0.1% |           0.1ms | `key`                  | `FilesystemIterator` |
|  +8.3% |  +0.05ms |          0.2% |           0.6ms | `strtr`                | `<unknown>`          |
| +25.4% | +45.00µs |          0.1% |           0.2ms | `__construct`          | `SplFileInfo`        |
|  +2.7% | +44.00µs |          0.5% |           1.7ms | `realpath`             | `<unknown>`          |
| +16.4% | +42.00µs |          0.1% |           0.3ms | `pathinfo`             | `<unknown>`          |
| +60.0% | +39.00µs |         <0.1% |           0.1ms | `isDir`                | `SplFileInfo`        |

##### Improvements

Functions with the largest decrease in wall time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

###### Ours

| Change |   Delta |             % |            Time | Function                    | Location                                    |
| -----: | ------: | ------------: | --------------: | --------------------------- | ------------------------------------------- |
| -11.7% | -3.90ms |  10.5% → 8.9% | 33.3ms → 29.4ms | `initialize`                | `Composer\Command\BaseCommand`              |
| -11.7% | -3.90ms |  10.5% → 8.9% | 33.2ms → 29.3ms | `create`                    | `Composer\Factory`                          |
| -11.7% | -3.90ms |  10.5% → 8.9% | 33.2ms → 29.3ms | `createComposer`            | `Composer\Factory`                          |
| -11.7% | -3.89ms |  10.5% → 8.9% | 33.2ms → 29.3ms | `tryComposer`               | `Composer\Command\BaseCommand`              |
| -11.7% | -3.89ms |  10.5% → 8.9% | 33.2ms → 29.3ms | `getComposer`               | `Composer\Console\Application`              |
|  -5.5% | -2.05ms | 11.9% → 10.8% | 37.6ms → 35.5ms | `loadClass`                 | `Composer\Autoload\ClassLoader`             |
|  -4.9% | -1.79ms | 11.5% → 10.5% | 36.4ms → 34.6ms | `{closure}`                 | `Composer\Autoload`                         |
| -17.2% | -1.38ms |   2.5% → 2.0% |   8.0ms → 6.6ms | `run`                       | `Symfony\Component\Process\Process`         |
| -15.2% | -1.35ms |   2.8% → 2.3% |   8.9ms → 7.5ms | `runProcess`                | `Composer\Util\ProcessExecutor`             |
| -14.8% | -1.34ms |   2.9% → 2.3% |   9.1ms → 7.7ms | `doExecute`                 | `Composer\Util\ProcessExecutor`             |
| -14.8% | -1.34ms |   2.9% → 2.3% |   9.1ms → 7.7ms | `execute`                   | `Composer\Util\ProcessExecutor`             |
| -13.5% | -1.34ms |   3.1% → 2.6% |   9.9ms → 8.6ms | `guessVersion`              | `Composer\Package\Version\VersionGuesser`   |
|  -8.7% | -1.24ms |   4.5% → 3.9% | 14.2ms → 13.0ms | `load`                      | `Composer\Package\Loader\RootPackageLoader` |
| -27.9% | -1.20ms |   1.4% → 0.9% |   4.3ms → 3.1ms | `createHttpDownloader`      | `Composer\Factory`                          |
| -28.8% | -1.13ms |   1.2% → 0.8% |   3.9ms → 2.8ms | `__construct`               | `Composer\Util\HttpDownloader`              |
| -13.1% | -0.81ms |   2.0% → 1.6% |   6.2ms → 5.4ms | `guessGitVersion`           | `Composer\Package\Version\VersionGuesser`   |
| -20.7% | -0.76ms |   1.2% → 0.9% |   3.7ms → 2.9ms | `wait`                      | `Symfony\Component\Process\Process`         |
| -36.5% | -0.74ms |   0.6% → 0.4% |   2.0ms → 1.3ms | `getTlsDefaults`            | `Composer\Util\StreamContextFactory`        |
| -40.3% | -0.72ms |   0.6% → 0.3% |   1.8ms → 1.1ms | `validateCaFile`            | `Composer\CaBundle\CaBundle`                |
| -38.8% | -0.72ms |   0.6% → 0.3% |   1.9ms → 1.1ms | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                |

###### Standard library

|  Change |    Delta |            % |            Time | Function                | Location                     |
| ------: | -------: | -----------: | --------------: | ----------------------- | ---------------------------- |
|  -43.0% |  -0.68ms |  0.5% → 0.3% |   1.6ms → 0.9ms | `openssl_x509_parse`    | `<unknown>`                  |
|  -21.4% |  -0.67ms |  1.0% → 0.7% |   3.1ms → 2.5ms | `stream_select`         | `<unknown>`                  |
|  -18.9% |  -0.60ms |  1.0% → 0.8% |   3.2ms → 2.6ms | `proc_open`             | `<unknown>`                  |
|  -11.5% |  -0.25ms |  0.7% → 0.6% |   2.1ms → 1.9ms | `hasChildren`           | `RecursiveDirectoryIterator` |
|  -21.4% |  -0.16ms |         0.2% |   0.8ms → 0.6ms | `file_exists`           | `<unknown>`                  |
|  -58.8% |  -0.10ms | 0.1% → <0.1% |   0.2ms → 0.1ms | `mkdir`                 | `<unknown>`                  |
|  -69.6% |  -0.08ms |        <0.1% |  0.1ms → 34.0µs | `is_readable`           | `<unknown>`                  |
|   -8.1% | -48.00µs |         0.2% |   0.6ms → 0.5ms | `preg_replace_callback` | `<unknown>`                  |
|  -14.3% | -44.00µs |         0.1% |           0.3ms | `file_get_contents`     | `<unknown>`                  |
|   -5.7% | -33.00µs |         0.2% |           0.6ms | `rewind`                | `FilterIterator`             |
|  -13.1% | -23.00µs | 0.1% → <0.1% |           0.2ms | `proc_get_status`       | `<unknown>`                  |
|   -1.6% | -17.00µs |         0.3% |           1.1ms | `__construct`           | `RecursiveDirectoryIterator` |
|  -28.9% | -13.00µs |        <0.1% | 45.0µs → 32.0µs | `is_array`              | `<unknown>`                  |
|  -28.9% | -11.00µs |        <0.1% | 38.0µs → 27.0µs | `strrpos`               | `<unknown>`                  |
|  -15.5% |  -9.00µs |        <0.1% |  0.1ms → 49.0µs | `is_file`               | `<unknown>`                  |
|  -15.3% |  -9.00µs |        <0.1% |           0.1ms | `fopen`                 | `<unknown>`                  |
| removed |  -9.00µs | <0.1% → 0.0% |     9.0µs → 0ms | `uniqid`                | `<unknown>`                  |
|  -81.8% |  -9.00µs |        <0.1% |  11.0µs → 2.0µs | `random_int`            | `<unknown>`                  |
| removed |  -8.00µs | <0.1% → 0.0% |     8.0µs → 0ms | `md5`                   | `<unknown>`                  |
|  -38.9% |  -7.00µs |        <0.1% | 18.0µs → 11.0µs | `getAttributes`         | `ReflectionClass`            |

##### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |    Delta |      % |              Time | Calls | Caller    | Location                               |
| -----: | -------: | -----: | ----------------: | ----: | --------- | -------------------------------------- |
|  +5.8% | +15.12ms | 100.0% | 262.1ms → 277.2ms |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |    Delta |      % |              Time | Calls | Caller | Location                                    |
| -----: | -------: | -----: | ----------------: | ----: | ------ | ------------------------------------------- |
|  +5.7% | +15.08ms | 100.0% | 262.3ms → 277.4ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |    Delta |      % |              Time | Calls | Caller | Location                              |
| -----: | -------: | -----: | ----------------: | ----: | ------ | ------------------------------------- |
|  +5.6% | +13.54ms | 100.0% | 243.8ms → 257.3ms |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |    Delta |      % |              Time |     Calls | Caller      | Location                                       |
| -----: | -------: | -----: | ----------------: | --------: | ----------- | ---------------------------------------------- |
|  +6.0% | +13.34ms | 100.0% | 224.0ms → 237.3ms | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |      % |              Time |     Calls | Caller        | Location                                   |
| -----: | -------: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
|  +7.1% | +12.41ms | 100.0% | 174.0ms → 186.5ms | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |              Time | Calls | Caller | Location                       |
| -----: | -------: | -----: | ----------------: | ----: | ------ | ------------------------------ |
|  +3.8% | +11.78ms | 100.0% | 312.4ms → 324.1ms |     1 | `run`  | `Composer\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |    Delta |      % |              Time | Calls | Caller   | Location    |
| -----: | -------: | -----: | ----------------: | ----: | -------- | ----------- |
|  +3.8% | +11.78ms | 100.0% | 312.4ms → 324.1ms |     1 | `main()` | `<unknown>` |

###### `doRun` (`Composer\Console\Application`)

| Change |    Delta |      % |              Time | Calls | Caller | Location                                |
| -----: | -------: | -----: | ----------------: | ----: | ------ | --------------------------------------- |
|  +3.8% | +11.64ms | 100.0% | 309.3ms → 321.0ms |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |              Time | Calls | Caller  | Location                       |
| -----: | -------: | -----: | ----------------: | ----: | ------- | ------------------------------ |
|  +3.8% | +11.22ms | 100.0% | 295.8ms → 307.0ms |     1 | `doRun` | `Composer\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |    Delta |      % |              Time | Calls | Caller         | Location                                |
| -----: | -------: | -----: | ----------------: | ----: | -------------- | --------------------------------------- |
|  +3.8% | +11.18ms | 100.0% | 295.7ms → 306.9ms |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |              Time | Calls | Caller  | Location                                |
| -----: | -------: | -----: | ----------------: | ----: | ------- | --------------------------------------- |
|  +3.8% | +11.18ms | 100.0% | 295.7ms → 306.9ms |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |   Delta |     % |              Time |             Calls | Caller        | Location                                    |
| -----: | ------: | ----: | ----------------: | ----------------: | ------------- | ------------------------------------------- |
|  +5.8% | +6.73ms | 99.8% | 115.4ms → 122.1ms | 107,437 → 109,466 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  -2.4% | -5.00µs |  0.2% |             0.2ms |                30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |   Delta |     % |              Time |             Calls | Caller            | Location                                       |
| -----: | ------: | ----: | ----------------: | ----------------: | ----------------- | ---------------------------------------------- |
|  +5.6% | +5.80ms | 97.3% | 104.4ms → 110.2ms | 107,467 → 109,496 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +7.2% | +0.15ms |  2.0% |     2.1ms → 2.3ms |     2,485 → 2,509 | `normalizePath`   | `Composer\Util\Filesystem`                     |
| +10.0% | +0.07ms |  0.7% |     0.7ms → 0.8ms |         654 → 660 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| -22.7% | -5.00µs | <0.1% |   22.0µs → 17.0µs |                 1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |   Delta |      % |            Time |             Calls | Caller                | Location             |
| -----: | ------: | -----: | --------------: | ----------------: | --------------------- | -------------------- |
|  +6.6% | +6.00ms | 100.0% | 91.5ms → 97.5ms | 110,607 → 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |   Delta |             % |            Time |             Calls | Caller              | Location             |
| -----: | ------: | ------------: | --------------: | ----------------: | ------------------- | -------------------- |
|  +8.6% | +4.80ms | 96.2% → 96.3% | 55.8ms → 60.6ms | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  +5.9% | +0.13ms |   3.8% → 3.7% |   2.2ms → 2.3ms |     4,135 → 4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |   Delta |      % |            Time |             Calls | Caller  | Location             |
| -----: | ------: | -----: | --------------: | ----------------: | ------- | -------------------- |
| +10.9% | +3.35ms | 100.0% | 30.9ms → 34.2ms | 114,742 → 116,846 | `match` | `Composer\Pcre\Preg` |

###### `preg_match` (`<unknown>`)

| Change |    Delta |             % |            Time |             Calls | Caller         | Location                                                       |
| -----: | -------: | ------------: | --------------: | ----------------: | -------------- | -------------------------------------------------------------- |
| +16.2% |  +2.92ms | 96.2% → 96.9% | 18.0ms → 20.9ms | 114,742 → 116,846 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
| -35.3% | -41.00µs |   0.6% → 0.3% |           0.1ms |                48 | `validateName` | `Symfony\Component\Console\Command\Command`                    |
|  +9.1% | +31.00µs |   1.8% → 1.7% |   0.3ms → 0.4ms |     1,342 → 1,354 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| -28.6% | -14.00µs |   0.3% → 0.2% | 49.0µs → 35.0µs |                12 | `isRegex`      | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| -21.9% |  -7.00µs |   0.2% → 0.1% | 32.0µs → 25.0µs |                 1 | `check`        | `JsonSchema\Constraints\StringConstraint`                      |

###### `strlen` (`<unknown>`)

|  Change |    Delta |             % |            Time |           Calls | Caller             | Location                                    |
| ------: | -------: | ------------: | --------------: | --------------: | ------------------ | ------------------------------------------- |
|  +66.5% |  +1.77ms | 96.4% → 97.4% |   2.7ms → 4.4ms | 90,259 → 91,802 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +20.8% | +11.00µs |   1.9% → 1.4% |           0.1ms |   1,851 → 1,869 | `findShortestPath` | `Composer\Util\Filesystem`                  |
|  +18.4% |  +7.00µs |   1.4% → 1.0% | 38.0µs → 45.0µs |       654 → 660 | `__construct`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|     new |  +3.00µs |   0.0% → 0.1% |     0ms → 3.0µs |              30 | `skipHeredoc`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
| removed |  -1.00µs |  <0.1% → 0.0% |     1.0µs → 0ms |               1 | `getAutoloadFile`  | `Composer\Autoload\AutoloadGenerator`       |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

| Change |   Delta |      % |            Time |     Calls | Caller | Location                              |
| -----: | ------: | -----: | --------------: | --------: | ------ | ------------------------------------- |
| +10.2% | +1.45ms | 100.0% | 14.2ms → 15.6ms | 618 → 624 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findShortestPath` (`Composer\Util\Filesystem`)

| Change |   Delta |      % |          Time |     Calls | Caller        | Location                              |
| -----: | ------: | -----: | ------------: | --------: | ------------- | ------------------------------------- |
| +10.8% | +0.97ms | 100.0% | 9.0ms → 9.9ms | 617 → 623 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

###### `getStaticFile` (`Composer\Autoload\AutoloadGenerator`)

| Change |   Delta |      % |          Time | Calls | Caller | Location                              |
| -----: | ------: | -----: | ------------: | ----: | ------ | ------------------------------------- |
| +51.5% | +0.73ms | 100.0% | 1.4ms → 2.1ms |     1 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `substr` (`<unknown>`)

| Change |    Delta |             % |            Time |           Calls | Caller                  | Location                                       |
| -----: | -------: | ------------: | --------------: | --------------: | ----------------------- | ---------------------------------------------- |
| +31.6% |  +0.59ms | 82.7% → 84.7% |   1.9ms → 2.4ms | 25,610 → 26,003 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| +52.4% | +22.00µs |   1.9% → 2.2% |  42.0µs → 0.1ms |       654 → 660 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +38.1% |  +8.00µs |   0.9% → 1.0% | 21.0µs → 29.0µs |       617 → 623 | `isAbsolutePath`        | `Composer\Util\Filesystem`                     |
| +12.7% |  +7.00µs |   2.5% → 2.2% |           0.1ms |             668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |
| +18.9% |  +7.00µs |   1.7% → 1.5% | 37.0µs → 44.0µs |       654 → 660 | `isAbsolutePath`        | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `php_strip_whitespace` (`<unknown>`)

| Change |   Delta |      % |            Time |     Calls | Caller        | Location                                   |
| -----: | ------: | -----: | --------------: | --------: | ------------- | ------------------------------------------ |
|  +1.6% | +0.58ms | 100.0% | 36.1ms → 36.7ms | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `next` (`FilterIterator`)

| Change |   Delta |             % |            Time |         Calls | Caller      | Location                                       |
| -----: | ------: | ------------: | --------------: | ------------: | ----------- | ---------------------------------------------- |
|  +4.5% | +0.45ms |        100.0% | 10.0ms → 10.4ms |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +4.1% | +0.37ms | 90.7% → 90.4% |   9.1ms → 9.4ms | 2,179 → 2,198 | `next`      | `FilterIterator`                               |

###### `strpos` (`<unknown>`)

| Change |    Delta |             % |          Time |         Calls | Caller             | Location                                       |
| -----: | -------: | ------------: | ------------: | ------------: | ------------------ | ---------------------------------------------- |
| +50.0% |  +0.10ms | 20.4% → 23.3% | 0.2ms → 0.3ms | 4,709 → 4,763 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| +20.2% |  +0.06ms | 32.7% → 29.9% | 0.3ms → 0.4ms | 4,970 → 5,018 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| +43.0% |  +0.06ms | 14.6% → 15.9% | 0.1ms → 0.2ms | 3,100 → 3,130 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
| +52.8% | +47.00µs |  9.2% → 10.7% |         0.1ms | 1,236 → 1,248 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator`          |
| +20.7% | +24.00µs | 12.0% → 11.0% |         0.1ms | 1,308 → 1,320 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `dirname` (`<unknown>`)

|  Change |   Delta |             % |          Time |         Calls | Caller                      | Location                              |
| ------: | ------: | ------------: | ------------: | ------------: | --------------------------- | ------------------------------------- |
|  +38.8% | +0.13ms | 98.6% → 99.4% | 0.3ms → 0.5ms | 4,709 → 4,763 | `findShortestPath`          | `Composer\Util\Filesystem`            |
|  -66.7% | -2.00µs |   0.9% → 0.2% | 3.0µs → 1.0µs |            14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`          |
| removed | -1.00µs |   0.3% → 0.0% |   1.0µs → 0ms |             1 | `findShortestPathCode`      | `Composer\Util\Filesystem`            |
| +100.0% | +1.00µs |   0.3% → 0.4% | 1.0µs → 2.0µs |             6 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator` |

###### `stream_get_contents` (`<unknown>`)

| Change |   Delta |             % |           Time | Calls | Caller            | Location                             |
| -----: | ------: | ------------: | -------------: | ----: | ----------------- | ------------------------------------ |
|  +5.5% | +0.12ms | 99.6% → 99.5% |  2.2ms → 2.4ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |
| +42.9% | +3.00µs |   0.3% → 0.4% | 7.0µs → 10.0µs |     8 | `getOutput`       | `Symfony\Component\Process\Process`  |

###### `var_export` (`<unknown>`)

| Change |    Delta |             % |  Time |     Calls | Caller          | Location                              |
| -----: | -------: | ------------: | ----: | --------: | --------------- | ------------------------------------- |
| +29.4% |  +0.05ms | 27.6% → 30.3% | 0.2ms | 618 → 624 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator` |
| +10.5% | +33.00µs | 48.4% → 45.3% | 0.3ms |         5 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |
| +20.1% | +31.00µs | 23.7% → 24.1% | 0.2ms | 618 → 624 | `dump`          | `Composer\Autoload\AutoloadGenerator` |

###### `getFilename` (`DirectoryIterator`)

| Change |    Delta |             % |  Time |     Calls | Caller    | Location                                                           |
| -----: | -------: | ------------: | ----: | --------: | --------- | ------------------------------------------------------------------ |
| +70.8% | +46.00µs | 46.1% → 48.3% | 0.1ms | 837 → 844 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| +56.6% | +43.00µs | 53.9% → 51.7% | 0.1ms | 837 → 844 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `is_scalar` (`<unknown>`)

| Change |   Delta |      % |          Time |         Calls | Caller            | Location             |
| -----: | ------: | -----: | ------------: | ------------: | ----------------- | -------------------- |
| +85.7% | +0.08ms | 100.0% | 0.1ms → 0.2ms | 3,191 → 3,221 | `replaceCallback` | `Composer\Pcre\Preg` |

###### `preg_match_all` (`<unknown>`)

| Change |    Delta |             % |            Time |         Calls | Caller                  | Location                                              |
| -----: | -------: | ------------: | --------------: | ------------: | ----------------------- | ----------------------------------------------------- |
|  +0.9% |  +0.09ms | 98.8% → 99.1% | 10.1ms → 10.2ms | 1,308 → 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
| -26.0% | -27.00µs |   1.0% → 0.7% |           0.1ms |             5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |
| +11.1% |  +2.00µs |          0.2% | 18.0µs → 20.0µs |             6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `explode` (`<unknown>`)

| Change |    Delta |             % |            Time |         Calls | Caller                | Location                                          |
| -----: | -------: | ------------: | --------------: | ------------: | --------------------- | ------------------------------------------------- |
|  +5.1% | +39.00µs | 68.9% → 68.8% |           0.8ms | 2,485 → 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
|  +4.3% | +13.00µs | 27.2% → 27.0% |           0.3ms |     654 → 660 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
| +83.3% |  +5.00µs |   0.5% → 0.9% |  6.0µs → 11.0µs |            25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
| +40.0% |  +2.00µs |   0.5% → 0.6% |   5.0µs → 7.0µs |            23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |
|  -3.7% |  -1.00µs |   2.4% → 2.2% | 27.0µs → 26.0µs |           194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |

###### `next` (`DirectoryIterator`)

| Change |   Delta |      % |          Time |     Calls | Caller | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------ | -------------------------------------------------------------- |
| +13.8% | +0.06ms | 100.0% | 0.4ms → 0.5ms | 837 → 844 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `key` (`FilesystemIterator`)

| Change |    Delta |             % |            Time |     Calls | Caller   | Location         |
| -----: | -------: | ------------: | --------------: | --------: | -------- | ---------------- |
| +64.0% | +48.00µs | 83.3% → 86.0% |           0.1ms | 685 → 691 | `next`   | `FilterIterator` |
| +33.3% |  +5.00µs | 16.7% → 14.0% | 15.0µs → 20.0µs | 152 → 153 | `rewind` | `FilterIterator` |

###### `strtr` (`<unknown>`)

| Change |    Delta |             % |            Time |         Calls | Caller                  | Location                              |
| -----: | -------: | ------------: | --------------: | ------------: | ----------------------- | ------------------------------------- |
| +37.9% |  +0.06ms | 24.2% → 30.8% |   0.1ms → 0.2ms | 3,475 → 3,517 | `findShortestPath`      | `Composer\Util\Filesystem`            |
| -27.5% | -19.00µs |  11.5% → 7.7% |           0.1ms |     619 → 625 | `addClass`              | `Composer\ClassMapGenerator\ClassMap` |
| +14.1% | +18.00µs | 21.4% → 22.5% |           0.1ms |             1 | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator` |
| -12.2% |  -6.00µs |   8.2% → 6.6% | 49.0µs → 43.0µs |           227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`       |
|  +3.8% |  +5.00µs | 22.2% → 21.3% |           0.1ms | 2,485 → 2,509 | `normalizePath`         | `Composer\Util\Filesystem`            |

###### `__construct` (`SplFileInfo`)

| Change |    Delta |      % |  Time |     Calls | Caller        | Location                               |
| -----: | -------: | -----: | ----: | --------: | ------------- | -------------------------------------- |
| +25.4% | +45.00µs | 100.0% | 0.2ms | 837 → 844 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |

###### `realpath` (`<unknown>`)

|   Change |    Delta |             % |            Time |     Calls | Caller           | Location                                       |
| -------: | -------: | ------------: | --------------: | --------: | ---------------- | ---------------------------------------------- |
|    +1.7% | +27.00µs | 97.6% → 96.7% |           1.6ms | 657 → 663 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +1350.0% | +27.00µs |   0.1% → 1.7% |  2.0µs → 29.0µs |         4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`          |
|   -29.4% |  -5.00µs |   1.0% → 0.7% | 17.0µs → 12.0µs |         5 | `createComposer` | `Composer\Factory`                             |
|   -41.7% |  -5.00µs |   0.7% → 0.4% |  12.0µs → 7.0µs |         6 | `dump`           | `Composer\Autoload\AutoloadGenerator`          |
|   -50.0% |  -1.00µs |          0.1% |   2.0µs → 1.0µs |         1 | `validateCaFile` | `Composer\CaBundle\CaBundle`                   |

###### `pathinfo` (`<unknown>`)

| Change |    Delta |             % |          Time |     Calls | Caller        | Location                                       |
| -----: | -------: | ------------: | ------------: | --------: | ------------- | ---------------------------------------------- |
| +16.9% | +43.00µs | 99.2% → 99.7% |         0.3ms | 654 → 660 | `scanPaths`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
| -50.0% |  -1.00µs |   0.8% → 0.3% | 2.0µs → 1.0µs |         1 | `getLockFile` | `Composer\Factory`                             |

###### `isDir` (`SplFileInfo`)

| Change |    Delta |      % |  Time |     Calls | Caller   | Location                                                   |
| -----: | -------: | -----: | ----: | --------: | -------- | ---------------------------------------------------------- |
| +60.0% | +39.00µs | 100.0% | 0.1ms | 837 → 844 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

###### `initialize` (`Composer\Command\BaseCommand`)

| Change |   Delta |      % |            Time | Calls | Caller | Location                                    |
| -----: | ------: | -----: | --------------: | ----: | ------ | ------------------------------------------- |
| -11.7% | -3.90ms | 100.0% | 33.3ms → 29.4ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `create` (`Composer\Factory`)

| Change |   Delta |      % |            Time | Calls | Caller        | Location                       |
| -----: | ------: | -----: | --------------: | ----: | ------------- | ------------------------------ |
| -11.7% | -3.90ms | 100.0% | 33.2ms → 29.3ms |     1 | `getComposer` | `Composer\Console\Application` |

###### `createComposer` (`Composer\Factory`)

| Change |   Delta |      % |            Time | Calls | Caller                 | Location           |
| -----: | ------: | -----: | --------------: | ----: | ---------------------- | ------------------ |
| -11.7% | -3.90ms | 100.0% | 33.2ms → 29.3ms |     1 | `create`               | `Composer\Factory` |
| -20.0% | -6.00µs |   0.1% | 30.0µs → 24.0µs |     1 | `createGlobalComposer` | `Composer\Factory` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

| Change |   Delta |      % |            Time | Calls | Caller       | Location                       |
| -----: | ------: | -----: | --------------: | ----: | ------------ | ------------------------------ |
| -11.7% | -3.89ms | 100.0% | 33.2ms → 29.3ms |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `getComposer` (`Composer\Console\Application`)

| Change |   Delta |      % |            Time | Calls | Caller        | Location                       |
| -----: | ------: | -----: | --------------: | ----: | ------------- | ------------------------------ |
| -11.7% | -3.89ms | 100.0% | 33.2ms → 29.3ms |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change |   Delta |           % |          Time | Calls | Caller                  | Location                          |
| -----: | ------: | ----------: | ------------: | ----: | ----------------------- | --------------------------------- |
| -25.1% | -0.40ms | 4.3% → 3.4% | 1.6ms → 1.2ms |     3 | `__construct`           | `Composer\Util\HttpDownloader`    |
| -43.2% | -0.35ms | 2.1% → 1.3% | 0.8ms → 0.5ms |     1 | `createPluginManager`   | `Composer\Factory`                |
|  -8.3% | -0.28ms | 8.9% → 8.7% | 3.4ms → 3.1ms |    11 | `createComposer`        | `Composer\Factory`                |
| -10.1% | -0.27ms | 7.2% → 6.8% | 2.7ms → 2.4ms |    13 | `createDownloadManager` | `Composer\Factory`                |
| -45.2% | -0.24ms | 1.4% → 0.8% | 0.5ms → 0.3ms |     4 | `searchInDirectory`     | `Symfony\Component\Finder\Finder` |

###### `{closure}` (`Composer\Autoload`)

| Change |   Delta |      % |            Time | Calls | Caller      | Location                        |
| -----: | ------: | -----: | --------------: | ----: | ----------- | ------------------------------- |
|  -4.9% | -1.79ms | 100.0% | 36.4ms → 34.6ms |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `run` (`Symfony\Component\Process\Process`)

| Change |   Delta |      % |          Time | Calls | Caller       | Location                        |
| -----: | ------: | -----: | ------------: | ----: | ------------ | ------------------------------- |
| -17.2% | -1.38ms | 100.0% | 8.0ms → 6.6ms |     8 | `runProcess` | `Composer\Util\ProcessExecutor` |

###### `runProcess` (`Composer\Util\ProcessExecutor`)

| Change |   Delta |      % |          Time | Calls | Caller      | Location                        |
| -----: | ------: | -----: | ------------: | ----: | ----------- | ------------------------------- |
| -15.2% | -1.35ms | 100.0% | 8.9ms → 7.5ms |     8 | `doExecute` | `Composer\Util\ProcessExecutor` |

###### `doExecute` (`Composer\Util\ProcessExecutor`)

| Change |   Delta |      % |          Time | Calls | Caller    | Location                        |
| -----: | ------: | -----: | ------------: | ----: | --------- | ------------------------------- |
| -14.8% | -1.34ms | 100.0% | 9.1ms → 7.7ms |     8 | `execute` | `Composer\Util\ProcessExecutor` |

###### `execute` (`Composer\Util\ProcessExecutor`)

| Change |   Delta |             % |          Time | Calls | Caller               | Location                                  |
| -----: | ------: | ------------: | ------------: | ----: | -------------------- | ----------------------------------------- |
| -15.5% | -0.55ms | 38.8% → 38.5% | 3.5ms → 3.0ms |     2 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser` |
| -28.9% | -0.30ms |  11.3% → 9.4% | 1.0ms → 0.7ms |     1 | `guessHgVersion`     | `Composer\Package\Version\VersionGuesser` |
| -10.4% | -0.16ms | 17.1% → 18.0% | 1.6ms → 1.4ms |     2 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser` |
| -12.4% | -0.16ms | 14.4% → 14.8% | 1.3ms → 1.1ms |     1 | `versionFromGitTags` | `Composer\Package\Version\VersionGuesser` |
| -13.2% | -0.12ms | 10.0% → 10.2% | 0.9ms → 0.8ms |     1 | `getVersion`         | `Composer\Util\Git`                       |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |   Delta |      % |          Time | Calls | Caller | Location                                    |
| -----: | ------: | -----: | ------------: | ----: | ------ | ------------------------------------------- |
| -13.5% | -1.34ms | 100.0% | 9.9ms → 8.6ms |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change |   Delta |      % |            Time | Calls | Caller           | Location           |
| -----: | ------: | -----: | --------------: | ----: | ---------------- | ------------------ |
|  -8.7% | -1.24ms | 100.0% | 14.2ms → 13.0ms |     1 | `createComposer` | `Composer\Factory` |

###### `createHttpDownloader` (`Composer\Factory`)

| Change |   Delta |      % |          Time | Calls | Caller           | Location           |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ------------------ |
| -27.9% | -1.20ms | 100.0% | 4.3ms → 3.1ms |     1 | `createComposer` | `Composer\Factory` |

###### `__construct` (`Composer\Util\HttpDownloader`)

| Change |   Delta |      % |          Time | Calls | Caller                 | Location           |
| -----: | ------: | -----: | ------------: | ----: | ---------------------- | ------------------ |
| -28.8% | -1.13ms | 100.0% | 3.9ms → 2.8ms |     1 | `createHttpDownloader` | `Composer\Factory` |

###### `guessGitVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |   Delta |      % |          Time | Calls | Caller         | Location                                  |
| -----: | ------: | -----: | ------------: | ----: | -------------- | ----------------------------------------- |
| -13.1% | -0.81ms | 100.0% | 6.2ms → 5.4ms |     1 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |

###### `wait` (`Symfony\Component\Process\Process`)

| Change |   Delta |      % |          Time | Calls | Caller | Location                            |
| -----: | ------: | -----: | ------------: | ----: | ------ | ----------------------------------- |
| -20.7% | -0.76ms | 100.0% | 3.7ms → 2.9ms |     8 | `run`  | `Symfony\Component\Process\Process` |

###### `getTlsDefaults` (`Composer\Util\StreamContextFactory`)

| Change |   Delta |             % |          Time | Calls | Caller        | Location                         |
| -----: | ------: | ------------: | ------------: | ----: | ------------- | -------------------------------- |
| -36.5% | -0.74ms | 99.7% → 99.6% | 2.0ms → 1.3ms |     1 | `__construct` | `Composer\Util\HttpDownloader`   |
| -28.6% | -2.00µs |   0.3% → 0.4% | 7.0µs → 5.0µs |     1 | `__construct` | `Composer\Util\RemoteFilesystem` |

###### `validateCaFile` (`Composer\CaBundle\CaBundle`)

| Change |   Delta |     % |          Time | Calls | Caller         | Location                     |
| -----: | ------: | ----: | ------------: | ----: | -------------- | ---------------------------- |
| -40.3% | -0.72ms | 99.9% | 1.8ms → 1.1ms |     1 | `caFileUsable` | `Composer\CaBundle\CaBundle` |

###### `getSystemCaRootBundlePath` (`Composer\CaBundle\CaBundle`)

| Change |   Delta |      % |          Time | Calls | Caller           | Location                             |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ------------------------------------ |
| -38.8% | -0.72ms | 100.0% | 1.9ms → 1.1ms |     2 | `getTlsDefaults` | `Composer\Util\StreamContextFactory` |

###### `openssl_x509_parse` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller           | Location                     |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ---------------------------- |
| -43.0% | -0.68ms | 100.0% | 1.6ms → 0.9ms |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle` |

###### `stream_select` (`<unknown>`)

| Change |   Delta |             % |            Time |   Calls | Caller         | Location                                        |
| -----: | ------: | ------------: | --------------: | ------: | -------------- | ----------------------------------------------- |
| -21.8% | -0.68ms | 98.8% → 98.2% |   3.1ms → 2.4ms | 40 → 36 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes`     |
| +12.8% | +5.00µs |   1.2% → 1.8% | 39.0µs → 44.0µs |       8 | `write`        | `Symfony\Component\Process\Pipes\AbstractPipes` |

###### `proc_open` (`<unknown>`)

| Change |    Delta |             % |          Time | Calls | Caller            | Location                             |
| -----: | -------: | ------------: | ------------: | ----: | ----------------- | ------------------------------------ |
| -22.5% |  -0.58ms | 81.2% → 77.6% | 2.6ms → 2.0ms |     8 | `start`           | `Symfony\Component\Process\Process`  |
|  -3.5% | -21.00µs | 18.8% → 22.4% |         0.6ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `hasChildren` (`RecursiveDirectoryIterator`)

| Change |   Delta |      % |          Time |     Calls | Caller        | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| -11.5% | -0.25ms | 100.0% | 2.1ms → 1.9ms | 837 → 844 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `file_exists` (`<unknown>`)

|  Change |   Delta |             % |           Time | Calls | Caller                  | Location                              |
| ------: | ------: | ------------: | -------------: | ----: | ----------------------- | ------------------------------------- |
|  -23.1% | -0.16ms | 93.8% → 91.7% |  0.7ms → 0.5ms |   225 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`       |
|  -30.8% | -4.00µs |   1.7% → 1.5% | 13.0µs → 9.0µs |     1 | `createComposer`        | `Composer\Factory`                    |
| +200.0% | +4.00µs |   0.3% → 1.0% |  2.0µs → 6.0µs |     1 | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator` |
| removed | -3.00µs |   0.4% → 0.0% |    3.0µs → 0ms | 1 → 0 | `doRun`                 | `Composer\Console\Application`        |
|  +50.0% | +3.00µs |   0.8% → 1.5% |  6.0µs → 9.0µs |     2 | `safeCopy`              | `Composer\Util\Filesystem`            |

###### `mkdir` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller                  | Location                   |
| -----: | ------: | -----: | ------------: | ----: | ----------------------- | -------------------------- |
| -58.8% | -0.10ms | 100.0% | 0.2ms → 0.1ms |     2 | `ensureDirectoryExists` | `Composer\Util\Filesystem` |

###### `is_readable` (`<unknown>`)

|  Change |   Delta |             % |           Time | Calls | Caller       | Location                     |
| ------: | ------: | ------------: | -------------: | ----: | ------------ | ---------------------------- |
|  -71.2% | -0.08ms | 99.1% → 94.1% | 0.1ms → 32.0µs |     6 | `isReadable` | `Composer\Util\Filesystem`   |
| +100.0% | +1.00µs |   0.9% → 5.9% |  1.0µs → 2.0µs |     1 | `isReadable` | `Composer\CaBundle\CaBundle` |

###### `preg_replace_callback` (`<unknown>`)

| Change |    Delta |             % |  Time |         Calls | Caller                | Location                            |
| -----: | -------: | ------------: | ----: | ------------: | --------------------- | ----------------------------------- |
|  -8.4% | -45.00µs | 89.8% → 89.4% | 0.5ms | 3,191 → 3,221 | `replaceCallback`     | `Composer\Pcre\Preg`                |
|  -4.9% |  -3.00µs | 10.2% → 10.6% | 0.1ms |             7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `file_get_contents` (`<unknown>`)

|  Change |    Delta |             % |            Time | Calls | Caller           | Location                       |
| ------: | -------: | ------------: | --------------: | ----: | ---------------- | ------------------------------ |
|  -22.9% | -30.00µs | 42.7% → 38.4% |           0.1ms |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`   |
|  -19.8% | -21.00µs | 34.5% → 32.3% |           0.1ms |     6 | `call`           | `Composer\Util\Silencer`       |
| +100.0% |  +9.00µs |   2.9% → 6.8% |  9.0µs → 18.0µs |     1 | `doRun`          | `Composer\Console\Application` |
|  -28.6% |  -4.00µs |   4.6% → 3.8% | 14.0µs → 10.0µs |     1 | `createComposer` | `Composer\Factory`             |
|  +16.7% |  +1.00µs |   2.0% → 2.7% |   6.0µs → 7.0µs |     1 | `read`           | `Composer\Json\JsonFile`       |

###### `rewind` (`FilterIterator`)

| Change |   Delta |             % |          Time |     Calls | Caller      | Location                                       |
| -----: | ------: | ------------: | ------------: | --------: | ----------- | ---------------------------------------------- |
| -37.3% | -0.09ms | 43.2% → 28.7% | 0.3ms → 0.2ms |         3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| -39.0% | -0.09ms | 38.2% → 24.7% | 0.2ms → 0.1ms |        12 | `rewind`    | `FilterIterator`                               |
| +18.4% | +0.06ms | 56.8% → 71.3% | 0.3ms → 0.4ms | 146 → 147 | `next`      | `FilterIterator`                               |

###### `proc_get_status` (`<unknown>`)

| Change |    Delta |      % |  Time |   Calls | Caller         | Location                            |
| -----: | -------: | -----: | ----: | ------: | -------------- | ----------------------------------- |
| -13.1% | -23.00µs | 100.0% | 0.2ms | 36 → 32 | `updateStatus` | `Symfony\Component\Process\Process` |

###### `__construct` (`RecursiveDirectoryIterator`)

| Change |    Delta |      % |  Time |     Calls | Caller        | Location                                                       |
| -----: | -------: | -----: | ----: | --------: | ------------- | -------------------------------------------------------------- |
|  -1.6% | -17.00µs | 100.0% | 1.1ms | 152 → 153 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `is_array` (`<unknown>`)

| Change |   Delta |             % |            Time |     Calls | Caller                  | Location                                           |
| -----: | ------: | ------------: | --------------: | --------: | ----------------------- | -------------------------------------------------- |
| -26.9% | -7.00µs | 57.8% → 59.4% | 26.0µs → 19.0µs | 705 → 709 | `expandRefs`            | `JsonSchema\SchemaStorage`                         |
| -71.4% | -5.00µs |  15.6% → 6.3% |   7.0µs → 2.0µs |        89 | `__construct`           | `Symfony\Component\Console\Input\InputOption`      |
| -66.7% | -2.00µs |   6.7% → 3.1% |   3.0µs → 1.0µs |        46 | `isArray`               | `JsonSchema\Constraints\TypeCheck\StrictTypeCheck` |
| -50.0% | -1.00µs |   4.4% → 3.1% |   2.0µs → 1.0µs |        15 | `getCallbackIdentifier` | `Composer\EventDispatcher\EventDispatcher`         |
|    new | +1.00µs |   0.0% → 3.1% |     0ms → 1.0µs |         1 | `doRun`                 | `Composer\Console\Application`                     |

###### `strrpos` (`<unknown>`)

| Change |    Delta |      % |            Time | Calls | Caller                  | Location                        |
| -----: | -------: | -----: | --------------: | ----: | ----------------------- | ------------------------------- |
| -28.9% | -11.00µs | 100.0% | 38.0µs → 27.0µs |   444 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |

###### `is_file` (`<unknown>`)

|  Change |    Delta |             % |            Time | Calls | Caller           | Location                                       |
| ------: | -------: | ------------: | --------------: | ----: | ---------------- | ---------------------------------------------- |
|  -48.3% | -14.00µs | 50.0% → 30.6% | 29.0µs → 15.0µs |     9 | `exists`         | `Composer\Json\JsonFile`                       |
| +142.9% | +10.00µs | 12.1% → 34.7% |  7.0µs → 17.0µs |     2 | `isFile`         | `Composer\CaBundle\CaBundle`                   |
|  -50.0% |  -2.00µs |   6.9% → 4.1% |   4.0µs → 2.0µs |     1 | `createComposer` | `Composer\Factory`                             |
|  -18.2% |  -2.00µs | 19.0% → 18.4% |  11.0µs → 9.0µs |     3 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  -25.0% |  -1.00µs |   6.9% → 6.1% |   4.0µs → 3.0µs |     1 | `doRun`          | `Composer\Console\Application`                 |

###### `fopen` (`<unknown>`)

| Change |    Delta |             % |            Time | Calls | Caller             | Location                            |
| -----: | -------: | ------------: | --------------: | ----: | ------------------ | ----------------------------------- |
| -25.6% | -11.00µs | 72.9% → 64.0% | 43.0µs → 32.0µs |     4 | `safeCopy`         | `Composer\Util\Filesystem`          |
| +12.5% |  +2.00µs | 27.1% → 36.0% | 16.0µs → 18.0µs |    16 | `resetProcessData` | `Symfony\Component\Process\Process` |

###### `uniqid` (`<unknown>`)

|  Change |   Delta |             % |        Time | Calls | Caller | Location                              |
| ------: | ------: | ------------: | ----------: | ----: | ------ | ------------------------------------- |
| removed | -9.00µs | 100.0% → 0.0% | 9.0µs → 0ms | 1 → 0 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `random_int` (`<unknown>`)

| Change |   Delta |      % |           Time | Calls | Caller          | Location         |
| -----: | ------: | -----: | -------------: | ----: | --------------- | ---------------- |
| -81.8% | -9.00µs | 100.0% | 11.0µs → 2.0µs |     1 | `gcIsNecessary` | `Composer\Cache` |

###### `md5` (`<unknown>`)

|  Change |   Delta |            % |        Time | Calls | Caller                       | Location                              |
| ------: | ------: | -----------: | ----------: | ----: | ---------------------------- | ------------------------------------- |
| removed | -3.00µs | 37.5% → 0.0% | 3.0µs → 0ms | 1 → 0 | `__construct`                | `Composer\Package\Locker`             |
| removed | -2.00µs | 25.0% → 0.0% | 2.0µs → 0ms | 1 → 0 | `dump`                       | `Composer\Autoload\AutoloadGenerator` |
| removed | -2.00µs | 25.0% → 0.0% | 2.0µs → 0ms | 1 → 0 | `Composer\Console\{closure}` | `Composer\Console\Application`        |
| removed | -1.00µs | 12.5% → 0.0% | 1.0µs → 0ms | 1 → 0 | `getContentHash`             | `Composer\Package\Locker`             |

###### `getAttributes` (`ReflectionClass`)

| Change |   Delta |             % |           Time | Calls | Caller           | Location                                    |
| -----: | ------: | ------------: | -------------: | ----: | ---------------- | ------------------------------------------- |
| -43.8% | -7.00µs | 88.9% → 81.8% | 16.0µs → 9.0µs |    34 | `getDefaultName` | `Symfony\Component\Console\Command\Command` |

##### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |    Delta |             % |              Time |     Calls | Callee          | Location                                       |
| -----: | -------: | ------------: | ----------------: | --------: | --------------- | ---------------------------------------------- |
|  +5.6% | +13.54ms | 93.0% → 92.8% | 243.8ms → 257.3ms |         3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +10.2% |  +1.45ms |   5.4% → 5.6% |   14.2ms → 15.6ms | 618 → 624 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator`          |
| +51.5% |  +0.73ms |   0.5% → 0.8% |     1.4ms → 2.1ms |         1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
| -47.6% |  -0.20ms |   0.2% → 0.1% |     0.4ms → 0.2ms |         1 | `loadClass`     | `Composer\Autoload\ClassLoader`                |
| -64.6% |  -0.12ms |  0.1% → <0.1% |     0.2ms → 0.1ms |         1 | `__construct`   | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |    Delta |     % |              Time | Calls | Callee      | Location                                   |
| -----: | -------: | ----: | ----------------: | ----: | ----------- | ------------------------------------------ |
|  +5.8% | +15.12ms | 99.9% | 262.1ms → 277.2ms |     1 | `dump`      | `Composer\Autoload\AutoloadGenerator`      |
| -38.8% | -19.00µs | <0.1% |   49.0µs → 30.0µs |     1 | `loadClass` | `Composer\Autoload\ClassLoader`            |
| -13.3% | -10.00µs | <0.1% |             0.1ms |     2 | `write`     | `Composer\IO\ConsoleIO`                    |
| -25.0% |  -3.00µs | <0.1% |    12.0µs → 9.0µs |     1 | `dispatch`  | `Composer\EventDispatcher\EventDispatcher` |
| -50.0% |  -1.00µs | <0.1% |     2.0µs → 1.0µs |     2 | `get`       | `Composer\Config`                          |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |    Delta |             % |              Time |     Calls | Callee          | Location                                       |
| -----: | -------: | ------------: | ----------------: | --------: | --------------- | ---------------------------------------------- |
|  +6.0% | +13.34ms | 91.9% → 92.2% | 224.0ms → 237.3ms | 654 → 660 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +4.5% |  +0.45ms |          4.1% |   10.0ms → 10.4ms | 654 → 660 | `next`          | `FilterIterator`                               |
| -40.7% |  -0.29ms |   0.3% → 0.2% |     0.7ms → 0.4ms |         3 | `getIterator`   | `Symfony\Component\Finder\Finder`              |
| -34.5% |  -0.23ms |   0.3% → 0.2% |     0.7ms → 0.4ms |         2 | `loadClass`     | `Composer\Autoload\ClassLoader`                |
|  +7.2% |  +0.21ms |          1.2% |     2.9ms → 3.1ms | 654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |    Delta |             % |              Time |     Calls | Callee                 | Location                                    |
| -----: | -------: | ------------: | ----------------: | --------: | ---------------------- | ------------------------------------------- |
|  +7.1% | +12.41ms | 77.7% → 78.6% | 174.0ms → 186.5ms | 654 → 660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +1.6% |  +0.58ms | 16.1% → 15.4% |   36.1ms → 36.7ms | 654 → 660 | `php_strip_whitespace` | `<unknown>`                                 |
|  +2.1% |  +0.07ms |          1.4% |     3.2ms → 3.3ms | 654 → 660 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  +0.7% |  +0.06ms |   3.6% → 3.4% |     8.0ms → 8.1ms | 654 → 660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
| +19.9% | +35.00µs |          0.1% |             0.2ms | 613 → 619 | `str_replace`          | `<unknown>`                                 |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |             % |              Time |             Calls | Callee       | Location                                    |
| -----: | -------: | ------------: | ----------------: | ----------------: | ------------ | ------------------------------------------- |
|  +5.8% |  +6.73ms | 66.3% → 65.5% | 115.4ms → 122.1ms | 107,437 → 109,466 | `match`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
| +66.5% |  +1.77ms |   1.5% → 2.4% |     2.7ms → 4.4ms |   90,259 → 91,802 | `strlen`     | `<unknown>`                                 |
| +31.6% |  +0.59ms |   1.1% → 1.3% |     1.9ms → 2.4ms |   25,610 → 26,003 | `substr`     | `<unknown>`                                 |
|  +2.9% |  +0.22ms |   4.4% → 4.2% |     7.7ms → 7.9ms |   23,541 → 23,586 | `skipString` | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +4.1% | +25.00µs |   0.4% → 0.3% |             0.6ms |         599 → 602 | `isMatch`    | `Composer\Pcre\Preg`                        |

###### `main()` (`<unknown>`)

| Change |    Delta |           % |              Time | Calls | Callee            | Location                                  |
| -----: | -------: | ----------: | ----------------: | ----: | ----------------- | ----------------------------------------- |
|  +3.8% | +11.78ms |       98.6% | 312.4ms → 324.1ms |     1 | `run`             | `Composer\Console\Application`            |
|  +5.7% |  +0.11ms |        0.6% |     1.9ms → 2.0ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  +6.8% |  +0.08ms |        0.4% |     1.2ms → 1.3ms |     1 | `includeIfExists` | `<unknown>`                               |
|  -2.4% | -20.00µs | 0.3% → 0.2% |             0.8ms |     1 | `__construct`     | `Composer\Console\Application`            |
|  -2.4% | -11.00µs |        0.1% |     0.5ms → 0.4ms |     1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |    Delta |     % |              Time | Calls | Callee        | Location                                |
| -----: | -------: | ----: | ----------------: | ----: | ------------- | --------------------------------------- |
|  +3.8% | +11.64ms | 99.0% | 309.3ms → 321.0ms |     1 | `doRun`       | `Composer\Console\Application`          |
| +12.5% |  +0.16ms |  0.4% |     1.3ms → 1.4ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
|  -2.1% | -34.00µs |  0.5% |             1.6ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
| +20.0% |  +5.00µs | <0.1% |   25.0µs → 30.0µs |     2 | `putenv`      | `<unknown>`                             |
|  -4.2% |  -2.00µs | <0.1% |   48.0µs → 46.0µs |     1 | `configureIO` | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |    Delta |      % |              Time | Calls | Callee | Location                                |
| -----: | -------: | -----: | ----------------: | ----: | ------ | --------------------------------------- |
|  +3.8% | +11.78ms | 100.0% | 312.4ms → 324.1ms |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|  Change |    Delta |             % |              Time | Calls | Callee              | Location                                |
| ------: | -------: | ------------: | ----------------: | ----: | ------------------- | --------------------------------------- |
|   +3.8% | +11.22ms | 95.6% → 95.7% | 295.8ms → 307.0ms |     1 | `doRun`             | `Symfony\Component\Console\Application` |
|   +2.3% |  +0.24ms |          3.4% |   10.7ms → 10.9ms |     2 | `find`              | `Symfony\Component\Console\Application` |
|   +7.7% |  +0.19ms |          0.8% |     2.5ms → 2.7ms |     9 | `loadClass`         | `Composer\Autoload\ClassLoader`         |
|  -24.9% | -43.00µs |  0.1% → <0.1% |     0.2ms → 0.1ms |     2 | `call`              | `Composer\Util\Silencer`                |
| +100.0% |  +9.00µs |         <0.1% |    9.0µs → 18.0µs |     1 | `file_get_contents` | `<unknown>`                             |

###### `doRun` (`Symfony\Component\Console\Application`)

|  Change |    Delta |              % |              Time | Calls | Callee          | Location                                |
| ------: | -------: | -------------: | ----------------: | ----: | --------------- | --------------------------------------- |
|   +3.8% | +11.18ms | 100.0% → 99.9% | 295.7ms → 306.9ms |     1 | `doRunCommand`  | `Symfony\Component\Console\Application` |
| +100.0% | +15.00µs |          <0.1% |   15.0µs → 30.0µs |     1 | `find`          | `Symfony\Component\Console\Application` |
|  +29.8% | +14.00µs |          <0.1% |    47.0µs → 0.1ms |     1 | `getDefinition` | `Symfony\Component\Console\Application` |
|  +21.7% | +10.00µs |          <0.1% |    46.0µs → 0.1ms |     1 | `bind`          | `Symfony\Component\Console\Input\Input` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |    Delta |             % |              Time | Calls | Callee                       | Location                                    |
| -----: | -------: | ------------: | ----------------: | ----: | ---------------------------- | ------------------------------------------- |
|  +5.7% | +15.08ms | 88.7% → 90.4% | 262.3ms → 277.4ms |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
| -11.7% |  -3.90ms |  11.3% → 9.6% |   33.3ms → 29.4ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
| -28.6% |  -2.00µs |         <0.1% |     7.0µs → 5.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |
|  +3.4% |  +1.00µs |         <0.1% |   29.0µs → 30.0µs |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |    Delta |            % |              Time | Calls | Callee         | Location                                     |
| -----: | -------: | -----------: | ----------------: | ----: | -------------- | -------------------------------------------- |
|  +3.8% | +11.18ms |       100.0% | 295.7ms → 306.9ms |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
| +25.0% |  +1.00µs |        <0.1% |     4.0µs → 5.0µs |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|    new |  +1.00µs | 0.0% → <0.1% |       0ms → 1.0µs |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |   Delta |             % |              Time |             Calls | Callee                | Location             |
| -----: | ------: | ------------: | ----------------: | ----------------: | --------------------- | -------------------- |
|  +5.6% | +5.80ms | 90.3% → 90.1% | 104.4ms → 110.2ms | 107,467 → 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |   Delta |             % |            Time |             Calls | Callee              | Location             |
| -----: | ------: | ------------: | --------------: | ----------------: | ------------------- | -------------------- |
|  +6.6% | +6.00ms | 85.3% → 86.1% | 91.5ms → 97.5ms | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |   Delta |             % |            Time |             Calls | Callee                  | Location             |
| -----: | ------: | ------------: | --------------: | ----------------: | ----------------------- | -------------------- |
|  +8.6% | +4.80ms | 61.0% → 62.2% | 55.8ms → 60.6ms | 110,607 → 112,666 | `match`                 | `Composer\Pcre\Preg` |
|  +6.8% | +0.34ms |          5.4% |   4.9ms → 5.3ms | 110,607 → 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |    Delta |             % |            Time |             Calls | Callee               | Location             |
| -----: | -------: | ------------: | --------------: | ----------------: | -------------------- | -------------------- |
| +10.9% |  +3.35ms | 53.2% → 54.3% | 30.9ms → 34.2ms | 114,742 → 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
|  -0.9% | -45.00µs |   8.9% → 8.1% |   5.2ms → 5.1ms | 114,742 → 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |   Delta |             % |            Time |             Calls | Callee       | Location    |
| -----: | ------: | ------------: | --------------: | ----------------: | ------------ | ----------- |
| +16.2% | +2.92ms | 58.3% → 61.1% | 18.0ms → 20.9ms | 114,742 → 116,846 | `preg_match` | `<unknown>` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

| Change |    Delta |             % |          Time |         Calls | Callee             | Location                   |
| -----: | -------: | ------------: | ------------: | ------------: | ------------------ | -------------------------- |
| +10.8% |  +0.97ms | 63.3% → 63.6% | 9.0ms → 9.9ms |     617 → 623 | `findShortestPath` | `Composer\Util\Filesystem` |
|  +7.3% |  +0.27ms | 25.8% → 25.2% | 3.7ms → 3.9ms | 1,235 → 1,247 | `normalizePath`    | `Composer\Util\Filesystem` |
| +29.4% |  +0.05ms |   1.3% → 1.5% |         0.2ms |     618 → 624 | `var_export`       | `<unknown>`                |
| +52.8% | +47.00µs |   0.6% → 0.9% |         0.1ms | 1,236 → 1,248 | `strpos`           | `<unknown>`                |
| +12.4% | +43.00µs |   2.4% → 2.5% | 0.3ms → 0.4ms | 1,235 → 1,247 | `isAbsolutePath`   | `Composer\Util\Filesystem` |

###### `findShortestPath` (`Composer\Util\Filesystem`)

| Change |   Delta |             % |          Time |         Calls | Callee          | Location                   |
| -----: | ------: | ------------: | ------------: | ------------: | --------------- | -------------------------- |
|  +6.0% | +0.20ms | 37.7% → 36.0% | 3.4ms → 3.6ms | 1,234 → 1,246 | `normalizePath` | `Composer\Util\Filesystem` |
|  +9.6% | +0.18ms | 20.9% → 20.7% | 1.9ms → 2.1ms | 3,475 → 3,517 | `isMatch`       | `Composer\Pcre\Preg`       |
| +38.8% | +0.13ms |   3.8% → 4.7% | 0.3ms → 0.5ms | 4,709 → 4,763 | `dirname`       | `<unknown>`                |
| +50.0% | +0.10ms |   2.2% → 3.0% | 0.2ms → 0.3ms | 4,709 → 4,763 | `strpos`        | `<unknown>`                |
| +37.9% | +0.06ms |   1.6% → 2.0% | 0.1ms → 0.2ms | 3,475 → 3,517 | `strtr`         | `<unknown>`                |

###### `getStaticFile` (`Composer\Autoload\AutoloadGenerator`)

|   Change |    Delta |             % |           Time | Calls | Callee                 | Location                   |
| -------: | -------: | ------------: | -------------: | ----: | ---------------------- | -------------------------- |
|   +10.5% | +33.00µs | 22.3% → 16.3% |          0.3ms |     5 | `var_export`           | `<unknown>`                |
|   +71.8% | +28.00µs |   2.8% → 3.1% | 39.0µs → 0.1ms |     4 | `findShortestPathCode` | `Composer\Util\Filesystem` |
| +1350.0% | +27.00µs |   0.1% → 1.4% | 2.0µs → 29.0µs |     4 | `realpath`             | `<unknown>`                |
|   +14.1% | +18.00µs |   9.1% → 6.8% |          0.1ms |     1 | `strtr`                | `<unknown>`                |
|    +8.6% |  +9.00µs |   7.4% → 5.3% |          0.1ms |     1 | `replace`              | `Composer\Pcre\Preg`       |

###### `next` (`FilterIterator`)

| Change |   Delta |             % |          Time |         Calls | Callee        | Location                                                           |
| -----: | ------: | ------------: | ------------: | ------------: | ------------- | ------------------------------------------------------------------ |
|  +4.1% | +0.37ms | 90.7% → 90.4% | 9.1ms → 9.4ms | 2,179 → 2,198 | `next`        | `FilterIterator`                                                   |
|  -9.3% | -0.23ms | 24.3% → 21.1% | 2.4ms → 2.2ms |     831 → 838 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| +14.6% | +0.13ms |   8.6% → 9.4% | 0.9ms → 1.0ms |     685 → 691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| +11.9% | +0.07ms |   5.8% → 6.2% |         0.6ms |     837 → 844 | `next`        | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| +18.4% | +0.06ms |   3.3% → 3.8% | 0.3ms → 0.4ms |     146 → 147 | `rewind`      | `FilterIterator`                                                   |

###### `initialize` (`Composer\Command\BaseCommand`)

|  Change |   Delta |            % |            Time | Calls | Callee        | Location                                |
| ------: | ------: | -----------: | --------------: | ----: | ------------- | --------------------------------------- |
|  -11.7% | -3.89ms |        99.7% | 33.2ms → 29.3ms |     1 | `tryComposer` | `Composer\Command\BaseCommand`          |
|  -18.8% | -6.00µs |         0.1% | 32.0µs → 26.0µs |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
|  -18.2% | -2.00µs |        <0.1% |  11.0µs → 9.0µs |     4 | `getOption`   | `Symfony\Component\Console\Input\Input` |
|  -20.0% | -2.00µs |        <0.1% |  10.0µs → 8.0µs |     9 | `hasOption`   | `Symfony\Component\Console\Input\Input` |
| removed | -2.00µs | <0.1% → 0.0% |     2.0µs → 0ms |     3 | `getEnv`      | `Composer\Util\Platform`                |

###### `create` (`Composer\Factory`)

| Change |   Delta |      % |            Time | Calls | Callee           | Location           |
| -----: | ------: | -----: | --------------: | ----: | ---------------- | ------------------ |
| -11.7% | -3.90ms | 100.0% | 33.2ms → 29.3ms |     1 | `createComposer` | `Composer\Factory` |

###### `createComposer` (`Composer\Factory`)

| Change |   Delta |             % |            Time | Calls | Callee                  | Location                                    |
| -----: | ------: | ------------: | --------------: | ----: | ----------------------- | ------------------------------------------- |
|  -8.7% | -1.24ms | 42.9% → 44.3% | 14.2ms → 13.0ms |     1 | `load`                  | `Composer\Package\Loader\RootPackageLoader` |
| -27.9% | -1.20ms | 13.0% → 10.6% |   4.3ms → 3.1ms |     1 | `createHttpDownloader`  | `Composer\Factory`                          |
| -44.1% | -0.37ms |   2.5% → 1.6% |   0.8ms → 0.5ms |     1 | `createPluginManager`   | `Composer\Factory`                          |
| -10.7% | -0.30ms |   8.4% → 8.5% |   2.8ms → 2.5ms |     1 | `createDownloadManager` | `Composer\Factory`                          |
|  -8.3% | -0.28ms | 10.1% → 10.5% |   3.4ms → 3.1ms |    11 | `loadClass`             | `Composer\Autoload\ClassLoader`             |

###### `tryComposer` (`Composer\Command\BaseCommand`)

| Change |   Delta |      % |            Time | Calls | Callee        | Location                       |
| -----: | ------: | -----: | --------------: | ----: | ------------- | ------------------------------ |
| -11.7% | -3.89ms | 100.0% | 33.2ms → 29.3ms |     1 | `getComposer` | `Composer\Console\Application` |

###### `getComposer` (`Composer\Console\Application`)

|  Change |   Delta |            % |            Time | Calls | Callee                     | Location                 |
| ------: | ------: | -----------: | --------------: | ----: | -------------------------- | ------------------------ |
|  -11.7% | -3.90ms |       100.0% | 33.2ms → 29.3ms |     1 | `create`                   | `Composer\Factory`       |
| removed | -1.00µs | <0.1% → 0.0% |     1.0µs → 0ms |     1 | `isInputCompletionProcess` | `Composer\Util\Platform` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change |   Delta |             % |            Time | Calls | Callee      | Location                        |
| -----: | ------: | ------------: | --------------: | ----: | ----------- | ------------------------------- |
|  -4.9% | -1.79ms | 96.9% → 97.5% | 36.4ms → 34.6ms |   225 | `{closure}` | `Composer\Autoload`             |
| -18.2% | -0.25ms |   3.6% → 3.1% |   1.4ms → 1.1ms |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

| Change |   Delta |             % |          Time | Calls | Callee      | Location                        |
| -----: | ------: | ------------: | ------------: | ----: | ----------- | ------------------------------- |
|  -3.4% | -0.21ms | 17.2% → 17.4% | 6.3ms → 6.0ms |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `run` (`Symfony\Component\Process\Process`)

| Change |   Delta |             % |          Time | Calls | Callee  | Location                            |
| -----: | ------: | ------------: | ------------: | ----: | ------- | ----------------------------------- |
| -20.7% | -0.76ms | 46.0% → 44.1% | 3.7ms → 2.9ms |     8 | `wait`  | `Symfony\Component\Process\Process` |
| -15.6% | -0.61ms | 49.1% → 50.1% | 3.9ms → 3.3ms |     8 | `start` | `Symfony\Component\Process\Process` |

###### `runProcess` (`Composer\Util\ProcessExecutor`)

| Change |    Delta |             % |            Time | Calls | Callee        | Location                            |
| -----: | -------: | ------------: | --------------: | ----: | ------------- | ----------------------------------- |
| -17.2% |  -1.38ms | 89.9% → 87.7% |   8.0ms → 6.6ms |     8 | `run`         | `Symfony\Component\Process\Process` |
|  +3.1% | +19.00µs |   6.9% → 8.3% |           0.6ms |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`     |
| +15.2% |  +5.00µs |   0.4% → 0.5% | 33.0µs → 38.0µs |     1 | `__construct` | `Symfony\Component\Process\Process` |
| +18.2% |  +4.00µs |   0.2% → 0.3% | 22.0µs → 26.0µs |     8 | `unregister`  | `Seld\Signal\SignalHandler`         |
| -75.0% |  -3.00µs |         <0.1% |   4.0µs → 1.0µs |     8 | `getExitCode` | `Symfony\Component\Process\Process` |

###### `doExecute` (`Composer\Util\ProcessExecutor`)

| Change |   Delta |             % |            Time | Calls | Callee              | Location                                    |
| -----: | ------: | ------------: | --------------: | ----: | ------------------- | ------------------------------------------- |
| -15.2% | -1.35ms | 98.3% → 97.9% |   8.9ms → 7.5ms |     8 | `runProcess`        | `Composer\Util\ProcessExecutor`             |
| +30.8% | +4.00µs |   0.1% → 0.2% | 13.0µs → 17.0µs |     8 | `__destruct`        | `Seld\Signal\SignalHandler`                 |
| +12.1% | +4.00µs |   0.4% → 0.5% | 33.0µs → 37.0µs |     8 | `outputCommandRun`  | `Composer\Util\ProcessExecutor`             |
| -50.0% | -2.00µs |         <0.1% |   4.0µs → 2.0µs |     8 | `__destruct`        | `Symfony\Component\Process\Pipes\UnixPipes` |
|  -5.1% | -2.00µs |   0.4% → 0.5% | 39.0µs → 37.0µs |     8 | `requiresGitDirEnv` | `Composer\Util\ProcessExecutor`             |

###### `execute` (`Composer\Util\ProcessExecutor`)

|  Change |   Delta |     % |          Time | Calls | Callee          | Location                        |
| ------: | ------: | ----: | ------------: | ----: | --------------- | ------------------------------- |
|  -14.8% | -1.34ms | 99.8% | 9.1ms → 7.7ms |     8 | `doExecute`     | `Composer\Util\ProcessExecutor` |
| +100.0% | +1.00µs | <0.1% | 1.0µs → 2.0µs |     8 | `func_num_args` | `<unknown>`                     |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |   Delta |             % |          Time | Calls | Callee               | Location                                  |
| -----: | ------: | ------------: | ------------: | ----: | -------------------- | ----------------------------------------- |
| -13.1% | -0.81ms | 62.5% → 62.8% | 6.2ms → 5.4ms |     1 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser` |
| -28.6% | -0.29ms |  10.4% → 8.6% | 1.0ms → 0.7ms |     1 | `guessHgVersion`     | `Composer\Package\Version\VersionGuesser` |
| -10.4% | -0.16ms | 15.7% → 16.3% | 1.6ms → 1.4ms |     1 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser` |
|  -6.4% | -0.07ms | 11.1% → 12.0% | 1.1ms → 1.0ms |     1 | `guessSvnVersion`    | `Composer\Package\Version\VersionGuesser` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change |    Delta |             % |          Time | Calls | Callee                  | Location                                        |
| -----: | -------: | ------------: | ------------: | ----: | ----------------------- | ----------------------------------------------- |
| -13.5% |  -1.34ms | 69.6% → 65.9% | 9.9ms → 8.6ms |     1 | `guessVersion`          | `Composer\Package\Version\VersionGuesser`       |
|  +2.8% |  +0.06ms | 14.5% → 16.3% |         2.1ms |     1 | `defaultRepos`          | `Composer\Repository\RepositoryFactory`         |
|  +5.3% | +41.00µs |   5.5% → 6.3% |         0.8ms |     1 | `hasPackageNamingError` | `Composer\Package\Loader\ValidatingArrayLoader` |
| -18.5% | -31.00µs |   1.2% → 1.1% | 0.2ms → 0.1ms |     1 | `warning`               | `Composer\IO\BaseIO`                            |
|  +5.1% | +23.00µs |   3.2% → 3.7% |         0.5ms |     1 | `loadClass`             | `Composer\Autoload\ClassLoader`                 |

###### `createHttpDownloader` (`Composer\Factory`)

|  Change |   Delta |             % |            Time | Calls | Callee                    | Location                        |
| ------: | ------: | ------------: | --------------: | ----: | ------------------------- | ------------------------------- |
|  -28.8% | -1.13ms | 91.0% → 89.8% |   3.9ms → 2.8ms |     1 | `__construct`             | `Composer\Util\HttpDownloader`  |
|  -16.6% | -0.06ms |   8.4% → 9.7% |   0.4ms → 0.3ms |     1 | `loadClass`               | `Composer\Autoload\ClassLoader` |
|  -47.4% | -9.00µs |   0.4% → 0.3% | 19.0µs → 10.0µs |     3 | `get`                     | `Composer\Config`               |
| +100.0% | +1.00µs |  <0.1% → 0.1% |   1.0µs → 2.0µs |     1 | `extension_loaded`        | `<unknown>`                     |
| removed | -1.00µs |  <0.1% → 0.0% |     1.0µs → 0ms |     1 | `array_replace_recursive` | `<unknown>`                     |

###### `__construct` (`Composer\Util\HttpDownloader`)

| Change |    Delta |             % |          Time | Calls | Callee           | Location                             |
| -----: | -------: | ------------: | ------------: | ----: | ---------------- | ------------------------------------ |
| -36.5% |  -0.74ms | 51.6% → 46.0% | 2.0ms → 1.3ms |     1 | `getTlsDefaults` | `Composer\Util\StreamContextFactory` |
| -25.1% |  -0.40ms | 40.9% → 43.0% | 1.6ms → 1.2ms |     3 | `loadClass`      | `Composer\Autoload\ClassLoader`      |
|  +6.8% | +18.00µs |  6.8% → 10.1% |         0.3ms |     1 | `__construct`    | `Composer\Util\Http\CurlDownloader`  |
| -22.2% |  -2.00µs |   0.2% → 0.3% | 9.0µs → 7.0µs |     1 | `__construct`    | `Composer\Util\RemoteFilesystem`     |
| -50.0% |  -1.00µs |  0.1% → <0.1% | 2.0µs → 1.0µs |     1 | `isCurlEnabled`  | `Composer\Util\HttpDownloader`       |

###### `guessGitVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |    Delta |             % |           Time | Calls | Callee                   | Location                                  |
| -----: | -------: | ------------: | -------------: | ----: | ------------------------ | ----------------------------------------- |
| -15.5% |  -0.55ms | 56.9% → 55.4% |  3.5ms → 3.0ms |     2 | `execute`                | `Composer\Util\ProcessExecutor`           |
| -12.7% |  -0.17ms | 21.2% → 21.4% |  1.3ms → 1.1ms |     1 | `versionFromGitTags`     | `Composer\Package\Version\VersionGuesser` |
| -13.4% |  -0.12ms |         14.8% |  0.9ms → 0.8ms |     1 | `getNoShowSignatureFlag` | `Composer\Util\Git`                       |
|  +5.3% | +21.00µs |   6.4% → 7.8% |          0.4ms |     1 | `loadClass`              | `Composer\Autoload\ClassLoader`           |
| +22.2% |  +2.00µs |   0.1% → 0.2% | 9.0µs → 11.0µs |     1 | `cleanEnv`               | `Composer\Util\Git`                       |

###### `wait` (`Symfony\Component\Process\Process`)

| Change |    Delta |             % |            Time | Calls | Callee                    | Location                            |
| -----: | -------: | ------------: | --------------: | ----: | ------------------------- | ----------------------------------- |
| -19.2% |  -0.63ms | 88.6% → 90.3% |   3.3ms → 2.6ms |    16 | `readPipes`               | `Symfony\Component\Process\Process` |
| -33.2% |  -0.09ms |   7.4% → 6.2% |   0.3ms → 0.2ms |    24 | `isRunning`               | `Symfony\Component\Process\Process` |
| -23.2% | -13.00µs |          1.5% |  0.1ms → 43.0µs |     8 | `updateStatus`            | `Symfony\Component\Process\Process` |
| -23.1% |  -9.00µs |   1.1% → 1.0% | 39.0µs → 30.0µs |     8 | `requireProcessIsStarted` | `Symfony\Component\Process\Process` |
| +28.6% |  +2.00µs |   0.2% → 0.3% |   7.0µs → 9.0µs |    16 | `checkTimeout`            | `Symfony\Component\Process\Process` |

###### `getTlsDefaults` (`Composer\Util\StreamContextFactory`)

|  Change |    Delta |             % |          Time | Calls | Callee                      | Location                        |
| ------: | -------: | ------------: | ------------: | ----: | --------------------------- | ------------------------------- |
|  -38.8% |  -0.72ms | 91.2% → 87.8% | 1.9ms → 1.1ms |     2 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`    |
|   -7.6% | -12.00µs |  7.7% → 11.2% | 0.2ms → 0.1ms |     1 | `loadClass`                 | `Composer\Autoload\ClassLoader` |
|  -50.0% |  -4.00µs |   0.4% → 0.3% | 8.0µs → 4.0µs |     2 | `isReadable`                | `Composer\Util\Filesystem`      |
| +100.0% |  +1.00µs |  <0.1% → 0.2% | 1.0µs → 2.0µs |     2 | `implode`                   | `<unknown>`                     |
| removed |  -1.00µs |  <0.1% → 0.0% |   1.0µs → 0ms |     2 | `is_dir`                    | `<unknown>`                     |

###### `validateCaFile` (`Composer\CaBundle\CaBundle`)

| Change |    Delta |             % |          Time | Calls | Callee               | Location             |
| -----: | -------: | ------------: | ------------: | ----: | -------------------- | -------------------- |
| -43.0% |  -0.68ms | 88.2% → 84.1% | 1.6ms → 0.9ms |     1 | `openssl_x509_parse` | `<unknown>`          |
| -22.9% | -30.00µs |   7.3% → 9.4% |         0.1ms |     1 | `file_get_contents`  | `<unknown>`          |
| -66.7% |  -4.00µs |   0.3% → 0.2% | 6.0µs → 2.0µs |     1 | `debug`              | `Composer\IO\BaseIO` |
|  -5.1% |  -3.00µs |   3.3% → 5.2% |         0.1ms |     1 | `preg_replace`       | `<unknown>`          |
| -50.0% |  -1.00µs |          0.1% | 2.0µs → 1.0µs |     1 | `realpath`           | `<unknown>`          |

###### `getSystemCaRootBundlePath` (`Composer\CaBundle\CaBundle`)

|  Change |   Delta |             % |          Time | Calls | Callee           | Location                     |
| ------: | ------: | ------------: | ------------: | ----: | ---------------- | ---------------------------- |
|  -39.0% | -0.72ms | 99.1% → 98.9% | 1.8ms → 1.1ms |     2 | `caFileUsable`   | `Composer\CaBundle\CaBundle` |
|  -66.7% | -2.00µs |   0.2% → 0.1% | 3.0µs → 1.0µs |    14 | `dirname`        | `<unknown>`                  |
|  -66.7% | -2.00µs |   0.2% → 0.1% | 3.0µs → 1.0µs |     2 | `getEnvVariable` | `Composer\CaBundle\CaBundle` |
|  +33.3% | +1.00µs |   0.2% → 0.4% | 3.0µs → 4.0µs |     1 | `caDirUsable`    | `Composer\CaBundle\CaBundle` |
| removed | -1.00µs |   0.1% → 0.0% |   1.0µs → 0ms |     1 | `array_merge`    | `<unknown>`                  |

###### `preg_replace_callback` (`<unknown>`)

| Change |   Delta |           % |            Time | Calls | Callee               | Location          |
| -----: | ------: | ----------: | --------------: | ----: | -------------------- | ----------------- |
| -15.2% | -7.00µs | 7.7% → 7.1% | 46.0µs → 39.0µs |     3 | `Composer\{closure}` | `Composer\Config` |

###### `file_get_contents` (`<unknown>`)

| Change |   Delta |           % |          Time | Calls | Callee   | Location                     |
| -----: | ------: | ----------: | ------------: | ----: | -------- | ---------------------------- |
| +25.0% | +1.00µs | 1.3% → 1.9% | 4.0µs → 5.0µs |     6 | `handle` | `Composer\Util\ErrorHandler` |

###### `rewind` (`FilterIterator`)

| Change |    Delta |             % |            Time | Calls | Callee        | Location                                                           |
| -----: | -------: | ------------: | --------------: | ----: | ------------- | ------------------------------------------------------------------ |
| -39.0% |  -0.09ms | 38.2% → 24.7% |   0.2ms → 0.1ms |    12 | `rewind`      | `FilterIterator`                                                   |
| -44.0% | -11.00µs |   4.3% → 2.5% | 25.0µs → 14.0µs |     6 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| -38.5% | -10.00µs |   4.5% → 2.9% | 26.0µs → 16.0µs |     3 | `accept`      | `Symfony\Component\Finder\Iterator\PathFilterIterator`             |
| -17.1% |  -7.00µs |   7.0% → 6.2% | 41.0µs → 34.0µs |     3 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| -33.3% |  -7.00µs |   3.6% → 2.5% | 21.0µs → 14.0µs |     3 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |

## Allocated heap

### Hottest functions

#### Self size

##### Regressions

Functions with the largest increase in bytes allocated within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|    Change |        Delta |             % |                Size | Function               | Location                                                       |
| --------: | -----------: | ------------: | ------------------: | ---------------------- | -------------------------------------------------------------- |
|     +0.3% |   +2.913 MiB | 87.5% → 87.4% |            1.04 GiB | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|     +1.7% | +639.656 KiB |          3.0% |   36 MiB → 36.7 MiB | `preg_match`           | `<unknown>`                                                    |
|     +2.3% | +522.445 KiB |   1.8% → 1.9% | 22.2 MiB → 22.7 MiB | `dump`                 | `Composer\Autoload\AutoloadGenerator`                          |
|     +1.0% | +230.919 KiB |          1.9% | 23.4 MiB → 23.7 MiB | `php_strip_whitespace` | `<unknown>`                                                    |
|     +1.9% |  +64.343 KiB |          0.3% | 3.38 MiB → 3.44 MiB | `matchStrictGroups`    | `Composer\Pcre\Preg`                                           |
| +13003.2% |      +64 KiB |         <0.1% |    504 B → 64.5 KiB | `createRepos`          | `Composer\Repository\RepositoryFactory`                        |
|     +0.8% |   +31.25 KiB |          0.3% | 3.62 MiB → 3.65 MiB | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|     +2.9% |  +28.875 KiB |          0.1% | 987 KiB → 1,016 KiB | `strtr`                | `<unknown>`                                                    |
|     +0.9% |  +26.853 KiB |          0.2% | 2.79 MiB → 2.82 MiB | `preg_match_all`       | `<unknown>`                                                    |
|     +1.5% |  +26.154 KiB |          0.1% | 1.68 MiB → 1.71 MiB | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                          |
|     +1.0% |  +23.773 KiB |          0.2% | 2.21 MiB → 2.24 MiB | `var_export`           | `<unknown>`                                                    |
|     +1.0% |  +20.109 KiB |          0.2% | 2.06 MiB → 2.08 MiB | `normalizePath`        | `Composer\Util\Filesystem`                                     |
|     +0.9% |      +18 KiB |          0.2% |  1.88 MiB → 1.9 MiB | `explode`              | `<unknown>`                                                    |
|     +1.2% |  +16.869 KiB |          0.1% | 1.41 MiB → 1.42 MiB | `{closure}`            | `<unknown>`                                                    |
|     +1.4% |  +15.656 KiB |          0.1% | 1.11 MiB → 1.13 MiB | `substr`               | `<unknown>`                                                    |
|     +0.9% |   +7.351 KiB |          0.1% |   780 KiB → 787 KiB | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                     |
|     +1.2% |   +5.968 KiB |         <0.1% |   502 KiB → 508 KiB | `findShortestPath`     | `Composer\Util\Filesystem`                                     |
|     +0.9% |   +5.296 KiB |         <0.1% |   590 KiB → 595 KiB | `normalizePath`        | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|     +0.7% |   +4.289 KiB |          0.1% |   639 KiB → 643 KiB | `getChildren`          | `RecursiveDirectoryIterator`                                   |
|     +1.2% |   +3.843 KiB |         <0.1% |   317 KiB → 321 KiB | `dirname`              | `<unknown>`                                                    |

###### Ours

|    Change |        Delta |             % |                Size | Function               | Location                                                           |
| --------: | -----------: | ------------: | ------------------: | ---------------------- | ------------------------------------------------------------------ |
|     +0.3% |   +2.913 MiB | 87.5% → 87.4% |            1.04 GiB | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|     +2.3% | +522.445 KiB |   1.8% → 1.9% | 22.2 MiB → 22.7 MiB | `dump`                 | `Composer\Autoload\AutoloadGenerator`                              |
|     +1.9% |  +64.343 KiB |          0.3% | 3.38 MiB → 3.44 MiB | `matchStrictGroups`    | `Composer\Pcre\Preg`                                               |
| +13003.2% |      +64 KiB |         <0.1% |    504 B → 64.5 KiB | `createRepos`          | `Composer\Repository\RepositoryFactory`                            |
|     +0.8% |   +31.25 KiB |          0.3% | 3.62 MiB → 3.65 MiB | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|     +1.5% |  +26.154 KiB |          0.1% | 1.68 MiB → 1.71 MiB | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                              |
|     +1.0% |  +20.109 KiB |          0.2% | 2.06 MiB → 2.08 MiB | `normalizePath`        | `Composer\Util\Filesystem`                                         |
|     +1.2% |  +16.869 KiB |          0.1% | 1.41 MiB → 1.42 MiB | `{closure}`            | `<unknown>`                                                        |
|     +0.9% |   +7.351 KiB |          0.1% |   780 KiB → 787 KiB | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                         |
|     +1.2% |   +5.968 KiB |         <0.1% |   502 KiB → 508 KiB | `findShortestPath`     | `Composer\Util\Filesystem`                                         |
|     +0.9% |   +5.296 KiB |         <0.1% |   590 KiB → 595 KiB | `normalizePath`        | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|   +213.5% |   +2.468 KiB |         <0.1% | 1.16 KiB → 3.63 KiB | `createObject`         | `Composer\Package\Loader\ArrayLoader`                              |
|     +1.1% |   +2.234 KiB |         <0.1% |   199 KiB → 201 KiB | `getPathCode`          | `Composer\Autoload\AutoloadGenerator`                              |
|     +1.2% |   +1.312 KiB |         <0.1% |   112 KiB → 113 KiB | `isMatch`              | `Composer\Pcre\Preg`                                               |
|     +0.9% |       +960 B |         <0.1% |   101 KiB → 102 KiB | `replaceCallback`      | `Composer\Pcre\Preg`                                               |
|     +1.0% |       +912 B |         <0.1% | 87.6 KiB → 88.5 KiB | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|       new |       +256 B |  0.0% → <0.1% |         0 B → 256 B | `loadComposerAuthEnv`  | `Composer\Factory`                                                 |
|     +0.7% |       +240 B |         <0.1% | 35.2 KiB → 35.4 KiB | `getChildren`          | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|     +0.9% |       +192 B |         <0.1% | 20.6 KiB → 20.8 KiB | `matchAllStrictGroups` | `Composer\Pcre\Preg`                                               |
|       new |       +176 B |  0.0% → <0.1% |         0 B → 176 B | `isDocker`             | `Composer\Util\Platform`                                           |

###### Standard library

| Change |        Delta |            % |                Size | Function               | Location                     |
| -----: | -----------: | -----------: | ------------------: | ---------------------- | ---------------------------- |
|  +1.7% | +639.656 KiB |         3.0% |   36 MiB → 36.7 MiB | `preg_match`           | `<unknown>`                  |
|  +1.0% | +230.919 KiB |         1.9% | 23.4 MiB → 23.7 MiB | `php_strip_whitespace` | `<unknown>`                  |
|  +2.9% |  +28.875 KiB |         0.1% | 987 KiB → 1,016 KiB | `strtr`                | `<unknown>`                  |
|  +0.9% |  +26.853 KiB |         0.2% | 2.79 MiB → 2.82 MiB | `preg_match_all`       | `<unknown>`                  |
|  +1.0% |  +23.773 KiB |         0.2% | 2.21 MiB → 2.24 MiB | `var_export`           | `<unknown>`                  |
|  +0.9% |      +18 KiB |         0.2% |  1.88 MiB → 1.9 MiB | `explode`              | `<unknown>`                  |
|  +1.4% |  +15.656 KiB |         0.1% | 1.11 MiB → 1.13 MiB | `substr`               | `<unknown>`                  |
|  +0.7% |   +4.289 KiB |         0.1% |   639 KiB → 643 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  +1.2% |   +3.843 KiB |        <0.1% |   317 KiB → 321 KiB | `dirname`              | `<unknown>`                  |
|  +0.9% |   +2.976 KiB |        <0.1% |   317 KiB → 320 KiB | `pathinfo`             | `<unknown>`                  |
|  +1.1% |   +2.548 KiB |        <0.1% |   230 KiB → 233 KiB | `implode`              | `<unknown>`                  |
|  +0.4% |   +1.203 KiB |        <0.1% |   298 KiB → 299 KiB | `preg_replace`         | `<unknown>`                  |
|  +1.1% |   +1.201 KiB |        <0.1% |   112 KiB → 113 KiB | `realpath`             | `<unknown>`                  |
|  +1.2% |     +1,000 B |        <0.1% | 83.6 KiB → 84.6 KiB | `ltrim`                | `<unknown>`                  |
|  +0.1% |       +804 B |         0.1% |   669 KiB → 670 KiB | `file_get_contents`    | `<unknown>`                  |
|  +0.3% |       +800 B |        <0.1% |   262 KiB → 263 KiB | `json_decode`          | `<unknown>`                  |
|  +1.0% |       +784 B |        <0.1% | 73.9 KiB → 74.7 KiB | `getFilename`          | `DirectoryIterator`          |
|    new |       +784 B | 0.0% → <0.1% |         0 B → 784 B | `hash`                 | `<unknown>`                  |
|  +1.0% |       +688 B |        <0.1% |   67 KiB → 67.7 KiB | `key`                  | `FilesystemIterator`         |
|  +0.9% |       +496 B |        <0.1% | 52.2 KiB → 52.7 KiB | `__construct`          | `SplFileInfo`                |

##### Improvements

Functions with the largest decrease in bytes allocated within the function body, excluding callees. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |      Delta |            % |                Size | Function                     | Location                                    |
| ------: | ---------: | -----------: | ------------------: | ---------------------------- | ------------------------------------------- |
|  -10.5% | -64.25 KiB |        <0.1% |   610 KiB → 546 KiB | `fread`                      | `<unknown>`                                 |
|  -10.9% | -4.562 KiB |        <0.1% |   42 KiB → 37.4 KiB | `readAndWrite`               | `Symfony\Component\Process\Pipes\UnixPipes` |
|     ~0% | -2.722 KiB |  3.4% → 3.3% |            40.7 MiB | `{closure}`                  | `Composer\Autoload`                         |
|  -11.1% | -2.531 KiB |        <0.1% | 22.9 KiB → 20.4 KiB | `proc_get_status`            | `<unknown>`                                 |
|  -51.4% | -2.468 KiB |        <0.1% |  4.8 KiB → 2.34 KiB | `configure`                  | `Composer\Command\InitCommand`              |
|  -11.9% | -1.906 KiB |        <0.1% | 16.1 KiB → 14.2 KiB | `stream_select`              | `<unknown>`                                 |
| removed |     -768 B | <0.1% → 0.0% |         768 B → 0 B | `md5`                        | `<unknown>`                                 |
| removed |     -384 B | <0.1% → 0.0% |         384 B → 0 B | `uniqid`                     | `<unknown>`                                 |
|  -42.9% |     -384 B |        <0.1% |       896 B → 512 B | `microtime`                  | `<unknown>`                                 |
|   -5.6% |     -160 B |        <0.1% | 2.77 KiB → 2.62 KiB | `set_error_handler`          | `<unknown>`                                 |
|  -20.0% |     -128 B |        <0.1% |       640 B → 512 B | `assert`                     | `<unknown>`                                 |
|   -8.5% |     -128 B |        <0.1% | 1.47 KiB → 1.34 KiB | `trim`                       | `<unknown>`                                 |
|   -1.1% |      -44 B |        <0.1% |    4.04 KiB → 4 KiB | `file_put_contents`          | `<unknown>`                                 |
|   -4.7% |      -16 B |        <0.1% |       344 B → 328 B | `Composer\Console\{closure}` | `Composer\Console\Application`              |

###### Ours

| Change |      Delta |           % |               Size | Function                     | Location                                    |
| -----: | ---------: | ----------: | -----------------: | ---------------------------- | ------------------------------------------- |
| -10.9% | -4.562 KiB |       <0.1% |  42 KiB → 37.4 KiB | `readAndWrite`               | `Symfony\Component\Process\Pipes\UnixPipes` |
|    ~0% | -2.722 KiB | 3.4% → 3.3% |           40.7 MiB | `{closure}`                  | `Composer\Autoload`                         |
| -51.4% | -2.468 KiB |       <0.1% | 4.8 KiB → 2.34 KiB | `configure`                  | `Composer\Command\InitCommand`              |
|  -4.7% |      -16 B |       <0.1% |      344 B → 328 B | `Composer\Console\{closure}` | `Composer\Console\Application`              |

###### Standard library

|  Change |      Delta |            % |                Size | Function            | Location    |
| ------: | ---------: | -----------: | ------------------: | ------------------- | ----------- |
|  -10.5% | -64.25 KiB |        <0.1% |   610 KiB → 546 KiB | `fread`             | `<unknown>` |
|  -11.1% | -2.531 KiB |        <0.1% | 22.9 KiB → 20.4 KiB | `proc_get_status`   | `<unknown>` |
|  -11.9% | -1.906 KiB |        <0.1% | 16.1 KiB → 14.2 KiB | `stream_select`     | `<unknown>` |
| removed |     -768 B | <0.1% → 0.0% |         768 B → 0 B | `md5`               | `<unknown>` |
| removed |     -384 B | <0.1% → 0.0% |         384 B → 0 B | `uniqid`            | `<unknown>` |
|  -42.9% |     -384 B |        <0.1% |       896 B → 512 B | `microtime`         | `<unknown>` |
|   -5.6% |     -160 B |        <0.1% | 2.77 KiB → 2.62 KiB | `set_error_handler` | `<unknown>` |
|  -20.0% |     -128 B |        <0.1% |       640 B → 512 B | `assert`            | `<unknown>` |
|   -8.5% |     -128 B |        <0.1% | 1.47 KiB → 1.34 KiB | `trim`              | `<unknown>` |
|   -1.1% |      -44 B |        <0.1% |    4.04 KiB → 4 KiB | `file_put_contents` | `<unknown>` |

#### Total size

##### Regressions

Functions with the largest increase in bytes allocated within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self size on the base or the current side.

| Change |        Delta |             % |                Size | Function               | Location                                       |
| -----: | -----------: | ------------: | ------------------: | ---------------------- | ---------------------------------------------- |
|  +0.4% |   +4.599 MiB |         99.5% |            1.18 GiB | `doRun`                | `Composer\Console\Application`                 |
|  +0.4% |   +4.599 MiB |         99.5% |            1.18 GiB | `run`                  | `Composer\Console\Application`                 |
|  +0.4% |   +4.599 MiB |         99.5% |            1.18 GiB | `run`                  | `Symfony\Component\Console\Application`        |
|  +0.4% |   +4.591 MiB |         98.3% | 1.16 GiB → 1.17 GiB | `run`                  | `Symfony\Component\Console\Command\Command`    |
|  +0.4% |   +4.591 MiB |         98.3% | 1.16 GiB → 1.17 GiB | `doRun`                | `Symfony\Component\Console\Application`        |
|  +0.4% |   +4.591 MiB |         98.3% | 1.16 GiB → 1.17 GiB | `doRunCommand`         | `Symfony\Component\Console\Application`        |
|  +0.4% |   +4.573 MiB |        100.0% | 1.18 GiB → 1.19 GiB | `main()`               | `<unknown>`                                    |
|  +0.4% |   +4.566 MiB |         96.4% | 1.14 GiB → 1.15 GiB | `dump`                 | `Composer\Autoload\AutoloadGenerator`          |
|  +0.4% |   +4.566 MiB |         96.4% | 1.14 GiB → 1.15 GiB | `execute`              | `Composer\Command\DumpAutoloadCommand`         |
|  +0.3% |   +3.922 MiB |         93.6% |            1.11 GiB | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +0.3% |   +3.868 MiB |         93.0% |             1.1 GiB | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +0.3% |   +3.608 MiB | 90.8% → 90.7% | 1.07 GiB → 1.08 GiB | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.8% | +700.421 KiB |   3.2% → 3.3% | 38.9 MiB → 39.6 MiB | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                           |
|  +1.8% | +700.421 KiB |   3.2% → 3.3% | 38.9 MiB → 39.6 MiB | `matchStrictGroups`    | `Composer\Pcre\Preg`                           |
|  +1.8% | +697.843 KiB |          3.2% | 38.7 MiB → 39.3 MiB | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.7% | +639.656 KiB |          3.0% |   36 MiB → 36.7 MiB | `preg_match`           | `<unknown>`                                    |
|  +1.7% | +639.656 KiB |          3.0% |   36 MiB → 36.6 MiB | `match`                | `Composer\Pcre\Preg`                           |
|  +1.7% | +639.656 KiB |          3.0% |   36 MiB → 36.6 MiB | `pregMatch`            | `Composer\Pcre\Preg`                           |
|  +1.0% | +230.919 KiB |          1.9% | 23.4 MiB → 23.7 MiB | `php_strip_whitespace` | `<unknown>`                                    |
|  +9.7% |  +73.147 KiB |          0.1% |   753 KiB → 826 KiB | `load`                 | `Composer\Package\Loader\ArrayLoader`          |

###### Ours

| Change |        Delta |             % |                Size | Function              | Location                                       |
| -----: | -----------: | ------------: | ------------------: | --------------------- | ---------------------------------------------- |
|  +0.4% |   +4.599 MiB |         99.5% |            1.18 GiB | `doRun`               | `Composer\Console\Application`                 |
|  +0.4% |   +4.599 MiB |         99.5% |            1.18 GiB | `run`                 | `Composer\Console\Application`                 |
|  +0.4% |   +4.599 MiB |         99.5% |            1.18 GiB | `run`                 | `Symfony\Component\Console\Application`        |
|  +0.4% |   +4.591 MiB |         98.3% | 1.16 GiB → 1.17 GiB | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  +0.4% |   +4.591 MiB |         98.3% | 1.16 GiB → 1.17 GiB | `doRun`               | `Symfony\Component\Console\Application`        |
|  +0.4% |   +4.591 MiB |         98.3% | 1.16 GiB → 1.17 GiB | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  +0.4% |   +4.573 MiB |        100.0% | 1.18 GiB → 1.19 GiB | `main()`              | `<unknown>`                                    |
|  +0.4% |   +4.566 MiB |         96.4% | 1.14 GiB → 1.15 GiB | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  +0.4% |   +4.566 MiB |         96.4% | 1.14 GiB → 1.15 GiB | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  +0.3% |   +3.922 MiB |         93.6% |            1.11 GiB | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +0.3% |   +3.868 MiB |         93.0% |             1.1 GiB | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +0.3% |   +3.608 MiB | 90.8% → 90.7% | 1.07 GiB → 1.08 GiB | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.8% | +700.421 KiB |   3.2% → 3.3% | 38.9 MiB → 39.6 MiB | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  +1.8% | +700.421 KiB |   3.2% → 3.3% | 38.9 MiB → 39.6 MiB | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  +1.8% | +697.843 KiB |          3.2% | 38.7 MiB → 39.3 MiB | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.7% | +639.656 KiB |          3.0% |   36 MiB → 36.6 MiB | `match`               | `Composer\Pcre\Preg`                           |
|  +1.7% | +639.656 KiB |          3.0% |   36 MiB → 36.6 MiB | `pregMatch`           | `Composer\Pcre\Preg`                           |
|  +9.7% |  +73.147 KiB |          0.1% |   753 KiB → 826 KiB | `load`                | `Composer\Package\Loader\ArrayLoader`          |
|  +9.7% |  +73.147 KiB |          0.1% |   751 KiB → 825 KiB | `createObject`        | `Composer\Package\Loader\ArrayLoader`          |
|  +1.5% |  +72.505 KiB |          0.4% | 4.59 MiB → 4.67 MiB | `getStaticFile`       | `Composer\Autoload\AutoloadGenerator`          |

###### Standard library

| Change |        Delta |            % |                Size | Function               | Location                     |
| -----: | -----------: | -----------: | ------------------: | ---------------------- | ---------------------------- |
|  +1.7% | +639.656 KiB |         3.0% |   36 MiB → 36.7 MiB | `preg_match`           | `<unknown>`                  |
|  +1.0% | +230.919 KiB |         1.9% | 23.4 MiB → 23.7 MiB | `php_strip_whitespace` | `<unknown>`                  |
|  +0.8% |  +38.789 KiB |         0.4% | 4.55 MiB → 4.59 MiB | `next`                 | `FilterIterator`             |
|  +2.9% |  +28.875 KiB |         0.1% | 987 KiB → 1,016 KiB | `strtr`                | `<unknown>`                  |
|  +0.9% |  +26.853 KiB |         0.2% | 2.79 MiB → 2.82 MiB | `preg_match_all`       | `<unknown>`                  |
|  +1.0% |  +23.773 KiB |         0.2% | 2.21 MiB → 2.24 MiB | `var_export`           | `<unknown>`                  |
|  +0.9% |      +18 KiB |         0.2% |  1.88 MiB → 1.9 MiB | `explode`              | `<unknown>`                  |
|  +1.4% |  +15.656 KiB |         0.1% | 1.11 MiB → 1.13 MiB | `substr`               | `<unknown>`                  |
|  +0.6% |   +4.734 KiB |         0.1% |   791 KiB → 796 KiB | `rewind`               | `FilterIterator`             |
|  +0.7% |   +4.539 KiB |         0.1% |   676 KiB → 681 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  +1.2% |   +3.843 KiB |        <0.1% |   317 KiB → 321 KiB | `dirname`              | `<unknown>`                  |
|  +0.9% |   +2.976 KiB |        <0.1% |   317 KiB → 320 KiB | `pathinfo`             | `<unknown>`                  |
|  +1.1% |   +2.548 KiB |        <0.1% |   230 KiB → 233 KiB | `implode`              | `<unknown>`                  |
|  +0.4% |   +1.203 KiB |        <0.1% |   298 KiB → 299 KiB | `preg_replace`         | `<unknown>`                  |
|  +1.1% |   +1.201 KiB |        <0.1% |   112 KiB → 113 KiB | `realpath`             | `<unknown>`                  |
|  +1.2% |     +1,000 B |        <0.1% | 83.6 KiB → 84.6 KiB | `ltrim`                | `<unknown>`                  |
|  +0.1% |       +804 B |         0.1% |   669 KiB → 670 KiB | `file_get_contents`    | `<unknown>`                  |
|  +0.3% |       +800 B |        <0.1% |   262 KiB → 263 KiB | `json_decode`          | `<unknown>`                  |
|  +1.0% |       +784 B |        <0.1% | 73.9 KiB → 74.7 KiB | `getFilename`          | `DirectoryIterator`          |
|    new |       +784 B | 0.0% → <0.1% |         0 B → 784 B | `hash`                 | `<unknown>`                  |

##### Improvements

Functions with the largest decrease in bytes allocated within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self size on the base or the current side.

| Change |        Delta |            % |                Size | Function                 | Location                                    |
| -----: | -----------: | -----------: | ------------------: | ------------------------ | ------------------------------------------- |
| -47.0% | -169.656 KiB |        <0.1% |   361 KiB → 191 KiB | `updateStatus`           | `Symfony\Component\Process\Process`         |
| -52.1% | -169.656 KiB |        <0.1% |   326 KiB → 156 KiB | `isRunning`              | `Symfony\Component\Process\Process`         |
|  -3.5% |  -73.406 KiB |         0.2% | 2.04 MiB → 1.97 MiB | `runProcess`             | `Composer\Util\ProcessExecutor`             |
|  -3.5% |  -73.406 KiB |         0.2% | 2.05 MiB → 1.98 MiB | `doExecute`              | `Composer\Util\ProcessExecutor`             |
|  -6.0% |  -73.406 KiB |         0.1% | 1.19 MiB → 1.11 MiB | `run`                    | `Symfony\Component\Process\Process`         |
| -10.8% |  -73.406 KiB | 0.1% → <0.1% |   679 KiB → 605 KiB | `wait`                   | `Symfony\Component\Process\Process`         |
|  -3.5% |  -73.406 KiB |         0.2% | 2.05 MiB → 1.98 MiB | `execute`                | `Composer\Util\ProcessExecutor`             |
|  -2.7% |  -73.299 KiB |         0.2% | 2.69 MiB → 2.62 MiB | `guessVersion`           | `Composer\Package\Version\VersionGuesser`   |
| -17.8% |  -72.023 KiB |        <0.1% |   404 KiB → 332 KiB | `configure`              | `Composer\Command\InitCommand`              |
|  -5.5% |  -71.984 KiB |         0.1% |  1.27 MiB → 1.2 MiB | `__construct`            | `Symfony\Component\Console\Command\Command` |
| -10.5% |  -70.875 KiB | 0.1% → <0.1% |   675 KiB → 604 KiB | `readAndWrite`           | `Symfony\Component\Process\Pipes\UnixPipes` |
| -10.5% |  -70.875 KiB | 0.1% → <0.1% |   677 KiB → 606 KiB | `readPipes`              | `Symfony\Component\Process\Process`         |
|  -3.9% |  -65.578 KiB |         0.1% | 1.64 MiB → 1.57 MiB | `createRepository`       | `Composer\Repository\RepositoryManager`     |
| -10.5% |   -64.25 KiB |        <0.1% |   610 KiB → 546 KiB | `fread`                  | `<unknown>`                                 |
|  -0.5% |  -58.277 KiB |         1.0% |   12 MiB → 11.9 MiB | `find`                   | `Symfony\Component\Console\Application`     |
|  -0.5% |  -58.277 KiB |         1.0% |   12 MiB → 11.9 MiB | `init`                   | `Symfony\Component\Console\Application`     |
|  -0.5% |  -58.277 KiB |         1.0% |            11.7 MiB | `getDefaultCommands`     | `Composer\Console\Application`              |
|  -1.7% |  -35.502 KiB |         0.2% | 2.04 MiB → 2.01 MiB | `guessGitVersion`        | `Composer\Package\Version\VersionGuesser`   |
|  -6.8% |  -18.351 KiB |        <0.1% |   271 KiB → 252 KiB | `guessSvnVersion`        | `Composer\Package\Version\VersionGuesser`   |
| -13.0% |  -17.257 KiB |        <0.1% |   133 KiB → 116 KiB | `getNoShowSignatureFlag` | `Composer\Util\Git`                         |

###### Ours

| Change |        Delta |            % |                Size | Function                 | Location                                    |
| -----: | -----------: | -----------: | ------------------: | ------------------------ | ------------------------------------------- |
| -47.0% | -169.656 KiB |        <0.1% |   361 KiB → 191 KiB | `updateStatus`           | `Symfony\Component\Process\Process`         |
| -52.1% | -169.656 KiB |        <0.1% |   326 KiB → 156 KiB | `isRunning`              | `Symfony\Component\Process\Process`         |
|  -3.5% |  -73.406 KiB |         0.2% | 2.04 MiB → 1.97 MiB | `runProcess`             | `Composer\Util\ProcessExecutor`             |
|  -3.5% |  -73.406 KiB |         0.2% | 2.05 MiB → 1.98 MiB | `doExecute`              | `Composer\Util\ProcessExecutor`             |
|  -6.0% |  -73.406 KiB |         0.1% | 1.19 MiB → 1.11 MiB | `run`                    | `Symfony\Component\Process\Process`         |
| -10.8% |  -73.406 KiB | 0.1% → <0.1% |   679 KiB → 605 KiB | `wait`                   | `Symfony\Component\Process\Process`         |
|  -3.5% |  -73.406 KiB |         0.2% | 2.05 MiB → 1.98 MiB | `execute`                | `Composer\Util\ProcessExecutor`             |
|  -2.7% |  -73.299 KiB |         0.2% | 2.69 MiB → 2.62 MiB | `guessVersion`           | `Composer\Package\Version\VersionGuesser`   |
| -17.8% |  -72.023 KiB |        <0.1% |   404 KiB → 332 KiB | `configure`              | `Composer\Command\InitCommand`              |
|  -5.5% |  -71.984 KiB |         0.1% |  1.27 MiB → 1.2 MiB | `__construct`            | `Symfony\Component\Console\Command\Command` |
| -10.5% |  -70.875 KiB | 0.1% → <0.1% |   675 KiB → 604 KiB | `readAndWrite`           | `Symfony\Component\Process\Pipes\UnixPipes` |
| -10.5% |  -70.875 KiB | 0.1% → <0.1% |   677 KiB → 606 KiB | `readPipes`              | `Symfony\Component\Process\Process`         |
|  -3.9% |  -65.578 KiB |         0.1% | 1.64 MiB → 1.57 MiB | `createRepository`       | `Composer\Repository\RepositoryManager`     |
|  -0.5% |  -58.277 KiB |         1.0% |   12 MiB → 11.9 MiB | `find`                   | `Symfony\Component\Console\Application`     |
|  -0.5% |  -58.277 KiB |         1.0% |   12 MiB → 11.9 MiB | `init`                   | `Symfony\Component\Console\Application`     |
|  -0.5% |  -58.277 KiB |         1.0% |            11.7 MiB | `getDefaultCommands`     | `Composer\Console\Application`              |
|  -1.7% |  -35.502 KiB |         0.2% | 2.04 MiB → 2.01 MiB | `guessGitVersion`        | `Composer\Package\Version\VersionGuesser`   |
|  -6.8% |  -18.351 KiB |        <0.1% |   271 KiB → 252 KiB | `guessSvnVersion`        | `Composer\Package\Version\VersionGuesser`   |
| -13.0% |  -17.257 KiB |        <0.1% |   133 KiB → 116 KiB | `getNoShowSignatureFlag` | `Composer\Util\Git`                         |
| -13.0% |  -17.257 KiB |        <0.1% |   133 KiB → 116 KiB | `getVersion`             | `Composer\Util\Git`                         |

###### Standard library

|  Change |      Delta |            % |                Size | Function                | Location    |
| ------: | ---------: | -----------: | ------------------: | ----------------------- | ----------- |
|  -10.5% | -64.25 KiB |        <0.1% |   610 KiB → 546 KiB | `fread`                 | `<unknown>` |
|  -11.1% | -2.531 KiB |        <0.1% | 22.9 KiB → 20.4 KiB | `proc_get_status`       | `<unknown>` |
|  -11.9% | -1.906 KiB |        <0.1% | 16.1 KiB → 14.2 KiB | `stream_select`         | `<unknown>` |
| removed |     -768 B | <0.1% → 0.0% |         768 B → 0 B | `md5`                   | `<unknown>` |
| removed |     -384 B | <0.1% → 0.0% |         384 B → 0 B | `uniqid`                | `<unknown>` |
|  -42.9% |     -384 B |        <0.1% |       896 B → 512 B | `microtime`             | `<unknown>` |
|   -1.5% |     -256 B |        <0.1% |   17 KiB → 16.8 KiB | `preg_replace_callback` | `<unknown>` |
|   -5.6% |     -160 B |        <0.1% | 2.77 KiB → 2.62 KiB | `set_error_handler`     | `<unknown>` |
|  -20.0% |     -128 B |        <0.1% |       640 B → 512 B | `assert`                | `<unknown>` |
|   -8.5% |     -128 B |        <0.1% | 1.47 KiB → 1.34 KiB | `trim`                  | `<unknown>` |
|   -1.1% |      -44 B |        <0.1% |    4.04 KiB → 4 KiB | `file_put_contents`     | `<unknown>` |

##### Callers

Callers with the largest change in contribution to each function's total size. Inlining can make caller attribution imprecise.

###### `doRun` (`Composer\Console\Application`)

| Change |      Delta |      % |     Size | Calls | Caller | Location                                |
| -----: | ---------: | -----: | -------: | ----: | ------ | --------------------------------------- |
|  +0.4% | +4.599 MiB | 100.0% | 1.18 GiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |      Delta |      % |     Size | Calls | Caller   | Location    |
| -----: | ---------: | -----: | -------: | ----: | -------- | ----------- |
|  +0.4% | +4.599 MiB | 100.0% | 1.18 GiB |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |     Size | Calls | Caller | Location                       |
| -----: | ---------: | -----: | -------: | ----: | ------ | ------------------------------ |
|  +0.4% | +4.599 MiB | 100.0% | 1.18 GiB |     1 | `run`  | `Composer\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |      Delta |      % |                Size | Calls | Caller         | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | -------------- | --------------------------------------- |
|  +0.4% | +4.591 MiB | 100.0% | 1.16 GiB → 1.17 GiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |                Size | Calls | Caller  | Location                       |
| -----: | ---------: | -----: | ------------------: | ----: | ------- | ------------------------------ |
|  +0.4% | +4.591 MiB | 100.0% | 1.16 GiB → 1.17 GiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |                Size | Calls | Caller  | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | ------- | --------------------------------------- |
|  +0.4% | +4.591 MiB | 100.0% | 1.16 GiB → 1.17 GiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |      Delta |      % |                Size | Calls | Caller    | Location                               |
| -----: | ---------: | -----: | ------------------: | ----: | --------- | -------------------------------------- |
|  +0.4% | +4.566 MiB | 100.0% | 1.14 GiB → 1.15 GiB |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |      Delta |      % |                Size | Calls | Caller | Location                                    |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | ------------------------------------------- |
|  +0.4% | +4.566 MiB | 100.0% | 1.14 GiB → 1.15 GiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |      Delta |      % |     Size | Calls | Caller | Location                              |
| -----: | ---------: | -----: | -------: | ----: | ------ | ------------------------------------- |
|  +0.3% | +3.922 MiB | 100.0% | 1.11 GiB |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |      Delta |      % |    Size |     Calls | Caller      | Location                                       |
| -----: | ---------: | -----: | ------: | --------: | ----------- | ---------------------------------------------- |
|  +0.3% | +3.868 MiB | 100.0% | 1.1 GiB | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |      Delta |      % |                Size |     Calls | Caller        | Location                                   |
| -----: | ---------: | -----: | ------------------: | --------: | ------------- | ------------------------------------------ |
|  +0.3% | +3.608 MiB | 100.0% | 1.07 GiB → 1.08 GiB | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |        Delta |     % |                Size |             Calls | Caller          | Location                                       |
| -----: | -----------: | ----: | ------------------: | ----------------: | --------------- | ---------------------------------------------- |
|  +1.8% | +697.843 KiB | 99.3% | 38.7 MiB → 39.3 MiB | 107,467 → 109,496 | `match`         | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.0% |   +2.062 KiB |  0.5% |   214 KiB → 216 KiB |     2,485 → 2,509 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  +0.9% |       +528 B |  0.1% | 56.3 KiB → 56.8 KiB |         654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |        Delta |      % |                Size |             Calls | Caller                | Location             |
| -----: | -----------: | -----: | ------------------: | ----------------: | --------------------- | -------------------- |
|  +1.8% | +700.421 KiB | 100.0% | 38.9 MiB → 39.6 MiB | 110,607 → 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |        Delta |     % |                Size |             Calls | Caller  | Location                                    |
| -----: | -----------: | ----: | ------------------: | ----------------: | ------- | ------------------------------------------- |
|  +1.8% | +697.843 KiB | 99.9% | 38.6 MiB → 39.3 MiB | 107,437 → 109,466 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `preg_match` (`<unknown>`)

| Change |        Delta |     % |              Size |             Calls | Caller      | Location             |
| -----: | -----------: | ----: | ----------------: | ----------------: | ----------- | -------------------- |
|  +1.7% | +639.656 KiB | 99.9% | 36 MiB → 36.6 MiB | 114,742 → 116,846 | `pregMatch` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |        Delta |     % |                Size |             Calls | Caller              | Location             |
| -----: | -----------: | ----: | ------------------: | ----------------: | ------------------- | -------------------- |
|  +1.7% | +636.078 KiB | 98.8% | 35.6 MiB → 36.2 MiB | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  +0.8% |   +3.578 KiB |  1.2% |   446 KiB → 450 KiB |     4,135 → 4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |        Delta |      % |              Size |             Calls | Caller  | Location             |
| -----: | -----------: | -----: | ----------------: | ----------------: | ------- | -------------------- |
|  +1.7% | +639.656 KiB | 100.0% | 36 MiB → 36.6 MiB | 114,742 → 116,846 | `match` | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

| Change |        Delta |      % |                Size |     Calls | Caller        | Location                                   |
| -----: | -----------: | -----: | ------------------: | --------: | ------------- | ------------------------------------------ |
|  +1.0% | +230.919 KiB | 100.0% | 23.4 MiB → 23.7 MiB | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `load` (`Composer\Package\Loader\ArrayLoader`)

| Change |       Delta |      % |              Size | Calls | Caller | Location                                    |
| -----: | ----------: | -----: | ----------------: | ----: | ------ | ------------------------------------------- |
|  +9.7% | +73.147 KiB | 100.0% | 753 KiB → 826 KiB |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `createObject` (`Composer\Package\Loader\ArrayLoader`)

| Change |       Delta |      % |              Size | Calls | Caller | Location                              |
| -----: | ----------: | -----: | ----------------: | ----: | ------ | ------------------------------------- |
|  +9.7% | +73.147 KiB | 100.0% | 751 KiB → 825 KiB |     1 | `load` | `Composer\Package\Loader\ArrayLoader` |

###### `getStaticFile` (`Composer\Autoload\AutoloadGenerator`)

| Change |       Delta |      % |                Size | Calls | Caller | Location                              |
| -----: | ----------: | -----: | ------------------: | ----: | ------ | ------------------------------------- |
|  +1.5% | +72.505 KiB | 100.0% | 4.59 MiB → 4.67 MiB |     1 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `next` (`FilterIterator`)

| Change |       Delta |      % |                Size |         Calls | Caller      | Location                                       |
| -----: | ----------: | -----: | ------------------: | ------------: | ----------- | ---------------------------------------------- |
|  +0.8% | +38.789 KiB | 100.0% | 4.55 MiB → 4.59 MiB |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +0.8% | +38.789 KiB | 100.0% | 4.55 MiB → 4.59 MiB | 2,179 → 2,198 | `next`      | `FilterIterator`                               |

###### `strtr` (`<unknown>`)

| Change |       Delta |     % |              Size | Calls | Caller          | Location                              |
| -----: | ----------: | ----: | ----------------: | ----: | --------------- | ------------------------------------- |
|  +3.0% | +28.875 KiB | 98.1% | 969 KiB → 997 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `preg_match_all` (`<unknown>`)

| Change |       Delta |     % |               Size |         Calls | Caller     | Location             |
| -----: | ----------: | ----: | -----------------: | ------------: | ---------- | -------------------- |
|  +0.9% | +26.853 KiB | 99.2% | 2.77 MiB → 2.8 MiB | 1,308 → 1,320 | `matchAll` | `Composer\Pcre\Preg` |

###### `var_export` (`<unknown>`)

| Change |       Delta |     % |                Size |     Calls | Caller          | Location                              |
| -----: | ----------: | ----: | ------------------: | --------: | --------------- | ------------------------------------- |
|  +1.0% | +15.296 KiB | 66.1% | 1.46 MiB → 1.48 MiB |         5 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |
|  +1.1% |  +4.648 KiB | 18.4% |   417 KiB → 421 KiB | 618 → 624 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator` |
|  +1.1% |  +3.828 KiB | 15.5% |   351 KiB → 354 KiB | 618 → 624 | `dump`          | `Composer\Autoload\AutoloadGenerator` |

###### `explode` (`<unknown>`)

| Change |       Delta |             % |                Size |         Calls | Caller          | Location                                       |
| -----: | ----------: | ------------: | ------------------: | ------------: | --------------- | ---------------------------------------------- |
|  +1.0% | +13.992 KiB | 72.7% → 72.8% | 1.37 MiB → 1.38 MiB | 2,485 → 2,509 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  +0.9% |  +4.007 KiB |         22.1% |   425 KiB → 429 KiB |     654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `substr` (`<unknown>`)

| Change |      Delta |             % |                Size |           Calls | Caller             | Location                                       |
| -----: | ---------: | ------------: | ------------------: | --------------: | ------------------ | ---------------------------------------------- |
|  +1.5% | +12.64 KiB | 72.5% → 72.6% |   824 KiB → 837 KiB | 25,610 → 26,003 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.1% | +1.531 KiB | 12.2% → 12.1% |   138 KiB → 140 KiB |   1,868 → 1,886 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  +1.1% |     +856 B |          6.6% | 75.5 KiB → 76.4 KiB |   1,234 → 1,246 | `findShortestPath` | `Composer\Util\Filesystem`                     |
|  +1.1% |     +664 B |          5.3% | 60.2 KiB → 60.9 KiB |       654 → 660 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `rewind` (`FilterIterator`)

| Change |      Delta |             % |              Size |     Calls | Caller | Location         |
| -----: | ---------: | ------------: | ----------------: | --------: | ------ | ---------------- |
|  +0.7% | +4.734 KiB | 86.2% → 86.3% | 682 KiB → 687 KiB | 146 → 147 | `next` | `FilterIterator` |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |      Delta |      % |              Size |     Calls | Caller        | Location                                                       |
| -----: | ---------: | -----: | ----------------: | --------: | ------------- | -------------------------------------------------------------- |
|  +0.7% | +4.539 KiB | 100.0% | 676 KiB → 681 KiB | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `dirname` (`<unknown>`)

| Change |      Delta |     % |              Size |         Calls | Caller             | Location                   |
| -----: | ---------: | ----: | ----------------: | ------------: | ------------------ | -------------------------- |
|  +1.2% | +3.843 KiB | 99.4% | 315 KiB → 319 KiB | 4,709 → 4,763 | `findShortestPath` | `Composer\Util\Filesystem` |

###### `pathinfo` (`<unknown>`)

| Change |      Delta |     % |              Size |     Calls | Caller      | Location                                       |
| -----: | ---------: | ----: | ----------------: | --------: | ----------- | ---------------------------------------------- |
|  +0.9% | +2.976 KiB | 99.8% | 317 KiB → 320 KiB | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `implode` (`<unknown>`)

| Change |      Delta |     % |                Size |         Calls | Caller          | Location                                       |
| -----: | ---------: | ----: | ------------------: | ------------: | --------------- | ---------------------------------------------- |
|  +1.1% | +1.898 KiB | 71.9% |   165 KiB → 167 KiB | 2,485 → 2,509 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  +1.1% |     +666 B | 26.2% | 60.2 KiB → 60.9 KiB |     654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_replace` (`<unknown>`)

| Change |      Delta |             % |              Size | Calls | Caller    | Location             |
| -----: | ---------: | ------------: | ----------------: | ----: | --------- | -------------------- |
|  +0.4% | +1.203 KiB | 99.3% → 99.4% | 296 KiB → 297 KiB |     4 | `replace` | `Composer\Pcre\Preg` |

###### `realpath` (`<unknown>`)

| Change |      Delta |     % |              Size |     Calls | Caller      | Location                                       |
| -----: | ---------: | ----: | ----------------: | --------: | ----------- | ---------------------------------------------- |
|  +1.1% | +1.201 KiB | 98.0% | 109 KiB → 111 KiB | 657 → 663 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `ltrim` (`<unknown>`)

| Change |    Delta |     % |                Size | Calls | Caller          | Location                              |
| -----: | -------: | ----: | ------------------: | ----: | --------------- | ------------------------------------- |
|  +1.2% | +1,000 B | 99.5% | 83.2 KiB → 84.1 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `file_get_contents` (`<unknown>`)

| Change |  Delta |             % |              Size | Calls | Caller                       | Location                                    |
| -----: | -----: | ------------: | ----------------: | ----: | ---------------------------- | ------------------------------------------- |
|  +0.7% | +848 B | 18.1% → 18.2% | 121 KiB → 122 KiB |     1 | `retrieve`                   | `JsonSchema\Uri\Retrievers\FileGetContents` |
|  -0.3% |  -44 B |          2.5% |          16.8 KiB |     1 | `Composer\Console\{closure}` | `Composer\Console\Application`              |

###### `json_decode` (`<unknown>`)

| Change |  Delta |     % |              Size | Calls | Caller       | Location                      |
| -----: | -----: | ----: | ----------------: | ----: | ------------ | ----------------------------- |
|  +0.3% | +800 B | 97.4% | 255 KiB → 256 KiB |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever` |

###### `getFilename` (`DirectoryIterator`)

| Change |  Delta |     % |                Size |     Calls | Caller    | Location                                                           |
| -----: | -----: | ----: | ------------------: | --------: | --------- | ------------------------------------------------------------------ |
|  +1.0% | +392 B | 50.0% | 36.9 KiB → 37.3 KiB | 837 → 844 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +1.0% | +392 B | 50.0% | 36.9 KiB → 37.3 KiB | 837 → 844 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `hash` (`<unknown>`)

| Change |  Delta |            % |        Size | Calls | Caller           | Location                  |
| -----: | -----: | -----------: | ----------: | ----: | ---------------- | ------------------------- |
|    new | +392 B | 0.0% → 50.0% | 0 B → 392 B | 0 → 1 | `getContentHash` | `Composer\Package\Locker` |
|    new | +392 B | 0.0% → 50.0% | 0 B → 392 B | 0 → 1 | `__construct`    | `Composer\Package\Locker` |

###### `updateStatus` (`Symfony\Component\Process\Process`)

| Change |        Delta |             % |              Size |   Calls | Caller      | Location                            |
| -----: | -----------: | ------------: | ----------------: | ------: | ----------- | ----------------------------------- |
| -52.2% | -169.656 KiB | 90.1% → 81.3% | 325 KiB → 155 KiB | 20 → 16 | `isRunning` | `Symfony\Component\Process\Process` |

###### `isRunning` (`Symfony\Component\Process\Process`)

| Change |        Delta |             % |              Size | Calls | Caller | Location                            |
| -----: | -----------: | ------------: | ----------------: | ----: | ------ | ----------------------------------- |
| -52.2% | -169.656 KiB | 99.9% → 99.8% | 325 KiB → 156 KiB |    24 | `wait` | `Symfony\Component\Process\Process` |

###### `runProcess` (`Composer\Util\ProcessExecutor`)

| Change |       Delta |      % |                Size | Calls | Caller      | Location                        |
| -----: | ----------: | -----: | ------------------: | ----: | ----------- | ------------------------------- |
|  -3.5% | -73.406 KiB | 100.0% | 2.04 MiB → 1.97 MiB |     8 | `doExecute` | `Composer\Util\ProcessExecutor` |

###### `doExecute` (`Composer\Util\ProcessExecutor`)

| Change |       Delta |      % |                Size | Calls | Caller    | Location                        |
| -----: | ----------: | -----: | ------------------: | ----: | --------- | ------------------------------- |
|  -3.5% | -73.406 KiB | 100.0% | 2.05 MiB → 1.98 MiB |     8 | `execute` | `Composer\Util\ProcessExecutor` |

###### `run` (`Symfony\Component\Process\Process`)

| Change |       Delta |      % |                Size | Calls | Caller       | Location                        |
| -----: | ----------: | -----: | ------------------: | ----: | ------------ | ------------------------------- |
|  -6.0% | -73.406 KiB | 100.0% | 1.19 MiB → 1.11 MiB |     8 | `runProcess` | `Composer\Util\ProcessExecutor` |

###### `wait` (`Symfony\Component\Process\Process`)

| Change |       Delta |      % |              Size | Calls | Caller | Location                            |
| -----: | ----------: | -----: | ----------------: | ----: | ------ | ----------------------------------- |
| -10.8% | -73.406 KiB | 100.0% | 679 KiB → 605 KiB |     8 | `run`  | `Symfony\Component\Process\Process` |

###### `execute` (`Composer\Util\ProcessExecutor`)

| Change |       Delta |             % |               Size | Calls | Caller               | Location                                  |
| -----: | ----------: | ------------: | -----------------: | ----: | -------------------- | ----------------------------------------- |
|  -1.4% | -18.351 KiB | 63.2% → 64.5% | 1.3 MiB → 1.28 MiB |     2 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser` |
| -14.0% | -18.351 KiB |   6.2% → 5.6% |  131 KiB → 113 KiB |     1 | `guessSvnVersion`    | `Composer\Package\Version\VersionGuesser` |
| -13.0% | -17.257 KiB |   6.3% → 5.7% |  133 KiB → 115 KiB |     1 | `getVersion`         | `Composer\Util\Git`                       |
| -13.2% | -17.257 KiB |   6.2% → 5.6% |  130 KiB → 113 KiB |     1 | `guessHgVersion`     | `Composer\Package\Version\VersionGuesser` |
|  -0.8% |  -2.187 KiB | 12.5% → 12.9% |  263 KiB → 261 KiB |     2 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser` |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |       Delta |      % |                Size | Calls | Caller | Location                                    |
| -----: | ----------: | -----: | ------------------: | ----: | ------ | ------------------------------------------- |
|  -2.7% | -73.299 KiB | 100.0% | 2.69 MiB → 2.62 MiB |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `configure` (`Composer\Command\InitCommand`)

| Change |       Delta |      % |              Size | Calls | Caller        | Location                                    |
| -----: | ----------: | -----: | ----------------: | ----: | ------------- | ------------------------------------------- |
| -17.8% | -72.023 KiB | 100.0% | 404 KiB → 332 KiB |     1 | `__construct` | `Symfony\Component\Console\Command\Command` |

###### `__construct` (`Symfony\Component\Console\Command\Command`)

| Change |       Delta |             % |                Size | Calls | Caller               | Location                       |
| -----: | ----------: | ------------: | ------------------: | ----: | -------------------- | ------------------------------ |
|  -6.5% | -71.984 KiB | 84.7% → 83.8% | 1.08 MiB → 1.01 MiB |    30 | `getDefaultCommands` | `Composer\Console\Application` |

###### `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`)

| Change |       Delta |      % |              Size |   Calls | Caller      | Location                            |
| -----: | ----------: | -----: | ----------------: | ------: | ----------- | ----------------------------------- |
| -10.5% | -70.875 KiB | 100.0% | 675 KiB → 604 KiB | 52 → 48 | `readPipes` | `Symfony\Component\Process\Process` |

###### `readPipes` (`Symfony\Component\Process\Process`)

| Change |        Delta |             % |              Size |   Calls | Caller         | Location                            |
| -----: | -----------: | ------------: | ----------------: | ------: | -------------- | ----------------------------------- |
| -49.6% | -167.125 KiB | 49.8% → 28.0% | 337 KiB → 170 KiB | 36 → 32 | `updateStatus` | `Symfony\Component\Process\Process` |
| +28.3% |   +96.25 KiB | 50.2% → 72.0% | 340 KiB → 436 KiB |      16 | `wait`         | `Symfony\Component\Process\Process` |

###### `createRepository` (`Composer\Repository\RepositoryManager`)

| Change |       Delta |      % |                Size | Calls | Caller        | Location                                |
| -----: | ----------: | -----: | ------------------: | ----: | ------------- | --------------------------------------- |
|  -3.9% | -65.578 KiB | 100.0% | 1.64 MiB → 1.57 MiB |     1 | `createRepos` | `Composer\Repository\RepositoryFactory` |

###### `fread` (`<unknown>`)

| Change |      Delta |      % |              Size |   Calls | Caller         | Location                                    |
| -----: | ---------: | -----: | ----------------: | ------: | -------------- | ------------------------------------------- |
| -10.5% | -64.25 KiB | 100.0% | 610 KiB → 546 KiB | 30 → 26 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `find` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |              Size | Calls | Caller  | Location                       |
| -----: | ----------: | -----: | ----------------: | ----: | ------- | ------------------------------ |
|  -0.5% | -58.277 KiB | 100.0% | 12 MiB → 11.9 MiB |     2 | `doRun` | `Composer\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |              Size | Calls | Caller | Location                                |
| -----: | ----------: | -----: | ----------------: | ----: | ------ | --------------------------------------- |
|  -0.5% | -58.277 KiB | 100.0% | 12 MiB → 11.9 MiB |     3 | `find` | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change |       Delta |      % |     Size | Calls | Caller | Location                                |
| -----: | ----------: | -----: | -------: | ----: | ------ | --------------------------------------- |
|  -0.5% | -58.277 KiB | 100.0% | 11.7 MiB |     1 | `init` | `Symfony\Component\Console\Application` |

###### `guessGitVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |       Delta |      % |                Size | Calls | Caller         | Location                                  |
| -----: | ----------: | -----: | ------------------: | ----: | -------------- | ----------------------------------------- |
|  -1.7% | -35.502 KiB | 100.0% | 2.04 MiB → 2.01 MiB |     1 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |

###### `guessSvnVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |       Delta |      % |              Size | Calls | Caller         | Location                                  |
| -----: | ----------: | -----: | ----------------: | ----: | -------------- | ----------------------------------------- |
|  -6.8% | -18.351 KiB | 100.0% | 271 KiB → 252 KiB |     1 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |

###### `getNoShowSignatureFlag` (`Composer\Util\Git`)

| Change |       Delta |      % |              Size | Calls | Caller            | Location                                  |
| -----: | ----------: | -----: | ----------------: | ----: | ----------------- | ----------------------------------------- |
| -13.0% | -17.257 KiB | 100.0% | 133 KiB → 116 KiB |     1 | `guessGitVersion` | `Composer\Package\Version\VersionGuesser` |

###### `getVersion` (`Composer\Util\Git`)

| Change |       Delta |      % |              Size | Calls | Caller                   | Location            |
| -----: | ----------: | -----: | ----------------: | ----: | ------------------------ | ------------------- |
| -13.0% | -17.257 KiB | 100.0% | 133 KiB → 116 KiB |     1 | `getNoShowSignatureFlag` | `Composer\Util\Git` |

###### `proc_get_status` (`<unknown>`)

| Change |      Delta |      % |                Size |   Calls | Caller         | Location                            |
| -----: | ---------: | -----: | ------------------: | ------: | -------------- | ----------------------------------- |
| -11.1% | -2.531 KiB | 100.0% | 22.9 KiB → 20.4 KiB | 36 → 32 | `updateStatus` | `Symfony\Component\Process\Process` |

###### `stream_select` (`<unknown>`)

| Change |      Delta |             % |                Size |   Calls | Caller         | Location                                    |
| -----: | ---------: | ------------: | ------------------: | ------: | -------------- | ------------------------------------------- |
| -16.3% | -1.906 KiB | 72.8% → 69.1% | 11.7 KiB → 9.78 KiB | 40 → 36 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `md5` (`<unknown>`)

|  Change |  Delta |            % |        Size | Calls | Caller                       | Location                              |
| ------: | -----: | -----------: | ----------: | ----: | ---------------------------- | ------------------------------------- |
| removed | -192 B | 25.0% → 0.0% | 192 B → 0 B | 1 → 0 | `dump`                       | `Composer\Autoload\AutoloadGenerator` |
| removed | -192 B | 25.0% → 0.0% | 192 B → 0 B | 1 → 0 | `getContentHash`             | `Composer\Package\Locker`             |
| removed | -192 B | 25.0% → 0.0% | 192 B → 0 B | 1 → 0 | `Composer\Console\{closure}` | `Composer\Console\Application`        |
| removed | -192 B | 25.0% → 0.0% | 192 B → 0 B | 1 → 0 | `__construct`                | `Composer\Package\Locker`             |

###### `uniqid` (`<unknown>`)

|  Change |  Delta |             % |        Size | Calls | Caller | Location                              |
| ------: | -----: | ------------: | ----------: | ----: | ------ | ------------------------------------- |
| removed | -384 B | 100.0% → 0.0% | 384 B → 0 B | 1 → 0 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `microtime` (`<unknown>`)

|  Change |  Delta |            % |        Size | Calls | Caller                       | Location                       |
| ------: | -----: | -----------: | ----------: | ----: | ---------------------------- | ------------------------------ |
| removed | -384 B | 42.9% → 0.0% | 384 B → 0 B | 1 → 0 | `Composer\Console\{closure}` | `Composer\Console\Application` |

###### `preg_replace_callback` (`<unknown>`)

| Change |  Delta |     % |                Size |         Calls | Caller            | Location             |
| -----: | -----: | ----: | ------------------: | ------------: | ----------------- | -------------------- |
|  -1.5% | -256 B | 98.9% | 16.8 KiB → 16.6 KiB | 3,191 → 3,221 | `replaceCallback` | `Composer\Pcre\Preg` |

###### `set_error_handler` (`<unknown>`)

| Change |  Delta |             % |             Size |   Calls | Caller         | Location                                    |
| -----: | -----: | ------------: | ---------------: | ------: | -------------- | ------------------------------------------- |
|  -7.2% | -160 B | 77.7% → 76.4% | 2.16 KiB → 2 KiB | 52 → 48 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `assert` (`<unknown>`)

|  Change |  Delta |            % |        Size | Calls | Caller               | Location          |
| ------: | -----: | -----------: | ----------: | ----: | -------------------- | ----------------- |
| removed | -128 B | 20.0% → 0.0% | 128 B → 0 B | 3 → 0 | `Composer\{closure}` | `Composer\Config` |

###### `trim` (`<unknown>`)

|  Change |  Delta |           % |        Size | Calls | Caller            | Location           |
| ------: | -----: | ----------: | ----------: | ----: | ----------------- | ------------------ |
| removed | -128 B | 8.5% → 0.0% | 128 B → 0 B | 2 → 0 | `getComposerFile` | `Composer\Factory` |

###### `file_put_contents` (`<unknown>`)

| Change | Delta |             % |          Size | Calls | Caller                       | Location                       |
| -----: | ----: | ------------: | ------------: | ----: | ---------------------------- | ------------------------------ |
|  -5.5% | -44 B | 19.2% → 18.3% | 793 B → 749 B |     1 | `Composer\Console\{closure}` | `Composer\Console\Application` |

##### Callees

Callees with the largest change in contribution to each function's total size. Inlining can make callee attribution imprecise.

###### `doRun` (`Composer\Console\Application`)

| Change |       Delta |            % |                Size | Calls | Callee      | Location                                |
| -----: | ----------: | -----------: | ------------------: | ----: | ----------- | --------------------------------------- |
|  +0.4% |  +4.591 MiB |        98.8% | 1.16 GiB → 1.17 GiB |     1 | `doRun`     | `Symfony\Component\Console\Application` |
|  +2.5% | +66.978 KiB |         0.2% | 2.63 MiB → 2.69 MiB |     9 | `loadClass` | `Composer\Autoload\ClassLoader`         |
|  -0.5% | -58.277 KiB |         1.0% |   12 MiB → 11.9 MiB |     2 | `find`      | `Symfony\Component\Console\Application` |
|    new |      +432 B | 0.0% → <0.1% |         0 B → 432 B | 0 → 1 | `isDocker`  | `Composer\Util\Platform`                |
|  -1.7% |      -350 B |        <0.1% | 19.9 KiB → 19.5 KiB |     2 | `call`      | `Composer\Util\Silencer`                |

###### `run` (`Composer\Console\Application`)

| Change |      Delta |      % |     Size | Calls | Callee | Location                                |
| -----: | ---------: | -----: | -------: | ----: | ------ | --------------------------------------- |
|  +0.4% | +4.599 MiB | 100.0% | 1.18 GiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |     Size | Calls | Callee  | Location                       |
| -----: | ---------: | -----: | -------: | ----: | ------- | ------------------------------ |
|  +0.4% | +4.599 MiB | 100.0% | 1.18 GiB |     1 | `doRun` | `Composer\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |       Delta |     % |                Size | Calls | Callee       | Location                               |
| -----: | ----------: | ----: | ------------------: | ----: | ------------ | -------------------------------------- |
|  +0.4% |  +4.566 MiB | 98.0% | 1.14 GiB → 1.15 GiB |     1 | `execute`    | `Composer\Command\DumpAutoloadCommand` |
|  +0.1% | +25.126 KiB |  2.0% |            23.5 MiB |     1 | `initialize` | `Composer\Command\BaseCommand`         |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |                Size | Calls | Callee         | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | -------------- | --------------------------------------- |
|  +0.4% | +4.591 MiB | 100.0% | 1.16 GiB → 1.17 GiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |                Size | Calls | Callee | Location                                    |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | ------------------------------------------- |
|  +0.4% | +4.591 MiB | 100.0% | 1.16 GiB → 1.17 GiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `main()` (`<unknown>`)

| Change |       Delta |     % |                Size | Calls | Callee            | Location                        |
| -----: | ----------: | ----: | ------------------: | ----: | ----------------- | ------------------------------- |
|  +0.4% |  +4.599 MiB | 99.5% |            1.18 GiB |     1 | `run`             | `Composer\Console\Application`  |
|  -1.9% | -43.849 KiB |  0.2% |  2.24 MiB → 2.2 MiB |     3 | `loadClass`       | `Composer\Autoload\ClassLoader` |
|  +0.9% | +16.869 KiB |  0.1% | 1.81 MiB → 1.82 MiB |     1 | `includeIfExists` | `<unknown>`                     |
|    ~0% |       +28 B |  0.1% |             921 KiB |     1 | `__construct`     | `Composer\Console\Application`  |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|  Change |       Delta |            % |                Size |     Calls | Callee          | Location                                       |
| ------: | ----------: | -----------: | ------------------: | --------: | --------------- | ---------------------------------------------- |
|   +0.3% |  +3.922 MiB |        97.1% |            1.11 GiB |         3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |
|   +1.5% | +72.505 KiB |         0.4% | 4.59 MiB → 4.67 MiB |         1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
|   +1.0% | +61.484 KiB |         0.5% | 5.75 MiB → 5.81 MiB | 618 → 624 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator`          |
|   +1.1% |  +3.828 KiB |        <0.1% |   351 KiB → 354 KiB | 618 → 624 | `var_export`    | `<unknown>`                                    |
| removed |      -384 B | <0.1% → 0.0% |         384 B → 0 B |     1 → 0 | `uniqid`        | `<unknown>`                                    |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |      Delta |      % |                Size | Calls | Callee | Location                              |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | ------------------------------------- |
|  +0.4% | +4.566 MiB | 100.0% | 1.14 GiB → 1.15 GiB |     1 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |       Delta |     % |                Size |     Calls | Callee          | Location                                       |
| -----: | ----------: | ----: | ------------------: | --------: | --------------- | ---------------------------------------------- |
|  +0.3% |  +3.868 MiB | 99.4% |             1.1 GiB | 654 → 660 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +0.8% | +38.789 KiB |  0.4% | 4.55 MiB → 4.59 MiB | 654 → 660 | `next`          | `FilterIterator`                               |
|  +0.9% | +11.306 KiB |  0.1% | 1.18 MiB → 1.19 MiB | 654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +0.9% |  +2.976 KiB | <0.1% |   317 KiB → 320 KiB | 654 → 660 | `pathinfo`      | `<unknown>`                                    |
|  +1.1% |  +1.201 KiB | <0.1% |   109 KiB → 111 KiB | 657 → 663 | `realpath`      | `<unknown>`                                    |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |        Delta |     % |                Size |     Calls | Callee                 | Location                                    |
| -----: | -----------: | ----: | ------------------: | --------: | ---------------------- | ------------------------------------------- |
|  +0.3% |   +3.608 MiB | 97.6% | 1.07 GiB → 1.08 GiB | 654 → 660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +1.0% | +230.919 KiB |  2.1% | 23.4 MiB → 23.7 MiB | 654 → 660 | `php_strip_whitespace` | `<unknown>`                                 |
|  +0.9% |  +22.072 KiB |  0.2% |  2.28 MiB → 2.3 MiB | 654 → 660 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  +0.9% |   +4.968 KiB | <0.1% |   523 KiB → 528 KiB | 654 → 660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  +0.9% |       +288 B | <0.1% |   31 KiB → 31.2 KiB | 613 → 619 | `str_replace`          | `<unknown>`                                 |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |        Delta |           % |                Size |             Calls | Callee    | Location                                    |
| -----: | -----------: | ----------: | ------------------: | ----------------: | --------- | ------------------------------------------- |
|  +1.8% | +697.843 KiB | 3.5% → 3.6% | 38.6 MiB → 39.3 MiB | 107,437 → 109,466 | `match`   | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +1.5% |   +12.64 KiB |        0.1% |   824 KiB → 837 KiB |   25,610 → 26,003 | `substr`  | `<unknown>`                                 |
|  +0.5% |   +1.281 KiB |       <0.1% |   247 KiB → 248 KiB |         599 → 602 | `isMatch` | `Composer\Pcre\Preg`                        |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |        Delta |      % |                Size |             Calls | Callee              | Location             |
| -----: | -----------: | -----: | ------------------: | ----------------: | ------------------- | -------------------- |
|  +1.8% | +700.421 KiB | 100.0% | 38.9 MiB → 39.6 MiB | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |        Delta |     % |                Size |             Calls | Callee  | Location             |
| -----: | -----------: | ----: | ------------------: | ----------------: | ------- | -------------------- |
|  +1.7% | +636.078 KiB | 91.3% | 35.6 MiB → 36.2 MiB | 110,607 → 112,666 | `match` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |        Delta |      % |                Size |             Calls | Callee                | Location             |
| -----: | -----------: | -----: | ------------------: | ----------------: | --------------------- | -------------------- |
|  +1.8% | +697.843 KiB | 100.0% | 38.7 MiB → 39.3 MiB | 107,467 → 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |        Delta |      % |              Size |             Calls | Callee      | Location             |
| -----: | -----------: | -----: | ----------------: | ----------------: | ----------- | -------------------- |
|  +1.7% | +639.656 KiB | 100.0% | 36 MiB → 36.6 MiB | 114,742 → 116,846 | `pregMatch` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |        Delta |      % |              Size |             Calls | Callee       | Location    |
| -----: | -----------: | -----: | ----------------: | ----------------: | ------------ | ----------- |
|  +1.7% | +639.656 KiB | 100.0% | 36 MiB → 36.6 MiB | 114,742 → 116,846 | `preg_match` | `<unknown>` |

###### `load` (`Composer\Package\Loader\ArrayLoader`)

| Change |       Delta |     % |              Size | Calls | Callee         | Location                              |
| -----: | ----------: | ----: | ----------------: | ----: | -------------- | ------------------------------------- |
|  +9.7% | +73.147 KiB | 99.8% | 751 KiB → 825 KiB |     1 | `createObject` | `Composer\Package\Loader\ArrayLoader` |

###### `createObject` (`Composer\Package\Loader\ArrayLoader`)

| Change |       Delta |             % |              Size | Calls | Callee      | Location                        |
| -----: | ----------: | ------------: | ----------------: | ----: | ----------- | ------------------------------- |
|  +9.5% | +70.678 KiB | 99.3% → 99.0% | 746 KiB → 817 KiB | 1 → 2 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `getStaticFile` (`Composer\Autoload\AutoloadGenerator`)

| Change |       Delta |             % |                Size | Calls | Callee       | Location             |
| -----: | ----------: | ------------: | ------------------: | ----: | ------------ | -------------------- |
|  +3.0% | +28.875 KiB | 20.6% → 20.9% |   969 KiB → 997 KiB |     1 | `strtr`      | `<unknown>`          |
|  +1.0% | +15.296 KiB | 31.9% → 31.7% | 1.46 MiB → 1.48 MiB |     5 | `var_export` | `<unknown>`          |
|  +0.4% |  +1.203 KiB |   6.3% → 6.2% |   296 KiB → 297 KiB |     1 | `replace`    | `Composer\Pcre\Preg` |
|  +1.2% |    +1,000 B |          1.8% | 83.2 KiB → 84.1 KiB |     1 | `ltrim`      | `<unknown>`          |

###### `next` (`FilterIterator`)

| Change |       Delta |             % |                Size |         Calls | Callee        | Location                                                           |
| -----: | ----------: | ------------: | ------------------: | ------------: | ------------- | ------------------------------------------------------------------ |
|  +0.8% | +38.789 KiB |        100.0% | 4.55 MiB → 4.59 MiB | 2,179 → 2,198 | `next`        | `FilterIterator`                                                   |
|  +0.9% | +27.531 KiB | 66.5% → 66.6% | 3.03 MiB → 3.06 MiB |     685 → 691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +0.7% |  +4.882 KiB |         15.3% |   713 KiB → 718 KiB |     146 → 147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  +0.7% |  +4.734 KiB |         14.6% |   682 KiB → 687 KiB |     146 → 147 | `rewind`      | `FilterIterator`                                                   |
|  +1.1% |      +592 B |          1.2% | 54.4 KiB → 54.9 KiB |     685 → 691 | `key`         | `FilesystemIterator`                                               |

###### `rewind` (`FilterIterator`)

| Change |      Delta |     % |                Size |     Calls | Callee    | Location                                                           |
| -----: | ---------: | ----: | ------------------: | --------: | --------- | ------------------------------------------------------------------ |
|  +0.6% | +4.585 KiB | 95.0% |   752 KiB → 756 KiB | 152 → 153 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +0.7% |      +96 B |  1.6% | 12.6 KiB → 12.7 KiB | 152 → 153 | `key`     | `FilesystemIterator`                                               |
|  +0.8% |      +56 B |  0.9% | 6.89 KiB → 6.95 KiB | 152 → 153 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |  Delta |    % |                Size |     Calls | Callee        | Location                                                       |
| -----: | -----: | ---: | ------------------: | --------: | ------------- | -------------------------------------------------------------- |
|  +0.7% | +256 B | 5.5% | 37.4 KiB → 37.6 KiB | 149 → 150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `updateStatus` (`Symfony\Component\Process\Process`)

| Change |        Delta |             % |                Size |   Calls | Callee            | Location                            |
| -----: | -----------: | ------------: | ------------------: | ------: | ----------------- | ----------------------------------- |
| -49.6% | -167.125 KiB | 93.3% → 88.7% |   337 KiB → 170 KiB | 36 → 32 | `readPipes`       | `Symfony\Component\Process\Process` |
| -11.1% |   -2.531 KiB |  6.3% → 10.7% | 22.9 KiB → 20.4 KiB | 36 → 32 | `proc_get_status` | `<unknown>`                         |

###### `isRunning` (`Symfony\Component\Process\Process`)

| Change |        Delta |             % |              Size |   Calls | Callee         | Location                            |
| -----: | -----------: | ------------: | ----------------: | ------: | -------------- | ----------------------------------- |
| -52.2% | -169.656 KiB | 99.8% → 99.7% | 325 KiB → 155 KiB | 20 → 16 | `updateStatus` | `Symfony\Component\Process\Process` |

###### `runProcess` (`Composer\Util\ProcessExecutor`)

| Change |       Delta |             % |                Size | Calls | Callee | Location                            |
| -----: | ----------: | ------------: | ------------------: | ----: | ------ | ----------------------------------- |
|  -6.0% | -73.406 KiB | 58.2% → 56.6% | 1.19 MiB → 1.11 MiB |     8 | `run`  | `Symfony\Component\Process\Process` |

###### `doExecute` (`Composer\Util\ProcessExecutor`)

| Change |       Delta |     % |                Size | Calls | Callee       | Location                        |
| -----: | ----------: | ----: | ------------------: | ----: | ------------ | ------------------------------- |
|  -3.5% | -73.406 KiB | 99.3% | 2.04 MiB → 1.97 MiB |     8 | `runProcess` | `Composer\Util\ProcessExecutor` |

###### `run` (`Symfony\Component\Process\Process`)

| Change |       Delta |             % |              Size | Calls | Callee | Location                            |
| -----: | ----------: | ------------: | ----------------: | ----: | ------ | ----------------------------------- |
| -10.8% | -73.406 KiB | 55.9% → 53.0% | 679 KiB → 605 KiB |     8 | `wait` | `Symfony\Component\Process\Process` |

###### `wait` (`Symfony\Component\Process\Process`)

| Change |        Delta |             % |              Size | Calls | Callee      | Location                            |
| -----: | -----------: | ------------: | ----------------: | ----: | ----------- | ----------------------------------- |
| -52.2% | -169.656 KiB | 47.9% → 25.7% | 325 KiB → 156 KiB |    24 | `isRunning` | `Symfony\Component\Process\Process` |
| +28.3% |   +96.25 KiB | 50.1% → 72.1% | 340 KiB → 436 KiB |    16 | `readPipes` | `Symfony\Component\Process\Process` |

###### `execute` (`Composer\Util\ProcessExecutor`)

| Change |       Delta |      % |                Size | Calls | Callee      | Location                        |
| -----: | ----------: | -----: | ------------------: | ----: | ----------- | ------------------------------- |
|  -3.5% | -73.406 KiB | 100.0% | 2.05 MiB → 1.98 MiB |     8 | `doExecute` | `Composer\Util\ProcessExecutor` |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |       Delta |             % |                Size | Calls | Callee               | Location                                  |
| -----: | ----------: | ------------: | ------------------: | ----: | -------------------- | ----------------------------------------- |
|  -1.7% | -35.502 KiB | 75.9% → 76.6% | 2.04 MiB → 2.01 MiB |     1 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser` |
|  -6.8% | -18.351 KiB |   9.8% → 9.4% |   271 KiB → 252 KiB |     1 | `guessSvnVersion`    | `Composer\Package\Version\VersionGuesser` |
| -13.2% | -17.257 KiB |   4.7% → 4.2% |   130 KiB → 113 KiB |     1 | `guessHgVersion`     | `Composer\Package\Version\VersionGuesser` |
|  -0.8% |  -2.187 KiB |   9.6% → 9.7% |   264 KiB → 262 KiB |     1 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser` |

###### `configure` (`Composer\Command\InitCommand`)

| Change |       Delta |     % |              Size | Calls | Callee      | Location                        |
| -----: | ----------: | ----: | ----------------: | ----: | ----------- | ------------------------------- |
| -17.8% | -69.554 KiB | 96.6% | 391 KiB → 321 KiB | 2 → 1 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `__construct` (`Symfony\Component\Console\Command\Command`)

| Change |       Delta |             % |              Size | Calls | Callee      | Location                          |
| -----: | ----------: | ------------: | ----------------: | ----: | ----------- | --------------------------------- |
| -17.8% | -72.023 KiB | 31.0% → 27.0% | 404 KiB → 332 KiB |     1 | `configure` | `Composer\Command\InitCommand`    |
|    ~0% |       +40 B | 19.4% → 20.5% |           253 KiB |     1 | `configure` | `Composer\Command\InstallCommand` |

###### `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`)

| Change |      Delta |             % |                Size |   Calls | Callee              | Location    |
| -----: | ---------: | ------------: | ------------------: | ------: | ------------------- | ----------- |
| -10.5% | -64.25 KiB | 90.4% → 90.3% |   610 KiB → 546 KiB | 30 → 26 | `fread`             | `<unknown>` |
| -16.3% | -1.906 KiB |   1.7% → 1.6% | 11.7 KiB → 9.78 KiB | 40 → 36 | `stream_select`     | `<unknown>` |
|  -7.2% |     -160 B |          0.3% |    2.16 KiB → 2 KiB | 52 → 48 | `set_error_handler` | `<unknown>` |

###### `readPipes` (`Symfony\Component\Process\Process`)

| Change |       Delta |             % |              Size |   Calls | Callee         | Location                                    |
| -----: | ----------: | ------------: | ----------------: | ------: | -------------- | ------------------------------------------- |
| -10.5% | -70.875 KiB | 99.8% → 99.7% | 675 KiB → 604 KiB | 52 → 48 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `createRepository` (`Composer\Repository\RepositoryManager`)

| Change |      Delta |             % |                Size | Calls | Callee        | Location                                 |
| -----: | ---------: | ------------: | ------------------: | ----: | ------------- | ---------------------------------------- |
|  -4.8% |    -64 KiB | 80.1% → 79.4% | 1.31 MiB → 1.25 MiB |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`          |
|  -0.5% | -1.578 KiB | 19.9% → 20.6% |   333 KiB → 332 KiB |     1 | `__construct` | `Composer\Repository\ComposerRepository` |

###### `find` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |              Size | Calls | Callee | Location                                |
| -----: | ----------: | -----: | ----------------: | ----: | ------ | --------------------------------------- |
|  -0.5% | -58.277 KiB | 100.0% | 12 MiB → 11.9 MiB |     3 | `init` | `Symfony\Component\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

| Change |       Delta |     % |     Size | Calls | Callee               | Location                       |
| -----: | ----------: | ----: | -------: | ----: | -------------------- | ------------------------------ |
|  -0.5% | -58.277 KiB | 97.9% | 11.7 MiB |     1 | `getDefaultCommands` | `Composer\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change |       Delta |             % |                Size | Calls | Callee        | Location                                    |
| -----: | ----------: | ------------: | ------------------: | ----: | ------------- | ------------------------------------------- |
|  -6.5% | -71.984 KiB |   9.2% → 8.7% | 1.08 MiB → 1.01 MiB |    30 | `__construct` | `Symfony\Component\Console\Command\Command` |
|  +0.1% | +13.707 KiB | 82.8% → 83.3% |  9.7 MiB → 9.72 MiB |    31 | `loadClass`   | `Composer\Autoload\ClassLoader`             |

###### `guessGitVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |       Delta |             % |               Size | Calls | Callee                   | Location                        |
| -----: | ----------: | ------------: | -----------------: | ----: | ------------------------ | ------------------------------- |
|  -1.4% | -18.351 KiB | 63.5% → 63.7% | 1.3 MiB → 1.28 MiB |     2 | `execute`                | `Composer\Util\ProcessExecutor` |
| -13.0% | -17.257 KiB |   6.4% → 5.6% |  133 KiB → 116 KiB |     1 | `getNoShowSignatureFlag` | `Composer\Util\Git`             |
|    ~0% |      +109 B | 24.4% → 24.8% |            511 KiB |     1 | `loadClass`              | `Composer\Autoload\ClassLoader` |

###### `guessSvnVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |       Delta |             % |              Size | Calls | Callee    | Location                        |
| -----: | ----------: | ------------: | ----------------: | ----: | --------- | ------------------------------- |
| -14.0% | -18.351 KiB | 48.6% → 44.8% | 131 KiB → 113 KiB |     1 | `execute` | `Composer\Util\ProcessExecutor` |

###### `getNoShowSignatureFlag` (`Composer\Util\Git`)

| Change |       Delta |     % |              Size | Calls | Callee       | Location            |
| -----: | ----------: | ----: | ----------------: | ----: | ------------ | ------------------- |
| -13.0% | -17.257 KiB | 99.9% | 133 KiB → 116 KiB |     1 | `getVersion` | `Composer\Util\Git` |

###### `getVersion` (`Composer\Util\Git`)

| Change |       Delta |     % |              Size | Calls | Callee    | Location                        |
| -----: | ----------: | ----: | ----------------: | ----: | --------- | ------------------------------- |
| -13.0% | -17.257 KiB | 99.9% | 133 KiB → 115 KiB |     1 | `execute` | `Composer\Util\ProcessExecutor` |

###### `preg_replace_callback` (`<unknown>`)

| Change |  Delta |             % |                Size | Calls | Callee               | Location          |
| -----: | -----: | ------------: | ------------------: | ----: | -------------------- | ----------------- |
|  -2.7% | -256 B | 53.6% → 52.9% | 9.12 KiB → 8.87 KiB |     3 | `Composer\{closure}` | `Composer\Config` |

## Allocation

### Hottest functions

#### Self allocations

##### Regressions

Functions with the largest increase in allocations recorded within the function body, excluding callees. Categories account for at least 1.0% of self allocations on the base or the current side.

| Change |  Delta |             % |       Allocations | Function               | Location                                                       |
| -----: | -----: | ------------: | ----------------: | ---------------------- | -------------------------------------------------------------- |
|  +1.8% | +4,911 | 24.4% → 24.5% | 272,146 → 277,057 | `preg_match`           | `<unknown>`                                                    |
|  +1.6% | +3,626 |         20.0% | 222,452 → 226,078 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  +1.9% | +2,059 |  9.9% → 10.0% | 110,608 → 112,667 | `matchStrictGroups`    | `Composer\Pcre\Preg`                                           |
|  +0.8% | +1,420 |         16.0% | 178,767 → 180,187 | `php_strip_whitespace` | `<unknown>`                                                    |
|  +0.3% |   +456 | 14.0% → 13.9% | 156,239 → 156,695 | `{closure}`            | `Composer\Autoload`                                            |
|  +1.4% |   +429 |          2.7% |   30,139 → 30,568 | `substr`               | `<unknown>`                                                    |
|  +1.1% |   +246 |          2.1% |   23,085 → 23,331 | `explode`              | `<unknown>`                                                    |
|  +0.9% |   +195 |          1.9% |   20,716 → 20,911 | `preg_match_all`       | `<unknown>`                                                    |
|  +1.0% |   +114 |          1.1% |   11,910 → 12,024 | `normalizePath`        | `Composer\Util\Filesystem`                                     |
|  +1.1% |   +108 |          0.8% |     9,419 → 9,527 | `findShortestPath`     | `Composer\Util\Filesystem`                                     |
|  +2.2% |    +96 |          0.4% |     4,405 → 4,501 | `{closure}`            | `<unknown>`                                                    |
|  +1.0% |    +90 |          0.8% |     9,316 → 9,406 | `var_export`           | `<unknown>`                                                    |
|  +0.9% |    +60 |          0.6% |     6,388 → 6,448 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  +1.1% |    +54 |          0.4% |     4,738 → 4,792 | `dirname`              | `<unknown>`                                                    |
|  +1.2% |    +42 |          0.3% |     3,546 → 3,588 | `isMatch`              | `Composer\Pcre\Preg`                                           |
|  +1.1% |    +37 |          0.3% |     3,480 → 3,517 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                          |
|  +0.8% |    +35 |          0.4% |     4,128 → 4,163 | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  +1.0% |    +30 |          0.3% |     3,135 → 3,165 | `dump`                 | `Composer\Autoload\AutoloadGenerator`                          |
|  +0.9% |    +30 |          0.3% |     3,316 → 3,346 | `normalizePath`        | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  +0.9% |    +30 |          0.3% |     3,198 → 3,228 | `replaceCallback`      | `Composer\Pcre\Preg`                                           |

###### Standard library

| Change |  Delta |             % |       Allocations | Function               | Location             |
| -----: | -----: | ------------: | ----------------: | ---------------------- | -------------------- |
|  +1.8% | +4,911 | 24.4% → 24.5% | 272,146 → 277,057 | `preg_match`           | `<unknown>`          |
|  +0.8% | +1,420 |         16.0% | 178,767 → 180,187 | `php_strip_whitespace` | `<unknown>`          |
|  +1.4% |   +429 |          2.7% |   30,139 → 30,568 | `substr`               | `<unknown>`          |
|  +1.1% |   +246 |          2.1% |   23,085 → 23,331 | `explode`              | `<unknown>`          |
|  +0.9% |   +195 |          1.9% |   20,716 → 20,911 | `preg_match_all`       | `<unknown>`          |
|  +1.0% |    +90 |          0.8% |     9,316 → 9,406 | `var_export`           | `<unknown>`          |
|  +1.1% |    +54 |          0.4% |     4,738 → 4,792 | `dirname`              | `<unknown>`          |
|  +0.9% |    +30 |          0.3% |     3,277 → 3,307 | `pathinfo`             | `<unknown>`          |
|  +0.9% |    +24 |          0.2% |     2,567 → 2,591 | `implode`              | `<unknown>`          |
|  +0.9% |    +18 |          0.2% |     2,032 → 2,050 | `realpath`             | `<unknown>`          |
|  +0.8% |    +14 |   0.2% → 0.1% |     1,676 → 1,690 | `getFilename`          | `DirectoryIterator`  |
|  +0.4% |    +10 |          0.2% |     2,778 → 2,788 | `json_decode`          | `<unknown>`          |
|    new |     +8 |  0.0% → <0.1% |             0 → 8 | `hash`                 | `<unknown>`          |
|  +0.8% |     +7 |          0.1% |         840 → 847 | `key`                  | `FilesystemIterator` |
|  +0.8% |     +7 |          0.1% |         838 → 845 | `__construct`          | `SplFileInfo`        |
|  +1.0% |     +6 |          0.1% |         618 → 624 | `str_replace`          | `<unknown>`          |
|  +0.9% |     +6 |          0.1% |         689 → 695 | `getFilename`          | `SplFileInfo`        |
|    new |     +4 |  0.0% → <0.1% |             0 → 4 | `bin2hex`              | `<unknown>`          |
|    new |     +4 |  0.0% → <0.1% |             0 → 4 | `random_bytes`         | `<unknown>`          |
|  +0.7% |     +2 |         <0.1% |         296 → 298 | `next`                 | `FilterIterator`     |

###### Ours

|  Change |  Delta |             % |       Allocations | Function               | Location                                                       |
| ------: | -----: | ------------: | ----------------: | ---------------------- | -------------------------------------------------------------- |
|   +1.6% | +3,626 |         20.0% | 222,452 → 226,078 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|   +1.9% | +2,059 |  9.9% → 10.0% | 110,608 → 112,667 | `matchStrictGroups`    | `Composer\Pcre\Preg`                                           |
|   +0.3% |   +456 | 14.0% → 13.9% | 156,239 → 156,695 | `{closure}`            | `Composer\Autoload`                                            |
|   +1.0% |   +114 |          1.1% |   11,910 → 12,024 | `normalizePath`        | `Composer\Util\Filesystem`                                     |
|   +1.1% |   +108 |          0.8% |     9,419 → 9,527 | `findShortestPath`     | `Composer\Util\Filesystem`                                     |
|   +2.2% |    +96 |          0.4% |     4,405 → 4,501 | `{closure}`            | `<unknown>`                                                    |
|   +0.9% |    +60 |          0.6% |     6,388 → 6,448 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                     |
|   +1.2% |    +42 |          0.3% |     3,546 → 3,588 | `isMatch`              | `Composer\Pcre\Preg`                                           |
|   +1.1% |    +37 |          0.3% |     3,480 → 3,517 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                          |
|   +0.8% |    +35 |          0.4% |     4,128 → 4,163 | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|   +1.0% |    +30 |          0.3% |     3,135 → 3,165 | `dump`                 | `Composer\Autoload\AutoloadGenerator`                          |
|   +0.9% |    +30 |          0.3% |     3,316 → 3,346 | `normalizePath`        | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   +0.9% |    +30 |          0.3% |     3,198 → 3,228 | `replaceCallback`      | `Composer\Pcre\Preg`                                           |
|   +1.0% |    +24 |          0.2% |     2,472 → 2,496 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator`                          |
| +300.0% |    +18 |         <0.1% |            6 → 24 | `createObject`         | `Composer\Package\Loader\ArrayLoader`                          |
|   +0.9% |    +12 |          0.1% |     1,325 → 1,337 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   +0.9% |     +6 |          0.1% |         655 → 661 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                                           |
|   +0.5% |     +5 |          0.1% |     1,087 → 1,092 | `expandRefs`           | `JsonSchema\SchemaStorage`                                     |
|     new |     +2 |  0.0% → <0.1% |             0 → 2 | `isDocker`             | `Composer\Util\Platform`                                       |
|     new |     +2 |  0.0% → <0.1% |             0 → 2 | `loadComposerAuthEnv`  | `Composer\Factory`                                             |

##### Improvements

Functions with the largest decrease in allocations recorded within the function body, excluding callees. Categories account for at least 1.0% of self allocations on the base or the current side.

|  Change | Delta |            % | Allocations | Function            | Location                                    |
| ------: | ----: | -----------: | ----------: | ------------------- | ------------------------------------------- |
|  -11.1% |   -40 |        <0.1% |   361 → 321 | `proc_get_status`   | `<unknown>`                                 |
|  -10.3% |   -36 |        <0.1% |   349 → 313 | `readAndWrite`      | `Symfony\Component\Process\Pipes\UnixPipes` |
|  -52.9% |   -18 |        <0.1% |     34 → 16 | `configure`         | `Composer\Command\InitCommand`              |
|   -9.0% |   -16 |        <0.1% |   178 → 162 | `stream_select`     | `<unknown>`                                 |
| removed |    -8 | <0.1% → 0.0% |       8 → 0 | `md5`               | `<unknown>`                                 |
|  -10.4% |    -8 |        <0.1% |     77 → 69 | `fread`             | `<unknown>`                                 |
|   -6.9% |    -4 |        <0.1% |     58 → 54 | `set_error_handler` | `<unknown>`                                 |
| removed |    -2 | <0.1% → 0.0% |       2 → 0 | `uniqid`            | `<unknown>`                                 |
|  -33.3% |    -2 |        <0.1% |       6 → 4 | `microtime`         | `<unknown>`                                 |
|  -20.0% |    -1 |        <0.1% |       5 → 4 | `assert`            | `<unknown>`                                 |
|   -4.0% |    -1 |        <0.1% |     25 → 24 | `trim`              | `<unknown>`                                 |

###### Standard library

|  Change | Delta |            % | Allocations | Function            | Location    |
| ------: | ----: | -----------: | ----------: | ------------------- | ----------- |
|  -11.1% |   -40 |        <0.1% |   361 → 321 | `proc_get_status`   | `<unknown>` |
|   -9.0% |   -16 |        <0.1% |   178 → 162 | `stream_select`     | `<unknown>` |
| removed |    -8 | <0.1% → 0.0% |       8 → 0 | `md5`               | `<unknown>` |
|  -10.4% |    -8 |        <0.1% |     77 → 69 | `fread`             | `<unknown>` |
|   -6.9% |    -4 |        <0.1% |     58 → 54 | `set_error_handler` | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |       2 → 0 | `uniqid`            | `<unknown>` |
|  -33.3% |    -2 |        <0.1% |       6 → 4 | `microtime`         | `<unknown>` |
|  -20.0% |    -1 |        <0.1% |       5 → 4 | `assert`            | `<unknown>` |
|   -4.0% |    -1 |        <0.1% |     25 → 24 | `trim`              | `<unknown>` |

###### Ours

| Change | Delta |     % | Allocations | Function       | Location                                    |
| -----: | ----: | ----: | ----------: | -------------- | ------------------------------------------- |
| -10.3% |   -36 | <0.1% |   349 → 313 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |
| -52.9% |   -18 | <0.1% |     34 → 16 | `configure`    | `Composer\Command\InitCommand`              |

#### Total allocations

##### Regressions

Functions with the largest increase in allocations recorded within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self allocations on the base or the current side.

| Change |   Delta |             % |           Allocations | Function               | Location                                       |
| -----: | ------: | ------------: | --------------------: | ---------------------- | ---------------------------------------------- |
|  +1.3% | +14,149 |        100.0% | 1,114,992 → 1,129,141 | `main()`               | `<unknown>`                                    |
|  +1.4% | +14,089 | 92.8% → 92.9% | 1,034,993 → 1,049,082 | `run`                  | `Symfony\Component\Console\Command\Command`    |
|  +1.4% | +14,089 | 92.8% → 92.9% | 1,035,252 → 1,049,341 | `doRun`                | `Symfony\Component\Console\Application`        |
|  +1.4% | +14,089 | 92.8% → 92.9% | 1,035,002 → 1,049,091 | `doRunCommand`         | `Symfony\Component\Console\Application`        |
|  +1.3% | +14,075 |         98.1% | 1,093,438 → 1,107,513 | `doRun`                | `Composer\Console\Application`                 |
|  +1.3% | +14,075 |         98.1% | 1,093,542 → 1,107,617 | `run`                  | `Composer\Console\Application`                 |
|  +1.3% | +14,075 |         98.1% | 1,093,539 → 1,107,614 | `run`                  | `Symfony\Component\Console\Application`        |
|  +1.5% | +13,679 | 84.6% → 84.7% |     942,790 → 956,469 | `dump`                 | `Composer\Autoload\AutoloadGenerator`          |
|  +1.5% | +13,679 | 84.6% → 84.7% |     943,134 → 956,813 | `execute`              | `Composer\Command\DumpAutoloadCommand`         |
|  +1.5% | +12,831 | 77.1% → 77.3% |     859,656 → 872,487 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +1.5% | +12,574 | 74.3% → 74.5% |     828,326 → 840,900 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +1.8% | +10,887 | 55.7% → 55.9% |     620,749 → 631,636 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.8% |  +6,919 | 33.8% → 34.0% |     377,060 → 383,979 | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                           |
|  +1.8% |  +6,919 | 33.8% → 34.0% |     377,056 → 383,975 | `matchStrictGroups`    | `Composer\Pcre\Preg`                           |
|  +1.8% |  +6,859 | 33.3% → 33.4% |     370,799 → 377,658 | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.8% |  +4,911 | 24.4% → 24.5% |     272,146 → 277,057 | `preg_match`           | `<unknown>`                                    |
|  +1.8% |  +4,911 | 24.4% → 24.5% |     271,816 → 276,727 | `match`                | `Composer\Pcre\Preg`                           |
|  +1.8% |  +4,911 | 24.4% → 24.5% |     271,813 → 276,724 | `pregMatch`            | `Composer\Pcre\Preg`                           |
|  +0.8% |  +1,420 |         16.0% |     178,767 → 180,187 | `php_strip_whitespace` | `<unknown>`                                    |
|  +1.1% |    +714 |          6.0% |       66,911 → 67,625 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator`          |

###### Standard library

| Change |  Delta |             % |       Allocations | Function               | Location                     |
| -----: | -----: | ------------: | ----------------: | ---------------------- | ---------------------------- |
|  +1.8% | +4,911 | 24.4% → 24.5% | 272,146 → 277,057 | `preg_match`           | `<unknown>`                  |
|  +0.8% | +1,420 |         16.0% | 178,767 → 180,187 | `php_strip_whitespace` | `<unknown>`                  |
|  +1.4% |   +429 |          2.7% |   30,139 → 30,568 | `substr`               | `<unknown>`                  |
|  +1.1% |   +246 |          2.1% |   23,085 → 23,331 | `explode`              | `<unknown>`                  |
|  +0.9% |   +195 |          1.9% |   20,716 → 20,911 | `preg_match_all`       | `<unknown>`                  |
|  +1.0% |    +90 |          0.8% |     9,316 → 9,406 | `var_export`           | `<unknown>`                  |
|  +0.8% |    +77 |          0.8% |     9,312 → 9,389 | `next`                 | `FilterIterator`             |
|  +1.1% |    +54 |          0.4% |     4,738 → 4,792 | `dirname`              | `<unknown>`                  |
|  +0.9% |    +30 |          0.3% |     3,277 → 3,307 | `pathinfo`             | `<unknown>`                  |
|  +0.9% |    +24 |          0.2% |     2,567 → 2,591 | `implode`              | `<unknown>`                  |
|  +0.9% |    +18 |          0.2% |     2,032 → 2,050 | `realpath`             | `<unknown>`                  |
|  +0.8% |    +14 |   0.2% → 0.1% |     1,676 → 1,690 | `getFilename`          | `DirectoryIterator`          |
|  +0.4% |    +10 |          0.2% |     2,778 → 2,788 | `json_decode`          | `<unknown>`                  |
|  +0.6% |     +9 |          0.1% |     1,598 → 1,607 | `rewind`               | `FilterIterator`             |
|    new |     +8 |  0.0% → <0.1% |             0 → 8 | `hash`                 | `<unknown>`                  |
|  +0.8% |     +7 |          0.1% |         840 → 847 | `key`                  | `FilesystemIterator`         |
|  +0.8% |     +7 |          0.1% |         838 → 845 | `__construct`          | `SplFileInfo`                |
|  +1.0% |     +6 |          0.1% |         618 → 624 | `str_replace`          | `<unknown>`                  |
|  +0.9% |     +6 |          0.1% |         689 → 695 | `getFilename`          | `SplFileInfo`                |
|  +0.7% |     +4 |          0.1% |         598 → 602 | `getChildren`          | `RecursiveDirectoryIterator` |

###### Ours

| Change |   Delta |             % |           Allocations | Function              | Location                                       |
| -----: | ------: | ------------: | --------------------: | --------------------- | ---------------------------------------------- |
|  +1.3% | +14,149 |        100.0% | 1,114,992 → 1,129,141 | `main()`              | `<unknown>`                                    |
|  +1.4% | +14,089 | 92.8% → 92.9% | 1,034,993 → 1,049,082 | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  +1.4% | +14,089 | 92.8% → 92.9% | 1,035,252 → 1,049,341 | `doRun`               | `Symfony\Component\Console\Application`        |
|  +1.4% | +14,089 | 92.8% → 92.9% | 1,035,002 → 1,049,091 | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  +1.3% | +14,075 |         98.1% | 1,093,438 → 1,107,513 | `doRun`               | `Composer\Console\Application`                 |
|  +1.3% | +14,075 |         98.1% | 1,093,542 → 1,107,617 | `run`                 | `Composer\Console\Application`                 |
|  +1.3% | +14,075 |         98.1% | 1,093,539 → 1,107,614 | `run`                 | `Symfony\Component\Console\Application`        |
|  +1.5% | +13,679 | 84.6% → 84.7% |     942,790 → 956,469 | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  +1.5% | +13,679 | 84.6% → 84.7% |     943,134 → 956,813 | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  +1.5% | +12,831 | 77.1% → 77.3% |     859,656 → 872,487 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +1.5% | +12,574 | 74.3% → 74.5% |     828,326 → 840,900 | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +1.8% | +10,887 | 55.7% → 55.9% |     620,749 → 631,636 | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.8% |  +6,919 | 33.8% → 34.0% |     377,060 → 383,979 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  +1.8% |  +6,919 | 33.8% → 34.0% |     377,056 → 383,975 | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  +1.8% |  +6,859 | 33.3% → 33.4% |     370,799 → 377,658 | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.8% |  +4,911 | 24.4% → 24.5% |     271,816 → 276,727 | `match`               | `Composer\Pcre\Preg`                           |
|  +1.8% |  +4,911 | 24.4% → 24.5% |     271,813 → 276,724 | `pregMatch`           | `Composer\Pcre\Preg`                           |
|  +1.1% |    +714 |          6.0% |       66,911 → 67,625 | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|  +0.3% |    +456 | 14.2% → 14.1% |     158,360 → 158,816 | `loadClass`           | `Composer\Autoload\ClassLoader`                |
|  +0.3% |    +456 | 14.1% → 13.9% |     156,818 → 157,274 | `{closure}`           | `Composer\Autoload`                            |

##### Improvements

Functions with the largest decrease in allocations recorded within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self allocations on the base or the current side.

| Change | Delta |            % |     Allocations | Function             | Location                                    |
| -----: | ----: | -----------: | --------------: | -------------------- | ------------------------------------------- |
| -18.3% |  -285 |         0.1% |   1,558 → 1,273 | `configure`          | `Composer\Command\InitCommand`              |
|  -5.1% |  -284 |         0.5% |   5,563 → 5,279 | `__construct`        | `Symfony\Component\Console\Command\Command` |
|  -0.5% |  -230 |  4.2% → 4.1% | 46,433 → 46,203 | `find`               | `Symfony\Component\Console\Application`     |
|  -0.5% |  -230 |  4.2% → 4.1% | 46,427 → 46,197 | `init`               | `Symfony\Component\Console\Application`     |
|  -0.5% |  -230 |  4.1% → 4.0% | 45,435 → 45,205 | `getDefaultCommands` | `Composer\Console\Application`              |
| -13.0% |  -116 |         0.1% |       889 → 773 | `updateStatus`       | `Symfony\Component\Process\Process`         |
| -25.2% |  -116 |        <0.1% |       461 → 345 | `isRunning`          | `Symfony\Component\Process\Process`         |
|  -1.1% |  -106 |         0.8% |   9,266 → 9,160 | `guessVersion`       | `Composer\Package\Version\VersionGuesser`   |
|  -1.6% |  -104 |         0.6% |   6,368 → 6,264 | `runProcess`         | `Composer\Util\ProcessExecutor`             |
|  -1.6% |  -104 |         0.6% |   6,516 → 6,412 | `doExecute`          | `Composer\Util\ProcessExecutor`             |
|  -3.5% |  -104 |         0.3% |   3,001 → 2,897 | `run`                | `Symfony\Component\Process\Process`         |
| -12.4% |  -104 |         0.1% |       836 → 732 | `wait`               | `Symfony\Component\Process\Process`         |
|  -1.6% |  -104 |         0.6% |   6,523 → 6,419 | `execute`            | `Composer\Util\ProcessExecutor`             |
|  -9.1% |   -64 |         0.1% |       706 → 642 | `readAndWrite`       | `Symfony\Component\Process\Pipes\UnixPipes` |
|  -8.9% |   -64 |         0.1% |       723 → 659 | `readPipes`          | `Symfony\Component\Process\Process`         |
|  -0.5% |   -40 |  0.7% → 0.6% |   7,352 → 7,312 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser`   |
| -11.1% |   -40 |        <0.1% |       361 → 321 | `proc_get_status`    | `<unknown>`                                 |
|  -4.8% |   -28 | 0.1% → <0.1% |       579 → 551 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser`   |
|  -2.5% |   -26 |         0.1% |   1,057 → 1,031 | `guessSvnVersion`    | `Composer\Package\Version\VersionGuesser`   |
|  -9.0% |   -16 |        <0.1% |       178 → 162 | `stream_select`      | `<unknown>`                                 |

###### Standard library

|  Change | Delta |            % | Allocations | Function                | Location    |
| ------: | ----: | -----------: | ----------: | ----------------------- | ----------- |
|  -11.1% |   -40 |        <0.1% |   361 → 321 | `proc_get_status`       | `<unknown>` |
|   -9.0% |   -16 |        <0.1% |   178 → 162 | `stream_select`         | `<unknown>` |
| removed |    -8 | <0.1% → 0.0% |       8 → 0 | `md5`                   | `<unknown>` |
|  -10.4% |    -8 |        <0.1% |     77 → 69 | `fread`                 | `<unknown>` |
|   -6.9% |    -4 |        <0.1% |     58 → 54 | `set_error_handler`     | `<unknown>` |
|   -0.9% |    -2 |        <0.1% |   212 → 210 | `preg_replace_callback` | `<unknown>` |
| removed |    -2 | <0.1% → 0.0% |       2 → 0 | `uniqid`                | `<unknown>` |
|  -33.3% |    -2 |        <0.1% |       6 → 4 | `microtime`             | `<unknown>` |
|  -20.0% |    -1 |        <0.1% |       5 → 4 | `assert`                | `<unknown>` |
|   -4.0% |    -1 |        <0.1% |     25 → 24 | `trim`                  | `<unknown>` |

###### Ours

| Change | Delta |            % |     Allocations | Function             | Location                                    |
| -----: | ----: | -----------: | --------------: | -------------------- | ------------------------------------------- |
| -18.3% |  -285 |         0.1% |   1,558 → 1,273 | `configure`          | `Composer\Command\InitCommand`              |
|  -5.1% |  -284 |         0.5% |   5,563 → 5,279 | `__construct`        | `Symfony\Component\Console\Command\Command` |
|  -0.5% |  -230 |  4.2% → 4.1% | 46,433 → 46,203 | `find`               | `Symfony\Component\Console\Application`     |
|  -0.5% |  -230 |  4.2% → 4.1% | 46,427 → 46,197 | `init`               | `Symfony\Component\Console\Application`     |
|  -0.5% |  -230 |  4.1% → 4.0% | 45,435 → 45,205 | `getDefaultCommands` | `Composer\Console\Application`              |
| -13.0% |  -116 |         0.1% |       889 → 773 | `updateStatus`       | `Symfony\Component\Process\Process`         |
| -25.2% |  -116 |        <0.1% |       461 → 345 | `isRunning`          | `Symfony\Component\Process\Process`         |
|  -1.1% |  -106 |         0.8% |   9,266 → 9,160 | `guessVersion`       | `Composer\Package\Version\VersionGuesser`   |
|  -1.6% |  -104 |         0.6% |   6,368 → 6,264 | `runProcess`         | `Composer\Util\ProcessExecutor`             |
|  -1.6% |  -104 |         0.6% |   6,516 → 6,412 | `doExecute`          | `Composer\Util\ProcessExecutor`             |
|  -3.5% |  -104 |         0.3% |   3,001 → 2,897 | `run`                | `Symfony\Component\Process\Process`         |
| -12.4% |  -104 |         0.1% |       836 → 732 | `wait`               | `Symfony\Component\Process\Process`         |
|  -1.6% |  -104 |         0.6% |   6,523 → 6,419 | `execute`            | `Composer\Util\ProcessExecutor`             |
|  -9.1% |   -64 |         0.1% |       706 → 642 | `readAndWrite`       | `Symfony\Component\Process\Pipes\UnixPipes` |
|  -8.9% |   -64 |         0.1% |       723 → 659 | `readPipes`          | `Symfony\Component\Process\Process`         |
|  -0.5% |   -40 |  0.7% → 0.6% |   7,352 → 7,312 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser`   |
|  -4.8% |   -28 | 0.1% → <0.1% |       579 → 551 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser`   |
|  -2.5% |   -26 |         0.1% |   1,057 → 1,031 | `guessSvnVersion`    | `Composer\Package\Version\VersionGuesser`   |
|  -0.2% |   -13 |         0.6% |   6,891 → 6,878 | `createRepository`   | `Composer\Repository\RepositoryManager`     |
|  -0.7% |   -12 |         0.1% |   1,608 → 1,596 | `__construct`        | `Composer\Repository\ComposerRepository`    |

##### Callers

Callers with the largest change in contribution to each function's total allocations. Inlining can make caller attribution imprecise.

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |   Delta |      % |           Allocations | Calls | Caller         | Location                                |
| -----: | ------: | -----: | --------------------: | ----: | -------------- | --------------------------------------- |
|  +1.4% | +14,089 | 100.0% | 1,034,993 → 1,049,082 |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |   Delta |      % |           Allocations | Calls | Caller  | Location                       |
| -----: | ------: | -----: | --------------------: | ----: | ------- | ------------------------------ |
|  +1.4% | +14,089 | 100.0% | 1,035,252 → 1,049,341 |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |   Delta |      % |           Allocations | Calls | Caller  | Location                                |
| -----: | ------: | -----: | --------------------: | ----: | ------- | --------------------------------------- |
|  +1.4% | +14,089 | 100.0% | 1,035,002 → 1,049,091 |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

| Change |   Delta |      % |           Allocations | Calls | Caller | Location                                |
| -----: | ------: | -----: | --------------------: | ----: | ------ | --------------------------------------- |
|  +1.3% | +14,075 | 100.0% | 1,093,438 → 1,107,513 |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |   Delta |      % |           Allocations | Calls | Caller   | Location    |
| -----: | ------: | -----: | --------------------: | ----: | -------- | ----------- |
|  +1.3% | +14,075 | 100.0% | 1,093,542 → 1,107,617 |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |   Delta |      % |           Allocations | Calls | Caller | Location                       |
| -----: | ------: | -----: | --------------------: | ----: | ------ | ------------------------------ |
|  +1.3% | +14,075 | 100.0% | 1,093,539 → 1,107,614 |     1 | `run`  | `Composer\Console\Application` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |   Delta |      % |       Allocations | Calls | Caller    | Location                               |
| -----: | ------: | -----: | ----------------: | ----: | --------- | -------------------------------------- |
|  +1.5% | +13,679 | 100.0% | 942,790 → 956,469 |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |   Delta |      % |       Allocations | Calls | Caller | Location                                    |
| -----: | ------: | -----: | ----------------: | ----: | ------ | ------------------------------------------- |
|  +1.5% | +13,679 | 100.0% | 943,134 → 956,813 |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |   Delta |      % |       Allocations | Calls | Caller | Location                              |
| -----: | ------: | -----: | ----------------: | ----: | ------ | ------------------------------------- |
|  +1.5% | +12,831 | 100.0% | 859,656 → 872,487 |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |   Delta |      % |       Allocations |     Calls | Caller      | Location                                       |
| -----: | ------: | -----: | ----------------: | --------: | ----------- | ---------------------------------------------- |
|  +1.5% | +12,574 | 100.0% | 828,326 → 840,900 | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |   Delta |      % |       Allocations |     Calls | Caller        | Location                                   |
| -----: | ------: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
|  +1.8% | +10,887 | 100.0% | 620,749 → 631,636 | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |  Delta |     % |       Allocations |             Calls | Caller          | Location                                       |
| -----: | -----: | ----: | ----------------: | ----------------: | --------------- | ---------------------------------------------- |
|  +1.8% | +6,859 | 98.3% | 370,767 → 377,626 | 107,467 → 109,496 | `match`         | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.0% |    +48 |  1.3% |     4,973 → 5,021 |     2,485 → 2,509 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  +0.9% |    +12 |  0.3% |     1,309 → 1,321 |         654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |  Delta |      % |       Allocations |             Calls | Caller                | Location             |
| -----: | -----: | -----: | ----------------: | ----------------: | --------------------- | -------------------- |
|  +1.8% | +6,919 | 100.0% | 377,056 → 383,975 | 110,607 → 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |  Delta |     % |       Allocations |             Calls | Caller  | Location                                    |
| -----: | -----: | ----: | ----------------: | ----------------: | ------- | ------------------------------------------- |
|  +1.9% | +6,859 | 99.9% | 370,605 → 377,464 | 107,437 → 109,466 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `preg_match` (`<unknown>`)

| Change |  Delta |     % |       Allocations |             Calls | Caller      | Location             |
| -----: | -----: | ----: | ----------------: | ----------------: | ----------- | -------------------- |
|  +1.8% | +4,911 | 99.9% | 271,812 → 276,723 | 114,742 → 116,846 | `pregMatch` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |  Delta |     % |       Allocations |             Calls | Caller              | Location             |
| -----: | -----: | ----: | ----------------: | ----------------: | ------------------- | -------------------- |
|  +1.8% | +4,860 | 98.0% | 266,447 → 271,307 | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  +0.9% |    +51 |  2.0% |     5,369 → 5,420 |     4,135 → 4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |  Delta |      % |       Allocations |             Calls | Caller  | Location             |
| -----: | -----: | -----: | ----------------: | ----------------: | ------- | -------------------- |
|  +1.8% | +4,911 | 100.0% | 271,813 → 276,724 | 114,742 → 116,846 | `match` | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

| Change |  Delta |      % |       Allocations |     Calls | Caller        | Location                                   |
| -----: | -----: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
|  +0.8% | +1,420 | 100.0% | 178,767 → 180,187 | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

| Change | Delta |      % |     Allocations |     Calls | Caller | Location                              |
| -----: | ----: | -----: | --------------: | --------: | ------ | ------------------------------------- |
|  +1.1% |  +714 | 100.0% | 66,911 → 67,625 | 618 → 624 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `substr` (`<unknown>`)

| Change | Delta |             % |     Allocations |           Calls | Caller             | Location                                       |
| -----: | ----: | ------------: | --------------: | --------------: | ------------------ | ---------------------------------------------- |
|  +1.5% |  +393 | 85.0% → 85.1% | 25,611 → 26,004 | 25,610 → 26,003 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.0% |   +18 |          6.2% |   1,869 → 1,887 |   1,868 → 1,886 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  +1.0% |   +12 |          4.1% |   1,235 → 1,247 |   1,234 → 1,246 | `findShortestPath` | `Composer\Util\Filesystem`                     |
|  +0.9% |    +6 |          2.2% |       655 → 661 |       654 → 660 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `explode` (`<unknown>`)

| Change | Delta |     % |     Allocations |         Calls | Caller          | Location                                       |
| -----: | ----: | ----: | --------------: | ------------: | --------------- | ---------------------------------------------- |
|  +1.1% |  +186 | 72.6% | 16,762 → 16,948 | 2,485 → 2,509 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  +1.1% |   +60 | 24.6% |   5,675 → 5,735 |     654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_match_all` (`<unknown>`)

| Change | Delta |     % |     Allocations |         Calls | Caller     | Location             |
| -----: | ----: | ----: | --------------: | ------------: | ---------- | -------------------- |
|  +0.9% |  +195 | 99.2% | 20,557 → 20,752 | 1,308 → 1,320 | `matchAll` | `Composer\Pcre\Preg` |

###### `var_export` (`<unknown>`)

| Change | Delta |     % |   Allocations |     Calls | Caller          | Location                              |
| -----: | ----: | ----: | ------------: | --------: | --------------- | ------------------------------------- |
|  +1.0% |   +42 | 46.9% | 4,365 → 4,407 |         5 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |
|  +1.0% |   +24 | 26.5% | 2,473 → 2,497 | 618 → 624 | `dump`          | `Composer\Autoload\AutoloadGenerator` |
|  +1.0% |   +24 | 26.5% | 2,473 → 2,497 | 618 → 624 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator` |

###### `next` (`FilterIterator`)

| Change | Delta |      % |   Allocations |         Calls | Caller      | Location                                       |
| -----: | ----: | -----: | ------------: | ------------: | ----------- | ---------------------------------------------- |
|  +0.8% |   +77 | 100.0% | 9,312 → 9,389 |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +0.8% |   +77 |  99.9% | 9,307 → 9,384 | 2,179 → 2,198 | `next`      | `FilterIterator`                               |

###### `dirname` (`<unknown>`)

| Change | Delta |     % |   Allocations |         Calls | Caller             | Location                   |
| -----: | ----: | ----: | ------------: | ------------: | ------------------ | -------------------------- |
|  +1.1% |   +54 | 99.4% | 4,710 → 4,764 | 4,709 → 4,763 | `findShortestPath` | `Composer\Util\Filesystem` |

###### `pathinfo` (`<unknown>`)

| Change | Delta |     % |   Allocations |     Calls | Caller      | Location                                       |
| -----: | ----: | ----: | ------------: | --------: | ----------- | ---------------------------------------------- |
|  +0.9% |   +30 | 99.8% | 3,271 → 3,301 | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `implode` (`<unknown>`)

| Change | Delta |     % |   Allocations |         Calls | Caller          | Location                                       |
| -----: | ----: | ----: | ------------: | ------------: | --------------- | ---------------------------------------------- |
|  +1.0% |   +18 | 72.7% | 1,865 → 1,883 | 2,485 → 2,509 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  +0.9% |    +6 | 25.5% |     655 → 661 |     654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `realpath` (`<unknown>`)

| Change | Delta |             % |   Allocations |     Calls | Caller      | Location                                       |
| -----: | ----: | ------------: | ------------: | --------: | ----------- | ---------------------------------------------- |
|  +0.9% |   +18 | 97.0% → 97.1% | 1,972 → 1,990 | 657 → 663 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `getFilename` (`DirectoryIterator`)

| Change | Delta |     % | Allocations |     Calls | Caller    | Location                                                           |
| -----: | ----: | ----: | ----------: | --------: | --------- | ------------------------------------------------------------------ |
|  +0.8% |    +7 | 50.0% |   838 → 845 | 837 → 844 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +0.8% |    +7 | 50.0% |   838 → 845 | 837 → 844 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `json_decode` (`<unknown>`)

| Change | Delta |     % |   Allocations | Calls | Caller       | Location                      |
| -----: | ----: | ----: | ------------: | ----: | ------------ | ----------------------------- |
|  +0.4% |   +10 | 97.7% | 2,713 → 2,723 |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever` |

###### `rewind` (`FilterIterator`)

| Change | Delta |             % |   Allocations |     Calls | Caller | Location         |
| -----: | ----: | ------------: | ------------: | --------: | ------ | ---------------- |
|  +0.7% |    +9 | 82.6% → 82.7% | 1,320 → 1,329 | 146 → 147 | `next` | `FilterIterator` |

###### `hash` (`<unknown>`)

| Change | Delta |            % | Allocations | Calls | Caller           | Location                  |
| -----: | ----: | -----------: | ----------: | ----: | ---------------- | ------------------------- |
|    new |    +4 | 0.0% → 50.0% |       0 → 4 | 0 → 1 | `getContentHash` | `Composer\Package\Locker` |
|    new |    +4 | 0.0% → 50.0% |       0 → 4 | 0 → 1 | `__construct`    | `Composer\Package\Locker` |

###### `key` (`FilesystemIterator`)

| Change | Delta |     % | Allocations |     Calls | Caller   | Location         |
| -----: | ----: | ----: | ----------: | --------: | -------- | ---------------- |
|  +0.9% |    +6 | 81.7% |   686 → 692 | 685 → 691 | `next`   | `FilterIterator` |
|  +0.6% |    +1 | 18.3% |   154 → 155 | 152 → 153 | `rewind` | `FilterIterator` |

###### `__construct` (`SplFileInfo`)

| Change | Delta |      % | Allocations |     Calls | Caller        | Location                               |
| -----: | ----: | -----: | ----------: | --------: | ------------- | -------------------------------------- |
|  +0.8% |    +7 | 100.0% |   838 → 845 | 837 → 844 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |

###### `str_replace` (`<unknown>`)

| Change | Delta |     % | Allocations |     Calls | Caller        | Location                                   |
| -----: | ----: | ----: | ----------: | --------: | ------------- | ------------------------------------------ |
|  +1.0% |    +6 | 99.4% |   614 → 620 | 613 → 619 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `getFilename` (`SplFileInfo`)

| Change | Delta |      % | Allocations |     Calls | Caller   | Location                                                   |
| -----: | ----: | -----: | ----------: | --------: | -------- | ---------------------------------------------------------- |
|  +0.9% |    +6 | 100.0% |   689 → 695 | 688 → 694 | `accept` | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change | Delta |      % | Allocations |     Calls | Caller        | Location                                                       |
| -----: | ----: | -----: | ----------: | --------: | ------------- | -------------------------------------------------------------- |
|  +0.7% |    +4 | 100.0% |   598 → 602 | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change | Delta |           % |     Allocations | Calls | Caller                  | Location                                        |
| -----: | ----: | ----------: | --------------: | ----: | ----------------------- | ----------------------------------------------- |
| -18.1% |  -267 | 0.9% → 0.8% |   1,478 → 1,211 | 2 → 1 | `configure`             | `Composer\Command\InitCommand`                  |
| +10.8% |  +265 | 1.6% → 1.7% |   2,459 → 2,724 | 1 → 2 | `createObject`          | `Composer\Package\Loader\ArrayLoader`           |
|  +1.9% |  +214 | 7.3% → 7.4% | 11,566 → 11,780 |     9 | `doRun`                 | `Composer\Console\Application`                  |
|  +0.7% |   +87 | 7.6% → 7.7% | 12,094 → 12,181 |    13 | `createDownloadManager` | `Composer\Factory`                              |
|  +2.3% |   +81 |        2.3% |   3,594 → 3,675 |     1 | `hasPackageNamingError` | `Composer\Package\Loader\ValidatingArrayLoader` |

###### `{closure}` (`Composer\Autoload`)

| Change | Delta |      % |       Allocations | Calls | Caller      | Location                        |
| -----: | ----: | -----: | ----------------: | ----: | ----------- | ------------------------------- |
|  +0.3% |  +456 | 100.0% | 156,818 → 157,274 |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `configure` (`Composer\Command\InitCommand`)

| Change | Delta |      % |   Allocations | Calls | Caller        | Location                                    |
| -----: | ----: | -----: | ------------: | ----: | ------------- | ------------------------------------------- |
| -18.3% |  -285 | 100.0% | 1,558 → 1,273 |     1 | `__construct` | `Symfony\Component\Console\Command\Command` |

###### `__construct` (`Symfony\Component\Console\Command\Command`)

| Change | Delta |             % |   Allocations | Calls | Caller               | Location                       |
| -----: | ----: | ------------: | ------------: | ----: | -------------------- | ------------------------------ |
|  -6.0% |  -284 | 84.7% → 83.9% | 4,713 → 4,429 |    30 | `getDefaultCommands` | `Composer\Console\Application` |

###### `find` (`Symfony\Component\Console\Application`)

| Change | Delta |      % |     Allocations | Calls | Caller  | Location                       |
| -----: | ----: | -----: | --------------: | ----: | ------- | ------------------------------ |
|  -0.5% |  -230 | 100.0% | 46,432 → 46,202 |     2 | `doRun` | `Composer\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

| Change | Delta |      % |     Allocations | Calls | Caller | Location                                |
| -----: | ----: | -----: | --------------: | ----: | ------ | --------------------------------------- |
|  -0.5% |  -230 | 100.0% | 46,425 → 46,195 |     3 | `find` | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change | Delta |      % |     Allocations | Calls | Caller | Location                                |
| -----: | ----: | -----: | --------------: | ----: | ------ | --------------------------------------- |
|  -0.5% |  -230 | 100.0% | 45,435 → 45,205 |     1 | `init` | `Symfony\Component\Console\Application` |

###### `updateStatus` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Allocations |   Calls | Caller      | Location                            |
| -----: | ----: | ------------: | ----------: | ------: | ----------- | ----------------------------------- |
| -25.4% |  -116 | 51.4% → 44.1% |   457 → 341 | 20 → 16 | `isRunning` | `Symfony\Component\Process\Process` |

###### `isRunning` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Allocations | Calls | Caller | Location                            |
| -----: | ----: | ------------: | ----------: | ----: | ------ | ----------------------------------- |
| -25.3% |  -116 | 99.3% → 99.1% |   458 → 342 |    24 | `wait` | `Symfony\Component\Process\Process` |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |      % |   Allocations | Calls | Caller | Location                                    |
| -----: | ----: | -----: | ------------: | ----: | ------ | ------------------------------------------- |
|  -1.1% |  -106 | 100.0% | 9,266 → 9,160 |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `runProcess` (`Composer\Util\ProcessExecutor`)

| Change | Delta |      % |   Allocations | Calls | Caller      | Location                        |
| -----: | ----: | -----: | ------------: | ----: | ----------- | ------------------------------- |
|  -1.6% |  -104 | 100.0% | 6,368 → 6,264 |     8 | `doExecute` | `Composer\Util\ProcessExecutor` |

###### `doExecute` (`Composer\Util\ProcessExecutor`)

| Change | Delta |      % |   Allocations | Calls | Caller    | Location                        |
| -----: | ----: | -----: | ------------: | ----: | --------- | ------------------------------- |
|  -1.6% |  -104 | 100.0% | 6,516 → 6,412 |     8 | `execute` | `Composer\Util\ProcessExecutor` |

###### `run` (`Symfony\Component\Process\Process`)

| Change | Delta |      % |   Allocations | Calls | Caller       | Location                        |
| -----: | ----: | -----: | ------------: | ----: | ------------ | ------------------------------- |
|  -3.5% |  -104 | 100.0% | 3,001 → 2,897 |     8 | `runProcess` | `Composer\Util\ProcessExecutor` |

###### `wait` (`Symfony\Component\Process\Process`)

| Change | Delta |      % | Allocations | Calls | Caller | Location                            |
| -----: | ----: | -----: | ----------: | ----: | ------ | ----------------------------------- |
| -12.4% |  -104 | 100.0% |   836 → 732 |     8 | `run`  | `Symfony\Component\Process\Process` |

###### `execute` (`Composer\Util\ProcessExecutor`)

| Change | Delta |             % |   Allocations | Calls | Caller               | Location                                  |
| -----: | ----: | ------------: | ------------: | ----: | -------------------- | ----------------------------------------- |
|  -4.9% |   -28 |   8.8% → 8.5% |     575 → 547 |     2 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser` |
|  -0.5% |   -26 | 73.3% → 74.1% | 4,783 → 4,757 |     2 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser` |
|  -9.0% |   -26 |   4.4% → 4.1% |     288 → 262 |     1 | `guessSvnVersion`    | `Composer\Package\Version\VersionGuesser` |
|  -4.0% |   -12 |   4.6% → 4.5% |     300 → 288 |     1 | `getVersion`         | `Composer\Util\Git`                       |
|  -4.4% |   -12 |   4.2% → 4.1% |     273 → 261 |     1 | `guessHgVersion`     | `Composer\Package\Version\VersionGuesser` |

###### `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`)

| Change | Delta |      % | Allocations |   Calls | Caller      | Location                            |
| -----: | ----: | -----: | ----------: | ------: | ----------- | ----------------------------------- |
|  -9.1% |   -64 | 100.0% |   706 → 642 | 52 → 48 | `readPipes` | `Symfony\Component\Process\Process` |

###### `readPipes` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Allocations |   Calls | Caller         | Location                            |
| -----: | ----: | ------------: | ----------: | ------: | -------------- | ----------------------------------- |
| -14.6% |   -76 | 71.8% → 67.2% |   519 → 443 | 36 → 32 | `updateStatus` | `Symfony\Component\Process\Process` |
|  +5.9% |   +12 | 28.2% → 32.8% |   204 → 216 |      16 | `wait`         | `Symfony\Component\Process\Process` |

###### `guessGitVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |      % |   Allocations | Calls | Caller         | Location                                  |
| -----: | ----: | -----: | ------------: | ----: | -------------- | ----------------------------------------- |
|  -0.5% |   -40 | 100.0% | 7,352 → 7,312 |     1 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |

###### `proc_get_status` (`<unknown>`)

| Change | Delta |      % | Allocations |   Calls | Caller         | Location                            |
| -----: | ----: | -----: | ----------: | ------: | -------------- | ----------------------------------- |
| -11.1% |   -40 | 100.0% |   361 → 321 | 36 → 32 | `updateStatus` | `Symfony\Component\Process\Process` |

###### `guessFossilVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |      % | Allocations | Calls | Caller         | Location                                  |
| -----: | ----: | -----: | ----------: | ----: | -------------- | ----------------------------------------- |
|  -4.8% |   -28 | 100.0% |   579 → 551 |     1 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |

###### `guessSvnVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |      % |   Allocations | Calls | Caller         | Location                                  |
| -----: | ----: | -----: | ------------: | ----: | -------------- | ----------------------------------------- |
|  -2.5% |   -26 | 100.0% | 1,057 → 1,031 |     1 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |

###### `stream_select` (`<unknown>`)

| Change | Delta |             % | Allocations |   Calls | Caller         | Location                                    |
| -----: | ----: | ------------: | ----------: | ------: | -------------- | ------------------------------------------- |
| -11.7% |   -16 | 77.0% → 74.7% |   137 → 121 | 40 → 36 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `md5` (`<unknown>`)

|  Change | Delta |            % | Allocations | Calls | Caller                       | Location                              |
| ------: | ----: | -----------: | ----------: | ----: | ---------------------------- | ------------------------------------- |
| removed |    -2 | 25.0% → 0.0% |       2 → 0 | 1 → 0 | `dump`                       | `Composer\Autoload\AutoloadGenerator` |
| removed |    -2 | 25.0% → 0.0% |       2 → 0 | 1 → 0 | `getContentHash`             | `Composer\Package\Locker`             |
| removed |    -2 | 25.0% → 0.0% |       2 → 0 | 1 → 0 | `Composer\Console\{closure}` | `Composer\Console\Application`        |
| removed |    -2 | 25.0% → 0.0% |       2 → 0 | 1 → 0 | `__construct`                | `Composer\Package\Locker`             |

###### `fread` (`<unknown>`)

| Change | Delta |      % | Allocations |   Calls | Caller         | Location                                    |
| -----: | ----: | -----: | ----------: | ------: | -------------- | ------------------------------------------- |
| -10.4% |    -8 | 100.0% |     77 → 69 | 30 → 26 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `set_error_handler` (`<unknown>`)

| Change | Delta |             % | Allocations |   Calls | Caller         | Location                                    |
| -----: | ----: | ------------: | ----------: | ------: | -------------- | ------------------------------------------- |
|  -7.5% |    -4 | 91.4% → 90.7% |     53 → 49 | 52 → 48 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `preg_replace_callback` (`<unknown>`)

| Change | Delta |     % | Allocations |         Calls | Caller            | Location             |
| -----: | ----: | ----: | ----------: | ------------: | ----------------- | -------------------- |
|  -1.0% |    -2 | 98.6% |   209 → 207 | 3,191 → 3,221 | `replaceCallback` | `Composer\Pcre\Preg` |

###### `uniqid` (`<unknown>`)

|  Change | Delta |             % | Allocations | Calls | Caller | Location                              |
| ------: | ----: | ------------: | ----------: | ----: | ------ | ------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |       2 → 0 | 1 → 0 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `microtime` (`<unknown>`)

|  Change | Delta |            % | Allocations | Calls | Caller                       | Location                       |
| ------: | ----: | -----------: | ----------: | ----: | ---------------------------- | ------------------------------ |
| removed |    -2 | 33.3% → 0.0% |       2 → 0 | 1 → 0 | `Composer\Console\{closure}` | `Composer\Console\Application` |

###### `assert` (`<unknown>`)

|  Change | Delta |            % | Allocations | Calls | Caller               | Location          |
| ------: | ----: | -----------: | ----------: | ----: | -------------------- | ----------------- |
| removed |    -1 | 20.0% → 0.0% |       1 → 0 | 3 → 0 | `Composer\{closure}` | `Composer\Config` |

###### `trim` (`<unknown>`)

|  Change | Delta |           % | Allocations | Calls | Caller            | Location           |
| ------: | ----: | ----------: | ----------: | ----: | ----------------- | ------------------ |
| removed |    -1 | 4.0% → 0.0% |       1 → 0 | 2 → 0 | `getComposerFile` | `Composer\Factory` |

###### `createRepository` (`Composer\Repository\RepositoryManager`)

| Change | Delta |      % |   Allocations | Calls | Caller        | Location                                |
| -----: | ----: | -----: | ------------: | ----: | ------------- | --------------------------------------- |
|  -0.2% |   -13 | 100.0% | 6,891 → 6,878 |     1 | `createRepos` | `Composer\Repository\RepositoryFactory` |

###### `__construct` (`Composer\Repository\ComposerRepository`)

| Change | Delta |      % |   Allocations | Calls | Caller             | Location                                |
| -----: | ----: | -----: | ------------: | ----: | ------------------ | --------------------------------------- |
|  -0.7% |   -12 | 100.0% | 1,608 → 1,596 |     1 | `createRepository` | `Composer\Repository\RepositoryManager` |

##### Callees

Callees with the largest change in contribution to each function's total allocations. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

| Change |   Delta |     % |           Allocations | Calls | Callee            | Location                        |
| -----: | ------: | ----: | --------------------: | ----: | ----------------- | ------------------------------- |
|  +1.3% | +14,075 | 98.1% | 1,093,542 → 1,107,617 |     1 | `run`             | `Composer\Console\Application`  |
|  +1.6% |     +96 |  0.5% |         6,060 → 6,156 |     1 | `includeIfExists` | `<unknown>`                     |
|  -0.3% |     -22 |  0.8% |         8,575 → 8,553 |     3 | `loadClass`       | `Composer\Autoload\ClassLoader` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |   Delta |             % |       Allocations | Calls | Callee       | Location                               |
| -----: | ------: | ------------: | ----------------: | ----: | ------------ | -------------------------------------- |
|  +1.5% | +13,679 | 91.1% → 91.2% | 943,134 → 956,813 |     1 | `execute`    | `Composer\Command\DumpAutoloadCommand` |
|  +0.4% |    +410 |   8.9% → 8.8% |   91,764 → 92,174 |     1 | `initialize` | `Composer\Command\BaseCommand`         |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |   Delta |      % |           Allocations | Calls | Callee         | Location                                |
| -----: | ------: | -----: | --------------------: | ----: | -------------- | --------------------------------------- |
|  +1.4% | +14,089 | 100.0% | 1,035,002 → 1,049,091 |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |   Delta |      % |           Allocations | Calls | Callee | Location                                    |
| -----: | ------: | -----: | --------------------: | ----: | ------ | ------------------------------------------- |
|  +1.4% | +14,089 | 100.0% | 1,034,993 → 1,049,082 |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `doRun` (`Composer\Console\Application`)

|  Change |   Delta |            % |           Allocations | Calls | Callee        | Location                                |
| ------: | ------: | -----------: | --------------------: | ----: | ------------- | --------------------------------------- |
|   +1.4% | +14,089 |        94.7% | 1,035,252 → 1,049,341 |     1 | `doRun`       | `Symfony\Component\Console\Application` |
|   -0.5% |    -230 |         4.2% |       46,432 → 46,202 |     2 | `find`        | `Symfony\Component\Console\Application` |
|   +1.9% |    +214 |         1.1% |       11,566 → 11,780 |     9 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
|     new |      +4 | 0.0% → <0.1% |                 0 → 4 | 0 → 1 | `isDocker`    | `Composer\Util\Platform`                |
| removed |      -1 | <0.1% → 0.0% |                 1 → 0 | 1 → 0 | `file_exists` | `<unknown>`                             |

###### `run` (`Composer\Console\Application`)

| Change |   Delta |      % |           Allocations | Calls | Callee | Location                                |
| -----: | ------: | -----: | --------------------: | ----: | ------ | --------------------------------------- |
|  +1.3% | +14,075 | 100.0% | 1,093,539 → 1,107,614 |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |   Delta |      % |           Allocations | Calls | Callee  | Location                       |
| -----: | ------: | -----: | --------------------: | ----: | ------- | ------------------------------ |
|  +1.3% | +14,075 | 100.0% | 1,093,438 → 1,107,513 |     1 | `doRun` | `Composer\Console\Application` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

|  Change |   Delta |            % |       Allocations |     Calls | Callee          | Location                                       |
| ------: | ------: | -----------: | ----------------: | --------: | --------------- | ---------------------------------------------- |
|   +1.5% | +12,831 |        91.2% | 859,656 → 872,487 |         3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |
|   +1.1% |    +714 |         7.1% |   66,911 → 67,625 | 618 → 624 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator`          |
|   +1.0% |     +79 |         0.9% |     8,068 → 8,147 |         1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
|   +1.0% |     +24 |         0.3% |     2,473 → 2,497 | 618 → 624 | `var_export`    | `<unknown>`                                    |
| removed |      -2 | <0.1% → 0.0% |             2 → 0 |     1 → 0 | `uniqid`        | `<unknown>`                                    |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |   Delta |      % |       Allocations | Calls | Callee | Location                              |
| -----: | ------: | -----: | ----------------: | ----: | ------ | ------------------------------------- |
|  +1.5% | +13,679 | 100.0% | 942,790 → 956,469 |     1 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |   Delta |     % |       Allocations |     Calls | Callee          | Location                                       |
| -----: | ------: | ----: | ----------------: | --------: | --------------- | ---------------------------------------------- |
|  +1.5% | +12,574 | 96.4% | 828,326 → 840,900 | 654 → 660 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +1.0% |    +120 |  1.4% |   12,269 → 12,389 | 654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +0.8% |     +77 |  1.1% |     9,312 → 9,389 | 654 → 660 | `next`          | `FilterIterator`                               |
|  +0.9% |     +30 |  0.4% |     3,271 → 3,301 | 654 → 660 | `pathinfo`      | `<unknown>`                                    |
|  +0.9% |     +18 |  0.2% |     1,972 → 1,990 | 657 → 663 | `realpath`      | `<unknown>`                                    |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |   Delta |             % |       Allocations |     Calls | Callee                 | Location                                    |
| -----: | ------: | ------------: | ----------------: | --------: | ---------------------- | ------------------------------------------- |
|  +1.8% | +10,887 | 74.9% → 75.1% | 620,749 → 631,636 | 654 → 660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +0.8% |  +1,420 | 21.6% → 21.4% | 178,767 → 180,187 | 654 → 660 | `php_strip_whitespace` | `<unknown>`                                 |
|  +0.9% |    +156 |          2.0% |   16,627 → 16,783 | 654 → 660 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  +1.0% |     +45 |          0.6% |     4,591 → 4,636 | 654 → 660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  +1.0% |      +6 |          0.1% |         614 → 620 | 613 → 619 | `str_replace`          | `<unknown>`                                 |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |  Delta |             % |       Allocations |             Calls | Callee    | Location                                    |
| -----: | -----: | ------------: | ----------------: | ----------------: | --------- | ------------------------------------------- |
|  +1.9% | +6,859 | 59.7% → 59.8% | 370,605 → 377,464 | 107,437 → 109,466 | `match`   | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +1.5% |   +393 |          4.1% |   25,611 → 26,004 |   25,610 → 26,003 | `substr`  | `<unknown>`                                 |
|  +0.5% |     +9 |          0.3% |     1,786 → 1,795 |         599 → 602 | `isMatch` | `Composer\Pcre\Preg`                        |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |  Delta |      % |       Allocations |             Calls | Callee              | Location             |
| -----: | -----: | -----: | ----------------: | ----------------: | ------------------- | -------------------- |
|  +1.8% | +6,919 | 100.0% | 377,056 → 383,975 | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |  Delta |     % |       Allocations |             Calls | Callee  | Location             |
| -----: | -----: | ----: | ----------------: | ----------------: | ------- | -------------------- |
|  +1.8% | +4,860 | 70.7% | 266,447 → 271,307 | 110,607 → 112,666 | `match` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |  Delta |      % |       Allocations |             Calls | Callee                | Location             |
| -----: | -----: | -----: | ----------------: | ----------------: | --------------------- | -------------------- |
|  +1.8% | +6,859 | 100.0% | 370,767 → 377,626 | 107,467 → 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |  Delta |      % |       Allocations |             Calls | Callee      | Location             |
| -----: | -----: | -----: | ----------------: | ----------------: | ----------- | -------------------- |
|  +1.8% | +4,911 | 100.0% | 271,813 → 276,724 | 114,742 → 116,846 | `pregMatch` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |  Delta |      % |       Allocations |             Calls | Callee       | Location    |
| -----: | -----: | -----: | ----------------: | ----------------: | ------------ | ----------- |
|  +1.8% | +4,911 | 100.0% | 271,812 → 276,723 | 114,742 → 116,846 | `preg_match` | `<unknown>` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

| Change | Delta |     % |     Allocations |         Calls | Callee             | Location                   |
| -----: | ----: | ----: | --------------: | ------------: | ------------------ | -------------------------- |
|  +1.1% |  +444 | 60.8% | 40,696 → 41,140 |     617 → 623 | `findShortestPath` | `Composer\Util\Filesystem` |
|  +1.0% |  +222 | 31.8% | 21,264 → 21,486 | 1,235 → 1,247 | `normalizePath`    | `Composer\Util\Filesystem` |
|  +1.0% |   +24 |  3.7% |   2,473 → 2,497 |     618 → 624 | `var_export`       | `<unknown>`                |

###### `next` (`FilterIterator`)

| Change | Delta |             % |   Allocations |         Calls | Callee        | Location                                                           |
| -----: | ----: | ------------: | ------------: | ------------: | ------------- | ------------------------------------------------------------------ |
|  +0.8% |   +77 |         99.9% | 9,307 → 9,384 | 2,179 → 2,198 | `next`        | `FilterIterator`                                                   |
|  +0.9% |   +42 | 50.9% → 51.0% | 4,742 → 4,784 |     685 → 691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +0.7% |    +9 |         14.2% | 1,320 → 1,329 |     146 → 147 | `rewind`      | `FilterIterator`                                                   |
|  +0.7% |    +6 |   9.5% → 9.4% |     881 → 887 |     146 → 147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  +0.9% |    +6 |          7.4% |     686 → 692 |     685 → 691 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `rewind` (`FilterIterator`)

| Change | Delta |     % |   Allocations |     Calls | Callee    | Location                                                           |
| -----: | ----: | ----: | ------------: | --------: | --------- | ------------------------------------------------------------------ |
|  +0.6% |    +7 | 76.4% | 1,221 → 1,228 | 152 → 153 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +0.6% |    +1 |  9.7% |     155 → 156 | 152 → 153 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  +0.6% |    +1 |  9.6% |     154 → 155 | 152 → 153 | `key`     | `FilesystemIterator`                                               |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change | Delta |     % | Allocations |     Calls | Callee        | Location                                                       |
| -----: | ----: | ----: | ----------: | --------: | ------------- | -------------------------------------------------------------- |
|  +0.7% |    +2 | 50.0% |   299 → 301 | 149 → 150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change | Delta |     % |       Allocations | Calls | Callee      | Location            |
| -----: | ----: | ----: | ----------------: | ----: | ----------- | ------------------- |
|  +0.3% |  +456 | 99.0% | 156,818 → 157,274 |   225 | `{closure}` | `Composer\Autoload` |

###### `{closure}` (`Composer\Autoload`)

| Change | Delta |     % |     Allocations | Calls | Callee      | Location                        |
| -----: | ----: | ----: | --------------: | ----: | ----------- | ------------------------------- |
|  +0.1% |   +17 | 17.4% | 27,357 → 27,374 |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `configure` (`Composer\Command\InitCommand`)

| Change | Delta |             % |   Allocations | Calls | Callee      | Location                        |
| -----: | ----: | ------------: | ------------: | ----: | ----------- | ------------------------------- |
| -18.1% |  -267 | 94.9% → 95.1% | 1,478 → 1,211 | 2 → 1 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `__construct` (`Symfony\Component\Console\Command\Command`)

| Change | Delta |             % |   Allocations | Calls | Callee      | Location                          |
| -----: | ----: | ------------: | ------------: | ----: | ----------- | --------------------------------- |
| -18.3% |  -285 | 28.0% → 24.1% | 1,558 → 1,273 |     1 | `configure` | `Composer\Command\InitCommand`    |
|  +0.1% |    +1 | 21.5% → 22.7% | 1,195 → 1,196 |     1 | `configure` | `Composer\Command\InstallCommand` |

###### `find` (`Symfony\Component\Console\Application`)

| Change | Delta |      % |     Allocations | Calls | Callee | Location                                |
| -----: | ----: | -----: | --------------: | ----: | ------ | --------------------------------------- |
|  -0.5% |  -230 | 100.0% | 46,425 → 46,195 |     3 | `init` | `Symfony\Component\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

| Change | Delta |     % |     Allocations | Calls | Callee               | Location                       |
| -----: | ----: | ----: | --------------: | ----: | -------------------- | ------------------------------ |
|  -0.5% |  -230 | 97.9% | 45,435 → 45,205 |     1 | `getDefaultCommands` | `Composer\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change | Delta |             % |     Allocations | Calls | Callee        | Location                                    |
| -----: | ----: | ------------: | --------------: | ----: | ------------- | ------------------------------------------- |
|  -6.0% |  -284 |  10.4% → 9.8% |   4,713 → 4,429 |    30 | `__construct` | `Symfony\Component\Console\Command\Command` |
|  +0.1% |   +54 | 81.2% → 81.8% | 36,905 → 36,959 |    31 | `loadClass`   | `Composer\Autoload\ClassLoader`             |

###### `updateStatus` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Allocations |   Calls | Callee            | Location                            |
| -----: | ----: | ------------: | ----------: | ------: | ----------------- | ----------------------------------- |
| -14.6% |   -76 | 58.4% → 57.3% |   519 → 443 | 36 → 32 | `readPipes`       | `Symfony\Component\Process\Process` |
| -11.1% |   -40 | 40.6% → 41.5% |   361 → 321 | 36 → 32 | `proc_get_status` | `<unknown>`                         |

###### `isRunning` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Allocations |   Calls | Callee         | Location                            |
| -----: | ----: | ------------: | ----------: | ------: | -------------- | ----------------------------------- |
| -25.4% |  -116 | 99.1% → 98.8% |   457 → 341 | 20 → 16 | `updateStatus` | `Symfony\Component\Process\Process` |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |             % |   Allocations | Calls | Callee               | Location                                  |
| -----: | ----: | ------------: | ------------: | ----: | -------------------- | ----------------------------------------- |
|  -0.5% |   -40 | 79.3% → 79.8% | 7,352 → 7,312 |     1 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser` |
|  -4.8% |   -28 |   6.2% → 6.0% |     579 → 551 |     1 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser` |
|  -2.5% |   -26 | 11.4% → 11.3% | 1,057 → 1,031 |     1 | `guessSvnVersion`    | `Composer\Package\Version\VersionGuesser` |
|  -4.4% |   -12 |   3.0% → 2.9% |     275 → 263 |     1 | `guessHgVersion`     | `Composer\Package\Version\VersionGuesser` |

###### `runProcess` (`Composer\Util\ProcessExecutor`)

| Change | Delta |             % |   Allocations | Calls | Callee | Location                            |
| -----: | ----: | ------------: | ------------: | ----: | ------ | ----------------------------------- |
|  -3.5% |  -104 | 47.1% → 46.2% | 3,001 → 2,897 |     8 | `run`  | `Symfony\Component\Process\Process` |

###### `doExecute` (`Composer\Util\ProcessExecutor`)

| Change | Delta |     % |   Allocations | Calls | Callee       | Location                        |
| -----: | ----: | ----: | ------------: | ----: | ------------ | ------------------------------- |
|  -1.6% |  -104 | 97.7% | 6,368 → 6,264 |     8 | `runProcess` | `Composer\Util\ProcessExecutor` |

###### `run` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Allocations | Calls | Callee | Location                            |
| -----: | ----: | ------------: | ----------: | ----: | ------ | ----------------------------------- |
| -12.4% |  -104 | 27.9% → 25.3% |   836 → 732 |     8 | `wait` | `Symfony\Component\Process\Process` |

###### `wait` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Allocations | Calls | Callee      | Location                            |
| -----: | ----: | ------------: | ----------: | ----: | ----------- | ----------------------------------- |
| -25.3% |  -116 | 54.8% → 46.7% |   458 → 342 |    24 | `isRunning` | `Symfony\Component\Process\Process` |
|  +5.9% |   +12 | 24.4% → 29.5% |   204 → 216 |    16 | `readPipes` | `Symfony\Component\Process\Process` |

###### `execute` (`Composer\Util\ProcessExecutor`)

| Change | Delta |     % |   Allocations | Calls | Callee      | Location                        |
| -----: | ----: | ----: | ------------: | ----: | ----------- | ------------------------------- |
|  -1.6% |  -104 | 99.9% | 6,516 → 6,412 |     8 | `doExecute` | `Composer\Util\ProcessExecutor` |

###### `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`)

| Change | Delta |             % | Allocations |   Calls | Callee              | Location    |
| -----: | ----: | ------------: | ----------: | ------: | ------------------- | ----------- |
| -11.7% |   -16 | 19.4% → 18.8% |   137 → 121 | 40 → 36 | `stream_select`     | `<unknown>` |
| -10.4% |    -8 | 10.9% → 10.7% |     77 → 69 | 30 → 26 | `fread`             | `<unknown>` |
|  -7.5% |    -4 |   7.5% → 7.6% |     53 → 49 | 52 → 48 | `set_error_handler` | `<unknown>` |

###### `readPipes` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Allocations |   Calls | Callee         | Location                                    |
| -----: | ----: | ------------: | ----------: | ------: | -------------- | ------------------------------------------- |
|  -9.1% |   -64 | 97.6% → 97.4% |   706 → 642 | 52 → 48 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `guessGitVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |             % |   Allocations | Calls | Callee                   | Location                        |
| -----: | ----: | ------------: | ------------: | ----: | ------------------------ | ------------------------------- |
|  -0.5% |   -26 |         65.1% | 4,783 → 4,757 |     2 | `execute`                | `Composer\Util\ProcessExecutor` |
|  -3.9% |   -12 |   4.1% → 4.0% |     304 → 292 |     1 | `getNoShowSignatureFlag` | `Composer\Util\Git`             |
|  -0.1% |    -2 | 26.4% → 26.5% | 1,938 → 1,936 |     1 | `loadClass`              | `Composer\Autoload\ClassLoader` |

###### `guessFossilVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |     % | Allocations | Calls | Callee    | Location                        |
| -----: | ----: | ----: | ----------: | ----: | --------- | ------------------------------- |
|  -4.9% |   -28 | 99.3% |   575 → 547 |     2 | `execute` | `Composer\Util\ProcessExecutor` |

###### `guessSvnVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |             % | Allocations | Calls | Callee    | Location                        |
| -----: | ----: | ------------: | ----------: | ----: | --------- | ------------------------------- |
|  -9.0% |   -26 | 27.2% → 25.4% |   288 → 262 |     1 | `execute` | `Composer\Util\ProcessExecutor` |

###### `preg_replace_callback` (`<unknown>`)

| Change | Delta |             % | Allocations | Calls | Callee               | Location          |
| -----: | ----: | ------------: | ----------: | ----: | -------------------- | ----------------- |
|  -2.3% |    -2 | 41.0% → 40.5% |     87 → 85 |     3 | `Composer\{closure}` | `Composer\Config` |

###### `createRepository` (`Composer\Repository\RepositoryManager`)

| Change | Delta |             % |   Allocations | Calls | Callee        | Location                                 |
| -----: | ----: | ------------: | ------------: | ----: | ------------- | ---------------------------------------- |
|  -0.7% |   -12 | 23.3% → 23.2% | 1,608 → 1,596 |     1 | `__construct` | `Composer\Repository\ComposerRepository` |
|    ~0% |    -1 | 76.6% → 76.8% | 5,280 → 5,279 |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`          |

###### `__construct` (`Composer\Repository\ComposerRepository`)

| Change | Delta |             % |   Allocations | Calls | Callee      | Location                        |
| -----: | ----: | ------------: | ------------: | ----: | ----------- | ------------------------------- |
|  -0.7% |   -10 | 91.0% → 91.1% | 1,464 → 1,454 |     2 | `loadClass` | `Composer\Autoload\ClassLoader` |
|  -2.9% |    -2 |   4.3% → 4.2% |       69 → 67 |     2 | `get`       | `Composer\Config`               |

## Deallocation

### Hottest functions

#### Self deallocations

##### Increases

Functions with the largest increase in deallocations recorded within the function body, excluding callees. Categories account for at least 1.0% of self deallocations on the base or the current side.

| Change |  Delta |             % |     Deallocations | Function               | Location                                                       |
| -----: | -----: | ------------: | ----------------: | ---------------------- | -------------------------------------------------------------- |
|  +1.8% | +4,812 | 24.0% → 24.2% | 261,207 → 266,019 | `matchStrictGroups`    | `Composer\Pcre\Preg`                                           |
|  +1.6% | +4,007 | 22.7% → 22.8% | 246,762 → 250,769 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  +1.9% | +2,059 |         10.2% | 110,607 → 112,666 | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                                           |
|  +0.8% | +1,426 | 16.5% → 16.4% | 179,514 → 180,940 | `php_strip_whitespace` | `<unknown>`                                                    |
|  +0.3% |   +415 | 12.4% → 12.3% | 134,716 → 135,131 | `{closure}`            | `Composer\Autoload`                                            |
|  +1.1% |   +354 |          2.9% |   31,339 → 31,693 | `findShortestPath`     | `Composer\Util\Filesystem`                                     |
|  +1.0% |   +283 |          2.7% |   29,551 → 29,834 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  +1.1% |   +198 |          1.7% |   18,686 → 18,884 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator`                          |
|  +1.0% |   +108 |          1.0% |   11,287 → 11,395 | `normalizePath`        | `Composer\Util\Filesystem`                                     |
|  +2.1% |    +94 |          0.4% |     4,463 → 4,557 | `{closure}`            | `<unknown>`                                                    |
|  +1.0% |    +78 |          0.7% |     8,070 → 8,148 | `var_export`           | `<unknown>`                                                    |
|  +0.9% |    +72 |          0.7% |     7,806 → 7,878 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  +1.0% |    +63 |          0.6% |     6,553 → 6,616 | `preg_match_all`       | `<unknown>`                                                    |
|  +0.9% |    +54 |          0.5% |     5,703 → 5,757 | `dump`                 | `Composer\Autoload\AutoloadGenerator`                          |
|  +0.9% |    +30 |          0.3% |     3,315 → 3,345 | `normalizePath`        | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  +0.9% |    +24 |          0.2% |     2,620 → 2,644 | `pathinfo`             | `<unknown>`                                                    |
|  +0.9% |    +19 |          0.2% |     2,076 → 2,095 | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                          |
|  +0.7% |    +17 |          0.2% |     2,529 → 2,546 | `next`                 | `FilterIterator`                                               |
|  +0.9% |    +14 |          0.1% |     1,615 → 1,629 | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  +1.0% |    +12 |          0.1% |     1,254 → 1,266 | `run`                  | `Symfony\Component\Console\Command\Command`                    |

###### Ours

| Change |  Delta |             % |     Deallocations | Function              | Location                                                           |
| -----: | -----: | ------------: | ----------------: | --------------------- | ------------------------------------------------------------------ |
|  +1.8% | +4,812 | 24.0% → 24.2% | 261,207 → 266,019 | `matchStrictGroups`   | `Composer\Pcre\Preg`                                               |
|  +1.6% | +4,007 | 22.7% → 22.8% | 246,762 → 250,769 | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|  +1.9% | +2,059 |         10.2% | 110,607 → 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                                               |
|  +0.3% |   +415 | 12.4% → 12.3% | 134,716 → 135,131 | `{closure}`           | `Composer\Autoload`                                                |
|  +1.1% |   +354 |          2.9% |   31,339 → 31,693 | `findShortestPath`    | `Composer\Util\Filesystem`                                         |
|  +1.0% |   +283 |          2.7% |   29,551 → 29,834 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|  +1.1% |   +198 |          1.7% |   18,686 → 18,884 | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`                              |
|  +1.0% |   +108 |          1.0% |   11,287 → 11,395 | `normalizePath`       | `Composer\Util\Filesystem`                                         |
|  +2.1% |    +94 |          0.4% |     4,463 → 4,557 | `{closure}`           | `<unknown>`                                                        |
|  +0.9% |    +72 |          0.7% |     7,806 → 7,878 | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`                         |
|  +0.9% |    +54 |          0.5% |     5,703 → 5,757 | `dump`                | `Composer\Autoload\AutoloadGenerator`                              |
|  +0.9% |    +30 |          0.3% |     3,315 → 3,345 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|  +0.9% |    +19 |          0.2% |     2,076 → 2,095 | `getStaticFile`       | `Composer\Autoload\AutoloadGenerator`                              |
|  +0.9% |    +14 |          0.1% |     1,615 → 1,629 | `current`             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +1.0% |    +12 |          0.1% |     1,254 → 1,266 | `run`                 | `Symfony\Component\Console\Command\Command`                        |
|  +0.8% |     +7 |          0.1% |         837 → 844 | `accept`              | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  +0.9% |     +6 |          0.1% |         689 → 695 | `execute`             | `Composer\Command\DumpAutoloadCommand`                             |
|  +0.9% |     +6 |          0.1% |         688 → 694 | `accept`              | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |
| +60.0% |     +6 |         <0.1% |           10 → 16 | `createObject`        | `Composer\Package\Loader\ArrayLoader`                              |

###### Standard library

| Change |  Delta |             % |     Deallocations | Function               | Location                     |
| -----: | -----: | ------------: | ----------------: | ---------------------- | ---------------------------- |
|  +0.8% | +1,426 | 16.5% → 16.4% | 179,514 → 180,940 | `php_strip_whitespace` | `<unknown>`                  |
|  +1.0% |    +78 |          0.7% |     8,070 → 8,148 | `var_export`           | `<unknown>`                  |
|  +1.0% |    +63 |          0.6% |     6,553 → 6,616 | `preg_match_all`       | `<unknown>`                  |
|  +0.9% |    +24 |          0.2% |     2,620 → 2,644 | `pathinfo`             | `<unknown>`                  |
|  +0.7% |    +17 |          0.2% |     2,529 → 2,546 | `next`                 | `FilterIterator`             |
|  +0.9% |    +12 |          0.1% |     1,350 → 1,362 | `realpath`             | `<unknown>`                  |
|  +0.5% |     +9 |          0.2% |     1,857 → 1,866 | `preg_match`           | `<unknown>`                  |
|  +0.9% |     +6 |          0.1% |         653 → 659 | `hasChildren`          | `RecursiveDirectoryIterator` |
|    new |     +4 |  0.0% → <0.1% |             0 → 4 | `hash`                 | `<unknown>`                  |
|  +0.6% |     +1 |         <0.1% |         158 → 159 | `rewind`               | `FilterIterator`             |
|  +0.7% |     +1 |         <0.1% |         149 → 150 | `next`                 | `DirectoryIterator`          |

##### Decreases

Functions with the largest decrease in deallocations recorded within the function body, excluding callees. Categories account for at least 1.0% of self deallocations on the base or the current side.

| Change | Delta |     % | Deallocations | Function                | Location                            |
| -----: | ----: | ----: | ------------: | ----------------------- | ----------------------------------- |
| -16.2% |   -48 | <0.1% |     296 → 248 | `updateStatus`          | `Symfony\Component\Process\Process` |
| -11.5% |   -28 | <0.1% |     244 → 216 | `readPipes`             | `Symfony\Component\Process\Process` |
|  -8.3% |   -12 | <0.1% |     144 → 132 | `stream_select`         | `<unknown>`                         |
|  -7.5% |    -8 | <0.1% |      107 → 99 | `restore_error_handler` | `<unknown>`                         |
| -46.2% |    -6 | <0.1% |        13 → 7 | `configure`             | `Composer\Command\InitCommand`      |
|  -7.3% |    -4 | <0.1% |       55 → 51 | `set_error_handler`     | `<unknown>`                         |
|  -8.7% |    -4 | <0.1% |       46 → 42 | `fread`                 | `<unknown>`                         |

###### Ours

| Change | Delta |     % | Deallocations | Function       | Location                            |
| -----: | ----: | ----: | ------------: | -------------- | ----------------------------------- |
| -16.2% |   -48 | <0.1% |     296 → 248 | `updateStatus` | `Symfony\Component\Process\Process` |
| -11.5% |   -28 | <0.1% |     244 → 216 | `readPipes`    | `Symfony\Component\Process\Process` |
| -46.2% |    -6 | <0.1% |        13 → 7 | `configure`    | `Composer\Command\InitCommand`      |

###### Standard library

| Change | Delta |     % | Deallocations | Function                | Location    |
| -----: | ----: | ----: | ------------: | ----------------------- | ----------- |
|  -8.3% |   -12 | <0.1% |     144 → 132 | `stream_select`         | `<unknown>` |
|  -7.5% |    -8 | <0.1% |      107 → 99 | `restore_error_handler` | `<unknown>` |
|  -7.3% |    -4 | <0.1% |       55 → 51 | `set_error_handler`     | `<unknown>` |
|  -8.7% |    -4 | <0.1% |       46 → 42 | `fread`                 | `<unknown>` |

#### Total deallocations

##### Increases

Functions with the largest increase in deallocations recorded within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self deallocations on the base or the current side.

| Change |   Delta |             % |         Deallocations | Function               | Location                                       |
| -----: | ------: | ------------: | --------------------: | ---------------------- | ---------------------------------------------- |
|  +1.3% | +14,087 |        100.0% | 1,086,771 → 1,100,858 | `main()`               | `<unknown>`                                    |
|  +1.3% | +14,012 |         98.3% | 1,068,595 → 1,082,607 | `doRun`                | `Composer\Console\Application`                 |
|  +1.3% | +14,012 |         98.3% | 1,068,675 → 1,082,687 | `run`                  | `Composer\Console\Application`                 |
|  +1.3% | +14,012 |         98.3% | 1,068,670 → 1,082,682 | `run`                  | `Symfony\Component\Console\Application`        |
|  +1.4% | +13,994 | 93.7% → 93.8% | 1,018,337 → 1,032,331 | `run`                  | `Symfony\Component\Console\Command\Command`    |
|  +1.4% | +13,994 | 93.7% → 93.8% | 1,018,487 → 1,032,481 | `doRun`                | `Symfony\Component\Console\Application`        |
|  +1.4% | +13,994 | 93.7% → 93.8% | 1,018,342 → 1,032,336 | `doRunCommand`         | `Symfony\Component\Console\Application`        |
|  +1.5% | +13,666 | 86.6% → 86.7% |     941,093 → 954,759 | `execute`              | `Composer\Command\DumpAutoloadCommand`         |
|  +1.5% | +13,660 | 86.5% → 86.6% |     940,128 → 953,788 | `dump`                 | `Composer\Autoload\AutoloadGenerator`          |
|  +1.5% | +12,825 | 79.0% → 79.1% |     858,251 → 871,076 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +1.5% | +12,418 | 74.7% → 74.9% |     811,779 → 824,197 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +1.8% | +10,857 | 56.8% → 57.1% |     617,416 → 628,273 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.8% |  +6,871 | 34.2% → 34.4% |     371,840 → 378,711 | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                           |
|  +1.9% |  +6,841 | 33.9% → 34.1% |     368,698 → 375,539 | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.8% |  +4,812 | 24.0% → 24.2% |     261,233 → 266,045 | `matchStrictGroups`    | `Composer\Pcre\Preg`                           |
|  +0.8% |  +1,426 | 16.5% → 16.4% |     179,514 → 180,940 | `php_strip_whitespace` | `<unknown>`                                    |
|  +1.1% |    +702 |          6.0% |       65,655 → 66,357 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator`          |
|  +1.1% |    +420 |          3.5% |       38,216 → 38,636 | `findShortestPath`     | `Composer\Util\Filesystem`                     |
|  +0.3% |    +415 | 12.6% → 12.4% |     136,504 → 136,919 | `loadClass`            | `Composer\Autoload\ClassLoader`                |
|  +0.3% |    +415 | 12.4% → 12.3% |     135,210 → 135,625 | `{closure}`            | `Composer\Autoload`                            |

###### Ours

| Change |   Delta |             % |         Deallocations | Function              | Location                                       |
| -----: | ------: | ------------: | --------------------: | --------------------- | ---------------------------------------------- |
|  +1.3% | +14,087 |        100.0% | 1,086,771 → 1,100,858 | `main()`              | `<unknown>`                                    |
|  +1.3% | +14,012 |         98.3% | 1,068,595 → 1,082,607 | `doRun`               | `Composer\Console\Application`                 |
|  +1.3% | +14,012 |         98.3% | 1,068,675 → 1,082,687 | `run`                 | `Composer\Console\Application`                 |
|  +1.3% | +14,012 |         98.3% | 1,068,670 → 1,082,682 | `run`                 | `Symfony\Component\Console\Application`        |
|  +1.4% | +13,994 | 93.7% → 93.8% | 1,018,337 → 1,032,331 | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  +1.4% | +13,994 | 93.7% → 93.8% | 1,018,487 → 1,032,481 | `doRun`               | `Symfony\Component\Console\Application`        |
|  +1.4% | +13,994 | 93.7% → 93.8% | 1,018,342 → 1,032,336 | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  +1.5% | +13,666 | 86.6% → 86.7% |     941,093 → 954,759 | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  +1.5% | +13,660 | 86.5% → 86.6% |     940,128 → 953,788 | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  +1.5% | +12,825 | 79.0% → 79.1% |     858,251 → 871,076 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +1.5% | +12,418 | 74.7% → 74.9% |     811,779 → 824,197 | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +1.8% | +10,857 | 56.8% → 57.1% |     617,416 → 628,273 | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.8% |  +6,871 | 34.2% → 34.4% |     371,840 → 378,711 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  +1.9% |  +6,841 | 33.9% → 34.1% |     368,698 → 375,539 | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.8% |  +4,812 | 24.0% → 24.2% |     261,233 → 266,045 | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  +1.1% |    +702 |          6.0% |       65,655 → 66,357 | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|  +1.1% |    +420 |          3.5% |       38,216 → 38,636 | `findShortestPath`    | `Composer\Util\Filesystem`                     |
|  +0.3% |    +415 | 12.6% → 12.4% |     136,504 → 136,919 | `loadClass`           | `Composer\Autoload\ClassLoader`                |
|  +0.3% |    +415 | 12.4% → 12.3% |     135,210 → 135,625 | `{closure}`           | `Composer\Autoload`                            |
|  +0.4% |    +316 |   7.0% → 6.9% |       75,797 → 76,113 | `createComposer`      | `Composer\Factory`                             |

###### Standard library

| Change |  Delta |             % |     Deallocations | Function               | Location                     |
| -----: | -----: | ------------: | ----------------: | ---------------------- | ---------------------------- |
|  +0.8% | +1,426 | 16.5% → 16.4% | 179,514 → 180,940 | `php_strip_whitespace` | `<unknown>`                  |
|  +1.0% |    +78 |          0.7% |     8,070 → 8,148 | `var_export`           | `<unknown>`                  |
|  +1.0% |    +63 |          0.6% |     6,553 → 6,616 | `preg_match_all`       | `<unknown>`                  |
|  +0.8% |    +52 |          0.6% |     6,599 → 6,651 | `next`                 | `FilterIterator`             |
|  +0.9% |    +24 |          0.2% |     2,620 → 2,644 | `pathinfo`             | `<unknown>`                  |
|  +0.9% |    +12 |          0.1% |     1,350 → 1,362 | `realpath`             | `<unknown>`                  |
|  +0.5% |     +9 |          0.2% |     1,857 → 1,866 | `preg_match`           | `<unknown>`                  |
|  +0.9% |     +6 |          0.1% |         653 → 659 | `hasChildren`          | `RecursiveDirectoryIterator` |
|  +0.5% |     +4 |          0.1% |         742 → 746 | `rewind`               | `FilterIterator`             |
|    new |     +4 |  0.0% → <0.1% |             0 → 4 | `hash`                 | `<unknown>`                  |
|  +0.7% |     +1 |         <0.1% |         149 → 150 | `next`                 | `DirectoryIterator`          |

##### Decreases

Functions with the largest decrease in deallocations recorded within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self deallocations on the base or the current side.

###### Ours

| Change | Delta |            % |   Deallocations | Function                 | Location                                    |
| -----: | ----: | -----------: | --------------: | ------------------------ | ------------------------------------------- |
| -19.9% |  -217 |         0.1% |     1,092 → 875 | `configure`              | `Composer\Command\InitCommand`              |
|  -5.5% |  -217 |  0.4% → 0.3% |   3,970 → 3,753 | `__construct`            | `Symfony\Component\Console\Command\Command` |
|  -0.4% |  -171 |  3.7% → 3.6% | 40,184 → 40,013 | `find`                   | `Symfony\Component\Console\Application`     |
|  -0.4% |  -171 |  3.7% → 3.6% | 40,184 → 40,013 | `init`                   | `Symfony\Component\Console\Application`     |
|  -0.4% |  -171 |         3.6% | 39,335 → 39,164 | `getDefaultCommands`     | `Composer\Console\Application`              |
| -14.9% |  -140 |         0.1% |       942 → 802 | `updateStatus`           | `Symfony\Component\Process\Process`         |
| -23.7% |  -140 | 0.1% → <0.1% |       590 → 450 | `isRunning`              | `Symfony\Component\Process\Process`         |
|  -1.3% |  -106 |         0.7% |   8,087 → 7,981 | `guessVersion`           | `Composer\Package\Version\VersionGuesser`   |
|  -2.0% |  -104 |         0.5% |   5,237 → 5,133 | `runProcess`             | `Composer\Util\ProcessExecutor`             |
|  -1.8% |  -104 |         0.5% |   5,650 → 5,546 | `doExecute`              | `Composer\Util\ProcessExecutor`             |
|  -4.1% |  -104 |         0.2% |   2,561 → 2,457 | `run`                    | `Symfony\Component\Process\Process`         |
| -11.0% |  -104 |         0.1% |       948 → 844 | `wait`                   | `Symfony\Component\Process\Process`         |
|  -1.8% |  -104 |         0.5% |   5,650 → 5,546 | `execute`                | `Composer\Util\ProcessExecutor`             |
|  -7.8% |   -56 |         0.1% |       716 → 660 | `readPipes`              | `Symfony\Component\Process\Process`         |
|  -0.6% |   -40 |         0.6% |   6,279 → 6,239 | `guessGitVersion`        | `Composer\Package\Version\VersionGuesser`   |
|  -5.9% |   -28 |        <0.1% |       472 → 444 | `readAndWrite`           | `Symfony\Component\Process\Pipes\UnixPipes` |
|  -4.8% |   -28 | 0.1% → <0.1% |       578 → 550 | `guessFossilVersion`     | `Composer\Package\Version\VersionGuesser`   |
|  -2.7% |   -26 |         0.1% |       948 → 922 | `guessSvnVersion`        | `Composer\Package\Version\VersionGuesser`   |
|  -4.0% |   -12 |        <0.1% |       300 → 288 | `getNoShowSignatureFlag` | `Composer\Util\Git`                         |
|  -4.0% |   -12 |        <0.1% |       299 → 287 | `getVersion`             | `Composer\Util\Git`                         |

###### Standard library

| Change | Delta |     % | Deallocations | Function                | Location    |
| -----: | ----: | ----: | ------------: | ----------------------- | ----------- |
|  -8.3% |   -12 | <0.1% |     144 → 132 | `stream_select`         | `<unknown>` |
|  -7.5% |    -8 | <0.1% |      107 → 99 | `restore_error_handler` | `<unknown>` |
|  -7.3% |    -4 | <0.1% |       55 → 51 | `set_error_handler`     | `<unknown>` |
|  -8.7% |    -4 | <0.1% |       46 → 42 | `fread`                 | `<unknown>` |

##### Callers

Callers with the largest change in contribution to each function's total deallocations. Inlining can make caller attribution imprecise.

###### `doRun` (`Composer\Console\Application`)

| Change |   Delta |      % |         Deallocations | Calls | Caller | Location                                |
| -----: | ------: | -----: | --------------------: | ----: | ------ | --------------------------------------- |
|  +1.3% | +14,012 | 100.0% | 1,068,595 → 1,082,607 |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |   Delta |      % |         Deallocations | Calls | Caller   | Location    |
| -----: | ------: | -----: | --------------------: | ----: | -------- | ----------- |
|  +1.3% | +14,012 | 100.0% | 1,068,675 → 1,082,687 |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |   Delta |      % |         Deallocations | Calls | Caller | Location                       |
| -----: | ------: | -----: | --------------------: | ----: | ------ | ------------------------------ |
|  +1.3% | +14,012 | 100.0% | 1,068,670 → 1,082,682 |     1 | `run`  | `Composer\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |   Delta |      % |         Deallocations | Calls | Caller         | Location                                |
| -----: | ------: | -----: | --------------------: | ----: | -------------- | --------------------------------------- |
|  +1.4% | +13,994 | 100.0% | 1,018,337 → 1,032,331 |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |   Delta |      % |         Deallocations | Calls | Caller  | Location                       |
| -----: | ------: | -----: | --------------------: | ----: | ------- | ------------------------------ |
|  +1.4% | +13,994 | 100.0% | 1,018,487 → 1,032,481 |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |   Delta |      % |         Deallocations | Calls | Caller  | Location                                |
| -----: | ------: | -----: | --------------------: | ----: | ------- | --------------------------------------- |
|  +1.4% | +13,994 | 100.0% | 1,018,342 → 1,032,336 |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |   Delta |      % |     Deallocations | Calls | Caller | Location                                    |
| -----: | ------: | -----: | ----------------: | ----: | ------ | ------------------------------------------- |
|  +1.5% | +13,666 | 100.0% | 941,093 → 954,759 |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |   Delta |      % |     Deallocations | Calls | Caller    | Location                               |
| -----: | ------: | -----: | ----------------: | ----: | --------- | -------------------------------------- |
|  +1.5% | +13,660 | 100.0% | 940,128 → 953,788 |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |   Delta |      % |     Deallocations | Calls | Caller | Location                              |
| -----: | ------: | -----: | ----------------: | ----: | ------ | ------------------------------------- |
|  +1.5% | +12,825 | 100.0% | 858,251 → 871,076 |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |   Delta |      % |     Deallocations |     Calls | Caller      | Location                                       |
| -----: | ------: | -----: | ----------------: | --------: | ----------- | ---------------------------------------------- |
|  +1.5% | +12,418 | 100.0% | 811,779 → 824,197 | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |   Delta |      % |     Deallocations |     Calls | Caller        | Location                                   |
| -----: | ------: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
|  +1.8% | +10,857 | 100.0% | 617,416 → 628,273 | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |  Delta |     % |     Deallocations |             Calls | Caller          | Location                                       |
| -----: | -----: | ----: | ----------------: | ----------------: | --------------- | ---------------------------------------------- |
|  +1.9% | +6,841 | 99.2% | 368,698 → 375,539 | 107,467 → 109,496 | `match`         | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.0% |    +24 |  0.7% |     2,486 → 2,510 |     2,485 → 2,509 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  +0.9% |     +6 |  0.2% |         654 → 660 |         654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |  Delta |      % |     Deallocations |             Calls | Caller  | Location                                    |
| -----: | -----: | -----: | ----------------: | ----------------: | ------- | ------------------------------------------- |
|  +1.9% | +6,841 | 100.0% | 368,646 → 375,487 | 107,437 → 109,466 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |  Delta |      % |     Deallocations |             Calls | Caller                | Location             |
| -----: | -----: | -----: | ----------------: | ----------------: | --------------------- | -------------------- |
|  +1.8% | +4,812 | 100.0% | 261,233 → 266,045 | 110,607 → 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `php_strip_whitespace` (`<unknown>`)

| Change |  Delta |      % |     Deallocations |     Calls | Caller        | Location                                   |
| -----: | -----: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
|  +0.8% | +1,426 | 100.0% | 179,514 → 180,940 | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

| Change | Delta |      % |   Deallocations |     Calls | Caller | Location                              |
| -----: | ----: | -----: | --------------: | --------: | ------ | ------------------------------------- |
|  +1.1% |  +702 | 100.0% | 65,655 → 66,357 | 618 → 624 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `findShortestPath` (`Composer\Util\Filesystem`)

| Change | Delta |      % |   Deallocations |     Calls | Caller        | Location                              |
| -----: | ----: | -----: | --------------: | --------: | ------------- | ------------------------------------- |
|  +1.1% |  +420 | 100.0% | 38,216 → 38,636 | 617 → 623 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change | Delta |           % |   Deallocations | Calls | Caller                  | Location                                        |
| -----: | ----: | ----------: | --------------: | ----: | ----------------------- | ----------------------------------------------- |
| +11.6% |  +220 | 1.4% → 1.5% |   1,890 → 2,110 | 1 → 2 | `createObject`          | `Composer\Package\Loader\ArrayLoader`           |
| -20.1% |  -211 | 0.8% → 0.6% |     1,051 → 840 | 2 → 1 | `configure`             | `Composer\Command\InitCommand`                  |
|  +1.9% |  +189 | 7.2% → 7.3% |   9,802 → 9,991 |     9 | `doRun`                 | `Composer\Console\Application`                  |
|  +0.8% |   +84 | 7.9% → 8.0% | 10,848 → 10,932 |    13 | `createDownloadManager` | `Composer\Factory`                              |
|  +2.6% |   +79 |        2.3% |   3,072 → 3,151 |     1 | `hasPackageNamingError` | `Composer\Package\Loader\ValidatingArrayLoader` |

###### `{closure}` (`Composer\Autoload`)

| Change | Delta |      % |     Deallocations | Calls | Caller      | Location                        |
| -----: | ----: | -----: | ----------------: | ----: | ----------- | ------------------------------- |
|  +0.3% |  +415 | 100.0% | 135,210 → 135,625 |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `createComposer` (`Composer\Factory`)

| Change | Delta |      % |   Deallocations | Calls | Caller   | Location           |
| -----: | ----: | -----: | --------------: | ----: | -------- | ------------------ |
|  +0.4% |  +316 | 100.0% | 75,797 → 76,113 |     1 | `create` | `Composer\Factory` |

###### `var_export` (`<unknown>`)

| Change | Delta |     % | Deallocations |     Calls | Caller          | Location                              |
| -----: | ----: | ----: | ------------: | --------: | --------------- | ------------------------------------- |
|  +1.0% |   +42 | 54.0% | 4,359 → 4,401 |         5 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |
|  +1.0% |   +18 | 23.0% | 1,854 → 1,872 | 618 → 624 | `dump`          | `Composer\Autoload\AutoloadGenerator` |
|  +1.0% |   +18 | 23.0% | 1,854 → 1,872 | 618 → 624 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator` |

###### `preg_match_all` (`<unknown>`)

| Change | Delta |     % | Deallocations |         Calls | Caller     | Location             |
| -----: | ----: | ----: | ------------: | ------------: | ---------- | -------------------- |
|  +1.0% |   +63 | 99.9% | 6,546 → 6,609 | 1,308 → 1,320 | `matchAll` | `Composer\Pcre\Preg` |

###### `next` (`FilterIterator`)

| Change | Delta |      % | Deallocations |         Calls | Caller      | Location                                       |
| -----: | ----: | -----: | ------------: | ------------: | ----------- | ---------------------------------------------- |
|  +0.8% |   +52 | 100.0% | 6,599 → 6,651 |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +0.8% |   +52 | 100.0% | 6,599 → 6,651 | 2,179 → 2,198 | `next`      | `FilterIterator`                               |

###### `pathinfo` (`<unknown>`)

| Change | Delta |     % | Deallocations |     Calls | Caller      | Location                                       |
| -----: | ----: | ----: | ------------: | --------: | ----------- | ---------------------------------------------- |
|  +0.9% |   +24 | 99.8% | 2,616 → 2,640 | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `realpath` (`<unknown>`)

| Change | Delta |             % | Deallocations |     Calls | Caller      | Location                                       |
| -----: | ----: | ------------: | ------------: | --------: | ----------- | ---------------------------------------------- |
|  +0.9% |   +12 | 97.3% → 97.4% | 1,314 → 1,326 | 657 → 663 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_match` (`<unknown>`)

| Change | Delta |     % | Deallocations |             Calls | Caller      | Location             |
| -----: | ----: | ----: | ------------: | ----------------: | ----------- | -------------------- |
|  +0.5% |    +9 | 98.2% | 1,823 → 1,832 | 114,742 → 116,846 | `pregMatch` | `Composer\Pcre\Preg` |

###### `hasChildren` (`RecursiveDirectoryIterator`)

| Change | Delta |      % | Deallocations |     Calls | Caller        | Location                                                       |
| -----: | ----: | -----: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
|  +0.9% |    +6 | 100.0% |     653 → 659 | 837 → 844 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `rewind` (`FilterIterator`)

| Change | Delta |             % | Deallocations |     Calls | Caller | Location         |
| -----: | ----: | ------------: | ------------: | --------: | ------ | ---------------- |
|  +0.7% |    +4 | 78.7% → 78.8% |     584 → 588 | 146 → 147 | `next` | `FilterIterator` |

###### `hash` (`<unknown>`)

| Change | Delta |            % | Deallocations | Calls | Caller           | Location                  |
| -----: | ----: | -----------: | ------------: | ----: | ---------------- | ------------------------- |
|    new |    +2 | 0.0% → 50.0% |         0 → 2 | 0 → 1 | `getContentHash` | `Composer\Package\Locker` |
|    new |    +2 | 0.0% → 50.0% |         0 → 2 | 0 → 1 | `__construct`    | `Composer\Package\Locker` |

###### `next` (`DirectoryIterator`)

| Change | Delta |      % | Deallocations |     Calls | Caller | Location                                                       |
| -----: | ----: | -----: | ------------: | --------: | ------ | -------------------------------------------------------------- |
|  +0.7% |    +1 | 100.0% |     149 → 150 | 837 → 844 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `configure` (`Composer\Command\InitCommand`)

| Change | Delta |      % | Deallocations | Calls | Caller        | Location                                    |
| -----: | ----: | -----: | ------------: | ----: | ------------- | ------------------------------------------- |
| -19.9% |  -217 | 100.0% |   1,092 → 875 |     1 | `__construct` | `Symfony\Component\Console\Command\Command` |

###### `__construct` (`Symfony\Component\Console\Command\Command`)

| Change | Delta |             % | Deallocations | Calls | Caller               | Location                       |
| -----: | ----: | ------------: | ------------: | ----: | -------------------- | ------------------------------ |
|  -6.5% |  -217 | 83.7% → 82.8% | 3,324 → 3,107 |    30 | `getDefaultCommands` | `Composer\Console\Application` |

###### `find` (`Symfony\Component\Console\Application`)

| Change | Delta |      % |   Deallocations | Calls | Caller  | Location                       |
| -----: | ----: | -----: | --------------: | ----: | ------- | ------------------------------ |
|  -0.4% |  -171 | 100.0% | 40,184 → 40,013 |     2 | `doRun` | `Composer\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

| Change | Delta |      % |   Deallocations | Calls | Caller | Location                                |
| -----: | ----: | -----: | --------------: | ----: | ------ | --------------------------------------- |
|  -0.4% |  -171 | 100.0% | 40,184 → 40,013 |     3 | `find` | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change | Delta |      % |   Deallocations | Calls | Caller | Location                                |
| -----: | ----: | -----: | --------------: | ----: | ------ | --------------------------------------- |
|  -0.4% |  -171 | 100.0% | 39,335 → 39,164 |     1 | `init` | `Symfony\Component\Console\Application` |

###### `updateStatus` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Deallocations |   Calls | Caller      | Location                            |
| -----: | ----: | ------------: | ------------: | ------: | ----------- | ----------------------------------- |
| -23.7% |  -140 | 62.6% → 56.1% |     590 → 450 | 20 → 16 | `isRunning` | `Symfony\Component\Process\Process` |

###### `isRunning` (`Symfony\Component\Process\Process`)

| Change | Delta |      % | Deallocations | Calls | Caller | Location                            |
| -----: | ----: | -----: | ------------: | ----: | ------ | ----------------------------------- |
| -23.7% |  -140 | 100.0% |     590 → 450 |    24 | `wait` | `Symfony\Component\Process\Process` |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |      % | Deallocations | Calls | Caller | Location                                    |
| -----: | ----: | -----: | ------------: | ----: | ------ | ------------------------------------------- |
|  -1.3% |  -106 | 100.0% | 8,087 → 7,981 |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `runProcess` (`Composer\Util\ProcessExecutor`)

| Change | Delta |      % | Deallocations | Calls | Caller      | Location                        |
| -----: | ----: | -----: | ------------: | ----: | ----------- | ------------------------------- |
|  -2.0% |  -104 | 100.0% | 5,237 → 5,133 |     8 | `doExecute` | `Composer\Util\ProcessExecutor` |

###### `doExecute` (`Composer\Util\ProcessExecutor`)

| Change | Delta |      % | Deallocations | Calls | Caller    | Location                        |
| -----: | ----: | -----: | ------------: | ----: | --------- | ------------------------------- |
|  -1.8% |  -104 | 100.0% | 5,650 → 5,546 |     8 | `execute` | `Composer\Util\ProcessExecutor` |

###### `run` (`Symfony\Component\Process\Process`)

| Change | Delta |      % | Deallocations | Calls | Caller       | Location                        |
| -----: | ----: | -----: | ------------: | ----: | ------------ | ------------------------------- |
|  -4.1% |  -104 | 100.0% | 2,561 → 2,457 |     8 | `runProcess` | `Composer\Util\ProcessExecutor` |

###### `wait` (`Symfony\Component\Process\Process`)

| Change | Delta |      % | Deallocations | Calls | Caller | Location                            |
| -----: | ----: | -----: | ------------: | ----: | ------ | ----------------------------------- |
| -11.0% |  -104 | 100.0% |     948 → 844 |     8 | `run`  | `Symfony\Component\Process\Process` |

###### `execute` (`Composer\Util\ProcessExecutor`)

| Change | Delta |             % | Deallocations | Calls | Caller               | Location                                  |
| -----: | ----: | ------------: | ------------: | ----: | -------------------- | ----------------------------------------- |
|  -4.8% |   -28 |  10.2% → 9.9% |     578 → 550 |     2 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser` |
|  -0.7% |   -26 | 69.2% → 70.1% | 3,911 → 3,885 |     2 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser` |
|  -9.0% |   -26 |   5.1% → 4.7% |     289 → 263 |     1 | `guessSvnVersion`    | `Composer\Package\Version\VersionGuesser` |
|  -4.0% |   -12 |   5.3% → 5.2% |     299 → 287 |     1 | `getVersion`         | `Composer\Util\Git`                       |
|  -4.4% |   -12 |   4.8% → 4.7% |     274 → 262 |     1 | `guessHgVersion`     | `Composer\Package\Version\VersionGuesser` |

###### `readPipes` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Deallocations |   Calls | Caller         | Location                            |
| -----: | ----: | ------------: | ------------: | ------: | -------------- | ----------------------------------- |
| -16.7% |   -92 | 76.8% → 69.4% |     550 → 458 | 36 → 32 | `updateStatus` | `Symfony\Component\Process\Process` |
| +21.7% |   +36 | 23.2% → 30.6% |     166 → 202 |      16 | `wait`         | `Symfony\Component\Process\Process` |

###### `guessGitVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |      % | Deallocations | Calls | Caller         | Location                                  |
| -----: | ----: | -----: | ------------: | ----: | -------------- | ----------------------------------------- |
|  -0.6% |   -40 | 100.0% | 6,279 → 6,239 |     1 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |

###### `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`)

| Change | Delta |      % | Deallocations |   Calls | Caller      | Location                            |
| -----: | ----: | -----: | ------------: | ------: | ----------- | ----------------------------------- |
|  -5.9% |   -28 | 100.0% |     472 → 444 | 52 → 48 | `readPipes` | `Symfony\Component\Process\Process` |

###### `guessFossilVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |      % | Deallocations | Calls | Caller         | Location                                  |
| -----: | ----: | -----: | ------------: | ----: | -------------- | ----------------------------------------- |
|  -4.8% |   -28 | 100.0% |     578 → 550 |     1 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |

###### `guessSvnVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |      % | Deallocations | Calls | Caller         | Location                                  |
| -----: | ----: | -----: | ------------: | ----: | -------------- | ----------------------------------------- |
|  -2.7% |   -26 | 100.0% |     948 → 922 |     1 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |

###### `getNoShowSignatureFlag` (`Composer\Util\Git`)

| Change | Delta |      % | Deallocations | Calls | Caller            | Location                                  |
| -----: | ----: | -----: | ------------: | ----: | ----------------- | ----------------------------------------- |
|  -4.0% |   -12 | 100.0% |     300 → 288 |     1 | `guessGitVersion` | `Composer\Package\Version\VersionGuesser` |

###### `getVersion` (`Composer\Util\Git`)

| Change | Delta |      % | Deallocations | Calls | Caller                   | Location            |
| -----: | ----: | -----: | ------------: | ----: | ------------------------ | ------------------- |
|  -4.0% |   -12 | 100.0% |     299 → 287 |     1 | `getNoShowSignatureFlag` | `Composer\Util\Git` |

###### `stream_select` (`<unknown>`)

| Change | Delta |             % | Deallocations |   Calls | Caller         | Location                                    |
| -----: | ----: | ------------: | ------------: | ------: | -------------- | ------------------------------------------- |
| -10.0% |   -12 | 83.3% → 81.8% |     120 → 108 | 40 → 36 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `restore_error_handler` (`<unknown>`)

| Change | Delta |             % | Deallocations |   Calls | Caller         | Location                                    |
| -----: | ----: | ------------: | ------------: | ------: | -------------- | ------------------------------------------- |
|  -7.7% |    -8 | 97.2% → 97.0% |      104 → 96 | 52 → 48 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `set_error_handler` (`<unknown>`)

| Change | Delta |             % | Deallocations |   Calls | Caller         | Location                                    |
| -----: | ----: | ------------: | ------------: | ------: | -------------- | ------------------------------------------- |
|  -7.7% |    -4 | 94.5% → 94.1% |       52 → 48 | 52 → 48 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `fread` (`<unknown>`)

| Change | Delta |      % | Deallocations |   Calls | Caller         | Location                                    |
| -----: | ----: | -----: | ------------: | ------: | -------------- | ------------------------------------------- |
|  -8.7% |    -4 | 100.0% |       46 → 42 | 30 → 26 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

##### Callees

Callees with the largest change in contribution to each function's total deallocations. Inlining can make callee attribution imprecise.

###### `main()` (`<unknown>`)

| Change |   Delta |     % |         Deallocations | Calls | Callee            | Location                        |
| -----: | ------: | ----: | --------------------: | ----: | ----------------- | ------------------------------- |
|  +1.3% | +14,012 | 98.3% | 1,068,675 → 1,082,687 |     1 | `run`             | `Composer\Console\Application`  |
|  +1.7% |     +94 |  0.5% |         5,660 → 5,754 |     1 | `includeIfExists` | `<unknown>`                     |
|  -0.3% |     -19 |  0.6% |         6,998 → 6,979 |     3 | `loadClass`       | `Composer\Autoload\ClassLoader` |

###### `doRun` (`Composer\Console\Application`)

| Change |   Delta |             % |         Deallocations | Calls | Callee      | Location                                |
| -----: | ------: | ------------: | --------------------: | ----: | ----------- | --------------------------------------- |
|  +1.4% | +13,994 | 95.3% → 95.4% | 1,018,487 → 1,032,481 |     1 | `doRun`     | `Symfony\Component\Console\Application` |
|  +1.9% |    +189 |          0.9% |         9,802 → 9,991 |     9 | `loadClass` | `Composer\Autoload\ClassLoader`         |
|  -0.4% |    -171 |   3.8% → 3.7% |       40,184 → 40,013 |     2 | `find`      | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |   Delta |      % |         Deallocations | Calls | Callee | Location                                |
| -----: | ------: | -----: | --------------------: | ----: | ------ | --------------------------------------- |
|  +1.3% | +14,012 | 100.0% | 1,068,670 → 1,082,682 |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |   Delta |      % |         Deallocations | Calls | Callee  | Location                       |
| -----: | ------: | -----: | --------------------: | ----: | ------- | ------------------------------ |
|  +1.3% | +14,012 | 100.0% | 1,068,595 → 1,082,607 |     1 | `doRun` | `Composer\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |   Delta |             % |     Deallocations | Calls | Callee       | Location                               |
| -----: | ------: | ------------: | ----------------: | ----: | ------------ | -------------------------------------- |
|  +1.5% | +13,666 | 92.4% → 92.5% | 941,093 → 954,759 |     1 | `execute`    | `Composer\Command\DumpAutoloadCommand` |
|  +0.4% |    +316 |   7.5% → 7.4% |   75,946 → 76,262 |     1 | `initialize` | `Composer\Command\BaseCommand`         |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |   Delta |      % |         Deallocations | Calls | Callee         | Location                                |
| -----: | ------: | -----: | --------------------: | ----: | -------------- | --------------------------------------- |
|  +1.4% | +13,994 | 100.0% | 1,018,342 → 1,032,336 |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |   Delta |      % |         Deallocations | Calls | Callee | Location                                    |
| -----: | ------: | -----: | --------------------: | ----: | ------ | ------------------------------------------- |
|  +1.4% | +13,994 | 100.0% | 1,018,337 → 1,032,331 |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |   Delta |     % |     Deallocations | Calls | Callee | Location                              |
| -----: | ------: | ----: | ----------------: | ----: | ------ | ------------------------------------- |
|  +1.5% | +13,660 | 99.9% | 940,128 → 953,788 |     1 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |   Delta |     % |     Deallocations |     Calls | Callee          | Location                                       |
| -----: | ------: | ----: | ----------------: | --------: | --------------- | ---------------------------------------------- |
|  +1.5% | +12,825 | 91.3% | 858,251 → 871,076 |         3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +1.1% |    +702 |  7.0% |   65,655 → 66,357 | 618 → 624 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator`          |
|  +0.9% |     +61 |  0.7% |     6,608 → 6,669 |         1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
|  +1.0% |     +18 |  0.2% |     1,854 → 1,872 | 618 → 624 | `var_export`    | `<unknown>`                                    |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |   Delta |     % |     Deallocations |     Calls | Callee          | Location                                       |
| -----: | ------: | ----: | ----------------: | --------: | --------------- | ---------------------------------------------- |
|  +1.5% | +12,418 | 94.6% | 811,779 → 824,197 | 654 → 660 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +0.8% |     +52 |  0.8% |     6,599 → 6,651 | 654 → 660 | `next`          | `FilterIterator`                               |
|  +0.9% |     +36 |  0.5% |     4,015 → 4,051 | 654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +0.9% |     +24 |  0.3% |     2,616 → 2,640 | 654 → 660 | `pathinfo`      | `<unknown>`                                    |
|  +0.9% |     +12 |  0.2% |     1,314 → 1,326 | 657 → 663 | `realpath`      | `<unknown>`                                    |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |   Delta |             % |     Deallocations |     Calls | Callee                 | Location                                    |
| -----: | ------: | ------------: | ----------------: | --------: | ---------------------- | ------------------------------------------- |
|  +1.8% | +10,857 | 76.1% → 76.2% | 617,416 → 628,273 | 654 → 660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +0.8% |  +1,426 | 22.1% → 22.0% | 179,514 → 180,940 | 654 → 660 | `php_strip_whitespace` | `<unknown>`                                 |
|  +1.0% |     +57 |          0.7% |     5,891 → 5,948 | 654 → 660 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  +0.9% |      +6 |          0.1% |         655 → 661 | 654 → 660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |  Delta |             % |     Deallocations |             Calls | Callee    | Location                                    |
| -----: | -----: | ------------: | ----------------: | ----------------: | --------- | ------------------------------------------- |
|  +1.9% | +6,841 | 59.7% → 59.8% | 368,646 → 375,487 | 107,437 → 109,466 | `match`   | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +0.5% |     +9 |          0.3% |     1,776 → 1,785 |         599 → 602 | `isMatch` | `Composer\Pcre\Preg`                        |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |  Delta |     % |     Deallocations |             Calls | Callee              | Location             |
| -----: | -----: | ----: | ----------------: | ----------------: | ------------------- | -------------------- |
|  +1.8% | +4,812 | 70.3% | 261,233 → 266,045 | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |  Delta |      % |     Deallocations |             Calls | Callee                | Location             |
| -----: | -----: | -----: | ----------------: | ----------------: | --------------------- | -------------------- |
|  +1.9% | +6,841 | 100.0% | 368,698 → 375,539 | 107,467 → 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

| Change | Delta |     % |   Deallocations |         Calls | Callee             | Location                   |
| -----: | ----: | ----: | --------------: | ------------: | ------------------ | -------------------------- |
|  +1.1% |  +420 | 58.2% | 38,216 → 38,636 |     617 → 623 | `findShortestPath` | `Composer\Util\Filesystem` |
|  +1.0% |   +66 | 10.5% |   6,899 → 6,965 | 1,235 → 1,247 | `normalizePath`    | `Composer\Util\Filesystem` |
|  +1.0% |   +18 |  2.8% |   1,854 → 1,872 |     618 → 624 | `var_export`       | `<unknown>`                |

###### `findShortestPath` (`Composer\Util\Filesystem`)

| Change | Delta |     % | Deallocations |         Calls | Callee          | Location                   |
| -----: | ----: | ----: | ------------: | ------------: | --------------- | -------------------------- |
|  +1.0% |   +66 | 18.0% | 6,877 → 6,943 | 1,234 → 1,246 | `normalizePath` | `Composer\Util\Filesystem` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change | Delta |     % |     Deallocations | Calls | Callee      | Location            |
| -----: | ----: | ----: | ----------------: | ----: | ----------- | ------------------- |
|  +0.3% |  +415 | 99.1% | 135,210 → 135,625 |   225 | `{closure}` | `Composer\Autoload` |

###### `{closure}` (`Composer\Autoload`)

| Change | Delta |     % |   Deallocations | Calls | Callee      | Location                        |
| -----: | ----: | ----: | --------------: | ----: | ----------- | ------------------------------- |
|    ~0% |    +6 | 17.1% | 23,141 → 23,147 |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `createComposer` (`Composer\Factory`)

| Change | Delta |             % |   Deallocations | Calls | Callee                      | Location                                    |
| -----: | ----: | ------------: | --------------: | ----: | --------------------------- | ------------------------------------------- |
|  +0.9% |  +190 | 28.3% → 28.4% | 21,433 → 21,623 |     1 | `load`                      | `Composer\Package\Loader\RootPackageLoader` |
|  +0.8% |   +84 | 14.4% → 14.5% | 10,920 → 11,004 |     1 | `createDownloadManager`     | `Composer\Factory`                          |
|  +1.4% |   +22 |          2.0% |   1,530 → 1,552 |     1 | `createInstallationManager` | `Composer\Factory`                          |
|  -0.8% |   -10 |   1.6% → 1.5% |   1,177 → 1,167 |     1 | `loadConfiguration`         | `Composer\IO\BaseIO`                        |
|  +1.0% |    +8 |          1.1% |       842 → 850 |     1 | `createArchiveManager`      | `Composer\Factory`                          |

###### `next` (`FilterIterator`)

| Change | Delta |             % | Deallocations |         Calls | Callee        | Location                                                           |
| -----: | ----: | ------------: | ------------: | ------------: | ------------- | ------------------------------------------------------------------ |
|  +0.8% |   +52 |        100.0% | 6,599 → 6,651 | 2,179 → 2,198 | `next`        | `FilterIterator`                                                   |
|  +0.9% |   +12 | 19.9% → 20.0% | 1,316 → 1,328 |     685 → 691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +0.9% |    +6 |         10.4% |     685 → 691 |     685 → 691 | `accept`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  +0.9% |    +6 |         10.4% |     685 → 691 |     685 → 691 | `accept`      | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |
|  +0.9% |    +6 |          9.9% |     651 → 657 |     831 → 838 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `rewind` (`FilterIterator`)

| Change | Delta |             % | Deallocations |     Calls | Callee    | Location                                                           |
| -----: | ----: | ------------: | ------------: | --------: | --------- | ------------------------------------------------------------------ |
|  +0.5% |    +2 | 57.3% → 57.2% |     425 → 427 | 152 → 153 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +0.7% |    +1 |         20.5% |     152 → 153 | 152 → 153 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `configure` (`Composer\Command\InitCommand`)

| Change | Delta |             % | Deallocations | Calls | Callee      | Location                        |
| -----: | ----: | ------------: | ------------: | ----: | ----------- | ------------------------------- |
| -20.1% |  -211 | 96.2% → 96.0% |   1,051 → 840 | 2 → 1 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `__construct` (`Symfony\Component\Console\Command\Command`)

| Change | Delta |             % | Deallocations | Calls | Callee      | Location                       |
| -----: | ----: | ------------: | ------------: | ----: | ----------- | ------------------------------ |
| -19.9% |  -217 | 27.5% → 23.3% |   1,092 → 875 |     1 | `configure` | `Composer\Command\InitCommand` |

###### `find` (`Symfony\Component\Console\Application`)

| Change | Delta |      % |   Deallocations | Calls | Callee | Location                                |
| -----: | ----: | -----: | --------------: | ----: | ------ | --------------------------------------- |
|  -0.4% |  -171 | 100.0% | 40,184 → 40,013 |     3 | `init` | `Symfony\Component\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

| Change | Delta |     % |   Deallocations | Calls | Callee               | Location                       |
| -----: | ----: | ----: | --------------: | ----: | -------------------- | ------------------------------ |
|  -0.4% |  -171 | 97.9% | 39,335 → 39,164 |     1 | `getDefaultCommands` | `Composer\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change | Delta |             % |   Deallocations | Calls | Callee        | Location                                    |
| -----: | ----: | ------------: | --------------: | ----: | ------------- | ------------------------------------------- |
|  -6.5% |  -217 |   8.5% → 7.9% |   3,324 → 3,107 |    30 | `__construct` | `Symfony\Component\Console\Command\Command` |
|  +0.1% |   +46 | 83.5% → 83.9% | 32,828 → 32,874 |    31 | `loadClass`   | `Composer\Autoload\ClassLoader`             |

###### `updateStatus` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Deallocations |   Calls | Callee      | Location                            |
| -----: | ----: | ------------: | ------------: | ------: | ----------- | ----------------------------------- |
| -16.7% |   -92 | 58.4% → 57.1% |     550 → 458 | 36 → 32 | `readPipes` | `Symfony\Component\Process\Process` |

###### `isRunning` (`Symfony\Component\Process\Process`)

| Change | Delta |      % | Deallocations |   Calls | Callee         | Location                            |
| -----: | ----: | -----: | ------------: | ------: | -------------- | ----------------------------------- |
| -23.7% |  -140 | 100.0% |     590 → 450 | 20 → 16 | `updateStatus` | `Symfony\Component\Process\Process` |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |             % | Deallocations | Calls | Callee               | Location                                  |
| -----: | ----: | ------------: | ------------: | ----: | -------------------- | ----------------------------------------- |
|  -0.6% |   -40 | 77.6% → 78.2% | 6,279 → 6,239 |     1 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser` |
|  -4.8% |   -28 |   7.1% → 6.9% |     578 → 550 |     1 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser` |
|  -2.7% |   -26 | 11.7% → 11.6% |     948 → 922 |     1 | `guessSvnVersion`    | `Composer\Package\Version\VersionGuesser` |
|  -4.4% |   -12 |   3.4% → 3.3% |     274 → 262 |     1 | `guessHgVersion`     | `Composer\Package\Version\VersionGuesser` |

###### `runProcess` (`Composer\Util\ProcessExecutor`)

| Change | Delta |             % | Deallocations | Calls | Callee | Location                            |
| -----: | ----: | ------------: | ------------: | ----: | ------ | ----------------------------------- |
|  -4.1% |  -104 | 48.9% → 47.9% | 2,561 → 2,457 |     8 | `run`  | `Symfony\Component\Process\Process` |

###### `doExecute` (`Composer\Util\ProcessExecutor`)

| Change | Delta |             % | Deallocations | Calls | Callee       | Location                        |
| -----: | ----: | ------------: | ------------: | ----: | ------------ | ------------------------------- |
|  -2.0% |  -104 | 92.7% → 92.6% | 5,237 → 5,133 |     8 | `runProcess` | `Composer\Util\ProcessExecutor` |

###### `run` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Deallocations | Calls | Callee | Location                            |
| -----: | ----: | ------------: | ------------: | ----: | ------ | ----------------------------------- |
| -11.0% |  -104 | 37.0% → 34.4% |     948 → 844 |     8 | `wait` | `Symfony\Component\Process\Process` |

###### `wait` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Deallocations | Calls | Callee      | Location                            |
| -----: | ----: | ------------: | ------------: | ----: | ----------- | ----------------------------------- |
| -23.7% |  -140 | 62.2% → 53.3% |     590 → 450 |    24 | `isRunning` | `Symfony\Component\Process\Process` |
| +21.7% |   +36 | 17.5% → 23.9% |     166 → 202 |    16 | `readPipes` | `Symfony\Component\Process\Process` |

###### `execute` (`Composer\Util\ProcessExecutor`)

| Change | Delta |      % | Deallocations | Calls | Callee      | Location                        |
| -----: | ----: | -----: | ------------: | ----: | ----------- | ------------------------------- |
|  -1.8% |  -104 | 100.0% | 5,650 → 5,546 |     8 | `doExecute` | `Composer\Util\ProcessExecutor` |

###### `readPipes` (`Symfony\Component\Process\Process`)

| Change | Delta |             % | Deallocations |   Calls | Callee         | Location                                    |
| -----: | ----: | ------------: | ------------: | ------: | -------------- | ------------------------------------------- |
|  -5.9% |   -28 | 65.9% → 67.3% |     472 → 444 | 52 → 48 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `guessGitVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |             % | Deallocations | Calls | Callee                   | Location                        |
| -----: | ----: | ------------: | ------------: | ----: | ------------------------ | ------------------------------- |
|  -0.7% |   -26 |         62.3% | 3,911 → 3,885 |     2 | `execute`                | `Composer\Util\ProcessExecutor` |
|  -4.0% |   -12 |   4.8% → 4.6% |     300 → 288 |     1 | `getNoShowSignatureFlag` | `Composer\Util\Git`             |
|  -0.1% |    -2 | 28.1% → 28.2% | 1,762 → 1,760 |     1 | `loadClass`              | `Composer\Autoload\ClassLoader` |

###### `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`)

| Change | Delta |             % | Deallocations |   Calls | Callee                  | Location    |
| -----: | ----: | ------------: | ------------: | ------: | ----------------------- | ----------- |
| -10.0% |   -12 | 25.4% → 24.3% |     120 → 108 | 40 → 36 | `stream_select`         | `<unknown>` |
|  -7.7% |    -8 | 22.0% → 21.6% |      104 → 96 | 52 → 48 | `restore_error_handler` | `<unknown>` |
|  -7.7% |    -4 | 11.0% → 10.8% |       52 → 48 | 52 → 48 | `set_error_handler`     | `<unknown>` |
|  -8.7% |    -4 |   9.7% → 9.5% |       46 → 42 | 30 → 26 | `fread`                 | `<unknown>` |

###### `guessFossilVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |      % | Deallocations | Calls | Callee    | Location                        |
| -----: | ----: | -----: | ------------: | ----: | --------- | ------------------------------- |
|  -4.8% |   -28 | 100.0% |     578 → 550 |     2 | `execute` | `Composer\Util\ProcessExecutor` |

###### `guessSvnVersion` (`Composer\Package\Version\VersionGuesser`)

| Change | Delta |             % | Deallocations | Calls | Callee    | Location                        |
| -----: | ----: | ------------: | ------------: | ----: | --------- | ------------------------------- |
|  -9.0% |   -26 | 30.5% → 28.5% |     289 → 263 |     1 | `execute` | `Composer\Util\ProcessExecutor` |

###### `getNoShowSignatureFlag` (`Composer\Util\Git`)

| Change | Delta |     % | Deallocations | Calls | Callee       | Location            |
| -----: | ----: | ----: | ------------: | ----: | ------------ | ------------------- |
|  -4.0% |   -12 | 99.7% |     299 → 287 |     1 | `getVersion` | `Composer\Util\Git` |

###### `getVersion` (`Composer\Util\Git`)

| Change | Delta |      % | Deallocations | Calls | Callee    | Location                        |
| -----: | ----: | -----: | ------------: | ----: | --------- | ------------------------------- |
|  -4.0% |   -12 | 100.0% |     299 → 287 |     1 | `execute` | `Composer\Util\ProcessExecutor` |
