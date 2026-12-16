# Wall clock sample profile

Collected 8,289 samples.

| Category         |     % | Wall clock samples |
| ---------------- | ----: | -----------------: |
| Idle             | 57.9% |              4,801 |
| Ours             | 27.6% |              2,284 |
| Standard library |  9.0% |                744 |
| Native           |  5.5% |                454 |
| Unknown          |  0.1% |                  6 |

Paths starting with `./` or `../` are relative to `/src/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 4,036 samples (48.7%, self 1.7%) start_wqthread at /usr/lib/system/libsystem_pthread.dylib
│   └── 3,894 samples (47.0%) _pthread_wqthread
│       ├── 3,774 samples (45.5%) __workq_kernreturn at /usr/lib/system/libsystem_kernel.dylib
│       └── 120 samples (1.4%) _dispatch_worker_thread2 at /usr/lib/system/libdispatch.dylib …
├── … 3,311 samples (39.9%) countNodes(in:) at ./Sources/profile/main.swift
│   ├── … 2,232 samples (26.9%) Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift
│   │   ├── … 2,157 samples (26.0%) Parser.parseItem(isAtTopLevel:allowInitDecl:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift
│   │   │   ├── 864 samples (10.4%) Parser.parseDeclaration(in:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift
│   │   │   │   ├── … 88 samples (1.1%) Parser.parseDeclModifierList() at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Modifiers.swift
│   │   │   │   │   ├── … 31 samples (0.4%, self 2.1% globally) Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift
│   │   │   │   │   │   └── … 12 samples (0.1%, self 1.7% globally) specialized Keyword.init(_:) at ./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift
│   │   │   │   │   └── 29 samples (0.3%, self 0.9% globally) specialized DeclarationModifier.init(lexeme:experimentalFeatures:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift
│   │   │   │   └── 775 samples (9.3%) 14 more callees, led by (2.8%) Parser.parseBindingDeclaration(_:_:in:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift
│   │   │   ├── 614 samples (7.4%) Parser.parseStatementItem()
│   │   │   │   └── 614 samples (7.4%) Parser.parseStatement() at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift
│   │   │   │       └── 613 samples (7.4%) 7 more callees, led by (4.1%) Parser.parseReturnStatement(returnHandle:)
│   │   │   ├── 489 samples (5.9%) Parser.parseExpression(flavor:pattern:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift
│   │   │   │   └── … 486 samples (5.9%) Parser.parseSequenceExpression(flavor:pattern:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift
│   │   │   │       ├── 438 samples (5.3%) Parser.parseSequenceExpressionElement(flavor:pattern:)
│   │   │   │       │   ├── 225 samples (2.7%) Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)
│   │   │   │       │   │   ├── 109 samples (1.3%) specialized Parser.parseDottedExpressionSuffix<A>(previousNode:)
│   │   │   │       │   │   │   ├── … 19 samples (0.2%, self 1.7% globally) Lexer.Cursor.lexTrivia(mode:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift
│   │   │   │       │   │   │   └── 74 samples (0.9%) 6 more callees, led by (0.8%) Parser.parseDeclReferenceExpr(_:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift
│   │   │   │       │   │   └── 106 samples (1.3%) 10 more callees, led by (0.5%) Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)
│   │   │   │       │   └── 202 samples (2.4%) 9 more callees, led by (1.8%) Parser.parseUnaryExpression(flavor:pattern:)
│   │   │   │       └── … 7 samples (0.1%, self 0.9% globally) <deduplicated_symbol> at 0x6b7f0 at /usr/lib/swift/libswiftCore.dylib
│   │   │   └── 188 samples (2.3%) 9 more callees, led by (1.6%) specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift
│   │   └── … 15 samples (0.2%, self 0.9% globally) specialized __RawDictionaryStorage.find<A>(_:) at /tmp/*/profile
│   └── … 1,012 samples (12.2%) SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:) at ./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift
│       ├── 157 samples (1.9%) SyntaxVisitor.visitReturnStmtSyntaxImpl(_:)
│       │   ├── … 10 samples (0.1%, self 1.7% globally) Hasher.init(_seed:) at /usr/lib/swift/libswiftCore.dylib
│       │   └── 136 samples (1.6%) 12 more callees, led by (1.2%) SyntaxVisitor.visitFunctionCallExprSyntaxImpl(_:)
│       ├── 126 samples (1.5%) SyntaxVisitor.visitSequenceExprSyntaxImpl(_:)
│       │   └── 122 samples (1.5%) SyntaxVisitor.visitExprListSyntaxImpl(_:)
│       │       └── 81 samples (1.0%) SyntaxVisitor.visitFunctionCallExprSyntaxImpl(_:)
│       │           ├── 33 samples (0.4%) SyntaxVisitor.visitLabeledExprListSyntaxImpl(_:)
│       │           └── 9 samples (0.1%) Syntax.layoutBuffer.getter at ./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift
│       │               └── 9 samples (0.1%, self 1.5% globally) SyntaxDataArena.createLayoutDataImpl(_:)
│       └── 729 samples (8.8%) 23 more callees, led by (1.7%) SyntaxVisitor.visitExpressionStmtSyntaxImpl(_:)
└── … 907 samples (10.9%, self 12.0% globally) mach_msg2_trap at /usr/lib/system/libsystem_kernel.dylib
```

## Hottest functions

### Self wall clock samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Wall clock samples | Function                                                                   | Location                                                                      |
| ----: | -----------------: | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| 45.9% |              3,807 | `__workq_kernreturn`                                                       | `/usr/lib/system/libsystem_kernel.dylib`                                      |
| 12.0% |                994 | `mach_msg2_trap`                                                           | `/usr/lib/system/libsystem_kernel.dylib`                                      |
|  2.1% |                173 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)`                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`      |
|  1.7% |                144 | `Lexer.Cursor.lexTrivia(mode:)`                                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`      |
|  1.7% |                142 | `start_wqthread`                                                           | `/usr/lib/system/libsystem_pthread.dylib`                                     |
|  1.7% |                142 | `specialized Keyword.init(_:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift` |
|  1.7% |                142 | `Hasher.init(_seed:)`                                                      | `/usr/lib/swift/libswiftCore.dylib`                                           |
|  1.5% |                123 | `SyntaxDataArena.createLayoutDataImpl(_:)`                                 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`            |
|  1.3% |                110 | `swift_beginAccess`                                                        | `/usr/lib/swift/libswiftCore.dylib`                                           |
|  1.2% |                103 | `Lexer.Cursor.lexIdentifier()`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`      |
|  1.2% |                102 | `_platform_memmove`                                                        | `/usr/lib/system/libsystem_platform.dylib`                                    |
|  0.9% |                 74 | `specialized __RawDictionaryStorage.find<A>(_:)`                           | `/tmp/*/profile`                                                              |
|  0.9% |                 72 | `<deduplicated_symbol> at 0x6b7f0`                                         | `/usr/lib/swift/libswiftCore.dylib`                                           |
|  0.9% |                 72 | `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`      |
|  0.9% |                 72 | `Hasher._finalize()`                                                       | `/usr/lib/swift/libswiftCore.dylib`                                           |
|  0.8% |                 67 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`      |
|  0.8% |                 63 | `swift_release`                                                            | `/usr/lib/swift/libswiftCore.dylib`                                           |
|  0.7% |                 61 | `<deduplicated_symbol> at 0x6b7fc`                                         | `/usr/lib/swift/libswiftCore.dylib`                                           |
|  0.7% |                 58 | `swift_retain`                                                             | `/usr/lib/swift/libswiftCore.dylib`                                           |
|  0.7% |                 57 | `KindCounter.visitAny(_:)`                                                 | `./Sources/profile/main.swift`                                                |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Idle

|     % | Wall clock samples | Function             | Location                                 |
| ----: | -----------------: | -------------------- | ---------------------------------------- |
| 45.9% |              3,807 | `__workq_kernreturn` | `/usr/lib/system/libsystem_kernel.dylib` |
| 12.0% |                994 | `mach_msg2_trap`     | `/usr/lib/system/libsystem_kernel.dylib` |

##### Ours

|    % | Wall clock samples | Function                                                                                                                 | Location                                                                         |
| ---: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| 2.1% |                173 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)`                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`         |
| 1.7% |                144 | `Lexer.Cursor.lexTrivia(mode:)`                                                                                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`         |
| 1.7% |                142 | `specialized Keyword.init(_:)`                                                                                           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift`    |
| 1.5% |                123 | `SyntaxDataArena.createLayoutDataImpl(_:)`                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`               |
| 1.2% |                103 | `Lexer.Cursor.lexIdentifier()`                                                                                           | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`         |
| 0.9% |                 74 | `specialized __RawDictionaryStorage.find<A>(_:)`                                                                         | `/tmp/*/profile`                                                                 |
| 0.9% |                 72 | `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)`                                                     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`         |
| 0.8% |                 67 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)`                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`         |
| 0.7% |                 57 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                                   |
| 0.7% |                 57 | `specialized __RawDictionaryStorage.find<A>(_:hashValue:)`                                                               | `/tmp/*/profile`                                                                 |
| 0.6% |                 52 | `TokenSpec.init(_:remapping:recoveryPrecedence:allowAtStartOfLine:)`                                                     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift`            |
| 0.6% |                 49 | `BumpPtrAllocator.allocate(byteCount:alignment:)`                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`     |
| 0.6% |                 48 | `Lexer.LexemeSequence.advance()`                                                                                         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift` |
| 0.5% |                 41 | `Lexer.Cursor.advanceValidatingUTF8Character()`                                                                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`         |
| 0.5% |                 39 | `Unicode.Scalar.testCharacterInfo(_:)`                                                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/CharacterInfo.swift`        |
| 0.4% |                 33 | `specialized ContextualDeclKeyword.init(lexeme:experimentalFeatures:)`                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`         |
| 0.4% |                 31 | `initializeWithCopy for Lexer.LexemeSequence`                                                                            | `/tmp/*/profile`                                                                 |
| 0.4% |                 30 | `BumpPtrAllocator.allocateFromCurrentSlab(_:_:)`                                                                         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`     |
| 0.3% |                 28 | `Parser.consumeAnyToken()`                                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`               |
| 0.3% |                 27 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`        |

##### Standard library

|     % | Wall clock samples | Function                                                                                                                                                                                                       | Location                                    |
| ----: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
|  1.7% |                142 | `Hasher.init(_seed:)`                                                                                                                                                                                          | `/usr/lib/swift/libswiftCore.dylib`         |
|  1.3% |                110 | `swift_beginAccess`                                                                                                                                                                                            | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.9% |                 72 | `<deduplicated_symbol> at 0x6b7f0`                                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.9% |                 72 | `Hasher._finalize()`                                                                                                                                                                                           | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.8% |                 63 | `swift_release`                                                                                                                                                                                                | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.7% |                 61 | `<deduplicated_symbol> at 0x6b7fc`                                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.7% |                 58 | `swift_retain`                                                                                                                                                                                                 | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.4% |                 32 | `swift_endAccess`                                                                                                                                                                                              | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.3% |                 25 | `Hasher._combine(_:)`                                                                                                                                                                                          | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.3% |                 23 | `swift_isUniquelyReferenced_nonNull_native`                                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.3% |                 22 | `specialized Hasher.init(_seed:)`                                                                                                                                                                              | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.1% |                 12 | `swift_allocObject`                                                                                                                                                                                            | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.1% |                  8 | `swift_bridgeObjectRelease`                                                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.1% |                  8 | `swift_deallocClassInstance`                                                                                                                                                                                   | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.1% |                  7 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)`                                                                                                     | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  0.1% |                  5 | `_ContiguousArrayStorage.__deallocating_deinit`                                                                                                                                                                | `/usr/lib/swift/libswiftCore.dylib`         |
| <0.1% |                  4 | `static _DictionaryStorage.allocate(capacity:)`                                                                                                                                                                | `/usr/lib/swift/libswiftCore.dylib`         |
| <0.1% |                  3 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)`                                                                                                                                | `/usr/lib/swift/libswiftCore.dylib`         |
| <0.1% |                  3 | `specialized UnsafeMutablePointer.assign(repeating:count:)`                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib`         |
| <0.1% |                  2 | `swift_task_create_commonImpl(unsigned long, swift::TaskOptionRecord*, swift::TargetMetadata<swift::InProcess> const*, void (swift::AsyncContext* swift_async_context) swiftasynccall*, void*, unsigned long)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### Native

|     % | Wall clock samples | Function                              | Location                                   |
| ----: | -----------------: | ------------------------------------- | ------------------------------------------ |
|  1.7% |                142 | `start_wqthread`                      | `/usr/lib/system/libsystem_pthread.dylib`  |
|  1.2% |                102 | `_platform_memmove`                   | `/usr/lib/system/libsystem_platform.dylib` |
|  0.3% |                 26 | `os_unfair_lock_unlock`               | `/usr/lib/system/libsystem_platform.dylib` |
|  0.3% |                 24 | `_platform_memset`                    | `/usr/lib/system/libsystem_platform.dylib` |
|  0.3% |                 21 | `os_unfair_lock_lock`                 | `/usr/lib/system/libsystem_platform.dylib` |
|  0.2% |                 15 | `_platform_memcmp`                    | `/usr/lib/system/libsystem_platform.dylib` |
|  0.2% |                 14 | `malloc_size`                         | `/usr/lib/system/libsystem_malloc.dylib`   |
|  0.2% |                 13 | `nanov2_malloc_type_zero_on_alloc`    | `/usr/lib/system/libsystem_malloc.dylib`   |
|  0.1% |                 12 | `_nanov2_free`                        | `/usr/lib/system/libsystem_malloc.dylib`   |
|  0.1% |                  8 | `__bzero`                             | `/usr/lib/system/libsystem_platform.dylib` |
|  0.1% |                  7 | `small_free_list_remove_ptr_no_clear` | `/usr/lib/system/libsystem_malloc.dylib`   |
|  0.1% |                  7 | `nanov2_size`                         | `/usr/lib/system/libsystem_malloc.dylib`   |
|  0.1% |                  6 | `_free`                               | `/usr/lib/system/libsystem_malloc.dylib`   |
|  0.1% |                  5 | `malloc_type_malloc`                  | `/usr/lib/system/libsystem_malloc.dylib`   |
|  0.1% |                  5 | `objc_autoreleasePoolPop`             | `/usr/lib/libobjc.A.dylib`                 |
| <0.1% |                  4 | `tiny_malloc_from_free_list`          | `/usr/lib/system/libsystem_malloc.dylib`   |
| <0.1% |                  4 | `small_free_list_add_ptr`             | `/usr/lib/system/libsystem_malloc.dylib`   |
| <0.1% |                  4 | `madvise`                             | `/usr/lib/system/libsystem_kernel.dylib`   |
| <0.1% |                  2 | `objc_autoreleasePoolPush`            | `/usr/lib/libobjc.A.dylib`                 |
| <0.1% |                  2 | `malloc_type_posix_memalign`          | `/usr/lib/system/libsystem_malloc.dylib`   |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Location                                                                     |
| ----: | -----------------: | ---------------------------------------------------------------------------- |
| 28.3% |                 49 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:433` |
| 13.3% |                 23 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:513` |
|  7.5% |                 13 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:428` |
|  6.9% |                 12 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:445` |
|  6.4% |                 11 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:436` |

