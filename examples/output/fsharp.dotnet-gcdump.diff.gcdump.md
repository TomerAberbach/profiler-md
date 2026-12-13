# Heap snapshot diff

Held 886 KiB → 885 KiB (-664 B, -0.1%) over 18,624 → 18,656 nodes and 27,732 → 27,762 edges, including 33.2 KiB from 612 unreachable nodes.

| Category           | Change |      Delta |             % |              Size |           Nodes |
| ------------------ | -----: | ---------: | ------------: | ----------------: | --------------: |
| Object             |  +0.1% |     +408 B | 55.2% → 55.3% |           489 KiB | 11,941 → 11,958 |
| String             |   0.0% |        0 B |         28.3% |           251 KiB |           4,935 |
| Array              |  -0.8% | -1.046 KiB | 14.6% → 14.5% | 129 KiB → 128 KiB |       672 → 670 |
| Object shape       |   0.0% |        0 B |          1.8% |          16.3 KiB |             417 |
| Number             |   0.0% |        0 B |         <0.1% |             408 B |              17 |
| Regular expression |   0.0% |        0 B |         <0.1% |             176 B |               2 |
| Synthetic          |      — |        0 B |          0.0% |               0 B |       640 → 657 |

## Largest constructors

### Self size

#### Regressions

Constructors with the largest increase in instance bytes, excluding referenced nodes. Categories account for at least 1.0% of self size on the base or the current side.

##### Object

| Change | Delta |            % |       Size | Instances | Constructor                  | Location |
| -----: | ----: | -----------: | ---------: | --------: | ---------------------------- | -------- |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `appSettingsName@476-1`      | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `appSettingsName@476-2`      | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `appSettingsName@478-3`      | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isAppSettingsCSV@303-1`     | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isExactlyOnce@304-1`        | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isExactlyOnce@304-2`        | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isExplicitSubCommand@311-1` | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isGatherAll@308-1`          | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isGatherUnrecognized@373-1` | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isHidden@310-1`             | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isInherited@307-1`          | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isMandatory@305-1`          | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isMandatory@305-2`          | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isNoCommandLine@302-1`      | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isNoCommandLine@302-2`      | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isRest@309-1`               | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isUnique@306-1`             | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isUnique@306-2`             | `Argu`   |

#### Improvements

Constructors with the largest decrease in instance bytes, excluding referenced nodes. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |  Delta |            % |                Size | Instances | Constructor             | Location                 |
| ------: | -----: | -----------: | ------------------: | --------: | ----------------------- | ------------------------ |
|   -8.8% | -536 B |  0.7% → 0.6% | 5.96 KiB → 5.44 KiB |   56 → 55 | `System.Byte[]`         | `System.Private.CoreLib` |
|  -29.1% | -536 B |  0.2% → 0.1% |  1.8 KiB → 1.28 KiB |   11 → 10 | `System.Char[]`         | `System.Private.CoreLib` |
| removed |  -24 B | <0.1% → 0.0% |          24 B → 0 B |     1 → 0 | `appSettingsName@478-1` | `Argu`                   |

##### Object

|  Change | Delta |            % |       Size | Instances | Constructor             | Location |
| ------: | ----: | -----------: | ---------: | --------: | ----------------------- | -------- |
| removed | -24 B | <0.1% → 0.0% | 24 B → 0 B |     1 → 0 | `appSettingsName@478-1` | `Argu`   |

##### Array

| Change |  Delta |           % |                Size | Instances | Constructor     | Location                 |
| -----: | -----: | ----------: | ------------------: | --------: | --------------- | ------------------------ |
|  -8.8% | -536 B | 0.7% → 0.6% | 5.96 KiB → 5.44 KiB |   56 → 55 | `System.Byte[]` | `System.Private.CoreLib` |
| -29.1% | -536 B | 0.2% → 0.1% |  1.8 KiB → 1.28 KiB |   11 → 10 | `System.Char[]` | `System.Private.CoreLib` |

#### Retainer paths

Retainer paths with the largest change in contribution to each constructor's self size.

##### `appSettingsName@476-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                    |
| -----: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `appSettingsName@476-1 ← [static var appSettingsName@476-1.@_instance]` |

##### `appSettingsName@476-2` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                    |
| -----: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `appSettingsName@476-2 ← [static var appSettingsName@476-2.@_instance]` |

##### `appSettingsName@478-3` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                    |
| -----: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `appSettingsName@478-3 ← [static var appSettingsName@478-3.@_instance]` |

