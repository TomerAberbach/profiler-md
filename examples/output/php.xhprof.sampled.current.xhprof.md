# Sampling profile

Collected 1,819 samples.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Ours             | 78.4% |   1,427 |
| Standard library | 19.7% |     359 |
| Compiler         |  1.8% |      33 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
└── … 1,813 samples (99.7%) doRun at Composer\Console\Application
    ├── … 1,790 samples (98.4%) run at Symfony\Component\Console\Command\Command
    │   ├── 1,738 samples (95.5%) execute at Composer\Command\DumpAutoloadCommand
    │   │   └── 1,738 samples (95.5%) dump at Composer\Autoload\AutoloadGenerator
    │   │       ├── 1,629 samples (89.6%, self 0.8%) scanPaths at Composer\ClassMapGenerator\ClassMapGenerator
    │   │       │   ├── 1,493 samples (82.1%, self 0.6%) findClasses at Composer\ClassMapGenerator\PhpFileParser
    │   │       │   │   ├── 1,302 samples (71.6%, self 14.1%) clean at Composer\ClassMapGenerator\PhpFileCleaner
    │   │       │   │   │   ├── 969 samples (53.3%, self 6.9%) match
    │   │       │   │   │   │   └── 843 samples (46.3%, self 7.6%) isMatchStrictGroups at Composer\Pcre\Preg
    │   │       │   │   │   │       └── 705 samples (38.8%, self 14.6%, self 15.2% globally) matchStrictGroups
    │   │       │   │   │   │           ├── 406 samples (22.3%, self 13.3%, self 14.5% globally) match
    │   │       │   │   │   │           │   ├── 142 samples (7.8%, self 4.8%) pregMatch
    │   │       │   │   │   │           │   │   └── 54 samples (3.0%) preg_match
    │   │       │   │   │   │           │   └── 22 samples (1.2%) checkOffsetCapture
    │   │       │   │   │   │           └── 34 samples (1.9%) enforceNonNullMatches
    │   │       │   │   │   ├── 46 samples (2.5%, self 2.3%) skipString
    │   │       │   │   │   ├── 17 samples (0.9%) substr
    │   │       │   │   │   └── 7 samples (0.4%) skipHeredoc
    │   │       │   │   ├── 125 samples (6.9%) php_strip_whitespace
    │   │       │   │   ├── … 37 samples (2.0%) preg_match_all
    │   │       │   │   └── 10 samples (0.5%) matchAll at Composer\Pcre\Preg
    │   │       │   ├── 86 samples (4.7%, self 1.7%) next at FilterIterator
    │   │       │   │   ├── … 14 samples (0.8%) accept at Symfony\Component\Finder\Iterator\FileTypeFilterIterator
    │   │       │   │   │   └── 12 samples (0.7%) isDir at SplFileInfo
    │   │       │   │   └── 41 samples (2.3%) 7 more callees, led by (0.5%) getChildren at Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator
    │   │       │   └── 28 samples (1.5%) normalizePath
    │   │       │       └── 19 samples (1.0%) 5 more callees, led by (0.6%) isMatchStrictGroups at Composer\Pcre\Preg
    │   │       ├── 97 samples (5.3%) getPathCode
    │   │       │   ├── 61 samples (3.4%, self 1.2%) findShortestPath at Composer\Util\Filesystem
    │   │       │   │   └── 40 samples (2.2%) 4 more callees, led by (1.2%) normalizePath
    │   │       │   └── 28 samples (1.5%, self 0.6%) normalizePath at Composer\Util\Filesystem
    │   │       │       └── 17 samples (0.9%) 5 more callees, led by (0.7%) isMatchStrictGroups at Composer\Pcre\Preg
    │   │       └── 5 samples (0.3%) getStaticFile
    │   └── … 51 samples (2.8%) createComposer at Composer\Factory
    │       ├── 24 samples (1.3%) load at Composer\Package\Loader\RootPackageLoader
    │       │   └── 19 samples (1.0%) guessVersion at Composer\Package\Version\VersionGuesser
    │       │       ├── … 4 samples (0.2%) proc_open
    │       │       └── … 1 sample (0.1%) stream_select
    │       └── 26 samples (1.4%) 12 more callees, led by (0.5%) validateSchema at Composer\Json\JsonFile
    └── 22 samples (1.2%) 3 more callees, led by (1.0%) find at Symfony\Component\Console\Application
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Samples | Function                | Location                                       |
| ----: | ------: | ----------------------- | ---------------------------------------------- |
| 15.2% |     277 | `matchStrictGroups`     | `Composer\Pcre\Preg`                           |
| 14.5% |     263 | `match`                 | `Composer\Pcre\Preg`                           |
| 14.1% |     257 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  7.8% |     142 | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  6.9% |     126 | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  6.9% |     125 | `php_strip_whitespace`  | `<unknown>`                                    |
|  5.2% |      95 | `pregMatch`             | `Composer\Pcre\Preg`                           |
|  3.2% |      59 | `preg_match`            | `<unknown>`                                    |
|  2.5% |      45 | `preg_match_all`        | `<unknown>`                                    |
|  2.3% |      41 | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  1.9% |      34 | `enforceNonNullMatches` | `Composer\Pcre\Preg`                           |
|  1.7% |      31 | `next`                  | `FilterIterator`                               |
|  1.5% |      27 | `checkOffsetCapture`    | `Composer\Pcre\Preg`                           |
|  1.2% |      21 | `findShortestPath`      | `Composer\Util\Filesystem`                     |
|  1.0% |      19 | `substr`                | `<unknown>`                                    |
|  1.0% |      19 | `normalizePath`         | `Composer\Util\Filesystem`                     |
|  0.8% |      14 | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.7% |      13 | `isDir`                 | `SplFileInfo`                                  |
|  0.6% |      11 | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`     |
|  0.5% |      10 | `proc_open`             | `<unknown>`                                    |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|     % | Samples | Function                | Location                                                       |
| ----: | ------: | ----------------------- | -------------------------------------------------------------- |
| 15.2% |     277 | `matchStrictGroups`     | `Composer\Pcre\Preg`                                           |
| 14.5% |     263 | `match`                 | `Composer\Pcre\Preg`                                           |
| 14.1% |     257 | `clean`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  7.8% |     142 | `isMatchStrictGroups`   | `Composer\Pcre\Preg`                                           |
|  6.9% |     126 | `match`                 | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  5.2% |      95 | `pregMatch`             | `Composer\Pcre\Preg`                                           |
|  2.3% |      41 | `skipString`            | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  1.9% |      34 | `enforceNonNullMatches` | `Composer\Pcre\Preg`                                           |
|  1.5% |      27 | `checkOffsetCapture`    | `Composer\Pcre\Preg`                                           |
|  1.2% |      21 | `findShortestPath`      | `Composer\Util\Filesystem`                                     |
|  1.0% |      19 | `normalizePath`         | `Composer\Util\Filesystem`                                     |
|  0.8% |      14 | `scanPaths`             | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.6% |      11 | `findClasses`           | `Composer\ClassMapGenerator\PhpFileParser`                     |
|  0.5% |       9 | `normalizePath`         | `Composer\ClassMapGenerator\ClassMapGenerator`                 |
|  0.3% |       6 | `matchAll`              | `Composer\Pcre\Preg`                                           |
|  0.3% |       6 | `peek`                  | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  0.3% |       5 | `replaceCallback`       | `Composer\Pcre\Preg`                                           |
|  0.2% |       4 | `skipToNewline`         | `Composer\ClassMapGenerator\PhpFileCleaner`                    |
|  0.2% |       4 | `current`               | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
|  0.2% |       4 | `getPathCode`           | `Composer\Autoload\AutoloadGenerator`                          |

##### Standard library

|    % | Samples | Function               | Location                     |
| ---: | ------: | ---------------------- | ---------------------------- |
| 6.9% |     125 | `php_strip_whitespace` | `<unknown>`                  |
| 3.2% |      59 | `preg_match`           | `<unknown>`                  |
| 2.5% |      45 | `preg_match_all`       | `<unknown>`                  |
| 1.7% |      31 | `next`                 | `FilterIterator`             |
| 1.0% |      19 | `substr`               | `<unknown>`                  |
| 0.7% |      13 | `isDir`                | `SplFileInfo`                |
| 0.5% |      10 | `proc_open`            | `<unknown>`                  |
| 0.4% |       7 | `__construct`          | `RecursiveDirectoryIterator` |
| 0.3% |       6 | `strpos`               | `<unknown>`                  |
| 0.3% |       6 | `next`                 | `DirectoryIterator`          |
| 0.2% |       4 | `stream_select`        | `<unknown>`                  |
| 0.2% |       4 | `rewind`               | `FilterIterator`             |
| 0.2% |       3 | `explode`              | `<unknown>`                  |
| 0.2% |       3 | `realpath`             | `<unknown>`                  |
| 0.1% |       2 | `stream_get_contents`  | `<unknown>`                  |
| 0.1% |       2 | `strtr`                | `<unknown>`                  |
| 0.1% |       2 | `dirname`              | `<unknown>`                  |
| 0.1% |       2 | `__construct`          | `SplFileInfo`                |
| 0.1% |       2 | `var_export`           | `<unknown>`                  |
| 0.1% |       1 | `random_bytes`         | `<unknown>`                  |

##### Compiler

|    % | Samples | Function                                     | Location    |
| ---: | ------: | -------------------------------------------- | ----------- |
| 0.1% |       2 | `load::Command/ShowCommand.php`              | `<unknown>` |
| 0.1% |       1 | `load::polyfill-intl-grapheme/bootstrap.php` | `<unknown>` |
| 0.1% |       1 | `load::console/Application.php`              | `<unknown>` |
| 0.1% |       1 | `load::src/SignalHandler.php`                | `<unknown>` |
| 0.1% |       1 | `load::console/Color.php`                    | `<unknown>` |
| 0.1% |       1 | `load::IO/ConsoleIO.php`                     | `<unknown>` |
| 0.1% |       1 | `load::Command/Command.php`                  | `<unknown>` |
| 0.1% |       1 | `load::Command/ConfigCommand.php`            | `<unknown>` |
| 0.1% |       1 | `load::Package/PackageInterface.php`         | `<unknown>` |
| 0.1% |       1 | `load::Command/DumpAutoloadCommand.php`      | `<unknown>` |
| 0.1% |       1 | `load::Command/RunScriptCommand.php`         | `<unknown>` |
| 0.1% |       1 | `load::Helper/ProcessHelper.php`             | `<unknown>` |
| 0.1% |       1 | `load::Util/Filesystem.php`                  | `<unknown>` |
| 0.1% |       1 | `load::src/Preg.php`                         | `<unknown>` |
| 0.1% |       1 | `load::Constraints/TypeConstraint.php`       | `<unknown>` |
| 0.1% |       1 | `load::Util/ProcessExecutor.php`             | `<unknown>` |
| 0.1% |       1 | `load::Http/CurlDownloader.php`              | `<unknown>` |
| 0.1% |       1 | `load::Util/RemoteFilesystem.php`            | `<unknown>` |
| 0.1% |       1 | `load::Version/VersionParser.php`            | `<unknown>` |
| 0.1% |       1 | `load::Loader/ValidatingArrayLoader.php`     | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Samples | Caller                | Location             |
| -----: | ------: | --------------------- | -------------------- |
| 100.0% |     277 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

##### `match` (`Composer\Pcre\Preg`)

|     % | Samples | Caller              | Location             |
| ----: | ------: | ------------------- | -------------------- |
| 96.6% |     254 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.4% |       9 | `isMatch`           | `Composer\Pcre\Preg` |

##### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Samples | Caller        | Location                                   |
| -----: | ------: | ------------- | ------------------------------------------ |
| 100.0% |     257 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Samples | Caller          | Location                                       |
| ----: | ------: | --------------- | ---------------------------------------------- |
| 97.2% |     138 | `match`         | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  2.1% |       3 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  0.7% |       1 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |     126 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `php_strip_whitespace` (`<unknown>`)

|      % | Samples | Caller        | Location                                   |
| -----: | ------: | ------------- | ------------------------------------------ |
| 100.0% |     125 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Samples | Caller  | Location             |
| -----: | ------: | ------- | -------------------- |
| 100.0% |      95 | `match` | `Composer\Pcre\Preg` |

##### `preg_match` (`<unknown>`)

|     % | Samples | Caller       | Location                                                       |
| ----: | ------: | ------------ | -------------------------------------------------------------- |
| 96.6% |      57 | `pregMatch`  | `Composer\Pcre\Preg`                                           |
|  3.4% |       2 | `isAccepted` | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |

##### `preg_match_all` (`<unknown>`)

|      % | Samples | Caller     | Location             |
| -----: | ------: | ---------- | -------------------- |
| 100.0% |      45 | `matchAll` | `Composer\Pcre\Preg` |

##### `skipString` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Samples | Caller  | Location                                    |
| -----: | ------: | ------- | ------------------------------------------- |
| 100.0% |      41 | `clean` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `enforceNonNullMatches` (`Composer\Pcre\Preg`)

|      % | Samples | Caller              | Location             |
| -----: | ------: | ------------------- | -------------------- |
| 100.0% |      34 | `matchStrictGroups` | `Composer\Pcre\Preg` |

##### `next` (`FilterIterator`)

|     % | Samples | Caller      | Location                                       |
| ----: | ------: | ----------- | ---------------------------------------------- |
| 80.6% |      25 | `next`      | `FilterIterator`                               |
| 19.4% |       6 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `checkOffsetCapture` (`Composer\Pcre\Preg`)

|      % | Samples | Caller  | Location             |
| -----: | ------: | ------- | -------------------- |
| 100.0% |      27 | `match` | `Composer\Pcre\Preg` |

##### `findShortestPath` (`Composer\Util\Filesystem`)

|      % | Samples | Caller        | Location                              |
| -----: | ------: | ------------- | ------------------------------------- |
| 100.0% |      21 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

##### `substr` (`<unknown>`)

|     % | Samples | Caller          | Location                                       |
| ----: | ------: | --------------- | ---------------------------------------------- |
| 89.5% |      17 | `clean`         | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  5.3% |       1 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  5.3% |       1 | `normalizePath` | `Composer\Util\Filesystem`                     |

##### `normalizePath` (`Composer\Util\Filesystem`)

|     % | Samples | Caller             | Location                              |
| ----: | ------: | ------------------ | ------------------------------------- |
| 57.9% |      11 | `getPathCode`      | `Composer\Autoload\AutoloadGenerator` |
| 42.1% |       8 | `findShortestPath` | `Composer\Util\Filesystem`            |

##### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |      14 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `isDir` (`SplFileInfo`)

|      % | Samples | Caller   | Location                                                   |
| -----: | ------: | -------- | ---------------------------------------------------------- |
| 100.0% |      13 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

##### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |      11 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `proc_open` (`<unknown>`)

|      % | Samples | Caller  | Location                            |
| -----: | ------: | ------- | ----------------------------------- |
| 100.0% |      10 | `start` | `Symfony\Component\Process\Process` |

##### `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |       9 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `__construct` (`RecursiveDirectoryIterator`)

