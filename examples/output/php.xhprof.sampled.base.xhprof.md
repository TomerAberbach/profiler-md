# Sampling profile

Collected 1,803 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Ours             | 77.6% |   1,400 |
| Standard library | 20.4% |     367 |
| Compiler         |  2.0% |      36 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── … 1,797 samples (99.7%) doRun at Composer\Console\Application
    ├── … 1,775 samples (98.4%) run at Symfony\Component\Console\Command\Command
    │   ├── 1,725 samples (95.7%) execute at Composer\Command\DumpAutoloadCommand
    │   │   └── 1,725 samples (95.7%) dump at Composer\Autoload\AutoloadGenerator
    │   │       ├── 1,614 samples (89.5%, self 0.6%) scanPaths at Composer\ClassMapGenerator\ClassMapGenerator
    │   │       │   ├── 1,498 samples (83.1%, self 0.6%) findClasses at Composer\ClassMapGenerator\PhpFileParser
    │   │       │   │   ├── 1,287 samples (71.4%, self 14.2%) clean at Composer\ClassMapGenerator\PhpFileCleaner
    │   │       │   │   │   ├── 975 samples (54.1%, self 7.5%) match
    │   │       │   │   │   │   └── 840 samples (46.6%, self 7.0%) isMatchStrictGroups at Composer\Pcre\Preg
    │   │       │   │   │   │       └── 713 samples (39.5%, self 14.4%, self 15.0% globally) matchStrictGroups
    │   │       │   │   │   │           ├── 419 samples (23.2%, self 13.7%, self 14.4% globally) match
    │   │       │   │   │   │           │   ├── 143 samples (7.9%, self 4.5%) pregMatch
    │   │       │   │   │   │           │   │   └── 61 samples (3.4%) preg_match
    │   │       │   │   │   │           │   └── 29 samples (1.6%) checkOffsetCapture
    │   │       │   │   │   │           └── 34 samples (1.9%) enforceNonNullMatches
    │   │       │   │   │   ├── 41 samples (2.3%, self 2.2%) skipString
    │   │       │   │   │   └── 7 samples (0.4%) substr
    │   │       │   │   ├── 120 samples (6.7%) php_strip_whitespace
    │   │       │   │   ├── … 47 samples (2.6%, self 3.7% globally) preg_match_all
    │   │       │   │   └── 26 samples (1.4%) 4 more callees, led by (1.2%) matchAll at Composer\Pcre\Preg
    │   │       │   ├── 68 samples (3.8%, self 1.7%) next at FilterIterator
    │   │       │   │   ├── … 10 samples (0.6%) accept at Symfony\Component\Finder\Iterator\FileTypeFilterIterator
    │   │       │   │   │   └── 7 samples (0.4%) isDir at SplFileInfo
    │   │       │   │   ├── … 6 samples (0.3%) __construct at RecursiveDirectoryIterator
    │   │       │   │   └── 20 samples (1.1%) 8 more callees, led by (0.3%) current at Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator
    │   │       │   ├── 23 samples (1.3%, self 0.6%) normalizePath
    │   │       │   │   └── 9 samples (0.5%) isMatchStrictGroups at Composer\Pcre\Preg
    │   │       │   ├── 5 samples (0.3%) realpath
    │   │       │   └── 3 samples (0.2%) contains at Composer\ClassMapGenerator\FileList
    │   │       ├── 98 samples (5.4%) getPathCode
    │   │       │   ├── 65 samples (3.6%, self 1.1%) findShortestPath at Composer\Util\Filesystem
    │   │       │   │   ├── 23 samples (1.3%, self 0.6%) normalizePath
    │   │       │   │   │   └── 9 samples (0.5%) isMatchStrictGroups at Composer\Pcre\Preg
    │   │       │   │   ├── 5 samples (0.3%) dirname
    │   │       │   │   ├── 2 samples (0.1%) strpos
    │   │       │   │   └── 15 samples (0.8%) 3 more callees, led by (0.7%) isMatch at Composer\Pcre\Preg
    │   │       │   └── 26 samples (1.4%) 3 more callees, led by (1.2%) normalizePath at Composer\Util\Filesystem
    │   │       └── 2 samples (0.1%) var_export
    │   └── 50 samples (2.8%) 2 more callees, led by (2.7%) initialize at Composer\Command\BaseCommand
    └── 21 samples (1.2%) 4 more callees, led by (0.9%) find at Symfony\Component\Console\Application
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                | Location                                       |
| ----: | ------: | ----------------------- | ---------------------------------------------- |
| 15.0% |     271 | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
| 14.4% |     260 | `match`                 | `Composer\Pcre\Preg`                           |
| 14.2% |     256 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  7.5% |     135 | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  7.3% |     131 | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  6.7% |     120 | `php_strip_whitespace`  | `<unknown>`                                    |
|  4.9% |      89 | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  3.7% |      66 | `preg_match_all`        | `<unknown>`                                    |
|  3.5% |      64 | `preg_match`            | `<unknown>`                                    |
|  2.2% |      39 | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  2.0% |      36 | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  1.7% |      31 | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  1.7% |      30 | `next`                  | `FilterIterator`                               |
|  1.1% |      20 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  1.1% |      19 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  0.6% |      11 | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.6% |      10 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.6% |      10 | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.5% |       9 | `strpos`                | `<unknown>`                                    |
|  0.5% |       9 | `substr`                | `<unknown>`                                    |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                | Location                                                   |
| ----: | ------: | ----------------------- | ---------------------------------------------------------- |
| 15.0% |     271 | `matchStrictGroups`     | `Composer\Pcre\Preg`                                       |
| 14.4% |     260 | `match`                 | `Composer\Pcre\Preg`                                       |
| 14.2% |     256 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                |
|  7.5% |     135 | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                |
|  7.3% |     131 | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                                       |
|  4.9% |      89 | `pregMatch`             | `Composer\Pcre\Preg`                                       |
|  2.2% |      39 | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`                |
|  2.0% |      36 | `enforceNonNullMatches` | `Composer\Pcre\Preg`                                       |
|  1.7% |      31 | `checkOffsetCapture`    | `Composer\Pcre\Preg`                                       |
|  1.1% |      20 | `findShortestPath`      | `Composer\Util\Filesystem`                                 |
|  1.1% |      19 | `normalizePath`         | `Composer\Util\Filesystem`                                 |
|  0.6% |      11 | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                 |
|  0.6% |      10 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`             |
|  0.6% |      10 | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`             |
|  0.4% |       7 | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`                      |
|  0.3% |       5 | `expandRefs`            | `JsonSchema\SchemaStorage`                                 |
|  0.3% |       5 | `matchAll`              | `Composer\Pcre\Preg`                                       |
|  0.3% |       5 | `replaceCallback`       | `Composer\Pcre\Preg`                                       |
|  0.2% |       4 | `isMatch`               | `Composer\Pcre\Preg`                                       |
|  0.2% |       3 | `accept`                | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

