# Heap snapshot diff

Held 13.4 MiB → 13 MiB (-359.266 KiB, -2.6%) over 700,698 → 704,146 nodes and 852,020 → 787,752 edges, including 94.7 KiB → 147 KiB from 3,433 → 3,317 unreachable nodes.

| Category           | Change |        Delta |             % |                Size |             Nodes |
| ------------------ | -----: | -----------: | ------------: | ------------------: | ----------------: |
| Array              |  -5.2% | -422.283 KiB | 59.3% → 57.8% | 7.93 MiB → 7.52 MiB | 130,259 → 131,181 |
| Number             |    ~0% |       +200 B | 28.6% → 29.3% |            3.82 MiB | 501,071 → 501,096 |
| Object             |  +4.0% |  +52.435 KiB |  9.5% → 10.1% | 1.27 MiB → 1.32 MiB |   43,657 → 45,374 |
| String             |  +2.8% |   +8.791 KiB |   2.3% → 2.4% |   314 KiB → 322 KiB |   22,938 → 23,581 |
| Object shape       |  +3.6% |   +1.594 KiB |          0.3% | 43.7 KiB → 45.3 KiB |     2,678 → 2,819 |
| Big number         |   0.0% |          0 B |         <0.1% |            2.52 KiB |                92 |
| Regular expression |   0.0% |          0 B |         <0.1% |               333 B |                 3 |

`B ←(several paths)– A` means `A` retains `B` only through other nodes, and `(several C paths)` means every path passes through an instance of `C`, though no single instance retains `B`.

## Largest constructors

### Self size

#### Regressions

Constructors with the largest increase in instance bytes, excluding referenced nodes. Categories account for at least 1.0% of self size on the base or the current side.

| Change |       Delta |             % |                Size |       Instances | Constructor                                     |
| -----: | ----------: | ------------: | ------------------: | --------------: | ----------------------------------------------- |
| +34.5% | +58.273 KiB |   1.2% → 1.7% |   169 KiB → 227 KiB |   1,937 → 1,776 | `int[]`                                         |
|  +1.9% | +30.716 KiB | 11.5% → 12.1% | 1.54 MiB → 1.57 MiB | 23,684 → 24,314 | `byte[]`                                        |
| +51.6% | +14.953 KiB |   0.2% → 0.3% |     29 KiB → 44 KiB |       256 → 388 | `java.lang.ref.SoftReference[]`                 |
|  +5.9% | +10.171 KiB |   1.3% → 1.4% |   171 KiB → 181 KiB |   6,259 → 6,631 | `java.util.concurrent.ConcurrentHashMap$Node`   |
|  +2.8% |  +8.791 KiB |   2.3% → 2.4% |   314 KiB → 322 KiB | 22,938 → 23,581 | `java.lang.String`                              |
| +22.9% |  +6.703 KiB |   0.2% → 0.3% |   29.3 KiB → 36 KiB |       624 → 767 | `java.lang.invoke.MethodType`                   |
| +27.0% |  +5.941 KiB |          0.2% |     22 KiB → 28 KiB |       627 → 796 | `jdk.internal.util.WeakReferenceKey`            |
| +19.3% |  +5.886 KiB |   0.2% → 0.3% | 30.6 KiB → 36.4 KiB |       711 → 848 | `java.lang.invoke.MemberName`                   |
| +11.1% |  +5.671 KiB |          0.4% | 51.2 KiB → 56.8 KiB |   1,191 → 1,323 | `java.util.LinkedHashMap$Entry`                 |
| +44.9% |  +5.265 KiB |          0.1% |   11.7 KiB → 17 KiB |         40 → 54 | `java.lang.invoke.MethodHandle[]`               |
|  +4.2% |  +4.875 KiB |          0.9% |   117 KiB → 122 KiB |         94 → 97 | `java.util.concurrent.ConcurrentHashMap$Node[]` |
| +46.1% |  +4.847 KiB |          0.1% | 10.5 KiB → 15.4 KiB |       317 → 463 | `java.lang.invoke.LambdaForm$Name`              |
| +31.6% |  +3.445 KiB |          0.1% | 10.9 KiB → 14.3 KiB |       497 → 629 | `java.lang.Class[]`                             |
|  +1.6% |   +2.75 KiB |          1.3% |   177 KiB → 180 KiB |       437 → 420 | `java.util.HashMap$Node[]`                      |
| +45.9% |  +2.689 KiB |  <0.1% → 0.1% | 5.85 KiB → 8.54 KiB |       111 → 162 | `java.lang.invoke.LambdaForm`                   |
| +44.8% |  +2.531 KiB |  <0.1% → 0.1% | 5.66 KiB → 8.19 KiB |       116 → 167 | `java.lang.invoke.LambdaForm$Name[]`            |
| +41.4% |  +2.355 KiB |  <0.1% → 0.1% |  5.7 KiB → 8.05 KiB |       162 → 229 | `java.lang.invoke.MethodTypeForm`               |
| +24.6% |  +1.763 KiB |          0.1% | 7.18 KiB → 8.94 KiB |       171 → 213 | `java.lang.invoke.DirectMethodHandle`           |
|  +3.6% |  +1.594 KiB |          0.3% | 43.7 KiB → 45.3 KiB |   2,678 → 2,819 | `java.lang.Class`                               |
| +25.2% |  +1.562 KiB |  <0.1% → 0.1% | 6.21 KiB → 7.77 KiB |       159 → 199 | `java.lang.ref.SoftReference`                   |

##### Array

|  Change |       Delta |             % |                Size |         Instances | Constructor                                        |
| ------: | ----------: | ------------: | ------------------: | ----------------: | -------------------------------------------------- |
|  +34.5% | +58.273 KiB |   1.2% → 1.7% |   169 KiB → 227 KiB |     1,937 → 1,776 | `int[]`                                            |
|   +1.9% | +30.716 KiB | 11.5% → 12.1% | 1.54 MiB → 1.57 MiB |   23,684 → 24,314 | `byte[]`                                           |
|  +51.6% | +14.953 KiB |   0.2% → 0.3% |     29 KiB → 44 KiB |         256 → 388 | `java.lang.ref.SoftReference[]`                    |
|  +44.9% |  +5.265 KiB |          0.1% |   11.7 KiB → 17 KiB |           40 → 54 | `java.lang.invoke.MethodHandle[]`                  |
|   +4.2% |  +4.875 KiB |          0.9% |   117 KiB → 122 KiB |           94 → 97 | `java.util.concurrent.ConcurrentHashMap$Node[]`    |
|  +31.6% |  +3.445 KiB |          0.1% | 10.9 KiB → 14.3 KiB |         497 → 629 | `java.lang.Class[]`                                |
|   +1.6% |   +2.75 KiB |          1.3% |   177 KiB → 180 KiB |         437 → 420 | `java.util.HashMap$Node[]`                         |
|  +44.8% |  +2.531 KiB |  <0.1% → 0.1% | 5.66 KiB → 8.19 KiB |         116 → 167 | `java.lang.invoke.LambdaForm$Name[]`               |
|  +49.2% |      +256 B |         <0.1% |       520 B → 776 B |             3 → 4 | `java.lang.ClassValue$Entry[]`                     |
|  +35.7% |      +200 B |         <0.1% |       560 B → 760 B |            7 → 13 | `double[]`                                         |
|     ~0% |      +200 B | 28.5% → 29.3% | 3.81 MiB → 3.82 MiB | 100,005 → 100,010 | `java.lang.Double[]`                               |
| +133.3% |      +160 B |         <0.1% |       120 B → 280 B |             3 → 7 | `java.lang.invoke.BoundMethodHandle$SpeciesData[]` |
|   +6.3% |      +128 B |         <0.1% |    2 KiB → 2.13 KiB |           16 → 17 | `java.util.WeakHashMap$Entry[]`                    |
| +300.0% |       +96 B |         <0.1% |        32 B → 128 B |             1 → 4 | `java.lang.invoke.LambdaFormEditor$Transform[]`    |
|   +0.1% |       +16 B |          0.1% |            19.2 KiB |               447 | `java.lang.String[]`                               |

##### Number

| Change |  Delta |             % |                Size |         Instances | Constructor        |
| -----: | -----: | ------------: | ------------------: | ----------------: | ------------------ |
|    ~0% | +200 B | 28.5% → 29.3% | 3.81 MiB → 3.82 MiB | 500,026 → 500,051 | `java.lang.Double` |

##### Object

|  Change |       Delta |            % |                Size |     Instances | Constructor                                                |
| ------: | ----------: | -----------: | ------------------: | ------------: | ---------------------------------------------------------- |
|   +5.9% | +10.171 KiB |  1.3% → 1.4% |   171 KiB → 181 KiB | 6,259 → 6,631 | `java.util.concurrent.ConcurrentHashMap$Node`              |
|  +22.9% |  +6.703 KiB |  0.2% → 0.3% |   29.3 KiB → 36 KiB |     624 → 767 | `java.lang.invoke.MethodType`                              |
|  +27.0% |  +5.941 KiB |         0.2% |     22 KiB → 28 KiB |     627 → 796 | `jdk.internal.util.WeakReferenceKey`                       |
|  +19.3% |  +5.886 KiB |  0.2% → 0.3% | 30.6 KiB → 36.4 KiB |     711 → 848 | `java.lang.invoke.MemberName`                              |
|  +11.1% |  +5.671 KiB |         0.4% | 51.2 KiB → 56.8 KiB | 1,191 → 1,323 | `java.util.LinkedHashMap$Entry`                            |
|  +46.1% |  +4.847 KiB |         0.1% | 10.5 KiB → 15.4 KiB |     317 → 463 | `java.lang.invoke.LambdaForm$Name`                         |
|  +45.9% |  +2.689 KiB | <0.1% → 0.1% | 5.85 KiB → 8.54 KiB |     111 → 162 | `java.lang.invoke.LambdaForm`                              |
|  +41.4% |  +2.355 KiB | <0.1% → 0.1% |  5.7 KiB → 8.05 KiB |     162 → 229 | `java.lang.invoke.MethodTypeForm`                          |
|  +24.6% |  +1.763 KiB |         0.1% | 7.18 KiB → 8.94 KiB |     171 → 213 | `java.lang.invoke.DirectMethodHandle`                      |
|  +25.2% |  +1.562 KiB | <0.1% → 0.1% | 6.21 KiB → 7.77 KiB |     159 → 199 | `java.lang.ref.SoftReference`                              |
|  +43.4% |  +1.242 KiB |        <0.1% |  2.86 KiB → 4.1 KiB |     122 → 175 | `java.lang.invoke.LambdaForm$NamedFunction`                |
| +237.5% |  +1.039 KiB |        <0.1% |    448 B → 1.48 KiB |        8 → 27 | `java.lang.invoke.LambdaFormEditor$Transform`              |
|  +17.0% |      +672 B |        <0.1% | 3.86 KiB → 4.51 KiB |      94 → 110 | `java.lang.invoke.BoundMethodHandle$Species_L`             |
| +400.0% |      +660 B |        <0.1% |       165 B → 825 B |        3 → 15 | `java.lang.invoke.DirectMethodHandle$Accessor`             |
|  +22.9% |      +512 B |        <0.1% | 2.19 KiB → 2.69 KiB |       35 → 43 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
|  +66.7% |      +400 B |        <0.1% |     600 B → 1,000 B |       12 → 20 | `java.lang.invoke.BoundMethodHandle$Species_LL`            |
|   +4.1% |      +295 B |         0.1% | 7.09 KiB → 7.38 KiB |     123 → 128 | `java.lang.invoke.DirectMethodHandle$Constructor`          |
| +133.3% |      +288 B |        <0.1% |       216 B → 504 B |         3 → 7 | `java.lang.invoke.BoundMethodHandle$SpeciesData`           |
|   +2.5% |      +252 B |         0.1% |   9.76 KiB → 10 KiB |     119 → 122 | `java.util.concurrent.ConcurrentHashMap`                   |
|  +17.4% |      +232 B |        <0.1% |  1.3 KiB → 1.53 KiB |       23 → 27 | `java.lang.invoke.MethodHandleImpl$AsVarargsCollector`     |

##### String

| Change |      Delta |           % |              Size |       Instances | Constructor        |
| -----: | ---------: | ----------: | ----------------: | --------------: | ------------------ |
|  +2.8% | +8.791 KiB | 2.3% → 2.4% | 314 KiB → 322 KiB | 22,938 → 23,581 | `java.lang.String` |

#### Improvements

Constructors with the largest decrease in instance bytes, excluding referenced nodes. Categories account for at least 1.0% of self size on the base or the current side.

| Change |        Delta |             % |                Size |     Instances | Constructor                                         |
| -----: | -----------: | ------------: | ------------------: | ------------: | --------------------------------------------------- |
| -28.1% | -545.125 KiB | 14.2% → 10.5% | 1.89 MiB → 1.36 MiB | 2,043 → 2,157 | `java.lang.Object[]`                                |
| -36.8% |   -1.375 KiB |         <0.1% | 3.73 KiB → 2.36 KiB |     239 → 151 | `java.util.ArrayList`                               |
| -13.3% |       -1 KiB |  0.1% → <0.1% |   7.5 KiB → 6.5 KiB |       15 → 13 | `java.util.concurrent.ForkJoinTask[]`               |
|  -4.2% |       -816 B |          0.1% | 18.9 KiB → 18.1 KiB |     403 → 386 | `java.util.HashMap`                                 |
| -14.3% |       -322 B |         <0.1% |  2.2 KiB → 1.89 KiB |       14 → 12 | `java.util.concurrent.ForkJoinWorkerThread`         |
|  -7.8% |       -255 B |         <0.1% | 3.19 KiB → 2.94 KiB |       64 → 59 | `java.lang.invoke.DirectMethodHandle$Special`       |
| -87.5% |       -168 B |         <0.1% |        192 B → 24 B |         8 → 1 | `java.util.concurrent.ForkJoinTask$Aux`             |
| -13.3% |        -96 B |         <0.1% |       720 B → 624 B |       15 → 13 | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
|  -6.7% |        -66 B |         <0.1% |       990 B → 924 B |       30 → 28 | `java.lang.Thread$FieldHolder`                      |
| -16.7% |         -8 B |         <0.1% |         48 B → 40 B |         1 → 5 | `org.renaissance.harness.RenaissanceSuite$$$Lambda` |

##### Array

| Change |        Delta |             % |                Size |     Instances | Constructor                           |
| -----: | -----------: | ------------: | ------------------: | ------------: | ------------------------------------- |
| -28.1% | -545.125 KiB | 14.2% → 10.5% | 1.89 MiB → 1.36 MiB | 2,043 → 2,157 | `java.lang.Object[]`                  |
| -13.3% |       -1 KiB |  0.1% → <0.1% |   7.5 KiB → 6.5 KiB |       15 → 13 | `java.util.concurrent.ForkJoinTask[]` |

##### Object

| Change |      Delta |     % |                Size | Instances | Constructor                                         |
| -----: | ---------: | ----: | ------------------: | --------: | --------------------------------------------------- |
| -36.8% | -1.375 KiB | <0.1% | 3.73 KiB → 2.36 KiB | 239 → 151 | `java.util.ArrayList`                               |
|  -4.2% |     -816 B |  0.1% | 18.9 KiB → 18.1 KiB | 403 → 386 | `java.util.HashMap`                                 |
| -14.3% |     -322 B | <0.1% |  2.2 KiB → 1.89 KiB |   14 → 12 | `java.util.concurrent.ForkJoinWorkerThread`         |
|  -7.8% |     -255 B | <0.1% | 3.19 KiB → 2.94 KiB |   64 → 59 | `java.lang.invoke.DirectMethodHandle$Special`       |
| -87.5% |     -168 B | <0.1% |        192 B → 24 B |     8 → 1 | `java.util.concurrent.ForkJoinTask$Aux`             |
| -13.3% |      -96 B | <0.1% |       720 B → 624 B |   15 → 13 | `java.util.concurrent.ForkJoinPool$WorkQueue`       |
|  -6.7% |      -66 B | <0.1% |       990 B → 924 B |   30 → 28 | `java.lang.Thread$FieldHolder`                      |
| -16.7% |       -8 B | <0.1% |         48 B → 40 B |     1 → 5 | `org.renaissance.harness.RenaissanceSuite$$$Lambda` |

#### Retainer paths

Retainer paths with the largest change in contribution to each constructor's self size.

##### `int[]`

|  Change |       Delta |             % |                Size |     Nodes | Path                                                                                                                                         |
| ------: | ----------: | ------------: | ------------------: | --------: | -------------------------------------------------------------------------------------------------------------------------------------------- |
| +181.2% | +45.335 KiB | 14.8% → 31.0% |   25 KiB → 70.4 KiB | 905 → 713 | `int[] (unreachable)`                                                                                                                        |
|     new | +12.203 KiB |   0.0% → 5.4% |      0 B → 12.2 KiB |     0 → 4 | `int[] ← (GC root)`                                                                                                                          |
|   +0.6% |      +588 B | 57.3% → 42.8% | 96.7 KiB → 97.3 KiB |        10 | `int[] ←.entries– java.util.zip.ZipFile$Source ←(several paths)– (GC root)`                                                                  |
| removed |      -104 B |   0.1% → 0.0% |         104 B → 0 B |     1 → 0 | `int[] ←.data– jdk.internal.math.FDBigInteger ←[332]– jdk.internal.math.FDBigInteger[] ←[2]– java.lang.Object[] ←[2221]– java.lang.Object[]` |
| removed |      -104 B |   0.1% → 0.0% |         104 B → 0 B |     1 → 0 | `int[] ←.data– jdk.internal.math.FDBigInteger ←[333]– jdk.internal.math.FDBigInteger[] ←[2]– java.lang.Object[] ←[2221]– java.lang.Object[]` |

