# Wall clock sample profile

Collected 6,824 samples.

| Category         |     % | Wall clock samples |
| ---------------- | ----: | -----------------: |
| Idle             | 52.7% |              3,598 |
| Ours             | 30.3% |              2,068 |
| Standard library | 11.7% |                795 |
| Native           |  5.3% |                362 |
| Unknown          | <0.1% |                  1 |

Paths starting with `./` or `../` are relative to `/src/`.

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── … 3,040 samples (44.5%) countNodes(in:) at ./Sources/profile/main.swift
│   ├── … 1,785 samples (26.2%) Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift
│   │   ├── … 1,715 samples (25.1%) Parser.parseItem(isAtTopLevel:allowInitDecl:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift
│   │   │   ├── 703 samples (10.3%) Parser.parseDeclaration(inMemberDeclList:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift
│   │   │   │   └── 701 samples (10.3%) 15 more callees, led by (3.4%) Parser.parseBindingDeclaration(_:_:inMemberDeclList:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift
│   │   │   ├── 464 samples (6.8%) Parser.parseStatementItem()
│   │   │   │   └── 458 samples (6.7%) Parser.parseStatement() at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift
│   │   │   │       ├── 223 samples (3.3%) Parser.parseReturnStatement(returnHandle:)
│   │   │   │       │   ├── … 170 samples (2.5%) Parser.parseSequenceExpressionElement(flavor:pattern:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift
│   │   │   │       │   │   ├── 94 samples (1.4%) Parser.parseUnaryExpression(flavor:pattern:)
│   │   │   │       │   │   │   └── 62 samples (0.9%) Parser.parsePrimaryExpression(pattern:flavor:)
│   │   │   │       │   │   │       ├── 33 samples (0.5%) Parser.parseIdentifierExpression(flavor:)
│   │   │   │       │   │   │       └── … 9 samples (0.1%, self 2.2% globally) Lexer.Cursor.lexTrivia(mode:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift
│   │   │   │       │   │   └── 75 samples (1.1%) 3 more callees, led by (1.1%) Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)
│   │   │   │       │   └── … 8 samples (0.1%) TokenSpec.init(_:remapping:recoveryPrecedence:allowAtStartOfLine:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift
│   │   │   │       └── 234 samples (3.4%) 13 more callees, led by (1.8%) Parser.parseSwitchExpression(switchHandle:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift
│   │   │   ├── … 369 samples (5.4%) Parser.parseSequenceExpressionElement(flavor:pattern:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift
│   │   │   │   ├── … 92 samples (1.3%) Parser.parseIdentifierExpression(flavor:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift
│   │   │   │   │   └── … 31 samples (0.5%, self 1.5% globally) Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift
│   │   │   │   │       └── … 9 samples (0.1%, self 2.1% globally) specialized Keyword.init(_:) at ./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift
│   │   │   │   └── 241 samples (3.5%) 2 more callees, led by (3.3%) Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)
│   │   │   └── 155 samples (2.3%) 9 more callees, led by (1.6%) specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift
│   │   └── 65 samples (1.0%) 8 more callees, led by (0.6%) Parser.registerNodeForIncrementalParse(node:startToken:) at ./.build/checkouts/swift-syntax/Sources/SwiftParser/IncrementalParseTransition.swift
│   └── 1,210 samples (17.7%) SyntaxVisitor.walk<A>(_:) at ./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift
│       └── 1,210 samples (17.7%, self 1.3%) SyntaxVisitor.visit(_:)
│           ├── … 526 samples (7.7%, self 0.6%) KindCounter.visitAny(_:) at ./Sources/profile/main.swift
│           │   ├── 65 samples (1.0%, self 1.5% globally) Hasher.init(_seed:) at /usr/lib/swift/libswiftCore.dylib
│           │   ├── 60 samples (0.9%, self 0.5%, self 1.1% globally) swift_beginAccess at /usr/lib/swift/libswiftCore.dylib
│           │   └── 363 samples (5.3%) 12 more callees, led by (2.7%) specialized __RawDictionaryStorage.find<A>(_:) at /tmp/*/profile
│           ├── … 274 samples (4.0%, self 2.8%) SyntaxVisitor.visitChildren(_:) at ./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift
│           │   └── 83 samples (1.2%) 7 more callees, led by (0.4%) swift_release at /usr/lib/swift/libswiftCore.dylib
│           ├── … 149 samples (2.2%) SyntaxVisitor.visitChildren(_:) at /tmp/*/profile
│           │   ├── 54 samples (0.8%, self 1.9% globally) swift_release at /usr/lib/swift/libswiftCore.dylib
│           │   └── 52 samples (0.8%, self 1.5% globally) swift_retain at /usr/lib/swift/libswiftCore.dylib
│           └── 170 samples (2.5%) 14 more callees, led by (0.5%) SyntaxVisitor.visitChildren(_:) at ./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift
├── 2,923 samples (42.8%, self 2.3%) start_wqthread at /usr/lib/system/libsystem_pthread.dylib
│   └── 2,766 samples (40.5%) _pthread_wqthread
│       ├── 2,707 samples (39.7%) __workq_kernreturn at /usr/lib/system/libsystem_kernel.dylib
│       └── 59 samples (0.9%) _dispatch_worker_thread2 at /usr/lib/system/libdispatch.dylib …
└── … 840 samples (12.3%, self 13.0% globally) mach_msg2_trap at /usr/lib/system/libsystem_kernel.dylib
```

## Hottest functions

### Self wall clock samples

Functions with the most samples collected within the function body, excluding callees.

|     % | Wall clock samples | Function                                                                   | Location                                                                            |
| ----: | -----------------: | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 39.7% |              2,711 | `__workq_kernreturn`                                                       | `/usr/lib/system/libsystem_kernel.dylib`                                            |
| 13.0% |                887 | `mach_msg2_trap`                                                           | `/usr/lib/system/libsystem_kernel.dylib`                                            |
|  2.8% |                191 | `SyntaxVisitor.visitChildren(_:)`                                          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  2.3% |                157 | `start_wqthread`                                                           | `/usr/lib/system/libsystem_pthread.dylib`                                           |
|  2.2% |                151 | `Lexer.Cursor.lexTrivia(mode:)`                                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`            |
|  2.1% |                140 | `specialized Keyword.init(_:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift`       |
|  1.9% |                132 | `swift_release`                                                            | `/usr/lib/swift/libswiftCore.dylib`                                                 |
|  1.5% |                105 | `Hasher.init(_seed:)`                                                      | `/usr/lib/swift/libswiftCore.dylib`                                                 |
|  1.5% |                104 | `swift_retain`                                                             | `/usr/lib/swift/libswiftCore.dylib`                                                 |
|  1.5% |                101 | `Lexer.Cursor.lexIdentifier()`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`            |
|  1.5% |                 99 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)`                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`            |
|  1.3% |                 91 | `SyntaxVisitor.visit(_:)`                                                  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  1.1% |                 77 | `<deduplicated_symbol> at 0x6b7f0`                                         | `/usr/lib/swift/libswiftCore.dylib`                                                 |
|  1.1% |                 76 | `swift_beginAccess`                                                        | `/usr/lib/swift/libswiftCore.dylib`                                                 |
|  1.0% |                 68 | `_platform_memmove`                                                        | `/usr/lib/system/libsystem_platform.dylib`                                          |
|  0.9% |                 61 | `Hasher._finalize()`                                                       | `/usr/lib/swift/libswiftCore.dylib`                                                 |
|  0.8% |                 56 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`            |
|  0.8% |                 56 | `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`            |
|  0.7% |                 50 | `Lexer.LexemeSequence.advance()`                                           | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`    |
|  0.7% |                 49 | `specialized __RawDictionaryStorage.find<A>(_:hashValue:)`                 | `/tmp/*/profile`                                                                    |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Idle

|     % | Wall clock samples | Function             | Location                                 |
| ----: | -----------------: | -------------------- | ---------------------------------------- |
| 39.7% |              2,711 | `__workq_kernreturn` | `/usr/lib/system/libsystem_kernel.dylib` |
| 13.0% |                887 | `mach_msg2_trap`     | `/usr/lib/system/libsystem_kernel.dylib` |

##### Ours

|    % | Wall clock samples | Function                                                                                                                 | Location                                                                              |
| ---: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| 2.8% |                191 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`   |
| 2.2% |                151 | `Lexer.Cursor.lexTrivia(mode:)`                                                                                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`              |
| 2.1% |                140 | `specialized Keyword.init(_:)`                                                                                           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift`         |
| 1.5% |                101 | `Lexer.Cursor.lexIdentifier()`                                                                                           | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`              |
| 1.5% |                 99 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)`                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`              |
| 1.3% |                 91 | `SyntaxVisitor.visit(_:)`                                                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`   |
| 0.8% |                 56 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)`                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`              |
| 0.8% |                 56 | `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)`                                                     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`              |
| 0.7% |                 50 | `Lexer.LexemeSequence.advance()`                                                                                         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`      |
| 0.7% |                 49 | `specialized __RawDictionaryStorage.find<A>(_:hashValue:)`                                                               | `/tmp/*/profile`                                                                      |
| 0.6% |                 43 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                                        |
| 0.6% |                 43 | `specialized __RawDictionaryStorage.find<A>(_:)`                                                                         | `/tmp/*/profile`                                                                      |
| 0.6% |                 38 | `Lexer.Cursor.advanceValidatingUTF8Character()`                                                                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`              |
| 0.5% |                 37 | `Unicode.Scalar.testCharacterInfo(_:)`                                                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/CharacterInfo.swift`             |
| 0.5% |                 35 | `SyntaxVisitor.visitChildren(_:)`                                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`             |
| 0.5% |                 34 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`             |
| 0.5% |                 32 | `DYLD-STUB$$swift_release`                                                                                               | `/tmp/*/profile`                                                                      |
| 0.4% |                 29 | `BumpPtrAllocator.allocateFromCurrentSlab(_:_:)`                                                                         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`          |
| 0.4% |                 26 | `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)`                                          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift` |
| 0.4% |                 26 | `TokenSpec.init(_:remapping:recoveryPrecedence:allowAtStartOfLine:)`                                                     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift`                 |

##### Standard library

|     % | Wall clock samples | Function                                                                                                                                                                             | Location                            |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
|  1.9% |                132 | `swift_release`                                                                                                                                                                      | `/usr/lib/swift/libswiftCore.dylib` |
|  1.5% |                105 | `Hasher.init(_seed:)`                                                                                                                                                                | `/usr/lib/swift/libswiftCore.dylib` |
|  1.5% |                104 | `swift_retain`                                                                                                                                                                       | `/usr/lib/swift/libswiftCore.dylib` |
|  1.1% |                 77 | `<deduplicated_symbol> at 0x6b7f0`                                                                                                                                                   | `/usr/lib/swift/libswiftCore.dylib` |
|  1.1% |                 76 | `swift_beginAccess`                                                                                                                                                                  | `/usr/lib/swift/libswiftCore.dylib` |
|  0.9% |                 61 | `Hasher._finalize()`                                                                                                                                                                 | `/usr/lib/swift/libswiftCore.dylib` |
|  0.6% |                 41 | `swift_endAccess`                                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib` |
|  0.4% |                 29 | `Hasher._combine(_:)`                                                                                                                                                                | `/usr/lib/swift/libswiftCore.dylib` |
|  0.4% |                 29 | `swift_isUniquelyReferenced_native`                                                                                                                                                  | `/usr/lib/swift/libswiftCore.dylib` |
|  0.4% |                 24 | `swift_release_n`                                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib` |
|  0.4% |                 24 | `swift_retain_n`                                                                                                                                                                     | `/usr/lib/swift/libswiftCore.dylib` |
|  0.3% |                 22 | `<deduplicated_symbol> at 0x6b7fc`                                                                                                                                                   | `/usr/lib/swift/libswiftCore.dylib` |
|  0.3% |                 18 | `specialized Hasher.init(_seed:)`                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib` |
|  0.2% |                 13 | `swift_isUniquelyReferenced_nonNull_native`                                                                                                                                          | `/usr/lib/swift/libswiftCore.dylib` |
|  0.1% |                  9 | `_ContiguousArrayStorage.__deallocating_deinit`                                                                                                                                      | `/usr/lib/swift/libswiftCore.dylib` |
|  0.1% |                  6 | `swift_bridgeObjectRelease`                                                                                                                                                          | `/usr/lib/swift/libswiftCore.dylib` |
|  0.1% |                  6 | `swift_deallocClassInstance`                                                                                                                                                         | `/usr/lib/swift/libswiftCore.dylib` |
| <0.1% |                  3 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib` |
| <0.1% |                  2 | `_swift_release_dealloc`                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib` |
| <0.1% |                  2 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)`                                                                                                      | `/usr/lib/swift/libswiftCore.dylib` |

##### Native

|     % | Wall clock samples | Function                                   | Location                                                                        |
| ----: | -----------------: | ------------------------------------------ | ------------------------------------------------------------------------------- |
|  2.3% |                157 | `start_wqthread`                           | `/usr/lib/system/libsystem_pthread.dylib`                                       |
|  1.0% |                 68 | `_platform_memmove`                        | `/usr/lib/system/libsystem_platform.dylib`                                      |
|  0.3% |                 20 | `_platform_memset`                         | `/usr/lib/system/libsystem_platform.dylib`                                      |
|  0.2% |                 15 | `_nanov2_free`                             | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  0.2% |                 14 | `nanov2_malloc_type_zero_on_alloc`         | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  0.2% |                 13 | `malloc_size`                              | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  0.1% |                  7 | `__bzero`                                  | `/usr/lib/system/libsystem_platform.dylib`                                      |
|  0.1% |                  6 | `_free`                                    | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  0.1% |                  5 | `nanov2_size`                              | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  0.1% |                  5 | `free_small`                               | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  0.1% |                  5 | `_szone_free`                              | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  0.1% |                  5 | `_dispatch_worker_thread2`                 | `/usr/lib/system/libdispatch.dylib`                                             |
| <0.1% |                  3 | `tiny_free_no_lock`                        | `/usr/lib/system/libsystem_malloc.dylib`                                        |
| <0.1% |                  3 | `small_free_list_remove_ptr_no_clear`      | `/usr/lib/system/libsystem_malloc.dylib`                                        |
| <0.1% |                  3 | `szone_malloc_should_clear`                | `/usr/lib/system/libsystem_malloc.dylib`                                        |
| <0.1% |                  3 | `_platform_memcmp`                         | `/usr/lib/system/libsystem_platform.dylib`                                      |
| <0.1% |                  3 | `malloc_type_malloc`                       | `/usr/lib/system/libsystem_malloc.dylib`                                        |
| <0.1% |                  2 | `_kernelrpc_mach_port_extract_member_trap` | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| <0.1% |                  2 | `__CF_IS_OBJC`                             | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| <0.1% |                  2 | `objc_autoreleasePoolPush`                 | `/usr/lib/libobjc.A.dylib`                                                      |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|     % | Wall clock samples | Location                                                                                 |
| ----: | -----------------: | ---------------------------------------------------------------------------------------- |
| 65.4% |                125 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:5256` |
| 17.3% |                 33 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:5257` |
| 13.6% |                 26 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:5259` |
|  2.1% |                  4 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:5261` |
|  1.6% |                  3 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:5255` |

##### `Lexer.Cursor.lexTrivia(mode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Location                                                                      |
| ----: | -----------------: | ----------------------------------------------------------------------------- |
| 21.2% |                 32 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1175` |
| 20.5% |                 31 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1155` |
| 16.6% |                 25 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1204` |
| 12.6% |                 19 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1173` |
|  7.3% |                 11 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1273` |

##### `specialized Keyword.init(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift`)

|     % | Wall clock samples | Location                                                                          |
| ----: | -----------------: | --------------------------------------------------------------------------------- |
| 23.6% |                 33 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift:409` |
| 13.6% |                 19 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift:301` |
| 12.9% |                 18 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift:566` |
|  8.6% |                 12 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift:601` |
|  7.1% |                 10 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift:255` |

##### `Lexer.Cursor.lexIdentifier()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Location                                                                      |
| ----: | -----------------: | ----------------------------------------------------------------------------- |
| 82.2% |                 83 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:2008` |
|  5.0% |                  5 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:2002` |
|  4.0% |                  4 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:2013` |
|  4.0% |                  4 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:2004` |
|  2.0% |                  2 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:2011` |

##### `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Location                                                                     |
| ----: | -----------------: | ---------------------------------------------------------------------------- |
| 25.3% |                 25 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:433` |
| 11.1% |                 11 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:513` |
|  9.1% |                  9 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:428` |
|  8.1% |                  8 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:436` |
|  7.1% |                  7 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:427` |

##### `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|     % | Wall clock samples | Location                                                                                 |
| ----: | -----------------: | ---------------------------------------------------------------------------------------- |
| 16.5% |                 15 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:4678` |
|  3.3% |                  3 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:4887` |
|  3.3% |                  3 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:5023` |
|  3.3% |                  3 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:4941` |
|  2.2% |                  2 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift:4680` |

##### `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Location                                                                      |
| ----: | -----------------: | ----------------------------------------------------------------------------- |
| 30.4% |                 17 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:932`  |
| 19.6% |                 11 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:928`  |
| 10.7% |                  6 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:993`  |
|  3.6% |                  2 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1013` |
|  1.8% |                  1 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:1009` |

##### `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

|     % | Wall clock samples | Location                                                                     |
| ----: | -----------------: | ---------------------------------------------------------------------------- |
| 98.2% |                 55 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift:386` |
|  1.8% |                  1 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift:385` |

##### `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`)

|     % | Wall clock samples | Location                                                                            |
| ----: | -----------------: | ----------------------------------------------------------------------------------- |
| 52.0% |                 26 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift:83` |
| 28.0% |                 14 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift:76` |
| 12.0% |                  6 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift:75` |
|  8.0% |                  4 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift:82` |

##### `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`)

|     % | Wall clock samples | Location                          |
| ----: | -----------------: | --------------------------------- |
| 74.4% |                 32 | `./Sources/profile/main.swift:9`  |
| 14.0% |                  6 | `./Sources/profile/main.swift:8`  |
| 11.6% |                  5 | `./Sources/profile/main.swift:10` |

##### `Lexer.Cursor.advanceValidatingUTF8Character()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|      % | Wall clock samples | Location                                                                     |
| -----: | -----------------: | ---------------------------------------------------------------------------- |
| 100.0% |                 38 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift:848` |

##### `Unicode.Scalar.testCharacterInfo(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/CharacterInfo.swift`)

|     % | Wall clock samples | Location                                                                      |
| ----: | -----------------: | ----------------------------------------------------------------------------- |
| 59.5% |                 22 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/CharacterInfo.swift:102` |
| 18.9% |                  7 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/CharacterInfo.swift:72`  |

##### `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`)

|     % | Wall clock samples | Location                                                                      |
| ----: | -----------------: | ----------------------------------------------------------------------------- |
| 32.4% |                 11 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift:796` |
| 23.5% |                  8 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift:797` |
| 11.8% |                  4 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift:799` |
|  2.9% |                  1 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift:778` |

##### `BumpPtrAllocator.allocateFromCurrentSlab(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`)

|     % | Wall clock samples | Location                                                                        |
| ----: | -----------------: | ------------------------------------------------------------------------------- |
| 44.8% |                 13 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift:85` |
| 24.1% |                  7 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift:91` |

##### `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift`)

|     % | Wall clock samples | Location                                                                                  |
| ----: | -----------------: | ----------------------------------------------------------------------------------------- |
| 42.3% |                 11 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift:188` |
| 38.5% |                 10 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift:180` |
| 19.2% |                  5 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift:197` |

##### `TokenSpec.init(_:remapping:recoveryPrecedence:allowAtStartOfLine:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift`)

|     % | Wall clock samples | Location                                                                  |
| ----: | -----------------: | ------------------------------------------------------------------------- |
| 61.5% |                 16 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift:112` |
| 34.6% |                  9 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift:101` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `__workq_kernreturn` (`/usr/lib/system/libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                                      | Location                                  |
| ----: | -----------------: | ------------------------------------------- | ----------------------------------------- |
| 99.9% |              2,707 | `_pthread_wqthread`                         | `/usr/lib/system/libsystem_pthread.dylib` |
|  0.1% |                  4 | `_pthread_workqueue_add_cooperativethreads` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `mach_msg2_trap` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller               | Location                                 |
| -----: | -----------------: | -------------------- | ---------------------------------------- |
| 100.0% |                887 | `mach_msg2_internal` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|     % | Wall clock samples | Caller                            | Location                                                                            |
| ----: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| 98.4% |                188 | `SyntaxVisitor.visit(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  1.6% |                  3 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `Lexer.Cursor.lexTrivia(mode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Caller                                                                 | Location                                                                         |
| ----: | -----------------: | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 87.4% |                132 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)`            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`         |
| 11.9% |                 18 | `Lexer.LexemeSequence.advance()`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift` |
|  0.7% |                  1 | `Parser.parseArgumentListElements(pattern:flavor:allowTrailingComma:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`          |

##### `specialized Keyword.init(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift`)

|     % | Wall clock samples | Caller                                                                            | Location                                                                                  |
| ----: | -----------------: | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 25.0% |                 35 | `Lexer.Cursor.lexIdentifier()`                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`                  |
|  6.4% |                  9 | `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift`     |
|  6.4% |                  9 | `specialized IdentifierTypeSyntax.NameOptions.init(lexeme:experimentalFeatures:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/generated/Parser+TokenSpecSet.swift` |
|  5.7% |                  8 | `specialized SingleValueStatementExpression.init(lexeme:experimentalFeatures:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`                  |
|  5.0% |                  7 | `specialized PureDeclarationKeyword.init(lexeme:experimentalFeatures:)`           | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`                  |

##### `swift_release` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                        | Location                                                                            |
| ----: | -----------------: | ------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 40.9% |                 54 | `SyntaxVisitor.visitChildren(_:)`                             | `/tmp/*/profile`                                                                    |
| 22.0% |                 29 | `SyntaxVisitor.visitChildren(_:)`                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 19.7% |                 26 | `SyntaxProtocol.kind.getter`                                  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxProtocol.swift`          |
|  6.1% |                  8 | `SyntaxVisitor.visitChildren(_:)`                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`          |
|  2.3% |                  3 | `specialized static Lexer.tokenize(_:from:lookaheadTracker:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`    |

##### `Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                           | Location                       |
| ----: | -----------------: | ------------------------------------------------ | ------------------------------ |
| 61.9% |                 65 | `KindCounter.visitAny(_:)`                       | `./Sources/profile/main.swift` |
| 38.1% |                 40 | `specialized __RawDictionaryStorage.find<A>(_:)` | `/tmp/*/profile`               |

##### `swift_retain` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                        | Location                                                                            |
| ----: | -----------------: | --------------------------------------------- | ----------------------------------------------------------------------------------- |
| 50.0% |                 52 | `SyntaxVisitor.visitChildren(_:)`             | `/tmp/*/profile`                                                                    |
| 19.2% |                 20 | `0xf6704`                                     | `/tmp/*/profile`                                                                    |
| 12.5% |                 13 | `SyntaxVisitor.visit(_:)`                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  7.7% |                  8 | `initializeWithCopy for Lexer.LexemeSequence` | `/tmp/*/profile`                                                                    |
|  4.8% |                  5 | `Parser.parseMemberBlockItem()`               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`            |

##### `Lexer.Cursor.lexIdentifier()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|      % | Wall clock samples | Caller                                                                     | Location                                                                 |
| -----: | -----------------: | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |                101 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |

##### `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Caller                                                        | Location                                                                         |
| ----: | -----------------: | ------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 83.8% |                 83 | `Lexer.LexemeSequence.advance()`                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift` |
|  6.1% |                  6 | `Parser.Lookahead.canParseArgumentLabelList()`                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`                |
|  4.0% |                  4 | `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`          |
|  3.0% |                  3 | `Parser.parseArgLabelList(_:)`                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`                |
|  2.0% |                  2 | `specialized static Lexer.tokenize(_:from:lookaheadTracker:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift` |

##### `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|     % | Wall clock samples | Caller                            | Location                                                                            |
| ----: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| 96.7% |                 88 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  3.3% |                  3 | `SyntaxVisitor.visit(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `<deduplicated_symbol> at 0x6b7f0` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller              | Location                            |
| ----: | -----------------: | ------------------- | ----------------------------------- |
| 54.5% |                 42 | `swift_beginAccess` | `/usr/lib/swift/libswiftCore.dylib` |
| 45.5% |                 35 | `swift_endAccess`   | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_beginAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                                   | Location                                                                            |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| 47.4% |                 36 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                                      |
| 14.5% |                 11 | `SyntaxVisitor.visit(_:)`                                                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  9.2% |                  7 | `BumpPtrAllocator.deinit`                                                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`        |
|  6.6% |                  5 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`           |
|  3.9% |                  3 | `RawIdentifierTypeSyntax.init(_:name:_:genericArgumentClause:_:arena:)`                                                  | `/tmp/*/profile`                                                                    |

##### `_platform_memmove` (`/usr/lib/system/libsystem_platform.dylib`)

|     % | Wall clock samples | Caller                                                                                         | Location                                                                |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 11.8% |                  8 | `Parser.parseTypeAttributeList(misplacedSpecifiers:)`                                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Types.swift`       |
| 11.8% |                  8 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`                                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`    |
| 10.3% |                  7 | `specialized Parser.parseDottedExpressionSuffix<A>(previousNode:)`                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |
|  8.8% |                  6 | `Parser.parseTypeScalar(misplacedSpecifiers:)`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Types.swift`       |
|  8.8% |                  6 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                        |

##### `Hasher._finalize()` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                       | Location         |
| ----: | -----------------: | ---------------------------------------------------------------------------- | ---------------- |
| 91.8% |                 56 | `specialized __RawDictionaryStorage.find<A>(_:)`                             | `/tmp/*/profile` |
|  8.2% |                  5 | `specialized _NativeDictionary._copyOrMoveAndResize(capacity:moveElements:)` | `/tmp/*/profile` |

##### `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Caller                                                      | Location                                                                         |
| ----: | -----------------: | ----------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 91.1% |                 51 | `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`         |
|  8.9% |                  5 | `Lexer.LexemeSequence.advance()`                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift` |

##### `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`)

|     % | Wall clock samples | Caller                                                                                      | Location                                                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 55.4% |                 31 | `specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 44.6% |                 25 | `Parser.parseDeclModifierList()`                                                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Modifiers.swift`    |

##### `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`)

|     % | Wall clock samples | Caller                                                   | Location                                                                 |
| ----: | -----------------: | -------------------------------------------------------- | ------------------------------------------------------------------------ |
| 48.0% |                 24 | `Parser.consumeAnyToken()`                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`       |
| 12.0% |                  6 | `Parser.parseDeclReferenceExpr(_:)`                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`        |
|  8.0% |                  4 | `Parser.parsePostfixExpressionSuffix(_:flavor:pattern:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |
|  6.0% |                  3 | `Parser.parseBindingDeclaration(_:_:inMemberDeclList:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|  6.0% |                  3 | `Parser.parseFunctionParameter()`                        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parameters.swift`   |

##### `specialized __RawDictionaryStorage.find<A>(_:hashValue:)` (`/tmp/*/profile`)

|     % | Wall clock samples | Caller                                                       | Location                       |
| ----: | -----------------: | ------------------------------------------------------------ | ------------------------------ |
| 73.5% |                 36 | `KindCounter.visitAny(_:)`                                   | `./Sources/profile/main.swift` |
| 26.5% |                 13 | `specialized _NativeDictionary.setValue(_:forKey:isUnique:)` | `/tmp/*/profile`               |

##### `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`)

|     % | Wall clock samples | Caller                            | Location                                                                            |
| ----: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| 88.4% |                 38 | `SyntaxVisitor.visit(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 11.6% |                  5 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `specialized __RawDictionaryStorage.find<A>(_:)` (`/tmp/*/profile`)

|     % | Wall clock samples | Caller                                                       | Location                       |
| ----: | -----------------: | ------------------------------------------------------------ | ------------------------------ |
| 88.4% |                 38 | `KindCounter.visitAny(_:)`                                   | `./Sources/profile/main.swift` |
| 11.6% |                  5 | `specialized _NativeDictionary.setValue(_:forKey:isUnique:)` | `/tmp/*/profile`               |

##### `swift_endAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                                   | Location                                                                  |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| 24.4% |                 10 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift` |
| 19.5% |                  8 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                            |
| 19.5% |                  8 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                          |
|  9.8% |                  4 | `RawSimpleStringLiteralExprSyntax.init(_:openingQuote:_:segments:_:closingQuote:_:arena:)`                               | `/tmp/*/profile`                                                          |
|  7.3% |                  3 | `RawIdentifierTypeSyntax.init(_:name:_:genericArgumentClause:_:arena:)`                                                  | `/tmp/*/profile`                                                          |

##### `Lexer.Cursor.advanceValidatingUTF8Character()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`)

|     % | Wall clock samples | Caller                                                                         | Location                                                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 73.7% |                 28 | `Lexer.Cursor.lexIdentifier()`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |
| 21.1% |                  8 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)`     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |
|  2.6% |                  1 | `Lexer.Cursor.lexNumber()`                                                     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |
|  2.6% |                  1 | `Lexer.Cursor.lexCharacterInStringLiteral(stringLiteralKind:delimiterLength:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |

##### `Unicode.Scalar.testCharacterInfo(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/CharacterInfo.swift`)

|     % | Wall clock samples | Caller                                                                     | Location                                                                 |
| ----: | -----------------: | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 97.3% |                 36 | `Lexer.Cursor.lexIdentifier()`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |
|  2.7% |                  1 | `Lexer.Cursor.lexNormal(sourceBufferStart:preferRegexOverBinaryOperator:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift` |

##### `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`)

|      % | Wall clock samples | Caller                    | Location                                                                            |
| -----: | -----------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |                 35 | `SyntaxVisitor.visit(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`)

|     % | Wall clock samples | Caller                                                                                                                                               | Location                                                                                        |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| 23.5% |                  8 | `RawLabeledExprSyntax.init<A>(_:label:_:colon:_:expression:_:trailingComma:_:arena:)`                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift`   |
| 14.7% |                  5 | `RawLabeledExprListSyntax.init(elements:arena:)`                                                                                                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift`   |
| 11.8% |                  4 | `RawTupleTypeElementSyntax.init<A>(_:inoutKeyword:_:firstName:_:secondName:_:colon:_:type:_:ellipsis:_:trailingComma:_:arena:)`                      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesTUVWXYZ.swift` |
|  8.8% |                  3 | `RawMemberBlockItemSyntax.init<A>(_:decl:_:semicolon:_:arena:)`                                                                                      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift`   |
|  5.9% |                  2 | `RawFunctionCallExprSyntax.init<A>(_:calledExpression:_:leftParen:_:arguments:_:rightParen:_:trailingClosure:_:additionalTrailingClosures:_:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesEF.swift`      |

##### `DYLD-STUB$$swift_release` (`/tmp/*/profile`)

|     % | Wall clock samples | Caller                                 | Location                                                                            |
| ----: | -----------------: | -------------------------------------- | ----------------------------------------------------------------------------------- |
| 46.9% |                 15 | `SyntaxVisitor.visitChildren(_:)`      | `/tmp/*/profile`                                                                    |
| 25.0% |                  8 | `SyntaxVisitor.visitChildren(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 18.8% |                  6 | `SyntaxVisitor.visitChildren(_:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`          |
|  6.3% |                  2 | `SyntaxProtocol.kind.getter`           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxProtocol.swift`          |
|  3.1% |                  1 | `outlined destroy of Parser.Lookahead` | `/tmp/*/profile`                                                                    |

##### `BumpPtrAllocator.allocateFromCurrentSlab(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`)

|      % | Wall clock samples | Caller                                            | Location                                                                     |
| -----: | -----------------: | ------------------------------------------------- | ---------------------------------------------------------------------------- |
| 100.0% |                 29 | `BumpPtrAllocator.allocate(byteCount:alignment:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |

##### `Hasher._combine(_:)` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller                                           | Location         |
| -----: | -----------------: | ------------------------------------------------ | ---------------- |
| 100.0% |                 29 | `specialized __RawDictionaryStorage.find<A>(_:)` | `/tmp/*/profile` |

##### `swift_isUniquelyReferenced_native` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller                            | Location                                                                            |
| -----: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |                 29 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift`)

|     % | Wall clock samples | Caller                                       | Location                                                                |
| ----: | -----------------: | -------------------------------------------- | ----------------------------------------------------------------------- |
| 15.4% |                  4 | `Parser.parseReturnStatement(returnHandle:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`  |
| 15.4% |                  4 | `closure #12 in Parser.parseAttribute()`     | `/tmp/*/profile`                                                        |
|  7.7% |                  2 | `Parser.parseDeclReferenceExpr(_:)`          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`       |
|  7.7% |                  2 | `Parser.parseArgumentLabel()`                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Names.swift`       |
|  7.7% |                  2 | `Parser.parseIdentifierExpression(flavor:)`  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |

##### `TokenSpec.init(_:remapping:recoveryPrecedence:allowAtStartOfLine:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpec.swift`)

|     % | Wall clock samples | Caller                                                                                        | Location                                                                 |
| ----: | -----------------: | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 73.1% |                 19 | `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)`                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift` |
| 23.1% |                  6 | `specialized ContextualDeclKeyword.init(lexeme:experimentalFeatures:)`                        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift` |
|  3.8% |                  1 | `specialized Parser.DeclarationAttributeWithSpecialSyntax.init(lexeme:experimentalFeatures:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Attributes.swift`   |

##### `swift_release_n` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller                    | Location                                                                            |
| -----: | -----------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |                 24 | `SyntaxVisitor.visit(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `swift_retain_n` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller                    | Location                                                                            |
| -----: | -----------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |                 24 | `SyntaxVisitor.visit(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `<deduplicated_symbol> at 0x6b7fc` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                  | Location                                                                     |
| ----: | -----------------: | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 86.4% |                 19 | `KindCounter.visitAny(_:)`                                              | `./Sources/profile/main.swift`                                               |
|  4.5% |                  1 | `BumpPtrAllocator.startNewSlab()`                                       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |
|  4.5% |                  1 | `RawCodeBlockItemSyntax.init(_:item:_:semicolon:_:arena:)`              | `/tmp/*/profile`                                                             |
|  4.5% |                  1 | `RawIdentifierTypeSyntax.init(_:name:_:genericArgumentClause:_:arena:)` | `/tmp/*/profile`                                                             |

##### `_platform_memset` (`/usr/lib/system/libsystem_platform.dylib`)

|     % | Wall clock samples | Caller                                                                                                                                                                               | Location                                                                                    |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 35.0% |                  7 | `nanov2_malloc_type_zero_on_alloc`                                                                                                                                                   | `/usr/lib/system/libsystem_malloc.dylib`                                                    |
| 25.0% |                  5 | `RawIdentifierPatternSyntax.init(_:identifier:_:arena:)`                                                                                                                             | `/tmp/*/profile`                                                                            |
| 10.0% |                  2 | `partial apply for closure #1 in RawThenStmtSyntax.init<A>(_:thenKeyword:_:expression:_:arena:)`                                                                                     | `/tmp/*/profile`                                                                            |
|  5.0% |                  1 | `partial apply for closure #1 in RawFunctionCallExprSyntax.init<A>(_:calledExpression:_:leftParen:_:arguments:_:rightParen:_:trailingClosure:_:additionalTrailingClosures:_:arena:)` | `/tmp/*/profile`                                                                            |
|  5.0% |                  1 | `RawInitializerDeclSyntax.init(_:attributes:_:modifiers:_:initKeyword:_:optionalMark:_:genericParameterClause:_:signature:_:genericWhereClause:_:body:_:arena:)`                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesGHI.swift` |

##### `specialized Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller                | Location                            |
| -----: | -----------------: | --------------------- | ----------------------------------- |
| 100.0% |                 18 | `Hasher.init(_seed:)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `_nanov2_free` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Caller                                                                                                                                                                               | Location                            |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| 93.3% |                 14 | `_swift_release_dealloc`                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib` |
|  6.7% |                  1 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `nanov2_malloc_type_zero_on_alloc` (`/usr/lib/system/libsystem_malloc.dylib`)

|      % | Wall clock samples | Caller                                                                          | Location                            |
| -----: | -----------------: | ------------------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |                 14 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_isUniquelyReferenced_nonNull_native` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                  | Location                                                                   |
| ----: | -----------------: | ------------------------------------------------------- | -------------------------------------------------------------------------- |
| 53.8% |                  7 | `KindCounter.visitAny(_:)`                              | `./Sources/profile/main.swift`                                             |
| 23.1% |                  3 | `specialized Array.append<A>(contentsOf:)`              | `/tmp/*/profile`                                                           |
|  7.7% |                  1 | `Parser.parseSequenceExpression(flavor:pattern:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`    |
|  7.7% |                  1 | `Parser.parseSwitchCases(allowStandaloneStmtRecovery:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`    |
|  7.7% |                  1 | `Parser.parseStringLiteral()`                           | `./.build/checkouts/swift-syntax/Sources/SwiftParser/StringLiterals.swift` |

##### `malloc_size` (`/usr/lib/system/libsystem_malloc.dylib`)

|      % | Wall clock samples | Caller                                                                                         | Location         |
| -----: | -----------------: | ---------------------------------------------------------------------------------------------- | ---------------- |
| 100.0% |                 13 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile` |

##### `_ContiguousArrayStorage.__deallocating_deinit` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller                   | Location                            |
| -----: | -----------------: | ------------------------ | ----------------------------------- |
| 100.0% |                  9 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `__bzero` (`/usr/lib/system/libsystem_platform.dylib`)

|     % | Wall clock samples | Caller                                                                                                                                                                               | Location         |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| 71.4% |                  5 | `partial apply for closure #1 in RawPatternExprSyntax.init<A>(_:pattern:_:arena:)`                                                                                                   | `/tmp/*/profile` |
| 14.3% |                  1 | `partial apply for closure #1 in RawOptionalChainingExprSyntax.init<A>(_:expression:_:questionMark:_:arena:)`                                                                        | `/tmp/*/profile` |
| 14.3% |                  1 | `partial apply for closure #1 in RawFunctionCallExprSyntax.init<A>(_:calledExpression:_:leftParen:_:arguments:_:rightParen:_:trailingClosure:_:additionalTrailingClosures:_:arena:)` | `/tmp/*/profile` |

##### `swift_bridgeObjectRelease` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                         | Location                                                                                    |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 50.0% |                  3 | `RawCodeBlockItemListSyntax.init(elements:arena:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesC.swift`   |
| 33.3% |                  2 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                                            |
| 16.7% |                  1 | `RawSwitchCaseItemListSyntax.init(elements:arena:)`                                            | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesQRS.swift` |

##### `swift_deallocClassInstance` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                                                                                               | Location                            |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| 66.7% |                  4 | `_swift_release_dealloc`                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib` |
| 33.3% |                  2 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `_free` (`/usr/lib/system/libsystem_malloc.dylib`)

|      % | Wall clock samples | Caller                   | Location                            |
| -----: | -----------------: | ------------------------ | ----------------------------------- |
| 100.0% |                  6 | `_swift_release_dealloc` | `/usr/lib/swift/libswiftCore.dylib` |

##### `nanov2_size` (`/usr/lib/system/libsystem_malloc.dylib`)

|      % | Wall clock samples | Caller        | Location                                 |
| -----: | -----------------: | ------------- | ---------------------------------------- |
| 100.0% |                  5 | `malloc_size` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `free_small` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Caller                    | Location                                                                     |
| ----: | -----------------: | ------------------------- | ---------------------------------------------------------------------------- |
| 60.0% |                  3 | `BumpPtrAllocator.deinit` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |
| 40.0% |                  2 | `_swift_release_dealloc`  | `/usr/lib/swift/libswiftCore.dylib`                                          |

##### `_szone_free` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Caller                    | Location                                                                     |
| ----: | -----------------: | ------------------------- | ---------------------------------------------------------------------------- |
| 80.0% |                  4 | `_swift_release_dealloc`  | `/usr/lib/swift/libswiftCore.dylib`                                          |
| 20.0% |                  1 | `BumpPtrAllocator.deinit` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |

##### `_dispatch_worker_thread2` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Caller              | Location                                  |
| -----: | -----------------: | ------------------- | ----------------------------------------- |
| 100.0% |                  5 | `_pthread_wqthread` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                             | Location                                                                                      |
| ----: | -----------------: | -------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 66.7% |                  2 | `RawCodeBlockItemListSyntax.init(elements:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesC.swift`     |
| 33.3% |                  1 | `RawLabeledExprListSyntax.init(elements:arena:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |

##### `tiny_free_no_lock` (`/usr/lib/system/libsystem_malloc.dylib`)

|      % | Wall clock samples | Caller      | Location                                 |
| -----: | -----------------: | ----------- | ---------------------------------------- |
| 100.0% |                  3 | `free_tiny` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `small_free_list_remove_ptr_no_clear` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Caller                        | Location                                 |
| ----: | -----------------: | ----------------------------- | ---------------------------------------- |
| 66.7% |                  2 | `small_malloc_from_free_list` | `/usr/lib/system/libsystem_malloc.dylib` |
| 33.3% |                  1 | `free_small`                  | `/usr/lib/system/libsystem_malloc.dylib` |

##### `szone_malloc_should_clear` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Caller                                                                          | Location                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| 66.7% |                  2 | `malloc_type_posix_memalign`                                                    | `/usr/lib/system/libsystem_malloc.dylib` |
| 33.3% |                  1 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib`      |

##### `_platform_memcmp` (`/usr/lib/system/libsystem_platform.dylib`)

|      % | Wall clock samples | Caller                     | Location                                                               |
| -----: | -----------------: | -------------------------- | ---------------------------------------------------------------------- |
| 100.0% |                  3 | `SyntaxText.hasPrefix(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxText.swift` |

##### `malloc_type_malloc` (`/usr/lib/system/libsystem_malloc.dylib`)

|      % | Wall clock samples | Caller                                                                          | Location                            |
| -----: | -----------------: | ------------------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |                  3 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `_swift_release_dealloc` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                                                                                               | Location                                                             |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| 50.0% |                  1 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib`                                  |
| 50.0% |                  1 | `specialized Parser.Lookahead.canRecoverTo<A>(anyIn:overrideRecoveryPrecedence:)`                                                                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Recovery.swift` |

##### `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller              | Location                            |
| -----: | -----------------: | ------------------- | ----------------------------------- |
| 100.0% |                  2 | `swift_allocObject` | `/usr/lib/swift/libswiftCore.dylib` |

##### `_kernelrpc_mach_port_extract_member_trap` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller                     | Location                                 |
| -----: | -----------------: | -------------------------- | ---------------------------------------- |
| 100.0% |                  2 | `mach_port_extract_member` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `__CF_IS_OBJC` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|     % | Wall clock samples | Caller               | Location                                                                        |
| ----: | -----------------: | -------------------- | ------------------------------------------------------------------------------- |
| 50.0% |                  1 | `CFSetContainsValue` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| 50.0% |                  1 | `CFArrayGetCount`    | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `objc_autoreleasePoolPush` (`/usr/lib/libobjc.A.dylib`)

|     % | Wall clock samples | Caller                                        | Location                                                                        |
| ----: | -----------------: | --------------------------------------------- | ------------------------------------------------------------------------------- |
| 50.0% |                  1 | `_CFAutoreleasePoolPush`                      | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| 50.0% |                  1 | `_dispatch_last_resort_autorelease_pool_push` | `/usr/lib/system/libdispatch.dylib`                                             |

### Total wall clock samples

Functions with the most samples collected within the function and its callees.

|     % | Wall clock samples | Function                                                                                                    | Location                                                                            |
| ----: | -----------------: | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 44.7% |              3,048 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)`                                         | `/usr/lib/swift/libswift_Concurrency.dylib`                                         |
| 44.6% |              3,041 | `partial apply for closure #2 in closure #2 in `                                                            | `/tmp/*/profile`                                                                    |
| 44.6% |              3,041 | `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)`                   | `/tmp/*/profile`                                                                    |
| 44.6% |              3,041 | `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` | `/tmp/*/profile`                                                                    |
| 44.5% |              3,040 | `countNodes(in:)`                                                                                           | `./Sources/profile/main.swift`                                                      |
| 44.5% |              3,040 | `closure #2 in closure #2 in `                                                                              | `./Sources/profile/main.swift`                                                      |
| 42.8% |              2,923 | `start_wqthread`                                                                                            | `/usr/lib/system/libsystem_pthread.dylib`                                           |
| 40.5% |              2,766 | `_pthread_wqthread`                                                                                         | `/usr/lib/system/libsystem_pthread.dylib`                                           |
| 39.7% |              2,711 | `__workq_kernreturn`                                                                                        | `/usr/lib/system/libsystem_kernel.dylib`                                            |
| 26.5% |              1,807 | `static Parser.parse(source:)`                                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`         |
| 26.2% |              1,789 | `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)`                              | `/tmp/*/profile`                                                                    |
| 26.2% |              1,789 | `Parser.parseSourceFile()`                                                                                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                |
| 26.2% |              1,785 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)`                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                |
| 26.1% |              1,782 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                |
| 25.4% |              1,734 | `Parser.parseDeclaration(inMemberDeclList:)`                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`            |
| 22.1% |              1,508 | `Parser.parseMemberDeclList()`                                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`            |
| 22.1% |              1,507 | `Parser.parseMemberBlockItem()`                                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`            |
| 17.7% |              1,210 | `SyntaxVisitor.visit(_:)`                                                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 17.7% |              1,210 | `SyntaxVisitor.walk<A>(_:)`                                                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 17.7% |              1,208 | `SyntaxVisitor.visitChildren(_:)`                                                                           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Idle

|     % | Wall clock samples | Function             | Location                                 |
| ----: | -----------------: | -------------------- | ---------------------------------------- |
| 39.7% |              2,711 | `__workq_kernreturn` | `/usr/lib/system/libsystem_kernel.dylib` |
| 13.0% |                887 | `mach_msg2_trap`     | `/usr/lib/system/libsystem_kernel.dylib` |

##### Ours

|     % | Wall clock samples | Function                                                                                                    | Location                                                                            |
| ----: | -----------------: | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 44.6% |              3,041 | `partial apply for closure #2 in closure #2 in `                                                            | `/tmp/*/profile`                                                                    |
| 44.6% |              3,041 | `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)`                   | `/tmp/*/profile`                                                                    |
| 44.6% |              3,041 | `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` | `/tmp/*/profile`                                                                    |
| 44.5% |              3,040 | `countNodes(in:)`                                                                                           | `./Sources/profile/main.swift`                                                      |
| 44.5% |              3,040 | `closure #2 in closure #2 in `                                                                              | `./Sources/profile/main.swift`                                                      |
| 26.5% |              1,807 | `static Parser.parse(source:)`                                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`         |
| 26.2% |              1,789 | `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)`                              | `/tmp/*/profile`                                                                    |
| 26.2% |              1,789 | `Parser.parseSourceFile()`                                                                                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                |
| 26.2% |              1,785 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)`                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                |
| 26.1% |              1,782 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                |
| 25.4% |              1,734 | `Parser.parseDeclaration(inMemberDeclList:)`                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`            |
| 22.1% |              1,508 | `Parser.parseMemberDeclList()`                                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`            |
| 22.1% |              1,507 | `Parser.parseMemberBlockItem()`                                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`            |
| 17.7% |              1,210 | `SyntaxVisitor.visit(_:)`                                                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 17.7% |              1,210 | `SyntaxVisitor.walk<A>(_:)`                                                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 17.7% |              1,208 | `SyntaxVisitor.visitChildren(_:)`                                                                           | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 16.6% |              1,132 | `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)`                             | `/tmp/*/profile`                                                                    |
| 16.1% |              1,102 | `Parser.parseMemberBlock(introducer:)`                                                                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`            |
| 14.9% |              1,018 | `Parser.parseOptionalCodeBlock(allowInitDecl:)`                                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                |
| 12.4% |                848 | `main`                                                                                                      | `./Sources/profile/main.swift`                                                      |

##### Standard library

|     % | Wall clock samples | Function                                                                                                                                                                             | Location                                    |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| 44.7% |              3,048 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)`                                                                                                                  | `/usr/lib/swift/libswift_Concurrency.dylib` |
| 12.4% |                848 | `CFMainExecutor.run()`                                                                                                                                                               | `/usr/lib/swift/libswift_Concurrency.dylib` |
| 12.4% |                848 | `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor`                                                                                                     | `/usr/lib/swift/libswift_Concurrency.dylib` |
| 12.4% |                848 | `swift_task_asyncMainDrainQueueImpl`                                                                                                                                                 | `/usr/lib/swift/libswift_Concurrency.dylib` |
| 12.4% |                848 | `swift_task_asyncMainDrainQueue`                                                                                                                                                     | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  1.9% |                132 | `swift_release`                                                                                                                                                                      | `/usr/lib/swift/libswiftCore.dylib`         |
|  1.8% |                123 | `Hasher.init(_seed:)`                                                                                                                                                                | `/usr/lib/swift/libswiftCore.dylib`         |
|  1.7% |                118 | `swift_beginAccess`                                                                                                                                                                  | `/usr/lib/swift/libswiftCore.dylib`         |
|  1.5% |                104 | `swift_retain`                                                                                                                                                                       | `/usr/lib/swift/libswiftCore.dylib`         |
|  1.1% |                 77 | `<deduplicated_symbol> at 0x6b7f0`                                                                                                                                                   | `/usr/lib/swift/libswiftCore.dylib`         |
|  1.1% |                 76 | `swift_endAccess`                                                                                                                                                                    | `/usr/lib/swift/libswiftCore.dylib`         |
|  1.0% |                 71 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib`         |
|  1.0% |                 66 | `_swift_release_dealloc`                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.9% |                 61 | `Hasher._finalize()`                                                                                                                                                                 | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.7% |                 51 | `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)`                                                                                                             | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  0.7% |                 50 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)`                                                                           | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  0.7% |                 50 | `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)`                                                                                                                           | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  0.7% |                 47 | `_swift_task_enqueueOnExecutor`                                                                                                                                                      | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  0.5% |                 36 | `swift_allocObject`                                                                                                                                                                  | `/usr/lib/swift/libswiftCore.dylib`         |
|  0.5% |                 33 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)`                                                                                                      | `/usr/lib/swift/libswiftCore.dylib`         |

##### Native

|     % | Wall clock samples | Function                               | Location                                                                        |
| ----: | -----------------: | -------------------------------------- | ------------------------------------------------------------------------------- |
| 42.8% |              2,923 | `start_wqthread`                       | `/usr/lib/system/libsystem_pthread.dylib`                                       |
| 40.5% |              2,766 | `_pthread_wqthread`                    | `/usr/lib/system/libsystem_pthread.dylib`                                       |
| 13.0% |                887 | `mach_msg2_internal`                   | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| 13.0% |                887 | `mach_msg_overwrite`                   | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| 13.0% |                887 | `mach_msg`                             | `/usr/lib/system/libsystem_kernel.dylib`                                        |
| 12.4% |                848 | `__CFRunLoopRun`                       | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| 12.4% |                848 | `_CFRunLoopRunSpecificWithOptions`     | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| 12.4% |                848 | `CFRunLoopRun`                         | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
| 12.4% |                848 | `start`                                | `/usr/lib/dyld`                                                                 |
| 12.3% |                840 | `__CFRunLoopServiceMachPort`           | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
|  1.0% |                 68 | `_platform_memmove`                    | `/usr/lib/system/libsystem_platform.dylib`                                      |
|  0.9% |                 59 | `_dispatch_worker_thread2`             | `/usr/lib/system/libdispatch.dylib`                                             |
|  0.8% |                 54 | `_dispatch_root_queue_drain`           | `/usr/lib/system/libdispatch.dylib`                                             |
|  0.7% |                 47 | `_dispatch_send_wakeup_runloop_thread` | `/usr/lib/system/libdispatch.dylib`                                             |
|  0.7% |                 47 | `_dispatch_runloop_queue_poke`         | `/usr/lib/system/libdispatch.dylib`                                             |
|  0.3% |                 21 | `nanov2_malloc_type_zero_on_alloc`     | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  0.3% |                 20 | `_platform_memset`                     | `/usr/lib/system/libsystem_platform.dylib`                                      |
|  0.3% |                 18 | `malloc_size`                          | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  0.2% |                 15 | `_nanov2_free`                         | `/usr/lib/system/libsystem_malloc.dylib`                                        |
|  0.2% |                 15 | `szone_malloc_should_clear`            | `/usr/lib/system/libsystem_malloc.dylib`                                        |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|    % | Wall clock samples | Caller                                                              | Location                                    |
| ---: | -----------------: | ------------------------------------------------------------------- | ------------------------------------------- |
| 0.2% |                  7 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`)

|      % | Wall clock samples | Caller                                                                                    | Location         |
| -----: | -----------------: | ----------------------------------------------------------------------------------------- | ---------------- |
| 100.0% |              3,041 | `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` | `/tmp/*/profile` |

##### `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` (`/tmp/*/profile`)

|      % | Wall clock samples | Caller                                                                                                      | Location         |
| -----: | -----------------: | ----------------------------------------------------------------------------------------------------------- | ---------------- |
| 100.0% |              3,041 | `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` | `/tmp/*/profile` |

##### `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` (`/tmp/*/profile`)

|      % | Wall clock samples | Caller                                                              | Location                                    |
| -----: | -----------------: | ------------------------------------------------------------------- | ------------------------------------------- |
| 100.0% |              3,041 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `countNodes(in:)` (`./Sources/profile/main.swift`)

|      % | Wall clock samples | Caller                         | Location                       |
| -----: | -----------------: | ------------------------------ | ------------------------------ |
| 100.0% |              3,040 | `closure #2 in closure #2 in ` | `./Sources/profile/main.swift` |

##### `closure #2 in closure #2 in ` (`./Sources/profile/main.swift`)

|      % | Wall clock samples | Caller                                           | Location         |
| -----: | -----------------: | ------------------------------------------------ | ---------------- |
| 100.0% |              3,040 | `partial apply for closure #2 in closure #2 in ` | `/tmp/*/profile` |

##### `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`)

|      % | Wall clock samples | Caller           | Location                                  |
| -----: | -----------------: | ---------------- | ----------------------------------------- |
| 100.0% |              2,766 | `start_wqthread` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `__workq_kernreturn` (`/usr/lib/system/libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                                      | Location                                  |
| ----: | -----------------: | ------------------------------------------- | ----------------------------------------- |
| 99.9% |              2,707 | `_pthread_wqthread`                         | `/usr/lib/system/libsystem_pthread.dylib` |
|  0.1% |                  4 | `_pthread_workqueue_add_cooperativethreads` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`)

|      % | Wall clock samples | Caller            | Location                       |
| -----: | -----------------: | ----------------- | ------------------------------ |
| 100.0% |              1,807 | `countNodes(in:)` | `./Sources/profile/main.swift` |

##### `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`)

|      % | Wall clock samples | Caller                     | Location                                                             |
| -----: | -----------------: | -------------------------- | -------------------------------------------------------------------- |
| 100.0% |              1,789 | `Parser.parseSourceFile()` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift` |

##### `Parser.parseSourceFile()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|      % | Wall clock samples | Caller                         | Location                                                                    |
| -----: | -----------------: | ------------------------------ | --------------------------------------------------------------------------- |
| 100.0% |              1,789 | `static Parser.parse(source:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift` |

##### `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|      % | Wall clock samples | Caller                                                                         | Location                                                                 |
| -----: | -----------------: | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 100.0% |              1,785 | `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` | `/tmp/*/profile`                                                         |
|  54.8% |                979 | `Parser.parseOptionalCodeBlock(allowInitDecl:)`                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`     |
|  13.1% |                233 | `Parser.parseSwitchCaseBody()`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |
|   9.5% |                170 | `Parser.parseAccessorBlock()`                                                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|   6.5% |                116 | `Parser.parseIfExpression(ifHandle:)`                                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |

##### `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|      % | Wall clock samples | Caller                                                   | Location                                                             |
| -----: | -----------------: | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 100.0% |              1,782 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift` |

##### `Parser.parseDeclaration(inMemberDeclList:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|      % | Wall clock samples | Caller                                                     | Location                                                                 |
| -----: | -----------------: | ---------------------------------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |              1,734 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`     |
|  85.6% |              1,485 | `Parser.parseMemberBlockItem()`                            | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|   3.1% |                 54 | `closure #2 in Parser.parseDeclaration(inMemberDeclList:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `Parser.parseMemberDeclList()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|     % | Wall clock samples | Caller                                   | Location                                                                 |
| ----: | -----------------: | ---------------------------------------- | ------------------------------------------------------------------------ |
| 72.9% |              1,100 | `Parser.parseMemberBlock(introducer:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 30.5% |                460 | `Parser.parseExtensionDeclaration(_:_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `Parser.parseMemberBlockItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|      % | Wall clock samples | Caller                         | Location                                                                 |
| -----: | -----------------: | ------------------------------ | ------------------------------------------------------------------------ |
| 100.0% |              1,507 | `Parser.parseMemberDeclList()` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|      % | Wall clock samples | Caller                            | Location                                                                            |
| -----: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |              1,210 | `SyntaxVisitor.walk<A>(_:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  99.8% |              1,208 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|   0.2% |                  3 | `SyntaxVisitor.visit(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.walk<A>(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|      % | Wall clock samples | Caller            | Location                       |
| -----: | -----------------: | ----------------- | ------------------------------ |
| 100.0% |              1,210 | `countNodes(in:)` | `./Sources/profile/main.swift` |

##### `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|      % | Wall clock samples | Caller                            | Location                                                                            |
| -----: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |              1,208 | `SyntaxVisitor.visit(_:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|   0.2% |                  3 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`)

|      % | Wall clock samples | Caller                                       | Location                                                                 |
| -----: | -----------------: | -------------------------------------------- | ------------------------------------------------------------------------ |
| 100.0% |              1,132 | `Parser.parseDeclaration(inMemberDeclList:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `Parser.parseMemberBlock(introducer:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|      % | Wall clock samples | Caller                                                                          | Location         |
| -----: | -----------------: | ------------------------------------------------------------------------------- | ---------------- |
| 100.0% |              1,102 | `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` | `/tmp/*/profile` |

##### `Parser.parseOptionalCodeBlock(allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|     % | Wall clock samples | Caller                                     | Location                                                                 |
| ----: | -----------------: | ------------------------------------------ | ------------------------------------------------------------------------ |
| 57.3% |                583 | `Parser.parseFuncDeclaration(_:_:)`        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 24.6% |                250 | `Parser.parseInitializerDeclaration(_:_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 18.7% |                190 | `Parser.parseAccessorDecl(introducer:)`    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `mach_msg2_trap` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller               | Location                                 |
| -----: | -----------------: | -------------------- | ---------------------------------------- |
| 100.0% |                887 | `mach_msg2_internal` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_msg2_internal` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller               | Location                                 |
| -----: | -----------------: | -------------------- | ---------------------------------------- |
| 100.0% |                887 | `mach_msg_overwrite` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_msg_overwrite` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Caller     | Location                                 |
| -----: | -----------------: | ---------- | ---------------------------------------- |
| 100.0% |                887 | `mach_msg` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_msg` (`/usr/lib/system/libsystem_kernel.dylib`)

|     % | Wall clock samples | Caller                                 | Location                                                                        |
| ----: | -----------------: | -------------------------------------- | ------------------------------------------------------------------------------- |
| 94.7% |                840 | `__CFRunLoopServiceMachPort`           | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
|  5.3% |                 47 | `_dispatch_send_wakeup_runloop_thread` | `/usr/lib/system/libdispatch.dylib`                                             |

##### `main` (`./Sources/profile/main.swift`)

|      % | Wall clock samples | Caller  | Location        |
| -----: | -----------------: | ------- | --------------- |
| 100.0% |                848 | `start` | `/usr/lib/dyld` |

##### `CFMainExecutor.run()` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller                                                                           | Location                                    |
| -----: | -----------------: | -------------------------------------------------------------------------------- | ------------------------------------------- |
| 100.0% |                848 | `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller                               | Location                                    |
| -----: | -----------------: | ------------------------------------ | ------------------------------------------- |
| 100.0% |                848 | `swift_task_asyncMainDrainQueueImpl` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_task_asyncMainDrainQueueImpl` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller                           | Location                                    |
| -----: | -----------------: | -------------------------------- | ------------------------------------------- |
| 100.0% |                848 | `swift_task_asyncMainDrainQueue` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_task_asyncMainDrainQueue` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller | Location                       |
| -----: | -----------------: | ------ | ------------------------------ |
| 100.0% |                848 | `main` | `./Sources/profile/main.swift` |

##### `__CFRunLoopRun` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Caller                             | Location                                                                        |
| -----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |                848 | `_CFRunLoopRunSpecificWithOptions` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `_CFRunLoopRunSpecificWithOptions` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Caller         | Location                                                                        |
| -----: | -----------------: | -------------- | ------------------------------------------------------------------------------- |
| 100.0% |                848 | `CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `CFRunLoopRun` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Caller                 | Location                                    |
| -----: | -----------------: | ---------------------- | ------------------------------------------- |
| 100.0% |                848 | `CFMainExecutor.run()` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `__CFRunLoopServiceMachPort` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Caller           | Location                                                                        |
| -----: | -----------------: | ---------------- | ------------------------------------------------------------------------------- |
| 100.0% |                840 | `__CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `swift_release` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                        | Location                                                                            |
| ----: | -----------------: | ------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 40.9% |                 54 | `SyntaxVisitor.visitChildren(_:)`                             | `/tmp/*/profile`                                                                    |
| 22.0% |                 29 | `SyntaxVisitor.visitChildren(_:)`                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 19.7% |                 26 | `SyntaxProtocol.kind.getter`                                  | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxProtocol.swift`          |
|  6.1% |                  8 | `SyntaxVisitor.visitChildren(_:)`                             | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`          |
|  2.3% |                  3 | `specialized static Lexer.tokenize(_:from:lookaheadTracker:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`    |

##### `Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                           | Location                       |
| ----: | -----------------: | ------------------------------------------------ | ------------------------------ |
| 52.8% |                 65 | `KindCounter.visitAny(_:)`                       | `./Sources/profile/main.swift` |
| 47.2% |                 58 | `specialized __RawDictionaryStorage.find<A>(_:)` | `/tmp/*/profile`               |

##### `swift_beginAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                                   | Location                                                                            |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| 50.8% |                 60 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                                      |
| 13.6% |                 16 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`           |
|  9.3% |                 11 | `SyntaxVisitor.visit(_:)`                                                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  5.9% |                  7 | `BumpPtrAllocator.deinit`                                                                                                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift`        |
|  4.2% |                  5 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                                    |

##### `swift_retain` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                        | Location                                                                            |
| ----: | -----------------: | --------------------------------------------- | ----------------------------------------------------------------------------------- |
| 50.0% |                 52 | `SyntaxVisitor.visitChildren(_:)`             | `/tmp/*/profile`                                                                    |
| 19.2% |                 20 | `0xf6704`                                     | `/tmp/*/profile`                                                                    |
| 12.5% |                 13 | `SyntaxVisitor.visit(_:)`                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|  7.7% |                  8 | `initializeWithCopy for Lexer.LexemeSequence` | `/tmp/*/profile`                                                                    |
|  4.8% |                  5 | `Parser.parseMemberBlockItem()`               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`            |

##### `<deduplicated_symbol> at 0x6b7f0` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller              | Location                            |
| ----: | -----------------: | ------------------- | ----------------------------------- |
| 54.5% |                 42 | `swift_beginAccess` | `/usr/lib/swift/libswiftCore.dylib` |
| 45.5% |                 35 | `swift_endAccess`   | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_endAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                                   | Location                                                                                      |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| 35.5% |                 27 | `KindCounter.visitAny(_:)`                                                                                               | `./Sources/profile/main.swift`                                                                |
| 26.3% |                 20 | `specialized static RawSyntax.makeLayout(kind:uninitializedCount:isMaximumNestingLevelOverflow:arena:initializingWith:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`                     |
| 10.5% |                  8 | `RawDeclModifierSyntax.init(_:name:_:detail:_:arena:)`                                                                   | `/tmp/*/profile`                                                                              |
|  5.3% |                  4 | `RawSimpleStringLiteralExprSyntax.init(_:openingQuote:_:segments:_:closingQuote:_:arena:)`                               | `/tmp/*/profile`                                                                              |
|  5.3% |                  4 | `RawMemberAccessExprSyntax.init(_:base:_:period:_:declName:_:arena:)`                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |

##### `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                             | Location                                                                                      |
| ----: | -----------------: | -------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 29.6% |                 21 | `countNodes(in:)`                                  | `./Sources/profile/main.swift`                                                                |
| 25.4% |                 18 | `SyntaxArena.deinit`                               | `/tmp/*/profile`                                                                              |
| 25.4% |                 18 | `Syntax.Info.__deallocating_deinit`                | `/tmp/*/profile`                                                                              |
| 15.5% |                 11 | `RawLabeledExprListSyntax.init(elements:arena:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |
| 11.3% |                  8 | `RawCodeBlockItemListSyntax.init(elements:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesC.swift`     |

##### `_platform_memmove` (`/usr/lib/system/libsystem_platform.dylib`)

|     % | Wall clock samples | Caller                                                                                         | Location                                                                |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| 11.8% |                  8 | `Parser.parseTypeAttributeList(misplacedSpecifiers:)`                                          | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Types.swift`       |
| 11.8% |                  8 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`                                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`    |
| 10.3% |                  7 | `specialized Parser.parseDottedExpressionSuffix<A>(previousNode:)`                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift` |
|  8.8% |                  6 | `Parser.parseTypeScalar(misplacedSpecifiers:)`                                                 | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Types.swift`       |
|  8.8% |                  6 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                        |

##### `_swift_release_dealloc` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                                                                                               | Location                                                             |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| 98.5% |                 65 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib`                                  |
|  1.5% |                  1 | `specialized Parser.Lookahead.canRecoverTo<A>(anyIn:overrideRecoveryPrecedence:)`                                                                                                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Recovery.swift` |

##### `Hasher._finalize()` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                       | Location         |
| ----: | -----------------: | ---------------------------------------------------------------------------- | ---------------- |
| 91.8% |                 56 | `specialized __RawDictionaryStorage.find<A>(_:)`                             | `/tmp/*/profile` |
|  8.2% |                  5 | `specialized _NativeDictionary._copyOrMoveAndResize(capacity:moveElements:)` | `/tmp/*/profile` |

##### `_dispatch_worker_thread2` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Caller              | Location                                  |
| -----: | -----------------: | ------------------- | ----------------------------------------- |
| 100.0% |                 59 | `_pthread_wqthread` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `_dispatch_root_queue_drain` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Caller                     | Location                            |
| -----: | -----------------: | -------------------------- | ----------------------------------- |
| 100.0% |                 54 | `_dispatch_worker_thread2` | `/usr/lib/system/libdispatch.dylib` |

##### `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|     % | Wall clock samples | Caller                                                                                                     | Location                                    |
| ----: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 92.2% |                 47 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  7.8% |                  4 | `swift::AsyncTask::completeFuture(swift::AsyncContext*)`                                                   | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller                                                     | Location                                    |
| -----: | -----------------: | ---------------------------------------------------------- | ------------------------------------------- |
| 100.0% |                 50 | `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller                       | Location                            |
| -----: | -----------------: | ---------------------------- | ----------------------------------- |
| 100.0% |                 50 | `_dispatch_root_queue_drain` | `/usr/lib/system/libdispatch.dylib` |

##### `_swift_task_enqueueOnExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Caller                                                                   | Location                                    |
| -----: | -----------------: | ------------------------------------------------------------------------ | ------------------------------------------- |
| 100.0% |                 47 | `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `_dispatch_send_wakeup_runloop_thread` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Caller                         | Location                            |
| -----: | -----------------: | ------------------------------ | ----------------------------------- |
| 100.0% |                 47 | `_dispatch_runloop_queue_poke` | `/usr/lib/system/libdispatch.dylib` |

##### `_dispatch_runloop_queue_poke` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Caller                          | Location                                    |
| -----: | -----------------: | ------------------------------- | ------------------------------------------- |
| 100.0% |                 47 | `_swift_task_enqueueOnExecutor` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_allocObject` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Caller                                                                                                   | Location                                                                               |
| ----: | -----------------: | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| 52.8% |                 19 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)`           | `/tmp/*/profile`                                                                       |
| 22.2% |                  8 | `static _DictionaryStorage.allocate(scale:age:seed:)`                                                    | `/usr/lib/swift/libswiftCore.dylib`                                                    |
| 11.1% |                  4 | `specialized _ContiguousArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile`                                                                       |
|  5.6% |                  2 | `SyntaxVisitor.visitChildren(_:)`                                                                        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`    |
|  2.8% |                  1 | `SyntaxAnyVisitor.init(viewMode:)`                                                                       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxAnyVisitor.swift` |

##### `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` (`/usr/lib/swift/libswiftCore.dylib`)

|      % | Wall clock samples | Caller              | Location                            |
| -----: | -----------------: | ------------------- | ----------------------------------- |
| 100.0% |                 33 | `swift_allocObject` | `/usr/lib/swift/libswiftCore.dylib` |

##### `nanov2_malloc_type_zero_on_alloc` (`/usr/lib/system/libsystem_malloc.dylib`)

|      % | Wall clock samples | Caller                                                                          | Location                            |
| -----: | -----------------: | ------------------------------------------------------------------------------- | ----------------------------------- |
| 100.0% |                 21 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `_platform_memset` (`/usr/lib/system/libsystem_platform.dylib`)

|     % | Wall clock samples | Caller                                                                                                                                                                               | Location                                                                                    |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| 35.0% |                  7 | `nanov2_malloc_type_zero_on_alloc`                                                                                                                                                   | `/usr/lib/system/libsystem_malloc.dylib`                                                    |
| 25.0% |                  5 | `RawIdentifierPatternSyntax.init(_:identifier:_:arena:)`                                                                                                                             | `/tmp/*/profile`                                                                            |
| 10.0% |                  2 | `partial apply for closure #1 in RawThenStmtSyntax.init<A>(_:thenKeyword:_:expression:_:arena:)`                                                                                     | `/tmp/*/profile`                                                                            |
|  5.0% |                  1 | `partial apply for closure #1 in RawFunctionCallExprSyntax.init<A>(_:calledExpression:_:leftParen:_:arguments:_:rightParen:_:trailingClosure:_:additionalTrailingClosures:_:arena:)` | `/tmp/*/profile`                                                                            |
|  5.0% |                  1 | `RawInitializerDeclSyntax.init(_:attributes:_:modifiers:_:initKeyword:_:optionalMark:_:genericParameterClause:_:signature:_:genericWhereClause:_:body:_:arena:)`                     | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesGHI.swift` |

##### `malloc_size` (`/usr/lib/system/libsystem_malloc.dylib`)

|      % | Wall clock samples | Caller                                                                                         | Location         |
| -----: | -----------------: | ---------------------------------------------------------------------------------------------- | ---------------- |
| 100.0% |                 18 | `specialized _ArrayBuffer._consumeAndCreateNew(bufferIsUnique:minimumCapacity:growForAppend:)` | `/tmp/*/profile` |

##### `_nanov2_free` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Caller                                                                                                                                                                               | Location                            |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- |
| 93.3% |                 14 | `_swift_release_dealloc`                                                                                                                                                             | `/usr/lib/swift/libswiftCore.dylib` |
|  6.7% |                  1 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `szone_malloc_should_clear` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Caller                                                                          | Location                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------- | ---------------------------------------- |
| 53.3% |                  8 | `malloc_type_posix_memalign`                                                    | `/usr/lib/system/libsystem_malloc.dylib` |
| 46.7% |                  7 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib`      |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|     % | Wall clock samples | Callee                                                                                                                                                                               | Location                                    |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| 99.8% |              3,041 | `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)`                                                                          | `/tmp/*/profile`                            |
|  0.2% |                  7 | `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)`                                                                                                                  | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  0.2% |                  6 | `swift::AsyncTask::completeFuture(swift::AsyncContext*)`                                                                                                                             | `/usr/lib/swift/libswift_Concurrency.dylib` |
| <0.1% |                  1 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib`         |

##### `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`)

|      % | Wall clock samples | Callee                                                                                                                                   | Location                                    |
| -----: | -----------------: | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 100.0% |              3,040 | `closure #2 in closure #2 in `                                                                                                           | `./Sources/profile/main.swift`              |
|  <0.1% |                  1 | `swift_task_switchImpl(swift::AsyncContext*, void (swift::AsyncContext* swift_async_context) swiftasynccall*, swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` (`/tmp/*/profile`)

|      % | Wall clock samples | Callee                                           | Location         |
| -----: | -----------------: | ------------------------------------------------ | ---------------- |
| 100.0% |              3,041 | `partial apply for closure #2 in closure #2 in ` | `/tmp/*/profile` |

##### `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` (`/tmp/*/profile`)

|      % | Wall clock samples | Callee                                                                                    | Location         |
| -----: | -----------------: | ----------------------------------------------------------------------------------------- | ---------------- |
| 100.0% |              3,041 | `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` | `/tmp/*/profile` |

##### `countNodes(in:)` (`./Sources/profile/main.swift`)

|     % | Wall clock samples | Callee                                                                                                                                                                               | Location                                                                               |
| ----: | -----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 59.4% |              1,807 | `static Parser.parse(source:)`                                                                                                                                                       | `./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`            |
| 39.8% |              1,210 | `SyntaxVisitor.walk<A>(_:)`                                                                                                                                                          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`    |
|  0.7% |                 21 | `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` | `/usr/lib/swift/libswiftCore.dylib`                                                    |
| <0.1% |                  1 | `SyntaxAnyVisitor.init(viewMode:)`                                                                                                                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxAnyVisitor.swift` |
| <0.1% |                  1 | `swift_allocObject`                                                                                                                                                                  | `/usr/lib/swift/libswiftCore.dylib`                                                    |

##### `closure #2 in closure #2 in ` (`./Sources/profile/main.swift`)

|      % | Wall clock samples | Callee            | Location                       |
| -----: | -----------------: | ----------------- | ------------------------------ |
| 100.0% |              3,040 | `countNodes(in:)` | `./Sources/profile/main.swift` |

##### `start_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`)

|     % | Wall clock samples | Callee              | Location                                  |
| ----: | -----------------: | ------------------- | ----------------------------------------- |
| 94.6% |              2,766 | `_pthread_wqthread` | `/usr/lib/system/libsystem_pthread.dylib` |

##### `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`)

|     % | Wall clock samples | Callee                     | Location                                 |
| ----: | -----------------: | -------------------------- | ---------------------------------------- |
| 97.9% |              2,707 | `__workq_kernreturn`       | `/usr/lib/system/libsystem_kernel.dylib` |
|  2.1% |                 59 | `_dispatch_worker_thread2` | `/usr/lib/system/libdispatch.dylib`      |

##### `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`)

|     % | Wall clock samples | Callee                                                                                                   | Location                                                             |
| ----: | -----------------: | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| 99.0% |              1,789 | `Parser.parseSourceFile()`                                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift` |
|  0.8% |                 15 | `specialized Parser.init(string:maximumNestingLevel:parseTransition:swiftVersion:experimentalFeatures:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`   |
|  0.2% |                  3 | `outlined destroy of Parser`                                                                             | `/tmp/*/profile`                                                     |

##### `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`)

|     % | Wall clock samples | Callee                                                   | Location                                                                                  |
| ----: | -----------------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 99.8% |              1,785 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                      |
|  0.2% |                  4 | `RawCodeBlockItemListSyntax.init(elements:arena:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesC.swift` |

##### `Parser.parseSourceFile()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|      % | Wall clock samples | Callee                                                                         | Location         |
| -----: | -----------------: | ------------------------------------------------------------------------------ | ---------------- |
| 100.0% |              1,789 | `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` | `/tmp/*/profile` |

##### `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|     % | Wall clock samples | Callee                                                       | Location                                                                               |
| ----: | -----------------: | ------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| 99.8% |              1,782 | `Parser.parseItem(isAtTopLevel:allowInitDecl:)`              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                   |
|  2.2% |                 39 | `Parser.registerNodeForIncrementalParse(node:startToken:)`   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/IncrementalParseTransition.swift` |
|  0.8% |                 14 | `RawCodeBlockItemSyntax.init(_:item:_:semicolon:_:arena:)`   | `/tmp/*/profile`                                                                       |
|  0.3% |                  6 | `specialized Keyword.init(_:)`                               | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/Keyword.swift`          |
|  0.1% |                  2 | `specialized _NativeDictionary.setValue(_:forKey:isUnique:)` | `/tmp/*/profile`                                                                       |

##### `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|     % | Wall clock samples | Callee                                                                                      | Location                                                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 97.3% |              1,734 | `Parser.parseDeclaration(inMemberDeclList:)`                                                | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 40.1% |                714 | `Parser.parseStatementItem()`                                                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`     |
| 24.0% |                427 | `Parser.parseExpression(flavor:pattern:)`                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`  |
|  6.6% |                118 | `specialized Parser.parsePoundIfDirective<A>(_:addSemicolonIfNeeded:syntax:)`               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Directives.swift`   |
|  6.0% |                107 | `specialized TokenConsumer.atStartOfDeclaration(isAtTopLevel:allowInitDecl:allowRecovery:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `Parser.parseDeclaration(inMemberDeclList:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|     % | Wall clock samples | Callee                                                                          | Location                                                                 |
| ----: | -----------------: | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 65.3% |              1,132 | `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` | `/tmp/*/profile`                                                         |
| 38.7% |                671 | `Parser.parseFuncDeclaration(_:_:)`                                             | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 35.1% |                608 | `Parser.parseBindingDeclaration(_:_:inMemberDeclList:)`                         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 26.9% |                467 | `Parser.parseExtensionDeclaration(_:_:)`                                        | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
| 20.5% |                355 | `Parser.parseInitializerDeclaration(_:_:)`                                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |

##### `Parser.parseMemberDeclList()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|     % | Wall clock samples | Callee                                               | Location                                                                 |
| ----: | -----------------: | ---------------------------------------------------- | ------------------------------------------------------------------------ |
| 99.9% |              1,507 | `Parser.parseMemberBlockItem()`                      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|  0.1% |                  1 | `RawMemberBlockItemListSyntax.init(elements:arena:)` | `/tmp/*/profile`                                                         |

##### `Parser.parseMemberBlockItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|     % | Wall clock samples | Callee                                                          | Location                                                                                      |
| ----: | -----------------: | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 98.5% |              1,485 | `Parser.parseDeclaration(inMemberDeclList:)`                    | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`                      |
|  0.9% |                 13 | `Parser.registerNodeForIncrementalParse(node:startToken:)`      | `./.build/checkouts/swift-syntax/Sources/SwiftParser/IncrementalParseTransition.swift`        |
|  0.4% |                  6 | `RawMemberBlockItemSyntax.init<A>(_:decl:_:semicolon:_:arena:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesJKLMN.swift` |
|  0.3% |                  5 | `swift_retain`                                                  | `/usr/lib/swift/libswiftCore.dylib`                                                           |

##### `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|     % | Wall clock samples | Callee                            | Location                                                                            |
| ----: | -----------------: | --------------------------------- | ----------------------------------------------------------------------------------- |
| 99.8% |              1,208 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
| 43.5% |                526 | `KindCounter.visitAny(_:)`        | `./Sources/profile/main.swift`                                                      |
| 12.3% |                149 | `SyntaxVisitor.visitChildren(_:)` | `/tmp/*/profile`                                                                    |
|  2.9% |                 35 | `SyntaxVisitor.visitChildren(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntax.swift`           |
|  2.0% |                 24 | `swift_release_n`                 | `/usr/lib/swift/libswiftCore.dylib`                                                 |

##### `SyntaxVisitor.walk<A>(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|      % | Wall clock samples | Callee                    | Location                                                                            |
| -----: | -----------------: | ------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |              1,210 | `SyntaxVisitor.visit(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |

##### `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`)

|      % | Wall clock samples | Callee                                   | Location                                                                            |
| -----: | -----------------: | ---------------------------------------- | ----------------------------------------------------------------------------------- |
| 100.0% |              1,208 | `SyntaxVisitor.visit(_:)`                | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift` |
|   2.4% |                 29 | `swift_release`                          | `/usr/lib/swift/libswiftCore.dylib`                                                 |
|   2.4% |                 29 | `swift_isUniquelyReferenced_native`      | `/usr/lib/swift/libswiftCore.dylib`                                                 |
|   0.7% |                  8 | `DYLD-STUB$$swift_release`               | `/tmp/*/profile`                                                                    |
|   0.6% |                  7 | `specialized RawSyntaxChildren.init(_:)` | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxChildren.swift`          |

##### `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`)

|     % | Wall clock samples | Callee                                                                                                   | Location                                                                              |
| ----: | -----------------: | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 97.3% |              1,102 | `Parser.parseMemberBlock(introducer:)`                                                                   | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`              |
|  1.8% |                 20 | `Parser.parseInheritance()`                                                                              | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Nominals.swift`                  |
|  0.7% |                  8 | `Parser.expectIdentifier(keywordRecovery:allowSelfOrCapitalSelfAsIdentifier:allowKeywordsAsIdentifier:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`                    |
|  0.1% |                  1 | `RawTokenSyntax.init(kind:wholeText:textRange:presence:tokenDiagnostic:arena:)`                          | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/Raw/RawSyntaxNodeProtocol.swift` |

##### `Parser.parseMemberBlock(introducer:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`)

|     % | Wall clock samples | Callee                         | Location                                                                 |
| ----: | -----------------: | ------------------------------ | ------------------------------------------------------------------------ |
| 99.8% |              1,100 | `Parser.parseMemberDeclList()` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift` |
|  0.2% |                  2 | `Parser.consumeAnyToken()`     | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`       |

##### `Parser.parseOptionalCodeBlock(allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`)

|     % | Wall clock samples | Callee                                                   | Location                                                                                  |
| ----: | -----------------: | -------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 96.2% |                979 | `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` | `./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`                      |
|  1.2% |                 12 | `Parser.expectRightBrace(leftBrace:introducer:)`         | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`                        |
|  0.7% |                  7 | `Parser.Lookahead.canRecoverTo(_:_:_:)`                  | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Recovery.swift`                      |
|  0.7% |                  7 | `Parser.consumeAnyToken()`                               | `./.build/checkouts/swift-syntax/Sources/SwiftParser/Parser.swift`                        |
|  0.4% |                  4 | `RawCodeBlockItemListSyntax.init(elements:arena:)`       | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/raw/RawSyntaxNodesC.swift` |

##### `mach_msg2_internal` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Callee           | Location                                 |
| -----: | -----------------: | ---------------- | ---------------------------------------- |
| 100.0% |                887 | `mach_msg2_trap` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_msg_overwrite` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Callee               | Location                                 |
| -----: | -----------------: | -------------------- | ---------------------------------------- |
| 100.0% |                887 | `mach_msg2_internal` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `mach_msg` (`/usr/lib/system/libsystem_kernel.dylib`)

|      % | Wall clock samples | Callee               | Location                                 |
| -----: | -----------------: | -------------------- | ---------------------------------------- |
| 100.0% |                887 | `mach_msg_overwrite` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `main` (`./Sources/profile/main.swift`)

|      % | Wall clock samples | Callee                           | Location                                    |
| -----: | -----------------: | -------------------------------- | ------------------------------------------- |
| 100.0% |                848 | `swift_task_asyncMainDrainQueue` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `CFMainExecutor.run()` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Callee         | Location                                                                        |
| -----: | -----------------: | -------------- | ------------------------------------------------------------------------------- |
| 100.0% |                848 | `CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Callee                 | Location                                    |
| -----: | -----------------: | ---------------------- | ------------------------------------------- |
| 100.0% |                848 | `CFMainExecutor.run()` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_task_asyncMainDrainQueueImpl` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Callee                                                                           | Location                                    |
| -----: | -----------------: | -------------------------------------------------------------------------------- | ------------------------------------------- |
| 100.0% |                848 | `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_task_asyncMainDrainQueue` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Callee                               | Location                                    |
| -----: | -----------------: | ------------------------------------ | ------------------------------------------- |
| 100.0% |                848 | `swift_task_asyncMainDrainQueueImpl` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `__CFRunLoopRun` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|     % | Wall clock samples | Callee                       | Location                                                                        |
| ----: | -----------------: | ---------------------------- | ------------------------------------------------------------------------------- |
| 99.1% |                840 | `__CFRunLoopServiceMachPort` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
|  0.4% |                  3 | `mach_port_extract_member`   | `/usr/lib/system/libsystem_kernel.dylib`                                        |
|  0.2% |                  2 | `__CFRunLoopModeIsEmpty`     | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |
|  0.1% |                  1 | `mach_port_insert_member`    | `/usr/lib/system/libsystem_kernel.dylib`                                        |
|  0.1% |                  1 | `__CFRunLoopDoObservers`     | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `_CFRunLoopRunSpecificWithOptions` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Callee           | Location                                                                        |
| -----: | -----------------: | ---------------- | ------------------------------------------------------------------------------- |
| 100.0% |                848 | `__CFRunLoopRun` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `CFRunLoopRun` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Callee                             | Location                                                                        |
| -----: | -----------------: | ---------------------------------- | ------------------------------------------------------------------------------- |
| 100.0% |                848 | `_CFRunLoopRunSpecificWithOptions` | `/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation` |

##### `start` (`/usr/lib/dyld`)

|      % | Wall clock samples | Callee | Location                       |
| -----: | -----------------: | ------ | ------------------------------ |
| 100.0% |                848 | `main` | `./Sources/profile/main.swift` |

##### `__CFRunLoopServiceMachPort` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`)

|      % | Wall clock samples | Callee     | Location                                 |
| -----: | -----------------: | ---------- | ---------------------------------------- |
| 100.0% |                840 | `mach_msg` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Callee                            | Location                            |
| ----: | -----------------: | --------------------------------- | ----------------------------------- |
| 14.6% |                 18 | `specialized Hasher.init(_seed:)` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_beginAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Callee                             | Location                            |
| ----: | -----------------: | ---------------------------------- | ----------------------------------- |
| 35.6% |                 42 | `<deduplicated_symbol> at 0x6b7f0` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift_endAccess` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Callee                             | Location                            |
| ----: | -----------------: | ---------------------------------- | ----------------------------------- |
| 46.1% |                 35 | `<deduplicated_symbol> at 0x6b7f0` | `/usr/lib/swift/libswiftCore.dylib` |

##### `swift::RefCounts<swift::RefCountBitsT<(swift::RefCountInlinedness)1>>::doDecrementSlow<(swift::PerformDeinit)1>(swift::RefCountBitsT<(swift::RefCountInlinedness)1>, unsigned int)` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Callee                       | Location                                 |
| ----: | -----------------: | ---------------------------- | ---------------------------------------- |
| 91.5% |                 65 | `_swift_release_dealloc`     | `/usr/lib/swift/libswiftCore.dylib`      |
|  2.8% |                  2 | `swift_deallocClassInstance` | `/usr/lib/swift/libswiftCore.dylib`      |
|  1.4% |                  1 | `_nanov2_free`               | `/usr/lib/system/libsystem_malloc.dylib` |

##### `_swift_release_dealloc` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Callee                                          | Location                                                                     |
| ----: | -----------------: | ----------------------------------------------- | ---------------------------------------------------------------------------- |
| 28.8% |                 19 | `BumpPtrAllocator.__deallocating_deinit`        | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/BumpPtrAllocator.swift` |
| 27.3% |                 18 | `ParsingSyntaxArena.__deallocating_deinit`      | `./.build/checkouts/swift-syntax/Sources/SwiftSyntax/SyntaxArena.swift`      |
| 27.3% |                 18 | `Syntax.Info.__deallocating_deinit`             | `/tmp/*/profile`                                                             |
| 21.2% |                 14 | `_nanov2_free`                                  | `/usr/lib/system/libsystem_malloc.dylib`                                     |
| 13.6% |                  9 | `_ContiguousArrayStorage.__deallocating_deinit` | `/usr/lib/swift/libswiftCore.dylib`                                          |

##### `_dispatch_worker_thread2` (`/usr/lib/system/libdispatch.dylib`)

|     % | Wall clock samples | Callee                       | Location                            |
| ----: | -----------------: | ---------------------------- | ----------------------------------- |
| 91.5% |                 54 | `_dispatch_root_queue_drain` | `/usr/lib/system/libdispatch.dylib` |

##### `_dispatch_root_queue_drain` (`/usr/lib/system/libdispatch.dylib`)

|     % | Wall clock samples | Callee                                                     | Location                                    |
| ----: | -----------------: | ---------------------------------------------------------- | ------------------------------------------- |
| 92.6% |                 50 | `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  3.7% |                  2 | `_dispatch_root_queue_poke_slow`                           | `/usr/lib/system/libdispatch.dylib`         |
|  1.9% |                  1 | `_dispatch_last_resort_autorelease_pool_push`              | `/usr/lib/system/libdispatch.dylib`         |

##### `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|     % | Wall clock samples | Callee                                                                                                                                                                                                                                                | Location                                    |
| ----: | -----------------: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 92.2% |                 47 | `_swift_task_enqueueOnExecutor`                                                                                                                                                                                                                       | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  3.9% |                  2 | `swift::updateStatusRecord(swift::AsyncTask*, swift::TaskStatusRecord*, __swift::__runtime::llvm::function_ref<void ()>, swift::ActiveTaskStatus&, __swift::__runtime::llvm::function_ref<void (swift::ActiveTaskStatus, swift::ActiveTaskStatus&)>)` | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  3.9% |                  2 | `swift_task_enqueueGlobalImpl`                                                                                                                                                                                                                        | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|     % | Wall clock samples | Callee                                                                   | Location                                    |
| ----: | -----------------: | ------------------------------------------------------------------------ | ------------------------------------------- |
| 94.0% |                 47 | `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |
|  6.0% |                  3 | `swift::AsyncTask::flagAsRunning()`                                      | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Callee                                                                                                     | Location                                    |
| -----: | -----------------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 100.0% |                 50 | `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` | `/usr/lib/swift/libswift_Concurrency.dylib` |

##### `_swift_task_enqueueOnExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`)

|      % | Wall clock samples | Callee                         | Location                            |
| -----: | -----------------: | ------------------------------ | ----------------------------------- |
| 100.0% |                 47 | `_dispatch_runloop_queue_poke` | `/usr/lib/system/libdispatch.dylib` |

##### `_dispatch_send_wakeup_runloop_thread` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Callee     | Location                                 |
| -----: | -----------------: | ---------- | ---------------------------------------- |
| 100.0% |                 47 | `mach_msg` | `/usr/lib/system/libsystem_kernel.dylib` |

##### `_dispatch_runloop_queue_poke` (`/usr/lib/system/libdispatch.dylib`)

|      % | Wall clock samples | Callee                                 | Location                            |
| -----: | -----------------: | -------------------------------------- | ----------------------------------- |
| 100.0% |                 47 | `_dispatch_send_wakeup_runloop_thread` | `/usr/lib/system/libdispatch.dylib` |

##### `swift_allocObject` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Callee                                                                          | Location                            |
| ----: | -----------------: | ------------------------------------------------------------------------------- | ----------------------------------- |
| 91.7% |                 33 | `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` | `/usr/lib/swift/libswiftCore.dylib` |
|  2.8% |                  1 | `0x19c9c44f8`                                                                   | `<unknown>`                         |

##### `swift::swift_slowAllocTyped(unsigned long, unsigned long, unsigned long long)` (`/usr/lib/swift/libswiftCore.dylib`)

|     % | Wall clock samples | Callee                             | Location                                 |
| ----: | -----------------: | ---------------------------------- | ---------------------------------------- |
| 63.6% |                 21 | `nanov2_malloc_type_zero_on_alloc` | `/usr/lib/system/libsystem_malloc.dylib` |
| 21.2% |                  7 | `szone_malloc_should_clear`        | `/usr/lib/system/libsystem_malloc.dylib` |
|  9.1% |                  3 | `malloc_type_malloc`               | `/usr/lib/system/libsystem_malloc.dylib` |

##### `nanov2_malloc_type_zero_on_alloc` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Callee             | Location                                   |
| ----: | -----------------: | ------------------ | ------------------------------------------ |
| 33.3% |                  7 | `_platform_memset` | `/usr/lib/system/libsystem_platform.dylib` |

##### `malloc_size` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Callee        | Location                                 |
| ----: | -----------------: | ------------- | ---------------------------------------- |
| 27.8% |                  5 | `nanov2_size` | `/usr/lib/system/libsystem_malloc.dylib` |

##### `szone_malloc_should_clear` (`/usr/lib/system/libsystem_malloc.dylib`)

|     % | Wall clock samples | Callee                       | Location                                 |
| ----: | -----------------: | ---------------------------- | ---------------------------------------- |
| 33.3% |                  5 | `small_malloc_should_clear`  | `/usr/lib/system/libsystem_malloc.dylib` |
| 33.3% |                  5 | `tiny_malloc_should_clear`   | `/usr/lib/system/libsystem_malloc.dylib` |
| 13.3% |                  2 | `medium_malloc_should_clear` | `/usr/lib/system/libsystem_malloc.dylib` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Wall clock samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----: | -----------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 39.7% |              2,707 | `__workq_kernreturn` (`/usr/lib/system/libsystem_kernel.dylib`) ← `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`) ← `start_wqthread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 12.3% |                840 | `mach_msg2_trap` (`/usr/lib/system/libsystem_kernel.dylib`) ← `mach_msg2_internal` ← `mach_msg_overwrite` ← `mach_msg` ← `__CFRunLoopServiceMachPort` (`/System/Library/Frameworks/CoreFoundation.framework/Versions/A/CoreFoundation`) ← `__CFRunLoopRun` ← `_CFRunLoopRunSpecificWithOptions` ← `CFRunLoopRun` ← `CFMainExecutor.run()` (`/usr/lib/swift/libswift_Concurrency.dylib`) ← `protocol witness for RunLoopExecutor.run() in conformance DispatchMainExecutor` ← `swift_task_asyncMainDrainQueueImpl` ← `swift_task_asyncMainDrainQueue` ← `main` (`./Sources/profile/main.swift`) ← `start` (`/usr/lib/dyld`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  0.7% |                 47 | `mach_msg2_trap` (`/usr/lib/system/libsystem_kernel.dylib`) ← `mach_msg2_internal` ← `mach_msg_overwrite` ← `mach_msg` ← `_dispatch_send_wakeup_runloop_thread` (`/usr/lib/system/libdispatch.dylib`) ← `_dispatch_runloop_queue_poke` ← `_swift_task_enqueueOnExecutor` (`/usr/lib/swift/libswift_Concurrency.dylib`) ← `swift::AsyncTask::flagAsAndEnqueueOnExecutor(swift::SerialExecutorRef)` ← `swift::runJobInEstablishedExecutorContext(swift::Job*, swift::SerialExecutorRef, swift::TaskExecutorRef)` ← `swift_job_runImpl(swift::Job*, swift::SerialExecutorRef)` ← `_dispatch_root_queue_drain` (`/usr/lib/system/libdispatch.dylib`) ← `_dispatch_worker_thread2` ← `_pthread_wqthread` (`/usr/lib/system/libsystem_pthread.dylib`) ← `start_wqthread`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  0.2% |                 17 | `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.2% |                 16 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.2% |                 15 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.2% |                 14 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                         |
|  0.2% |                 14 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.2% |                 13 | `specialized DeclarationModifier.init(lexeme:experimentalFeatures:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TokenSpecSet.swift`) ← `Parser.parseDeclModifierList()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Modifiers.swift`) ← `Parser.parseDeclaration(inMemberDeclList:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseMemberBlock(introducer:)` ← `specialized Parser.parseNominalTypeDeclaration<A>(for:attrs:introucerHandle:)` (`/tmp/*/profile`) ← `Parser.parseDeclaration(inMemberDeclList:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `Parser.parseSourceFile()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  0.2% |                 13 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.2% |                 12 | `Hasher.init(_seed:)` (`/usr/lib/swift/libswiftCore.dylib`) ← `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`) ← `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  0.2% |                 11 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.2% |                 11 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.1% |                 10 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                         |
|  0.1% |                 10 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  0.1% |                 10 | `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.1% |                 10 | `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.1% |                  9 | `specialized __RawDictionaryStorage.find<A>(_:hashValue:)` (`/tmp/*/profile`) ← `KindCounter.visitAny(_:)` (`./Sources/profile/main.swift`) ← `SyntaxVisitor.visit(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  0.1% |                  9 | `Lexer.Cursor.lexTrivia(mode:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/Cursor.swift`) ← `Lexer.Cursor.nextToken(sourceBufferStart:stateAllocator:)` ← `Lexer.LexemeSequence.advance()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Lexer/LexemeSequence.swift`) ← `Parser.parsePrimaryExpression(pattern:flavor:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Expressions.swift`) ← `Parser.parseUnaryExpression(flavor:pattern:)` ← `Parser.parseSequenceExpressionElement(flavor:pattern:)` ← `Parser.parseSequenceExpression(flavor:pattern:)` ← `Parser.parseExpression(flavor:pattern:)` ← `Parser.parseReturnStatement(returnHandle:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Statements.swift`) ← `Parser.parseStatement()` ← `Parser.parseStatementItem()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `Parser.parseOptionalCodeBlock(allowInitDecl:)` ← `Parser.parseFuncDeclaration(_:_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/Declarations.swift`) ← `Parser.parseDeclaration(inMemberDeclList:)` ← `Parser.parseMemberBlockItem()` ← `Parser.parseMemberDeclList()` ← `Parser.parseExtensionDeclaration(_:_:)` ← `Parser.parseDeclaration(inMemberDeclList:)` ← `Parser.parseItem(isAtTopLevel:allowInitDecl:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `Parser.parseCodeBlockItem(isAtTopLevel:allowInitDecl:)` ← `specialized Parser.parseCodeBlockItemList(isAtTopLevel:allowInitDecl:until:)` (`/tmp/*/profile`) ← `Parser.parseSourceFile()` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/TopLevel.swift`) ← `static Parser.parse(source:)` (`./.build/checkouts/swift-syntax/Sources/SwiftParser/ParseSourceFile.swift`) ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`) |
|  0.1% |                  8 | `SyntaxVisitor.visitChildren(_:)` (`./.build/checkouts/swift-syntax/Sources/SwiftSyntax/generated/SyntaxVisitor.swift`) ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.visitChildren(_:)` ← `SyntaxVisitor.visit(_:)` ← `SyntaxVisitor.walk<A>(_:)` ← `countNodes(in:)` (`./Sources/profile/main.swift`) ← `closure #2 in closure #2 in ` ← `partial apply for closure #2 in closure #2 in ` (`/tmp/*/profile`) ← `specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `partial apply for specialized thunk for @escaping @isolated(any) @callee_guaranteed @async () -> (@out A)` ← `completeTaskWithClosure(swift::AsyncContext*, swift::SwiftError*)` (`/usr/lib/swift/libswift_Concurrency.dylib`)                                                                                                                                                                                                                                                                                                                                                                                         |
