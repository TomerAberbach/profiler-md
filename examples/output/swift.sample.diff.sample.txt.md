# Wall clock sample profile diff

Collected 6,824 → 8,289 samples (+1,465 samples, +21.5%).

| Category         |  Change |  Delta |             % | Wall clock samples |
| ---------------- | ------: | -----: | ------------: | -----------------: |
| Idle             |  +33.4% | +1,203 | 52.7% → 57.9% |      3,598 → 4,801 |
| Ours             |  +10.4% |   +216 | 30.3% → 27.6% |      2,068 → 2,284 |
| Standard library |   -6.4% |    -51 |  11.7% → 9.0% |          795 → 744 |
| Native           |  +25.4% |    +92 |   5.3% → 5.5% |          362 → 454 |
| Unknown          | +500.0% |     +5 |  <0.1% → 0.1% |              1 → 6 |

Paths starting with `./` or `../` are relative to `/src/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 2,923 → 4,036 samples (42.8% → 48.7%, self 2.3% → 1.7%) start_wqthread at /usr/lib/system/libsystem_pthread.dylib
│   └── 2,766 → 3,894 samples (40.5% → 47.0%) _pthread_wqthread
│       ├── 2,707 → 3,774 samples (39.7% → 45.5%) __workq_kernreturn at /usr/lib/system/libsystem_kernel.dylib
│       └── 59 → 120 samples (0.9% → 1.4%) _dispatch_worker_thread2 at /usr/lib/system/libdispatch.dylib …
├── … 3,040 → 3,311 samples (44.5% → 39.9%) countNodes(in:) at ./Sources/profile/main.swift
│   ├── 1,807 → 2,253 samples (26.5% → 27.2%) static Parser.parse(source:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift
│   │   ├── … 0 → 2,232 samples (0.0% → 26.9%) Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift
│   │   │   ├── … 0 → 2,157 samples (0.0% → 26.0%) Parser.parseItem(isAtTopLevel:allowInitDecl:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift
│   │   │   │   └── 0 → 2,155 samples (0.0% → 26.0%) 12 more callees, led by (0.0% → 10.4%) Parser.parseDeclaration(in:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift
│   │   │   └── 0 → 74 samples (0.0% → 0.9%) 9 more callees, led by (0.0% → 0.6%) Parser.registerNodeForIncrementalParse(node:startToken:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/IncrementalParseTransition.swift
│   │   └── … 1,785 → 0 samples (26.2% → 0.0%) Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift
│   │       ├── … 1,715 → 0 samples (25.1% → 0.0%) Parser.parseItem(isAtTopLevel:allowInitDecl:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift
│   │       │   ├── … 369 → 0 samples (5.4% → 0.0%) Parser.parseSequenceExpressionElement(flavor:pattern:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift
│   │       │   │   ├── … 92 → 0 samples (1.3% → 0.0%) Parser.parseIdentifierExpression(flavor:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift
│   │       │   │   │   └── … 31 → 0 samples (0.5% → 0.0%, self 1.5% → 2.1% globally) Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift
│   │       │   │   └── 241 → 0 samples (3.5% → 0.0%) 2 more callees, led by (3.3% → 0.0%) Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)
│   │       │   └── 1,322 → 0 samples (19.4% → 0.0%) 11 more callees, led by (10.3% → 0.0%) Parser.parseDeclaration(inMemberDeclList:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift
│   │       └── 65 → 0 samples (1.0% → 0.0%) 8 more callees, led by (0.6% → 0.0%) Parser.registerNodeForIncrementalParse(node:startToken:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/IncrementalParseTransition.swift
│   └── 1,210 → 1,030 samples (17.7% → 12.4%) SyntaxVisitor.walk<A>(_:) at ./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift
│       ├── 1,210 → 0 samples (17.7% → 0.0%, self 1.3% → 0.0%) SyntaxVisitor.visit(_:)
│       │   ├── … 526 → 0 samples (7.7% → 0.0%, self 0.6% → 0.0%, self 0.6% → 0.7% globally) KindCounter.visitAny(_:) at ./Sources/profile/main.swift
│       │   │   ├── 65 → 0 samples (1.0% → 0.0%, self 1.5% → 1.7% globally) Hasher.init(_seed:) at /usr/lib/swift/libswiftCore.dylib
│       │   │   ├── 19 → 0 samples (0.3% → 0.0%, self 0.3% → 0.7% globally) <deduplicated_symbol> at 0x6b7fc at /usr/lib/swift/libswiftCore.dylib
│       │   │   └── 404 → 0 samples (5.9% → 0.0%) 12 more callees, led by (2.7% → 0.0%) specialized __RawDictionaryStorage.find<A>(_:) at /tmp/*/profile
│       │   ├── … 274 → 0 samples (4.0% → 0.0%, self 2.8% → 0.0%) SyntaxVisitor.visitChildren(_:) at ./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift
│       │   │   └── 83 → 0 samples (1.2% → 0.0%) 7 more callees, led by (0.4% → 0.0%) swift_release at /usr/lib/swift/libswiftCore.dylib
│       │   ├── … 149 → 0 samples (2.2% → 0.0%) SyntaxVisitor.visitChildren(_:) at /tmp/*/profile
│       │   │   ├── 54 → 0 samples (0.8% → 0.0%, self 1.9% → 0.8% globally) swift_release at /usr/lib/swift/libswiftCore.dylib
│       │   │   └── 52 → 0 samples (0.8% → 0.0%, self 1.5% → 0.7% globally) swift_retain at /usr/lib/swift/libswiftCore.dylib
│       │   ├── … 35 → 0 samples (0.5% → 0.0%) SyntaxVisitor.visitChildren(_:) at ./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift
│       │   └── 135 → 0 samples (2.0% → 0.0%) 13 more callees, led by (0.4% → 0.0%) swift_release_n at /usr/lib/swift/libswiftCore.dylib
│       └── … 0 → 1,012 samples (0.0% → 12.2%) SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:) at ./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift
│           ├── 0 → 126 samples (0.0% → 1.5%) SyntaxVisitor.visitSequenceExprSyntaxImpl(_:)
│           │   └── 0 → 122 samples (0.0% → 1.5%) SyntaxVisitor.visitExprListSyntaxImpl(_:)
│           │       └── 0 → 81 samples (0.0% → 1.0%) SyntaxVisitor.visitFunctionCallExprSyntaxImpl(_:)
│           │           ├── 0 → 33 samples (0.0% → 0.4%) SyntaxVisitor.visitLabeledExprListSyntaxImpl(_:)
│           │           └── 0 → 9 samples (0.0% → 0.1%) Syntax.layoutBuffer.getter at ./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift
│           │               └── 0 → 9 samples (0.0% → 0.1%, self 0.0% → 1.5% globally) SyntaxDataArena.createLayoutDataImpl(_:)
│           └── 0 → 886 samples (0.0% → 10.7%) 24 more callees, led by (0.0% → 1.9%) SyntaxVisitor.visitReturnStmtSyntaxImpl(_:)
└── … 840 → 907 samples (12.3% → 10.9%, self 13.0% → 12.0% globally) mach_msg2_trap at /usr/lib/system/libsystem_kernel.dylib
```

## Hottest functions

### Self wall clock samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change |  Delta |             % | Wall clock samples | Function                                                               | Location                                                                            |
| ------: | -----: | ------------: | -----------------: | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
|  +40.4% | +1,096 | 39.7% → 45.9% |      2,711 → 3,807 | `__workq_kernreturn`                                                   | `/usr/lib/system/libsystem_kernel.dylib`                                            |
|     new |   +123 |   0.0% → 1.5% |            0 → 123 | `SyntaxDataArena.createLayoutDataImpl(_:)`                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                  |
|  +12.1% |   +107 | 13.0% → 12.0% |          887 → 994 | `mach_msg2_trap`                                                       | `/usr/lib/system/libsystem_kernel.dylib`                                            |
|  +74.7% |    +74 |   1.5% → 2.1% |           99 → 173 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)`            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`            |
| +177.3% |    +39 |   0.3% → 0.7% |            22 → 61 | `<deduplicated_symbol> at 0x6b7fc`                                     | `/usr/lib/swift/libswiftCore.dylib`                                                 |
|  +35.2% |    +37 |   1.5% → 1.7% |          105 → 142 | `Hasher.init(_seed:)`                                                  | `/usr/lib/swift/libswiftCore.dylib`                                                 |
|  +50.0% |    +34 |   1.0% → 1.2% |           68 → 102 | `_platform_memmove`                                                    | `/usr/lib/system/libsystem_platform.dylib`                                          |
|  +44.7% |    +34 |   1.1% → 1.3% |           76 → 110 | `swift_beginAccess`                                                    | `/usr/lib/swift/libswiftCore.dylib`                                                 |
|  +72.1% |    +31 |   0.6% → 0.9% |            43 → 74 | `specialized __RawDictionaryStorage.find<A>(_:)`                       | `/tmp/*/profile`                                                                    |
|     new |    +27 |   0.0% → 0.3% |             0 → 27 | `SyntaxVisitor.dispatchVisit(_:)`                                      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| +100.0% |    +26 |   0.4% → 0.6% |            26 → 52 | `TokenSpec.init(_:remapping:recoveryPrecedence:allowAtStartOfLine:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift`               |
|     new |    +26 |   0.0% → 0.3% |             0 → 26 | `os_unfair_lock_unlock`                                                | `/usr/lib/system/libsystem_platform.dylib`                                          |
|  +88.5% |    +23 |   0.4% → 0.6% |            26 → 49 | `BumpPtrAllocator.allocate(byteCount:alignment:)`                      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`        |
|     new |    +21 |   0.0% → 0.3% |             0 → 21 | `os_unfair_lock_lock`                                                  | `/usr/lib/system/libsystem_platform.dylib`                                          |
|  +28.6% |    +16 |   0.8% → 0.9% |            56 → 72 | `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`            |
| +320.0% |    +16 |   0.1% → 0.3% |             5 → 21 | `Parser.Lookahead.canParseArgumentLabelList()`                         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`                   |
|  +94.1% |    +16 |   0.2% → 0.4% |            17 → 33 | `specialized ContextualDeclKeyword.init(lexeme:experimentalFeatures:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`            |
|  +93.8% |    +15 |   0.2% → 0.4% |            16 → 31 | `initializeWithCopy for Lexer.LexemeSequence`                          | `/tmp/*/profile`                                                                    |
|  +32.6% |    +14 |   0.6% → 0.7% |            43 → 57 | `KindCounter.visitAny(_:)`                                             | `./Sources/profile/main.swift`                                                      |
| +433.3% |    +13 |  <0.1% → 0.2% |             3 → 16 | `Parser.parseSequenceExpression(flavor:pattern:)`                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`             |

##### Idle

| Change |  Delta |             % | Wall clock samples | Function             | Location                                 |
| -----: | -----: | ------------: | -----------------: | -------------------- | ---------------------------------------- |
| +40.4% | +1,096 | 39.7% → 45.9% |      2,711 → 3,807 | `__workq_kernreturn` | `/usr/lib/system/libsystem_kernel.dylib` |
| +12.1% |   +107 | 13.0% → 12.0% |          887 → 994 | `mach_msg2_trap`     | `/usr/lib/system/libsystem_kernel.dylib` |

##### Ours

|   Change | Delta |            % | Wall clock samples | Function                                                                   | Location                                                                            |
| -------: | ----: | -----------: | -----------------: | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
|      new |  +123 |  0.0% → 1.5% |            0 → 123 | `SyntaxDataArena.createLayoutDataImpl(_:)`                                 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                  |
|   +74.7% |   +74 |  1.5% → 2.1% |           99 → 173 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)`                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`            |
|   +72.1% |   +31 |  0.6% → 0.9% |            43 → 74 | `specialized __RawDictionaryStorage.find<A>(_:)`                           | `/tmp/*/profile`                                                                    |
|      new |   +27 |  0.0% → 0.3% |             0 → 27 | `SyntaxVisitor.dispatchVisit(_:)`                                          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  +100.0% |   +26 |  0.4% → 0.6% |            26 → 52 | `TokenSpec.init(_:remapping:recoveryPrecedence:allowAtStartOfLine:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift`               |
|   +88.5% |   +23 |  0.4% → 0.6% |            26 → 49 | `BumpPtrAllocator.allocate(byteCount:alignment:)`                          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`        |
|   +28.6% |   +16 |  0.8% → 0.9% |            56 → 72 | `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`            |
|  +320.0% |   +16 |  0.1% → 0.3% |             5 → 21 | `Parser.Lookahead.canParseArgumentLabelList()`                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`                   |
|   +94.1% |   +16 |  0.2% → 0.4% |            17 → 33 | `specialized ContextualDeclKeyword.init(lexeme:experimentalFeatures:)`     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`            |
|   +93.8% |   +15 |  0.2% → 0.4% |            16 → 31 | `initializeWithCopy for Lexer.LexemeSequence`                              | `/tmp/*/profile`                                                                    |
|   +32.6% |   +14 |  0.6% → 0.7% |            43 → 57 | `KindCounter.visitAny(_:)`                                                 | `./Sources/profile/main.swift`                                                      |
|  +433.3% |   +13 | <0.1% → 0.2% |             3 → 16 | `Parser.parseSequenceExpression(flavor:pattern:)`                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`             |
| +1300.0% |   +13 | <0.1% → 0.2% |             1 → 14 | `Lexer.Cursor.lexNumber()`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`            |
|      new |   +13 |  0.0% → 0.2% |             0 → 13 | `Lexer.Cursor.isRightBound(isLeftBound:)`                                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`            |
|      new |   +13 |  0.0% → 0.2% |             0 → 13 | `SyntaxVisitor.visitTokenSyntaxImpl(_:)`                                   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|   +19.6% |   +11 |         0.8% |            56 → 67 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`            |
|  +183.3% |   +11 |  0.1% → 0.2% |             6 → 17 | `specialized CanBeStatementStart.init(lexeme:experimentalFeatures:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`            |
|  +183.3% |   +11 |  0.1% → 0.2% |             6 → 17 | `TokenDiagnostic.init(combining:_:)`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/TokenDiagnostic.swift`         |
| +1100.0% |   +11 | <0.1% → 0.1% |             1 → 12 | `outlined destroy of Parser.Lookahead`                                     | `/tmp/*/profile`                                                                    |
|  +333.3% |   +10 | <0.1% → 0.2% |             3 → 13 | `Parser.parseArgLabelList(_:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`                   |

##### Standard library

|  Change | Delta |            % | Wall clock samples | Function                                                                                                                                                                                                               | Location                                    |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| +177.3% |   +39 |  0.3% → 0.7% |            22 → 61 | `<deduplicated_symbol> at 0x6b7fc`                                                                                                                                                                                     | `/usr/lib/swift/libswiftCore.dylib`         |
|  +35.2% |   +37 |  1.5% → 1.7% |          105 → 142 | `Hasher.init(_seed:)`                                                                                                                                                                                                  | `/usr/lib/swift/libswiftCore.dylib`         |
|  +44.7% |   +34 |  1.1% → 1.3% |           76 → 110 | `swift_beginAccess`                                                                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib`         |
|  +18.0% |   +11 |         0.9% |            61 → 72 | `Hasher._finalize()`                                                                                                                                                                                                   | `/usr/lib/swift/libswiftCore.dylib`         |
| +500.0% |   +10 | <0.1% → 0.1% |             2 → 12 | `swift_allocObject`                                                                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib`         |
|  +76.9% |   +10 |  0.2% → 0.3% |            13 → 23 | `swift_isUniquelyReferenced_nonNull_native`                                                                                                                                                                            | `/usr/lib/swift/libswiftCore.dylib`         |
|     new |    +7 |  0.0% → 0.1% |              0 → 7 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)`                                                                                                             | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  +22.2% |    +4 |         0.3% |            18 → 22 | `specialized Hasher.init(_seed:)`                                                                                                                                                                                      | `/usr/lib/swift/libswiftCore.dylib`         |
|     new |    +4 | 0.0% → <0.1% |              0 → 4 | `static _DictionaryStorage.allocate(capacity:)`                                                                                                                                                                        | `/usr/lib/swift/libswiftCore.dylib`         |
|     new |    +3 | 0.0% → <0.1% |              0 → 3 | `specialized UnsafeMutablePointer.assign(repeating:count:)`                                                                                                                                                            | `/usr/lib/swift/libswiftCore.dylib`         |
|  +33.3% |    +2 |         0.1% |              6 → 8 | `swift_bridgeObjectRelease`                                                                                                                                                                                            | `/usr/lib/swift/libswiftCore.dylib`         |
|     new |    +2 | 0.0% → <0.1% |              0 → 2 | `static _DictionaryStorage.resize(original:capacity:move:)`                                                                                                                                                            | `/usr/lib/swift/libswiftCore.dylib`         |
|     new |    +2 | 0.0% → <0.1% |              0 → 2 | `swift_arrayDestroy`                                                                                                                                                                                                   | `/usr/lib/swift/libswiftCore.dylib`         |
|  +33.3% |    +2 |         0.1% |              6 → 8 | `swift_deallocClassInstance`                                                                                                                                                                                           | `/usr/lib/swift/libswiftCore.dylib`         |
| +100.0% |    +1 |        <0.1% |              1 → 2 | `swift_task_create_commonImpl(unsigned long, swift::TaskOptionRecord*, swift::TargetMetadata<swift::InProcess> const*, void (swift::AsyncContext* swift_async_context) swiftasynccall*, void*, unsigned long)`         | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  +50.0% |    +1 |        <0.1% |              2 → 3 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)`                                                                                                                                        | `/usr/lib/swift/libswiftCore.dylib`         |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)`                                                                                                                                               | `/usr/lib/swift/libswift_Concurrency.dylib` |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `protocol witness for Executor.enqueue(_:) in conformance DispatchGlobalTaskExecutor`                                                                                                                                  | `/usr/lib/swift/libswift_Concurrency.dylib` |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `specialized static Hasher._hash(seed:_:)`                                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib`         |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `swift::metadataimpl::ValueWitnesses<swift::metadataimpl::NativeBox<unsigned long long, 8ul, 8ul, 8ul>>::initializeWithCopy(swift::OpaqueValue*, swift::OpaqueValue*, swift::TargetMetadata<swift::InProcess> const*)` | `/usr/lib/swift/libswiftCore.dylib`         |

##### Native