##### `isAppSettingsCSV@303-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                      |
| -----: | ----: | ------------: | ---------: | ----: | ------------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isAppSettingsCSV@303-1 ← [static var isAppSettingsCSV@303-1.@_instance]` |

##### `isExactlyOnce@304-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                |
| -----: | ----: | ------------: | ---------: | ----: | ------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isExactlyOnce@304-1 ← [static var isExactlyOnce@304-1.@_instance]` |

##### `isExactlyOnce@304-2` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                |
| -----: | ----: | ------------: | ---------: | ----: | ------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isExactlyOnce@304-2 ← [static var isExactlyOnce@304-2.@_instance]` |

##### `isExplicitSubCommand@311-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                              |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isExplicitSubCommand@311-1 ← [static var isExplicitSubCommand@311-1.@_instance]` |

##### `isGatherAll@308-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                            |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isGatherAll@308-1 ← [static var isGatherAll@308-1.@_instance]` |

##### `isGatherUnrecognized@373-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                              |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isGatherUnrecognized@373-1 ← [static var isGatherUnrecognized@373-1.@_instance]` |

##### `isHidden@310-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                      |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isHidden@310-1 ← [static var isHidden@310-1.@_instance]` |

##### `isInherited@307-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                            |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isInherited@307-1 ← [static var isInherited@307-1.@_instance]` |

##### `isMandatory@305-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                            |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isMandatory@305-1 ← [static var isMandatory@305-1.@_instance]` |

##### `isMandatory@305-2` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                            |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isMandatory@305-2 ← [static var isMandatory@305-2.@_instance]` |

##### `isNoCommandLine@302-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                    |
| -----: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isNoCommandLine@302-1 ← [static var isNoCommandLine@302-1.@_instance]` |

##### `isNoCommandLine@302-2` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                    |
| -----: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isNoCommandLine@302-2 ← [static var isNoCommandLine@302-2.@_instance]` |

##### `isRest@309-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                  |
| -----: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isRest@309-1 ← [static var isRest@309-1.@_instance]` |

##### `isUnique@306-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                      |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isUnique@306-1 ← [static var isUnique@306-1.@_instance]` |

##### `isUnique@306-2` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                      |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isUnique@306-2 ← [static var isUnique@306-2.@_instance]` |

##### `System.Byte[]` (`System.Private.CoreLib`)

|  Change |  Delta |           % |        Size | Nodes | Path                                                                                   |
| ------: | -----: | ----------: | ----------: | ----: | -------------------------------------------------------------------------------------- |
| removed | -536 B | 8.8% → 0.0% | 536 B → 0 B | 1 → 0 | `System.Byte[] ← ThreadLocalArray<System.Byte>[] ← System.Object[] ← [strong Handles]` |

##### `System.Char[]` (`System.Private.CoreLib`)

|  Change |  Delta |            % |        Size | Nodes | Path                                                                                   |
| ------: | -----: | -----------: | ----------: | ----: | -------------------------------------------------------------------------------------- |
| removed | -536 B | 29.1% → 0.0% | 536 B → 0 B | 1 → 0 | `System.Char[] ← ThreadLocalArray<System.Char>[] ← System.Object[] ← [strong Handles]` |

##### `appSettingsName@478-1` (`Argu`)

|  Change | Delta |             % |       Size | Nodes | Path                                                                    |
| ------: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------------------------- |
| removed | -24 B | 100.0% → 0.0% | 24 B → 0 B | 1 → 0 | `appSettingsName@478-1 ← [static var appSettingsName@478-1.@_instance]` |

### Retained size

#### Regressions

Constructors with the largest increase in instance bytes, including nodes only the instances keep alive. Categories account for at least 1.0% of self size on the base or the current side.

##### Object

| Change | Delta |            % |       Size | Instances | Constructor                  | Location |
| -----: | ----: | -----------: | ---------: | --------: | ---------------------------- | -------- |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `appSettingsName@476-1`      | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `appSettingsName@476-2`      | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `appSettingsName@478-3`      | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isAppSettingsCSV@303-1`     | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isExactlyOnce@304-1`        | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isExactlyOnce@304-2`        | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isExplicitSubCommand@311-1` | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isGatherAll@308-1`          | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isGatherUnrecognized@373-1` | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isHidden@310-1`             | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isInherited@307-1`          | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isMandatory@305-1`          | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isMandatory@305-2`          | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isNoCommandLine@302-1`      | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isNoCommandLine@302-2`      | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isRest@309-1`               | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isUnique@306-1`             | `Argu`   |
|    new | +24 B | 0.0% → <0.1% | 0 B → 24 B |     0 → 1 | `isUnique@306-2`             | `Argu`   |