|      % | Samples | Caller        | Location                                                       |
| -----: | ------: | ------------- | -------------------------------------------------------------- |
| 100.0% |       7 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `matchAll` (`Composer\Pcre\Preg`)

|     % | Samples | Caller                 | Location                                   |
| ----: | ------: | ---------------------- | ------------------------------------------ |
| 66.7% |       4 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                       |
| 33.3% |       2 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser` |

##### `peek` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | Samples | Caller       | Location                                    |
| ----: | ------: | ------------ | ------------------------------------------- |
| 83.3% |       5 | `skipString` | `Composer\ClassMapGenerator\PhpFileCleaner` |
| 16.7% |       1 | `skipToPhp`  | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `strpos` (`<unknown>`)

|     % | Samples | Caller           | Location                                       |
| ----: | ------: | ---------------- | ---------------------------------------------- |
| 33.3% |       2 | `normalizePath`  | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 33.3% |       2 | `normalizePath`  | `Composer\Util\Filesystem`                     |
| 33.3% |       2 | `isAbsolutePath` | `Composer\Util\Filesystem`                     |

##### `next` (`DirectoryIterator`)

|      % | Samples | Caller | Location                                                       |
| -----: | ------: | ------ | -------------------------------------------------------------- |
| 100.0% |       6 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `replaceCallback` (`Composer\Pcre\Preg`)

|     % | Samples | Caller          | Location                                       |
| ----: | ------: | --------------- | ---------------------------------------------- |
| 60.0% |       3 | `normalizePath` | `Composer\Util\Filesystem`                     |
| 40.0% |       2 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `skipToNewline` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Samples | Caller        | Location                                    |
| -----: | ------: | ------------- | ------------------------------------------- |
| 100.0% |       4 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `current` (`Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`)

|     % | Samples | Caller   | Location         |
| ----: | ------: | -------- | ---------------- |
| 75.0% |       3 | `next`   | `FilterIterator` |
| 25.0% |       1 | `rewind` | `FilterIterator` |

##### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |       4 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `stream_select` (`<unknown>`)

|      % | Samples | Caller         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |       4 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

##### `rewind` (`FilterIterator`)

|     % | Samples | Caller   | Location         |
| ----: | ------: | -------- | ---------------- |
| 75.0% |       3 | `next`   | `FilterIterator` |
| 25.0% |       1 | `rewind` | `FilterIterator` |

##### `explode` (`<unknown>`)

|     % | Samples | Caller          | Location                                       |
| ----: | ------: | --------------- | ---------------------------------------------- |
| 66.7% |       2 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 33.3% |       1 | `normalizePath` | `Composer\Util\Filesystem`                     |

##### `realpath` (`<unknown>`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |       3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `stream_get_contents` (`<unknown>`)

|      % | Samples | Caller            | Location                             |
| -----: | ------: | ----------------- | ------------------------------------ |
| 100.0% |       2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

##### `strtr` (`<unknown>`)

|     % | Samples | Caller          | Location                              |
| ----: | ------: | --------------- | ------------------------------------- |
| 50.0% |       1 | `normalizePath` | `Composer\Util\Filesystem`            |
| 50.0% |       1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `dirname` (`<unknown>`)

|      % | Samples | Caller             | Location                   |
| -----: | ------: | ------------------ | -------------------------- |
| 100.0% |       2 | `findShortestPath` | `Composer\Util\Filesystem` |

##### `__construct` (`SplFileInfo`)

|      % | Samples | Caller        | Location                               |
| -----: | ------: | ------------- | -------------------------------------- |
| 100.0% |       2 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |

##### `var_export` (`<unknown>`)

|      % | Samples | Caller          | Location                              |
| -----: | ------: | --------------- | ------------------------------------- |
| 100.0% |       2 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `load::Command/ShowCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       2 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `random_bytes` (`<unknown>`)

