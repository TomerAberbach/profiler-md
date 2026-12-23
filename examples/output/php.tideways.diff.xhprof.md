# Wall time, CPU, memory growth, and peak memory growth profile diff

Spent 1.02s → 1.05s (+27.39ms, +2.7%), kept the CPU busy for 1.01s → 1.04s (+27.87ms, +2.7%), raised memory use by 8.78 MiB → 8.8 MiB (+20.585 KiB, +0.2%), and raised peak memory use by 9.5 MiB → 9.52 MiB (+23.57 KiB, +0.2%).

| Category         | Change |    Delta |             % |              Time |          CPU time |         Memory growth |  Peak memory growth |
| ---------------- | -----: | -------: | ------------: | ----------------: | ----------------: | --------------------: | ------------------: |
| Ours             |  +4.4% | +35.69ms | 79.8% → 81.1% | 813.8ms → 849.4ms | 806.5ms → 841.5ms | -35.5 MiB → -36.2 MiB | 8.71 MiB → 8.73 MiB |
| Standard library |  -4.0% |  -8.29ms | 20.2% → 18.9% | 206.2ms → 198.0ms | 207.9ms → 200.8ms |     44.3 MiB → 45 MiB |   793 KiB → 794 KiB |
| Unknown          |   0.0% |      0ms |         <0.1% |             0.1ms |             0.1ms |              6.87 KiB |              12 KiB |
| Native           | -50.0% |  -1.00µs |         <0.1% |     2.0µs → 1.0µs |             1.0µs |                 128 B |                 0 B |

## Wall time

### Hottest functions

#### Self time

##### Regressions

Functions with the largest increase in wall time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |   Delta |             % |              Time |             Calls |          Mean | Function                | Location                                       |
| -----: | ------: | ------------: | ----------------: | ----------------: | ------------: | ----------------------- | ---------------------------------------------- |
|  +5.1% | +5.73ms | 11.1% → 11.4% | 113.2ms → 119.0ms |         654 → 660 |         0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +4.2% | +5.55ms | 12.8% → 13.0% | 131.1ms → 136.6ms | 114,742 → 116,846 | 1.1µs → 1.2µs | `match`                 | `Composer\Pcre\Preg`                           |
|  +3.8% | +4.69ms | 12.1% → 12.2% | 123.2ms → 127.9ms | 110,607 → 112,666 |         1.1µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
|  +5.3% | +4.04ms |   7.5% → 7.7% |   76.9ms → 80.9ms | 107,467 → 109,496 |         0.7µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +4.8% | +3.87ms |   7.9% → 8.1% |   80.7ms → 84.6ms | 114,742 → 116,846 |         0.7µs | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  +4.7% | +3.73ms |   7.8% → 7.9% |   79.4ms → 83.1ms | 110,607 → 112,666 |         0.7µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  +5.9% | +2.34ms |   3.9% → 4.0% |   39.5ms → 41.8ms | 116,050 → 118,166 | 0.3µs → 0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  +5.1% | +1.94ms |   3.7% → 3.8% |   38.2ms → 40.1ms | 110,607 → 112,666 | 0.3µs → 0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  +4.2% | +1.26ms |          3.0% |   30.3ms → 31.6ms |               225 |         0.1ms | `{closure}`             | `Composer\Autoload`                            |
|  +3.6% | +1.13ms |   3.0% → 3.1% |   30.9ms → 32.0ms |   92,933 → 94,500 |         0.3µs | `strlen`                | `<unknown>`                                    |
|  +5.6% | +0.61ms |          1.1% |   11.0ms → 11.6ms |   31,418 → 31,859 | 0.3µs → 0.4µs | `substr`                | `<unknown>`                                    |
|  +1.1% | +0.56ms |   4.9% → 4.8% |   49.9ms → 50.5ms | 116,194 → 118,310 |         0.4µs | `preg_match`            | `<unknown>`                                    |
|  +8.2% | +0.43ms |          0.5% |     5.3ms → 5.7ms |         654 → 660 | 8.1µs → 8.6µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +2.6% | +0.40ms |          1.5% |   15.6ms → 16.0ms |   23,541 → 23,586 |         0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| +13.9% | +0.22ms |          0.2% |     1.6ms → 1.8ms |     5,012 → 5,056 | 0.3µs → 0.4µs | `current`               | `IteratorIterator`                             |
|  +2.4% | +0.22ms |          0.9% |     9.0ms → 9.2ms |     2,485 → 2,509 | 3.6µs → 3.7µs | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  +1.8% | +0.19ms |          1.0% |   10.6ms → 10.7ms |     1,319 → 1,331 | 8.0µs → 8.1µs | `preg_match_all`        | `<unknown>`                                    |
|  +5.9% | +0.17ms |          0.3% |     2.9ms → 3.1ms |         654 → 660 | 4.5µs → 4.7µs | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +3.4% | +0.17ms |          0.5% |     5.0ms → 5.1ms |                 3 |         1.7ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +6.0% | +0.16ms |          0.3% |     2.7ms → 2.9ms |     1,308 → 1,320 | 2.1µs → 2.2µs | `matchAll`              | `Composer\Pcre\Preg`                           |

###### Ours

| Change |   Delta |             % |              Time |             Calls |            Mean | Function                | Location                                                   |
| -----: | ------: | ------------: | ----------------: | ----------------: | --------------: | ----------------------- | ---------------------------------------------------------- |
|  +5.1% | +5.73ms | 11.1% → 11.4% | 113.2ms → 119.0ms |         654 → 660 |           0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                |
|  +4.2% | +5.55ms | 12.8% → 13.0% | 131.1ms → 136.6ms | 114,742 → 116,846 |   1.1µs → 1.2µs | `match`                 | `Composer\Pcre\Preg`                                       |
|  +3.8% | +4.69ms | 12.1% → 12.2% | 123.2ms → 127.9ms | 110,607 → 112,666 |           1.1µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                                       |
|  +5.3% | +4.04ms |   7.5% → 7.7% |   76.9ms → 80.9ms | 107,467 → 109,496 |           0.7µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                |
|  +4.8% | +3.87ms |   7.9% → 8.1% |   80.7ms → 84.6ms | 114,742 → 116,846 |           0.7µs | `pregMatch`             | `Composer\Pcre\Preg`                                       |
|  +4.7% | +3.73ms |   7.8% → 7.9% |   79.4ms → 83.1ms | 110,607 → 112,666 |           0.7µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                                       |
|  +5.9% | +2.34ms |   3.9% → 4.0% |   39.5ms → 41.8ms | 116,050 → 118,166 |   0.3µs → 0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                                       |
|  +5.1% | +1.94ms |   3.7% → 3.8% |   38.2ms → 40.1ms | 110,607 → 112,666 |   0.3µs → 0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                                       |
|  +4.2% | +1.26ms |          3.0% |   30.3ms → 31.6ms |               225 |           0.1ms | `{closure}`             | `Composer\Autoload`                                        |
|  +8.2% | +0.43ms |          0.5% |     5.3ms → 5.7ms |         654 → 660 |   8.1µs → 8.6µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                 |
|  +2.6% | +0.40ms |          1.5% |   15.6ms → 16.0ms |   23,541 → 23,586 |           0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`                |
|  +2.4% | +0.22ms |          0.9% |     9.0ms → 9.2ms |     2,485 → 2,509 |   3.6µs → 3.7µs | `normalizePath`         | `Composer\Util\Filesystem`                                 |
|  +5.9% | +0.17ms |          0.3% |     2.9ms → 3.1ms |         654 → 660 |   4.5µs → 4.7µs | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`             |
|  +3.4% | +0.17ms |          0.5% |     5.0ms → 5.1ms |                 3 |           1.7ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`             |
|  +6.0% | +0.16ms |          0.3% |     2.7ms → 2.9ms |     1,308 → 1,320 |   2.1µs → 2.2µs | `matchAll`              | `Composer\Pcre\Preg`                                       |
|  +1.6% | +0.16ms |          1.0% |    9.8ms → 10.0ms |         617 → 623 | 15.9µs → 16.0µs | `findShortestPath`      | `Composer\Util\Filesystem`                                 |
| +41.8% | +0.14ms |         <0.1% |     0.3ms → 0.5ms |                 8 |  40.4µs → 0.1ms | `run`                   | `Symfony\Component\Process\Process`                        |
|  +4.2% | +0.13ms |          0.3% |     3.0ms → 3.2ms |     4,135 → 4,180 |   0.7µs → 0.8µs | `isMatch`               | `Composer\Pcre\Preg`                                       |
| +16.1% | +0.11ms |          0.1% |     0.7ms → 0.8ms |               263 |   2.7µs → 3.1µs | `__construct`           | `Symfony\Component\Console\Input\InputOption`              |
|  +9.9% | +0.11ms |          0.1% |     1.1ms → 1.2ms |         688 → 694 |   1.6µs → 1.7µs | `accept`                | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |

###### Standard library

| Change |    Delta |           % |            Time |             Calls |           Mean | Function          | Location             |
| -----: | -------: | ----------: | --------------: | ----------------: | -------------: | ----------------- | -------------------- |
|  +3.6% |  +1.13ms | 3.0% → 3.1% | 30.9ms → 32.0ms |   92,933 → 94,500 |          0.3µs | `strlen`          | `<unknown>`          |
|  +5.6% |  +0.61ms |        1.1% | 11.0ms → 11.6ms |   31,418 → 31,859 |  0.3µs → 0.4µs | `substr`          | `<unknown>`          |
|  +1.1% |  +0.56ms | 4.9% → 4.8% | 49.9ms → 50.5ms | 116,194 → 118,310 |          0.4µs | `preg_match`      | `<unknown>`          |
| +13.9% |  +0.22ms |        0.2% |   1.6ms → 1.8ms |     5,012 → 5,056 |  0.3µs → 0.4µs | `current`         | `IteratorIterator`   |
|  +1.8% |  +0.19ms |        1.0% | 10.6ms → 10.7ms |     1,319 → 1,331 |  8.0µs → 8.1µs | `preg_match_all`  | `<unknown>`          |
|  +5.5% |  +0.09ms |        0.2% |   1.7ms → 1.8ms |     4,732 → 4,786 |          0.4µs | `dirname`         | `<unknown>`          |
| +12.5% |  +0.08ms |        0.1% |   0.6ms → 0.7ms |     1,674 → 1,688 |          0.4µs | `getFilename`     | `DirectoryIterator`  |
| +17.5% |  +0.08ms |       <0.1% |   0.4ms → 0.5ms |     1,425 → 1,430 |  0.3µs → 0.4µs | `is_object`       | `<unknown>`          |
|  +1.2% |  +0.08ms |        0.6% |   6.1ms → 6.2ms |   16,713 → 16,881 |          0.4µs | `strpos`          | `<unknown>`          |
| +24.1% |  +0.07ms |       <0.1% |   0.3ms → 0.4ms |         866 → 868 |  0.3µs → 0.4µs | `property_exists` | `<unknown>`          |
| +16.5% |  +0.07ms |       <0.1% |   0.4ms → 0.5ms |         621 → 627 |  0.7µs → 0.8µs | `str_replace`     | `<unknown>`          |
|  +9.4% |  +0.07ms |        0.1% |   0.7ms → 0.8ms |     2,179 → 2,198 |  0.3µs → 0.4µs | `key`             | `IteratorIterator`   |
| +21.3% |  +0.06ms |       <0.1% |           0.3ms |                45 |  6.2µs → 7.5µs | `preg_replace`    | `<unknown>`          |
| +11.8% |  +0.05ms |       <0.1% |   0.4ms → 0.5ms |     1,032 → 1,041 |  0.4µs → 0.5µs | `in_array`        | `<unknown>`          |
|  +4.9% |  +0.05ms |        0.1% |           1.1ms |     3,197 → 3,227 |  0.3µs → 0.4µs | `is_scalar`       | `<unknown>`          |
|  +4.2% |  +0.05ms |        0.1% |           1.3ms |     3,272 → 3,302 |          0.4µs | `implode`         | `<unknown>`          |
|  +9.5% | +35.00µs |       <0.1% |           0.4ms |         837 → 844 |  0.4µs → 0.5µs | `key`             | `FilesystemIterator` |
| +82.5% | +33.00µs |       <0.1% |  40.0µs → 0.1ms |                 1 | 40.0µs → 0.1ms | `curl_multi_init` | `<unknown>`          |
|  +9.5% | +33.00µs |       <0.1% |   0.3ms → 0.4ms |         989 → 997 |          0.4µs | `valid`           | `DirectoryIterator`  |
|  +2.1% | +32.00µs |        0.1% |           1.5ms |     3,392 → 3,422 |          0.4µs | `explode`         | `<unknown>`          |

##### Improvements

Functions with the largest decrease in wall time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |   Delta |           % |            Time |         Calls |            Mean | Function               | Location                                                           |
| -----: | ------: | ----------: | --------------: | ------------: | --------------: | ---------------------- | ------------------------------------------------------------------ |
| -22.1% | -8.73ms | 3.9% → 2.9% | 39.6ms → 30.9ms |     654 → 660 |  0.1ms → 46.8µs | `php_strip_whitespace` | `<unknown>`                                                        |
| -29.6% | -0.71ms |        0.2% |   2.4ms → 1.7ms |     152 → 153 | 15.7µs → 11.0µs | `__construct`          | `RecursiveDirectoryIterator`                                       |
| -16.7% | -0.53ms |        0.3% |   3.2ms → 2.6ms |            10 |           0.3ms | `proc_open`            | `<unknown>`                                                        |
| -13.2% | -0.45ms |        0.3% |   3.4ms → 2.9ms |     837 → 844 |   4.0µs → 3.5µs | `hasChildren`          | `RecursiveDirectoryIterator`                                       |
| -13.3% | -0.43ms |        0.3% |   3.2ms → 2.8ms |       47 → 46 |           0.1ms | `stream_select`        | `<unknown>`                                                        |
| -13.0% | -0.33ms | 0.3% → 0.2% |   2.6ms → 2.2ms |     675 → 681 |   3.8µs → 3.3µs | `realpath`             | `<unknown>`                                                        |
| -24.5% | -0.31ms |        0.1% |   1.3ms → 1.0ms |            10 |           0.1ms | `{closure}`            | `<unknown>`                                                        |
| -32.9% | -0.14ms |       <0.1% |   0.4ms → 0.3ms |            13 | 32.3µs → 21.7µs | `file_get_contents`    | `<unknown>`                                                        |
| -10.5% | -0.13ms |        0.1% |   1.2ms → 1.1ms |     837 → 844 |   1.5µs → 1.3µs | `accept`               | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`         |
|  -8.5% | -0.12ms |        0.1% |   1.4ms → 1.3ms | 3,834 → 3,867 |   0.4µs → 0.3µs | `valid`                | `IteratorIterator`                                                 |
|  -0.9% | -0.09ms | 1.0% → 0.9% |           9.7ms | 2,833 → 2,858 |           3.4µs | `next`                 | `FilterIterator`                                                   |
|  -6.9% | -0.08ms |        0.1% |   1.1ms → 1.0ms |             1 |   1.1ms → 1.0ms | `openssl_x509_parse`   | `<unknown>`                                                        |
|  -3.0% | -0.07ms |        0.2% |           2.3ms |     618 → 624 |   3.8µs → 3.6µs | `getPathCode`          | `Composer\Autoload\AutoloadGenerator`                              |
|  -8.6% | -0.07ms |        0.1% |   0.8ms → 0.7ms | 2,118 → 2,136 |   0.4µs → 0.3µs | `count`                | `<unknown>`                                                        |
| -22.1% | -0.07ms |       <0.1% |   0.3ms → 0.2ms |     149 → 150 |   2.1µs → 1.6µs | `getChildren`          | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  -4.2% | -0.07ms | 0.2% → 0.1% |   1.6ms → 1.5ms |     837 → 844 |   1.9µs → 1.8µs | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  -6.8% | -0.06ms |        0.1% |           0.9ms |     837 → 844 |   1.1µs → 1.0µs | `next`                 | `DirectoryIterator`                                                |
|  -8.2% | -0.06ms |        0.1% |           0.7ms |     837 → 844 |   0.9µs → 0.8µs | `hasChildren`          | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| -13.0% | -0.06ms |       <0.1% |           0.4ms | 1,331 → 1,343 |           0.3µs | `rtrim`                | `<unknown>`                                                        |
|  -1.3% | -0.05ms |        0.4% |   3.9ms → 3.8ms | 3,191 → 3,221 |           1.2µs | `replaceCallback`      | `Composer\Pcre\Preg`                                               |

###### Ours

|  Change |    Delta |            % |           Time |         Calls |            Mean | Function              | Location                                                           |
| ------: | -------: | -----------: | -------------: | ------------: | --------------: | --------------------- | ------------------------------------------------------------------ |
|  -24.5% |  -0.31ms |         0.1% |  1.3ms → 1.0ms |            10 |           0.1ms | `{closure}`           | `<unknown>`                                                        |
|  -10.5% |  -0.13ms |         0.1% |  1.2ms → 1.1ms |     837 → 844 |   1.5µs → 1.3µs | `accept`              | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`         |
|   -3.0% |  -0.07ms |         0.2% |          2.3ms |     618 → 624 |   3.8µs → 3.6µs | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`                              |
|  -22.1% |  -0.07ms |        <0.1% |  0.3ms → 0.2ms |     149 → 150 |   2.1µs → 1.6µs | `getChildren`         | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|   -4.2% |  -0.07ms |  0.2% → 0.1% |  1.6ms → 1.5ms |     837 → 844 |   1.9µs → 1.8µs | `current`             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|   -8.2% |  -0.06ms |         0.1% |          0.7ms |     837 → 844 |   0.9µs → 0.8µs | `hasChildren`         | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|   -1.3% |  -0.05ms |         0.4% |  3.9ms → 3.8ms | 3,191 → 3,221 |           1.2µs | `replaceCallback`     | `Composer\Pcre\Preg`                                               |
|   -6.0% | -49.00µs |         0.1% |          0.8ms |     837 → 844 |   1.0µs → 0.9µs | `next`                | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|   -6.0% | -47.00µs |         0.1% |  0.8ms → 0.7ms |             1 |   0.8ms → 0.7ms | `getStaticFile`       | `Composer\Autoload\AutoloadGenerator`                              |
|  -15.9% | -45.00µs |        <0.1% |  0.3ms → 0.2ms |           748 |   0.4µs → 0.3µs | `isNegatable`         | `Symfony\Component\Console\Input\InputOption`                      |
|  -15.9% | -39.00µs |        <0.1% |          0.2ms |     654 → 660 |   0.4µs → 0.3µs | `getRelativePathname` | `Symfony\Component\Finder\SplFileInfo`                             |
|   -4.7% | -39.00µs |         0.1% |          0.8ms |     837 → 844 |   1.0µs → 0.9µs | `hasChildren`         | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| removed | -35.00µs | <0.1% → 0.0% |   35.0µs → 0ms |             2 |    17.5µs → 0ms | `push`                | `Symfony\Component\Console\Formatter\OutputFormatterStyleStack`    |
|   -3.6% | -26.00µs |         0.1% |          0.7ms |     654 → 660 |   1.1µs → 1.0µs | `skipToPhp`           | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|   -3.0% | -25.00µs |         0.1% |          0.8ms |     837 → 844 |           1.0µs | `accept`              | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  -48.0% | -24.00µs |        <0.1% | 0.1ms → 26.0µs |             1 |  0.1ms → 26.0µs | `configureIO`         | `Symfony\Component\Console\Application`                            |
|  -46.2% | -24.00µs |        <0.1% | 0.1ms → 28.0µs |             8 |   6.5µs → 3.5µs | `getDescriptors`      | `Symfony\Component\Process\Process`                                |
|   -4.6% | -23.00µs |        <0.1% |          0.5ms | 1,308 → 1,320 |           0.4µs | `checkSetOrder`       | `Composer\Pcre\Preg`                                               |
|  -19.7% | -23.00µs |        <0.1% |          0.1ms |             1 |           0.1ms | `main()`              | `<unknown>`                                                        |
|   -5.7% | -22.00µs |        <0.1% |          0.4ms |             8 | 48.3µs → 45.5µs | `start`               | `Symfony\Component\Process\Process`                                |

###### Standard library

| Change |    Delta |            % |            Time |         Calls |            Mean | Function               | Location                     |
| -----: | -------: | -----------: | --------------: | ------------: | --------------: | ---------------------- | ---------------------------- |
| -22.1% |  -8.73ms |  3.9% → 2.9% | 39.6ms → 30.9ms |     654 → 660 |  0.1ms → 46.8µs | `php_strip_whitespace` | `<unknown>`                  |
| -29.6% |  -0.71ms |         0.2% |   2.4ms → 1.7ms |     152 → 153 | 15.7µs → 11.0µs | `__construct`          | `RecursiveDirectoryIterator` |
| -16.7% |  -0.53ms |         0.3% |   3.2ms → 2.6ms |            10 |           0.3ms | `proc_open`            | `<unknown>`                  |
| -13.2% |  -0.45ms |         0.3% |   3.4ms → 2.9ms |     837 → 844 |   4.0µs → 3.5µs | `hasChildren`          | `RecursiveDirectoryIterator` |
| -13.3% |  -0.43ms |         0.3% |   3.2ms → 2.8ms |       47 → 46 |           0.1ms | `stream_select`        | `<unknown>`                  |
| -13.0% |  -0.33ms |  0.3% → 0.2% |   2.6ms → 2.2ms |     675 → 681 |   3.8µs → 3.3µs | `realpath`             | `<unknown>`                  |
| -32.9% |  -0.14ms |        <0.1% |   0.4ms → 0.3ms |            13 | 32.3µs → 21.7µs | `file_get_contents`    | `<unknown>`                  |
|  -8.5% |  -0.12ms |         0.1% |   1.4ms → 1.3ms | 3,834 → 3,867 |   0.4µs → 0.3µs | `valid`                | `IteratorIterator`           |
|  -0.9% |  -0.09ms |  1.0% → 0.9% |           9.7ms | 2,833 → 2,858 |           3.4µs | `next`                 | `FilterIterator`             |
|  -6.9% |  -0.08ms |         0.1% |   1.1ms → 1.0ms |             1 |   1.1ms → 1.0ms | `openssl_x509_parse`   | `<unknown>`                  |
|  -8.6% |  -0.07ms |         0.1% |   0.8ms → 0.7ms | 2,118 → 2,136 |   0.4µs → 0.3µs | `count`                | `<unknown>`                  |
|  -6.8% |  -0.06ms |         0.1% |           0.9ms |     837 → 844 |   1.1µs → 1.0µs | `next`                 | `DirectoryIterator`          |
| -13.0% |  -0.06ms |        <0.1% |           0.4ms | 1,331 → 1,343 |           0.3µs | `rtrim`                | `<unknown>`                  |
| -62.2% |  -0.05ms |        <0.1% |  0.1ms → 31.0µs |             7 |  11.7µs → 4.4µs | `is_readable`          | `<unknown>`                  |
|  -5.3% | -42.00µs |         0.1% |   0.8ms → 0.7ms | 1,242 → 1,254 |           0.6µs | `var_export`           | `<unknown>`                  |
| -13.1% | -41.00µs |        <0.1% |           0.3ms |     645 → 651 |   0.5µs → 0.4µs | `strtolower`           | `<unknown>`                  |
|  -1.5% | -37.00µs |         0.2% |           2.5ms |            18 |           0.1ms | `stream_get_contents`  | `<unknown>`                  |
|  -6.9% | -36.00µs | 0.1% → <0.1% |           0.5ms | 1,436 → 1,448 |   0.4µs → 0.3µs | `is_int`               | `<unknown>`                  |
|  -1.2% | -36.00µs |         0.3% |           2.9ms | 7,577 → 7,655 |           0.4µs | `strtr`                | `<unknown>`                  |
|  -7.8% | -35.00µs |        <0.1% |   0.5ms → 0.4ms |             9 |  0.1ms → 46.2µs | `file_put_contents`    | `<unknown>`                  |

#### Total time

Means divide by every call, including recursive ones.

##### Regressions

Functions with the largest increase in wall time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

###### Ours

| Change |    Delta |             % |              Time |             Calls |              Mean | Function                | Location                                       |
| -----: | -------: | ------------: | ----------------: | ----------------: | ----------------: | ----------------------- | ---------------------------------------------- |
|  +4.5% | +34.28ms | 74.8% → 76.1% | 763.2ms → 797.5ms |         654 → 660 |             1.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +2.8% | +27.95ms | 99.1% → 99.2% |     1.01s → 1.04s |                 1 |     1.01s → 1.04s | `doRun`                 | `Composer\Console\Application`                 |
|  +2.7% | +27.72ms |         99.5% |     1.01s → 1.04s |                 1 |     1.01s → 1.04s | `run`                   | `Composer\Console\Application`                 |
|  +2.7% | +27.72ms |         99.5% |     1.01s → 1.04s |                 1 |     1.01s → 1.04s | `run`                   | `Symfony\Component\Console\Application`        |
|  +2.7% | +27.39ms |        100.0% |     1.02s → 1.05s |                 1 |     1.02s → 1.05s | `main()`                | `<unknown>`                                    |
|  +4.5% | +26.47ms | 57.9% → 58.9% | 590.2ms → 616.7ms | 107,467 → 109,496 |     5.5µs → 5.6µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +3.2% | +26.43ms | 81.1% → 81.5% | 827.2ms → 853.6ms |         654 → 660 |             1.3ms | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +2.6% | +26.12ms | 97.4% → 97.3% |   993.3ms → 1.02s |                 1 |   993.3ms → 1.02s | `doRun`                 | `Symfony\Component\Console\Application`        |
|  +2.6% | +26.00ms |         97.3% |   992.9ms → 1.02s |                 1 |   992.9ms → 1.02s | `doRunCommand`          | `Symfony\Component\Console\Application`        |
|  +2.6% | +25.97ms |         97.3% |   992.9ms → 1.02s |                 1 |   992.9ms → 1.02s | `run`                   | `Symfony\Component\Console\Command\Command`    |
|  +2.7% | +25.84ms |         93.7% | 955.7ms → 981.6ms |                 1 | 955.7ms → 981.6ms | `dump`                  | `Composer\Autoload\AutoloadGenerator`          |
|  +2.7% | +25.79ms |         93.7% | 956.1ms → 981.9ms |                 1 | 956.1ms → 981.9ms | `execute`               | `Composer\Command\DumpAutoloadCommand`         |
|  +2.9% | +25.30ms | 86.9% → 87.0% | 886.0ms → 911.3ms |                 3 | 295.3ms → 303.8ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +4.3% | +22.64ms | 51.8% → 52.7% | 528.9ms → 551.5ms | 110,607 → 112,666 |     4.8µs → 4.9µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  +4.2% | +18.91ms | 44.1% → 44.7% | 449.5ms → 468.4ms | 110,607 → 112,666 |     4.1µs → 4.2µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
|  +4.2% | +12.52ms | 29.3% → 29.8% | 299.2ms → 311.7ms | 114,742 → 116,846 |     2.6µs → 2.7µs | `match`                 | `Composer\Pcre\Preg`                           |
|  +3.6% |  +4.64ms | 12.7% → 12.8% | 129.1ms → 133.8ms | 114,742 → 116,846 |             1.1µs | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  +5.9% |  +2.34ms |   3.9% → 4.0% |   39.5ms → 41.8ms | 116,050 → 118,166 |     0.3µs → 0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  +5.1% |  +1.94ms |   3.7% → 3.8% |   38.2ms → 40.1ms | 110,607 → 112,666 |     0.3µs → 0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
| +11.4% |  +1.70ms |   1.5% → 1.6% |   14.9ms → 16.6ms |                 3 |     5.0ms → 5.5ms | `find`                  | `Symfony\Component\Console\Application`        |

###### Standard library

| Change |    Delta |           % |            Time |             Calls |           Mean | Function          | Location             |
| -----: | -------: | ----------: | --------------: | ----------------: | -------------: | ----------------- | -------------------- |
|  +3.6% |  +1.13ms | 3.0% → 3.1% | 30.9ms → 32.0ms |   92,933 → 94,500 |          0.3µs | `strlen`          | `<unknown>`          |
|  +5.6% |  +0.61ms |        1.1% | 11.0ms → 11.6ms |   31,418 → 31,859 |  0.3µs → 0.4µs | `substr`          | `<unknown>`          |
|  +1.1% |  +0.56ms | 4.9% → 4.8% | 49.9ms → 50.5ms | 116,194 → 118,310 |          0.4µs | `preg_match`      | `<unknown>`          |
| +13.9% |  +0.22ms |        0.2% |   1.6ms → 1.8ms |     5,012 → 5,056 |  0.3µs → 0.4µs | `current`         | `IteratorIterator`   |
|  +1.8% |  +0.19ms |        1.0% | 10.6ms → 10.7ms |     1,319 → 1,331 |  8.0µs → 8.1µs | `preg_match_all`  | `<unknown>`          |
|  +5.5% |  +0.09ms |        0.2% |   1.7ms → 1.8ms |     4,732 → 4,786 |          0.4µs | `dirname`         | `<unknown>`          |
| +12.5% |  +0.08ms |        0.1% |   0.6ms → 0.7ms |     1,674 → 1,688 |          0.4µs | `getFilename`     | `DirectoryIterator`  |
| +17.5% |  +0.08ms |       <0.1% |   0.4ms → 0.5ms |     1,425 → 1,430 |  0.3µs → 0.4µs | `is_object`       | `<unknown>`          |
|  +1.2% |  +0.08ms |        0.6% |   6.1ms → 6.2ms |   16,713 → 16,881 |          0.4µs | `strpos`          | `<unknown>`          |
| +24.1% |  +0.07ms |       <0.1% |   0.3ms → 0.4ms |         866 → 868 |  0.3µs → 0.4µs | `property_exists` | `<unknown>`          |
| +16.5% |  +0.07ms |       <0.1% |   0.4ms → 0.5ms |         621 → 627 |  0.7µs → 0.8µs | `str_replace`     | `<unknown>`          |
|  +9.4% |  +0.07ms |        0.1% |   0.7ms → 0.8ms |     2,179 → 2,198 |  0.3µs → 0.4µs | `key`             | `IteratorIterator`   |
| +21.3% |  +0.06ms |       <0.1% |           0.3ms |                45 |  6.2µs → 7.5µs | `preg_replace`    | `<unknown>`          |
| +11.8% |  +0.05ms |       <0.1% |   0.4ms → 0.5ms |     1,032 → 1,041 |  0.4µs → 0.5µs | `in_array`        | `<unknown>`          |
|  +4.9% |  +0.05ms |        0.1% |           1.1ms |     3,197 → 3,227 |  0.3µs → 0.4µs | `is_scalar`       | `<unknown>`          |
|  +4.2% |  +0.05ms |        0.1% |           1.3ms |     3,272 → 3,302 |          0.4µs | `implode`         | `<unknown>`          |
|  +9.5% | +35.00µs |       <0.1% |           0.4ms |         837 → 844 |  0.4µs → 0.5µs | `key`             | `FilesystemIterator` |
| +82.5% | +33.00µs |       <0.1% |  40.0µs → 0.1ms |                 1 | 40.0µs → 0.1ms | `curl_multi_init` | `<unknown>`          |
|  +9.5% | +33.00µs |       <0.1% |   0.3ms → 0.4ms |         989 → 997 |          0.4µs | `valid`           | `DirectoryIterator`  |
|  +2.1% | +32.00µs |        0.1% |           1.5ms |     3,392 → 3,422 |          0.4µs | `explode`         | `<unknown>`          |

##### Improvements

Functions with the largest decrease in wall time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

| Change |   Delta |           % |            Time |         Calls |            Mean | Function                | Location                                                           |
| -----: | ------: | ----------: | --------------: | ------------: | --------------: | ----------------------- | ------------------------------------------------------------------ |
| -22.1% | -8.73ms | 3.9% → 2.9% | 39.6ms → 30.9ms |     654 → 660 |  0.1ms → 46.8µs | `php_strip_whitespace`  | `<unknown>`                                                        |
|  -4.4% | -1.54ms | 3.4% → 3.2% | 35.0ms → 33.5ms | 2,833 → 2,858 | 12.4µs → 11.7µs | `next`                  | `FilterIterator`                                                   |
| -24.3% | -0.85ms |        0.3% |   3.5ms → 2.6ms |     149 → 150 | 23.3µs → 17.5µs | `getChildren`           | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| -26.4% | -0.76ms | 0.3% → 0.2% |   2.9ms → 2.1ms |     149 → 150 | 19.3µs → 14.1µs | `getChildren`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| -27.9% | -0.76ms | 0.3% → 0.2% |   2.7ms → 1.9ms |     149 → 150 | 18.1µs → 13.0µs | `getChildren`           | `RecursiveDirectoryIterator`                                       |
| -30.6% | -0.75ms |        0.2% |   2.4ms → 1.7ms |             1 |   2.4ms → 1.7ms | `guessFossilVersion`    | `Composer\Package\Version\VersionGuesser`                          |
| -27.8% | -0.72ms | 0.3% → 0.2% |   2.6ms → 1.9ms |     152 → 153 | 17.1µs → 12.3µs | `__construct`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| -29.6% | -0.71ms |        0.2% |   2.4ms → 1.7ms |     152 → 153 | 15.7µs → 11.0µs | `__construct`           | `RecursiveDirectoryIterator`                                       |
|  -7.5% | -0.64ms |        0.8% |   8.5ms → 7.9ms |             8 |   1.1ms → 1.0ms | `run`                   | `Symfony\Component\Process\Process`                                |
|  -6.2% | -0.60ms |        0.9% |   9.6ms → 9.0ms |             8 |   1.2ms → 1.1ms | `runProcess`            | `Composer\Util\ProcessExecutor`                                    |
|  -5.8% | -0.57ms | 1.0% → 0.9% |   9.8ms → 9.2ms |             8 |           1.2ms | `doExecute`             | `Composer\Util\ProcessExecutor`                                    |
|  -5.8% | -0.57ms | 1.0% → 0.9% |   9.8ms → 9.2ms |             8 |           1.2ms | `execute`               | `Composer\Util\ProcessExecutor`                                    |
| -11.0% | -0.55ms | 0.5% → 0.4% |   4.9ms → 4.4ms |     837 → 844 |   5.9µs → 5.2µs | `hasChildren`           | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| -16.7% | -0.53ms |        0.3% |   3.2ms → 2.6ms |            10 |           0.3ms | `proc_open`             | `<unknown>`                                                        |
|  -5.0% | -0.53ms |        1.0% | 10.6ms → 10.1ms |             1 | 10.6ms → 10.1ms | `guessVersion`          | `Composer\Package\Version\VersionGuesser`                          |
| -11.5% | -0.49ms |        0.4% |   4.2ms → 3.7ms |     837 → 844 |   5.0µs → 4.4µs | `hasChildren`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| -13.2% | -0.45ms |        0.3% |   3.4ms → 2.9ms |     837 → 844 |   4.0µs → 3.5µs | `hasChildren`           | `RecursiveDirectoryIterator`                                       |
| -13.3% | -0.43ms |        0.3% |   3.2ms → 2.8ms |       47 → 46 |           0.1ms | `stream_select`         | `<unknown>`                                                        |
| -10.5% | -0.43ms | 0.4% → 0.3% |   4.1ms → 3.7ms |             8 |           0.5ms | `wait`                  | `Symfony\Component\Process\Process`                                |
| -15.2% | -0.43ms | 0.3% → 0.2% |   2.8ms → 2.4ms |             1 |   2.8ms → 2.4ms | `createDownloadManager` | `Composer\Factory`                                                 |

###### Ours

| Change |   Delta |           % |            Time |     Calls |            Mean | Function                | Location                                                           |
| -----: | ------: | ----------: | --------------: | --------: | --------------: | ----------------------- | ------------------------------------------------------------------ |
| -24.3% | -0.85ms |        0.3% |   3.5ms → 2.6ms | 149 → 150 | 23.3µs → 17.5µs | `getChildren`           | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| -26.4% | -0.76ms | 0.3% → 0.2% |   2.9ms → 2.1ms | 149 → 150 | 19.3µs → 14.1µs | `getChildren`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| -30.6% | -0.75ms |        0.2% |   2.4ms → 1.7ms |         1 |   2.4ms → 1.7ms | `guessFossilVersion`    | `Composer\Package\Version\VersionGuesser`                          |
| -27.8% | -0.72ms | 0.3% → 0.2% |   2.6ms → 1.9ms | 152 → 153 | 17.1µs → 12.3µs | `__construct`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  -7.5% | -0.64ms |        0.8% |   8.5ms → 7.9ms |         8 |   1.1ms → 1.0ms | `run`                   | `Symfony\Component\Process\Process`                                |
|  -6.2% | -0.60ms |        0.9% |   9.6ms → 9.0ms |         8 |   1.2ms → 1.1ms | `runProcess`            | `Composer\Util\ProcessExecutor`                                    |
|  -5.8% | -0.57ms | 1.0% → 0.9% |   9.8ms → 9.2ms |         8 |           1.2ms | `doExecute`             | `Composer\Util\ProcessExecutor`                                    |
|  -5.8% | -0.57ms | 1.0% → 0.9% |   9.8ms → 9.2ms |         8 |           1.2ms | `execute`               | `Composer\Util\ProcessExecutor`                                    |
| -11.0% | -0.55ms | 0.5% → 0.4% |   4.9ms → 4.4ms | 837 → 844 |   5.9µs → 5.2µs | `hasChildren`           | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  -5.0% | -0.53ms |        1.0% | 10.6ms → 10.1ms |         1 | 10.6ms → 10.1ms | `guessVersion`          | `Composer\Package\Version\VersionGuesser`                          |
| -11.5% | -0.49ms |        0.4% |   4.2ms → 3.7ms | 837 → 844 |   5.0µs → 4.4µs | `hasChildren`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| -10.5% | -0.43ms | 0.4% → 0.3% |   4.1ms → 3.7ms |         8 |           0.5ms | `wait`                  | `Symfony\Component\Process\Process`                                |
| -15.2% | -0.43ms | 0.3% → 0.2% |   2.8ms → 2.4ms |         1 |   2.8ms → 2.4ms | `createDownloadManager` | `Composer\Factory`                                                 |
|  -9.8% | -0.38ms | 0.4% → 0.3% |   3.9ms → 3.5ms |        48 |           0.1ms | `readAndWrite`          | `Symfony\Component\Process\Pipes\UnixPipes`                        |
|  -9.3% | -0.38ms |        0.4% |   4.1ms → 3.7ms |        48 |           0.1ms | `readPipes`             | `Symfony\Component\Process\Process`                                |
|  -8.4% | -0.34ms |        0.4% |   4.1ms → 3.8ms |         8 |           0.5ms | `start`                 | `Symfony\Component\Process\Process`                                |
| -24.9% | -0.33ms |        0.1% |   1.3ms → 1.0ms |        10 |           0.1ms | `{closure}`             | `<unknown>`                                                        |
|  -1.7% | -0.25ms |        1.4% | 14.7ms → 14.5ms |         1 | 14.7ms → 14.5ms | `load`                  | `Composer\Package\Loader\RootPackageLoader`                        |
|  -6.3% | -0.21ms |        0.3% |   3.4ms → 3.2ms |         2 |   1.7ms → 1.6ms | `readFromProcess`       | `Symfony\Component\Console\Terminal`                               |
|  -9.8% | -0.21ms |        0.2% |   2.1ms → 1.9ms |         1 |   2.1ms → 1.9ms | `createRepository`      | `Composer\Repository\RepositoryManager`                            |

###### Standard library

| Change |    Delta |            % |            Time |         Calls |            Mean | Function               | Location                     |
| -----: | -------: | -----------: | --------------: | ------------: | --------------: | ---------------------- | ---------------------------- |
| -22.1% |  -8.73ms |  3.9% → 2.9% | 39.6ms → 30.9ms |     654 → 660 |  0.1ms → 46.8µs | `php_strip_whitespace` | `<unknown>`                  |
|  -4.4% |  -1.54ms |  3.4% → 3.2% | 35.0ms → 33.5ms | 2,833 → 2,858 | 12.4µs → 11.7µs | `next`                 | `FilterIterator`             |
| -27.9% |  -0.76ms |  0.3% → 0.2% |   2.7ms → 1.9ms |     149 → 150 | 18.1µs → 13.0µs | `getChildren`          | `RecursiveDirectoryIterator` |
| -29.6% |  -0.71ms |         0.2% |   2.4ms → 1.7ms |     152 → 153 | 15.7µs → 11.0µs | `__construct`          | `RecursiveDirectoryIterator` |
| -16.7% |  -0.53ms |         0.3% |   3.2ms → 2.6ms |            10 |           0.3ms | `proc_open`            | `<unknown>`                  |
| -13.2% |  -0.45ms |         0.3% |   3.4ms → 2.9ms |     837 → 844 |   4.0µs → 3.5µs | `hasChildren`          | `RecursiveDirectoryIterator` |
| -13.3% |  -0.43ms |         0.3% |   3.2ms → 2.8ms |       47 → 46 |           0.1ms | `stream_select`        | `<unknown>`                  |
| -13.0% |  -0.33ms |  0.3% → 0.2% |   2.6ms → 2.2ms |     675 → 681 |   3.8µs → 3.3µs | `realpath`             | `<unknown>`                  |
| -32.7% |  -0.14ms |        <0.1% |   0.4ms → 0.3ms |            13 | 33.2µs → 22.3µs | `file_get_contents`    | `<unknown>`                  |
|  -8.5% |  -0.12ms |         0.1% |   1.4ms → 1.3ms | 3,834 → 3,867 |   0.4µs → 0.3µs | `valid`                | `IteratorIterator`           |
|  -6.9% |  -0.08ms |         0.1% |   1.1ms → 1.0ms |             1 |   1.1ms → 1.0ms | `openssl_x509_parse`   | `<unknown>`                  |
|  -8.4% |  -0.07ms |         0.1% |   0.8ms → 0.7ms | 2,118 → 2,136 |   0.4µs → 0.3µs | `count`                | `<unknown>`                  |
|  -6.8% |  -0.06ms |         0.1% |           0.9ms |     837 → 844 |   1.1µs → 1.0µs | `next`                 | `DirectoryIterator`          |
| -13.0% |  -0.06ms |        <0.1% |           0.4ms | 1,331 → 1,343 |           0.3µs | `rtrim`                | `<unknown>`                  |
| -62.2% |  -0.05ms |        <0.1% |  0.1ms → 31.0µs |             7 |  11.7µs → 4.4µs | `is_readable`          | `<unknown>`                  |
|  -5.3% | -42.00µs |         0.1% |   0.8ms → 0.7ms | 1,242 → 1,254 |           0.6µs | `var_export`           | `<unknown>`                  |
| -13.1% | -41.00µs |        <0.1% |           0.3ms |     645 → 651 |   0.5µs → 0.4µs | `strtolower`           | `<unknown>`                  |
|  -1.5% | -37.00µs |         0.2% |           2.5ms |            18 |           0.1ms | `stream_get_contents`  | `<unknown>`                  |
|  -6.9% | -36.00µs | 0.1% → <0.1% |           0.5ms | 1,436 → 1,448 |   0.4µs → 0.3µs | `is_int`               | `<unknown>`                  |
|  -1.2% | -36.00µs |         0.3% |           2.9ms | 7,577 → 7,655 |           0.4µs | `strtr`                | `<unknown>`                  |

##### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |      % |              Time |     Calls | Caller        | Location                                   |
| -----: | -------: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
|  +4.5% | +34.28ms | 100.0% | 763.2ms → 797.5ms | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `doRun` (`Composer\Console\Application`)

| Change |    Delta |      % |          Time | Calls | Caller | Location                                |
| -----: | -------: | -----: | ------------: | ----: | ------ | --------------------------------------- |
|  +2.8% | +27.95ms | 100.0% | 1.01s → 1.04s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |    Delta |      % |          Time | Calls | Caller   | Location    |
| -----: | -------: | -----: | ------------: | ----: | -------- | ----------- |
|  +2.7% | +27.72ms | 100.0% | 1.01s → 1.04s |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |          Time | Calls | Caller | Location                       |
| -----: | -------: | -----: | ------------: | ----: | ------ | ------------------------------ |
|  +2.7% | +27.72ms | 100.0% | 1.01s → 1.04s |     1 | `run`  | `Composer\Console\Application` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |     % |              Time |             Calls | Caller        | Location                                    |
| -----: | -------: | ----: | ----------------: | ----------------: | ------------- | ------------------------------------------- |
|  +4.5% | +26.51ms | 99.9% | 589.7ms → 616.3ms | 107,437 → 109,466 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  -8.3% | -41.00µs |  0.1% |             0.5ms |                30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |    Delta |      % |              Time |     Calls | Caller      | Location                                       |
| -----: | -------: | -----: | ----------------: | --------: | ----------- | ---------------------------------------------- |
|  +3.2% | +26.43ms | 100.0% | 827.2ms → 853.6ms | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |            Time | Calls | Caller  | Location                       |
| -----: | -------: | -----: | --------------: | ----: | ------- | ------------------------------ |
|  +2.6% | +26.12ms | 100.0% | 993.3ms → 1.02s |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |            Time | Calls | Caller  | Location                                |
| -----: | -------: | -----: | --------------: | ----: | ------- | --------------------------------------- |
|  +2.6% | +26.00ms | 100.0% | 992.9ms → 1.02s |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |    Delta |      % |            Time | Calls | Caller         | Location                                |
| -----: | -------: | -----: | --------------: | ----: | -------------- | --------------------------------------- |
|  +2.6% | +25.97ms | 100.0% | 992.9ms → 1.02s |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |    Delta |      % |              Time | Calls | Caller    | Location                               |
| -----: | -------: | -----: | ----------------: | ----: | --------- | -------------------------------------- |
|  +2.7% | +25.84ms | 100.0% | 955.7ms → 981.6ms |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |    Delta |      % |              Time | Calls | Caller | Location                                    |
| -----: | -------: | -----: | ----------------: | ----: | ------ | ------------------------------------------- |
|  +2.7% | +25.79ms | 100.0% | 956.1ms → 981.9ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |    Delta |      % |              Time | Calls | Caller | Location                              |
| -----: | -------: | -----: | ----------------: | ----: | ------ | ------------------------------------- |
|  +2.9% | +25.30ms | 100.0% | 886.0ms → 911.3ms |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |           % |              Time |             Calls | Caller            | Location                                       |
| -----: | -------: | ----------: | ----------------: | ----------------: | ----------------- | ---------------------------------------------- |
|  +4.4% | +22.42ms |       97.1% | 513.3ms → 535.8ms | 107,467 → 109,496 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.7% |  +0.20ms | 2.3% → 2.2% |   12.0ms → 12.2ms |     2,485 → 2,509 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  +0.6% | +22.00µs | 0.7% → 0.6% |             3.6ms |         654 → 660 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  -7.1% |  -2.00µs |       <0.1% |   28.0µs → 26.0µs |                 1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |      % |              Time |             Calls | Caller                | Location             |
| -----: | -------: | -----: | ----------------: | ----------------: | --------------------- | -------------------- |
|  +4.2% | +18.91ms | 100.0% | 449.5ms → 468.4ms | 110,607 → 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |    Delta |             % |              Time |             Calls | Caller              | Location             |
| -----: | -------: | ------------: | ----------------: | ----------------: | ------------------- | -------------------- |
|  +4.3% | +12.28ms | 96.3% → 96.4% | 288.1ms → 300.4ms | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  +2.1% |  +0.24ms |   3.7% → 3.6% |   11.1ms → 11.3ms |     4,135 → 4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |   Delta |      % |              Time |             Calls | Caller  | Location             |
| -----: | ------: | -----: | ----------------: | ----------------: | ------- | -------------------- |
|  +3.6% | +4.64ms | 100.0% | 129.1ms → 133.8ms | 114,742 → 116,846 | `match` | `Composer\Pcre\Preg` |

###### `checkOffsetCapture` (`Composer\Pcre\Preg`)

| Change |    Delta |     % |            Time |             Calls | Caller     | Location             |
| -----: | -------: | ----: | --------------: | ----------------: | ---------- | -------------------- |
|  +6.0% |  +2.33ms | 98.8% | 39.0ms → 41.3ms | 114,742 → 116,846 | `match`    | `Composer\Pcre\Preg` |
|  +2.3% | +11.00µs |  1.2% |           0.5ms |     1,308 → 1,320 | `matchAll` | `Composer\Pcre\Preg` |

###### `enforceNonNullMatches` (`Composer\Pcre\Preg`)

| Change |   Delta |      % |            Time |             Calls | Caller              | Location             |
| -----: | ------: | -----: | --------------: | ----------------: | ------------------- | -------------------- |
|  +5.1% | +1.94ms | 100.0% | 38.2ms → 40.1ms | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `find` (`Symfony\Component\Console\Application`)

| Change |   Delta |             % |            Time | Calls | Caller  | Location                                |
| -----: | ------: | ------------: | --------------: | ----: | ------- | --------------------------------------- |
| +11.0% | +1.63ms | 99.4% → 99.0% | 14.8ms → 16.5ms |     2 | `doRun` | `Composer\Console\Application`          |
| +71.0% | +0.07ms |   0.6% → 1.0% |   0.1ms → 0.2ms |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `strlen` (`<unknown>`)

| Change |    Delta |             % |            Time |           Calls | Caller                 | Location                                    |
| -----: | -------: | ------------: | --------------: | --------------: | ---------------------- | ------------------------------------------- |
|  +3.8% |  +1.14ms | 97.0% → 97.1% | 30.0ms → 31.1ms | 90,259 → 91,802 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
| -14.8% | -38.00µs |   0.8% → 0.7% |   0.3ms → 0.2ms |       654 → 660 | `__construct`          | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +4.2% | +26.00µs |          2.0% |           0.6ms |   1,851 → 1,869 | `findShortestPath`     | `Composer\Util\Filesystem`                  |
| -44.4% |  -4.00µs |         <0.1% |   9.0µs → 5.0µs |              19 | `findShortestPathCode` | `Composer\Util\Filesystem`                  |
|  +8.6% |  +3.00µs |          0.1% | 35.0µs → 38.0µs |              97 | `array_filter`         | `<unknown>`                                 |

###### `substr` (`<unknown>`)

| Change |    Delta |             % |          Time |           Calls | Caller             | Location                                       |
| -----: | -------: | ------------: | ------------: | --------------: | ------------------ | ---------------------------------------------- |
|  +5.0% |  +0.44ms | 81.4% → 80.9% | 8.9ms → 9.4ms | 25,610 → 26,003 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +9.8% |  +0.07ms |   6.0% → 6.3% |         0.7ms |   1,868 → 1,886 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  +8.3% | +34.00µs |          3.8% |         0.4ms |   1,234 → 1,246 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| +14.6% | +29.00µs |   1.8% → 2.0% |         0.2ms |       617 → 623 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
|  +9.5% | +23.00µs |   2.2% → 2.3% | 0.2ms → 0.3ms |       654 → 660 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_match` (`<unknown>`)

|  Change |    Delta |             % |            Time |             Calls | Caller           | Location                                                       |
| ------: | -------: | ------------: | --------------: | ----------------: | ---------------- | -------------------------------------------------------------- |
|   +1.6% |  +0.77ms | 97.0% → 97.4% | 48.4ms → 49.2ms | 114,742 → 116,846 | `pregMatch`      | `Composer\Pcre\Preg`                                           |
|  -19.1% |  -0.21ms |   2.2% → 1.8% |   1.1ms → 0.9ms |     1,342 → 1,354 | `isAccepted`     | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  -29.4% | -45.00µs |   0.3% → 0.2% |   0.2ms → 0.1ms |                48 | `validateName`   | `Symfony\Component\Console\Command\Command`                    |
| +126.9% | +33.00µs |          0.1% |  26.0µs → 0.1ms |                 1 | `check`          | `JsonSchema\Constraints\StringConstraint`                      |
|  +27.6% |  +8.00µs |          0.1% | 29.0µs → 37.0µs |                 2 | `parseStability` | `Composer\Semver\VersionParser`                                |

###### `current` (`IteratorIterator`)

| Change |    Delta |             % |          Time |         Calls | Caller   | Location                                                   |
| -----: | -------: | ------------: | ------------: | ------------: | -------- | ---------------------------------------------------------- |
| +34.1% |  +0.09ms | 16.1% → 19.0% |         0.3ms |     837 → 844 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |
| +11.1% |  +0.08ms | 43.4% → 42.3% | 0.7ms → 0.8ms | 2,167 → 2,186 | `next`   | `FilterIterator`                                           |
| +35.4% |  +0.07ms | 12.9% → 15.3% | 0.2ms → 0.3ms |     688 → 694 | `accept` | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |
|  -5.9% | -14.00µs | 14.8% → 12.2% |         0.2ms |     654 → 660 | `accept` | `Symfony\Component\Finder\Iterator\PathFilterIterator`     |
| -50.0% |  -1.00µs |          0.1% | 2.0µs → 1.0µs |            12 | `rewind` | `FilterIterator`                                           |

###### `preg_match_all` (`<unknown>`)

| Change |   Delta |     % |            Time |         Calls | Caller                  | Location                                              |
| -----: | ------: | ----: | --------------: | ------------: | ----------------------- | ----------------------------------------------------- |
|  +1.8% | +0.19ms | 99.1% | 10.5ms → 10.6ms | 1,308 → 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
| -32.0% | -8.00µs |  0.2% | 25.0µs → 17.0µs |             6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  +8.3% | +6.00µs |  0.7% |           0.1ms |             5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `dirname` (`<unknown>`)

| Change |   Delta |             % |          Time |         Calls | Caller             | Location                              |
| -----: | ------: | ------------: | ------------: | ------------: | ------------------ | ------------------------------------- |
|  +5.8% | +0.10ms | 99.0% → 99.3% | 1.6ms → 1.7ms | 4,709 → 4,763 | `findShortestPath` | `Composer\Util\Filesystem`            |
| -42.9% | -3.00µs |   0.4% → 0.2% | 7.0µs → 4.0µs |             6 | `getStaticFile`    | `Composer\Autoload\AutoloadGenerator` |

###### `getFilename` (`DirectoryIterator`)

| Change |    Delta |             % |          Time |     Calls | Caller    | Location                                                           |
| -----: | -------: | ------------: | ------------: | --------: | --------- | ------------------------------------------------------------------ |
| +15.2% | +44.00µs | 47.1% → 48.2% |         0.3ms | 837 → 844 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| +10.1% | +33.00µs | 52.9% → 51.8% | 0.3ms → 0.4ms | 837 → 844 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `is_object` (`<unknown>`)

| Change |    Delta |             % |            Time |         Calls | Caller               | Location                                           |
| -----: | -------: | ------------: | --------------: | ------------: | -------------------- | -------------------------------------------------- |
| +21.4% |  +0.07ms | 74.2% → 76.7% |   0.3ms → 0.4ms | 1,056 → 1,061 | `expandRefs`         | `JsonSchema\SchemaStorage`                         |
| +91.7% | +11.00µs |   2.8% → 4.5% | 12.0µs → 23.0µs |            47 | `isObject`           | `JsonSchema\Constraints\TypeCheck\StrictTypeCheck` |
| +50.0% |  +7.00µs |   3.2% → 4.1% | 14.0µs → 21.0µs |            44 | `validateProperties` | `JsonSchema\Constraints\ObjectConstraint`          |
| -30.8% |  -4.00µs |   3.0% → 1.8% |  13.0µs → 9.0µs |            45 | `isObject`           | `JsonSchema\Constraints\TypeCheck\LooseTypeCheck`  |
| -26.7% |  -4.00µs |   3.5% → 2.2% | 15.0µs → 11.0µs |            53 | `resolveRefSchema`   | `JsonSchema\SchemaStorage`                         |

###### `strpos` (`<unknown>`)

| Change |    Delta |             % |          Time |         Calls | Caller             | Location                                       |
| -----: | -------: | ------------: | ------------: | ------------: | ------------------ | ---------------------------------------------- |
| +11.1% |  +0.06ms |   8.2% → 9.0% | 0.5ms → 0.6ms | 1,308 → 1,320 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  -2.8% | -48.00µs | 28.0% → 26.9% |         1.7ms | 4,709 → 4,763 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| +10.6% | +48.00µs |   7.4% → 8.1% |         0.5ms | 1,236 → 1,248 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator`          |
|  +1.1% | +20.00µs | 29.6% → 29.5% |         1.8ms | 4,970 → 5,018 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  +2.8% | +15.00µs |   8.8% → 9.0% | 0.5ms → 0.6ms | 1,308 → 1,320 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `property_exists` (`<unknown>`)

| Change |    Delta |             % |            Time |     Calls | Caller             | Location                                  |
| -----: | -------: | ------------: | --------------: | --------: | ------------------ | ----------------------------------------- |
| +24.6% |  +0.06ms | 76.6% → 76.9% |   0.2ms → 0.3ms | 702 → 704 | `expandRefs`       | `JsonSchema\SchemaStorage`                |
| +57.1% | +12.00µs |   6.9% → 8.8% | 21.0µs → 33.0µs |        53 | `resolveRefSchema` | `JsonSchema\SchemaStorage`                |
| +14.3% |  +6.00µs | 13.9% → 12.8% | 42.0µs → 48.0µs |       100 | `getProperty`      | `JsonSchema\Constraints\ObjectConstraint` |
| -40.0% |  -2.00µs |   1.7% → 0.8% |   5.0µs → 3.0µs |         8 | `resolveRef`       | `JsonSchema\SchemaStorage`                |

###### `str_replace` (`<unknown>`)

| Change |   Delta |             % |          Time |     Calls | Caller           | Location                                   |
| -----: | ------: | ------------: | ------------: | --------: | ---------------- | ------------------------------------------ |
| +17.2% | +0.07ms | 97.3% → 97.9% | 0.4ms → 0.5ms | 613 → 619 | `findClasses`    | `Composer\ClassMapGenerator\PhpFileParser` |
| -66.7% | -2.00µs |   0.7% → 0.2% | 3.0µs → 1.0µs |         6 | `escapeArgument` | `Symfony\Component\Process\Process`        |
| +12.5% | +1.00µs |   1.8% → 1.7% | 8.0µs → 9.0µs |         1 | `check`          | `JsonSchema\Constraints\StringConstraint`  |

###### `key` (`IteratorIterator`)

| Change |   Delta |             % |          Time |         Calls | Caller   | Location         |
| -----: | ------: | ------------: | ------------: | ------------: | -------- | ---------------- |
|  +9.3% | +0.07ms | 99.2% → 99.1% | 0.7ms → 0.8ms | 2,167 → 2,186 | `next`   | `FilterIterator` |
| +16.7% | +1.00µs |   0.8% → 0.9% | 6.0µs → 7.0µs |            12 | `rewind` | `FilterIterator` |

###### `preg_replace` (`<unknown>`)

|  Change |    Delta |             % |            Time | Calls | Caller           | Location                        |
| ------: | -------: | ------------: | --------------: | ----: | ---------------- | ------------------------------- |
|  +63.2% | +24.00µs | 13.7% → 18.5% |  38.0µs → 0.1ms |    36 | `normalizePath`  | `JsonSchema\Uri\UriResolver`    |
| +166.7% | +15.00µs |   3.2% → 7.1% |  9.0µs → 24.0µs |     2 | `parseStability` | `Composer\Semver\VersionParser` |
|   +7.3% | +11.00µs | 54.5% → 48.2% |           0.2ms |     4 | `replace`        | `Composer\Pcre\Preg`            |
|  +13.6% |  +8.00µs | 21.3% → 19.9% |           0.1ms |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`    |
|   +5.0% |  +1.00µs |   7.2% → 6.3% | 20.0µs → 21.0µs |     2 | `translate`      | `JsonSchema\Uri\UriRetriever`   |

###### `in_array` (`<unknown>`)

| Change |    Delta |             % |            Time |     Calls | Caller                  | Location                                       |
| -----: | -------: | ------------: | --------------: | --------: | ----------------------- | ---------------------------------------------- |
| +11.7% | +37.00µs |         70.3% |   0.3ms → 0.4ms | 657 → 663 | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +43.5% | +10.00µs |   5.1% → 6.6% | 23.0µs → 33.0µs |        66 | `hasParameterOption`    | `Symfony\Component\Console\Input\ArrayInput`   |
| -57.1% |  -8.00µs |   3.1% → 1.2% |  14.0µs → 6.0µs |        44 | `validateProperties`    | `JsonSchema\Constraints\ObjectConstraint`      |
|  +9.5% |  +6.00µs | 14.1% → 13.8% |           0.1ms |       192 | `start`                 | `Symfony\Component\Process\Process`            |
| +55.6% |  +5.00µs |   2.0% → 2.8% |  9.0µs → 14.0µs |        27 | `Seld\Signal\{closure}` | `Seld\Signal\SignalHandler`                    |

###### `is_scalar` (`<unknown>`)

|  Change |   Delta |             % |          Time |         Calls | Caller            | Location                              |
| ------: | ------: | ------------: | ------------: | ------------: | ----------------- | ------------------------------------- |
|   +4.8% | +0.05ms | 99.7% → 99.6% |         1.1ms | 3,191 → 3,221 | `replaceCallback` | `Composer\Pcre\Preg`                  |
| +300.0% | +3.00µs |   0.1% → 0.4% | 1.0µs → 4.0µs |             4 | `replace`         | `Composer\Pcre\Preg`                  |
| removed | -1.00µs |   0.1% → 0.0% |   1.0µs → 0ms |             1 | `createObject`    | `Composer\Package\Loader\ArrayLoader` |
| removed | -1.00µs |   0.1% → 0.0% |   1.0µs → 0ms |             1 | `getBranchAlias`  | `Composer\Package\Loader\ArrayLoader` |

###### `implode` (`<unknown>`)

|  Change |    Delta |             % |            Time |         Calls | Caller                    | Location                                       |
| ------: | -------: | ------------: | --------------: | ------------: | ------------------------- | ---------------------------------------------- |
|   +3.9% | +35.00µs | 71.9% → 71.7% |           0.9ms | 2,485 → 2,509 | `normalizePath`           | `Composer\Util\Filesystem`                     |
|  +60.0% | +18.00µs |   2.4% → 3.7% | 30.0µs → 48.0µs |            89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |
|  +37.5% |  +3.00µs |   0.6% → 0.8% |  8.0µs → 11.0µs |            19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |
| removed |  -2.00µs |   0.2% → 0.0% |     2.0µs → 0ms |             2 | `dump`                    | `Composer\Autoload\AutoloadGenerator`          |
|   +0.3% |  +1.00µs | 23.8% → 22.9% |           0.3ms |     654 → 660 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `key` (`FilesystemIterator`)

| Change |    Delta |             % |  Time |     Calls | Caller   | Location         |
| -----: | -------: | ------------: | ----: | --------: | -------- | ---------------- |
| +15.2% | +46.00µs | 82.1% → 86.4% | 0.3ms | 685 → 691 | `next`   | `FilterIterator` |
| -16.7% | -11.00µs | 17.9% → 13.6% | 0.1ms | 152 → 153 | `rewind` | `FilterIterator` |

###### `curl_multi_init` (`<unknown>`)

| Change |    Delta |      % |           Time | Calls | Caller        | Location                            |
| -----: | -------: | -----: | -------------: | ----: | ------------- | ----------------------------------- |
| +82.5% | +33.00µs | 100.0% | 40.0µs → 0.1ms |     1 | `__construct` | `Composer\Util\Http\CurlDownloader` |

###### `valid` (`DirectoryIterator`)

| Change |    Delta |             % |  Time |     Calls | Caller   | Location         |
| -----: | -------: | ------------: | ----: | --------: | -------- | ---------------- |
|  +8.2% | +24.00µs | 83.6% → 82.7% | 0.3ms | 837 → 844 | `next`   | `FilterIterator` |
| +15.8% |  +9.00µs | 16.4% → 17.3% | 0.1ms | 152 → 153 | `rewind` | `FilterIterator` |

###### `explode` (`<unknown>`)

|  Change |    Delta |             % |            Time |         Calls | Caller                | Location                                          |
| ------: | -------: | ------------: | --------------: | ------------: | --------------------- | ------------------------------------------------- |
|  +17.5% | +14.00µs |   5.3% → 6.1% |           0.1ms |           194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|   +1.4% | +14.00µs | 68.6% → 68.1% |           1.0ms | 2,485 → 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
|  +43.8% |  +7.00µs |   1.1% → 1.5% | 16.0µs → 23.0µs |            25 | `__construct`         | `JsonSchema\Entity\JsonPointer`                   |
|  -14.3% |  -1.00µs |   0.5% → 0.4% |   7.0µs → 6.0µs |            23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |
| removed |  -1.00µs |   0.1% → 0.0% |     1.0µs → 0ms |             1 | `getExtraTypes`       | `Composer\ClassMapGenerator\PhpFileParser`        |

###### `php_strip_whitespace` (`<unknown>`)

| Change |   Delta |      % |            Time |     Calls | Caller        | Location                                   |
| -----: | ------: | -----: | --------------: | --------: | ------------- | ------------------------------------------ |
| -22.1% | -8.73ms | 100.0% | 39.6ms → 30.9ms | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `next` (`FilterIterator`)

| Change |   Delta |             % |            Time |         Calls | Caller      | Location                                       |
| -----: | ------: | ------------: | --------------: | ------------: | ----------- | ---------------------------------------------- |
|  -5.8% | -1.77ms | 86.6% → 85.2% | 30.3ms → 28.6ms | 2,179 → 2,198 | `next`      | `FilterIterator`                               |
|  -4.4% | -1.54ms |        100.0% | 35.0ms → 33.5ms |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `getChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |   Delta |             % |          Time |     Calls | Caller   | Location         |
| -----: | ------: | ------------: | ------------: | --------: | -------- | ---------------- |
| -24.9% | -0.85ms | 98.5% → 97.8% | 3.4ms → 2.6ms | 146 → 147 | `next`   | `FilterIterator` |
| +13.5% | +7.00µs |   1.5% → 2.2% |         0.1ms |         3 | `rewind` | `FilterIterator` |

###### `getChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |   Delta |      % |          Time |     Calls | Caller        | Location                                                           |
| -----: | ------: | -----: | ------------: | --------: | ------------- | ------------------------------------------------------------------ |
| -26.4% | -0.76ms | 100.0% | 2.9ms → 2.1ms | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |   Delta |      % |          Time |     Calls | Caller        | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| -27.9% | -0.76ms | 100.0% | 2.7ms → 1.9ms | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `guessFossilVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |   Delta |      % |          Time | Calls | Caller         | Location                                  |
| -----: | ------: | -----: | ------------: | ----: | -------------- | ----------------------------------------- |
| -30.6% | -0.75ms | 100.0% | 2.4ms → 1.7ms |     1 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |

###### `__construct` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |    Delta |             % |          Time |     Calls | Caller              | Location                          |
| -----: | -------: | ------------: | ------------: | --------: | ------------------- | --------------------------------- |
| -29.1% |  -0.73ms | 97.1% → 95.4% | 2.5ms → 1.8ms | 149 → 150 | `getChildren`       | `RecursiveDirectoryIterator`      |
| +14.5% | +11.00µs |   2.9% → 4.6% |         0.1ms |         3 | `searchInDirectory` | `Symfony\Component\Finder\Finder` |

###### `__construct` (`RecursiveDirectoryIterator`)

| Change |   Delta |      % |          Time |     Calls | Caller        | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| -29.6% | -0.71ms | 100.0% | 2.4ms → 1.7ms | 152 → 153 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `run` (`Symfony\Component\Process\Process`)

| Change |   Delta |      % |          Time | Calls | Caller       | Location                        |
| -----: | ------: | -----: | ------------: | ----: | ------------ | ------------------------------- |
|  -7.5% | -0.64ms | 100.0% | 8.5ms → 7.9ms |     8 | `runProcess` | `Composer\Util\ProcessExecutor` |

###### `runProcess` (`Composer\Util\ProcessExecutor`)

| Change |   Delta |      % |          Time | Calls | Caller      | Location                        |
| -----: | ------: | -----: | ------------: | ----: | ----------- | ------------------------------- |
|  -6.2% | -0.60ms | 100.0% | 9.6ms → 9.0ms |     8 | `doExecute` | `Composer\Util\ProcessExecutor` |

###### `doExecute` (`Composer\Util\ProcessExecutor`)

| Change |   Delta |      % |          Time | Calls | Caller    | Location                        |
| -----: | ------: | -----: | ------------: | ----: | --------- | ------------------------------- |
|  -5.8% | -0.57ms | 100.0% | 9.8ms → 9.2ms |     8 | `execute` | `Composer\Util\ProcessExecutor` |

###### `execute` (`Composer\Util\ProcessExecutor`)

| Change |   Delta |             % |          Time | Calls | Caller               | Location                                  |
| -----: | ------: | ------------: | ------------: | ----: | -------------------- | ----------------------------------------- |
| -30.7% | -0.75ms | 24.8% → 18.2% | 2.4ms → 1.7ms |     2 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser` |
| +33.7% | +0.33ms |  9.9% → 14.0% | 1.0ms → 1.3ms |     1 | `versionFromGitTags` | `Composer\Package\Version\VersionGuesser` |
|  -6.9% | -0.24ms | 35.8% → 35.4% | 3.5ms → 3.3ms |     2 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser` |
|  +7.3% | +0.08ms | 11.6% → 13.3% | 1.1ms → 1.2ms |     1 | `guessHgVersion`     | `Composer\Package\Version\VersionGuesser` |
|  +5.9% | +0.05ms |  9.0% → 10.1% |         0.9ms |     1 | `getVersion`         | `Composer\Util\Git`                       |

###### `hasChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |   Delta |             % |            Time |     Calls | Caller   | Location         |
| -----: | ------: | ------------: | --------------: | --------: | -------- | ---------------- |
| -11.3% | -0.55ms | 99.4% → 99.1% |   4.9ms → 4.4ms | 831 → 838 | `next`   | `FilterIterator` |
| +21.9% | +7.00µs |   0.6% → 0.9% | 32.0µs → 39.0µs |         6 | `rewind` | `FilterIterator` |

###### `proc_open` (`<unknown>`)

| Change |   Delta |             % |          Time | Calls | Caller            | Location                             |
| -----: | ------: | ------------: | ------------: | ----: | ----------------- | ------------------------------------ |
| -14.7% | -0.36ms | 76.5% → 78.3% | 2.4ms → 2.1ms |     8 | `start`           | `Symfony\Component\Process\Process`  |
| -23.1% | -0.17ms | 23.5% → 21.7% | 0.7ms → 0.6ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |   Delta |      % |            Time | Calls | Caller | Location                                    |
| -----: | ------: | -----: | --------------: | ----: | ------ | ------------------------------------------- |
|  -5.0% | -0.53ms | 100.0% | 10.6ms → 10.1ms |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `hasChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |   Delta |      % |          Time |     Calls | Caller        | Location                                                           |
| -----: | ------: | -----: | ------------: | --------: | ------------- | ------------------------------------------------------------------ |
| -11.5% | -0.49ms | 100.0% | 4.2ms → 3.7ms | 837 → 844 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `hasChildren` (`RecursiveDirectoryIterator`)

| Change |   Delta |      % |          Time |     Calls | Caller        | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| -13.2% | -0.45ms | 100.0% | 3.4ms → 2.9ms | 837 → 844 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `stream_select` (`<unknown>`)

| Change |   Delta |             % |            Time |   Calls | Caller         | Location                                        |
| -----: | ------: | ------------: | --------------: | ------: | -------------- | ----------------------------------------------- |
| -13.4% | -0.43ms | 98.7% → 98.5% |   3.2ms → 2.8ms | 39 → 38 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes`     |
|  -4.7% | -2.00µs |   1.3% → 1.5% | 43.0µs → 41.0µs |       8 | `write`        | `Symfony\Component\Process\Pipes\AbstractPipes` |

###### `wait` (`Symfony\Component\Process\Process`)

| Change |   Delta |      % |          Time | Calls | Caller | Location                            |
| -----: | ------: | -----: | ------------: | ----: | ------ | ----------------------------------- |
| -10.5% | -0.43ms | 100.0% | 4.1ms → 3.7ms |     8 | `run`  | `Symfony\Component\Process\Process` |

###### `createDownloadManager` (`Composer\Factory`)

| Change |   Delta |      % |          Time | Calls | Caller           | Location           |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ------------------ |
| -15.2% | -0.43ms | 100.0% | 2.8ms → 2.4ms |     1 | `createComposer` | `Composer\Factory` |

###### `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`)

| Change |   Delta |      % |          Time | Calls | Caller      | Location                            |
| -----: | ------: | -----: | ------------: | ----: | ----------- | ----------------------------------- |
|  -9.8% | -0.38ms | 100.0% | 3.9ms → 3.5ms |    48 | `readPipes` | `Symfony\Component\Process\Process` |

###### `readPipes` (`Symfony\Component\Process\Process`)

| Change |    Delta |             % |          Time | Calls | Caller         | Location                            |
| -----: | -------: | ------------: | ------------: | ----: | -------------- | ----------------------------------- |
| -12.1% |  -0.43ms | 85.4% → 82.7% | 3.5ms → 3.1ms |    16 | `wait`         | `Symfony\Component\Process\Process` |
|  +7.3% | +44.00µs | 14.6% → 17.3% |         0.6ms |    32 | `updateStatus` | `Symfony\Component\Process\Process` |

###### `start` (`Symfony\Component\Process\Process`)

| Change |   Delta |      % |          Time | Calls | Caller | Location                            |
| -----: | ------: | -----: | ------------: | ----: | ------ | ----------------------------------- |
|  -8.4% | -0.34ms | 100.0% | 4.1ms → 3.8ms |     8 | `run`  | `Symfony\Component\Process\Process` |

###### `{closure}` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller      | Location                                       |
| -----: | ------: | -----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| -24.9% | -0.33ms | 100.0% | 1.3ms → 1.0ms |    10 | `getLoader` | `ComposerAutoloaderInitComposerPhar1724333316` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change |   Delta |      % |            Time | Calls | Caller           | Location           |
| -----: | ------: | -----: | --------------: | ----: | ---------------- | ------------------ |
|  -1.7% | -0.25ms | 100.0% | 14.7ms → 14.5ms |     1 | `createComposer` | `Composer\Factory` |

###### `readFromProcess` (`Symfony\Component\Console\Terminal`)

| Change |   Delta |      % |          Time | Calls | Caller           | Location                             |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ------------------------------------ |
|  -6.3% | -0.21ms | 100.0% | 3.4ms → 3.2ms |     2 | `getSttyColumns` | `Symfony\Component\Console\Terminal` |

###### `createRepository` (`Composer\Repository\RepositoryManager`)

| Change |   Delta |      % |          Time | Calls | Caller        | Location                                |
| -----: | ------: | -----: | ------------: | ----: | ------------- | --------------------------------------- |
|  -9.8% | -0.21ms | 100.0% | 2.1ms → 1.9ms |     1 | `createRepos` | `Composer\Repository\RepositoryFactory` |

###### `realpath` (`<unknown>`)

| Change |    Delta |             % |           Time |     Calls | Caller           | Location                                                  |
| -----: | -------: | ------------: | -------------: | --------: | ---------------- | --------------------------------------------------------- |
| -12.6% |  -0.32ms | 98.5% → 99.0% |  2.5ms → 2.2ms | 657 → 663 | `scanPaths`      | `Composer\ClassMapGenerator\ClassMapGenerator`            |
| -91.7% | -11.00µs |  0.5% → <0.1% | 12.0µs → 1.0µs |         1 | `configure`      | `Symfony\Component\Console\Command\DumpCompletionCommand` |
| -37.5% |  -3.00µs |   0.3% → 0.2% |  8.0µs → 5.0µs |         6 | `dump`           | `Composer\Autoload\AutoloadGenerator`                     |
| -33.3% |  -2.00µs |          0.2% |  6.0µs → 4.0µs |         4 | `getStaticFile`  | `Composer\Autoload\AutoloadGenerator`                     |
| -16.7% |  -1.00µs |          0.2% |  6.0µs → 5.0µs |         5 | `createComposer` | `Composer\Factory`                                        |

###### `file_get_contents` (`<unknown>`)

|  Change |    Delta |             % |            Time | Calls | Caller                       | Location                                    |
| ------: | -------: | ------------: | --------------: | ----: | ---------------------------- | ------------------------------------------- |
|  -51.4% |  -0.11ms | 48.7% → 35.2% |   0.2ms → 0.1ms |     1 | `validateCaFile`             | `Composer\CaBundle\CaBundle`                |
|  -30.8% | -32.00µs | 24.1% → 24.8% |           0.1ms |     6 | `call`                       | `Composer\Util\Silencer`                    |
|  -75.6% | -31.00µs |   9.5% → 3.4% | 41.0µs → 10.0µs |     1 | `read`                       | `Composer\Json\JsonFile`                    |
| +107.1% | +15.00µs |  3.2% → 10.0% | 14.0µs → 29.0µs |     1 | `Composer\Console\{closure}` | `Composer\Console\Application`              |
|  +32.4% | +11.00µs |  7.9% → 15.5% | 34.0µs → 45.0µs |     1 | `retrieve`                   | `JsonSchema\Uri\Retrievers\FileGetContents` |

###### `valid` (`IteratorIterator`)

| Change |   Delta |             % |          Time |         Calls | Caller      | Location                                       |
| -----: | ------: | ------------: | ------------: | ------------: | ----------- | ---------------------------------------------- |
|  -9.7% | -0.11ms | 83.5% → 82.4% | 1.1ms → 1.0ms | 3,159 → 3,186 | `next`      | `FilterIterator`                               |
|  -1.4% | -3.00µs | 16.1% → 17.3% |         0.2ms |     657 → 663 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| -33.3% | -2.00µs |   0.4% → 0.3% | 6.0µs → 4.0µs |            18 | `rewind`    | `FilterIterator`                               |

###### `openssl_x509_parse` (`<unknown>`)

| Change |   Delta |      % |          Time | Calls | Caller           | Location                     |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ---------------------------- |
|  -6.9% | -0.08ms | 100.0% | 1.1ms → 1.0ms |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle` |

###### `count` (`<unknown>`)

|  Change |    Delta |             % |            Time |         Calls | Caller          | Location                                   |
| ------: | -------: | ------------: | --------------: | ------------: | --------------- | ------------------------------------------ |
|   -6.8% | -49.00µs | 91.5% → 93.1% |           0.7ms | 1,962 → 1,980 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser` |
|  -28.6% | -14.00µs |   6.2% → 4.8% | 49.0µs → 35.0µs |           120 | `parse`         | `JsonSchema\Uri\UriResolver`               |
| +300.0% |  +3.00µs |   0.1% → 0.6% |   1.0µs → 4.0µs |             9 | `getIterator`   | `Symfony\Component\Finder\Finder`          |
|  -75.0% |  -3.00µs |   0.5% → 0.1% |   4.0µs → 1.0µs |             7 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`      |
| removed |  -1.00µs |   0.1% → 0.0% |     1.0µs → 0ms |             1 | `count`         | `Composer\ClassMapGenerator\ClassMap`      |

###### `next` (`DirectoryIterator`)

| Change |   Delta |      % |  Time |     Calls | Caller | Location                                                       |
| -----: | ------: | -----: | ----: | --------: | ------ | -------------------------------------------------------------- |
|  -6.8% | -0.06ms | 100.0% | 0.9ms | 837 → 844 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `rtrim` (`<unknown>`)

| Change |   Delta |             % |            Time |         Calls | Caller                 | Location                                                           |
| -----: | ------: | ------------: | --------------: | ------------: | ---------------------- | ------------------------------------------------------------------ |
| -12.7% | -0.05ms | 91.7% → 92.0% |           0.4ms | 1,234 → 1,246 | `findShortestPath`     | `Composer\Util\Filesystem`                                         |
| -55.6% | -5.00µs |   2.0% → 1.0% |   9.0µs → 4.0µs |            27 | `__construct`          | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|    new | +2.00µs |   0.0% → 0.5% |     0ms → 2.0µs |             2 | `__construct`          | `Composer\Repository\ComposerRepository`                           |
| -50.0% | -2.00µs |   0.9% → 0.5% |   4.0µs → 2.0µs |             7 | `findShortestPathCode` | `Composer\Util\Filesystem`                                         |
| -16.7% | -2.00µs |   2.7% → 2.6% | 12.0µs → 10.0µs |            25 | `get`                  | `Composer\Config`                                                  |

###### `is_readable` (`<unknown>`)

| Change |   Delta |             % |           Time | Calls | Caller       | Location                   |
| -----: | ------: | ------------: | -------------: | ----: | ------------ | -------------------------- |
| -63.8% | -0.05ms | 97.6% → 93.5% | 0.1ms → 29.0µs |     6 | `isReadable` | `Composer\Util\Filesystem` |

###### `var_export` (`<unknown>`)

| Change |    Delta |             % |  Time |     Calls | Caller          | Location                              |
| -----: | -------: | ------------: | ----: | --------: | --------------- | ------------------------------------- |
|  -7.5% | -21.00µs | 35.5% → 34.7% | 0.3ms | 618 → 624 | `dump`          | `Composer\Autoload\AutoloadGenerator` |
|  -6.2% | -20.00µs | 41.0% → 40.6% | 0.3ms | 618 → 624 | `getPathCode`   | `Composer\Autoload\AutoloadGenerator` |
|  -0.5% |  -1.00µs | 23.2% → 24.4% | 0.2ms |         5 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `strtolower` (`<unknown>`)

|  Change |    Delta |             % |          Time |     Calls | Caller          | Location                                   |
| ------: | -------: | ------------: | ------------: | --------: | --------------- | ------------------------------------------ |
|  -14.6% | -44.00µs | 96.8% → 95.2% |         0.3ms | 620 → 626 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser` |
| +100.0% |  +4.00µs |   1.3% → 3.0% | 4.0µs → 8.0µs |        13 | `setDownloader` | `Composer\Downloader\DownloadManager`      |
| removed |  -1.00µs |   0.3% → 0.0% |   1.0µs → 0ms |         1 | `__construct`   | `Composer\Package\BasePackage`             |

###### `stream_get_contents` (`<unknown>`)

| Change |    Delta |             % |            Time | Calls | Caller            | Location                             |
| -----: | -------: | ------------: | --------------: | ----: | ----------------- | ------------------------------------ |
|  -1.7% | -42.00µs | 99.5% → 99.3% |           2.5ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |
| +30.0% |  +3.00µs |   0.4% → 0.5% | 10.0µs → 13.0µs |     8 | `getOutput`       | `Symfony\Component\Process\Process`  |
| +66.7% |  +2.00µs |   0.1% → 0.2% |   3.0µs → 5.0µs |     8 | `getErrorOutput`  | `Symfony\Component\Process\Process`  |

###### `is_int` (`<unknown>`)

|  Change |    Delta |             % |            Time |         Calls | Caller                  | Location                                          |
| ------: | -------: | ------------: | --------------: | ------------: | ----------------------- | ------------------------------------------------- |
|   -3.5% | -16.00µs | 88.5% → 91.8% |   0.5ms → 0.4ms | 1,308 → 1,320 | `matchAll`              | `Composer\Pcre\Preg`                              |
|  -24.1% |  -7.00µs |   5.6% → 4.5% | 29.0µs → 22.0µs |            66 | `hasParameterOption`    | `Symfony\Component\Console\Input\ArrayInput`      |
|  -38.5% |  -5.00µs |   2.5% → 1.6% |  13.0µs → 8.0µs |            27 | `Seld\Signal\{closure}` | `Seld\Signal\SignalHandler`                       |
| removed |  -4.00µs |   0.8% → 0.0% |     4.0µs → 0ms |             4 | `hasArgument`           | `Symfony\Component\Console\Input\InputDefinition` |
|  -75.0% |  -3.00µs |   0.8% → 0.2% |   4.0µs → 1.0µs |             5 | `__construct`           | `Symfony\Component\Console\Helper\HelperSet`      |

###### `strtr` (`<unknown>`)

| Change |    Delta |             % |          Time |         Calls | Caller                  | Location                                       |
| -----: | -------: | ------------: | ------------: | ------------: | ----------------------- | ---------------------------------------------- |
|  -3.8% | -46.00µs | 41.3% → 40.2% |         1.2ms | 3,475 → 3,517 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  +2.3% | +21.00µs | 30.7% → 31.8% |         0.9ms | 2,485 → 2,509 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  -4.0% | -11.00µs |   9.4% → 9.2% |         0.3ms |     654 → 660 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  -3.6% |  -9.00µs |   8.6% → 8.4% | 0.3ms → 0.2ms |     619 → 625 | `addClass`              | `Composer\ClassMapGenerator\ClassMap`          |
|  -5.1% |  -6.00µs |   4.0% → 3.9% |         0.1ms |           227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |

##### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |           % |              Time |             Calls | Callee       | Location                                    |
| -----: | -------: | ----------: | ----------------: | ----------------: | ------------ | ------------------------------------------- |
|  +4.5% | +26.51ms |       77.3% | 589.7ms → 616.3ms | 107,437 → 109,466 | `match`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +3.8% |  +1.14ms |        3.9% |   30.0ms → 31.1ms |   90,259 → 91,802 | `strlen`     | `<unknown>`                                 |
|  +5.0% |  +0.44ms |        1.2% |     8.9ms → 9.4ms |   25,610 → 26,003 | `substr`     | `<unknown>`                                 |
|  +2.5% |  +0.40ms | 2.2% → 2.1% |   16.4ms → 16.8ms |   23,541 → 23,586 | `skipString` | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +4.9% |  +0.11ms |        0.3% |     2.3ms → 2.4ms |         599 → 602 | `isMatch`    | `Composer\Pcre\Preg`                        |

###### `doRun` (`Composer\Console\Application`)

| Change |    Delta |             % |            Time | Calls | Callee      | Location                                |
| -----: | -------: | ------------: | --------------: | ----: | ----------- | --------------------------------------- |
|  +2.6% | +26.12ms | 98.2% → 98.1% | 993.3ms → 1.02s |     1 | `doRun`     | `Symfony\Component\Console\Application` |
| +11.0% |  +1.63ms |   1.5% → 1.6% | 14.8ms → 16.5ms |     2 | `find`      | `Symfony\Component\Console\Application` |
|  +3.7% |  +0.09ms |          0.2% |   2.4ms → 2.5ms |     9 | `loadClass` | `Composer\Autoload\ClassLoader`         |
| +20.3% | +43.00µs |         <0.1% |   0.2ms → 0.3ms |     2 | `call`      | `Composer\Util\Silencer`                |
|    new | +40.00µs |  0.0% → <0.1% |    0ms → 40.0µs | 0 → 1 | `isDocker`  | `Composer\Util\Platform`                |

###### `run` (`Composer\Console\Application`)

| Change |    Delta |      % |          Time | Calls | Callee | Location                                |
| -----: | -------: | -----: | ------------: | ----: | ------ | --------------------------------------- |
|  +2.7% | +27.72ms | 100.0% | 1.01s → 1.04s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |    Delta |             % |            Time | Calls | Callee        | Location                                |
| -----: | -------: | ------------: | --------------: | ----: | ------------- | --------------------------------------- |
|  +2.8% | +27.95ms | 99.6% → 99.7% |   1.01s → 1.04s |     1 | `doRun`       | `Composer\Console\Application`          |
|  -8.6% |  -0.13ms |   0.2% → 0.1% |   1.6ms → 1.4ms |     1 | `getWidth`    | `Symfony\Component\Console\Terminal`    |
|  -3.8% |  -0.07ms |          0.2% |   1.9ms → 1.8ms |     1 | `getHeight`   | `Symfony\Component\Console\Terminal`    |
| -22.2% | -30.00µs |         <0.1% |           0.1ms |     1 | `configureIO` | `Symfony\Component\Console\Application` |
|  -3.3% |  -1.00µs |         <0.1% | 30.0µs → 29.0µs |     2 | `putenv`      | `<unknown>`                             |

###### `main()` (`<unknown>`)

| Change |    Delta |           % |          Time | Calls | Callee            | Location                                     |
| -----: | -------: | ----------: | ------------: | ----: | ----------------- | -------------------------------------------- |
|  +2.7% | +27.72ms |       99.5% | 1.01s → 1.04s |     1 | `run`             | `Composer\Console\Application`               |
| -11.8% |  -0.21ms | 0.2% → 0.1% | 1.8ms → 1.5ms |     1 | `includeIfExists` | `<unknown>`                                  |
|  -9.7% |  -0.18ms |        0.2% | 1.9ms → 1.7ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`              |
|  +9.7% |  +0.08ms |        0.1% | 0.9ms → 1.0ms |     1 | `__construct`     | `Composer\Console\Application`               |
|  -7.1% | -12.00µs |       <0.1% |         0.2ms |     1 | `__construct`     | `Symfony\Component\Console\Input\ArrayInput` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |             % |              Time |             Calls | Callee                | Location             |
| -----: | -------: | ------------: | ----------------: | ----------------: | --------------------- | -------------------- |
|  +4.4% | +22.42ms | 87.0% → 86.9% | 513.3ms → 535.8ms | 107,467 → 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |    Delta |             % |              Time |         Calls | Callee                 | Location                                    |
| -----: | -------: | ------------: | ----------------: | ------------: | ---------------------- | ------------------------------------------- |
|  +4.5% | +34.28ms | 92.3% → 93.4% | 763.2ms → 797.5ms |     654 → 660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
| -22.1% |  -8.73ms |   4.8% → 3.6% |   39.6ms → 30.9ms |     654 → 660 | `php_strip_whitespace` | `<unknown>`                                 |
|  +3.3% |  +0.36ms |          1.3% |   10.9ms → 11.2ms |     654 → 660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
| +17.2% |  +0.07ms |          0.1% |     0.4ms → 0.5ms |     613 → 619 | `str_replace`          | `<unknown>`                                 |
|  -6.8% | -49.00µs |          0.1% |             0.7ms | 1,962 → 1,980 | `count`                | `<unknown>`                                 |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |    Delta |              % |            Time | Calls | Callee           | Location                                |
| -----: | -------: | -------------: | --------------: | ----: | ---------------- | --------------------------------------- |
|  +2.6% | +26.00ms | 100.0% → 99.9% | 992.9ms → 1.02s |     1 | `doRunCommand`   | `Symfony\Component\Console\Application` |
| +71.0% |  +0.07ms |          <0.1% |   0.1ms → 0.2ms |     1 | `find`           | `Symfony\Component\Console\Application` |
| +59.2% | +42.00µs |          <0.1% |           0.1ms |     1 | `bind`           | `Symfony\Component\Console\Input\Input` |
|  +2.3% |  +5.00µs |          <0.1% |           0.2ms |     1 | `getDefinition`  | `Symfony\Component\Console\Application` |
| +50.0% |  +1.00µs |          <0.1% |   2.0µs → 3.0µs |     1 | `getCommandName` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|  Change |    Delta |            % |            Time | Calls | Callee         | Location                                     |
| ------: | -------: | -----------: | --------------: | ----: | -------------- | -------------------------------------------- |
|   +2.6% | +25.97ms |       100.0% | 992.9ms → 1.02s |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
| +250.0% | +15.00µs |        <0.1% |  6.0µs → 21.0µs |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
| removed |  -1.00µs | <0.1% → 0.0% |     1.0µs → 0ms |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |    Delta |             % |              Time | Calls | Callee                       | Location                                    |
| -----: | -------: | ------------: | ----------------: | ----: | ---------------------------- | ------------------------------------------- |
|  +2.7% | +25.79ms | 96.3% → 96.4% | 956.1ms → 981.9ms |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  +0.4% |  +0.16ms |   3.7% → 3.6% |   36.6ms → 36.8ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
|  +7.0% | +12.00µs |         <0.1% |             0.2ms |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| +26.1% |  +6.00µs |         <0.1% |   23.0µs → 29.0µs |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| +50.0% |  +1.00µs |         <0.1% |     2.0µs → 3.0µs |     1 | `getArgument`                | `Symfony\Component\Console\Input\Input`     |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |    Delta |             % |              Time |     Calls | Callee                      | Location                                       |
| -----: | -------: | ------------: | ----------------: | --------: | --------------------------- | ---------------------------------------------- |
|  +2.9% | +25.30ms | 92.7% → 92.8% | 886.0ms → 911.3ms |         3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +1.5% |  +1.00ms |   6.8% → 6.7% |   65.0ms → 66.0ms | 618 → 624 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|  -9.1% |  -0.14ms |   0.2% → 0.1% |     1.5ms → 1.4ms |         1 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
| -23.1% |  -0.11ms |         <0.1% |     0.5ms → 0.4ms |         6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
| -66.7% |  -0.06ms |         <0.1% |    0.1ms → 30.0µs |         1 | `isReadable`                | `Composer\Util\Filesystem`                     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |    Delta |      % |              Time | Calls | Callee                         | Location                                |
| -----: | -------: | -----: | ----------------: | ----: | ------------------------------ | --------------------------------------- |
|  +2.7% | +25.84ms | 100.0% | 955.7ms → 981.6ms |     1 | `dump`                         | `Composer\Autoload\AutoloadGenerator`   |
| -32.6% |  -0.06ms |  <0.1% |     0.2ms → 0.1ms |     2 | `write`                        | `Composer\IO\ConsoleIO`                 |
| +50.0% |  +8.00µs |  <0.1% |   16.0µs → 24.0µs |     1 | `getPlatformRequirementFilter` | `Composer\Command\BaseCommand`          |
| +18.2% |  +6.00µs |  <0.1% |   33.0µs → 39.0µs |     1 | `loadClass`                    | `Composer\Autoload\ClassLoader`         |
|  +7.5% |  +3.00µs |  <0.1% |   40.0µs → 43.0µs |     9 | `getOption`                    | `Symfony\Component\Console\Input\Input` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |    Delta |             % |              Time |     Calls | Callee          | Location                                       |
| -----: | -------: | ------------: | ----------------: | --------: | --------------- | ---------------------------------------------- |
|  +3.2% | +26.43ms | 93.4% → 93.7% | 827.2ms → 853.6ms | 654 → 660 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  -4.4% |  -1.54ms |   4.0% → 3.7% |   35.0ms → 33.5ms | 654 → 660 | `next`          | `FilterIterator`                               |
| -12.6% |  -0.32ms |   0.3% → 0.2% |     2.5ms → 2.2ms | 657 → 663 | `realpath`      | `<unknown>`                                    |
|  +3.0% |  +0.29ms |          1.1% |    9.7ms → 10.0ms | 654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +23.0% |  +0.11ms |          0.1% |     0.5ms → 0.6ms |         3 | `getIterator`   | `Symfony\Component\Finder\Finder`              |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |             % |              Time |             Calls | Callee              | Location             |
| -----: | -------: | ------------: | ----------------: | ----------------: | ------------------- | -------------------- |
|  +4.2% | +18.91ms | 85.0% → 84.9% | 449.5ms → 468.4ms | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |           % |              Time |             Calls | Callee                  | Location             |
| -----: | -------: | ----------: | ----------------: | ----------------: | ----------------------- | -------------------- |
|  +4.3% | +12.28ms |       64.1% | 288.1ms → 300.4ms | 110,607 → 112,666 | `match`                 | `Composer\Pcre\Preg` |
|  +5.1% |  +1.94ms | 8.5% → 8.6% |   38.2ms → 40.1ms | 110,607 → 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |   Delta |             % |              Time |             Calls | Callee               | Location             |
| -----: | ------: | ------------: | ----------------: | ----------------: | -------------------- | -------------------- |
|  +3.6% | +4.64ms | 43.2% → 42.9% | 129.1ms → 133.8ms | 114,742 → 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
|  +6.0% | +2.33ms | 13.0% → 13.3% |   39.0ms → 41.3ms | 114,742 → 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |   Delta |             % |            Time |             Calls | Callee       | Location    |
| -----: | ------: | ------------: | --------------: | ----------------: | ------------ | ----------- |
|  +1.6% | +0.77ms | 37.5% → 36.8% | 48.4ms → 49.2ms | 114,742 → 116,846 | `preg_match` | `<unknown>` |

###### `find` (`Symfony\Component\Console\Application`)

| Change |    Delta |             % |            Time | Calls | Callee       | Location                                    |
| -----: | -------: | ------------: | --------------: | ----: | ------------ | ------------------------------------------- |
| +11.2% |  +1.65ms | 98.1% → 97.9% | 14.6ms → 16.3ms |     3 | `init`       | `Symfony\Component\Console\Application`     |
| +62.7% | +32.00µs |   0.3% → 0.5% |           0.1ms |   144 | `getAliases` | `Symfony\Component\Console\Command\Command` |
|  +8.4% |  +9.00µs |          0.7% |           0.1ms |   105 | `has`        | `Symfony\Component\Console\Application`     |
| -11.1% |  -1.00µs |  0.1% → <0.1% |   9.0µs → 8.0µs |     3 | `get`        | `Symfony\Component\Console\Application`     |

###### `next` (`FilterIterator`)

| Change |   Delta |             % |            Time |         Calls | Callee        | Location                                                           |
| -----: | ------: | ------------: | --------------: | ------------: | ------------- | ------------------------------------------------------------------ |
|  -5.8% | -1.77ms | 86.6% → 85.2% | 30.3ms → 28.6ms | 2,179 → 2,198 | `next`        | `FilterIterator`                                                   |
| -24.9% | -0.85ms |   9.8% → 7.7% |   3.4ms → 2.6ms |     146 → 147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| -11.3% | -0.55ms | 14.0% → 13.0% |   4.9ms → 4.4ms |     831 → 838 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  -6.4% | -0.11ms |   4.9% → 4.8% |   1.7ms → 1.6ms |     837 → 844 | `next`        | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  -9.7% | -0.11ms |   3.3% → 3.1% |   1.1ms → 1.0ms | 3,159 → 3,186 | `valid`       | `IteratorIterator`                                                 |

###### `getChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |    Delta |             % |          Time |     Calls | Callee        | Location                                                           |
| -----: | -------: | ------------: | ------------: | --------: | ------------- | ------------------------------------------------------------------ |
| -26.4% |  -0.76ms | 82.7% → 80.4% | 2.9ms → 2.1ms | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  -6.5% | -19.00µs |  8.5% → 10.4% |         0.3ms | 149 → 150 | `__construct` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `getChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |   Delta |             % |          Time |     Calls | Callee        | Location                     |
| -----: | ------: | ------------: | ------------: | --------: | ------------- | ---------------------------- |
| -27.9% | -0.76ms | 94.0% → 92.0% | 2.7ms → 1.9ms | 149 → 150 | `getChildren` | `RecursiveDirectoryIterator` |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |   Delta |             % |          Time |     Calls | Callee        | Location                                                       |
| -----: | ------: | ------------: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| -29.1% | -0.73ms | 93.3% → 91.8% | 2.5ms → 1.8ms | 149 → 150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `guessFossilVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |   Delta |             % |          Time | Calls | Callee    | Location                        |
| -----: | ------: | ------------: | ------------: | ----: | --------- | ------------------------------- |
| -30.7% | -0.75ms | 99.6% → 99.5% | 2.4ms → 1.7ms |     2 | `execute` | `Composer\Util\ProcessExecutor` |

###### `__construct` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |   Delta |             % |          Time |     Calls | Callee        | Location                     |
| -----: | ------: | ------------: | ------------: | --------: | ------------- | ---------------------------- |
| -29.6% | -0.71ms | 91.9% → 89.6% | 2.4ms → 1.7ms | 152 → 153 | `__construct` | `RecursiveDirectoryIterator` |

###### `run` (`Symfony\Component\Process\Process`)

| Change |   Delta |             % |          Time | Calls | Callee  | Location                            |
| -----: | ------: | ------------: | ------------: | ----: | ------- | ----------------------------------- |
| -10.5% | -0.43ms | 48.0% → 46.4% | 4.1ms → 3.7ms |     8 | `wait`  | `Symfony\Component\Process\Process` |
|  -8.4% | -0.34ms | 48.2% → 47.7% | 4.1ms → 3.8ms |     8 | `start` | `Symfony\Component\Process\Process` |

###### `runProcess` (`Composer\Util\ProcessExecutor`)

| Change |   Delta |             % |            Time | Calls | Callee      | Location                            |
| -----: | ------: | ------------: | --------------: | ----: | ----------- | ----------------------------------- |
|  -7.5% | -0.64ms | 88.9% → 87.7% |   8.5ms → 7.9ms |     8 | `run`       | `Symfony\Component\Process\Process` |
| +19.6% | +9.00µs |   0.5% → 0.6% |  46.0µs → 0.1ms |     8 | `getOutput` | `Symfony\Component\Process\Process` |
|  +3.5% | +5.00µs |   1.5% → 1.7% |           0.1ms |     8 | `create`    | `Seld\Signal\SignalHandler`         |
| +23.5% | +4.00µs |          0.2% | 17.0µs → 21.0µs |     8 | `isWindows` | `Composer\Util\Platform`            |
| -60.0% | -3.00µs |  0.1% → <0.1% |   5.0µs → 2.0µs |     8 | `is_string` | `<unknown>`                         |

###### `doExecute` (`Composer\Util\ProcessExecutor`)

| Change |    Delta |             % |            Time | Calls | Callee             | Location                                    |
| -----: | -------: | ------------: | --------------: | ----: | ------------------ | ------------------------------------------- |
|  -6.2% |  -0.60ms | 97.6% → 97.2% |   9.6ms → 9.0ms |     8 | `runProcess`       | `Composer\Util\ProcessExecutor`             |
| +43.6% | +17.00µs |   0.4% → 0.6% |  39.0µs → 0.1ms |     8 | `outputCommandRun` | `Composer\Util\ProcessExecutor`             |
| +13.0% |  +3.00µs |   0.2% → 0.3% | 23.0µs → 26.0µs |     8 | `__destruct`       | `Seld\Signal\SignalHandler`                 |
| +37.5% |  +3.00µs |          0.1% |  8.0µs → 11.0µs |     8 | `__destruct`       | `Symfony\Component\Process\Pipes\UnixPipes` |
|  -2.9% |  -1.00µs |          0.4% | 35.0µs → 34.0µs |     8 | `__destruct`       | `Symfony\Component\Process\Process`         |

###### `execute` (`Composer\Util\ProcessExecutor`)

| Change |   Delta |             % |          Time | Calls | Callee          | Location                        |
| -----: | ------: | ------------: | ------------: | ----: | --------------- | ------------------------------- |
|  -5.8% | -0.57ms | 99.8% → 99.7% | 9.8ms → 9.2ms |     8 | `doExecute`     | `Composer\Util\ProcessExecutor` |
| -33.3% | -1.00µs |         <0.1% | 3.0µs → 2.0µs |     8 | `func_num_args` | `<unknown>`                     |

###### `hasChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |   Delta |             % |          Time |     Calls | Callee        | Location                                                       |
| -----: | ------: | ------------: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| -11.5% | -0.49ms | 85.5% → 85.0% | 4.2ms → 3.7ms | 837 → 844 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |   Delta |             % |          Time | Calls | Callee               | Location                                  |
| -----: | ------: | ------------: | ------------: | ----: | -------------------- | ----------------------------------------- |
| -30.6% | -0.75ms | 23.1% → 16.8% | 2.4ms → 1.7ms |     1 | `guessFossilVersion` | `Composer\Package\Version\VersionGuesser` |
|  +2.3% | +0.14ms | 54.5% → 58.7% | 5.8ms → 5.9ms |     1 | `guessGitVersion`    | `Composer\Package\Version\VersionGuesser` |
|  +7.2% | +0.08ms | 10.8% → 12.2% | 1.1ms → 1.2ms |     1 | `guessHgVersion`     | `Composer\Package\Version\VersionGuesser` |
|  +0.3% | +4.00µs | 11.2% → 11.9% |         1.2ms |     1 | `guessSvnVersion`    | `Composer\Package\Version\VersionGuesser` |
|    new | +1.00µs |  0.0% → <0.1% |   0ms → 1.0µs |     1 | `function_exists`    | `<unknown>`                               |

###### `hasChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |   Delta |             % |          Time |     Calls | Callee        | Location                     |
| -----: | ------: | ------------: | ------------: | --------: | ------------- | ---------------------------- |
| -13.2% | -0.45ms | 80.3% → 78.8% | 3.4ms → 2.9ms | 837 → 844 | `hasChildren` | `RecursiveDirectoryIterator` |

###### `wait` (`Symfony\Component\Process\Process`)

|  Change |    Delta |             % |            Time | Calls | Callee                    | Location                                    |
| ------: | -------: | ------------: | --------------: | ----: | ------------------------- | ------------------------------------------- |
|  -12.1% |  -0.43ms | 86.1% → 84.6% |   3.5ms → 3.1ms |    16 | `readPipes`               | `Symfony\Component\Process\Process`         |
|   +6.8% | +23.00µs |   8.2% → 9.8% |   0.3ms → 0.4ms |    24 | `isRunning`               | `Symfony\Component\Process\Process`         |
|  -21.3% | -10.00µs |   1.2% → 1.0% | 47.0µs → 37.0µs |     8 | `requireProcessIsStarted` | `Symfony\Component\Process\Process`         |
|   -6.9% |  -6.00µs |   2.1% → 2.2% |           0.1ms |     8 | `updateStatus`            | `Symfony\Component\Process\Process`         |
| +150.0% |  +3.00µs |  <0.1% → 0.1% |   2.0µs → 5.0µs |     8 | `areOpen`                 | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `createDownloadManager` (`Composer\Factory`)

| Change |    Delta |           % |            Time | Calls | Callee          | Location                              |
| -----: | -------: | ----------: | --------------: | ----: | --------------- | ------------------------------------- |
| -15.2% |  -0.40ms |       93.4% |   2.6ms → 2.2ms |    13 | `loadClass`     | `Composer\Autoload\ClassLoader`       |
| -30.3% | -10.00µs | 1.2% → 1.0% | 33.0µs → 23.0µs |     8 | `__construct`   | `Composer\Downloader\FileDownloader`  |
| -26.1% |  -6.00µs | 0.8% → 0.7% | 23.0µs → 17.0µs |    13 | `setDownloader` | `Composer\Downloader\DownloadManager` |
| -40.0% |  -2.00µs | 0.2% → 0.1% |   5.0µs → 3.0µs |     4 | `__construct`   | `Composer\Downloader\VcsDownloader`   |
|  -2.9% |  -2.00µs | 2.5% → 2.9% |           0.1ms |     4 | `get`           | `Composer\Config`                     |

###### `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`)

| Change |    Delta |             % |           Time |   Calls | Callee              | Location                                        |
| -----: | -------: | ------------: | -------------: | ------: | ------------------- | ----------------------------------------------- |
| -13.4% |  -0.43ms | 81.9% → 78.7% |  3.2ms → 2.8ms | 39 → 38 | `stream_select`     | `<unknown>`                                     |
| +26.5% | +22.00µs |   2.1% → 3.0% |          0.1ms |      48 | `set_error_handler` | `<unknown>`                                     |
|  -6.8% | -10.00µs |   3.7% → 3.9% |          0.1ms |      48 | `write`             | `Symfony\Component\Process\Pipes\AbstractPipes` |
|  +3.5% |  +2.00µs |   1.5% → 1.7% |          0.1ms |      16 | `fclose`            | `<unknown>`                                     |
| -10.0% |  -1.00µs |          0.3% | 10.0µs → 9.0µs | 20 → 18 | `array_search`      | `<unknown>`                                     |

###### `readPipes` (`Symfony\Component\Process\Process`)

| Change |   Delta |             % |          Time | Calls | Callee         | Location                                    |
| -----: | ------: | ------------: | ------------: | ----: | -------------- | ------------------------------------------- |
|  -9.8% | -0.38ms | 94.8% → 94.2% | 3.9ms → 3.5ms |    48 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `start` (`Symfony\Component\Process\Process`)

|  Change |    Delta |             % |           Time | Calls | Callee              | Location                            |
| ------: | -------: | ------------: | -------------: | ----: | ------------------- | ----------------------------------- |
|  -14.7% |  -0.36ms | 59.2% → 55.2% |  2.4ms → 2.1ms |     8 | `proc_open`         | `<unknown>`                         |
|   +7.5% | +44.00µs | 14.3% → 16.8% |          0.6ms |     8 | `updateStatus`      | `Symfony\Component\Process\Process` |
|   -7.2% | -19.00µs |   6.5% → 6.6% |  0.3ms → 0.2ms |     8 | `getDescriptors`    | `Symfony\Component\Process\Process` |
|  +18.5% | +12.00µs |   1.6% → 2.1% |          0.1ms |     8 | `isSigchildEnabled` | `Symfony\Component\Process\Process` |
| +180.0% |  +9.00µs |   0.1% → 0.4% | 5.0µs → 14.0µs |     8 | `microtime`         | `<unknown>`                         |

###### `{closure}` (`<unknown>`)

|  Change |    Delta |           % |           Time |   Calls | Callee             | Location    |
| ------: | -------: | ----------: | -------------: | ------: | ------------------ | ----------- |
|  -40.4% | -21.00µs | 3.9% → 3.1% | 0.1ms → 31.0µs | 66 → 68 | `function_exists`  | `<unknown>` |
| +100.0% |  +1.00µs | 0.1% → 0.2% |  1.0µs → 2.0µs |       3 | `define`           | `<unknown>` |
| +100.0% |  +1.00µs | 0.1% → 0.2% |  1.0µs → 2.0µs |       2 | `extension_loaded` | `<unknown>` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change |    Delta |             % |            Time | Calls | Callee                  | Location                                        |
| -----: | -------: | ------------: | --------------: | ----: | ----------------------- | ----------------------------------------------- |
|  -5.0% |  -0.53ms | 71.9% → 69.5% | 10.6ms → 10.1ms |     1 | `guessVersion`          | `Composer\Package\Version\VersionGuesser`       |
| +63.0% |  +0.43ms |   4.7% → 7.8% |   0.7ms → 1.1ms |     1 | `load`                  | `Composer\Package\Loader\ArrayLoader`           |
|  -9.5% |  -0.20ms | 14.5% → 13.3% |   2.1ms → 1.9ms |     1 | `defaultRepos`          | `Composer\Repository\RepositoryFactory`         |
|  +6.1% | +45.00µs |   5.0% → 5.4% |   0.7ms → 0.8ms |     1 | `hasPackageNamingError` | `Composer\Package\Loader\ValidatingArrayLoader` |
|  +1.3% |  +5.00µs |   2.6% → 2.7% |           0.4ms |     1 | `loadClass`             | `Composer\Autoload\ClassLoader`                 |

###### `readFromProcess` (`Symfony\Component\Console\Terminal`)

| Change |    Delta |             % |            Time | Calls | Callee                | Location    |
| -----: | -------: | ------------: | --------------: | ----: | --------------------- | ----------- |
| -23.1% |  -0.17ms | 22.0% → 18.1% |   0.7ms → 0.6ms |     2 | `proc_open`           | `<unknown>` |
|  -1.7% | -42.00µs | 74.5% → 78.2% |           2.5ms |     2 | `stream_get_contents` | `<unknown>` |
| -50.0% |  -2.00µs |          0.1% |   4.0µs → 2.0µs |     4 | `function_exists`     | `<unknown>` |
| -20.0% |  -2.00µs |          0.3% |  10.0µs → 8.0µs |     2 | `is_resource`         | `<unknown>` |
| +12.5% |  +2.00µs |   0.5% → 0.6% | 16.0µs → 18.0µs |     2 | `proc_close`          | `<unknown>` |

###### `createRepository` (`Composer\Repository\RepositoryManager`)

| Change |   Delta |             % |          Time | Calls | Callee        | Location                                 |
| -----: | ------: | ------------: | ------------: | ----: | ------------- | ---------------------------------------- |
| -17.4% | -0.28ms | 74.5% → 68.2% | 1.6ms → 1.3ms |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`          |
| +12.4% | +0.07ms | 25.2% → 31.4% | 0.5ms → 0.6ms |     1 | `__construct` | `Composer\Repository\ComposerRepository` |

###### `file_get_contents` (`<unknown>`)

| Change |   Delta |           % |           Time | Calls | Callee   | Location                     |
| -----: | ------: | ----------: | -------------: | ----: | -------- | ---------------------------- |
| -27.3% | -3.00µs | 2.6% → 2.8% | 11.0µs → 8.0µs |     6 | `handle` | `Composer\Util\ErrorHandler` |

###### `count` (`<unknown>`)

|  Change |   Delta |           % |          Time | Calls | Callee  | Location                              |
| ------: | ------: | ----------: | ------------: | ----: | ------- | ------------------------------------- |
| +100.0% | +1.00µs | 0.1% → 0.3% | 1.0µs → 2.0µs |     1 | `count` | `Composer\ClassMapGenerator\ClassMap` |

## CPU

### Hottest functions

#### Self CPU time

##### Regressions

Functions with the largest increase in CPU time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

| Change |   Delta |             % |          CPU time |             Calls |          Mean | Function                | Location                                    |
| -----: | ------: | ------------: | ----------------: | ----------------: | ------------: | ----------------------- | ------------------------------------------- |
|  +5.1% | +5.55ms | 10.7% → 10.9% | 108.1ms → 113.6ms |         654 → 660 |         0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +4.1% | +5.27ms | 12.6% → 12.8% | 127.8ms → 133.1ms | 114,742 → 116,846 |         1.1µs | `match`                 | `Composer\Pcre\Preg`                        |
|  +3.6% | +4.35ms | 11.9% → 12.0% | 120.9ms → 125.2ms | 110,607 → 112,666 |         1.1µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                        |
|  +5.0% | +3.83ms |   7.5% → 7.7% |   76.4ms → 80.3ms | 107,467 → 109,496 |         0.7µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +4.4% | +3.59ms |   8.0% → 8.2% |   81.5ms → 85.1ms | 114,742 → 116,846 |         0.7µs | `pregMatch`             | `Composer\Pcre\Preg`                        |
|  +8.1% | +3.40ms |   4.2% → 4.4% |   42.2ms → 45.6ms | 116,050 → 118,166 |         0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                        |
|  +4.1% | +3.29ms |   7.9% → 8.0% |   80.2ms → 83.5ms | 110,607 → 112,666 |         0.7µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                        |
|  +4.9% | +2.00ms |   4.0% → 4.1% |   40.6ms → 42.6ms | 110,607 → 112,666 |         0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                        |
|  +4.9% | +1.58ms |   3.2% → 3.3% |   32.5ms → 34.1ms |   92,933 → 94,500 |         0.4µs | `strlen`                | `<unknown>`                                 |
|  +4.3% | +1.31ms |          3.0% |   30.4ms → 31.7ms |               225 |         0.1ms | `{closure}`             | `Composer\Autoload`                         |
|  +1.8% | +0.92ms |          5.1% |   52.0ms → 52.9ms | 116,194 → 118,310 |         0.4µs | `preg_match`            | `<unknown>`                                 |
|  +8.8% | +0.42ms |          0.5% |     4.8ms → 5.2ms |         654 → 660 | 7.4µs → 7.9µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`  |
|  +2.9% | +0.34ms |          1.2% |   11.8ms → 12.1ms |   31,418 → 31,859 |         0.4µs | `substr`                | `<unknown>`                                 |
|  +2.0% | +0.32ms |          1.6% |   16.2ms → 16.5ms |   23,541 → 23,586 |         0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +3.0% | +0.20ms |          0.6% |     6.5ms → 6.7ms |   16,713 → 16,881 |         0.4µs | `strpos`                | `<unknown>`                                 |
| +10.2% | +0.19ms |          0.2% |     1.9ms → 2.1ms |     5,012 → 5,056 |         0.4µs | `current`               | `IteratorIterator`                          |
|  +1.8% | +0.19ms |          1.0% |   10.6ms → 10.8ms |     1,319 → 1,331 |         8.1µs | `preg_match_all`        | `<unknown>`                                 |
|  +7.5% | +0.19ms |          0.3% |     2.5ms → 2.7ms |     1,308 → 1,320 | 1.9µs → 2.1µs | `matchAll`              | `Composer\Pcre\Preg`                        |
|  +7.9% | +0.14ms |          0.2% |     1.8ms → 1.9ms |     4,732 → 4,786 |         0.4µs | `dirname`               | `<unknown>`                                 |
|  +8.5% | +0.14ms |          0.2% |     1.6ms → 1.7ms |     1,056 → 1,061 | 1.5µs → 1.6µs | `expandRefs`            | `JsonSchema\SchemaStorage`                  |

###### Ours

|  Change |   Delta |             % |          CPU time |             Calls |           Mean | Function                | Location                                                       |
| ------: | ------: | ------------: | ----------------: | ----------------: | -------------: | ----------------------- | -------------------------------------------------------------- |
|   +5.1% | +5.55ms | 10.7% → 10.9% | 108.1ms → 113.6ms |         654 → 660 |          0.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|   +4.1% | +5.27ms | 12.6% → 12.8% | 127.8ms → 133.1ms | 114,742 → 116,846 |          1.1µs | `match`                 | `Composer\Pcre\Preg`                                           |
|   +3.6% | +4.35ms | 11.9% → 12.0% | 120.9ms → 125.2ms | 110,607 → 112,666 |          1.1µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                                           |
|   +5.0% | +3.83ms |   7.5% → 7.7% |   76.4ms → 80.3ms | 107,467 → 109,496 |          0.7µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|   +4.4% | +3.59ms |   8.0% → 8.2% |   81.5ms → 85.1ms | 114,742 → 116,846 |          0.7µs | `pregMatch`             | `Composer\Pcre\Preg`                                           |
|   +8.1% | +3.40ms |   4.2% → 4.4% |   42.2ms → 45.6ms | 116,050 → 118,166 |          0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                                           |
|   +4.1% | +3.29ms |   7.9% → 8.0% |   80.2ms → 83.5ms | 110,607 → 112,666 |          0.7µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                                           |
|   +4.9% | +2.00ms |   4.0% → 4.1% |   40.6ms → 42.6ms | 110,607 → 112,666 |          0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                                           |
|   +4.3% | +1.31ms |          3.0% |   30.4ms → 31.7ms |               225 |          0.1ms | `{closure}`             | `Composer\Autoload`                                            |
|   +8.8% | +0.42ms |          0.5% |     4.8ms → 5.2ms |         654 → 660 |  7.4µs → 7.9µs | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                     |
|   +2.0% | +0.32ms |          1.6% |   16.2ms → 16.5ms |   23,541 → 23,586 |          0.7µs | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|   +7.5% | +0.19ms |          0.3% |     2.5ms → 2.7ms |     1,308 → 1,320 |  1.9µs → 2.1µs | `matchAll`              | `Composer\Pcre\Preg`                                           |
|   +8.5% | +0.14ms |          0.2% |     1.6ms → 1.7ms |     1,056 → 1,061 |  1.5µs → 1.6µs | `expandRefs`            | `JsonSchema\SchemaStorage`                                     |
|  +40.8% | +0.13ms |         <0.1% |     0.3ms → 0.5ms |                 8 | 40.8µs → 0.1ms | `run`                   | `Symfony\Component\Process\Process`                            |
|   +4.2% | +0.13ms |          0.3% |     3.1ms → 3.2ms |     4,135 → 4,180 |  0.7µs → 0.8µs | `isMatch`               | `Composer\Pcre\Preg`                                           |
|   +8.7% | +0.10ms |          0.1% |     1.2ms → 1.3ms |     1,342 → 1,354 |          0.9µs | `isAccepted`            | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| +395.8% | +0.10ms |         <0.1% |    24.0µs → 0.1ms |                67 |  0.4µs → 1.8µs | `isArray`               | `Symfony\Component\Console\Input\InputArgument`                |
|   +2.3% | +0.09ms |          0.4% |     3.7ms → 3.8ms |     3,191 → 3,221 |          1.2µs | `replaceCallback`       | `Composer\Pcre\Preg`                                           |
|   +3.0% | +0.09ms |          0.3% |     2.9ms → 3.0ms |         654 → 660 |  4.4µs → 4.5µs | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   +5.7% | +0.08ms |          0.1% |             1.5ms |     3,470 → 3,507 |          0.4µs | `peek`                  | `Composer\ClassMapGenerator\PhpFileCleaner`                    |

###### Standard library

| Change |    Delta |            % |        CPU time |             Calls |          Mean | Function         | Location           |
| -----: | -------: | -----------: | --------------: | ----------------: | ------------: | ---------------- | ------------------ |
|  +4.9% |  +1.58ms |  3.2% → 3.3% | 32.5ms → 34.1ms |   92,933 → 94,500 |         0.4µs | `strlen`         | `<unknown>`        |
|  +1.8% |  +0.92ms |         5.1% | 52.0ms → 52.9ms | 116,194 → 118,310 |         0.4µs | `preg_match`     | `<unknown>`        |
|  +2.9% |  +0.34ms |         1.2% | 11.8ms → 12.1ms |   31,418 → 31,859 |         0.4µs | `substr`         | `<unknown>`        |
|  +3.0% |  +0.20ms |         0.6% |   6.5ms → 6.7ms |   16,713 → 16,881 |         0.4µs | `strpos`         | `<unknown>`        |
| +10.2% |  +0.19ms |         0.2% |   1.9ms → 2.1ms |     5,012 → 5,056 |         0.4µs | `current`        | `IteratorIterator` |
|  +1.8% |  +0.19ms |         1.0% | 10.6ms → 10.8ms |     1,319 → 1,331 |         8.1µs | `preg_match_all` | `<unknown>`        |
|  +7.9% |  +0.14ms |         0.2% |   1.8ms → 1.9ms |     4,732 → 4,786 |         0.4µs | `dirname`        | `<unknown>`        |
|  +7.3% |  +0.10ms |         0.1% |   1.3ms → 1.4ms |     3,272 → 3,302 |         0.4µs | `implode`        | `<unknown>`        |
|  +2.8% |  +0.09ms |         0.3% |   3.1ms → 3.2ms |     7,577 → 7,655 |         0.4µs | `strtr`          | `<unknown>`        |
|  +5.5% |  +0.09ms |         0.2% |   1.5ms → 1.6ms |     3,392 → 3,422 |         0.5µs | `explode`        | `<unknown>`        |
| +16.1% |  +0.08ms | <0.1% → 0.1% |   0.5ms → 0.6ms |     1,032 → 1,041 | 0.5µs → 0.6µs | `in_array`       | `<unknown>`        |
| +26.5% |  +0.07ms |        <0.1% |           0.3ms |                45 | 6.1µs → 7.7µs | `preg_replace`   | `<unknown>`        |
| +15.0% |  +0.06ms |        <0.1% |           0.4ms |     1,080 → 1,084 |         0.4µs | `is_array`       | `<unknown>`        |
| +11.6% |  +0.05ms |        <0.1% |           0.5ms |     1,425 → 1,430 | 0.3µs → 0.4µs | `is_object`      | `<unknown>`        |
|  +4.3% |  +0.05ms |         0.1% |           1.2ms |     3,197 → 3,227 |         0.4µs | `is_scalar`      | `<unknown>`        |
| +17.2% | +47.00µs |        <0.1% |           0.3ms |         630 → 633 | 0.4µs → 0.5µs | `assert`         | `<unknown>`        |
|  +9.7% | +43.00µs |        <0.1% |   0.4ms → 0.5ms |         655 → 661 |         0.7µs | `pathinfo`       | `<unknown>`        |
| +15.3% | +40.00µs |        <0.1% |           0.3ms |         654 → 660 | 0.4µs → 0.5µs | `getPathname`    | `SplFileInfo`      |
|  +4.8% | +40.00µs |         0.1% |   0.8ms → 0.9ms |     2,179 → 2,198 |         0.4µs | `key`            | `IteratorIterator` |
|  +6.8% | +38.00µs |         0.1% |           0.6ms |         837 → 844 |         0.7µs | `__construct`    | `SplFileInfo`      |

##### Improvements

Functions with the largest decrease in CPU time spent within the function body, excluding callees. Categories account for at least 1.0% of self time on the base or the current side.

|  Change |    Delta |            % |        CPU time |         Calls |            Mean | Function                | Location                                                        |
| ------: | -------: | -----------: | --------------: | ------------: | --------------: | ----------------------- | --------------------------------------------------------------- |
|  -22.0% |  -8.74ms |  3.9% → 3.0% | 39.7ms → 31.0ms |     654 → 660 |  0.1ms → 46.9µs | `php_strip_whitespace`  | `<unknown>`                                                     |
|  -29.9% |  -0.73ms |         0.2% |   2.4ms → 1.7ms |     152 → 153 | 15.9µs → 11.1µs | `__construct`           | `RecursiveDirectoryIterator`                                    |
|  -16.8% |  -0.54ms |         0.3% |   3.2ms → 2.7ms |            10 |           0.3ms | `proc_open`             | `<unknown>`                                                     |
|  -14.3% |  -0.50ms |         0.3% |   3.5ms → 3.0ms |     837 → 844 |   4.1µs → 3.5µs | `hasChildren`           | `RecursiveDirectoryIterator`                                    |
|  -13.3% |  -0.35ms |  0.3% → 0.2% |   2.6ms → 2.3ms |     675 → 681 |   3.9µs → 3.3µs | `realpath`              | `<unknown>`                                                     |
|  -25.0% |  -0.32ms |         0.1% |   1.3ms → 1.0ms |            10 |           0.1ms | `{closure}`             | `<unknown>`                                                     |
|   -3.4% |  -0.31ms |         0.9% |   9.3ms → 9.0ms | 2,833 → 2,858 |   3.3µs → 3.1µs | `next`                  | `FilterIterator`                                                |
|  -31.3% |  -0.13ms |        <0.1% |   0.4ms → 0.3ms |            13 | 32.2µs → 22.1µs | `file_get_contents`     | `<unknown>`                                                     |
|   -7.1% |  -0.12ms |         0.2% |   1.7ms → 1.6ms | 3,198 → 3,228 |           0.5µs | `preg_replace_callback` | `<unknown>`                                                     |
|  -18.8% |  -0.10ms | 0.1% → <0.1% |   0.6ms → 0.4ms |     837 → 844 |   0.7µs → 0.5µs | `isDir`                 | `SplFileInfo`                                                   |
|   -8.4% |  -0.08ms |         0.1% |   1.0ms → 0.9ms |     837 → 844 |   1.1µs → 1.0µs | `next`                  | `DirectoryIterator`                                             |
|   -6.8% |  -0.07ms |         0.1% |   1.1ms → 1.0ms |             1 |   1.1ms → 1.0ms | `openssl_x509_parse`    | `<unknown>`                                                     |
|  -10.6% |  -0.07ms |         0.1% |           0.6ms | 1,436 → 1,448 |           0.4µs | `is_int`                | `<unknown>`                                                     |
|  -57.9% |  -0.06ms |        <0.1% |  0.1ms → 40.0µs |             7 |  13.6µs → 5.7µs | `is_readable`           | `<unknown>`                                                     |
|   -6.4% |  -0.05ms |         0.1% |   0.8ms → 0.7ms |             1 |   0.8ms → 0.7ms | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`                           |
|   -1.0% | -47.00µs |         0.4% |   4.6ms → 4.5ms |             3 |           1.5ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`                  |
|   -5.1% | -41.00µs |         0.1% |           0.8ms |     837 → 844 |   1.0µs → 0.9µs | `__construct`           | `Symfony\Component\Finder\SplFileInfo`                          |
|   -8.5% | -39.00µs |        <0.1% |   0.5ms → 0.4ms |             9 |  0.1ms → 46.6µs | `file_put_contents`     | `<unknown>`                                                     |
| removed | -39.00µs | <0.1% → 0.0% |    39.0µs → 0ms |             2 |    19.5µs → 0ms | `push`                  | `Symfony\Component\Console\Formatter\OutputFormatterStyleStack` |
|   -0.4% | -37.00µs |         0.9% |           9.2ms |     617 → 623 | 14.9µs → 14.7µs | `findShortestPath`      | `Composer\Util\Filesystem`                                      |

###### Ours

|  Change |    Delta |            % |        CPU time |         Calls |            Mean | Function           | Location                                                           |
| ------: | -------: | -----------: | --------------: | ------------: | --------------: | ------------------ | ------------------------------------------------------------------ |
|  -25.0% |  -0.32ms |         0.1% |   1.3ms → 1.0ms |            10 |           0.1ms | `{closure}`        | `<unknown>`                                                        |
|   -6.4% |  -0.05ms |         0.1% |   0.8ms → 0.7ms |             1 |   0.8ms → 0.7ms | `getStaticFile`    | `Composer\Autoload\AutoloadGenerator`                              |
|   -1.0% | -47.00µs |         0.4% |   4.6ms → 4.5ms |             3 |           1.5ms | `scanPaths`        | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|   -5.1% | -41.00µs |         0.1% |           0.8ms |     837 → 844 |   1.0µs → 0.9µs | `__construct`      | `Symfony\Component\Finder\SplFileInfo`                             |
| removed | -39.00µs | <0.1% → 0.0% |    39.0µs → 0ms |             2 |    19.5µs → 0ms | `push`             | `Symfony\Component\Console\Formatter\OutputFormatterStyleStack`    |
|   -0.4% | -37.00µs |         0.9% |           9.2ms |     617 → 623 | 14.9µs → 14.7µs | `findShortestPath` | `Composer\Util\Filesystem`                                         |
|  -12.5% | -36.00µs |        <0.1% |           0.3ms |           748 |   0.4µs → 0.3µs | `isNegatable`      | `Symfony\Component\Console\Input\InputOption`                      |
|  -26.8% | -33.00µs |        <0.1% |           0.1ms |            45 |   2.7µs → 2.0µs | `checkUndefined`   | `JsonSchema\Constraints\Constraint`                                |
|   -2.0% | -30.00µs |         0.1% |           1.5ms |     837 → 844 |   1.8µs → 1.7µs | `current`          | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|   -0.3% | -26.00µs |  0.9% → 0.8% |           8.8ms | 2,485 → 2,509 |   3.6µs → 3.5µs | `normalizePath`    | `Composer\Util\Filesystem`                                         |
|  -13.7% | -25.00µs |        <0.1% |           0.2ms |     149 → 150 |   1.2µs → 1.1µs | `getChildren`      | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  -11.5% | -24.00µs |        <0.1% |           0.2ms |     152 → 153 |   1.4µs → 1.2µs | `__construct`      | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|   -7.5% | -23.00µs |        <0.1% |           0.3ms |            30 |  10.2µs → 9.4µs | `skipHeredoc`      | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|  -19.3% | -22.00µs |        <0.1% |           0.1ms |             1 |           0.1ms | `main()`           | `<unknown>`                                                        |
|  -10.4% | -19.00µs |        <0.1% |           0.2ms |            56 |   3.3µs → 2.9µs | `updateStatus`     | `Symfony\Component\Process\Process`                                |
|  -47.4% | -18.00µs |        <0.1% | 38.0µs → 20.0µs |             1 | 38.0µs → 20.0µs | `configureIO`      | `Symfony\Component\Console\Application`                            |
|   -5.2% | -18.00µs |        <0.1% |           0.3ms |             8 | 42.9µs → 40.6µs | `start`            | `Symfony\Component\Process\Process`                                |
|   -2.1% | -17.00µs |         0.1% |           0.8ms |     837 → 844 |   1.0µs → 0.9µs | `next`             | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|   -5.0% | -15.00µs |        <0.1% |           0.3ms |           303 |   1.0µs → 0.9µs | `acceptValue`      | `Symfony\Component\Console\Input\InputOption`                      |
|   -2.5% | -14.00µs |         0.1% |           0.6ms |     654 → 660 |   0.9µs → 0.8µs | `__construct`      | `Composer\ClassMapGenerator\PhpFileCleaner`                        |

###### Standard library

| Change |    Delta |            % |        CPU time |         Calls |            Mean | Function                | Location                     |
| -----: | -------: | -----------: | --------------: | ------------: | --------------: | ----------------------- | ---------------------------- |
| -22.0% |  -8.74ms |  3.9% → 3.0% | 39.7ms → 31.0ms |     654 → 660 |  0.1ms → 46.9µs | `php_strip_whitespace`  | `<unknown>`                  |
| -29.9% |  -0.73ms |         0.2% |   2.4ms → 1.7ms |     152 → 153 | 15.9µs → 11.1µs | `__construct`           | `RecursiveDirectoryIterator` |
| -16.8% |  -0.54ms |         0.3% |   3.2ms → 2.7ms |            10 |           0.3ms | `proc_open`             | `<unknown>`                  |
| -14.3% |  -0.50ms |         0.3% |   3.5ms → 3.0ms |     837 → 844 |   4.1µs → 3.5µs | `hasChildren`           | `RecursiveDirectoryIterator` |
| -13.3% |  -0.35ms |  0.3% → 0.2% |   2.6ms → 2.3ms |     675 → 681 |   3.9µs → 3.3µs | `realpath`              | `<unknown>`                  |
|  -3.4% |  -0.31ms |         0.9% |   9.3ms → 9.0ms | 2,833 → 2,858 |   3.3µs → 3.1µs | `next`                  | `FilterIterator`             |
| -31.3% |  -0.13ms |        <0.1% |   0.4ms → 0.3ms |            13 | 32.2µs → 22.1µs | `file_get_contents`     | `<unknown>`                  |
|  -7.1% |  -0.12ms |         0.2% |   1.7ms → 1.6ms | 3,198 → 3,228 |           0.5µs | `preg_replace_callback` | `<unknown>`                  |
| -18.8% |  -0.10ms | 0.1% → <0.1% |   0.6ms → 0.4ms |     837 → 844 |   0.7µs → 0.5µs | `isDir`                 | `SplFileInfo`                |
|  -8.4% |  -0.08ms |         0.1% |   1.0ms → 0.9ms |     837 → 844 |   1.1µs → 1.0µs | `next`                  | `DirectoryIterator`          |
|  -6.8% |  -0.07ms |         0.1% |   1.1ms → 1.0ms |             1 |   1.1ms → 1.0ms | `openssl_x509_parse`    | `<unknown>`                  |
| -10.6% |  -0.07ms |         0.1% |           0.6ms | 1,436 → 1,448 |           0.4µs | `is_int`                | `<unknown>`                  |
| -57.9% |  -0.06ms |        <0.1% |  0.1ms → 40.0µs |             7 |  13.6µs → 5.7µs | `is_readable`           | `<unknown>`                  |
|  -8.5% | -39.00µs |        <0.1% |   0.5ms → 0.4ms |             9 |  0.1ms → 46.6µs | `file_put_contents`     | `<unknown>`                  |
|  -7.3% | -24.00µs |        <0.1% |           0.3ms |     710 → 716 |   0.5µs → 0.4µs | `ltrim`                 | `<unknown>`                  |
|  -8.9% | -22.00µs |        <0.1% |           0.2ms |     625 → 631 |           0.4µs | `str_repeat`            | `<unknown>`                  |
|  -1.5% | -18.00µs |         0.1% |           1.2ms |           240 |   5.0µs → 4.9µs | `file_exists`           | `<unknown>`                  |
| -30.8% | -16.00µs |        <0.1% |  0.1ms → 36.0µs |       49 → 48 |   1.1µs → 0.8µs | `microtime`             | `<unknown>`                  |
|  -9.7% | -13.00µs |        <0.1% |           0.1ms |            32 |   4.2µs → 3.8µs | `fclose`                | `<unknown>`                  |
| -59.1% | -13.00µs |        <0.1% |  22.0µs → 9.0µs |            47 |   0.5µs → 0.2µs | `is_numeric`            | `<unknown>`                  |

#### Total CPU time

Means divide by every call, including recursive ones.

##### Regressions

Functions with the largest increase in CPU time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

###### Ours

| Change |    Delta |             % |          CPU time |             Calls |              Mean | Function                | Location                                       |
| -----: | -------: | ------------: | ----------------: | ----------------: | ----------------: | ----------------------- | ---------------------------------------------- |
|  +4.5% | +34.30ms | 75.2% → 76.5% | 763.2ms → 797.5ms |         654 → 660 |             1.2ms | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +2.8% | +28.37ms |         99.4% |     1.01s → 1.04s |                 1 |     1.01s → 1.04s | `doRun`                 | `Composer\Console\Application`                 |
|  +2.8% | +28.19ms |         99.5% |     1.01s → 1.04s |                 1 |     1.01s → 1.04s | `run`                   | `Composer\Console\Application`                 |
|  +2.8% | +28.19ms |         99.5% |     1.01s → 1.04s |                 1 |     1.01s → 1.04s | `run`                   | `Symfony\Component\Console\Application`        |
|  +2.7% | +27.87ms |        100.0% |     1.01s → 1.04s |                 1 |     1.01s → 1.04s | `main()`                | `<unknown>`                                    |
|  +2.7% | +26.54ms | 97.6% → 97.5% |   990.2ms → 1.02s |                 1 |   990.2ms → 1.02s | `doRun`                 | `Symfony\Component\Console\Application`        |
|  +2.7% | +26.42ms | 97.6% → 97.5% |   989.8ms → 1.02s |                 1 |   989.8ms → 1.02s | `doRunCommand`          | `Symfony\Component\Console\Application`        |
|  +3.2% | +26.41ms | 81.5% → 81.9% | 827.2ms → 853.6ms |         654 → 660 |             1.3ms | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +2.7% | +26.39ms | 97.6% → 97.5% |   989.8ms → 1.02s |                 1 |   989.8ms → 1.02s | `run`                   | `Symfony\Component\Console\Command\Command`    |
|  +4.4% | +26.31ms | 58.4% → 59.4% | 592.7ms → 619.0ms | 107,467 → 109,496 |     5.5µs → 5.7µs | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +2.7% | +25.80ms |         94.2% | 955.7ms → 981.5ms |                 1 | 955.7ms → 981.5ms | `dump`                  | `Composer\Autoload\AutoloadGenerator`          |
|  +2.7% | +25.76ms |         94.2% | 956.0ms → 981.8ms |                 1 | 956.0ms → 981.8ms | `execute`               | `Composer\Command\DumpAutoloadCommand`         |
|  +2.9% | +25.26ms | 87.3% → 87.4% | 886.0ms → 911.2ms |                 3 | 295.3ms → 303.7ms | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +4.3% | +22.78ms | 52.4% → 53.2% | 531.8ms → 554.6ms | 110,607 → 112,666 |     4.8µs → 4.9µs | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  +4.3% | +19.49ms | 44.5% → 45.2% | 451.6ms → 471.1ms | 110,607 → 112,666 |     4.1µs → 4.2µs | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
|  +4.5% | +13.44ms | 29.7% → 30.2% | 301.3ms → 314.7ms | 114,742 → 116,846 |     2.6µs → 2.7µs | `match`                 | `Composer\Pcre\Preg`                           |
|  +3.6% |  +4.76ms | 13.0% → 13.1% | 131.9ms → 136.6ms | 114,742 → 116,846 |     1.1µs → 1.2µs | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  +8.1% |  +3.40ms |   4.2% → 4.4% |   42.2ms → 45.6ms | 116,050 → 118,166 |             0.4µs | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  +4.9% |  +2.00ms |   4.0% → 4.1% |   40.6ms → 42.6ms | 110,607 → 112,666 |             0.4µs | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
| +11.4% |  +1.70ms |   1.5% → 1.6% |   14.9ms → 16.6ms |                 3 |     5.0ms → 5.5ms | `find`                  | `Symfony\Component\Console\Application`        |

###### Standard library

| Change |    Delta |            % |        CPU time |             Calls |          Mean | Function         | Location           |
| -----: | -------: | -----------: | --------------: | ----------------: | ------------: | ---------------- | ------------------ |
|  +4.9% |  +1.58ms |  3.2% → 3.3% | 32.5ms → 34.1ms |   92,933 → 94,500 |         0.4µs | `strlen`         | `<unknown>`        |
|  +1.8% |  +0.92ms |         5.1% | 52.0ms → 52.9ms | 116,194 → 118,310 |         0.4µs | `preg_match`     | `<unknown>`        |
|  +2.9% |  +0.34ms |         1.2% | 11.8ms → 12.1ms |   31,418 → 31,859 |         0.4µs | `substr`         | `<unknown>`        |
|  +3.0% |  +0.20ms |         0.6% |   6.5ms → 6.7ms |   16,713 → 16,881 |         0.4µs | `strpos`         | `<unknown>`        |
| +10.2% |  +0.19ms |         0.2% |   1.9ms → 2.1ms |     5,012 → 5,056 |         0.4µs | `current`        | `IteratorIterator` |
|  +1.8% |  +0.19ms |         1.0% | 10.6ms → 10.8ms |     1,319 → 1,331 |         8.1µs | `preg_match_all` | `<unknown>`        |
|  +7.9% |  +0.14ms |         0.2% |   1.8ms → 1.9ms |     4,732 → 4,786 |         0.4µs | `dirname`        | `<unknown>`        |
|  +7.3% |  +0.10ms |         0.1% |   1.3ms → 1.4ms |     3,272 → 3,302 |         0.4µs | `implode`        | `<unknown>`        |
|  +2.8% |  +0.09ms |         0.3% |   3.1ms → 3.2ms |     7,577 → 7,655 |         0.4µs | `strtr`          | `<unknown>`        |
|  +5.5% |  +0.09ms |         0.2% |   1.5ms → 1.6ms |     3,392 → 3,422 |         0.5µs | `explode`        | `<unknown>`        |
| +16.1% |  +0.08ms | <0.1% → 0.1% |   0.5ms → 0.6ms |     1,032 → 1,041 | 0.5µs → 0.6µs | `in_array`       | `<unknown>`        |
| +26.5% |  +0.07ms |        <0.1% |           0.3ms |                45 | 6.1µs → 7.7µs | `preg_replace`   | `<unknown>`        |
| +15.0% |  +0.06ms |        <0.1% |           0.4ms |     1,080 → 1,084 |         0.4µs | `is_array`       | `<unknown>`        |
| +11.6% |  +0.05ms |        <0.1% |           0.5ms |     1,425 → 1,430 | 0.3µs → 0.4µs | `is_object`      | `<unknown>`        |
|  +4.3% |  +0.05ms |         0.1% |           1.2ms |     3,197 → 3,227 |         0.4µs | `is_scalar`      | `<unknown>`        |
| +17.2% | +47.00µs |        <0.1% |           0.3ms |         630 → 633 | 0.4µs → 0.5µs | `assert`         | `<unknown>`        |
|  +9.7% | +43.00µs |        <0.1% |   0.4ms → 0.5ms |         655 → 661 |         0.7µs | `pathinfo`       | `<unknown>`        |
| +15.3% | +40.00µs |        <0.1% |           0.3ms |         654 → 660 | 0.4µs → 0.5µs | `getPathname`    | `SplFileInfo`      |
|  +4.8% | +40.00µs |         0.1% |   0.8ms → 0.9ms |     2,179 → 2,198 |         0.4µs | `key`            | `IteratorIterator` |
|  +6.8% | +38.00µs |         0.1% |           0.6ms |         837 → 844 |         0.7µs | `__construct`    | `SplFileInfo`      |

##### Improvements

Functions with the largest decrease in CPU time spent within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self time on the base or the current side.

| Change |   Delta |           % |        CPU time |         Calls |            Mean | Function                | Location                                                           |
| -----: | ------: | ----------: | --------------: | ------------: | --------------: | ----------------------- | ------------------------------------------------------------------ |
| -22.0% | -8.74ms | 3.9% → 3.0% | 39.7ms → 31.0ms |     654 → 660 |  0.1ms → 46.9µs | `php_strip_whitespace`  | `<unknown>`                                                        |
|  -4.5% | -1.56ms | 3.5% → 3.2% | 35.1ms → 33.5ms | 2,833 → 2,858 | 12.4µs → 11.7µs | `next`                  | `FilterIterator`                                                   |
| -22.8% | -0.78ms |        0.3% |   3.4ms → 2.6ms |     149 → 150 | 23.0µs → 17.6µs | `getChildren`           | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| -26.3% | -0.76ms | 0.3% → 0.2% |   2.9ms → 2.1ms |     149 → 150 | 19.3µs → 14.2µs | `getChildren`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| -28.1% | -0.73ms | 0.3% → 0.2% |   2.6ms → 1.9ms |     152 → 153 | 17.2µs → 12.3µs | `__construct`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| -27.1% | -0.73ms | 0.3% → 0.2% |   2.7ms → 2.0ms |     149 → 150 | 18.1µs → 13.1µs | `getChildren`           | `RecursiveDirectoryIterator`                                       |
| -29.9% | -0.73ms |        0.2% |   2.4ms → 1.7ms |     152 → 153 | 15.9µs → 11.1µs | `__construct`           | `RecursiveDirectoryIterator`                                       |
| -16.8% | -0.54ms |        0.3% |   3.2ms → 2.7ms |            10 |           0.3ms | `proc_open`             | `<unknown>`                                                        |
| -14.3% | -0.50ms |        0.3% |   3.5ms → 3.0ms |     837 → 844 |   4.1µs → 3.5µs | `hasChildren`           | `RecursiveDirectoryIterator`                                       |
|  -9.7% | -0.48ms | 0.5% → 0.4% |   4.9ms → 4.4ms |     837 → 844 |   5.9µs → 5.3µs | `hasChildren`           | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| -11.0% | -0.47ms |        0.4% |   4.3ms → 3.8ms |     837 → 844 |   5.1µs → 4.5µs | `hasChildren`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| -15.2% | -0.43ms | 0.3% → 0.2% |   2.8ms → 2.4ms |             1 |   2.8ms → 2.4ms | `createDownloadManager` | `Composer\Factory`                                                 |
| -13.3% | -0.35ms | 0.3% → 0.2% |   2.6ms → 2.3ms |     675 → 681 |   3.9µs → 3.3µs | `realpath`              | `<unknown>`                                                        |
|  -8.3% | -0.34ms |        0.4% |   4.1ms → 3.8ms |             8 |           0.5ms | `start`                 | `Symfony\Component\Process\Process`                                |
| -24.9% | -0.33ms |        0.1% |   1.3ms → 1.0ms |            10 |           0.1ms | `{closure}`             | `<unknown>`                                                        |
| -20.0% | -0.32ms | 0.2% → 0.1% |   1.6ms → 1.3ms |             1 |   1.6ms → 1.3ms | `guessFossilVersion`    | `Composer\Package\Version\VersionGuesser`                          |
|  -9.8% | -0.21ms |        0.2% |   2.1ms → 1.9ms |             1 |   2.1ms → 1.9ms | `createRepository`      | `Composer\Repository\RepositoryManager`                            |
| -12.5% | -0.21ms | 0.2% → 0.1% |   1.7ms → 1.5ms |             1 |   1.7ms → 1.5ms | `getLoader`             | `ComposerAutoloaderInitComposerPhar1724333316`                     |
| -11.8% | -0.21ms | 0.2% → 0.1% |   1.8ms → 1.5ms |             1 |   1.8ms → 1.5ms | `includeIfExists`       | `<unknown>`                                                        |
|  -9.6% | -0.20ms |        0.2% |   2.1ms → 1.9ms |             1 |   2.1ms → 1.9ms | `createRepos`           | `Composer\Repository\RepositoryFactory`                            |

###### Ours

| Change |   Delta |           % |      CPU time |     Calls |            Mean | Function                    | Location                                                           |
| -----: | ------: | ----------: | ------------: | --------: | --------------: | --------------------------- | ------------------------------------------------------------------ |
| -22.8% | -0.78ms |        0.3% | 3.4ms → 2.6ms | 149 → 150 | 23.0µs → 17.6µs | `getChildren`               | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| -26.3% | -0.76ms | 0.3% → 0.2% | 2.9ms → 2.1ms | 149 → 150 | 19.3µs → 14.2µs | `getChildren`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| -28.1% | -0.73ms | 0.3% → 0.2% | 2.6ms → 1.9ms | 152 → 153 | 17.2µs → 12.3µs | `__construct`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  -9.7% | -0.48ms | 0.5% → 0.4% | 4.9ms → 4.4ms | 837 → 844 |   5.9µs → 5.3µs | `hasChildren`               | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| -11.0% | -0.47ms |        0.4% | 4.3ms → 3.8ms | 837 → 844 |   5.1µs → 4.5µs | `hasChildren`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| -15.2% | -0.43ms | 0.3% → 0.2% | 2.8ms → 2.4ms |         1 |   2.8ms → 2.4ms | `createDownloadManager`     | `Composer\Factory`                                                 |
|  -8.3% | -0.34ms |        0.4% | 4.1ms → 3.8ms |         8 |           0.5ms | `start`                     | `Symfony\Component\Process\Process`                                |
| -24.9% | -0.33ms |        0.1% | 1.3ms → 1.0ms |        10 |           0.1ms | `{closure}`                 | `<unknown>`                                                        |
| -20.0% | -0.32ms | 0.2% → 0.1% | 1.6ms → 1.3ms |         1 |   1.6ms → 1.3ms | `guessFossilVersion`        | `Composer\Package\Version\VersionGuesser`                          |
|  -9.8% | -0.21ms |        0.2% | 2.1ms → 1.9ms |         1 |   2.1ms → 1.9ms | `createRepository`          | `Composer\Repository\RepositoryManager`                            |
| -12.5% | -0.21ms | 0.2% → 0.1% | 1.7ms → 1.5ms |         1 |   1.7ms → 1.5ms | `getLoader`                 | `ComposerAutoloaderInitComposerPhar1724333316`                     |
|  -9.6% | -0.20ms |        0.2% | 2.1ms → 1.9ms |         1 |   2.1ms → 1.9ms | `createRepos`               | `Composer\Repository\RepositoryFactory`                            |
|  -9.5% | -0.20ms |        0.2% | 2.1ms → 1.9ms |         1 |   2.1ms → 1.9ms | `defaultRepos`              | `Composer\Repository\RepositoryFactory`                            |
|  -3.6% | -0.20ms |        0.5% | 5.4ms → 5.2ms |         8 |           0.7ms | `run`                       | `Symfony\Component\Process\Process`                                |
| -12.6% | -0.17ms |        0.1% | 1.4ms → 1.2ms |         3 |   0.5ms → 0.4ms | `validateCaFile`            | `Composer\CaBundle\CaBundle`                                       |
| -11.2% | -0.17ms | 0.2% → 0.1% | 1.5ms → 1.4ms |         2 |   0.8ms → 0.7ms | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle`                                       |
| -11.3% | -0.17ms |        0.1% | 1.5ms → 1.3ms |         2 |           0.7ms | `caFileUsable`              | `Composer\CaBundle\CaBundle`                                       |
| -18.0% | -0.16ms |        0.1% | 0.9ms → 0.7ms |         2 |   0.5ms → 0.4ms | `readFromProcess`           | `Symfony\Component\Console\Terminal`                               |
| -58.9% | -0.16ms |       <0.1% | 0.3ms → 0.1ms |         1 |   0.3ms → 0.1ms | `__construct`               | `JsonSchema\SchemaStorage`                                         |
|  -2.4% | -0.16ms |        0.6% | 6.5ms → 6.3ms |         8 |           0.8ms | `runProcess`                | `Composer\Util\ProcessExecutor`                                    |

###### Standard library

| Change |    Delta |            % |        CPU time |         Calls |            Mean | Function                | Location                     |
| -----: | -------: | -----------: | --------------: | ------------: | --------------: | ----------------------- | ---------------------------- |
| -22.0% |  -8.74ms |  3.9% → 3.0% | 39.7ms → 31.0ms |     654 → 660 |  0.1ms → 46.9µs | `php_strip_whitespace`  | `<unknown>`                  |
|  -4.5% |  -1.56ms |  3.5% → 3.2% | 35.1ms → 33.5ms | 2,833 → 2,858 | 12.4µs → 11.7µs | `next`                  | `FilterIterator`             |
| -27.1% |  -0.73ms |  0.3% → 0.2% |   2.7ms → 2.0ms |     149 → 150 | 18.1µs → 13.1µs | `getChildren`           | `RecursiveDirectoryIterator` |
| -29.9% |  -0.73ms |         0.2% |   2.4ms → 1.7ms |     152 → 153 | 15.9µs → 11.1µs | `__construct`           | `RecursiveDirectoryIterator` |
| -16.8% |  -0.54ms |         0.3% |   3.2ms → 2.7ms |            10 |           0.3ms | `proc_open`             | `<unknown>`                  |
| -14.3% |  -0.50ms |         0.3% |   3.5ms → 3.0ms |     837 → 844 |   4.1µs → 3.5µs | `hasChildren`           | `RecursiveDirectoryIterator` |
| -13.3% |  -0.35ms |  0.3% → 0.2% |   2.6ms → 2.3ms |     675 → 681 |   3.9µs → 3.3µs | `realpath`              | `<unknown>`                  |
| -31.2% |  -0.13ms |        <0.1% |   0.4ms → 0.3ms |            13 | 33.1µs → 22.8µs | `file_get_contents`     | `<unknown>`                  |
|  -6.8% |  -0.12ms |         0.2% |   1.8ms → 1.7ms | 3,198 → 3,228 |   0.6µs → 0.5µs | `preg_replace_callback` | `<unknown>`                  |
| -18.8% |  -0.10ms | 0.1% → <0.1% |   0.6ms → 0.4ms |     837 → 844 |   0.7µs → 0.5µs | `isDir`                 | `SplFileInfo`                |
|  -8.4% |  -0.08ms |         0.1% |   1.0ms → 0.9ms |     837 → 844 |   1.1µs → 1.0µs | `next`                  | `DirectoryIterator`          |
|  -6.8% |  -0.07ms |         0.1% |   1.1ms → 1.0ms |             1 |   1.1ms → 1.0ms | `openssl_x509_parse`    | `<unknown>`                  |
| -10.6% |  -0.07ms |         0.1% |           0.6ms | 1,436 → 1,448 |           0.4µs | `is_int`                | `<unknown>`                  |
| -57.9% |  -0.06ms |        <0.1% |  0.1ms → 40.0µs |             7 |  13.6µs → 5.7µs | `is_readable`           | `<unknown>`                  |
|  -8.5% | -39.00µs |        <0.1% |   0.5ms → 0.4ms |             9 |  0.1ms → 46.6µs | `file_put_contents`     | `<unknown>`                  |
|  -7.3% | -24.00µs |        <0.1% |           0.3ms |     710 → 716 |   0.5µs → 0.4µs | `ltrim`                 | `<unknown>`                  |
|  -8.9% | -22.00µs |        <0.1% |           0.2ms |     625 → 631 |           0.4µs | `str_repeat`            | `<unknown>`                  |
|  -1.5% | -18.00µs |         0.1% |           1.2ms |           240 |   5.0µs → 4.9µs | `file_exists`           | `<unknown>`                  |
| -30.8% | -16.00µs |        <0.1% |  0.1ms → 36.0µs |       49 → 48 |   1.1µs → 0.8µs | `microtime`             | `<unknown>`                  |
|  -9.7% | -13.00µs |        <0.1% |           0.1ms |            32 |   4.2µs → 3.8µs | `fclose`                | `<unknown>`                  |

##### Callers

Callers with the largest change in contribution to each function's total time. Inlining can make caller attribution imprecise.

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |      % |          CPU time |     Calls | Caller        | Location                                   |
| -----: | -------: | -----: | ----------------: | --------: | ------------- | ------------------------------------------ |
|  +4.5% | +34.30ms | 100.0% | 763.2ms → 797.5ms | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `doRun` (`Composer\Console\Application`)

| Change |    Delta |      % |      CPU time | Calls | Caller | Location                                |
| -----: | -------: | -----: | ------------: | ----: | ------ | --------------------------------------- |
|  +2.8% | +28.37ms | 100.0% | 1.01s → 1.04s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |    Delta |      % |      CPU time | Calls | Caller   | Location    |
| -----: | -------: | -----: | ------------: | ----: | -------- | ----------- |
|  +2.8% | +28.19ms | 100.0% | 1.01s → 1.04s |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |      CPU time | Calls | Caller | Location                       |
| -----: | -------: | -----: | ------------: | ----: | ------ | ------------------------------ |
|  +2.8% | +28.19ms | 100.0% | 1.01s → 1.04s |     1 | `run`  | `Composer\Console\Application` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |        CPU time | Calls | Caller  | Location                       |
| -----: | -------: | -----: | --------------: | ----: | ------- | ------------------------------ |
|  +2.7% | +26.54ms | 100.0% | 990.2ms → 1.02s |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |    Delta |      % |        CPU time | Calls | Caller  | Location                                |
| -----: | -------: | -----: | --------------: | ----: | ------- | --------------------------------------- |
|  +2.7% | +26.42ms | 100.0% | 989.8ms → 1.02s |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |    Delta |      % |          CPU time |     Calls | Caller      | Location                                       |
| -----: | -------: | -----: | ----------------: | --------: | ----------- | ---------------------------------------------- |
|  +3.2% | +26.41ms | 100.0% | 827.2ms → 853.6ms | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |    Delta |      % |        CPU time | Calls | Caller         | Location                                |
| -----: | -------: | -----: | --------------: | ----: | -------------- | --------------------------------------- |
|  +2.7% | +26.39ms | 100.0% | 989.8ms → 1.02s |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |     % |          CPU time |             Calls | Caller        | Location                                    |
| -----: | -------: | ----: | ----------------: | ----------------: | ------------- | ------------------------------------------- |
|  +4.5% | +26.35ms | 99.9% | 592.2ms → 618.6ms | 107,437 → 109,466 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  -8.2% | -41.00µs |  0.1% |             0.5ms |                30 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |    Delta |      % |          CPU time | Calls | Caller    | Location                               |
| -----: | -------: | -----: | ----------------: | ----: | --------- | -------------------------------------- |
|  +2.7% | +25.80ms | 100.0% | 955.7ms → 981.5ms |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |    Delta |      % |          CPU time | Calls | Caller | Location                                    |
| -----: | -------: | -----: | ----------------: | ----: | ------ | ------------------------------------------- |
|  +2.7% | +25.76ms | 100.0% | 956.0ms → 981.8ms |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |    Delta |      % |          CPU time | Calls | Caller | Location                              |
| -----: | -------: | -----: | ----------------: | ----: | ------ | ------------------------------------- |
|  +2.9% | +25.26ms | 100.0% | 886.0ms → 911.2ms |     3 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |           % |          CPU time |             Calls | Caller            | Location                                       |
| -----: | -------: | ----------: | ----------------: | ----------------: | ----------------- | ---------------------------------------------- |
|  +4.4% | +22.49ms |       97.1% | 516.3ms → 538.8ms | 107,467 → 109,496 | `match`           | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +2.0% |  +0.25ms | 2.3% → 2.2% |   12.0ms → 12.2ms |     2,485 → 2,509 | `normalizePath`   | `Composer\Util\Filesystem`                     |
|  +1.4% |  +0.05ms |        0.7% |             3.6ms |         654 → 660 | `normalizePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  -3.6% |  -1.00µs |       <0.1% |   28.0µs → 27.0µs |                 1 | `detectIndenting` | `Composer\Json\JsonFile`                       |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |      % |          CPU time |             Calls | Caller                | Location             |
| -----: | -------: | -----: | ----------------: | ----------------: | --------------------- | -------------------- |
|  +4.3% | +19.49ms | 100.0% | 451.6ms → 471.1ms | 110,607 → 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |    Delta |             % |          CPU time |             Calls | Caller              | Location             |
| -----: | -------: | ------------: | ----------------: | ----------------: | ------------------- | -------------------- |
|  +4.5% | +13.14ms | 96.3% → 96.4% | 290.1ms → 303.2ms | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  +2.6% |  +0.30ms |   3.7% → 3.6% |   11.2ms → 11.5ms |     4,135 → 4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |   Delta |      % |          CPU time |             Calls | Caller  | Location             |
| -----: | ------: | -----: | ----------------: | ----------------: | ------- | -------------------- |
|  +3.6% | +4.76ms | 100.0% | 131.9ms → 136.6ms | 114,742 → 116,846 | `match` | `Composer\Pcre\Preg` |

###### `checkOffsetCapture` (`Composer\Pcre\Preg`)

| Change |   Delta |             % |        CPU time |             Calls | Caller     | Location             |
| -----: | ------: | ------------: | --------------: | ----------------: | ---------- | -------------------- |
|  +8.2% | +3.41ms | 98.7% → 98.8% | 41.6ms → 45.0ms | 114,742 → 116,846 | `match`    | `Composer\Pcre\Preg` |
|  -1.3% | -7.00µs |   1.3% → 1.2% |   0.6ms → 0.5ms |     1,308 → 1,320 | `matchAll` | `Composer\Pcre\Preg` |

###### `enforceNonNullMatches` (`Composer\Pcre\Preg`)

| Change |   Delta |      % |        CPU time |             Calls | Caller              | Location             |
| -----: | ------: | -----: | --------------: | ----------------: | ------------------- | -------------------- |
|  +4.9% | +2.00ms | 100.0% | 40.6ms → 42.6ms | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `find` (`Symfony\Component\Console\Application`)

| Change |   Delta |             % |        CPU time | Calls | Caller  | Location                                |
| -----: | ------: | ------------: | --------------: | ----: | ------- | --------------------------------------- |
| +11.0% | +1.63ms | 99.4% → 99.0% | 14.8ms → 16.5ms |     2 | `doRun` | `Composer\Console\Application`          |
| +73.9% | +0.07ms |   0.6% → 1.0% |   0.1ms → 0.2ms |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `strlen` (`<unknown>`)

| Change |   Delta |             % |        CPU time |           Calls | Caller                 | Location                                              |
| -----: | ------: | ------------: | --------------: | --------------: | ---------------------- | ----------------------------------------------------- |
|  +4.8% | +1.51ms | 97.0% → 96.9% | 31.6ms → 33.1ms | 90,259 → 91,802 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`           |
| +13.1% | +0.08ms |   1.9% → 2.1% |   0.6ms → 0.7ms |   1,851 → 1,869 | `findShortestPath`     | `Composer\Util\Filesystem`                            |
|  -2.9% | -8.00µs |          0.8% |           0.3ms |       654 → 660 | `__construct`          | `Composer\ClassMapGenerator\PhpFileCleaner`           |
| -66.7% | -4.00µs |         <0.1% |   6.0µs → 2.0µs |              10 | `formatAndWrap`        | `Symfony\Component\Console\Formatter\OutputFormatter` |
| +75.0% | +3.00µs |         <0.1% |   4.0µs → 7.0µs |              19 | `findShortestPathCode` | `Composer\Util\Filesystem`                            |

###### `preg_match` (`<unknown>`)

|  Change |    Delta |             % |        CPU time |             Calls | Caller           | Location                                                       |
| ------: | -------: | ------------: | --------------: | ----------------: | ---------------- | -------------------------------------------------------------- |
|   +2.3% |  +1.17ms | 96.9% → 97.5% | 50.4ms → 51.5ms | 114,742 → 116,846 | `pregMatch`      | `Composer\Pcre\Preg`                                           |
|  -21.3% |  -0.25ms |   2.3% → 1.8% |   1.2ms → 0.9ms |     1,342 → 1,354 | `isAccepted`     | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  -26.3% | -40.00µs |   0.3% → 0.2% |   0.2ms → 0.1ms |                48 | `validateName`   | `Symfony\Component\Console\Command\Command`                    |
| +114.8% | +31.00µs |          0.1% |  27.0µs → 0.1ms |                 1 | `check`          | `JsonSchema\Constraints\StringConstraint`                      |
|  +27.6% |  +8.00µs |          0.1% | 29.0µs → 37.0µs |                 2 | `parseStability` | `Composer\Semver\VersionParser`                                |

###### `substr` (`<unknown>`)

| Change |    Delta |             % |      CPU time |           Calls | Caller                  | Location                                    |
| -----: | -------: | ------------: | ------------: | --------------: | ----------------------- | ------------------------------------------- |
|  +4.0% |  +0.37ms | 79.9% → 80.7% | 9.4ms → 9.8ms | 25,610 → 26,003 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner` |
| -17.1% | -46.00µs |   2.3% → 1.8% | 0.3ms → 0.2ms |       617 → 623 | `isAbsolutePath`        | `Composer\Util\Filesystem`                  |
|  +7.2% | +18.00µs |   2.1% → 2.2% | 0.2ms → 0.3ms |             668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`             |
|  +2.2% | +16.00µs |          6.3% | 0.7ms → 0.8ms |   1,868 → 1,886 | `normalizePath`         | `Composer\Util\Filesystem`                  |
|  -2.1% | -10.00µs |   4.0% → 3.8% |         0.5ms |   1,234 → 1,246 | `findShortestPath`      | `Composer\Util\Filesystem`                  |

###### `strpos` (`<unknown>`)

| Change |    Delta |             % |      CPU time |         Calls | Caller             | Location                                       |
| -----: | -------: | ------------: | ------------: | ------------: | ------------------ | ---------------------------------------------- |
|  +6.8% |  +0.13ms | 28.6% → 29.6% | 1.9ms → 2.0ms | 4,970 → 5,018 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  +4.0% | +46.00µs | 17.5% → 17.7% | 1.1ms → 1.2ms | 3,100 → 3,130 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
|  +6.6% | +37.00µs |   8.6% → 8.9% |         0.6ms | 1,308 → 1,320 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  -0.9% | -16.00µs | 28.0% → 26.9% |         1.8ms | 4,709 → 4,763 | `findShortestPath` | `Composer\Util\Filesystem`                     |
|  +1.7% | +10.00µs |   9.0% → 8.9% |         0.6ms | 1,308 → 1,320 | `isAbsolutePath`   | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `current` (`IteratorIterator`)

| Change |    Delta |             % |      CPU time |         Calls | Caller      | Location                                                   |
| -----: | -------: | ------------: | ------------: | ------------: | ----------- | ---------------------------------------------------------- |
| +11.3% |  +0.09ms | 43.0% → 43.4% | 0.8ms → 0.9ms | 2,167 → 2,186 | `next`      | `FilterIterator`                                           |
| +13.4% | +36.00µs | 14.1% → 14.5% |         0.3ms |     688 → 694 | `accept`    | `Symfony\Component\Finder\Iterator\FilenameFilterIterator` |
| +14.6% | +34.00µs | 12.2% → 12.7% | 0.2ms → 0.3ms |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator`             |
|  +8.1% | +19.00µs | 12.3% → 12.1% | 0.2ms → 0.3ms |     654 → 660 | `accept`    | `Symfony\Component\Finder\Iterator\PathFilterIterator`     |
|  +4.7% | +16.00µs | 18.0% → 17.1% | 0.3ms → 0.4ms |     837 → 844 | `accept`    | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

###### `preg_match_all` (`<unknown>`)

| Change |   Delta |     % |        CPU time |         Calls | Caller                  | Location                                              |
| -----: | ------: | ----: | --------------: | ------------: | ----------------------- | ----------------------------------------------------- |
|  +1.8% | +0.19ms | 99.1% | 10.5ms → 10.7ms | 1,308 → 1,320 | `matchAll`              | `Composer\Pcre\Preg`                                  |
| -25.0% | -6.00µs |  0.2% | 24.0µs → 18.0µs |             6 | `createStyleFromString` | `Symfony\Component\Console\Formatter\OutputFormatter` |
|  +6.8% | +5.00µs |  0.7% |           0.1ms |             5 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter` |

###### `dirname` (`<unknown>`)

| Change |   Delta |             % |      CPU time |         Calls | Caller                      | Location                     |
| -----: | ------: | ------------: | ------------: | ------------: | --------------------------- | ---------------------------- |
|  +8.0% | +0.14ms | 99.3% → 99.4% | 1.8ms → 1.9ms | 4,709 → 4,763 | `findShortestPath`          | `Composer\Util\Filesystem`   |
| -33.3% | -2.00µs |   0.3% → 0.2% | 6.0µs → 4.0µs |            14 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle` |
|    new | +1.00µs |   0.0% → 0.1% |   0ms → 1.0µs |             1 | `createComposer`            | `Composer\Factory`           |

###### `implode` (`<unknown>`)

|  Change |    Delta |             % |        CPU time |         Calls | Caller                    | Location                                       |
| ------: | -------: | ------------: | --------------: | ------------: | ------------------------- | ---------------------------------------------- |
|   +6.9% |  +0.07ms | 72.4% → 72.1% |           1.0ms | 2,485 → 2,509 | `normalizePath`           | `Composer\Util\Filesystem`                     |
|  +54.8% | +17.00µs |   2.3% → 3.4% | 31.0µs → 48.0µs |            89 | `__construct`             | `Symfony\Component\Console\Input\InputOption`  |
|   +3.8% | +12.00µs | 23.7% → 23.0% |           0.3ms |     654 → 660 | `normalizePath`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +500.0% |  +5.00µs |   0.1% → 0.4% |   1.0µs → 6.0µs |             2 | `dump`                    | `Composer\Autoload\AutoloadGenerator`          |
|  -25.0% |  -2.00µs |   0.6% → 0.4% |   8.0µs → 6.0µs |            19 | `getPropertyPathAsString` | `JsonSchema\Entity\JsonPointer`                |

###### `strtr` (`<unknown>`)

| Change |    Delta |             % |      CPU time |         Calls | Caller                  | Location                                       |
| -----: | -------: | ------------: | ------------: | ------------: | ----------------------- | ---------------------------------------------- |
| +17.3% | +43.00µs |   8.0% → 9.2% | 0.2ms → 0.3ms |     654 → 660 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +1.9% | +24.00µs | 40.3% → 39.9% | 1.2ms → 1.3ms | 3,475 → 3,517 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
| +15.4% | +20.00µs |   4.2% → 4.7% | 0.1ms → 0.2ms |           227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                |
|  -5.4% | -16.00µs |   9.6% → 8.8% |         0.3ms |     619 → 625 | `addClass`              | `Composer\ClassMapGenerator\ClassMap`          |
|  +1.5% | +15.00µs | 31.8% → 31.4% |         1.0ms | 2,485 → 2,509 | `normalizePath`         | `Composer\Util\Filesystem`                     |

###### `explode` (`<unknown>`)

|  Change |    Delta |             % |        CPU time |         Calls | Caller                | Location                                          |
| ------: | -------: | ------------: | --------------: | ------------: | --------------------- | ------------------------------------------------- |
|   +5.3% |  +0.06ms | 68.9% → 68.7% |           1.1ms | 2,485 → 2,509 | `normalizePath`       | `Composer\Util\Filesystem`                        |
|  +22.2% | +16.00µs |   4.7% → 5.4% |           0.1ms |           194 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition` |
|   +3.7% | +14.00µs | 24.4% → 23.9% |           0.4ms |     654 → 660 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`    |
|  -14.3% |  -2.00µs |   0.9% → 0.7% | 14.0µs → 12.0µs |            23 | `decodePropertyPaths` | `JsonSchema\Entity\JsonPointer`                   |
| +100.0% |  +1.00µs |          0.1% |   1.0µs → 2.0µs |             2 | `__construct`         | `Symfony\Component\Console\Command\Command`       |

###### `in_array` (`<unknown>`)

|  Change |    Delta |             % |        CPU time |     Calls | Caller               | Location                                       |
| ------: | -------: | ------------: | --------------: | --------: | -------------------- | ---------------------------------------------- |
|  +14.2% | +48.00µs | 68.3% → 67.2% |   0.3ms → 0.4ms | 657 → 663 | `scanPaths`          | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +107.1% | +15.00µs |   2.8% → 5.0% | 14.0µs → 29.0µs |        44 | `validateProperties` | `JsonSchema\Constraints\ObjectConstraint`      |
|  +25.8% |  +8.00µs |   6.3% → 6.8% | 31.0µs → 39.0µs |        66 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput`   |
|   +9.7% |  +7.00µs | 14.5% → 13.7% |           0.1ms |       192 | `start`              | `Symfony\Component\Process\Process`            |
|  -85.7% |  -6.00µs |   1.4% → 0.2% |   7.0µs → 1.0µs |        12 | `getParameterOption` | `Symfony\Component\Console\Input\ArrayInput`   |

###### `preg_replace` (`<unknown>`)

|  Change |    Delta |             % |        CPU time | Calls | Caller           | Location                        |
| ------: | -------: | ------------: | --------------: | ----: | ---------------- | ------------------------------- |
| +108.3% | +39.00µs | 13.1% → 21.6% |  36.0µs → 0.1ms |    36 | `normalizePath`  | `JsonSchema\Uri\UriResolver`    |
| +177.8% | +16.00µs |   3.3% → 7.2% |  9.0µs → 25.0µs |     2 | `parseStability` | `Composer\Semver\VersionParser` |
|   +5.9% |  +9.00µs | 55.3% → 46.3% |           0.2ms |     4 | `replace`        | `Composer\Pcre\Preg`            |
|  +13.6% |  +8.00µs | 21.5% → 19.3% |           0.1ms |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle`    |
|   +5.3% |  +1.00µs |   6.9% → 5.7% | 19.0µs → 20.0µs |     2 | `translate`      | `JsonSchema\Uri\UriRetriever`   |

###### `is_array` (`<unknown>`)

| Change |    Delta |             % |       CPU time |     Calls | Caller        | Location                                      |
| -----: | -------: | ------------: | -------------: | --------: | ------------- | --------------------------------------------- |
| +13.1% | +31.00µs | 62.2% → 61.2% |  0.2ms → 0.3ms | 705 → 709 | `expandRefs`  | `JsonSchema\SchemaStorage`                    |
| +48.6% | +17.00µs |  9.2% → 11.9% | 35.0µs → 0.1ms |        89 | `__construct` | `Symfony\Component\Console\Input\InputOption` |
| +45.7% | +16.00µs |  9.2% → 11.6% | 35.0µs → 0.1ms |       100 | `getProperty` | `JsonSchema\Constraints\ObjectConstraint`     |
| -60.0% |  -6.00µs |   2.6% → 0.9% | 10.0µs → 4.0µs |        13 | `setAliases`  | `Symfony\Component\Console\Command\Command`   |
| -66.7% |  -2.00µs |   0.8% → 0.2% |  3.0µs → 1.0µs |         5 | `check`       | `JsonSchema\Constraints\TypeConstraint`       |

###### `is_object` (`<unknown>`)

| Change |   Delta |             % |        CPU time |         Calls | Caller             | Location                                          |
| -----: | ------: | ------------: | --------------: | ------------: | ------------------ | ------------------------------------------------- |
| +14.5% | +0.05ms | 75.3% → 77.3% |   0.3ms → 0.4ms | 1,056 → 1,061 | `expandRefs`       | `JsonSchema\SchemaStorage`                        |
| -21.9% | -7.00µs |   7.0% → 4.9% | 32.0µs → 25.0µs |           100 | `getProperty`      | `JsonSchema\Constraints\ObjectConstraint`         |
| +63.6% | +7.00µs |   2.4% → 3.5% | 11.0µs → 18.0µs |            45 | `isObject`         | `JsonSchema\Constraints\TypeCheck\LooseTypeCheck` |
| +36.8% | +7.00µs |   4.2% → 5.1% | 19.0µs → 26.0µs |            53 | `resolveRefSchema` | `JsonSchema\SchemaStorage`                        |
| -33.3% | -5.00µs |   3.3% → 2.0% | 15.0µs → 10.0µs |            45 | `check`            | `JsonSchema\Constraints\UndefinedConstraint`      |

###### `is_scalar` (`<unknown>`)

|  Change |   Delta |           % |    CPU time |         Calls | Caller            | Location                              |
| ------: | ------: | ----------: | ----------: | ------------: | ----------------- | ------------------------------------- |
|   +4.2% | +0.05ms |       99.8% |       1.2ms | 3,191 → 3,221 | `replaceCallback` | `Composer\Pcre\Preg`                  |
|     new | +3.00µs | 0.0% → 0.2% | 0ms → 3.0µs |             4 | `replace`         | `Composer\Pcre\Preg`                  |
| removed | -1.00µs | 0.1% → 0.0% | 1.0µs → 0ms |             1 | `createObject`    | `Composer\Package\Loader\ArrayLoader` |
| removed | -1.00µs | 0.1% → 0.0% | 1.0µs → 0ms |             1 | `getBranchAlias`  | `Composer\Package\Loader\ArrayLoader` |

###### `assert` (`<unknown>`)

|  Change |    Delta |             % |       CPU time |     Calls | Caller        | Location                                   |
| ------: | -------: | ------------: | -------------: | --------: | ------------- | ------------------------------------------ |
|  +14.4% | +39.00µs | 98.5% → 96.3% |          0.3ms | 620 → 626 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |
| +900.0% |  +9.00µs |   0.4% → 3.1% | 1.0µs → 10.0µs |         1 | `__construct` | `Composer\Repository\ComposerRepository`   |
|  -50.0% |  -1.00µs |   0.7% → 0.3% |  2.0µs → 1.0µs |         4 | `safeCopy`    | `Composer\Util\Filesystem`                 |

###### `pathinfo` (`<unknown>`)

| Change |    Delta |     % |      CPU time |     Calls | Caller      | Location                                       |
| -----: | -------: | ----: | ------------: | --------: | ----------- | ---------------------------------------------- |
|  +9.8% | +43.00µs | 99.8% | 0.4ms → 0.5ms | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `getPathname` (`SplFileInfo`)

| Change |    Delta |      % | CPU time |     Calls | Caller      | Location                                       |
| -----: | -------: | -----: | -------: | --------: | ----------- | ---------------------------------------------- |
| +15.3% | +40.00µs | 100.0% |    0.3ms | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `key` (`IteratorIterator`)

| Change |    Delta |             % |      CPU time |         Calls | Caller   | Location         |
| -----: | -------: | ------------: | ------------: | ------------: | -------- | ---------------- |
|  +5.0% | +42.00µs | 99.5% → 99.8% | 0.8ms → 0.9ms | 2,167 → 2,186 | `next`   | `FilterIterator` |
| -50.0% |  -2.00µs |   0.5% → 0.2% | 4.0µs → 2.0µs |            12 | `rewind` | `FilterIterator` |

###### `__construct` (`SplFileInfo`)

| Change |    Delta |      % | CPU time |     Calls | Caller        | Location                               |
| -----: | -------: | -----: | -------: | --------: | ------------- | -------------------------------------- |
|  +6.8% | +38.00µs | 100.0% |    0.6ms | 837 → 844 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |

###### `php_strip_whitespace` (`<unknown>`)

| Change |   Delta |      % |        CPU time |     Calls | Caller        | Location                                   |
| -----: | ------: | -----: | --------------: | --------: | ------------- | ------------------------------------------ |
| -22.0% | -8.74ms | 100.0% | 39.7ms → 31.0ms | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `next` (`FilterIterator`)

| Change |   Delta |             % |        CPU time |         Calls | Caller      | Location                                       |
| -----: | ------: | ------------: | --------------: | ------------: | ----------- | ---------------------------------------------- |
|  -6.0% | -1.82ms | 86.7% → 85.3% | 30.4ms → 28.6ms | 2,179 → 2,198 | `next`      | `FilterIterator`                               |
|  -4.5% | -1.56ms |        100.0% | 35.1ms → 33.5ms |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `getChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |   Delta |             % |      CPU time |     Calls | Caller   | Location         |
| -----: | ------: | ------------: | ------------: | --------: | -------- | ---------------- |
| -23.3% | -0.79ms | 98.5% → 97.8% | 3.4ms → 2.6ms | 146 → 147 | `next`   | `FilterIterator` |
| +11.5% | +6.00µs |   1.5% → 2.2% |         0.1ms |         3 | `rewind` | `FilterIterator` |

###### `getChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |   Delta |      % |      CPU time |     Calls | Caller        | Location                                                           |
| -----: | ------: | -----: | ------------: | --------: | ------------- | ------------------------------------------------------------------ |
| -26.3% | -0.76ms | 100.0% | 2.9ms → 2.1ms | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `__construct` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |   Delta |             % |      CPU time |     Calls | Caller              | Location                          |
| -----: | ------: | ------------: | ------------: | --------: | ------------------- | --------------------------------- |
| -29.3% | -0.74ms | 97.1% → 95.5% | 2.5ms → 1.8ms | 149 → 150 | `getChildren`       | `RecursiveDirectoryIterator`      |
| +11.8% | +9.00µs |   2.9% → 4.5% |         0.1ms |         3 | `searchInDirectory` | `Symfony\Component\Finder\Finder` |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |   Delta |      % |      CPU time |     Calls | Caller        | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| -27.1% | -0.73ms | 100.0% | 2.7ms → 2.0ms | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `__construct` (`RecursiveDirectoryIterator`)

| Change |   Delta |      % |      CPU time |     Calls | Caller        | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| -29.9% | -0.73ms | 100.0% | 2.4ms → 1.7ms | 152 → 153 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `proc_open` (`<unknown>`)

| Change |   Delta |             % |      CPU time | Calls | Caller            | Location                             |
| -----: | ------: | ------------: | ------------: | ----: | ----------------- | ------------------------------------ |
| -14.9% | -0.37ms | 76.4% → 78.2% | 2.4ms → 2.1ms |     8 | `start`           | `Symfony\Component\Process\Process`  |
| -22.9% | -0.17ms | 23.6% → 21.8% | 0.8ms → 0.6ms |     2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

###### `hasChildren` (`RecursiveDirectoryIterator`)

| Change |   Delta |      % |      CPU time |     Calls | Caller        | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| -14.3% | -0.50ms | 100.0% | 3.5ms → 3.0ms | 837 → 844 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `hasChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |   Delta |             % |        CPU time |     Calls | Caller   | Location         |
| -----: | ------: | ------------: | --------------: | --------: | -------- | ---------------- |
| -10.0% | -0.49ms | 99.4% → 99.1% |   4.9ms → 4.4ms | 831 → 838 | `next`   | `FilterIterator` |
| +28.1% | +9.00µs |   0.6% → 0.9% | 32.0µs → 41.0µs |         6 | `rewind` | `FilterIterator` |

###### `hasChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |   Delta |      % |      CPU time |     Calls | Caller        | Location                                                           |
| -----: | ------: | -----: | ------------: | --------: | ------------- | ------------------------------------------------------------------ |
| -11.0% | -0.47ms | 100.0% | 4.3ms → 3.8ms | 837 → 844 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `createDownloadManager` (`Composer\Factory`)

| Change |   Delta |      % |      CPU time | Calls | Caller           | Location           |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ------------------ |
| -15.2% | -0.43ms | 100.0% | 2.8ms → 2.4ms |     1 | `createComposer` | `Composer\Factory` |

###### `realpath` (`<unknown>`)

| Change |    Delta |             % |       CPU time |     Calls | Caller          | Location                                                  |
| -----: | -------: | ------------: | -------------: | --------: | --------------- | --------------------------------------------------------- |
| -12.8% |  -0.33ms | 98.4% → 98.9% |  2.6ms → 2.3ms | 657 → 663 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator`            |
| -91.7% | -11.00µs |  0.5% → <0.1% | 12.0µs → 1.0µs |         1 | `configure`     | `Symfony\Component\Console\Command\DumpCompletionCommand` |
| -50.0% |  -3.00µs |   0.2% → 0.1% |  6.0µs → 3.0µs |         4 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`                     |
| -22.2% |  -2.00µs |          0.3% |  9.0µs → 7.0µs |         6 | `dump`          | `Composer\Autoload\AutoloadGenerator`                     |
| -28.6% |  -2.00µs |   0.3% → 0.2% |  7.0µs → 5.0µs |         1 | `translate`     | `JsonSchema\Uri\UriRetriever`                             |

###### `start` (`Symfony\Component\Process\Process`)

| Change |   Delta |      % |      CPU time | Calls | Caller | Location                            |
| -----: | ------: | -----: | ------------: | ----: | ------ | ----------------------------------- |
|  -8.3% | -0.34ms | 100.0% | 4.1ms → 3.8ms |     8 | `run`  | `Symfony\Component\Process\Process` |

###### `{closure}` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller      | Location                                       |
| -----: | ------: | -----: | ------------: | ----: | ----------- | ---------------------------------------------- |
| -24.9% | -0.33ms | 100.0% | 1.3ms → 1.0ms |    10 | `getLoader` | `ComposerAutoloaderInitComposerPhar1724333316` |

###### `guessFossilVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |   Delta |      % |      CPU time | Calls | Caller         | Location                                  |
| -----: | ------: | -----: | ------------: | ----: | -------------- | ----------------------------------------- |
| -20.0% | -0.32ms | 100.0% | 1.6ms → 1.3ms |     1 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |

###### `createRepository` (`Composer\Repository\RepositoryManager`)

| Change |   Delta |      % |      CPU time | Calls | Caller        | Location                                |
| -----: | ------: | -----: | ------------: | ----: | ------------- | --------------------------------------- |
|  -9.8% | -0.21ms | 100.0% | 2.1ms → 1.9ms |     1 | `createRepos` | `Composer\Repository\RepositoryFactory` |

###### `getLoader` (`ComposerAutoloaderInitComposerPhar1724333316`)

| Change |   Delta |      % |      CPU time | Calls | Caller            | Location    |
| -----: | ------: | -----: | ------------: | ----: | ----------------- | ----------- |
| -12.5% | -0.21ms | 100.0% | 1.7ms → 1.5ms |     1 | `includeIfExists` | `<unknown>` |

###### `includeIfExists` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller   | Location    |
| -----: | ------: | -----: | ------------: | ----: | -------- | ----------- |
| -11.8% | -0.21ms | 100.0% | 1.8ms → 1.5ms |     1 | `main()` | `<unknown>` |

###### `createRepos` (`Composer\Repository\RepositoryFactory`)

| Change |   Delta |      % |      CPU time | Calls | Caller         | Location                                |
| -----: | ------: | -----: | ------------: | ----: | -------------- | --------------------------------------- |
|  -9.6% | -0.20ms | 100.0% | 2.1ms → 1.9ms |     1 | `defaultRepos` | `Composer\Repository\RepositoryFactory` |

###### `defaultRepos` (`Composer\Repository\RepositoryFactory`)

| Change |   Delta |      % |      CPU time | Calls | Caller | Location                                    |
| -----: | ------: | -----: | ------------: | ----: | ------ | ------------------------------------------- |
|  -9.5% | -0.20ms | 100.0% | 2.1ms → 1.9ms |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `run` (`Symfony\Component\Process\Process`)

| Change |   Delta |      % |      CPU time | Calls | Caller       | Location                        |
| -----: | ------: | -----: | ------------: | ----: | ------------ | ------------------------------- |
|  -3.6% | -0.20ms | 100.0% | 5.4ms → 5.2ms |     8 | `runProcess` | `Composer\Util\ProcessExecutor` |

###### `validateCaFile` (`Composer\CaBundle\CaBundle`)

| Change |   Delta |     % |      CPU time | Calls | Caller         | Location                     |
| -----: | ------: | ----: | ------------: | ----: | -------------- | ---------------------------- |
| -12.6% | -0.17ms | 99.9% | 1.4ms → 1.2ms |     1 | `caFileUsable` | `Composer\CaBundle\CaBundle` |

###### `getSystemCaRootBundlePath` (`Composer\CaBundle\CaBundle`)

| Change |   Delta |      % |      CPU time | Calls | Caller           | Location                             |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ------------------------------------ |
| -11.2% | -0.17ms | 100.0% | 1.5ms → 1.4ms |     2 | `getTlsDefaults` | `Composer\Util\StreamContextFactory` |

###### `caFileUsable` (`Composer\CaBundle\CaBundle`)

| Change |   Delta |      % |      CPU time | Calls | Caller                      | Location                     |
| -----: | ------: | -----: | ------------: | ----: | --------------------------- | ---------------------------- |
| -11.3% | -0.17ms | 100.0% | 1.5ms → 1.3ms |     2 | `getSystemCaRootBundlePath` | `Composer\CaBundle\CaBundle` |

###### `readFromProcess` (`Symfony\Component\Console\Terminal`)

| Change |   Delta |      % |      CPU time | Calls | Caller           | Location                             |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ------------------------------------ |
| -18.0% | -0.16ms | 100.0% | 0.9ms → 0.7ms |     2 | `getSttyColumns` | `Symfony\Component\Console\Terminal` |

###### `__construct` (`JsonSchema\SchemaStorage`)

| Change |   Delta |      % |      CPU time | Calls | Caller        | Location                         |
| -----: | ------: | -----: | ------------: | ----: | ------------- | -------------------------------- |
| -58.9% | -0.16ms | 100.0% | 0.3ms → 0.1ms |     1 | `__construct` | `JsonSchema\Constraints\Factory` |

###### `runProcess` (`Composer\Util\ProcessExecutor`)

| Change |   Delta |      % |      CPU time | Calls | Caller      | Location                        |
| -----: | ------: | -----: | ------------: | ----: | ----------- | ------------------------------- |
|  -2.4% | -0.16ms | 100.0% | 6.5ms → 6.3ms |     8 | `doExecute` | `Composer\Util\ProcessExecutor` |

###### `file_get_contents` (`<unknown>`)

|  Change |    Delta |             % |        CPU time | Calls | Caller                       | Location                                    |
| ------: | -------: | ------------: | --------------: | ----: | ---------------------------- | ------------------------------------------- |
|  -51.7% |  -0.11ms | 49.1% → 34.5% |   0.2ms → 0.1ms |     1 | `validateCaFile`             | `Composer\CaBundle\CaBundle`                |
|  -73.2% | -30.00µs |   9.5% → 3.7% | 41.0µs → 11.0µs |     1 | `read`                       | `Composer\Json\JsonFile`                    |
|  -27.5% | -28.00µs | 23.7% → 25.0% |           0.1ms |     6 | `call`                       | `Composer\Util\Silencer`                    |
| +107.1% | +15.00µs |   3.3% → 9.8% | 14.0µs → 29.0µs |     1 | `Composer\Console\{closure}` | `Composer\Console\Application`              |
|  +35.3% | +12.00µs |  7.9% → 15.5% | 34.0µs → 46.0µs |     1 | `retrieve`                   | `JsonSchema\Uri\Retrievers\FileGetContents` |

###### `preg_replace_callback` (`<unknown>`)

| Change |   Delta |             % |      CPU time |         Calls | Caller                | Location                            |
| -----: | ------: | ------------: | ------------: | ------------: | --------------------- | ----------------------------------- |
|  -6.7% | -0.12ms | 96.2% → 96.3% | 1.8ms → 1.6ms | 3,191 → 3,221 | `replaceCallback`     | `Composer\Pcre\Preg`                |
|  -8.7% | -6.00µs |   3.8% → 3.7% |         0.1ms |             7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `isDir` (`SplFileInfo`)

| Change |   Delta |      % |      CPU time |     Calls | Caller   | Location                                                   |
| -----: | ------: | -----: | ------------: | --------: | -------- | ---------------------------------------------------------- |
| -18.8% | -0.10ms | 100.0% | 0.6ms → 0.4ms | 837 → 844 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

###### `next` (`DirectoryIterator`)

| Change |   Delta |      % |      CPU time |     Calls | Caller | Location                                                       |
| -----: | ------: | -----: | ------------: | --------: | ------ | -------------------------------------------------------------- |
|  -8.4% | -0.08ms | 100.0% | 1.0ms → 0.9ms | 837 → 844 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `openssl_x509_parse` (`<unknown>`)

| Change |   Delta |      % |      CPU time | Calls | Caller           | Location                     |
| -----: | ------: | -----: | ------------: | ----: | ---------------- | ---------------------------- |
|  -6.8% | -0.07ms | 100.0% | 1.1ms → 1.0ms |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle` |

###### `is_int` (`<unknown>`)

|  Change |   Delta |             % |        CPU time |         Calls | Caller                   | Location                                     |
| ------: | ------: | ------------: | --------------: | ------------: | ------------------------ | -------------------------------------------- |
|  -13.8% | -0.08ms | 90.8% → 87.6% |   0.6ms → 0.5ms | 1,308 → 1,320 | `matchAll`               | `Composer\Pcre\Preg`                         |
|  +62.5% | +5.00µs |   1.3% → 2.3% |  8.0µs → 13.0µs |            24 | `getParameterOption`     | `Symfony\Component\Console\Input\ArrayInput` |
| +100.0% | +2.00µs |   0.3% → 0.7% |   2.0µs → 4.0µs |             5 | `__construct`            | `Symfony\Component\Console\Helper\HelperSet` |
| +200.0% | +2.00µs |   0.2% → 0.5% |   1.0µs → 3.0µs |             1 | `generateRepositoryName` | `Composer\Repository\RepositoryFactory`      |
|   +5.3% | +1.00µs |   3.0% → 3.5% | 19.0µs → 20.0µs |            27 | `Seld\Signal\{closure}`  | `Seld\Signal\SignalHandler`                  |

###### `is_readable` (`<unknown>`)

| Change |   Delta |             % |       CPU time | Calls | Caller       | Location                     |
| -----: | ------: | ------------: | -------------: | ----: | ------------ | ---------------------------- |
| -58.7% | -0.05ms | 96.8% → 95.0% | 0.1ms → 38.0µs |     6 | `isReadable` | `Composer\Util\Filesystem`   |
| -33.3% | -1.00µs |   3.2% → 5.0% |  3.0µs → 2.0µs |     1 | `isReadable` | `Composer\CaBundle\CaBundle` |

###### `file_put_contents` (`<unknown>`)

| Change |    Delta |             % |      CPU time | Calls | Caller                       | Location                       |
| -----: | -------: | ------------: | ------------: | ----: | ---------------------------- | ------------------------------ |
| -24.0% |  -0.07ms | 67.2% → 55.8% | 0.3ms → 0.2ms |     6 | `filePutContentsIfModified`  | `Composer\Util\Filesystem`     |
| +62.3% | +38.00µs | 13.3% → 23.6% |         0.1ms |     2 | `call`                       | `Composer\Util\Silencer`       |
|  -3.4% |  -3.00µs | 19.4% → 20.5% |         0.1ms |     1 | `Composer\Console\{closure}` | `Composer\Console\Application` |

###### `ltrim` (`<unknown>`)

| Change |    Delta |             % |        CPU time |     Calls | Caller          | Location                                      |
| -----: | -------: | ------------: | --------------: | --------: | --------------- | --------------------------------------------- |
|  -8.5% | -23.00µs | 82.6% → 81.6% |   0.3ms → 0.2ms | 620 → 626 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`    |
|  -5.1% |  -2.00µs | 11.9% → 12.2% | 39.0µs → 37.0µs |        89 | `__construct`   | `Symfony\Component\Console\Input\InputOption` |
|  +5.6% |  +1.00µs |   5.5% → 6.3% | 18.0µs → 19.0µs |         1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`         |

###### `str_repeat` (`<unknown>`)

| Change |    Delta |             % |      CPU time |     Calls | Caller                 | Location                   |
| -----: | -------: | ------------: | ------------: | --------: | ---------------------- | -------------------------- |
|  -9.5% | -23.00µs | 98.8% → 98.2% |         0.2ms | 617 → 623 | `findShortestPath`     | `Composer\Util\Filesystem` |
| +33.3% |  +1.00µs |   1.2% → 1.8% | 3.0µs → 4.0µs |         8 | `findShortestPathCode` | `Composer\Util\Filesystem` |

###### `file_exists` (`<unknown>`)

|  Change |    Delta |             % |        CPU time | Calls | Caller                  | Location                              |
| ------: | -------: | ------------: | --------------: | ----: | ----------------------- | ------------------------------------- |
|     new | +32.00µs |   0.0% → 2.7% |    0ms → 32.0µs | 0 → 1 | `isDocker`              | `Composer\Util\Platform`              |
| removed | -24.00µs |   2.0% → 0.0% |    24.0µs → 0ms | 1 → 0 | `doRun`                 | `Composer\Console\Application`        |
|   -1.9% | -21.00µs | 92.0% → 91.6% |           1.1ms |   225 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`       |
| +316.7% | +19.00µs |   0.5% → 2.1% |  6.0µs → 25.0µs |     3 | `createConfig`          | `Composer\Factory`                    |
|  -53.6% | -15.00µs |   2.4% → 1.1% | 28.0µs → 13.0µs |     3 | `dump`                  | `Composer\Autoload\AutoloadGenerator` |

###### `microtime` (`<unknown>`)

|  Change |    Delta |             % |        CPU time | Calls | Caller                       | Location                            |
| ------: | -------: | ------------: | --------------: | ----: | ---------------------------- | ----------------------------------- |
| removed | -18.00µs |  34.6% → 0.0% |    18.0µs → 0ms | 1 → 0 | `Composer\Console\{closure}` | `Composer\Console\Application`      |
| +160.0% |  +8.00µs |  9.6% → 36.1% |  5.0µs → 13.0µs |     8 | `start`                      | `Symfony\Component\Process\Process` |
|  -15.8% |  -3.00µs | 36.5% → 44.4% | 19.0µs → 16.0µs |    24 | `checkTimeout`               | `Symfony\Component\Process\Process` |
|  -40.0% |  -2.00µs |   9.6% → 8.3% |   5.0µs → 3.0µs |     8 | `addErrorOutput`             | `Symfony\Component\Process\Process` |
|  -20.0% |  -1.00µs |  9.6% → 11.1% |   5.0µs → 4.0µs |     8 | `stop`                       | `Symfony\Component\Process\Process` |

###### `fclose` (`<unknown>`)

| Change |    Delta |             % |        CPU time | Calls | Caller            | Location                                        |
| -----: | -------: | ------------: | --------------: | ----: | ----------------- | ----------------------------------------------- |
| -33.3% | -13.00µs | 29.1% → 21.5% | 39.0µs → 26.0µs |     8 | `write`           | `Symfony\Component\Process\Pipes\AbstractPipes` |
|  +3.4% |  +2.00µs | 43.3% → 49.6% |           0.1ms |    16 | `readAndWrite`    | `Symfony\Component\Process\Pipes\UnixPipes`     |
|  -6.3% |  -2.00µs | 23.9% → 24.8% | 32.0µs → 30.0µs |     4 | `readFromProcess` | `Symfony\Component\Console\Terminal`            |

##### Callees

Callees with the largest change in contribution to each function's total time. Inlining can make callee attribution imprecise.

###### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |     % |          CPU time |             Calls | Callee       | Location                                    |
| -----: | -------: | ----: | ----------------: | ----------------: | ------------ | ------------------------------------------- |
|  +4.5% | +26.35ms | 77.6% | 592.2ms → 618.6ms | 107,437 → 109,466 | `match`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +4.8% |  +1.51ms |  4.1% |   31.6ms → 33.1ms |   90,259 → 91,802 | `strlen`     | `<unknown>`                                 |
|  +4.0% |  +0.37ms |  1.2% |     9.4ms → 9.8ms |   25,610 → 26,003 | `substr`     | `<unknown>`                                 |
|  +2.0% |  +0.35ms |  2.2% |   17.0ms → 17.4ms |   23,541 → 23,586 | `skipString` | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +4.9% |  +0.12ms |  0.3% |     2.3ms → 2.5ms |         599 → 602 | `isMatch`    | `Composer\Pcre\Preg`                        |

###### `doRun` (`Composer\Console\Application`)

| Change |    Delta |             % |        CPU time | Calls | Callee      | Location                                |
| -----: | -------: | ------------: | --------------: | ----: | ----------- | --------------------------------------- |
|  +2.7% | +26.54ms | 98.2% → 98.1% | 990.2ms → 1.02s |     1 | `doRun`     | `Symfony\Component\Console\Application` |
| +11.0% |  +1.63ms |   1.5% → 1.6% | 14.8ms → 16.5ms |     2 | `find`      | `Symfony\Component\Console\Application` |
|  +3.8% |  +0.09ms |          0.2% |   2.4ms → 2.5ms |     9 | `loadClass` | `Composer\Autoload\ClassLoader`         |
| +20.2% | +43.00µs |         <0.1% |   0.2ms → 0.3ms |     2 | `call`      | `Composer\Util\Silencer`                |
|    new | +40.00µs |  0.0% → <0.1% |    0ms → 40.0µs | 0 → 1 | `isDocker`  | `Composer\Util\Platform`                |

###### `run` (`Composer\Console\Application`)

| Change |    Delta |      % |      CPU time | Calls | Callee | Location                                |
| -----: | -------: | -----: | ------------: | ----: | ------ | --------------------------------------- |
|  +2.8% | +28.19ms | 100.0% | 1.01s → 1.04s |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |    Delta |            % |       CPU time | Calls | Callee                  | Location                                |
| -----: | -------: | -----------: | -------------: | ----: | ----------------------- | --------------------------------------- |
|  +2.8% | +28.37ms |        99.9% |  1.01s → 1.04s |     1 | `doRun`                 | `Composer\Console\Application`          |
| -28.5% |  -0.13ms |        <0.1% |  0.5ms → 0.3ms |     1 | `getWidth`              | `Symfony\Component\Console\Terminal`    |
| -20.7% | -28.00µs |        <0.1% |          0.1ms |     1 | `configureIO`           | `Symfony\Component\Console\Application` |
|  -5.1% | -26.00µs | 0.1% → <0.1% |          0.5ms |     1 | `getHeight`             | `Symfony\Component\Console\Terminal`    |
| -58.3% |  -7.00µs |        <0.1% | 12.0µs → 5.0µs |     2 | `set_exception_handler` | `<unknown>`                             |

###### `main()` (`<unknown>`)

| Change |    Delta |           % |      CPU time | Calls | Callee            | Location                                     |
| -----: | -------: | ----------: | ------------: | ----: | ----------------- | -------------------------------------------- |
|  +2.8% | +28.19ms |       99.5% | 1.01s → 1.04s |     1 | `run`             | `Composer\Console\Application`               |
| -11.8% |  -0.21ms | 0.2% → 0.1% | 1.8ms → 1.5ms |     1 | `includeIfExists` | `<unknown>`                                  |
|  -9.6% |  -0.18ms |        0.2% | 1.9ms → 1.7ms |     3 | `loadClass`       | `Composer\Autoload\ClassLoader`              |
|  +9.7% |  +0.08ms |        0.1% | 0.9ms → 1.0ms |     1 | `__construct`     | `Composer\Console\Application`               |
|  -6.5% | -11.00µs |       <0.1% |         0.2ms |     1 | `__construct`     | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |    Delta |              % |        CPU time | Calls | Callee               | Location                                     |
| -----: | -------: | -------------: | --------------: | ----: | -------------------- | -------------------------------------------- |
|  +2.7% | +26.42ms | 100.0% → 99.9% | 989.8ms → 1.02s |     1 | `doRunCommand`       | `Symfony\Component\Console\Application`      |
| +73.9% |  +0.07ms |          <0.1% |   0.1ms → 0.2ms |     1 | `find`               | `Symfony\Component\Console\Application`      |
| +59.2% | +42.00µs |          <0.1% |           0.1ms |     1 | `bind`               | `Symfony\Component\Console\Input\Input`      |
|  +1.8% |  +4.00µs |          <0.1% |           0.2ms |     1 | `getDefinition`      | `Symfony\Component\Console\Application`      |
|  -9.1% |  -1.00µs |          <0.1% | 11.0µs → 10.0µs |     2 | `hasParameterOption` | `Symfony\Component\Console\Input\ArrayInput` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

|  Change |    Delta |            % |        CPU time | Calls | Callee         | Location                                     |
| ------: | -------: | -----------: | --------------: | ----: | -------------- | -------------------------------------------- |
|   +2.7% | +26.39ms |       100.0% | 989.8ms → 1.02s |     1 | `run`          | `Symfony\Component\Console\Command\Command`  |
| +200.0% | +14.00µs |        <0.1% |  7.0µs → 21.0µs |     1 | `getIterator`  | `Symfony\Component\Console\Helper\HelperSet` |
|     new |  +1.00µs | 0.0% → <0.1% |     0ms → 1.0µs |     1 | `getHelperSet` | `Symfony\Component\Console\Command\Command`  |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |    Delta |             % |          CPU time |     Calls | Callee                 | Location                                    |
| -----: | -------: | ------------: | ----------------: | --------: | ---------------------- | ------------------------------------------- |
|  +4.5% | +34.30ms | 92.3% → 93.4% | 763.2ms → 797.5ms | 654 → 660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
| -22.0% |  -8.74ms |   4.8% → 3.6% |   39.7ms → 31.0ms | 654 → 660 | `php_strip_whitespace` | `<unknown>`                                 |
|  +3.2% |  +0.35ms |          1.3% |   10.9ms → 11.3ms | 654 → 660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
| +14.4% | +39.00µs |         <0.1% |             0.3ms | 620 → 626 | `assert`               | `<unknown>`                                 |
|  +7.8% | +39.00µs |          0.1% |             0.5ms | 654 → 660 | `getExtraTypes`        | `Composer\ClassMapGenerator\PhpFileParser`  |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |    Delta |     % |          CPU time | Calls | Callee                       | Location                                    |
| -----: | -------: | ----: | ----------------: | ----: | ---------------------------- | ------------------------------------------- |
|  +2.7% | +25.76ms | 96.6% | 956.0ms → 981.8ms |     1 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  +1.8% |  +0.62ms |  3.4% |   33.5ms → 34.1ms |     1 | `initialize`                 | `Composer\Command\BaseCommand`              |
|  +7.0% | +12.00µs | <0.1% |             0.2ms |     1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |
| +21.7% |  +5.00µs | <0.1% |   23.0µs → 28.0µs |     1 | `bind`                       | `Symfony\Component\Console\Input\Input`     |
| +25.0% |  +2.00µs | <0.1% |    8.0µs → 10.0µs |     1 | `validate`                   | `Symfony\Component\Console\Input\Input`     |

###### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change |    Delta |             % |          CPU time |             Calls | Callee                | Location             |
| -----: | -------: | ------------: | ----------------: | ----------------: | --------------------- | -------------------- |
|  +4.4% | +22.49ms | 87.1% → 87.0% | 516.3ms → 538.8ms | 107,467 → 109,496 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |    Delta |             % |          CPU time |     Calls | Callee                      | Location                                       |
| -----: | -------: | ------------: | ----------------: | --------: | --------------------------- | ---------------------------------------------- |
|  +2.9% | +25.26ms | 92.7% → 92.8% | 886.0ms → 911.2ms |         3 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  +1.5% |  +0.99ms |   6.8% → 6.7% |   65.1ms → 66.0ms | 618 → 624 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|  -9.0% |  -0.14ms |   0.2% → 0.1% |     1.5ms → 1.4ms |         1 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
| -22.9% |  -0.11ms |         <0.1% |     0.5ms → 0.4ms |         6 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
| -67.0% |  -0.06ms |         <0.1% |    0.1ms → 30.0µs |         1 | `isReadable`                | `Composer\Util\Filesystem`                     |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |    Delta |      % |          CPU time | Calls | Callee                         | Location                              |
| -----: | -------: | -----: | ----------------: | ----: | ------------------------------ | ------------------------------------- |
|  +2.7% | +25.80ms | 100.0% | 955.7ms → 981.5ms |     1 | `dump`                         | `Composer\Autoload\AutoloadGenerator` |
| -32.8% |  -0.06ms |  <0.1% |     0.2ms → 0.1ms |     2 | `write`                        | `Composer\IO\ConsoleIO`               |
| +50.0% |  +8.00µs |  <0.1% |   16.0µs → 24.0µs |     1 | `getPlatformRequirementFilter` | `Composer\Command\BaseCommand`        |
| +18.2% |  +6.00µs |  <0.1% |   33.0µs → 39.0µs |     1 | `loadClass`                    | `Composer\Autoload\ClassLoader`       |
| +33.3% |  +1.00µs |  <0.1% |     3.0µs → 4.0µs |     2 | `get`                          | `Composer\Config`                     |

###### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change |    Delta |             % |          CPU time |     Calls | Callee          | Location                                       |
| -----: | -------: | ------------: | ----------------: | --------: | --------------- | ---------------------------------------------- |
|  +3.2% | +26.41ms | 93.4% → 93.7% | 827.2ms → 853.6ms | 654 → 660 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  -4.5% |  -1.56ms |   4.0% → 3.7% |   35.1ms → 33.5ms | 654 → 660 | `next`          | `FilterIterator`                               |
| -12.8% |  -0.33ms |   0.3% → 0.2% |     2.6ms → 2.3ms | 657 → 663 | `realpath`      | `<unknown>`                                    |
|  +3.2% |  +0.31ms |          1.1% |    9.8ms → 10.1ms | 654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +23.2% |  +0.11ms |          0.1% |     0.5ms → 0.6ms |         3 | `getIterator`   | `Symfony\Component\Finder\Finder`              |

###### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |     % |          CPU time |             Calls | Callee              | Location             |
| -----: | -------: | ----: | ----------------: | ----------------: | ------------------- | -------------------- |
|  +4.3% | +19.49ms | 84.9% | 451.6ms → 471.1ms | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |    Delta |             % |          CPU time |             Calls | Callee                  | Location             |
| -----: | -------: | ------------: | ----------------: | ----------------: | ----------------------- | -------------------- |
|  +4.5% | +13.14ms | 64.2% → 64.4% | 290.1ms → 303.2ms | 110,607 → 112,666 | `match`                 | `Composer\Pcre\Preg` |
|  +4.9% |  +2.00ms |   9.0% → 9.1% |   40.6ms → 42.6ms | 110,607 → 112,666 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

###### `match` (`Composer\Pcre\Preg`)

| Change |   Delta |             % |          CPU time |             Calls | Callee               | Location             |
| -----: | ------: | ------------: | ----------------: | ----------------: | -------------------- | -------------------- |
|  +3.6% | +4.76ms | 43.8% → 43.4% | 131.9ms → 136.6ms | 114,742 → 116,846 | `pregMatch`          | `Composer\Pcre\Preg` |
|  +8.2% | +3.41ms | 13.8% → 14.3% |   41.6ms → 45.0ms | 114,742 → 116,846 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |   Delta |             % |        CPU time |             Calls | Callee       | Location    |
| -----: | ------: | ------------: | --------------: | ----------------: | ------------ | ----------- |
|  +2.3% | +1.17ms | 38.2% → 37.7% | 50.4ms → 51.5ms | 114,742 → 116,846 | `preg_match` | `<unknown>` |

###### `find` (`Symfony\Component\Console\Application`)

|  Change |   Delta |             % |        CPU time | Calls | Callee       | Location                                    |
| ------: | ------: | ------------: | --------------: | ----: | ------------ | ------------------------------------------- |
|  +11.2% | +1.65ms | 98.1% → 97.9% | 14.6ms → 16.3ms |     3 | `init`       | `Symfony\Component\Console\Application`     |
| +113.6% | +0.05ms |   0.3% → 0.6% |  44.0µs → 0.1ms |   144 | `getAliases` | `Symfony\Component\Console\Command\Command` |
|   +3.7% | +4.00µs |          0.7% |           0.1ms |   105 | `has`        | `Symfony\Component\Console\Application`     |
|  +11.1% | +1.00µs |          0.1% |  9.0µs → 10.0µs |     3 | `get`        | `Symfony\Component\Console\Application`     |

###### `next` (`FilterIterator`)

| Change |   Delta |             % |        CPU time |         Calls | Callee        | Location                                                           |
| -----: | ------: | ------------: | --------------: | ------------: | ------------- | ------------------------------------------------------------------ |
|  -6.0% | -1.82ms | 86.7% → 85.3% | 30.4ms → 28.6ms | 2,179 → 2,198 | `next`        | `FilterIterator`                                                   |
| -23.3% | -0.79ms |   9.6% → 7.7% |   3.4ms → 2.6ms |     146 → 147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| -10.0% | -0.49ms | 14.0% → 13.2% |   4.9ms → 4.4ms |     831 → 838 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  -5.6% | -0.10ms |          5.0% |   1.8ms → 1.7ms |     837 → 844 | `next`        | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| +11.3% | +0.09ms |   2.3% → 2.7% |   0.8ms → 0.9ms | 2,167 → 2,186 | `current`     | `IteratorIterator`                                                 |

###### `getChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |    Delta |             % |      CPU time |     Calls | Callee        | Location                                                           |
| -----: | -------: | ------------: | ------------: | --------: | ------------- | ------------------------------------------------------------------ |
| -26.3% |  -0.76ms | 84.3% → 80.5% | 2.9ms → 2.1ms | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  -9.4% | -29.00µs |  9.0% → 10.6% |         0.3ms | 149 → 150 | `__construct` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `getChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |   Delta |             % |      CPU time |     Calls | Callee        | Location                     |
| -----: | ------: | ------------: | ------------: | --------: | ------------- | ---------------------------- |
| -27.1% | -0.73ms | 93.7% → 92.6% | 2.7ms → 2.0ms | 149 → 150 | `getChildren` | `RecursiveDirectoryIterator` |

###### `__construct` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |   Delta |             % |      CPU time |     Calls | Callee        | Location                     |
| -----: | ------: | ------------: | ------------: | --------: | ------------- | ---------------------------- |
| -29.9% | -0.73ms | 92.6% → 90.2% | 2.4ms → 1.7ms | 152 → 153 | `__construct` | `RecursiveDirectoryIterator` |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |   Delta |             % |      CPU time |     Calls | Callee        | Location                                                       |
| -----: | ------: | ------------: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| -29.3% | -0.74ms | 94.0% → 91.3% | 2.5ms → 1.8ms | 149 → 150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `hasChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |   Delta |             % |      CPU time |     Calls | Callee        | Location                                                       |
| -----: | ------: | ------------: | ------------: | --------: | ------------- | -------------------------------------------------------------- |
| -11.0% | -0.47ms | 86.4% → 85.2% | 4.3ms → 3.8ms | 837 → 844 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `hasChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |   Delta |             % |      CPU time |     Calls | Callee        | Location                     |
| -----: | ------: | ------------: | ------------: | --------: | ------------- | ---------------------------- |
| -14.3% | -0.50ms | 81.1% → 78.0% | 3.5ms → 3.0ms | 837 → 844 | `hasChildren` | `RecursiveDirectoryIterator` |

###### `createDownloadManager` (`Composer\Factory`)

| Change |    Delta |           % |        CPU time | Calls | Callee          | Location                              |
| -----: | -------: | ----------: | --------------: | ----: | --------------- | ------------------------------------- |
| -15.1% |  -0.40ms |       93.4% |   2.6ms → 2.2ms |    13 | `loadClass`     | `Composer\Autoload\ClassLoader`       |
| -30.3% | -10.00µs | 1.2% → 1.0% | 33.0µs → 23.0µs |     8 | `__construct`   | `Composer\Downloader\FileDownloader`  |
|  -6.9% |  -5.00µs | 2.6% → 2.8% |           0.1ms |     4 | `get`           | `Composer\Config`                     |
| -21.7% |  -5.00µs |        0.8% | 23.0µs → 18.0µs |    13 | `setDownloader` | `Composer\Downloader\DownloadManager` |
| -40.0% |  -2.00µs | 0.2% → 0.1% |   5.0µs → 3.0µs |     4 | `__construct`   | `Composer\Downloader\VcsDownloader`   |

###### `start` (`Symfony\Component\Process\Process`)

| Change |    Delta |             % |        CPU time | Calls | Callee                | Location                            |
| -----: | -------: | ------------: | --------------: | ----: | --------------------- | ----------------------------------- |
| -14.9% |  -0.37ms | 59.7% → 55.4% |   2.4ms → 2.1ms |     8 | `proc_open`           | `<unknown>`                         |
|  +4.8% | +29.00µs | 14.6% → 16.7% |           0.6ms |     8 | `updateStatus`        | `Symfony\Component\Process\Process` |
| +16.2% | +11.00µs |   1.7% → 2.1% |           0.1ms |     8 | `isSigchildEnabled`   | `Symfony\Component\Process\Process` |
| +31.3% | +10.00µs |   0.8% → 1.1% | 32.0µs → 42.0µs |     8 | `resetProcessData`    | `Symfony\Component\Process\Process` |
| -11.0% |  -9.00µs |   2.0% → 1.9% |           0.1ms |     7 | `replacePlaceholders` | `Symfony\Component\Process\Process` |

###### `{closure}` (`<unknown>`)

| Change |    Delta |           % |        CPU time |   Calls | Callee             | Location    |
| -----: | -------: | ----------: | --------------: | ------: | ------------------ | ----------- |
| -27.0% | -10.00µs | 2.8% → 2.7% | 37.0µs → 27.0µs | 66 → 68 | `function_exists`  | `<unknown>` |
| +50.0% |  +1.00µs | 0.2% → 0.3% |   2.0µs → 3.0µs |       2 | `extension_loaded` | `<unknown>` |

###### `guessFossilVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |   Delta |             % |      CPU time | Calls | Callee    | Location                        |
| -----: | ------: | ------------: | ------------: | ----: | --------- | ------------------------------- |
| -20.2% | -0.33ms | 99.5% → 99.3% | 1.6ms → 1.3ms |     2 | `execute` | `Composer\Util\ProcessExecutor` |

###### `createRepository` (`Composer\Repository\RepositoryManager`)

| Change |   Delta |             % |      CPU time | Calls | Callee        | Location                                 |
| -----: | ------: | ------------: | ------------: | ----: | ------------- | ---------------------------------------- |
| -17.4% | -0.28ms | 74.5% → 68.2% | 1.6ms → 1.3ms |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`          |
| +12.1% | +0.07ms | 25.3% → 31.4% | 0.5ms → 0.6ms |     1 | `__construct` | `Composer\Repository\ComposerRepository` |

###### `getLoader` (`ComposerAutoloaderInitComposerPhar1724333316`)

| Change |   Delta |             % |        CPU time | Calls | Callee            | Location                                                     |
| -----: | ------: | ------------: | --------------: | ----: | ----------------- | ------------------------------------------------------------ |
| -24.9% | -0.33ms | 80.2% → 68.9% |   1.3ms → 1.0ms |    10 | `{closure}`       | `<unknown>`                                                  |
| +29.9% | +0.05ms | 10.7% → 15.9% |           0.2ms |     1 | `loadClassLoader` | `ComposerAutoloaderInitComposerPhar1724333316`               |
| +16.7% | +1.00µs |   0.4% → 0.5% |   6.0µs → 7.0µs |     1 | `__construct`     | `Composer\Autoload\ClassLoader`                              |
|  +8.3% | +1.00µs |   0.7% → 0.9% | 12.0µs → 13.0µs |     1 | `call_user_func`  | `<unknown>`                                                  |
|  +7.7% | +1.00µs |   0.8% → 1.0% | 13.0µs → 14.0µs |     1 | `getInitializer`  | `Composer\Autoload\ComposerStaticInitComposerPhar1724333316` |

###### `includeIfExists` (`<unknown>`)

| Change |   Delta |             % |      CPU time | Calls | Callee      | Location                                       |
| -----: | ------: | ------------: | ------------: | ----: | ----------- | ---------------------------------------------- |
| -12.5% | -0.21ms | 94.4% → 93.7% | 1.7ms → 1.5ms |     1 | `getLoader` | `ComposerAutoloaderInitComposerPhar1724333316` |

###### `createRepos` (`Composer\Repository\RepositoryFactory`)

| Change |   Delta |             % |      CPU time | Calls | Callee                   | Location                                |
| -----: | ------: | ------------: | ------------: | ----: | ------------------------ | --------------------------------------- |
|  -9.8% | -0.21ms | 99.6% → 99.3% | 2.1ms → 1.9ms |     1 | `createRepository`       | `Composer\Repository\RepositoryManager` |
| +33.3% | +1.00µs |   0.1% → 0.2% | 3.0µs → 4.0µs |     1 | `generateRepositoryName` | `Composer\Repository\RepositoryFactory` |

###### `defaultRepos` (`Composer\Repository\RepositoryFactory`)

| Change |   Delta |             % |      CPU time | Calls | Callee        | Location                                |
| -----: | ------: | ------------: | ------------: | ----: | ------------- | --------------------------------------- |
|  -9.6% | -0.20ms | 99.7% → 99.6% | 2.1ms → 1.9ms |     1 | `createRepos` | `Composer\Repository\RepositoryFactory` |

###### `run` (`Symfony\Component\Process\Process`)

| Change |    Delta |             % |      CPU time | Calls | Callee  | Location                            |
| -----: | -------: | ------------: | ------------: | ----: | ------- | ----------------------------------- |
|  -8.3% |  -0.34ms | 75.5% → 71.8% | 4.1ms → 3.8ms |     8 | `start` | `Symfony\Component\Process\Process` |
|  +1.2% | +12.00µs | 18.5% → 19.4% |         1.0ms |     8 | `wait`  | `Symfony\Component\Process\Process` |

###### `validateCaFile` (`Composer\CaBundle\CaBundle`)

| Change |   Delta |             % |      CPU time | Calls | Callee               | Location             |
| -----: | ------: | ------------: | ------------: | ----: | -------------------- | -------------------- |
| -51.7% | -0.11ms |  15.3% → 8.5% | 0.2ms → 0.1ms |     1 | `file_get_contents`  | `<unknown>`          |
|  -6.8% | -0.07ms | 79.0% → 84.1% | 1.1ms → 1.0ms |     1 | `openssl_x509_parse` | `<unknown>`          |
| +13.6% | +8.00µs |   4.3% → 5.6% |         0.1ms |     1 | `preg_replace`       | `<unknown>`          |
| -14.3% | -1.00µs |          0.5% | 7.0µs → 6.0µs |     1 | `debug`              | `Composer\IO\BaseIO` |
|    new | +1.00µs |   0.0% → 0.1% |   0ms → 1.0µs |     1 | `is_string`          | `<unknown>`          |

###### `getSystemCaRootBundlePath` (`Composer\CaBundle\CaBundle`)

| Change |   Delta |             % |        CPU time | Calls | Callee         | Location                     |
| -----: | ------: | ------------: | --------------: | ----: | -------------- | ---------------------------- |
| -11.3% | -0.17ms | 97.5% → 97.4% |   1.5ms → 1.3ms |     2 | `caFileUsable` | `Composer\CaBundle\CaBundle` |
| -28.6% | -4.00µs |   0.9% → 0.7% | 14.0µs → 10.0µs |     1 | `caDirUsable`  | `Composer\CaBundle\CaBundle` |
| -33.3% | -2.00µs |   0.4% → 0.3% |   6.0µs → 4.0µs |    14 | `dirname`      | `<unknown>`                  |
| -33.3% | -1.00µs |   0.2% → 0.1% |   3.0µs → 2.0µs |     2 | `ini_get`      | `<unknown>`                  |

###### `caFileUsable` (`Composer\CaBundle\CaBundle`)

| Change |   Delta |             % |      CPU time | Calls | Callee           | Location                     |
| -----: | ------: | ------------: | ------------: | ----: | ---------------- | ---------------------------- |
| -12.6% | -0.17ms | 92.1% → 90.8% | 1.4ms → 1.2ms |     1 | `validateCaFile` | `Composer\CaBundle\CaBundle` |
|  +4.5% | +5.00µs |   7.4% → 8.7% |         0.1ms |     2 | `isFile`         | `Composer\CaBundle\CaBundle` |

###### `readFromProcess` (`Symfony\Component\Console\Terminal`)

| Change |    Delta |             % |        CPU time | Calls | Callee                | Location    |
| -----: | -------: | ------------: | --------------: | ----: | --------------------- | ----------- |
| -22.9% |  -0.17ms | 82.9% → 77.9% |   0.8ms → 0.6ms |     2 | `proc_open`           | `<unknown>` |
| +19.2% | +10.00µs |   5.7% → 8.3% |           0.1ms |     2 | `stream_get_contents` | `<unknown>` |
|  -6.3% |  -2.00µs |   3.5% → 4.0% | 32.0µs → 30.0µs |     4 | `fclose`              | `<unknown>` |
| +14.3% |  +2.00µs |   1.5% → 2.1% | 14.0µs → 16.0µs |     2 | `is_resource`         | `<unknown>` |
|  +5.3% |  +1.00µs |   2.1% → 2.7% | 19.0µs → 20.0µs |     2 | `proc_close`          | `<unknown>` |

###### `__construct` (`JsonSchema\SchemaStorage`)

| Change |   Delta |             % |      CPU time | Calls | Callee      | Location                        |
| -----: | ------: | ------------: | ------------: | ----: | ----------- | ------------------------------- |
| -59.2% | -0.16ms | 98.9% → 98.2% | 0.3ms → 0.1ms |     1 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `runProcess` (`Composer\Util\ProcessExecutor`)

| Change |    Delta |             % |        CPU time | Calls | Callee        | Location                            |
| -----: | -------: | ------------: | --------------: | ----: | ------------- | ----------------------------------- |
|  -3.6% |  -0.20ms | 83.7% → 82.7% |   5.4ms → 5.2ms |     8 | `run`         | `Symfony\Component\Process\Process` |
| +20.8% | +10.00µs |   0.7% → 0.9% |  48.0µs → 0.1ms |     8 | `getOutput`   | `Symfony\Component\Process\Process` |
|  +3.4% |  +5.00µs |   2.3% → 2.4% |   0.1ms → 0.2ms |     8 | `create`      | `Seld\Signal\SignalHandler`         |
| +37.5% |  +3.00µs |   0.1% → 0.2% |  8.0µs → 11.0µs |     8 | `getExitCode` | `Symfony\Component\Process\Process` |
|  +5.7% |  +2.00µs |   0.5% → 0.6% | 35.0µs → 37.0µs |     8 | `unregister`  | `Seld\Signal\SignalHandler`         |

###### `file_get_contents` (`<unknown>`)

| Change |   Delta |           % |       CPU time | Calls | Callee   | Location                     |
| -----: | ------: | ----------: | -------------: | ----: | -------- | ---------------------------- |
| -25.0% | -3.00µs | 2.8% → 3.0% | 12.0µs → 9.0µs |     6 | `handle` | `Composer\Util\ErrorHandler` |

## Memory growth

### Hottest functions

#### Self memory growth

##### Regressions

Functions with the largest increase in memory growth within the function body, excluding callees. Categories account for at least 1.0% of self memory growth on the base or the current side.

|    Change |        Delta |             % |         Memory growth |             Calls |                  Mean | Function               | Location                                                       |
| --------: | -----------: | ------------: | --------------------: | ----------------: | --------------------: | ---------------------- | -------------------------------------------------------------- |
|     +1.7% | +638.468 KiB | 30.7% → 30.8% |   35.8 MiB → 36.4 MiB | 116,194 → 118,310 |                 323 B | `preg_match`           | `<unknown>`                                                    |
| +13003.2% |      +64 KiB |  <0.1% → 0.1% |      504 B → 64.5 KiB |                 1 |      504 B → 64.5 KiB | `createRepos`          | `Composer\Repository\RepositoryFactory`                        |
|     +0.8% |  +57.226 KiB |          5.7% |   6.66 MiB → 6.72 MiB |         837 → 844 |              8.15 KiB | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|     +1.1% |  +30.875 KiB |          2.4% |   2.85 MiB → 2.88 MiB |         654 → 660 |   4.47 KiB → 4.48 KiB | `php_strip_whitespace` | `<unknown>`                                                    |
|     +1.0% |  +18.031 KiB |          1.6% |   1.85 MiB → 1.87 MiB |     3,392 → 3,422 |                 573 B | `explode`              | `<unknown>`                                                    |
|     +0.9% |  +17.632 KiB |          1.6% |   1.83 MiB → 1.84 MiB |     1,319 → 1,331 |              1.42 KiB | `preg_match_all`       | `<unknown>`                                                    |
|     +1.4% |   +15.75 KiB |          1.0% |   1.12 MiB → 1.14 MiB |   31,418 → 31,859 |                37.4 B | `substr`               | `<unknown>`                                                    |
|     +0.7% |   +8.054 KiB |          1.0% |   1.17 MiB → 1.18 MiB |         149 → 150 |              8.05 KiB | `getChildren`          | `RecursiveDirectoryIterator`                                   |
|     +4.7% |       +4 KiB |          0.1% |   84.6 KiB → 88.6 KiB |         710 → 716 |         122 B → 127 B | `ltrim`                | `<unknown>`                                                    |
|     +4.7% |       +4 KiB |          0.1% |   85.6 KiB → 89.6 KiB |                45 |    1.9 KiB → 1.99 KiB | `preg_replace`         | `<unknown>`                                                    |
|     +4.1% |       +4 KiB |          0.1% |    97.5 KiB → 101 KiB |     7,577 → 7,655 |       13.2 B → 13.6 B | `strtr`                | `<unknown>`                                                    |
|     +1.2% |   +3.953 KiB |          0.3% |     326 KiB → 330 KiB |     4,732 → 4,786 |       70.5 B → 70.6 B | `dirname`              | `<unknown>`                                                    |
|     +0.8% |       +3 KiB |          0.3% |     387 KiB → 390 KiB |     1,242 → 1,254 |         319 B → 318 B | `var_export`           | `<unknown>`                                                    |
|     +1.1% |   +2.687 KiB |          0.2% |     248 KiB → 250 KiB |     3,272 → 3,302 |       77.5 B → 77.7 B | `implode`              | `<unknown>`                                                    |
|   +402.9% |    +2.14 KiB |         <0.1% |      544 B → 2.67 KiB |                 1 |      544 B → 2.67 KiB | `createObject`         | `Composer\Package\Loader\ArrayLoader`                          |
|     +6.3% |   +1.796 KiB |        >-0.1% | -28.5 KiB → -26.8 KiB |                 1 | -28.5 KiB → -26.8 KiB | `getStaticFile`        | `Composer\Autoload\AutoloadGenerator`                          |
|     +1.2% |   +1.312 KiB |          0.1% |     112 KiB → 113 KiB |     4,135 → 4,180 |                27.7 B | `isMatch`              | `Composer\Pcre\Preg`                                           |
|     +2.4% |   +1.296 KiB |         <0.1% |     53 KiB → 54.3 KiB |                10 |    5.3 KiB → 5.43 KiB | `{closure}`            | `<unknown>`                                                    |
|     +0.7% |   +1.046 KiB |         -0.1% |   -158 KiB → -157 KiB |         654 → 660 |       -248 B → -244 B | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|     +0.9% |       +960 B |          0.1% |     101 KiB → 102 KiB |     3,191 → 3,221 |                32.3 B | `replaceCallback`      | `Composer\Pcre\Preg`                                           |

###### Ours

|    Change |       Delta |              % |         Memory growth |         Calls |                  Mean | Function                     | Location                                                           |
| --------: | ----------: | -------------: | --------------------: | ------------: | --------------------: | ---------------------------- | ------------------------------------------------------------------ |
| +13003.2% |     +64 KiB |   <0.1% → 0.1% |      504 B → 64.5 KiB |             1 |      504 B → 64.5 KiB | `createRepos`                | `Composer\Repository\RepositoryFactory`                            |
|     +0.8% | +57.226 KiB |           5.7% |   6.66 MiB → 6.72 MiB |     837 → 844 |              8.15 KiB | `current`                    | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|   +402.9% |   +2.14 KiB |          <0.1% |      544 B → 2.67 KiB |             1 |      544 B → 2.67 KiB | `createObject`               | `Composer\Package\Loader\ArrayLoader`                              |
|     +6.3% |  +1.796 KiB |         >-0.1% | -28.5 KiB → -26.8 KiB |             1 | -28.5 KiB → -26.8 KiB | `getStaticFile`              | `Composer\Autoload\AutoloadGenerator`                              |
|     +1.2% |  +1.312 KiB |           0.1% |     112 KiB → 113 KiB | 4,135 → 4,180 |                27.7 B | `isMatch`                    | `Composer\Pcre\Preg`                                               |
|     +2.4% |  +1.296 KiB |          <0.1% |     53 KiB → 54.3 KiB |            10 |    5.3 KiB → 5.43 KiB | `{closure}`                  | `<unknown>`                                                        |
|     +0.7% |  +1.046 KiB |          -0.1% |   -158 KiB → -157 KiB |     654 → 660 |       -248 B → -244 B | `clean`                      | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|     +0.9% |      +960 B |           0.1% |     101 KiB → 102 KiB | 3,191 → 3,221 |                32.3 B | `replaceCallback`            | `Composer\Pcre\Preg`                                               |
|     +3.7% |      +504 B |         >-0.1% | -13.3 KiB → -12.8 KiB |            48 |       -284 B → -274 B | `readPipes`                  | `Symfony\Component\Process\Process`                                |
|     +2.1% |      +376 B |         >-0.1% | -17.1 KiB → -16.8 KiB |            56 |       -313 B → -307 B | `updateStatus`               | `Symfony\Component\Process\Process`                                |
|     +0.7% |      +256 B |          <0.1% |   37.5 KiB → 37.8 KiB |     149 → 150 |                 258 B | `getChildren`                | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|       new |      +256 B |   0.0% → <0.1% |           0 B → 256 B |         0 → 2 |           0 B → 128 B | `loadComposerAuthEnv`        | `Composer\Factory`                                                 |
|     +1.0% |      +240 B |          <0.1% |   22.6 KiB → 22.8 KiB | 2,485 → 2,509 |                 9.3 B | `normalizePath`              | `Composer\Util\Filesystem`                                         |
|   +112.5% |      +216 B | >-0.1% → <0.1% |         -192 B → 24 B |             1 |         -192 B → 24 B | `Composer\Console\{closure}` | `Composer\Console\Application`                                     |
|     +0.9% |      +192 B |          <0.1% |   20.6 KiB → 20.8 KiB |     654 → 660 |                32.2 B | `matchAllStrictGroups`       | `Composer\Pcre\Preg`                                               |
|       new |      +176 B |   0.0% → <0.1% |           0 B → 176 B |         0 → 1 |           0 B → 176 B | `isDocker`                   | `Composer\Util\Platform`                                           |
|     +4.3% |      +160 B |         >-0.1% | -3.63 KiB → -3.48 KiB | 1,056 → 1,061 |     -3.52 B → -3.36 B | `expandRefs`                 | `JsonSchema\SchemaStorage`                                         |
|     +0.4% |       +24 B |          <0.1% |    5.78 KiB → 5.8 KiB |            16 |         370 B → 372 B | `call`                       | `Composer\Util\Silencer`                                           |

###### Standard library

| Change |        Delta |             % |       Memory growth |             Calls |                Mean | Function               | Location                     |
| -----: | -----------: | ------------: | ------------------: | ----------------: | ------------------: | ---------------------- | ---------------------------- |
|  +1.7% | +638.468 KiB | 30.7% → 30.8% | 35.8 MiB → 36.4 MiB | 116,194 → 118,310 |               323 B | `preg_match`           | `<unknown>`                  |
|  +1.1% |  +30.875 KiB |          2.4% | 2.85 MiB → 2.88 MiB |         654 → 660 | 4.47 KiB → 4.48 KiB | `php_strip_whitespace` | `<unknown>`                  |
|  +1.0% |  +18.031 KiB |          1.6% | 1.85 MiB → 1.87 MiB |     3,392 → 3,422 |               573 B | `explode`              | `<unknown>`                  |
|  +0.9% |  +17.632 KiB |          1.6% | 1.83 MiB → 1.84 MiB |     1,319 → 1,331 |            1.42 KiB | `preg_match_all`       | `<unknown>`                  |
|  +1.4% |   +15.75 KiB |          1.0% | 1.12 MiB → 1.14 MiB |   31,418 → 31,859 |              37.4 B | `substr`               | `<unknown>`                  |
|  +0.7% |   +8.054 KiB |          1.0% | 1.17 MiB → 1.18 MiB |         149 → 150 |            8.05 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  +4.7% |       +4 KiB |          0.1% | 84.6 KiB → 88.6 KiB |         710 → 716 |       122 B → 127 B | `ltrim`                | `<unknown>`                  |
|  +4.7% |       +4 KiB |          0.1% | 85.6 KiB → 89.6 KiB |                45 |  1.9 KiB → 1.99 KiB | `preg_replace`         | `<unknown>`                  |
|  +4.1% |       +4 KiB |          0.1% |  97.5 KiB → 101 KiB |     7,577 → 7,655 |     13.2 B → 13.6 B | `strtr`                | `<unknown>`                  |
|  +1.2% |   +3.953 KiB |          0.3% |   326 KiB → 330 KiB |     4,732 → 4,786 |     70.5 B → 70.6 B | `dirname`              | `<unknown>`                  |
|  +0.8% |       +3 KiB |          0.3% |   387 KiB → 390 KiB |     1,242 → 1,254 |       319 B → 318 B | `var_export`           | `<unknown>`                  |
|  +1.1% |   +2.687 KiB |          0.2% |   248 KiB → 250 KiB |     3,272 → 3,302 |     77.5 B → 77.7 B | `implode`              | `<unknown>`                  |
|  +0.3% |       +816 B |          0.2% |   256 KiB → 257 KiB |                 5 | 51.2 KiB → 51.4 KiB | `json_decode`          | `<unknown>`                  |
|  +1.1% |       +800 B |          0.1% | 73.9 KiB → 74.7 KiB |     1,674 → 1,688 |     45.2 B → 45.3 B | `getFilename`          | `DirectoryIterator`          |
|  +1.0% |       +720 B |          0.1% | 69.7 KiB → 70.4 KiB |         837 → 844 |     85.3 B → 85.5 B | `key`                  | `FilesystemIterator`         |
|  +1.1% |       +704 B |          0.1% | 65.4 KiB → 66.1 KiB |         675 → 681 |     99.2 B → 99.3 B | `realpath`             | `<unknown>`                  |
|  +1.0% |       +544 B |         <0.1% |   53.5 KiB → 54 KiB |         837 → 844 |     65.5 B → 65.6 B | `__construct`          | `SplFileInfo`                |
|    new |       +384 B |  0.0% → <0.1% |         0 B → 384 B |             0 → 2 |         0 B → 192 B | `hash`                 | `<unknown>`                  |
|    new |       +368 B |  0.0% → <0.1% |         0 B → 368 B |             0 → 2 |         0 B → 184 B | `bin2hex`              | `<unknown>`                  |
|  +1.1% |       +368 B |         <0.1% |   31.6 KiB → 32 KiB |         688 → 694 |       47 B → 47.2 B | `getFilename`          | `SplFileInfo`                |

##### Improvements

Functions with the largest decrease in memory growth within the function body, excluding callees. Categories account for at least 1.0% of self memory growth on the base or the current side.

|  Change |        Delta |               % |         Memory growth |             Calls |                  Mean | Function              | Location                                                           |
| ------: | -----------: | --------------: | --------------------: | ----------------: | --------------------: | --------------------- | ------------------------------------------------------------------ |
|   -1.7% | -567.687 KiB | -27.2% → -27.3% | -31.7 MiB → -32.3 MiB | 110,607 → 112,666 |       -301 B → -300 B | `matchStrictGroups`   | `Composer\Pcre\Preg`                                               |
|   -1.0% |  -88.968 KiB |           -7.3% | -8.52 MiB → -8.61 MiB |                 3 | -2.84 MiB → -2.87 MiB | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|   -1.9% |  -64.343 KiB |           -2.9% | -3.37 MiB → -3.44 MiB | 110,607 → 112,666 |                 -32 B | `isMatchStrictGroups` | `Composer\Pcre\Preg`                                               |
|   -0.6% |   -47.07 KiB |     6.6% → 6.5% |   7.76 MiB → 7.71 MiB |               225 |   35.3 KiB → 35.1 KiB | `{closure}`           | `Composer\Autoload`                                                |
|   -1.0% |  -30.875 KiB |           -2.5% | -2.89 MiB → -2.92 MiB |         654 → 660 |             -4.53 KiB | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`                         |
|   -0.6% |  -16.992 KiB |   -2.4% → -2.3% | -2.75 MiB → -2.76 MiB |     2,833 → 2,858 |   -1,017 B → -1,014 B | `next`                | `FilterIterator`                                                   |
|   -1.1% |  -15.671 KiB |           -1.2% | -1.39 MiB → -1.41 MiB |         617 → 623 | -2.31 KiB → -2.32 KiB | `findShortestPath`    | `Composer\Util\Filesystem`                                         |
|   -2.6% |  -15.312 KiB |           -0.5% |   -583 KiB → -598 KiB |                 1 |   -583 KiB → -598 KiB | `dump`                | `Composer\Autoload\AutoloadGenerator`                              |
|   -1.0% |  -12.812 KiB |           -1.0% | -1.21 MiB → -1.22 MiB |         618 → 624 |    -2 KiB → -2.01 KiB | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`                              |
|  -60.4% |    -2.14 KiB |           <0.1% |   3.55 KiB → 1.41 KiB |                 1 |   3.55 KiB → 1.41 KiB | `configure`           | `Composer\Command\InitCommand`                                     |
|   -0.8% |   -1.171 KiB |           -0.1% |   -144 KiB → -145 KiB |                 1 |   -144 KiB → -145 KiB | `run`                 | `Symfony\Component\Console\Command\Command`                        |
| removed |       -768 B |    <0.1% → 0.0% |           768 B → 0 B |             4 → 0 |           192 B → 0 B | `md5`                 | `<unknown>`                                                        |
|   -2.0% |       -760 B |           <0.1% |     37 KiB → 36.3 KiB |                48 |         790 B → 774 B | `readAndWrite`        | `Symfony\Component\Process\Pipes\UnixPipes`                        |
|   -0.4% |       -704 B |           -0.2% |   -182 KiB → -183 KiB |                 1 |   -182 KiB → -183 KiB | `execute`             | `Composer\Command\DumpAutoloadCommand`                             |
|   -1.1% |       -640 B |          >-0.1% | -56.5 KiB → -57.1 KiB |         837 → 844 |     -69.1 B → -69.3 B | `hasChildren`         | `RecursiveDirectoryIterator`                                       |
|   -1.1% |       -400 B |          >-0.1% | -36.5 KiB → -36.8 KiB |         837 → 844 |     -44.6 B → -44.7 B | `accept`              | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  -42.9% |       -384 B |           <0.1% |         896 B → 512 B |           49 → 48 |       18.3 B → 10.7 B | `microtime`           | `<unknown>`                                                        |
| removed |       -384 B |    <0.1% → 0.0% |           384 B → 0 B |             1 → 0 |           384 B → 0 B | `uniqid`              | `<unknown>`                                                        |
|   -1.2% |       -368 B |          >-0.1% | -31.2 KiB → -31.6 KiB |         688 → 694 |     -46.5 B → -46.6 B | `accept`              | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |
|  -20.0% |       -128 B |           <0.1% |         640 B → 512 B |         630 → 633 |      1.02 B → 0.809 B | `assert`              | `<unknown>`                                                        |

###### Ours

| Change |        Delta |               % |         Memory growth |             Calls |                  Mean | Function              | Location                                                           |
| -----: | -----------: | --------------: | --------------------: | ----------------: | --------------------: | --------------------- | ------------------------------------------------------------------ |
|  -1.7% | -567.687 KiB | -27.2% → -27.3% | -31.7 MiB → -32.3 MiB | 110,607 → 112,666 |       -301 B → -300 B | `matchStrictGroups`   | `Composer\Pcre\Preg`                                               |
|  -1.0% |  -88.968 KiB |           -7.3% | -8.52 MiB → -8.61 MiB |                 3 | -2.84 MiB → -2.87 MiB | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|  -1.9% |  -64.343 KiB |           -2.9% | -3.37 MiB → -3.44 MiB | 110,607 → 112,666 |                 -32 B | `isMatchStrictGroups` | `Composer\Pcre\Preg`                                               |
|  -0.6% |   -47.07 KiB |     6.6% → 6.5% |   7.76 MiB → 7.71 MiB |               225 |   35.3 KiB → 35.1 KiB | `{closure}`           | `Composer\Autoload`                                                |
|  -1.0% |  -30.875 KiB |           -2.5% | -2.89 MiB → -2.92 MiB |         654 → 660 |             -4.53 KiB | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`                         |
|  -1.1% |  -15.671 KiB |           -1.2% | -1.39 MiB → -1.41 MiB |         617 → 623 | -2.31 KiB → -2.32 KiB | `findShortestPath`    | `Composer\Util\Filesystem`                                         |
|  -2.6% |  -15.312 KiB |           -0.5% |   -583 KiB → -598 KiB |                 1 |   -583 KiB → -598 KiB | `dump`                | `Composer\Autoload\AutoloadGenerator`                              |
|  -1.0% |  -12.812 KiB |           -1.0% | -1.21 MiB → -1.22 MiB |         618 → 624 |    -2 KiB → -2.01 KiB | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`                              |
| -60.4% |    -2.14 KiB |           <0.1% |   3.55 KiB → 1.41 KiB |                 1 |   3.55 KiB → 1.41 KiB | `configure`           | `Composer\Command\InitCommand`                                     |
|  -0.8% |   -1.171 KiB |           -0.1% |   -144 KiB → -145 KiB |                 1 |   -144 KiB → -145 KiB | `run`                 | `Symfony\Component\Console\Command\Command`                        |
|  -2.0% |       -760 B |           <0.1% |     37 KiB → 36.3 KiB |                48 |         790 B → 774 B | `readAndWrite`        | `Symfony\Component\Process\Pipes\UnixPipes`                        |
|  -0.4% |       -704 B |           -0.2% |   -182 KiB → -183 KiB |                 1 |   -182 KiB → -183 KiB | `execute`             | `Composer\Command\DumpAutoloadCommand`                             |
|  -1.1% |       -400 B |          >-0.1% | -36.5 KiB → -36.8 KiB |         837 → 844 |     -44.6 B → -44.7 B | `accept`              | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  -1.2% |       -368 B |          >-0.1% | -31.2 KiB → -31.6 KiB |         688 → 694 |     -46.5 B → -46.6 B | `accept`              | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |

###### Standard library

|  Change |       Delta |             % |         Memory growth |         Calls |                Mean | Function        | Location                     |
| ------: | ----------: | ------------: | --------------------: | ------------: | ------------------: | --------------- | ---------------------------- |
|   -0.6% | -16.992 KiB | -2.4% → -2.3% | -2.75 MiB → -2.76 MiB | 2,833 → 2,858 | -1,017 B → -1,014 B | `next`          | `FilterIterator`             |
| removed |      -768 B |  <0.1% → 0.0% |           768 B → 0 B |         4 → 0 |         192 B → 0 B | `md5`           | `<unknown>`                  |
|   -1.1% |      -640 B |        >-0.1% | -56.5 KiB → -57.1 KiB |     837 → 844 |   -69.1 B → -69.3 B | `hasChildren`   | `RecursiveDirectoryIterator` |
|  -42.9% |      -384 B |         <0.1% |         896 B → 512 B |       49 → 48 |     18.3 B → 10.7 B | `microtime`     | `<unknown>`                  |
| removed |      -384 B |  <0.1% → 0.0% |           384 B → 0 B |         1 → 0 |         384 B → 0 B | `uniqid`        | `<unknown>`                  |
|  -20.0% |      -128 B |         <0.1% |         640 B → 512 B |     630 → 633 |    1.02 B → 0.809 B | `assert`        | `<unknown>`                  |
|   -8.5% |      -128 B |         <0.1% |   1.47 KiB → 1.34 KiB |       26 → 24 |     57.8 B → 57.3 B | `trim`          | `<unknown>`                  |
|   -0.8% |       -80 B |        >-0.1% |   -10 KiB → -10.1 KiB |     837 → 844 |             -12.2 B | `next`          | `DirectoryIterator`          |
|     ~0% |       -64 B |          0.1% |               129 KiB |       28 → 26 | 4.61 KiB → 4.96 KiB | `fread`         | `<unknown>`                  |
|   -1.3% |       -56 B |        >-0.1% |  -4.24 KiB → -4.3 KiB |       47 → 46 |   -92.4 B → -95.7 B | `stream_select` | `<unknown>`                  |
|   -0.8% |       -48 B |        >-0.1% |  -5.7 KiB → -5.75 KiB |     161 → 162 |             -36.3 B | `rewind`        | `FilterIterator`             |

#### Total memory growth

Means divide by every call, including recursive ones.

##### Regressions

Functions with the largest increase in memory growth within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self memory growth on the base or the current side.

| Change |        Delta |             % |       Memory growth |             Calls |                Mean | Function               | Location                                                       |
| -----: | -----------: | ------------: | ------------------: | ----------------: | ------------------: | ---------------------- | -------------------------------------------------------------- |
|  +1.7% | +638.468 KiB | 30.6% → 30.8% | 35.8 MiB → 36.4 MiB | 114,742 → 116,846 |       327 B → 326 B | `match`                | `Composer\Pcre\Preg`                                           |
|  +1.7% | +638.468 KiB | 30.6% → 30.8% | 35.8 MiB → 36.4 MiB | 114,742 → 116,846 |       327 B → 326 B | `pregMatch`            | `Composer\Pcre\Preg`                                           |
|  +1.7% | +638.468 KiB | 30.7% → 30.8% | 35.8 MiB → 36.4 MiB | 116,194 → 118,310 |               323 B | `preg_match`           | `<unknown>`                                                    |
|  +1.7% |   +68.39 KiB |          3.3% |  3.83 MiB → 3.9 MiB | 110,607 → 112,666 |     36.4 B → 36.3 B | `matchStrictGroups`    | `Composer\Pcre\Preg`                                           |
|  +0.8% |  +58.148 KiB |          5.8% | 6.76 MiB → 6.81 MiB |         837 → 844 |            8.27 KiB | `current`              | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  +0.9% |  +49.773 KiB |          4.4% | 5.19 MiB → 5.24 MiB |     2,833 → 2,858 |            1.88 KiB | `next`                 | `FilterIterator`                                               |
|  +1.2% |  +34.289 KiB |          2.4% | 2.79 MiB → 2.82 MiB |         654 → 660 | 4.37 KiB → 4.38 KiB | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  +1.1% |  +30.875 KiB |          2.4% | 2.85 MiB → 2.88 MiB |         654 → 660 | 4.47 KiB → 4.48 KiB | `php_strip_whitespace` | `<unknown>`                                                    |
|  +0.5% |  +25.296 KiB |          4.2% | 4.93 MiB → 4.95 MiB |                 1 | 4.93 MiB → 4.95 MiB | `doRun`                | `Symfony\Component\Console\Application`                        |
|  +0.5% |  +25.296 KiB |          4.2% | 4.91 MiB → 4.94 MiB |                 1 | 4.91 MiB → 4.94 MiB | `doRunCommand`         | `Symfony\Component\Console\Application`                        |
|  +0.5% |  +25.296 KiB |          4.2% | 4.91 MiB → 4.94 MiB |                 1 | 4.91 MiB → 4.94 MiB | `run`                  | `Symfony\Component\Console\Command\Command`                    |
|  +0.5% |  +24.062 KiB |   3.9% → 3.8% |  4.5 MiB → 4.52 MiB |                 1 |  4.5 MiB → 4.52 MiB | `create`               | `Composer\Factory`                                             |
|  +0.5% |  +24.062 KiB |   3.9% → 3.8% |  4.5 MiB → 4.52 MiB |                 2 | 2.25 MiB → 2.26 MiB | `createComposer`       | `Composer\Factory`                                             |
|  +0.5% |  +24.062 KiB |   3.9% → 3.8% |  4.5 MiB → 4.52 MiB |                 1 |  4.5 MiB → 4.52 MiB | `getComposer`          | `Composer\Console\Application`                                 |
|  +0.5% |  +24.062 KiB |   3.9% → 3.8% | 4.51 MiB → 4.53 MiB |                 1 | 4.51 MiB → 4.53 MiB | `initialize`           | `Composer\Command\BaseCommand`                                 |
|  +0.5% |  +24.062 KiB |   3.9% → 3.8% |  4.5 MiB → 4.52 MiB |                 1 |  4.5 MiB → 4.52 MiB | `tryComposer`          | `Composer\Command\BaseCommand`                                 |
|  +0.3% |  +23.437 KiB |          6.7% |  7.87 MiB → 7.9 MiB |                 1 |  7.87 MiB → 7.9 MiB | `doRun`                | `Composer\Console\Application`                                 |
|  +0.3% |  +23.437 KiB |   6.8% → 6.7% |  7.88 MiB → 7.9 MiB |                 1 |  7.88 MiB → 7.9 MiB | `run`                  | `Composer\Console\Application`                                 |
|  +0.3% |  +23.437 KiB |   6.8% → 6.7% |  7.88 MiB → 7.9 MiB |                 1 |  7.88 MiB → 7.9 MiB | `run`                  | `Symfony\Component\Console\Application`                        |
|  +0.2% |  +20.585 KiB |   7.5% → 7.4% |  8.78 MiB → 8.8 MiB |                 1 |  8.78 MiB → 8.8 MiB | `main()`               | `<unknown>`                                                    |

###### Ours

| Change |        Delta |             % |       Memory growth |             Calls |                Mean | Function            | Location                                                       |
| -----: | -----------: | ------------: | ------------------: | ----------------: | ------------------: | ------------------- | -------------------------------------------------------------- |
|  +1.7% | +638.468 KiB | 30.6% → 30.8% | 35.8 MiB → 36.4 MiB | 114,742 → 116,846 |       327 B → 326 B | `match`             | `Composer\Pcre\Preg`                                           |
|  +1.7% | +638.468 KiB | 30.6% → 30.8% | 35.8 MiB → 36.4 MiB | 114,742 → 116,846 |       327 B → 326 B | `pregMatch`         | `Composer\Pcre\Preg`                                           |
|  +1.7% |   +68.39 KiB |          3.3% |  3.83 MiB → 3.9 MiB | 110,607 → 112,666 |     36.4 B → 36.3 B | `matchStrictGroups` | `Composer\Pcre\Preg`                                           |
|  +0.8% |  +58.148 KiB |          5.8% | 6.76 MiB → 6.81 MiB |         837 → 844 |            8.27 KiB | `current`           | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  +1.2% |  +34.289 KiB |          2.4% | 2.79 MiB → 2.82 MiB |         654 → 660 | 4.37 KiB → 4.38 KiB | `findClasses`       | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  +0.5% |  +25.296 KiB |          4.2% | 4.93 MiB → 4.95 MiB |                 1 | 4.93 MiB → 4.95 MiB | `doRun`             | `Symfony\Component\Console\Application`                        |
|  +0.5% |  +25.296 KiB |          4.2% | 4.91 MiB → 4.94 MiB |                 1 | 4.91 MiB → 4.94 MiB | `doRunCommand`      | `Symfony\Component\Console\Application`                        |
|  +0.5% |  +25.296 KiB |          4.2% | 4.91 MiB → 4.94 MiB |                 1 | 4.91 MiB → 4.94 MiB | `run`               | `Symfony\Component\Console\Command\Command`                    |
|  +0.5% |  +24.062 KiB |   3.9% → 3.8% |  4.5 MiB → 4.52 MiB |                 1 |  4.5 MiB → 4.52 MiB | `create`            | `Composer\Factory`                                             |
|  +0.5% |  +24.062 KiB |   3.9% → 3.8% |  4.5 MiB → 4.52 MiB |                 2 | 2.25 MiB → 2.26 MiB | `createComposer`    | `Composer\Factory`                                             |
|  +0.5% |  +24.062 KiB |   3.9% → 3.8% |  4.5 MiB → 4.52 MiB |                 1 |  4.5 MiB → 4.52 MiB | `getComposer`       | `Composer\Console\Application`                                 |
|  +0.5% |  +24.062 KiB |   3.9% → 3.8% | 4.51 MiB → 4.53 MiB |                 1 | 4.51 MiB → 4.53 MiB | `initialize`        | `Composer\Command\BaseCommand`                                 |
|  +0.5% |  +24.062 KiB |   3.9% → 3.8% |  4.5 MiB → 4.52 MiB |                 1 |  4.5 MiB → 4.52 MiB | `tryComposer`       | `Composer\Command\BaseCommand`                                 |
|  +0.3% |  +23.437 KiB |          6.7% |  7.87 MiB → 7.9 MiB |                 1 |  7.87 MiB → 7.9 MiB | `doRun`             | `Composer\Console\Application`                                 |
|  +0.3% |  +23.437 KiB |   6.8% → 6.7% |  7.88 MiB → 7.9 MiB |                 1 |  7.88 MiB → 7.9 MiB | `run`               | `Composer\Console\Application`                                 |
|  +0.3% |  +23.437 KiB |   6.8% → 6.7% |  7.88 MiB → 7.9 MiB |                 1 |  7.88 MiB → 7.9 MiB | `run`               | `Symfony\Component\Console\Application`                        |
|  +0.2% |  +20.585 KiB |   7.5% → 7.4% |  8.78 MiB → 8.8 MiB |                 1 |  8.78 MiB → 8.8 MiB | `main()`            | `<unknown>`                                                    |
|  +1.0% |   +19.89 KiB |          1.6% | 1.89 MiB → 1.91 MiB |     2,485 → 2,509 |       799 B → 800 B | `normalizePath`     | `Composer\Util\Filesystem`                                     |
|  +1.6% |  +17.945 KiB |          0.9% |  1.08 MiB → 1.1 MiB |                 1 |  1.08 MiB → 1.1 MiB | `load`              | `Composer\Package\Loader\RootPackageLoader`                    |
|  +1.0% |  +17.632 KiB |          1.5% | 1.81 MiB → 1.82 MiB |     1,308 → 1,320 |            1.41 KiB | `matchAll`          | `Composer\Pcre\Preg`                                           |

###### Standard library

| Change |        Delta |             % |       Memory growth |             Calls |                Mean | Function               | Location                     |
| -----: | -----------: | ------------: | ------------------: | ----------------: | ------------------: | ---------------------- | ---------------------------- |
|  +1.7% | +638.468 KiB | 30.7% → 30.8% | 35.8 MiB → 36.4 MiB | 116,194 → 118,310 |               323 B | `preg_match`           | `<unknown>`                  |
|  +0.9% |  +49.773 KiB |          4.4% | 5.19 MiB → 5.24 MiB |     2,833 → 2,858 |            1.88 KiB | `next`                 | `FilterIterator`             |
|  +1.1% |  +30.875 KiB |          2.4% | 2.85 MiB → 2.88 MiB |         654 → 660 | 4.47 KiB → 4.48 KiB | `php_strip_whitespace` | `<unknown>`                  |
|  +1.0% |  +18.031 KiB |          1.6% | 1.85 MiB → 1.87 MiB |     3,392 → 3,422 |               573 B | `explode`              | `<unknown>`                  |
|  +0.9% |  +17.632 KiB |          1.6% | 1.83 MiB → 1.84 MiB |     1,319 → 1,331 |            1.42 KiB | `preg_match_all`       | `<unknown>`                  |
|  +1.4% |   +15.75 KiB |          1.0% | 1.12 MiB → 1.14 MiB |   31,418 → 31,859 |              37.4 B | `substr`               | `<unknown>`                  |
|  +0.6% |   +8.343 KiB |          1.1% | 1.27 MiB → 1.28 MiB |         161 → 162 |            8.09 KiB | `rewind`               | `FilterIterator`             |
|  +0.7% |   +8.304 KiB |          1.0% | 1.21 MiB → 1.22 MiB |         149 → 150 |             8.3 KiB | `getChildren`          | `RecursiveDirectoryIterator` |
|  +4.7% |       +4 KiB |          0.1% | 84.6 KiB → 88.6 KiB |         710 → 716 |       122 B → 127 B | `ltrim`                | `<unknown>`                  |
|  +4.7% |       +4 KiB |          0.1% | 85.6 KiB → 89.6 KiB |                45 |  1.9 KiB → 1.99 KiB | `preg_replace`         | `<unknown>`                  |
|  +4.1% |       +4 KiB |          0.1% |  97.5 KiB → 101 KiB |     7,577 → 7,655 |     13.2 B → 13.6 B | `strtr`                | `<unknown>`                  |
|  +1.2% |   +3.953 KiB |          0.3% |   326 KiB → 330 KiB |     4,732 → 4,786 |     70.5 B → 70.6 B | `dirname`              | `<unknown>`                  |
|  +0.8% |       +3 KiB |          0.3% |   387 KiB → 390 KiB |     1,242 → 1,254 |       319 B → 318 B | `var_export`           | `<unknown>`                  |
|  +1.1% |   +2.687 KiB |          0.2% |   248 KiB → 250 KiB |     3,272 → 3,302 |     77.5 B → 77.7 B | `implode`              | `<unknown>`                  |
|  +0.3% |       +816 B |          0.2% |   256 KiB → 257 KiB |                 5 | 51.2 KiB → 51.4 KiB | `json_decode`          | `<unknown>`                  |
|  +1.1% |       +800 B |          0.1% | 73.9 KiB → 74.7 KiB |     1,674 → 1,688 |     45.2 B → 45.3 B | `getFilename`          | `DirectoryIterator`          |
|  +1.0% |       +720 B |          0.1% | 69.7 KiB → 70.4 KiB |         837 → 844 |     85.3 B → 85.5 B | `key`                  | `FilesystemIterator`         |
|  +1.1% |       +704 B |          0.1% | 65.4 KiB → 66.1 KiB |         675 → 681 |     99.2 B → 99.3 B | `realpath`             | `<unknown>`                  |
|  +1.0% |       +544 B |         <0.1% |   53.5 KiB → 54 KiB |         837 → 844 |     65.5 B → 65.6 B | `__construct`          | `SplFileInfo`                |
|    new |       +384 B |  0.0% → <0.1% |         0 B → 384 B |             0 → 2 |         0 B → 192 B | `hash`                 | `<unknown>`                  |

##### Improvements

Functions with the largest decrease in memory growth within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self memory growth on the base or the current side.

|  Change |       Delta |            % |         Memory growth |     Calls |                Mean | Function             | Location                                                           |
| ------: | ----------: | -----------: | --------------------: | --------: | ------------------: | -------------------- | ------------------------------------------------------------------ |
|  -18.0% | -64.718 KiB |  0.3% → 0.2% |     359 KiB → 295 KiB |         1 |   359 KiB → 295 KiB | `createRepository`   | `Composer\Repository\RepositoryManager`                            |
|   -0.6% |  -47.07 KiB |  6.7% → 6.5% |   7.79 MiB → 7.75 MiB |       226 | 35.3 KiB → 35.1 KiB | `loadClass`          | `Composer\Autoload\ClassLoader`                                    |
|   -0.6% |  -47.07 KiB |  6.7% → 6.5% |   7.77 MiB → 7.72 MiB |       225 | 35.3 KiB → 35.1 KiB | `{closure}`          | `Composer\Autoload`                                                |
|  -18.2% | -10.039 KiB |        <0.1% |       55 KiB → 45 KiB |         1 |     55 KiB → 45 KiB | `configure`          | `Composer\Command\InitCommand`                                     |
|   -2.9% |     -10 KiB |         0.3% |     341 KiB → 331 KiB |        34 |   10 KiB → 9.72 KiB | `__construct`        | `Symfony\Component\Console\Command\Command`                        |
|   -0.4% |  -9.937 KiB |         2.0% |   2.34 MiB → 2.33 MiB |         3 |   798 KiB → 794 KiB | `find`               | `Symfony\Component\Console\Application`                            |
|   -0.4% |  -9.937 KiB |  2.0% → 1.9% |    2.3 MiB → 2.29 MiB |         1 |  2.3 MiB → 2.29 MiB | `getDefaultCommands` | `Composer\Console\Application`                                     |
|   -0.4% |  -9.937 KiB |         2.0% |   2.34 MiB → 2.33 MiB |       148 | 16.2 KiB → 16.1 KiB | `init`               | `Symfony\Component\Console\Application`                            |
|   -2.0% |      -4 KiB |         0.2% |     199 KiB → 195 KiB |       105 |  1.9 KiB → 1.86 KiB | `createInstanceFor`  | `JsonSchema\Constraints\Factory`                                   |
|   -7.5% |      -880 B |        <0.1% |   11.5 KiB → 10.6 KiB |        48 |       245 B → 227 B | `readAndWrite`       | `Symfony\Component\Process\Pipes\UnixPipes`                        |
| removed |      -768 B | <0.1% → 0.0% |           768 B → 0 B |     4 → 0 |         192 B → 0 B | `md5`                | `<unknown>`                                                        |
|   -1.1% |      -736 B |         0.1% |   67.1 KiB → 66.4 KiB |         1 | 67.1 KiB → 66.4 KiB | `__construct`        | `Composer\Repository\ComposerRepository`                           |
|   -0.2% |      -736 B |         0.3% |               360 KiB |         1 |             360 KiB | `createRepos`        | `Composer\Repository\RepositoryFactory`                            |
|   -0.2% |      -736 B |         0.3% |     361 KiB → 360 KiB |         1 |   361 KiB → 360 KiB | `defaultRepos`       | `Composer\Repository\RepositoryFactory`                            |
|   -1.1% |      -640 B |       >-0.1% | -56.5 KiB → -57.1 KiB | 837 → 844 |   -69.1 B → -69.3 B | `hasChildren`        | `RecursiveDirectoryIterator`                                       |
|   -1.1% |      -640 B |       >-0.1% | -56.1 KiB → -56.8 KiB | 837 → 844 |   -68.7 B → -68.9 B | `hasChildren`        | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|   -1.1% |      -640 B |       >-0.1% |   -56.4 KiB → -57 KiB | 837 → 844 |     -69 B → -69.2 B | `hasChildren`        | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|   -1.1% |      -568 B |        <0.1% |     52.6 KiB → 52 KiB |         1 |   52.6 KiB → 52 KiB | `loadConfiguration`  | `Composer\IO\BaseIO`                                               |
|  -42.9% |      -384 B |        <0.1% |         896 B → 512 B |   49 → 48 |     18.3 B → 10.7 B | `microtime`          | `<unknown>`                                                        |
| removed |      -384 B | <0.1% → 0.0% |           384 B → 0 B |     1 → 0 |         384 B → 0 B | `uniqid`             | `<unknown>`                                                        |

###### Ours

| Change |       Delta |           % |         Memory growth |     Calls |                Mean | Function             | Location                                                           |
| -----: | ----------: | ----------: | --------------------: | --------: | ------------------: | -------------------- | ------------------------------------------------------------------ |
| -18.0% | -64.718 KiB | 0.3% → 0.2% |     359 KiB → 295 KiB |         1 |   359 KiB → 295 KiB | `createRepository`   | `Composer\Repository\RepositoryManager`                            |
|  -0.6% |  -47.07 KiB | 6.7% → 6.5% |   7.79 MiB → 7.75 MiB |       226 | 35.3 KiB → 35.1 KiB | `loadClass`          | `Composer\Autoload\ClassLoader`                                    |
|  -0.6% |  -47.07 KiB | 6.7% → 6.5% |   7.77 MiB → 7.72 MiB |       225 | 35.3 KiB → 35.1 KiB | `{closure}`          | `Composer\Autoload`                                                |
| -18.2% | -10.039 KiB |       <0.1% |       55 KiB → 45 KiB |         1 |     55 KiB → 45 KiB | `configure`          | `Composer\Command\InitCommand`                                     |
|  -2.9% |     -10 KiB |        0.3% |     341 KiB → 331 KiB |        34 |   10 KiB → 9.72 KiB | `__construct`        | `Symfony\Component\Console\Command\Command`                        |
|  -0.4% |  -9.937 KiB |        2.0% |   2.34 MiB → 2.33 MiB |         3 |   798 KiB → 794 KiB | `find`               | `Symfony\Component\Console\Application`                            |
|  -0.4% |  -9.937 KiB | 2.0% → 1.9% |    2.3 MiB → 2.29 MiB |         1 |  2.3 MiB → 2.29 MiB | `getDefaultCommands` | `Composer\Console\Application`                                     |
|  -0.4% |  -9.937 KiB |        2.0% |   2.34 MiB → 2.33 MiB |       148 | 16.2 KiB → 16.1 KiB | `init`               | `Symfony\Component\Console\Application`                            |
|  -2.0% |      -4 KiB |        0.2% |     199 KiB → 195 KiB |       105 |  1.9 KiB → 1.86 KiB | `createInstanceFor`  | `JsonSchema\Constraints\Factory`                                   |
|  -7.5% |      -880 B |       <0.1% |   11.5 KiB → 10.6 KiB |        48 |       245 B → 227 B | `readAndWrite`       | `Symfony\Component\Process\Pipes\UnixPipes`                        |
|  -1.1% |      -736 B |        0.1% |   67.1 KiB → 66.4 KiB |         1 | 67.1 KiB → 66.4 KiB | `__construct`        | `Composer\Repository\ComposerRepository`                           |
|  -0.2% |      -736 B |        0.3% |               360 KiB |         1 |             360 KiB | `createRepos`        | `Composer\Repository\RepositoryFactory`                            |
|  -0.2% |      -736 B |        0.3% |     361 KiB → 360 KiB |         1 |   361 KiB → 360 KiB | `defaultRepos`       | `Composer\Repository\RepositoryFactory`                            |
|  -1.1% |      -640 B |      >-0.1% | -56.1 KiB → -56.8 KiB | 837 → 844 |   -68.7 B → -68.9 B | `hasChildren`        | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  -1.1% |      -640 B |      >-0.1% |   -56.4 KiB → -57 KiB | 837 → 844 |     -69 B → -69.2 B | `hasChildren`        | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  -1.1% |      -568 B |       <0.1% |     52.6 KiB → 52 KiB |         1 |   52.6 KiB → 52 KiB | `loadConfiguration`  | `Composer\IO\BaseIO`                                               |
| -64.4% |      -376 B |      >-0.1% |       -584 B → -960 B |        48 |     -12.2 B → -20 B | `readPipes`          | `Symfony\Component\Process\Process`                                |
| -11.5% |      -256 B |       <0.1% |   2.17 KiB → 1.92 KiB |         3 |       741 B → 656 B | `Composer\{closure}` | `Composer\Config`                                                  |
|  -3.2% |      -256 B |       <0.1% |    7.7 KiB → 7.45 KiB |        50 |       158 B → 152 B | `get`                | `Composer\Config`                                                  |
|  -9.3% |      -256 B |       <0.1% |   2.69 KiB → 2.44 KiB |        40 |     68.8 B → 62.4 B | `process`            | `Composer\Config`                                                  |

###### Standard library

|  Change |  Delta |            % |         Memory growth |         Calls |                Mean | Function                | Location                     |
| ------: | -----: | -----------: | --------------------: | ------------: | ------------------: | ----------------------- | ---------------------------- |
| removed | -768 B | <0.1% → 0.0% |           768 B → 0 B |         4 → 0 |         192 B → 0 B | `md5`                   | `<unknown>`                  |
|   -1.1% | -640 B |       >-0.1% | -56.5 KiB → -57.1 KiB |     837 → 844 |   -69.1 B → -69.3 B | `hasChildren`           | `RecursiveDirectoryIterator` |
|  -42.9% | -384 B |        <0.1% |         896 B → 512 B |       49 → 48 |     18.3 B → 10.7 B | `microtime`             | `<unknown>`                  |
| removed | -384 B | <0.1% → 0.0% |           384 B → 0 B |         1 → 0 |         384 B → 0 B | `uniqid`                | `<unknown>`                  |
|   -6.3% | -256 B |        <0.1% |   3.97 KiB → 3.72 KiB | 3,198 → 3,228 |     1.27 B → 1.18 B | `preg_replace_callback` | `<unknown>`                  |
|  -20.0% | -128 B |        <0.1% |         640 B → 512 B |     630 → 633 |    1.02 B → 0.809 B | `assert`                | `<unknown>`                  |
|   -8.5% | -128 B |        <0.1% |   1.47 KiB → 1.34 KiB |       26 → 24 |     57.8 B → 57.3 B | `trim`                  | `<unknown>`                  |
|   -0.8% |  -80 B |       >-0.1% |   -10 KiB → -10.1 KiB |     837 → 844 |             -12.2 B | `next`                  | `DirectoryIterator`          |
|     ~0% |  -64 B |         0.1% |               129 KiB |       28 → 26 | 4.61 KiB → 4.96 KiB | `fread`                 | `<unknown>`                  |
|   -1.3% |  -56 B |       >-0.1% |  -4.24 KiB → -4.3 KiB |       47 → 46 |   -92.4 B → -95.7 B | `stream_select`         | `<unknown>`                  |

##### Callers

Callers with the largest change in contribution to each function's total memory growth. Inlining can make caller attribution imprecise.

###### `match` (`Composer\Pcre\Preg`)

| Change |        Delta |     % |       Memory growth |             Calls | Caller              | Location             |
| -----: | -----------: | ----: | ------------------: | ----------------: | ------------------- | -------------------- |
|  +1.7% | +636.078 KiB | 99.4% | 35.6 MiB → 36.2 MiB | 110,607 → 112,666 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  +1.2% |    +2.39 KiB |  0.6% |   206 KiB → 209 KiB |     4,135 → 4,180 | `isMatch`           | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |        Delta |      % |       Memory growth |             Calls | Caller  | Location             |
| -----: | -----------: | -----: | ------------------: | ----------------: | ------- | -------------------- |
|  +1.7% | +638.468 KiB | 100.0% | 35.8 MiB → 36.4 MiB | 114,742 → 116,846 | `match` | `Composer\Pcre\Preg` |

###### `preg_match` (`<unknown>`)

| Change |        Delta |     % |       Memory growth |             Calls | Caller      | Location             |
| -----: | -----------: | ----: | ------------------: | ----------------: | ----------- | -------------------- |
|  +1.7% | +638.468 KiB | 99.9% | 35.8 MiB → 36.4 MiB | 114,742 → 116,846 | `pregMatch` | `Composer\Pcre\Preg` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |      Delta |      % |      Memory growth |             Calls | Caller                | Location             |
| -----: | ---------: | -----: | -----------------: | ----------------: | --------------------- | -------------------- |
|  +1.7% | +68.39 KiB | 100.0% | 3.83 MiB → 3.9 MiB | 110,607 → 112,666 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

###### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |       Delta |             % |       Memory growth |     Calls | Caller   | Location         |
| -----: | ----------: | ------------: | ------------------: | --------: | -------- | ---------------- |
|  +0.9% | +49.851 KiB | 81.7% → 81.8% | 5.52 MiB → 5.57 MiB | 685 → 691 | `next`   | `FilterIterator` |
|  +0.7% |  +8.296 KiB | 18.3% → 18.2% |            1.24 MiB | 152 → 153 | `rewind` | `FilterIterator` |

###### `next` (`FilterIterator`)

| Change |       Delta |      % |       Memory growth |         Calls | Caller      | Location                                       |
| -----: | ----------: | -----: | ------------------: | ------------: | ----------- | ---------------------------------------------- |
|  +0.9% | +49.773 KiB | 100.0% | 5.19 MiB → 5.24 MiB | 2,179 → 2,198 | `next`      | `FilterIterator`                               |
|  +0.9% | +49.773 KiB | 100.0% | 5.19 MiB → 5.24 MiB |     654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |       Delta |      % |       Memory growth |     Calls | Caller      | Location                                       |
| -----: | ----------: | -----: | ------------------: | --------: | ----------- | ---------------------------------------------- |
|  +1.2% | +34.289 KiB | 100.0% | 2.79 MiB → 2.82 MiB | 654 → 660 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `php_strip_whitespace` (`<unknown>`)

| Change |       Delta |      % |       Memory growth |     Calls | Caller        | Location                                   |
| -----: | ----------: | -----: | ------------------: | --------: | ------------- | ------------------------------------------ |
|  +1.1% | +30.875 KiB | 100.0% | 2.85 MiB → 2.88 MiB | 654 → 660 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |       Memory growth | Calls | Caller  | Location                       |
| -----: | ----------: | -----: | ------------------: | ----: | ------- | ------------------------------ |
|  +0.5% | +25.296 KiB | 100.0% | 4.93 MiB → 4.95 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |       Memory growth | Calls | Caller  | Location                                |
| -----: | ----------: | -----: | ------------------: | ----: | ------- | --------------------------------------- |
|  +0.5% | +25.296 KiB | 100.0% | 4.91 MiB → 4.94 MiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |       Delta |      % |       Memory growth | Calls | Caller         | Location                                |
| -----: | ----------: | -----: | ------------------: | ----: | -------------- | --------------------------------------- |
|  +0.5% | +25.296 KiB | 100.0% | 4.91 MiB → 4.94 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `create` (`Composer\Factory`)

| Change |       Delta |      % |      Memory growth | Calls | Caller        | Location                       |
| -----: | ----------: | -----: | -----------------: | ----: | ------------- | ------------------------------ |
|  +0.5% | +24.062 KiB | 100.0% | 4.5 MiB → 4.52 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `createComposer` (`Composer\Factory`)

| Change |       Delta |      % |      Memory growth | Calls | Caller   | Location           |
| -----: | ----------: | -----: | -----------------: | ----: | -------- | ------------------ |
|  +0.5% | +24.062 KiB | 100.0% | 4.5 MiB → 4.52 MiB |     1 | `create` | `Composer\Factory` |

###### `getComposer` (`Composer\Console\Application`)

| Change |       Delta |      % |      Memory growth | Calls | Caller        | Location                       |
| -----: | ----------: | -----: | -----------------: | ----: | ------------- | ------------------------------ |
|  +0.5% | +24.062 KiB | 100.0% | 4.5 MiB → 4.52 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `initialize` (`Composer\Command\BaseCommand`)

| Change |       Delta |      % |       Memory growth | Calls | Caller | Location                                    |
| -----: | ----------: | -----: | ------------------: | ----: | ------ | ------------------------------------------- |
|  +0.5% | +24.062 KiB | 100.0% | 4.51 MiB → 4.53 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

| Change |       Delta |      % |      Memory growth | Calls | Caller       | Location                       |
| -----: | ----------: | -----: | -----------------: | ----: | ------------ | ------------------------------ |
|  +0.5% | +24.062 KiB | 100.0% | 4.5 MiB → 4.52 MiB |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `doRun` (`Composer\Console\Application`)

| Change |       Delta |      % |      Memory growth | Calls | Caller | Location                                |
| -----: | ----------: | -----: | -----------------: | ----: | ------ | --------------------------------------- |
|  +0.3% | +23.437 KiB | 100.0% | 7.87 MiB → 7.9 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |       Delta |      % |      Memory growth | Calls | Caller   | Location    |
| -----: | ----------: | -----: | -----------------: | ----: | -------- | ----------- |
|  +0.3% | +23.437 KiB | 100.0% | 7.88 MiB → 7.9 MiB |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |      Memory growth | Calls | Caller | Location                       |
| -----: | ----------: | -----: | -----------------: | ----: | ------ | ------------------------------ |
|  +0.3% | +23.437 KiB | 100.0% | 7.88 MiB → 7.9 MiB |     1 | `run`  | `Composer\Console\Application` |

###### `normalizePath` (`Composer\Util\Filesystem`)

| Change |       Delta |     % |       Memory growth |         Calls | Caller             | Location                              |
| -----: | ----------: | ----: | ------------------: | ------------: | ------------------ | ------------------------------------- |
|  +1.0% | +10.812 KiB | 53.3% | 1.01 MiB → 1.02 MiB | 1,235 → 1,247 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator` |
|  +1.0% |  +9.078 KiB | 46.1% |   894 KiB → 903 KiB | 1,234 → 1,246 | `findShortestPath` | `Composer\Util\Filesystem`            |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change |       Delta |      % |      Memory growth | Calls | Caller           | Location           |
| -----: | ----------: | -----: | -----------------: | ----: | ---------------- | ------------------ |
|  +1.6% | +17.945 KiB | 100.0% | 1.08 MiB → 1.1 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `matchAll` (`Composer\Pcre\Preg`)

| Change |       Delta |     % |       Memory growth |     Calls | Caller                 | Location                                   |
| -----: | ----------: | ----: | ------------------: | --------: | ---------------------- | ------------------------------------------ |
|  +1.0% | +12.945 KiB | 73.4% | 1.33 MiB → 1.34 MiB | 654 → 660 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser` |
|  +1.0% |  +4.687 KiB | 26.6% |   493 KiB → 497 KiB | 654 → 660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                       |

###### `explode` (`<unknown>`)

| Change |       Delta |     % |       Memory growth |         Calls | Caller          | Location                                       |
| -----: | ----------: | ----: | ------------------: | ------------: | --------------- | ---------------------------------------------- |
|  +1.0% | +14.015 KiB | 72.8% | 1.35 MiB → 1.36 MiB | 2,485 → 2,509 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  +1.0% |  +4.015 KiB | 21.9% |   416 KiB → 420 KiB |     654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `preg_match_all` (`<unknown>`)

| Change |       Delta |     % |       Memory growth |         Calls | Caller     | Location             |
| -----: | ----------: | ----: | ------------------: | ------------: | ---------- | -------------------- |
|  +1.0% | +17.632 KiB | 98.8% | 1.81 MiB → 1.82 MiB | 1,308 → 1,320 | `matchAll` | `Composer\Pcre\Preg` |

###### `substr` (`<unknown>`)

| Change |      Delta |             % |       Memory growth |           Calls | Caller             | Location                                       |
| -----: | ---------: | ------------: | ------------------: | --------------: | ------------------ | ---------------------------------------------- |
|  +1.5% | +12.64 KiB | 71.8% → 72.0% |   824 KiB → 837 KiB | 25,610 → 26,003 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  +1.1% | +1.578 KiB |         12.5% |   144 KiB → 145 KiB |   1,868 → 1,886 | `normalizePath`    | `Composer\Util\Filesystem`                     |
|  +1.1% |     +880 B |          6.8% | 77.7 KiB → 78.6 KiB |   1,234 → 1,246 | `findShortestPath` | `Composer\Util\Filesystem`                     |
|  +1.1% |     +688 B |          5.5% | 63.1 KiB → 63.7 KiB |       654 → 660 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `rewind` (`FilterIterator`)

| Change |      Delta |             % | Memory growth |     Calls | Caller | Location         |
| -----: | ---------: | ------------: | ------------: | --------: | ------ | ---------------- |
|  +0.7% | +8.343 KiB | 93.2% → 93.3% |      1.19 MiB | 146 → 147 | `next` | `FilterIterator` |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |      Delta |      % |       Memory growth |     Calls | Caller        | Location                                                       |
| -----: | ---------: | -----: | ------------------: | --------: | ------------- | -------------------------------------------------------------- |
|  +0.7% | +8.304 KiB | 100.0% | 1.21 MiB → 1.22 MiB | 149 → 150 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `ltrim` (`<unknown>`)

| Change |  Delta |     % |       Memory growth | Calls | Caller          | Location                              |
| -----: | -----: | ----: | ------------------: | ----: | --------------- | ------------------------------------- |
|  +4.8% | +4 KiB | 99.5% | 84.1 KiB → 88.1 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `preg_replace` (`<unknown>`)

| Change |  Delta |             % |       Memory growth | Calls | Caller    | Location             |
| -----: | -----: | ------------: | ------------------: | ----: | --------- | -------------------- |
|  +4.7% | +4 KiB | 98.5% → 98.6% | 84.4 KiB → 88.4 KiB |     4 | `replace` | `Composer\Pcre\Preg` |

###### `strtr` (`<unknown>`)

| Change |  Delta |             % |       Memory growth | Calls | Caller          | Location                              |
| -----: | -----: | ------------: | ------------------: | ----: | --------------- | ------------------------------------- |
|  +5.0% | +4 KiB | 82.2% → 82.9% | 80.1 KiB → 84.1 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

###### `dirname` (`<unknown>`)

| Change |      Delta |     % |     Memory growth |         Calls | Caller             | Location                   |
| -----: | ---------: | ----: | ----------------: | ------------: | ------------------ | -------------------------- |
|  +1.2% | +3.953 KiB | 99.4% | 324 KiB → 328 KiB | 4,709 → 4,763 | `findShortestPath` | `Composer\Util\Filesystem` |

###### `var_export` (`<unknown>`)

| Change |    Delta |             % |     Memory growth |     Calls | Caller        | Location                              |
| -----: | -------: | ------------: | ----------------: | --------: | ------------- | ------------------------------------- |
|  +1.0% | +1.5 KiB | 40.0% → 40.1% | 155 KiB → 156 KiB | 618 → 624 | `dump`        | `Composer\Autoload\AutoloadGenerator` |
|  +1.0% | +1.5 KiB | 40.0% → 40.1% | 155 KiB → 156 KiB | 618 → 624 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

###### `implode` (`<unknown>`)

| Change |  Delta |     % |       Memory growth |         Calls | Caller          | Location                                       |
| -----: | -----: | ----: | ------------------: | ------------: | --------------- | ---------------------------------------------- |
|  +1.1% | +2 KiB | 72.0% |   178 KiB → 180 KiB | 2,485 → 2,509 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  +1.1% | +704 B | 26.1% | 64.7 KiB → 65.4 KiB |     654 → 660 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `json_decode` (`<unknown>`)

| Change |  Delta |     % |     Memory growth | Calls | Caller       | Location                      |
| -----: | -----: | ----: | ----------------: | ----: | ------------ | ----------------------------- |
|  +0.3% | +816 B | 97.3% | 249 KiB → 250 KiB |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever` |

###### `getFilename` (`DirectoryIterator`)

| Change |  Delta |     % |     Memory growth |     Calls | Caller    | Location                                                           |
| -----: | -----: | ----: | ----------------: | --------: | --------- | ------------------------------------------------------------------ |
|  +1.1% | +400 B | 50.0% | 37 KiB → 37.3 KiB | 837 → 844 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  +1.1% | +400 B | 50.0% | 37 KiB → 37.3 KiB | 837 → 844 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |

###### `key` (`FilesystemIterator`)

| Change |  Delta |     % |       Memory growth |     Calls | Caller   | Location         |
| -----: | -----: | ----: | ------------------: | --------: | -------- | ---------------- |
|  +1.1% | +624 B | 81.1% | 56.5 KiB → 57.1 KiB | 685 → 691 | `next`   | `FilterIterator` |
|  +0.7% |  +96 B | 18.9% | 13.2 KiB → 13.3 KiB | 152 → 153 | `rewind` | `FilterIterator` |

###### `realpath` (`<unknown>`)

| Change |  Delta |             % |       Memory growth |     Calls | Caller      | Location                                       |
| -----: | -----: | ------------: | ------------------: | --------: | ----------- | ---------------------------------------------- |
|  +1.1% | +704 B | 97.4% → 97.5% | 63.7 KiB → 64.4 KiB | 657 → 663 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `__construct` (`SplFileInfo`)

| Change |  Delta |      % |     Memory growth |     Calls | Caller        | Location                               |
| -----: | -----: | -----: | ----------------: | --------: | ------------- | -------------------------------------- |
|  +1.0% | +544 B | 100.0% | 53.5 KiB → 54 KiB | 837 → 844 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |

###### `hash` (`<unknown>`)

| Change |  Delta |            % | Memory growth | Calls | Caller           | Location                  |
| -----: | -----: | -----------: | ------------: | ----: | ---------------- | ------------------------- |
|    new | +192 B | 0.0% → 50.0% |   0 B → 192 B | 0 → 1 | `__construct`    | `Composer\Package\Locker` |
|    new | +192 B | 0.0% → 50.0% |   0 B → 192 B | 0 → 1 | `getContentHash` | `Composer\Package\Locker` |

###### `createRepository` (`Composer\Repository\RepositoryManager`)

| Change |       Delta |      % |     Memory growth | Calls | Caller        | Location                                |
| -----: | ----------: | -----: | ----------------: | ----: | ------------- | --------------------------------------- |
| -18.0% | -64.718 KiB | 100.0% | 359 KiB → 295 KiB |     1 | `createRepos` | `Composer\Repository\RepositoryFactory` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change |       Delta |             % |       Memory growth | Calls | Caller                  | Location                                        |
| -----: | ----------: | ------------: | ------------------: | ----: | ----------------------- | ----------------------------------------------- |
| -21.9% |     -64 KiB |   3.7% → 2.9% |   292 KiB → 228 KiB |     1 | `createRepository`      | `Composer\Repository\RepositoryManager`         |
|  -4.2% | -61.671 KiB | 18.5% → 17.8% | 1.44 MiB → 1.38 MiB |    62 | `{closure}`             | `Composer\Autoload`                             |
|  +7.5% |  +8.343 KiB |   1.4% → 1.5% |   111 KiB → 120 KiB | 1 → 2 | `createObject`          | `Composer\Package\Loader\ArrayLoader`           |
|  +5.5% |  +8.187 KiB |   1.9% → 2.0% |   148 KiB → 156 KiB |     1 | `hasPackageNamingError` | `Composer\Package\Loader\ValidatingArrayLoader` |
|  +1.3% |  +7.906 KiB |   7.7% → 7.9% |   616 KiB → 624 KiB |     9 | `doRun`                 | `Composer\Console\Application`                  |

###### `{closure}` (`Composer\Autoload`)

| Change |      Delta |      % |       Memory growth | Calls | Caller      | Location                        |
| -----: | ---------: | -----: | ------------------: | ----: | ----------- | ------------------------------- |
|  -0.6% | -47.07 KiB | 100.0% | 7.77 MiB → 7.72 MiB |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `configure` (`Composer\Command\InitCommand`)

| Change |       Delta |      % |   Memory growth | Calls | Caller        | Location                                    |
| -----: | ----------: | -----: | --------------: | ----: | ------------- | ------------------------------------------- |
| -18.2% | -10.039 KiB | 100.0% | 55 KiB → 45 KiB |     1 | `__construct` | `Symfony\Component\Console\Command\Command` |

###### `__construct` (`Symfony\Component\Console\Command\Command`)

| Change |   Delta |             % |     Memory growth | Calls | Caller               | Location                       |
| -----: | ------: | ------------: | ----------------: | ----: | -------------------- | ------------------------------ |
|  -3.3% | -10 KiB | 87.9% → 87.5% | 299 KiB → 289 KiB |    30 | `getDefaultCommands` | `Composer\Console\Application` |

###### `find` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |       Memory growth | Calls | Caller  | Location                       |
| -----: | ---------: | -----: | ------------------: | ----: | ------- | ------------------------------ |
|  -0.4% | -9.937 KiB | 100.0% | 2.34 MiB → 2.33 MiB |     2 | `doRun` | `Composer\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change |      Delta |      % |      Memory growth | Calls | Caller | Location                                |
| -----: | ---------: | -----: | -----------------: | ----: | ------ | --------------------------------------- |
|  -0.4% | -9.937 KiB | 100.0% | 2.3 MiB → 2.29 MiB |     1 | `init` | `Symfony\Component\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |       Memory growth | Calls | Caller | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | --------------------------------------- |
|  -0.4% | -9.937 KiB | 100.0% | 2.34 MiB → 2.33 MiB |     3 | `find` | `Symfony\Component\Console\Application` |

###### `createInstanceFor` (`JsonSchema\Constraints\Factory`)

| Change |  Delta |             % |       Memory growth | Calls | Caller           | Location                            |
| -----: | -----: | ------------: | ------------------: | ----: | ---------------- | ----------------------------------- |
|  -6.7% | -4 KiB | 30.0% → 28.5% | 59.7 KiB → 55.7 KiB |    45 | `checkUndefined` | `JsonSchema\Constraints\Constraint` |

###### `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`)

| Change |  Delta |      % |       Memory growth | Calls | Caller      | Location                            |
| -----: | -----: | -----: | ------------------: | ----: | ----------- | ----------------------------------- |
|  -7.5% | -880 B | 100.0% | 11.5 KiB → 10.6 KiB |    48 | `readPipes` | `Symfony\Component\Process\Process` |

###### `md5` (`<unknown>`)

|  Change |  Delta |            % | Memory growth | Calls | Caller                       | Location                              |
| ------: | -----: | -----------: | ------------: | ----: | ---------------------------- | ------------------------------------- |
| removed | -192 B | 25.0% → 0.0% |   192 B → 0 B | 1 → 0 | `Composer\Console\{closure}` | `Composer\Console\Application`        |
| removed | -192 B | 25.0% → 0.0% |   192 B → 0 B | 1 → 0 | `__construct`                | `Composer\Package\Locker`             |
| removed | -192 B | 25.0% → 0.0% |   192 B → 0 B | 1 → 0 | `dump`                       | `Composer\Autoload\AutoloadGenerator` |
| removed | -192 B | 25.0% → 0.0% |   192 B → 0 B | 1 → 0 | `getContentHash`             | `Composer\Package\Locker`             |

###### `__construct` (`Composer\Repository\ComposerRepository`)

| Change |  Delta |      % |       Memory growth | Calls | Caller             | Location                                |
| -----: | -----: | -----: | ------------------: | ----: | ------------------ | --------------------------------------- |
|  -1.1% | -736 B | 100.0% | 67.1 KiB → 66.4 KiB |     1 | `createRepository` | `Composer\Repository\RepositoryManager` |

###### `createRepos` (`Composer\Repository\RepositoryFactory`)

| Change |  Delta |      % | Memory growth | Calls | Caller         | Location                                |
| -----: | -----: | -----: | ------------: | ----: | -------------- | --------------------------------------- |
|  -0.2% | -736 B | 100.0% |       360 KiB |     1 | `defaultRepos` | `Composer\Repository\RepositoryFactory` |

###### `defaultRepos` (`Composer\Repository\RepositoryFactory`)

| Change |  Delta |      % |     Memory growth | Calls | Caller | Location                                    |
| -----: | -----: | -----: | ----------------: | ----: | ------ | ------------------------------------------- |
|  -0.2% | -736 B | 100.0% | 361 KiB → 360 KiB |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `hasChildren` (`RecursiveDirectoryIterator`)

| Change |  Delta |       % |         Memory growth |     Calls | Caller        | Location                                                       |
| -----: | -----: | ------: | --------------------: | --------: | ------------- | -------------------------------------------------------------- |
|  -1.1% | -640 B | -100.0% | -56.5 KiB → -57.1 KiB | 837 → 844 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `hasChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |  Delta |       % |       Memory growth |     Calls | Caller | Location         |
| -----: | -----: | ------: | ------------------: | --------: | ------ | ---------------- |
|  -1.1% | -640 B | -100.4% | -56.4 KiB → -57 KiB | 831 → 838 | `next` | `FilterIterator` |

###### `hasChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |  Delta |       % |       Memory growth |     Calls | Caller        | Location                                                           |
| -----: | -----: | ------: | ------------------: | --------: | ------------- | ------------------------------------------------------------------ |
|  -1.1% | -640 B | -100.0% | -56.4 KiB → -57 KiB | 837 → 844 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `loadConfiguration` (`Composer\IO\BaseIO`)

| Change |  Delta |      % |     Memory growth | Calls | Caller           | Location           |
| -----: | -----: | -----: | ----------------: | ----: | ---------------- | ------------------ |
|  -1.1% | -568 B | 100.0% | 52.6 KiB → 52 KiB |     1 | `createComposer` | `Composer\Factory` |

###### `microtime` (`<unknown>`)

|  Change |  Delta |            % | Memory growth | Calls | Caller                       | Location                       |
| ------: | -----: | -----------: | ------------: | ----: | ---------------------------- | ------------------------------ |
| removed | -384 B | 42.9% → 0.0% |   384 B → 0 B | 1 → 0 | `Composer\Console\{closure}` | `Composer\Console\Application` |

###### `uniqid` (`<unknown>`)

|  Change |  Delta |             % | Memory growth | Calls | Caller | Location                              |
| ------: | -----: | ------------: | ------------: | ----: | ------ | ------------------------------------- |
| removed | -384 B | 100.0% → 0.0% |   384 B → 0 B | 1 → 0 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `readPipes` (`Symfony\Component\Process\Process`)

| Change |       Delta |                   % |         Memory growth | Calls | Caller         | Location                            |
| -----: | ----------: | ------------------: | --------------------: | ----: | -------------- | ----------------------------------- |
| -48.9% | -17.218 KiB |   6172.6% → 1918.3% |     35.2 KiB → 18 KiB |    16 | `wait`         | `Symfony\Component\Process\Process` |
| +47.1% | +16.851 KiB | -6272.6% → -2018.3% | -35.8 KiB → -18.9 KiB |    32 | `updateStatus` | `Symfony\Component\Process\Process` |

###### `Composer\{closure}` (`Composer\Config`)

| Change |  Delta |      % |       Memory growth | Calls | Caller                  | Location    |
| -----: | -----: | -----: | ------------------: | ----: | ----------------------- | ----------- |
| -11.5% | -256 B | 100.0% | 2.17 KiB → 1.92 KiB |     3 | `preg_replace_callback` | `<unknown>` |

###### `get` (`Composer\Config`)

| Change |  Delta |             % |       Memory growth | Calls | Caller        | Location                                 |
| -----: | -----: | ------------: | ------------------: | ----: | ------------- | ---------------------------------------- |
| -10.4% | -256 B | 31.3% → 29.0% | 2.41 KiB → 2.16 KiB |     2 | `__construct` | `Composer\Repository\ComposerRepository` |

###### `process` (`Composer\Config`)

| Change |  Delta |      % |       Memory growth | Calls | Caller | Location          |
| -----: | -----: | -----: | ------------------: | ----: | ------ | ----------------- |
|  -9.3% | -256 B | 100.0% | 2.69 KiB → 2.44 KiB |    40 | `get`  | `Composer\Config` |

###### `preg_replace_callback` (`<unknown>`)

| Change |  Delta |             % |       Memory growth |         Calls | Caller            | Location             |
| -----: | -----: | ------------: | ------------------: | ------------: | ----------------- | -------------------- |
|  -6.6% | -256 B | 96.1% → 95.8% | 3.81 KiB → 3.56 KiB | 3,191 → 3,221 | `replaceCallback` | `Composer\Pcre\Preg` |

###### `assert` (`<unknown>`)

|  Change |  Delta |            % | Memory growth | Calls | Caller               | Location          |
| ------: | -----: | -----------: | ------------: | ----: | -------------------- | ----------------- |
| removed | -128 B | 20.0% → 0.0% |   128 B → 0 B | 3 → 0 | `Composer\{closure}` | `Composer\Config` |

###### `trim` (`<unknown>`)

|  Change |  Delta |           % | Memory growth | Calls | Caller            | Location           |
| ------: | -----: | ----------: | ------------: | ----: | ----------------- | ------------------ |
| removed | -128 B | 8.5% → 0.0% |   128 B → 0 B | 2 → 0 | `getComposerFile` | `Composer\Factory` |

###### `next` (`DirectoryIterator`)

| Change | Delta |       % |       Memory growth |     Calls | Caller | Location                                                       |
| -----: | ----: | ------: | ------------------: | --------: | ------ | -------------------------------------------------------------- |
|  -0.8% | -80 B | -100.0% | -10 KiB → -10.1 KiB | 837 → 844 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `fread` (`<unknown>`)

| Change | Delta |      % | Memory growth |   Calls | Caller         | Location                                    |
| -----: | ----: | -----: | ------------: | ------: | -------------- | ------------------------------------------- |
|    ~0% | -64 B | 100.0% |       129 KiB | 28 → 26 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `stream_select` (`<unknown>`)

| Change | Delta |                 % |        Memory growth |   Calls | Caller         | Location                                    |
| -----: | ----: | ----------------: | -------------------: | ------: | -------------- | ------------------------------------------- |
|  -1.0% | -56 B | -123.6% → -123.3% | -5.24 KiB → -5.3 KiB | 39 → 38 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

##### Callees

Callees with the largest change in contribution to each function's total memory growth. Inlining can make callee attribution imprecise.

###### `match` (`Composer\Pcre\Preg`)

| Change |        Delta |      % |       Memory growth |             Calls | Callee      | Location             |
| -----: | -----------: | -----: | ------------------: | ----------------: | ----------- | -------------------- |
|  +1.7% | +638.468 KiB | 100.0% | 35.8 MiB → 36.4 MiB | 114,742 → 116,846 | `pregMatch` | `Composer\Pcre\Preg` |

###### `pregMatch` (`Composer\Pcre\Preg`)

| Change |        Delta |      % |       Memory growth |             Calls | Callee       | Location    |
| -----: | -----------: | -----: | ------------------: | ----------------: | ------------ | ----------- |
|  +1.7% | +638.468 KiB | 100.0% | 35.8 MiB → 36.4 MiB | 114,742 → 116,846 | `preg_match` | `<unknown>` |

###### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change |        Delta |               % |       Memory growth |             Calls | Callee  | Location             |
| -----: | -----------: | --------------: | ------------------: | ----------------: | ------- | -------------------- |
|  +1.7% | +636.078 KiB | 927.2% → 927.3% | 35.6 MiB → 36.2 MiB | 110,607 → 112,666 | `match` | `Composer\Pcre\Preg` |

###### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |  Delta |    % |       Memory growth |     Calls | Callee        | Location                               |
| -----: | -----: | ---: | ------------------: | --------: | ------------- | -------------------------------------- |
|  +1.0% | +544 B | 0.8% | 53.6 KiB → 54.2 KiB | 837 → 844 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |
|  +1.1% | +400 B | 0.5% |   37 KiB → 37.3 KiB | 837 → 844 | `getFilename` | `DirectoryIterator`                    |

###### `next` (`FilterIterator`)

| Change |       Delta |             % |       Memory growth |         Calls | Callee        | Location                                                           |
| -----: | ----------: | ------------: | ------------------: | ------------: | ------------- | ------------------------------------------------------------------ |
|  +0.9% | +49.851 KiB |        106.4% | 5.52 MiB → 5.57 MiB |     685 → 691 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +0.9% | +49.773 KiB |        100.0% | 5.19 MiB → 5.24 MiB | 2,179 → 2,198 | `next`        | `FilterIterator`                                                   |
|  +0.7% |  +8.664 KiB |         23.8% |            1.24 MiB |     146 → 147 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  +0.7% |  +8.343 KiB | 22.9% → 22.8% |            1.19 MiB |     146 → 147 | `rewind`      | `FilterIterator`                                                   |
|  -1.1% |      -640 B |         -1.1% | -56.4 KiB → -57 KiB |     831 → 838 | `hasChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

###### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change |       Delta |               % |       Memory growth |     Calls | Callee                 | Location                                    |
| -----: | ----------: | --------------: | ------------------: | --------: | ---------------------- | ------------------------------------------- |
|  +1.1% | +30.875 KiB | 102.4% → 102.2% | 2.85 MiB → 2.88 MiB | 654 → 660 | `php_strip_whitespace` | `<unknown>`                                 |
|  +1.7% | +16.187 KiB |   33.7% → 33.9% |   964 KiB → 980 KiB | 654 → 660 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +1.0% | +12.945 KiB |   47.5% → 47.4% | 1.33 MiB → 1.34 MiB | 654 → 660 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  +0.9% |  +4.875 KiB |   18.0% → 17.9% |   513 KiB → 518 KiB | 654 → 660 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  +0.9% |      +288 B |            1.1% |   31 KiB → 31.3 KiB | 613 → 619 | `str_replace`          | `<unknown>`                                 |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |       Delta |     % |       Memory growth | Calls | Callee         | Location                                |
| -----: | ----------: | ----: | ------------------: | ----: | -------------- | --------------------------------------- |
|  +0.5% | +25.296 KiB | 99.7% | 4.91 MiB → 4.94 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |       Memory growth | Calls | Callee | Location                                    |
| -----: | ----------: | -----: | ------------------: | ----: | ------ | ------------------------------------------- |
|  +0.5% | +25.296 KiB | 100.0% | 4.91 MiB → 4.94 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |       Delta |     % |       Memory growth | Calls | Callee       | Location                               |
| -----: | ----------: | ----: | ------------------: | ----: | ------------ | -------------------------------------- |
|  +0.5% | +24.062 KiB | 91.7% | 4.51 MiB → 4.53 MiB |     1 | `initialize` | `Composer\Command\BaseCommand`         |
|  +0.4% |  +2.406 KiB | 11.0% |   552 KiB → 555 KiB |     1 | `execute`    | `Composer\Command\DumpAutoloadCommand` |

###### `create` (`Composer\Factory`)

| Change |       Delta |      % |      Memory growth | Calls | Callee           | Location           |
| -----: | ----------: | -----: | -----------------: | ----: | ---------------- | ------------------ |
|  +0.5% | +24.062 KiB | 100.0% | 4.5 MiB → 4.52 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `createComposer` (`Composer\Factory`)

| Change |       Delta |             % |      Memory growth | Calls | Callee                  | Location                                    |
| -----: | ----------: | ------------: | -----------------: | ----: | ----------------------- | ------------------------------------------- |
|  +1.6% | +17.945 KiB | 24.0% → 24.3% | 1.08 MiB → 1.1 MiB |     1 | `load`                  | `Composer\Package\Loader\RootPackageLoader` |
|  +0.3% |  +2.007 KiB | 14.2% → 14.1% |  652 KiB → 654 KiB |    11 | `loadClass`             | `Composer\Autoload\ClassLoader`             |
|  +0.3% |   +1.71 KiB |         12.1% |  558 KiB → 560 KiB |     1 | `createDownloadManager` | `Composer\Factory`                          |
|  +0.1% |      +976 B | 17.0% → 16.9% |  782 KiB → 783 KiB |     1 | `validateSchema`        | `Composer\Json\JsonFile`                    |
|  +0.1% |      +712 B | 15.1% → 15.0% |  694 KiB → 695 KiB |     1 | `createHttpDownloader`  | `Composer\Factory`                          |

###### `getComposer` (`Composer\Console\Application`)

| Change |       Delta |      % |      Memory growth | Calls | Callee   | Location           |
| -----: | ----------: | -----: | -----------------: | ----: | -------- | ------------------ |
|  +0.5% | +24.062 KiB | 100.0% | 4.5 MiB → 4.52 MiB |     1 | `create` | `Composer\Factory` |

###### `initialize` (`Composer\Command\BaseCommand`)

| Change |       Delta |     % |      Memory growth | Calls | Callee        | Location                       |
| -----: | ----------: | ----: | -----------------: | ----: | ------------- | ------------------------------ |
|  +0.5% | +24.062 KiB | 99.9% | 4.5 MiB → 4.52 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

| Change |       Delta |      % |      Memory growth | Calls | Callee        | Location                       |
| -----: | ----------: | -----: | -----------------: | ----: | ------------- | ------------------------------ |
|  +0.5% | +24.062 KiB | 100.0% | 4.5 MiB → 4.52 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `doRun` (`Composer\Console\Application`)

|  Change |       Delta |             % |       Memory growth | Calls | Callee        | Location                                |
| ------: | ----------: | ------------: | ------------------: | ----: | ------------- | --------------------------------------- |
|   +0.5% | +25.296 KiB | 62.6% → 62.7% | 4.93 MiB → 4.95 MiB |     1 | `doRun`       | `Symfony\Component\Console\Application` |
|   -0.4% |  -9.937 KiB | 29.7% → 29.5% | 2.34 MiB → 2.33 MiB |     2 | `find`        | `Symfony\Component\Console\Application` |
|   +1.3% |  +7.906 KiB |   7.6% → 7.7% |   616 KiB → 624 KiB |     9 | `loadClass`   | `Composer\Autoload\ClassLoader`         |
|     new |      +432 B |  0.0% → <0.1% |         0 B → 432 B | 0 → 1 | `isDocker`    | `Composer\Util\Platform`                |
| removed |      -128 B |  <0.1% → 0.0% |         128 B → 0 B | 1 → 0 | `file_exists` | `<unknown>`                             |

###### `run` (`Composer\Console\Application`)

| Change |       Delta |      % |      Memory growth | Calls | Callee | Location                                |
| -----: | ----------: | -----: | -----------------: | ----: | ------ | --------------------------------------- |
|  +0.3% | +23.437 KiB | 100.0% | 7.88 MiB → 7.9 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |       Delta |     % |      Memory growth | Calls | Callee  | Location                       |
| -----: | ----------: | ----: | -----------------: | ----: | ------- | ------------------------------ |
|  +0.3% | +23.437 KiB | 99.9% | 7.87 MiB → 7.9 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `main()` (`<unknown>`)

| Change |       Delta |             % |      Memory growth | Calls | Callee            | Location                        |
| -----: | ----------: | ------------: | -----------------: | ----: | ----------------- | ------------------------------- |
|  +0.3% | +23.437 KiB | 89.7% → 89.8% | 7.88 MiB → 7.9 MiB |     1 | `run`             | `Composer\Console\Application`  |
|  -0.9% |  -4.148 KiB |   5.2% → 5.1% |  463 KiB → 459 KiB |     3 | `loadClass`       | `Composer\Autoload\ClassLoader` |
|  +1.0% |  +1.296 KiB |          1.4% |  127 KiB → 129 KiB |     1 | `includeIfExists` | `<unknown>`                     |

###### `normalizePath` (`Composer\Util\Filesystem`)

| Change |       Delta |     % |       Memory growth |         Calls | Callee                | Location             |
| -----: | ----------: | ----: | ------------------: | ------------: | --------------------- | -------------------- |
|  +1.0% | +14.015 KiB | 71.2% | 1.35 MiB → 1.36 MiB | 2,485 → 2,509 | `explode`             | `<unknown>`          |
|  +1.1% |      +2 KiB |  9.2% |   178 KiB → 180 KiB | 2,485 → 2,509 | `implode`             | `<unknown>`          |
|  +1.1% |  +1.578 KiB |  7.4% |   144 KiB → 145 KiB | 1,868 → 1,886 | `substr`              | `<unknown>`          |
|  +1.0% |  +1.312 KiB |  7.0% |   136 KiB → 137 KiB | 2,485 → 2,509 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |
|  +1.0% |      +768 B |  4.0% | 77.8 KiB → 78.6 KiB | 2,485 → 2,509 | `replaceCallback`     | `Composer\Pcre\Preg` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change |       Delta |             % |     Memory growth | Calls | Callee                  | Location                                        |
| -----: | ----------: | ------------: | ----------------: | ----: | ----------------------- | ----------------------------------------------- |
|  +9.0% | +10.484 KiB | 10.5% → 11.3% | 116 KiB → 127 KiB |     1 | `load`                  | `Composer\Package\Loader\ArrayLoader`           |
|  +5.4% |  +8.187 KiB | 13.6% → 14.1% | 151 KiB → 159 KiB |     1 | `hasPackageNamingError` | `Composer\Package\Loader\ValidatingArrayLoader` |
|  -0.2% |      -736 B | 32.6% → 32.0% | 361 KiB → 360 KiB |     1 | `defaultRepos`          | `Composer\Repository\RepositoryFactory`         |
|    ~0% |        -8 B | 34.2% → 33.6% |           378 KiB |     1 | `guessVersion`          | `Composer\Package\Version\VersionGuesser`       |

###### `matchAll` (`Composer\Pcre\Preg`)

| Change |       Delta |      % |       Memory growth |         Calls | Callee           | Location    |
| -----: | ----------: | -----: | ------------------: | ------------: | ---------------- | ----------- |
|  +1.0% | +17.632 KiB | 100.0% | 1.81 MiB → 1.82 MiB | 1,308 → 1,320 | `preg_match_all` | `<unknown>` |

###### `rewind` (`FilterIterator`)

| Change |      Delta |     % |       Memory growth |     Calls | Callee    | Location                                                       |
| -----: | ---------: | ----: | ------------------: | --------: | --------- | -------------------------------------------------------------- |
|  +0.7% | +8.296 KiB | 97.1% |            1.24 MiB | 152 → 153 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  +0.7% |      +96 B |  1.0% | 13.2 KiB → 13.3 KiB | 152 → 153 | `key`     | `FilesystemIterator`                                           |

###### `getChildren` (`RecursiveDirectoryIterator`)

| Change |  Delta |    % |       Memory growth |     Calls | Callee        | Location                                                       |
| -----: | -----: | ---: | ------------------: | --------: | ------------- | -------------------------------------------------------------- |
|  +0.7% | +256 B | 3.0% | 37.4 KiB → 37.6 KiB | 149 → 150 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `createRepository` (`Composer\Repository\RepositoryManager`)

| Change |   Delta |             % |       Memory growth | Calls | Callee        | Location                                 |
| -----: | ------: | ------------: | ------------------: | ----: | ------------- | ---------------------------------------- |
| -21.9% | -64 KiB | 81.3% → 77.4% |   292 KiB → 228 KiB |     1 | `loadClass`   | `Composer\Autoload\ClassLoader`          |
|  -1.1% |  -736 B | 18.7% → 22.5% | 67.1 KiB → 66.4 KiB |     1 | `__construct` | `Composer\Repository\ComposerRepository` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change |      Delta |     % |       Memory growth | Calls | Callee      | Location            |
| -----: | ---------: | ----: | ------------------: | ----: | ----------- | ------------------- |
|  -0.6% | -47.07 KiB | 99.6% | 7.77 MiB → 7.72 MiB |   225 | `{closure}` | `Composer\Autoload` |

###### `{closure}` (`Composer\Autoload`)

| Change |       Delta |             % |       Memory growth | Calls | Callee      | Location                        |
| -----: | ----------: | ------------: | ------------------: | ----: | ----------- | ------------------------------- |
|  -4.2% | -61.671 KiB | 18.6% → 17.9% | 1.44 MiB → 1.38 MiB |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `configure` (`Composer\Command\InitCommand`)

| Change |      Delta |             % |       Memory growth | Calls | Callee      | Location                        |
| -----: | ---------: | ------------: | ------------------: | ----: | ----------- | ------------------------------- |
| -16.4% | -7.898 KiB | 87.5% → 89.4% | 48.1 KiB → 40.2 KiB | 2 → 1 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `__construct` (`Symfony\Component\Console\Command\Command`)

| Change |       Delta |             % |   Memory growth | Calls | Callee      | Location                          |
| -----: | ----------: | ------------: | --------------: | ----: | ----------- | --------------------------------- |
| -18.2% | -10.039 KiB | 16.2% → 13.6% | 55 KiB → 45 KiB |     1 | `configure` | `Composer\Command\InitCommand`    |
|  +0.1% |       +40 B | 16.8% → 17.3% |        57.3 KiB |     1 | `configure` | `Composer\Command\InstallCommand` |

###### `find` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |       Memory growth | Calls | Callee | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | --------------------------------------- |
|  -0.4% | -9.937 KiB | 100.0% | 2.34 MiB → 2.33 MiB |     3 | `init` | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change |   Delta |             % |     Memory growth | Calls | Callee        | Location                                    |
| -----: | ------: | ------------: | ----------------: | ----: | ------------- | ------------------------------------------- |
|  -3.3% | -10 KiB | 12.7% → 12.3% | 299 KiB → 289 KiB |    30 | `__construct` | `Symfony\Component\Console\Command\Command` |
|    ~0% |   +64 B | 77.4% → 77.7% |          1.78 MiB |    31 | `loadClass`   | `Composer\Autoload\ClassLoader`             |

###### `init` (`Symfony\Component\Console\Application`)

| Change |      Delta |     % |      Memory growth | Calls | Callee               | Location                       |
| -----: | ---------: | ----: | -----------------: | ----: | -------------------- | ------------------------------ |
|  -0.4% | -9.937 KiB | 98.4% | 2.3 MiB → 2.29 MiB |     1 | `getDefaultCommands` | `Composer\Console\Application` |

###### `createInstanceFor` (`JsonSchema\Constraints\Factory`)

| Change |  Delta |             % |     Memory growth | Calls | Callee      | Location                        |
| -----: | -----: | ------------: | ----------------: | ----: | ----------- | ------------------------------- |
|  -2.2% | -4 KiB | 92.5% → 92.3% | 185 KiB → 181 KiB |     8 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`)

| Change | Delta |                 % |        Memory growth |   Calls | Callee          | Location    |
| -----: | ----: | ----------------: | -------------------: | ------: | --------------- | ----------- |
|    ~0% | -64 B | 1125.3% → 1215.8% |              129 KiB | 28 → 26 | `fread`         | `<unknown>` |
|  -1.0% | -56 B |   -45.7% → -49.9% | -5.24 KiB → -5.3 KiB | 39 → 38 | `stream_select` | `<unknown>` |

###### `__construct` (`Composer\Repository\ComposerRepository`)

| Change |  Delta |             % |       Memory growth | Calls | Callee      | Location                        |
| -----: | -----: | ------------: | ------------------: | ----: | ----------- | ------------------------------- |
|  -0.8% | -480 B | 88.5% → 88.7% | 59.4 KiB → 58.9 KiB |     2 | `loadClass` | `Composer\Autoload\ClassLoader` |
| -10.4% | -256 B |   3.6% → 3.2% | 2.41 KiB → 2.16 KiB |     2 | `get`       | `Composer\Config`               |

###### `createRepos` (`Composer\Repository\RepositoryFactory`)

| Change |       Delta |             % |     Memory growth | Calls | Callee             | Location                                |
| -----: | ----------: | ------------: | ----------------: | ----: | ------------------ | --------------------------------------- |
| -18.0% | -64.718 KiB | 99.7% → 81.9% | 359 KiB → 295 KiB |     1 | `createRepository` | `Composer\Repository\RepositoryManager` |

###### `defaultRepos` (`Composer\Repository\RepositoryFactory`)

| Change |  Delta |     % | Memory growth | Calls | Callee        | Location                                |
| -----: | -----: | ----: | ------------: | ----: | ------------- | --------------------------------------- |
|  -0.2% | -736 B | 99.9% |       360 KiB |     1 | `createRepos` | `Composer\Repository\RepositoryFactory` |

###### `hasChildren` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

| Change |  Delta |       % |       Memory growth |     Calls | Callee        | Location                                                       |
| -----: | -----: | ------: | ------------------: | --------: | ------------- | -------------------------------------------------------------- |
|  -1.1% | -640 B | -100.4% | -56.4 KiB → -57 KiB | 837 → 844 | `hasChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

###### `hasChildren` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change |  Delta |       % |         Memory growth |     Calls | Callee        | Location                     |
| -----: | -----: | ------: | --------------------: | --------: | ------------- | ---------------------------- |
|  -1.1% | -640 B | -100.2% | -56.5 KiB → -57.1 KiB | 837 → 844 | `hasChildren` | `RecursiveDirectoryIterator` |

###### `loadConfiguration` (`Composer\IO\BaseIO`)

| Change |  Delta |     % |       Memory growth | Calls | Callee      | Location                        |
| -----: | -----: | ----: | ------------------: | ----: | ----------- | ------------------------------- |
|  -1.1% | -568 B | 99.2% | 52.1 KiB → 51.6 KiB |     1 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `readPipes` (`Symfony\Component\Process\Process`)

| Change |  Delta |                 % |       Memory growth | Calls | Callee         | Location                                    |
| -----: | -----: | ----------------: | ------------------: | ----: | -------------- | ------------------------------------------- |
|  -7.5% | -880 B | 2012.3% → 1132.5% | 11.5 KiB → 10.6 KiB |    48 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

###### `Composer\{closure}` (`Composer\Config`)

|  Change |  Delta |           % | Memory growth | Calls | Callee      | Location    |
| ------: | -----: | ----------: | ------------: | ----: | ----------- | ----------- |
| removed | -128 B | 5.8% → 0.0% |   128 B → 0 B | 3 → 0 | `assert`    | `<unknown>` |
| removed | -128 B | 5.8% → 0.0% |   128 B → 0 B | 3 → 0 | `is_string` | `<unknown>` |

###### `get` (`Composer\Config`)

| Change |  Delta |             % |       Memory growth | Calls | Callee    | Location          |
| -----: | -----: | ------------: | ------------------: | ----: | --------- | ----------------- |
|  -9.3% | -256 B | 34.9% → 32.7% | 2.69 KiB → 2.44 KiB |    40 | `process` | `Composer\Config` |

###### `process` (`Composer\Config`)

| Change |  Delta |               % |       Memory growth | Calls | Callee            | Location             |
| -----: | -----: | --------------: | ------------------: | ----: | ----------------- | -------------------- |
|  -7.9% | -256 B | 117.4% → 119.2% | 3.16 KiB → 2.91 KiB |    26 | `replaceCallback` | `Composer\Pcre\Preg` |

###### `preg_replace_callback` (`<unknown>`)

| Change |  Delta |             % |       Memory growth | Calls | Callee               | Location          |
| -----: | -----: | ------------: | ------------------: | ----: | -------------------- | ----------------- |
| -11.5% | -256 B | 54.7% → 51.7% | 2.17 KiB → 1.92 KiB |     3 | `Composer\{closure}` | `Composer\Config` |

## Peak memory growth

### Hottest functions

#### Self peak memory growth

##### Regressions

Functions with the largest increase in peak memory growth within the function body, excluding callees. Categories account for at least 1.0% of self peak memory growth on the base or the current side.

| Change |       Delta |            % |  Peak memory growth |           Calls |                  Mean | Function                | Location                                |
| -----: | ----------: | -----------: | ------------------: | --------------: | --------------------: | ----------------------- | --------------------------------------- |
|    new | +27.992 KiB |  0.0% → 0.3% |        0 B → 28 KiB |               1 |          0 B → 28 KiB | `createRepos`           | `Composer\Repository\RepositoryFactory` |
|  +1.0% |  +4.093 KiB |         4.4% |   429 KiB → 433 KiB |               1 |     429 KiB → 433 KiB | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`   |
|  +2.2% |  +3.078 KiB |         1.4% |   138 KiB → 141 KiB |              10 |   13.8 KiB → 14.1 KiB | `{closure}`             | `<unknown>`                             |
|  +0.3% |      +816 B |         2.4% |             230 KiB |               5 |   45.9 KiB → 46.1 KiB | `json_decode`           | `<unknown>`                             |
| +84.6% |      +176 B |        <0.1% |       208 B → 384 B |             226 |        0.92 B → 1.7 B | `findFileWithExtension` | `Composer\Autoload\ClassLoader`         |
|  +0.7% |      +160 B |         0.2% | 23.2 KiB → 23.4 KiB |   1,056 → 1,061 |                22.5 B | `expandRefs`            | `JsonSchema\SchemaStorage`              |
| +85.7% |       +96 B |        <0.1% |       112 B → 208 B | 31,418 → 31,859 | 0.00356 B → 0.00653 B | `substr`                | `<unknown>`                             |
|    new |       +64 B | 0.0% → <0.1% |          0 B → 64 B |               1 |            0 B → 64 B | `createRepository`      | `Composer\Repository\RepositoryManager` |
| +17.8% |       +64 B |        <0.1% |       360 B → 424 B |   7,577 → 7,655 |   0.0475 B → 0.0554 B | `strtr`                 | `<unknown>`                             |

###### Ours

| Change |       Delta |            % |  Peak memory growth |         Calls |                Mean | Function                | Location                                |
| -----: | ----------: | -----------: | ------------------: | ------------: | ------------------: | ----------------------- | --------------------------------------- |
|    new | +27.992 KiB |  0.0% → 0.3% |        0 B → 28 KiB |             1 |        0 B → 28 KiB | `createRepos`           | `Composer\Repository\RepositoryFactory` |
|  +1.0% |  +4.093 KiB |         4.4% |   429 KiB → 433 KiB |             1 |   429 KiB → 433 KiB | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`   |
|  +2.2% |  +3.078 KiB |         1.4% |   138 KiB → 141 KiB |            10 | 13.8 KiB → 14.1 KiB | `{closure}`             | `<unknown>`                             |
| +84.6% |      +176 B |        <0.1% |       208 B → 384 B |           226 |      0.92 B → 1.7 B | `findFileWithExtension` | `Composer\Autoload\ClassLoader`         |
|  +0.7% |      +160 B |         0.2% | 23.2 KiB → 23.4 KiB | 1,056 → 1,061 |              22.5 B | `expandRefs`            | `JsonSchema\SchemaStorage`              |
|    new |       +64 B | 0.0% → <0.1% |          0 B → 64 B |             1 |          0 B → 64 B | `createRepository`      | `Composer\Repository\RepositoryManager` |

###### Standard library

| Change |  Delta |     % | Peak memory growth |           Calls |                  Mean | Function      | Location    |
| -----: | -----: | ----: | -----------------: | --------------: | --------------------: | ------------- | ----------- |
|  +0.3% | +816 B |  2.4% |            230 KiB |               5 |   45.9 KiB → 46.1 KiB | `json_decode` | `<unknown>` |
| +85.7% |  +96 B | <0.1% |      112 B → 208 B | 31,418 → 31,859 | 0.00356 B → 0.00653 B | `substr`      | `<unknown>` |
| +17.8% |  +64 B | <0.1% |      360 B → 424 B |   7,577 → 7,655 |   0.0475 B → 0.0554 B | `strtr`       | `<unknown>` |

##### Improvements

Functions with the largest decrease in peak memory growth within the function body, excluding callees. Categories account for at least 1.0% of self peak memory growth on the base or the current side.

###### Ours

| Change |       Delta |             % |  Peak memory growth | Calls |                Mean | Function    | Location            |
| -----: | ----------: | ------------: | ------------------: | ----: | ------------------: | ----------- | ------------------- |
|  -0.2% | -12.937 KiB | 84.6% → 84.2% | 8.03 MiB → 8.02 MiB |   225 | 36.6 KiB → 36.5 KiB | `{closure}` | `Composer\Autoload` |

#### Total peak memory growth

Means divide by every call, including recursive ones.

##### Regressions

Functions with the largest increase in peak memory growth within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self peak memory growth on the base or the current side.

| Change |       Delta |             % |  Peak memory growth | Calls |                Mean | Function                | Location                                       |
| -----: | ----------: | ------------: | ------------------: | ----: | ------------------: | ----------------------- | ---------------------------------------------- |
|  +0.3% | +26.421 KiB | 90.4% → 90.5% | 8.59 MiB → 8.62 MiB |     1 | 8.59 MiB → 8.62 MiB | `doRun`                 | `Composer\Console\Application`                 |
|  +0.3% | +26.421 KiB | 90.4% → 90.5% | 8.59 MiB → 8.62 MiB |     1 | 8.59 MiB → 8.62 MiB | `run`                   | `Composer\Console\Application`                 |
|  +0.3% | +26.421 KiB | 90.4% → 90.5% | 8.59 MiB → 8.62 MiB |     1 | 8.59 MiB → 8.62 MiB | `run`                   | `Symfony\Component\Console\Application`        |
|  +0.2% |  +23.57 KiB |        100.0% |  9.5 MiB → 9.52 MiB |     1 |  9.5 MiB → 9.52 MiB | `main()`                | `<unknown>`                                    |
|  +1.4% | +18.664 KiB | 13.6% → 13.7% | 1.29 MiB → 1.31 MiB |     1 | 1.29 MiB → 1.31 MiB | `load`                  | `Composer\Package\Loader\RootPackageLoader`    |
|  +3.1% |   +7.57 KiB |   2.5% → 2.6% |   244 KiB → 252 KiB |     1 |   244 KiB → 252 KiB | `guessGitVersion`       | `Composer\Package\Version\VersionGuesser`      |
|  +3.1% |   +7.57 KiB |   2.5% → 2.6% |   244 KiB → 252 KiB |     1 |   244 KiB → 252 KiB | `guessVersion`          | `Composer\Package\Version\VersionGuesser`      |
|  +1.1% |   +6.89 KiB |   6.4% → 6.5% |   627 KiB → 634 KiB |     1 |   627 KiB → 634 KiB | `createRepos`           | `Composer\Repository\RepositoryFactory`        |
|  +1.1% |   +6.89 KiB |   6.4% → 6.5% |   627 KiB → 634 KiB |     1 |   627 KiB → 634 KiB | `defaultRepos`          | `Composer\Repository\RepositoryFactory`        |
|  +1.4% |  +6.625 KiB |          4.9% |   475 KiB → 482 KiB |     1 |   475 KiB → 482 KiB | `createDownloadManager` | `Composer\Factory`                             |
|  +0.4% |  +4.218 KiB |         10.8% | 1.02 MiB → 1.03 MiB |     1 | 1.02 MiB → 1.03 MiB | `dump`                  | `Composer\Autoload\AutoloadGenerator`          |
|  +0.4% |  +4.218 KiB |         10.8% | 1.02 MiB → 1.03 MiB |     1 | 1.02 MiB → 1.03 MiB | `execute`               | `Composer\Command\DumpAutoloadCommand`         |
|  +1.0% |  +4.093 KiB |          4.4% |   429 KiB → 433 KiB |     1 |   429 KiB → 433 KiB | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`          |
|  +4.6% |  +3.593 KiB |          0.8% | 77.6 KiB → 81.2 KiB |     1 | 77.6 KiB → 81.2 KiB | `createObject`          | `Composer\Package\Loader\ArrayLoader`          |
|  +4.6% |  +3.593 KiB |          0.8% | 77.6 KiB → 81.2 KiB |     1 | 77.6 KiB → 81.2 KiB | `load`                  | `Composer\Package\Loader\ArrayLoader`          |
|  +1.4% |  +3.078 KiB |          2.3% |   222 KiB → 225 KiB |     1 |   222 KiB → 225 KiB | `getLoader`             | `ComposerAutoloaderInitComposerPhar1724333316` |
|  +1.3% |  +3.078 KiB |          2.4% |   234 KiB → 237 KiB |     1 |   234 KiB → 237 KiB | `includeIfExists`       | `<unknown>`                                    |
|  +2.2% |  +3.078 KiB |          1.4% |   138 KiB → 141 KiB |    10 | 13.8 KiB → 14.1 KiB | `{closure}`             | `<unknown>`                                    |
|  +3.5% |  +1.164 KiB |          0.3% |   32.9 KiB → 34 KiB |     9 | 3.65 KiB → 3.78 KiB | `__construct`           | `Composer\Json\JsonFile`                       |
|  +0.3% |      +976 B |          2.9% |   282 KiB → 283 KiB |     2 |   141 KiB → 142 KiB | `addSchema`             | `JsonSchema\SchemaStorage`                     |

###### Ours

| Change |       Delta |             % |  Peak memory growth | Calls |                Mean | Function                | Location                                       |
| -----: | ----------: | ------------: | ------------------: | ----: | ------------------: | ----------------------- | ---------------------------------------------- |
|  +0.3% | +26.421 KiB | 90.4% → 90.5% | 8.59 MiB → 8.62 MiB |     1 | 8.59 MiB → 8.62 MiB | `doRun`                 | `Composer\Console\Application`                 |
|  +0.3% | +26.421 KiB | 90.4% → 90.5% | 8.59 MiB → 8.62 MiB |     1 | 8.59 MiB → 8.62 MiB | `run`                   | `Composer\Console\Application`                 |
|  +0.3% | +26.421 KiB | 90.4% → 90.5% | 8.59 MiB → 8.62 MiB |     1 | 8.59 MiB → 8.62 MiB | `run`                   | `Symfony\Component\Console\Application`        |
|  +0.2% |  +23.57 KiB |        100.0% |  9.5 MiB → 9.52 MiB |     1 |  9.5 MiB → 9.52 MiB | `main()`                | `<unknown>`                                    |
|  +1.4% | +18.664 KiB | 13.6% → 13.7% | 1.29 MiB → 1.31 MiB |     1 | 1.29 MiB → 1.31 MiB | `load`                  | `Composer\Package\Loader\RootPackageLoader`    |
|  +3.1% |   +7.57 KiB |   2.5% → 2.6% |   244 KiB → 252 KiB |     1 |   244 KiB → 252 KiB | `guessGitVersion`       | `Composer\Package\Version\VersionGuesser`      |
|  +3.1% |   +7.57 KiB |   2.5% → 2.6% |   244 KiB → 252 KiB |     1 |   244 KiB → 252 KiB | `guessVersion`          | `Composer\Package\Version\VersionGuesser`      |
|  +1.1% |   +6.89 KiB |   6.4% → 6.5% |   627 KiB → 634 KiB |     1 |   627 KiB → 634 KiB | `createRepos`           | `Composer\Repository\RepositoryFactory`        |
|  +1.1% |   +6.89 KiB |   6.4% → 6.5% |   627 KiB → 634 KiB |     1 |   627 KiB → 634 KiB | `defaultRepos`          | `Composer\Repository\RepositoryFactory`        |
|  +1.4% |  +6.625 KiB |          4.9% |   475 KiB → 482 KiB |     1 |   475 KiB → 482 KiB | `createDownloadManager` | `Composer\Factory`                             |
|  +0.4% |  +4.218 KiB |         10.8% | 1.02 MiB → 1.03 MiB |     1 | 1.02 MiB → 1.03 MiB | `dump`                  | `Composer\Autoload\AutoloadGenerator`          |
|  +0.4% |  +4.218 KiB |         10.8% | 1.02 MiB → 1.03 MiB |     1 | 1.02 MiB → 1.03 MiB | `execute`               | `Composer\Command\DumpAutoloadCommand`         |
|  +1.0% |  +4.093 KiB |          4.4% |   429 KiB → 433 KiB |     1 |   429 KiB → 433 KiB | `getStaticFile`         | `Composer\Autoload\AutoloadGenerator`          |
|  +4.6% |  +3.593 KiB |          0.8% | 77.6 KiB → 81.2 KiB |     1 | 77.6 KiB → 81.2 KiB | `createObject`          | `Composer\Package\Loader\ArrayLoader`          |
|  +4.6% |  +3.593 KiB |          0.8% | 77.6 KiB → 81.2 KiB |     1 | 77.6 KiB → 81.2 KiB | `load`                  | `Composer\Package\Loader\ArrayLoader`          |
|  +1.4% |  +3.078 KiB |          2.3% |   222 KiB → 225 KiB |     1 |   222 KiB → 225 KiB | `getLoader`             | `ComposerAutoloaderInitComposerPhar1724333316` |
|  +2.2% |  +3.078 KiB |          1.4% |   138 KiB → 141 KiB |    10 | 13.8 KiB → 14.1 KiB | `{closure}`             | `<unknown>`                                    |
|  +3.5% |  +1.164 KiB |          0.3% |   32.9 KiB → 34 KiB |     9 | 3.65 KiB → 3.78 KiB | `__construct`           | `Composer\Json\JsonFile`                       |
|  +0.3% |      +976 B |          2.9% |   282 KiB → 283 KiB |     2 |   141 KiB → 142 KiB | `addSchema`             | `JsonSchema\SchemaStorage`                     |
|  +0.2% |      +976 B |          5.9% |   570 KiB → 571 KiB |     1 |   570 KiB → 571 KiB | `check`                 | `JsonSchema\Constraints\SchemaConstraint`      |

###### Standard library

| Change |  Delta |     % | Peak memory growth |           Calls |                  Mean | Function      | Location    |
| -----: | -----: | ----: | -----------------: | --------------: | --------------------: | ------------- | ----------- |
|  +0.3% | +816 B |  2.4% |            230 KiB |               5 |   45.9 KiB → 46.1 KiB | `json_decode` | `<unknown>` |
| +85.7% |  +96 B | <0.1% |      112 B → 208 B | 31,418 → 31,859 | 0.00356 B → 0.00653 B | `substr`      | `<unknown>` |
| +17.8% |  +64 B | <0.1% |      360 B → 424 B |   7,577 → 7,655 |   0.0475 B → 0.0554 B | `strtr`       | `<unknown>` |

##### Improvements

Functions with the largest decrease in peak memory growth within the function and its callees, counting recursive calls once. Categories account for at least 1.0% of self peak memory growth on the base or the current side.

###### Ours

| Change |       Delta |             % |  Peak memory growth | Calls |                Mean | Function              | Location                                    |
| -----: | ----------: | ------------: | ------------------: | ----: | ------------------: | --------------------- | ------------------------------------------- |
|  -3.4% | -21.101 KiB |   6.4% → 6.2% |   627 KiB → 606 KiB |     1 |   627 KiB → 606 KiB | `createRepository`    | `Composer\Repository\RepositoryManager`     |
|  -0.2% | -12.937 KiB | 84.6% → 84.2% | 8.03 MiB → 8.02 MiB |   225 | 36.6 KiB → 36.5 KiB | `{closure}`           | `Composer\Autoload`                         |
|  -0.2% | -12.609 KiB | 84.6% → 84.2% | 8.03 MiB → 8.02 MiB |   226 | 36.4 KiB → 36.3 KiB | `loadClass`           | `Composer\Autoload\ClassLoader`             |
|  -0.4% |  -9.937 KiB | 24.1% → 23.9% | 2.29 MiB → 2.28 MiB |     3 |   781 KiB → 777 KiB | `find`                | `Symfony\Component\Console\Application`     |
|  -0.4% |  -9.937 KiB | 23.9% → 23.7% | 2.27 MiB → 2.26 MiB |     1 | 2.27 MiB → 2.26 MiB | `getDefaultCommands`  | `Composer\Console\Application`              |
|  -0.4% |  -9.937 KiB | 24.1% → 23.9% | 2.29 MiB → 2.28 MiB |   148 |            15.8 KiB | `init`                | `Symfony\Component\Console\Application`     |
|  -0.2% |  -8.257 KiB | 47.6% → 47.4% | 4.52 MiB → 4.51 MiB |     1 | 4.52 MiB → 4.51 MiB | `create`              | `Composer\Factory`                          |
|  -0.2% |  -8.257 KiB | 47.6% → 47.4% | 4.52 MiB → 4.51 MiB |     2 |            2.26 MiB | `createComposer`      | `Composer\Factory`                          |
|  -0.2% |  -8.257 KiB | 47.6% → 47.4% | 4.52 MiB → 4.51 MiB |     1 | 4.52 MiB → 4.51 MiB | `getComposer`         | `Composer\Console\Application`              |
|  -0.2% |  -8.257 KiB | 47.6% → 47.4% | 4.52 MiB → 4.51 MiB |     1 | 4.52 MiB → 4.51 MiB | `initialize`          | `Composer\Command\BaseCommand`              |
|  -0.2% |  -8.257 KiB | 47.6% → 47.4% | 4.52 MiB → 4.51 MiB |     1 | 4.52 MiB → 4.51 MiB | `tryComposer`         | `Composer\Command\BaseCommand`              |
|  -2.5% |  -4.343 KiB |   1.8% → 1.7% |   172 KiB → 168 KiB |     1 |   172 KiB → 168 KiB | `createPluginManager` | `Composer\Factory`                          |
|  -0.1% |  -4.039 KiB | 58.4% → 58.2% | 5.55 MiB → 5.54 MiB |     1 | 5.55 MiB → 5.54 MiB | `doRun`               | `Symfony\Component\Console\Application`     |
|  -0.1% |  -4.039 KiB | 58.4% → 58.2% | 5.55 MiB → 5.54 MiB |     1 | 5.55 MiB → 5.54 MiB | `doRunCommand`        | `Symfony\Component\Console\Application`     |
|  -0.1% |  -4.039 KiB | 58.4% → 58.2% | 5.55 MiB → 5.54 MiB |     1 | 5.55 MiB → 5.54 MiB | `run`                 | `Symfony\Component\Console\Command\Command` |
|  -0.9% |      -672 B |          0.7% | 70.5 KiB → 69.9 KiB |     1 | 70.5 KiB → 69.9 KiB | `loadConfiguration`   | `Composer\IO\BaseIO`                        |
|  -0.2% |      -320 B |          1.4% |             138 KiB |     9 |            15.3 KiB | `__construct`         | `JsonSchema\Constraints\BaseConstraint`     |

##### Callers

Callers with the largest change in contribution to each function's total peak memory growth. Inlining can make caller attribution imprecise.

###### `doRun` (`Composer\Console\Application`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller | Location                                |
| -----: | ----------: | -----: | ------------------: | ----: | ------ | --------------------------------------- |
|  +0.3% | +26.421 KiB | 100.0% | 8.59 MiB → 8.62 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller   | Location    |
| -----: | ----------: | -----: | ------------------: | ----: | -------- | ----------- |
|  +0.3% | +26.421 KiB | 100.0% | 8.59 MiB → 8.62 MiB |     1 | `main()` | `<unknown>` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller | Location                       |
| -----: | ----------: | -----: | ------------------: | ----: | ------ | ------------------------------ |
|  +0.3% | +26.421 KiB | 100.0% | 8.59 MiB → 8.62 MiB |     1 | `run`  | `Composer\Console\Application` |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller           | Location           |
| -----: | ----------: | -----: | ------------------: | ----: | ---------------- | ------------------ |
|  +1.4% | +18.664 KiB | 100.0% | 1.29 MiB → 1.31 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `guessGitVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |     Delta |      % | Peak memory growth | Calls | Caller         | Location                                  |
| -----: | --------: | -----: | -----------------: | ----: | -------------- | ----------------------------------------- |
|  +3.1% | +7.57 KiB | 100.0% |  244 KiB → 252 KiB |     1 | `guessVersion` | `Composer\Package\Version\VersionGuesser` |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |     Delta |      % | Peak memory growth | Calls | Caller | Location                                    |
| -----: | --------: | -----: | -----------------: | ----: | ------ | ------------------------------------------- |
|  +3.1% | +7.57 KiB | 100.0% |  244 KiB → 252 KiB |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `createRepos` (`Composer\Repository\RepositoryFactory`)

| Change |     Delta |      % | Peak memory growth | Calls | Caller         | Location                                |
| -----: | --------: | -----: | -----------------: | ----: | -------------- | --------------------------------------- |
|  +1.1% | +6.89 KiB | 100.0% |  627 KiB → 634 KiB |     1 | `defaultRepos` | `Composer\Repository\RepositoryFactory` |

###### `defaultRepos` (`Composer\Repository\RepositoryFactory`)

| Change |     Delta |      % | Peak memory growth | Calls | Caller | Location                                    |
| -----: | --------: | -----: | -----------------: | ----: | ------ | ------------------------------------------- |
|  +1.1% | +6.89 KiB | 100.0% |  627 KiB → 634 KiB |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `createDownloadManager` (`Composer\Factory`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller           | Location           |
| -----: | ---------: | -----: | -----------------: | ----: | ---------------- | ------------------ |
|  +1.4% | +6.625 KiB | 100.0% |  475 KiB → 482 KiB |     1 | `createComposer` | `Composer\Factory` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller    | Location                               |
| -----: | ---------: | -----: | ------------------: | ----: | --------- | -------------------------------------- |
|  +0.4% | +4.218 KiB | 100.0% | 1.02 MiB → 1.03 MiB |     1 | `execute` | `Composer\Command\DumpAutoloadCommand` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller | Location                                    |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | ------------------------------------------- |
|  +0.4% | +4.218 KiB | 100.0% | 1.02 MiB → 1.03 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `getStaticFile` (`Composer\Autoload\AutoloadGenerator`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller | Location                              |
| -----: | ---------: | -----: | -----------------: | ----: | ------ | ------------------------------------- |
|  +1.0% | +4.093 KiB | 100.0% |  429 KiB → 433 KiB |     1 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `createObject` (`Composer\Package\Loader\ArrayLoader`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller | Location                              |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | ------------------------------------- |
|  +4.6% | +3.593 KiB | 100.0% | 77.6 KiB → 81.2 KiB |     1 | `load` | `Composer\Package\Loader\ArrayLoader` |

###### `load` (`Composer\Package\Loader\ArrayLoader`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller | Location                                    |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | ------------------------------------------- |
|  +4.6% | +3.593 KiB | 100.0% | 77.6 KiB → 81.2 KiB |     1 | `load` | `Composer\Package\Loader\RootPackageLoader` |

###### `getLoader` (`ComposerAutoloaderInitComposerPhar1724333316`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller            | Location    |
| -----: | ---------: | -----: | -----------------: | ----: | ----------------- | ----------- |
|  +1.4% | +3.078 KiB | 100.0% |  222 KiB → 225 KiB |     1 | `includeIfExists` | `<unknown>` |

###### `includeIfExists` (`<unknown>`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller   | Location    |
| -----: | ---------: | -----: | -----------------: | ----: | -------- | ----------- |
|  +1.3% | +3.078 KiB | 100.0% |  234 KiB → 237 KiB |     1 | `main()` | `<unknown>` |

###### `{closure}` (`<unknown>`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller      | Location                                       |
| -----: | ---------: | -----: | -----------------: | ----: | ----------- | ---------------------------------------------- |
|  +2.2% | +3.078 KiB | 100.0% |  138 KiB → 141 KiB |    10 | `getLoader` | `ComposerAutoloaderInitComposerPhar1724333316` |

###### `__construct` (`Composer\Json\JsonFile`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller           | Location           |
| -----: | ---------: | -----: | -----------------: | ----: | ---------------- | ------------------ |
|  +3.5% | +1.164 KiB | 100.0% |  32.9 KiB → 34 KiB |     5 | `createComposer` | `Composer\Factory` |

###### `addSchema` (`JsonSchema\SchemaStorage`)

| Change |  Delta |     % | Peak memory growth | Calls | Caller      | Location                   |
| -----: | -----: | ----: | -----------------: | ----: | ----------- | -------------------------- |
|  +0.3% | +976 B | 96.9% |  273 KiB → 274 KiB |     1 | `getSchema` | `JsonSchema\SchemaStorage` |

###### `check` (`JsonSchema\Constraints\SchemaConstraint`)

| Change |  Delta |      % | Peak memory growth | Calls | Caller     | Location               |
| -----: | -----: | -----: | -----------------: | ----: | ---------- | ---------------------- |
|  +0.2% | +976 B | 100.0% |  570 KiB → 571 KiB |     1 | `validate` | `JsonSchema\Validator` |

###### `json_decode` (`<unknown>`)

| Change |  Delta |      % | Peak memory growth | Calls | Caller       | Location                      |
| -----: | -----: | -----: | -----------------: | ----: | ------------ | ----------------------------- |
|  +0.3% | +816 B | 100.0% |            230 KiB |     1 | `loadSchema` | `JsonSchema\Uri\UriRetriever` |

###### `substr` (`<unknown>`)

| Change | Delta |      % | Peak memory growth | Calls | Caller                  | Location                        |
| -----: | ----: | -----: | -----------------: | ----: | ----------------------- | ------------------------------- |
| +85.7% | +96 B | 100.0% |      112 B → 208 B |   668 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |

###### `strtr` (`<unknown>`)

| Change | Delta |             % | Peak memory growth | Calls | Caller                  | Location                        |
| -----: | ----: | ------------: | -----------------: | ----: | ----------------------- | ------------------------------- |
| +80.0% | +64 B | 22.2% → 34.0% |       80 B → 144 B |   227 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |

###### `createRepository` (`Composer\Repository\RepositoryManager`)

| Change |       Delta |      % | Peak memory growth | Calls | Caller        | Location                                |
| -----: | ----------: | -----: | -----------------: | ----: | ------------- | --------------------------------------- |
|  -3.4% | -21.101 KiB | 100.0% |  627 KiB → 606 KiB |     1 | `createRepos` | `Composer\Repository\RepositoryFactory` |

###### `{closure}` (`Composer\Autoload`)

| Change |       Delta |      % |  Peak memory growth | Calls | Caller      | Location                        |
| -----: | ----------: | -----: | ------------------: | ----: | ----------- | ------------------------------- |
|  -0.2% | -12.937 KiB | 100.0% | 8.03 MiB → 8.02 MiB |   225 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change |       Delta |             % | Peak memory growth | Calls | Caller               | Location                                |
| -----: | ----------: | ------------: | -----------------: | ----: | -------------------- | --------------------------------------- |
|  +5.2% | +40.398 KiB |   9.4% → 9.9% |  776 KiB → 817 KiB |     9 | `doRun`              | `Composer\Console\Application`          |
|  -5.2% | -30.851 KiB |   7.2% → 6.8% |  591 KiB → 560 KiB |    11 | `createComposer`     | `Composer\Factory`                      |
|  -3.4% | -21.164 KiB |   7.6% → 7.4% |  627 KiB → 606 KiB |     1 | `createRepository`   | `Composer\Repository\RepositoryManager` |
|  -0.5% |  -9.976 KiB | 25.0% → 24.9% |   2.01 MiB → 2 MiB |    31 | `getDefaultCommands` | `Composer\Console\Application`          |
|  +0.9% |  +7.796 KiB | 10.7% → 10.8% |  878 KiB → 886 KiB |    62 | `{closure}`          | `Composer\Autoload`                     |

###### `find` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller  | Location                       |
| -----: | ---------: | -----: | ------------------: | ----: | ------- | ------------------------------ |
|  -0.4% | -9.937 KiB | 100.0% | 2.29 MiB → 2.28 MiB |     2 | `doRun` | `Composer\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | --------------------------------------- |
|  -0.4% | -9.937 KiB | 100.0% | 2.27 MiB → 2.26 MiB |     1 | `init` | `Symfony\Component\Console\Application` |

###### `init` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | --------------------------------------- |
|  -0.4% | -9.937 KiB | 100.0% | 2.29 MiB → 2.28 MiB |     3 | `find` | `Symfony\Component\Console\Application` |

###### `create` (`Composer\Factory`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller        | Location                       |
| -----: | ---------: | -----: | ------------------: | ----: | ------------- | ------------------------------ |
|  -0.2% | -8.257 KiB | 100.0% | 4.52 MiB → 4.51 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `createComposer` (`Composer\Factory`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller   | Location           |
| -----: | ---------: | -----: | ------------------: | ----: | -------- | ------------------ |
|  -0.2% | -8.257 KiB | 100.0% | 4.52 MiB → 4.51 MiB |     1 | `create` | `Composer\Factory` |

###### `getComposer` (`Composer\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller        | Location                       |
| -----: | ---------: | -----: | ------------------: | ----: | ------------- | ------------------------------ |
|  -0.2% | -8.257 KiB | 100.0% | 4.52 MiB → 4.51 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `initialize` (`Composer\Command\BaseCommand`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller | Location                                    |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | ------------------------------------------- |
|  -0.2% | -8.257 KiB | 100.0% | 4.52 MiB → 4.51 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller       | Location                       |
| -----: | ---------: | -----: | ------------------: | ----: | ------------ | ------------------------------ |
|  -0.2% | -8.257 KiB | 100.0% | 4.52 MiB → 4.51 MiB |     1 | `initialize` | `Composer\Command\BaseCommand` |

###### `createPluginManager` (`Composer\Factory`)

| Change |      Delta |      % | Peak memory growth | Calls | Caller           | Location           |
| -----: | ---------: | -----: | -----------------: | ----: | ---------------- | ------------------ |
|  -2.5% | -4.343 KiB | 100.0% |  172 KiB → 168 KiB |     1 | `createComposer` | `Composer\Factory` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller  | Location                       |
| -----: | ---------: | -----: | ------------------: | ----: | ------- | ------------------------------ |
|  -0.1% | -4.039 KiB | 100.0% | 5.55 MiB → 5.54 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller  | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | ------- | --------------------------------------- |
|  -0.1% | -4.039 KiB | 100.0% | 5.55 MiB → 5.54 MiB |     1 | `doRun` | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |      Delta |      % |  Peak memory growth | Calls | Caller         | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | -------------- | --------------------------------------- |
|  -0.1% | -4.039 KiB | 100.0% | 5.55 MiB → 5.54 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `loadConfiguration` (`Composer\IO\BaseIO`)

| Change |  Delta |      % |  Peak memory growth | Calls | Caller           | Location           |
| -----: | -----: | -----: | ------------------: | ----: | ---------------- | ------------------ |
|  -0.9% | -672 B | 100.0% | 70.5 KiB → 69.9 KiB |     1 | `createComposer` | `Composer\Factory` |

###### `__construct` (`JsonSchema\Constraints\BaseConstraint`)

| Change |  Delta |      % | Peak memory growth | Calls | Caller               | Location                 |
| -----: | -----: | -----: | -----------------: | ----: | -------------------- | ------------------------ |
|  -0.2% | -320 B | 100.0% |            138 KiB |     1 | `validateJsonSchema` | `Composer\Json\JsonFile` |

##### Callees

Callees with the largest change in contribution to each function's total peak memory growth. Inlining can make callee attribution imprecise.

###### `doRun` (`Composer\Console\Application`)

| Change |       Delta |             % |  Peak memory growth | Calls | Callee      | Location                                |
| -----: | ----------: | ------------: | ------------------: | ----: | ----------- | --------------------------------------- |
|  +5.2% | +40.398 KiB |   8.8% → 9.3% |   776 KiB → 817 KiB |     9 | `loadClass` | `Composer\Autoload\ClassLoader`         |
|  -0.4% |  -9.937 KiB | 26.6% → 26.4% | 2.29 MiB → 2.28 MiB |     2 | `find`      | `Symfony\Component\Console\Application` |
|  -0.1% |  -4.039 KiB | 64.5% → 64.3% | 5.55 MiB → 5.54 MiB |     1 | `doRun`     | `Symfony\Component\Console\Application` |

###### `run` (`Composer\Console\Application`)

| Change |       Delta |      % |  Peak memory growth | Calls | Callee | Location                                |
| -----: | ----------: | -----: | ------------------: | ----: | ------ | --------------------------------------- |
|  +0.3% | +26.421 KiB | 100.0% | 8.59 MiB → 8.62 MiB |     1 | `run`  | `Symfony\Component\Console\Application` |

###### `run` (`Symfony\Component\Console\Application`)

| Change |       Delta |      % |  Peak memory growth | Calls | Callee  | Location                       |
| -----: | ----------: | -----: | ------------------: | ----: | ------- | ------------------------------ |
|  +0.3% | +26.421 KiB | 100.0% | 8.59 MiB → 8.62 MiB |     1 | `doRun` | `Composer\Console\Application` |

###### `main()` (`<unknown>`)

| Change |       Delta |             % |  Peak memory growth | Calls | Callee            | Location                        |
| -----: | ----------: | ------------: | ------------------: | ----: | ----------------- | ------------------------------- |
|  +0.3% | +26.421 KiB | 90.4% → 90.5% | 8.59 MiB → 8.62 MiB |     1 | `run`             | `Composer\Console\Application`  |
|  -1.2% |  -5.929 KiB |          5.0% |   491 KiB → 485 KiB |     3 | `loadClass`       | `Composer\Autoload\ClassLoader` |
|  +1.3% |  +3.078 KiB |          2.4% |   234 KiB → 237 KiB |     1 | `includeIfExists` | `<unknown>`                     |

###### `load` (`Composer\Package\Loader\RootPackageLoader`)

| Change |      Delta |             % |  Peak memory growth | Calls | Callee                  | Location                                        |
| -----: | ---------: | ------------: | ------------------: | ----: | ----------------------- | ----------------------------------------------- |
|  +3.1% |  +7.57 KiB | 18.5% → 18.8% |   244 KiB → 252 KiB |     1 | `guessVersion`          | `Composer\Package\Version\VersionGuesser`       |
|  +1.1% |  +6.89 KiB | 47.6% → 47.4% |   627 KiB → 634 KiB |     1 | `defaultRepos`          | `Composer\Repository\RepositoryFactory`         |
|  +4.6% | +3.593 KiB |   5.9% → 6.1% | 77.6 KiB → 81.2 KiB |     1 | `load`                  | `Composer\Package\Loader\ArrayLoader`           |
|  +0.6% |     +624 B |   8.2% → 8.1% |             108 KiB |     1 | `hasPackageNamingError` | `Composer\Package\Loader\ValidatingArrayLoader` |

###### `guessGitVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |      Delta |              % | Peak memory growth | Calls | Callee      | Location                        |
| -----: | ---------: | -------------: | -----------------: | ----: | ----------- | ------------------------------- |
|    new | +7.406 KiB |    0.0% → 2.9% |     0 B → 7.41 KiB |     1 | `loadClass` | `Composer\Autoload\ClassLoader` |
|  +0.1% |     +168 B | 100.0% → 97.1% |            244 KiB |     2 | `execute`   | `Composer\Util\ProcessExecutor` |

###### `guessVersion` (`Composer\Package\Version\VersionGuesser`)

| Change |     Delta |      % | Peak memory growth | Calls | Callee            | Location                                  |
| -----: | --------: | -----: | -----------------: | ----: | ----------------- | ----------------------------------------- |
|  +3.1% | +7.57 KiB | 100.0% |  244 KiB → 252 KiB |     1 | `guessGitVersion` | `Composer\Package\Version\VersionGuesser` |

###### `createRepos` (`Composer\Repository\RepositoryFactory`)

| Change |       Delta |              % | Peak memory growth | Calls | Callee             | Location                                |
| -----: | ----------: | -------------: | -----------------: | ----: | ------------------ | --------------------------------------- |
|  -3.4% | -21.101 KiB | 100.0% → 95.6% |  627 KiB → 606 KiB |     1 | `createRepository` | `Composer\Repository\RepositoryManager` |

###### `defaultRepos` (`Composer\Repository\RepositoryFactory`)

| Change |     Delta |      % | Peak memory growth | Calls | Callee        | Location                                |
| -----: | --------: | -----: | -----------------: | ----: | ------------- | --------------------------------------- |
|  +1.1% | +6.89 KiB | 100.0% |  627 KiB → 634 KiB |     1 | `createRepos` | `Composer\Repository\RepositoryFactory` |

###### `createDownloadManager` (`Composer\Factory`)

| Change |      Delta |      % | Peak memory growth | Calls | Callee      | Location                        |
| -----: | ---------: | -----: | -----------------: | ----: | ----------- | ------------------------------- |
|  +1.4% | +6.625 KiB | 100.0% |  475 KiB → 482 KiB |    13 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change |      Delta |             % | Peak memory growth | Calls | Callee          | Location                                       |
| -----: | ---------: | ------------: | -----------------: | ----: | --------------- | ---------------------------------------------- |
|  +1.0% | +4.093 KiB | 40.9% → 41.1% |  429 KiB → 433 KiB |     1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator`          |
|    ~0% |     +128 B | 56.6% → 56.4% |            594 KiB |     3 | `scanPaths`     | `Composer\ClassMapGenerator\ClassMapGenerator` |

###### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change |      Delta |      % |  Peak memory growth | Calls | Callee | Location                              |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | ------------------------------------- |
|  +0.4% | +4.218 KiB | 100.0% | 1.02 MiB → 1.03 MiB |     1 | `dump` | `Composer\Autoload\AutoloadGenerator` |

###### `createObject` (`Composer\Package\Loader\ArrayLoader`)

| Change |      Delta |      % |  Peak memory growth | Calls | Callee      | Location                        |
| -----: | ---------: | -----: | ------------------: | ----: | ----------- | ------------------------------- |
|  +4.6% | +3.593 KiB | 100.0% | 77.6 KiB → 81.2 KiB | 1 → 2 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `load` (`Composer\Package\Loader\ArrayLoader`)

| Change |      Delta |      % |  Peak memory growth | Calls | Callee         | Location                              |
| -----: | ---------: | -----: | ------------------: | ----: | -------------- | ------------------------------------- |
|  +4.6% | +3.593 KiB | 100.0% | 77.6 KiB → 81.2 KiB |     1 | `createObject` | `Composer\Package\Loader\ArrayLoader` |

###### `getLoader` (`ComposerAutoloaderInitComposerPhar1724333316`)

| Change |      Delta |             % | Peak memory growth | Calls | Callee      | Location    |
| -----: | ---------: | ------------: | -----------------: | ----: | ----------- | ----------- |
|  +2.2% | +3.078 KiB | 62.0% → 62.5% |  138 KiB → 141 KiB |    10 | `{closure}` | `<unknown>` |

###### `includeIfExists` (`<unknown>`)

| Change |      Delta |             % | Peak memory growth | Calls | Callee      | Location                                       |
| -----: | ---------: | ------------: | -----------------: | ----: | ----------- | ---------------------------------------------- |
|  +1.4% | +3.078 KiB | 94.9% → 95.0% |  222 KiB → 225 KiB |     1 | `getLoader` | `ComposerAutoloaderInitComposerPhar1724333316` |

###### `__construct` (`Composer\Json\JsonFile`)

| Change |      Delta |      % | Peak memory growth | Calls | Callee      | Location                        |
| -----: | ---------: | -----: | -----------------: | ----: | ----------- | ------------------------------- |
|  +3.5% | +1.164 KiB | 100.0% |  32.9 KiB → 34 KiB |     1 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `addSchema` (`JsonSchema\SchemaStorage`)

| Change |  Delta |     % |  Peak memory growth | Calls | Callee       | Location                      |
| -----: | -----: | ----: | ------------------: | ----: | ------------ | ----------------------------- |
|  +0.3% | +816 B | 82.0% |   231 KiB → 232 KiB |     1 | `retrieve`   | `JsonSchema\Uri\UriRetriever` |
|  +0.3% | +160 B | 18.0% | 50.8 KiB → 50.9 KiB |     2 | `expandRefs` | `JsonSchema\SchemaStorage`    |

###### `check` (`JsonSchema\Constraints\SchemaConstraint`)

| Change |  Delta |      % | Peak memory growth | Calls | Callee           | Location                            |
| -----: | -----: | -----: | -----------------: | ----: | ---------------- | ----------------------------------- |
|  +0.2% | +976 B | 100.0% |  570 KiB → 571 KiB |     1 | `checkUndefined` | `JsonSchema\Constraints\Constraint` |

###### `createRepository` (`Composer\Repository\RepositoryManager`)

| Change |       Delta |      % | Peak memory growth | Calls | Callee      | Location                        |
| -----: | ----------: | -----: | -----------------: | ----: | ----------- | ------------------------------- |
|  -3.4% | -21.164 KiB | 100.0% |  627 KiB → 606 KiB |     1 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `{closure}` (`Composer\Autoload`)

| Change |      Delta |             % | Peak memory growth | Calls | Callee      | Location                        |
| -----: | ---------: | ------------: | -----------------: | ----: | ----------- | ------------------------------- |
|  +0.9% | +7.796 KiB | 10.7% → 10.8% |  878 KiB → 886 KiB |    62 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change |       Delta |      % |  Peak memory growth | Calls | Callee      | Location                        |
| -----: | ----------: | -----: | ------------------: | ----: | ----------- | ------------------------------- |
|  -0.2% | -12.937 KiB | 100.0% | 8.03 MiB → 8.02 MiB |   225 | `{closure}` | `Composer\Autoload`             |
| +84.0% |      +336 B |  <0.1% |       400 B → 736 B |   226 | `findFile`  | `Composer\Autoload\ClassLoader` |

###### `find` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Callee | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | --------------------------------------- |
|  -0.4% | -9.937 KiB | 100.0% | 2.29 MiB → 2.28 MiB |     3 | `init` | `Symfony\Component\Console\Application` |

###### `getDefaultCommands` (`Composer\Console\Application`)

| Change |      Delta |             % | Peak memory growth | Calls | Callee        | Location                                    |
| -----: | ---------: | ------------: | -----------------: | ----: | ------------- | ------------------------------------------- |
|  -0.5% | -9.976 KiB | 88.5% → 88.4% |   2.01 MiB → 2 MiB |    31 | `loadClass`   | `Composer\Autoload\ClassLoader`             |
|    ~0% |      +40 B |          4.1% |  95 KiB → 95.1 KiB |    30 | `__construct` | `Symfony\Component\Console\Command\Command` |

###### `init` (`Symfony\Component\Console\Application`)

| Change |      Delta |     % |  Peak memory growth | Calls | Callee               | Location                       |
| -----: | ---------: | ----: | ------------------: | ----: | -------------------- | ------------------------------ |
|  -0.4% | -9.937 KiB | 99.2% | 2.27 MiB → 2.26 MiB |     1 | `getDefaultCommands` | `Composer\Console\Application` |

###### `create` (`Composer\Factory`)

| Change |      Delta |      % |  Peak memory growth | Calls | Callee           | Location           |
| -----: | ---------: | -----: | ------------------: | ----: | ---------------- | ------------------ |
|  -0.2% | -8.257 KiB | 100.0% | 4.52 MiB → 4.51 MiB |     1 | `createComposer` | `Composer\Factory` |

###### `createComposer` (`Composer\Factory`)

| Change |       Delta |             % |  Peak memory growth | Calls | Callee                  | Location                                    |
| -----: | ----------: | ------------: | ------------------: | ----: | ----------------------- | ------------------------------------------- |
|  -5.2% | -30.851 KiB | 12.8% → 12.1% |   591 KiB → 560 KiB |    11 | `loadClass`             | `Composer\Autoload\ClassLoader`             |
|  +1.4% | +18.664 KiB | 28.5% → 28.9% | 1.29 MiB → 1.31 MiB |     1 | `load`                  | `Composer\Package\Loader\RootPackageLoader` |
|  +1.4% |  +6.625 KiB | 10.3% → 10.4% |   475 KiB → 482 KiB |     1 | `createDownloadManager` | `Composer\Factory`                          |
|  -2.5% |  -4.343 KiB |   3.7% → 3.6% |   172 KiB → 168 KiB |     1 | `createPluginManager`   | `Composer\Factory`                          |
|  +3.5% |  +1.164 KiB |          0.7% |   32.9 KiB → 34 KiB |     5 | `__construct`           | `Composer\Json\JsonFile`                    |

###### `getComposer` (`Composer\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Callee   | Location           |
| -----: | ---------: | -----: | ------------------: | ----: | -------- | ------------------ |
|  -0.2% | -8.257 KiB | 100.0% | 4.52 MiB → 4.51 MiB |     1 | `create` | `Composer\Factory` |

###### `initialize` (`Composer\Command\BaseCommand`)

| Change |      Delta |      % |  Peak memory growth | Calls | Callee        | Location                       |
| -----: | ---------: | -----: | ------------------: | ----: | ------------- | ------------------------------ |
|  -0.2% | -8.257 KiB | 100.0% | 4.52 MiB → 4.51 MiB |     1 | `tryComposer` | `Composer\Command\BaseCommand` |

###### `tryComposer` (`Composer\Command\BaseCommand`)

| Change |      Delta |      % |  Peak memory growth | Calls | Callee        | Location                       |
| -----: | ---------: | -----: | ------------------: | ----: | ------------- | ------------------------------ |
|  -0.2% | -8.257 KiB | 100.0% | 4.52 MiB → 4.51 MiB |     1 | `getComposer` | `Composer\Console\Application` |

###### `createPluginManager` (`Composer\Factory`)

| Change |      Delta |      % | Peak memory growth | Calls | Callee      | Location                        |
| -----: | ---------: | -----: | -----------------: | ----: | ----------- | ------------------------------- |
|  -2.5% | -4.343 KiB | 100.0% |  172 KiB → 168 KiB |     1 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `doRun` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Callee         | Location                                |
| -----: | ---------: | -----: | ------------------: | ----: | -------------- | --------------------------------------- |
|  -0.1% | -4.039 KiB | 100.0% | 5.55 MiB → 5.54 MiB |     1 | `doRunCommand` | `Symfony\Component\Console\Application` |

###### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change |      Delta |      % |  Peak memory growth | Calls | Callee | Location                                    |
| -----: | ---------: | -----: | ------------------: | ----: | ------ | ------------------------------------------- |
|  -0.1% | -4.039 KiB | 100.0% | 5.55 MiB → 5.54 MiB |     1 | `run`  | `Symfony\Component\Console\Command\Command` |

###### `run` (`Symfony\Component\Console\Command\Command`)

| Change |      Delta |             % |  Peak memory growth | Calls | Callee       | Location                               |
| -----: | ---------: | ------------: | ------------------: | ----: | ------------ | -------------------------------------- |
|  -0.2% | -8.257 KiB | 81.5% → 81.4% | 4.52 MiB → 4.51 MiB |     1 | `initialize` | `Composer\Command\BaseCommand`         |
|  +0.4% | +4.218 KiB | 18.5% → 18.6% | 1.02 MiB → 1.03 MiB |     1 | `execute`    | `Composer\Command\DumpAutoloadCommand` |

###### `loadConfiguration` (`Composer\IO\BaseIO`)

| Change |  Delta |      % |  Peak memory growth | Calls | Callee      | Location                        |
| -----: | -----: | -----: | ------------------: | ----: | ----------- | ------------------------------- |
|  -0.9% | -672 B | 100.0% | 70.5 KiB → 69.9 KiB |     1 | `loadClass` | `Composer\Autoload\ClassLoader` |

###### `__construct` (`JsonSchema\Constraints\BaseConstraint`)

| Change |  Delta |             % |  Peak memory growth | Calls | Callee      | Location                        |
| -----: | -----: | ------------: | ------------------: | ----: | ----------- | ------------------------------- |
|  -0.4% | -320 B | 56.4% → 56.3% | 77.7 KiB → 77.4 KiB |     2 | `loadClass` | `Composer\Autoload\ClassLoader` |