##### `Lexer.Cursor.lexTrivia(mode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Location                                                                      |
| ----: | -----------------: | ----------------------------------------------------------------------------- |
| 44.4% |                 64 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1175` |
| 18.8% |                 27 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1155` |
|  9.7% |                 14 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1204` |
|  7.6% |                 11 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1173` |
|  2.8% |                  4 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1273` |

##### `specialized Keyword.init(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift`)

|     % | Wall clock samples | Location                                                                          |
| ----: | -----------------: | --------------------------------------------------------------------------------- |
| 19.7% |                 28 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift:276` |
| 16.9% |                 24 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift:382` |
| 12.7% |                 18 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift:228` |
|  6.3% |                  9 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift:247` |
|  6.3% |                  9 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift:650` |

##### `SyntaxDataArena.createLayoutDataImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`)

|     % | Wall clock samples | Location                                                               |
| ----: | -----------------: | ---------------------------------------------------------------------- |
| 44.7% |                 55 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift:468` |
| 18.7% |                 23 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift:472` |
|  8.1% |                 10 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift:465` |
|  6.5% |                  8 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift:473` |
|  5.7% |                  7 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift:460` |

##### `Lexer.Cursor.lexIdentifier()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Location                                                                      |
| ----: | -----------------: | ----------------------------------------------------------------------------- |
| 76.7% |                 79 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:2020` |
| 12.6% |                 13 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:2016` |
|  4.9% |                  5 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:2014` |
|  1.9% |                  2 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:2025` |
|  1.0% |                  1 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:2022` |

##### `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

|      % | Wall clock samples | Location                                                                     |
| -----: | -----------------: | ---------------------------------------------------------------------------- |
| 100.0% |                 72 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift:389` |

##### `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Location                                                                      |
| ----: | -----------------: | ----------------------------------------------------------------------------- |
| 25.4% |                 17 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1013` |
| 16.4% |                 11 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:932`  |
| 14.9% |                 10 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:993`  |
|  4.5% |                  3 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:928`  |
|  3.0% |                  2 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:996`  |

##### `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`)

|     % | Wall clock samples | Location                         |
| ----: | -----------------: | -------------------------------- |
| 87.7% |                 50 | `./Sources/profile/main.swift:9` |
| 12.3% |                  7 | `./Sources/profile/main.swift:8` |

##### `TokenSpec.init(_:remapping:recoveryPrecedence:allowAtStartOfLine:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift`)

|     % | Wall clock samples | Location                                                                  |
| ----: | -----------------: | ------------------------------------------------------------------------- |
| 53.8% |                 28 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift:112` |
| 21.2% |                 11 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift:101` |
| 13.5% |                  7 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift:110` |

##### `BumpPtrAllocator.allocate(byteCount:alignment:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`)

|     % | Wall clock samples | Location                                                                         |
| ----: | -----------------: | -------------------------------------------------------------------------------- |
| 24.5% |                 12 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift:130` |
| 24.5% |                 12 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift:99`  |
|  8.2% |                  4 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift:107` |

##### `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`)

|     % | Wall clock samples | Location                                                                            |
| ----: | -----------------: | ----------------------------------------------------------------------------------- |
| 62.5% |                 30 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift:83` |
| 25.0% |                 12 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift:76` |
| 10.4% |                  5 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift:82` |
|  2.1% |                  1 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift:75` |

##### `Lexer.Cursor.advanceValidatingUTF8Character()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|      % | Wall clock samples | Location                                                                     |
| -----: | -----------------: | ---------------------------------------------------------------------------- |
| 100.0% |                 41 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:848` |

##### `Unicode.Scalar.testCharacterInfo(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/CharacterInfo.swift`)

|     % | Wall clock samples | Location                                                                      |
| ----: | -----------------: | ----------------------------------------------------------------------------- |
| 43.6% |                 17 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/CharacterInfo.swift:102` |
| 35.9% |                 14 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/CharacterInfo.swift:72`  |

##### `specialized ContextualDeclKeyword.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

|      % | Wall clock samples | Location                                                                     |
| -----: | -----------------: | ---------------------------------------------------------------------------- |
| 100.0% |                 33 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift:207` |

##### `BumpPtrAllocator.allocateFromCurrentSlab(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`)

|     % | Wall clock samples | Location                                                                        |
| ----: | -----------------: | ------------------------------------------------------------------------------- |
| 26.7% |                  8 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift:85` |
| 10.0% |                  3 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift:81` |
|  6.7% |                  2 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift:91` |

##### `Parser.consumeAnyToken()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`)

|     % | Wall clock samples | Location                                                               |
| ----: | -----------------: | ---------------------------------------------------------------------- |
| 39.3% |                 11 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift:379` |
| 32.1% |                  9 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift:378` |
| 28.6% |                  8 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift:377` |

##### `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`)

|     % | Wall clock samples | Location                                                                      |
| ----: | -----------------: | ----------------------------------------------------------------------------- |
| 25.9% |                  7 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift:801` |
|  7.4% |                  2 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift:800` |
|  3.7% |                  1 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift:790` |
|  3.7% |                  1 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift:812` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__workq_kernreturn` (`/usr/lib/system/libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                                      | Location                                  |
| ----: | -----------------: | ------------------------------------------- | ----------------------------------------- |
| 99.1% |              3,774 | `_pthread_wqthread`                         | `/usr/lib/system/libsystem_pthread.dylib` |
|  0.9% |                 33 | `_pthread_workqueue_add_cooperativethreads` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `mach_msg2_trap` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller               | Location                                 |
| -----: | -----------------: | -------------------- | ---------------------------------------- |
| 100.0% |                994 | `mach_msg2_internal` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Caller                                                                 | Location                                                                         |
| ----: | -----------------: | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 79.2% |                137 | `Lexer.LexemeSequence.advance()`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift` |
|  7.5% |                 13 | `Parser.consumeAnyToken()`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`               |
|  3.5% |                  6 | `Parser.parseTupleExpression(pattern:)`                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`          |
|  3.5% |                  6 | `Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`          |
|  3.5% |                  6 | `Parser.Lookahead.canParseArgumentLabelList()`                         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`                |

##### `Lexer.Cursor.lexTrivia(mode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Caller                                                      | Location                                                                         |
| ----: | -----------------: | ----------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 93.8% |                135 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`         |
|  6.3% |                  9 | `Lexer.LexemeSequence.advance()`                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift` |

##### `specialized Keyword.init(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift`)

|     % | Wall clock samples | Caller                                                                     | Location                                                                 |
| ----: | -----------------: | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 31.7% |                 45 | `Lexer.Cursor.lexIdentifier()`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |
|  9.9% |                 14 | `specialized CanBeStatementStart.init(lexeme:experimentalFeatures:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift` |
|  7.7% |                 11 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)`                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`     |
|  4.9% |                  7 | `specialized ExpressionModifierKeyword.init(lexeme:experimentalFeatures:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift` |
|  4.9% |                  7 | `specialized PureDeclarationKeyword.init(lexeme:experimentalFeatures:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift` |

##### `Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                           | Location                       |
| ----: | -----------------: | ------------------------------------------------ | ------------------------------ |
| 72.5% |                103 | `KindCounter.visitAny(_:)`                       | `./Sources/profile/main.swift` |
| 27.5% |                 39 | `specialized __RawDictionaryStorage.find<A>(_:)` | `/tmp/*/profile`               |

##### `SyntaxDataArena.createLayoutDataImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`)

|     % | Wall clock samples | Caller                                               | Location                                                                            |
| ----: | -----------------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 95.9% |                118 | `Syntax.layoutBuffer.getter`                         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                  |
|  0.8% |                  1 | `SyntaxVisitor.visitMemberAccessExprSyntaxImpl(_:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  0.8% |                  1 | `SyntaxVisitor.visitDeclModifierSyntaxImpl(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  0.8% |                  1 | `SyntaxVisitor.visitDeclModifierListSyntaxImpl(_:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  0.8% |                  1 | `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `swift_beginAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                                   | Location                                                                     |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| 31.8% |                 35 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                               |
| 29.1% |                 32 | `SyntaxDataArena.createLayoutDataImpl(_:)`                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`           |
|  8.2% |                  9 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`    |
|  6.4% |                  7 | `BumpPtrAllocator.startNewSlab()`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |
|  4.5% |                  5 | `RawSwitchCaseLabelSyntax.init(_:caseKeyword:_:caseItems:_:colon:_:arena:)`                                              | `/tmp/*/profile`                                                             |

##### `Lexer.Cursor.lexIdentifier()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Caller                                                                     | Location                                                                 |
| ----: | -----------------: | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 98.1% |                101 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |
|  1.9% |                  2 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)`                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |

##### `_platform_memmove` (`/usr/lib/system/libsystem_platform.dylib`)

|     % | Wall clock samples | Caller                                                                                         | Location                                                                       |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 19.6% |                 20 | `Parser.parseSequenceExpressionElement(flavor:pattern:)`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`        |
| 17.6% |                 18 | `Parser.parseIdentifierExpression(flavor:)`                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`        |
| 11.8% |                 12 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                               |
|  9.8% |                 10 | `ParsingRawSyntaxArena.internSourceBuffer(_:)`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxArena.swift` |
|  9.8% |                 10 | `Parser.parseMisplacedSpecifiers()`                                                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parameters.swift`         |

##### `specialized __RawDictionaryStorage.find<A>(_:)` (`/tmp/*/profile`)

|     % | Wall clock samples | Caller                                                       | Location                       |
| ----: | -----------------: | ------------------------------------------------------------ | ------------------------------ |
| 85.1% |                 63 | `KindCounter.visitAny(_:)`                                   | `./Sources/profile/main.swift` |
| 14.9% |                 11 | `specialized _NativeDictionary.setValue(_:forKey:isUnique:)` | `/tmp/*/profile`               |

##### `<deduplicated_symbol> at 0x6b7f0` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller              | Location                            |
| ----: | -----------------: | ------------------- | ----------------------------------- |
| 59.7% |                 43 | `swift_endAccess`   | `/usr/lib/swift/libswiftCore.dylib` |
| 40.3% |                 29 | `swift_beginAccess` | `/usr/lib/swift/libswiftCore.dylib` |

##### `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

|     % | Wall clock samples | Caller                                                                                      | Location                                                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 72.2% |                 52 | `specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 27.8% |                 20 | `Parser.parseDeclModifierList()`                                                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Modifiers.swift`    |

##### `Hasher._finalize()` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                       | Location         |
| ----: | -----------------: | ---------------------------------------------------------------------------- | ---------------- |
| 93.1% |                 67 | `specialized __RawDictionaryStorage.find<A>(_:)`                             | `/tmp/*/profile` |
|  6.9% |                  5 | `specialized _NativeDictionary._copyOrMoveAndResize(capacity:moveElements:)` | `/tmp/*/profile` |

##### `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Caller                                                      | Location                                                                         |
| ----: | -----------------: | ----------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 98.5% |                 66 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`         |
|  1.5% |                  1 | `Lexer.LexemeSequence.advance()`                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift` |

##### `swift_release` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                         | Location                                                                   |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 55.6% |                 35 | `SyntaxProtocol.kind.getter`                                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxProtocol.swift` |
| 28.6% |                 18 | `outlined destroy of Parser.Lookahead`                                                         | `/tmp/*/profile`                                                           |
|  6.3% |                  4 | `Parser.parseSequenceExpression(flavor:pattern:)`                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`    |
|  6.3% |                  4 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`       |
|  1.6% |                  1 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                           |

##### `<deduplicated_symbol> at 0x6b7fc` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                                   | Location                                                                                      |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| 77.0% |                 47 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                                                |
|  9.8% |                  6 | `SyntaxDataArena.createLayoutDataImpl(_:)`                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                            |
|  4.9% |                  3 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                                              |
|  3.3% |                  2 | `RawMemberAccessExprSyntax.init(_:base:_:period:_:declName:_:arena:)`                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |
|  1.6% |                  1 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`                     |

##### `swift_retain` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                   | Location                                                                   |
| ----: | -----------------: | -------------------------------------------------------- | -------------------------------------------------------------------------- |
| 60.3% |                 35 | `0xfea5c`                                                | `/tmp/*/profile`                                                           |
| 22.4% |                 13 | `initializeWithCopy for Lexer.LexemeSequence`            | `/tmp/*/profile`                                                           |
| 12.1% |                  7 | `Parser.parseStringLiteral()`                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/StringLiterals.swift` |
|  1.7% |                  1 | `Parser.parseMemberBlockItem()`                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`   |
|  1.7% |                  1 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`       |

##### `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`)

|     % | Wall clock samples | Caller                                              | Location                                                                            |
| ----: | -----------------: | --------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 36.8% |                 21 | `SyntaxVisitor.visitTokenSyntaxImpl(_:)`            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 17.5% |                 10 | `SyntaxVisitor.visitLabeledExprSyntaxImpl(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 14.0% |                  8 | `SyntaxVisitor.visitKeyPathComponentSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  8.8% |                  5 | `SyntaxVisitor.visitMemberAccessExprSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  5.3% |                  3 | `SyntaxVisitor.visitVariableDeclSyntaxImpl(_:)`     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `specialized __RawDictionaryStorage.find<A>(_:hashValue:)` (`/tmp/*/profile`)

|     % | Wall clock samples | Caller                                                       | Location                       |
| ----: | -----------------: | ------------------------------------------------------------ | ------------------------------ |
| 89.5% |                 51 | `KindCounter.visitAny(_:)`                                   | `./Sources/profile/main.swift` |
| 10.5% |                  6 | `specialized _NativeDictionary.setValue(_:forKey:isUnique:)` | `/tmp/*/profile`               |

##### `TokenSpec.init(_:remapping:recoveryPrecedence:allowAtStartOfLine:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift`)

|     % | Wall clock samples | Caller                                                                 | Location                                                                 |
| ----: | -----------------: | ---------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 50.0% |                 26 | `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift` |
| 50.0% |                 26 | `specialized ContextualDeclKeyword.init(lexeme:experimentalFeatures:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift` |

##### `BumpPtrAllocator.allocate(byteCount:alignment:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`)

|     % | Wall clock samples | Caller                                                                                                                   | Location                                                                              |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| 40.8% |                 20 | `RawSyntaxArena.allocateRawSyntaxBuffer(count:)`                                                                         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxArena.swift`        |
| 12.2% |                  6 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`             |
| 10.2% |                  5 | `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)`                                          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift` |
| 10.2% |                  5 | `SyntaxDataArena.createLayoutDataImpl(_:)`                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                    |
|  8.2% |                  4 | `Syntax.layoutBuffer.getter`                                                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                    |

##### `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`)

|     % | Wall clock samples | Caller                                 | Location                                                               |
| ----: | -----------------: | -------------------------------------- | ---------------------------------------------------------------------- |
| 50.0% |                 24 | `Parser.consumeAnyToken()`             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`     |
| 10.4% |                  5 | `Parser.parseDeclReferenceExpr(_:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`      |
|  8.3% |                  4 | `Parser.parseFunctionParameter()`      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parameters.swift` |
|  6.3% |                  3 | `Parser.parseArgumentLabel()`          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`      |
|  6.3% |                  3 | `Parser.Lookahead.skip(initialState:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lookahead.swift`  |

##### `Lexer.Cursor.advanceValidatingUTF8Character()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Caller                                                                                 | Location                                                                 |
| ----: | -----------------: | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 87.8% |                 36 | `Lexer.Cursor.lexIdentifier()`                                                         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |
|  9.8% |                  4 | `Lexer.Cursor.lexOperatorIdentifier(sourceBufferStart:preferRegexOverBinaryOperator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |
|  2.4% |                  1 | `Lexer.Cursor.lexCharacterInStringLiteral(stringLiteralKind:delimiterLength:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |

##### `Unicode.Scalar.testCharacterInfo(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/CharacterInfo.swift`)

|     % | Wall clock samples | Caller                                                                     | Location                                                                 |
| ----: | -----------------: | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 94.9% |                 37 | `Lexer.Cursor.lexIdentifier()`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |
|  5.1% |                  2 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |

##### `specialized ContextualDeclKeyword.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

|      % | Wall clock samples | Caller                                                                                      | Location                                                                 |
| -----: | -----------------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |                 33 | `specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `swift_endAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                                   | Location                                                                     |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| 37.5% |                 12 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                             |
| 12.5% |                  4 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`    |
| 12.5% |                  4 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                               |
|  9.4% |                  3 | `Parser.parseSwitchCase()`                                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`      |
|  6.3% |                  2 | `BumpPtrAllocator.deinit`                                                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |

##### `initializeWithCopy for Lexer.LexemeSequence` (`/tmp/*/profile`)

|     % | Wall clock samples | Caller                                                                                      | Location                                                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 93.5% |                 29 | `outlined init with copy of Lexer.LexemeSequence`                                           | `/tmp/*/profile`                                                         |
|  6.5% |                  2 | `specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `BumpPtrAllocator.allocateFromCurrentSlab(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`)

|      % | Wall clock samples | Caller                                            | Location                                                                     |
| -----: | -----------------: | ------------------------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |                 30 | `BumpPtrAllocator.allocate(byteCount:alignment:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |

##### `Parser.consumeAnyToken()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`)

|     % | Wall clock samples | Caller                                                    | Location                                                                |
| ----: | -----------------: | --------------------------------------------------------- | ----------------------------------------------------------------------- |
| 25.0% |                  7 | `Parser.parseDeclReferenceExpr(_:)`                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`       |
| 25.0% |                  7 | `Parser.parseTypeIdentifier()`                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Types.swift`       |
| 14.3% |                  4 | `Parser.expect(_:)`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`      |
| 10.7% |                  3 | `Parser.parsePattern()`                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Patterns.swift`    |
|  7.1% |                  2 | `Parser.parseSequenceExpressionOperator(flavor:pattern:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |

##### `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`)

|     % | Wall clock samples | Caller                                                                                                                                               | Location                                                                                      |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 29.6% |                  8 | `RawDeclModifierListSyntax.init(elements:arena:)`                                                                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesD.swift`     |
| 14.8% |                  4 | `RawFunctionCallExprSyntax.init<A>(_:calledExpression:_:leftParen:_:arguments:_:rightParen:_:trailingClosure:_:additionalTrailingClosures:_:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesEF.swift`    |
|  7.4% |                  2 | `RawLabeledExprListSyntax.init(elements:arena:)`                                                                                                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |
|  3.7% |                  1 | `RawReturnClauseSyntax.init<A>(_:arrow:_:type:_:arena:)`                                                                                             | `/tmp/*/profile`                                                                              |
|  3.7% |                  1 | `RawLabeledExprSyntax.init<A>(_:label:_:colon:_:expression:_:trailingComma:_:arena:)`                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |

##### `os_unfair_lock_unlock` (`/usr/lib/system/libsystem_platform.dylib`)

|      % | Wall clock samples | Caller                       | Location                                                           |
| -----: | -----------------: | ---------------------------- | ------------------------------------------------------------------ |
| 100.0% |                 26 | `Syntax.layoutBuffer.getter` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift` |

##### `Hasher._combine(_:)` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                       | Location         |
| ----: | -----------------: | ---------------------------------------------------------------------------- | ---------------- |
| 88.0% |                 22 | `specialized __RawDictionaryStorage.find<A>(_:)`                             | `/tmp/*/profile` |
| 12.0% |                  3 | `specialized _NativeDictionary._copyOrMoveAndResize(capacity:moveElements:)` | `/tmp/*/profile` |

##### `_platform_memset` (`/usr/lib/system/libsystem_platform.dylib`)

|     % | Wall clock samples | Caller                                                                                            | Location                                                                                   |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 20.8% |                  5 | `tiny_malloc_should_clear`                                                                        | `/usr/lib/system/libsystem_malloc.dylib`                                                   |
| 16.7% |                  4 | `nanov2_malloc_type_zero_on_alloc`                                                                | `/usr/lib/system/libsystem_malloc.dylib`                                                   |
| 12.5% |                  3 | `RawIdentifierTypeSyntax.init(_:name:_:genericArgumentClause:_:arena:)`                           | `/tmp/*/profile`                                                                           |
| 12.5% |                  3 | `partial apply for closure #1 in RawInheritedTypeSyntax.init<A>(_:type:_:trailingComma:_:arena:)` | `/tmp/*/profile`                                                                           |
|  8.3% |                  2 | `RawFunctionSignatureSyntax.init(_:parameterClause:_:effectSpecifiers:_:returnClause:_:arena:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesEF.swift` |

##### `swift_isUniquelyReferenced_nonNull_native` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                     | Location                                                                               |
| ----: | -----------------: | ---------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 43.5% |                 10 | `KindCounter.visitAny(_:)`                                 | `./Sources/profile/main.swift`                                                         |
| 39.1% |                  9 | `Parser.parsePresentArgumentLabelList()`                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`                      |
| 17.4% |                  4 | `Parser.registerNodeForIncrementalParse(node:startToken:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/IncrementalParseTransition.swift` |

##### `specialized Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller                | Location                            |
| -----: | -----------------: | --------------------- | ----------------------------------- |
| 100.0% |                 22 | `Hasher.init(_seed:)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `os_unfair_lock_lock` (`/usr/lib/system/libsystem_platform.dylib`)

|      % | Wall clock samples | Caller                       | Location                                                           |
| -----: | -----------------: | ---------------------------- | ------------------------------------------------------------------ |
| 100.0% |                 21 | `Syntax.layoutBuffer.getter` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift` |

##### `_platform_memcmp` (`/usr/lib/system/libsystem_platform.dylib`)

|      % | Wall clock samples | Caller                     | Location                                                               |
| -----: | -----------------: | -------------------------- | ---------------------------------------------------------------------- |
| 100.0% |                 15 | `SyntaxText.hasPrefix(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxText.swift` |

##### `malloc_size` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Caller                                                                                                   | Location         |
| ----: | -----------------: | -------------------------------------------------------------------------------------------------------- | ---------------- |
| 92.9% |                 13 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)`           | `/tmp/*/profile` |
|  7.1% |                  1 | `specialized _ContiguousArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile` |

##### `nanov2_malloc_type_zero_on_alloc` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Caller                                                                          | Location                            |
| ----: | -----------------: | ------------------------------------------------------------------------------- | ----------------------------------- |
| 69.2% |                  9 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib` |
| 30.8% |                  4 | `swift_allocObject`                                                             | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_allocObject` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                   | Location                                                                |
| ----: | -----------------: | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 33.3% |                  4 | `Parser.Lookahead.skip(initialState:)`                                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lookahead.swift`   |
| 25.0% |                  3 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)`           | `/tmp/*/profile`                                                        |
| 25.0% |                  3 | `specialized _ContiguousArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                        |
|  8.3% |                  1 | `Parser.parseSequenceExpression(flavor:pattern:)`                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |
|  8.3% |                  1 | `static _DictionaryStorage.resize(original:capacity:move:)`                                              | `/usr/lib/swift/libswiftCore.dylib`                                     |

##### `_nanov2_free` (`/usr/lib/system/libsystem_malloc.dylib`)

|      % | Wall clock samples | Caller                   | Location                            |
| -----: | -----------------: | ------------------------ | ----------------------------------- |
| 100.0% |                 12 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_bridgeObjectRelease` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                         | Location                                                                 |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 37.5% |                  3 | `Parser.parseSequenceExpression(flavor:pattern:)`                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |
| 37.5% |                  3 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                         |
| 12.5% |                  1 | `specialized Parser.parseEffectSpecifiers<A>(_:)`                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Specifiers.swift`   |
| 12.5% |                  1 | `Lexer.Cursor.lexStringQuote(matchingOpening:leadingDelimiterLength:)`                         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |

##### `swift_deallocClassInstance` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller                   | Location                            |
| -----: | -----------------: | ------------------------ | ----------------------------------- |
| 100.0% |                  8 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `__bzero` (`/usr/lib/system/libsystem_platform.dylib`)

|     % | Wall clock samples | Caller                                                                                          | Location                                                                                      |
| ----: | -----------------: | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 50.0% |                  4 | `RawIdentifierTypeSyntax.init(_:name:_:genericArgumentClause:_:arena:)`                         | `/tmp/*/profile`                                                                              |
| 25.0% |                  2 | `RawReturnStmtSyntax.init(_:returnKeyword:_:expression:_:arena:)`                               | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesQRS.swift`   |
| 12.5% |                  1 | `RawMemberAccessExprSyntax.init(_:base:_:period:_:declName:_:arena:)`                           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |
| 12.5% |                  1 | `partial apply for closure #1 in RawMemberBlockItemSyntax.init<A>(_:decl:_:semicolon:_:arena:)` | `/tmp/*/profile`                                                                              |

##### `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller                                                     | Location                                    |
| -----: | -----------------: | ---------------------------------------------------------- | ------------------------------------------- |
| 100.0% |                  7 | `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `small_free_list_remove_ptr_no_clear` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Caller                        | Location                                 |
| ----: | -----------------: | ----------------------------- | ---------------------------------------- |
| 57.1% |                  4 | `small_malloc_from_free_list` | `/usr/lib/system/libsystem_malloc.dylib` |
| 42.9% |                  3 | `free_small`                  | `/usr/lib/system/libsystem_malloc.dylib` |

##### `nanov2_size` (`/usr/lib/system/libsystem_malloc.dylib`)

|      % | Wall clock samples | Caller        | Location                                 |
| -----: | -----------------: | ------------- | ---------------------------------------- |
| 100.0% |                  7 | `malloc_size` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `_free` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Caller                    | Location                                                                     |
| ----: | -----------------: | ------------------------- | ---------------------------------------------------------------------------- |
| 66.7% |                  4 | `_swift_release_dealloc`  | `/usr/lib/swift/libswiftCore.dylib`                                          |
| 33.3% |                  2 | `BumpPtrAllocator.deinit` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |

##### `_ContiguousArrayStorage.__deallocating_deinit` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller                   | Location                            |
| -----: | -----------------: | ------------------------ | ----------------------------------- |
| 100.0% |                  5 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `malloc_type_malloc` (`/usr/lib/system/libsystem_malloc.dylib`)

|      % | Wall clock samples | Caller                                                                          | Location                            |
| -----: | -----------------: | ------------------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |                  5 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `objc_autoreleasePoolPop` (`/usr/lib/libobjc.A.dylib`)

|      % | Wall clock samples | Caller                                                                                                     | Location                                    |
| -----: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 100.0% |                  5 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `static _DictionaryStorage.allocate(capacity:)` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller                                                      | Location                            |
| -----: | -----------------: | ----------------------------------------------------------- | ----------------------------------- |
| 100.0% |                  4 | `static _DictionaryStorage.resize(original:capacity:move:)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `tiny_malloc_from_free_list` (`/usr/lib/system/libsystem_malloc.dylib`)

|      % | Wall clock samples | Caller                     | Location                                 |
| -----: | -----------------: | -------------------------- | ---------------------------------------- |
| 100.0% |                  4 | `tiny_malloc_should_clear` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `small_free_list_add_ptr` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Caller                        | Location                                 |
| ----: | -----------------: | ----------------------------- | ---------------------------------------- |
| 75.0% |                  3 | `small_malloc_from_free_list` | `/usr/lib/system/libsystem_malloc.dylib` |
| 25.0% |                  1 | `free_small`                  | `/usr/lib/system/libsystem_malloc.dylib` |

##### `madvise` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller                  | Location                                 |
| -----: | -----------------: | ----------------------- | ---------------------------------------- |
| 100.0% |                  4 | `<deduplicated_symbol>` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller              | Location                            |
| -----: | -----------------: | ------------------- | ----------------------------------- |
| 100.0% |                  3 | `swift_allocObject` | `/usr/lib/swift/libswiftCore.dylib` |

##### `specialized UnsafeMutablePointer.assign(repeating:count:)` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller                                                | Location                            |
| -----: | -----------------: | ----------------------------------------------------- | ----------------------------------- |
| 100.0% |                  3 | `static _DictionaryStorage.allocate(scale:age:seed:)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_task_create_commonImpl(unsigned long, swift::TaskOptionRecord*, swift::TargetMetadata<swift::InProcess> const*, void (swift::AsyncContext* swift_async_context) swiftasynccall*, void*, unsigned long)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller           | Location                       |
| -----: | -----------------: | ---------------- | ------------------------------ |
| 100.0% |                  2 | `closure #2 in ` | `./Sources/profile/main.swift` |

##### `objc_autoreleasePoolPush` (`/usr/lib/libobjc.A.dylib`)

|     % | Wall clock samples | Caller                                        | Location                                                                        |
| ----: | -----------------: | --------------------------------------------- | ------------------------------------------------------------------------------- |
| 50.0% |                  1 | `_CFAutoreleasePoolPush`                      | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| 50.0% |                  1 | `_dispatch_last_resort_autorelease_pool_push` | `/usr/lib/system/libdispatch.dylib`                                             |

##### `malloc_type_posix_memalign` (`/usr/lib/system/libsystem_malloc.dylib`)

|      % | Wall clock samples | Caller            | Location                            |
| -----: | -----------------: | ----------------- | ----------------------------------- |
| 100.0% |                  2 | `swift_slowAlloc` | `/usr/lib/swift/libswiftCore.dylib` |

### Total wall clock samples

Functions with the most samples collected within the function and its callees.

|     % | Wall clock samples | Function                                                                                                    | Location                                                                                   |
| ----: | -----------------: | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 48.7% |              4,036 | `start_wqthread`                                                                                            | `/usr/lib/system/libsystem_pthread.dylib`                                                  |
| 47.0% |              3,894 | `_pthread_wqthread`                                                                                         | `/usr/lib/system/libsystem_pthread.dylib`                                                  |
| 45.9% |              3,807 | `__workq_kernreturn`                                                                                        | `/usr/lib/system/libsystem_kernel.dylib`                                                   |
| 40.2% |              3,332 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)`                                         | `/usr/lib/swift/libswift_Concurrency.dylib`                                                |
| 40.0% |              3,313 | `partial apply for closure #2 in closure #2 in `                                                            | `/tmp/*/profile`                                                                           |
| 39.9% |              3,311 | `countNodes(in:)`                                                                                           | `./Sources/profile/main.swift`                                                             |
| 39.9% |              3,311 | `closure #2 in closure #2 in `                                                                              | `./Sources/profile/main.swift`                                                             |
| 39.9% |              3,311 | `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)`                   | `/tmp/*/profile`                                                                           |
| 39.9% |              3,311 | `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` | `/tmp/*/profile`                                                                           |
| 27.2% |              2,253 | `static Parser.parse(source:)`                                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`                |
| 27.0% |              2,238 | `static SourceFileSyntax.parse(from:)`                                                                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift` |
| 27.0% |              2,234 | `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)`                              | `/tmp/*/profile`                                                                           |
| 26.9% |              2,232 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)`                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                       |
| 26.9% |              2,229 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                       |
| 26.4% |              2,187 | `Parser.parseDeclaration(in:)`                                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
| 23.0% |              1,903 | `Parser.parseMemberDeclList()`                                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
| 22.9% |              1,896 | `Parser.parseMemberBlockItem()`                                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
| 17.7% |              1,469 | `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)`                             | `/tmp/*/profile`                                                                           |
| 17.4% |              1,445 | `Parser.parseMemberBlock(introducer:)`                                                                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
| 15.1% |              1,252 | `Parser.parseOptionalCodeBlock(allowInitDecl:)`                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                       |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Idle

|     % | Wall clock samples | Function             | Location                                 |
| ----: | -----------------: | -------------------- | ---------------------------------------- |
| 45.9% |              3,807 | `__workq_kernreturn` | `/usr/lib/system/libsystem_kernel.dylib` |
| 12.0% |                994 | `mach_msg2_trap`     | `/usr/lib/system/libsystem_kernel.dylib` |

##### Ours

|     % | Wall clock samples | Function                                                                                                    | Location                                                                                   |
| ----: | -----------------: | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 40.0% |              3,313 | `partial apply for closure #2 in closure #2 in `                                                            | `/tmp/*/profile`                                                                           |
| 39.9% |              3,311 | `countNodes(in:)`                                                                                           | `./Sources/profile/main.swift`                                                             |
| 39.9% |              3,311 | `closure #2 in closure #2 in `                                                                              | `./Sources/profile/main.swift`                                                             |
| 39.9% |              3,311 | `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)`                   | `/tmp/*/profile`                                                                           |
| 39.9% |              3,311 | `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` | `/tmp/*/profile`                                                                           |
| 27.2% |              2,253 | `static Parser.parse(source:)`                                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`                |
| 27.0% |              2,238 | `static SourceFileSyntax.parse(from:)`                                                                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift` |
| 27.0% |              2,234 | `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)`                              | `/tmp/*/profile`                                                                           |
| 26.9% |              2,232 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)`                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                       |
| 26.9% |              2,229 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                       |
| 26.4% |              2,187 | `Parser.parseDeclaration(in:)`                                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
| 23.0% |              1,903 | `Parser.parseMemberDeclList()`                                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
| 22.9% |              1,896 | `Parser.parseMemberBlockItem()`                                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
| 17.7% |              1,469 | `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)`                             | `/tmp/*/profile`                                                                           |
| 17.4% |              1,445 | `Parser.parseMemberBlock(introducer:)`                                                                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
| 15.1% |              1,252 | `Parser.parseOptionalCodeBlock(allowInitDecl:)`                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                       |
| 12.7% |              1,050 | `Parser.parseSequenceExpression(flavor:pattern:)`                                                           | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`                    |
| 12.4% |              1,030 | `SyntaxVisitor.walk<A>(_:)`                                                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
| 12.4% |              1,029 | `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)`                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |
| 12.4% |              1,027 | `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)`                                                            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`        |

##### Standard library

|     % | Wall clock samples | Function                                                                                                                                                                             | Location                                    |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| 40.2% |              3,332 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)`                                                                                                                  | `/usr/lib/swift/libswift_Concurrency.dylib` |
| 11.0% |                913 | `CFMainExecutor.run()`                                                                                                                                                               | `/usr/lib/swift/libswift_Concurrency.dylib` |
| 11.0% |                913 | `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor`                                                                                                     | `/usr/lib/swift/libswift_Concurrency.dylib` |
| 11.0% |                913 | `swift_task_asyncMainDrainQueueImpl`                                                                                                                                                 | `/usr/lib/swift/libswift_Concurrency.dylib` |
| 11.0% |                913 | `swift_task_asyncMainDrainQueue`                                                                                                                                                     | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  2.0% |                164 | `Hasher.init(_seed:)`                                                                                                                                                                | `/usr/lib/swift/libswiftCore.dylib`         |
|  1.7% |                139 | `swift_beginAccess`                                                                                                                                                                  | `/usr/lib/swift/libswiftCore.dylib`         |
|  1.4% |                114 | `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)`                                                                                                             | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  1.3% |                105 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)`                                                                           | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  1.3% |                105 | `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)`                                                                                                                           | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  1.1% |                 88 | `_swift_task_enqueueOnExecutor`                                                                                                                                                      | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  0.9% |                 75 | `swift_endAccess`                                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.9% |                 72 | `<deduplicated_symbol> at 0x6b7f0`                                                                                                                                                   | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.9% |                 72 | `Hasher._finalize()`                                                                                                                                                                 | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.8% |                 69 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.8% |                 65 | `_swift_release_dealloc`                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.8% |                 63 | `swift_release`                                                                                                                                                                      | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.7% |                 61 | `<deduplicated_symbol> at 0x6b7fc`                                                                                                                                                   | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.7% |                 58 | `swift_retain`                                                                                                                                                                       | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.6% |                 50 | `swift_allocObject`                                                                                                                                                                  | `/usr/lib/swift/libswiftCore.dylib`         |

##### Native

|     % | Wall clock samples | Function                                    | Location                                                                        |
| ----: | -----------------: | ------------------------------------------- | ------------------------------------------------------------------------------- |
| 48.7% |              4,036 | `start_wqthread`                            | `/usr/lib/system/libsystem_pthread.dylib`                                       |
| 47.0% |              3,894 | `_pthread_wqthread`                         | `/usr/lib/system/libsystem_pthread.dylib`                                       |
| 12.0% |                995 | `mach_msg2_internal`                        | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| 12.0% |                995 | `mach_msg_overwrite`                        | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| 12.0% |                995 | `mach_msg`                                  | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| 11.0% |                913 | `__CFRunLoopRun`                            | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| 11.0% |                913 | `_CFRunLoopRunSpecificWithOptions`          | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| 11.0% |                913 | `CFRunLoopRun`                              | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| 11.0% |                913 | `start`                                     | `/usr/lib/dyld`                                                                 |
| 10.9% |                907 | `__CFRunLoopServiceMachPort`                | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
|  1.4% |                120 | `_dispatch_worker_thread2`                  | `/usr/lib/system/libdispatch.dylib`                                             |
|  1.4% |                118 | `_dispatch_root_queue_drain`                | `/usr/lib/system/libdispatch.dylib`                                             |
|  1.2% |                102 | `_platform_memmove`                         | `/usr/lib/system/libsystem_platform.dylib`                                      |
|  1.1% |                 88 | `_dispatch_send_wakeup_runloop_thread`      | `/usr/lib/system/libdispatch.dylib`                                             |
|  1.1% |                 88 | `_dispatch_runloop_queue_poke`              | `/usr/lib/system/libdispatch.dylib`                                             |
|  0.4% |                 33 | `_pthread_workqueue_add_cooperativethreads` | `/usr/lib/system/libsystem_pthread.dylib`                                       |
|  0.4% |                 33 | `_dispatch_root_queue_poke_slow`            | `/usr/lib/system/libdispatch.dylib`                                             |
|  0.3% |                 26 | `os_unfair_lock_unlock`                     | `/usr/lib/system/libsystem_platform.dylib`                                      |
|  0.3% |                 24 | `_platform_memset`                          | `/usr/lib/system/libsystem_platform.dylib`                                      |
|  0.3% |                 23 | `szone_malloc_should_clear`                 | `/usr/lib/system/libsystem_malloc.dylib`                                        |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`)

|      % | Wall clock samples | Caller           | Location                                  |
| -----: | -----------------: | ---------------- | ----------------------------------------- |
| 100.0% |              3,894 | `start_wqthread` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `__workq_kernreturn` (`/usr/lib/system/libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                                      | Location                                  |
| ----: | -----------------: | ------------------------------------------- | ----------------------------------------- |
| 99.1% |              3,774 | `_pthread_wqthread`                         | `/usr/lib/system/libsystem_pthread.dylib` |
|  0.9% |                 33 | `_pthread_workqueue_add_cooperativethreads` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|    % | Wall clock samples | Caller                                                              | Location                                    |
| ---: | -----------------: | ------------------------------------------------------------------- | ------------------------------------------- |
| 0.6% |                 21 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`)

|     % | Wall clock samples | Caller                                                                                                     | Location                                    |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 99.9% |              3,311 | `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)`                  | `/tmp/*/profile`                            |
|  0.1% |                  2 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `countNodes(in:)` (`./Sources/profile/main.swift`)

|      % | Wall clock samples | Caller                         | Location                       |
| -----: | -----------------: | ------------------------------ | ------------------------------ |
| 100.0% |              3,311 | `closure #2 in closure #2 in ` | `./Sources/profile/main.swift` |

##### `closure #2 in closure #2 in ` (`./Sources/profile/main.swift`)

|      % | Wall clock samples | Caller                                           | Location         |
| -----: | -----------------: | ------------------------------------------------ | ---------------- |
| 100.0% |              3,311 | `partial apply for closure #2 in closure #2 in ` | `/tmp/*/profile` |

##### `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` (`/tmp/*/profile`)

|      % | Wall clock samples | Caller                                                                                                      | Location         |
| -----: | -----------------: | ----------------------------------------------------------------------------------------------------------- | ---------------- |
| 100.0% |              3,311 | `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` | `/tmp/*/profile` |

##### `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` (`/tmp/*/profile`)

|      % | Wall clock samples | Caller                                                              | Location                                    |
| -----: | -----------------: | ------------------------------------------------------------------- | ------------------------------------------- |
| 100.0% |              3,311 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`)

|      % | Wall clock samples | Caller            | Location                       |
| -----: | -----------------: | ----------------- | ------------------------------ |
| 100.0% |              2,253 | `countNodes(in:)` | `./Sources/profile/main.swift` |

##### `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`)

|      % | Wall clock samples | Caller                         | Location                                                                    |
| -----: | -----------------: | ------------------------------ | --------------------------------------------------------------------------- |
| 100.0% |              2,238 | `static Parser.parse(source:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift` |

##### `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`)

|      % | Wall clock samples | Caller                                 | Location                                                                                   |
| -----: | -----------------: | -------------------------------------- | ------------------------------------------------------------------------------------------ |
| 100.0% |              2,234 | `static SourceFileSyntax.parse(from:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift` |

##### `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|      % | Wall clock samples | Caller                                                                         | Location                                                                 |
| -----: | -----------------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 100.0% |              2,232 | `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` | `/tmp/*/profile`                                                         |
|  53.8% |              1,200 | `Parser.parseOptionalCodeBlock(allowInitDecl:)`                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`     |
|  15.8% |                352 | `Parser.parseSwitchCaseBody()`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |
|   9.9% |                221 | `Parser.parseAccessorBlock()`                                                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|   5.1% |                113 | `Parser.parseIfExpression(ifHandle:)`                                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |

##### `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|      % | Wall clock samples | Caller                                                   | Location                                                             |
| -----: | -----------------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 100.0% |              2,229 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift` |

##### `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|      % | Wall clock samples | Caller                                          | Location                                                                 |
| -----: | -----------------: | ----------------------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |              2,187 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`     |
|  85.7% |              1,875 | `Parser.parseMemberBlockItem()`                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|   4.2% |                 91 | `closure #2 in Parser.parseDeclaration(in:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `Parser.parseMemberDeclList()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|     % | Wall clock samples | Caller                                   | Location                                                                 |
| ----: | -----------------: | ---------------------------------------- | ------------------------------------------------------------------------ |
| 75.7% |              1,440 | `Parser.parseMemberBlock(introducer:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 27.2% |                518 | `Parser.parseExtensionDeclaration(_:_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `Parser.parseMemberBlockItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|     % | Wall clock samples | Caller                                 | Location                                                                 |
| ----: | -----------------: | -------------------------------------- | ------------------------------------------------------------------------ |
| 99.9% |              1,895 | `Parser.parseMemberDeclList()`         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|  0.1% |                  1 | `Parser.parseMemberBlock(introducer:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`)

|      % | Wall clock samples | Caller                         | Location                                                                 |
| -----: | -----------------: | ------------------------------ | ------------------------------------------------------------------------ |
| 100.0% |              1,469 | `Parser.parseDeclaration(in:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `Parser.parseMemberBlock(introducer:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|      % | Wall clock samples | Caller                                                                          | Location         |
| -----: | -----------------: | ------------------------------------------------------------------------------- | ---------------- |
| 100.0% |              1,445 | `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` | `/tmp/*/profile` |

##### `Parser.parseOptionalCodeBlock(allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|     % | Wall clock samples | Caller                                     | Location                                                                 |
| ----: | -----------------: | ------------------------------------------ | ------------------------------------------------------------------------ |
| 57.7% |                723 | `Parser.parseFuncDeclaration(_:_:)`        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 24.9% |                312 | `Parser.parseInitializerDeclaration(_:_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 17.5% |                219 | `Parser.parseAccessorDecl(introducer:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `Parser.parseSequenceExpression(flavor:pattern:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`)

|     % | Wall clock samples | Caller                                                                        | Location                                                                |
| ----: | -----------------: | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 91.0% |                956 | `Parser.parseExpression(flavor:pattern:)`                                     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |
|  7.4% |                 78 | `Parser.parseMatchingPattern(context:)`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Patterns.swift`    |
|  3.2% |                 34 | `Parser.parseCollectionElement(_:)`                                           | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |
|  1.2% |                 13 | `Parser.parseInitializerClause()`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |
|  0.5% |                  5 | `specialized Parser.parsePoundIfDirective<A>(_:addSemicolonIfNeeded:syntax:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Directives.swift`  |

##### `SyntaxVisitor.walk<A>(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|      % | Wall clock samples | Caller            | Location                       |
| -----: | -----------------: | ----------------- | ------------------------------ |
| 100.0% |              1,030 | `countNodes(in:)` | `./Sources/profile/main.swift` |

##### `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|      % | Wall clock samples | Caller                      | Location                                                                            |
| -----: | -----------------: | --------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |              1,029 | `SyntaxVisitor.walk<A>(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|      % | Wall clock samples | Caller                                               | Location                                                                            |
| -----: | -----------------: | ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |              1,027 | `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `mach_msg2_internal` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller               | Location                                 |
| -----: | -----------------: | -------------------- | ---------------------------------------- |
| 100.0% |                995 | `mach_msg_overwrite` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_msg_overwrite` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller     | Location                                 |
| -----: | -----------------: | ---------- | ---------------------------------------- |
| 100.0% |                995 | `mach_msg` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_msg` (`/usr/lib/system/libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                                 | Location                                                                        |
| ----: | -----------------: | -------------------------------------- | ------------------------------------------------------------------------------- |
| 91.2% |                907 | `__CFRunLoopServiceMachPort`           | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
|  8.8% |                 88 | `_dispatch_send_wakeup_runloop_thread` | `/usr/lib/system/libdispatch.dylib`                                             |

##### `mach_msg2_trap` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller               | Location                                 |
| -----: | -----------------: | -------------------- | ---------------------------------------- |
| 100.0% |                994 | `mach_msg2_internal` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `CFMainExecutor.run()` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller                                                                           | Location                                    |
| -----: | -----------------: | -------------------------------------------------------------------------------- | ------------------------------------------- |
| 100.0% |                913 | `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller                               | Location                                    |
| -----: | -----------------: | ------------------------------------ | ------------------------------------------- |
| 100.0% |                913 | `swift_task_asyncMainDrainQueueImpl` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_task_asyncMainDrainQueueImpl` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller                           | Location                                    |
| -----: | -----------------: | -------------------------------- | ------------------------------------------- |
| 100.0% |                913 | `swift_task_asyncMainDrainQueue` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_task_asyncMainDrainQueue` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller | Location                       |
| -----: | -----------------: | ------ | ------------------------------ |
| 100.0% |                913 | `main` | `./Sources/profile/main.swift` |

##### `__CFRunLoopRun` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Caller                             | Location                                                                        |
| -----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |                913 | `_CFRunLoopRunSpecificWithOptions` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `_CFRunLoopRunSpecificWithOptions` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Caller         | Location                                                                        |
| -----: | -----------------: | -------------- | ------------------------------------------------------------------------------- |
| 100.0% |                913 | `CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `CFRunLoopRun` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Caller                 | Location                                    |
| -----: | -----------------: | ---------------------- | ------------------------------------------- |
| 100.0% |                913 | `CFMainExecutor.run()` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `__CFRunLoopServiceMachPort` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Caller           | Location                                                                        |
| -----: | -----------------: | ---------------- | ------------------------------------------------------------------------------- |
| 100.0% |                907 | `__CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                           | Location                       |
| ----: | -----------------: | ------------------------------------------------ | ------------------------------ |
| 62.8% |                103 | `KindCounter.visitAny(_:)`                       | `./Sources/profile/main.swift` |
| 37.2% |                 61 | `specialized __RawDictionaryStorage.find<A>(_:)` | `/tmp/*/profile`               |

##### `swift_beginAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                                   | Location                                                                     |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| 30.9% |                 43 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                               |
| 24.5% |                 34 | `SyntaxDataArena.createLayoutDataImpl(_:)`                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`           |
|  9.4% |                 13 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`    |
|  8.6% |                 12 | `BumpPtrAllocator.startNewSlab()`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |
|  4.3% |                  6 | `BumpPtrAllocator.deinit`                                                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |

##### `_dispatch_worker_thread2` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Caller              | Location                                  |
| -----: | -----------------: | ------------------- | ----------------------------------------- |
| 100.0% |                120 | `_pthread_wqthread` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `_dispatch_root_queue_drain` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Caller                     | Location                            |
| -----: | -----------------: | -------------------------- | ----------------------------------- |
| 100.0% |                118 | `_dispatch_worker_thread2` | `/usr/lib/system/libdispatch.dylib` |

##### `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|     % | Wall clock samples | Caller                                                                                                                                                                                                         | Location                                    |
| ----: | -----------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 78.1% |                 89 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)`                                                                                                     | `/usr/lib/swift/libswift_Concurrency.dylib` |
| 17.5% |                 20 | `swift::AsyncTask::completeFuture(swift::AsyncContext*)`                                                                                                                                                       | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  4.4% |                  5 | `swift_task_create_commonImpl(unsigned long, swift::TaskOptionRecord*, swift::TargetMetadata<swift::InProcess> const*, void (swift::AsyncContext* swift_async_context) swiftasynccall*, void*, unsigned long)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller                                                     | Location                                    |
| -----: | -----------------: | ---------------------------------------------------------- | ------------------------------------------- |
| 100.0% |                105 | `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|     % | Wall clock samples | Caller                              | Location                            |
| ----: | -----------------: | ----------------------------------- | ----------------------------------- |
| 98.1% |                103 | `_dispatch_root_queue_drain`        | `/usr/lib/system/libdispatch.dylib` |
|  1.9% |                  2 | `_dispatch_main_queue_drain.cold.6` | `/usr/lib/system/libdispatch.dylib` |

##### `_platform_memmove` (`/usr/lib/system/libsystem_platform.dylib`)

|     % | Wall clock samples | Caller                                                                                         | Location                                                                       |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 19.6% |                 20 | `Parser.parseSequenceExpressionElement(flavor:pattern:)`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`        |
| 17.6% |                 18 | `Parser.parseIdentifierExpression(flavor:)`                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`        |
| 11.8% |                 12 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                               |
|  9.8% |                 10 | `ParsingRawSyntaxArena.internSourceBuffer(_:)`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxArena.swift` |
|  9.8% |                 10 | `Parser.parseMisplacedSpecifiers()`                                                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parameters.swift`         |

##### `_swift_task_enqueueOnExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller                                                                   | Location                                    |
| -----: | -----------------: | ------------------------------------------------------------------------ | ------------------------------------------- |
| 100.0% |                 88 | `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `_dispatch_send_wakeup_runloop_thread` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Caller                         | Location                            |
| -----: | -----------------: | ------------------------------ | ----------------------------------- |
| 100.0% |                 88 | `_dispatch_runloop_queue_poke` | `/usr/lib/system/libdispatch.dylib` |

##### `_dispatch_runloop_queue_poke` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Caller                          | Location                                    |
| -----: | -----------------: | ------------------------------- | ------------------------------------------- |
| 100.0% |                 88 | `_swift_task_enqueueOnExecutor` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_endAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                                   | Location                                                                     |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| 34.7% |                 26 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                               |
| 24.0% |                 18 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                             |
| 10.7% |                  8 | `RawAssignmentExprSyntax.init(_:equal:_:arena:)`                                                                         | `/tmp/*/profile`                                                             |
|  8.0% |                  6 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`    |
|  4.0% |                  3 | `BumpPtrAllocator.deinit`                                                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |

##### `<deduplicated_symbol> at 0x6b7f0` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller              | Location                            |
| ----: | -----------------: | ------------------- | ----------------------------------- |
| 59.7% |                 43 | `swift_endAccess`   | `/usr/lib/swift/libswiftCore.dylib` |
| 40.3% |                 29 | `swift_beginAccess` | `/usr/lib/swift/libswiftCore.dylib` |

##### `Hasher._finalize()` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                       | Location         |
| ----: | -----------------: | ---------------------------------------------------------------------------- | ---------------- |
| 93.1% |                 67 | `specialized __RawDictionaryStorage.find<A>(_:)`                             | `/tmp/*/profile` |
|  6.9% |                  5 | `specialized _NativeDictionary._copyOrMoveAndResize(capacity:moveElements:)` | `/tmp/*/profile` |

##### `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                         | Location                                                                                  |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 40.6% |                 28 | `SyntaxDataArena.__deallocating_deinit`                                                        | `/tmp/*/profile`                                                                          |
| 40.6% |                 28 | `countNodes(in:)`                                                                              | `./Sources/profile/main.swift`                                                            |
| 27.5% |                 19 | `RawSyntaxArena.deinit`                                                                        | `/tmp/*/profile`                                                                          |
| 18.8% |                 13 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                                          |
| 17.4% |                 12 | `RawCodeBlockItemListSyntax.init(elements:arena:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesC.swift` |

##### `_swift_release_dealloc` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller                                                                                                                                                                               | Location                            |
| -----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| 100.0% |                 65 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_release` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                         | Location                                                                   |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 55.6% |                 35 | `SyntaxProtocol.kind.getter`                                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxProtocol.swift` |
| 28.6% |                 18 | `outlined destroy of Parser.Lookahead`                                                         | `/tmp/*/profile`                                                           |
|  6.3% |                  4 | `Parser.parseSequenceExpression(flavor:pattern:)`                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`    |
|  6.3% |                  4 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`       |
|  1.6% |                  1 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                           |

##### `<deduplicated_symbol> at 0x6b7fc` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                                   | Location                                                                                      |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| 77.0% |                 47 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                                                |
|  9.8% |                  6 | `SyntaxDataArena.createLayoutDataImpl(_:)`                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift`                            |
|  4.9% |                  3 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                                              |
|  3.3% |                  2 | `RawMemberAccessExprSyntax.init(_:base:_:period:_:declName:_:arena:)`                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |
|  1.6% |                  1 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`                     |

##### `swift_retain` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                   | Location                                                                   |
| ----: | -----------------: | -------------------------------------------------------- | -------------------------------------------------------------------------- |
| 60.3% |                 35 | `0xfea5c`                                                | `/tmp/*/profile`                                                           |
| 22.4% |                 13 | `initializeWithCopy for Lexer.LexemeSequence`            | `/tmp/*/profile`                                                           |
| 12.1% |                  7 | `Parser.parseStringLiteral()`                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/StringLiterals.swift` |
|  1.7% |                  1 | `Parser.parseMemberBlockItem()`                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`   |
|  1.7% |                  1 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`       |

##### `swift_allocObject` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                   | Location                                                                |
| ----: | -----------------: | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 46.0% |                 23 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)`           | `/tmp/*/profile`                                                        |
| 26.0% |                 13 | `specialized _ContiguousArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                        |
| 16.0% |                  8 | `static _DictionaryStorage.allocate(scale:age:seed:)`                                                    | `/usr/lib/swift/libswiftCore.dylib`                                     |
|  8.0% |                  4 | `Parser.Lookahead.skip(initialState:)`                                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lookahead.swift`   |
|  2.0% |                  1 | `Parser.parseSequenceExpression(flavor:pattern:)`                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |

##### `_pthread_workqueue_add_cooperativethreads` (`/usr/lib/system/libsystem_pthread.dylib`)

|      % | Wall clock samples | Caller                           | Location                            |
| -----: | -----------------: | -------------------------------- | ----------------------------------- |
| 100.0% |                 33 | `_dispatch_root_queue_poke_slow` | `/usr/lib/system/libdispatch.dylib` |

##### `_dispatch_root_queue_poke_slow` (`/usr/lib/system/libdispatch.dylib`)

|     % | Wall clock samples | Caller                         | Location                                    |
| ----: | -----------------: | ------------------------------ | ------------------------------------------- |
| 60.6% |                 20 | `swift_task_enqueueGlobalImpl` | `/usr/lib/swift/libswift_Concurrency.dylib` |
| 39.4% |                 13 | `_dispatch_root_queue_drain`   | `/usr/lib/system/libdispatch.dylib`         |

##### `os_unfair_lock_unlock` (`/usr/lib/system/libsystem_platform.dylib`)

|      % | Wall clock samples | Caller                       | Location                                                           |
| -----: | -----------------: | ---------------------------- | ------------------------------------------------------------------ |
| 100.0% |                 26 | `Syntax.layoutBuffer.getter` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Syntax.swift` |

##### `_platform_memset` (`/usr/lib/system/libsystem_platform.dylib`)

|     % | Wall clock samples | Caller                                                                                            | Location                                                                                   |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 20.8% |                  5 | `tiny_malloc_should_clear`                                                                        | `/usr/lib/system/libsystem_malloc.dylib`                                                   |
| 16.7% |                  4 | `nanov2_malloc_type_zero_on_alloc`                                                                | `/usr/lib/system/libsystem_malloc.dylib`                                                   |
| 12.5% |                  3 | `RawIdentifierTypeSyntax.init(_:name:_:genericArgumentClause:_:arena:)`                           | `/tmp/*/profile`                                                                           |
| 12.5% |                  3 | `partial apply for closure #1 in RawInheritedTypeSyntax.init<A>(_:type:_:trailingComma:_:arena:)` | `/tmp/*/profile`                                                                           |
|  8.3% |                  2 | `RawFunctionSignatureSyntax.init(_:parameterClause:_:effectSpecifiers:_:returnClause:_:arena:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesEF.swift` |

##### `szone_malloc_should_clear` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Caller                                                                          | Location                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| 52.2% |                 12 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib`      |
| 43.5% |                 10 | `malloc_type_posix_memalign`                                                    | `/usr/lib/system/libsystem_malloc.dylib` |
|  4.3% |                  1 | `swift_slowAlloc`                                                               | `/usr/lib/swift/libswiftCore.dylib`      |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `start_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`)

|     % | Wall clock samples | Callee              | Location                                  |
| ----: | -----------------: | ------------------- | ----------------------------------------- |
| 96.5% |              3,894 | `_pthread_wqthread` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`)

|     % | Wall clock samples | Callee                     | Location                                 |
| ----: | -----------------: | -------------------------- | ---------------------------------------- |
| 96.9% |              3,774 | `__workq_kernreturn`       | `/usr/lib/system/libsystem_kernel.dylib` |
|  3.1% |                120 | `_dispatch_worker_thread2` | `/usr/lib/system/libdispatch.dylib`      |

##### `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|     % | Wall clock samples | Callee                                                                                                      | Location                                    |
| ----: | -----------------: | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 99.4% |              3,311 | `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` | `/tmp/*/profile`                            |
|  0.6% |                 21 | `swift::AsyncTask::completeFuture(swift::AsyncContext*)`                                                    | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  0.6% |                 21 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)`                                         | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`)

|     % | Wall clock samples | Callee                         | Location                       |
| ----: | -----------------: | ------------------------------ | ------------------------------ |
| 99.9% |              3,311 | `closure #2 in closure #2 in ` | `./Sources/profile/main.swift` |

##### `countNodes(in:)` (`./Sources/profile/main.swift`)

|     % | Wall clock samples | Callee                                                                                                                                                                               | Location                                                                            |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| 68.0% |              2,253 | `static Parser.parse(source:)`                                                                                                                                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`         |
| 31.1% |              1,030 | `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  0.8% |                 28 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib`                                                 |

##### `closure #2 in closure #2 in ` (`./Sources/profile/main.swift`)

|      % | Wall clock samples | Callee            | Location                       |
| -----: | -----------------: | ----------------- | ------------------------------ |
| 100.0% |              3,311 | `countNodes(in:)` | `./Sources/profile/main.swift` |

##### `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` (`/tmp/*/profile`)

|      % | Wall clock samples | Callee                                           | Location         |
| -----: | -----------------: | ------------------------------------------------ | ---------------- |
| 100.0% |              3,311 | `partial apply for closure #2 in closure #2 in ` | `/tmp/*/profile` |

##### `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` (`/tmp/*/profile`)

|      % | Wall clock samples | Callee                                                                                    | Location         |
| -----: | -----------------: | ----------------------------------------------------------------------------------------- | ---------------- |
| 100.0% |              3,311 | `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` | `/tmp/*/profile` |

##### `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`)

|     % | Wall clock samples | Callee                                                                                                   | Location                                                                                   |
| ----: | -----------------: | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 99.3% |              2,238 | `static SourceFileSyntax.parse(from:)`                                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift` |
|  0.7% |                 15 | `specialized Parser.init(string:maximumNestingLevel:parseTransition:swiftVersion:experimentalFeatures:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`                         |

##### `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`)

|     % | Wall clock samples | Callee                                                                         | Location                                                             |
| ----: | -----------------: | ------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| 99.8% |              2,234 | `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` | `/tmp/*/profile`                                                     |
|  0.1% |                  3 | `specialized Parser.parseRemainder<A>(into:)`                                  | `/tmp/*/profile`                                                     |
| <0.1% |                  1 | `Parser.expectEndOfFile()`                                                     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift` |

##### `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`)

|     % | Wall clock samples | Callee                                                                                         | Location                                                             |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 99.9% |              2,232 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift` |
| <0.1% |                  1 | `RawClosureCaptureSpecifierSyntax.leftParen.getter`                                            | `/tmp/*/profile`                                                     |
| <0.1% |                  1 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                     |

##### `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|     % | Wall clock samples | Callee                                                     | Location                                                                               |
| ----: | -----------------: | ---------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 99.9% |              2,229 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                   |
|  2.1% |                 46 | `Parser.registerNodeForIncrementalParse(node:startToken:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/IncrementalParseTransition.swift` |
|  0.5% |                 11 | `specialized Keyword.init(_:)`                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift`          |
|  0.3% |                  6 | `RawCodeBlockItemSyntax.init(_:item:_:semicolon:_:arena:)` | `/tmp/*/profile`                                                                       |
|  0.2% |                  4 | `swift_release`                                            | `/usr/lib/swift/libswiftCore.dylib`                                                    |

##### `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|     % | Wall clock samples | Callee                                                                                      | Location                                                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 98.1% |              2,187 | `Parser.parseDeclaration(in:)`                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 41.1% |                916 | `Parser.parseStatementItem()`                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`     |
| 23.7% |                529 | `Parser.parseExpression(flavor:pattern:)`                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |
|  5.8% |                129 | `specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|  5.0% |                112 | `specialized Parser.parsePoundIfDirective<A>(_:addSemicolonIfNeeded:syntax:)`               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Directives.swift`   |

##### `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|     % | Wall clock samples | Callee                                                                          | Location                                                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 67.2% |              1,469 | `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` | `/tmp/*/profile`                                                         |
| 39.3% |                860 | `Parser.parseFuncDeclaration(_:_:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 32.0% |                699 | `Parser.parseBindingDeclaration(_:_:in:)`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 24.4% |                534 | `Parser.parseExtensionDeclaration(_:_:)`                                        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 21.8% |                476 | `Parser.parseInitializerDeclaration(_:_:)`                                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `Parser.parseMemberDeclList()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|     % | Wall clock samples | Callee                                                                                         | Location                                                                                      |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 99.6% |              1,895 | `Parser.parseMemberBlockItem()`                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                      |
|  0.3% |                  5 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                                              |
|  0.2% |                  3 | `RawMemberBlockItemListSyntax.init(elements:arena:)`                                           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |

##### `Parser.parseMemberBlockItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|     % | Wall clock samples | Callee                                                          | Location                                                                                      |
| ----: | -----------------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 98.9% |              1,875 | `Parser.parseDeclaration(in:)`                                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                      |
|  0.7% |                 13 | `Parser.registerNodeForIncrementalParse(node:startToken:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/IncrementalParseTransition.swift`        |
|  0.3% |                  5 | `RawMemberBlockItemSyntax.init<A>(_:decl:_:semicolon:_:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |
|  0.1% |                  1 | `swift_retain`                                                  | `/usr/lib/swift/libswiftCore.dylib`                                                           |

##### `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`)

|     % | Wall clock samples | Callee                                                                                                                                                           | Location                                                                                   |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 98.4% |              1,445 | `Parser.parseMemberBlock(introducer:)`                                                                                                                           | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                   |
|  1.2% |                 18 | `Parser.parseInheritance()`                                                                                                                                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Nominals.swift`                       |
|  0.3% |                  5 | `Parser.expectIdentifier(keywordRecovery:allowSelfOrCapitalSelfAsIdentifier:allowKeywordsAsIdentifier:)`                                                         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`                         |
|  0.1% |                  1 | `RawEnumDeclSyntax.init(_:attributes:_:modifiers:_:enumKeyword:_:name:_:genericParameterClause:_:inheritanceClause:_:genericWhereClause:_:memberBlock:_:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesEF.swift` |

##### `Parser.parseMemberBlock(introducer:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|     % | Wall clock samples | Callee                                           | Location                                                                 |
| ----: | -----------------: | ------------------------------------------------ | ------------------------------------------------------------------------ |
| 99.7% |              1,440 | `Parser.parseMemberDeclList()`                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|  0.1% |                  2 | `Parser.expectRightBrace(leftBrace:introducer:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`       |
|  0.1% |                  2 | `Parser.consumeAnyToken()`                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`       |
|  0.1% |                  1 | `Parser.parseMemberBlockItem()`                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `Parser.parseOptionalCodeBlock(allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|     % | Wall clock samples | Callee                                                                    | Location                                                                                  |
| ----: | -----------------: | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 95.8% |              1,200 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)`                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                      |
|  1.5% |                 19 | `Parser.consumeAnyToken()`                                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`                        |
|  1.0% |                 12 | `Parser.expectRightBrace(leftBrace:introducer:)`                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`                        |
|  0.3% |                  4 | `RawCodeBlockSyntax.init(_:leftBrace:_:statements:_:rightBrace:_:arena:)` | `/tmp/*/profile`                                                                          |
|  0.3% |                  4 | `RawCodeBlockItemListSyntax.init(elements:arena:)`                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesC.swift` |

##### `Parser.parseSequenceExpression(flavor:pattern:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`)

|     % | Wall clock samples | Callee                                                                                         | Location                                                                                    |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 95.7% |              1,005 | `Parser.parseSequenceExpressionElement(flavor:pattern:)`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`                     |
|  2.8% |                 29 | `Parser.parseSequenceExpressionOperator(flavor:pattern:)`                                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`                     |
|  0.9% |                  9 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                                            |
|  0.7% |                  7 | `outlined init with copy of Lexer.LexemeSequence`                                              | `/tmp/*/profile`                                                                            |
|  0.5% |                  5 | `RawSequenceExprSyntax.init(_:elements:_:arena:)`                                              | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesQRS.swift` |

##### `SyntaxVisitor.walk<A>(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|     % | Wall clock samples | Callee                                        | Location                                                                            |
| ----: | -----------------: | --------------------------------------------- | ----------------------------------------------------------------------------------- |
| 99.9% |              1,029 | `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  0.1% |                  1 | `SyntaxVisitor.dispatchVisit(_:)`             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|     % | Wall clock samples | Callee                                               | Location                                                                               |
| ----: | -----------------: | ---------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 99.8% |              1,027 | `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`    |
|  0.1% |                  1 | `SyntaxAnyVisitor.visit(_:)`                         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxAnyVisitor.swift` |
|  0.1% |                  1 | `KindCounter.visitAny(_:)`                           | `./Sources/profile/main.swift`                                                         |

##### `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|     % | Wall clock samples | Callee                                            | Location                                                                            |
| ----: | -----------------: | ------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 41.4% |                425 | `SyntaxVisitor.visitStructDeclSyntaxImpl(_:)`     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 29.9% |                307 | `SyntaxVisitor.visitExpressionStmtSyntaxImpl(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 29.6% |                304 | `SyntaxVisitor.visitExtensionDeclSyntaxImpl(_:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 16.7% |                172 | `SyntaxVisitor.visitReturnStmtSyntaxImpl(_:)`     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 15.4% |                158 | `SyntaxVisitor.visitSequenceExprSyntaxImpl(_:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `mach_msg2_internal` (`/usr/lib/system/libsystem_kernel.dylib`)

|     % | Wall clock samples | Callee           | Location                                 |
| ----: | -----------------: | ---------------- | ---------------------------------------- |
| 99.9% |                994 | `mach_msg2_trap` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_msg_overwrite` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Callee               | Location                                 |
| -----: | -----------------: | -------------------- | ---------------------------------------- |
| 100.0% |                995 | `mach_msg2_internal` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_msg` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Callee               | Location                                 |
| -----: | -----------------: | -------------------- | ---------------------------------------- |
| 100.0% |                995 | `mach_msg_overwrite` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `CFMainExecutor.run()` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Callee         | Location                                                                        |
| -----: | -----------------: | -------------- | ------------------------------------------------------------------------------- |
| 100.0% |                913 | `CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Callee                 | Location                                    |
| -----: | -----------------: | ---------------------- | ------------------------------------------- |
| 100.0% |                913 | `CFMainExecutor.run()` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_task_asyncMainDrainQueueImpl` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Callee                                                                           | Location                                    |
| -----: | -----------------: | -------------------------------------------------------------------------------- | ------------------------------------------- |
| 100.0% |                913 | `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_task_asyncMainDrainQueue` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Callee                               | Location                                    |
| -----: | -----------------: | ------------------------------------ | ------------------------------------------- |
| 100.0% |                913 | `swift_task_asyncMainDrainQueueImpl` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `__CFRunLoopRun` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|     % | Wall clock samples | Callee                                               | Location                                                                        |
| ----: | -----------------: | ---------------------------------------------------- | ------------------------------------------------------------------------------- |
| 99.3% |                907 | `__CFRunLoopServiceMachPort`                         | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
|  0.3% |                  3 | `__CFRUNLOOP_IS_SERVICING_THE_MAIN_DISPATCH_QUEUE__` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
|  0.1% |                  1 | `pthread_mutex_unlock`                               | `/usr/lib/system/libsystem_pthread.dylib`                                       |
|  0.1% |                  1 | `_CFAutoreleasePoolPush`                             | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `_CFRunLoopRunSpecificWithOptions` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Callee           | Location                                                                        |
| -----: | -----------------: | ---------------- | ------------------------------------------------------------------------------- |
| 100.0% |                913 | `__CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `CFRunLoopRun` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Callee                             | Location                                                                        |
| -----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |                913 | `_CFRunLoopRunSpecificWithOptions` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `start` (`/usr/lib/dyld`)

|      % | Wall clock samples | Callee | Location                       |
| -----: | -----------------: | ------ | ------------------------------ |
| 100.0% |                913 | `main` | `./Sources/profile/main.swift` |

##### `__CFRunLoopServiceMachPort` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Callee     | Location                                 |
| -----: | -----------------: | ---------- | ---------------------------------------- |
| 100.0% |                907 | `mach_msg` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Callee                            | Location                            |
| ----: | -----------------: | --------------------------------- | ----------------------------------- |
| 13.4% |                 22 | `specialized Hasher.init(_seed:)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_beginAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Callee                             | Location                            |
| ----: | -----------------: | ---------------------------------- | ----------------------------------- |
| 20.9% |                 29 | `<deduplicated_symbol> at 0x6b7f0` | `/usr/lib/swift/libswiftCore.dylib` |

##### `_dispatch_worker_thread2` (`/usr/lib/system/libdispatch.dylib`)

|     % | Wall clock samples | Callee                       | Location                            |
| ----: | -----------------: | ---------------------------- | ----------------------------------- |
| 98.3% |                118 | `_dispatch_root_queue_drain` | `/usr/lib/system/libdispatch.dylib` |

##### `_dispatch_root_queue_drain` (`/usr/lib/system/libdispatch.dylib`)

|     % | Wall clock samples | Callee                                                     | Location                                    |
| ----: | -----------------: | ---------------------------------------------------------- | ------------------------------------------- |
| 87.3% |                103 | `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |
| 11.0% |                 13 | `_dispatch_root_queue_poke_slow`                           | `/usr/lib/system/libdispatch.dylib`         |
|  0.8% |                  1 | `_dispatch_last_resort_autorelease_pool_push`              | `/usr/lib/system/libdispatch.dylib`         |

##### `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|     % | Wall clock samples | Callee                                                                                                                                                                                                                                                | Location                                    |
| ----: | -----------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 77.2% |                 88 | `_swift_task_enqueueOnExecutor`                                                                                                                                                                                                                       | `/usr/lib/swift/libswift_Concurrency.dylib` |
| 20.2% |                 23 | `swift_task_enqueueGlobalImpl`                                                                                                                                                                                                                        | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  1.8% |                  2 | `swift::updateStatusRecord(swift::AsyncTask*, swift::TaskStatusRecord*, __swift::__runtime::llvm::function_ref<void ()>, swift::ActiveTaskStatus&, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus, swift::ActiveTaskStatus&)>)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|     % | Wall clock samples | Callee                                                                                                    | Location                                    |
| ----: | -----------------: | --------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 84.8% |                 89 | `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)`                                  | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  4.8% |                  5 | `objc_autoreleasePoolPop`                                                                                 | `/usr/lib/libobjc.A.dylib`                  |
|  1.9% |                  2 | `partial apply for closure #2 in closure #2 in `                                                          | `/tmp/*/profile`                            |
|  1.0% |                  1 | `swift::AsyncTask::flagAsRunning()`                                                                       | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  1.0% |                  1 | `swift::concurrency::trace::job_run_begin(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Callee                                                                                                     | Location                                    |
| -----: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 100.0% |                105 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `_swift_task_enqueueOnExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Callee                         | Location                            |
| -----: | -----------------: | ------------------------------ | ----------------------------------- |
| 100.0% |                 88 | `_dispatch_runloop_queue_poke` | `/usr/lib/system/libdispatch.dylib` |

##### `_dispatch_send_wakeup_runloop_thread` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Callee     | Location                                 |
| -----: | -----------------: | ---------- | ---------------------------------------- |
| 100.0% |                 88 | `mach_msg` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `_dispatch_runloop_queue_poke` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Callee                                 | Location                            |
| -----: | -----------------: | -------------------------------------- | ----------------------------------- |
| 100.0% |                 88 | `_dispatch_send_wakeup_runloop_thread` | `/usr/lib/system/libdispatch.dylib` |

##### `swift_endAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Callee                             | Location                            |
| ----: | -----------------: | ---------------------------------- | ----------------------------------- |
| 57.3% |                 43 | `<deduplicated_symbol> at 0x6b7f0` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Callee                   | Location                            |
| ----: | -----------------: | ------------------------ | ----------------------------------- |
| 94.2% |                 65 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |
|  2.9% |                  2 | `0x19c9c43d8`            | `<unknown>`                         |

##### `_swift_release_dealloc` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Callee                                        | Location                                                                       |
| ----: | -----------------: | --------------------------------------------- | ------------------------------------------------------------------------------ |
| 43.1% |                 28 | `BumpPtrAllocator.__deallocating_deinit`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`   |
| 43.1% |                 28 | `SyntaxDataArena.__deallocating_deinit`       | `/tmp/*/profile`                                                               |
| 29.2% |                 19 | `ParsingRawSyntaxArena.__deallocating_deinit` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxArena.swift` |
| 18.5% |                 12 | `_nanov2_free`                                | `/usr/lib/system/libsystem_malloc.dylib`                                       |
| 12.3% |                  8 | `swift_deallocClassInstance`                  | `/usr/lib/swift/libswiftCore.dylib`                                            |

##### `swift_allocObject` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Callee                                                                          | Location                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| 68.0% |                 34 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib`      |
|  8.0% |                  4 | `nanov2_malloc_type_zero_on_alloc`                                              | `/usr/lib/system/libsystem_malloc.dylib` |

##### `_pthread_workqueue_add_cooperativethreads` (`/usr/lib/system/libsystem_pthread.dylib`)

|      % | Wall clock samples | Callee               | Location                                 |
| -----: | -----------------: | -------------------- | ---------------------------------------- |
| 100.0% |                 33 | `__workq_kernreturn` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `_dispatch_root_queue_poke_slow` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Callee                                      | Location                                  |
| -----: | -----------------: | ------------------------------------------- | ----------------------------------------- |
| 100.0% |                 33 | `_pthread_workqueue_add_cooperativethreads` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `szone_malloc_should_clear` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Callee                      | Location                                 |
| ----: | -----------------: | --------------------------- | ---------------------------------------- |
| 47.8% |                 11 | `tiny_malloc_should_clear`  | `/usr/lib/system/libsystem_malloc.dylib` |
| 43.5% |                 10 | `small_malloc_should_clear` | `/usr/lib/system/libsystem_malloc.dylib` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Wall clock samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 45.5% |              3,774 | `__workq_kernreturn` (`/usr/lib/system/libsystem_kernel.dylib`) ← `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`) ← `start_wqthread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 10.9% |                907 | `mach_msg2_trap` (`/usr/lib/system/libsystem_kernel.dylib`) ← `mach_msg2_internal` ← `mach_msg_overwrite` ← `mach_msg` ← `__CFRunLoopServiceMachPort` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`) ← `__CFRunLoopRun` ← `_CFRunLoopRunSpecificWithOptions` ← `CFRunLoopRun` ← `CFMainExecutor.run()` (`/usr/lib/swift/libswift_Concurrency.dylib`) ← `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` ← `swift_task_asyncMainDrainQueueImpl` ← `swift_task_asyncMainDrainQueue` ← `main` (`./Sources/profile/main.swift`) ← `start` (`/usr/lib/dyld`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  1.0% |                 87 | `mach_msg2_trap` (`/usr/lib/system/libsystem_kernel.dylib`) ← `mach_msg2_internal` ← `mach_msg_overwrite` ← `mach_msg` ← `_dispatch_send_wakeup_runloop_thread` (`/usr/lib/system/libdispatch.dylib`) ← `_dispatch_runloop_queue_poke` ← `_swift_task_enqueueOnExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`) ← `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` ← `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` ← `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` ← `_dispatch_root_queue_drain` (`/usr/lib/system/libdispatch.dylib`) ← `_dispatch_worker_thread2` ← `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`) ← `start_wqthread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  0.2% |                 19 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.consumeAnyToken()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`) ← `specialized TokenConsumer.consume(if:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenConsumer.swift`) ← `Parser.parseStringLiteral()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/StringLiterals.swift`) ← `Parser.parseUnaryExpression(flavor:pattern:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseReturnStatement(returnHandle:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatement()` ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseSwitchCaseBody()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseSwitchCase()` ← `Parser.parseSwitchCases(allowStandaloneStmtRecovery:)` ← `Parser.parseSwitchExpression(switchHandle:)` ← `Parser.parseStatement()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseFuncDeclaration(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseDeclaration(in:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`) |
|  0.2% |                 17 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.consumeAnyToken()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`) ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseInitializerDeclaration(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  0.2% |                 16 | `__workq_kernreturn` (`/usr/lib/system/libsystem_kernel.dylib`) ← `_pthread_workqueue_add_cooperativethreads` (`/usr/lib/system/libsystem_pthread.dylib`) ← `_dispatch_root_queue_poke_slow` (`/usr/lib/system/libdispatch.dylib`) ← `swift_task_enqueueGlobalImpl` (`/usr/lib/swift/libswift_Concurrency.dylib`) ← `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` ← `swift::AsyncTask::completeFuture(swift::AsyncContext*)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.2% |                 13 | `specialized CanBeStatementStart.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`) ← `Parser.Lookahead.atStartOfStatement(allowRecovery:preferExpr:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseAccessorDecl(introducer:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseAccessorList()` ← `Parser.parseAccessorBlock()` ← `Parser.parseBindingDeclaration(_:_:in:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  0.2% |                 13 | `Lexer.Cursor.lexTrivia(mode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.consumeAnyToken()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`) ← `specialized Parser.consumeMemberPeriod<A>(previousNode:)` (`/tmp/*/profile`) ← `specialized Parser.parseDottedExpressionSuffix<A>(previousNode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)` ← `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseInitializerDeclaration(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                  |
|  0.2% |                 13 | `__workq_kernreturn` (`/usr/lib/system/libsystem_kernel.dylib`) ← `_pthread_workqueue_add_cooperativethreads` (`/usr/lib/system/libsystem_pthread.dylib`) ← `_dispatch_root_queue_poke_slow` (`/usr/lib/system/libdispatch.dylib`) ← `_dispatch_root_queue_drain` ← `_dispatch_worker_thread2` ← `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`) ← `start_wqthread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.1% |                 12 | `Parser.parseSequenceExpression(flavor:pattern:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)` ← `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseReturnStatement(returnHandle:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatement()` ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseAccessorDecl(introducer:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseAccessorList()` ← `Parser.parseAccessorBlock()` ← `Parser.parseBindingDeclaration(_:_:in:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.1% |                 12 | `specialized ContextualDeclKeyword.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`) ← `specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.isStartOfReturnExpr()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseReturnStatement(returnHandle:)` ← `Parser.parseStatement()` ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseSwitchCaseBody()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseSwitchCase()` ← `Parser.parseSwitchCases(allowStandaloneStmtRecovery:)` ← `Parser.parseSwitchExpression(switchHandle:)` ← `Parser.parseStatement()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseAccessorBlock()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseBindingDeclaration(_:_:in:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseExtensionDeclaration(_:_:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.1% |                 11 | `swift_release` (`/usr/lib/swift/libswiftCore.dylib`) ← `outlined destroy of Parser.Lookahead` (`/tmp/*/profile`) ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)` ← `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseAccessorBlock()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseBindingDeclaration(_:_:in:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.1% |                 11 | `specialized Keyword.init(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift`) ← `Lexer.Cursor.lexIdentifier()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` ← `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.parseAccessLevelModifier()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Modifiers.swift`) ← `Parser.parseDeclModifierList()` ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.1% |                 10 | `_platform_memmove` (`/usr/lib/system/libsystem_platform.dylib`) ← `ParsingRawSyntaxArena.internSourceBuffer(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxArena.swift`) ← `specialized Parser.init(string:maximumNestingLevel:parseTransition:swiftVersion:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  0.1% |                 10 | `Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`) ← `specialized __RawDictionaryStorage.find<A>(_:)` (`/tmp/*/profile`) ← `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`) ← `SyntaxVisitor.visitTokenSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitStringLiteralExprSyntaxImpl(_:)` ← `SyntaxVisitor.visitReturnStmtSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitSwitchCaseSyntaxImpl(_:)` ← `SyntaxVisitor.visitSwitchCaseListSyntaxImpl(_:)` ← `SyntaxVisitor.visitSwitchExprSyntaxImpl(_:)` ← `SyntaxVisitor.visitExpressionStmtSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitAccessorBlockSyntaxImpl(_:)` ← `SyntaxVisitor.visitPatternBindingSyntaxImpl(_:)` ← `SyntaxVisitor.visitPatternBindingListSyntaxImpl(_:)` ← `SyntaxVisitor.visitVariableDeclSyntaxImpl(_:)` ← `SyntaxVisitor.visitMemberBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitMemberBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitMemberBlockSyntaxImpl(_:)` ← `SyntaxVisitor.visitEnumDeclSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.1% |                  9 | `swift_isUniquelyReferenced_nonNull_native` (`/usr/lib/swift/libswiftCore.dylib`) ← `Parser.parsePresentArgumentLabelList()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`) ← `Parser.parseArgLabelList(_:)` ← `Parser.parseDeclReferenceExpr(_:)` ← `specialized Parser.parseDottedExpressionSuffix<A>(previousNode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)` ← `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseAccessorBlock()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseBindingDeclaration(_:_:in:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                              |
|  0.1% |                  9 | `Hasher._finalize()` (`/usr/lib/swift/libswiftCore.dylib`) ← `specialized __RawDictionaryStorage.find<A>(_:)` (`/tmp/*/profile`) ← `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`) ← `SyntaxVisitor.visitPatternBindingListSyntaxImpl(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitVariableDeclSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockSyntaxImpl(_:)` ← `SyntaxVisitor.visitFunctionDeclSyntaxImpl(_:)` ← `SyntaxVisitor.visitMemberBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitMemberBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitMemberBlockSyntaxImpl(_:)` ← `SyntaxVisitor.visitExtensionDeclSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemSyntaxImpl(_:)` ← `SyntaxVisitor.visitCodeBlockItemListSyntaxImpl(_:)` ← `SyntaxVisitor.visitSourceFileSyntaxImpl(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  0.1% |                  9 | `Lexer.Cursor.isRightBound(isLeftBound:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `specialized static Lexer.Cursor.classifyOperatorToken(operStart:operEnd:sourceBufferStart:)` ← `Lexer.Cursor.lexOperatorIdentifier(sourceBufferStart:preferRegexOverBinaryOperator:)` ← `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` ← `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.parseReturnStatement(returnHandle:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatement()` ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseFuncDeclaration(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseExtensionDeclaration(_:_:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.1% |                  9 | `specialized __RawDictionaryStorage.find<A>(_:)` (`/tmp/*/profile`) ← `specialized _NativeDictionary.setValue(_:forKey:isUnique:)` ← `Parser.registerNodeForIncrementalParse(node:startToken:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/IncrementalParseTransition.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseSwitchCaseBody()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseSwitchCase()` ← `Parser.parseSwitchCases(allowStandaloneStmtRecovery:)` ← `Parser.parseSwitchExpression(switchHandle:)` ← `Parser.parseStatement()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseFuncDeclaration(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseDeclaration(in:)` ← `closure #2 in Parser.parseDeclaration(in:)` ← `specialized Parser.parseIfConfigClauseElements<A>(_:addSemicolonIfNeeded:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Directives.swift`) ← `specialized Parser.parsePoundIfDirective<A>(_:addSemicolonIfNeeded:syntax:)` ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                         |
|  0.1% |                  8 | `Lexer.Cursor.lexTrivia(mode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.consumeAnyToken()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`) ← `Parser.parseAccessorDecl(introducer:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseAccessorList()` ← `Parser.parseAccessorBlock()` ← `Parser.parseBindingDeclaration(_:_:in:)` ← `Parser.parseDeclaration(in:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(in:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `static SourceFileSyntax.parse(from:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/LayoutNodes+Parsable.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
