# Sampling profile diff

Collected 1,803 → 1,819 samples (+16 samples, +0.9%).

| Category         | Change | Delta |             % |       Samples |
| ---------------- | -----: | ----: | ------------: | ------------: |
| Ours             |  +1.9% |   +27 | 77.6% → 78.4% | 1,400 → 1,427 |
| Standard library |  -2.2% |    -8 | 20.4% → 19.7% |     367 → 359 |
| Compiler         |  -8.3% |    -3 |   2.0% → 1.8% |       36 → 33 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
└── … 1,797 → 1,813 samples (99.7%) doRun at Composer\Console\Application
    ├── … 1,775 → 1,790 samples (98.4%) run at Symfony\Component\Console\Command\Command
    │   ├── 1,725 → 1,738 samples (95.7% → 95.5%) execute at Composer\Command\DumpAutoloadCommand
    │   │   └── 1,725 → 1,738 samples (95.7% → 95.5%) dump at Composer\Autoload\AutoloadGenerator
    │   │       ├── 1,614 → 1,629 samples (89.5% → 89.6%, self 0.6% → 0.8%) scanPaths at Composer\ClassMapGenerator\ClassMapGenerator
    │   │       │   ├── 1,498 → 1,493 samples (83.1% → 82.1%, self 0.6%) findClasses at Composer\ClassMapGenerator\PhpFileParser
    │   │       │   │   ├── 1,287 → 1,302 samples (71.4% → 71.6%, self 14.2% → 14.1%) clean at Composer\ClassMapGenerator\PhpFileCleaner
    │   │       │   │   │   ├── 975 → 969 samples (54.1% → 53.3%, self 7.5% → 6.9%) match
    │   │       │   │   │   │   └── 840 → 843 samples (46.6% → 46.3%, self 7.0% → 7.6%) isMatchStrictGroups at Composer\Pcre\Preg
    │   │       │   │   │   │       └── 713 → 705 samples (39.5% → 38.8%, self 14.4% → 14.6%, self 15.0% → 15.2% globally) matchStrictGroups
    │   │       │   │   │   │           ├── 419 → 406 samples (23.2% → 22.3%, self 13.7% → 13.3%, self 14.4% → 14.5% globally) match
    │   │       │   │   │   │           │   ├── 143 → 142 samples (7.9% → 7.8%, self 4.5% → 4.8%) pregMatch
    │   │       │   │   │   │           │   │   └── 61 → 54 samples (3.4% → 3.0%) preg_match
    │   │       │   │   │   │           │   └── 29 → 22 samples (1.6% → 1.2%) checkOffsetCapture
    │   │       │   │   │   │           └── 34 samples (1.9%) enforceNonNullMatches
    │   │       │   │   │   ├── 41 → 46 samples (2.3% → 2.5%, self 2.2% → 2.3%) skipString
    │   │       │   │   │   │   └── 2 → 5 samples (0.1% → 0.3%) peek
    │   │       │   │   │   ├── 7 → 17 samples (0.4% → 0.9%) substr
    │   │       │   │   │   └── 1 → 7 samples (0.1% → 0.4%) skipHeredoc
    │   │       │   │   │       └── 1 → 4 samples (0.1% → 0.2%) skipToNewline
    │   │       │   │   ├── 120 → 125 samples (6.7% → 6.9%) php_strip_whitespace
    │   │       │   │   ├── 22 → 10 samples (1.2% → 0.5%) matchAll at Composer\Pcre\Preg
    │   │       │   │   │   └── 19 → 8 samples (1.1% → 0.4%, self 3.7% → 2.5% globally) preg_match_all
    │   │       │   │   └── 58 → 45 samples (3.2% → 2.5%) 4 more callees, led by (3.0% → 2.4%) matchAllStrictGroups at Composer\Pcre\Preg
    │   │       │   ├── 68 → 86 samples (3.8% → 4.7%, self 1.7%) next at FilterIterator
    │   │       │   │   ├── … 10 → 14 samples (0.6% → 0.8%) accept at Symfony\Component\Finder\Iterator\FileTypeFilterIterator
    │   │       │   │   │   └── 7 → 12 samples (0.4% → 0.7%) isDir at SplFileInfo
    │   │       │   │   ├── … 3 → 8 samples (0.2% → 0.4%) next at Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator
    │   │       │   │   │   └── 0 → 6 samples (0.0% → 0.3%) next at DirectoryIterator
    │   │       │   │   └── 25 → 33 samples (1.4% → 1.8%) 8 more callees, led by (0.4% → 0.5%) getChildren at Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator
    │   │       │   ├── 3 → 0 samples (0.2% → 0.0%) contains at Composer\ClassMapGenerator\FileList
    │   │       │   └── 35 → 36 samples (1.9% → 2.0%) 9 more callees, led by (1.3% → 1.5%) normalizePath
    │   │       ├── 98 → 97 samples (5.4% → 5.3%) getPathCode
    │   │       │   ├── 22 → 28 samples (1.2% → 1.5%, self 0.5% → 0.6%, self 1.1% → 1.0% globally) normalizePath at Composer\Util\Filesystem
    │   │       │   │   └── 7 → 13 samples (0.4% → 0.7%) isMatchStrictGroups at Composer\Pcre\Preg
    │   │       │   │       └── 6 → 12 samples (0.3% → 0.7%) matchStrictGroups
    │   │       │   └── 69 → 65 samples (3.8% → 3.6%) 3 more callees, led by (3.6% → 3.4%) findShortestPath at Composer\Util\Filesystem
    │   │       └── 5 samples (0.3%) getStaticFile
    │   └── 50 → 52 samples (2.8% → 2.9%) 2 more callees, led by (2.7% → 2.8%) initialize at Composer\Command\BaseCommand
    └── 21 → 22 samples (1.2%) 4 more callees, led by (0.9% → 1.0%) find at Symfony\Component\Console\Application
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function               | Location                                                           |
| ------: | ----: | ------------: | --------: | ---------------------- | ------------------------------------------------------------------ |
|   +8.4% |   +11 |   7.3% → 7.8% | 131 → 142 | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                                               |
| +111.1% |   +10 |   0.5% → 1.0% |    9 → 19 | `substr`               | `<unknown>`                                                        |
|  +85.7% |    +6 |   0.4% → 0.7% |    7 → 13 | `isDir`                | `SplFileInfo`                                                      |
|   +2.2% |    +6 | 15.0% → 15.2% | 271 → 277 | `matchStrictGroups`    | `Composer\Pcre\Preg`                                               |
|     new |    +6 |   0.0% → 0.3% |     0 → 6 | `next`                 | `DirectoryIterator`                                                |
|   +6.7% |    +6 |   4.9% → 5.2% |   89 → 95 | `pregMatch`            | `Composer\Pcre\Preg`                                               |
|   +4.2% |    +5 |   6.7% → 6.9% | 120 → 125 | `php_strip_whitespace` | `<unknown>`                                                        |
| +200.0% |    +4 |   0.1% → 0.3% |     2 → 6 | `peek`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|  +40.0% |    +4 |   0.6% → 0.8% |   10 → 14 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|   +1.2% |    +3 | 14.4% → 14.5% | 260 → 263 | `match`                | `Composer\Pcre\Preg`                                               |
|  +42.9% |    +3 |   0.4% → 0.5% |    7 → 10 | `proc_open`            | `<unknown>`                                                        |
|     new |    +3 |   0.0% → 0.2% |     0 → 3 | `readAndWrite`         | `Symfony\Component\Process\Pipes\UnixPipes`                        |
| +300.0% |    +3 |   0.1% → 0.2% |     1 → 4 | `skipToNewline`        | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
| +100.0% |    +2 |   0.1% → 0.2% |     2 → 4 | `accept`               | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| +200.0% |    +2 |   0.1% → 0.2% |     1 → 3 | `isAbsolutePath`       | `Composer\Util\Filesystem`                                         |
| +100.0% |    +2 |   0.1% → 0.2% |     2 → 4 | `rewind`               | `FilterIterator`                                                   |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `setArguments`         | `Symfony\Component\Console\Input\InputDefinition`                  |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `skipHeredoc`          | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|   +5.1% |    +2 |   2.2% → 2.3% |   39 → 41 | `skipString`           | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `__construct`          | `FilterIterator`                                                   |

##### Ours

|  Change | Delta |             % |   Samples | Function              | Location                                                           |
| ------: | ----: | ------------: | --------: | --------------------- | ------------------------------------------------------------------ |
|   +8.4% |   +11 |   7.3% → 7.8% | 131 → 142 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                                               |
|   +2.2% |    +6 | 15.0% → 15.2% | 271 → 277 | `matchStrictGroups`   | `Composer\Pcre\Preg`                                               |
|   +6.7% |    +6 |   4.9% → 5.2% |   89 → 95 | `pregMatch`           | `Composer\Pcre\Preg`                                               |
| +200.0% |    +4 |   0.1% → 0.3% |     2 → 6 | `peek`                | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|  +40.0% |    +4 |   0.6% → 0.8% |   10 → 14 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator`                     |
|   +1.2% |    +3 | 14.4% → 14.5% | 260 → 263 | `match`               | `Composer\Pcre\Preg`                                               |
|     new |    +3 |   0.0% → 0.2% |     0 → 3 | `readAndWrite`        | `Symfony\Component\Process\Pipes\UnixPipes`                        |
| +300.0% |    +3 |   0.1% → 0.2% |     1 → 4 | `skipToNewline`       | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
| +100.0% |    +2 |   0.1% → 0.2% |     2 → 4 | `accept`              | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| +200.0% |    +2 |   0.1% → 0.2% |     1 → 3 | `isAbsolutePath`      | `Composer\Util\Filesystem`                                         |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `setArguments`        | `Symfony\Component\Console\Input\InputDefinition`                  |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `skipHeredoc`         | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|   +5.1% |    +2 |   2.2% → 2.3% |   39 → 41 | `skipString`          | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|  +50.0% |    +1 |   0.1% → 0.2% |     2 → 3 | `__construct`         | `Symfony\Component\Console\Input\InputOption`                      |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `__construct`         | `Symfony\Component\Finder\SplFileInfo`                             |
| +100.0% |    +1 |          0.1% |     1 → 2 | `accept`              | `Symfony\Component\Finder\Iterator\PathFilterIterator`             |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `acceptValue`         | `Symfony\Component\Console\Input\InputOption`                      |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `add`                 | `Composer\ClassMapGenerator\FileList`                              |
|     new |    +1 |   0.0% → 0.1% |     0 → 1 | `addArgument`         | `Symfony\Component\Console\Input\InputDefinition`                  |
|  +50.0% |    +1 |   0.1% → 0.2% |     2 → 3 | `addOption`           | `Symfony\Component\Console\Input\InputDefinition`                  |

##### Standard library

|  Change | Delta |           % |   Samples | Function                | Location                     |
| ------: | ----: | ----------: | --------: | ----------------------- | ---------------------------- |
| +111.1% |   +10 | 0.5% → 1.0% |    9 → 19 | `substr`                | `<unknown>`                  |
|  +85.7% |    +6 | 0.4% → 0.7% |    7 → 13 | `isDir`                 | `SplFileInfo`                |
|     new |    +6 | 0.0% → 0.3% |     0 → 6 | `next`                  | `DirectoryIterator`          |
|   +4.2% |    +5 | 6.7% → 6.9% | 120 → 125 | `php_strip_whitespace`  | `<unknown>`                  |
|  +42.9% |    +3 | 0.4% → 0.5% |    7 → 10 | `proc_open`             | `<unknown>`                  |
| +100.0% |    +2 | 0.1% → 0.2% |     2 → 4 | `rewind`                | `FilterIterator`             |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `__construct`           | `FilterIterator`             |
|  +16.7% |    +1 | 0.3% → 0.4% |     6 → 7 | `__construct`           | `RecursiveDirectoryIterator` |
| +100.0% |    +1 |        0.1% |     1 → 2 | `__construct`           | `SplFileInfo`                |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `current`               | `IteratorIterator`           |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `getChildren`           | `RecursiveDirectoryIterator` |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `is_readable`           | `<unknown>`                  |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `is_scalar`             | `<unknown>`                  |
|   +3.3% |    +1 |        1.7% |   30 → 31 | `next`                  | `FilterIterator`             |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `preg_replace`          | `<unknown>`                  |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `preg_replace_callback` | `<unknown>`                  |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `property_exists`       | `<unknown>`                  |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `random_bytes`          | `<unknown>`                  |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `sprintf`               | `<unknown>`                  |
| +100.0% |    +1 |        0.1% |     1 → 2 | `strtr`                 | `<unknown>`                  |

##### Compiler

|  Change | Delta |           % | Samples | Function                                   | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------ | ----------- |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Command/Command.php`                | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Command/ConfigCommand.php`          | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Command/DumpAutoloadCommand.php`    | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Command/RunScriptCommand.php`       | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `load::Command/ShowCommand.php`            | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Composer/Cache.php`                 | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Constraints/TypeConstraint.php`     | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Downloader/SvnDownloader.php`       | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Http/CurlDownloader.php`            | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::IO/ConsoleIO.php`                   | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Installer/InstallationManager.php`  | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Loader/ValidatingArrayLoader.php`   | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Package/Locker.php`                 | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Package/PackageInterface.php`       | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Repository/RepositoryInterface.php` | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Util/Filesystem.php`                | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Util/PackageSorter.php`             | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Util/ProcessExecutor.php`           | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Version/VersionParser.php`          | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::console/Color.php`                  | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % |   Samples | Function                               | Location                                    |
| ------: | ----: | ----------: | --------: | -------------------------------------- | ------------------------------------------- |
|  -31.8% |   -21 | 3.7% → 2.5% |   66 → 45 | `preg_match_all`                       | `<unknown>`                                 |
|   -6.7% |    -9 | 7.5% → 6.9% | 135 → 126 | `match`                                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|   -7.8% |    -5 | 3.5% → 3.2% |   64 → 59 | `preg_match`                           | `<unknown>`                                 |
|  -12.9% |    -4 | 1.7% → 1.5% |   31 → 27 | `checkOffsetCapture`                   | `Composer\Pcre\Preg`                        |
| removed |    -3 | 0.2% → 0.0% |     3 → 0 | `contains`                             | `Composer\ClassMapGenerator\FileList`       |
|  -60.0% |    -3 | 0.3% → 0.1% |     5 → 2 | `dirname`                              | `<unknown>`                                 |
|  -60.0% |    -3 | 0.3% → 0.1% |     5 → 2 | `expandRefs`                           | `JsonSchema\SchemaStorage`                  |
|  -42.9% |    -3 | 0.4% → 0.2% |     7 → 4 | `getPathCode`                          | `Composer\Autoload\AutoloadGenerator`       |
|  -33.3% |    -3 | 0.5% → 0.3% |     9 → 6 | `strpos`                               | `<unknown>`                                 |
|   -5.6% |    -2 | 2.0% → 1.9% |   36 → 34 | `enforceNonNullMatches`                | `Composer\Pcre\Preg`                        |
| removed |    -2 | 0.1% → 0.0% |     2 → 0 | `file_exists`                          | `<unknown>`                                 |
| removed |    -2 | 0.1% → 0.0% |     2 → 0 | `hasClass`                             | `Composer\ClassMapGenerator\ClassMap`       |
| removed |    -2 | 0.1% → 0.0% |     2 → 0 | `implode`                              | `<unknown>`                                 |
|  -50.0% |    -2 | 0.2% → 0.1% |     4 → 2 | `isMatch`                              | `Composer\Pcre\Preg`                        |
| removed |    -2 | 0.1% → 0.0% |     2 → 0 | `key`                                  | `FilesystemIterator`                        |
|  -66.7% |    -2 | 0.2% → 0.1% |     3 → 1 | `load::composer/autoload_classmap.php` | `<unknown>`                                 |
| removed |    -2 | 0.1% → 0.0% |     2 → 0 | `pathinfo`                             | `<unknown>`                                 |
|  -40.0% |    -2 | 0.3% → 0.2% |     5 → 3 | `realpath`                             | `<unknown>`                                 |
|  -33.3% |    -2 | 0.3% → 0.2% |     6 → 4 | `stream_select`                        | `<unknown>`                                 |
| removed |    -2 | 0.1% → 0.0% |     2 → 0 | `validateProperties`                   | `JsonSchema\Constraints\ObjectConstraint`   |