|      % | Samples | Caller                                            | Location                           |
| -----: | ------: | ------------------------------------------------- | ---------------------------------- |
| 100.0% |       1 | `{closure:Composer\Console\Application::doRun()}` | `Composer\Console\Application:349` |

##### `load::polyfill-intl-grapheme/bootstrap.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                                          |
| -----: | ------: | --------------------------------------------------------------------- | ------------------------------------------------- |
| 100.0% |       1 | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `ComposerAutoloaderInitComposerPhar1724333316:35` |

##### `load::console/Application.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::src/SignalHandler.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::console/Color.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::IO/ConsoleIO.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/Command.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/ConfigCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Package/PackageInterface.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/DumpAutoloadCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/RunScriptCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Helper/ProcessHelper.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Util/Filesystem.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::src/Preg.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/TypeConstraint.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Util/ProcessExecutor.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Http/CurlDownloader.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Util/RemoteFilesystem.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Version/VersionParser.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

### Total samples

Functions with the most samples collected within the function and its callees.

|      % | Samples | Function               | Location                                       |
| -----: | ------: | ---------------------- | ---------------------------------------------- |
| 100.0% |   1,819 | `main()`               | `<unknown>`                                    |
|  99.8% |   1,815 | `run`                  | `Symfony\Component\Console\Application`        |
|  99.8% |   1,815 | `run`                  | `Composer\Console\Application`                 |
|  99.7% |   1,813 | `doRun`                | `Composer\Console\Application`                 |
|  98.5% |   1,791 | `doRun`                | `Symfony\Component\Console\Application`        |
|  98.4% |   1,790 | `run`                  | `Symfony\Component\Console\Command\Command`    |
|  98.4% |   1,790 | `doRunCommand`         | `Symfony\Component\Console\Application`        |
|  95.5% |   1,738 | `dump`                 | `Composer\Autoload\AutoloadGenerator`          |
|  95.5% |   1,738 | `execute`              | `Composer\Command\DumpAutoloadCommand`         |
|  89.6% |   1,629 | `scanPaths`            | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  82.1% |   1,493 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser`     |
|  71.6% |   1,302 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  53.3% |     970 | `match`                | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  48.3% |     878 | `isMatchStrictGroups`  | `Composer\Pcre\Preg`                           |
|  40.5% |     736 | `matchStrictGroups`    | `Composer\Pcre\Preg`                           |
|  24.3% |     442 | `match`                | `Composer\Pcre\Preg`                           |
|   8.4% |     152 | `pregMatch`            | `Composer\Pcre\Preg`                           |
|   6.9% |     125 | `php_strip_whitespace` | `<unknown>`                                    |
|   5.3% |      97 | `getPathCode`          | `Composer\Autoload\AutoloadGenerator`          |
|   4.7% |      86 | `next`                 | `FilterIterator`                               |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Ours

|      % | Samples | Function              | Location                                       |
| -----: | ------: | --------------------- | ---------------------------------------------- |
| 100.0% |   1,819 | `main()`              | `<unknown>`                                    |
|  99.8% |   1,815 | `run`                 | `Symfony\Component\Console\Application`        |
|  99.8% |   1,815 | `run`                 | `Composer\Console\Application`                 |
|  99.7% |   1,813 | `doRun`               | `Composer\Console\Application`                 |
|  98.5% |   1,791 | `doRun`               | `Symfony\Component\Console\Application`        |
|  98.4% |   1,790 | `run`                 | `Symfony\Component\Console\Command\Command`    |
|  98.4% |   1,790 | `doRunCommand`        | `Symfony\Component\Console\Application`        |
|  95.5% |   1,738 | `dump`                | `Composer\Autoload\AutoloadGenerator`          |
|  95.5% |   1,738 | `execute`             | `Composer\Command\DumpAutoloadCommand`         |
|  89.6% |   1,629 | `scanPaths`           | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  82.1% |   1,493 | `findClasses`         | `Composer\ClassMapGenerator\PhpFileParser`     |
|  71.6% |   1,302 | `clean`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  53.3% |     970 | `match`               | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  48.3% |     878 | `isMatchStrictGroups` | `Composer\Pcre\Preg`                           |
|  40.5% |     736 | `matchStrictGroups`   | `Composer\Pcre\Preg`                           |
|  24.3% |     442 | `match`               | `Composer\Pcre\Preg`                           |
|   8.4% |     152 | `pregMatch`           | `Composer\Pcre\Preg`                           |
|   5.3% |      97 | `getPathCode`         | `Composer\Autoload\AutoloadGenerator`          |
|   3.4% |      61 | `findShortestPath`    | `Composer\Util\Filesystem`                     |
|   2.9% |      52 | `matchAll`            | `Composer\Pcre\Preg`                           |

##### Standard library

|    % | Samples | Function               | Location                     |
| ---: | ------: | ---------------------- | ---------------------------- |
| 6.9% |     125 | `php_strip_whitespace` | `<unknown>`                  |
| 4.7% |      86 | `next`                 | `FilterIterator`             |
| 3.2% |      59 | `preg_match`           | `<unknown>`                  |
| 2.5% |      45 | `preg_match_all`       | `<unknown>`                  |
| 1.0% |      19 | `substr`               | `<unknown>`                  |
| 0.7% |      13 | `isDir`                | `SplFileInfo`                |
| 0.5% |      10 | `proc_open`            | `<unknown>`                  |
| 0.4% |       8 | `getChildren`          | `RecursiveDirectoryIterator` |
| 0.4% |       7 | `__construct`          | `RecursiveDirectoryIterator` |
| 0.3% |       6 | `rewind`               | `FilterIterator`             |
| 0.3% |       6 | `strpos`               | `<unknown>`                  |
| 0.3% |       6 | `next`                 | `DirectoryIterator`          |
| 0.2% |       4 | `stream_select`        | `<unknown>`                  |
| 0.2% |       3 | `explode`              | `<unknown>`                  |
| 0.2% |       3 | `realpath`             | `<unknown>`                  |
| 0.1% |       2 | `stream_get_contents`  | `<unknown>`                  |
| 0.1% |       2 | `strtr`                | `<unknown>`                  |
| 0.1% |       2 | `dirname`              | `<unknown>`                  |
| 0.1% |       2 | `__construct`          | `SplFileInfo`                |
| 0.1% |       2 | `var_export`           | `<unknown>`                  |

##### Compiler

|    % | Samples | Function                                     | Location    |
| ---: | ------: | -------------------------------------------- | ----------- |
| 0.1% |       2 | `load::Command/ShowCommand.php`              | `<unknown>` |
| 0.1% |       1 | `load::polyfill-intl-grapheme/bootstrap.php` | `<unknown>` |
| 0.1% |       1 | `load::console/Application.php`              | `<unknown>` |
| 0.1% |       1 | `load::src/SignalHandler.php`                | `<unknown>` |
| 0.1% |       1 | `load::console/Color.php`                    | `<unknown>` |
| 0.1% |       1 | `load::IO/ConsoleIO.php`                     | `<unknown>` |
| 0.1% |       1 | `load::Command/Command.php`                  | `<unknown>` |
| 0.1% |       1 | `load::Command/ConfigCommand.php`            | `<unknown>` |
| 0.1% |       1 | `load::Package/PackageInterface.php`         | `<unknown>` |
| 0.1% |       1 | `load::Command/DumpAutoloadCommand.php`      | `<unknown>` |
| 0.1% |       1 | `load::Command/RunScriptCommand.php`         | `<unknown>` |
| 0.1% |       1 | `load::Helper/ProcessHelper.php`             | `<unknown>` |
| 0.1% |       1 | `load::Util/Filesystem.php`                  | `<unknown>` |
| 0.1% |       1 | `load::src/Preg.php`                         | `<unknown>` |
| 0.1% |       1 | `load::Constraints/TypeConstraint.php`       | `<unknown>` |
| 0.1% |       1 | `load::Util/ProcessExecutor.php`             | `<unknown>` |
| 0.1% |       1 | `load::Http/CurlDownloader.php`              | `<unknown>` |
| 0.1% |       1 | `load::Util/RemoteFilesystem.php`            | `<unknown>` |
| 0.1% |       1 | `load::Version/VersionParser.php`            | `<unknown>` |
| 0.1% |       1 | `load::Loader/ValidatingArrayLoader.php`     | `<unknown>` |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `run` (`Symfony\Component\Console\Application`)

|      % | Samples | Caller | Location                       |
| -----: | ------: | ------ | ------------------------------ |
| 100.0% |   1,815 | `run`  | `Composer\Console\Application` |

##### `run` (`Composer\Console\Application`)

|      % | Samples | Caller   | Location    |
| -----: | ------: | -------- | ----------- |
| 100.0% |   1,815 | `main()` | `<unknown>` |

##### `doRun` (`Composer\Console\Application`)

|      % | Samples | Caller | Location                                |
| -----: | ------: | ------ | --------------------------------------- |
| 100.0% |   1,813 | `run`  | `Symfony\Component\Console\Application` |

##### `doRun` (`Symfony\Component\Console\Application`)

|      % | Samples | Caller  | Location                       |
| -----: | ------: | ------- | ------------------------------ |
| 100.0% |   1,791 | `doRun` | `Composer\Console\Application` |

##### `run` (`Symfony\Component\Console\Command\Command`)

|      % | Samples | Caller         | Location                                |
| -----: | ------: | -------------- | --------------------------------------- |
| 100.0% |   1,790 | `doRunCommand` | `Symfony\Component\Console\Application` |

##### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Samples | Caller  | Location                                |
| -----: | ------: | ------- | --------------------------------------- |
| 100.0% |   1,790 | `doRun` | `Symfony\Component\Console\Application` |

##### `dump` (`Composer\Autoload\AutoloadGenerator`)

|      % | Samples | Caller    | Location                               |
| -----: | ------: | --------- | -------------------------------------- |
| 100.0% |   1,738 | `execute` | `Composer\Command\DumpAutoloadCommand` |

##### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Samples | Caller | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |   1,738 | `run`  | `Symfony\Component\Console\Command\Command` |

##### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |   1,629 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |   1,493 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|      % | Samples | Caller        | Location                                   |
| -----: | ------: | ------------- | ------------------------------------------ |
| 100.0% |   1,302 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | Samples | Caller        | Location                                    |
| ----: | ------: | ------------- | ------------------------------------------- |
| 99.9% |     969 | `clean`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.1% |       1 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Samples | Caller          | Location                                       |
| ----: | ------: | --------------- | ---------------------------------------------- |
| 96.1% |     844 | `match`         | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  2.6% |      23 | `normalizePath` | `Composer\Util\Filesystem`                     |
|  1.3% |      11 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `matchStrictGroups` (`Composer\Pcre\Preg`)

|      % | Samples | Caller                | Location             |
| -----: | ------: | --------------------- | -------------------- |
| 100.0% |     736 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

##### `match` (`Composer\Pcre\Preg`)

|     % | Samples | Caller              | Location             |
| ----: | ------: | ------------------- | -------------------- |
| 96.2% |     425 | `matchStrictGroups` | `Composer\Pcre\Preg` |
|  3.8% |      17 | `isMatch`           | `Composer\Pcre\Preg` |

##### `pregMatch` (`Composer\Pcre\Preg`)

|      % | Samples | Caller  | Location             |
| -----: | ------: | ------- | -------------------- |
| 100.0% |     152 | `match` | `Composer\Pcre\Preg` |

##### `php_strip_whitespace` (`<unknown>`)

|      % | Samples | Caller        | Location                                   |
| -----: | ------: | ------------- | ------------------------------------------ |
| 100.0% |     125 | `findClasses` | `Composer\ClassMapGenerator\PhpFileParser` |

##### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|      % | Samples | Caller | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |      97 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `next` (`FilterIterator`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |      86 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  86.0% |      74 | `next`      | `FilterIterator`                               |

##### `findShortestPath` (`Composer\Util\Filesystem`)

|      % | Samples | Caller        | Location                              |
| -----: | ------: | ------------- | ------------------------------------- |
| 100.0% |      61 | `getPathCode` | `Composer\Autoload\AutoloadGenerator` |

##### `preg_match` (`<unknown>`)

|     % | Samples | Caller       | Location                                                       |
| ----: | ------: | ------------ | -------------------------------------------------------------- |
| 96.6% |      57 | `pregMatch`  | `Composer\Pcre\Preg`                                           |
|  3.4% |       2 | `isAccepted` | `Symfony\Component\Finder\Iterator\MultiplePcreFilterIterator` |

##### `matchAll` (`Composer\Pcre\Preg`)

|     % | Samples | Caller                 | Location                                   |
| ----: | ------: | ---------------------- | ------------------------------------------ |
| 80.8% |      42 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                       |
| 19.2% |      10 | `findClasses`          | `Composer\ClassMapGenerator\PhpFileParser` |

##### `preg_match_all` (`<unknown>`)

|      % | Samples | Caller     | Location             |
| -----: | ------: | ---------- | -------------------- |
| 100.0% |      45 | `matchAll` | `Composer\Pcre\Preg` |

##### `substr` (`<unknown>`)

|     % | Samples | Caller          | Location                                       |
| ----: | ------: | --------------- | ---------------------------------------------- |
| 89.5% |      17 | `clean`         | `Composer\ClassMapGenerator\PhpFileCleaner`    |
|  5.3% |       1 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  5.3% |       1 | `normalizePath` | `Composer\Util\Filesystem`                     |

##### `isDir` (`SplFileInfo`)

|      % | Samples | Caller   | Location                                                   |
| -----: | ------: | -------- | ---------------------------------------------------------- |
| 100.0% |      13 | `accept` | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator` |