#### Improvements

Constructors with the largest decrease in instance bytes, including nodes only the instances keep alive. Categories account for at least 1.0% of self size on the base or the current side.

|  Change |      Delta |            % |                Size | Instances | Constructor                       | Location                 |
| ------: | ---------: | -----------: | ------------------: | --------: | --------------------------------- | ------------------------ |
|   -1.3% | -1.046 KiB |  9.1% → 9.0% | 80.7 KiB → 79.7 KiB |        31 | `System.Object[]`                 | `System.Private.CoreLib` |
|   -8.8% |     -536 B |  0.7% → 0.6% | 5.96 KiB → 5.44 KiB |   56 → 55 | `System.Byte[]`                   | `System.Private.CoreLib` |
|  -29.1% |     -536 B |  0.2% → 0.1% |  1.8 KiB → 1.28 KiB |   11 → 10 | `System.Char[]`                   | `System.Private.CoreLib` |
|  -54.0% |     -536 B |         0.1% |       992 B → 456 B |         1 | `ThreadLocalArray<System.Byte>[]` | `System.Private.CoreLib` |
|  -54.0% |     -536 B |         0.1% |       992 B → 456 B |         1 | `ThreadLocalArray<System.Char>[]` | `System.Private.CoreLib` |
| removed |      -24 B | <0.1% → 0.0% |          24 B → 0 B |     1 → 0 | `appSettingsName@478-1`           | `Argu`                   |

##### Object

|  Change | Delta |            % |       Size | Instances | Constructor             | Location |
| ------: | ----: | -----------: | ---------: | --------: | ----------------------- | -------- |
| removed | -24 B | <0.1% → 0.0% | 24 B → 0 B |     1 → 0 | `appSettingsName@478-1` | `Argu`   |

##### Array

| Change |      Delta |           % |                Size | Instances | Constructor                       | Location                 |
| -----: | ---------: | ----------: | ------------------: | --------: | --------------------------------- | ------------------------ |
|  -1.3% | -1.046 KiB | 9.1% → 9.0% | 80.7 KiB → 79.7 KiB |        31 | `System.Object[]`                 | `System.Private.CoreLib` |
|  -8.8% |     -536 B | 0.7% → 0.6% | 5.96 KiB → 5.44 KiB |   56 → 55 | `System.Byte[]`                   | `System.Private.CoreLib` |
| -29.1% |     -536 B | 0.2% → 0.1% |  1.8 KiB → 1.28 KiB |   11 → 10 | `System.Char[]`                   | `System.Private.CoreLib` |
| -54.0% |     -536 B |        0.1% |       992 B → 456 B |         1 | `ThreadLocalArray<System.Byte>[]` | `System.Private.CoreLib` |
| -54.0% |     -536 B |        0.1% |       992 B → 456 B |         1 | `ThreadLocalArray<System.Char>[]` | `System.Private.CoreLib` |

#### Retainer paths

Retainer paths with the largest change in contribution to each constructor's retained size.

##### `appSettingsName@476-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                    |
| -----: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `appSettingsName@476-1 ← [static var appSettingsName@476-1.@_instance]` |

##### `appSettingsName@476-2` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                    |
| -----: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `appSettingsName@476-2 ← [static var appSettingsName@476-2.@_instance]` |

##### `appSettingsName@478-3` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                    |
| -----: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `appSettingsName@478-3 ← [static var appSettingsName@478-3.@_instance]` |

##### `isAppSettingsCSV@303-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                      |
| -----: | ----: | ------------: | ---------: | ----: | ------------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isAppSettingsCSV@303-1 ← [static var isAppSettingsCSV@303-1.@_instance]` |

##### `isExactlyOnce@304-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                |
| -----: | ----: | ------------: | ---------: | ----: | ------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isExactlyOnce@304-1 ← [static var isExactlyOnce@304-1.@_instance]` |

##### `isExactlyOnce@304-2` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                |
| -----: | ----: | ------------: | ---------: | ----: | ------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isExactlyOnce@304-2 ← [static var isExactlyOnce@304-2.@_instance]` |

##### `isExplicitSubCommand@311-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                              |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isExplicitSubCommand@311-1 ← [static var isExplicitSubCommand@311-1.@_instance]` |