##### Ours

|  Change | Delta |           % |   Samples | Function                | Location                                                           |
| ------: | ----: | ----------: | --------: | ----------------------- | ------------------------------------------------------------------ |
|   -6.7% |    -9 | 7.5% → 6.9% | 135 → 126 | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                        |
|  -12.9% |    -4 | 1.7% → 1.5% |   31 → 27 | `checkOffsetCapture`    | `Composer\Pcre\Preg`                                               |
| removed |    -3 | 0.2% → 0.0% |     3 → 0 | `contains`              | `Composer\ClassMapGenerator\FileList`                              |
|  -60.0% |    -3 | 0.3% → 0.1% |     5 → 2 | `expandRefs`            | `JsonSchema\SchemaStorage`                                         |
|  -42.9% |    -3 | 0.4% → 0.2% |     7 → 4 | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`                              |
|   -5.6% |    -2 | 2.0% → 1.9% |   36 → 34 | `enforceNonNullMatches` | `Composer\Pcre\Preg`                                               |
| removed |    -2 | 0.1% → 0.0% |     2 → 0 | `hasClass`              | `Composer\ClassMapGenerator\ClassMap`                              |
|  -50.0% |    -2 | 0.2% → 0.1% |     4 → 2 | `isMatch`               | `Composer\Pcre\Preg`                                               |
| removed |    -2 | 0.1% → 0.0% |     2 → 0 | `validateProperties`    | `JsonSchema\Constraints\ObjectConstraint`                          |
| removed |    -1 | 0.1% → 0.0% |     1 → 0 | `__construct`           | `Composer\Downloader\VcsDownloader`                                |
| removed |    -1 | 0.1% → 0.0% |     1 → 0 | `__construct`           | `Composer\Util\Filesystem`                                         |
| removed |    -1 | 0.1% → 0.0% |     1 → 0 | `__construct`           | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  -33.3% |    -1 | 0.2% → 0.1% |     3 → 2 | `accept`                | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`         |
| removed |    -1 | 0.1% → 0.0% |     1 → 0 | `accept`                | `Symfony\Component\Finder\Iterator\FilenameFilterIterator`         |
|  -50.0% |    -1 |        0.1% |     2 → 1 | `addClass`              | `Composer\ClassMapGenerator\ClassMap`                              |
| removed |    -1 | 0.1% → 0.0% |     1 → 0 | `addOptions`            | `Symfony\Component\Console\Input\InputDefinition`                  |
| removed |    -1 | 0.1% → 0.0% |     1 → 0 | `create`                | `Symfony\Component\Finder\Finder`                                  |
| removed |    -1 | 0.1% → 0.0% |     1 → 0 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`                                    |
| removed |    -1 | 0.1% → 0.0% |     1 → 0 | `formatAndWrap`         | `Symfony\Component\Console\Formatter\OutputFormatter`              |
| removed |    -1 | 0.1% → 0.0% |     1 → 0 | `getExtraTypes`         | `Composer\ClassMapGenerator\PhpFileParser`                         |

##### Standard library

|  Change | Delta |           % | Samples | Function              | Location             |
| ------: | ----: | ----------: | ------: | --------------------- | -------------------- |
|  -31.8% |   -21 | 3.7% → 2.5% | 66 → 45 | `preg_match_all`      | `<unknown>`          |
|   -7.8% |    -5 | 3.5% → 3.2% | 64 → 59 | `preg_match`          | `<unknown>`          |
|  -60.0% |    -3 | 0.3% → 0.1% |   5 → 2 | `dirname`             | `<unknown>`          |
|  -33.3% |    -3 | 0.5% → 0.3% |   9 → 6 | `strpos`              | `<unknown>`          |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `file_exists`         | `<unknown>`          |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `implode`             | `<unknown>`          |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `key`                 | `FilesystemIterator` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `pathinfo`            | `<unknown>`          |
|  -40.0% |    -2 | 0.3% → 0.2% |   5 → 3 | `realpath`            | `<unknown>`          |
|  -33.3% |    -2 | 0.3% → 0.2% |   6 → 4 | `stream_select`       | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `array_intersect_key` | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `array_keys`          | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `assert`              | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `fclose`              | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `file_put_contents`   | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getFilename`         | `DirectoryIterator`  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `openssl_x509_parse`  | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `str_replace`         | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `substr_count`        | `<unknown>`          |
|  -33.3% |    -1 | 0.2% → 0.1% |   3 → 2 | `var_export`          | `<unknown>`          |

##### Compiler

|  Change | Delta |           % | Samples | Function                                        | Location    |
| ------: | ----: | ----------: | ------: | ----------------------------------------------- | ----------- |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `load::composer/autoload_classmap.php`          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Command/BaseCommand.php`                 | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Command/CheckPlatformReqsCommand.php`    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Command/CreateProjectCommand.php`        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Command/LicensesCommand.php`             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Command/PackageDiscoveryTrait.php`       | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Command/ValidateCommand.php`             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Composer/Factory.php`                    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Config/JsonConfigSource.php`             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Constraints/BaseConstraint.php`          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Constraints/FormatConstraint.php`        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Constraints/UndefinedConstraint.php`     | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Downloader/FileDownloader.php`           | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Downloader/GitDownloader.php`            | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Formatter/OutputFormatterStyleStack.php` | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Helper/Helper.php`                       | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Installer/BinaryPresenceInterface.php`   | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Loader/ArrayLoader.php`                  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Package/CompletePackage.php`             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Plugin/PluginManager.php`                | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change | Delta |             % |   Samples | Caller          | Location                                       |
| -----: | ----: | ------------: | --------: | --------------- | ---------------------------------------------- |
|  +8.7% |   +11 | 96.9% → 97.2% | 127 → 138 | `match`         | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| -50.0% |    -1 |   1.5% → 0.7% |     2 → 1 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +50.0% |    +1 |   1.5% → 2.1% |     2 → 3 | `normalizePath` | `Composer\Util\Filesystem`                     |

##### `substr` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location                                    |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------- |
| +142.9% |   +10 | 77.8% → 89.5% |  7 → 17 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `findShortestPath` | `Composer\Util\Filesystem`                  |
|     new |    +1 |   0.0% → 5.3% |   0 → 1 | `normalizePath`    | `Composer\Util\Filesystem`                  |

##### `isDir` (`SplFileInfo`)

| Change | Delta |      % | Samples | Caller   | Location                                                   |
| -----: | ----: | -----: | ------: | -------- | ---------------------------------------------------------- |
| +85.7% |    +6 | 100.0% |  7 → 13 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

##### `matchStrictGroups` (`Composer\Pcre\Preg`)

| Change | Delta |      % |   Samples | Caller                | Location             |
| -----: | ----: | -----: | --------: | --------------------- | -------------------- |
|  +2.2% |    +6 | 100.0% | 271 → 277 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

##### `next` (`DirectoryIterator`)

| Change | Delta |             % | Samples | Caller | Location                                                       |
| -----: | ----: | ------------: | ------: | ------ | -------------------------------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `pregMatch` (`Composer\Pcre\Preg`)

| Change | Delta |      % | Samples | Caller  | Location             |
| -----: | ----: | -----: | ------: | ------- | -------------------- |
|  +6.7% |    +6 | 100.0% | 89 → 95 | `match` | `Composer\Pcre\Preg` |

##### `php_strip_whitespace` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller        | Location                                   |
| -----: | ----: | -----: | --------: | ------------- | ------------------------------------------ |
|  +4.2% |    +5 | 100.0% | 120 → 125 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `peek` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|  Change | Delta |              % | Samples | Caller       | Location                                    |
| ------: | ----: | -------------: | ------: | ------------ | ------------------------------------------- |
| +150.0% |    +3 | 100.0% → 83.3% |   2 → 5 | `skipString` | `Composer\ClassMapGenerator\PhpFileCleaner` |
|     new |    +1 |   0.0% → 16.7% |   0 → 1 | `skipToPhp`  | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change | Delta |      % | Samples | Caller | Location                              |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------- |
| +40.0% |    +4 | 100.0% | 10 → 14 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `match` (`Composer\Pcre\Preg`)

| Change | Delta |             % |   Samples | Caller              | Location             |
| -----: | ----: | ------------: | --------: | ------------------- | -------------------- |
|  +0.8% |    +2 | 96.9% → 96.6% | 252 → 254 | `matchStrictGroups` | `Composer\Pcre\Preg` |
| +12.5% |    +1 |   3.1% → 3.4% |     8 → 9 | `isMatch`           | `Composer\Pcre\Preg` |

##### `proc_open` (`<unknown>`)

| Change | Delta |      % | Samples | Caller  | Location                            |
| -----: | ----: | -----: | ------: | ------- | ----------------------------------- |
| +42.9% |    +3 | 100.0% |  7 → 10 | `start` | `Symfony\Component\Process\Process` |

##### `readAndWrite` (`Symfony\Component\Process\Pipes\UnixPipes`)

| Change | Delta |             % | Samples | Caller      | Location                            |
| -----: | ----: | ------------: | ------: | ----------- | ----------------------------------- |
|    new |    +3 | 0.0% → 100.0% |   0 → 3 | `readPipes` | `Symfony\Component\Process\Process` |

##### `skipToNewline` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|  Change | Delta |      % | Samples | Caller        | Location                                    |
| ------: | ----: | -----: | ------: | ------------- | ------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `accept` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

|  Change | Delta |              % | Samples | Caller   | Location         |
| ------: | ----: | -------------: | ------: | -------- | ---------------- |
| +300.0% |    +3 | 50.0% → 100.0% |   1 → 4 | `next`   | `FilterIterator` |
| removed |    -1 |   50.0% → 0.0% |   1 → 0 | `rewind` | `FilterIterator` |

##### `isAbsolutePath` (`Composer\Util\Filesystem`)

|  Change | Delta |              % | Samples | Caller             | Location                              |
| ------: | ----: | -------------: | ------: | ------------------ | ------------------------------------- |
|     new |    +1 |   0.0% → 33.3% |   0 → 1 | `findShortestPath` | `Composer\Util\Filesystem`            |
| +100.0% |    +1 | 100.0% → 66.7% |   1 → 2 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator` |

##### `rewind` (`FilterIterator`)

| Change | Delta |              % | Samples | Caller   | Location         |
| -----: | ----: | -------------: | ------: | -------- | ---------------- |
| +50.0% |    +1 | 100.0% → 75.0% |   2 → 3 | `next`   | `FilterIterator` |
|    new |    +1 |   0.0% → 25.0% |   0 → 1 | `rewind` | `FilterIterator` |

##### `setArguments` (`Symfony\Component\Console\Input\InputDefinition`)

| Change | Delta |             % | Samples | Caller          | Location                                          |
| -----: | ----: | ------------: | ------: | --------------- | ------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `setDefinition` | `Symfony\Component\Console\Input\InputDefinition` |

##### `skipHeredoc` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change | Delta |             % | Samples | Caller  | Location                                    |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `skipString` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change | Delta |      % | Samples | Caller  | Location                                    |
| -----: | ----: | -----: | ------: | ------- | ------------------------------------------- |
|  +5.1% |    +2 | 100.0% | 39 → 41 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `__construct` (`FilterIterator`)