##### `proc_open` (`<unknown>`)

|      % | Samples | Caller  | Location                            |
| -----: | ------: | ------- | ----------------------------------- |
| 100.0% |      10 | `start` | `Symfony\Component\Process\Process` |

##### `getChildren` (`RecursiveDirectoryIterator`)

|      % | Samples | Caller        | Location                                                       |
| -----: | ------: | ------------- | -------------------------------------------------------------- |
| 100.0% |       8 | `getChildren` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `__construct` (`RecursiveDirectoryIterator`)

|      % | Samples | Caller        | Location                                                       |
| -----: | ------: | ------------- | -------------------------------------------------------------- |
| 100.0% |       7 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `rewind` (`FilterIterator`)

|     % | Samples | Caller      | Location                                       |
| ----: | ------: | ----------- | ---------------------------------------------- |
| 66.7% |       4 | `next`      | `FilterIterator`                               |
| 33.3% |       2 | `rewind`    | `FilterIterator`                               |
| 33.3% |       2 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `strpos` (`<unknown>`)

|     % | Samples | Caller           | Location                                       |
| ----: | ------: | ---------------- | ---------------------------------------------- |
| 33.3% |       2 | `normalizePath`  | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 33.3% |       2 | `normalizePath`  | `Composer\Util\Filesystem`                     |
| 33.3% |       2 | `isAbsolutePath` | `Composer\Util\Filesystem`                     |