##### `isGatherAll@308-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                            |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isGatherAll@308-1 ← [static var isGatherAll@308-1.@_instance]` |

##### `isGatherUnrecognized@373-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                              |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isGatherUnrecognized@373-1 ← [static var isGatherUnrecognized@373-1.@_instance]` |

##### `isHidden@310-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                      |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isHidden@310-1 ← [static var isHidden@310-1.@_instance]` |

##### `isInherited@307-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                            |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isInherited@307-1 ← [static var isInherited@307-1.@_instance]` |

##### `isMandatory@305-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                            |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isMandatory@305-1 ← [static var isMandatory@305-1.@_instance]` |

##### `isMandatory@305-2` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                            |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isMandatory@305-2 ← [static var isMandatory@305-2.@_instance]` |

##### `isNoCommandLine@302-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                    |
| -----: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isNoCommandLine@302-1 ← [static var isNoCommandLine@302-1.@_instance]` |

##### `isNoCommandLine@302-2` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                                    |
| -----: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isNoCommandLine@302-2 ← [static var isNoCommandLine@302-2.@_instance]` |

##### `isRest@309-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                  |
| -----: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isRest@309-1 ← [static var isRest@309-1.@_instance]` |

##### `isUnique@306-1` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                      |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isUnique@306-1 ← [static var isUnique@306-1.@_instance]` |

##### `isUnique@306-2` (`Argu`)

| Change | Delta |             % |       Size | Nodes | Path                                                      |
| -----: | ----: | ------------: | ---------: | ----: | --------------------------------------------------------- |
|    new | +24 B | 0.0% → 100.0% | 0 B → 24 B | 0 → 1 | `isUnique@306-2 ← [static var isUnique@306-2.@_instance]` |

##### `System.Object[]` (`System.Private.CoreLib`)

| Change |      Delta |             % |                Size | Nodes | Path                                 |
| -----: | ---------: | ------------: | ------------------: | ----: | ------------------------------------ |
|  -1.5% | -1.046 KiB | 87.4% → 87.2% | 70.6 KiB → 69.5 KiB |    11 | `System.Object[] ← [strong Handles]` |

##### `System.Byte[]` (`System.Private.CoreLib`)

|  Change |  Delta |           % |        Size | Nodes | Path                                                                                   |
| ------: | -----: | ----------: | ----------: | ----: | -------------------------------------------------------------------------------------- |
| removed | -536 B | 8.8% → 0.0% | 536 B → 0 B | 1 → 0 | `System.Byte[] ← ThreadLocalArray<System.Byte>[] ← System.Object[] ← [strong Handles]` |

##### `System.Char[]` (`System.Private.CoreLib`)

|  Change |  Delta |            % |        Size | Nodes | Path                                                                                   |
| ------: | -----: | -----------: | ----------: | ----: | -------------------------------------------------------------------------------------- |
| removed | -536 B | 29.1% → 0.0% | 536 B → 0 B | 1 → 0 | `System.Char[] ← ThreadLocalArray<System.Char>[] ← System.Object[] ← [strong Handles]` |

##### `ThreadLocalArray<System.Byte>[]` (`System.Private.CoreLib`)

| Change |  Delta |      % |          Size | Nodes | Path                                                                   |
| -----: | -----: | -----: | ------------: | ----: | ---------------------------------------------------------------------- |
| -54.0% | -536 B | 100.0% | 992 B → 456 B |     1 | `ThreadLocalArray<System.Byte>[] ← System.Object[] ← [strong Handles]` |

##### `ThreadLocalArray<System.Char>[]` (`System.Private.CoreLib`)

| Change |  Delta |      % |          Size | Nodes | Path                                                                   |
| -----: | -----: | -----: | ------------: | ----: | ---------------------------------------------------------------------- |
| -54.0% | -536 B | 100.0% | 992 B → 456 B |     1 | `ThreadLocalArray<System.Char>[] ← System.Object[] ← [strong Handles]` |

##### `appSettingsName@478-1` (`Argu`)

|  Change | Delta |             % |       Size | Nodes | Path                                                                    |
| ------: | ----: | ------------: | ---------: | ----: | ----------------------------------------------------------------------- |
| removed | -24 B | 100.0% → 0.0% | 24 B → 0 B | 1 → 0 | `appSettingsName@478-1 ← [static var appSettingsName@478-1.@_instance]` |