| Change | Delta |             % | Samples | Caller        | Location                                                           |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `__construct` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

##### `__construct` (`Symfony\Component\Console\Input\InputOption`)

| Change | Delta |      % | Samples | Caller        | Location                             |
| -----: | ----: | -----: | ------: | ------------- | ------------------------------------ |
| +50.0% |    +1 | 100.0% |   2 → 3 | `__construct` | `Composer\Console\Input\InputOption` |

##### `__construct` (`Symfony\Component\Finder\SplFileInfo`)

| Change | Delta |             % | Samples | Caller    | Location                                                       |
| -----: | ----: | ------------: | ------: | --------- | -------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `accept` (`Symfony\Component\Finder\Iterator\PathFilterIterator`)

|  Change | Delta |      % | Samples | Caller | Location         |
| ------: | ----: | -----: | ------: | ------ | ---------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `next` | `FilterIterator` |

##### `acceptValue` (`Symfony\Component\Console\Input\InputOption`)

| Change | Delta |             % | Samples | Caller        | Location                             |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `__construct` | `Composer\Console\Input\InputOption` |

##### `add` (`Composer\ClassMapGenerator\FileList`)

| Change | Delta |             % | Samples | Caller      | Location                                       |
| -----: | ----: | ------------: | ------: | ----------- | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `addArgument` (`Symfony\Component\Console\Input\InputDefinition`)

| Change | Delta |             % | Samples | Caller         | Location                                          |
| -----: | ----: | ------------: | ------: | -------------- | ------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `addArguments` | `Symfony\Component\Console\Input\InputDefinition` |

##### `addOption` (`Symfony\Component\Console\Input\InputDefinition`)

| Change | Delta |      % | Samples | Caller       | Location                                          |
| -----: | ----: | -----: | ------: | ------------ | ------------------------------------------------- |
| +50.0% |    +1 | 100.0% |   2 → 3 | `addOptions` | `Symfony\Component\Console\Input\InputDefinition` |

##### `__construct` (`RecursiveDirectoryIterator`)

| Change | Delta |      % | Samples | Caller        | Location                                                       |
| -----: | ----: | -----: | ------: | ------------- | -------------------------------------------------------------- |
| +16.7% |    +1 | 100.0% |   6 → 7 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `__construct` (`SplFileInfo`)

|  Change | Delta |      % | Samples | Caller        | Location                               |
| ------: | ----: | -----: | ------: | ------------- | -------------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |

##### `current` (`IteratorIterator`)

| Change | Delta |             % | Samples | Caller   | Location                                               |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `accept` | `Symfony\Component\Finder\Iterator\PathFilterIterator` |

##### `getChildren` (`RecursiveDirectoryIterator`)

| Change | Delta |             % | Samples | Caller        | Location                                                       |
| -----: | ----: | ------------: | ------: | ------------- | -------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `is_readable` (`<unknown>`)

| Change | Delta |             % | Samples | Caller       | Location                   |
| -----: | ----: | ------------: | ------: | ------------ | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `isReadable` | `Composer\Util\Filesystem` |

##### `is_scalar` (`<unknown>`)

| Change | Delta |             % | Samples | Caller            | Location             |
| -----: | ----: | ------------: | ------: | ----------------- | -------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `replaceCallback` | `Composer\Pcre\Preg` |

##### `next` (`FilterIterator`)

| Change | Delta |             % | Samples | Caller      | Location                                       |
| -----: | ----: | ------------: | ------: | ----------- | ---------------------------------------------- |
| +50.0% |    +2 | 13.3% → 19.4% |   4 → 6 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  -3.8% |    -1 | 86.7% → 80.6% | 26 → 25 | `next`      | `FilterIterator`                               |

##### `preg_replace` (`<unknown>`)

| Change | Delta |             % | Samples | Caller           | Location                     |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `validateCaFile` | `Composer\CaBundle\CaBundle` |

##### `preg_replace_callback` (`<unknown>`)

| Change | Delta |             % | Samples | Caller            | Location             |
| -----: | ----: | ------------: | ------: | ----------------- | -------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `replaceCallback` | `Composer\Pcre\Preg` |

##### `property_exists` (`<unknown>`)

| Change | Delta |             % | Samples | Caller       | Location                   |
| -----: | ----: | ------------: | ------: | ------------ | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `expandRefs` | `JsonSchema\SchemaStorage` |

##### `random_bytes` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                            | Location                           |
| -----: | ----: | ------------: | ------: | ------------------------------------------------- | ---------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Console\Application::doRun()}` | `Composer\Console\Application:349` |

##### `sprintf` (`<unknown>`)

| Change | Delta |             % | Samples | Caller          | Location                              |
| -----: | ----: | ------------: | ------: | --------------- | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `strtr` (`<unknown>`)

| Change | Delta |            % | Samples | Caller          | Location                   |
| -----: | ----: | -----------: | ------: | --------------- | -------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `normalizePath` | `Composer\Util\Filesystem` |

##### `load::Command/Command.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/ConfigCommand.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/DumpAutoloadCommand.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/RunScriptCommand.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/ShowCommand.php` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                | Location                            |
| ------: | ----: | -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Composer/Cache.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/TypeConstraint.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Downloader/SvnDownloader.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Http/CurlDownloader.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::IO/ConsoleIO.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Installer/InstallationManager.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Package/Locker.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Package/PackageInterface.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Repository/RepositoryInterface.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Util/Filesystem.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Util/PackageSorter.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Util/ProcessExecutor.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Version/VersionParser.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::console/Color.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `preg_match_all` (`<unknown>`)

| Change | Delta |      % | Samples | Caller     | Location             |
| -----: | ----: | -----: | ------: | ---------- | -------------------- |
| -31.8% |   -21 | 100.0% | 66 → 45 | `matchAll` | `Composer\Pcre\Preg` |

##### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change | Delta |      % |   Samples | Caller  | Location                                    |
| -----: | ----: | -----: | --------: | ------- | ------------------------------------------- |
|  -6.7% |    -9 | 100.0% | 135 → 126 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `preg_match` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller         | Location                                                       |
| ------: | ----: | ------------: | ------: | -------------- | -------------------------------------------------------------- |
|   -8.1% |    -5 | 96.9% → 96.6% | 62 → 57 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
| +100.0% |    +1 |   1.6% → 3.4% |   1 → 2 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| removed |    -1 |   1.6% → 0.0% |   1 → 0 | `validateName` | `Symfony\Component\Console\Command\Command`                    |

##### `checkOffsetCapture` (`Composer\Pcre\Preg`)

|  Change | Delta |              % | Samples | Caller     | Location             |
| ------: | ----: | -------------: | ------: | ---------- | -------------------- |
|  -10.0% |    -3 | 96.8% → 100.0% | 30 → 27 | `match`    | `Composer\Pcre\Preg` |
| removed |    -1 |    3.2% → 0.0% |   1 → 0 | `matchAll` | `Composer\Pcre\Preg` |

##### `contains` (`Composer\ClassMapGenerator\FileList`)

|  Change | Delta |             % | Samples | Caller      | Location                                       |
| ------: | ----: | ------------: | ------: | ----------- | ---------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `dirname` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location                   |
| -----: | ----: | -----: | ------: | ------------------ | -------------------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `findShortestPath` | `Composer\Util\Filesystem` |

##### `expandRefs` (`JsonSchema\SchemaStorage`)

| Change | Delta |      % | Samples | Caller       | Location                   |
| -----: | ----: | -----: | ------: | ------------ | -------------------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `expandRefs` | `JsonSchema\SchemaStorage` |

##### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

| Change | Delta |      % | Samples | Caller | Location                              |
| -----: | ----: | -----: | ------: | ------ | ------------------------------------- |
| -42.9% |    -3 | 100.0% |   7 → 4 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `strpos` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location                                       |
| ------: | ----: | ------------: | ------: | ------------------ | ---------------------------------------------- |
| removed |    -2 |  22.2% → 0.0% |   2 → 0 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator`          |
| +100.0% |    +1 | 11.1% → 33.3% |   1 → 2 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  -33.3% |    -1 |         33.3% |   3 → 2 | `normalizePath`    | `Composer\Util\Filesystem`                     |

##### `enforceNonNullMatches` (`Composer\Pcre\Preg`)

| Change | Delta |      % | Samples | Caller              | Location             |
| -----: | ----: | -----: | ------: | ------------------- | -------------------- |
|  -5.6% |    -2 | 100.0% | 36 → 34 | `matchStrictGroups` | `Composer\Pcre\Preg` |

##### `file_exists` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                  | Location                        |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |

##### `hasClass` (`Composer\ClassMapGenerator\ClassMap`)

|  Change | Delta |             % | Samples | Caller      | Location                                       |
| ------: | ----: | ------------: | ------: | ----------- | ---------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `implode` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller          | Location                   |
| ------: | ----: | ------------: | ------: | --------------- | -------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `normalizePath` | `Composer\Util\Filesystem` |

##### `isMatch` (`Composer\Pcre\Preg`)

| Change | Delta |             % | Samples | Caller  | Location                                    |
| -----: | ----: | ------------: | ------: | ------- | ------------------------------------------- |
| -66.7% |    -2 | 75.0% → 50.0% |   3 → 1 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `key` (`FilesystemIterator`)

|  Change | Delta |            % | Samples | Caller   | Location         |
| ------: | ----: | -----------: | ------: | -------- | ---------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `next`   | `FilterIterator` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `rewind` | `FilterIterator` |

##### `load::composer/autoload_classmap.php` (`<unknown>`)

| Change | Delta |      % | Samples | Caller          | Location                              |
| -----: | ----: | -----: | ------: | --------------- | ------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `pathinfo` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller      | Location                                       |
| ------: | ----: | ------------: | ------: | ----------- | ---------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `realpath` (`<unknown>`)

| Change | Delta |      % | Samples | Caller      | Location                                       |
| -----: | ----: | -----: | ------: | ----------- | ---------------------------------------------- |
| -40.0% |    -2 | 100.0% |   5 → 3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `stream_select` (`<unknown>`)

| Change | Delta |      % | Samples | Caller         | Location                                    |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

##### `validateProperties` (`JsonSchema\Constraints\ObjectConstraint`)

|  Change | Delta |             % | Samples | Caller  | Location                                  |
| ------: | ----: | ------------: | ------: | ------- | ----------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `check` | `JsonSchema\Constraints\ObjectConstraint` |

##### `__construct` (`Composer\Downloader\VcsDownloader`)

|  Change | Delta |             % | Samples | Caller                  | Location           |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `createDownloadManager` | `Composer\Factory` |

##### `__construct` (`Composer\Util\Filesystem`)

|  Change | Delta |             % | Samples | Caller        | Location         |
| ------: | ----: | ------------: | ------: | ------------- | ---------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `__construct` | `Composer\Cache` |

##### `__construct` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`)

|  Change | Delta |             % | Samples | Caller        | Location                                                           |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

##### `accept` (`Symfony\Component\Finder\Iterator\FileTypeFilterIterator`)

| Change | Delta |      % | Samples | Caller | Location         |
| -----: | ----: | -----: | ------: | ------ | ---------------- |
| -33.3% |    -1 | 100.0% |   3 → 2 | `next` | `FilterIterator` |

##### `accept` (`Symfony\Component\Finder\Iterator\FilenameFilterIterator`)

|  Change | Delta |             % | Samples | Caller | Location         |
| ------: | ----: | ------------: | ------: | ------ | ---------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `next` | `FilterIterator` |

##### `addClass` (`Composer\ClassMapGenerator\ClassMap`)

| Change | Delta |      % | Samples | Caller      | Location                                       |
| -----: | ----: | -----: | ------: | ----------- | ---------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `addOptions` (`Symfony\Component\Console\Input\InputDefinition`)

|  Change | Delta |             % | Samples | Caller       | Location                                          |
| ------: | ----: | ------------: | ------: | ------------ | ------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `setOptions` | `Symfony\Component\Console\Input\InputDefinition` |

##### `create` (`Symfony\Component\Finder\Finder`)

|  Change | Delta |             % | Samples | Caller      | Location                                       |
| ------: | ----: | ------------: | ------: | ----------- | ---------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `findFileWithExtension` (`Composer\Autoload\ClassLoader`)

|  Change | Delta |             % | Samples | Caller     | Location                        |
| ------: | ----: | ------------: | ------: | ---------- | ------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `findFile` | `Composer\Autoload\ClassLoader` |

##### `formatAndWrap` (`Symfony\Component\Console\Formatter\OutputFormatter`)

|  Change | Delta |             % | Samples | Caller   | Location                                              |
| ------: | ----: | ------------: | ------: | -------- | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `format` | `Symfony\Component\Console\Formatter\OutputFormatter` |

##### `getExtraTypes` (`Composer\ClassMapGenerator\PhpFileParser`)

|  Change | Delta |             % | Samples | Caller        | Location                                   |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `array_intersect_key` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller          | Location                            |
| ------: | ----: | ------------: | ------: | --------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getDefaultEnv` | `Symfony\Component\Process\Process` |

##### `array_keys` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller      | Location                       |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `configure` | `Composer\Command\InitCommand` |

##### `assert` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller        | Location                                   |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `fclose` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller         | Location                                    |
| ------: | ----: | ------------: | ------: | -------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

##### `file_put_contents` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                            | Location                           |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ---------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Console\Application::doRun()}` | `Composer\Console\Application:353` |

##### `getFilename` (`DirectoryIterator`)