##### Standard library

|    % | Samples | Function               | Location                     |
| ---: | ------: | ---------------------- | ---------------------------- |
| 6.7% |     120 | `php_strip_whitespace` | `<unknown>`                  |
| 3.7% |      66 | `preg_match_all`       | `<unknown>`                  |
| 3.5% |      64 | `preg_match`           | `<unknown>`                  |
| 1.7% |      30 | `next`                 | `FilterIterator`             |
| 0.5% |       9 | `strpos`               | `<unknown>`                  |
| 0.5% |       9 | `substr`               | `<unknown>`                  |
| 0.4% |       7 | `isDir`                | `SplFileInfo`                |
| 0.4% |       7 | `proc_open`            | `<unknown>`                  |
| 0.3% |       6 | `__construct`          | `RecursiveDirectoryIterator` |
| 0.3% |       6 | `stream_select`        | `<unknown>`                  |
| 0.3% |       5 | `dirname`              | `<unknown>`                  |
| 0.3% |       5 | `realpath`             | `<unknown>`                  |
| 0.2% |       3 | `explode`              | `<unknown>`                  |
| 0.2% |       3 | `var_export`           | `<unknown>`                  |
| 0.1% |       2 | `file_exists`          | `<unknown>`                  |
| 0.1% |       2 | `implode`              | `<unknown>`                  |
| 0.1% |       2 | `key`                  | `FilesystemIterator`         |
| 0.1% |       2 | `pathinfo`             | `<unknown>`                  |
| 0.1% |       2 | `rewind`               | `FilterIterator`             |
| 0.1% |       2 | `stream_get_contents`  | `<unknown>`                  |

##### Compiler

|    % | Samples | Function                                        | Location    |
| ---: | ------: | ----------------------------------------------- | ----------- |
| 0.2% |       3 | `load::composer/autoload_classmap.php`          | `<unknown>` |
| 0.1% |       1 | `load::Autoload/AutoloadGenerator.php`          | `<unknown>` |
| 0.1% |       1 | `load::Command/BaseCommand.php`                 | `<unknown>` |
| 0.1% |       1 | `load::Command/CheckPlatformReqsCommand.php`    | `<unknown>` |
| 0.1% |       1 | `load::Command/CreateProjectCommand.php`        | `<unknown>` |
| 0.1% |       1 | `load::Command/LicensesCommand.php`             | `<unknown>` |
| 0.1% |       1 | `load::Command/PackageDiscoveryTrait.php`       | `<unknown>` |
| 0.1% |       1 | `load::Command/ShowCommand.php`                 | `<unknown>` |
| 0.1% |       1 | `load::Command/ValidateCommand.php`             | `<unknown>` |
| 0.1% |       1 | `load::Composer/Factory.php`                    | `<unknown>` |
| 0.1% |       1 | `load::Config/JsonConfigSource.php`             | `<unknown>` |
| 0.1% |       1 | `load::Constraint/Bound.php`                    | `<unknown>` |
| 0.1% |       1 | `load::Constraints/BaseConstraint.php`          | `<unknown>` |
| 0.1% |       1 | `load::Constraints/FormatConstraint.php`        | `<unknown>` |
| 0.1% |       1 | `load::Constraints/UndefinedConstraint.php`     | `<unknown>` |
| 0.1% |       1 | `load::Downloader/FileDownloader.php`           | `<unknown>` |
| 0.1% |       1 | `load::Downloader/GitDownloader.php`            | `<unknown>` |
| 0.1% |       1 | `load::Formatter/OutputFormatterStyleStack.php` | `<unknown>` |
| 0.1% |       1 | `load::Helper/Helper.php`                       | `<unknown>` |
| 0.1% |       1 | `load::Helper/ProcessHelper.php`                | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Samples | Caller                | Location             |
| -----: | ------: | --------------------- | -------------------- |
| 100.0% |     271 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

##### `match` (`Composer\Pcre\Preg`)