##### `next` (`DirectoryIterator`)

|      % | Samples | Caller | Location                                                       |
| -----: | ------: | ------ | -------------------------------------------------------------- |
| 100.0% |       6 | `next` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `stream_select` (`<unknown>`)

|      % | Samples | Caller         | Location                                    |
| -----: | ------: | -------------- | ------------------------------------------- |
| 100.0% |       4 | `readAndWrite` | `Symfony\Component\Process\Pipes\UnixPipes` |

##### `explode` (`<unknown>`)

|     % | Samples | Caller          | Location                                       |
| ----: | ------: | --------------- | ---------------------------------------------- |
| 66.7% |       2 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
| 33.3% |       1 | `normalizePath` | `Composer\Util\Filesystem`                     |

##### `realpath` (`<unknown>`)

|      % | Samples | Caller      | Location                                       |
| -----: | ------: | ----------- | ---------------------------------------------- |
| 100.0% |       3 | `scanPaths` | `Composer\ClassMapGenerator\ClassMapGenerator` |

##### `stream_get_contents` (`<unknown>`)

|      % | Samples | Caller            | Location                             |
| -----: | ------: | ----------------- | ------------------------------------ |
| 100.0% |       2 | `readFromProcess` | `Symfony\Component\Console\Terminal` |

##### `strtr` (`<unknown>`)