|  Change | Delta |             % | Samples | Caller    | Location                                                       |
| ------: | ----: | ------------: | ------: | --------- | -------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `openssl_x509_parse` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location                     |
| ------: | ----: | ------------: | ------: | ---------------- | ---------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `validateCaFile` | `Composer\CaBundle\CaBundle` |

##### `str_replace` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller        | Location                                   |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `substr_count` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location                   |
| ------: | ----: | ------------: | ------: | ------------------ | -------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `findShortestPath` | `Composer\Util\Filesystem` |

##### `var_export` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller          | Location                              |
| ------: | ----: | -------------: | ------: | --------------- | ------------------------------------- |
| removed |    -2 |   66.7% → 0.0% |   2 → 0 | `dump`          | `Composer\Autoload\AutoloadGenerator` |
| +100.0% |    +1 | 33.3% → 100.0% |   1 → 2 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `load::Command/BaseCommand.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/CheckPlatformReqsCommand.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/CreateProjectCommand.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/LicensesCommand.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/PackageDiscoveryTrait.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/ValidateCommand.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Composer/Factory.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Config/JsonConfigSource.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/BaseConstraint.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/FormatConstraint.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/UndefinedConstraint.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Downloader/FileDownloader.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Downloader/GitDownloader.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Formatter/OutputFormatterStyleStack.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Helper/Helper.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Installer/BinaryPresenceInterface.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Loader/ArrayLoader.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Package/CompletePackage.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Plugin/PluginManager.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |       Samples | Function              | Location                                                       |
| ------: | ----: | ------------: | ------------: | --------------------- | -------------------------------------------------------------- |
|  +26.5% |   +18 |   3.8% → 4.7% |       68 → 86 | `next`                | `FilterIterator`                                               |
|   +0.9% |   +16 |         99.7% | 1,797 → 1,813 | `doRun`               | `Composer\Console\Application`                                 |
|   +0.9% |   +16 |        100.0% | 1,803 → 1,819 | `main()`              | `<unknown>`                                                    |
|   +0.9% |   +16 |         99.8% | 1,799 → 1,815 | `run`                 | `Composer\Console\Application`                                 |
|   +0.9% |   +16 |         99.8% | 1,799 → 1,815 | `run`                 | `Symfony\Component\Console\Application`                        |
|   +1.2% |   +15 | 71.4% → 71.6% | 1,287 → 1,302 | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|   +0.8% |   +15 |         98.5% | 1,776 → 1,791 | `doRun`               | `Symfony\Component\Console\Application`                        |
|   +0.8% |   +15 |         98.4% | 1,775 → 1,790 | `doRunCommand`        | `Symfony\Component\Console\Application`                        |
|   +0.8% |   +15 |         98.4% | 1,775 → 1,790 | `run`                 | `Symfony\Component\Console\Command\Command`                    |
|   +0.9% |   +15 | 89.5% → 89.6% | 1,614 → 1,629 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   +0.8% |   +13 | 95.7% → 95.5% | 1,725 → 1,738 | `dump`                | `Composer\Autoload\AutoloadGenerator`                          |
|   +0.8% |   +13 | 95.7% → 95.5% | 1,725 → 1,738 | `execute`             | `Composer\Command\DumpAutoloadCommand`                         |
|   +1.5% |   +13 | 48.0% → 48.3% |     865 → 878 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                                           |
| +111.1% |   +10 |   0.5% → 1.0% |        9 → 19 | `substr`              | `<unknown>`                                                    |
|  +85.7% |    +6 |   0.4% → 0.7% |        7 → 13 | `isDir`               | `SplFileInfo`                                                  |
|     new |    +6 |   0.0% → 0.3% |         0 → 6 | `next`                | `DirectoryIterator`                                            |
| +600.0% |    +6 |   0.1% → 0.4% |         1 → 7 | `skipHeredoc`         | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  +50.0% |    +5 |   0.6% → 0.8% |       10 → 15 | `accept`              | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`     |
| +166.7% |    +5 |   0.2% → 0.4% |         3 → 8 | `next`                | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  +21.7% |    +5 |   1.3% → 1.5% |       23 → 28 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`                 |

##### Ours

|  Change | Delta |             % |       Samples | Function              | Location                                                       |
| ------: | ----: | ------------: | ------------: | --------------------- | -------------------------------------------------------------- |
|   +0.9% |   +16 |         99.7% | 1,797 → 1,813 | `doRun`               | `Composer\Console\Application`                                 |
|   +0.9% |   +16 |        100.0% | 1,803 → 1,819 | `main()`              | `<unknown>`                                                    |
|   +0.9% |   +16 |         99.8% | 1,799 → 1,815 | `run`                 | `Composer\Console\Application`                                 |
|   +0.9% |   +16 |         99.8% | 1,799 → 1,815 | `run`                 | `Symfony\Component\Console\Application`                        |
|   +1.2% |   +15 | 71.4% → 71.6% | 1,287 → 1,302 | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|   +0.8% |   +15 |         98.5% | 1,776 → 1,791 | `doRun`               | `Symfony\Component\Console\Application`                        |
|   +0.8% |   +15 |         98.4% | 1,775 → 1,790 | `doRunCommand`        | `Symfony\Component\Console\Application`                        |
|   +0.8% |   +15 |         98.4% | 1,775 → 1,790 | `run`                 | `Symfony\Component\Console\Command\Command`                    |
|   +0.9% |   +15 | 89.5% → 89.6% | 1,614 → 1,629 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|   +0.8% |   +13 | 95.7% → 95.5% | 1,725 → 1,738 | `dump`                | `Composer\Autoload\AutoloadGenerator`                          |
|   +0.8% |   +13 | 95.7% → 95.5% | 1,725 → 1,738 | `execute`             | `Composer\Command\DumpAutoloadCommand`                         |
|   +1.5% |   +13 | 48.0% → 48.3% |     865 → 878 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                                           |
| +600.0% |    +6 |   0.1% → 0.4% |         1 → 7 | `skipHeredoc`         | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  +50.0% |    +5 |   0.6% → 0.8% |       10 → 15 | `accept`              | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`     |
| +166.7% |    +5 |   0.2% → 0.4% |         3 → 8 | `next`                | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  +21.7% |    +5 |   1.3% → 1.5% |       23 → 28 | `normalizePath`       | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  +12.2% |    +5 |   2.3% → 2.5% |       41 → 46 | `skipString`          | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
| +200.0% |    +4 |   0.1% → 0.3% |         2 → 6 | `accept`              | `Symfony\Component\Finder\Iterator\PathFilterIterator`         |
|   +8.7% |    +4 |   2.6% → 2.7% |       46 → 50 | `normalizePath`       | `Composer\Util\Filesystem`                                     |
| +200.0% |    +4 |   0.1% → 0.3% |         2 → 6 | `peek`                | `Composer\ClassMapGenerator\PhpFileCleaner`                    |

##### Standard library

|  Change | Delta |           % |   Samples | Function                | Location                     |
| ------: | ----: | ----------: | --------: | ----------------------- | ---------------------------- |
|  +26.5% |   +18 | 3.8% → 4.7% |   68 → 86 | `next`                  | `FilterIterator`             |
| +111.1% |   +10 | 0.5% → 1.0% |    9 → 19 | `substr`                | `<unknown>`                  |
|  +85.7% |    +6 | 0.4% → 0.7% |    7 → 13 | `isDir`                 | `SplFileInfo`                |
|     new |    +6 | 0.0% → 0.3% |     0 → 6 | `next`                  | `DirectoryIterator`          |
|   +4.2% |    +5 | 6.7% → 6.9% | 120 → 125 | `php_strip_whitespace`  | `<unknown>`                  |
|  +42.9% |    +3 | 0.4% → 0.5% |    7 → 10 | `proc_open`             | `<unknown>`                  |
|  +33.3% |    +2 | 0.3% → 0.4% |     6 → 8 | `getChildren`           | `RecursiveDirectoryIterator` |
|  +50.0% |    +2 | 0.2% → 0.3% |     4 → 6 | `rewind`                | `FilterIterator`             |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `__construct`           | `FilterIterator`             |
|  +16.7% |    +1 | 0.3% → 0.4% |     6 → 7 | `__construct`           | `RecursiveDirectoryIterator` |
| +100.0% |    +1 |        0.1% |     1 → 2 | `__construct`           | `SplFileInfo`                |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `current`               | `IteratorIterator`           |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `is_readable`           | `<unknown>`                  |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `is_scalar`             | `<unknown>`                  |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `preg_replace`          | `<unknown>`                  |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `preg_replace_callback` | `<unknown>`                  |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `property_exists`       | `<unknown>`                  |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `random_bytes`          | `<unknown>`                  |
|     new |    +1 | 0.0% → 0.1% |     0 → 1 | `sprintf`               | `<unknown>`                  |
| +100.0% |    +1 |        0.1% |     1 → 2 | `strtr`                 | `<unknown>`                  |

##### Compiler

|  Change | Delta |           % | Samples | Function                                   | Location    |
| ------: | ----: | ----------: | ------: | ------------------------------------------ | ----------- |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Command/Command.php`                | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Command/ConfigCommand.php`          | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Command/DumpAutoloadCommand.php`    | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Command/RunScriptCommand.php`       | `<unknown>` |
| +100.0% |    +1 |        0.1% |   1 → 2 | `load::Command/ShowCommand.php`            | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Composer/Cache.php`                 | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Constraints/TypeConstraint.php`     | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Downloader/SvnDownloader.php`       | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Http/CurlDownloader.php`            | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::IO/ConsoleIO.php`                   | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Installer/InstallationManager.php`  | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Loader/ValidatingArrayLoader.php`   | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Package/Locker.php`                 | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Package/PackageInterface.php`       | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Repository/RepositoryInterface.php` | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Util/Filesystem.php`                | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Util/PackageSorter.php`             | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Util/ProcessExecutor.php`           | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::Version/VersionParser.php`          | `<unknown>` |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `load::console/Color.php`                  | `<unknown>` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |       Samples | Function                | Location                                     |
| ------: | ----: | ------------: | ------------: | ----------------------- | -------------------------------------------- |
|  -28.8% |   -21 |   4.0% → 2.9% |       73 → 52 | `matchAll`              | `Composer\Pcre\Preg`                         |
|  -31.8% |   -21 |   3.7% → 2.5% |       66 → 45 | `preg_match_all`        | `<unknown>`                                  |
|  -18.5% |   -10 |   3.0% → 2.4% |       54 → 44 | `matchAllStrictGroups`  | `Composer\Pcre\Preg`                         |
|   -0.3% |    -5 | 83.1% → 82.1% | 1,498 → 1,493 | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`   |
|   -0.5% |    -5 | 54.1% → 53.3% |     975 → 970 | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`  |
|   -7.8% |    -5 |   3.5% → 3.2% |       64 → 59 | `preg_match`            | `<unknown>`                                  |
|  -12.9% |    -4 |   1.7% → 1.5% |       31 → 27 | `checkOffsetCapture`    | `Composer\Pcre\Preg`                         |
|   -6.2% |    -4 |   3.6% → 3.4% |       65 → 61 | `findShortestPath`      | `Composer\Util\Filesystem`                   |
|  -11.4% |    -4 |   1.9% → 1.7% |       35 → 31 | `loadClass`             | `Composer\Autoload\ClassLoader`              |
|  -75.0% |    -3 |   0.2% → 0.1% |         4 → 1 | `check`                 | `JsonSchema\Constraints\ObjectConstraint`    |
|  -75.0% |    -3 |   0.2% → 0.1% |         4 → 1 | `checkObject`           | `JsonSchema\Constraints\Constraint`          |
| removed |    -3 |   0.2% → 0.0% |         3 → 0 | `contains`              | `Composer\ClassMapGenerator\FileList`        |
|  -60.0% |    -3 |   0.3% → 0.1% |         5 → 2 | `dirname`               | `<unknown>`                                  |
| removed |    -3 |   0.2% → 0.0% |         3 → 0 | `findFile`              | `Composer\Autoload\ClassLoader`              |
| removed |    -3 |   0.2% → 0.0% |         3 → 0 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`              |
|  -33.3% |    -3 |   0.5% → 0.3% |         9 → 6 | `strpos`                | `<unknown>`                                  |
|  -25.0% |    -3 |   0.7% → 0.5% |        12 → 9 | `validateJsonSchema`    | `Composer\Json\JsonFile`                     |
|  -75.0% |    -3 |   0.2% → 0.1% |         4 → 1 | `validateProperties`    | `JsonSchema\Constraints\ObjectConstraint`    |
|  -25.0% |    -3 |   0.7% → 0.5% |        12 → 9 | `validateSchema`        | `Composer\Json\JsonFile`                     |
|  -75.0% |    -3 |   0.2% → 0.1% |         4 → 1 | `validateTypes`         | `JsonSchema\Constraints\UndefinedConstraint` |

##### Ours

|  Change | Delta |             % |       Samples | Function                | Location                                     |
| ------: | ----: | ------------: | ------------: | ----------------------- | -------------------------------------------- |
|  -28.8% |   -21 |   4.0% → 2.9% |       73 → 52 | `matchAll`              | `Composer\Pcre\Preg`                         |
|  -18.5% |   -10 |   3.0% → 2.4% |       54 → 44 | `matchAllStrictGroups`  | `Composer\Pcre\Preg`                         |
|   -0.3% |    -5 | 83.1% → 82.1% | 1,498 → 1,493 | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`   |
|   -0.5% |    -5 | 54.1% → 53.3% |     975 → 970 | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`  |
|  -12.9% |    -4 |   1.7% → 1.5% |       31 → 27 | `checkOffsetCapture`    | `Composer\Pcre\Preg`                         |
|   -6.2% |    -4 |   3.6% → 3.4% |       65 → 61 | `findShortestPath`      | `Composer\Util\Filesystem`                   |
|  -11.4% |    -4 |   1.9% → 1.7% |       35 → 31 | `loadClass`             | `Composer\Autoload\ClassLoader`              |
|  -75.0% |    -3 |   0.2% → 0.1% |         4 → 1 | `check`                 | `JsonSchema\Constraints\ObjectConstraint`    |
|  -75.0% |    -3 |   0.2% → 0.1% |         4 → 1 | `checkObject`           | `JsonSchema\Constraints\Constraint`          |
| removed |    -3 |   0.2% → 0.0% |         3 → 0 | `contains`              | `Composer\ClassMapGenerator\FileList`        |
| removed |    -3 |   0.2% → 0.0% |         3 → 0 | `findFile`              | `Composer\Autoload\ClassLoader`              |
| removed |    -3 |   0.2% → 0.0% |         3 → 0 | `findFileWithExtension` | `Composer\Autoload\ClassLoader`              |
|  -25.0% |    -3 |   0.7% → 0.5% |        12 → 9 | `validateJsonSchema`    | `Composer\Json\JsonFile`                     |
|  -75.0% |    -3 |   0.2% → 0.1% |         4 → 1 | `validateProperties`    | `JsonSchema\Constraints\ObjectConstraint`    |
|  -25.0% |    -3 |   0.7% → 0.5% |        12 → 9 | `validateSchema`        | `Composer\Json\JsonFile`                     |
|  -75.0% |    -3 |   0.2% → 0.1% |         4 → 1 | `validateTypes`         | `JsonSchema\Constraints\UndefinedConstraint` |
|  -18.2% |    -2 |   0.6% → 0.5% |        11 → 9 | `check`                 | `JsonSchema\Constraints\SchemaConstraint`    |
|  -18.2% |    -2 |   0.6% → 0.5% |        11 → 9 | `check`                 | `JsonSchema\Validator`                       |
|  -18.2% |    -2 |   0.6% → 0.5% |        11 → 9 | `checkUndefined`        | `JsonSchema\Constraints\Constraint`          |
| removed |    -2 |   0.1% → 0.0% |         2 → 0 | `configure`             | `Composer\Command\DumpAutoloadCommand`       |

##### Standard library

|  Change | Delta |           % | Samples | Function              | Location             |
| ------: | ----: | ----------: | ------: | --------------------- | -------------------- |
|  -31.8% |   -21 | 3.7% → 2.5% | 66 → 45 | `preg_match_all`      | `<unknown>`          |
|   -7.8% |    -5 | 3.5% → 3.2% | 64 → 59 | `preg_match`          | `<unknown>`          |
|  -60.0% |    -3 | 0.3% → 0.1% |   5 → 2 | `dirname`             | `<unknown>`          |
|  -33.3% |    -3 | 0.5% → 0.3% |   9 → 6 | `strpos`              | `<unknown>`          |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `file_exists`         | `<unknown>`          |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `implode`             | `<unknown>`          |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `key`                 | `FilesystemIterator` |
| removed |    -2 | 0.1% → 0.0% |   2 → 0 | `pathinfo`            | `<unknown>`          |
|  -40.0% |    -2 | 0.3% → 0.2% |   5 → 3 | `realpath`            | `<unknown>`          |
|  -33.3% |    -2 | 0.3% → 0.2% |   6 → 4 | `stream_select`       | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `array_intersect_key` | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `array_keys`          | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `assert`              | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `fclose`              | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `file_put_contents`   | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getFilename`         | `DirectoryIterator`  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `openssl_x509_parse`  | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `str_replace`         | `<unknown>`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `substr_count`        | `<unknown>`          |
|  -33.3% |    -1 | 0.2% → 0.1% |   3 → 2 | `var_export`          | `<unknown>`          |

