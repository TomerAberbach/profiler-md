import Foundation
import SwiftParser
import SwiftSyntax

final class KindCounter: SyntaxAnyVisitor {
  var counts: [SyntaxKind: Int] = [:]

  override func visitAny(_ node: Syntax) -> SyntaxVisitorContinueKind {
    counts[node.kind, default: 0] += 1
    return .visitChildren
  }
}

func countNodes(in source: String) async -> Int {
  let counter = KindCounter(viewMode: .sourceAccurate)
  counter.walk(Parser.parse(source: source))
  return counter.counts.values.reduce(0, +)
}

let arguments = CommandLine.arguments
guard arguments.count == 4,
  let passes = Int(arguments[2]), passes > 0,
  let width = Int(arguments[3]), width > 0
else {
  FileHandle.standardError.write(Data("usage: profile <directory> <passes> <tasks>\n".utf8))
  exit(2)
}
let root = arguments[1]

var paths: [String] = []
let enumerator = FileManager.default.enumerator(atPath: root)!
for case let path as String in enumerator where path.hasSuffix(".swift") {
  paths.append(root + "/" + path)
}
paths.sort()
let sources = paths.compactMap { try? String(contentsOfFile: $0, encoding: .utf8) }

// The main thread waits in its run loop while the tasks parse, as an app's does.
let work = Array(repeatElement(sources, count: passes).joined())
let nodes = await withTaskGroup(of: Int.self) { group in
  var remaining = work[...]
  for source in remaining.prefix(width) {
    group.addTask { await countNodes(in: source) }
  }
  remaining = remaining.dropFirst(width)
  var total = 0
  while let count = await group.next() {
    total += count
    if let source = remaining.popFirst() {
      group.addTask { await countNodes(in: source) }
    }
  }
  return total
}

print("parsed \(sources.count) files x \(passes) passes: \(nodes) nodes")