|     % | Samples | Caller          | Location                              |
| ----: | ------: | --------------- | ------------------------------------- |
| 50.0% |       1 | `normalizePath` | `Composer\Util\Filesystem`            |
| 50.0% |       1 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `dirname` (`<unknown>`)

|      % | Samples | Caller             | Location                   |
| -----: | ------: | ------------------ | -------------------------- |
| 100.0% |       2 | `findShortestPath` | `Composer\Util\Filesystem` |

##### `__construct` (`SplFileInfo`)

|      % | Samples | Caller        | Location                               |
| -----: | ------: | ------------- | -------------------------------------- |
| 100.0% |       2 | `__construct` | `Symfony\Component\Finder\SplFileInfo` |

##### `var_export` (`<unknown>`)

|      % | Samples | Caller          | Location                              |
| -----: | ------: | --------------- | ------------------------------------- |
| 100.0% |       2 | `getStaticFile` | `Composer\Autoload\AutoloadGenerator` |

##### `load::Command/ShowCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       2 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::polyfill-intl-grapheme/bootstrap.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                                          |
| -----: | ------: | --------------------------------------------------------------------- | ------------------------------------------------- |
| 100.0% |       1 | `{closure:ComposerAutoloaderInitComposerPhar1724333316::getLoader()}` | `ComposerAutoloaderInitComposerPhar1724333316:35` |

##### `load::console/Application.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::src/SignalHandler.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::console/Color.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::IO/ConsoleIO.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/Command.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/ConfigCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Package/PackageInterface.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/DumpAutoloadCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Command/RunScriptCommand.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Helper/ProcessHelper.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Util/Filesystem.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::src/Preg.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Constraints/TypeConstraint.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Util/ProcessExecutor.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Http/CurlDownloader.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Util/RemoteFilesystem.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Version/VersionParser.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

##### `load::Loader/ValidatingArrayLoader.php` (`<unknown>`)

|      % | Samples | Caller                                                                | Location                            |
| -----: | ------: | --------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |       1 | `{closure:Composer\Autoload\ClassLoader::initializeIncludeClosure()}` | `Composer\Autoload\ClassLoader:575` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `main()` (`<unknown>`)