##### Compiler

|  Change | Delta |           % | Samples | Function                                        | Location    |
| ------: | ----: | ----------: | ------: | ----------------------------------------------- | ----------- |
|  -66.7% |    -2 | 0.2% → 0.1% |   3 → 1 | `load::composer/autoload_classmap.php`          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Command/BaseCommand.php`                 | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Command/CheckPlatformReqsCommand.php`    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Command/CreateProjectCommand.php`        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Command/LicensesCommand.php`             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Command/PackageDiscoveryTrait.php`       | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Command/ValidateCommand.php`             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Composer/Factory.php`                    | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Config/JsonConfigSource.php`             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Constraints/BaseConstraint.php`          | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Constraints/FormatConstraint.php`        | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Constraints/UndefinedConstraint.php`     | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Downloader/FileDownloader.php`           | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Downloader/GitDownloader.php`            | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Formatter/OutputFormatterStyleStack.php` | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Helper/Helper.php`                       | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Installer/BinaryPresenceInterface.php`   | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Loader/ArrayLoader.php`                  | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Package/CompletePackage.php`             | `<unknown>` |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `load::Plugin/PluginManager.php`                | `<unknown>` |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `next` (`FilterIterator`)

| Change | Delta |             % | Samples | Caller      | Location                                       |
| -----: | ----: | ------------: | ------: | ----------- | ---------------------------------------------- |
| +26.5% |   +18 |        100.0% | 68 → 86 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| +19.4% |   +12 | 91.2% → 86.0% | 62 → 74 | `next`      | `FilterIterator`                               |

##### `doRun` (`Composer\Console\Application`)

| Change | Delta |      % |       Samples | Caller | Location                                |
| -----: | ----: | -----: | ------------: | ------ | --------------------------------------- |
|  +0.9% |   +16 | 100.0% | 1,797 → 1,813 | `run`  | `Symfony\Component\Console\Application` |

##### `run` (`Composer\Console\Application`)

| Change | Delta |      % |       Samples | Caller   | Location    |
| -----: | ----: | -----: | ------------: | -------- | ----------- |
|  +0.9% |   +16 | 100.0% | 1,799 → 1,815 | `main()` | `<unknown>` |

##### `run` (`Symfony\Component\Console\Application`)

| Change | Delta |      % |       Samples | Caller | Location                       |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------ |
|  +0.9% |   +16 | 100.0% | 1,799 → 1,815 | `run`  | `Composer\Console\Application` |

##### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change | Delta |      % |       Samples | Caller        | Location                                   |
| -----: | ----: | -----: | ------------: | ------------- | ------------------------------------------ |
|  +1.2% |   +15 | 100.0% | 1,287 → 1,302 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `doRun` (`Symfony\Component\Console\Application`)

| Change | Delta |      % |       Samples | Caller  | Location                       |
| -----: | ----: | -----: | ------------: | ------- | ------------------------------ |
|  +0.8% |   +15 | 100.0% | 1,776 → 1,791 | `doRun` | `Composer\Console\Application` |

##### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change | Delta |      % |       Samples | Caller  | Location                                |
| -----: | ----: | -----: | ------------: | ------- | --------------------------------------- |
|  +0.8% |   +15 | 100.0% | 1,775 → 1,790 | `doRun` | `Symfony\Component\Console\Application` |

##### `run` (`Symfony\Component\Console\Command\Command`)

| Change | Delta |      % |       Samples | Caller         | Location                                |
| -----: | ----: | -----: | ------------: | -------------- | --------------------------------------- |
|  +0.8% |   +15 | 100.0% | 1,775 → 1,790 | `doRunCommand` | `Symfony\Component\Console\Application` |

##### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change | Delta |      % |       Samples | Caller | Location                              |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------- |
|  +0.9% |   +15 | 100.0% | 1,614 → 1,629 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `dump` (`Composer\Autoload\AutoloadGenerator`)

| Change | Delta |      % |       Samples | Caller    | Location                               |
| -----: | ----: | -----: | ------------: | --------- | -------------------------------------- |
|  +0.8% |   +13 | 100.0% | 1,725 → 1,738 | `execute` | `Composer\Command\DumpAutoloadCommand` |

##### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change | Delta |      % |       Samples | Caller | Location                                    |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------------- |
|  +0.8% |   +13 | 100.0% | 1,725 → 1,738 | `run`  | `Symfony\Component\Console\Command\Command` |

##### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change | Delta |             % |   Samples | Caller          | Location                                       |
| -----: | ----: | ------------: | --------: | --------------- | ---------------------------------------------- |
| +43.8% |    +7 |   1.8% → 2.6% |   16 → 23 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  +0.5% |    +4 | 97.1% → 96.1% | 840 → 844 | `match`         | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| +22.2% |    +2 |   1.0% → 1.3% |    9 → 11 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `substr` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location                                    |
| ------: | ----: | ------------: | ------: | ------------------ | ------------------------------------------- |
| +142.9% |   +10 | 77.8% → 89.5% |  7 → 17 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `findShortestPath` | `Composer\Util\Filesystem`                  |
|     new |    +1 |   0.0% → 5.3% |   0 → 1 | `normalizePath`    | `Composer\Util\Filesystem`                  |

##### `isDir` (`SplFileInfo`)

| Change | Delta |      % | Samples | Caller   | Location                                                   |
| -----: | ----: | -----: | ------: | -------- | ---------------------------------------------------------- |
| +85.7% |    +6 | 100.0% |  7 → 13 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

##### `next` (`DirectoryIterator`)

| Change | Delta |             % | Samples | Caller | Location                                                       |
| -----: | ----: | ------------: | ------: | ------ | -------------------------------------------------------------- |
|    new |    +6 | 0.0% → 100.0% |   0 → 6 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `skipHeredoc` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|  Change | Delta |      % | Samples | Caller  | Location                                    |
| ------: | ----: | -----: | ------: | ------- | ------------------------------------------- |
| +600.0% |    +6 | 100.0% |   1 → 7 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `accept` (`Symfony\Component\Finder\Iterator\FileTypeFilterIterator`)

| Change | Delta |              % | Samples | Caller   | Location         |
| -----: | ----: | -------------: | ------: | -------- | ---------------- |
| +40.0% |    +4 | 100.0% → 93.3% | 10 → 14 | `next`   | `FilterIterator` |
|    new |    +1 |    0.0% → 6.7% |   0 → 1 | `rewind` | `FilterIterator` |

##### `next` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

|  Change | Delta |      % | Samples | Caller | Location         |
| ------: | ----: | -----: | ------: | ------ | ---------------- |
| +166.7% |    +5 | 100.0% |   3 → 8 | `next` | `FilterIterator` |

##### `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`)

| Change | Delta |      % | Samples | Caller      | Location                                       |
| -----: | ----: | -----: | ------: | ----------- | ---------------------------------------------- |
| +21.7% |    +5 | 100.0% | 23 → 28 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `skipString` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change | Delta |      % | Samples | Caller  | Location                                    |
| -----: | ----: | -----: | ------: | ------- | ------------------------------------------- |
| +12.2% |    +5 | 100.0% | 41 → 46 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `accept` (`Symfony\Component\Finder\Iterator\PathFilterIterator`)

|  Change | Delta |      % | Samples | Caller | Location         |
| ------: | ----: | -----: | ------: | ------ | ---------------- |
| +200.0% |    +4 | 100.0% |   2 → 6 | `next` | `FilterIterator` |

##### `normalizePath` (`Composer\Util\Filesystem`)

|  Change | Delta |             % | Samples | Caller                 | Location                              |
| ------: | ----: | ------------: | ------: | ---------------------- | ------------------------------------- |
|  +27.3% |    +6 | 47.8% → 56.0% | 22 → 28 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator` |
|   -4.3% |    -1 | 50.0% → 44.0% | 23 → 22 | `findShortestPath`     | `Composer\Util\Filesystem`            |
| removed |    -1 |   2.2% → 0.0% |   1 → 0 | `findShortestPathCode` | `Composer\Util\Filesystem`            |

##### `peek` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|  Change | Delta |              % | Samples | Caller       | Location                                    |
| ------: | ----: | -------------: | ------: | ------------ | ------------------------------------------- |
| +150.0% |    +3 | 100.0% → 83.3% |   2 → 5 | `skipString` | `Composer\ClassMapGenerator\PhpFileCleaner` |
|     new |    +1 |   0.0% → 16.7% |   0 → 1 | `skipToPhp`  | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `php_strip_whitespace` (`<unknown>`)

| Change | Delta |      % |   Samples | Caller        | Location                                   |
| -----: | ----: | -----: | --------: | ------------- | ------------------------------------------ |
|  +4.2% |    +5 | 100.0% | 120 → 125 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `proc_open` (`<unknown>`)

| Change | Delta |      % | Samples | Caller  | Location                            |
| -----: | ----: | -----: | ------: | ------- | ----------------------------------- |
| +42.9% |    +3 | 100.0% |  7 → 10 | `start` | `Symfony\Component\Process\Process` |

##### `getChildren` (`RecursiveDirectoryIterator`)

| Change | Delta |      % | Samples | Caller        | Location                                                       |
| -----: | ----: | -----: | ------: | ------------- | -------------------------------------------------------------- |
| +33.3% |    +2 | 100.0% |   6 → 8 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `rewind` (`FilterIterator`)

| Change | Delta |            % | Samples | Caller      | Location                                       |
| -----: | ----: | -----------: | ------: | ----------- | ---------------------------------------------- |
|    new |    +2 | 0.0% → 33.3% |   0 → 2 | `rewind`    | `FilterIterator`                               |
|    new |    +2 | 0.0% → 33.3% |   0 → 2 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `__construct` (`FilterIterator`)

| Change | Delta |             % | Samples | Caller        | Location                                                           |
| -----: | ----: | ------------: | ------: | ------------- | ------------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `__construct` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

##### `__construct` (`RecursiveDirectoryIterator`)

| Change | Delta |      % | Samples | Caller        | Location                                                       |
| -----: | ----: | -----: | ------: | ------------- | -------------------------------------------------------------- |
| +16.7% |    +1 | 100.0% |   6 → 7 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `__construct` (`SplFileInfo`)

|  Change | Delta |      % | Samples | Caller        | Location                               |
| ------: | ----: | -----: | ------: | ------------- | -------------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |

##### `current` (`IteratorIterator`)

| Change | Delta |             % | Samples | Caller   | Location                                               |
| -----: | ----: | ------------: | ------: | -------- | ------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `accept` | `Symfony\Component\Finder\Iterator\PathFilterIterator` |

##### `is_readable` (`<unknown>`)

| Change | Delta |             % | Samples | Caller       | Location                   |
| -----: | ----: | ------------: | ------: | ------------ | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `isReadable` | `Composer\Util\Filesystem` |

##### `is_scalar` (`<unknown>`)

| Change | Delta |             % | Samples | Caller            | Location             |
| -----: | ----: | ------------: | ------: | ----------------- | -------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `replaceCallback` | `Composer\Pcre\Preg` |

##### `preg_replace` (`<unknown>`)

| Change | Delta |             % | Samples | Caller           | Location                     |
| -----: | ----: | ------------: | ------: | ---------------- | ---------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `validateCaFile` | `Composer\CaBundle\CaBundle` |

##### `preg_replace_callback` (`<unknown>`)

| Change | Delta |             % | Samples | Caller            | Location             |
| -----: | ----: | ------------: | ------: | ----------------- | -------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `replaceCallback` | `Composer\Pcre\Preg` |

##### `property_exists` (`<unknown>`)

| Change | Delta |             % | Samples | Caller       | Location                   |
| -----: | ----: | ------------: | ------: | ------------ | -------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `expandRefs` | `JsonSchema\SchemaStorage` |

##### `random_bytes` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                            | Location                           |
| -----: | ----: | ------------: | ------: | ------------------------------------------------- | ---------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Console\Application::doRun()}` | `Composer\Console\Application:349` |