|     % | Samples | Caller              | Location             |
| ----: | ------: | ------------------- | -------------------- |
| 96.9% |     252 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.1% |       8 | `isMatch`           | `Composer\Pcre\Preg` |

##### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Samples | Caller        | Location                                   |
| -----: | ------: | ------------- | ------------------------------------------ |
| 100.0% |     256 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |     135 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Samples | Caller          | Location                                       |
| ----: | ------: | --------------- | ---------------------------------------------- |
| 96.9% |     127 | `match`         | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  1.5% |       2 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  1.5% |       2 | `normalizePath` | `Composer\Util\Filesystem`                     |

##### `php_strip_whitespace` (`<unknown>`)

|      % | Samples | Caller        | Location                                   |
| -----: | ------: | ------------- | ------------------------------------------ |
| 100.0% |     120 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Samples | Caller  | Location             |
| -----: | ------: | ------- | -------------------- |
| 100.0% |      89 | `match` | `Composer\Pcre\Preg` |

##### `preg_match_all` (`<unknown>`)

|      % | Samples | Caller     | Location             |
| -----: | ------: | ---------- | -------------------- |
| 100.0% |      66 | `matchAll` | `Composer\Pcre\Preg` |

##### `preg_match` (`<unknown>`)

|     % | Samples | Caller         | Location                                                       |
| ----: | ------: | -------------- | -------------------------------------------------------------- |
| 96.9% |      62 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
|  1.6% |       1 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  1.6% |       1 | `validateName` | `Symfony\Component\Console\Command\Command`                    |

##### `skipString` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |      39 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `enforceNonNullMatches` (`Composer\Pcre\Preg`)

|      % | Samples | Caller              | Location             |
| -----: | ------: | ------------------- | -------------------- |
| 100.0% |      36 | `matchStrictGroups` | `Composer\Pcre\Preg` |

##### `checkOffsetCapture` (`Composer\Pcre\Preg`)

|     % | Samples | Caller     | Location             |
| ----: | ------: | ---------- | -------------------- |
| 96.8% |      30 | `match`    | `Composer\Pcre\Preg` |
|  3.2% |       1 | `matchAll` | `Composer\Pcre\Preg` |

##### `next` (`FilterIterator`)

|     % | Samples | Caller      | Location                                       |
| ----: | ------: | ----------- | ---------------------------------------------- |
| 86.7% |      26 | `next`      | `FilterIterator`                               |
| 13.3% |       4 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `findShortestPath` (`Composer\Util\Filesystem`)

|      % | Samples | Caller        | Location                              |
| -----: | ------: | ------------- | ------------------------------------- |
| 100.0% |      20 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

##### `normalizePath` (`Composer\Util\Filesystem`)

|     % | Samples | Caller             | Location                              |
| ----: | ------: | ------------------ | ------------------------------------- |
| 52.6% |      10 | `findShortestPath` | `Composer\Util\Filesystem`            |
| 47.4% |       9 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator` |

##### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |      11 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |      10 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |      10 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `strpos` (`<unknown>`)

|     % | Samples | Caller             | Location                                       |
| ----: | ------: | ------------------ | ---------------------------------------------- |
| 33.3% |       3 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| 22.2% |       2 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 22.2% |       2 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
| 11.1% |       1 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator`          |
| 11.1% |       1 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `substr` (`<unknown>`)

|     % | Samples | Caller             | Location                                       |
| ----: | ------: | ------------------ | ---------------------------------------------- |
| 77.8% |       7 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| 11.1% |       1 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 11.1% |       1 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |       7 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `isDir` (`SplFileInfo`)

|      % | Samples | Caller   | Location                                                   |
| -----: | ------: | -------- | ---------------------------------------------------------- |
| 100.0% |       7 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

##### `proc_open` (`<unknown>`)

|      % | Samples | Caller  | Location                            |
| -----: | ------: | ------- | ----------------------------------- |
| 100.0% |       7 | `start` | `Symfony\Component\Process\Process` |

##### `__construct` (`RecursiveDirectoryIterator`)

|      % | Samples | Caller        | Location                                                       |
| -----: | ------: | ------------- | -------------------------------------------------------------- |
| 100.0% |       6 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `stream_select` (`<unknown>`)

|      % | Samples | Caller         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |       6 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

##### `expandRefs` (`JsonSchema\SchemaStorage`)

|      % | Samples | Caller       | Location                   |
| -----: | ------: | ------------ | -------------------------- |
| 100.0% |       5 | `expandRefs` | `JsonSchema\SchemaStorage` |

##### `matchAll` (`Composer\Pcre\Preg`)

|     % | Samples | Caller                 | Location                                   |
| ----: | ------: | ---------------------- | ------------------------------------------ |
| 60.0% |       3 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser` |
| 40.0% |       2 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                       |

##### `replaceCallback` (`Composer\Pcre\Preg`)

|     % | Samples | Caller          | Location                                       |
| ----: | ------: | --------------- | ---------------------------------------------- |
| 60.0% |       3 | `normalizePath` | `Composer\Util\Filesystem`                     |
| 40.0% |       2 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `dirname` (`<unknown>`)

|      % | Samples | Caller             | Location                   |
| -----: | ------: | ------------------ | -------------------------- |
| 100.0% |       5 | `findShortestPath` | `Composer\Util\Filesystem` |

##### `realpath` (`<unknown>`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |       5 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `isMatch` (`Composer\Pcre\Preg`)

|     % | Samples | Caller             | Location                                    |
| ----: | ------: | ------------------ | ------------------------------------------- |
| 75.0% |       3 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner` |
| 25.0% |       1 | `findShortestPath` | `Composer\Util\Filesystem`                  |