|     % | Samples | Callee            | Location                                  |
| ----: | ------: | ----------------- | ----------------------------------------- |
| 99.8% |   1,815 | `run`             | `Composer\Console\Application`            |
|  0.1% |       1 | `includeIfExists` | `<unknown>`                               |
|  0.1% |       1 | `loadClass`       | `Composer\Autoload\ClassLoader`           |
|  0.1% |       1 | `__construct`     | `Composer\Console\Application`            |
|  0.1% |       1 | `__construct`     | `Symfony\Component\Console\Output\Output` |

##### `run` (`Symfony\Component\Console\Application`)

|     % | Samples | Callee      | Location                             |
| ----: | ------: | ----------- | ------------------------------------ |
| 99.9% |   1,813 | `doRun`     | `Composer\Console\Application`       |
|  0.1% |       1 | `getHeight` | `Symfony\Component\Console\Terminal` |
|  0.1% |       1 | `getWidth`  | `Symfony\Component\Console\Terminal` |

##### `run` (`Composer\Console\Application`)

|      % | Samples | Callee | Location                                |
| -----: | ------: | ------ | --------------------------------------- |
| 100.0% |   1,815 | `run`  | `Symfony\Component\Console\Application` |

##### `doRun` (`Composer\Console\Application`)

|     % | Samples | Callee      | Location                                |
| ----: | ------: | ----------- | --------------------------------------- |
| 98.8% |   1,791 | `doRun`     | `Symfony\Component\Console\Application` |
|  1.0% |      19 | `find`      | `Symfony\Component\Console\Application` |
|  0.1% |       2 | `loadClass` | `Composer\Autoload\ClassLoader`         |
|  0.1% |       1 | `call`      | `Composer\Util\Silencer`                |

##### `doRun` (`Symfony\Component\Console\Application`)

|     % | Samples | Callee         | Location                                |
| ----: | ------: | -------------- | --------------------------------------- |
| 99.9% |   1,790 | `doRunCommand` | `Symfony\Component\Console\Application` |
|  0.1% |       1 | `find`         | `Symfony\Component\Console\Application` |

##### `run` (`Symfony\Component\Console\Command\Command`)

|     % | Samples | Callee                       | Location                                    |
| ----: | ------: | ---------------------------- | ------------------------------------------- |
| 97.1% |   1,738 | `execute`                    | `Composer\Command\DumpAutoloadCommand`      |
|  2.8% |      51 | `initialize`                 | `Composer\Command\BaseCommand`              |
|  0.1% |       1 | `mergeApplicationDefinition` | `Symfony\Component\Console\Command\Command` |

##### `doRunCommand` (`Symfony\Component\Console\Application`)

|      % | Samples | Callee | Location                                    |
| -----: | ------: | ------ | ------------------------------------------- |
| 100.0% |   1,790 | `run`  | `Symfony\Component\Console\Command\Command` |

##### `dump` (`Composer\Autoload\AutoloadGenerator`)

|     % | Samples | Callee                      | Location                                       |
| ----: | ------: | --------------------------- | ---------------------------------------------- |
| 93.7% |   1,629 | `scanPaths`                 | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  5.6% |      97 | `getPathCode`               | `Composer\Autoload\AutoloadGenerator`          |
|  0.3% |       5 | `getStaticFile`             | `Composer\Autoload\AutoloadGenerator`          |
|  0.1% |       2 | `filePutContentsIfModified` | `Composer\Util\Filesystem`                     |
|  0.1% |       1 | `findShortestPathCode`      | `Composer\Util\Filesystem`                     |

##### `execute` (`Composer\Command\DumpAutoloadCommand`)

|      % | Samples | Callee | Location                              |
| -----: | ------: | ------ | ------------------------------------- |
| 100.0% |   1,738 | `dump` | `Composer\Autoload\AutoloadGenerator` |

##### `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)

|     % | Samples | Callee          | Location                                       |
| ----: | ------: | --------------- | ---------------------------------------------- |
| 91.7% |   1,493 | `findClasses`   | `Composer\ClassMapGenerator\PhpFileParser`     |
|  5.3% |      86 | `next`          | `FilterIterator`                               |
|  1.7% |      28 | `normalizePath` | `Composer\ClassMapGenerator\ClassMapGenerator` |
|  0.2% |       3 | `realpath`      | `<unknown>`                                    |
|  0.1% |       2 | `rewind`        | `FilterIterator`                               |

##### `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`)

|     % | Samples | Callee                 | Location                                    |
| ----: | ------: | ---------------------- | ------------------------------------------- |
| 87.2% |   1,302 | `clean`                | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  8.4% |     125 | `php_strip_whitespace` | `<unknown>`                                 |
|  2.9% |      44 | `matchAllStrictGroups` | `Composer\Pcre\Preg`                        |
|  0.7% |      10 | `matchAll`             | `Composer\Pcre\Preg`                        |
|  0.1% |       1 | `getExtraTypes`        | `Composer\ClassMapGenerator\PhpFileParser`  |

##### `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | Samples | Callee        | Location                                    |
| ----: | ------: | ------------- | ------------------------------------------- |
| 74.4% |     969 | `match`       | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  3.5% |      46 | `skipString`  | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  1.3% |      17 | `substr`      | `<unknown>`                                 |
|  0.5% |       7 | `skipHeredoc` | `Composer\ClassMapGenerator\PhpFileCleaner` |
|  0.2% |       3 | `skipToPhp`   | `Composer\ClassMapGenerator\PhpFileCleaner` |

##### `match` (`Composer\ClassMapGenerator\PhpFileCleaner`)

|     % | Samples | Callee                | Location             |
| ----: | ------: | --------------------- | -------------------- |
| 87.0% |     844 | `isMatchStrictGroups` | `Composer\Pcre\Preg` |

##### `isMatchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Samples | Callee              | Location             |
| ----: | ------: | ------------------- | -------------------- |
| 83.8% |     736 | `matchStrictGroups` | `Composer\Pcre\Preg` |

##### `matchStrictGroups` (`Composer\Pcre\Preg`)

|     % | Samples | Callee                  | Location             |
| ----: | ------: | ----------------------- | -------------------- |
| 57.7% |     425 | `match`                 | `Composer\Pcre\Preg` |
|  4.6% |      34 | `enforceNonNullMatches` | `Composer\Pcre\Preg` |