##### `sprintf` (`<unknown>`)

| Change | Delta |             % | Samples | Caller          | Location                              |
| -----: | ----: | ------------: | ------: | --------------- | ------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `strtr` (`<unknown>`)

| Change | Delta |            % | Samples | Caller          | Location                   |
| -----: | ----: | -----------: | ------: | --------------- | -------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `normalizePath` | `Composer\Util\Filesystem` |

##### `load::Command/Command.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/ConfigCommand.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/DumpAutoloadCommand.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/RunScriptCommand.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/ShowCommand.php` (`<unknown>`)

|  Change | Delta |      % | Samples | Caller                                                                | Location                            |
| ------: | ----: | -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| +100.0% |    +1 | 100.0% |   1 → 2 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Composer/Cache.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/TypeConstraint.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Downloader/SvnDownloader.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Http/CurlDownloader.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::IO/ConsoleIO.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Installer/InstallationManager.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Package/Locker.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Package/PackageInterface.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Repository/RepositoryInterface.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Util/Filesystem.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Util/PackageSorter.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Util/ProcessExecutor.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Version/VersionParser.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::console/Color.php` (`<unknown>`)

| Change | Delta |             % | Samples | Caller                                                                | Location                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `matchAll` (`Composer\Pcre\Preg`)

| Change | Delta |             % | Samples | Caller                 | Location                                   |
| -----: | ----: | ------------: | ------: | ---------------------- | ------------------------------------------ |
| -54.5% |   -12 | 30.1% → 19.2% | 22 → 10 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser` |
| -17.6% |    -9 | 69.9% → 80.8% | 51 → 42 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                       |

##### `preg_match_all` (`<unknown>`)

| Change | Delta |      % | Samples | Caller     | Location             |
| -----: | ----: | -----: | ------: | ---------- | -------------------- |
| -31.8% |   -21 | 100.0% | 66 → 45 | `matchAll` | `Composer\Pcre\Preg` |

##### `matchAllStrictGroups` (`Composer\Pcre\Preg`)

| Change | Delta |      % | Samples | Caller        | Location                                   |
| -----: | ----: | -----: | ------: | ------------- | ------------------------------------------ |
| -18.5% |   -10 | 100.0% | 54 → 44 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

| Change | Delta |      % |       Samples | Caller      | Location                                       |
| -----: | ----: | -----: | ------------: | ----------- | ---------------------------------------------- |
|  -0.3% |    -5 | 100.0% | 1,498 → 1,493 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change | Delta |              % |   Samples | Caller        | Location                                    |
| -----: | ----: | -------------: | --------: | ------------- | ------------------------------------------- |
|  -0.6% |    -6 | 100.0% → 99.9% | 975 → 969 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|    new |    +1 |    0.0% → 0.1% |     0 → 1 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `preg_match` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller         | Location                                                       |
| ------: | ----: | ------------: | ------: | -------------- | -------------------------------------------------------------- |
|   -8.1% |    -5 | 96.9% → 96.6% | 62 → 57 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
| +100.0% |    +1 |   1.6% → 3.4% |   1 → 2 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
| removed |    -1 |   1.6% → 0.0% |   1 → 0 | `validateName` | `Symfony\Component\Console\Command\Command`                    |

##### `checkOffsetCapture` (`Composer\Pcre\Preg`)

|  Change | Delta |              % | Samples | Caller     | Location             |
| ------: | ----: | -------------: | ------: | ---------- | -------------------- |
|  -10.0% |    -3 | 96.8% → 100.0% | 30 → 27 | `match`    | `Composer\Pcre\Preg` |
| removed |    -1 |    3.2% → 0.0% |   1 → 0 | `matchAll` | `Composer\Pcre\Preg` |

##### `findShortestPath` (`Composer\Util\Filesystem`)

| Change | Delta |      % | Samples | Caller        | Location                              |
| -----: | ----: | -----: | ------: | ------------- | ------------------------------------- |
|  -6.2% |    -4 | 100.0% | 65 → 61 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

##### `loadClass` (`Composer\Autoload\ClassLoader`)

| Change | Delta |             % | Samples | Caller                                                                | Location                                 |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ---------------------------------------- |
| -60.0% |    -6 | 28.6% → 12.9% |  10 → 4 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575`      |
| -28.6% |    -2 | 20.0% → 16.1% |   7 → 5 | `getDefaultCommands`                                                  | `Composer\Console\Application`           |
|    new |    +1 |   0.0% → 3.2% |   0 → 1 | `__construct`                                                         | `Composer\Console\Application`           |
|    new |    +1 |   0.0% → 3.2% |   0 → 1 | `__construct`                                                         | `Composer\Json\JsonFile`                 |
|    new |    +1 |   0.0% → 3.2% |   0 → 1 | `__construct`                                                         | `Composer\Repository\ComposerRepository` |

##### `check` (`JsonSchema\Constraints\ObjectConstraint`)

| Change | Delta |      % | Samples | Caller        | Location                            |
| -----: | ----: | -----: | ------: | ------------- | ----------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `checkObject` | `JsonSchema\Constraints\Constraint` |

##### `checkObject` (`JsonSchema\Constraints\Constraint`)

| Change | Delta |      % | Samples | Caller          | Location                                     |
| -----: | ----: | -----: | ------: | --------------- | -------------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `validateTypes` | `JsonSchema\Constraints\UndefinedConstraint` |

##### `contains` (`Composer\ClassMapGenerator\FileList`)

|  Change | Delta |             % | Samples | Caller      | Location                                       |
| ------: | ----: | ------------: | ------: | ----------- | ---------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `dirname` (`<unknown>`)

| Change | Delta |      % | Samples | Caller             | Location                   |
| -----: | ----: | -----: | ------: | ------------------ | -------------------------- |
| -60.0% |    -3 | 100.0% |   5 → 2 | `findShortestPath` | `Composer\Util\Filesystem` |

##### `findFile` (`Composer\Autoload\ClassLoader`)

|  Change | Delta |             % | Samples | Caller      | Location                        |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `loadClass` | `Composer\Autoload\ClassLoader` |

##### `findFileWithExtension` (`Composer\Autoload\ClassLoader`)

|  Change | Delta |             % | Samples | Caller     | Location                        |
| ------: | ----: | ------------: | ------: | ---------- | ------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `findFile` | `Composer\Autoload\ClassLoader` |

##### `strpos` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location                                       |
| ------: | ----: | ------------: | ------: | ------------------ | ---------------------------------------------- |
| removed |    -2 |  22.2% → 0.0% |   2 → 0 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| removed |    -1 |  11.1% → 0.0% |   1 → 0 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator`          |
| +100.0% |    +1 | 11.1% → 33.3% |   1 → 2 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  -33.3% |    -1 |         33.3% |   3 → 2 | `normalizePath`    | `Composer\Util\Filesystem`                     |

##### `validateJsonSchema` (`Composer\Json\JsonFile`)

| Change | Delta |      % | Samples | Caller           | Location                 |
| -----: | ----: | -----: | ------: | ---------------- | ------------------------ |
| -25.0% |    -3 | 100.0% |  12 → 9 | `validateSchema` | `Composer\Json\JsonFile` |

##### `validateProperties` (`JsonSchema\Constraints\ObjectConstraint`)

| Change | Delta |      % | Samples | Caller  | Location                                  |
| -----: | ----: | -----: | ------: | ------- | ----------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `check` | `JsonSchema\Constraints\ObjectConstraint` |

##### `validateSchema` (`Composer\Json\JsonFile`)

| Change | Delta |      % | Samples | Caller           | Location           |
| -----: | ----: | -----: | ------: | ---------------- | ------------------ |
| -25.0% |    -3 | 100.0% |  12 → 9 | `createComposer` | `Composer\Factory` |

##### `validateTypes` (`JsonSchema\Constraints\UndefinedConstraint`)

| Change | Delta |      % | Samples | Caller  | Location                                     |
| -----: | ----: | -----: | ------: | ------- | -------------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `check` | `JsonSchema\Constraints\UndefinedConstraint` |

##### `check` (`JsonSchema\Constraints\SchemaConstraint`)

| Change | Delta |      % | Samples | Caller     | Location               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------- |
| -18.2% |    -2 | 100.0% |  11 → 9 | `validate` | `JsonSchema\Validator` |

##### `check` (`JsonSchema\Validator`)

| Change | Delta |      % | Samples | Caller               | Location                 |
| -----: | ----: | -----: | ------: | -------------------- | ------------------------ |
| -18.2% |    -2 | 100.0% |  11 → 9 | `validateJsonSchema` | `Composer\Json\JsonFile` |

##### `checkUndefined` (`JsonSchema\Constraints\Constraint`)

| Change | Delta |             % | Samples | Caller               | Location                                  |
| -----: | ----: | ------------: | ------: | -------------------- | ----------------------------------------- |
| -18.2% |    -2 |        100.0% |  11 → 9 | `check`              | `JsonSchema\Constraints\SchemaConstraint` |
| -50.0% |    -1 | 18.2% → 11.1% |   2 → 1 | `validateProperties` | `JsonSchema\Constraints\ObjectConstraint` |

##### `configure` (`Composer\Command\DumpAutoloadCommand`)

|  Change | Delta |             % | Samples | Caller        | Location                                    |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `__construct` | `Symfony\Component\Console\Command\Command` |

##### `file_exists` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                  | Location                        |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |

##### `implode` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller          | Location                   |
| ------: | ----: | ------------: | ------: | --------------- | -------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `normalizePath` | `Composer\Util\Filesystem` |

##### `key` (`FilesystemIterator`)

|  Change | Delta |            % | Samples | Caller   | Location         |
| ------: | ----: | -----------: | ------: | -------- | ---------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `next`   | `FilterIterator` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `rewind` | `FilterIterator` |

##### `pathinfo` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller      | Location                                       |
| ------: | ----: | ------------: | ------: | ----------- | ---------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `realpath` (`<unknown>`)

| Change | Delta |      % | Samples | Caller      | Location                                       |
| -----: | ----: | -----: | ------: | ----------- | ---------------------------------------------- |
| -40.0% |    -2 | 100.0% |   5 → 3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `stream_select` (`<unknown>`)

| Change | Delta |      % | Samples | Caller         | Location                                    |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------- |
| -33.3% |    -2 | 100.0% |   6 → 4 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

##### `array_intersect_key` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller          | Location                            |
| ------: | ----: | ------------: | ------: | --------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getDefaultEnv` | `Symfony\Component\Process\Process` |

##### `array_keys` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller      | Location                       |
| ------: | ----: | ------------: | ------: | ----------- | ------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `configure` | `Composer\Command\InitCommand` |

##### `assert` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller        | Location                                   |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `fclose` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller         | Location                                    |
| ------: | ----: | ------------: | ------: | -------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

##### `file_put_contents` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                            | Location                           |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- | ---------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Console\Application::doRun()}` | `Composer\Console\Application:353` |

##### `getFilename` (`DirectoryIterator`)

|  Change | Delta |             % | Samples | Caller    | Location                                                       |
| ------: | ----: | ------------: | ------: | --------- | -------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `openssl_x509_parse` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller           | Location                     |
| ------: | ----: | ------------: | ------: | ---------------- | ---------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `validateCaFile` | `Composer\CaBundle\CaBundle` |

##### `str_replace` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller        | Location                                   |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `substr_count` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller             | Location                   |
| ------: | ----: | ------------: | ------: | ------------------ | -------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `findShortestPath` | `Composer\Util\Filesystem` |

##### `var_export` (`<unknown>`)

|  Change | Delta |              % | Samples | Caller          | Location                              |
| ------: | ----: | -------------: | ------: | --------------- | ------------------------------------- |
| removed |    -2 |   66.7% → 0.0% |   2 → 0 | `dump`          | `Composer\Autoload\AutoloadGenerator` |
| +100.0% |    +1 | 33.3% → 100.0% |   1 → 2 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `load::composer/autoload_classmap.php` (`<unknown>`)