##### `byte[]`

| Change |      Delta |             % |                Size |     Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                      |
| -----: | ---------: | ------------: | ------------------: | --------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +0.6% | +3.976 KiB | 45.3% → 44.7% |   715 KiB → 719 KiB |        10 | `byte[] ←.cen– java.util.zip.ZipFile$Source ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                  |
| +16.6% | +2.668 KiB |   1.0% → 1.2% |   16 KiB → 18.7 KiB | 232 → 291 | `byte[] ←.value– java.lang.String ←.methodDescriptor– java.lang.invoke.MethodType ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                            |
| +38.7% | +2.529 KiB |   0.4% → 0.6% | 6.53 KiB → 9.06 KiB | 174 → 241 | `byte[] ←.value– java.lang.String ←.key– java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                 |
| +38.7% | +2.529 KiB |   0.4% → 0.6% | 6.53 KiB → 9.06 KiB | 174 → 241 | `byte[] ←.value– java.lang.String ←.key– java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite` |
|  +4.7% | +1.589 KiB |   2.1% → 2.2% | 33.6 KiB → 35.2 KiB | 942 → 976 | `byte[] (unreachable)`                                                                                                                                                                                                                                                                                                                                                                    |

##### `java.lang.ref.SoftReference[]`

| Change |      Delta |             % |                Size |    Nodes | Path                                                                                                                                             |
| -----: | ---------: | ------------: | ------------------: | -------: | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| +47.7% | +8.531 KiB | 61.6% → 60.1% | 17.9 KiB → 26.4 KiB | 88 → 130 | `java.lang.ref.SoftReference[] ←.lambdaForms– java.lang.invoke.MethodTypeForm ←(several paths)– (GC root)`                                       |
| +60.5% | +4.671 KiB | 26.6% → 28.2% | 7.72 KiB → 12.4 KiB |  38 → 61 | `java.lang.ref.SoftReference[] ←.lambdaForms– java.lang.invoke.MethodTypeForm ←.form– java.lang.invoke.MethodType ←(several paths)– (GC root)`   |
| +47.7% |   +1,008 B |   7.1% → 6.9% | 2.06 KiB → 3.05 KiB | 88 → 130 | `java.lang.ref.SoftReference[] ←.methodHandles– java.lang.invoke.MethodTypeForm ←(several paths)– (GC root)`                                     |
| +60.5% |     +552 B |   3.1% → 3.3% |    912 B → 1.43 KiB |  38 → 61 | `java.lang.ref.SoftReference[] ←.methodHandles– java.lang.invoke.MethodTypeForm ←.form– java.lang.invoke.MethodType ←(several paths)– (GC root)` |
| +50.0% |     +208 B |          1.4% |       416 B → 624 B |    2 → 3 | `java.lang.ref.SoftReference[] ←.lambdaForms– java.lang.invoke.MethodTypeForm ←.form– java.lang.invoke.MethodType`                               |

##### `java.util.concurrent.ConcurrentHashMap$Node`

|  Change | Delta |            % |          Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------: | ----: | -----------: | ------------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     new | +56 B | 0.0% → <0.1% |    0 B → 56 B | 0 → 2 | `java.util.concurrent.ConcurrentHashMap$Node ←[12]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.perms– java.io.FilePermissionCollection ←.val– java.util.concurrent.ConcurrentHashMap$Node ←[0]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.permsMap– java.security.Permissions ←.permissions– java.security.ProtectionDomain ←(several paths)– (GC root)` |
|  +16.7% | +28 B |         0.1% | 168 B → 196 B | 6 → 7 | `java.util.concurrent.ConcurrentHashMap$Node ←[0]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.permsMap– java.security.Permissions ←.permissions– java.security.ProtectionDomain ←(several paths)– (GC root)`                                                                                                                                                                                                   |
|  -50.0% | -28 B |        <0.1% |   56 B → 28 B | 2 → 1 | `java.util.concurrent.ConcurrentHashMap$Node ←[3]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.perms– java.io.FilePermissionCollection ←.val– java.util.concurrent.ConcurrentHashMap$Node ←[0]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.permsMap– java.security.Permissions ←.permissions– java.security.ProtectionDomain ←(several paths)– (GC root)`  |
| removed | -28 B | <0.1% → 0.0% |    28 B → 0 B | 1 → 0 | `java.util.concurrent.ConcurrentHashMap$Node ←[3]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– java.util.concurrent.ConcurrentHashMap$KeySetView ←.CONTAINER_REGISTRY– class jdk.internal.vm.ThreadContainers`                                                                                                                                                                                             |
| removed | -28 B | <0.1% → 0.0% |    28 B → 0 B | 1 → 0 | `java.util.concurrent.ConcurrentHashMap$Node ←[13]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.perms– java.io.FilePermissionCollection ←.val– java.util.concurrent.ConcurrentHashMap$Node ←[0]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.permsMap– java.security.Permissions ←.permissions– java.security.ProtectionDomain ←(several paths)– (GC root)` |

##### `java.lang.String`

| Change |  Delta |             % |                Size |         Nodes | Path                                                                                                                                                                                                                                                                                                                                                                      |
| -----: | -----: | ------------: | ------------------: | ------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +38.5% | +938 B |   0.8% → 1.0% | 2.38 KiB → 3.29 KiB |     174 → 241 | `java.lang.String ←.key– java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                 |
| +38.5% | +938 B |   0.8% → 1.0% | 2.38 KiB → 3.29 KiB |     174 → 241 | `java.lang.String ←.key– java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite` |
| +25.4% | +826 B |   1.0% → 1.2% | 3.17 KiB → 3.98 KiB |     232 → 291 | `java.lang.String ←.methodDescriptor– java.lang.invoke.MethodType ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                            |
|  +0.5% | +630 B | 38.0% → 37.2% |   119 KiB → 120 KiB | 8,723 → 8,768 | `java.lang.String ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                            |
|  +3.6% | +476 B |          4.1% | 12.9 KiB → 13.3 KiB |     940 → 974 | `java.lang.String (unreachable)`                                                                                                                                                                                                                                                                                                                                          |

##### `java.lang.invoke.MethodType`