##### `accept` (`Symfony\Component\Finder\Iterator\FileTypeFilterIterator`)

|      % | Samples | Caller | Location         |
| -----: | ------: | ------ | ---------------- |
| 100.0% |       3 | `next` | `FilterIterator` |

##### `explode` (`<unknown>`)

|      % | Samples | Caller          | Location                   |
| -----: | ------: | --------------- | -------------------------- |
| 100.0% |       3 | `normalizePath` | `Composer\Util\Filesystem` |

##### `var_export` (`<unknown>`)

|     % | Samples | Caller          | Location                              |
| ----: | ------: | --------------- | ------------------------------------- |
| 66.7% |       2 | `dump`          | `Composer\Autoload\AutoloadGenerator` |
| 33.3% |       1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `load::composer/autoload_classmap.php` (`<unknown>`)

|      % | Samples | Caller          | Location                              |
| -----: | ------: | --------------- | ------------------------------------- |
| 100.0% |       3 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `file_exists` (`<unknown>`)

|      % | Samples | Caller                  | Location                        |
| -----: | ------: | ----------------------- | ------------------------------- |
| 100.0% |       2 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |

##### `implode` (`<unknown>`)

|      % | Samples | Caller          | Location                   |
| -----: | ------: | --------------- | -------------------------- |
| 100.0% |       2 | `normalizePath` | `Composer\Util\Filesystem` |

##### `key` (`FilesystemIterator`)

|     % | Samples | Caller   | Location         |
| ----: | ------: | -------- | ---------------- |
| 50.0% |       1 | `next`   | `FilterIterator` |
| 50.0% |       1 | `rewind` | `FilterIterator` |

##### `pathinfo` (`<unknown>`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |       2 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `rewind` (`FilterIterator`)

|      % | Samples | Caller | Location         |
| -----: | ------: | ------ | ---------------- |
| 100.0% |       2 | `next` | `FilterIterator` |

##### `stream_get_contents` (`<unknown>`)

|      % | Samples | Caller            | Location                             |
| -----: | ------: | ----------------- | ------------------------------------ |
| 100.0% |       2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

##### `load::Autoload/AutoloadGenerator.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/BaseCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/CheckPlatformReqsCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/CreateProjectCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/LicensesCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/PackageDiscoveryTrait.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/ShowCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/ValidateCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Composer/Factory.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Config/JsonConfigSource.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraint/Bound.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/BaseConstraint.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/FormatConstraint.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/UndefinedConstraint.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Downloader/FileDownloader.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Downloader/GitDownloader.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Formatter/OutputFormatterStyleStack.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Helper/Helper.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Helper/ProcessHelper.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

### Total samples

Functions with the most samples collected within the function and its callees.

|      % | Samples | Function               | Location                                       |
| -----: | ------: | ---------------------- | ---------------------------------------------- |
| 100.0% |   1,803 | `main()`               | `<unknown>`                                    |
|  99.8% |   1,799 | `run`                  | `Composer\Console\Application`                 |
|  99.8% |   1,799 | `run`                  | `Symfony\Component\Console\Application`        |
|  99.7% |   1,797 | `doRun`                | `Composer\Console\Application`                 |
|  98.5% |   1,776 | `doRun`                | `Symfony\Component\Console\Application`        |
|  98.4% |   1,775 | `doRunCommand`         | `Symfony\Component\Console\Application`        |
|  98.4% |   1,775 | `run`                  | `Symfony\Component\Console\Command\Command`    |
|  95.7% |   1,725 | `dump`                 | `Composer\Autoload\AutoloadGenerator`          |
|  95.7% |   1,725 | `execute`              | `Composer\Command\DumpAutoloadCommand`         |
|  89.5% |   1,614 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  83.1% |   1,498 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`     |
|  71.4% |   1,287 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  54.1% |     975 | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  48.0% |     865 | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                           |
|  40.7% |     734 | `matchStrictGroups`    | `Composer\Pcre\Preg`                           |
|  24.5% |     441 | `match`                | `Composer\Pcre\Preg`                           |
|   8.4% |     151 | `pregMatch`            | `Composer\Pcre\Preg`                           |
|   6.7% |     120 | `php_strip_whitespace` | `<unknown>`                                    |
|   5.4% |      98 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator`          |
|   4.0% |      73 | `matchAll`             | `Composer\Pcre\Preg`                           |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|      % | Samples | Function              | Location                                       |
| -----: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |   1,803 | `main()`              | `<unknown>`                                    |
|  99.8% |   1,799 | `run`                 | `Composer\Console\Application`                 |
|  99.8% |   1,799 | `run`                 | `Symfony\Component\Console\Application`        |
|  99.7% |   1,797 | `doRun`               | `Composer\Console\Application`                 |
|  98.5% |   1,776 | `doRun`               | `Symfony\Component\Console\Application`        |
|  98.4% |   1,775 | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  98.4% |   1,775 | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  95.7% |   1,725 | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  95.7% |   1,725 | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  89.5% |   1,614 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  83.1% |   1,498 | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  71.4% |   1,287 | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  54.1% |     975 | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  48.0% |     865 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  40.7% |     734 | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  24.5% |     441 | `match`               | `Composer\Pcre\Preg`                           |
|   8.4% |     151 | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   5.4% |      98 | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   4.0% |      73 | `matchAll`            | `Composer\Pcre\Preg`                           |
|   3.6% |      65 | `findShortestPath`    | `Composer\Util\Filesystem`                     |