| Change | Delta |      % | Samples | Caller          | Location                              |
| -----: | ----: | -----: | ------: | --------------- | ------------------------------------- |
| -66.7% |    -2 | 100.0% |   3 → 1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `load::Command/BaseCommand.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/CheckPlatformReqsCommand.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/CreateProjectCommand.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/LicensesCommand.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/PackageDiscoveryTrait.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/ValidateCommand.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Composer/Factory.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Config/JsonConfigSource.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/BaseConstraint.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/FormatConstraint.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/UndefinedConstraint.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Downloader/FileDownloader.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Downloader/GitDownloader.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Formatter/OutputFormatterStyleStack.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Helper/Helper.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Installer/BinaryPresenceInterface.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Loader/ArrayLoader.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Package/CompletePackage.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Plugin/PluginManager.php` (`<unknown>`)

|  Change | Delta |             % | Samples | Caller                                                                | Location                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `next` (`FilterIterator`)

|  Change | Delta |             % | Samples | Callee   | Location                                                           |
| ------: | ----: | ------------: | ------: | -------- | ------------------------------------------------------------------ |
|  +19.4% |   +12 | 91.2% → 86.0% | 62 → 74 | `next`   | `FilterIterator`                                                   |
| +166.7% |    +5 |   4.4% → 9.3% |   3 → 8 | `next`   | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  +40.0% |    +4 | 14.7% → 16.3% | 10 → 14 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`         |
| +200.0% |    +4 |   2.9% → 7.0% |   2 → 6 | `accept` | `Symfony\Component\Finder\Iterator\PathFilterIterator`             |
| +300.0% |    +3 |   1.5% → 4.7% |   1 → 4 | `accept` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |

##### `doRun` (`Composer\Console\Application`)

|  Change | Delta |           % |       Samples | Callee     | Location                                |
| ------: | ----: | ----------: | ------------: | ---------- | --------------------------------------- |
|   +0.8% |   +15 |       98.8% | 1,776 → 1,791 | `doRun`    | `Symfony\Component\Console\Application` |
|  +11.8% |    +2 | 0.9% → 1.0% |       17 → 19 | `find`     | `Symfony\Component\Console\Application` |
| removed |    -1 | 0.1% → 0.0% |         1 → 0 | `register` | `Composer\Util\ErrorHandler`            |

##### `main()` (`<unknown>`)

| Change | Delta |     % |       Samples | Callee | Location                       |
| -----: | ----: | ----: | ------------: | ------ | ------------------------------ |
|  +0.9% |   +16 | 99.8% | 1,799 → 1,815 | `run`  | `Composer\Console\Application` |

##### `run` (`Composer\Console\Application`)

| Change | Delta |      % |       Samples | Callee | Location                                |
| -----: | ----: | -----: | ------------: | ------ | --------------------------------------- |
|  +0.9% |   +16 | 100.0% | 1,799 → 1,815 | `run`  | `Symfony\Component\Console\Application` |

##### `run` (`Symfony\Component\Console\Application`)

| Change | Delta |     % |       Samples | Callee  | Location                       |
| -----: | ----: | ----: | ------------: | ------- | ------------------------------ |
|  +0.9% |   +16 | 99.9% | 1,797 → 1,813 | `doRun` | `Composer\Console\Application` |

##### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|  Change | Delta |             % |   Samples | Callee        | Location                                    |
| ------: | ----: | ------------: | --------: | ------------- | ------------------------------------------- |
| +142.9% |   +10 |   0.5% → 1.3% |    7 → 17 | `substr`      | `<unknown>`                                 |
|   -0.6% |    -6 | 75.8% → 74.4% | 975 → 969 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
| +600.0% |    +6 |   0.1% → 0.5% |     1 → 7 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  +12.2% |    +5 |   3.2% → 3.5% |   41 → 46 | `skipString`  | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  -40.0% |    -2 |   0.4% → 0.2% |     5 → 3 | `isMatch`     | `Composer\Pcre\Preg`                        |

##### `doRun` (`Symfony\Component\Console\Application`)

|  Change | Delta |           % |       Samples | Callee          | Location                                |
| ------: | ----: | ----------: | ------------: | --------------- | --------------------------------------- |
|   +0.8% |   +15 |       99.9% | 1,775 → 1,790 | `doRunCommand`  | `Symfony\Component\Console\Application` |
|     new |    +1 | 0.0% → 0.1% |         0 → 1 | `find`          | `Symfony\Component\Console\Application` |
| removed |    -1 | 0.1% → 0.0% |         1 → 0 | `getDefinition` | `Symfony\Component\Console\Application` |

##### `doRunCommand` (`Symfony\Component\Console\Application`)

| Change | Delta |      % |       Samples | Callee | Location                                    |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------------- |
|  +0.8% |   +15 | 100.0% | 1,775 → 1,790 | `run`  | `Symfony\Component\Console\Command\Command` |

##### `run` (`Symfony\Component\Console\Command\Command`)

| Change | Delta |             % |       Samples | Callee       | Location                               |
| -----: | ----: | ------------: | ------------: | ------------ | -------------------------------------- |
|  +0.8% |   +13 | 97.2% → 97.1% | 1,725 → 1,738 | `execute`    | `Composer\Command\DumpAutoloadCommand` |
|  +4.1% |    +2 |          2.8% |       49 → 51 | `initialize` | `Composer\Command\BaseCommand`         |

##### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|  Change | Delta |             % |       Samples | Callee          | Location                                       |
| ------: | ----: | ------------: | ------------: | --------------- | ---------------------------------------------- |
|  +26.5% |   +18 |   4.2% → 5.3% |       68 → 86 | `next`          | `FilterIterator`                               |
|   -0.3% |    -5 | 92.8% → 91.7% | 1,498 → 1,493 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  +21.7% |    +5 |   1.4% → 1.7% |       23 → 28 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| removed |    -3 |   0.2% → 0.0% |         3 → 0 | `contains`      | `Composer\ClassMapGenerator\FileList`          |
| removed |    -2 |   0.1% → 0.0% |         2 → 0 | `hasClass`      | `Composer\ClassMapGenerator\ClassMap`          |

##### `dump` (`Composer\Autoload\AutoloadGenerator`)

|  Change | Delta |             % |       Samples | Callee                      | Location                                       |
| ------: | ----: | ------------: | ------------: | --------------------------- | ---------------------------------------------- |
|   +0.9% |   +15 | 93.6% → 93.7% | 1,614 → 1,629 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|     new |    +2 |   0.0% → 0.1% |         0 → 2 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
| removed |    -2 |   0.1% → 0.0% |         2 → 0 | `var_export`                | `<unknown>`                                    |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `avoidDuplicateScans`       | `Composer\ClassMapGenerator\ClassMapGenerator` |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `get`                       | `Composer\Config`                              |

##### `execute` (`Composer\Command\DumpAutoloadCommand`)

| Change | Delta |      % |       Samples | Callee | Location                              |
| -----: | ----: | -----: | ------------: | ------ | ------------------------------------- |
|  +0.8% |   +13 | 100.0% | 1,725 → 1,738 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

| Change | Delta |             % |   Samples | Callee              | Location             |
| -----: | ----: | ------------: | --------: | ------------------- | -------------------- |
|  +0.3% |    +2 | 84.9% → 83.8% | 734 → 736 | `matchStrictGroups` | `Composer\Pcre\Preg` |

##### `skipHeredoc` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|  Change | Delta |              % | Samples | Callee          | Location                                    |
| ------: | ----: | -------------: | ------: | --------------- | ------------------------------------------- |
| +300.0% |    +3 | 100.0% → 57.1% |   1 → 4 | `skipToNewline` | `Composer\ClassMapGenerator\PhpFileCleaner` |
|     new |    +1 |   0.0% → 14.3% |   0 → 1 | `match`         | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `accept` (`Symfony\Component\Finder\Iterator\FileTypeFilterIterator`)

| Change | Delta |             % | Samples | Callee  | Location      |
| -----: | ----: | ------------: | ------: | ------- | ------------- |
| +85.7% |    +6 | 70.0% → 86.7% |  7 → 13 | `isDir` | `SplFileInfo` |

##### `next` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

| Change | Delta |            % | Samples | Callee | Location            |
| -----: | ----: | -----------: | ------: | ------ | ------------------- |
|    new |    +6 | 0.0% → 75.0% |   0 → 6 | `next` | `DirectoryIterator` |

##### `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|  Change | Delta |             % | Samples | Callee                | Location             |
| ------: | ----: | ------------: | ------: | --------------------- | -------------------- |
|     new |    +2 |   0.0% → 7.1% |   0 → 2 | `explode`             | `<unknown>`          |
|  +22.2% |    +2 | 39.1% → 39.3% |  9 → 11 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |
|  +50.0% |    +1 |  8.7% → 10.7% |   2 → 3 | `replaceCallback`     | `Composer\Pcre\Preg` |
| +100.0% |    +1 |   4.3% → 7.1% |   1 → 2 | `strpos`              | `<unknown>`          |

##### `skipString` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|  Change | Delta |            % | Samples | Callee | Location                                    |
| ------: | ----: | -----------: | ------: | ------ | ------------------------------------------- |
| +150.0% |    +3 | 4.9% → 10.9% |   2 → 5 | `peek` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `accept` (`Symfony\Component\Finder\Iterator\PathFilterIterator`)

|  Change | Delta |            % | Samples | Callee       | Location                                                       |
| ------: | ----: | -----------: | ------: | ------------ | -------------------------------------------------------------- |
| +200.0% |    +2 |        50.0% |   1 → 3 | `isAccepted` | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `current`    | `IteratorIterator`                                             |

##### `normalizePath` (`Composer\Util\Filesystem`)

|  Change | Delta |             % | Samples | Callee                | Location             |
| ------: | ----: | ------------: | ------: | --------------------- | -------------------- |
|  +43.8% |    +7 | 34.8% → 46.0% | 16 → 23 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |
|  -66.7% |    -2 |   6.5% → 2.0% |   3 → 1 | `explode`             | `<unknown>`          |
| removed |    -2 |   4.3% → 0.0% |   2 → 0 | `implode`             | `<unknown>`          |
|  -33.3% |    -1 |   6.5% → 4.0% |   3 → 2 | `strpos`              | `<unknown>`          |
|     new |    +1 |   0.0% → 2.0% |   0 → 1 | `strtr`               | `<unknown>`          |

##### `getChildren` (`RecursiveDirectoryIterator`)

| Change | Delta |              % | Samples | Callee        | Location                                                       |
| -----: | ----: | -------------: | ------: | ------------- | -------------------------------------------------------------- |
| +16.7% |    +1 | 100.0% → 87.5% |   6 → 7 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `rewind` (`FilterIterator`)