|  Change | Delta |            % | Wall clock samples | Function                              | Location                                                                        |
| ------: | ----: | -----------: | -----------------: | ------------------------------------- | ------------------------------------------------------------------------------- |
|  +50.0% |   +34 |  1.0% → 1.2% |           68 → 102 | `_platform_memmove`                   | `/usr/lib/system/libsystem_platform.dylib`                                      |
|     new |   +26 |  0.0% → 0.3% |             0 → 26 | `os_unfair_lock_unlock`               | `/usr/lib/system/libsystem_platform.dylib`                                      |
|     new |   +21 |  0.0% → 0.3% |             0 → 21 | `os_unfair_lock_lock`                 | `/usr/lib/system/libsystem_platform.dylib`                                      |
| +400.0% |   +12 | <0.1% → 0.2% |             3 → 15 | `_platform_memcmp`                    | `/usr/lib/system/libsystem_platform.dylib`                                      |
|     new |    +5 |  0.0% → 0.1% |              0 → 5 | `objc_autoreleasePoolPop`             | `/usr/lib/libobjc.A.dylib`                                                      |
|  +20.0% |    +4 |         0.3% |            20 → 24 | `_platform_memset`                    | `/usr/lib/system/libsystem_platform.dylib`                                      |
| +133.3% |    +4 | <0.1% → 0.1% |              3 → 7 | `small_free_list_remove_ptr_no_clear` | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|     new |    +4 | 0.0% → <0.1% |              0 → 4 | `madvise`                             | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| +300.0% |    +3 |        <0.1% |              1 → 4 | `small_free_list_add_ptr`             | `/usr/lib/system/libsystem_malloc.dylib`                                        |
| +300.0% |    +3 |        <0.1% |              1 → 4 | `tiny_malloc_from_free_list`          | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|     new |    +2 | 0.0% → <0.1% |              0 → 2 | `malloc_type_posix_memalign`          | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  +40.0% |    +2 |         0.1% |              5 → 7 | `nanov2_size`                         | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  +66.7% |    +2 | <0.1% → 0.1% |              3 → 5 | `malloc_type_malloc`                  | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|     new |    +2 | 0.0% → <0.1% |              0 → 2 | `small_madvise_free_range_no_lock`    | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|     new |    +2 | 0.0% → <0.1% |              0 → 2 | `small_free_list_remove_ptr`          | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `mach_msg2_internal`                  | `/usr/lib/system/libsystem_kernel.dylib`                                        |
|     new |    +1 | 0.0% → <0.1% |              0 → 1 | `__CFRunLoopRun`                      | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
|   +7.7% |    +1 |         0.2% |            13 → 14 | `malloc_size`                         | `/usr/lib/system/libsystem_malloc.dylib`                                        |
| +100.0% |    +1 |        <0.1% |              1 → 2 | `os_signpost_id_make_with_pointer`    | `/usr/lib/system/libsystem_trace.dylib`                                         |
|  +14.3% |    +1 |         0.1% |              7 → 8 | `__bzero`                             | `/usr/lib/system/libsystem_platform.dylib`                                      |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |            % | Wall clock samples | Function                                                                                                                 | Location                                                                               |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| removed |  -191 |  2.8% → 0.0% |            191 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`    |
| removed |   -91 |  1.3% → 0.0% |             91 → 0 | `SyntaxVisitor.visit(_:)`                                                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`    |
|  -52.3% |   -69 |  1.9% → 0.8% |           132 → 63 | `swift_release`                                                                                                          | `/usr/lib/swift/libswiftCore.dylib`                                                    |
|  -44.2% |   -46 |  1.5% → 0.7% |           104 → 58 | `swift_retain`                                                                                                           | `/usr/lib/swift/libswiftCore.dylib`                                                    |
| removed |   -35 |  0.5% → 0.0% |             35 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`              |
| removed |   -32 |  0.5% → 0.0% |             32 → 0 | `DYLD-STUB$$swift_release`                                                                                               | `/tmp/*/profile`                                                                       |
| removed |   -29 |  0.4% → 0.0% |             29 → 0 | `swift_isUniquelyReferenced_native`                                                                                      | `/usr/lib/swift/libswiftCore.dylib`                                                    |
| removed |   -24 |  0.4% → 0.0% |             24 → 0 | `swift_release_n`                                                                                                        | `/usr/lib/swift/libswiftCore.dylib`                                                    |
| removed |   -24 |  0.4% → 0.0% |             24 → 0 | `swift_retain_n`                                                                                                         | `/usr/lib/swift/libswiftCore.dylib`                                                    |
|  -91.3% |   -21 | 0.3% → <0.1% |             23 → 2 | `DYLD-STUB$$swift_retain`                                                                                                | `/tmp/*/profile`                                                                       |
|   -9.6% |   -15 |  2.3% → 1.7% |          157 → 142 | `start_wqthread`                                                                                                         | `/usr/lib/system/libsystem_pthread.dylib`                                              |
|  -50.0% |   -13 |  0.4% → 0.2% |            26 → 13 | `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)`                                          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift`  |
|  -92.9% |   -13 | 0.2% → <0.1% |             14 → 1 | `DYLD-STUB$$swift_beginAccess`                                                                                           | `/tmp/*/profile`                                                                       |
| removed |   -12 |  0.2% → 0.0% |             12 → 0 | `SyntaxArena.allocateRawSyntaxBuffer(count:)`                                                                            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift`                |
| removed |   -11 |  0.2% → 0.0% |             11 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `/tmp/*/profile`                                                                       |
|  -22.0% |    -9 |  0.6% → 0.4% |            41 → 32 | `swift_endAccess`                                                                                                        | `/usr/lib/swift/libswiftCore.dylib`                                                    |
|  -52.9% |    -9 |  0.2% → 0.1% |             17 → 8 | `SyntaxAnyVisitor.visitPost(_:)`                                                                                         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxAnyVisitor.swift` |
|  -20.6% |    -7 |  0.5% → 0.3% |            34 → 27 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`              |
|   -4.6% |    -7 |  2.2% → 1.7% |          151 → 144 | `Lexer.Cursor.lexTrivia(mode:)`                                                                                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`               |
|  -63.6% |    -7 | 0.2% → <0.1% |             11 → 4 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                                       |

##### Ours

|  Change | Delta |            % | Wall clock samples | Function                                                                                                                 | Location                                                                                  |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| removed |  -191 |  2.8% → 0.0% |            191 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`       |
| removed |   -91 |  1.3% → 0.0% |             91 → 0 | `SyntaxVisitor.visit(_:)`                                                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`       |
| removed |   -35 |  0.5% → 0.0% |             35 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`                 |
| removed |   -32 |  0.5% → 0.0% |             32 → 0 | `DYLD-STUB$$swift_release`                                                                                               | `/tmp/*/profile`                                                                          |
|  -91.3% |   -21 | 0.3% → <0.1% |             23 → 2 | `DYLD-STUB$$swift_retain`                                                                                                | `/tmp/*/profile`                                                                          |
|  -50.0% |   -13 |  0.4% → 0.2% |            26 → 13 | `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)`                                          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift`     |
|  -92.9% |   -13 | 0.2% → <0.1% |             14 → 1 | `DYLD-STUB$$swift_beginAccess`                                                                                           | `/tmp/*/profile`                                                                          |
| removed |   -12 |  0.2% → 0.0% |             12 → 0 | `SyntaxArena.allocateRawSyntaxBuffer(count:)`                                                                            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift`                   |
| removed |   -11 |  0.2% → 0.0% |             11 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `/tmp/*/profile`                                                                          |
|  -52.9% |    -9 |  0.2% → 0.1% |             17 → 8 | `SyntaxAnyVisitor.visitPost(_:)`                                                                                         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxAnyVisitor.swift`    |
|  -20.6% |    -7 |  0.5% → 0.3% |            34 → 27 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`                 |
|   -4.6% |    -7 |  2.2% → 1.7% |          151 → 144 | `Lexer.Cursor.lexTrivia(mode:)`                                                                                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`                  |
|  -63.6% |    -7 | 0.2% → <0.1% |             11 → 4 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                                          |
| removed |    -7 |  0.1% → 0.0% |              7 → 0 | `specialized RawSyntaxChildren.init(_:)`                                                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`                |
| removed |    -6 |  0.1% → 0.0% |              6 → 0 | `RawCodeBlockItemSyntax.init(_:item:_:semicolon:_:arena:)`                                                               | `/tmp/*/profile`                                                                          |
| removed |    -6 |  0.1% → 0.0% |              6 → 0 | `Parser.Lookahead.canRecoverTo(_:_:_:)`                                                                                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Recovery.swift`                      |
|  -31.3% |    -5 |  0.2% → 0.1% |            16 → 11 | `specialized ExpressionModifierKeyword.init(lexeme:experimentalFeatures:)`                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`                  |
|  -83.3% |    -5 | 0.1% → <0.1% |              6 → 1 | `DYLD-STUB$$swift_endAccess`                                                                                             | `/tmp/*/profile`                                                                          |
|  -71.4% |    -5 | 0.1% → <0.1% |              7 → 2 | `Unicode.Scalar.isOperatorStartCodePoint.getter`                                                                         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/UnicodeScalarExtensions.swift` |
|  -25.0% |    -5 |  0.3% → 0.2% |            20 → 15 | `outlined init with copy of Lexer.LexemeSequence`                                                                        | `/tmp/*/profile`                                                                          |

##### Standard library

|  Change | Delta |            % | Wall clock samples | Function                                                                                                                                                                                                                                     | Location                                    |
| ------: | ----: | -----------: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
|  -52.3% |   -69 |  1.9% → 0.8% |           132 → 63 | `swift_release`                                                                                                                                                                                                                              | `/usr/lib/swift/libswiftCore.dylib`         |
|  -44.2% |   -46 |  1.5% → 0.7% |           104 → 58 | `swift_retain`                                                                                                                                                                                                                               | `/usr/lib/swift/libswiftCore.dylib`         |
| removed |   -29 |  0.4% → 0.0% |             29 → 0 | `swift_isUniquelyReferenced_native`                                                                                                                                                                                                          | `/usr/lib/swift/libswiftCore.dylib`         |
| removed |   -24 |  0.4% → 0.0% |             24 → 0 | `swift_release_n`                                                                                                                                                                                                                            | `/usr/lib/swift/libswiftCore.dylib`         |
| removed |   -24 |  0.4% → 0.0% |             24 → 0 | `swift_retain_n`                                                                                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib`         |
|  -22.0% |    -9 |  0.6% → 0.4% |            41 → 32 | `swift_endAccess`                                                                                                                                                                                                                            | `/usr/lib/swift/libswiftCore.dylib`         |
|   -6.5% |    -5 |  1.1% → 0.9% |            77 → 72 | `<deduplicated_symbol> at 0x6b7f0`                                                                                                                                                                                                           | `/usr/lib/swift/libswiftCore.dylib`         |
|  -44.4% |    -4 |         0.1% |              9 → 5 | `_ContiguousArrayStorage.__deallocating_deinit`                                                                                                                                                                                              | `/usr/lib/swift/libswiftCore.dylib`         |
|  -13.8% |    -4 |  0.4% → 0.3% |            29 → 25 | `Hasher._combine(_:)`                                                                                                                                                                                                                        | `/usr/lib/swift/libswiftCore.dylib`         |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `swift::removeStatusRecord(swift::AsyncTask*, swift::TaskStatusRecord*, swift::ActiveTaskStatus&, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus, swift::ActiveTaskStatus&)>)`                                         | `/usr/lib/swift/libswift_Concurrency.dylib` |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `destroy for ClosedRange<>.Index`                                                                                                                                                                                                            | `/usr/lib/swift/libswiftCore.dylib`         |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `type metadata accessor for TaskPriority`                                                                                                                                                                                                    | `/usr/lib/swift/libswift_Concurrency.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `swift::StackAllocator<984ul, &swift::TaskAllocatorSlabMetadata, swift::TaskAllocatorConfiguration>::~StackAllocator()`                                                                                                                      | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  -33.3% |    -1 |        <0.1% |              3 → 2 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)`                                                         | `/usr/lib/swift/libswiftCore.dylib`         |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `withStatusRecordLock(swift::AsyncTask*, swift::ActiveTaskStatus, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus)>, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus, swift::ActiveTaskStatus&)>)` | `/usr/lib/swift/libswift_Concurrency.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `(anonymous namespace)::AccumulatingTaskGroup::offer(swift::AsyncTask*, swift::AsyncContext*)`                                                                                                                                               | `/usr/lib/swift/libswift_Concurrency.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `swift::AsyncTask::getPreferredTaskExecutor(bool)`                                                                                                                                                                                           | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### Native

|  Change | Delta |            % | Wall clock samples | Function                                   | Location                                                                        |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------ | ------------------------------------------------------------------------------- |
|   -9.6% |   -15 |  2.3% → 1.7% |          157 → 142 | `start_wqthread`                           | `/usr/lib/system/libsystem_pthread.dylib`                                       |
| removed |    -3 | <0.1% → 0.0% |              3 → 0 | `tiny_free_no_lock`                        | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  -20.0% |    -3 |  0.2% → 0.1% |            15 → 12 | `_nanov2_free`                             | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  -60.0% |    -3 | 0.1% → <0.1% |              5 → 2 | `free_small`                               | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  -60.0% |    -3 | 0.1% → <0.1% |              5 → 2 | `_szone_free`                              | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  -60.0% |    -3 | 0.1% → <0.1% |              5 → 2 | `_dispatch_worker_thread2`                 | `/usr/lib/system/libdispatch.dylib`                                             |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `_kernelrpc_mach_port_extract_member_trap` | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `__CF_IS_OBJC`                             | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `nanov2_malloc_type`                       | `/usr/lib/system/libsystem_malloc.dylib`                                        |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `os_signpost_enabled`                      | `/usr/lib/system/libsystem_trace.dylib`                                         |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `tiny_malloc_should_clear`                 | `/usr/lib/system/libsystem_malloc.dylib`                                        |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `mach_port_extract_member`                 | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `___CFBasicHashFindBucket_Linear`          | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `_kernelrpc_mach_port_insert_member_trap`  | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `tiny_free_list_add_ptr`                   | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  -33.3% |    -1 |        <0.1% |              3 → 2 | `szone_malloc_should_clear`                | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|   -7.1% |    -1 |         0.2% |            14 → 13 | `nanov2_malloc_type_zero_on_alloc`         | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  -50.0% |    -1 |        <0.1% |              2 → 1 | `set_tiny_meta_header_in_use`              | `/usr/lib/system/libsystem_malloc.dylib`                                        |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `medium_malloc_should_clear`               | `/usr/lib/system/libsystem_malloc.dylib`                                        |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `medium_free_list_find_by_ptr`             | `/usr/lib/system/libsystem_malloc.dylib`                                        |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `SyntaxDataArena.createLayoutDataImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`)

| Change | Delta |            % | Wall clock samples | Location                                                               |
| -----: | ----: | -----------: | -----------------: | ---------------------------------------------------------------------- |
|    new |   +55 | 0.0% → 44.7% |             0 → 55 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift:468` |
|    new |   +23 | 0.0% → 18.7% |             0 → 23 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift:472` |
|    new |   +10 |  0.0% → 8.1% |             0 → 10 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift:465` |
|    new |    +8 |  0.0% → 6.5% |              0 → 8 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift:473` |
|    new |    +7 |  0.0% → 5.7% |              0 → 7 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift:460` |

##### `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|  Change | Delta |             % | Wall clock samples | Location                                                                     |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------- |
|  +96.0% |   +24 | 25.3% → 28.3% |            25 → 49 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:433` |
| +109.1% |   +12 | 11.1% → 13.3% |            11 → 23 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:513` |
| +300.0% |    +9 |   3.0% → 6.9% |             3 → 12 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:445` |
| removed |    -6 |   6.1% → 0.0% |              6 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:504` |
|     new |    +6 |   0.0% → 3.5% |              0 → 6 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:507` |

##### `SyntaxVisitor.dispatchVisit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Location                                                                                 |
| -----: | ----: | -----------: | -----------------: | ---------------------------------------------------------------------------------------- |
|    new |    +7 | 0.0% → 25.9% |              0 → 7 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:6474` |
|    new |    +4 | 0.0% → 14.8% |              0 → 4 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:6616` |
|    new |    +3 | 0.0% → 11.1% |              0 → 3 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:6700` |
|    new |    +2 |  0.0% → 7.4% |              0 → 2 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:6476` |
|    new |    +2 |  0.0% → 7.4% |              0 → 2 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:6582` |

##### `TokenSpec.init(_:remapping:recoveryPrecedence:allowAtStartOfLine:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift`)

| Change | Delta |             % | Wall clock samples | Location                                                                  |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------- |
| +75.0% |   +12 | 61.5% → 53.8% |            16 → 28 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift:112` |
|    new |    +7 |  0.0% → 13.5% |              0 → 7 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift:110` |
| +22.2% |    +2 | 34.6% → 21.2% |             9 → 11 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift:101` |

##### `BumpPtrAllocator.allocate(byteCount:alignment:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`)

|  Change | Delta |             % | Wall clock samples | Location                                                                         |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------- |
| +140.0% |    +7 | 19.2% → 24.5% |             5 → 12 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift:99`  |
|  -60.0% |    -6 |  38.5% → 8.2% |             10 → 4 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift:107` |
| +100.0% |    +6 | 23.1% → 24.5% |             6 → 12 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift:130` |

##### `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

|  Change | Delta |             % | Wall clock samples | Location                                                                     |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------- |
|     new |   +72 | 0.0% → 100.0% |             0 → 72 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift:389` |
| removed |   -55 |  98.2% → 0.0% |             55 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift:386` |
| removed |    -1 |   1.8% → 0.0% |              1 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift:385` |

##### `Parser.Lookahead.canParseArgumentLabelList()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`)

|  Change | Delta |             % | Wall clock samples | Location                                                              |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------------------------- |
| +550.0% |   +11 | 40.0% → 61.9% |             2 → 13 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift:279` |
| +600.0% |    +6 | 20.0% → 33.3% |              1 → 7 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift:278` |
| removed |    -2 |  40.0% → 0.0% |              2 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift:284` |
|     new |    +1 |   0.0% → 4.8% |              0 → 1 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift:291` |

##### `specialized ContextualDeclKeyword.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

|  Change | Delta |              % | Wall clock samples | Location                                                                     |
| ------: | ----: | -------------: | -----------------: | ---------------------------------------------------------------------------- |
| +106.3% |   +17 | 94.1% → 100.0% |            16 → 33 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift:207` |
| removed |    -1 |    5.9% → 0.0% |              1 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift:206` |

##### `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`)

|  Change | Delta |             % | Wall clock samples | Location                          |
| ------: | ----: | ------------: | -----------------: | --------------------------------- |
|  +56.3% |   +18 | 74.4% → 87.7% |            32 → 50 | `./Sources/profile/main.swift:9`  |
| removed |    -5 |  11.6% → 0.0% |              5 → 0 | `./Sources/profile/main.swift:10` |
|  +16.7% |    +1 | 14.0% → 12.3% |              6 → 7 | `./Sources/profile/main.swift:8`  |

##### `Parser.parseSequenceExpression(flavor:pattern:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`)

|  Change | Delta |            % | Wall clock samples | Location                                                                    |
| ------: | ----: | -----------: | -----------------: | --------------------------------------------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |              2 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift:227` |
|     new |    +1 |  0.0% → 6.3% |              0 → 1 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift:156` |
|     new |    +1 |  0.0% → 6.3% |              0 → 1 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift:168` |

##### `Lexer.Cursor.lexNumber()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

| Change | Delta |            % | Wall clock samples | Location                                                                      |
| -----: | ----: | -----------: | -----------------: | ----------------------------------------------------------------------------- |
|    new |    +5 | 0.0% → 35.7% |              0 → 5 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1385` |

##### `Lexer.Cursor.isRightBound(isLeftBound:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

| Change | Delta |            % | Wall clock samples | Location                                                                     |
| -----: | ----: | -----------: | -----------------: | ---------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 15.4% |              0 → 2 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:887` |
|    new |    +1 |  0.0% → 7.7% |              0 → 1 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:922` |

##### `SyntaxVisitor.visitTokenSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Location                                                                                 |
| -----: | ----: | -----------: | -----------------: | ---------------------------------------------------------------------------------------- |
|    new |    +7 | 0.0% → 53.8% |              0 → 7 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:3543` |
|    new |    +5 | 0.0% → 38.5% |              0 → 5 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:3544` |
|    new |    +1 |  0.0% → 7.7% |              0 → 1 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:3546` |

##### `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|  Change | Delta |             % | Wall clock samples | Location                                                                      |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------------- |
| +750.0% |   +15 |  3.6% → 25.4% |             2 → 17 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1013` |
|  -72.7% |    -8 |  19.6% → 4.5% |             11 → 3 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:928`  |
|  -35.3% |    -6 | 30.4% → 16.4% |            17 → 11 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:932`  |
|  +66.7% |    +4 | 10.7% → 14.9% |             6 → 10 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:993`  |
|     new |    +2 |   0.0% → 3.0% |              0 → 2 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:996`  |

##### `specialized CanBeStatementStart.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

|  Change | Delta |              % | Wall clock samples | Location                                                                     |
| ------: | ----: | -------------: | -----------------: | ---------------------------------------------------------------------------- |
| +166.7% |   +10 | 100.0% → 94.1% |             6 → 16 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift:111` |
|     new |    +1 |    0.0% → 5.9% |              0 → 1 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift:110` |

##### `TokenDiagnostic.init(combining:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/TokenDiagnostic.swift`)

|  Change | Delta |             % | Wall clock samples | Location                                                                              |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------- |
| +400.0% |    +8 | 33.3% → 58.8% |             2 → 10 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/TokenDiagnostic.swift:146 → 156` |
|  +66.7% |    +2 | 50.0% → 29.4% |              3 → 5 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/TokenDiagnostic.swift:155 → 165` |
| +100.0% |    +1 | 16.7% → 11.8% |              1 → 2 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/TokenDiagnostic.swift:144 → 154` |

##### `Parser.parseArgLabelList(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`)

|  Change | Delta |             % | Wall clock samples | Location                                                              |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------------------------- |
|     new |    +6 |  0.0% → 46.2% |              0 → 6 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift:119` |
|     new |    +4 |  0.0% → 30.8% |              0 → 4 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift:104` |
| removed |    -1 |  33.3% → 0.0% |              1 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift:98`  |
| +100.0% |    +1 | 33.3% → 15.4% |              1 → 2 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift:123` |

##### `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|  Change | Delta |            % | Wall clock samples | Location                                                                                 |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------------------------------------------- |
| removed |  -125 | 65.4% → 0.0% |            125 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:5256` |
| removed |   -33 | 17.3% → 0.0% |             33 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:5257` |
| removed |   -26 | 13.6% → 0.0% |             26 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:5259` |
| removed |    -4 |  2.1% → 0.0% |              4 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:5261` |
| removed |    -3 |  1.6% → 0.0% |              3 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:5255` |

##### `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|  Change | Delta |            % | Wall clock samples | Location                                                                                 |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------------------------------------------- |
| removed |   -15 | 16.5% → 0.0% |             15 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:4678` |
| removed |    -3 |  3.3% → 0.0% |              3 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:4887` |
| removed |    -3 |  3.3% → 0.0% |              3 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:4941` |
| removed |    -3 |  3.3% → 0.0% |              3 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:5023` |
| removed |    -2 |  2.2% → 0.0% |              2 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:4680` |

##### `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift`)

| Change | Delta |             % | Wall clock samples | Location                                                                                  |
| -----: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------------------------- |
| -90.0% |    -9 |  38.5% → 7.7% |             10 → 1 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift:180` |
| -60.0% |    -3 | 19.2% → 15.4% |              5 → 2 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift:197` |
|  -9.1% |    -1 | 42.3% → 76.9% |            11 → 10 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift:188` |

##### `SyntaxArena.allocateRawSyntaxBuffer(count:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift`)

|  Change | Delta |            % | Wall clock samples | Location                                                                   |
| ------: | ----: | -----------: | -----------------: | -------------------------------------------------------------------------- |
| removed |    -8 | 66.7% → 0.0% |              8 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift:89` |
| removed |    -4 | 33.3% → 0.0% |              4 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift:88` |

##### `SyntaxAnyVisitor.visitPost(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxAnyVisitor.swift`)

|  Change | Delta |            % | Wall clock samples | Location                                                                                   |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------------ |
| removed |   -15 | 88.2% → 0.0% |             15 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxAnyVisitor.swift:264` |
|     new |    +6 | 0.0% → 75.0% |              0 → 6 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxAnyVisitor.swift:303` |

##### `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`)

|  Change | Delta |             % | Wall clock samples | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------------------- |
|  -81.8% |    -9 |  32.4% → 7.4% |             11 → 2 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift:796 → 800` |
| removed |    -4 |  11.8% → 0.0% |              4 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift:799`       |
| removed |    -1 |   2.9% → 0.0% |              1 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift:778`       |
|  -12.5% |    -1 | 23.5% → 25.9% |              8 → 7 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift:797 → 801` |
|     new |    +1 |   0.0% → 3.7% |              0 → 1 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift:790`       |

##### `Lexer.Cursor.lexTrivia(mode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|  Change | Delta |             % | Wall clock samples | Location                                                                      |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------------- |
| +100.0% |   +32 | 21.2% → 44.4% |            32 → 64 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1175` |
|  -44.0% |   -11 |  16.6% → 9.7% |            25 → 14 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1204` |
|  -42.1% |    -8 |  12.6% → 7.6% |            19 → 11 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1173` |
|  -63.6% |    -7 |   7.3% → 2.8% |             11 → 4 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1273` |
|  -12.9% |    -4 | 20.5% → 18.8% |            31 → 27 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1155` |

##### `specialized RawSyntaxChildren.init(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`)

|  Change | Delta |            % | Wall clock samples | Location                                                                       |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------ |
| removed |    -6 | 85.7% → 0.0% |              6 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift:278` |
| removed |    -1 | 14.3% → 0.0% |              1 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift:277` |

##### `Parser.Lookahead.canRecoverTo(_:_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Recovery.swift`)

|  Change | Delta |            % | Wall clock samples | Location                                                                 |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------ |
| removed |    -5 | 83.3% → 0.0% |              5 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Recovery.swift:106` |
| removed |    -1 | 16.7% → 0.0% |              1 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Recovery.swift:98`  |

##### `specialized ExpressionModifierKeyword.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

|  Change | Delta |             % | Wall clock samples | Location                                                                     |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------- |
| removed |   -16 | 100.0% → 0.0% |             16 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift:705` |
|     new |    +7 |  0.0% → 63.6% |              0 → 7 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift:709` |

##### `Unicode.Scalar.isOperatorStartCodePoint.getter` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/UnicodeScalarExtensions.swift`)

|  Change | Delta |            % | Wall clock samples | Location                                                                                      |
| ------: | ----: | -----------: | -----------------: | --------------------------------------------------------------------------------------------- |
| removed |    -3 | 42.9% → 0.0% |              3 → 0 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/UnicodeScalarExtensions.swift:122` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__workq_kernreturn` (`/usr/lib/system/libsystem_kernel.dylib`)

|  Change |  Delta |             % | Wall clock samples | Caller                                      | Location                                  |
| ------: | -----: | ------------: | -----------------: | ------------------------------------------- | ----------------------------------------- |
|  +39.4% | +1,067 | 99.9% → 99.1% |      2,707 → 3,774 | `_pthread_wqthread`                         | `/usr/lib/system/libsystem_pthread.dylib` |
| +725.0% |    +29 |   0.1% → 0.9% |             4 → 33 | `_pthread_workqueue_add_cooperativethreads` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `SyntaxDataArena.createLayoutDataImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`)

| Change | Delta |            % | Wall clock samples | Caller                                               | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +118 | 0.0% → 95.9% |            0 → 118 | `Syntax.layoutBuffer.getter`                         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                  |
|    new |    +1 |  0.0% → 0.8% |              0 → 1 | `SyntaxVisitor.visitMemberAccessExprSyntaxImpl(_:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +1 |  0.0% → 0.8% |              0 → 1 | `SyntaxVisitor.visitDeclModifierSyntaxImpl(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +1 |  0.0% → 0.8% |              0 → 1 | `SyntaxVisitor.visitDeclModifierListSyntaxImpl(_:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +1 |  0.0% → 0.8% |              0 → 1 | `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `mach_msg2_trap` (`/usr/lib/system/libsystem_kernel.dylib`)

| Change | Delta |      % | Wall clock samples | Caller               | Location                                 |
| -----: | ----: | -----: | -----------------: | -------------------- | ---------------------------------------- |
| +12.1% |  +107 | 100.0% |          887 → 994 | `mach_msg2_internal` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                 | Location                                                                         |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
|  +65.1% |   +54 | 83.8% → 79.2% |           83 → 137 | `Lexer.LexemeSequence.advance()`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift` |
|     new |   +13 |   0.0% → 7.5% |             0 → 13 | `Parser.consumeAnyToken()`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`               |
|     new |    +6 |   0.0% → 3.5% |              0 → 6 | `Parser.parseTupleExpression(pattern:)`                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`          |
| +500.0% |    +5 |   1.0% → 3.5% |              1 → 6 | `Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`          |
|  -75.0% |    -3 |   4.0% → 0.6% |              4 → 1 | `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)`               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`          |

##### `<deduplicated_symbol> at 0x6b7fc` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                | Location                                                                                      |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| +147.4% |   +28 | 86.4% → 77.0% |            19 → 47 | `KindCounter.visitAny(_:)`                                            | `./Sources/profile/main.swift`                                                                |
|     new |    +6 |   0.0% → 9.8% |              0 → 6 | `SyntaxDataArena.createLayoutDataImpl(_:)`                            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                            |
|     new |    +3 |   0.0% → 4.9% |              0 → 3 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                | `/tmp/*/profile`                                                                              |
|     new |    +2 |   0.0% → 3.3% |              0 → 2 | `RawMemberAccessExprSyntax.init(_:base:_:period:_:declName:_:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |
| removed |    -1 |   4.5% → 0.0% |              1 → 0 | `BumpPtrAllocator.startNewSlab()`                                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`                  |

##### `Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                           | Location                       |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------ | ------------------------------ |
| +58.5% |   +38 | 61.9% → 72.5% |           65 → 103 | `KindCounter.visitAny(_:)`                       | `./Sources/profile/main.swift` |
|  -2.5% |    -1 | 38.1% → 27.5% |            40 → 39 | `specialized __RawDictionaryStorage.find<A>(_:)` | `/tmp/*/profile`               |

##### `_platform_memmove` (`/usr/lib/system/libsystem_platform.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                                                   | Location                                                                       |
| ------: | ----: | -----------: | -----------------: | -------------------------------------------------------- | ------------------------------------------------------------------------------ |
|     new |   +20 | 0.0% → 19.6% |             0 → 20 | `Parser.parseSequenceExpressionElement(flavor:pattern:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`        |
| +260.0% |   +13 | 7.4% → 17.6% |             5 → 18 | `Parser.parseIdentifierExpression(flavor:)`              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`        |
|     new |   +10 |  0.0% → 9.8% |             0 → 10 | `ParsingRawSyntaxArena.internSourceBuffer(_:)`           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxArena.swift` |
| removed |    -8 | 11.8% → 0.0% |              8 → 0 | `Parser.parseTypeAttributeList(misplacedSpecifiers:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Types.swift`              |
| +150.0% |    +6 |  5.9% → 9.8% |             4 → 10 | `Parser.parseMisplacedSpecifiers()`                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parameters.swift`         |

##### `swift_beginAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                                                 | Location                                                                            |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------ | ----------------------------------------------------------------------------------- |
|     new |   +32 | 0.0% → 29.1% |             0 → 32 | `SyntaxDataArena.createLayoutDataImpl(_:)`             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                  |
| removed |   -11 | 14.5% → 0.0% |             11 → 0 | `SyntaxVisitor.visit(_:)`                              | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  -85.7% |    -6 |  9.2% → 0.9% |              7 → 1 | `BumpPtrAllocator.deinit`                              | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`        |
|     new |    +5 |  0.0% → 4.5% |              0 → 5 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)` | `/tmp/*/profile`                                                                    |
| +250.0% |    +5 |  2.6% → 6.4% |              2 → 7 | `BumpPtrAllocator.startNewSlab()`                      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`        |

##### `specialized __RawDictionaryStorage.find<A>(_:)` (`/tmp/*/profile`)

|  Change | Delta |             % | Wall clock samples | Caller                                                       | Location                       |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------ | ------------------------------ |
|  +65.8% |   +25 | 88.4% → 85.1% |            38 → 63 | `KindCounter.visitAny(_:)`                                   | `./Sources/profile/main.swift` |
| +120.0% |    +6 | 11.6% → 14.9% |             5 → 11 | `specialized _NativeDictionary.setValue(_:forKey:isUnique:)` | `/tmp/*/profile`               |

##### `SyntaxVisitor.dispatchVisit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Caller                                               | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |    +4 | 0.0% → 14.8% |              0 → 4 | `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +4 | 0.0% → 14.8% |              0 → 4 | `SyntaxVisitor.visitMemberAccessExprSyntaxImpl(_:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +4 | 0.0% → 14.8% |              0 → 4 | `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)`     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +2 |  0.0% → 7.4% |              0 → 2 | `SyntaxVisitor.visitLabeledExprSyntaxImpl(_:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +1 |  0.0% → 3.7% |              0 → 1 | `SyntaxVisitor.visitSubscriptCallExprSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `TokenSpec.init(_:remapping:recoveryPrecedence:allowAtStartOfLine:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                        | Location                                                                 |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| +333.3% |   +20 | 23.1% → 50.0% |             6 → 26 | `specialized ContextualDeclKeyword.init(lexeme:experimentalFeatures:)`                        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift` |
|  +36.8% |    +7 | 73.1% → 50.0% |            19 → 26 | `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)`                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift` |
| removed |    -1 |   3.8% → 0.0% |              1 → 0 | `specialized Parser.DeclarationAttributeWithSpecialSyntax.init(lexeme:experimentalFeatures:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Attributes.swift`   |

##### `os_unfair_lock_unlock` (`/usr/lib/system/libsystem_platform.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                       | Location                                                           |
| -----: | ----: | ------------: | -----------------: | ---------------------------- | ------------------------------------------------------------------ |
|    new |   +26 | 0.0% → 100.0% |             0 → 26 | `Syntax.layoutBuffer.getter` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift` |

##### `BumpPtrAllocator.allocate(byteCount:alignment:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                                   | Location                                                                              |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
|     new |   +20 |  0.0% → 40.8% |             0 → 20 | `RawSyntaxArena.allocateRawSyntaxBuffer(count:)`                                                                         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxArena.swift`        |
|  -54.5% |    -6 | 42.3% → 10.2% |             11 → 5 | `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)`                                          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift` |
| removed |    -6 |  23.1% → 0.0% |              6 → 0 | `SyntaxArena.allocateRawSyntaxBuffer(count:)`                                                                            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift`               |
| +500.0% |    +5 |  3.8% → 12.2% |              1 → 6 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`             |
|     new |    +5 |  0.0% → 10.2% |              0 → 5 | `SyntaxDataArena.createLayoutDataImpl(_:)`                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                    |

##### `os_unfair_lock_lock` (`/usr/lib/system/libsystem_platform.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                       | Location                                                           |
| -----: | ----: | ------------: | -----------------: | ---------------------------- | ------------------------------------------------------------------ |
|    new |   +21 | 0.0% → 100.0% |             0 → 21 | `Syntax.layoutBuffer.getter` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift` |

##### `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

| Change | Delta |             % | Wall clock samples | Caller                                                                                      | Location                                                                 |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| +67.7% |   +21 | 55.4% → 72.2% |            31 → 52 | `specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| -20.0% |    -5 | 44.6% → 27.8% |            25 → 20 | `Parser.parseDeclModifierList()`                                                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Modifiers.swift`    |

##### `Parser.Lookahead.canParseArgumentLabelList()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`)

|  Change | Delta |      % | Wall clock samples | Caller                         | Location                                                          |
| ------: | ----: | -----: | -----------------: | ------------------------------ | ----------------------------------------------------------------- |
| +320.0% |   +16 | 100.0% |             5 → 21 | `Parser.parseArgLabelList(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift` |

##### `specialized ContextualDeclKeyword.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

|  Change | Delta |              % | Wall clock samples | Caller                                                                                      | Location                                                                 |
| ------: | ----: | -------------: | -----------------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| +106.3% |   +17 | 94.1% → 100.0% |            16 → 33 | `specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| removed |    -1 |    5.9% → 0.0% |              1 → 0 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`     |

##### `initializeWithCopy for Lexer.LexemeSequence` (`/tmp/*/profile`)

| Change | Delta |              % | Wall clock samples | Caller                                                                                      | Location                                                                 |
| -----: | ----: | -------------: | -----------------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| +81.3% |   +13 | 100.0% → 93.5% |            16 → 29 | `outlined init with copy of Lexer.LexemeSequence`                                           | `/tmp/*/profile`                                                         |
|    new |    +2 |    0.0% → 6.5% |              0 → 2 | `specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`)

|  Change | Delta |            % | Wall clock samples | Caller                                              | Location                                                                            |
| ------: | ----: | -----------: | -----------------: | --------------------------------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -38 | 88.4% → 0.0% |             38 → 0 | `SyntaxVisitor.visit(_:)`                           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|     new |   +21 | 0.0% → 36.8% |             0 → 21 | `SyntaxVisitor.visitTokenSyntaxImpl(_:)`            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|     new |   +10 | 0.0% → 17.5% |             0 → 10 | `SyntaxVisitor.visitLabeledExprSyntaxImpl(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|     new |    +8 | 0.0% → 14.0% |              0 → 8 | `SyntaxVisitor.visitKeyPathComponentSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| removed |    -5 | 11.6% → 0.0% |              5 → 0 | `SyntaxVisitor.visitChildren(_:)`                   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `Parser.parseSequenceExpression(flavor:pattern:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`)

|   Change | Delta |              % | Wall clock samples | Caller                                                                 | Location                                                                |
| -------: | ----: | -------------: | -----------------: | ---------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| +1500.0% |   +15 | 33.3% → 100.0% |             1 → 16 | `Parser.parseExpression(flavor:pattern:)`                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |
|  removed |    -2 |   66.7% → 0.0% |              2 → 0 | `Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |

##### `Lexer.Cursor.lexNumber()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|   Change | Delta |      % | Wall clock samples | Caller                                                                     | Location                                                                 |
| -------: | ----: | -----: | -----------------: | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| +1300.0% |   +13 | 100.0% |             1 → 14 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |

##### `Lexer.Cursor.isRightBound(isLeftBound:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

| Change | Delta |             % | Wall clock samples | Caller                                                                                        | Location                                                                 |
| -----: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
|    new |   +13 | 0.0% → 100.0% |             0 → 13 | `specialized static Lexer.Cursor.classifyOperatorToken(operStart:operEnd:sourceBufferStart:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |

##### `SyntaxVisitor.visitTokenSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Caller                                               | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |    +6 | 0.0% → 46.2% |              0 → 6 | `SyntaxVisitor.visitDeclReferenceExprSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +1 |  0.0% → 7.7% |              0 → 1 | `SyntaxVisitor.visitLabeledExprSyntaxImpl(_:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +1 |  0.0% → 7.7% |              0 → 1 | `SyntaxVisitor.visitCodeBlockSyntaxImpl(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +1 |  0.0% → 7.7% |              0 → 1 | `SyntaxVisitor.visitIdentifierTypeSyntaxImpl(_:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +1 |  0.0% → 7.7% |              0 → 1 | `SyntaxVisitor.visitInitializerDeclSyntaxImpl(_:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

| Change | Delta |             % | Wall clock samples | Caller                                                      | Location                                                                         |
| -----: | ----: | ------------: | -----------------: | ----------------------------------------------------------- | -------------------------------------------------------------------------------- |
| +29.4% |   +15 | 91.1% → 98.5% |            51 → 66 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`         |
| -80.0% |    -4 |   8.9% → 1.5% |              5 → 1 | `Lexer.LexemeSequence.advance()`                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift` |

##### `specialized CanBeStatementStart.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

|  Change | Delta |      % | Wall clock samples | Caller                                                           | Location                                                               |
| ------: | ----: | -----: | -----------------: | ---------------------------------------------------------------- | ---------------------------------------------------------------------- |
| +183.3% |   +11 | 100.0% |             6 → 17 | `Parser.Lookahead.atStartOfStatement(allowRecovery:preferExpr:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift` |

##### `TokenDiagnostic.init(combining:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/TokenDiagnostic.swift`)

|  Change | Delta |      % | Wall clock samples | Caller                                                      | Location                                                                 |
| ------: | ----: | -----: | -----------------: | ----------------------------------------------------------- | ------------------------------------------------------------------------ |
| +183.3% |   +11 | 100.0% |             6 → 17 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |

##### `outlined destroy of Parser.Lookahead` (`/tmp/*/profile`)

| Change | Delta |            % | Wall clock samples | Caller                                              | Location                                                                |
| -----: | ----: | -----------: | -----------------: | --------------------------------------------------- | ----------------------------------------------------------------------- |
|    new |    +6 | 0.0% → 50.0% |              0 → 6 | `Parser.Lookahead.canParseArgumentLabelList()`      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`       |
|    new |    +2 | 0.0% → 16.7% |              0 → 2 | `Parser.parseMisplacedSpecifiers()`                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parameters.swift`  |
|    new |    +1 |  0.0% → 8.3% |              0 → 1 | `Parser.parseIdentifierExpression(flavor:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |
|    new |    +1 |  0.0% → 8.3% |              0 → 1 | `Parser.parseFunctionParameter()`                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parameters.swift`  |
|    new |    +1 |  0.0% → 8.3% |              0 → 1 | `Parser.Lookahead.atAttributeOrSpecifierArgument()` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Attributes.swift`  |

##### `Parser.parseArgLabelList(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`)

|  Change | Delta |             % | Wall clock samples | Caller                                      | Location                                                                |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------- | ----------------------------------------------------------------------- |
| +450.0% |    +9 | 66.7% → 84.6% |             2 → 11 | `Parser.parseDeclReferenceExpr(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`       |
| +100.0% |    +1 | 33.3% → 15.4% |              1 → 2 | `Parser.parseIdentifierExpression(flavor:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |

##### `Hasher._finalize()` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                           | Location         |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------ | ---------------- |
| +19.6% |   +11 | 91.8% → 93.1% |            56 → 67 | `specialized __RawDictionaryStorage.find<A>(_:)` | `/tmp/*/profile` |

##### `swift_allocObject` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                   | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
|     new |    +4 |  0.0% → 33.3% |              0 → 4 | `Parser.Lookahead.skip(initialState:)`                                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lookahead.swift`               |
|     new |    +3 |  0.0% → 25.0% |              0 → 3 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)`           | `/tmp/*/profile`                                                                    |
| +200.0% |    +2 | 50.0% → 25.0% |              1 → 3 | `specialized _ContiguousArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                                    |
| removed |    -1 |  50.0% → 0.0% |              1 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|     new |    +1 |   0.0% → 8.3% |              0 → 1 | `Parser.parseSequenceExpression(flavor:pattern:)`                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`             |

##### `swift_isUniquelyReferenced_nonNull_native` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                     | Location                                                                               |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------- | -------------------------------------------------------------------------------------- |
|     new |    +9 |  0.0% → 39.1% |              0 → 9 | `Parser.parsePresentArgumentLabelList()`                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`                      |
|     new |    +4 |  0.0% → 17.4% |              0 → 4 | `Parser.registerNodeForIncrementalParse(node:startToken:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/IncrementalParseTransition.swift` |
|  +42.9% |    +3 | 53.8% → 43.5% |             7 → 10 | `KindCounter.visitAny(_:)`                                 | `./Sources/profile/main.swift`                                                         |
| removed |    -3 |  23.1% → 0.0% |              3 → 0 | `specialized Array.append<A>(contentsOf:)`                 | `/tmp/*/profile`                                                                       |
| removed |    -1 |   7.7% → 0.0% |              1 → 0 | `Parser.parseSequenceExpression(flavor:pattern:)`          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`                |

##### `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                                     | Location                                    |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------- | ------------------------------------------- |
|    new |    +7 | 0.0% → 100.0% |              0 → 7 | `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `specialized Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                | Location                            |
| -----: | ----: | -----: | -----------------: | --------------------- | ----------------------------------- |
| +22.2% |    +4 | 100.0% |            18 → 22 | `Hasher.init(_seed:)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `static _DictionaryStorage.allocate(capacity:)` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                                      | Location                            |
| -----: | ----: | ------------: | -----------------: | ----------------------------------------------------------- | ----------------------------------- |
|    new |    +4 | 0.0% → 100.0% |              0 → 4 | `static _DictionaryStorage.resize(original:capacity:move:)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `specialized UnsafeMutablePointer.assign(repeating:count:)` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                                | Location                            |
| -----: | ----: | ------------: | -----------------: | ----------------------------------------------------- | ----------------------------------- |
|    new |    +3 | 0.0% → 100.0% |              0 → 3 | `static _DictionaryStorage.allocate(scale:age:seed:)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_bridgeObjectRelease` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                         | Location                                                                                    |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| removed |    -3 |  50.0% → 0.0% |              3 → 0 | `RawCodeBlockItemListSyntax.init(elements:arena:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesC.swift`   |
|     new |    +3 |  0.0% → 37.5% |              0 → 3 | `Parser.parseSequenceExpression(flavor:pattern:)`                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`                     |
|  +50.0% |    +1 | 33.3% → 37.5% |              2 → 3 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                                            |
| removed |    -1 |  16.7% → 0.0% |              1 → 0 | `RawSwitchCaseItemListSyntax.init(elements:arena:)`                                            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesQRS.swift` |
|     new |    +1 |  0.0% → 12.5% |              0 → 1 | `specialized Parser.parseEffectSpecifiers<A>(_:)`                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Specifiers.swift`                      |

##### `static _DictionaryStorage.resize(original:capacity:move:)` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                                                       | Location         |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------- | ---------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `specialized _NativeDictionary._copyOrMoveAndResize(capacity:moveElements:)` | `/tmp/*/profile` |

##### `swift_arrayDestroy` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                   | Location                            |
| -----: | ----: | ------------: | -----------------: | ------------------------ | ----------------------------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_deallocClassInstance` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |              % | Wall clock samples | Caller                                                                                                                                                                               | Location                            |
| ------: | ----: | -------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| +100.0% |    +4 | 66.7% → 100.0% |              4 → 8 | `_swift_release_dealloc`                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib` |
| removed |    -2 |   33.3% → 0.0% |              2 → 0 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_task_create_commonImpl(unsigned long, swift::TaskOptionRecord*, swift::TargetMetadata<swift::InProcess> const*, void (swift::AsyncContext* swift_async_context) swiftasynccall*, void*, unsigned long)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller           | Location                       |
| ------: | ----: | -----: | -----------------: | ---------------- | ------------------------------ |
| +100.0% |    +1 | 100.0% |              1 → 2 | `closure #2 in ` | `./Sources/profile/main.swift` |

##### `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |      % | Wall clock samples | Caller              | Location                            |
| -----: | ----: | -----: | -----------------: | ------------------- | ----------------------------------- |
| +50.0% |    +1 | 100.0% |              2 → 3 | `swift_allocObject` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                                                                                     | Location                                    |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `protocol witness for Executor.enqueue(_:) in conformance DispatchGlobalTaskExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                         | Location                                    |
| -----: | ----: | ------------: | -----------------: | ------------------------------ | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `swift_task_enqueueGlobalImpl` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `specialized static Hasher._hash(seed:_:)` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                                | Location                            |
| -----: | ----: | ------------: | -----------------: | ----------------------------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `static _DictionaryStorage.allocate(scale:age:seed:)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift::metadataimpl::ValueWitnesses<swift::metadataimpl::NativeBox<unsigned long long, 8ul, 8ul, 8ul>>::initializeWithCopy(swift::OpaqueValue*, swift::OpaqueValue*, swift::TargetMetadata<swift::InProcess> const*)` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                                                                                                                                              | Location                                    |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `(anonymous namespace)::TaskGroupBase::prepareWaitingTaskWithTask(swift::AsyncTask*, swift::AsyncTask*, (anonymous namespace)::TaskGroupStatus&, bool, bool, bool)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `_platform_memcmp` (`/usr/lib/system/libsystem_platform.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                     | Location                                                               |
| ------: | ----: | -----: | -----------------: | -------------------------- | ---------------------------------------------------------------------- |
| +400.0% |   +12 | 100.0% |             3 → 15 | `SyntaxText.hasPrefix(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxText.swift` |

##### `objc_autoreleasePoolPop` (`/usr/lib/libobjc.A.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                                                                                     | Location                                    |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
|    new |    +5 | 0.0% → 100.0% |              0 → 5 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `_platform_memset` (`/usr/lib/system/libsystem_platform.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                            | Location                                 |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| removed |    -5 |  25.0% → 0.0% |              5 → 0 | `RawIdentifierPatternSyntax.init(_:identifier:_:arena:)`                                          | `/tmp/*/profile`                         |
|     new |    +5 |  0.0% → 20.8% |              0 → 5 | `tiny_malloc_should_clear`                                                                        | `/usr/lib/system/libsystem_malloc.dylib` |
|  -42.9% |    -3 | 35.0% → 16.7% |              7 → 4 | `nanov2_malloc_type_zero_on_alloc`                                                                | `/usr/lib/system/libsystem_malloc.dylib` |
|     new |    +3 |  0.0% → 12.5% |              0 → 3 | `RawIdentifierTypeSyntax.init(_:name:_:genericArgumentClause:_:arena:)`                           | `/tmp/*/profile`                         |
|     new |    +3 |  0.0% → 12.5% |              0 → 3 | `partial apply for closure #1 in RawInheritedTypeSyntax.init<A>(_:type:_:trailingComma:_:arena:)` | `/tmp/*/profile`                         |

##### `small_free_list_remove_ptr_no_clear` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                        | Location                                 |
| ------: | ----: | ------------: | -----------------: | ----------------------------- | ---------------------------------------- |
| +100.0% |    +2 | 66.7% → 57.1% |              2 → 4 | `small_malloc_from_free_list` | `/usr/lib/system/libsystem_malloc.dylib` |
| +200.0% |    +2 | 33.3% → 42.9% |              1 → 3 | `free_small`                  | `/usr/lib/system/libsystem_malloc.dylib` |

##### `madvise` (`/usr/lib/system/libsystem_kernel.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                  | Location                                 |
| -----: | ----: | ------------: | -----------------: | ----------------------- | ---------------------------------------- |
|    new |    +4 | 0.0% → 100.0% |              0 → 4 | `<deduplicated_symbol>` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `small_free_list_add_ptr` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |              % | Wall clock samples | Caller                        | Location                                 |
| ------: | ----: | -------------: | -----------------: | ----------------------------- | ---------------------------------------- |
| +200.0% |    +2 | 100.0% → 75.0% |              1 → 3 | `small_malloc_from_free_list` | `/usr/lib/system/libsystem_malloc.dylib` |
|     new |    +1 |   0.0% → 25.0% |              0 → 1 | `free_small`                  | `/usr/lib/system/libsystem_malloc.dylib` |

##### `tiny_malloc_from_free_list` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                     | Location                                 |
| ------: | ----: | -----: | -----------------: | -------------------------- | ---------------------------------------- |
| +300.0% |    +3 | 100.0% |              1 → 4 | `tiny_malloc_should_clear` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `malloc_type_posix_memalign` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |             % | Wall clock samples | Caller            | Location                            |
| -----: | ----: | ------------: | -----------------: | ----------------- | ----------------------------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `swift_slowAlloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `nanov2_size` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |      % | Wall clock samples | Caller        | Location                                 |
| -----: | ----: | -----: | -----------------: | ------------- | ---------------------------------------- |
| +40.0% |    +2 | 100.0% |              5 → 7 | `malloc_size` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `malloc_type_malloc` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                                                                          | Location                            |
| -----: | ----: | -----: | -----------------: | ------------------------------------------------------------------------------- | ----------------------------------- |
| +66.7% |    +2 | 100.0% |              3 → 5 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `small_madvise_free_range_no_lock` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                   | Location                            |
| -----: | ----: | ------------: | -----------------: | ------------------------ | ----------------------------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `small_free_list_remove_ptr` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                        | Location                                 |
| -----: | ----: | ------------: | -----------------: | ----------------------------- | ---------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |              0 → 2 | `small_malloc_from_free_list` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `mach_msg2_internal` (`/usr/lib/system/libsystem_kernel.dylib`)

| Change | Delta |             % | Wall clock samples | Caller               | Location                                 |
| -----: | ----: | ------------: | -----------------: | -------------------- | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `mach_msg_overwrite` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `__CFRunLoopRun` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

| Change | Delta |             % | Wall clock samples | Caller                             | Location                                                                        |
| -----: | ----: | ------------: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |              0 → 1 | `_CFRunLoopRunSpecificWithOptions` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `malloc_size` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |           % | Wall clock samples | Caller                                                                                                   | Location         |
| -----: | ----: | ----------: | -----------------: | -------------------------------------------------------------------------------------------------------- | ---------------- |
|    new |    +1 | 0.0% → 7.1% |              0 → 1 | `specialized _ContiguousArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile` |

##### `os_signpost_id_make_with_pointer` (`/usr/lib/system/libsystem_trace.dylib`)

| Change | Delta |            % | Wall clock samples | Caller                                                                                                                                                                                                                                       | Location                                    |
| -----: | ----: | -----------: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |              0 → 1 | `withStatusRecordLock(swift::AsyncTask*, swift::ActiveTaskStatus, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus)>, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus, swift::ActiveTaskStatus&)>)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `__bzero` (`/usr/lib/system/libsystem_platform.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                                                                                                                                                                               | Location                                                                                    |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| removed |    -5 | 71.4% → 0.0% |              5 → 0 | `partial apply for closure #1 in RawPatternExprSyntax.init<A>(_:pattern:_:arena:)`                                                                                                   | `/tmp/*/profile`                                                                            |
|     new |    +4 | 0.0% → 50.0% |              0 → 4 | `RawIdentifierTypeSyntax.init(_:name:_:genericArgumentClause:_:arena:)`                                                                                                              | `/tmp/*/profile`                                                                            |
|     new |    +2 | 0.0% → 25.0% |              0 → 2 | `RawReturnStmtSyntax.init(_:returnKeyword:_:expression:_:arena:)`                                                                                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesQRS.swift` |
| removed |    -1 | 14.3% → 0.0% |              1 → 0 | `partial apply for closure #1 in RawOptionalChainingExprSyntax.init<A>(_:expression:_:questionMark:_:arena:)`                                                                        | `/tmp/*/profile`                                                                            |
| removed |    -1 | 14.3% → 0.0% |              1 → 0 | `partial apply for closure #1 in RawFunctionCallExprSyntax.init<A>(_:calledExpression:_:leftParen:_:arguments:_:rightParen:_:trailingClosure:_:additionalTrailingClosures:_:arena:)` | `/tmp/*/profile`                                                                            |

##### `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|  Change | Delta |            % | Wall clock samples | Caller                            | Location                                                                            |
| ------: | ----: | -----------: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| removed |  -188 | 98.4% → 0.0% |            188 → 0 | `SyntaxVisitor.visit(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| removed |    -3 |  1.6% → 0.0% |              3 → 0 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|  Change | Delta |            % | Wall clock samples | Caller                            | Location                                                                            |
| ------: | ----: | -----------: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -88 | 96.7% → 0.0% |             88 → 0 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| removed |    -3 |  3.3% → 0.0% |              3 → 0 | `SyntaxVisitor.visit(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `swift_release` (`/usr/lib/swift/libswiftCore.dylib`)

|   Change | Delta |             % | Wall clock samples | Caller                                 | Location                                                                            |
| -------: | ----: | ------------: | -----------------: | -------------------------------------- | ----------------------------------------------------------------------------------- |
|  removed |   -54 |  40.9% → 0.0% |             54 → 0 | `SyntaxVisitor.visitChildren(_:)`      | `/tmp/*/profile`                                                                    |
|  removed |   -29 |  22.0% → 0.0% |             29 → 0 | `SyntaxVisitor.visitChildren(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| +1700.0% |   +17 |  0.8% → 28.6% |             1 → 18 | `outlined destroy of Parser.Lookahead` | `/tmp/*/profile`                                                                    |
|   +34.6% |    +9 | 19.7% → 55.6% |            26 → 35 | `SyntaxProtocol.kind.getter`           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxProtocol.swift`          |
|  removed |    -8 |   6.1% → 0.0% |              8 → 0 | `SyntaxVisitor.visitChildren(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`          |

##### `swift_retain` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                            | Location                                                                            |
| ------: | ----: | -----------: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -52 | 50.0% → 0.0% |             52 → 0 | `SyntaxVisitor.visitChildren(_:)` | `/tmp/*/profile`                                                                    |
|     new |   +35 | 0.0% → 60.3% |             0 → 35 | `0xfea5c`                         | `/tmp/*/profile`                                                                    |
| removed |   -20 | 19.2% → 0.0% |             20 → 0 | `0xf6704`                         | `/tmp/*/profile`                                                                    |
| removed |   -13 | 12.5% → 0.0% |             13 → 0 | `SyntaxVisitor.visit(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|     new |    +7 | 0.0% → 12.1% |              0 → 7 | `Parser.parseStringLiteral()`     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/StringLiterals.swift`          |

##### `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -35 | 100.0% → 0.0% |             35 → 0 | `SyntaxVisitor.visit(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `DYLD-STUB$$swift_release` (`/tmp/*/profile`)

|  Change | Delta |            % | Wall clock samples | Caller                                 | Location                                                                            |
| ------: | ----: | -----------: | -----------------: | -------------------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -15 | 46.9% → 0.0% |             15 → 0 | `SyntaxVisitor.visitChildren(_:)`      | `/tmp/*/profile`                                                                    |
| removed |    -8 | 25.0% → 0.0% |              8 → 0 | `SyntaxVisitor.visitChildren(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| removed |    -6 | 18.8% → 0.0% |              6 → 0 | `SyntaxVisitor.visitChildren(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`          |
| removed |    -2 |  6.3% → 0.0% |              2 → 0 | `SyntaxProtocol.kind.getter`           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxProtocol.swift`          |
| removed |    -1 |  3.1% → 0.0% |              1 → 0 | `outlined destroy of Parser.Lookahead` | `/tmp/*/profile`                                                                    |

##### `swift_isUniquelyReferenced_native` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                            | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -29 | 100.0% → 0.0% |             29 → 0 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `swift_release_n` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -24 | 100.0% → 0.0% |             24 → 0 | `SyntaxVisitor.visit(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `swift_retain_n` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -24 | 100.0% → 0.0% |             24 → 0 | `SyntaxVisitor.visit(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `DYLD-STUB$$swift_retain` (`/tmp/*/profile`)

|  Change | Delta |             % | Wall clock samples | Caller                                        | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -14 |  60.9% → 0.0% |             14 → 0 | `SyntaxVisitor.visitChildren(_:)`             | `/tmp/*/profile`                                                                    |
| removed |    -5 |  21.7% → 0.0% |              5 → 0 | `0xf6704`                                     | `/tmp/*/profile`                                                                    |
| removed |    -4 |  17.4% → 0.0% |              4 → 0 | `SyntaxVisitor.visit(_:)`                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|     new |    +2 | 0.0% → 100.0% |              0 → 2 | `initializeWithCopy for Lexer.LexemeSequence` | `/tmp/*/profile`                                                                    |

##### `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift`)

|  Change | Delta |            % | Wall clock samples | Caller                                       | Location                                                                |
| ------: | ----: | -----------: | -----------------: | -------------------------------------------- | ----------------------------------------------------------------------- |
| removed |    -4 | 15.4% → 0.0% |              4 → 0 | `Parser.parseReturnStatement(returnHandle:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`  |
| removed |    -4 | 15.4% → 0.0% |              4 → 0 | `closure #12 in Parser.parseAttribute()`     | `/tmp/*/profile`                                                        |
| +150.0% |    +3 | 7.7% → 38.5% |              2 → 5 | `Parser.parseArgumentLabel()`                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`       |
| removed |    -2 |  7.7% → 0.0% |              2 → 0 | `Parser.parseIdentifierExpression(flavor:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |
| removed |    -2 |  7.7% → 0.0% |              2 → 0 | `Parser.parseFunctionParameter()`            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parameters.swift`  |

##### `DYLD-STUB$$swift_beginAccess` (`/tmp/*/profile`)

|  Change | Delta |              % | Wall clock samples | Caller                                                                                                                   | Location                                                                  |
| ------: | ----: | -------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| removed |    -6 |   42.9% → 0.0% |              6 → 0 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                            |
| removed |    -3 |   21.4% → 0.0% |              3 → 0 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                          |
|  -66.7% |    -2 | 21.4% → 100.0% |              3 → 1 | `RawCodeBlockItemSyntax.init(_:item:_:semicolon:_:arena:)`                                                               | `/tmp/*/profile`                                                          |
| removed |    -1 |    7.1% → 0.0% |              1 → 0 | `RawIdentifierPatternSyntax.init(_:identifier:_:arena:)`                                                                 | `/tmp/*/profile`                                                          |
| removed |    -1 |    7.1% → 0.0% |              1 → 0 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift` |

##### `SyntaxArena.allocateRawSyntaxBuffer(count:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift`)

|  Change | Delta |            % | Wall clock samples | Caller                                                                                                                   | Location                                                                                      |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| removed |    -5 | 41.7% → 0.0% |              5 → 0 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`                     |
| removed |    -3 | 25.0% → 0.0% |              3 → 0 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                                              |
| removed |    -3 | 25.0% → 0.0% |              3 → 0 | `RawMemberAccessExprSyntax.init(_:base:_:period:_:declName:_:arena:)`                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |
| removed |    -1 |  8.3% → 0.0% |              1 → 0 | `RawPatternBindingListSyntax.init(elements:arena:)`                                                                      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesOP.swift`    |

##### `SyntaxVisitor.visitChildren(_:)` (`/tmp/*/profile`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -11 | 100.0% → 0.0% |             11 → 0 | `SyntaxVisitor.visit(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `swift_endAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                                   | Location                                                                  |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
|  -60.0% |    -6 | 24.4% → 12.5% |             10 → 4 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift` |
| removed |    -4 |   9.8% → 0.0% |              4 → 0 | `RawSimpleStringLiteralExprSyntax.init(_:openingQuote:_:segments:_:closingQuote:_:arena:)`                               | `/tmp/*/profile`                                                          |
|  -50.0% |    -4 | 19.5% → 12.5% |              8 → 4 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                            |
|  +50.0% |    +4 | 19.5% → 37.5% |             8 → 12 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                          |
|     new |    +3 |   0.0% → 9.4% |              0 → 3 | `Parser.parseSwitchCase()`                                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`   |

##### `SyntaxAnyVisitor.visitPost(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxAnyVisitor.swift`)

|  Change | Delta |             % | Wall clock samples | Caller                                              | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -17 | 100.0% → 0.0% |             17 → 0 | `SyntaxVisitor.visit(_:)`                           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|     new |    +3 |  0.0% → 37.5% |              0 → 3 | `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|     new |    +3 |  0.0% → 37.5% |              0 → 3 | `SyntaxVisitor.visitFunctionCallExprSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|     new |    +2 |  0.0% → 25.0% |              0 → 2 | `SyntaxVisitor.visitMemberAccessExprSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`)

|  Change | Delta |            % | Wall clock samples | Caller                                                                                                                          | Location                                                                                        |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
|  -87.5% |    -7 | 23.5% → 3.7% |              8 → 1 | `RawLabeledExprSyntax.init<A>(_:label:_:colon:_:expression:_:trailingComma:_:arena:)`                                           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift`   |
| +700.0% |    +7 | 2.9% → 29.6% |              1 → 8 | `RawDeclModifierListSyntax.init(elements:arena:)`                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesD.swift`       |
|  -60.0% |    -3 | 14.7% → 7.4% |              5 → 2 | `RawLabeledExprListSyntax.init(elements:arena:)`                                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift`   |
| removed |    -3 |  8.8% → 0.0% |              3 → 0 | `RawMemberBlockItemSyntax.init<A>(_:decl:_:semicolon:_:arena:)`                                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift`   |
|  -75.0% |    -3 | 11.8% → 3.7% |              4 → 1 | `RawTupleTypeElementSyntax.init<A>(_:inoutKeyword:_:firstName:_:secondName:_:colon:_:type:_:ellipsis:_:trailingComma:_:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesTUVWXYZ.swift` |

##### `Lexer.Cursor.lexTrivia(mode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                 | Location                                                                         |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
|  -50.0% |    -9 |  11.9% → 6.3% |             18 → 9 | `Lexer.LexemeSequence.advance()`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift` |
|   +2.3% |    +3 | 87.4% → 93.8% |          132 → 135 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)`            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`         |
| removed |    -1 |   0.7% → 0.0% |              1 → 0 | `Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`          |

##### `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)` (`/tmp/*/profile`)

|  Change | Delta |             % | Wall clock samples | Caller                                                             | Location                                                                |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------ | ----------------------------------------------------------------------- |
|  -83.3% |    -5 | 54.5% → 25.0% |              6 → 1 | `specialized Parser.parseDottedExpressionSuffix<A>(previousNode:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |
| removed |    -2 |  18.2% → 0.0% |              2 → 0 | `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)`           | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |
| removed |    -1 |   9.1% → 0.0% |              1 → 0 | `Parser.parseDeclModifierList()`                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Modifiers.swift`   |
|  +50.0% |    +1 | 18.2% → 75.0% |              2 → 3 | `Parser.parseIdentifierExpression(flavor:)`                        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |

##### `specialized RawSyntaxChildren.init(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`)

|  Change | Delta |             % | Wall clock samples | Caller                            | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| removed |    -7 | 100.0% → 0.0% |              7 → 0 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `RawCodeBlockItemSyntax.init(_:item:_:semicolon:_:arena:)` (`/tmp/*/profile`)

|  Change | Delta |             % | Wall clock samples | Caller                                                   | Location                                                             |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| removed |    -6 | 100.0% → 0.0% |              6 → 0 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift` |

##### `Parser.Lookahead.canRecoverTo(_:_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Recovery.swift`)

|  Change | Delta |            % | Wall clock samples | Caller                                          | Location                                                                 |
| ------: | ----: | -----------: | -----------------: | ----------------------------------------------- | ------------------------------------------------------------------------ |
| removed |    -5 | 83.3% → 0.0% |              5 → 0 | `Parser.parseOptionalCodeBlock(allowInitDecl:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`     |
| removed |    -1 | 16.7% → 0.0% |              1 → 0 | `Parser.parseFunctionSignature()`               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `specialized ExpressionModifierKeyword.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

| Change | Delta |             % | Wall clock samples | Caller                                                           | Location                                                                 |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------------- | ------------------------------------------------------------------------ |
| -30.8% |    -4 | 81.3% → 81.8% |             13 → 9 | `Parser.parseSequenceExpressionElement(flavor:pattern:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |
| -33.3% |    -1 | 18.8% → 18.2% |              3 → 2 | `specialized ExpressionStart.init(lexeme:experimentalFeatures:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift` |

##### `DYLD-STUB$$swift_endAccess` (`/tmp/*/profile`)

|  Change | Delta |              % | Wall clock samples | Caller                                                                                                                   | Location                                                                                    |
| ------: | ----: | -------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| removed |    -2 |   33.3% → 0.0% |              2 → 0 | `RawSequenceExprSyntax.init(_:elements:_:arena:)`                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesQRS.swift` |
|  -66.7% |    -2 | 50.0% → 100.0% |              3 → 1 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                                              |
| removed |    -1 |   16.7% → 0.0% |              1 → 0 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`                   |

##### `Unicode.Scalar.isOperatorStartCodePoint.getter` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/UnicodeScalarExtensions.swift`)

| Change | Delta |             % | Wall clock samples | Caller                                                                                 | Location                                                                 |
| -----: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| -80.0% |    -4 | 71.4% → 50.0% |              5 → 1 | `Lexer.Cursor.lexOperatorIdentifier(sourceBufferStart:preferRegexOverBinaryOperator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |
| -50.0% |    -1 | 28.6% → 50.0% |              2 → 1 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)`             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |

##### `outlined init with copy of Lexer.LexemeSequence` (`/tmp/*/profile`)

|  Change | Delta |            % | Wall clock samples | Caller                                                                                      | Location                                                                 |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
|     new |    +7 | 0.0% → 46.7% |              0 → 7 | `Parser.parseSequenceExpression(flavor:pattern:)`                                           | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |
|     new |    +6 | 0.0% → 40.0% |              0 → 6 | `Parser.parseSequenceExpressionElement(flavor:pattern:)`                                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |
| removed |    -4 | 20.0% → 0.0% |              4 → 0 | `specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| removed |    -4 | 20.0% → 0.0% |              4 → 0 | `Parser.parseClosureSignatureIfPresent()`                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |
| removed |    -3 | 15.0% → 0.0% |              3 → 0 | `specialized Parser.parseDottedExpressionSuffix<A>(previousNode:)`                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |

##### `<deduplicated_symbol> at 0x6b7f0` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Caller              | Location                            |
| -----: | ----: | ------------: | -----------------: | ------------------- | ----------------------------------- |
| -31.0% |   -13 | 54.5% → 40.3% |            42 → 29 | `swift_beginAccess` | `/usr/lib/swift/libswiftCore.dylib` |
| +22.9% |    +8 | 45.5% → 59.7% |            35 → 43 | `swift_endAccess`   | `/usr/lib/swift/libswiftCore.dylib` |

##### `_ContiguousArrayStorage.__deallocating_deinit` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                   | Location                            |
| -----: | ----: | -----: | -----------------: | ------------------------ | ----------------------------------- |
| -44.4% |    -4 | 100.0% |              9 → 5 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `Hasher._combine(_:)` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |              % | Wall clock samples | Caller                                                                       | Location         |
| -----: | ----: | -------------: | -----------------: | ---------------------------------------------------------------------------- | ---------------- |
| -24.1% |    -7 | 100.0% → 88.0% |            29 → 22 | `specialized __RawDictionaryStorage.find<A>(_:)`                             | `/tmp/*/profile` |
|    new |    +3 |   0.0% → 12.0% |              0 → 3 | `specialized _NativeDictionary._copyOrMoveAndResize(capacity:moveElements:)` | `/tmp/*/profile` |

##### `swift::removeStatusRecord(swift::AsyncTask*, swift::TaskStatusRecord*, swift::ActiveTaskStatus&, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus, swift::ActiveTaskStatus&)>)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                              | Location                                    |
| ------: | ----: | ------------: | -----------------: | ----------------------------------- | ------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `swift::AsyncTask::flagAsRunning()` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `destroy for ClosedRange<>.Index` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller               | Location                            |
| ------: | ----: | ------------: | -----------------: | -------------------- | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `swift_arrayDestroy` | `/usr/lib/swift/libswiftCore.dylib` |

##### `type metadata accessor for TaskPriority` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller           | Location                       |
| ------: | ----: | ------------: | -----------------: | ---------------- | ------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `closure #2 in ` | `./Sources/profile/main.swift` |

##### `swift::StackAllocator<984ul, &swift::TaskAllocatorSlabMetadata, swift::TaskAllocatorConfiguration>::~StackAllocator()` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                           | Location                                    |
| ------: | ----: | ------------: | -----------------: | -------------------------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `swift::AsyncTask::~AsyncTask()` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                                                                                         | Location                                                                                  |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |              2 → 0 | `RawCodeBlockItemListSyntax.init(elements:arena:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesC.swift` |
|     new |    +1 | 0.0% → 50.0% |              0 → 1 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                                          |

##### `withStatusRecordLock(swift::AsyncTask*, swift::ActiveTaskStatus, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus)>, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus, swift::ActiveTaskStatus&)>)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                      | Location                                    |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `swift::_swift_taskGroup_detachChild(swift::TaskGroup*, swift::AsyncTask*)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `(anonymous namespace)::AccumulatingTaskGroup::offer(swift::AsyncTask*, swift::AsyncContext*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                   | Location                                    |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `swift::AsyncTask::completeFuture(swift::AsyncContext*)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::AsyncTask::getPreferredTaskExecutor(bool)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                                                   | Location                                    |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `swift_task_switchImpl(swift::AsyncContext*, void (swift::AsyncContext* swift_async_context) swiftasynccall*, swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `tiny_free_no_lock` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller      | Location                                 |
| ------: | ----: | ------------: | -----------------: | ----------- | ---------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |              3 → 0 | `free_tiny` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `_nanov2_free` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |              % | Wall clock samples | Caller                                                                                                                                                                               | Location                            |
| ------: | ----: | -------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
|  -14.3% |    -2 | 93.3% → 100.0% |            14 → 12 | `_swift_release_dealloc`                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib` |
| removed |    -1 |    6.7% → 0.0% |              1 → 0 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `free_small` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                    | Location                                                                     |
| -----: | ----: | ------------: | -----------------: | ------------------------- | ---------------------------------------------------------------------------- |
| -66.7% |    -2 | 60.0% → 50.0% |              3 → 1 | `BumpPtrAllocator.deinit` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |
| -50.0% |    -1 | 40.0% → 50.0% |              2 → 1 | `_swift_release_dealloc`  | `/usr/lib/swift/libswiftCore.dylib`                                          |

##### `_szone_free` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                   | Location                            |
| -----: | ----: | ------------: | -----------------: | ------------------------ | ----------------------------------- |
| -75.0% |    -3 | 80.0% → 50.0% |              4 → 1 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `_dispatch_worker_thread2` (`/usr/lib/system/libdispatch.dylib`)

| Change | Delta |      % | Wall clock samples | Caller              | Location                                  |
| -----: | ----: | -----: | -----------------: | ------------------- | ----------------------------------------- |
| -60.0% |    -3 | 100.0% |              5 → 2 | `_pthread_wqthread` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `_kernelrpc_mach_port_extract_member_trap` (`/usr/lib/system/libsystem_kernel.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                     | Location                                 |
| ------: | ----: | ------------: | -----------------: | -------------------------- | ---------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `mach_port_extract_member` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `__CF_IS_OBJC` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |            % | Wall clock samples | Caller               | Location                                                                        |
| ------: | ----: | -----------: | -----------------: | -------------------- | ------------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `CFSetContainsValue` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `CFArrayGetCount`    | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `nanov2_malloc_type` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                       | Location                                 |
| ------: | ----: | ------------: | -----------------: | ---------------------------- | ---------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `malloc_type_posix_memalign` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `os_signpost_enabled` (`/usr/lib/system/libsystem_trace.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                             | Location                                |
| ------: | ----: | ------------: | -----------------: | ---------------------------------- | --------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `os_signpost_id_make_with_pointer` | `/usr/lib/system/libsystem_trace.dylib` |

##### `tiny_malloc_should_clear` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                      | Location                                 |
| ------: | ----: | ------------: | -----------------: | --------------------------- | ---------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `szone_malloc_should_clear` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `mach_port_extract_member` (`/usr/lib/system/libsystem_kernel.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller           | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | ---------------- | ------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `__CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `___CFBasicHashFindBucket_Linear` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |             % | Wall clock samples | Caller                     | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | -------------------------- | ------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `CFBasicHashGetCountOfKey` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `_kernelrpc_mach_port_insert_member_trap` (`/usr/lib/system/libsystem_kernel.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                 |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `mach_port_insert_member` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `tiny_free_list_add_ptr` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller              | Location                                 |
| ------: | ----: | ------------: | -----------------: | ------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `tiny_free_no_lock` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `szone_malloc_should_clear` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                          | Location                                 |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
|  -50.0% |    -1 | 66.7% → 50.0% |              2 → 1 | `malloc_type_posix_memalign`                                                    | `/usr/lib/system/libsystem_malloc.dylib` |
| removed |    -1 |  33.3% → 0.0% |              1 → 0 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib`      |
|     new |    +1 |  0.0% → 50.0% |              0 → 1 | `swift_slowAlloc`                                                               | `/usr/lib/swift/libswiftCore.dylib`      |

##### `nanov2_malloc_type_zero_on_alloc` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |              % | Wall clock samples | Caller                                                                          | Location                            |
| -----: | ----: | -------------: | -----------------: | ------------------------------------------------------------------------------- | ----------------------------------- |
| -35.7% |    -5 | 100.0% → 69.2% |             14 → 9 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib` |
|    new |    +4 |   0.0% → 30.8% |              0 → 4 | `swift_allocObject`                                                             | `/usr/lib/swift/libswiftCore.dylib` |

##### `set_tiny_meta_header_in_use` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                       | Location                                 |
| -----: | ----: | -----: | -----------------: | ---------------------------- | ---------------------------------------- |
| -50.0% |    -1 | 100.0% |              2 → 1 | `tiny_malloc_from_free_list` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `medium_malloc_should_clear` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                      | Location                                 |
| ------: | ----: | ------------: | -----------------: | --------------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `szone_malloc_should_clear` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `medium_free_list_find_by_ptr` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller        | Location                                 |
| ------: | ----: | ------------: | -----------------: | ------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `free_medium` | `/usr/lib/system/libsystem_malloc.dylib` |

### Total wall clock samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change |  Delta |             % | Wall clock samples | Function                                                                       | Location                                                                                   |
| -----: | -----: | ------------: | -----------------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
|    new | +2,238 |  0.0% → 27.0% |          0 → 2,238 | `static SourceFileSyntax.parse(from:)`                                         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift` |
|    new | +2,187 |  0.0% → 26.4% |          0 → 2,187 | `Parser.parseDeclaration(in:)`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
| +40.8% | +1,128 | 40.5% → 47.0% |      2,766 → 3,894 | `_pthread_wqthread`                                                            | `/usr/lib/system/libsystem_pthread.dylib`                                                  |
| +38.1% | +1,113 | 42.8% → 48.7% |      2,923 → 4,036 | `start_wqthread`                                                               | `/usr/lib/system/libsystem_pthread.dylib`                                                  |
| +40.4% | +1,096 | 39.7% → 45.9% |      2,711 → 3,807 | `__workq_kernreturn`                                                           | `/usr/lib/system/libsystem_kernel.dylib`                                                   |
|    new | +1,029 |  0.0% → 12.4% |          0 → 1,029 | `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)`                                  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new | +1,027 |  0.0% → 12.4% |          0 → 1,027 | `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)`                               | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new | +1,027 |  0.0% → 12.4% |          0 → 1,027 | `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)`                           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new |   +911 |  0.0% → 11.0% |            0 → 911 | `SyntaxVisitor.visitMemberBlockSyntaxImpl(_:)`                                 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new |   +910 |  0.0% → 11.0% |            0 → 910 | `SyntaxVisitor.visitMemberBlockItemListSyntaxImpl(_:)`                         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new |   +896 |  0.0% → 10.8% |            0 → 896 | `SyntaxVisitor.visitMemberBlockItemSyntaxImpl(_:)`                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new |   +699 |   0.0% → 8.4% |            0 → 699 | `Parser.parseBindingDeclaration(_:_:in:)`                                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
|    new |   +624 |   0.0% → 7.5% |            0 → 624 | `SyntaxVisitor.visitCodeBlockSyntaxImpl(_:)`                                   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new |   +450 |   0.0% → 5.4% |            0 → 450 | `SyntaxVisitor.visitFunctionCallExprSyntaxImpl(_:)`                            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
| +25.1% |   +447 | 26.1% → 26.9% |      1,782 → 2,229 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                       |
| +25.0% |   +447 | 26.2% → 26.9% |      1,785 → 2,232 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)`                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                       |
| +24.7% |   +446 | 26.5% → 27.2% |      1,807 → 2,253 | `static Parser.parse(source:)`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`                |
| +24.9% |   +445 | 26.2% → 27.0% |      1,789 → 2,234 | `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` | `/tmp/*/profile`                                                                           |
|    new |   +435 |   0.0% → 5.2% |            0 → 435 | `SyntaxVisitor.visitFunctionDeclSyntaxImpl(_:)`                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new |   +429 |   0.0% → 5.2% |            0 → 429 | `SyntaxVisitor.visitStructDeclSyntaxImpl(_:)`                                  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |

##### Idle

| Change |  Delta |             % | Wall clock samples | Function             | Location                                 |
| -----: | -----: | ------------: | -----------------: | -------------------- | ---------------------------------------- |
| +40.4% | +1,096 | 39.7% → 45.9% |      2,711 → 3,807 | `__workq_kernreturn` | `/usr/lib/system/libsystem_kernel.dylib` |
| +12.1% |   +107 | 13.0% → 12.0% |          887 → 994 | `mach_msg2_trap`     | `/usr/lib/system/libsystem_kernel.dylib` |

##### Ours

| Change |  Delta |             % | Wall clock samples | Function                                                                       | Location                                                                                   |
| -----: | -----: | ------------: | -----------------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
|    new | +2,238 |  0.0% → 27.0% |          0 → 2,238 | `static SourceFileSyntax.parse(from:)`                                         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift` |
|    new | +2,187 |  0.0% → 26.4% |          0 → 2,187 | `Parser.parseDeclaration(in:)`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
|    new | +1,029 |  0.0% → 12.4% |          0 → 1,029 | `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)`                                  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new | +1,027 |  0.0% → 12.4% |          0 → 1,027 | `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)`                               | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new | +1,027 |  0.0% → 12.4% |          0 → 1,027 | `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)`                           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new |   +911 |  0.0% → 11.0% |            0 → 911 | `SyntaxVisitor.visitMemberBlockSyntaxImpl(_:)`                                 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new |   +910 |  0.0% → 11.0% |            0 → 910 | `SyntaxVisitor.visitMemberBlockItemListSyntaxImpl(_:)`                         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new |   +896 |  0.0% → 10.8% |            0 → 896 | `SyntaxVisitor.visitMemberBlockItemSyntaxImpl(_:)`                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new |   +699 |   0.0% → 8.4% |            0 → 699 | `Parser.parseBindingDeclaration(_:_:in:)`                                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
|    new |   +624 |   0.0% → 7.5% |            0 → 624 | `SyntaxVisitor.visitCodeBlockSyntaxImpl(_:)`                                   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new |   +450 |   0.0% → 5.4% |            0 → 450 | `SyntaxVisitor.visitFunctionCallExprSyntaxImpl(_:)`                            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
| +25.1% |   +447 | 26.1% → 26.9% |      1,782 → 2,229 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                       |
| +25.0% |   +447 | 26.2% → 26.9% |      1,785 → 2,232 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)`                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                       |
| +24.7% |   +446 | 26.5% → 27.2% |      1,807 → 2,253 | `static Parser.parse(source:)`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`                |
| +24.9% |   +445 | 26.2% → 27.0% |      1,789 → 2,234 | `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` | `/tmp/*/profile`                                                                           |
|    new |   +435 |   0.0% → 5.2% |            0 → 435 | `SyntaxVisitor.visitFunctionDeclSyntaxImpl(_:)`                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new |   +429 |   0.0% → 5.2% |            0 → 429 | `SyntaxVisitor.visitStructDeclSyntaxImpl(_:)`                                  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
|    new |   +404 |   0.0% → 4.9% |            0 → 404 | `SyntaxVisitor.visitVariableDeclSyntaxImpl(_:)`                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
| +26.2% |   +395 | 22.1% → 23.0% |      1,508 → 1,903 | `Parser.parseMemberDeclList()`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
| +25.8% |   +389 | 22.1% → 22.9% |      1,507 → 1,896 | `Parser.parseMemberBlockItem()`                                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |

##### Standard library

|   Change | Delta |             % | Wall clock samples | Function                                                                                                                                                                                                       | Location                                    |
| -------: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
|    +9.3% |  +284 | 44.7% → 40.2% |      3,048 → 3,332 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)`                                                                                                                                            | `/usr/lib/swift/libswift_Concurrency.dylib` |
|    +7.7% |   +65 | 12.4% → 11.0% |          848 → 913 | `CFMainExecutor.run()`                                                                                                                                                                                         | `/usr/lib/swift/libswift_Concurrency.dylib` |
|    +7.7% |   +65 | 12.4% → 11.0% |          848 → 913 | `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor`                                                                                                                               | `/usr/lib/swift/libswift_Concurrency.dylib` |
|    +7.7% |   +65 | 12.4% → 11.0% |          848 → 913 | `swift_task_asyncMainDrainQueueImpl`                                                                                                                                                                           | `/usr/lib/swift/libswift_Concurrency.dylib` |
|    +7.7% |   +65 | 12.4% → 11.0% |          848 → 913 | `swift_task_asyncMainDrainQueue`                                                                                                                                                                               | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  +123.5% |   +63 |   0.7% → 1.4% |           51 → 114 | `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)`                                                                                                                                       | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  +110.0% |   +55 |   0.7% → 1.3% |           50 → 105 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)`                                                                                                     | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  +110.0% |   +55 |   0.7% → 1.3% |           50 → 105 | `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)`                                                                                                                                                     | `/usr/lib/swift/libswift_Concurrency.dylib` |
|   +33.3% |   +41 |   1.8% → 2.0% |          123 → 164 | `Hasher.init(_seed:)`                                                                                                                                                                                          | `/usr/lib/swift/libswiftCore.dylib`         |
|   +87.2% |   +41 |   0.7% → 1.1% |            47 → 88 | `_swift_task_enqueueOnExecutor`                                                                                                                                                                                | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  +177.3% |   +39 |   0.3% → 0.7% |            22 → 61 | `<deduplicated_symbol> at 0x6b7fc`                                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib`         |
|   +17.8% |   +21 |          1.7% |          118 → 139 | `swift_beginAccess`                                                                                                                                                                                            | `/usr/lib/swift/libswiftCore.dylib`         |
| +1050.0% |   +21 |  <0.1% → 0.3% |             2 → 23 | `swift_task_enqueueGlobalImpl`                                                                                                                                                                                 | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  +250.0% |   +15 |   0.1% → 0.3% |             6 → 21 | `swift::AsyncTask::completeFuture(swift::AsyncContext*)`                                                                                                                                                       | `/usr/lib/swift/libswift_Concurrency.dylib` |
|   +38.9% |   +14 |   0.5% → 0.6% |            36 → 50 | `swift_allocObject`                                                                                                                                                                                            | `/usr/lib/swift/libswiftCore.dylib`         |
|   +18.0% |   +11 |          0.9% |            61 → 72 | `Hasher._finalize()`                                                                                                                                                                                           | `/usr/lib/swift/libswiftCore.dylib`         |
|  +137.5% |   +11 |   0.1% → 0.2% |             8 → 19 | `static _DictionaryStorage.resize(original:capacity:move:)`                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib`         |
|   +76.9% |   +10 |   0.2% → 0.3% |            13 → 23 | `swift_isUniquelyReferenced_nonNull_native`                                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib`         |
|  +700.0% |    +7 |  <0.1% → 0.1% |              1 → 8 | `swift_task_create_commonImpl(unsigned long, swift::TaskOptionRecord*, swift::TargetMetadata<swift::InProcess> const*, void (swift::AsyncContext* swift_async_context) swiftasynccall*, void*, unsigned long)` | `/usr/lib/swift/libswift_Concurrency.dylib` |
|   +40.0% |    +4 |   0.1% → 0.2% |            10 → 14 | `swift_slowAlloc`                                                                                                                                                                                              | `/usr/lib/swift/libswiftCore.dylib`         |

##### Native

|  Change |  Delta |             % | Wall clock samples | Function                                    | Location                                                                        |
| ------: | -----: | ------------: | -----------------: | ------------------------------------------- | ------------------------------------------------------------------------------- |
|  +40.8% | +1,128 | 40.5% → 47.0% |      2,766 → 3,894 | `_pthread_wqthread`                         | `/usr/lib/system/libsystem_pthread.dylib`                                       |
|  +38.1% | +1,113 | 42.8% → 48.7% |      2,923 → 4,036 | `start_wqthread`                            | `/usr/lib/system/libsystem_pthread.dylib`                                       |
|  +12.2% |   +108 | 13.0% → 12.0% |          887 → 995 | `mach_msg2_internal`                        | `/usr/lib/system/libsystem_kernel.dylib`                                        |
|  +12.2% |   +108 | 13.0% → 12.0% |          887 → 995 | `mach_msg_overwrite`                        | `/usr/lib/system/libsystem_kernel.dylib`                                        |
|  +12.2% |   +108 | 13.0% → 12.0% |          887 → 995 | `mach_msg`                                  | `/usr/lib/system/libsystem_kernel.dylib`                                        |
|   +8.0% |    +67 | 12.3% → 10.9% |          840 → 907 | `__CFRunLoopServiceMachPort`                | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
|   +7.7% |    +65 | 12.4% → 11.0% |          848 → 913 | `__CFRunLoopRun`                            | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
|   +7.7% |    +65 | 12.4% → 11.0% |          848 → 913 | `_CFRunLoopRunSpecificWithOptions`          | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
|   +7.7% |    +65 | 12.4% → 11.0% |          848 → 913 | `CFRunLoopRun`                              | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
|   +7.7% |    +65 | 12.4% → 11.0% |          848 → 913 | `start`                                     | `/usr/lib/dyld`                                                                 |
| +118.5% |    +64 |   0.8% → 1.4% |           54 → 118 | `_dispatch_root_queue_drain`                | `/usr/lib/system/libdispatch.dylib`                                             |
| +103.4% |    +61 |   0.9% → 1.4% |           59 → 120 | `_dispatch_worker_thread2`                  | `/usr/lib/system/libdispatch.dylib`                                             |
|  +87.2% |    +41 |   0.7% → 1.1% |            47 → 88 | `_dispatch_send_wakeup_runloop_thread`      | `/usr/lib/system/libdispatch.dylib`                                             |
|  +87.2% |    +41 |   0.7% → 1.1% |            47 → 88 | `_dispatch_runloop_queue_poke`              | `/usr/lib/system/libdispatch.dylib`                                             |
|  +50.0% |    +34 |   1.0% → 1.2% |           68 → 102 | `_platform_memmove`                         | `/usr/lib/system/libsystem_platform.dylib`                                      |
| +725.0% |    +29 |   0.1% → 0.4% |             4 → 33 | `_pthread_workqueue_add_cooperativethreads` | `/usr/lib/system/libsystem_pthread.dylib`                                       |
| +725.0% |    +29 |   0.1% → 0.4% |             4 → 33 | `_dispatch_root_queue_poke_slow`            | `/usr/lib/system/libdispatch.dylib`                                             |
|     new |    +26 |   0.0% → 0.3% |             0 → 26 | `os_unfair_lock_unlock`                     | `/usr/lib/system/libsystem_platform.dylib`                                      |
|     new |    +21 |   0.0% → 0.3% |             0 → 21 | `os_unfair_lock_lock`                       | `/usr/lib/system/libsystem_platform.dylib`                                      |
| +400.0% |    +12 |  <0.1% → 0.2% |             3 → 15 | `_platform_memcmp`                          | `/usr/lib/system/libsystem_platform.dylib`                                      |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change |  Delta |             % | Wall clock samples | Function                                                                                                                 | Location                                                                            |
| ------: | -----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| removed | -1,789 |  26.2% → 0.0% |          1,789 → 0 | `Parser.parseSourceFile()`                                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                |
| removed | -1,734 |  25.4% → 0.0% |          1,734 → 0 | `Parser.parseDeclaration(inMemberDeclList:)`                                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`            |
| removed | -1,210 |  17.7% → 0.0% |          1,210 → 0 | `SyntaxVisitor.visit(_:)`                                                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| removed | -1,208 |  17.7% → 0.0% |          1,208 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| removed |   -608 |   8.9% → 0.0% |            608 → 0 | `Parser.parseBindingDeclaration(_:_:inMemberDeclList:)`                                                                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`            |
|  -14.9% |   -180 | 17.7% → 12.4% |      1,210 → 1,030 | `SyntaxVisitor.walk<A>(_:)`                                                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| removed |   -149 |   2.2% → 0.0% |            149 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `/tmp/*/profile`                                                                    |
|  -52.3% |    -69 |   1.9% → 0.8% |           132 → 63 | `swift_release`                                                                                                          | `/usr/lib/swift/libswiftCore.dylib`                                                 |
| removed |    -54 |   0.8% → 0.0% |             54 → 0 | `closure #2 in Parser.parseDeclaration(inMemberDeclList:)`                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`            |
|  -44.2% |    -46 |   1.5% → 0.7% |           104 → 58 | `swift_retain`                                                                                                           | `/usr/lib/swift/libswiftCore.dylib`                                                 |
| removed |    -46 |   0.7% → 0.0% |             46 → 0 | `specialized Parser.parseAttribute(argumentMode:parseArguments:)`                                                        | `/tmp/*/profile`                                                                    |
|  -31.7% |    -40 |   1.8% → 1.0% |           126 → 86 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`           |
|  -42.2% |    -35 |   1.2% → 0.6% |            83 → 48 | `Parser.parseTypedPattern(allowRecoveryFromMissingColon:)`                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Patterns.swift`                |
| removed |    -35 |   0.5% → 0.0% |             35 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`           |
| removed |    -33 |   0.5% → 0.0% |             33 → 0 | `SyntaxArena.allocateRawSyntaxBuffer(count:)`                                                                            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift`             |
| removed |    -32 |   0.5% → 0.0% |             32 → 0 | `DYLD-STUB$$swift_release`                                                                                               | `/tmp/*/profile`                                                                    |
| removed |    -29 |   0.4% → 0.0% |             29 → 0 | `swift_isUniquelyReferenced_native`                                                                                      | `/usr/lib/swift/libswiftCore.dylib`                                                 |
|  -37.9% |    -25 |   1.0% → 0.5% |            66 → 41 | `Parser.parseGuardStatement(guardHandle:)`                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`              |
| removed |    -25 |   0.4% → 0.0% |             25 → 0 | `0xf6704`                                                                                                                | `/tmp/*/profile`                                                                    |
| removed |    -24 |   0.4% → 0.0% |             24 → 0 | `swift_release_n`                                                                                                        | `/usr/lib/swift/libswiftCore.dylib`                                                 |

##### Ours

|  Change |  Delta |             % | Wall clock samples | Function                                                                                                                 | Location                                                                              |
| ------: | -----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| removed | -1,789 |  26.2% → 0.0% |          1,789 → 0 | `Parser.parseSourceFile()`                                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                  |
| removed | -1,734 |  25.4% → 0.0% |          1,734 → 0 | `Parser.parseDeclaration(inMemberDeclList:)`                                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`              |
| removed | -1,210 |  17.7% → 0.0% |          1,210 → 0 | `SyntaxVisitor.visit(_:)`                                                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`   |
| removed | -1,208 |  17.7% → 0.0% |          1,208 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`   |
| removed |   -608 |   8.9% → 0.0% |            608 → 0 | `Parser.parseBindingDeclaration(_:_:inMemberDeclList:)`                                                                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`              |
|  -14.9% |   -180 | 17.7% → 12.4% |      1,210 → 1,030 | `SyntaxVisitor.walk<A>(_:)`                                                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`   |
| removed |   -149 |   2.2% → 0.0% |            149 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `/tmp/*/profile`                                                                      |
| removed |    -54 |   0.8% → 0.0% |             54 → 0 | `closure #2 in Parser.parseDeclaration(inMemberDeclList:)`                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`              |
| removed |    -46 |   0.7% → 0.0% |             46 → 0 | `specialized Parser.parseAttribute(argumentMode:parseArguments:)`                                                        | `/tmp/*/profile`                                                                      |
|  -31.7% |    -40 |   1.8% → 1.0% |           126 → 86 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`             |
|  -42.2% |    -35 |   1.2% → 0.6% |            83 → 48 | `Parser.parseTypedPattern(allowRecoveryFromMissingColon:)`                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Patterns.swift`                  |
| removed |    -35 |   0.5% → 0.0% |             35 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`             |
| removed |    -33 |   0.5% → 0.0% |             33 → 0 | `SyntaxArena.allocateRawSyntaxBuffer(count:)`                                                                            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift`               |
| removed |    -32 |   0.5% → 0.0% |             32 → 0 | `DYLD-STUB$$swift_release`                                                                                               | `/tmp/*/profile`                                                                      |
|  -37.9% |    -25 |   1.0% → 0.5% |            66 → 41 | `Parser.parseGuardStatement(guardHandle:)`                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`                |
| removed |    -25 |   0.4% → 0.0% |             25 → 0 | `0xf6704`                                                                                                                | `/tmp/*/profile`                                                                      |
|  -37.7% |    -23 |   0.9% → 0.5% |            61 → 38 | `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)`                                          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift` |
|  -91.3% |    -21 |  0.3% → <0.1% |             23 → 2 | `DYLD-STUB$$swift_retain`                                                                                                | `/tmp/*/profile`                                                                      |
| removed |    -19 |   0.3% → 0.0% |             19 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`            |
| removed |    -18 |   0.3% → 0.0% |             18 → 0 | `SyntaxArena.deinit`                                                                                                     | `/tmp/*/profile`                                                                      |

##### Standard library

|  Change | Delta |            % | Wall clock samples | Function                                                                                                                                                                                                           | Location                                    |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
|  -52.3% |   -69 |  1.9% → 0.8% |           132 → 63 | `swift_release`                                                                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib`         |
|  -44.2% |   -46 |  1.5% → 0.7% |           104 → 58 | `swift_retain`                                                                                                                                                                                                     | `/usr/lib/swift/libswiftCore.dylib`         |
| removed |   -29 |  0.4% → 0.0% |             29 → 0 | `swift_isUniquelyReferenced_native`                                                                                                                                                                                | `/usr/lib/swift/libswiftCore.dylib`         |
| removed |   -24 |  0.4% → 0.0% |             24 → 0 | `swift_release_n`                                                                                                                                                                                                  | `/usr/lib/swift/libswiftCore.dylib`         |
| removed |   -24 |  0.4% → 0.0% |             24 → 0 | `swift_retain_n`                                                                                                                                                                                                   | `/usr/lib/swift/libswiftCore.dylib`         |
|   -6.5% |    -5 |  1.1% → 0.9% |            77 → 72 | `<deduplicated_symbol> at 0x6b7f0`                                                                                                                                                                                 | `/usr/lib/swift/libswiftCore.dylib`         |
|  -44.4% |    -4 |         0.1% |              9 → 5 | `_ContiguousArrayStorage.__deallocating_deinit`                                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib`         |
|  -13.8% |    -4 |  0.4% → 0.3% |            29 → 25 | `Hasher._combine(_:)`                                                                                                                                                                                              | `/usr/lib/swift/libswiftCore.dylib`         |
| removed |    -3 | <0.1% → 0.0% |              3 → 0 | `swift::removeStatusRecord(swift::AsyncTask*, swift::TaskStatusRecord*, swift::ActiveTaskStatus&, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus, swift::ActiveTaskStatus&)>)`               | `/usr/lib/swift/libswift_Concurrency.dylib` |
|   -2.8% |    -2 |  1.0% → 0.8% |            71 → 69 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)`                               | `/usr/lib/swift/libswiftCore.dylib`         |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `swift_taskGroup_wait_next_throwingImpl(swift::OpaqueValue*, swift::AsyncContext*, swift::TaskGroup*, void (swift::AsyncContext* swift_async_context, void* swift_context) swiftasynccall*, swift::AsyncContext*)` | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  -66.7% |    -2 |        <0.1% |              3 → 1 | `swift::concurrency::trace::task_status_changed(swift::AsyncTask*, unsigned char, bool, bool, bool, bool, bool, bool)`                                                                                             | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  -66.7% |    -2 |        <0.1% |              3 → 1 | `swift::AsyncTask::flagAsRunning()`                                                                                                                                                                                | `/usr/lib/swift/libswift_Concurrency.dylib` |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `destroy for ClosedRange<>.Index`                                                                                                                                                                                  | `/usr/lib/swift/libswiftCore.dylib`         |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `type metadata accessor for TaskPriority`                                                                                                                                                                          | `/usr/lib/swift/libswift_Concurrency.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `swift::StackAllocator<984ul, &swift::TaskAllocatorSlabMetadata, swift::TaskAllocatorConfiguration>::~StackAllocator()`                                                                                            | `/usr/lib/swift/libswift_Concurrency.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `swift::AsyncTask::~AsyncTask()`                                                                                                                                                                                   | `/usr/lib/swift/libswift_Concurrency.dylib` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `destroyTask(swift::HeapObject*)`                                                                                                                                                                                  | `/usr/lib/swift/libswift_Concurrency.dylib` |
|   -1.5% |    -1 |  1.0% → 0.8% |            66 → 65 | `_swift_release_dealloc`                                                                                                                                                                                           | `/usr/lib/swift/libswiftCore.dylib`         |
|   -1.3% |    -1 |  1.1% → 0.9% |            76 → 75 | `swift_endAccess`                                                                                                                                                                                                  | `/usr/lib/swift/libswiftCore.dylib`         |

##### Native

|  Change | Delta |            % | Wall clock samples | Function                                   | Location                                                                        |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------ | ------------------------------------------------------------------------------- |
| removed |    -3 | <0.1% → 0.0% |              3 → 0 | `mach_port_extract_member`                 | `/usr/lib/system/libsystem_kernel.dylib`                                        |
|  -75.0% |    -3 | 0.1% → <0.1% |              4 → 1 | `tiny_free_no_lock`                        | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  -75.0% |    -3 | 0.1% → <0.1% |              4 → 1 | `free_tiny`                                | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  -20.0% |    -3 |  0.2% → 0.1% |            15 → 12 | `_nanov2_free`                             | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  -14.3% |    -3 |  0.3% → 0.2% |            21 → 18 | `nanov2_malloc_type_zero_on_alloc`         | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  -60.0% |    -3 | 0.1% → <0.1% |              5 → 2 | `_szone_free`                              | `/usr/lib/system/libsystem_malloc.dylib`                                        |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `_kernelrpc_mach_port_extract_member_trap` | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `__CF_IS_OBJC`                             | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `CFSetContainsValue`                       | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `__CFRunLoopModeIsEmpty`                   | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `nanov2_malloc_type`                       | `/usr/lib/system/libsystem_malloc.dylib`                                        |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `os_signpost_enabled`                      | `/usr/lib/system/libsystem_trace.dylib`                                         |
| removed |    -2 | <0.1% → 0.0% |              2 → 0 | `medium_malloc_should_clear`               | `/usr/lib/system/libsystem_malloc.dylib`                                        |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `___CFBasicHashFindBucket_Linear`          | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `CFBasicHashGetCountOfKey`                 | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `_kernelrpc_mach_port_insert_member_trap`  | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `mach_port_insert_member`                  | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `CFArrayGetCount`                          | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `__CFRunLoopDoObservers`                   | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -1 | <0.1% → 0.0% |              1 → 0 | `tiny_free_list_add_ptr`                   | `/usr/lib/system/libsystem_malloc.dylib`                                        |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`)

| Change |  Delta |             % | Wall clock samples | Caller                         | Location                                                                    |
| -----: | -----: | ------------: | -----------------: | ------------------------------ | --------------------------------------------------------------------------- |
|    new | +2,238 | 0.0% → 100.0% |          0 → 2,238 | `static Parser.parse(source:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift` |

##### `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

| Change |  Delta |             % | Wall clock samples | Caller                                          | Location                                                                 |
| -----: | -----: | ------------: | -----------------: | ----------------------------------------------- | ------------------------------------------------------------------------ |
|    new | +2,187 | 0.0% → 100.0% |          0 → 2,187 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`     |
|    new | +1,875 |  0.0% → 85.7% |          0 → 1,875 | `Parser.parseMemberBlockItem()`                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|    new |    +91 |   0.0% → 4.2% |             0 → 91 | `closure #2 in Parser.parseDeclaration(in:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`)

| Change |  Delta |      % | Wall clock samples | Caller           | Location                                  |
| -----: | -----: | -----: | -----------------: | ---------------- | ----------------------------------------- |
| +40.8% | +1,128 | 100.0% |      2,766 → 3,894 | `start_wqthread` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `__workq_kernreturn` (`/usr/lib/system/libsystem_kernel.dylib`)

|  Change |  Delta |             % | Wall clock samples | Caller                                      | Location                                  |
| ------: | -----: | ------------: | -----------------: | ------------------------------------------- | ----------------------------------------- |
|  +39.4% | +1,067 | 99.9% → 99.1% |      2,707 → 3,774 | `_pthread_wqthread`                         | `/usr/lib/system/libsystem_pthread.dylib` |
| +725.0% |    +29 |   0.1% → 0.9% |             4 → 33 | `_pthread_workqueue_add_cooperativethreads` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change |  Delta |             % | Wall clock samples | Caller                      | Location                                                                            |
| -----: | -----: | ------------: | -----------------: | --------------------------- | ----------------------------------------------------------------------------------- |
|    new | +1,029 | 0.0% → 100.0% |          0 → 1,029 | `SyntaxVisitor.walk<A>(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change |  Delta |             % | Wall clock samples | Caller                                               | Location                                                                            |
| -----: | -----: | ------------: | -----------------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new | +1,027 | 0.0% → 100.0% |          0 → 1,027 | `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change |  Delta |             % | Wall clock samples | Caller                                           | Location                                                                            |
| -----: | -----: | ------------: | -----------------: | ------------------------------------------------ | ----------------------------------------------------------------------------------- |
|    new | +1,027 | 0.0% → 100.0% |          0 → 1,027 | `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +599 |  0.0% → 58.3% |            0 → 599 | `SyntaxVisitor.visitCodeBlockSyntaxImpl(_:)`     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +112 |  0.0% → 10.9% |            0 → 112 | `SyntaxVisitor.visitSwitchCaseSyntaxImpl(_:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +100 |   0.0% → 9.7% |            0 → 100 | `SyntaxVisitor.visitAccessorBlockSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +75 |   0.0% → 7.3% |             0 → 75 | `SyntaxVisitor.visitClosureExprSyntaxImpl(_:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitMemberBlockSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Caller                                           | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | ------------------------------------------------ | ----------------------------------------------------------------------------------- |
|    new |  +427 | 0.0% → 46.9% |            0 → 427 | `SyntaxVisitor.visitStructDeclSyntaxImpl(_:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +298 | 0.0% → 32.7% |            0 → 298 | `SyntaxVisitor.visitExtensionDeclSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +119 | 0.0% → 13.1% |            0 → 119 | `SyntaxVisitor.visitClassDeclSyntaxImpl(_:)`     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +115 | 0.0% → 12.6% |            0 → 115 | `SyntaxVisitor.visitEnumDeclSyntaxImpl(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +3 |  0.0% → 0.3% |              0 → 3 | `SyntaxVisitor.visitProtocolDeclSyntaxImpl(_:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitMemberBlockItemListSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |             % | Wall clock samples | Caller                                            | Location                                                                            |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +910 | 0.0% → 100.0% |            0 → 910 | `SyntaxVisitor.visitMemberBlockSyntaxImpl(_:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +28 |   0.0% → 3.1% |             0 → 28 | `SyntaxVisitor.visitIfConfigClauseSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitMemberBlockItemSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |             % | Wall clock samples | Caller                                                 | Location                                                                            |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------ | ----------------------------------------------------------------------------------- |
|    new |  +896 | 0.0% → 100.0% |            0 → 896 | `SyntaxVisitor.visitMemberBlockItemListSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `Parser.parseBindingDeclaration(_:_:in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

| Change | Delta |             % | Wall clock samples | Caller                         | Location                                                                 |
| -----: | ----: | ------------: | -----------------: | ------------------------------ | ------------------------------------------------------------------------ |
|    new |  +699 | 0.0% → 100.0% |            0 → 699 | `Parser.parseDeclaration(in:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `SyntaxVisitor.visitCodeBlockSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Caller                                             | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | -------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +365 | 0.0% → 58.5% |            0 → 365 | `SyntaxVisitor.visitFunctionDeclSyntaxImpl(_:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +137 | 0.0% → 22.0% |            0 → 137 | `SyntaxVisitor.visitInitializerDeclSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +119 | 0.0% → 19.1% |            0 → 119 | `SyntaxVisitor.visitAccessorDeclSyntaxImpl(_:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +56 |  0.0% → 9.0% |             0 → 56 | `SyntaxVisitor.visitIfExprSyntaxImpl(_:)`          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +21 |  0.0% → 3.4% |             0 → 21 | `SyntaxVisitor.visitForStmtSyntaxImpl(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitFunctionCallExprSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Caller                                               | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +115 | 0.0% → 25.6% |            0 → 115 | `SyntaxVisitor.visitExprListSyntaxImpl(_:)`          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +114 | 0.0% → 25.3% |            0 → 114 | `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)`     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +100 | 0.0% → 22.2% |            0 → 100 | `SyntaxVisitor.visitReturnStmtSyntaxImpl(_:)`        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +76 | 0.0% → 16.9% |             0 → 76 | `SyntaxVisitor.visitInitializerClauseSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +70 | 0.0% → 15.6% |             0 → 70 | `SyntaxVisitor.visitMemberAccessExprSyntaxImpl(_:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

| Change | Delta |      % | Wall clock samples | Caller                                                   | Location                                                             |
| -----: | ----: | -----: | -----------------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| +25.1% |  +447 | 100.0% |      1,782 → 2,229 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift` |

##### `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

| Change | Delta |             % | Wall clock samples | Caller                                                                         | Location                                                                 |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| +25.0% |  +447 |        100.0% |      1,785 → 2,232 | `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` | `/tmp/*/profile`                                                         |
| +22.6% |  +221 | 54.8% → 53.8% |        979 → 1,200 | `Parser.parseOptionalCodeBlock(allowInitDecl:)`                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`     |
| +51.1% |  +119 | 13.1% → 15.8% |          233 → 352 | `Parser.parseSwitchCaseBody()`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |
| +30.0% |   +51 |   9.5% → 9.9% |          170 → 221 | `Parser.parseAccessorBlock()`                                                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| -60.7% |   -17 |   1.6% → 0.5% |            28 → 11 | `Parser.parseGuardStatement(guardHandle:)`                                     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`   |

##### `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`)

| Change | Delta |      % | Wall clock samples | Caller            | Location                       |
| -----: | ----: | -----: | -----------------: | ----------------- | ------------------------------ |
| +24.7% |  +446 | 100.0% |      1,807 → 2,253 | `countNodes(in:)` | `./Sources/profile/main.swift` |

##### `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`)

|  Change |  Delta |             % | Wall clock samples | Caller                                 | Location                                                                                   |
| ------: | -----: | ------------: | -----------------: | -------------------------------------- | ------------------------------------------------------------------------------------------ |
|     new | +2,234 | 0.0% → 100.0% |          0 → 2,234 | `static SourceFileSyntax.parse(from:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift` |
| removed | -1,789 | 100.0% → 0.0% |          1,789 → 0 | `Parser.parseSourceFile()`             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                       |

##### `SyntaxVisitor.visitFunctionDeclSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Caller                                             | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | -------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +338 | 0.0% → 77.7% |            0 → 338 | `SyntaxVisitor.visitMemberBlockItemSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +98 | 0.0% → 22.5% |             0 → 98 | `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitStructDeclSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Caller                                             | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | -------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +425 | 0.0% → 99.1% |            0 → 425 | `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +5 |  0.0% → 1.2% |              0 → 5 | `SyntaxVisitor.visitMemberBlockItemSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `mach_msg2_trap` (`/usr/lib/system/libsystem_kernel.dylib`)

| Change | Delta |      % | Wall clock samples | Caller               | Location                                 |
| -----: | ----: | -----: | -----------------: | -------------------- | ---------------------------------------- |
| +12.1% |  +107 | 100.0% |          887 → 994 | `mach_msg2_internal` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `SyntaxVisitor.visitVariableDeclSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Caller                                             | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | -------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +320 | 0.0% → 79.2% |            0 → 320 | `SyntaxVisitor.visitMemberBlockItemSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +97 | 0.0% → 24.0% |             0 → 97 | `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `Parser.parseMemberDeclList()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

| Change | Delta |             % | Wall clock samples | Caller                                   | Location                                                                 |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------- | ------------------------------------------------------------------------ |
| +30.9% |  +340 | 72.9% → 75.7% |      1,100 → 1,440 | `Parser.parseMemberBlock(introducer:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| +12.6% |   +58 | 30.5% → 27.2% |          460 → 518 | `Parser.parseExtensionDeclaration(_:_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `Parser.parseMemberBlockItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

| Change | Delta |              % | Wall clock samples | Caller                                 | Location                                                                 |
| -----: | ----: | -------------: | -----------------: | -------------------------------------- | ------------------------------------------------------------------------ |
| +25.7% |  +388 | 100.0% → 99.9% |      1,507 → 1,895 | `Parser.parseMemberDeclList()`         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|    new |    +1 |    0.0% → 0.1% |              0 → 1 | `Parser.parseMemberBlock(introducer:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |           % | Wall clock samples | Caller                                                              | Location                                    |
| ------: | ----: | ----------: | -----------------: | ------------------------------------------------------------------- | ------------------------------------------- |
| +200.0% |   +14 | 0.2% → 0.6% |             7 → 21 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `CFMainExecutor.run()` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                                                                           | Location                                    |
| -----: | ----: | -----: | -----------------: | -------------------------------------------------------------------------------- | ------------------------------------------- |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                               | Location                                    |
| -----: | ----: | -----: | -----------------: | ------------------------------------ | ------------------------------------------- |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `swift_task_asyncMainDrainQueueImpl` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_task_asyncMainDrainQueueImpl` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                           | Location                                    |
| -----: | ----: | -----: | -----------------: | -------------------------------- | ------------------------------------------- |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `swift_task_asyncMainDrainQueue` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_task_asyncMainDrainQueue` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |      % | Wall clock samples | Caller | Location                       |
| -----: | ----: | -----: | -----------------: | ------ | ------------------------------ |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `main` | `./Sources/profile/main.swift` |

##### `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                                                                                                                         | Location                                    |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
|  +89.4% |   +42 | 92.2% → 78.1% |            47 → 89 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)`                                                                                                     | `/usr/lib/swift/libswift_Concurrency.dylib` |
| +400.0% |   +16 |  7.8% → 17.5% |             4 → 20 | `swift::AsyncTask::completeFuture(swift::AsyncContext*)`                                                                                                                                                       | `/usr/lib/swift/libswift_Concurrency.dylib` |
|     new |    +5 |   0.0% → 4.4% |              0 → 5 | `swift_task_create_commonImpl(unsigned long, swift::TaskOptionRecord*, swift::TargetMetadata<swift::InProcess> const*, void (swift::AsyncContext* swift_async_context) swiftasynccall*, void*, unsigned long)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                                                     | Location                                    |
| ------: | ----: | -----: | -----------------: | ---------------------------------------------------------- | ------------------------------------------- |
| +110.0% |   +55 | 100.0% |           50 → 105 | `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |              % | Wall clock samples | Caller                              | Location                            |
| ------: | ----: | -------------: | -----------------: | ----------------------------------- | ----------------------------------- |
| +106.0% |   +53 | 100.0% → 98.1% |           50 → 103 | `_dispatch_root_queue_drain`        | `/usr/lib/system/libdispatch.dylib` |
|     new |    +2 |    0.0% → 1.9% |              0 → 2 | `_dispatch_main_queue_drain.cold.6` | `/usr/lib/system/libdispatch.dylib` |

##### `Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                           | Location                       |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------ | ------------------------------ |
| +58.5% |   +38 | 52.8% → 62.8% |           65 → 103 | `KindCounter.visitAny(_:)`                       | `./Sources/profile/main.swift` |
|  +5.2% |    +3 | 47.2% → 37.2% |            58 → 61 | `specialized __RawDictionaryStorage.find<A>(_:)` | `/tmp/*/profile`               |

##### `_swift_task_enqueueOnExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                                                                   | Location                                    |
| -----: | ----: | -----: | -----------------: | ------------------------------------------------------------------------ | ------------------------------------------- |
| +87.2% |   +41 | 100.0% |            47 → 88 | `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `<deduplicated_symbol> at 0x6b7fc` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                | Location                                                                                      |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| +147.4% |   +28 | 86.4% → 77.0% |            19 → 47 | `KindCounter.visitAny(_:)`                                            | `./Sources/profile/main.swift`                                                                |
|     new |    +6 |   0.0% → 9.8% |              0 → 6 | `SyntaxDataArena.createLayoutDataImpl(_:)`                            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                            |
|     new |    +3 |   0.0% → 4.9% |              0 → 3 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                | `/tmp/*/profile`                                                                              |
|     new |    +2 |   0.0% → 3.3% |              0 → 2 | `RawMemberAccessExprSyntax.init(_:base:_:period:_:declName:_:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |
| removed |    -1 |   4.5% → 0.0% |              1 → 0 | `BumpPtrAllocator.startNewSlab()`                                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`                  |

##### `swift_beginAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                      | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
|     new |   +34 |  0.0% → 24.5% |             0 → 34 | `SyntaxDataArena.createLayoutDataImpl(_:)`                                  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                  |
|  -28.3% |   -17 | 50.8% → 30.9% |            60 → 43 | `KindCounter.visitAny(_:)`                                                  | `./Sources/profile/main.swift`                                                      |
| removed |   -11 |   9.3% → 0.0% |             11 → 0 | `SyntaxVisitor.visit(_:)`                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| +300.0% |    +9 |   2.5% → 8.6% |             3 → 12 | `BumpPtrAllocator.startNewSlab()`                                           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`        |
|     new |    +5 |   0.0% → 3.6% |              0 → 5 | `RawSwitchCaseLabelSyntax.init(_:caseKeyword:_:caseItems:_:colon:_:arena:)` | `/tmp/*/profile`                                                                    |

##### `swift_task_enqueueGlobalImpl` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|   Change | Delta |      % | Wall clock samples | Caller                                                                   | Location                                    |
| -------: | ----: | -----: | -----------------: | ------------------------------------------------------------------------ | ------------------------------------------- |
| +1050.0% |   +21 | 100.0% |             2 → 23 | `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::AsyncTask::completeFuture(swift::AsyncContext*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                                                              | Location                                    |
| ------: | ----: | -----: | -----------------: | ------------------------------------------------------------------- | ------------------------------------------- |
| +250.0% |   +15 | 100.0% |             6 → 21 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_allocObject` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                   | Location                                                                               |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| +225.0% |    +9 | 11.1% → 26.0% |             4 → 13 | `specialized _ContiguousArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                                       |
|  +21.1% |    +4 | 52.8% → 46.0% |            19 → 23 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)`           | `/tmp/*/profile`                                                                       |
| +300.0% |    +3 |   2.8% → 8.0% |              1 → 4 | `Parser.Lookahead.skip(initialState:)`                                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lookahead.swift`                  |
| removed |    -2 |   5.6% → 0.0% |              2 → 0 | `SyntaxVisitor.visitChildren(_:)`                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`    |
| removed |    -1 |   2.8% → 0.0% |              1 → 0 | `SyntaxAnyVisitor.init(viewMode:)`                                                                       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxAnyVisitor.swift` |

##### `Hasher._finalize()` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                           | Location         |
| -----: | ----: | ------------: | -----------------: | ------------------------------------------------ | ---------------- |
| +19.6% |   +11 | 91.8% → 93.1% |            56 → 67 | `specialized __RawDictionaryStorage.find<A>(_:)` | `/tmp/*/profile` |

##### `static _DictionaryStorage.resize(original:capacity:move:)` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                                                                       | Location         |
| ------: | ----: | -----: | -----------------: | ---------------------------------------------------------------------------- | ---------------- |
| +137.5% |   +11 | 100.0% |             8 → 19 | `specialized _NativeDictionary._copyOrMoveAndResize(capacity:moveElements:)` | `/tmp/*/profile` |

##### `swift_isUniquelyReferenced_nonNull_native` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                     | Location                                                                               |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------- | -------------------------------------------------------------------------------------- |
|     new |    +9 |  0.0% → 39.1% |              0 → 9 | `Parser.parsePresentArgumentLabelList()`                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`                      |
|     new |    +4 |  0.0% → 17.4% |              0 → 4 | `Parser.registerNodeForIncrementalParse(node:startToken:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/IncrementalParseTransition.swift` |
|  +42.9% |    +3 | 53.8% → 43.5% |             7 → 10 | `KindCounter.visitAny(_:)`                                 | `./Sources/profile/main.swift`                                                         |
| removed |    -3 |  23.1% → 0.0% |              3 → 0 | `specialized Array.append<A>(contentsOf:)`                 | `/tmp/*/profile`                                                                       |
| removed |    -1 |   7.7% → 0.0% |              1 → 0 | `Parser.parseSequenceExpression(flavor:pattern:)`          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`                |

##### `swift_task_create_commonImpl(unsigned long, swift::TaskOptionRecord*, swift::TargetMetadata<swift::InProcess> const*, void (swift::AsyncContext* swift_async_context) swiftasynccall*, void*, unsigned long)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller           | Location                       |
| ------: | ----: | -----: | -----------------: | ---------------- | ------------------------------ |
| +700.0% |    +7 | 100.0% |              1 → 8 | `closure #2 in ` | `./Sources/profile/main.swift` |

##### `swift_slowAlloc` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                            | Location                                                                     |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------- | ---------------------------------------------------------------------------- |
|  +44.4% |    +4 | 90.0% → 92.9% |             9 → 13 | `BumpPtrAllocator.startNewSlab()`                 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |
| removed |    -1 |  10.0% → 0.0% |              1 → 0 | `BumpPtrAllocator.allocate(byteCount:alignment:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |
|     new |    +1 |   0.0% → 7.1% |              0 → 1 | `SyntaxDataArena.createLayoutDataImpl(_:)`        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`           |

##### `mach_msg2_internal` (`/usr/lib/system/libsystem_kernel.dylib`)

| Change | Delta |      % | Wall clock samples | Caller               | Location                                 |
| -----: | ----: | -----: | -----------------: | -------------------- | ---------------------------------------- |
| +12.2% |  +108 | 100.0% |          887 → 995 | `mach_msg_overwrite` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_msg_overwrite` (`/usr/lib/system/libsystem_kernel.dylib`)

| Change | Delta |      % | Wall clock samples | Caller     | Location                                 |
| -----: | ----: | -----: | -----------------: | ---------- | ---------------------------------------- |
| +12.2% |  +108 | 100.0% |          887 → 995 | `mach_msg` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_msg` (`/usr/lib/system/libsystem_kernel.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                                 | Location                                                                        |
| -----: | ----: | ------------: | -----------------: | -------------------------------------- | ------------------------------------------------------------------------------- |
|  +8.0% |   +67 | 94.7% → 91.2% |          840 → 907 | `__CFRunLoopServiceMachPort`           | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| +87.2% |   +41 |   5.3% → 8.8% |            47 → 88 | `_dispatch_send_wakeup_runloop_thread` | `/usr/lib/system/libdispatch.dylib`                                             |

##### `__CFRunLoopServiceMachPort` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

| Change | Delta |      % | Wall clock samples | Caller           | Location                                                                        |
| -----: | ----: | -----: | -----------------: | ---------------- | ------------------------------------------------------------------------------- |
|  +8.0% |   +67 | 100.0% |          840 → 907 | `__CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `__CFRunLoopRun` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

| Change | Delta |      % | Wall clock samples | Caller                             | Location                                                                        |
| -----: | ----: | -----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------------- |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `_CFRunLoopRunSpecificWithOptions` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `_CFRunLoopRunSpecificWithOptions` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

| Change | Delta |      % | Wall clock samples | Caller         | Location                                                                        |
| -----: | ----: | -----: | -----------------: | -------------- | ------------------------------------------------------------------------------- |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `CFRunLoopRun` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

| Change | Delta |      % | Wall clock samples | Caller                 | Location                                    |
| -----: | ----: | -----: | -----------------: | ---------------------- | ------------------------------------------- |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `CFMainExecutor.run()` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `_dispatch_root_queue_drain` (`/usr/lib/system/libdispatch.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                     | Location                            |
| ------: | ----: | -----: | -----------------: | -------------------------- | ----------------------------------- |
| +118.5% |   +64 | 100.0% |           54 → 118 | `_dispatch_worker_thread2` | `/usr/lib/system/libdispatch.dylib` |

##### `_dispatch_worker_thread2` (`/usr/lib/system/libdispatch.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller              | Location                                  |
| ------: | ----: | -----: | -----------------: | ------------------- | ----------------------------------------- |
| +103.4% |   +61 | 100.0% |           59 → 120 | `_pthread_wqthread` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `_dispatch_send_wakeup_runloop_thread` (`/usr/lib/system/libdispatch.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                         | Location                            |
| -----: | ----: | -----: | -----------------: | ------------------------------ | ----------------------------------- |
| +87.2% |   +41 | 100.0% |            47 → 88 | `_dispatch_runloop_queue_poke` | `/usr/lib/system/libdispatch.dylib` |

##### `_dispatch_runloop_queue_poke` (`/usr/lib/system/libdispatch.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                          | Location                                    |
| -----: | ----: | -----: | -----------------: | ------------------------------- | ------------------------------------------- |
| +87.2% |   +41 | 100.0% |            47 → 88 | `_swift_task_enqueueOnExecutor` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `_platform_memmove` (`/usr/lib/system/libsystem_platform.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                                                   | Location                                                                       |
| ------: | ----: | -----------: | -----------------: | -------------------------------------------------------- | ------------------------------------------------------------------------------ |
|     new |   +20 | 0.0% → 19.6% |             0 → 20 | `Parser.parseSequenceExpressionElement(flavor:pattern:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`        |
| +260.0% |   +13 | 7.4% → 17.6% |             5 → 18 | `Parser.parseIdentifierExpression(flavor:)`              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`        |
|     new |   +10 |  0.0% → 9.8% |             0 → 10 | `ParsingRawSyntaxArena.internSourceBuffer(_:)`           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxArena.swift` |
| removed |    -8 | 11.8% → 0.0% |              8 → 0 | `Parser.parseTypeAttributeList(misplacedSpecifiers:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Types.swift`              |
| +150.0% |    +6 |  5.9% → 9.8% |             4 → 10 | `Parser.parseMisplacedSpecifiers()`                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parameters.swift`         |

##### `_pthread_workqueue_add_cooperativethreads` (`/usr/lib/system/libsystem_pthread.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                           | Location                            |
| ------: | ----: | -----: | -----------------: | -------------------------------- | ----------------------------------- |
| +725.0% |   +29 | 100.0% |             4 → 33 | `_dispatch_root_queue_poke_slow` | `/usr/lib/system/libdispatch.dylib` |

##### `_dispatch_root_queue_poke_slow` (`/usr/lib/system/libdispatch.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                         | Location                                    |
| ------: | ----: | ------------: | -----------------: | ------------------------------ | ------------------------------------------- |
| +900.0% |   +18 | 50.0% → 60.6% |             2 → 20 | `swift_task_enqueueGlobalImpl` | `/usr/lib/swift/libswift_Concurrency.dylib` |
| +550.0% |   +11 | 50.0% → 39.4% |             2 → 13 | `_dispatch_root_queue_drain`   | `/usr/lib/system/libdispatch.dylib`         |

##### `os_unfair_lock_unlock` (`/usr/lib/system/libsystem_platform.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                       | Location                                                           |
| -----: | ----: | ------------: | -----------------: | ---------------------------- | ------------------------------------------------------------------ |
|    new |   +26 | 0.0% → 100.0% |             0 → 26 | `Syntax.layoutBuffer.getter` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift` |

##### `os_unfair_lock_lock` (`/usr/lib/system/libsystem_platform.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                       | Location                                                           |
| -----: | ----: | ------------: | -----------------: | ---------------------------- | ------------------------------------------------------------------ |
|    new |   +21 | 0.0% → 100.0% |             0 → 21 | `Syntax.layoutBuffer.getter` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift` |

##### `_platform_memcmp` (`/usr/lib/system/libsystem_platform.dylib`)

|  Change | Delta |      % | Wall clock samples | Caller                     | Location                                                               |
| ------: | ----: | -----: | -----------------: | -------------------------- | ---------------------------------------------------------------------- |
| +400.0% |   +12 | 100.0% |             3 → 15 | `SyntaxText.hasPrefix(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxText.swift` |

##### `Parser.parseSourceFile()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|  Change |  Delta |             % | Wall clock samples | Caller                         | Location                                                                    |
| ------: | -----: | ------------: | -----------------: | ------------------------------ | --------------------------------------------------------------------------- |
| removed | -1,789 | 100.0% → 0.0% |          1,789 → 0 | `static Parser.parse(source:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift` |

##### `Parser.parseDeclaration(inMemberDeclList:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|  Change |  Delta |             % | Wall clock samples | Caller                                                     | Location                                                                 |
| ------: | -----: | ------------: | -----------------: | ---------------------------------------------------------- | ------------------------------------------------------------------------ |
| removed | -1,734 | 100.0% → 0.0% |          1,734 → 0 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`     |
| removed | -1,485 |  85.6% → 0.0% |          1,485 → 0 | `Parser.parseMemberBlockItem()`                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| removed |    -54 |   3.1% → 0.0% |             54 → 0 | `closure #2 in Parser.parseDeclaration(inMemberDeclList:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|  Change |  Delta |             % | Wall clock samples | Caller                            | Location                                                                            |
| ------: | -----: | ------------: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| removed | -1,210 | 100.0% → 0.0% |          1,210 → 0 | `SyntaxVisitor.walk<A>(_:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| removed | -1,208 |  99.8% → 0.0% |          1,208 → 0 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| removed |     -3 |   0.2% → 0.0% |              3 → 0 | `SyntaxVisitor.visit(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|  Change |  Delta |             % | Wall clock samples | Caller                            | Location                                                                            |
| ------: | -----: | ------------: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| removed | -1,208 | 100.0% → 0.0% |          1,208 → 0 | `SyntaxVisitor.visit(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| removed |     -3 |   0.2% → 0.0% |              3 → 0 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `Parser.parseBindingDeclaration(_:_:inMemberDeclList:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|  Change | Delta |             % | Wall clock samples | Caller                                       | Location                                                                 |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------- | ------------------------------------------------------------------------ |
| removed |  -608 | 100.0% → 0.0% |            608 → 0 | `Parser.parseDeclaration(inMemberDeclList:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `SyntaxVisitor.walk<A>(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |      % | Wall clock samples | Caller            | Location                       |
| -----: | ----: | -----: | -----------------: | ----------------- | ------------------------------ |
| -14.9% |  -180 | 100.0% |      1,210 → 1,030 | `countNodes(in:)` | `./Sources/profile/main.swift` |

##### `SyntaxVisitor.visitChildren(_:)` (`/tmp/*/profile`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| removed |  -149 | 100.0% → 0.0% |            149 → 0 | `SyntaxVisitor.visit(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `swift_release` (`/usr/lib/swift/libswiftCore.dylib`)

|   Change | Delta |             % | Wall clock samples | Caller                                 | Location                                                                            |
| -------: | ----: | ------------: | -----------------: | -------------------------------------- | ----------------------------------------------------------------------------------- |
|  removed |   -54 |  40.9% → 0.0% |             54 → 0 | `SyntaxVisitor.visitChildren(_:)`      | `/tmp/*/profile`                                                                    |
|  removed |   -29 |  22.0% → 0.0% |             29 → 0 | `SyntaxVisitor.visitChildren(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| +1700.0% |   +17 |  0.8% → 28.6% |             1 → 18 | `outlined destroy of Parser.Lookahead` | `/tmp/*/profile`                                                                    |
|   +34.6% |    +9 | 19.7% → 55.6% |            26 → 35 | `SyntaxProtocol.kind.getter`           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxProtocol.swift`          |
|  removed |    -8 |   6.1% → 0.0% |              8 → 0 | `SyntaxVisitor.visitChildren(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`          |

##### `closure #2 in Parser.parseDeclaration(inMemberDeclList:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                       | Location                                                               |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| removed |   -54 | 100.0% → 0.0% |             54 → 0 | `specialized Parser.parseIfConfigClauseElements<A>(_:addSemicolonIfNeeded:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Directives.swift` |

##### `swift_retain` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                            | Location                                                                            |
| ------: | ----: | -----------: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -52 | 50.0% → 0.0% |             52 → 0 | `SyntaxVisitor.visitChildren(_:)` | `/tmp/*/profile`                                                                    |
|     new |   +35 | 0.0% → 60.3% |             0 → 35 | `0xfea5c`                         | `/tmp/*/profile`                                                                    |
| removed |   -20 | 19.2% → 0.0% |             20 → 0 | `0xf6704`                         | `/tmp/*/profile`                                                                    |
| removed |   -13 | 12.5% → 0.0% |             13 → 0 | `SyntaxVisitor.visit(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|     new |    +7 | 0.0% → 12.1% |              0 → 7 | `Parser.parseStringLiteral()`     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/StringLiterals.swift`          |

##### `specialized Parser.parseAttribute(argumentMode:parseArguments:)` (`/tmp/*/profile`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                                               |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ---------------------------------------------------------------------- |
| removed |   -46 | 100.0% → 0.0% |             46 → 0 | `Parser.parseAttribute()` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Attributes.swift` |

##### `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`)

|  Change | Delta |            % | Wall clock samples | Caller                                                                                | Location                                                                                        |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| removed |    -9 |  7.1% → 0.0% |              9 → 0 | `RawThenStmtSyntax.init<A>(_:thenKeyword:_:expression:_:arena:)`                      | `/tmp/*/profile`                                                                                |
|  -52.9% |    -9 | 13.5% → 9.3% |             17 → 8 | `RawLabeledExprSyntax.init<A>(_:label:_:colon:_:expression:_:trailingComma:_:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift`   |
|  -72.7% |    -8 |  8.7% → 3.5% |             11 → 3 | `RawCodeBlockItemListSyntax.init(elements:arena:)`                                    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesC.swift`       |
| removed |    -7 |  5.6% → 0.0% |              7 → 0 | `RawTypeSpecifierListSyntax.init(elements:arena:)`                                    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesTUVWXYZ.swift` |
| +350.0% |    +7 | 1.6% → 10.5% |              2 → 9 | `RawDeclModifierListSyntax.init(elements:arena:)`                                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesD.swift`       |

##### `Parser.parseTypedPattern(allowRecoveryFromMissingColon:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Patterns.swift`)

|  Change | Delta |             % | Wall clock samples | Caller                                                  | Location                                                                 |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------- | ------------------------------------------------------------------------ |
| removed |   -83 | 100.0% → 0.0% |             83 → 0 | `Parser.parseBindingDeclaration(_:_:inMemberDeclList:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|     new |   +48 | 0.0% → 100.0% |             0 → 48 | `Parser.parseBindingDeclaration(_:_:in:)`               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -35 | 100.0% → 0.0% |             35 → 0 | `SyntaxVisitor.visit(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxArena.allocateRawSyntaxBuffer(count:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift`)

|  Change | Delta |            % | Wall clock samples | Caller                                                                                                                   | Location                                                                                      |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| removed |   -21 | 63.6% → 0.0% |             21 → 0 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`                     |
| removed |    -5 | 15.2% → 0.0% |              5 → 0 | `RawMemberAccessExprSyntax.init(_:base:_:period:_:declName:_:arena:)`                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |
| removed |    -4 | 12.1% → 0.0% |              4 → 0 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                                              |
| removed |    -2 |  6.1% → 0.0% |              2 → 0 | `RawIdentifierTypeSyntax.init(_:name:_:genericArgumentClause:_:arena:)`                                                  | `/tmp/*/profile`                                                                              |
| removed |    -1 |  3.0% → 0.0% |              1 → 0 | `RawPatternBindingListSyntax.init(elements:arena:)`                                                                      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesOP.swift`    |

##### `DYLD-STUB$$swift_release` (`/tmp/*/profile`)

|  Change | Delta |            % | Wall clock samples | Caller                                 | Location                                                                            |
| ------: | ----: | -----------: | -----------------: | -------------------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -15 | 46.9% → 0.0% |             15 → 0 | `SyntaxVisitor.visitChildren(_:)`      | `/tmp/*/profile`                                                                    |
| removed |    -8 | 25.0% → 0.0% |              8 → 0 | `SyntaxVisitor.visitChildren(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| removed |    -6 | 18.8% → 0.0% |              6 → 0 | `SyntaxVisitor.visitChildren(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`          |
| removed |    -2 |  6.3% → 0.0% |              2 → 0 | `SyntaxProtocol.kind.getter`           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxProtocol.swift`          |
| removed |    -1 |  3.1% → 0.0% |              1 → 0 | `outlined destroy of Parser.Lookahead` | `/tmp/*/profile`                                                                    |

##### `swift_isUniquelyReferenced_native` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                            | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -29 | 100.0% → 0.0% |             29 → 0 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `Parser.parseGuardStatement(guardHandle:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`)

| Change | Delta |      % | Wall clock samples | Caller                    | Location                                                               |
| -----: | ----: | -----: | -----------------: | ------------------------- | ---------------------------------------------------------------------- |
| -37.9% |   -25 | 100.0% |            66 → 41 | `Parser.parseStatement()` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift` |

##### `0xf6704` (`/tmp/*/profile`)

|  Change | Delta |             % | Wall clock samples | Caller                       | Location                                                                   |
| ------: | ----: | ------------: | -----------------: | ---------------------------- | -------------------------------------------------------------------------- |
| removed |   -25 | 100.0% → 0.0% |             25 → 0 | `SyntaxProtocol.kind.getter` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxProtocol.swift` |

##### `swift_release_n` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -24 | 100.0% → 0.0% |             24 → 0 | `SyntaxVisitor.visit(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift`)

|  Change | Delta |            % | Wall clock samples | Caller                                                     | Location                                                                 |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------------- | ------------------------------------------------------------------------ |
| removed |    -5 |  8.2% → 0.0% |              5 → 0 | `Parser.parseReturnStatement(returnHandle:)`               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`   |
|  -83.3% |    -5 |  9.8% → 2.6% |              6 → 1 | `specialized Parser.consumeMemberPeriod<A>(previousNode:)` | `/tmp/*/profile`                                                         |
| +400.0% |    +4 | 1.6% → 13.2% |              1 → 5 | `Parser.parseEnumCaseDeclaration(_:_:)`                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| removed |    -4 |  6.6% → 0.0% |              4 → 0 | `closure #12 in Parser.parseAttribute()`                   | `/tmp/*/profile`                                                         |
| +100.0% |    +3 | 4.9% → 15.8% |              3 → 6 | `Parser.expect(_:)`                                        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`       |

##### `DYLD-STUB$$swift_retain` (`/tmp/*/profile`)

|  Change | Delta |             % | Wall clock samples | Caller                                        | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -14 |  60.9% → 0.0% |             14 → 0 | `SyntaxVisitor.visitChildren(_:)`             | `/tmp/*/profile`                                                                    |
| removed |    -5 |  21.7% → 0.0% |              5 → 0 | `0xf6704`                                     | `/tmp/*/profile`                                                                    |
| removed |    -4 |  17.4% → 0.0% |              4 → 0 | `SyntaxVisitor.visit(_:)`                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|     new |    +2 | 0.0% → 100.0% |              0 → 2 | `initializeWithCopy for Lexer.LexemeSequence` | `/tmp/*/profile`                                                                    |

##### `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -19 | 100.0% → 0.0% |             19 → 0 | `SyntaxVisitor.visit(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxArena.deinit` (`/tmp/*/profile`)

|  Change | Delta |             % | Wall clock samples | Caller                                     | Location                                                                |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------ | ----------------------------------------------------------------------- |
| removed |   -18 | 100.0% → 0.0% |             18 → 0 | `ParsingSyntaxArena.__deallocating_deinit` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift` |

##### `swift_retain_n` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                                                            |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| removed |   -24 | 100.0% → 0.0% |             24 → 0 | `SyntaxVisitor.visit(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `<deduplicated_symbol> at 0x6b7f0` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Caller              | Location                            |
| -----: | ----: | ------------: | -----------------: | ------------------- | ----------------------------------- |
| -31.0% |   -13 | 54.5% → 40.3% |            42 → 29 | `swift_beginAccess` | `/usr/lib/swift/libswiftCore.dylib` |
| +22.9% |    +8 | 45.5% → 59.7% |            35 → 43 | `swift_endAccess`   | `/usr/lib/swift/libswiftCore.dylib` |

##### `_ContiguousArrayStorage.__deallocating_deinit` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                   | Location                            |
| -----: | ----: | -----: | -----------------: | ------------------------ | ----------------------------------- |
| -44.4% |    -4 | 100.0% |              9 → 5 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `Hasher._combine(_:)` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |              % | Wall clock samples | Caller                                                                       | Location         |
| -----: | ----: | -------------: | -----------------: | ---------------------------------------------------------------------------- | ---------------- |
| -24.1% |    -7 | 100.0% → 88.0% |            29 → 22 | `specialized __RawDictionaryStorage.find<A>(_:)`                             | `/tmp/*/profile` |
|    new |    +3 |   0.0% → 12.0% |              0 → 3 | `specialized _NativeDictionary._copyOrMoveAndResize(capacity:moveElements:)` | `/tmp/*/profile` |

##### `swift::removeStatusRecord(swift::AsyncTask*, swift::TaskStatusRecord*, swift::ActiveTaskStatus&, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus, swift::ActiveTaskStatus&)>)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                              | Location                                    |
| ------: | ----: | ------------: | -----------------: | ----------------------------------- | ------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |              3 → 0 | `swift::AsyncTask::flagAsRunning()` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |            % | Wall clock samples | Caller                                                                                         | Location         |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------------------------------------------------- | ---------------- |
|     new |   +28 | 0.0% → 40.6% |             0 → 28 | `SyntaxDataArena.__deallocating_deinit`                                                        | `/tmp/*/profile` |
|     new |   +19 | 0.0% → 27.5% |             0 → 19 | `RawSyntaxArena.deinit`                                                                        | `/tmp/*/profile` |
| removed |   -18 | 25.4% → 0.0% |             18 → 0 | `SyntaxArena.deinit`                                                                           | `/tmp/*/profile` |
| removed |   -18 | 25.4% → 0.0% |             18 → 0 | `Syntax.Info.__deallocating_deinit`                                                            | `/tmp/*/profile` |
| +225.0% |    +9 | 5.6% → 18.8% |             4 → 13 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile` |

##### `swift_taskGroup_wait_next_throwingImpl(swift::OpaqueValue*, swift::AsyncContext*, swift::TaskGroup*, void (swift::AsyncContext* swift_async_context, void* swift_context) swiftasynccall*, swift::AsyncContext*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller           | Location                       |
| ------: | ----: | ------------: | -----------------: | ---------------- | ------------------------------ |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `closure #2 in ` | `./Sources/profile/main.swift` |

##### `swift::concurrency::trace::task_status_changed(swift::AsyncTask*, unsigned char, bool, bool, bool, bool, bool, bool)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |              % | Wall clock samples | Caller                                                                                                                                                                                                                                       | Location                                    |
| ------: | ----: | -------------: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
|  -50.0% |    -1 | 66.7% → 100.0% |              2 → 1 | `withStatusRecordLock(swift::AsyncTask*, swift::ActiveTaskStatus, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus)>, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus, swift::ActiveTaskStatus&)>)` | `/usr/lib/swift/libswift_Concurrency.dylib` |
| removed |    -1 |   33.3% → 0.0% |              1 → 0 | `swift::removeStatusRecord(swift::AsyncTask*, swift::TaskStatusRecord*, swift::ActiveTaskStatus&, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus, swift::ActiveTaskStatus&)>)`                                         | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::AsyncTask::flagAsRunning()` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                                                                                                     | Location                                    |
| -----: | ----: | -----: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| -66.7% |    -2 | 100.0% |              3 → 1 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `destroy for ClosedRange<>.Index` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller               | Location                            |
| ------: | ----: | ------------: | -----------------: | -------------------- | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `swift_arrayDestroy` | `/usr/lib/swift/libswiftCore.dylib` |

##### `type metadata accessor for TaskPriority` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller           | Location                       |
| ------: | ----: | ------------: | -----------------: | ---------------- | ------------------------------ |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `closure #2 in ` | `./Sources/profile/main.swift` |

##### `swift::StackAllocator<984ul, &swift::TaskAllocatorSlabMetadata, swift::TaskAllocatorConfiguration>::~StackAllocator()` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                           | Location                                    |
| ------: | ----: | ------------: | -----------------: | -------------------------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `swift::AsyncTask::~AsyncTask()` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::AsyncTask::~AsyncTask()` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                            | Location                                    |
| ------: | ----: | ------------: | -----------------: | --------------------------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `destroyTask(swift::HeapObject*)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `destroyTask(swift::HeapObject*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                   | Location                            |
| ------: | ----: | ------------: | -----------------: | ------------------------ | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `_swift_release_dealloc` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |           % | Wall clock samples | Caller                                                                            | Location                                                             |
| ------: | ----: | ----------: | -----------------: | --------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| removed |    -1 | 1.5% → 0.0% |              1 → 0 | `specialized Parser.Lookahead.canRecoverTo<A>(anyIn:overrideRecoveryPrecedence:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Recovery.swift` |

##### `swift_endAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                                                                                                                   | Location                                                                                      |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
|  -70.0% |   -14 |  26.3% → 8.0% |             20 → 6 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`                     |
| +125.0% |   +10 | 10.5% → 24.0% |             8 → 18 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                                              |
|     new |    +8 |  0.0% → 10.7% |              0 → 8 | `RawAssignmentExprSyntax.init(_:equal:_:arena:)`                                                                         | `/tmp/*/profile`                                                                              |
| removed |    -4 |   5.3% → 0.0% |              4 → 0 | `RawSimpleStringLiteralExprSyntax.init(_:openingQuote:_:segments:_:closingQuote:_:arena:)`                               | `/tmp/*/profile`                                                                              |
| removed |    -4 |   5.3% → 0.0% |              4 → 0 | `RawMemberAccessExprSyntax.init(_:base:_:period:_:declName:_:arena:)`                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |

##### `mach_port_extract_member` (`/usr/lib/system/libsystem_kernel.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller           | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | ---------------- | ------------------------------------------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |              3 → 0 | `__CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `tiny_free_no_lock` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |      % | Wall clock samples | Caller      | Location                                 |
| -----: | ----: | -----: | -----------------: | ----------- | ---------------------------------------- |
| -75.0% |    -3 | 100.0% |              4 → 1 | `free_tiny` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `free_tiny` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |      % | Wall clock samples | Caller                   | Location                            |
| -----: | ----: | -----: | -----------------: | ------------------------ | ----------------------------------- |
| -75.0% |    -3 | 100.0% |              4 → 1 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `_nanov2_free` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |              % | Wall clock samples | Caller                                                                                                                                                                               | Location                            |
| ------: | ----: | -------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
|  -14.3% |    -2 | 93.3% → 100.0% |            14 → 12 | `_swift_release_dealloc`                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib` |
| removed |    -1 |    6.7% → 0.0% |              1 → 0 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `nanov2_malloc_type_zero_on_alloc` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |              % | Wall clock samples | Caller                                                                          | Location                            |
| -----: | ----: | -------------: | -----------------: | ------------------------------------------------------------------------------- | ----------------------------------- |
| -33.3% |    -7 | 100.0% → 77.8% |            21 → 14 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib` |
|    new |    +4 |   0.0% → 22.2% |              0 → 4 | `swift_allocObject`                                                             | `/usr/lib/swift/libswiftCore.dylib` |

##### `_szone_free` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |             % | Wall clock samples | Caller                   | Location                            |
| -----: | ----: | ------------: | -----------------: | ------------------------ | ----------------------------------- |
| -75.0% |    -3 | 80.0% → 50.0% |              4 → 1 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `_kernelrpc_mach_port_extract_member_trap` (`/usr/lib/system/libsystem_kernel.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                     | Location                                 |
| ------: | ----: | ------------: | -----------------: | -------------------------- | ---------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `mach_port_extract_member` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `__CF_IS_OBJC` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |            % | Wall clock samples | Caller               | Location                                                                        |
| ------: | ----: | -----------: | -----------------: | -------------------- | ------------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `CFSetContainsValue` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `CFArrayGetCount`    | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `CFSetContainsValue` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |             % | Wall clock samples | Caller                   | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | ------------------------ | ------------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `__CFRunLoopModeIsEmpty` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `__CFRunLoopModeIsEmpty` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |             % | Wall clock samples | Caller           | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | ---------------- | ------------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `__CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `nanov2_malloc_type` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                       | Location                                 |
| ------: | ----: | ------------: | -----------------: | ---------------------------- | ---------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `malloc_type_posix_memalign` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `os_signpost_enabled` (`/usr/lib/system/libsystem_trace.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                             | Location                                |
| ------: | ----: | ------------: | -----------------: | ---------------------------------- | --------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `os_signpost_id_make_with_pointer` | `/usr/lib/system/libsystem_trace.dylib` |

##### `medium_malloc_should_clear` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                      | Location                                 |
| ------: | ----: | ------------: | -----------------: | --------------------------- | ---------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `szone_malloc_should_clear` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `___CFBasicHashFindBucket_Linear` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |             % | Wall clock samples | Caller                     | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | -------------------------- | ------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `CFBasicHashGetCountOfKey` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `CFBasicHashGetCountOfKey` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |             % | Wall clock samples | Caller               | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | -------------------- | ------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `CFSetContainsValue` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `_kernelrpc_mach_port_insert_member_trap` (`/usr/lib/system/libsystem_kernel.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller                    | Location                                 |
| ------: | ----: | ------------: | -----------------: | ------------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `mach_port_insert_member` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_port_insert_member` (`/usr/lib/system/libsystem_kernel.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller           | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | ---------------- | ------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `__CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `CFArrayGetCount` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |             % | Wall clock samples | Caller                   | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | ------------------------ | ------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `__CFRunLoopDoObservers` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `__CFRunLoopDoObservers` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |             % | Wall clock samples | Caller           | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | ---------------- | ------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `__CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `tiny_free_list_add_ptr` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |             % | Wall clock samples | Caller              | Location                                 |
| ------: | ----: | ------------: | -----------------: | ------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `tiny_free_no_lock` | `/usr/lib/system/libsystem_malloc.dylib` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`)

| Change |  Delta |            % | Wall clock samples | Callee                                                                         | Location                                                             |
| -----: | -----: | -----------: | -----------------: | ------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
|    new | +2,234 | 0.0% → 99.8% |          0 → 2,234 | `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` | `/tmp/*/profile`                                                     |
|    new |     +3 |  0.0% → 0.1% |              0 → 3 | `specialized Parser.parseRemainder<A>(into:)`                                  | `/tmp/*/profile`                                                     |
|    new |     +1 | 0.0% → <0.1% |              0 → 1 | `Parser.expectEndOfFile()`                                                     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift` |

##### `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

| Change |  Delta |            % | Wall clock samples | Callee                                                                          | Location                                                                 |
| -----: | -----: | -----------: | -----------------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
|    new | +1,469 | 0.0% → 67.2% |          0 → 1,469 | `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` | `/tmp/*/profile`                                                         |
|    new |   +860 | 0.0% → 39.3% |            0 → 860 | `Parser.parseFuncDeclaration(_:_:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|    new |   +699 | 0.0% → 32.0% |            0 → 699 | `Parser.parseBindingDeclaration(_:_:in:)`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|    new |   +534 | 0.0% → 24.4% |            0 → 534 | `Parser.parseExtensionDeclaration(_:_:)`                                        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|    new |   +476 | 0.0% → 21.8% |            0 → 476 | `Parser.parseInitializerDeclaration(_:_:)`                                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`)

|  Change |  Delta |             % | Wall clock samples | Callee                     | Location                                 |
| ------: | -----: | ------------: | -----------------: | -------------------------- | ---------------------------------------- |
|  +39.4% | +1,067 | 97.9% → 96.9% |      2,707 → 3,774 | `__workq_kernreturn`       | `/usr/lib/system/libsystem_kernel.dylib` |
| +103.4% |    +61 |   2.1% → 3.1% |           59 → 120 | `_dispatch_worker_thread2` | `/usr/lib/system/libdispatch.dylib`      |

##### `start_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`)

| Change |  Delta |             % | Wall clock samples | Callee              | Location                                  |
| -----: | -----: | ------------: | -----------------: | ------------------- | ----------------------------------------- |
| +40.8% | +1,128 | 94.6% → 96.5% |      2,766 → 3,894 | `_pthread_wqthread` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change |  Delta |            % | Wall clock samples | Callee                                               | Location                                                                               |
| -----: | -----: | -----------: | -----------------: | ---------------------------------------------------- | -------------------------------------------------------------------------------------- |
|    new | +1,027 | 0.0% → 99.8% |          0 → 1,027 | `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`    |
|    new |     +1 |  0.0% → 0.1% |              0 → 1 | `SyntaxAnyVisitor.visit(_:)`                         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxAnyVisitor.swift` |
|    new |     +1 |  0.0% → 0.1% |              0 → 1 | `KindCounter.visitAny(_:)`                           | `./Sources/profile/main.swift`                                                         |

##### `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Callee                                            | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | ------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +425 | 0.0% → 41.4% |            0 → 425 | `SyntaxVisitor.visitStructDeclSyntaxImpl(_:)`     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +307 | 0.0% → 29.9% |            0 → 307 | `SyntaxVisitor.visitExpressionStmtSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +304 | 0.0% → 29.6% |            0 → 304 | `SyntaxVisitor.visitExtensionDeclSyntaxImpl(_:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +172 | 0.0% → 16.7% |            0 → 172 | `SyntaxVisitor.visitReturnStmtSyntaxImpl(_:)`     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +158 | 0.0% → 15.4% |            0 → 158 | `SyntaxVisitor.visitSequenceExprSyntaxImpl(_:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change |  Delta |             % | Wall clock samples | Callee                                           | Location                                                                            |
| -----: | -----: | ------------: | -----------------: | ------------------------------------------------ | ----------------------------------------------------------------------------------- |
|    new | +1,027 | 0.0% → 100.0% |          0 → 1,027 | `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |     +5 |   0.0% → 0.5% |              0 → 5 | `KindCounter.visitAny(_:)`                       | `./Sources/profile/main.swift`                                                      |
|    new |     +5 |   0.0% → 0.5% |              0 → 5 | `Syntax.layoutBuffer.getter`                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                  |
|    new |     +4 |   0.0% → 0.4% |              0 → 4 | `SyntaxVisitor.dispatchVisit(_:)`                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |     +1 |   0.0% → 0.1% |              0 → 1 | `SyntaxDataArena.createLayoutDataImpl(_:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                  |

##### `SyntaxVisitor.visitMemberBlockSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Callee                                                 | Location                                                                               |
| -----: | ----: | -----------: | -----------------: | ------------------------------------------------------ | -------------------------------------------------------------------------------------- |
|    new |  +910 | 0.0% → 99.9% |            0 → 910 | `SyntaxVisitor.visitMemberBlockItemListSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`    |
|    new |    +1 |  0.0% → 0.1% |              0 → 1 | `SyntaxAnyVisitor.visitAnyPost(_:)`                    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxAnyVisitor.swift` |

##### `SyntaxVisitor.visitMemberBlockItemListSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Callee                                             | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | -------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +896 | 0.0% → 98.5% |            0 → 896 | `SyntaxVisitor.visitMemberBlockItemSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +8 |  0.0% → 0.9% |              0 → 8 | `Syntax.layoutBuffer.getter`                       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                  |
|    new |    +5 |  0.0% → 0.5% |              0 → 5 | `KindCounter.visitAny(_:)`                         | `./Sources/profile/main.swift`                                                      |

##### `SyntaxVisitor.visitMemberBlockItemSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Callee                                             | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | -------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +338 | 0.0% → 37.7% |            0 → 338 | `SyntaxVisitor.visitFunctionDeclSyntaxImpl(_:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +320 | 0.0% → 35.7% |            0 → 320 | `SyntaxVisitor.visitVariableDeclSyntaxImpl(_:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +211 | 0.0% → 23.5% |            0 → 211 | `SyntaxVisitor.visitInitializerDeclSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +48 |  0.0% → 5.4% |             0 → 48 | `SyntaxVisitor.visitEnumDeclSyntaxImpl(_:)`        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +28 |  0.0% → 3.1% |             0 → 28 | `SyntaxVisitor.visitIfConfigDeclSyntaxImpl(_:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `Parser.parseBindingDeclaration(_:_:in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

| Change | Delta |            % | Wall clock samples | Callee                                                                                                               | Location                                                                                   |
| -----: | ----: | -----------: | -----------------: | -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
|    new |  +499 | 0.0% → 71.4% |            0 → 499 | `Parser.parseAccessorBlock()`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
|    new |  +128 | 0.0% → 18.3% |            0 → 128 | `Parser.parseExpression(flavor:pattern:)`                                                                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`                    |
|    new |   +48 |  0.0% → 6.9% |             0 → 48 | `Parser.parseTypedPattern(allowRecoveryFromMissingColon:)`                                                           | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Patterns.swift`                       |
|    new |    +7 |  0.0% → 1.0% |              0 → 7 | `RawPatternBindingSyntax.init<A>(_:pattern:_:typeAnnotation:_:initializer:_:accessorBlock:_:trailingComma:_:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesOP.swift` |
|    new |    +5 |  0.0% → 0.7% |              0 → 5 | `Lexer.LexemeSequence.advance()`                                                                                     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`           |

##### `SyntaxVisitor.visitCodeBlockSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Callee                                               | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +599 | 0.0% → 96.0% |            0 → 599 | `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +14 |  0.0% → 2.2% |             0 → 14 | `SyntaxVisitor.visitTokenSyntaxImpl(_:)`             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +10 |  0.0% → 1.6% |             0 → 10 | `Syntax.layoutBuffer.getter`                         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                  |
|    new |    +1 |  0.0% → 0.2% |              0 → 1 | `KindCounter.visitAny(_:)`                           | `./Sources/profile/main.swift`                                                      |

##### `SyntaxVisitor.visitFunctionCallExprSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Callee                                              | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | --------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +252 | 0.0% → 56.0% |            0 → 252 | `SyntaxVisitor.visitLabeledExprListSyntaxImpl(_:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |  +146 | 0.0% → 32.4% |            0 → 146 | `SyntaxVisitor.visitMemberAccessExprSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +66 | 0.0% → 14.7% |             0 → 66 | `SyntaxVisitor.visitClosureExprSyntaxImpl(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +31 |  0.0% → 6.9% |             0 → 31 | `SyntaxVisitor.visitTokenSyntaxImpl(_:)`            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +29 |  0.0% → 6.4% |             0 → 29 | `Syntax.layoutBuffer.getter`                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                  |

##### `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|  Change |  Delta |             % | Wall clock samples | Callee                                                                                      | Location                                                                 |
| ------: | -----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
|     new | +2,187 |  0.0% → 98.1% |          0 → 2,187 | `Parser.parseDeclaration(in:)`                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| removed | -1,734 |  97.3% → 0.0% |          1,734 → 0 | `Parser.parseDeclaration(inMemberDeclList:)`                                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|  +28.3% |   +202 | 40.1% → 41.1% |          714 → 916 | `Parser.parseStatementItem()`                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`     |
|  +23.9% |   +102 | 24.0% → 23.7% |          427 → 529 | `Parser.parseExpression(flavor:pattern:)`                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |
|  +20.6% |    +22 |   6.0% → 5.8% |          107 → 129 | `specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

| Change | Delta |             % | Wall clock samples | Callee                                                     | Location                                                                               |
| -----: | ----: | ------------: | -----------------: | ---------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| +25.1% |  +447 | 99.8% → 99.9% |      1,782 → 2,229 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                   |
| -57.1% |    -8 |   0.8% → 0.3% |             14 → 6 | `RawCodeBlockItemSyntax.init(_:item:_:semicolon:_:arena:)` | `/tmp/*/profile`                                                                       |
| +17.9% |    +7 |   2.2% → 2.1% |            39 → 46 | `Parser.registerNodeForIncrementalParse(node:startToken:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/IncrementalParseTransition.swift` |
| +83.3% |    +5 |   0.3% → 0.5% |             6 → 11 | `specialized Keyword.init(_:)`                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift`          |
|    new |    +4 |   0.0% → 0.2% |              0 → 4 | `swift_release`                                            | `/usr/lib/swift/libswiftCore.dylib`                                                    |

##### `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`)

|  Change |  Delta |            % | Wall clock samples | Callee                                 | Location                                                                                   |
| ------: | -----: | -----------: | -----------------: | -------------------------------------- | ------------------------------------------------------------------------------------------ |
|     new | +2,238 | 0.0% → 99.3% |          0 → 2,238 | `static SourceFileSyntax.parse(from:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift` |
| removed | -1,789 | 99.0% → 0.0% |          1,789 → 0 | `Parser.parseSourceFile()`             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                       |
| removed |     -3 |  0.2% → 0.0% |              3 → 0 | `outlined destroy of Parser`           | `/tmp/*/profile`                                                                           |

##### `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                                         | Location                                                                                  |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
|  +25.0% |  +447 | 99.8% → 99.9% |      1,785 → 2,232 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                      |
| removed |    -4 |   0.2% → 0.0% |              4 → 0 | `RawCodeBlockItemListSyntax.init(elements:arena:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesC.swift` |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `RawClosureCaptureSpecifierSyntax.leftParen.getter`                                            | `/tmp/*/profile`                                                                          |
|     new |    +1 |  0.0% → <0.1% |              0 → 1 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                                          |

##### `SyntaxVisitor.visitFunctionDeclSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Callee                                                    | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | --------------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +365 | 0.0% → 83.9% |            0 → 365 | `SyntaxVisitor.visitCodeBlockSyntaxImpl(_:)`              | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +50 | 0.0% → 11.5% |             0 → 50 | `SyntaxVisitor.visitFunctionSignatureSyntaxImpl(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +5 |  0.0% → 1.1% |              0 → 5 | `SyntaxVisitor.visitDeclModifierListSyntaxImpl(_:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +5 |  0.0% → 1.1% |              0 → 5 | `SyntaxVisitor.visitGenericParameterClauseSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +5 |  0.0% → 1.1% |              0 → 5 | `SyntaxVisitor.visitAttributeListSyntaxImpl(_:)`          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitStructDeclSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Callee                                               | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +427 | 0.0% → 99.5% |            0 → 427 | `SyntaxVisitor.visitMemberBlockSyntaxImpl(_:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +1 |  0.0% → 0.2% |              0 → 1 | `SyntaxVisitor.visitDeclModifierListSyntaxImpl(_:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +1 |  0.0% → 0.2% |              0 → 1 | `SyntaxVisitor.visitInheritanceClauseSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitVariableDeclSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

| Change | Delta |            % | Wall clock samples | Callee                                                | Location                                                                            |
| -----: | ----: | -----------: | -----------------: | ----------------------------------------------------- | ----------------------------------------------------------------------------------- |
|    new |  +375 | 0.0% → 92.8% |            0 → 375 | `SyntaxVisitor.visitPatternBindingListSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |   +12 |  0.0% → 3.0% |             0 → 12 | `SyntaxVisitor.visitAttributeListSyntaxImpl(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +9 |  0.0% → 2.2% |              0 → 9 | `SyntaxVisitor.visitDeclModifierListSyntaxImpl(_:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|    new |    +6 |  0.0% → 1.5% |              0 → 6 | `KindCounter.visitAny(_:)`                            | `./Sources/profile/main.swift`                                                      |
|    new |    +1 |  0.0% → 0.2% |              0 → 1 | `Syntax.layoutBuffer.getter`                          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                  |

##### `Parser.parseMemberDeclList()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                                         | Location                                                                                      |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
|  +25.7% |  +388 | 99.9% → 99.6% |      1,507 → 1,895 | `Parser.parseMemberBlockItem()`                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                      |
|     new |    +5 |   0.0% → 0.3% |              0 → 5 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                                              |
|     new |    +3 |   0.0% → 0.2% |              0 → 3 | `RawMemberBlockItemListSyntax.init(elements:arena:)`                                           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |
| removed |    -1 |   0.1% → 0.0% |              1 → 0 | `RawMemberBlockItemListSyntax.init(elements:arena:)`                                           | `/tmp/*/profile`                                                                              |

##### `Parser.parseMemberBlockItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|  Change |  Delta |            % | Wall clock samples | Callee                                                          | Location                                                                                      |
| ------: | -----: | -----------: | -----------------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
|     new | +1,875 | 0.0% → 98.9% |          0 → 1,875 | `Parser.parseDeclaration(in:)`                                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                      |
| removed | -1,485 | 98.5% → 0.0% |          1,485 → 0 | `Parser.parseDeclaration(inMemberDeclList:)`                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                      |
|  -80.0% |     -4 |  0.3% → 0.1% |              5 → 1 | `swift_retain`                                                  | `/usr/lib/swift/libswiftCore.dylib`                                                           |
|  -16.7% |     -1 |  0.4% → 0.3% |              6 → 5 | `RawMemberBlockItemSyntax.init<A>(_:decl:_:semicolon:_:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |

##### `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                                                                                                                               | Location                                    |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
|   +8.9% |  +270 | 99.8% → 99.4% |      3,041 → 3,311 | `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)`                                                                          | `/tmp/*/profile`                            |
| +250.0% |   +15 |   0.2% → 0.6% |             6 → 21 | `swift::AsyncTask::completeFuture(swift::AsyncContext*)`                                                                                                                             | `/usr/lib/swift/libswift_Concurrency.dylib` |
| +200.0% |   +14 |   0.2% → 0.6% |             7 → 21 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)`                                                                                                                  | `/usr/lib/swift/libswift_Concurrency.dylib` |
| removed |    -1 |  <0.1% → 0.0% |              1 → 0 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib`         |

##### `CFMainExecutor.run()` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |      % | Wall clock samples | Callee         | Location                                                                        |
| -----: | ----: | -----: | -----------------: | -------------- | ------------------------------------------------------------------------------- |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                 | Location                                    |
| -----: | ----: | -----: | -----------------: | ---------------------- | ------------------------------------------- |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `CFMainExecutor.run()` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_task_asyncMainDrainQueueImpl` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                                                                           | Location                                    |
| -----: | ----: | -----: | -----------------: | -------------------------------------------------------------------------------- | ------------------------------------------- |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_task_asyncMainDrainQueue` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                               | Location                                    |
| -----: | ----: | -----: | -----------------: | ------------------------------------ | ------------------------------------------- |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `swift_task_asyncMainDrainQueueImpl` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|   Change | Delta |             % | Wall clock samples | Callee                          | Location                                    |
| -------: | ----: | ------------: | -----------------: | ------------------------------- | ------------------------------------------- |
|   +87.2% |   +41 | 92.2% → 77.2% |            47 → 88 | `_swift_task_enqueueOnExecutor` | `/usr/lib/swift/libswift_Concurrency.dylib` |
| +1050.0% |   +21 |  3.9% → 20.2% |             2 → 23 | `swift_task_enqueueGlobalImpl`  | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                                                                                                    | Location                                    |
| -----: | ----: | ------------: | -----------------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| +89.4% |   +42 | 94.0% → 84.8% |            47 → 89 | `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)`                                  | `/usr/lib/swift/libswift_Concurrency.dylib` |
|    new |    +5 |   0.0% → 4.8% |              0 → 5 | `objc_autoreleasePoolPop`                                                                                 | `/usr/lib/libobjc.A.dylib`                  |
| -66.7% |    -2 |   6.0% → 1.0% |              3 → 1 | `swift::AsyncTask::flagAsRunning()`                                                                       | `/usr/lib/swift/libswift_Concurrency.dylib` |
|    new |    +2 |   0.0% → 1.9% |              0 → 2 | `partial apply for closure #2 in closure #2 in `                                                          | `/tmp/*/profile`                            |
|    new |    +1 |   0.0% → 1.0% |              0 → 1 | `swift::concurrency::trace::job_run_begin(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |      % | Wall clock samples | Callee                                                                                                     | Location                                    |
| ------: | ----: | -----: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| +110.0% |   +55 | 100.0% |           50 → 105 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                            | Location                            |
| -----: | ----: | ------------: | -----------------: | --------------------------------- | ----------------------------------- |
| +22.2% |    +4 | 14.6% → 13.4% |            18 → 22 | `specialized Hasher.init(_seed:)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `_swift_task_enqueueOnExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                         | Location                            |
| -----: | ----: | -----: | -----------------: | ------------------------------ | ----------------------------------- |
| +87.2% |   +41 | 100.0% |            47 → 88 | `_dispatch_runloop_queue_poke` | `/usr/lib/system/libdispatch.dylib` |

##### `swift_beginAccess` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                             | Location                            |
| -----: | ----: | ------------: | -----------------: | ---------------------------------- | ----------------------------------- |
| -31.0% |   -13 | 35.6% → 20.9% |            42 → 29 | `<deduplicated_symbol> at 0x6b7f0` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_task_enqueueGlobalImpl` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |              % | Wall clock samples | Callee                                                                                | Location                                    |
| ------: | ----: | -------------: | -----------------: | ------------------------------------------------------------------------------------- | ------------------------------------------- |
| +900.0% |   +18 | 100.0% → 87.0% |             2 → 20 | `_dispatch_root_queue_poke_slow`                                                      | `/usr/lib/system/libdispatch.dylib`         |
|     new |    +1 |    0.0% → 4.3% |              0 → 1 | `protocol witness for Executor.enqueue(_:) in conformance DispatchGlobalTaskExecutor` | `/usr/lib/swift/libswift_Concurrency.dylib` |
|     new |    +1 |    0.0% → 4.3% |              0 → 1 | `__isPlatformOrVariantPlatformVersionAtLeast`                                         | `/usr/lib/swift/libswiftCore.dylib`         |
|     new |    +1 |    0.0% → 4.3% |              0 → 1 | `_dispatch_root_queue_push`                                                           | `/usr/lib/system/libdispatch.dylib`         |

##### `swift::AsyncTask::completeFuture(swift::AsyncContext*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                                         | Location                                    |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------- | ------------------------------------------- |
| +400.0% |   +16 | 66.7% → 95.2% |             4 → 20 | `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)`                       | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  -50.0% |    -1 |  33.3% → 4.8% |              2 → 1 | `(anonymous namespace)::AccumulatingTaskGroup::offer(swift::AsyncTask*, swift::AsyncContext*)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_allocObject` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                          | Location                                 |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
|     new |    +4 |   0.0% → 8.0% |              0 → 4 | `nanov2_malloc_type_zero_on_alloc`                                              | `/usr/lib/system/libsystem_malloc.dylib` |
|   +3.0% |    +1 | 91.7% → 68.0% |            33 → 34 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib`      |
| removed |    -1 |   2.8% → 0.0% |              1 → 0 | `0x19c9c44f8`                                                                   | `<unknown>`                              |

##### `static _DictionaryStorage.resize(original:capacity:move:)` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |              % | Wall clock samples | Callee                                                | Location                            |
| -----: | ----: | -------------: | -----------------: | ----------------------------------------------------- | ----------------------------------- |
| +50.0% |    +4 | 100.0% → 63.2% |             8 → 12 | `static _DictionaryStorage.allocate(scale:age:seed:)` | `/usr/lib/swift/libswiftCore.dylib` |
|    new |    +4 |   0.0% → 21.1% |              0 → 4 | `static _DictionaryStorage.allocate(capacity:)`       | `/usr/lib/swift/libswiftCore.dylib` |
|    new |    +1 |    0.0% → 5.3% |              0 → 1 | `swift_allocObject`                                   | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_task_create_commonImpl(unsigned long, swift::TaskOptionRecord*, swift::TargetMetadata<swift::InProcess> const*, void (swift::AsyncContext* swift_async_context) swiftasynccall*, void*, unsigned long)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |            % | Wall clock samples | Callee                                                                   | Location                                    |
| -----: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------ | ------------------------------------------- |
|    new |    +5 | 0.0% → 62.5% |              0 → 5 | `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |
|    new |    +1 | 0.0% → 12.5% |              0 → 1 | `voucher_copy`                                                           | `/usr/lib/system/libdispatch.dylib`         |

##### `swift_slowAlloc` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |              % | Wall clock samples | Callee                       | Location                                 |
| -----: | ----: | -------------: | -----------------: | ---------------------------- | ---------------------------------------- |
| +30.0% |    +3 | 100.0% → 92.9% |            10 → 13 | `malloc_type_posix_memalign` | `/usr/lib/system/libsystem_malloc.dylib` |
|    new |    +1 |    0.0% → 7.1% |              0 → 1 | `szone_malloc_should_clear`  | `/usr/lib/system/libsystem_malloc.dylib` |

##### `mach_msg2_internal` (`/usr/lib/system/libsystem_kernel.dylib`)

| Change | Delta |              % | Wall clock samples | Callee           | Location                                 |
| -----: | ----: | -------------: | -----------------: | ---------------- | ---------------------------------------- |
| +12.1% |  +107 | 100.0% → 99.9% |          887 → 994 | `mach_msg2_trap` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_msg_overwrite` (`/usr/lib/system/libsystem_kernel.dylib`)

| Change | Delta |      % | Wall clock samples | Callee               | Location                                 |
| -----: | ----: | -----: | -----------------: | -------------------- | ---------------------------------------- |
| +12.2% |  +108 | 100.0% |          887 → 995 | `mach_msg2_internal` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_msg` (`/usr/lib/system/libsystem_kernel.dylib`)

| Change | Delta |      % | Wall clock samples | Callee               | Location                                 |
| -----: | ----: | -----: | -----------------: | -------------------- | ---------------------------------------- |
| +12.2% |  +108 | 100.0% |          887 → 995 | `mach_msg_overwrite` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `__CFRunLoopServiceMachPort` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

| Change | Delta |      % | Wall clock samples | Callee     | Location                                 |
| -----: | ----: | -----: | -----------------: | ---------- | ---------------------------------------- |
|  +8.0% |   +67 | 100.0% |          840 → 907 | `mach_msg` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `__CFRunLoopRun` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |             % | Wall clock samples | Callee                                               | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------- | ------------------------------------------------------------------------------- |
|   +8.0% |   +67 | 99.1% → 99.3% |          840 → 907 | `__CFRunLoopServiceMachPort`                         | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -3 |   0.4% → 0.0% |              3 → 0 | `mach_port_extract_member`                           | `/usr/lib/system/libsystem_kernel.dylib`                                        |
|     new |    +3 |   0.0% → 0.3% |              0 → 3 | `__CFRUNLOOP_IS_SERVICING_THE_MAIN_DISPATCH_QUEUE__` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -2 |   0.2% → 0.0% |              2 → 0 | `__CFRunLoopModeIsEmpty`                             | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -1 |   0.1% → 0.0% |              1 → 0 | `mach_port_insert_member`                            | `/usr/lib/system/libsystem_kernel.dylib`                                        |

##### `_CFRunLoopRunSpecificWithOptions` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

| Change | Delta |      % | Wall clock samples | Callee           | Location                                                                        |
| -----: | ----: | -----: | -----------------: | ---------------- | ------------------------------------------------------------------------------- |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `__CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `CFRunLoopRun` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

| Change | Delta |      % | Wall clock samples | Callee                             | Location                                                                        |
| -----: | ----: | -----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------------- |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `_CFRunLoopRunSpecificWithOptions` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `start` (`/usr/lib/dyld`)

| Change | Delta |      % | Wall clock samples | Callee | Location                       |
| -----: | ----: | -----: | -----------------: | ------ | ------------------------------ |
|  +7.7% |   +65 | 100.0% |          848 → 913 | `main` | `./Sources/profile/main.swift` |

##### `_dispatch_root_queue_drain` (`/usr/lib/system/libdispatch.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                                     | Location                                    |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------- | ------------------------------------------- |
| +106.0% |   +53 | 92.6% → 87.3% |           50 → 103 | `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |
| +550.0% |   +11 |  3.7% → 11.0% |             2 → 13 | `_dispatch_root_queue_poke_slow`                           | `/usr/lib/system/libdispatch.dylib`         |

##### `_dispatch_worker_thread2` (`/usr/lib/system/libdispatch.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                       | Location                            |
| ------: | ----: | ------------: | -----------------: | ---------------------------- | ----------------------------------- |
| +118.5% |   +64 | 91.5% → 98.3% |           54 → 118 | `_dispatch_root_queue_drain` | `/usr/lib/system/libdispatch.dylib` |

##### `_dispatch_send_wakeup_runloop_thread` (`/usr/lib/system/libdispatch.dylib`)

| Change | Delta |      % | Wall clock samples | Callee     | Location                                 |
| -----: | ----: | -----: | -----------------: | ---------- | ---------------------------------------- |
| +87.2% |   +41 | 100.0% |            47 → 88 | `mach_msg` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `_dispatch_runloop_queue_poke` (`/usr/lib/system/libdispatch.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                                 | Location                            |
| -----: | ----: | -----: | -----------------: | -------------------------------------- | ----------------------------------- |
| +87.2% |   +41 | 100.0% |            47 → 88 | `_dispatch_send_wakeup_runloop_thread` | `/usr/lib/system/libdispatch.dylib` |

##### `_pthread_workqueue_add_cooperativethreads` (`/usr/lib/system/libsystem_pthread.dylib`)

|  Change | Delta |      % | Wall clock samples | Callee               | Location                                 |
| ------: | ----: | -----: | -----------------: | -------------------- | ---------------------------------------- |
| +725.0% |   +29 | 100.0% |             4 → 33 | `__workq_kernreturn` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `_dispatch_root_queue_poke_slow` (`/usr/lib/system/libdispatch.dylib`)

|  Change | Delta |      % | Wall clock samples | Callee                                      | Location                                  |
| ------: | ----: | -----: | -----------------: | ------------------------------------------- | ----------------------------------------- |
| +725.0% |   +29 | 100.0% |             4 → 33 | `_pthread_workqueue_add_cooperativethreads` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `Parser.parseSourceFile()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|  Change |  Delta |             % | Wall clock samples | Callee                                                                         | Location         |
| ------: | -----: | ------------: | -----------------: | ------------------------------------------------------------------------------ | ---------------- |
| removed | -1,789 | 100.0% → 0.0% |          1,789 → 0 | `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` | `/tmp/*/profile` |

##### `Parser.parseDeclaration(inMemberDeclList:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|  Change |  Delta |            % | Wall clock samples | Callee                                                                          | Location                                                                 |
| ------: | -----: | -----------: | -----------------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| removed | -1,132 | 65.3% → 0.0% |          1,132 → 0 | `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` | `/tmp/*/profile`                                                         |
| removed |   -671 | 38.7% → 0.0% |            671 → 0 | `Parser.parseFuncDeclaration(_:_:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| removed |   -608 | 35.1% → 0.0% |            608 → 0 | `Parser.parseBindingDeclaration(_:_:inMemberDeclList:)`                         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| removed |   -467 | 26.9% → 0.0% |            467 → 0 | `Parser.parseExtensionDeclaration(_:_:)`                                        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| removed |   -355 | 20.5% → 0.0% |            355 → 0 | `Parser.parseInitializerDeclaration(_:_:)`                                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|  Change |  Delta |            % | Wall clock samples | Callee                            | Location                                                                            |
| ------: | -----: | -----------: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| removed | -1,208 | 99.8% → 0.0% |          1,208 → 0 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| removed |   -526 | 43.5% → 0.0% |            526 → 0 | `KindCounter.visitAny(_:)`        | `./Sources/profile/main.swift`                                                      |
| removed |   -149 | 12.3% → 0.0% |            149 → 0 | `SyntaxVisitor.visitChildren(_:)` | `/tmp/*/profile`                                                                    |
| removed |    -35 |  2.9% → 0.0% |             35 → 0 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`           |
| removed |    -24 |  2.0% → 0.0% |             24 → 0 | `swift_release_n`                 | `/usr/lib/swift/libswiftCore.dylib`                                                 |

##### `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|  Change |  Delta |             % | Wall clock samples | Callee                                   | Location                                                                            |
| ------: | -----: | ------------: | -----------------: | ---------------------------------------- | ----------------------------------------------------------------------------------- |
| removed | -1,208 | 100.0% → 0.0% |          1,208 → 0 | `SyntaxVisitor.visit(_:)`                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| removed |    -29 |   2.4% → 0.0% |             29 → 0 | `swift_release`                          | `/usr/lib/swift/libswiftCore.dylib`                                                 |
| removed |    -29 |   2.4% → 0.0% |             29 → 0 | `swift_isUniquelyReferenced_native`      | `/usr/lib/swift/libswiftCore.dylib`                                                 |
| removed |     -8 |   0.7% → 0.0% |              8 → 0 | `DYLD-STUB$$swift_release`               | `/tmp/*/profile`                                                                    |
| removed |     -7 |   0.6% → 0.0% |              7 → 0 | `specialized RawSyntaxChildren.init(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`          |

##### `Parser.parseBindingDeclaration(_:_:inMemberDeclList:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|  Change | Delta |            % | Wall clock samples | Callee                                                                                        | Location                                                                                        |
| ------: | ----: | -----------: | -----------------: | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| removed |  -389 | 64.0% → 0.0% |            389 → 0 | `Parser.parseAccessorBlock()`                                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                        |
| removed |  -114 | 18.8% → 0.0% |            114 → 0 | `Parser.parseExpression(flavor:pattern:)`                                                     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`                         |
| removed |   -83 | 13.7% → 0.0% |             83 → 0 | `Parser.parseTypedPattern(allowRecoveryFromMissingColon:)`                                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Patterns.swift`                            |
| removed |    -5 |  0.8% → 0.0% |              5 → 0 | `Lexer.LexemeSequence.advance()`                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`                |
| removed |    -4 |  0.7% → 0.0% |              4 → 0 | `RawVariableDeclSyntax.init(_:attributes:_:modifiers:_:bindingSpecifier:_:bindings:_:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesTUVWXYZ.swift` |

##### `SyntaxVisitor.walk<A>(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|  Change |  Delta |             % | Wall clock samples | Callee                                        | Location                                                                            |
| ------: | -----: | ------------: | -----------------: | --------------------------------------------- | ----------------------------------------------------------------------------------- |
| removed | -1,210 | 100.0% → 0.0% |          1,210 → 0 | `SyntaxVisitor.visit(_:)`                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|     new | +1,029 |  0.0% → 99.9% |          0 → 1,029 | `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|     new |     +1 |   0.0% → 0.1% |              0 → 1 | `SyntaxVisitor.dispatchVisit(_:)`             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitChildren(_:)` (`/tmp/*/profile`)

|  Change | Delta |            % | Wall clock samples | Callee                                      | Location                            |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------- | ----------------------------------- |
| removed |   -54 | 36.2% → 0.0% |             54 → 0 | `swift_release`                             | `/usr/lib/swift/libswiftCore.dylib` |
| removed |   -52 | 34.9% → 0.0% |             52 → 0 | `swift_retain`                              | `/usr/lib/swift/libswiftCore.dylib` |
| removed |   -15 | 10.1% → 0.0% |             15 → 0 | `DYLD-STUB$$swift_release`                  | `/tmp/*/profile`                    |
| removed |   -14 |  9.4% → 0.0% |             14 → 0 | `DYLD-STUB$$swift_retain`                   | `/tmp/*/profile`                    |
| removed |    -2 |  1.3% → 0.0% |              2 → 0 | `outlined consume of Syntax.Info.InfoImpl?` | `/tmp/*/profile`                    |

##### `closure #2 in Parser.parseDeclaration(inMemberDeclList:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|  Change | Delta |             % | Wall clock samples | Callee                                       | Location                                                                 |
| ------: | ----: | ------------: | -----------------: | -------------------------------------------- | ------------------------------------------------------------------------ |
| removed |   -54 | 100.0% → 0.0% |             54 → 0 | `Parser.parseDeclaration(inMemberDeclList:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `specialized Parser.parseAttribute(argumentMode:parseArguments:)` (`/tmp/*/profile`)

|  Change | Delta |            % | Wall clock samples | Callee                                                       | Location                                                                              |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| removed |   -23 | 50.0% → 0.0% |             23 → 0 | `Parser.parseAvailabilityArgumentSpecList()`                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Availability.swift`              |
| removed |   -11 | 23.9% → 0.0% |             11 → 0 | `Parser.parseSimpleType(allowMemberTypes:forAttributeName:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Types.swift`                     |
| removed |    -4 |  8.7% → 0.0% |              4 → 0 | `closure #12 in Parser.parseAttribute()`                     | `/tmp/*/profile`                                                                      |
| removed |    -3 |  6.5% → 0.0% |              3 → 0 | `Parser.consumeAnyToken()`                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`                    |
| removed |    -1 |  2.2% → 0.0% |              1 → 0 | `RawTokenSyntax.trailingTriviaByteLength.getter`             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift` |

##### `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`)

|  Change | Delta |            % | Wall clock samples | Callee                                                                                                                                                                               | Location                                                                       |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| removed |   -21 | 16.7% → 0.0% |             21 → 0 | `SyntaxArena.allocateRawSyntaxBuffer(count:)`                                                                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift`        |
|     new |   +18 | 0.0% → 20.9% |             0 → 18 | `RawSyntaxArena.allocateRawSyntaxBuffer(count:)`                                                                                                                                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxArena.swift` |
|  -70.0% |   -14 | 15.9% → 7.0% |             20 → 6 | `swift_endAccess`                                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib`                                            |
|  -80.0% |    -4 |  4.0% → 1.2% |              5 → 1 | `partial apply for closure #1 in RawFunctionCallExprSyntax.init<A>(_:calledExpression:_:leftParen:_:arguments:_:rightParen:_:trailingClosure:_:additionalTrailingClosures:_:arena:)` | `/tmp/*/profile`                                                               |
| removed |    -4 |  3.2% → 0.0% |              4 → 0 | `partial apply for closure #1 in RawThenStmtSyntax.init<A>(_:thenKeyword:_:expression:_:arena:)`                                                                                     | `/tmp/*/profile`                                                               |

##### `Parser.parseTypedPattern(allowRecoveryFromMissingColon:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Patterns.swift`)

|  Change | Delta |             % | Wall clock samples | Callee                                                     | Location                                                             |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------- | -------------------------------------------------------------------- |
|  -37.8% |   -14 | 44.6% → 47.9% |            37 → 23 | `Parser.parseResultType()`                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Types.swift`    |
| removed |   -10 |  12.0% → 0.0% |             10 → 0 | `RawTypeAnnotationSyntax.init<A>(_:colon:_:type:_:arena:)` | `/tmp/*/profile`                                                     |
|  -85.7% |    -6 |   8.4% → 2.1% |              7 → 1 | `Parser.consumeAnyToken()`                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`   |
|   -8.7% |    -2 | 27.7% → 43.8% |            23 → 21 | `Parser.parsePattern()`                                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Patterns.swift` |
|  -50.0% |    -1 |   2.4% → 2.1% |              2 → 1 | `Parser.Lookahead.canParseTypeScalar()`                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Types.swift`    |

##### `SyntaxArena.allocateRawSyntaxBuffer(count:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift`)

|  Change | Delta |            % | Wall clock samples | Callee                                            | Location                                                                     |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------------- | ---------------------------------------------------------------------------- |
| removed |   -21 | 63.6% → 0.0% |             21 → 0 | `BumpPtrAllocator.allocate(byteCount:alignment:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |

##### `Parser.parseGuardStatement(guardHandle:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                                         | Location                                                                                  |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
|  -60.7% |   -17 | 42.4% → 26.8% |            28 → 11 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                      |
| removed |    -3 |   4.5% → 0.0% |              3 → 0 | `RawCodeBlockItemListSyntax.init(elements:arena:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesC.swift` |
| removed |    -2 |   3.0% → 0.0% |              2 → 0 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                                          |
|   -3.6% |    -1 | 42.4% → 65.9% |            28 → 27 | `Parser.parseConditionList(isGuardStatement:)`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`                    |
|  -50.0% |    -1 |   3.0% → 2.4% |              2 → 1 | `Lexer.LexemeSequence.advance()`                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`          |

##### `0xf6704` (`/tmp/*/profile`)

|  Change | Delta |            % | Wall clock samples | Callee                    | Location                            |
| ------: | ----: | -----------: | -----------------: | ------------------------- | ----------------------------------- |
| removed |   -20 | 80.0% → 0.0% |             20 → 0 | `swift_retain`            | `/usr/lib/swift/libswiftCore.dylib` |
| removed |    -5 | 20.0% → 0.0% |              5 → 0 | `DYLD-STUB$$swift_retain` | `/tmp/*/profile`                    |

##### `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift`)

|  Change | Delta |             % | Wall clock samples | Callee                                            | Location                                                                      |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------- | ----------------------------------------------------------------------------- |
| removed |    -9 |  14.8% → 0.0% |              9 → 0 | `specialized Keyword.init(_:)`                    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift` |
|   -3.8% |    -1 | 42.6% → 65.8% |            26 → 25 | `BumpPtrAllocator.allocate(byteCount:alignment:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`  |

##### `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`)

|  Change | Delta |            % | Wall clock samples | Callee                     | Location                            |
| ------: | ----: | -----------: | -----------------: | -------------------------- | ----------------------------------- |
| removed |    -8 | 42.1% → 0.0% |              8 → 0 | `swift_release`            | `/usr/lib/swift/libswiftCore.dylib` |
| removed |    -6 | 31.6% → 0.0% |              6 → 0 | `DYLD-STUB$$swift_release` | `/tmp/*/profile`                    |

##### `SyntaxArena.deinit` (`/tmp/*/profile`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                                                                                                                               | Location                            |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| removed |   -18 | 100.0% → 0.0% |             18 → 0 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift::removeStatusRecord(swift::AsyncTask*, swift::TaskStatusRecord*, swift::ActiveTaskStatus&, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus, swift::ActiveTaskStatus&)>)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |            % | Wall clock samples | Callee                                                                                                                 | Location                                    |
| ------: | ----: | -----------: | -----------------: | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| removed |    -1 | 33.3% → 0.0% |              1 → 0 | `swift::concurrency::trace::task_status_changed(swift::AsyncTask*, unsigned char, bool, bool, bool, bool, bool, bool)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |           % | Wall clock samples | Callee                       | Location                                 |
| ------: | ----: | ----------: | -----------------: | ---------------------------- | ---------------------------------------- |
| removed |    -2 | 2.8% → 0.0% |              2 → 0 | `swift_deallocClassInstance` | `/usr/lib/swift/libswiftCore.dylib`      |
|     new |    +2 | 0.0% → 2.9% |              0 → 2 | `0x19c9c43d8`                | `<unknown>`                              |
| removed |    -1 | 1.4% → 0.0% |              1 → 0 | `_nanov2_free`               | `/usr/lib/system/libsystem_malloc.dylib` |

##### `swift_taskGroup_wait_next_throwingImpl(swift::OpaqueValue*, swift::AsyncContext*, swift::TaskGroup*, void (swift::AsyncContext* swift_async_context, void* swift_context) swiftasynccall*, swift::AsyncContext*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                                                                                                                               | Location                            |
| ------: | ----: | ------------: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift::concurrency::trace::task_status_changed(swift::AsyncTask*, unsigned char, bool, bool, bool, bool, bool, bool)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

| Change | Delta |      % | Wall clock samples | Callee                             | Location                                |
| -----: | ----: | -----: | -----------------: | ---------------------------------- | --------------------------------------- |
| -66.7% |    -2 | 100.0% |              3 → 1 | `os_signpost_id_make_with_pointer` | `/usr/lib/system/libsystem_trace.dylib` |

##### `swift::AsyncTask::flagAsRunning()` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                                                                                                                                               | Location                                    |
| ------: | ----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |              3 → 0 | `swift::removeStatusRecord(swift::AsyncTask*, swift::TaskStatusRecord*, swift::ActiveTaskStatus&, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus, swift::ActiveTaskStatus&)>)` | `/usr/lib/swift/libswift_Concurrency.dylib` |
|     new |    +1 | 0.0% → 100.0% |              0 → 1 | `dispatch_thread_get_current_override_qos_floor`                                                                                                                                                     | `/usr/lib/system/libdispatch.dylib`         |

##### `swift::AsyncTask::~AsyncTask()` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                                                                                                  | Location                                    |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `swift::StackAllocator<984ul, &swift::TaskAllocatorSlabMetadata, swift::TaskAllocatorConfiguration>::~StackAllocator()` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `destroyTask(swift::HeapObject*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                           | Location                                    |
| ------: | ----: | ------------: | -----------------: | -------------------------------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `swift::AsyncTask::~AsyncTask()` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `_swift_release_dealloc` (`/usr/lib/swift/libswiftCore.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                        | Location                                                                       |
| ------: | ----: | ------------: | -----------------: | --------------------------------------------- | ------------------------------------------------------------------------------ |
|     new |   +28 |  0.0% → 43.1% |             0 → 28 | `SyntaxDataArena.__deallocating_deinit`       | `/tmp/*/profile`                                                               |
|     new |   +19 |  0.0% → 29.2% |             0 → 19 | `ParsingRawSyntaxArena.__deallocating_deinit` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxArena.swift` |
| removed |   -18 |  27.3% → 0.0% |             18 → 0 | `ParsingSyntaxArena.__deallocating_deinit`    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift`        |
| removed |   -18 |  27.3% → 0.0% |             18 → 0 | `Syntax.Info.__deallocating_deinit`           | `/tmp/*/profile`                                                               |
|  +47.4% |    +9 | 28.8% → 43.1% |            19 → 28 | `BumpPtrAllocator.__deallocating_deinit`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`   |

##### `swift_endAccess` (`/usr/lib/swift/libswiftCore.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                             | Location                            |
| -----: | ----: | ------------: | -----------------: | ---------------------------------- | ----------------------------------- |
| +22.9% |    +8 | 46.1% → 57.3% |            35 → 43 | `<deduplicated_symbol> at 0x6b7f0` | `/usr/lib/swift/libswiftCore.dylib` |

##### `mach_port_extract_member` (`/usr/lib/system/libsystem_kernel.dylib`)

|  Change | Delta |            % | Wall clock samples | Callee                                     | Location                                 |
| ------: | ----: | -----------: | -----------------: | ------------------------------------------ | ---------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |              2 → 0 | `_kernelrpc_mach_port_extract_member_trap` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `tiny_free_no_lock` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                      | Location                                 |
| ------: | ----: | ------------: | -----------------: | --------------------------- | ---------------------------------------- |
| removed |    -1 |  25.0% → 0.0% |              1 → 0 | `tiny_free_list_add_ptr`    | `/usr/lib/system/libsystem_malloc.dylib` |
|     new |    +1 | 0.0% → 100.0% |              0 → 1 | `tiny_free_list_remove_ptr` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `free_tiny` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |      % | Wall clock samples | Callee              | Location                                 |
| -----: | ----: | -----: | -----------------: | ------------------- | ---------------------------------------- |
| -75.0% |    -3 | 100.0% |              4 → 1 | `tiny_free_no_lock` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `nanov2_malloc_type_zero_on_alloc` (`/usr/lib/system/libsystem_malloc.dylib`)

| Change | Delta |             % | Wall clock samples | Callee                       | Location                                   |
| -----: | ----: | ------------: | -----------------: | ---------------------------- | ------------------------------------------ |
| -42.9% |    -3 | 33.3% → 22.2% |              7 → 4 | `_platform_memset`           | `/usr/lib/system/libsystem_platform.dylib` |
|    new |    +1 |   0.0% → 5.6% |              0 → 1 | `DYLD-STUB$$_platform_bzero` | `/usr/lib/system/libsystem_malloc.dylib`   |

##### `CFSetContainsValue` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |            % | Wall clock samples | Callee                     | Location                                                                        |
| ------: | ----: | -----------: | -----------------: | -------------------------- | ------------------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `__CF_IS_OBJC`             | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `CFBasicHashGetCountOfKey` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `__CFRunLoopModeIsEmpty` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |             % | Wall clock samples | Callee               | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | -------------------- | ------------------------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |              2 → 0 | `CFSetContainsValue` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `medium_malloc_should_clear` (`/usr/lib/system/libsystem_malloc.dylib`)

|  Change | Delta |            % | Wall clock samples | Callee                         | Location                                 |
| ------: | ----: | -----------: | -----------------: | ------------------------------ | ---------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |              1 → 0 | `medium_malloc_from_free_list` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `CFBasicHashGetCountOfKey` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |             % | Wall clock samples | Callee                            | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | --------------------------------- | ------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `___CFBasicHashFindBucket_Linear` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `mach_port_insert_member` (`/usr/lib/system/libsystem_kernel.dylib`)

|  Change | Delta |             % | Wall clock samples | Callee                                    | Location                                 |
| ------: | ----: | ------------: | -----------------: | ----------------------------------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `_kernelrpc_mach_port_insert_member_trap` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `CFArrayGetCount` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |             % | Wall clock samples | Callee         | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | -------------- | ------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `__CF_IS_OBJC` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `__CFRunLoopDoObservers` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|  Change | Delta |             % | Wall clock samples | Callee            | Location                                                                        |
| ------: | ----: | ------------: | -----------------: | ----------------- | ------------------------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |              1 → 0 | `CFArrayGetCount` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

|  Change |  Delta |             % | Wall clock samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------: | -----: | ------------: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +39.4% | +1,067 | 39.7% → 45.5% |      2,707 → 3,774 | `__workq_kernreturn` (`/usr/lib/system/libsystem_kernel.dylib`) ← `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`) ← `start_wqthread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|   +8.0% |    +67 | 12.3% → 10.9% |          840 → 907 | `mach_msg2_trap` (`/usr/lib/system/libsystem_kernel.dylib`) ← `mach_msg2_internal` ← `mach_msg_overwrite` ← `mach_msg` ← `__CFRunLoopServiceMachPort` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`) ← `__CFRunLoopRun` ← `_CFRunLoopRunSpecificWithOptions` ← `CFRunLoopRun` ← `CFMainExecutor.run()` (`/usr/lib/swift/libswift_Concurrency.dylib`) ← `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` ← `swift_task_asyncMainDrainQueueImpl` ← `swift_task_asyncMainDrainQueue` ← `main` (`./Sources/profile/main.swift`) ← `start` (`/usr/lib/dyld`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  +85.1% |    +40 |   0.7% → 1.0% |            47 → 87 | `mach_msg2_trap` (`/usr/lib/system/libsystem_kernel.dylib`) ← `mach_msg2_internal` ← `mach_msg_overwrite` ← `mach_msg` ← `_dispatch_send_wakeup_runloop_thread` (`/usr/lib/system/libdispatch.dylib`) ← `_dispatch_runloop_queue_poke` ← `_swift_task_enqueueOnExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`) ← `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` ← `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` ← `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` ← `_dispatch_root_queue_drain` (`/usr/lib/system/libdispatch.dylib`) ← `_dispatch_worker_thread2` ← `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`) ← `start_wqthread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|     new |    +19 |   0.0% → 0.2% |             0 → 19 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.consumeAnyToken()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`) ← `specialized TokenConsumer.consume(if:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenConsumer.swift`) ← `Parser.parseStringLiteral()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/StringLiterals.swift`) ← `Parser.parseUnaryExpression(flavor:pattern:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseReturnStatement(returnHandle:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatement()` ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseSwitchCaseBody()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseSwitchCase()` ← `Parser.parseSwitchCases(allowStandaloneStmtRecovery:)` ← `Parser.parseSwitchExpression(switchHandle:)` ← `Parser.parseStatement()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseFuncDeclaration(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseDeclaration(in:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`) |
|     new |    +17 |   0.0% → 0.2% |             0 → 17 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.consumeAnyToken()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`) ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseInitializerDeclaration(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| +700.0% |    +14 |  <0.1% → 0.2% |             2 → 16 | `__workq_kernreturn` (`/usr/lib/system/libsystem_kernel.dylib`) ← `_pthread_workqueue_add_cooperativethreads` (`/usr/lib/system/libsystem_pthread.dylib`) ← `_dispatch_root_queue_poke_slow` (`/usr/lib/system/libdispatch.dylib`) ← `swift_task_enqueueGlobalImpl` (`/usr/lib/swift/libswift_Concurrency.dylib`) ← `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` ← `swift::AsyncTask::completeFuture(swift::AsyncContext*)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|     new |    +13 |   0.0% → 0.2% |             0 → 13 | `specialized CanBeStatementStart.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`) ← `Parser.Lookahead.atStartOfStatement(allowRecovery:preferExpr:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseAccessorDecl(introducer:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseAccessorList()` ← `Parser.parseAccessorBlock()` ← `Parser.parseBindingDeclaration(_:_:in:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|     new |    +13 |   0.0% → 0.2% |             0 → 13 | `Lexer.Cursor.lexTrivia(mode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.consumeAnyToken()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`) ← `specialized Parser.consumeMemberPeriod<A>(previousNode:)` (`/tmp/*/profile`) ← `specialized Parser.parseDottedExpressionSuffix<A>(previousNode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)` ← `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseInitializerDeclaration(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                  |
|     new |    +12 |   0.0% → 0.1% |             0 → 12 | `Parser.parseSequenceExpression(flavor:pattern:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)` ← `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseReturnStatement(returnHandle:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatement()` ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseAccessorDecl(introducer:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseAccessorList()` ← `Parser.parseAccessorBlock()` ← `Parser.parseBindingDeclaration(_:_:in:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|     new |    +12 |   0.0% → 0.1% |             0 → 12 | `specialized ContextualDeclKeyword.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`) ← `specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.isStartOfReturnExpr()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseReturnStatement(returnHandle:)` ← `Parser.parseStatement()` ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseSwitchCaseBody()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseSwitchCase()` ← `Parser.parseSwitchCases(allowStandaloneStmtRecovery:)` ← `Parser.parseSwitchExpression(switchHandle:)` ← `Parser.parseStatement()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseAccessorBlock()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseBindingDeclaration(_:_:in:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseExtensionDeclaration(_:_:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                             |
| +550.0% |    +11 |  <0.1% → 0.2% |             2 → 13 | `__workq_kernreturn` (`/usr/lib/system/libsystem_kernel.dylib`) ← `_pthread_workqueue_add_cooperativethreads` (`/usr/lib/system/libsystem_pthread.dylib`) ← `_dispatch_root_queue_poke_slow` (`/usr/lib/system/libdispatch.dylib`) ← `_dispatch_root_queue_drain` ← `_dispatch_worker_thread2` ← `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`) ← `start_wqthread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|     new |    +11 |   0.0% → 0.1% |             0 → 11 | `swift_release` (`/usr/lib/swift/libswiftCore.dylib`) ← `outlined destroy of Parser.Lookahead` (`/tmp/*/profile`) ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)` ← `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseAccessorBlock()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseBindingDeclaration(_:_:in:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|     new |    +11 |   0.0% → 0.1% |             0 → 11 | `specialized Keyword.init(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift`) ← `Lexer.Cursor.lexIdentifier()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` ← `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.parseAccessLevelModifier()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Modifiers.swift`) ← `Parser.parseDeclModifierList()` ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|     new |    +10 |   0.0% → 0.1% |             0 → 10 | `_platform_memmove` (`/usr/lib/system/libsystem_platform.dylib`) ← `ParsingRawSyntaxArena.internSourceBuffer(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxArena.swift`) ← `specialized Parser.init(string:maximumNestingLevel:parseTransition:swiftVersion:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|     new |    +10 |   0.0% → 0.1% |             0 → 10 | `Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`) ← `specialized __RawDictionaryStorage.find<A>(_:)` (`/tmp/*/profile`) ← `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`) ← `SyntaxVisitor.visitTokenSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitStringLiteralExprSyntaxImpl(_:)` ← `SyntaxVisitor.visitReturnStmtSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitSwitchCaseSyntaxImpl(_:)` ← `SyntaxVisitor.visitSwitchCaseListSyntaxImpl(_:)` ← `SyntaxVisitor.visitSwitchExprSyntaxImpl(_:)` ← `SyntaxVisitor.visitExpressionStmtSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitAccessorBlockSyntaxImpl(_:)` ← `SyntaxVisitor.visitPatternBindingSyntaxImpl(_:)` ← `SyntaxVisitor.visitPatternBindingListSyntaxImpl(_:)` ← `SyntaxVisitor.visitVariableDeclSyntaxImpl(_:)` ← `SyntaxVisitor.visitMemberBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitMemberBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitMemberBlockSyntaxImpl(_:)` ← `SyntaxVisitor.visitEnumDeclSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|     new |     +9 |   0.0% → 0.1% |              0 → 9 | `swift_isUniquelyReferenced_nonNull_native` (`/usr/lib/swift/libswiftCore.dylib`) ← `Parser.parsePresentArgumentLabelList()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`) ← `Parser.parseArgLabelList(_:)` ← `Parser.parseDeclReferenceExpr(_:)` ← `specialized Parser.parseDottedExpressionSuffix<A>(previousNode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)` ← `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseAccessorBlock()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseBindingDeclaration(_:_:in:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                              |
|     new |     +9 |   0.0% → 0.1% |              0 → 9 | `Hasher._finalize()` (`/usr/lib/swift/libswiftCore.dylib`) ← `specialized __RawDictionaryStorage.find<A>(_:)` (`/tmp/*/profile`) ← `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`) ← `SyntaxVisitor.visitPatternBindingListSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitVariableDeclSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockSyntaxImpl(_:)` ← `SyntaxVisitor.visitFunctionDeclSyntaxImpl(_:)` ← `SyntaxVisitor.visitMemberBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitMemberBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitMemberBlockSyntaxImpl(_:)` ← `SyntaxVisitor.visitExtensionDeclSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|     new |     +9 |   0.0% → 0.1% |              0 → 9 | `Lexer.Cursor.isRightBound(isLeftBound:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `specialized static Lexer.Cursor.classifyOperatorToken(operStart:operEnd:sourceBufferStart:)` ← `Lexer.Cursor.lexOperatorIdentifier(sourceBufferStart:preferRegexOverBinaryOperator:)` ← `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` ← `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.parseReturnStatement(returnHandle:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatement()` ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseFuncDeclaration(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseExtensionDeclaration(_:_:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|     new |     +9 |   0.0% → 0.1% |              0 → 9 | `specialized __RawDictionaryStorage.find<A>(_:)` (`/tmp/*/profile`) ← `specialized _NativeDictionary.setValue(_:forKey:isUnique:)` ← `Parser.registerNodeForIncrementalParse(node:startToken:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/IncrementalParseTransition.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseSwitchCaseBody()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseSwitchCase()` ← `Parser.parseSwitchCases(allowStandaloneStmtRecovery:)` ← `Parser.parseSwitchExpression(switchHandle:)` ← `Parser.parseStatement()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseFuncDeclaration(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseDeclaration(in:)` ← `closure #2 in Parser.parseDeclaration(in:)` ← `specialized Parser.parseIfConfigClauseElements<A>(_:addSemicolonIfNeeded:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Directives.swift`) ← `specialized Parser.parsePoundIfDirective<A>(_:addSemicolonIfNeeded:syntax:)` ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                         |
|     new |     +8 |   0.0% → 0.1% |              0 → 8 | `Lexer.Cursor.lexTrivia(mode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.consumeAnyToken()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`) ← `Parser.parseAccessorDecl(introducer:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseAccessorList()` ← `Parser.parseAccessorBlock()` ← `Parser.parseBindingDeclaration(_:_:in:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|  Change | Delta |           % | Wall clock samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------: | ----: | ----------: | -----------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed |   -17 | 0.2% → 0.0% |             17 → 0 | `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |   -16 | 0.2% → 0.0% |             16 → 0 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |   -15 | 0.2% → 0.0% |             15 → 0 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |   -14 | 0.2% → 0.0% |             14 → 0 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                         |
| removed |   -14 | 0.2% → 0.0% |             14 → 0 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |   -13 | 0.2% → 0.0% |             13 → 0 | `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`) ← `Parser.parseDeclModifierList()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Modifiers.swift`) ← `Parser.parseDeclaration(inMemberDeclList:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(inMemberDeclList:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `Parser.parseSourceFile()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| removed |   -13 | 0.2% → 0.0% |             13 → 0 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |   -12 | 0.2% → 0.0% |             12 → 0 | `Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`) ← `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`) ← `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| removed |   -11 | 0.2% → 0.0% |             11 → 0 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |   -11 | 0.2% → 0.0% |             11 → 0 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |   -10 | 0.1% → 0.0% |             10 → 0 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                         |
| removed |   -10 | 0.1% → 0.0% |             10 → 0 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |   -10 | 0.1% → 0.0% |             10 → 0 | `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |   -10 | 0.1% → 0.0% |             10 → 0 | `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -9 | 0.1% → 0.0% |              9 → 0 | `specialized __RawDictionaryStorage.find<A>(_:hashValue:)` (`/tmp/*/profile`) ← `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`) ← `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |    -9 | 0.1% → 0.0% |              9 → 0 | `Lexer.Cursor.lexTrivia(mode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.parsePrimaryExpression(pattern:flavor:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseUnaryExpression(flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseReturnStatement(returnHandle:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatement()` ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseFuncDeclaration(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseDeclaration(inMemberDeclList:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseExtensionDeclaration(_:_:)` ← `Parser.parseDeclaration(inMemberDeclList:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `Parser.parseSourceFile()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) |
| removed |    -8 | 0.1% → 0.0% |              8 → 0 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |    -8 | 0.1% → 0.0% |              8 → 0 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| removed |    -8 | 0.1% → 0.0% |              8 → 0 | `Hasher._finalize()` (`/usr/lib/swift/libswiftCore.dylib`) ← `specialized __RawDictionaryStorage.find<A>(_:)` (`/tmp/*/profile`) ← `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`) ← `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |    -8 | 0.1% → 0.0% |              8 → 0 | `specialized Keyword.init(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift`) ← `specialized IdentifierTypeSyntax.NameOptions.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/Parser+TokenSpecSet.swift`) ← `Parser.parseTypeIdentifier()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Types.swift`) ← `Parser.parseSimpleType(allowMemberTypes:forAttributeName:)` ← `Parser.parseSimpleOrCompositionType()` ← `Parser.parseTypeScalar(misplacedSpecifiers:)` ← `Parser.parseFunctionParameter()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Parameters.swift`) ← `specialized Parser.parseParameterClause<A>(_:parseParameter:)` (`/tmp/*/profile`) ← `Parser.parseFunctionSignature()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseFuncDeclaration(_:_:)` ← `Parser.parseDeclaration(inMemberDeclList:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(inMemberDeclList:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `Parser.parseSourceFile()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`)                                                                                 |