|  Change |      Delta |             % |                Size |     Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------: | ---------: | ------------: | ------------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
|  +23.7% | +6.375 KiB | 92.0% → 92.6% | 26.9 KiB → 33.3 KiB | 574 → 710 | `java.lang.invoke.MethodType ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                                      |
|  +15.9% |     +336 B |   7.1% → 6.6% | 2.06 KiB → 2.39 KiB |   44 → 51 | `java.lang.invoke.MethodType ← (GC root)`                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |      -48 B |   0.2% → 0.0% |          48 B → 0 B |     1 → 0 | `java.lang.invoke.MethodType ←.referent– jdk.internal.util.WeakReferenceKey ←.key– java.util.concurrent.ConcurrentHashMap$Node ←.next– java.util.concurrent.ConcurrentHashMap$Node ←[414]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType` |
|     new |      +48 B |   0.0% → 0.1% |          0 B → 48 B |     0 → 1 | `java.lang.invoke.MethodType ←.referent– jdk.internal.util.WeakReferenceKey ←.key– java.util.concurrent.ConcurrentHashMap$Node ←[414]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType`                                                     |
|       — |        0 B |          0.0% |                 0 B | 102 → 145 | `java.lang.invoke.MethodTypeForm ←(several java.lang.invoke.MethodType paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                      |

##### `jdk.internal.util.WeakReferenceKey`

|  Change |  Delta |           % |             Size |  Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                  |
| ------: | -----: | ----------: | ---------------: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +866.7% | +936 B | 0.5% → 3.6% | 108 B → 1.02 KiB | 3 → 29 | `jdk.internal.util.WeakReferenceKey ←(several paths)– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType`                                                                                                                                                                                                  |
| removed |  -36 B | 0.2% → 0.0% |       36 B → 0 B |  1 → 0 | `jdk.internal.util.WeakReferenceKey ←.key– java.util.concurrent.ConcurrentHashMap$Node ←.next– java.util.concurrent.ConcurrentHashMap$Node ←[32]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType` |
| removed |  -36 B | 0.2% → 0.0% |       36 B → 0 B |  1 → 0 | `jdk.internal.util.WeakReferenceKey ←.key– java.util.concurrent.ConcurrentHashMap$Node ←[94]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType`                                                     |
| removed |  -36 B | 0.2% → 0.0% |       36 B → 0 B |  1 → 0 | `jdk.internal.util.WeakReferenceKey ←.key– java.util.concurrent.ConcurrentHashMap$Node ←[85]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType`                                                     |
| removed |  -36 B | 0.2% → 0.0% |       36 B → 0 B |  1 → 0 | `jdk.internal.util.WeakReferenceKey ←.key– java.util.concurrent.ConcurrentHashMap$Node ←[75]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType`                                                     |

##### `java.lang.invoke.MemberName`

|  Change |      Delta |             % |                Size |    Nodes | Path                                                                                                                                                                                                                                     |
| ------: | ---------: | ------------: | ------------------: | -------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +47.0% | +1.675 KiB | 11.7% → 14.4% | 3.57 KiB → 5.24 KiB | 83 → 122 | `java.lang.invoke.MemberName ←.vmentry– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                         |
|  +68.6% | +1.031 KiB |   4.9% → 7.0% |  1.5 KiB → 2.54 KiB |  35 → 59 | `java.lang.invoke.MemberName ←(several paths)– (GC root)`                                                                                                                                                                                |
| +100.0% |     +484 B |   1.5% → 2.6% |       484 B → 968 B |  11 → 22 | `java.lang.invoke.MemberName ←.member– java.lang.invoke.LambdaForm$NamedFunction ←.function– java.lang.invoke.LambdaForm$Name ←[6]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
|  +80.0% |     +352 B |   1.4% → 2.1% |       440 B → 792 B |  10 → 18 | `java.lang.invoke.MemberName ←.member– java.lang.invoke.DirectMethodHandle ←(several paths)– (GC root)`                                                                                                                                  |
|  +33.3% |     +220 B |   2.1% → 2.4% |       660 B → 880 B |  15 → 20 | `java.lang.invoke.MemberName ←.member– java.lang.invoke.LambdaForm$NamedFunction ←.function– java.lang.invoke.LambdaForm$Name ←[4]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |

##### `java.util.LinkedHashMap$Entry`

| Change |      Delta |             % |                Size |     Nodes | Path                                                                                                                                                                                                                                                                                                                                              |
| -----: | ---------: | ------------: | ------------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +38.5% | +2.878 KiB | 14.6% → 18.2% | 7.48 KiB → 10.4 KiB | 174 → 241 | `java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                 |
| +38.5% | +2.878 KiB | 14.6% → 18.2% | 7.48 KiB → 10.4 KiB | 174 → 241 | `java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite` |
| +15.9% |     +440 B |   5.3% → 5.5% | 2.71 KiB → 3.14 KiB |   63 → 73 | `java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.jar.Attributes ←.attr– java.util.jar.Manifest ←.referent– java.lang.ref.SoftReference ←.manRef– java.util.jar.JarFile ←(several paths)– (GC root)`                                                                                                      |
| -72.7% |     -352 B |   0.9% → 0.2% |       484 B → 132 B |    11 → 3 | `java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[2]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                  |
| -72.7% |     -352 B |   0.9% → 0.2% |       484 B → 132 B |    11 → 3 | `java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[2]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite`  |

##### `java.lang.invoke.MethodHandle[]`

|  Change |      Delta |             % |                Size |   Nodes | Path                                                                                                                                        |
| ------: | ---------: | ------------: | ------------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- |
|  +90.9% | +5.078 KiB | 47.7% → 62.8% | 5.59 KiB → 10.7 KiB | 11 → 21 | `java.lang.invoke.MethodHandle[] ←.invokers– java.lang.invoke.Invokers ←.invokers– java.lang.invoke.MethodType ←(several paths)– (GC root)` |
| +133.3% |     +192 B |   1.2% → 1.9% |       144 B → 336 B |   3 → 7 | `java.lang.invoke.MethodHandle[] ←.transformHelpers– java.lang.invoke.BoundMethodHandle$SpeciesData ←(several paths)– (GC root)`            |

##### `java.util.concurrent.ConcurrentHashMap$Node[]`

|  Change |  Delta |           % |          Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------: | -----: | ----------: | ------------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +100.0% | +4 KiB | 3.4% → 6.6% | 4 KiB → 8 KiB |     1 | `java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.parallelLockMap– java.net.URLClassLoader ←(several paths)– (GC root)`                                                                                                                                                                                                                                           |
| +100.0% | +256 B | 0.2% → 0.4% | 256 B → 512 B |     1 | `java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.LOOKASIDE_TABLE– class java.lang.invoke.MethodHandles$Lookup`                                                                                                                                                                                                                                                   |
|  +16.7% | +128 B | 0.6% → 0.7% | 768 B → 896 B | 6 → 7 | `java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.permsMap– java.security.Permissions ←.permissions– java.security.ProtectionDomain ←(several paths)– (GC root)`                                                                                                                                                                                                  |
|  +16.7% | +128 B | 0.6% → 0.7% | 768 B → 896 B | 6 → 7 | `java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.perms– java.io.FilePermissionCollection ←.val– java.util.concurrent.ConcurrentHashMap$Node ←[0]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.permsMap– java.security.Permissions ←.permissions– java.security.ProtectionDomain ←(several paths)– (GC root)` |
| +100.0% | +128 B | 0.1% → 0.2% | 128 B → 256 B |     1 | `java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.packages– java.net.URLClassLoader ←(several paths)– (GC root)`                                                                                                                                                                                                                                                  |

##### `java.lang.invoke.LambdaForm$Name`

|  Change |  Delta |             % |                Size |   Nodes | Path                                                                                                                                         |
| ------: | -----: | ------------: | ------------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- |
|  +69.7% | +782 B | 10.4% → 12.1% |  1.1 KiB → 1.86 KiB | 33 → 56 | `java.lang.invoke.LambdaForm$Name ←[5]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
| +122.2% | +748 B |   5.7% → 8.6% |    612 B → 1.33 KiB | 18 → 40 | `java.lang.invoke.LambdaForm$Name ←[6]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
|  +53.8% | +714 B | 12.3% → 13.0% | 1.29 KiB → 1.99 KiB | 39 → 60 | `java.lang.invoke.LambdaForm$Name ←[4]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
|  +39.5% | +510 B | 12.0% → 11.4% | 1.26 KiB → 1.76 KiB | 38 → 53 | `java.lang.invoke.LambdaForm$Name ←[3]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
| +100.0% | +340 B |   3.2% → 4.3% |       340 B → 680 B | 10 → 20 | `java.lang.invoke.LambdaForm$Name ←[7]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |

##### `java.lang.Class[]`

| Change |      Delta |             % |                Size |     Nodes | Path                                                                                  |
| -----: | ---------: | ------------: | ------------------: | --------: | ------------------------------------------------------------------------------------- |
| +36.5% | +3.164 KiB | 79.6% → 82.6% | 8.68 KiB → 11.8 KiB | 362 → 478 | `java.lang.Class[] ←.ptypes– java.lang.invoke.MethodType ←(several paths)– (GC root)` |
| +11.2% |     +192 B | 15.3% → 13.0% | 1.67 KiB → 1.86 KiB |   87 → 96 | `java.lang.Class[] ←(several paths)– (GC root)`                                       |
| +21.8% |      +96 B |   3.9% → 3.6% |       440 B → 536 B |   31 → 38 | `java.lang.Class[] ←.ptypes– java.lang.invoke.MethodType`                             |

##### `java.util.HashMap$Node[]`

|  Change |  Delta |           % |             Size |  Nodes | Path                                                                                                                                                                                                                                                                                                                                |
| ------: | -----: | ----------: | ---------------: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +100.0% | +2 KiB | 1.1% → 2.2% |    2 KiB → 4 KiB |      1 | `java.util.HashMap$Node[] ←.table– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                 |
| +100.0% | +2 KiB | 1.1% → 2.2% |    2 KiB → 4 KiB |      1 | `java.util.HashMap$Node[] ←.table– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite` |
| removed | -704 B | 0.4% → 0.0% |      704 B → 0 B |  9 → 0 | `java.util.HashMap$Node[] ←.table– java.util.HashMap ←.result– org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                                                                                                                                                                                                            |
|  -47.4% | -576 B | 0.7% → 0.3% | 1.19 KiB → 640 B | 17 → 8 | `java.util.HashMap$Node[] ←.table– java.util.HashMap`                                                                                                                                                                                                                                                                               |
|  +14.3% | +256 B | 1.0% → 1.1% | 1.75 KiB → 2 KiB |  7 → 8 | `java.util.HashMap$Node[] ←.table– java.util.LinkedHashMap ←.map– java.util.jar.Attributes ←.attr– java.util.jar.Manifest ←.referent– java.lang.ref.SoftReference ←.manRef– java.util.jar.JarFile ←(several paths)– (GC root)`                                                                                                      |

##### `java.lang.invoke.LambdaForm`

| Change |      Delta |             % |                Size |    Nodes | Path                                                                                                                                                                                                                                                                                                                                                                          |
| -----: | ---------: | ------------: | ------------------: | -------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +47.0% | +2.056 KiB | 74.8% → 75.3% | 4.38 KiB → 6.43 KiB | 83 → 122 | `java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                     |
| +16.7% |     +108 B |  10.8% → 8.6% |       648 B → 756 B |  12 → 14 | `java.lang.invoke.LambdaForm ←.referent– java.lang.ref.SoftReference ←[15]– java.lang.ref.SoftReference[] ←.lambdaForms– java.lang.invoke.MethodTypeForm ←(several paths)– (GC root)`                                                                                                                                                                                         |
|    new |     +108 B |   0.0% → 1.2% |         0 B → 108 B |    0 → 2 | `java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                                                                               |
|    new |      +54 B |   0.0% → 0.6% |          0 B → 54 B |    0 → 1 | `java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                           |
|    new |      +54 B |   0.0% → 0.6% |          0 B → 54 B |    0 → 1 | `java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |

##### `java.lang.invoke.LambdaForm$Name[]`

| Change |      Delta |             % |                Size |    Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -----: | ---------: | ------------: | ------------------: | -------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +47.9% | +1.929 KiB | 71.3% → 72.8% | 4.03 KiB → 5.96 KiB | 83 → 122 | `java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|    new |      +88 B |   0.0% → 1.0% |          0 B → 88 B |    0 → 2 | `java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                                                                                           |
|    new |      +80 B |   0.0% → 1.0% |          0 B → 80 B |    0 → 1 | `java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[1]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
| +14.3% |      +72 B |   8.7% → 6.9% |       504 B → 576 B |  12 → 14 | `java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←.referent– java.lang.ref.SoftReference ←[15]– java.lang.ref.SoftReference[] ←.lambdaForms– java.lang.invoke.MethodTypeForm ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                                                                     |
|    new |      +72 B |   0.0% → 0.9% |          0 B → 72 B |    0 → 1 | `java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                       |

##### `java.lang.invoke.MethodTypeForm`

| Change |      Delta |             % |               Size |     Nodes | Path                                                                                              |
| -----: | ---------: | ------------: | -----------------: | --------: | ------------------------------------------------------------------------------------------------- |
| +42.2% | +1.511 KiB | 63.0% → 63.3% | 3.59 KiB → 5.1 KiB | 102 → 145 | `java.lang.invoke.MethodTypeForm ←(several paths)– (GC root)`                                     |
| +42.6% |     +828 B | 33.3% → 33.6% | 1.9 KiB → 2.71 KiB |   54 → 77 | `java.lang.invoke.MethodTypeForm ←.form– java.lang.invoke.MethodType ←(several paths)– (GC root)` |
| +16.7% |      +36 B |   3.7% → 3.1% |      216 B → 252 B |     6 → 7 | `java.lang.invoke.MethodTypeForm ←.form– java.lang.invoke.MethodType`                             |

##### `java.lang.invoke.DirectMethodHandle`

|  Change |  Delta |             % |               Size |   Nodes | Path                                                                                                                                                                                                                                                                                        |
| ------: | -----: | ------------: | -----------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +58.1% | +774 B | 18.1% → 23.0% | 1.3 KiB → 2.06 KiB | 31 → 49 | `java.lang.invoke.DirectMethodHandle ←(several paths)– (GC root)`                                                                                                                                                                                                                           |
|  +50.0% |  +43 B |   1.2% → 1.4% |       86 B → 129 B |   2 → 3 | `java.lang.invoke.DirectMethodHandle ←.e0– java.util.ImmutableCollections$List12 ←.factories– java.lang.invoke.BoundMethodHandle$SpeciesData ←(several paths)– (GC root)`                                                                                                                   |
| +100.0% |  +43 B |   0.6% → 0.9% |        43 B → 86 B |   1 → 2 | `java.lang.invoke.DirectMethodHandle ←.target– java.lang.invoke.MethodHandleImpl$AsVarargsCollector ←[4]– java.lang.Object[] ←.<resolved_references>– class scala.collection.mutable.ArrayBuffer ←(several paths)– (GC root)`                                                               |
| +100.0% |  +43 B |   0.6% → 0.9% |        43 B → 86 B |   1 → 2 | `java.lang.invoke.DirectMethodHandle ←[3]– java.lang.Object[] ←.<resolved_references>– class scala.collection.mutable.ArrayBuffer ←(several paths)– (GC root)`                                                                                                                              |
| removed |  -43 B |   0.6% → 0.0% |         43 B → 0 B |   1 → 0 | `java.lang.invoke.DirectMethodHandle ←.target– java.lang.invoke.MethodHandleImpl$AsVarargsCollector ←[2]– java.lang.Object[] ←.<resolved_references>– class scala.collection.immutable.Map ←[38]– java.lang.Object[] ←.elementData– java.util.ArrayList ←.classes– java.net.URLClassLoader` |

##### `java.lang.Class`

|   Change |  Delta |            % |          Size |   Nodes | Path                                                                                                                                                           |
| -------: | -----: | -----------: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   +70.0% | +224 B |  0.7% → 1.2% | 320 B → 544 B | 37 → 57 | `java.lang.Class ←.clazz– java.lang.invoke.MemberName ←.vmentry– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                      |
|  removed | -224 B |  0.5% → 0.0% |   224 B → 0 B |       1 | `class scala.LowPriorityImplicits ←[32]– java.lang.Object[] ←.elementData– java.util.ArrayList ←.classes– java.net.URLClassLoader ←(several paths)– (GC root)` |
| +2700.0% | +216 B | <0.1% → 0.5% |   8 B → 224 B |       1 | `class scala.package$ ←[35]– java.lang.Object[] ←.elementData– java.util.ArrayList ←.classes– java.net.URLClassLoader ←(several paths)– (GC root)`             |
|   -92.9% | -208 B | 0.5% → <0.1% |  224 B → 16 B |       1 | `class scala.collection.immutable.Range ←[75]– java.lang.Object[] ←.elementData– java.util.ArrayList ←.classes– java.net.URLClassLoader`                       |
|  +600.0% | +192 B |  0.1% → 0.5% |  32 B → 224 B |       1 | `class scala.package$ ←[84]– java.lang.Object[] ←.elementData– java.util.ArrayList ←.classes– java.net.URLClassLoader`                                         |

##### `java.lang.ref.SoftReference`

| Change |  Delta |             % |                Size |   Nodes | Path                                                                                                                                                                               |
| -----: | -----: | ------------: | ------------------: | ------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +37.9% | +440 B | 18.2% → 20.1% | 1.13 KiB → 1.56 KiB | 29 → 40 | `java.lang.ref.SoftReference ←[2]– java.lang.ref.SoftReference[] ←.lambdaForms– java.lang.invoke.MethodTypeForm ←(several paths)– (GC root)`                                       |
| +44.4% | +320 B | 11.3% → 13.1% |    720 B → 1.02 KiB | 18 → 26 | `java.lang.ref.SoftReference ←[1]– java.lang.ref.SoftReference[] ←.lambdaForms– java.lang.invoke.MethodTypeForm ←(several paths)– (GC root)`                                       |
| +43.8% | +280 B | 10.1% → 11.6% |       640 B → 920 B | 16 → 23 | `java.lang.ref.SoftReference ←[0]– java.lang.ref.SoftReference[] ←.methodHandles– java.lang.invoke.MethodTypeForm ←(several paths)– (GC root)`                                     |
|    new | +120 B |   0.0% → 1.5% |         0 B → 120 B |   0 → 3 | `java.lang.ref.SoftReference ←[0]– java.lang.ref.SoftReference[] ←.methodHandles– java.lang.invoke.MethodTypeForm ←.form– java.lang.invoke.MethodType ←(several paths)– (GC root)` |
| +16.7% |  +80 B |   7.5% → 7.0% |       480 B → 560 B | 12 → 14 | `java.lang.ref.SoftReference ←[15]– java.lang.ref.SoftReference[] ←.lambdaForms– java.lang.invoke.MethodTypeForm ←(several paths)– (GC root)`                                      |

##### `java.lang.ClassValue$Entry[]`

| Change |  Delta |            % |        Size | Nodes | Path                                                                                                             |
| -----: | -----: | -----------: | ----------: | ----: | ---------------------------------------------------------------------------------------------------------------- |
|    new | +256 B | 0.0% → 33.0% | 0 B → 256 B | 0 → 1 | `java.lang.ClassValue$Entry[] ←.cacheArray– java.lang.ClassValue$ClassValueMap ←.classValueMap– java.lang.Class` |

##### `double[]`

| Change | Delta |           % |       Size | Nodes | Path                                                                                                                                                                                                                                                                                                                 |
| -----: | ----: | ----------: | ---------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    new | +40 B | 0.0% → 5.3% | 0 B → 40 B | 0 → 1 | `double[] ←.head– scala.collection.immutable.$colon$colon ←.expectedPoints– org.renaissance.jdk.concurrent.FjKmeans`                                                                                                                                                                                                 |
|    new | +40 B | 0.0% → 5.3% | 0 B → 40 B | 0 → 1 | `double[] ←.head– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.expectedPoints– org.renaissance.jdk.concurrent.FjKmeans`                                                                                                                                                 |
|    new | +40 B | 0.0% → 5.3% | 0 B → 40 B | 0 → 1 | `double[] ←.head– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.expectedPoints– org.renaissance.jdk.concurrent.FjKmeans`                                                                                                 |
|    new | +40 B | 0.0% → 5.3% | 0 B → 40 B | 0 → 1 | `double[] ←.head– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.expectedPoints– org.renaissance.jdk.concurrent.FjKmeans`                                                 |
|    new | +40 B | 0.0% → 5.3% | 0 B → 40 B | 0 → 1 | `double[] ←.head– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.expectedPoints– org.renaissance.jdk.concurrent.FjKmeans` |

##### `java.lang.Double[]`

| Change |      Delta |              % |                Size |            Nodes | Path                                                                                 |
| -----: | ---------: | -------------: | ------------------: | ---------------: | ------------------------------------------------------------------------------------ |
| -72.0% | -2.745 MiB | 100.0% → 28.0% | 3.81 MiB → 1.07 MiB | 100,005 → 28,045 | `java.lang.Double[] ←(several paths)– (GC root)`                                     |
|    new |     +240 B |   0.0% → <0.1% |         0 B → 240 B |            0 → 6 | `java.lang.Double[] ← (GC root)`                                                     |
|    new |      +40 B |   0.0% → <0.1% |          0 B → 40 B |            0 → 1 | `java.lang.Double[] ←[39101]– java.lang.Object[] ←.elementData– java.util.ArrayList` |
|    new |      +40 B |   0.0% → <0.1% |          0 B → 40 B |            0 → 1 | `java.lang.Double[] ←[39100]– java.lang.Object[] ←.elementData– java.util.ArrayList` |
|    new |      +40 B |   0.0% → <0.1% |          0 B → 40 B |            0 → 1 | `java.lang.Double[] ←[39099]– java.lang.Object[] ←.elementData– java.util.ArrayList` |

##### `java.lang.invoke.BoundMethodHandle$SpeciesData[]`

|  Change |  Delta |      % |          Size | Nodes | Path                                                                                                                                        |
| ------: | -----: | -----: | ------------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------- |
| +133.3% | +160 B | 100.0% | 120 B → 280 B | 3 → 7 | `java.lang.invoke.BoundMethodHandle$SpeciesData[] ←.extensions– java.lang.invoke.BoundMethodHandle$SpeciesData ←(several paths)– (GC root)` |

##### `java.util.WeakHashMap$Entry[]`

| Change |  Delta |           % |        Size | Nodes | Path                                                                                                         |
| -----: | -----: | ----------: | ----------: | ----: | ------------------------------------------------------------------------------------------------------------ |
|    new | +128 B | 0.0% → 5.9% | 0 B → 128 B | 0 → 1 | `java.util.WeakHashMap$Entry[] ←.table– java.lang.ClassValue$ClassValueMap ←.classValueMap– java.lang.Class` |

##### `java.lang.invoke.LambdaFormEditor$Transform[]`

|  Change | Delta |              % |        Size | Nodes | Path                                                                                                                                                                                                                                                                                |
| ------: | ----: | -------------: | ----------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +200.0% | +64 B | 100.0% → 75.0% | 32 B → 96 B | 1 → 3 | `java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                           |
|     new | +32 B |   0.0% → 25.0% |  0 B → 32 B | 0 → 1 | `java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |

##### `java.lang.String[]`

| Change | Delta |           % |        Size | Nodes | Path                             |
| -----: | ----: | ----------: | ----------: | ----: | -------------------------------- |
| +28.6% | +16 B | 0.3% → 0.4% | 56 B → 72 B |     1 | `java.lang.String[] ← (GC root)` |

##### `java.lang.Double`

| Change |        Delta |            % |              Size |            Nodes | Path                                                                    |
| -----: | -----------: | -----------: | ----------------: | ---------------: | ----------------------------------------------------------------------- |
| -72.0% | -562.187 KiB | 20.0% → 5.6% | 781 KiB → 219 KiB | 100,005 → 28,045 | `java.lang.Double ←[4]– java.lang.Double[] ←(several paths)– (GC root)` |
| -72.0% | -562.187 KiB | 20.0% → 5.6% | 781 KiB → 219 KiB | 100,005 → 28,045 | `java.lang.Double ←[3]– java.lang.Double[] ←(several paths)– (GC root)` |
| -72.0% | -562.187 KiB | 20.0% → 5.6% | 781 KiB → 219 KiB | 100,005 → 28,045 | `java.lang.Double ←[2]– java.lang.Double[] ←(several paths)– (GC root)` |
| -72.0% | -562.187 KiB | 20.0% → 5.6% | 781 KiB → 219 KiB | 100,005 → 28,045 | `java.lang.Double ←[1]– java.lang.Double[] ←(several paths)– (GC root)` |
| -72.0% | -562.187 KiB | 20.0% → 5.6% | 781 KiB → 219 KiB | 100,005 → 28,045 | `java.lang.Double ←[0]– java.lang.Double[] ←(several paths)– (GC root)` |

##### `java.lang.invoke.LambdaForm$NamedFunction`

|  Change |  Delta |             % |          Size |   Nodes | Path                                                                                                                                                                                               |
| ------: | -----: | ------------: | ------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +110.5% | +504 B | 15.6% → 22.9% | 456 B → 960 B | 19 → 40 | `java.lang.invoke.LambdaForm$NamedFunction ←(several paths)– (GC root)`                                                                                                                            |
| +100.0% | +288 B |  9.8% → 13.7% | 288 B → 576 B | 12 → 24 | `java.lang.invoke.LambdaForm$NamedFunction ←.function– java.lang.invoke.LambdaForm$Name ←[6]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
|  +40.0% | +144 B | 12.3% → 12.0% | 360 B → 504 B | 15 → 21 | `java.lang.invoke.LambdaForm$NamedFunction ←.function– java.lang.invoke.LambdaForm$Name ←[4]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
|  +26.3% | +120 B | 15.6% → 13.7% | 456 B → 576 B | 19 → 24 | `java.lang.invoke.LambdaForm$NamedFunction ←.function– java.lang.invoke.LambdaForm$Name ←[5]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
|  -75.0% |  -72 B |   3.3% → 0.6% |   96 B → 24 B |   4 → 1 | `java.lang.invoke.LambdaForm$NamedFunction ←.function– java.lang.invoke.LambdaForm$Name ←[9]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |

##### `java.lang.invoke.LambdaFormEditor$Transform`

|  Change |  Delta |             % |         Size | Nodes | Path                                                                                                                                                                                                                                                                                                                                  |
| ------: | -----: | ------------: | -----------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +500.0% | +280 B | 12.5% → 22.2% | 56 B → 336 B | 1 → 6 | `java.lang.invoke.LambdaFormEditor$Transform ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                                                                               |
| +200.0% | +112 B | 12.5% → 11.1% | 56 B → 168 B | 1 → 3 | `java.lang.invoke.LambdaFormEditor$Transform ←[1]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                           |
| +200.0% | +112 B | 12.5% → 11.1% | 56 B → 168 B | 1 → 3 | `java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                           |
|     new | +112 B |   0.0% → 7.4% |  0 B → 112 B | 0 → 2 | `java.lang.invoke.LambdaFormEditor$Transform ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                         |
|     new |  +56 B |   0.0% → 3.7% |   0 B → 56 B | 0 → 1 | `java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |

##### `java.lang.invoke.BoundMethodHandle$Species_L`

|  Change | Delta |           % |       Size | Nodes | Path                                                                                                                                                                                                                                                                                         |
| ------: | ----: | ----------: | ---------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -42 B | 1.1% → 0.0% | 42 B → 0 B | 1 → 0 | `java.lang.invoke.BoundMethodHandle$Species_L ←[27]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.jdk.concurrent.JavaKMeans ←(several paths)– (GC root)`                                                                                                                |
| removed | -42 B | 1.1% → 0.0% | 42 B → 0 B | 1 → 0 | `java.lang.invoke.BoundMethodHandle$Species_L ←[34]– java.lang.Object[] ←.<resolved_references>– class scopt.OptionDef ←(several paths)– (GC root)`                                                                                                                                          |
| removed | -42 B | 1.1% → 0.0% | 42 B → 0 B | 1 → 0 | `java.lang.invoke.BoundMethodHandle$Species_L ←[33]– java.lang.Object[] ←.<resolved_references>– class scopt.OptionDef ←(several paths)– (GC root)`                                                                                                                                          |
| removed | -42 B | 1.1% → 0.0% | 42 B → 0 B | 1 → 0 | `java.lang.invoke.BoundMethodHandle$Species_L ←[36]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.core.BenchmarkDescriptor$Configuration$Parameter ←(several paths)– (GC root)`                                                                                         |
| removed | -42 B | 1.1% → 0.0% | 42 B → 0 B | 1 → 0 | `java.lang.invoke.BoundMethodHandle$Species_L ←[53]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.core.ModuleLoader ←[5]– java.lang.Object[] ←.elementData– java.util.ArrayList ←.classes– jdk.internal.loader.ClassLoaders$AppClassLoader ←(several paths)– (GC root)` |

##### `java.lang.invoke.DirectMethodHandle$Accessor`

|  Change |  Delta |      % |          Size |  Nodes | Path                                                                       |
| ------: | -----: | -----: | ------------: | -----: | -------------------------------------------------------------------------- |
| +400.0% | +660 B | 100.0% | 165 B → 825 B | 3 → 15 | `java.lang.invoke.DirectMethodHandle$Accessor ←(several paths)– (GC root)` |

##### `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`

|  Change |  Delta |      % |                Size |   Nodes | Path                                                                                                       |
| ------: | -----: | -----: | ------------------: | ------: | ---------------------------------------------------------------------------------------------------------- |
|  +22.9% | +512 B | 100.0% | 2.19 KiB → 2.69 KiB | 35 → 43 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask ← (GC root)`                                     |
| removed |    0 B |   0.0% |                 0 B |   1 → 0 | `java.util.ArrayList ←(several org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask paths)– (GC root)` |

##### `java.lang.invoke.BoundMethodHandle$Species_LL`

| Change | Delta |           % |       Size | Nodes | Path                                                                                                                                                                                                                                                                                         |
| -----: | ----: | ----------: | ---------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    new | +50 B | 0.0% → 5.0% | 0 B → 50 B | 0 → 1 | `java.lang.invoke.BoundMethodHandle$Species_LL ←.argL1– java.lang.invoke.BoundMethodHandle$Species_LLLL ←[38]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.jdk.concurrent.FjKmeans ←(several paths)– (GC root)`                                                        |
|    new | +50 B | 0.0% → 5.0% | 0 B → 50 B | 0 → 1 | `java.lang.invoke.BoundMethodHandle$Species_LL ←.argL1– java.lang.invoke.BoundMethodHandle$Species_LLLL ←[30]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.jdk.concurrent.FjKmeans ←(several paths)– (GC root)`                                                        |
|    new | +50 B | 0.0% → 5.0% | 0 B → 50 B | 0 → 1 | `java.lang.invoke.BoundMethodHandle$Species_LL ←.argL2– java.lang.invoke.BoundMethodHandle$Species_LLLL ←[30]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.jdk.concurrent.FjKmeans ←(several paths)– (GC root)`                                                        |
|    new | +50 B | 0.0% → 5.0% | 0 B → 50 B | 0 → 1 | `java.lang.invoke.BoundMethodHandle$Species_LL ←.argL0– java.lang.invoke.BoundMethodHandle$Species_LL ←.argL1– java.lang.invoke.BoundMethodHandle$Species_LLLL ←[37]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.jdk.concurrent.FjKmeans ←(several paths)– (GC root)` |
|    new | +50 B | 0.0% → 5.0% | 0 B → 50 B | 0 → 1 | `java.lang.invoke.BoundMethodHandle$Species_LL ←.argL1– java.lang.invoke.BoundMethodHandle$Species_LL ←.argL1– java.lang.invoke.BoundMethodHandle$Species_LLLL ←[37]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.jdk.concurrent.FjKmeans ←(several paths)– (GC root)` |

##### `java.lang.invoke.DirectMethodHandle$Constructor`

|  Change | Delta |           % |          Size | Nodes | Path                                                                                                                                                                             |
| ------: | ----: | ----------: | ------------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +25.0% | +59 B | 3.3% → 3.9% | 236 B → 295 B | 4 → 5 | `java.lang.invoke.DirectMethodHandle$Constructor ←(several paths)– (GC root)`                                                                                                    |
| +100.0% | +59 B | 0.8% → 1.6% |  59 B → 118 B | 1 → 2 | `java.lang.invoke.DirectMethodHandle$Constructor ←[15]– java.lang.Object[] ←.<resolved_references>– class scala.collection.mutable.ArrayBuffer ←(several paths)– (GC root)`      |
| removed | -59 B | 0.8% → 0.0% |    59 B → 0 B | 1 → 0 | `java.lang.invoke.DirectMethodHandle$Constructor ←[26]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.jdk.concurrent.JavaKMeans ←(several paths)– (GC root)` |
| removed | -59 B | 0.8% → 0.0% |    59 B → 0 B | 1 → 0 | `java.lang.invoke.DirectMethodHandle$Constructor ←[130]– java.lang.Object[] ←.<resolved_references>– class scopt.ORunner$ ←(several paths)– (GC root)`                           |
| removed | -59 B | 0.8% → 0.0% |    59 B → 0 B | 1 → 0 | `java.lang.invoke.DirectMethodHandle$Constructor ←[129]– java.lang.Object[] ←.<resolved_references>– class scopt.ORunner$ ←(several paths)– (GC root)`                           |

##### `java.lang.invoke.BoundMethodHandle$SpeciesData`

|  Change |  Delta |      % |          Size | Nodes | Path                                                                                                             |
| ------: | -----: | -----: | ------------: | ----: | ---------------------------------------------------------------------------------------------------------------- |
| +133.3% | +288 B | 100.0% | 216 B → 504 B | 3 → 7 | `java.lang.invoke.BoundMethodHandle$SpeciesData ←(several paths)– (GC root)`                                     |
|     new |    0 B |   0.0% |           0 B | 0 → 3 | `java.lang.invoke.DirectMethodHandle ←(several java.lang.invoke.BoundMethodHandle$SpeciesData paths)– (GC root)` |

##### `java.util.concurrent.ConcurrentHashMap`

| Change | Delta |           % |          Size |     Nodes | Path                                                                                                                                                                                                                                                                                                                                                      |
| -----: | ----: | ----------: | ------------: | --------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +16.7% | +84 B | 5.0% → 5.7% | 504 B → 588 B |     6 → 7 | `java.util.concurrent.ConcurrentHashMap ←.permsMap– java.security.Permissions ←.permissions– java.security.ProtectionDomain ←(several paths)– (GC root)`                                                                                                                                                                                                  |
| +16.7% | +84 B | 5.0% → 5.7% | 504 B → 588 B |     6 → 7 | `java.util.concurrent.ConcurrentHashMap ←.perms– java.io.FilePermissionCollection ←.val– java.util.concurrent.ConcurrentHashMap$Node ←[0]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.permsMap– java.security.Permissions ←.permissions– java.security.ProtectionDomain ←(several paths)– (GC root)` |
|    new | +84 B | 0.0% → 0.8% |    0 B → 84 B |     0 → 1 | `java.util.concurrent.ConcurrentHashMap ←.val– java.util.concurrent.ConcurrentHashMap$Node ←[8]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– java.lang.WeakPairMap ←.exports– class java.lang.Module$ReflectionData`                                                                             |
|      — |   0 B |        0.0% |           0 B | 630 → 658 | `java.lang.String ←(several java.util.concurrent.ConcurrentHashMap paths)– (GC root)`                                                                                                                                                                                                                                                                     |

##### `java.lang.invoke.MethodHandleImpl$AsVarargsCollector`

|  Change | Delta |           % |         Size | Nodes | Path                                                                                                                                                                                                                                          |
| ------: | ----: | ----------: | -----------: | ----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +100.0% | +58 B | 4.3% → 7.4% | 58 B → 116 B | 1 → 2 | `java.lang.invoke.MethodHandleImpl$AsVarargsCollector ←[4]– java.lang.Object[] ←.<resolved_references>– class scala.collection.mutable.ArrayBuffer ←(several paths)– (GC root)`                                                               |
| removed | -58 B | 4.3% → 0.0% |   58 B → 0 B | 1 → 0 | `java.lang.invoke.MethodHandleImpl$AsVarargsCollector ←[2]– java.lang.Object[] ←.<resolved_references>– class scala.collection.immutable.Map ←[38]– java.lang.Object[] ←.elementData– java.util.ArrayList ←.classes– java.net.URLClassLoader` |
| removed | -58 B | 4.3% → 0.0% |   58 B → 0 B | 1 → 0 | `java.lang.invoke.MethodHandleImpl$AsVarargsCollector ←[2]– java.lang.Object[] ←.<resolved_references>– class scala.runtime.LazyVals$ ←(several paths)– (GC root)`                                                                            |
| removed | -58 B | 4.3% → 0.0% |   58 B → 0 B | 1 → 0 | `java.lang.invoke.MethodHandleImpl$AsVarargsCollector ←[6]– java.lang.Object[] ←.<resolved_references>– class scopt.OptionParser ←[31]– java.lang.Object[] ←.elementData– java.util.ArrayList ←.classes– java.net.URLClassLoader`             |
| removed | -58 B | 4.3% → 0.0% |   58 B → 0 B | 1 → 0 | `java.lang.invoke.MethodHandleImpl$AsVarargsCollector ←[5]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.jdk.concurrent.FjKmeans ←(several paths)– (GC root)`                                                            |

##### `java.lang.Object[]`

|  Change |        Delta |           % |               Size |  Nodes | Path                                                                                                                                                                                                            |
| ------: | -----------: | ----------: | -----------------: | -----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -114.875 KiB | 5.9% → 0.0% |      115 KiB → 0 B | 17 → 0 | `java.lang.Object[] ←.elementData– java.util.ArrayList ←.value– java.util.HashMap$Node ←[1]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                                               |
| removed | -107.445 KiB | 5.5% → 0.0% |      107 KiB → 0 B | 15 → 0 | `java.lang.Object[] ←.elementData– java.util.ArrayList ←.value– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap` |
| removed | -107.398 KiB | 5.5% → 0.0% |      107 KiB → 0 B | 15 → 0 | `java.lang.Object[] ←.elementData– java.util.ArrayList ←.value– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                |
| removed | -107.398 KiB | 5.5% → 0.0% |      107 KiB → 0 B | 15 → 0 | `java.lang.Object[] ←.elementData– java.util.ArrayList ←.value– java.util.HashMap$Node ←[6]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                                               |
|  -66.7% |   -73.32 KiB | 5.7% → 2.6% | 110 KiB → 36.6 KiB | 17 → 6 | `java.lang.Object[] ←.elementData– java.util.ArrayList ←.value– java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                                               |

##### `java.util.ArrayList`

|  Change |  Delta |           % |         Size |  Nodes | Path                                                                                                                                                                          |
| ------: | -----: | ----------: | -----------: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -272 B | 7.1% → 0.0% |  272 B → 0 B | 17 → 0 | `java.util.ArrayList ←.value– java.util.HashMap$Node ←[1]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                                               |
| removed | -240 B | 6.3% → 0.0% |  240 B → 0 B | 15 → 0 | `java.util.ArrayList ←.value– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                |
| removed | -240 B | 6.3% → 0.0% |  240 B → 0 B | 15 → 0 | `java.util.ArrayList ←.value– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap` |
| removed | -240 B | 6.3% → 0.0% |  240 B → 0 B | 15 → 0 | `java.util.ArrayList ←.value– java.util.HashMap$Node ←[6]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                                               |
|  -64.7% | -176 B | 7.1% → 4.0% | 272 B → 96 B | 17 → 6 | `java.util.ArrayList ←.value– java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                                               |

##### `java.util.concurrent.ForkJoinTask[]`

| Change |  Delta |      % |              Size |   Nodes | Path                                                                                       |
| -----: | -----: | -----: | ----------------: | ------: | ------------------------------------------------------------------------------------------ |
| -13.3% | -1 KiB | 100.0% | 7.5 KiB → 6.5 KiB | 15 → 13 | `java.util.concurrent.ForkJoinTask[] ←.array– java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `java.util.HashMap`

|  Change |  Delta |           % |          Size |  Nodes | Path                                                                                                                                                      |
| ------: | -----: | ----------: | ------------: | -----: | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -50.0% | -432 B | 4.5% → 2.3% | 864 B → 432 B | 18 → 9 | `java.util.HashMap ← (GC root)`                                                                                                                           |
| removed | -432 B | 2.2% → 0.0% |   432 B → 0 B |  9 → 0 | `java.util.HashMap ←.result– org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                                                                    |
|  +14.3% |  +48 B | 1.7% → 2.1% | 336 B → 384 B |  7 → 8 | `java.util.HashMap ←.entries– java.util.jar.Manifest ←.referent– java.lang.ref.SoftReference ←.manRef– java.util.jar.JarFile ←(several paths)– (GC root)` |

##### `java.util.concurrent.ForkJoinWorkerThread`

| Change |  Delta |      % |               Size |   Nodes | Path                                                    |
| -----: | -----: | -----: | -----------------: | ------: | ------------------------------------------------------- |
| -14.3% | -322 B | 100.0% | 2.2 KiB → 1.89 KiB | 14 → 12 | `java.util.concurrent.ForkJoinWorkerThread ← (GC root)` |

##### `java.lang.invoke.DirectMethodHandle$Special`

|  Change | Delta |           % |       Size | Nodes | Path                                                                                                                                                                         |
| ------: | ----: | ----------: | ---------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -51 B | 1.6% → 0.0% | 51 B → 0 B | 1 → 0 | `java.lang.invoke.DirectMethodHandle$Special ←[1]– java.lang.Object[] ←.<resolved_references>– class scala.runtime.LazyVals$ ←(several paths)– (GC root)`                    |
| removed | -51 B | 1.6% → 0.0% | 51 B → 0 B | 1 → 0 | `java.lang.invoke.DirectMethodHandle$Special ←[15]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)` |
| removed | -51 B | 1.6% → 0.0% | 51 B → 0 B | 1 → 0 | `java.lang.invoke.DirectMethodHandle$Special ←[13]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)` |
| removed | -51 B | 1.6% → 0.0% | 51 B → 0 B | 1 → 0 | `java.lang.invoke.DirectMethodHandle$Special ←[9]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)`  |
| removed | -51 B | 1.6% → 0.0% | 51 B → 0 B | 1 → 0 | `java.lang.invoke.DirectMethodHandle$Special ←[4]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)`  |

##### `java.util.concurrent.ForkJoinTask$Aux`

| Change |  Delta |      % |         Size | Nodes | Path                                                |
| -----: | -----: | -----: | -----------: | ----: | --------------------------------------------------- |
| -87.5% | -168 B | 100.0% | 192 B → 24 B | 8 → 1 | `java.util.concurrent.ForkJoinTask$Aux ← (GC root)` |

##### `java.util.concurrent.ForkJoinPool$WorkQueue`

| Change | Delta |      % |          Size |   Nodes | Path                                                      |
| -----: | ----: | -----: | ------------: | ------: | --------------------------------------------------------- |
| -13.3% | -96 B | 100.0% | 720 B → 624 B | 15 → 13 | `java.util.concurrent.ForkJoinPool$WorkQueue ← (GC root)` |

##### `java.lang.Thread$FieldHolder`

| Change | Delta |             % |          Size |   Nodes | Path                                                                               |
| -----: | ----: | ------------: | ------------: | ------: | ---------------------------------------------------------------------------------- |
| -14.3% | -66 B | 46.7% → 42.9% | 462 B → 396 B | 14 → 12 | `java.lang.Thread$FieldHolder ←.holder– java.util.concurrent.ForkJoinWorkerThread` |

##### `org.renaissance.harness.RenaissanceSuite$$$Lambda`

| Change | Delta |      % |        Size | Nodes | Path                                                                                                                                                                                                                                                         |
| -----: | ----: | -----: | ----------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| -16.7% |  -8 B | 100.0% | 48 B → 40 B |     1 | `org.renaissance.harness.RenaissanceSuite$$$Lambda+0x0000000501126000 ← (GC root)`                                                                                                                                                                           |
|    new |   0 B |   0.0% |         0 B | 0 → 1 | `org.renaissance.harness.RenaissanceSuite$$$Lambda+0x000000050111ec48 ←.argL0– java.lang.invoke.BoundMethodHandle$Species_L ←[120]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)` |
|    new |   0 B |   0.0% |         0 B | 0 → 1 | `org.renaissance.harness.RenaissanceSuite$$$Lambda+0x000000050111e600 ←.argL0– java.lang.invoke.BoundMethodHandle$Species_L ←[119]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)` |
|    new |   0 B |   0.0% |         0 B | 0 → 1 | `org.renaissance.harness.RenaissanceSuite$$$Lambda+0x0000000501107c80 ←.argL0– java.lang.invoke.BoundMethodHandle$Species_L ←[117]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)` |
|    new |   0 B |   0.0% |         0 B | 0 → 1 | `org.renaissance.harness.RenaissanceSuite$$$Lambda+0x000000050111ab40 ←.argL0– java.lang.invoke.BoundMethodHandle$Species_L ←[99]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)`  |

### Retained size

#### Regressions

Constructors with the largest increase in instance bytes, including nodes only the instances keep alive. Categories account for at least 1.0% of self size on the base or the current side.

| Change |       Delta |             % |                Size |       Instances | Constructor                                     |
| -----: | ----------: | ------------: | ------------------: | --------------: | ----------------------------------------------- |
| +34.5% | +58.273 KiB |   1.2% → 1.7% |   169 KiB → 227 KiB |   1,937 → 1,776 | `int[]`                                         |
|  +4.7% | +57.221 KiB |   8.8% → 9.5% | 1.18 MiB → 1.24 MiB |   2,678 → 2,819 | `java.lang.Class`                               |
| +32.4% | +39.193 KiB |   0.9% → 1.2% |   121 KiB → 160 KiB |       624 → 767 | `java.lang.invoke.MethodType`                   |
|  +3.4% | +32.666 KiB |   7.0% → 7.5% |   964 KiB → 996 KiB | 22,938 → 23,581 | `java.lang.String`                              |
|  +1.9% | +30.716 KiB | 11.5% → 12.1% | 1.54 MiB → 1.57 MiB | 23,684 → 24,314 | `byte[]`                                        |
|  +4.6% | +27.894 KiB |   4.4% → 4.8% |   606 KiB → 634 KiB |       119 → 122 | `java.util.concurrent.ConcurrentHashMap`        |
|  +4.7% | +27.812 KiB |   4.4% → 4.7% |   598 KiB → 626 KiB |         94 → 97 | `java.util.concurrent.ConcurrentHashMap$Node[]` |
|  +4.8% | +23.187 KiB |   3.5% → 3.8% |   483 KiB → 506 KiB |   6,259 → 6,631 | `java.util.concurrent.ConcurrentHashMap$Node`   |
| +14.1% | +19.728 KiB |   1.0% → 1.2% |   139 KiB → 159 KiB |               2 | `java.net.URLClassLoader`                       |
| +41.3% | +19.308 KiB |   0.3% → 0.5% | 46.7 KiB → 66.1 KiB |       162 → 229 | `java.lang.invoke.MethodTypeForm`               |
| +50.3% | +18.625 KiB |   0.3% → 0.4% | 37.1 KiB → 55.7 KiB |       111 → 162 | `java.lang.invoke.LambdaForm`                   |
| +41.3% | +16.953 KiB |   0.3% → 0.4% |   41.1 KiB → 58 KiB |       256 → 388 | `java.lang.ref.SoftReference[]`                 |
|  +3.0% | +15.929 KiB |   3.9% → 4.1% |   533 KiB → 549 KiB |   5,825 → 5,826 | `java.util.LinkedHashMap`                       |
| +11.8% | +14.724 KiB |   0.9% → 1.0% |   124 KiB → 139 KiB |              38 | `java.util.LinkedHashSet`                       |
| +11.6% | +14.724 KiB |   0.9% → 1.1% |   127 KiB → 141 KiB |               2 | `org.renaissance.core.ModuleLoader`             |
| +18.3% | +14.479 KiB |   0.6% → 0.7% | 79.3 KiB → 93.7 KiB |              27 | `org.renaissance.core.BenchmarkDescriptor`      |
|  +9.6% | +11.862 KiB |   0.9% → 1.0% |   123 KiB → 135 KiB |   1,191 → 1,323 | `java.util.LinkedHashMap$Entry`                 |
| +44.4% | +11.664 KiB |   0.2% → 0.3% | 26.3 KiB → 37.9 KiB |       116 → 167 | `java.lang.invoke.LambdaForm$Name[]`            |
| +19.0% | +10.562 KiB |   0.4% → 0.5% | 55.6 KiB → 66.2 KiB |               1 | `jdk.internal.util.ReferencedKeySet`            |
| +19.0% | +10.562 KiB |   0.4% → 0.5% | 55.6 KiB → 66.2 KiB |               1 | `jdk.internal.util.ReferencedKeyMap`            |

##### Array

|   Change |       Delta |             % |                Size |         Instances | Constructor                                        |
| -------: | ----------: | ------------: | ------------------: | ----------------: | -------------------------------------------------- |
|   +34.5% | +58.273 KiB |   1.2% → 1.7% |   169 KiB → 227 KiB |     1,937 → 1,776 | `int[]`                                            |
|    +1.9% | +30.716 KiB | 11.5% → 12.1% | 1.54 MiB → 1.57 MiB |   23,684 → 24,314 | `byte[]`                                           |
|    +4.7% | +27.812 KiB |   4.4% → 4.7% |   598 KiB → 626 KiB |           94 → 97 | `java.util.concurrent.ConcurrentHashMap$Node[]`    |
|   +41.3% | +16.953 KiB |   0.3% → 0.4% |   41.1 KiB → 58 KiB |         256 → 388 | `java.lang.ref.SoftReference[]`                    |
|   +44.4% | +11.664 KiB |   0.2% → 0.3% | 26.3 KiB → 37.9 KiB |         116 → 167 | `java.lang.invoke.LambdaForm$Name[]`               |
|   +46.4% |  +5.478 KiB |          0.1% | 11.8 KiB → 17.3 KiB |           40 → 54 | `java.lang.invoke.MethodHandle[]`                  |
| +2484.7% |  +3.494 KiB |         <0.1% |    144 B → 3.63 KiB |             1 → 4 | `java.lang.invoke.LambdaFormEditor$Transform[]`    |
|   +31.6% |  +3.445 KiB |          0.1% | 10.9 KiB → 14.3 KiB |         497 → 629 | `java.lang.Class[]`                                |
|  +111.0% |      +634 B |         <0.1% |    571 B → 1.18 KiB |                 3 | `scala.collection.mutable.HashMap$Node[]`          |
|    +2.3% |      +625 B |          0.2% |   26.4 KiB → 27 KiB |               447 | `java.lang.String[]`                               |
|      ~0% |      +400 B | 57.1% → 58.6% |            7.63 MiB | 100,005 → 100,010 | `java.lang.Double[]`                               |
|   +49.2% |      +256 B |         <0.1% |       520 B → 776 B |             3 → 4 | `java.lang.ClassValue$Entry[]`                     |
|   +35.7% |      +200 B |         <0.1% |       560 B → 760 B |            7 → 13 | `double[]`                                         |
|    +7.6% |      +180 B |         <0.1% |  2.3 KiB → 2.48 KiB |           16 → 17 | `java.util.WeakHashMap$Entry[]`                    |
|   +59.2% |      +180 B |         <0.1% |       304 B → 484 B |                 5 | `java.lang.invoke.LambdaForm$NamedFunction[]`      |
|  +133.3% |      +160 B |         <0.1% |       120 B → 280 B |             3 → 7 | `java.lang.invoke.BoundMethodHandle$SpeciesData[]` |
|   +12.5% |       +84 B |         <0.1% |       672 B → 756 B |                 2 | `java.lang.invoke.MethodHandle[][]`                |

##### Number

| Change |  Delta |             % |                Size |         Instances | Constructor        |
| -----: | -----: | ------------: | ------------------: | ----------------: | ------------------ |
|    ~0% | +200 B | 28.5% → 29.3% | 3.81 MiB → 3.82 MiB | 500,026 → 500,051 | `java.lang.Double` |

##### Object

| Change |       Delta |           % |                Size |     Instances | Constructor                                   |
| -----: | ----------: | ----------: | ------------------: | ------------: | --------------------------------------------- |
| +32.4% | +39.193 KiB | 0.9% → 1.2% |   121 KiB → 160 KiB |     624 → 767 | `java.lang.invoke.MethodType`                 |
|  +4.6% | +27.894 KiB | 4.4% → 4.8% |   606 KiB → 634 KiB |     119 → 122 | `java.util.concurrent.ConcurrentHashMap`      |
|  +4.8% | +23.187 KiB | 3.5% → 3.8% |   483 KiB → 506 KiB | 6,259 → 6,631 | `java.util.concurrent.ConcurrentHashMap$Node` |
| +14.1% | +19.728 KiB | 1.0% → 1.2% |   139 KiB → 159 KiB |             2 | `java.net.URLClassLoader`                     |
| +41.3% | +19.308 KiB | 0.3% → 0.5% | 46.7 KiB → 66.1 KiB |     162 → 229 | `java.lang.invoke.MethodTypeForm`             |
| +50.3% | +18.625 KiB | 0.3% → 0.4% | 37.1 KiB → 55.7 KiB |     111 → 162 | `java.lang.invoke.LambdaForm`                 |
|  +3.0% | +15.929 KiB | 3.9% → 4.1% |   533 KiB → 549 KiB | 5,825 → 5,826 | `java.util.LinkedHashMap`                     |
| +11.8% | +14.724 KiB | 0.9% → 1.0% |   124 KiB → 139 KiB |            38 | `java.util.LinkedHashSet`                     |
| +11.6% | +14.724 KiB | 0.9% → 1.1% |   127 KiB → 141 KiB |             2 | `org.renaissance.core.ModuleLoader`           |
| +18.3% | +14.479 KiB | 0.6% → 0.7% | 79.3 KiB → 93.7 KiB |            27 | `org.renaissance.core.BenchmarkDescriptor`    |
|  +9.6% | +11.862 KiB | 0.9% → 1.0% |   123 KiB → 135 KiB | 1,191 → 1,323 | `java.util.LinkedHashMap$Entry`               |
| +19.0% | +10.562 KiB | 0.4% → 0.5% | 55.6 KiB → 66.2 KiB |             1 | `jdk.internal.util.ReferencedKeySet`          |
| +19.0% | +10.562 KiB | 0.4% → 0.5% | 55.6 KiB → 66.2 KiB |             1 | `jdk.internal.util.ReferencedKeyMap`          |
| +44.3% |  +9.132 KiB |        0.2% | 20.6 KiB → 29.7 KiB |     317 → 463 | `java.lang.invoke.LambdaForm$Name`            |
| +19.2% |  +7.725 KiB | 0.3% → 0.4% | 40.3 KiB → 48.1 KiB |     711 → 848 | `java.lang.invoke.MemberName`                 |
| +11.4% |  +7.362 KiB |        0.5% | 64.8 KiB → 72.1 KiB |             1 | `org.renaissance.core.BenchmarkSuite`         |
| +11.6% |  +7.362 KiB |        0.5% | 63.3 KiB → 70.7 KiB |             4 | `java.util.Optional`                          |
| +26.6% |  +5.941 KiB |        0.2% | 22.3 KiB → 28.3 KiB |     627 → 796 | `jdk.internal.util.WeakReferenceKey`          |
| +58.8% |  +5.234 KiB |        0.1% |  8.9 KiB → 14.1 KiB |       17 → 27 | `java.lang.invoke.Invokers`                   |
|  +0.6% |  +4.644 KiB | 6.1% → 6.3% |   829 KiB → 834 KiB |            10 | `java.util.zip.ZipFile$Source`                |

##### String

| Change |       Delta |           % |              Size |       Instances | Constructor        |
| -----: | ----------: | ----------: | ----------------: | --------------: | ------------------ |
|  +3.4% | +32.666 KiB | 7.0% → 7.5% | 964 KiB → 996 KiB | 22,938 → 23,581 | `java.lang.String` |

#### Improvements

Constructors with the largest decrease in instance bytes, including nodes only the instances keep alive. Categories account for at least 1.0% of self size on the base or the current side.

| Change |        Delta |             % |                Size |       Instances | Constructor                                                 |
| -----: | -----------: | ------------: | ------------------: | --------------: | ----------------------------------------------------------- |
|  -6.4% | -607.397 KiB | 69.6% → 67.0% | 9.31 MiB → 8.72 MiB |       239 → 151 | `java.util.ArrayList`                                       |
|  -5.6% | -566.569 KiB | 73.8% → 71.5% | 9.87 MiB → 9.31 MiB |   2,043 → 2,157 | `java.lang.Object[]`                                        |
| -25.0% | -547.613 KiB | 16.0% → 12.3% | 2.14 MiB → 1.61 MiB |       437 → 420 | `java.util.HashMap$Node[]`                                  |
| -24.9% | -543.734 KiB | 15.9% → 12.3% |  2.13 MiB → 1.6 MiB |       403 → 386 | `java.util.HashMap`                                         |
| -26.3% | -541.632 KiB | 15.1% → 11.4% | 2.01 MiB → 1.49 MiB | 10,228 → 10,233 | `java.util.HashMap$Node`                                    |
| -98.7% |  -210.66 KiB |  1.6% → <0.1% |  213 KiB → 2.69 KiB |         35 → 43 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`  |
| -13.3% |   -1.093 KiB |          0.1% |  8.2 KiB → 7.11 KiB |         15 → 13 | `java.util.concurrent.ForkJoinPool$WorkQueue`               |
| -13.3% |       -1 KiB |  0.1% → <0.1% |   7.5 KiB → 6.5 KiB |         15 → 13 | `java.util.concurrent.ForkJoinTask[]`                       |
|  -7.7% |       -629 B |          0.1% | 8.01 KiB → 7.39 KiB |         64 → 59 | `java.lang.invoke.DirectMethodHandle$Special`               |
| -14.3% |       -464 B |         <0.1% | 3.16 KiB → 2.71 KiB |         14 → 12 | `java.util.concurrent.ForkJoinWorkerThread`                 |
| -87.5% |       -168 B |         <0.1% |        192 B → 24 B |           8 → 1 | `java.util.concurrent.ForkJoinTask$Aux`                     |
|  -1.7% |       -114 B |         <0.1% | 6.39 KiB → 6.28 KiB |               3 | `jdk.internal.loader.URLClassPath`                          |
|  -5.1% |        -68 B |         <0.1% | 1.29 KiB → 1.23 KiB |               1 | `java.lang.invoke.LambdaForm$Name[][]`                      |
|  -6.6% |        -66 B |         <0.1% |     1,006 B → 940 B |         30 → 28 | `java.lang.Thread$FieldHolder`                              |
|  -0.2% |         -9 B |         <0.1% | 3.59 KiB → 3.58 KiB |              22 | `java.net.URL`                                              |
|  -0.3% |         -9 B |         <0.1% | 3.02 KiB → 3.01 KiB |              10 | `jdk.internal.loader.URLClassPath$JarLoader`                |
| -16.7% |         -8 B |         <0.1% |         48 B → 40 B |           1 → 5 | `org.renaissance.harness.RenaissanceSuite$$$Lambda`         |
|  -0.2% |         -8 B |         <0.1% |  3.91 KiB → 3.9 KiB |               1 | `java.lang.Long[]`                                          |
|  -0.5% |         -2 B |         <0.1% |       380 B → 378 B |               1 | `org.renaissance.core.BenchmarkSuite$SuiteBenchmarkContext` |

##### Array

| Change |        Delta |             % |                Size |     Instances | Constructor                            |
| -----: | -----------: | ------------: | ------------------: | ------------: | -------------------------------------- |
|  -5.6% | -566.569 KiB | 73.8% → 71.5% | 9.87 MiB → 9.31 MiB | 2,043 → 2,157 | `java.lang.Object[]`                   |
| -25.0% | -547.613 KiB | 16.0% → 12.3% | 2.14 MiB → 1.61 MiB |     437 → 420 | `java.util.HashMap$Node[]`             |
| -13.3% |       -1 KiB |  0.1% → <0.1% |   7.5 KiB → 6.5 KiB |       15 → 13 | `java.util.concurrent.ForkJoinTask[]`  |
|  -5.1% |        -68 B |         <0.1% | 1.29 KiB → 1.23 KiB |             1 | `java.lang.invoke.LambdaForm$Name[][]` |
|  -0.2% |         -8 B |         <0.1% |  3.91 KiB → 3.9 KiB |             1 | `java.lang.Long[]`                     |

##### Object

| Change |        Delta |             % |                Size |       Instances | Constructor                                                 |
| -----: | -----------: | ------------: | ------------------: | --------------: | ----------------------------------------------------------- |
|  -6.4% | -607.397 KiB | 69.6% → 67.0% | 9.31 MiB → 8.72 MiB |       239 → 151 | `java.util.ArrayList`                                       |
| -24.9% | -543.734 KiB | 15.9% → 12.3% |  2.13 MiB → 1.6 MiB |       403 → 386 | `java.util.HashMap`                                         |
| -26.3% | -541.632 KiB | 15.1% → 11.4% | 2.01 MiB → 1.49 MiB | 10,228 → 10,233 | `java.util.HashMap$Node`                                    |
| -98.7% |  -210.66 KiB |  1.6% → <0.1% |  213 KiB → 2.69 KiB |         35 → 43 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`  |
| -13.3% |   -1.093 KiB |          0.1% |  8.2 KiB → 7.11 KiB |         15 → 13 | `java.util.concurrent.ForkJoinPool$WorkQueue`               |
|  -7.7% |       -629 B |          0.1% | 8.01 KiB → 7.39 KiB |         64 → 59 | `java.lang.invoke.DirectMethodHandle$Special`               |
| -14.3% |       -464 B |         <0.1% | 3.16 KiB → 2.71 KiB |         14 → 12 | `java.util.concurrent.ForkJoinWorkerThread`                 |
| -87.5% |       -168 B |         <0.1% |        192 B → 24 B |           8 → 1 | `java.util.concurrent.ForkJoinTask$Aux`                     |
|  -1.7% |       -114 B |         <0.1% | 6.39 KiB → 6.28 KiB |               3 | `jdk.internal.loader.URLClassPath`                          |
|  -6.6% |        -66 B |         <0.1% |     1,006 B → 940 B |         30 → 28 | `java.lang.Thread$FieldHolder`                              |
|  -0.2% |         -9 B |         <0.1% | 3.59 KiB → 3.58 KiB |              22 | `java.net.URL`                                              |
|  -0.3% |         -9 B |         <0.1% | 3.02 KiB → 3.01 KiB |              10 | `jdk.internal.loader.URLClassPath$JarLoader`                |
| -16.7% |         -8 B |         <0.1% |         48 B → 40 B |           1 → 5 | `org.renaissance.harness.RenaissanceSuite$$$Lambda`         |
|  -0.5% |         -2 B |         <0.1% |       380 B → 378 B |               1 | `org.renaissance.core.BenchmarkSuite$SuiteBenchmarkContext` |

#### Retainer paths

Retainer paths with the largest change in contribution to each constructor's retained size.

##### `int[]`

|  Change |       Delta |             % |                Size |     Nodes | Path                                                                                                                                         |
| ------: | ----------: | ------------: | ------------------: | --------: | -------------------------------------------------------------------------------------------------------------------------------------------- |
| +181.2% | +45.335 KiB | 14.8% → 31.0% |   25 KiB → 70.4 KiB | 905 → 713 | `int[] (unreachable)`                                                                                                                        |
|     new | +12.203 KiB |   0.0% → 5.4% |      0 B → 12.2 KiB |     0 → 4 | `int[] ← (GC root)`                                                                                                                          |
|   +0.6% |      +588 B | 57.3% → 42.8% | 96.7 KiB → 97.3 KiB |        10 | `int[] ←.entries– java.util.zip.ZipFile$Source ←(several paths)– (GC root)`                                                                  |
| removed |      -104 B |   0.1% → 0.0% |         104 B → 0 B |     1 → 0 | `int[] ←.data– jdk.internal.math.FDBigInteger ←[332]– jdk.internal.math.FDBigInteger[] ←[2]– java.lang.Object[] ←[2221]– java.lang.Object[]` |
| removed |      -104 B |   0.1% → 0.0% |         104 B → 0 B |     1 → 0 | `int[] ←.data– jdk.internal.math.FDBigInteger ←[333]– jdk.internal.math.FDBigInteger[] ←[2]– java.lang.Object[] ←[2221]– java.lang.Object[]` |

##### `java.lang.Class`

|    Change |       Delta |             % |                Size |         Nodes | Path                                                                                                                                                                   |
| --------: | ----------: | ------------: | ------------------: | ------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|     +4.9% | +40.982 KiB | 69.2% → 69.3% |   838 KiB → 879 KiB | 1,476 → 1,487 | `java.lang.Class ← (GC root)`                                                                                                                                          |
|    -99.8% | -16.074 KiB |  1.3% → <0.1% |     16.1 KiB → 32 B |             1 | `class scala.collection.immutable.Range$ ←[169]– java.lang.Object[] ←.elementData– java.util.ArrayList ←.classes– java.net.URLClassLoader ←(several paths)– (GC root)` |
| +22805.6% | +16.035 KiB |  <0.1% → 1.3% |     72 B → 16.1 KiB |             1 | `class scala.math.BigInt$ ←[171]– java.lang.Object[] ←.elementData– java.util.ArrayList ←.classes– java.net.URLClassLoader ←(several paths)– (GC root)`                |
|     +9.4% |  +4.695 KiB |   4.1% → 4.3% | 49.9 KiB → 54.6 KiB |       65 → 73 | `java.lang.Class ←(several paths)– (GC root)`                                                                                                                          |
|    +42.6% |  +3.704 KiB |   0.7% → 1.0% | 8.71 KiB → 12.4 KiB |       21 → 30 | `java.lang.invoke.LambdaForm ←(several java.lang.Class paths)– (GC root)`                                                                                              |

##### `java.lang.invoke.MethodType`

| Change |       Delta |             % |                Size |     Nodes | Path                                                                                      |
| -----: | ----------: | ------------: | ------------------: | --------: | ----------------------------------------------------------------------------------------- |
| +34.4% | +24.502 KiB | 58.9% → 59.8% | 71.2 KiB → 95.7 KiB | 574 → 710 | `java.lang.invoke.MethodType ←(several paths)– (GC root)`                                 |
| +36.6% | +12.792 KiB | 28.9% → 29.8% |   35 KiB → 47.8 KiB | 102 → 145 | `java.lang.invoke.MethodTypeForm ←(several java.lang.invoke.MethodType paths)– (GC root)` |
| +10.3% |      +847 B |   6.6% → 5.5% | 8.02 KiB → 8.85 KiB |   44 → 51 | `java.lang.invoke.MethodType ← (GC root)`                                                 |
| +18.9% |      +730 B |   3.1% → 2.8% | 3.78 KiB → 4.49 KiB |   10 → 12 | `java.lang.invoke.LambdaForm ←(several java.lang.invoke.MethodType paths)– (GC root)`     |
| +11.2% |      +192 B |   1.4% → 1.2% | 1.67 KiB → 1.86 KiB |   86 → 95 | `java.lang.Class[] ←(several java.lang.invoke.MethodType paths)– (GC root)`               |

##### `java.lang.String`

| Change |      Delta |             % |                Size |         Nodes | Path                                                                                                                                                                                                                                                                                                                                                                      |
| -----: | ---------: | ------------: | ------------------: | ------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +18.1% | +3.475 KiB |   2.0% → 2.3% | 19.2 KiB → 22.7 KiB |     232 → 291 | `java.lang.String ←.methodDescriptor– java.lang.invoke.MethodType ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                            |
| +38.7% | +3.445 KiB |   0.9% → 1.2% | 8.91 KiB → 12.4 KiB |     174 → 241 | `java.lang.String ←.key– java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                 |
| +38.7% | +3.445 KiB |   0.9% → 1.2% | 8.91 KiB → 12.4 KiB |     174 → 241 | `java.lang.String ←.key– java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite` |
|  +0.7% | +2.182 KiB | 34.4% → 33.5% |   332 KiB → 334 KiB | 8,723 → 8,768 | `java.lang.String ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                            |
|  +6.4% |     +768 B |   1.2% → 1.3% | 11.8 KiB → 12.5 KiB |       35 → 40 | `java.lang.String ←.value– java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.jar.Attributes ←.attr– java.util.jar.Manifest ←.referent– java.lang.ref.SoftReference ←.manRef– java.util.jar.JarFile ←(several paths)– (GC root)`                                                                                                    |

##### `byte[]`

| Change |      Delta |             % |                Size |     Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                      |
| -----: | ---------: | ------------: | ------------------: | --------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +0.6% | +3.976 KiB | 45.3% → 44.7% |   715 KiB → 719 KiB |        10 | `byte[] ←.cen– java.util.zip.ZipFile$Source ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                  |
| +16.6% | +2.668 KiB |   1.0% → 1.2% |   16 KiB → 18.7 KiB | 232 → 291 | `byte[] ←.value– java.lang.String ←.methodDescriptor– java.lang.invoke.MethodType ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                            |
| +38.7% | +2.529 KiB |   0.4% → 0.6% | 6.53 KiB → 9.06 KiB | 174 → 241 | `byte[] ←.value– java.lang.String ←.key– java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                 |
| +38.7% | +2.529 KiB |   0.4% → 0.6% | 6.53 KiB → 9.06 KiB | 174 → 241 | `byte[] ←.value– java.lang.String ←.key– java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite` |
|  +4.7% | +1.589 KiB |   2.1% → 2.2% | 33.6 KiB → 35.2 KiB | 942 → 976 | `byte[] (unreachable)`                                                                                                                                                                                                                                                                                                                                                                    |

##### `java.util.concurrent.ConcurrentHashMap`

| Change |      Delta |            % |                Size |     Nodes | Path                                                                                                                                                                          |
| -----: | ---------: | -----------: | ------------------: | --------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +54.6% | +13.05 KiB |  3.9% → 5.8% |   23.9 KiB → 37 KiB |         1 | `java.util.concurrent.ConcurrentHashMap ←.parallelLockMap– java.net.URLClassLoader ←(several paths)– (GC root)`                                                               |
| +17.4% | +9.648 KiB | 9.1% → 10.3% | 55.5 KiB → 65.1 KiB |         1 | `java.util.concurrent.ConcurrentHashMap ←.map– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType` |
|  +4.4% | +1.276 KiB |         4.8% |   29 KiB → 30.2 KiB | 630 → 658 | `java.lang.String ←(several java.util.concurrent.ConcurrentHashMap paths)– (GC root)`                                                                                         |
| +72.0% |     +849 B |  0.2% → 0.3% | 1.15 KiB → 1.98 KiB |         1 | `java.util.concurrent.ConcurrentHashMap ←.packages– java.net.URLClassLoader ←(several paths)– (GC root)`                                                                      |
|  +2.1% |     +799 B |  6.1% → 5.9% | 36.9 KiB → 37.6 KiB |         1 | `java.util.concurrent.ConcurrentHashMap ←.parallelLockMap– jdk.internal.loader.ClassLoaders$AppClassLoader ←(several paths)– (GC root)`                                       |

##### `java.util.concurrent.ConcurrentHashMap$Node[]`

| Change |      Delta |            % |                Size |     Nodes | Path                                                                                                                                                                                                                                 |
| -----: | ---------: | -----------: | ------------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| +54.8% | +13.05 KiB |  4.0% → 5.9% | 23.8 KiB → 36.9 KiB |         1 | `java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.parallelLockMap– java.net.URLClassLoader ←(several paths)– (GC root)`                                                               |
| +17.4% | +9.648 KiB | 9.3% → 10.4% |   55.4 KiB → 65 KiB |         1 | `java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType` |
|  +4.4% | +1.276 KiB |         4.8% |   29 KiB → 30.2 KiB | 630 → 658 | `java.lang.String ←(several java.util.concurrent.ConcurrentHashMap$Node[] paths)– (GC root)`                                                                                                                                         |
| +77.5% |     +849 B |  0.2% → 0.3% |  1.07 KiB → 1.9 KiB |         1 | `java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.packages– java.net.URLClassLoader ←(several paths)– (GC root)`                                                                      |
|  +2.1% |     +799 B |  6.2% → 6.0% | 36.8 KiB → 37.6 KiB |         1 | `java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.parallelLockMap– jdk.internal.loader.ClassLoaders$AppClassLoader ←(several paths)– (GC root)`                                       |

##### `java.util.concurrent.ConcurrentHashMap$Node`

| Change |      Delta |            % |                Size |     Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -----: | ---------: | -----------: | ------------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +4.4% | +1.276 KiB |         6.0% |   29 KiB → 30.2 KiB | 630 → 658 | `java.lang.String ←(several java.util.concurrent.ConcurrentHashMap$Node paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                                          |
|    new |     +390 B |  0.0% → 0.1% |         0 B → 390 B |     0 → 1 | `java.util.concurrent.ConcurrentHashMap$Node ←[8]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– java.lang.WeakPairMap ←.exports– class java.lang.Module$ReflectionData`                                                                                                                                                                                                                                     |
| +16.7% |     +389 B |         0.5% | 2.28 KiB → 2.66 KiB |     6 → 7 | `java.util.concurrent.ConcurrentHashMap$Node ←[0]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.permsMap– java.security.Permissions ←.permissions– java.security.ProtectionDomain ←(several paths)– (GC root)`                                                                                                                                                                                                   |
|    new |     +280 B |  0.0% → 0.1% |         0 B → 280 B |     0 → 2 | `java.util.concurrent.ConcurrentHashMap$Node ←[12]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.perms– java.io.FilePermissionCollection ←.val– java.util.concurrent.ConcurrentHashMap$Node ←[0]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.permsMap– java.security.Permissions ←.permissions– java.security.ProtectionDomain ←(several paths)– (GC root)` |
|    new |     +254 B | 0.0% → <0.1% |         0 B → 254 B |     0 → 1 | `java.util.concurrent.ConcurrentHashMap$Node ←[815]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.parallelLockMap– java.net.URLClassLoader ←(several paths)– (GC root)`                                                                                                                                                                                                                                          |

##### `java.net.URLClassLoader`

| Change |       Delta |             % |                Size |   Nodes | Path                                                                                      |
| -----: | ----------: | ------------: | ------------------: | ------: | ----------------------------------------------------------------------------------------- |
| +32.1% | +19.738 KiB | 44.0% → 51.0% | 61.4 KiB → 81.1 KiB |       1 | `java.net.URLClassLoader ←(several paths)– (GC root)`                                     |
|  -0.6% |      -453 B | 55.6% → 48.4% | 77.5 KiB → 77.1 KiB |       1 | `java.net.URLClassLoader ← (GC root)`                                                     |
| +84.1% |      +443 B |   0.4% → 0.6% |       527 B → 970 B | 19 → 31 | `java.lang.String ←(several java.net.URLClassLoader paths)– (GC root)`                    |
|    new |         0 B |          0.0% |                 0 B |   0 → 1 | `java.lang.invoke.ResolvedMethodName ←(several java.net.URLClassLoader paths)– (GC root)` |

##### `java.lang.invoke.MethodTypeForm`

| Change |       Delta |             % |                Size |     Nodes | Path                                                                                              |
| -----: | ----------: | ------------: | ------------------: | --------: | ------------------------------------------------------------------------------------------------- |
| +36.6% | +12.792 KiB | 74.8% → 72.3% |   35 KiB → 47.8 KiB | 102 → 145 | `java.lang.invoke.MethodTypeForm ←(several paths)– (GC root)`                                     |
| +58.6% |  +6.253 KiB | 22.8% → 25.6% | 10.7 KiB → 16.9 KiB |   54 → 77 | `java.lang.invoke.MethodTypeForm ←.form– java.lang.invoke.MethodType ←(several paths)– (GC root)` |
| +23.4% |      +268 B |   2.4% → 2.1% | 1.12 KiB → 1.38 KiB |     6 → 7 | `java.lang.invoke.MethodTypeForm ←.form– java.lang.invoke.MethodType`                             |

##### `java.lang.invoke.LambdaForm`

| Change |       Delta |             % |                Size |    Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -----: | ----------: | ------------: | ------------------: | -------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +62.4% | +17.765 KiB | 76.8% → 83.0% | 28.5 KiB → 46.2 KiB | 83 → 122 | `java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                                                                                           |
|    new |  +2.894 KiB |   0.0% → 5.2% |      0 B → 2.89 KiB |    0 → 1 | `java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                 |
|    new |  +1.423 KiB |   0.0% → 2.6% |      0 B → 1.42 KiB |    0 → 1 | `java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[1]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                       |
|    new |  +1.097 KiB |   0.0% → 2.0% |       0 B → 1.1 KiB |    0 → 1 | `java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[1]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
|    new |  +1.066 KiB |   0.0% → 1.9% |      0 B → 1.07 KiB |    0 → 1 | `java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                       |

##### `java.lang.ref.SoftReference[]`

| Change |       Delta |             % |                Size |    Nodes | Path                                                                                                                                             |
| -----: | ----------: | ------------: | ------------------: | -------: | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| +34.9% | +10.023 KiB | 69.9% → 66.7% | 28.7 KiB → 38.7 KiB | 88 → 130 | `java.lang.ref.SoftReference[] ←.lambdaForms– java.lang.invoke.MethodTypeForm ←(several paths)– (GC root)`                                       |
| +60.8% |  +4.789 KiB | 19.2% → 21.8% | 7.88 KiB → 12.7 KiB |  38 → 61 | `java.lang.ref.SoftReference[] ←.lambdaForms– java.lang.invoke.MethodTypeForm ←.form– java.lang.invoke.MethodType ←(several paths)– (GC root)`   |
| +46.8% |  +1.257 KiB |   6.5% → 6.8% | 2.69 KiB → 3.95 KiB | 88 → 130 | `java.lang.ref.SoftReference[] ←.methodHandles– java.lang.invoke.MethodTypeForm ←(several paths)– (GC root)`                                     |
| +73.7% |      +672 B |   2.2% → 2.7% |    912 B → 1.55 KiB |  38 → 61 | `java.lang.ref.SoftReference[] ←.methodHandles– java.lang.invoke.MethodTypeForm ←.form– java.lang.invoke.MethodType ←(several paths)– (GC root)` |
| +24.8% |      +208 B |   2.0% → 1.8% |    839 B → 1.02 KiB |    2 → 3 | `java.lang.ref.SoftReference[] ←.lambdaForms– java.lang.invoke.MethodTypeForm ←.form– java.lang.invoke.MethodType`                               |

##### `java.util.LinkedHashMap`

| Change |      Delta |           % |                Size | Nodes | Path                                                                                                                                                                                                                                                                                              |
| -----: | ---------: | ----------: | ------------------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +44.7% | +8.331 KiB | 3.5% → 4.9% |   18.6 KiB → 27 KiB |     1 | `java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                 |
| +44.7% | +8.331 KiB | 3.5% → 4.9% |   18.6 KiB → 27 KiB |     1 | `java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite` |
|  +6.4% | +1.171 KiB | 3.4% → 3.5% | 18.3 KiB → 19.5 KiB | 7 → 8 | `java.util.LinkedHashMap ←.map– java.util.jar.Attributes ←.attr– java.util.jar.Manifest ←.referent– java.lang.ref.SoftReference ←.manRef– java.util.jar.JarFile ←(several paths)– (GC root)`                                                                                                      |
| -58.0% |     -941 B | 0.3% → 0.1% |    1.58 KiB → 681 B |     1 | `java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[2]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                  |
| -58.0% |     -941 B | 0.3% → 0.1% |    1.58 KiB → 681 B |     1 | `java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[2]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite`  |

##### `java.util.LinkedHashSet`

| Change |      Delta |             % |                Size | Nodes | Path                                                                                                                                                                                                                                                               |
| -----: | ---------: | ------------: | ------------------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| +44.7% | +8.331 KiB | 15.0% → 19.4% |   18.6 KiB → 27 KiB |     1 | `java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                 |
| +44.7% | +8.331 KiB | 15.0% → 19.4% |   18.6 KiB → 27 KiB |     1 | `java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite` |
| -57.7% |     -941 B |   1.3% → 0.5% |    1.59 KiB → 689 B |     1 | `java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[2]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                  |
| -57.7% |     -941 B |   1.3% → 0.5% |    1.59 KiB → 689 B |     1 | `java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[2]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite`  |
|  +1.4% |     +266 B | 15.4% → 14.0% | 19.2 KiB → 19.4 KiB |     1 | `java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←[21]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                  |

##### `org.renaissance.core.ModuleLoader`

| Change |      Delta |     % |                Size | Nodes | Path                                                                                                                |
| -----: | ---------: | ----: | ------------------: | ----: | ------------------------------------------------------------------------------------------------------------------- |
| +11.6% | +7.362 KiB | 50.0% | 63.3 KiB → 70.7 KiB |     1 | `org.renaissance.core.ModuleLoader ← (GC root)`                                                                     |
| +11.6% | +7.362 KiB | 50.0% | 63.3 KiB → 70.7 KiB |     1 | `org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite` |

##### `org.renaissance.core.BenchmarkDescriptor`

| Change |       Delta |             % |                Size | Nodes | Path                                                                                     |
| -----: | ----------: | ------------: | ------------------: | ----: | ---------------------------------------------------------------------------------------- |
| +18.4% | +14.479 KiB | 99.2% → 99.3% | 78.6 KiB → 93.1 KiB |     1 | `java.util.HashMap ←(several org.renaissance.core.BenchmarkDescriptor paths)– (GC root)` |

##### `java.util.LinkedHashMap$Entry`

| Change |      Delta |             % |                Size |     Nodes | Path                                                                                                                                                                                                                                                                                                                                              |
| -----: | ---------: | ------------: | ------------------: | --------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +38.6% | +6.324 KiB | 13.3% → 16.8% | 16.4 KiB → 22.7 KiB | 174 → 241 | `java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                 |
| +38.6% | +6.324 KiB | 13.3% → 16.8% | 16.4 KiB → 22.7 KiB | 174 → 241 | `java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[19]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite` |
|  +8.1% | +1.191 KiB | 12.0% → 11.8% | 14.8 KiB → 15.9 KiB |   63 → 73 | `java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.jar.Attributes ←.attr– java.util.jar.Manifest ←.referent– java.lang.ref.SoftReference ←.manRef– java.util.jar.JarFile ←(several paths)– (GC root)`                                                                                                      |
| -73.0% |     -804 B |   0.9% → 0.2% |    1.08 KiB → 297 B |    11 → 3 | `java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[2]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                  |
| -73.0% |     -804 B |   0.9% → 0.2% |    1.08 KiB → 297 B |    11 → 3 | `java.util.LinkedHashMap$Entry ←(several paths)– java.util.LinkedHashMap ←.map– java.util.LinkedHashSet ←.value– java.util.HashMap$Node ←[2]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite`  |

##### `java.lang.invoke.LambdaForm$Name[]`

| Change |      Delta |             % |            Size |    Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -----: | ---------: | ------------: | --------------: | -------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +47.3% | +9.003 KiB | 72.4% → 73.9% | 19 KiB → 28 KiB | 83 → 122 | `java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|    new |     +422 B |   0.0% → 1.1% |     0 B → 422 B |    0 → 1 | `java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[1]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
|    new |     +406 B |   0.0% → 1.0% |     0 B → 406 B |    0 → 1 | `java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                       |
|    new |     +322 B |   0.0% → 0.8% |     0 B → 322 B |    0 → 1 | `java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[1]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                       |
|    new |     +306 B |   0.0% → 0.8% |     0 B → 306 B |    0 → 1 | `java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                                                                             |

##### `jdk.internal.util.ReferencedKeySet`

| Change |       Delta |      % |                Size | Nodes | Path                                                                                  |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------------------------------------------------------- |
| +19.0% | +10.562 KiB | 100.0% | 55.6 KiB → 66.2 KiB |     1 | `jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType` |

##### `jdk.internal.util.ReferencedKeyMap`

| Change |       Delta |      % |                Size | Nodes | Path                                                                                                                            |
| -----: | ----------: | -----: | ------------------: | ----: | ------------------------------------------------------------------------------------------------------------------------------- |
| +19.0% | +10.562 KiB | 100.0% | 55.6 KiB → 66.2 KiB |     1 | `jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType` |

##### `java.lang.invoke.MethodHandle[]`

|  Change |      Delta |             % |                Size |   Nodes | Path                                                                                                                                        |
| ------: | ---------: | ------------: | ------------------: | ------: | ------------------------------------------------------------------------------------------------------------------------------------------- |
|  +90.9% | +5.078 KiB | 47.3% → 61.7% | 5.59 KiB → 10.7 KiB | 11 → 21 | `java.lang.invoke.MethodHandle[] ←.invokers– java.lang.invoke.Invokers ←.invokers– java.lang.invoke.MethodType ←(several paths)– (GC root)` |
| +133.3% |     +192 B |   1.2% → 1.9% |       144 B → 336 B |   3 → 7 | `java.lang.invoke.MethodHandle[] ←.transformHelpers– java.lang.invoke.BoundMethodHandle$SpeciesData ←(several paths)– (GC root)`            |
|  +53.5% |      +92 B |   1.4% → 1.5% |       172 B → 264 B |       1 | `java.lang.invoke.MethodHandle[] ←.IDENTITY_MHS– class java.lang.invoke.MethodHandles`                                                      |
| +104.2% |      +50 B |   0.4% → 0.6% |         48 B → 98 B |       1 | `java.lang.invoke.MethodHandle[] ←[0]– java.lang.invoke.MethodHandle[][] ←.DOUBLE_MIXERS– class java.lang.invoke.StringConcatFactory`       |
|  +87.5% |      +42 B |   0.4% → 0.5% |         48 B → 90 B |       1 | `java.lang.invoke.MethodHandle[] ←.PREPENDERS– class java.lang.invoke.StringConcatFactory`                                                  |

##### `java.lang.invoke.LambdaFormEditor$Transform[]`

|   Change |      Delta |            % |             Size | Nodes | Path                                                                                                                                                                                                                                                                                |
| -------: | ---------: | -----------: | ---------------: | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +2484.7% | +3.494 KiB |       100.0% | 144 B → 3.63 KiB | 1 → 3 | `java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                                           |
|      new |  +2.63 KiB | 0.0% → 72.4% |   0 B → 2.63 KiB | 0 → 1 | `java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←.referent– java.lang.invoke.LambdaFormEditor$Transform ←[0]– java.lang.invoke.LambdaFormEditor$Transform[] ←.transformCache– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |

##### `java.lang.Class[]`

| Change |      Delta |             % |                Size |     Nodes | Path                                                                                  |
| -----: | ---------: | ------------: | ------------------: | --------: | ------------------------------------------------------------------------------------- |
| +36.5% | +3.164 KiB | 79.6% → 82.6% | 8.68 KiB → 11.8 KiB | 362 → 478 | `java.lang.Class[] ←.ptypes– java.lang.invoke.MethodType ←(several paths)– (GC root)` |
| +11.2% |     +192 B | 15.3% → 13.0% | 1.67 KiB → 1.86 KiB |   87 → 96 | `java.lang.Class[] ←(several paths)– (GC root)`                                       |
| +21.8% |      +96 B |   3.9% → 3.6% |       440 B → 536 B |   31 → 38 | `java.lang.Class[] ←.ptypes– java.lang.invoke.MethodType`                             |

##### `scala.collection.mutable.HashMap$Node[]`

|  Change |  Delta |             % |          Size | Nodes | Path                                                                                                                                              |
| ------: | -----: | ------------: | ------------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| +312.3% | +634 B | 35.6% → 69.5% | 203 B → 837 B |     1 | `scala.collection.mutable.HashMap$Node[] ←.scala$collection$mutable$HashMap$$table– scala.collection.mutable.HashMap ←(several paths)– (GC root)` |

##### `java.lang.String[]`

|  Change |  Delta |           % |          Size | Nodes | Path                             |
| ------: | -----: | ----------: | ------------: | ----: | -------------------------------- |
| +347.2% | +625 B | 0.7% → 2.9% | 180 B → 805 B |     1 | `java.lang.String[] ← (GC root)` |

##### `java.lang.Double[]`

| Change |     Delta |              % |                Size |            Nodes | Path                                                                                 |
| -----: | --------: | -------------: | ------------------: | ---------------: | ------------------------------------------------------------------------------------ |
| -72.0% | -5.49 MiB | 100.0% → 28.0% | 7.63 MiB → 2.14 MiB | 100,005 → 28,045 | `java.lang.Double[] ←(several paths)– (GC root)`                                     |
|    new |    +480 B |   0.0% → <0.1% |         0 B → 480 B |            0 → 6 | `java.lang.Double[] ← (GC root)`                                                     |
|    new |     +80 B |   0.0% → <0.1% |          0 B → 80 B |            0 → 1 | `java.lang.Double[] ←[39101]– java.lang.Object[] ←.elementData– java.util.ArrayList` |
|    new |     +80 B |   0.0% → <0.1% |          0 B → 80 B |            0 → 1 | `java.lang.Double[] ←[39100]– java.lang.Object[] ←.elementData– java.util.ArrayList` |
|    new |     +80 B |   0.0% → <0.1% |          0 B → 80 B |            0 → 1 | `java.lang.Double[] ←[39099]– java.lang.Object[] ←.elementData– java.util.ArrayList` |

##### `java.lang.ClassValue$Entry[]`

| Change |  Delta |            % |        Size | Nodes | Path                                                                                                             |
| -----: | -----: | -----------: | ----------: | ----: | ---------------------------------------------------------------------------------------------------------------- |
|    new | +256 B | 0.0% → 33.0% | 0 B → 256 B | 0 → 1 | `java.lang.ClassValue$Entry[] ←.cacheArray– java.lang.ClassValue$ClassValueMap ←.classValueMap– java.lang.Class` |

##### `double[]`

| Change | Delta |           % |       Size | Nodes | Path                                                                                                                                                                                                                                                                                                                 |
| -----: | ----: | ----------: | ---------: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    new | +40 B | 0.0% → 5.3% | 0 B → 40 B | 0 → 1 | `double[] ←.head– scala.collection.immutable.$colon$colon ←.expectedPoints– org.renaissance.jdk.concurrent.FjKmeans`                                                                                                                                                                                                 |
|    new | +40 B | 0.0% → 5.3% | 0 B → 40 B | 0 → 1 | `double[] ←.head– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.expectedPoints– org.renaissance.jdk.concurrent.FjKmeans`                                                                                                                                                 |
|    new | +40 B | 0.0% → 5.3% | 0 B → 40 B | 0 → 1 | `double[] ←.head– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.expectedPoints– org.renaissance.jdk.concurrent.FjKmeans`                                                                                                 |
|    new | +40 B | 0.0% → 5.3% | 0 B → 40 B | 0 → 1 | `double[] ←.head– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.expectedPoints– org.renaissance.jdk.concurrent.FjKmeans`                                                 |
|    new | +40 B | 0.0% → 5.3% | 0 B → 40 B | 0 → 1 | `double[] ←.head– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.next– scala.collection.immutable.$colon$colon ←.expectedPoints– org.renaissance.jdk.concurrent.FjKmeans` |

##### `java.util.WeakHashMap$Entry[]`

| Change |  Delta |           % |        Size | Nodes | Path                                                                                                         |
| -----: | -----: | ----------: | ----------: | ----: | ------------------------------------------------------------------------------------------------------------ |
|    new | +180 B | 0.0% → 7.1% | 0 B → 180 B | 0 → 1 | `java.util.WeakHashMap$Entry[] ←.table– java.lang.ClassValue$ClassValueMap ←.classValueMap– java.lang.Class` |

##### `java.lang.invoke.LambdaForm$NamedFunction[]`

|  Change |  Delta |             % |         Size | Nodes | Path                                                                                       |
| ------: | -----: | ------------: | -----------: | ----: | ------------------------------------------------------------------------------------------ |
| +375.0% | +180 B | 15.8% → 47.1% | 48 B → 228 B |     1 | `java.lang.invoke.LambdaForm$NamedFunction[] ←.NF_zero– class java.lang.invoke.LambdaForm` |

##### `java.lang.invoke.BoundMethodHandle$SpeciesData[]`

|  Change |  Delta |      % |          Size | Nodes | Path                                                                                                                                        |
| ------: | -----: | -----: | ------------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------- |
| +133.3% | +160 B | 100.0% | 120 B → 280 B | 3 → 7 | `java.lang.invoke.BoundMethodHandle$SpeciesData[] ←.extensions– java.lang.invoke.BoundMethodHandle$SpeciesData ←(several paths)– (GC root)` |

##### `java.lang.invoke.MethodHandle[][]`

| Change | Delta |             % |          Size | Nodes | Path                                                                                                |
| -----: | ----: | ------------: | ------------: | ----: | --------------------------------------------------------------------------------------------------- |
| +14.9% | +50 B | 50.0% → 51.1% | 336 B → 386 B |     1 | `java.lang.invoke.MethodHandle[][] ←.DOUBLE_MIXERS– class java.lang.invoke.StringConcatFactory`     |
| +10.1% | +34 B | 50.0% → 48.9% | 336 B → 370 B |     1 | `java.lang.invoke.MethodHandle[][] ←.DOUBLE_PREPENDERS– class java.lang.invoke.StringConcatFactory` |

##### `java.lang.Double`

| Change |        Delta |            % |              Size |            Nodes | Path                                                                    |
| -----: | -----------: | -----------: | ----------------: | ---------------: | ----------------------------------------------------------------------- |
| -72.0% | -562.187 KiB | 20.0% → 5.6% | 781 KiB → 219 KiB | 100,005 → 28,045 | `java.lang.Double ←[4]– java.lang.Double[] ←(several paths)– (GC root)` |
| -72.0% | -562.187 KiB | 20.0% → 5.6% | 781 KiB → 219 KiB | 100,005 → 28,045 | `java.lang.Double ←[3]– java.lang.Double[] ←(several paths)– (GC root)` |
| -72.0% | -562.187 KiB | 20.0% → 5.6% | 781 KiB → 219 KiB | 100,005 → 28,045 | `java.lang.Double ←[2]– java.lang.Double[] ←(several paths)– (GC root)` |
| -72.0% | -562.187 KiB | 20.0% → 5.6% | 781 KiB → 219 KiB | 100,005 → 28,045 | `java.lang.Double ←[1]– java.lang.Double[] ←(several paths)– (GC root)` |
| -72.0% | -562.187 KiB | 20.0% → 5.6% | 781 KiB → 219 KiB | 100,005 → 28,045 | `java.lang.Double ←[0]– java.lang.Double[] ←(several paths)– (GC root)` |

##### `java.lang.invoke.LambdaForm$Name`

|  Change |      Delta |             % |                Size |   Nodes | Path                                                                                                                                         |
| ------: | ---------: | ------------: | ------------------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------- |
| +111.7% | +2.093 KiB |  9.1% → 13.3% | 1.88 KiB → 3.97 KiB | 18 → 40 | `java.lang.invoke.LambdaForm$Name ←[6]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
|  +46.7% | +1.416 KiB | 14.7% → 14.9% | 3.03 KiB → 4.45 KiB | 33 → 56 | `java.lang.invoke.LambdaForm$Name ←[5]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
|  +47.6% | +1.373 KiB | 14.0% → 14.3% | 2.88 KiB → 4.26 KiB | 39 → 60 | `java.lang.invoke.LambdaForm$Name ←[4]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
|  +79.4% |     +800 B |   4.8% → 5.9% |  1,008 B → 1.77 KiB | 10 → 20 | `java.lang.invoke.LambdaForm$Name ←[7]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
|  +29.3% |     +738 B | 11.9% → 10.7% | 2.46 KiB → 3.18 KiB | 38 → 53 | `java.lang.invoke.LambdaForm$Name ←[3]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |

##### `java.lang.invoke.MemberName`

|  Change |      Delta |             % |                Size |    Nodes | Path                                                                                                                                                                                                                                     |
| ------: | ---------: | ------------: | ------------------: | -------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +48.6% | +2.365 KiB | 12.1% → 15.1% | 4.87 KiB → 7.24 KiB | 83 → 122 | `java.lang.invoke.MemberName ←.vmentry– java.lang.invoke.LambdaForm ←(several paths)– (GC root)`                                                                                                                                         |
|  +71.5% | +1.273 KiB |   4.4% → 6.4% | 1.78 KiB → 3.06 KiB |  35 → 59 | `java.lang.invoke.MemberName ←(several paths)– (GC root)`                                                                                                                                                                                |
| +100.0% |     +484 B |   1.2% → 2.0% |       484 B → 968 B |  11 → 22 | `java.lang.invoke.MemberName ←.member– java.lang.invoke.LambdaForm$NamedFunction ←.function– java.lang.invoke.LambdaForm$Name ←[6]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |
|  +80.0% |     +352 B |   1.1% → 1.6% |       440 B → 792 B |  10 → 18 | `java.lang.invoke.MemberName ←.member– java.lang.invoke.DirectMethodHandle ←(several paths)– (GC root)`                                                                                                                                  |
|  +33.3% |     +220 B |   1.6% → 1.8% |       660 B → 880 B |  15 → 20 | `java.lang.invoke.MemberName ←.member– java.lang.invoke.LambdaForm$NamedFunction ←.function– java.lang.invoke.LambdaForm$Name ←[4]– java.lang.invoke.LambdaForm$Name[] ←.names– java.lang.invoke.LambdaForm ←(several paths)– (GC root)` |

##### `org.renaissance.core.BenchmarkSuite`

| Change |      Delta |      % |                Size | Nodes | Path                                              |
| -----: | ---------: | -----: | ------------------: | ----: | ------------------------------------------------- |
| +11.4% | +7.362 KiB | 100.0% | 64.8 KiB → 72.1 KiB |     1 | `org.renaissance.core.BenchmarkSuite ← (GC root)` |

##### `java.util.Optional`

| Change |      Delta |      % |                Size | Nodes | Path                                                                     |
| -----: | ---------: | -----: | ------------------: | ----: | ------------------------------------------------------------------------ |
| +11.6% | +7.362 KiB | 100.0% | 63.3 KiB → 70.7 KiB |     1 | `java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite` |

##### `jdk.internal.util.WeakReferenceKey`

|  Change |  Delta |           % |             Size |  Nodes | Path                                                                                                                                                                                                                                                                                                                                                                                   |
| ------: | -----: | ----------: | ---------------: | -----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +866.7% | +936 B | 0.5% → 3.6% | 108 B → 1.02 KiB | 3 → 29 | `jdk.internal.util.WeakReferenceKey ←(several paths)– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType`                                                                                                                                                                                                   |
| +133.3% |  +48 B | 0.2% → 0.3% |      36 B → 84 B |      1 | `jdk.internal.util.WeakReferenceKey ←.key– java.util.concurrent.ConcurrentHashMap$Node ←[414]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType`                                                     |
|  -57.1% |  -48 B | 0.4% → 0.1% |      84 B → 36 B |      1 | `jdk.internal.util.WeakReferenceKey ←.key– java.util.concurrent.ConcurrentHashMap$Node ←.next– java.util.concurrent.ConcurrentHashMap$Node ←[414]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType` |
| removed |  -36 B | 0.2% → 0.0% |       36 B → 0 B |  1 → 0 | `jdk.internal.util.WeakReferenceKey ←.key– java.util.concurrent.ConcurrentHashMap$Node ←.next– java.util.concurrent.ConcurrentHashMap$Node ←[32]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType`  |
| removed |  -36 B | 0.2% → 0.0% |       36 B → 0 B |  1 → 0 | `jdk.internal.util.WeakReferenceKey ←.key– java.util.concurrent.ConcurrentHashMap$Node ←[94]– java.util.concurrent.ConcurrentHashMap$Node[] ←.table– java.util.concurrent.ConcurrentHashMap ←.map– jdk.internal.util.ReferencedKeyMap ←.map– jdk.internal.util.ReferencedKeySet ←.internTable– class java.lang.invoke.MethodType`                                                      |

##### `java.lang.invoke.Invokers`

| Change |      Delta |             % |              Size |   Nodes | Path                                                                                            |
| -----: | ---------: | ------------: | ----------------: | ------: | ----------------------------------------------------------------------------------------------- |
| +90.9% | +5.234 KiB | 64.7% → 77.8% | 5.76 KiB → 11 KiB | 11 → 21 | `java.lang.invoke.Invokers ←.invokers– java.lang.invoke.MethodType ←(several paths)– (GC root)` |

##### `java.util.zip.ZipFile$Source`

| Change |      Delta |      % |              Size | Nodes | Path                                                       |
| -----: | ---------: | -----: | ----------------: | ----: | ---------------------------------------------------------- |
|  +0.6% | +4.644 KiB | 100.0% | 829 KiB → 834 KiB |    10 | `java.util.zip.ZipFile$Source ←(several paths)– (GC root)` |

##### `java.util.ArrayList`

|  Change |        Delta |             % |                Size |            Nodes | Path                                                                                                                                                                          |
| ------: | -----------: | ------------: | ------------------: | ---------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -72.6% |   -5.537 MiB | 82.0% → 24.0% | 7.63 MiB → 2.09 MiB | 100,000 → 27,417 | `java.lang.Double[] ←(several java.util.ArrayList paths)– (GC root)`                                                                                                          |
| +674.9% |   +5.494 MiB |  8.7% → 72.4% |  834 KiB → 6.31 MiB |            1 → 5 | `java.util.ArrayList ← (GC root)`                                                                                                                                             |
| removed |  -115.14 KiB |   1.2% → 0.0% |       115 KiB → 0 B |           17 → 0 | `java.util.ArrayList ←.value– java.util.HashMap$Node ←[1]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                                               |
| removed | -107.679 KiB |   1.1% → 0.0% |       108 KiB → 0 B |           15 → 0 | `java.util.ArrayList ←.value– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap` |
| removed | -107.632 KiB |   1.1% → 0.0% |       108 KiB → 0 B |           15 → 0 | `java.util.ArrayList ←.value– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                |

##### `java.lang.Object[]`

|  Change |        Delta |             % |                Size |            Nodes | Path                                                                                                                                                                                                            |
| ------: | -----------: | ------------: | ------------------: | ---------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +674.9% |   +5.494 MiB |  8.3% → 67.7% |  834 KiB → 6.31 MiB |            1 → 3 | `java.lang.Object[] ←.elementData– java.util.ArrayList`                                                                                                                                                         |
|  -72.0% |   -5.489 MiB | 77.3% → 23.0% | 7.63 MiB → 2.14 MiB | 100,000 → 28,042 | `java.lang.Double[] ←(several java.lang.Object[] paths)– (GC root)`                                                                                                                                             |
| removed | -114.875 KiB |   1.1% → 0.0% |       115 KiB → 0 B |           17 → 0 | `java.lang.Object[] ←.elementData– java.util.ArrayList ←.value– java.util.HashMap$Node ←[1]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                                               |
| removed | -107.445 KiB |   1.1% → 0.0% |       107 KiB → 0 B |           15 → 0 | `java.lang.Object[] ←.elementData– java.util.ArrayList ←.value– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap` |
| removed | -107.398 KiB |   1.1% → 0.0% |       107 KiB → 0 B |           15 → 0 | `java.lang.Object[] ←.elementData– java.util.ArrayList ←.value– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                |

##### `java.util.HashMap$Node[]`

|  Change |        Delta |             % |                Size |  Nodes | Path                                                                                                                                                                                                |
| ------: | -----------: | ------------: | ------------------: | -----: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -64.6% | -361.449 KiB | 25.5% → 12.0% |   560 KiB → 198 KiB | 17 → 8 | `java.util.HashMap$Node[] ←.table– java.util.HashMap`                                                                                                                                               |
| removed | -210.683 KiB |   9.6% → 0.0% |       211 KiB → 0 B |  9 → 0 | `java.util.HashMap$Node[] ←.table– java.util.HashMap ←.result– org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                                                                            |
|  +18.4% |  +14.479 KiB |   3.6% → 5.7% |   78.5 KiB → 93 KiB |      1 | `java.util.HashMap$Node[] ←.table– java.util.HashMap ←(several paths)– (GC root)`                                                                                                                   |
|  +11.6% |   +7.362 KiB |   2.9% → 4.3% | 63.2 KiB → 70.6 KiB |      1 | `java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                 |
|  +11.6% |   +7.362 KiB |   2.9% → 4.3% | 63.2 KiB → 70.6 KiB |      1 | `java.util.HashMap$Node[] ←.table– java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite` |

##### `java.util.HashMap`

|  Change |        Delta |             % |                Size |  Nodes | Path                                                                                                                                                              |
| ------: | -----------: | ------------: | ------------------: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -64.6% | -361.871 KiB | 25.7% → 12.1% |   560 KiB → 199 KiB | 18 → 9 | `java.util.HashMap ← (GC root)`                                                                                                                                   |
| removed | -211.105 KiB |   9.7% → 0.0% |       211 KiB → 0 B |  9 → 0 | `java.util.HashMap ←.result– org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`                                                                            |
|  +18.4% |  +14.479 KiB |   3.6% → 5.7% | 78.6 KiB → 93.1 KiB |      1 | `java.util.HashMap ←(several paths)– (GC root)`                                                                                                                   |
|  +11.6% |   +7.362 KiB |   2.9% → 4.3% | 63.3 KiB → 70.7 KiB |      1 | `java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader`                                                                                 |
|  +11.6% |   +7.362 KiB |   2.9% → 4.3% | 63.3 KiB → 70.7 KiB |      1 | `java.util.HashMap ←.jarResourcePathsByModule– org.renaissance.core.ModuleLoader ←.value– java.util.Optional ←.moduleLoader– org.renaissance.core.BenchmarkSuite` |

##### `java.util.HashMap$Node`

|  Change |        Delta |            % |               Size |  Nodes | Path                                                                                                                                                  |
| ------: | -----------: | -----------: | -----------------: | -----: | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -88.7% | -289.925 KiB | 15.8% → 2.4% | 327 KiB → 36.9 KiB | 17 → 6 | `java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                                                    |
| removed | -216.132 KiB | 10.5% → 0.0% |      216 KiB → 0 B | 15 → 0 | `java.util.HashMap$Node ←.next– java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                     |
| removed | -120.738 KiB |  5.9% → 0.0% |      121 KiB → 0 B |  9 → 0 | `java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap ←.result– org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask` |
| removed | -115.605 KiB |  5.6% → 0.0% |      116 KiB → 0 B | 17 → 0 | `java.util.HashMap$Node ←[1]– java.util.HashMap$Node[] ←.table– java.util.HashMap`                                                                    |
| removed | -108.089 KiB |  5.2% → 0.0% |      108 KiB → 0 B | 15 → 0 | `java.util.HashMap$Node ←.next– java.util.HashMap$Node ←.next– java.util.HashMap$Node ←[5]– java.util.HashMap$Node[] ←.table– java.util.HashMap`      |

##### `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask`

|  Change |        Delta |            % |               Size |   Nodes | Path                                                                                                       |
| ------: | -----------: | -----------: | -----------------: | ------: | ---------------------------------------------------------------------------------------------------------- |
|  -98.7% | -210.605 KiB |       100.0% | 213 KiB → 2.69 KiB | 35 → 43 | `org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask ← (GC root)`                                     |
| removed |        -56 B | <0.1% → 0.0% |         56 B → 0 B |   1 → 0 | `java.util.ArrayList ←(several org.renaissance.jdk.concurrent.JavaKMeans$AssignmentTask paths)– (GC root)` |

##### `java.util.concurrent.ForkJoinPool$WorkQueue`

| Change |      Delta |      % |               Size |   Nodes | Path                                                      |
| -----: | ---------: | -----: | -----------------: | ------: | --------------------------------------------------------- |
| -13.3% | -1.093 KiB | 100.0% | 8.2 KiB → 7.11 KiB | 15 → 13 | `java.util.concurrent.ForkJoinPool$WorkQueue ← (GC root)` |

##### `java.util.concurrent.ForkJoinTask[]`

| Change |  Delta |      % |              Size |   Nodes | Path                                                                                       |
| -----: | -----: | -----: | ----------------: | ------: | ------------------------------------------------------------------------------------------ |
| -13.3% | -1 KiB | 100.0% | 7.5 KiB → 6.5 KiB | 15 → 13 | `java.util.concurrent.ForkJoinTask[] ←.array– java.util.concurrent.ForkJoinPool$WorkQueue` |

##### `java.lang.invoke.DirectMethodHandle$Special`

|  Change |  Delta |           % |        Size | Nodes | Path                                                                                                                                                                         |
| ------: | -----: | ----------: | ----------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed | -141 B | 1.7% → 0.0% | 141 B → 0 B | 1 → 0 | `java.lang.invoke.DirectMethodHandle$Special ←[30]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)` |
| removed | -141 B | 1.7% → 0.0% | 141 B → 0 B | 1 → 0 | `java.lang.invoke.DirectMethodHandle$Special ←[28]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)` |
|     new | +139 B | 0.0% → 1.8% | 0 B → 139 B | 0 → 1 | `java.lang.invoke.DirectMethodHandle$Special ←[27]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.jdk.concurrent.FjKmeans ←(several paths)– (GC root)`   |
| removed | -136 B | 1.7% → 0.0% | 136 B → 0 B | 1 → 0 | `java.lang.invoke.DirectMethodHandle$Special ←[25]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)` |
| removed | -134 B | 1.6% → 0.0% | 134 B → 0 B | 1 → 0 | `java.lang.invoke.DirectMethodHandle$Special ←[1]– java.lang.Object[] ←.<resolved_references>– class scala.runtime.LazyVals$ ←(several paths)– (GC root)`                    |

##### `java.util.concurrent.ForkJoinWorkerThread`

| Change |  Delta |      % |                Size |   Nodes | Path                                                    |
| -----: | -----: | -----: | ------------------: | ------: | ------------------------------------------------------- |
| -14.3% | -464 B | 100.0% | 3.16 KiB → 2.71 KiB | 14 → 12 | `java.util.concurrent.ForkJoinWorkerThread ← (GC root)` |

##### `java.util.concurrent.ForkJoinTask$Aux`

| Change |  Delta |      % |         Size | Nodes | Path                                                |
| -----: | -----: | -----: | -----------: | ----: | --------------------------------------------------- |
| -87.5% | -168 B | 100.0% | 192 B → 24 B | 8 → 1 | `java.util.concurrent.ForkJoinTask$Aux ← (GC root)` |

##### `jdk.internal.loader.URLClassPath`

| Change |  Delta |             % |                Size | Nodes | Path                                                                                          |
| -----: | -----: | ------------: | ------------------: | ----: | --------------------------------------------------------------------------------------------- |
|  -4.0% | -104 B | 39.8% → 38.9% | 2.54 KiB → 2.44 KiB |     1 | `jdk.internal.loader.URLClassPath ←.ucp– java.net.URLClassLoader ←(several paths)– (GC root)` |
|  -0.3% |  -10 B | 47.5% → 48.1% | 3.03 KiB → 3.02 KiB |     1 | `jdk.internal.loader.URLClassPath ←.ucp– java.net.URLClassLoader`                             |

##### `java.lang.invoke.LambdaForm$Name[][]`

| Change | Delta |      % |                Size | Nodes | Path                                                                                           |
| -----: | ----: | -----: | ------------------: | ----: | ---------------------------------------------------------------------------------------------- |
|  -5.1% | -68 B | 100.0% | 1.29 KiB → 1.23 KiB |     1 | `java.lang.invoke.LambdaForm$Name[][] ←.INTERNED_ARGUMENTS– class java.lang.invoke.LambdaForm` |

##### `java.lang.Thread$FieldHolder`

| Change | Delta |             % |          Size |   Nodes | Path                                                                               |
| -----: | ----: | ------------: | ------------: | ------: | ---------------------------------------------------------------------------------- |
| -14.3% | -66 B | 45.9% → 42.1% | 462 B → 396 B | 14 → 12 | `java.lang.Thread$FieldHolder ←.holder– java.util.concurrent.ForkJoinWorkerThread` |

##### `java.net.URL`

| Change | Delta |             % |              Size | Nodes | Path                                                                                                                                                                            |
| -----: | ----: | ------------: | ----------------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +12.5% | +96 B | 20.9% → 23.5% |     768 B → 864 B | 8 → 9 | `java.net.URL ←(several paths)– (GC root)`                                                                                                                                      |
| -50.0% | -96 B |   5.2% → 2.6% |      192 B → 96 B | 2 → 1 | `java.net.URL ←(several paths)– jdk.internal.loader.URLClassPath ←.ucp– java.net.URLClassLoader ←(several paths)– (GC root)`                                                    |
|  -0.4% |  -5 B | 35.7% → 35.6% |          1.28 KiB |     5 | `java.net.URL ←.base– jdk.internal.loader.URLClassPath$JarLoader ←(several paths)– jdk.internal.loader.URLClassPath ←.ucp– java.net.URLClassLoader`                             |
|  -0.4% |  -4 B |         27.6% | 1,016 B → 1,012 B |     4 | `java.net.URL ←.base– jdk.internal.loader.URLClassPath$JarLoader ←(several paths)– jdk.internal.loader.URLClassPath ←.ucp– java.net.URLClassLoader ←(several paths)– (GC root)` |

##### `jdk.internal.loader.URLClassPath$JarLoader`

| Change | Delta |     % |                Size | Nodes | Path                                                                                                                                                       |
| -----: | ----: | ----: | ------------------: | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  -0.3% |  -5 B | 51.6% | 1.56 KiB → 1.55 KiB |     5 | `jdk.internal.loader.URLClassPath$JarLoader ←(several paths)– jdk.internal.loader.URLClassPath ←.ucp– java.net.URLClassLoader`                             |
|  -0.3% |  -4 B | 40.2% |            1.21 KiB |     4 | `jdk.internal.loader.URLClassPath$JarLoader ←(several paths)– jdk.internal.loader.URLClassPath ←.ucp– java.net.URLClassLoader ←(several paths)– (GC root)` |

##### `org.renaissance.harness.RenaissanceSuite$$$Lambda`

| Change | Delta |      % |        Size | Nodes | Path                                                                                                                                                                                                                                                         |
| -----: | ----: | -----: | ----------: | ----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| -16.7% |  -8 B | 100.0% | 48 B → 40 B |     1 | `org.renaissance.harness.RenaissanceSuite$$$Lambda+0x0000000501126000 ← (GC root)`                                                                                                                                                                           |
|    new |   0 B |   0.0% |         0 B | 0 → 1 | `org.renaissance.harness.RenaissanceSuite$$$Lambda+0x000000050111ec48 ←.argL0– java.lang.invoke.BoundMethodHandle$Species_L ←[120]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)` |
|    new |   0 B |   0.0% |         0 B | 0 → 1 | `org.renaissance.harness.RenaissanceSuite$$$Lambda+0x000000050111e600 ←.argL0– java.lang.invoke.BoundMethodHandle$Species_L ←[119]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)` |
|    new |   0 B |   0.0% |         0 B | 0 → 1 | `org.renaissance.harness.RenaissanceSuite$$$Lambda+0x0000000501107c80 ←.argL0– java.lang.invoke.BoundMethodHandle$Species_L ←[117]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)` |
|    new |   0 B |   0.0% |         0 B | 0 → 1 | `org.renaissance.harness.RenaissanceSuite$$$Lambda+0x000000050111ab40 ←.argL0– java.lang.invoke.BoundMethodHandle$Species_L ←[99]– java.lang.Object[] ←.<resolved_references>– class org.renaissance.harness.RenaissanceSuite$ ←(several paths)– (GC root)`  |

##### `java.lang.Long[]`

| Change | Delta |      % |               Size | Nodes | Path                                                       |
| -----: | ----: | -----: | -----------------: | ----: | ---------------------------------------------------------- |
|  -0.2% |  -8 B | 100.0% | 3.91 KiB → 3.9 KiB |     1 | `java.lang.Long[] ←.cache– class java.lang.Long$LongCache` |

##### `org.renaissance.core.BenchmarkSuite$SuiteBenchmarkContext`

| Change | Delta |      % |          Size | Nodes | Path                                                                    |
| -----: | ----: | -----: | ------------: | ----: | ----------------------------------------------------------------------- |
|  -0.5% |  -2 B | 100.0% | 380 B → 378 B |     1 | `org.renaissance.core.BenchmarkSuite$SuiteBenchmarkContext ← (GC root)` |