|  Change | Delta |            % | Samples | Callee    | Location                                                           |
| ------: | ----: | -----------: | ------: | --------- | ------------------------------------------------------------------ |
|     new |    +2 | 0.0% → 33.3% |   0 → 2 | `rewind`  | `FilterIterator`                                                   |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `accept`  | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `accept`  | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`         |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `key`     | `FilesystemIterator`                                               |

##### `matchAll` (`Composer\Pcre\Preg`)

|  Change | Delta |             % | Samples | Callee               | Location             |
| ------: | ----: | ------------: | ------: | -------------------- | -------------------- |
|  -31.8% |   -21 | 90.4% → 86.5% | 66 → 45 | `preg_match_all`     | `<unknown>`          |
| removed |    -1 |   1.4% → 0.0% |   1 → 0 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

##### `matchAllStrictGroups` (`Composer\Pcre\Preg`)

| Change | Delta |             % | Samples | Callee     | Location             |
| -----: | ----: | ------------: | ------: | ---------- | -------------------- |
| -17.6% |    -9 | 94.4% → 95.5% | 51 → 42 | `matchAll` | `Composer\Pcre\Preg` |

##### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|  Change | Delta |             % |       Samples | Callee                 | Location                                    |
| ------: | ----: | ------------: | ------------: | ---------------------- | ------------------------------------------- |
|   +1.2% |   +15 | 85.9% → 87.2% | 1,287 → 1,302 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  -54.5% |   -12 |   1.5% → 0.7% |       22 → 10 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  -18.5% |   -10 |   3.6% → 2.9% |       54 → 44 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|   +4.2% |    +5 |   8.0% → 8.4% |     120 → 125 | `php_strip_whitespace` | `<unknown>`                                 |
| removed |    -1 |   0.1% → 0.0% |         1 → 0 | `assert`               | `<unknown>`                                 |

##### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

| Change | Delta |             % |   Samples | Callee                | Location             |
| -----: | ----: | ------------: | --------: | --------------------- | -------------------- |
|  +0.5% |    +4 | 86.2% → 87.0% | 840 → 844 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

##### `findShortestPath` (`Composer\Util\Filesystem`)

|  Change | Delta |             % | Samples | Callee           | Location                   |
| ------: | ----: | ------------: | ------: | ---------------- | -------------------------- |
|  -60.0% |    -3 |   7.7% → 3.3% |   5 → 2 | `dirname`        | `<unknown>`                |
|  +15.4% |    +2 | 20.0% → 24.6% | 13 → 15 | `isMatch`        | `Composer\Pcre\Preg`       |
| removed |    -2 |   3.1% → 0.0% |   2 → 0 | `strpos`         | `<unknown>`                |
|     new |    +1 |   0.0% → 1.6% |   0 → 1 | `isAbsolutePath` | `Composer\Util\Filesystem` |
|   -4.3% |    -1 | 35.4% → 36.1% | 23 → 22 | `normalizePath`  | `Composer\Util\Filesystem` |

##### `loadClass` (`Composer\Autoload\ClassLoader`)

|  Change | Delta |              % | Samples | Callee                                                                | Location                            |
| ------: | ----: | -------------: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| removed |    -3 |    8.6% → 0.0% |   3 → 0 | `findFile`                                                            | `Composer\Autoload\ClassLoader`     |
|   -3.1% |    -1 | 91.4% → 100.0% | 32 → 31 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `check` (`JsonSchema\Constraints\ObjectConstraint`)

| Change | Delta |      % | Samples | Callee               | Location                                  |
| -----: | ----: | -----: | ------: | -------------------- | ----------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `validateProperties` | `JsonSchema\Constraints\ObjectConstraint` |

##### `checkObject` (`JsonSchema\Constraints\Constraint`)

| Change | Delta |      % | Samples | Callee  | Location                                  |
| -----: | ----: | -----: | ------: | ------- | ----------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `check` | `JsonSchema\Constraints\ObjectConstraint` |

##### `findFile` (`Composer\Autoload\ClassLoader`)

|  Change | Delta |             % | Samples | Callee                  | Location                        |
| ------: | ----: | ------------: | ------: | ----------------------- | ------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |

##### `findFileWithExtension` (`Composer\Autoload\ClassLoader`)

|  Change | Delta |            % | Samples | Callee        | Location    |
| ------: | ----: | -----------: | ------: | ------------- | ----------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `file_exists` | `<unknown>` |

##### `validateJsonSchema` (`Composer\Json\JsonFile`)

|  Change | Delta |              % | Samples | Callee      | Location                        |
| ------: | ----: | -------------: | ------: | ----------- | ------------------------------- |
|  -18.2% |    -2 | 91.7% → 100.0% |  11 → 9 | `check`     | `JsonSchema\Validator`          |
| removed |    -1 |    8.3% → 0.0% |   1 → 0 | `loadClass` | `Composer\Autoload\ClassLoader` |

##### `validateProperties` (`JsonSchema\Constraints\ObjectConstraint`)

| Change | Delta |              % | Samples | Callee           | Location                            |
| -----: | ----: | -------------: | ------: | ---------------- | ----------------------------------- |
| -50.0% |    -1 | 50.0% → 100.0% |   2 → 1 | `checkUndefined` | `JsonSchema\Constraints\Constraint` |

##### `validateSchema` (`Composer\Json\JsonFile`)

| Change | Delta |      % | Samples | Callee               | Location                 |
| -----: | ----: | -----: | ------: | -------------------- | ------------------------ |
| -25.0% |    -3 | 100.0% |  12 → 9 | `validateJsonSchema` | `Composer\Json\JsonFile` |

##### `validateTypes` (`JsonSchema\Constraints\UndefinedConstraint`)

|  Change | Delta |            % | Samples | Callee        | Location                            |
| ------: | ----: | -----------: | ------: | ------------- | ----------------------------------- |
|  -75.0% |    -3 |       100.0% |   4 → 1 | `checkObject` | `JsonSchema\Constraints\Constraint` |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `checkString` | `JsonSchema\Constraints\Constraint` |

##### `check` (`JsonSchema\Constraints\SchemaConstraint`)

| Change | Delta |      % | Samples | Callee           | Location                            |
| -----: | ----: | -----: | ------: | ---------------- | ----------------------------------- |
| -18.2% |    -2 | 100.0% |  11 → 9 | `checkUndefined` | `JsonSchema\Constraints\Constraint` |

##### `check` (`JsonSchema\Validator`)

| Change | Delta |      % | Samples | Callee     | Location               |
| -----: | ----: | -----: | ------: | ---------- | ---------------------- |
| -18.2% |    -2 | 100.0% |  11 → 9 | `validate` | `JsonSchema\Validator` |

##### `checkUndefined` (`JsonSchema\Constraints\Constraint`)

| Change | Delta |             % | Samples | Callee             | Location                                     |
| -----: | ----: | ------------: | ------: | ------------------ | -------------------------------------------- |
| -25.0% |    -1 | 36.4% → 33.3% |   4 → 3 | `check`            | `JsonSchema\Constraints\UndefinedConstraint` |
| -16.7% |    -1 | 54.5% → 55.6% |   6 → 5 | `resolveRefSchema` | `JsonSchema\SchemaStorage`                   |

##### `configure` (`Composer\Command\DumpAutoloadCommand`)

|  Change | Delta |            % | Samples | Callee          | Location                                      |
| ------: | ----: | -----------: | ------: | --------------- | --------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `__construct`   | `Symfony\Component\Console\Input\InputOption` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `setDefinition` | `Symfony\Component\Console\Command\Command`   |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `doRun` (`Composer\Console\Application`) ← `run` (`Symfony\Component\Console\Application`) ← `run` (`Composer\Console\Application`) ← `main()`

|  Change | Delta |             % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------: | ----: | ------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   +8.7% |   +11 |   7.0% → 7.6% | 127 → 138 | `isMatchStrictGroups` (`Composer\Pcre\Preg`) ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                               |
| +142.9% |   +10 |   0.4% → 0.9% |    7 → 17 | `substr` ← `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                             |
|     new |    +6 |   0.0% → 0.3% |     0 → 6 | `next` (`DirectoryIterator`) ← `next` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`) ← `next` (`FilterIterator`) ← `next` ← `next` ← `next` ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                             |
|   +7.3% |    +6 |   4.5% → 4.8% |   82 → 88 | `pregMatch` (`Composer\Pcre\Preg`) ← `match` ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` |
|  +71.4% |    +5 |   0.4% → 0.7% |    7 → 12 | `isDir` (`SplFileInfo`) ← `accept` (`Symfony\Component\Finder\Iterator\FileTypeFilterIterator`) ← `next` (`FilterIterator`) ← `next` ← `next` ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                             |
|     new |    +5 |   0.0% → 0.3% |     0 → 5 | `match` (`Composer\Pcre\Preg`) ← `matchStrictGroups` ← `isMatchStrictGroups` ← `normalizePath` (`Composer\Util\Filesystem`) ← `findShortestPath` ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                         |
|   +1.9% |    +5 | 14.4% → 14.6% | 260 → 265 | `matchStrictGroups` (`Composer\Pcre\Preg`) ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                         |
| +500.0% |    +5 |   0.1% → 0.3% |     1 → 6 | `matchStrictGroups` (`Composer\Pcre\Preg`) ← `isMatchStrictGroups` ← `normalizePath` (`Composer\Util\Filesystem`) ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                        |
|   +4.2% |    +5 |   6.7% → 6.9% | 120 → 125 | `php_strip_whitespace` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                       |
|  +40.0% |    +4 |   0.6% → 0.8% |   10 → 14 | `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                             |
| +300.0% |    +3 |   0.1% → 0.2% |     1 → 4 | `accept` (`Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator`) ← `next` (`FilterIterator`) ← `next` ← `next` ← `next` ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                      |
|     new |    +3 |   0.0% → 0.2% |     0 → 3 | `match` (`Composer\Pcre\Preg`) ← `matchStrictGroups` ← `isMatchStrictGroups` ← `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `scanPaths` ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                            |
| +150.0% |    +3 |   0.1% → 0.3% |     2 → 5 | `matchStrictGroups` (`Composer\Pcre\Preg`) ← `isMatchStrictGroups` ← `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `scanPaths` ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                      |
|  +50.0% |    +3 |   0.3% → 0.5% |     6 → 9 | `next` (`FilterIterator`) ← `next` ← `next` ← `next` ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                      |
| +150.0% |    +3 |   0.1% → 0.3% |     2 → 5 | `peek` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `skipString` ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                |
| +300.0% |    +3 |   0.1% → 0.2% |     1 → 4 | `skipToNewline` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `skipHeredoc` ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                      |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `__construct` (`Symfony\Component\Console\Input\InputOption`) ← `__construct` (`Composer\Console\Input\InputOption`) ← `configure` (`Composer\Command\InstallCommand`) ← `__construct` (`Symfony\Component\Console\Command\Command`) ← `getDefaultCommands` (`Composer\Console\Application`) ← `init` (`Symfony\Component\Console\Application`) ← `find`                                                                                                                                                                  |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `addOption` (`Symfony\Component\Console\Input\InputDefinition`) ← `addOptions` ← `setOptions` ← `setDefinition` ← `setDefinition` (`Symfony\Component\Console\Command\Command`) ← `configure` (`Composer\Command\CreateProjectCommand`) ← `__construct` (`Symfony\Component\Console\Command\Command`) ← `getDefaultCommands` (`Composer\Console\Application`) ← `init` (`Symfony\Component\Console\Application`) ← `find`                                                                                                 |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `checkOffsetCapture` (`Composer\Pcre\Preg`) ← `match` ← `matchStrictGroups` ← `isMatchStrictGroups` ← `normalizePath` (`Composer\Util\Filesystem`) ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                       |
|     new |    +2 |   0.0% → 0.1% |     0 → 2 | `explode` ← `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `scanPaths` ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                               |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `doRun` (`Composer\Console\Application`) ← `run` (`Symfony\Component\Console\Application`) ← `run` (`Composer\Console\Application`) ← `main()`

|  Change | Delta |             % |   Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------: | ----: | ------------: | --------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -57.9% |   -11 |   1.1% → 0.4% |    19 → 8 | `preg_match_all` ← `matchAll` (`Composer\Pcre\Preg`) ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                                                        |
|  -21.3% |   -10 |   2.6% → 2.0% |   47 → 37 | `preg_match_all` ← `matchAll` (`Composer\Pcre\Preg`) ← `matchAllStrictGroups` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                               |
|   -6.7% |    -9 |   7.5% → 6.9% | 135 → 126 | `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                                             |
|  -24.1% |    -7 |   1.6% → 1.2% |   29 → 22 | `checkOffsetCapture` (`Composer\Pcre\Preg`) ← `match` ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                       |
|  -87.5% |    -7 |   0.4% → 0.1% |     8 → 1 | `matchStrictGroups` (`Composer\Pcre\Preg`) ← `isMatchStrictGroups` ← `normalizePath` (`Composer\Util\Filesystem`) ← `findShortestPath` ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                                                                                  |
|  -11.5% |    -7 |   3.4% → 3.0% |   61 → 54 | `preg_match` ← `pregMatch` (`Composer\Pcre\Preg`) ← `match` ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                 |
|   -2.0% |    -5 | 13.7% → 13.3% | 247 → 242 | `match` (`Composer\Pcre\Preg`) ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                              |
|  -38.5% |    -5 |   0.7% → 0.4% |    13 → 8 | `next` (`FilterIterator`) ← `next` ← `next` ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                                                                                                                              |
| removed |    -3 |   0.2% → 0.0% |     3 → 0 | `contains` (`Composer\ClassMapGenerator\FileList`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                                                                                                                       |
|  -60.0% |    -3 |   0.3% → 0.1% |     5 → 2 | `dirname` ← `findShortestPath` (`Composer\Util\Filesystem`) ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                                                                                                                                                             |
|  -42.9% |    -3 |   0.4% → 0.2% |     7 → 4 | `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| removed |    -2 |   0.1% → 0.0% |     2 → 0 | `__construct` (`Symfony\Component\Console\Input\InputOption`) ← `__construct` (`Composer\Console\Input\InputOption`) ← `configure` (`Composer\Command\UpdateCommand`) ← `__construct` (`Symfony\Component\Console\Command\Command`) ← `getDefaultCommands` (`Composer\Console\Application`) ← `init` (`Symfony\Component\Console\Application`) ← `find`                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -2 |   0.1% → 0.0% |     2 → 0 | `enforceNonNullMatches` (`Composer\Pcre\Preg`) ← `matchStrictGroups` ← `isMatchStrictGroups` ← `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `scanPaths` ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                                                           |
|  -66.7% |    -2 |   0.2% → 0.1% |     3 → 1 | `expandRefs` (`JsonSchema\SchemaStorage`) ← `expandRefs` ← `expandRefs` ← `expandRefs` ← `expandRefs` ← `addSchema` ← `getSchema` ← `resolveRef` ← `resolveRefSchema` ← `checkUndefined` (`JsonSchema\Constraints\Constraint`) ← `check` (`JsonSchema\Constraints\SchemaConstraint`) ← `validate` (`JsonSchema\Validator`) ← `check` ← `validateJsonSchema` (`Composer\Json\JsonFile`) ← `validateSchema` ← `createComposer` (`Composer\Factory`) ← `create` ← `getComposer` (`Composer\Console\Application`) ← `tryComposer` (`Composer\Command\BaseCommand`) ← `initialize` ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` |
|  -66.7% |    -2 |   0.2% → 0.1% |     3 → 1 | `explode` ← `normalizePath` (`Composer\Util\Filesystem`) ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |    -2 |   0.1% → 0.0% |     2 → 0 | `hasClass` (`Composer\ClassMapGenerator\ClassMap`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                                                                                                                       |
|  -66.7% |    -2 |   0.2% → 0.1% |     3 → 1 | `isMatch` (`Composer\Pcre\Preg`) ← `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                    |
|  -66.7% |    -2 |   0.2% → 0.1% |     3 → 1 | `load::composer/autoload_classmap.php` ← `getStaticFile` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -40.0% |    -2 |   0.3% → 0.2% |     5 → 3 | `match` (`Composer\Pcre\Preg`) ← `matchStrictGroups` ← `isMatchStrictGroups` ← `normalizePath` (`Composer\Util\Filesystem`) ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                                                                                             |
|  -20.0% |    -2 |   0.6% → 0.4% |    10 → 8 | `normalizePath` (`Composer\Util\Filesystem`) ← `findShortestPath` ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`) ← `dump` ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun`                                                                                                                                                                                                                                                                                                                                                                                       |