##### Standard library

|    % | Samples | Function               | Location                     |
| ---: | ------: | ---------------------- | ---------------------------- |
| 6.7% |     120 | `php_strip_whitespace` | `<unknown>`                  |
| 3.8% |      68 | `next`                 | `FilterIterator`             |
| 3.7% |      66 | `preg_match_all`       | `<unknown>`                  |
| 3.5% |      64 | `preg_match`           | `<unknown>`                  |
| 0.5% |       9 | `strpos`               | `<unknown>`                  |
| 0.5% |       9 | `substr`               | `<unknown>`                  |
| 0.4% |       7 | `isDir`                | `SplFileInfo`                |
| 0.4% |       7 | `proc_open`            | `<unknown>`                  |
| 0.3% |       6 | `__construct`          | `RecursiveDirectoryIterator` |
| 0.3% |       6 | `getChildren`          | `RecursiveDirectoryIterator` |
| 0.3% |       6 | `stream_select`        | `<unknown>`                  |
| 0.3% |       5 | `dirname`              | `<unknown>`                  |
| 0.3% |       5 | `realpath`             | `<unknown>`                  |
| 0.2% |       4 | `rewind`               | `FilterIterator`             |
| 0.2% |       3 | `explode`              | `<unknown>`                  |
| 0.2% |       3 | `var_export`           | `<unknown>`                  |
| 0.1% |       2 | `file_exists`          | `<unknown>`                  |
| 0.1% |       2 | `implode`              | `<unknown>`                  |
| 0.1% |       2 | `key`                  | `FilesystemIterator`         |
| 0.1% |       2 | `pathinfo`             | `<unknown>`                  |

##### Compiler

|    % | Samples | Function                                        | Location    |
| ---: | ------: | ----------------------------------------------- | ----------- |
| 0.2% |       3 | `load::composer/autoload_classmap.php`          | `<unknown>` |
| 0.1% |       1 | `load::Autoload/AutoloadGenerator.php`          | `<unknown>` |
| 0.1% |       1 | `load::Command/BaseCommand.php`                 | `<unknown>` |
| 0.1% |       1 | `load::Command/CheckPlatformReqsCommand.php`    | `<unknown>` |
| 0.1% |       1 | `load::Command/CreateProjectCommand.php`        | `<unknown>` |
| 0.1% |       1 | `load::Command/LicensesCommand.php`             | `<unknown>` |
| 0.1% |       1 | `load::Command/PackageDiscoveryTrait.php`       | `<unknown>` |
| 0.1% |       1 | `load::Command/ShowCommand.php`                 | `<unknown>` |
| 0.1% |       1 | `load::Command/ValidateCommand.php`             | `<unknown>` |
| 0.1% |       1 | `load::Composer/Factory.php`                    | `<unknown>` |
| 0.1% |       1 | `load::Config/JsonConfigSource.php`             | `<unknown>` |
| 0.1% |       1 | `load::Constraint/Bound.php`                    | `<unknown>` |
| 0.1% |       1 | `load::Constraints/BaseConstraint.php`          | `<unknown>` |
| 0.1% |       1 | `load::Constraints/FormatConstraint.php`        | `<unknown>` |
| 0.1% |       1 | `load::Constraints/UndefinedConstraint.php`     | `<unknown>` |
| 0.1% |       1 | `load::Downloader/FileDownloader.php`           | `<unknown>` |
| 0.1% |       1 | `load::Downloader/GitDownloader.php`            | `<unknown>` |
| 0.1% |       1 | `load::Formatter/OutputFormatterStyleStack.php` | `<unknown>` |
| 0.1% |       1 | `load::Helper/Helper.php`                       | `<unknown>` |
| 0.1% |       1 | `load::Helper/ProcessHelper.php`                | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `run` (`Composer\Console\Application`)

|      % | Samples | Caller   | Location    |
| -----: | ------: | -------- | ----------- |
| 100.0% |   1,799 | `main()` | `<unknown>` |

##### `run` (`Symfony\Component\Console\Application`)

|      % | Samples | Caller | Location                       |
| -----: | ------: | ------ | ------------------------------ |
| 100.0% |   1,799 | `run`  | `Composer\Console\Application` |

##### `doRun` (`Composer\Console\Application`)

|      % | Samples | Caller | Location                                |
| -----: | ------: | ------ | --------------------------------------- |
| 100.0% |   1,797 | `run`  | `Symfony\Component\Console\Application` |

##### `doRun` (`Symfony\Component\Console\Application`)

|      % | Samples | Caller  | Location                       |
| -----: | ------: | ------- | ------------------------------ |
| 100.0% |   1,776 | `doRun` | `Composer\Console\Application` |

##### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Samples | Caller  | Location                                |
| -----: | ------: | ------- | --------------------------------------- |
| 100.0% |   1,775 | `doRun` | `Symfony\Component\Console\Application` |

##### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Samples | Caller         | Location                                |
| -----: | ------: | -------------- | --------------------------------------- |
| 100.0% |   1,775 | `doRunCommand` | `Symfony\Component\Console\Application` |

##### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | Samples | Caller    | Location                               |
| -----: | ------: | --------- | -------------------------------------- |
| 100.0% |   1,725 | `execute` | `Composer\Command\DumpAutoloadCommand` |

##### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |   1,725 | `run`  | `Symfony\Component\Console\Command\Command` |

##### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |   1,614 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |   1,498 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Samples | Caller        | Location                                   |
| -----: | ------: | ------------- | ------------------------------------------ |
| 100.0% |   1,287 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |     975 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Samples | Caller          | Location                                       |
| ----: | ------: | --------------- | ---------------------------------------------- |
| 97.1% |     840 | `match`         | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  1.8% |      16 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  1.0% |       9 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Samples | Caller                | Location             |
| -----: | ------: | --------------------- | -------------------- |
| 100.0% |     734 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

##### `match` (`Composer\Pcre\Preg`)

|     % | Samples | Caller              | Location             |
| ----: | ------: | ------------------- | -------------------- |
| 96.8% |     427 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.2% |      14 | `isMatch`           | `Composer\Pcre\Preg` |

##### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Samples | Caller  | Location             |
| -----: | ------: | ------- | -------------------- |
| 100.0% |     151 | `match` | `Composer\Pcre\Preg` |

##### `php_strip_whitespace` (`<unknown>`)

|      % | Samples | Caller        | Location                                   |
| -----: | ------: | ------------- | ------------------------------------------ |
| 100.0% |     120 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |      98 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `matchAll` (`Composer\Pcre\Preg`)

|     % | Samples | Caller                 | Location                                   |
| ----: | ------: | ---------------------- | ------------------------------------------ |
| 69.9% |      51 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                       |
| 30.1% |      22 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser` |

##### `next` (`FilterIterator`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |      68 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  91.2% |      62 | `next`      | `FilterIterator`                               |

##### `preg_match_all` (`<unknown>`)

|      % | Samples | Caller     | Location             |
| -----: | ------: | ---------- | -------------------- |
| 100.0% |      66 | `matchAll` | `Composer\Pcre\Preg` |

##### `findShortestPath` (`Composer\Util\Filesystem`)

|      % | Samples | Caller        | Location                              |
| -----: | ------: | ------------- | ------------------------------------- |
| 100.0% |      65 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

##### `preg_match` (`<unknown>`)

|     % | Samples | Caller         | Location                                                       |
| ----: | ------: | -------------- | -------------------------------------------------------------- |
| 96.9% |      62 | `pregMatch`    | `Composer\Pcre\Preg`                                           |
|  1.6% |       1 | `isAccepted`   | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |
|  1.6% |       1 | `validateName` | `Symfony\Component\Console\Command\Command`                    |

##### `strpos` (`<unknown>`)

|     % | Samples | Caller             | Location                                       |
| ----: | ------: | ------------------ | ---------------------------------------------- |
| 33.3% |       3 | `normalizePath`    | `Composer\Util\Filesystem`                     |
| 22.2% |       2 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 22.2% |       2 | `isAbsolutePath`   | `Composer\Util\Filesystem`                     |
| 11.1% |       1 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator`          |
| 11.1% |       1 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `substr` (`<unknown>`)

|     % | Samples | Caller             | Location                                       |
| ----: | ------: | ------------------ | ---------------------------------------------- |
| 77.8% |       7 | `clean`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
| 11.1% |       1 | `findShortestPath` | `Composer\Util\Filesystem`                     |
| 11.1% |       1 | `normalizePath`    | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `isDir` (`SplFileInfo`)

|      % | Samples | Caller   | Location                                                   |
| -----: | ------: | -------- | ---------------------------------------------------------- |
| 100.0% |       7 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

##### `proc_open` (`<unknown>`)

|      % | Samples | Caller  | Location                            |
| -----: | ------: | ------- | ----------------------------------- |
| 100.0% |       7 | `start` | `Symfony\Component\Process\Process` |

##### `__construct` (`RecursiveDirectoryIterator`)

|      % | Samples | Caller        | Location                                                       |
| -----: | ------: | ------------- | -------------------------------------------------------------- |
| 100.0% |       6 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `getChildren` (`RecursiveDirectoryIterator`)

|      % | Samples | Caller        | Location                                                       |
| -----: | ------: | ------------- | -------------------------------------------------------------- |
| 100.0% |       6 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `stream_select` (`<unknown>`)

|      % | Samples | Caller         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |       6 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

##### `dirname` (`<unknown>`)

|      % | Samples | Caller             | Location                   |
| -----: | ------: | ------------------ | -------------------------- |
| 100.0% |       5 | `findShortestPath` | `Composer\Util\Filesystem` |

##### `realpath` (`<unknown>`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |       5 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `rewind` (`FilterIterator`)

|      % | Samples | Caller | Location         |
| -----: | ------: | ------ | ---------------- |
| 100.0% |       4 | `next` | `FilterIterator` |

##### `explode` (`<unknown>`)

|      % | Samples | Caller          | Location                   |
| -----: | ------: | --------------- | -------------------------- |
| 100.0% |       3 | `normalizePath` | `Composer\Util\Filesystem` |

##### `var_export` (`<unknown>`)

|     % | Samples | Caller          | Location                              |
| ----: | ------: | --------------- | ------------------------------------- |
| 66.7% |       2 | `dump`          | `Composer\Autoload\AutoloadGenerator` |
| 33.3% |       1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `load::composer/autoload_classmap.php` (`<unknown>`)

|      % | Samples | Caller          | Location                              |
| -----: | ------: | --------------- | ------------------------------------- |
| 100.0% |       3 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `file_exists` (`<unknown>`)

|      % | Samples | Caller                  | Location                        |
| -----: | ------: | ----------------------- | ------------------------------- |
| 100.0% |       2 | `findFileWithExtension` | `Composer\Autoload\ClassLoader` |