##### `match` (`Composer\Pcre\Preg`)

|     % | Samples | Callee               | Location             |
| ----: | ------: | -------------------- | -------------------- |
| 34.4% |     152 | `pregMatch`          | `Composer\Pcre\Preg` |
|  6.1% |      27 | `checkOffsetCapture` | `Composer\Pcre\Preg` |

##### `pregMatch` (`Composer\Pcre\Preg`)

|     % | Samples | Callee       | Location    |
| ----: | ------: | ------------ | ----------- |
| 37.5% |      57 | `preg_match` | `<unknown>` |

##### `getPathCode` (`Composer\Autoload\AutoloadGenerator`)

|     % | Samples | Callee             | Location                   |
| ----: | ------: | ------------------ | -------------------------- |
| 62.9% |      61 | `findShortestPath` | `Composer\Util\Filesystem` |
| 28.9% |      28 | `normalizePath`    | `Composer\Util\Filesystem` |
|  4.1% |       4 | `isAbsolutePath`   | `Composer\Util\Filesystem` |

##### `next` (`FilterIterator`)

|     % | Samples | Callee        | Location                                                           |
| ----: | ------: | ------------- | ------------------------------------------------------------------ |
| 86.0% |      74 | `next`        | `FilterIterator`                                                   |
| 16.3% |      14 | `accept`      | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`         |
| 11.6% |      10 | `getChildren` | `Symfony\Component\Finder\Iterator\ExcludeDirectoryFilterIterator` |
|  9.3% |       8 | `next`        | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator`     |
|  7.0% |       6 | `accept`      | `Symfony\Component\Finder\Iterator\PathFilterIterator`             |

##### `findShortestPath` (`Composer\Util\Filesystem`)

|     % | Samples | Callee           | Location                   |
| ----: | ------: | ---------------- | -------------------------- |
| 36.1% |      22 | `normalizePath`  | `Composer\Util\Filesystem` |
| 24.6% |      15 | `isMatch`        | `Composer\Pcre\Preg`       |
|  3.3% |       2 | `dirname`        | `<unknown>`                |
|  1.6% |       1 | `isAbsolutePath` | `Composer\Util\Filesystem` |

##### `matchAll` (`Composer\Pcre\Preg`)

|     % | Samples | Callee           | Location    |
| ----: | ------: | ---------------- | ----------- |
| 86.5% |      45 | `preg_match_all` | `<unknown>` |
|  1.9% |       1 | `is_int`         | `<unknown>` |

##### `getChildren` (`RecursiveDirectoryIterator`)

|     % | Samples | Callee        | Location                                                       |
| ----: | ------: | ------------- | -------------------------------------------------------------- |
| 87.5% |       7 | `__construct` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |

##### `rewind` (`FilterIterator`)

|     % | Samples | Callee    | Location                                                       |
| ----: | ------: | --------- | -------------------------------------------------------------- |
| 33.3% |       2 | `rewind`  | `FilterIterator`                                               |
| 16.7% |       1 | `current` | `Symfony\Component\Finder\Iterator\RecursiveDirectoryIterator` |
| 16.7% |       1 | `accept`  | `Symfony\Component\Finder\Iterator\FileTypeFilterIterator`     |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `dump` (`Composer\Autoload\AutoloadGenerator`) ← `execute` (`Composer\Command\DumpAutoloadCommand`) ← `run` (`Symfony\Component\Console\Command\Command`) ← `doRunCommand` (`Symfony\Component\Console\Application`) ← `doRun` ← `doRun` (`Composer\Console\Application`) ← `run` (`Symfony\Component\Console\Application`) ← `run` (`Composer\Console\Application`) ← `main()`

|     % | Samples | Call stack                                                                                                                                                                                                                                                                                              |
| ----: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14.6% |     265 | `matchStrictGroups` (`Composer\Pcre\Preg`) ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                        |
| 14.1% |     257 | `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                                       |
| 13.3% |     242 | `match` (`Composer\Pcre\Preg`) ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                              |
|  7.6% |     138 | `isMatchStrictGroups` (`Composer\Pcre\Preg`) ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                              |
|  6.9% |     126 | `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                             |
|  6.9% |     125 | `php_strip_whitespace` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                                                                      |
|  4.8% |      88 | `pregMatch` (`Composer\Pcre\Preg`) ← `match` ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                |
|  3.0% |      54 | `preg_match` ← `pregMatch` (`Composer\Pcre\Preg`) ← `match` ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`) |
|  2.3% |      41 | `skipString` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                        |
|  2.0% |      37 | `preg_match_all` ← `matchAll` (`Composer\Pcre\Preg`) ← `matchAllStrictGroups` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                               |
|  1.9% |      34 | `enforceNonNullMatches` (`Composer\Pcre\Preg`) ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)              |
|  1.2% |      22 | `checkOffsetCapture` (`Composer\Pcre\Preg`) ← `match` ← `matchStrictGroups` ← `isMatchStrictGroups` ← `match` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `clean` ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)       |
|  1.2% |      21 | `findShortestPath` (`Composer\Util\Filesystem`) ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`)                                                                                                                                                                                                 |
|  0.9% |      17 | `substr` ← `clean` (`Composer\ClassMapGenerator\PhpFileCleaner`) ← `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                            |
|  0.8% |      14 | `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                                                                                                                                                            |
|  0.7% |      12 | `isDir` (`SplFileInfo`) ← `accept` (`Symfony\Component\Finder\Iterator\FileTypeFilterIterator`) ← `next` (`FilterIterator`) ← `next` ← `next` ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                            |
|  0.6% |      11 | `findClasses` (`Composer\ClassMapGenerator\PhpFileParser`) ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                                                                                               |
|  0.6% |      11 | `normalizePath` (`Composer\Util\Filesystem`) ← `getPathCode` (`Composer\Autoload\AutoloadGenerator`)                                                                                                                                                                                                    |
|  0.5% |       9 | `next` (`FilterIterator`) ← `next` ← `next` ← `next` ← `scanPaths` (`Composer\ClassMapGenerator\ClassMapGenerator`)                                                                                                                                                                                     |
|  0.5% |       9 | `normalizePath` (`Composer\ClassMapGenerator\ClassMapGenerator`) ← `scanPaths`                                                                                                                                                                                                                          |