##### `implode` (`<unknown>`)

|      % | Samples | Caller          | Location                   |
| -----: | ------: | --------------- | -------------------------- |
| 100.0% |       2 | `normalizePath` | `Composer\Util\Filesystem` |

##### `key` (`FilesystemIterator`)

|     % | Samples | Caller   | Location         |
| ----: | ------: | -------- | ---------------- |
| 50.0% |       1 | `next`   | `FilterIterator` |
| 50.0% |       1 | `rewind` | `FilterIterator` |

##### `pathinfo` (`<unknown>`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |       2 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `load::Autoload/AutoloadGenerator.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/BaseCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/CheckPlatformReqsCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/CreateProjectCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/LicensesCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/PackageDiscoveryTrait.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/ShowCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/ValidateCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Composer/Factory.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Config/JsonConfigSource.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraint/Bound.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/BaseConstraint.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/FormatConstraint.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/UndefinedConstraint.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Downloader/FileDownloader.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Downloader/GitDownloader.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Formatter/OutputFormatterStyleStack.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Helper/Helper.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Helper/ProcessHelper.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `main()` (`<unknown>`)

|     % | Samples | Callee            | Location                                  |
| ----: | ------: | ----------------- | ----------------------------------------- |
| 99.8% |   1,799 | `run`             | `Composer\Console\Application`            |
|  0.1% |       1 | `__construct`     | `Composer\Console\Application`            |
|  0.1% |       1 | `__construct`     | `Symfony\Component\Console\Output\Output` |
|  0.1% |       1 | `includeIfExists` | `<unknown>`                               |
|  0.1% |       1 | `loadClass`       | `Composer\Autoload\ClassLoader`           |

##### `run` (`Composer\Console\Application`)

|      % | Samples | Callee | Location                                |
| -----: | ------: | ------ | --------------------------------------- |
| 100.0% |   1,799 | `run`  | `Symfony\Component\Console\Application` |

##### `run` (`Symfony\Component\Console\Application`)

|     % | Samples | Callee      | Location                             |
| ----: | ------: | ----------- | ------------------------------------ |
| 99.9% |   1,797 | `doRun`     | `Composer\Console\Application`       |
|  0.1% |       1 | `getHeight` | `Symfony\Component\Console\Terminal` |
|  0.1% |       1 | `getWidth`  | `Symfony\Component\Console\Terminal` |

##### `doRun` (`Composer\Console\Application`)

|     % | Samples | Callee      | Location                                |
| ----: | ------: | ----------- | --------------------------------------- |
| 98.8% |   1,776 | `doRun`     | `Symfony\Component\Console\Application` |
|  0.9% |      17 | `find`      | `Symfony\Component\Console\Application` |
|  0.1% |       2 | `loadClass` | `Composer\Autoload\ClassLoader`         |
|  0.1% |       1 | `call`      | `Composer\Util\Silencer`                |
|  0.1% |       1 | `register`  | `Composer\Util\ErrorHandler`            |

##### `doRun` (`Symfony\Component\Console\Application`)

|     % | Samples | Callee          | Location                                |
| ----: | ------: | --------------- | --------------------------------------- |
| 99.9% |   1,775 | `doRunCommand`  | `Symfony\Component\Console\Application` |
|  0.1% |       1 | `getDefinition` | `Symfony\Component\Console\Application` |

##### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Samples | Callee | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |   1,775 | `run`  | `Symfony\Component\Console\Command\Command` |

##### `run` (`Symfony\Component\Console\Command\Command`)

|     % | Samples | Callee                       | Location                                    |
| ----: | ------: | ---------------------------- | ------------------------------------------- |
| 97.2% |   1,725 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  2.8% |      49 | `initialize`                 | `Composer\Command\BaseCommand`              |
|  0.1% |       1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |

##### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | Samples | Callee                | Location                                       |
| ----: | ------: | --------------------- | ---------------------------------------------- |
| 93.6% |   1,614 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  5.7% |      98 | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|  0.3% |       5 | `getStaticFile`       | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |       2 | `var_export`          | `<unknown>`                                    |
|  0.1% |       1 | `avoidDuplicateScans` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Samples | Callee | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |   1,725 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % | Samples | Callee          | Location                                       |
| ----: | ------: | --------------- | ---------------------------------------------- |
| 92.8% |   1,498 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  4.2% |      68 | `next`          | `FilterIterator`                               |
|  1.4% |      23 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.3% |       5 | `realpath`      | `<unknown>`                                    |
|  0.2% |       3 | `contains`      | `Composer\ClassMapGenerator\FileList`          |

##### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % | Samples | Callee                 | Location                                    |
| ----: | ------: | ---------------------- | ------------------------------------------- |
| 85.9% |   1,287 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  8.0% |     120 | `php_strip_whitespace` | `<unknown>`                                 |
|  3.6% |      54 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  1.5% |      22 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.1% |       2 | `getExtraTypes`        | `Composer\ClassMapGenerator\PhpFileParser`  |

##### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | Samples | Callee       | Location                                    |
| ----: | ------: | ------------ | ------------------------------------------- |
| 75.8% |     975 | `match`      | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  3.2% |      41 | `skipString` | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.5% |       7 | `substr`     | `<unknown>`                                 |
|  0.4% |       5 | `isMatch`    | `Composer\Pcre\Preg`                        |
|  0.2% |       2 | `skipToPhp`  | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | Samples | Callee                | Location             |
| ----: | ------: | --------------------- | -------------------- |
| 86.2% |     840 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

##### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Samples | Callee              | Location             |
| ----: | ------: | ------------------- | -------------------- |
| 84.9% |     734 | `matchStrictGroups` | `Composer\Pcre\Preg` |

##### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Samples | Callee                  | Location             |
| ----: | ------: | ----------------------- | -------------------- |
| 58.2% |     427 | `match`                 | `Composer\Pcre\Preg` |
|  4.9% |      36 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

##### `match` (`Composer\Pcre\Preg`)

|     % | Samples | Callee               | Location             |
| ----: | ------: | -------------------- | -------------------- |
| 34.2% |     151 | `pregMatch`          | `Composer\Pcre\Preg` |
|  6.8% |      30 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

##### `pregMatch` (`Composer\Pcre\Preg`)

|     % | Samples | Callee       | Location    |
| ----: | ------: | ------------ | ----------- |
| 41.1% |      62 | `preg_match` | `<unknown>` |

##### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|     % | Samples | Callee             | Location                   |
| ----: | ------: | ------------------ | -------------------------- |
| 66.3% |      65 | `findShortestPath` | `Composer\Util\Filesystem` |
| 22.4% |      22 | `normalizePath`    | `Composer\Util\Filesystem` |
|  3.1% |       3 | `isAbsolutePath`   | `Composer\Util\Filesystem` |
|  1.0% |       1 | `strpos`           | `<unknown>`                |

##### `matchAll` (`Composer\Pcre\Preg`)

|     % | Samples | Callee               | Location             |
| ----: | ------: | -------------------- | -------------------- |
| 90.4% |      66 | `preg_match_all`     | `<unknown>`          |
|  1.4% |       1 | `checkOffsetCapture` | `Composer\Pcre\Preg` |
|  1.4% |       1 | `is_int`             | `<unknown>`          |

##### `next` (`FilterIterator`)

|     % | Samples | Callee        | Location                                                           |
| ----: | ------: | ------------- | ------------------------------------------------------------------ |
| 91.2% |      62 | `next`        | `FilterIterator`                                                   |
| 14.7% |      10 | `accept`      | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`         |
| 11.8% |       8 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  7.4% |       5 | `current`     | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  5.9% |       4 | `rewind`      | `FilterIterator`                                                   |

##### `findShortestPath` (`Composer\Util\Filesystem`)

|     % | Samples | Callee          | Location                   |
| ----: | ------: | --------------- | -------------------------- |
| 35.4% |      23 | `normalizePath` | `Composer\Util\Filesystem` |
| 20.0% |      13 | `isMatch`       | `Composer\Pcre\Preg`       |
|  7.7% |       5 | `dirname`       | `<unknown>`                |
|  3.1% |       2 | `strpos`        | `<unknown>`                |
|  1.5% |       1 | `substr`        | `<unknown>`                |

##### `getChildren` (`RecursiveDirectoryIterator`)

|      % | Samples | Callee        | Location                                                       |
| -----: | ------: | ------------- | -------------------------------------------------------------- |
| 100.0% |       6 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `rewind` (`FilterIterator`)

|     % | Samples | Callee   | Location                                                           |
| ----: | ------: | -------- | ------------------------------------------------------------------ |
| 25.0% |       1 | `accept` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
| 25.0% |       1 | `key`    | `FilesystemIterator`                                               |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`) ← `run` (`Symfony\Component\Console\Application`) ← `run` (`Composer\Console\Application`) ← `main()`

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                              |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14.4% |     260 | `matchStrictGroups` (`Composer\Pcre\Preg`) ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                        |
| 14.2% |     256 | `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                                       |
| 13.7% |     247 | `match` (`Composer\Pcre\Preg`) ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                              |
|  7.5% |     135 | `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                             |
|  7.0% |     127 | `isMatchStrictGroups` (`Composer\Pcre\Preg`) ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                              |
|  6.7% |     120 | `php_strip_whitespace` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                                                                      |
|  4.5% |      82 | `pregMatch` (`Composer\Pcre\Preg`) ← `match` ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                |
|  3.4% |      61 | `preg_match` ← `pregMatch` (`Composer\Pcre\Preg`) ← `match` ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) |
|  2.6% |      47 | `preg_match_all` ← `matchAll` (`Composer\Pcre\Preg`) ← `matchAllStrictGroups` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                               |
|  2.2% |      39 | `skipString` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                        |
|  1.9% |      34 | `enforceNonNullMatches` (`Composer\Pcre\Preg`) ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)              |
|  1.6% |      29 | `checkOffsetCapture` (`Composer\Pcre\Preg`) ← `match` ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)       |
|  1.1% |      20 | `findShortestPath` (`Composer\Util\Filesystem`) ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`)                                                                                                                                                                                                 |
|  1.1% |      19 | `preg_match_all` ← `matchAll` (`Composer\Pcre\Preg`) ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                                        |
|  0.7% |      13 | `next` (`FilterIterator`) ← `next` ← `next` ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                                                                                                              |
|  0.6% |      11 | `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                                                                                               |
|  0.6% |      10 | `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `scanPaths`                                                                                                                                                                                                                          |
|  0.6% |      10 | `normalizePath` (`Composer\Util\Filesystem`) ← `findShortestPath` ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`)                                                                                                                                                                               |
|  0.6% |      10 | `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                                                                                                                                                            |
|  0.5% |       9 | `normalizePath` (`Composer\Util\Filesystem`) ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`)                                                                                                                                                                                                    |
