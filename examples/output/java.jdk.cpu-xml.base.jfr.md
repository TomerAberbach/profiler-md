# Sampling profile

Collected 697 samples in a 34.31s recording.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Standard library | 79.2% |     552 |
| Ours             | 20.8% |     145 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 692 samples (99.3%) main(String[]) at org.apache.tika.cli.TikaCLI
│   └── 692 samples (99.3%) process(String)
│       ├── 685 samples (98.3%) process(InputStream, OutputStream, Metadata) at org.apache.tika.cli.TikaCLI$OutputType
│       │   └── 685 samples (98.3%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.AutoDetectParser
│       │       ├── … 637 samples (91.4%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.CompositeParser
│       │       │   ├── … 572 samples (82.1%) handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil) at org.apache.tika.parser.odf.OpenDocumentParser
│       │       │   │   ├── … 503 samples (72.2%, self 0.9%) scanDocument(boolean) at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl
│       │       │   │   │   ├── … 445 samples (63.8%, self 1.6%) next() at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver
│       │       │   │   │   │   ├── 337 samples (48.4%, self 1.0%) scanStartElement() at com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl
│       │       │   │   │   │   │   ├── 155 samples (22.2%, self 0.7%) scanAttribute(XMLAttributesImpl)
│       │       │   │   │   │   │   │   ├── 83 samples (11.9%, self 4.0%, self 8.0% globally) scanQName(QName, XMLScanner$NameType) at com.sun.org.apache.xerces.internal.impl.XMLEntityScanner
│       │       │   │   │   │   │   │   │   ├── 35 samples (5.0%, self 2.9%, self 4.6% globally) addSymbol(char[], int, int) at com.sun.org.apache.xerces.internal.util.SymbolTable
│       │       │   │   │   │   │   │   │   │   └── 15 samples (2.2%, self 3.7% globally) hash(char[], int, int)
│       │       │   │   │   │   │   │   │   └── … 20 samples (2.9%, self 5.7% globally) addValue(int, String, int) at com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer
│       │       │   │   │   │   │   │   ├── 46 samples (6.6%, self 0.9%) scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean) at com.sun.org.apache.xerces.internal.impl.XMLScanner
│       │       │   │   │   │   │   │   │   ├── 37 samples (5.3%, self 4.9%) scanLiteral(int, XMLString, boolean) at com.sun.org.apache.xerces.internal.impl.XMLEntityScanner
│       │       │   │   │   │   │   │   │   └── 3 samples (0.4%, self 1.1% globally) normalizeNewlines(short, XMLString, boolean, boolean, XMLScanner$NameType) at com.sun.org.apache.xerces.internal.impl.XMLEntityScanner
│       │       │   │   │   │   │   │   └── 21 samples (3.0%) 4 more callees, led by (1.6%) getURI(String) at com.sun.org.apache.xerces.internal.util.NamespaceSupport
│       │       │   │   │   │   │   ├── 59 samples (8.5%) startElement(QName, XMLAttributes, Augmentations) at com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser
│       │       │   │   │   │   │   │   └── 56 samples (8.0%) startElement(String, String, String, Attributes) at org.apache.tika.sax.ContentHandlerDecorator
│       │       │   │   │   │   │   │       ├── 28 samples (4.0%, self 3.0%, self 3.9% globally) startElement(String, String, String, Attributes) at org.apache.tika.parser.odf.NSNormalizerContentHandler
│       │       │   │   │   │   │   │       │   └── 6 samples (0.9%) addAttribute(String, String, String, String, String) at org.xml.sax.helpers.AttributesImpl
│       │       │   │   │   │   │   │       └── 26 samples (3.7%) 4 more callees, led by (2.4%) startElement(String, String, String, Attributes) at org.apache.tika.parser.odf.OpenDocumentBodyHandler
│       │       │   │   │   │   │   ├── 23 samples (3.3%, self 5.0% globally) getURI(String) at com.sun.org.apache.xerces.internal.util.NamespaceSupport
│       │       │   │   │   │   │   └── 93 samples (13.3%) 4 more callees, led by (8.3%) scanQName(QName, XMLScanner$NameType) at com.sun.org.apache.xerces.internal.impl.XMLEntityScanner
│       │       │   │   │   │   ├── 28 samples (4.0%, self 3.6%) scanContent(XMLString) at com.sun.org.apache.xerces.internal.impl.XMLEntityScanner
│       │       │   │   │   │   └── 69 samples (9.9%) 4 more callees, led by (6.6%) scanEndElement() at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl
│       │       │   │   │   └── 49 samples (7.0%) 2 more callees, led by (6.9%) characters(XMLString, Augmentations) at com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser
│       │       │   │   ├── … 51 samples (7.3%) eval(byte[]) at org.apache.tika.mime.Magic
│       │       │   │   │   ├── 44 samples (6.3%) eval(byte[]) at org.apache.tika.mime.MagicMatch
│       │       │   │   │   │   └── 41 samples (5.9%, self 1.1% globally) detect(InputStream, Metadata) at org.apache.tika.detect.MagicDetector
│       │       │   │   │   │       ├── 22 samples (3.2%, self 6.6% globally) toLowerCase(int) at java.lang.Character
│       │       │   │   │   │       └── 16 samples (2.3%) 2 more callees, led by (2.0%) lookingAt() at java.util.regex.Matcher
│       │       │   │   │   └── 4 samples (0.6%) eval(byte[]) at org.apache.tika.mime.MinShouldMatchClause
│       │       │   │   └── 16 samples (2.3%) 2 more callees, led by (1.1%) checkForEncryption(InputStream, ParseContext)
│       │       │   └── 62 samples (8.9%) 3 more callees, led by (4.2%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.image.AbstractImageParser
│       │       └── … 48 samples (6.9%) detect(InputStream, Metadata) at org.apache.tika.detect.CompositeDetector
│       │           └── 48 samples (6.9%) 2 more callees, led by (6.5%) detect(InputStream, Metadata) at org.apache.tika.mime.MimeTypes
│       └── 7 samples (1.0%) 2 more callees, led by (0.9%) configure()
└── 2 samples (0.3%) <clinit>() at org.apache.tika.cli.TikaCLI
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                              | Location                                                                                       |
| ---: | ------: | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 8.0% |      56 | `scanQName(QName, XMLScanner$NameType)`               | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 6.6% |      46 | `toLowerCase(int)`                                    | `java.lang.Character`                                                                          |
| 5.7% |      40 | `addValue(int, String, int)`                          | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`                                    |
| 5.0% |      35 | `scanLiteral(int, XMLString, boolean)`                | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 5.0% |      35 | `getURI(String)`                                      | `com.sun.org.apache.xerces.internal.util.NamespaceSupport`                                     |
| 4.6% |      32 | `addSymbol(char[], int, int)`                         | `com.sun.org.apache.xerces.internal.util.SymbolTable`                                          |
| 3.9% |      27 | `startElement(String, String, String, Attributes)`    | `org.apache.tika.parser.odf.NSNormalizerContentHandler`                                        |
| 3.9% |      27 | `scanContent(XMLString)`                              | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 3.7% |      26 | `hash(char[], int, int)`                              | `com.sun.org.apache.xerces.internal.util.SymbolTable`                                          |
| 2.6% |      18 | `filter(char[], int, int, SafeContentHandler$Output)` | `org.apache.tika.sax.SafeContentHandler`                                                       |
| 2.2% |      15 | `skipString(String)`                                  | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 2.0% |      14 | `outputCharacters(char[], int, int)`                  | `com.sun.org.apache.xml.internal.serializer.ToStream`                                          |
| 2.0% |      14 | `isInvalid(String)`                                   | `org.apache.tika.sax.SafeContentHandler`                                                       |
| 1.9% |      13 | `characters(char[], int, int)`                        | `org.apache.tika.sax.ContentHandlerDecorator`                                                  |
| 1.9% |      13 | `match(int, int)`                                     | `java.util.regex.Matcher`                                                                      |
| 1.6% |      11 | `next()`                                              | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
| 1.6% |      11 | `equals(Object)`                                      | `javax.xml.namespace.QName`                                                                    |
| 1.4% |      10 | `skipSpaces()`                                        | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 1.4% |      10 | `match(Matcher, int, CharSequence)`                   | `java.util.regex.Pattern$BmpCharProperty`                                                      |
| 1.1% |       8 | `detect(InputStream, Metadata)`                       | `org.apache.tika.detect.MagicDetector`                                                         |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Standard library

|    % | Samples | Function                                                                                         | Location                                                                                       |
| ---: | ------: | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| 8.0% |      56 | `scanQName(QName, XMLScanner$NameType)`                                                          | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 6.6% |      46 | `toLowerCase(int)`                                                                               | `java.lang.Character`                                                                          |
| 5.7% |      40 | `addValue(int, String, int)`                                                                     | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`                                    |
| 5.0% |      35 | `scanLiteral(int, XMLString, boolean)`                                                           | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 5.0% |      35 | `getURI(String)`                                                                                 | `com.sun.org.apache.xerces.internal.util.NamespaceSupport`                                     |
| 4.6% |      32 | `addSymbol(char[], int, int)`                                                                    | `com.sun.org.apache.xerces.internal.util.SymbolTable`                                          |
| 3.9% |      27 | `scanContent(XMLString)`                                                                         | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 3.7% |      26 | `hash(char[], int, int)`                                                                         | `com.sun.org.apache.xerces.internal.util.SymbolTable`                                          |
| 2.2% |      15 | `skipString(String)`                                                                             | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 2.0% |      14 | `outputCharacters(char[], int, int)`                                                             | `com.sun.org.apache.xml.internal.serializer.ToStream`                                          |
| 1.9% |      13 | `match(int, int)`                                                                                | `java.util.regex.Matcher`                                                                      |
| 1.6% |      11 | `next()`                                                                                         | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
| 1.6% |      11 | `equals(Object)`                                                                                 | `javax.xml.namespace.QName`                                                                    |
| 1.4% |      10 | `skipSpaces()`                                                                                   | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 1.4% |      10 | `match(Matcher, int, CharSequence)`                                                              | `java.util.regex.Pattern$BmpCharProperty`                                                      |
| 1.1% |       8 | `normalizeNewlines(short, XMLString, boolean, boolean, XMLScanner$NameType)`                     | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 1.0% |       7 | `read(char[], int, int)`                                                                         | `com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`                                        |
| 1.0% |       7 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner`                                           |
| 1.0% |       7 | `scanStartElement()`                                                                             | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
| 1.0% |       7 | `write(char[], int, int)`                                                                        | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`                              |

##### Ours

|    % | Samples | Function                                                     | Location                                                                 |
| ---: | ------: | ------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 3.9% |      27 | `startElement(String, String, String, Attributes)`           | `org.apache.tika.parser.odf.NSNormalizerContentHandler`                  |
| 2.6% |      18 | `filter(char[], int, int, SafeContentHandler$Output)`        | `org.apache.tika.sax.SafeContentHandler`                                 |
| 2.0% |      14 | `isInvalid(String)`                                          | `org.apache.tika.sax.SafeContentHandler`                                 |
| 1.9% |      13 | `characters(char[], int, int)`                               | `org.apache.tika.sax.ContentHandlerDecorator`                            |
| 1.1% |       8 | `detect(InputStream, Metadata)`                              | `org.apache.tika.detect.MagicDetector`                                   |
| 1.0% |       7 | `startElement(String, String, String, Attributes)`           | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                     |
| 1.0% |       7 | `endElement(String, String, String)`                         | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                     |
| 1.0% |       7 | `addAttribute(String, String, String, String, String)`       | `org.xml.sax.helpers.AttributesImpl`                                     |
| 0.6% |       4 | `get()`                                                      | `org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder` |
| 0.6% |       4 | `read(byte[], int, int)`                                     | `org.apache.commons.io.input.ProxyInputStream`                           |
| 0.4% |       3 | `startElement(String, String, String, Attributes)`           | `org.apache.tika.sax.ContentHandlerDecorator`                            |
| 0.4% |       3 | `isTextNode(String, String)`                                 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                     |
| 0.4% |       3 | `endElement(String, String, String)`                         | `org.apache.tika.sax.ContentHandlerDecorator`                            |
| 0.4% |       3 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.microsoft.WMFParser`                             |
| 0.3% |       2 | `getMimeType(byte[])`                                        | `org.apache.tika.mime.MimeTypes`                                         |
| 0.3% |       2 | `<init>(InputStream)`                                        | `org.apache.poi.hwmf.usermodel.HwmfPicture`                              |
| 0.3% |       2 | `lazyEndHead(boolean)`                                       | `org.apache.tika.sax.XHTMLContentHandler`                                |
| 0.3% |       2 | `needsCompleteFiltering(String, String)`                     | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                     |
| 0.1% |       1 | `startElement(String, String, String, Attributes)`           | `org.apache.tika.sax.SafeContentHandler`                                 |
| 0.1% |       1 | `<init>()`                                                   | `org.apache.tika.config.TikaConfig`                                      |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Location                                                       |
| ----: | ------: | -------------------------------------------------------------- |
| 62.5% |      35 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:843` |
| 14.3% |       8 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:859` |
|  8.9% |       5 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:848` |
|  7.1% |       4 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:871` |
|  7.1% |       4 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:884` |

##### `toLowerCase(int)` (`java.lang.Character`)

|      % | Samples | Location                    |
| -----: | ------: | --------------------------- |
| 100.0% |      46 | `java.lang.Character:10965` |

##### `addValue(int, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`)

|     % | Samples | Location                                                        |
| ----: | ------: | --------------------------------------------------------------- |
| 95.0% |      38 | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer:141` |
|  5.0% |       2 | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer:143` |

##### `scanLiteral(int, XMLString, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Location                                                        |
| ----: | ------: | --------------------------------------------------------------- |
| 82.9% |      29 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1155` |
|  8.6% |       3 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1137` |
|  5.7% |       2 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1149` |
|  2.9% |       1 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1163` |

##### `getURI(String)` (`com.sun.org.apache.xerces.internal.util.NamespaceSupport`)

|      % | Samples | Location                                                       |
| -----: | ------: | -------------------------------------------------------------- |
| 100.0% |      35 | `com.sun.org.apache.xerces.internal.util.NamespaceSupport:199` |

##### `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 84.4% |      27 | `com.sun.org.apache.xerces.internal.util.SymbolTable:219` |
| 15.6% |       5 | `com.sun.org.apache.xerces.internal.util.SymbolTable:217` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |      27 | `org.apache.tika.parser.odf.NSNormalizerContentHandler:62` |

##### `scanContent(XMLString)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Location                                                        |
| ----: | ------: | --------------------------------------------------------------- |
| 63.0% |      17 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1057` |
| 37.0% |      10 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1064` |

##### `hash(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`)

|      % | Samples | Location                                                  |
| -----: | ------: | --------------------------------------------------------- |
| 100.0% |      26 | `com.sun.org.apache.xerces.internal.util.SymbolTable:294` |

##### `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`)

|      % | Samples | Location                                    |
| -----: | ------: | ------------------------------------------- |
| 100.0% |      18 | `org.apache.tika.sax.SafeContentHandler:98` |

##### `skipString(String)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|      % | Samples | Location                                                        |
| -----: | ------: | --------------------------------------------------------------- |
| 100.0% |      15 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1614` |

##### `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

|     % | Samples | Location                                                   |
| ----: | ------: | ---------------------------------------------------------- |
| 35.7% |       5 | `com.sun.org.apache.xml.internal.serializer.ToStream:1495` |
| 35.7% |       5 | `com.sun.org.apache.xml.internal.serializer.ToStream:1485` |
| 21.4% |       3 | `com.sun.org.apache.xml.internal.serializer.ToStream:1465` |
|  7.1% |       1 | `com.sun.org.apache.xml.internal.serializer.ToStream:1456` |

##### `isInvalid(String)` (`org.apache.tika.sax.SafeContentHandler`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |      14 | `org.apache.tika.sax.SafeContentHandler:121` |

##### `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|     % | Samples | Location                                          |
| ----: | ------: | ------------------------------------------------- |
| 92.3% |      12 | `org.apache.tika.sax.ContentHandlerDecorator:143` |
|  7.7% |       1 | `org.apache.tika.sax.ContentHandlerDecorator:145` |

##### `match(int, int)` (`java.util.regex.Matcher`)

|      % | Samples | Location                       |
| -----: | ------: | ------------------------------ |
| 100.0% |      13 | `java.util.regex.Matcher:1794` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`)

|     % | Samples | Location                                                                                            |
| ----: | ------: | --------------------------------------------------------------------------------------------------- |
| 54.5% |       6 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver:2726` |
| 27.3% |       3 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver:2679` |
|  9.1% |       1 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver:3001` |
|  9.1% |       1 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver:2992` |

##### `equals(Object)` (`javax.xml.namespace.QName`)

|      % | Samples | Location                        |
| -----: | ------: | ------------------------------- |
| 100.0% |      11 | `javax.xml.namespace.QName:311` |

##### `skipSpaces()` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Location                                                        |
| ----: | ------: | --------------------------------------------------------------- |
| 90.0% |       9 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1503` |
| 10.0% |       1 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1442` |

##### `match(Matcher, int, CharSequence)` (`java.util.regex.Pattern$BmpCharProperty`)

|     % | Samples | Location                                       |
| ----: | ------: | ---------------------------------------------- |
| 60.0% |       6 | `java.util.regex.Pattern$BmpCharProperty:4133` |
| 40.0% |       4 | `java.util.regex.Pattern$BmpCharProperty:4134` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`)

|     % | Samples | Location                                   |
| ----: | ------: | ------------------------------------------ |
| 62.5% |       5 | `org.apache.tika.detect.MagicDetector:420` |
| 25.0% |       2 | `org.apache.tika.detect.MagicDetector:376` |
| 12.5% |       1 | `org.apache.tika.detect.MagicDetector:408` |

##### `normalizeNewlines(short, XMLString, boolean, boolean, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|      % | Samples | Location                                                        |
| -----: | ------: | --------------------------------------------------------------- |
| 100.0% |       8 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:2191` |

##### `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`)

|     % | Samples | Location                                                    |
| ----: | ------: | ----------------------------------------------------------- |
| 57.1% |       4 | `com.sun.org.apache.xerces.internal.impl.io.UTF8Reader:336` |
| 42.9% |       3 | `com.sun.org.apache.xerces.internal.impl.io.UTF8Reader:327` |

##### `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`)

|     % | Samples | Location                                                 |
| ----: | ------: | -------------------------------------------------------- |
| 57.1% |       4 | `com.sun.org.apache.xerces.internal.impl.XMLScanner:874` |
| 42.9% |       3 | `com.sun.org.apache.xerces.internal.impl.XMLScanner:857` |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|     % | Samples | Location                                                               |
| ----: | ------: | ---------------------------------------------------------------------- |
| 42.9% |       3 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:252` |
| 42.9% |       3 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:261` |
| 14.3% |       1 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:195` |

##### `write(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`)

|     % | Samples | Location                                                              |
| ----: | ------: | --------------------------------------------------------------------- |
| 85.7% |       6 | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered:268` |
| 14.3% |       1 | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered:271` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|     % | Samples | Location                                                 |
| ----: | ------: | -------------------------------------------------------- |
| 28.6% |       2 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:383` |
| 14.3% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:425` |
| 14.3% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:421` |
| 14.3% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:426` |
| 14.3% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:428` |

##### `endElement(String, String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|     % | Samples | Location                                                 |
| ----: | ------: | -------------------------------------------------------- |
| 57.1% |       4 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:501` |
| 14.3% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:486` |
| 14.3% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:478` |
| 14.3% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:481` |

##### `addAttribute(String, String, String, String, String)` (`org.xml.sax.helpers.AttributesImpl`)

|      % | Samples | Location                                 |
| -----: | ------: | ---------------------------------------- |
| 100.0% |       7 | `org.xml.sax.helpers.AttributesImpl:395` |

##### `get()` (`org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder`)

|      % | Samples | Location                                                                     |
| -----: | ------: | ---------------------------------------------------------------------------- |
| 100.0% |       4 | `org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder:118` |

##### `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`)

|     % | Samples | Location                                           |
| ----: | ------: | -------------------------------------------------- |
| 50.0% |       2 | `org.apache.commons.io.input.ProxyInputStream:337` |
| 25.0% |       1 | `org.apache.commons.io.input.ProxyInputStream:341` |
| 25.0% |       1 | `org.apache.commons.io.input.ProxyInputStream:338` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|     % | Samples | Location                                          |
| ----: | ------: | ------------------------------------------------- |
| 66.7% |       2 | `org.apache.tika.sax.ContentHandlerDecorator:125` |
| 33.3% |       1 | `org.apache.tika.sax.ContentHandlerDecorator:127` |

##### `isTextNode(String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|     % | Samples | Location                                                 |
| ----: | ------: | -------------------------------------------------------- |
| 66.7% |       2 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:217` |
| 33.3% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:218` |

##### `endElement(String, String, String)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|      % | Samples | Location                                          |
| -----: | ------: | ------------------------------------------------- |
| 100.0% |       3 | `org.apache.tika.sax.ContentHandlerDecorator:134` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.microsoft.WMFParser`)

|     % | Samples | Location                                        |
| ----: | ------: | ----------------------------------------------- |
| 66.7% |       2 | `org.apache.tika.parser.microsoft.WMFParser:74` |
| 33.3% |       1 | `org.apache.tika.parser.microsoft.WMFParser:84` |

##### `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       2 | `org.apache.tika.mime.MimeTypes:246` |

##### `<init>(InputStream)` (`org.apache.poi.hwmf.usermodel.HwmfPicture`)

|     % | Samples | Location                                        |
| ----: | ------: | ----------------------------------------------- |
| 50.0% |       1 | `org.apache.poi.hwmf.usermodel.HwmfPicture:100` |
| 50.0% |       1 | `org.apache.poi.hwmf.usermodel.HwmfPicture:125` |

##### `lazyEndHead(boolean)` (`org.apache.tika.sax.XHTMLContentHandler`)

|      % | Samples | Location                                      |
| -----: | ------: | --------------------------------------------- |
| 100.0% |       2 | `org.apache.tika.sax.XHTMLContentHandler:159` |

##### `needsCompleteFiltering(String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|      % | Samples | Location                                                 |
| -----: | ------: | -------------------------------------------------------- |
| 100.0% |       2 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:187` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.SafeContentHandler`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |       1 | `org.apache.tika.sax.SafeContentHandler:170` |

##### `<init>()` (`org.apache.tika.config.TikaConfig`)

|      % | Samples | Location                                |
| -----: | ------: | --------------------------------------- |
| 100.0% |       1 | `org.apache.tika.config.TikaConfig:260` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Caller                             | Location                                                           |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------ |
| 53.6% |      30 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
| 46.4% |      26 | `scanStartElement()`               | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `toLowerCase(int)` (`java.lang.Character`)

|      % | Samples | Caller                          | Location                               |
| -----: | ------: | ------------------------------- | -------------------------------------- |
| 100.0% |      46 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.MagicDetector` |

##### `addValue(int, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`)

|      % | Samples | Caller                                            | Location                                                    |
| -----: | ------: | ------------------------------------------------- | ----------------------------------------------------------- |
| 100.0% |      40 | `addValue(XMLSecurityManager$Limit, String, int)` | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer` |

##### `scanLiteral(int, XMLString, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|      % | Samples | Caller                                                                                           | Location                                             |
| -----: | ------: | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| 100.0% |      35 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner` |

##### `getURI(String)` (`com.sun.org.apache.xerces.internal.util.NamespaceSupport`)

|     % | Samples | Caller                             | Location                                                           |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------ |
| 68.6% |      24 | `scanStartElement()`               | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
| 31.4% |      11 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`)

|      % | Samples | Caller                                  | Location                                                   |
| -----: | ------: | --------------------------------------- | ---------------------------------------------------------- |
| 100.0% |      32 | `scanQName(QName, XMLScanner$NameType)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`)

|      % | Samples | Caller                                             | Location                                      |
| -----: | ------: | -------------------------------------------------- | --------------------------------------------- |
| 100.0% |      27 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `scanContent(XMLString)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|      % | Samples | Caller   | Location                                                                                       |
| -----: | ------: | -------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |      27 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |

##### `hash(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`)

|      % | Samples | Caller                        | Location                                              |
| -----: | ------: | ----------------------------- | ----------------------------------------------------- |
| 100.0% |      26 | `addSymbol(char[], int, int)` | `com.sun.org.apache.xerces.internal.util.SymbolTable` |

##### `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`)

|      % | Samples | Caller                         | Location                                 |
| -----: | ------: | ------------------------------ | ---------------------------------------- |
| 100.0% |      18 | `characters(char[], int, int)` | `org.apache.tika.sax.SafeContentHandler` |

##### `skipString(String)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|      % | Samples | Caller             | Location                                                                 |
| -----: | ------: | ------------------ | ------------------------------------------------------------------------ |
| 100.0% |      15 | `scanEndElement()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

|      % | Samples | Caller                         | Location                                              |
| -----: | ------: | ------------------------------ | ----------------------------------------------------- |
| 100.0% |      14 | `characters(char[], int, int)` | `com.sun.org.apache.xml.internal.serializer.ToStream` |

##### `isInvalid(String)` (`org.apache.tika.sax.SafeContentHandler`)

|      % | Samples | Caller                                             | Location                                 |
| -----: | ------: | -------------------------------------------------- | ---------------------------------------- |
| 100.0% |      14 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.SafeContentHandler` |

##### `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|     % | Samples | Caller                                 | Location                                                       |
| ----: | ------: | -------------------------------------- | -------------------------------------------------------------- |
| 46.2% |       6 | `characters(char[], int, int)`         | `org.apache.tika.sax.ContentHandlerDecorator`                  |
| 30.8% |       4 | `characters(char[], int, int)`         | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`           |
|  7.7% |       1 | `characters(char[], int, int)`         | `org.apache.tika.sax.SecureContentHandler`                     |
|  7.7% |       1 | `characters(XMLString, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
|  7.7% |       1 | `setDocumentLocator(Locator)`          | `org.apache.tika.sax.ContentHandlerDecorator`                  |

##### `match(int, int)` (`java.util.regex.Matcher`)

|      % | Samples | Caller        | Location                  |
| -----: | ------: | ------------- | ------------------------- |
| 100.0% |      13 | `lookingAt()` | `java.util.regex.Matcher` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`)

|      % | Samples | Caller   | Location                                                         |
| -----: | ------: | -------- | ---------------------------------------------------------------- |
| 100.0% |      11 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl` |

##### `equals(Object)` (`javax.xml.namespace.QName`)

|      % | Samples | Caller            | Location            |
| -----: | ------: | ----------------- | ------------------- |
| 100.0% |      11 | `getNode(Object)` | `java.util.HashMap` |

##### `skipSpaces()` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Caller                             | Location                                                                            |
| ----: | ------: | ---------------------------------- | ----------------------------------------------------------------------------------- |
| 60.0% |       6 | `seekCloseOfStartTag()`            | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`            |
| 20.0% |       2 | `scanEndElement()`                 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`            |
| 10.0% |       1 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                  |
| 10.0% |       1 | `next()`                           | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl$TrailingMiscDriver` |

##### `match(Matcher, int, CharSequence)` (`java.util.regex.Pattern$BmpCharProperty`)

|      % | Samples | Caller            | Location                  |
| -----: | ------: | ----------------- | ------------------------- |
| 100.0% |      10 | `match(int, int)` | `java.util.regex.Matcher` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`)

|      % | Samples | Caller         | Location                          |
| -----: | ------: | -------------- | --------------------------------- |
| 100.0% |       8 | `eval(byte[])` | `org.apache.tika.mime.MagicMatch` |

##### `normalizeNewlines(short, XMLString, boolean, boolean, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Caller                                                                                           | Location                                                   |
| ----: | ------: | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- |
| 37.5% |       3 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner`       |
| 37.5% |       3 | `scanContent(XMLString)`                                                                         | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |
| 25.0% |       2 | `scanLiteral(int, XMLString, boolean)`                                                           | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`)

|      % | Samples | Caller                        | Location                                                   |
| -----: | ------: | ----------------------------- | ---------------------------------------------------------- |
| 100.0% |       7 | `load(int, boolean, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`)

|      % | Samples | Caller                             | Location                                                           |
| -----: | ------: | ---------------------------------- | ------------------------------------------------------------------ |
| 100.0% |       7 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|      % | Samples | Caller   | Location                                                                                       |
| -----: | ------: | -------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |       7 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |

##### `write(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`)

|     % | Samples | Caller                                               | Location                                              |
| ----: | ------: | ---------------------------------------------------- | ----------------------------------------------------- |
| 85.7% |       6 | `outputCharacters(char[], int, int)`                 | `com.sun.org.apache.xml.internal.serializer.ToStream` |
| 14.3% |       1 | `processDirty(char[], int, int, char, int, boolean)` | `com.sun.org.apache.xml.internal.serializer.ToStream` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|      % | Samples | Caller                                             | Location                                      |
| -----: | ------: | -------------------------------------------------- | --------------------------------------------- |
| 100.0% |       7 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `endElement(String, String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|      % | Samples | Caller                               | Location                                      |
| -----: | ------: | ------------------------------------ | --------------------------------------------- |
| 100.0% |       7 | `endElement(String, String, String)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `addAttribute(String, String, String, String, String)` (`org.xml.sax.helpers.AttributesImpl`)

|     % | Samples | Caller                                             | Location                                                    |
| ----: | ------: | -------------------------------------------------- | ----------------------------------------------------------- |
| 85.7% |       6 | `startElement(String, String, String, Attributes)` | `org.apache.tika.parser.odf.NSNormalizerContentHandler`     |
| 14.3% |       1 | `addAttributes(Attributes)`                        | `com.sun.org.apache.xml.internal.serializer.SerializerBase` |

##### `get()` (`org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder`)

|      % | Samples | Caller         | Location                          |
| -----: | ------: | -------------- | --------------------------------- |
| 100.0% |       4 | `eval(byte[])` | `org.apache.tika.mime.MagicMatch` |

##### `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`)

|     % | Samples | Caller                   | Location                                       |
| ----: | ------: | ------------------------ | ---------------------------------------------- |
| 50.0% |       2 | `read(byte[], int, int)` | `java.io.FilterInputStream`                    |
| 50.0% |       2 | `read(byte[], int, int)` | `org.apache.commons.io.input.ProxyInputStream` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|     % | Samples | Caller                                             | Location                                                |
| ----: | ------: | -------------------------------------------------- | ------------------------------------------------------- |
| 66.7% |       2 | `startElement(String, String, String, Attributes)` | `org.apache.tika.parser.odf.NSNormalizerContentHandler` |
| 33.3% |       1 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator`           |

##### `isTextNode(String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|     % | Samples | Caller                                             | Location                                             |
| ----: | ------: | -------------------------------------------------- | ---------------------------------------------------- |
| 66.7% |       2 | `startElement(String, String, String, Attributes)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler` |
| 33.3% |       1 | `endElement(String, String, String)`               | `org.apache.tika.sax.ContentHandlerDecorator`        |

##### `endElement(String, String, String)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|     % | Samples | Caller                               | Location                                                       |
| ----: | ------: | ------------------------------------ | -------------------------------------------------------------- |
| 33.3% |       1 | `endParagraph()`                     | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`           |
| 33.3% |       1 | `endElement(String, String, String)` | `org.apache.tika.parser.odf.NSNormalizerContentHandler`        |
| 33.3% |       1 | `endElement(QName, Augmentations)`   | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.microsoft.WMFParser`)

|      % | Samples | Caller                                                       | Location                                 |
| -----: | ------: | ------------------------------------------------------------ | ---------------------------------------- |
| 100.0% |       3 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser` |

##### `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`)

|      % | Samples | Caller                          | Location                         |
| -----: | ------: | ------------------------------- | -------------------------------- |
| 100.0% |       2 | `detect(InputStream, Metadata)` | `org.apache.tika.mime.MimeTypes` |

##### `<init>(InputStream)` (`org.apache.poi.hwmf.usermodel.HwmfPicture`)

|      % | Samples | Caller                                                       | Location                                     |
| -----: | ------: | ------------------------------------------------------------ | -------------------------------------------- |
| 100.0% |       2 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.microsoft.WMFParser` |

##### `lazyEndHead(boolean)` (`org.apache.tika.sax.XHTMLContentHandler`)

|     % | Samples | Caller                                             | Location                                      |
| ----: | ------: | -------------------------------------------------- | --------------------------------------------- |
| 50.0% |       1 | `characters(char[], int, int)`                     | `org.apache.tika.sax.ContentHandlerDecorator` |
| 50.0% |       1 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `needsCompleteFiltering(String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|      % | Samples | Caller                               | Location                                             |
| -----: | ------: | ------------------------------------ | ---------------------------------------------------- |
| 100.0% |       2 | `endElement(String, String, String)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.SafeContentHandler`)

|      % | Samples | Caller                 | Location                                  |
| -----: | ------: | ---------------------- | ----------------------------------------- |
| 100.0% |       1 | `lazyEndHead(boolean)` | `org.apache.tika.sax.XHTMLContentHandler` |

##### `<init>()` (`org.apache.tika.config.TikaConfig`)

|      % | Samples | Caller               | Location                            |
| -----: | ------: | -------------------- | ----------------------------------- |
| 100.0% |       1 | `getDefaultConfig()` | `org.apache.tika.config.TikaConfig` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                                                                                   | Location                                                                 |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 99.3% |     692 | `process(String)`                                                                                          | `org.apache.tika.cli.TikaCLI`                                            |
| 99.3% |     692 | `main(String[])`                                                                                           | `org.apache.tika.cli.TikaCLI`                                            |
| 98.3% |     685 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.AutoDetectParser`                                |
| 98.3% |     685 | `process(InputStream, OutputStream, Metadata)`                                                             | `org.apache.tika.cli.TikaCLI$OutputType`                                 |
| 97.8% |     682 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.CompositeParser`                                 |
| 97.6% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.odf.OpenDocumentParser`                          |
| 97.4% |     679 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser`                          |
| 97.1% |     677 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)`      | `org.apache.tika.parser.odf.OpenDocumentParser`                          |
| 73.7% |     514 | `parse(boolean)`                                                                                           | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`          |
| 73.7% |     514 | `parse(XMLInputSource)`                                                                                    | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`          |
| 73.7% |     514 | `parse(XMLInputSource)`                                                                                    | `com.sun.org.apache.xerces.internal.parsers.XMLParser`                   |
| 73.7% |     514 | `parse(InputSource)`                                                                                       | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`           |
| 73.7% |     514 | `parse(InputSource)`                                                                                       | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`    |
| 73.7% |     514 | `parse(InputSource, DefaultHandler)`                                                                       | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`                  |
| 73.7% |     514 | `parse(InputStream, DefaultHandler)`                                                                       | `javax.xml.parsers.SAXParser`                                            |
| 73.6% |     513 | `scanDocument(boolean)`                                                                                    | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
| 73.5% |     512 | `parseSAX(InputStream, ContentHandler, ParseContext)`                                                      | `org.apache.tika.utils.XMLReaderUtils`                                   |
| 72.2% |     503 | `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)`                                       | `org.apache.tika.parser.odf.OpenDocumentContentParser`                   |
| 65.7% |     458 | `next()`                                                                                                   | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`         |
| 65.4% |     456 | `next()`                                                                                                   | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Standard library

|     % | Samples | Function                                                                                         | Location                                                                                       |
| ----: | ------: | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| 73.7% |     514 | `parse(boolean)`                                                                                 | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`                                |
| 73.7% |     514 | `parse(XMLInputSource)`                                                                          | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`                                |
| 73.7% |     514 | `parse(XMLInputSource)`                                                                          | `com.sun.org.apache.xerces.internal.parsers.XMLParser`                                         |
| 73.7% |     514 | `parse(InputSource)`                                                                             | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`                                 |
| 73.7% |     514 | `parse(InputSource)`                                                                             | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`                          |
| 73.7% |     514 | `parse(InputSource, DefaultHandler)`                                                             | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`                                        |
| 73.7% |     514 | `parse(InputStream, DefaultHandler)`                                                             | `javax.xml.parsers.SAXParser`                                                                  |
| 73.6% |     513 | `scanDocument(boolean)`                                                                          | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`                       |
| 65.7% |     458 | `next()`                                                                                         | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`                               |
| 65.4% |     456 | `next()`                                                                                         | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
| 65.3% |     455 | `next()`                                                                                         | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
| 49.4% |     344 | `scanStartElement()`                                                                             | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
| 23.1% |     161 | `scanAttribute(XMLAttributesImpl)`                                                               | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
| 20.8% |     145 | `scanQName(QName, XMLScanner$NameType)`                                                          | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 10.8% |      75 | `startElement(QName, XMLAttributes, Augmentations)`                                              | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`                                 |
|  8.3% |      58 | `addSymbol(char[], int, int)`                                                                    | `com.sun.org.apache.xerces.internal.util.SymbolTable`                                          |
|  8.0% |      56 | `characters(XMLString, Augmentations)`                                                           | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`                                 |
|  7.0% |      49 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner`                                           |
|  6.6% |      46 | `scanEndElement()`                                                                               | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`                       |
|  6.6% |      46 | `toLowerCase(int)`                                                                               | `java.lang.Character`                                                                          |

##### Ours

|     % | Samples | Function                                                                                                   | Location                                                     |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 99.3% |     692 | `process(String)`                                                                                          | `org.apache.tika.cli.TikaCLI`                                |
| 99.3% |     692 | `main(String[])`                                                                                           | `org.apache.tika.cli.TikaCLI`                                |
| 98.3% |     685 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.AutoDetectParser`                    |
| 98.3% |     685 | `process(InputStream, OutputStream, Metadata)`                                                             | `org.apache.tika.cli.TikaCLI$OutputType`                     |
| 97.8% |     682 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.CompositeParser`                     |
| 97.6% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.odf.OpenDocumentParser`              |
| 97.4% |     679 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser`              |
| 97.1% |     677 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)`      | `org.apache.tika.parser.odf.OpenDocumentParser`              |
| 73.5% |     512 | `parseSAX(InputStream, ContentHandler, ParseContext)`                                                      | `org.apache.tika.utils.XMLReaderUtils`                       |
| 72.2% |     503 | `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)`                                       | `org.apache.tika.parser.odf.OpenDocumentContentParser`       |
| 15.1% |     105 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.DelegatingParser`                    |
| 15.1% |     105 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)`                                            | `org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor` |
| 15.1% |     105 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)`                                            | `org.apache.tika.extractor.EmbeddedDocumentUtil`             |
| 14.5% |     101 | `detect(InputStream, Metadata)`                                                                            | `org.apache.tika.detect.CompositeDetector`                   |
| 14.1% |      98 | `detect(InputStream, Metadata)`                                                                            | `org.apache.tika.mime.MimeTypes`                             |
| 13.5% |      94 | `getMimeType(byte[])`                                                                                      | `org.apache.tika.mime.MimeTypes`                             |
| 13.1% |      91 | `eval(byte[])`                                                                                             | `org.apache.tika.mime.Magic`                                 |
| 12.9% |      90 | `eval(byte[])`                                                                                             | `org.apache.tika.mime.MagicMatch`                            |
| 12.2% |      85 | `detect(InputStream, Metadata)`                                                                            | `org.apache.tika.detect.MagicDetector`                       |
| 10.3% |      72 | `startElement(String, String, String, Attributes)`                                                         | `org.apache.tika.sax.ContentHandlerDecorator`                |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `process(String)` (`org.apache.tika.cli.TikaCLI`)

|      % | Samples | Caller           | Location                      |
| -----: | ------: | ---------------- | ----------------------------- |
| 100.0% |     692 | `main(String[])` | `org.apache.tika.cli.TikaCLI` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`)

|      % | Samples | Caller                                                       | Location                                  |
| -----: | ------: | ------------------------------------------------------------ | ----------------------------------------- |
| 100.0% |     685 | `process(InputStream, OutputStream, Metadata)`               | `org.apache.tika.cli.TikaCLI$OutputType`  |
|  15.3% |     105 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.DelegatingParser` |

##### `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`)

|      % | Samples | Caller            | Location                      |
| -----: | ------: | ----------------- | ----------------------------- |
| 100.0% |     685 | `process(String)` | `org.apache.tika.cli.TikaCLI` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`)

|      % | Samples | Caller                                                       | Location                                  |
| -----: | ------: | ------------------------------------------------------------ | ----------------------------------------- |
| 100.0% |     682 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser`  |
| 100.0% |     682 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.AutoDetectParser` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|      % | Samples | Caller                                                       | Location                                 |
| -----: | ------: | ------------------------------------------------------------ | ---------------------------------------- |
| 100.0% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser` |

##### `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|      % | Samples | Caller                                                       | Location                                        |
| -----: | ------: | ------------------------------------------------------------ | ----------------------------------------------- |
| 100.0% |     679 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|      % | Samples | Caller                                                                                                     | Location                                        |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 100.0% |     677 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`)

|      % | Samples | Caller                  | Location                                                        |
| -----: | ------: | ----------------------- | --------------------------------------------------------------- |
| 100.0% |     514 | `parse(XMLInputSource)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`)

|      % | Samples | Caller                  | Location                                               |
| -----: | ------: | ----------------------- | ------------------------------------------------------ |
| 100.0% |     514 | `parse(XMLInputSource)` | `com.sun.org.apache.xerces.internal.parsers.XMLParser` |

##### `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`)

|      % | Samples | Caller               | Location                                                       |
| -----: | ------: | -------------------- | -------------------------------------------------------------- |
| 100.0% |     514 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |

##### `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|      % | Samples | Caller               | Location                                                              |
| -----: | ------: | -------------------- | --------------------------------------------------------------------- |
| 100.0% |     514 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser` |

##### `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`)

|      % | Samples | Caller                               | Location                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------- |
| 100.0% |     514 | `parse(InputSource, DefaultHandler)` | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl` |

##### `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`)

|      % | Samples | Caller                               | Location                      |
| -----: | ------: | ------------------------------------ | ----------------------------- |
| 100.0% |     514 | `parse(InputStream, DefaultHandler)` | `javax.xml.parsers.SAXParser` |

##### `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`)

|     % | Samples | Caller                                                | Location                               |
| ----: | ------: | ----------------------------------------------------- | -------------------------------------- |
| 99.6% |     512 | `parseSAX(InputStream, ContentHandler, ParseContext)` | `org.apache.tika.utils.XMLReaderUtils` |
|  0.4% |       2 | `read(InputStream)`                                   | `org.apache.tika.mime.MimeTypesReader` |

##### `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|      % | Samples | Caller           | Location                                                        |
| -----: | ------: | ---------------- | --------------------------------------------------------------- |
| 100.0% |     513 | `parse(boolean)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`)

|     % | Samples | Caller                                                               | Location                                               |
| ----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------ |
| 98.2% |     503 | `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentContentParser` |
|  1.6% |       8 | `checkForEncryption(InputStream, ParseContext)`                      | `org.apache.tika.parser.odf.OpenDocumentParser`        |
|  0.2% |       1 | `extractRootElement(InputStream, boolean)`                           | `org.apache.tika.detect.XmlRootExtractor`              |

##### `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)

|      % | Samples | Caller                                                                                                | Location                                        |
| -----: | ------: | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 100.0% |     503 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`)

|     % | Samples | Caller                  | Location                                                                 |
| ----: | ------: | ----------------------- | ------------------------------------------------------------------------ |
| 99.6% |     456 | `next()`                | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |
|  0.4% |       2 | `scanDocument(boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|      % | Samples | Caller                  | Location                                                                 |
| -----: | ------: | ----------------------- | ------------------------------------------------------------------------ |
| 100.0% |     456 | `scanDocument(boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`)

|     % | Samples | Caller       | Location                                                         |
| ----: | ------: | ------------ | ---------------------------------------------------------------- |
| 99.8% |     454 | `next()`     | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl` |
|  0.2% |       1 | `getTable()` | `java.util.WeakHashMap`                                          |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|      % | Samples | Caller   | Location                                                                                       |
| -----: | ------: | -------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |     344 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |

##### `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|      % | Samples | Caller               | Location                                                           |
| -----: | ------: | -------------------- | ------------------------------------------------------------------ |
| 100.0% |     161 | `scanStartElement()` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Caller                             | Location                                                           |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------ |
| 60.0% |      87 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
| 40.0% |      58 | `scanStartElement()`               | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`)

|      % | Samples | Caller                                                          | Location                                                     |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |     105 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` | `org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor` |

##### `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`)

|      % | Samples | Caller                                                          | Location                                         |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------ |
| 100.0% |     105 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` | `org.apache.tika.extractor.EmbeddedDocumentUtil` |

##### `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)

|      % | Samples | Caller                                                                                                | Location                                        |
| -----: | ------: | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 100.0% |     105 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`)

|     % | Samples | Caller                                                                                                | Location                                        |
| ----: | ------: | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 52.5% |      53 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |
| 47.5% |      48 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                          | `org.apache.tika.parser.AutoDetectParser`       |

##### `detect(InputStream, Metadata)` (`org.apache.tika.mime.MimeTypes`)

|      % | Samples | Caller                          | Location                                   |
| -----: | ------: | ------------------------------- | ------------------------------------------ |
| 100.0% |      98 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.CompositeDetector` |

##### `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`)

|      % | Samples | Caller                          | Location                         |
| -----: | ------: | ------------------------------- | -------------------------------- |
| 100.0% |      94 | `detect(InputStream, Metadata)` | `org.apache.tika.mime.MimeTypes` |

##### `eval(byte[])` (`org.apache.tika.mime.Magic`)

|      % | Samples | Caller                | Location                         |
| -----: | ------: | --------------------- | -------------------------------- |
| 100.0% |      91 | `getMimeType(byte[])` | `org.apache.tika.mime.MimeTypes` |

##### `eval(byte[])` (`org.apache.tika.mime.MagicMatch`)

|     % | Samples | Caller         | Location                                    |
| ----: | ------: | -------------- | ------------------------------------------- |
| 85.6% |      77 | `eval(byte[])` | `org.apache.tika.mime.Magic`                |
|  7.8% |       7 | `eval(byte[])` | `org.apache.tika.mime.MinShouldMatchClause` |
|  6.7% |       6 | `eval(byte[])` | `org.apache.tika.mime.AndClause`            |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`)

|      % | Samples | Caller         | Location                          |
| -----: | ------: | -------------- | --------------------------------- |
| 100.0% |      85 | `eval(byte[])` | `org.apache.tika.mime.MagicMatch` |

##### `startElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|     % | Samples | Caller                                              | Location                                                               |
| ----: | ------: | --------------------------------------------------- | ---------------------------------------------------------------------- |
| 78.7% |      59 | `scanStartElement()`                                | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`     |
| 21.3% |      16 | `emptyElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractXMLDocumentParser` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|     % | Samples | Caller                                              | Location                                                       |
| ----: | ------: | --------------------------------------------------- | -------------------------------------------------------------- |
| 97.2% |      70 | `startElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
| 50.0% |      36 | `startElement(String, String, String, Attributes)`  | `org.apache.tika.parser.odf.NSNormalizerContentHandler`        |
| 12.5% |       9 | `startElement(String, String, String, Attributes)`  | `org.apache.tika.sax.ContentHandlerDecorator`                  |
| 11.1% |       8 | `startElement(String, String, String, Attributes)`  | `org.apache.tika.sax.SafeContentHandler`                       |
|  8.3% |       6 | `startElement(String, String, String, Attributes)`  | `org.apache.tika.sax.SecureContentHandler`                     |

##### `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`)

|      % | Samples | Caller                                  | Location                                                   |
| -----: | ------: | --------------------------------------- | ---------------------------------------------------------- |
| 100.0% |      58 | `scanQName(QName, XMLScanner$NameType)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|     % | Samples | Caller                                           | Location                                                                 |
| ----: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------ |
| 85.7% |      48 | `scanDocument(boolean)`                          | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
| 14.3% |       8 | `handleCharacter(char, String, XMLStringBuffer)` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`)

|     % | Samples | Caller                             | Location                                                                 |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------------ |
| 98.0% |      48 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |
|  2.0% |       1 | `scanAttribute(XMLAttributes)`     | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|      % | Samples | Caller   | Location                                                                                       |
| -----: | ------: | -------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |      46 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |

##### `toLowerCase(int)` (`java.lang.Character`)

|      % | Samples | Caller                          | Location                               |
| -----: | ------: | ------------------------------- | -------------------------------------- |
| 100.0% |      46 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.MagicDetector` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `process(String)` (`org.apache.tika.cli.TikaCLI`)

|     % | Samples | Callee                                         | Location                                 |
| ----: | ------: | ---------------------------------------------- | ---------------------------------------- |
| 99.0% |     685 | `process(InputStream, OutputStream, Metadata)` | `org.apache.tika.cli.TikaCLI$OutputType` |
|  0.9% |       6 | `configure()`                                  | `org.apache.tika.cli.TikaCLI`            |
|  0.1% |       1 | `close()`                                      | `org.apache.tika.io.TikaInputStream`     |

##### `main(String[])` (`org.apache.tika.cli.TikaCLI`)

|      % | Samples | Callee            | Location                      |
| -----: | ------: | ----------------- | ----------------------------- |
| 100.0% |     692 | `process(String)` | `org.apache.tika.cli.TikaCLI` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`)

|     % | Samples | Callee                                                       | Location                                   |
| ----: | ------: | ------------------------------------------------------------ | ------------------------------------------ |
| 99.6% |     682 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser`   |
|  7.0% |      48 | `detect(InputStream, Metadata)`                              | `org.apache.tika.detect.CompositeDetector` |

##### `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`)

|      % | Samples | Callee                                                       | Location                                  |
| -----: | ------: | ------------------------------------------------------------ | ----------------------------------------- |
| 100.0% |     685 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.AutoDetectParser` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`)

|      % | Samples | Callee                                                       | Location                                           |
| -----: | ------: | ------------------------------------------------------------ | -------------------------------------------------- |
| 100.0% |     682 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser`           |
|  99.7% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentParser`    |
|   4.3% |      29 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.image.AbstractImageParser` |
|   2.6% |      18 | `getParser(Metadata, ParseContext)`                          | `org.apache.tika.parser.CompositeParser`           |
|   2.2% |      15 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.microsoft.WMFParser`       |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|     % | Samples | Callee                                                                                                     | Location                                        |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 99.9% |     679 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |
|  0.1% |       1 | `getFile()`                                                                                                | `org.apache.tika.io.TikaInputStream`            |

##### `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|     % | Samples | Callee                                                                                                | Location                                        |
| ----: | ------: | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 99.7% |     677 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |
|  0.1% |       1 | `getEntry(String)`                                                                                    | `java.util.zip.ZipFile`                         |
|  0.1% |       1 | `getInputStream(ZipEntry)`                                                                            | `java.util.zip.ZipFile`                         |

##### `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|     % | Samples | Callee                                                               | Location                                               |
| ----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------ |
| 74.3% |     503 | `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentContentParser` |
| 15.5% |     105 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)`      | `org.apache.tika.extractor.EmbeddedDocumentUtil`       |
|  7.8% |      53 | `detect(InputStream, Metadata)`                                      | `org.apache.tika.detect.CompositeDetector`             |
|  1.2% |       8 | `checkForEncryption(InputStream, ParseContext)`                      | `org.apache.tika.parser.odf.OpenDocumentParser`        |
|  1.2% |       8 | `getDetector()`                                                      | `org.apache.tika.extractor.EmbeddedDocumentUtil`       |

##### `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`)

|     % | Samples | Callee                  | Location                                                                 |
| ----: | ------: | ----------------------- | ------------------------------------------------------------------------ |
| 99.8% |     513 | `scanDocument(boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
|  0.2% |       1 | `reset()`               | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`          |

##### `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`)

|      % | Samples | Callee           | Location                                                        |
| -----: | ------: | ---------------- | --------------------------------------------------------------- |
| 100.0% |     514 | `parse(boolean)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`)

|      % | Samples | Callee                  | Location                                                        |
| -----: | ------: | ----------------------- | --------------------------------------------------------------- |
| 100.0% |     514 | `parse(XMLInputSource)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|      % | Samples | Callee                  | Location                                               |
| -----: | ------: | ----------------------- | ------------------------------------------------------ |
| 100.0% |     514 | `parse(XMLInputSource)` | `com.sun.org.apache.xerces.internal.parsers.XMLParser` |

##### `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`)

|      % | Samples | Callee               | Location                                                       |
| -----: | ------: | -------------------- | -------------------------------------------------------------- |
| 100.0% |     514 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |

##### `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`)

|      % | Samples | Callee               | Location                                                              |
| -----: | ------: | -------------------- | --------------------------------------------------------------------- |
| 100.0% |     514 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser` |

##### `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`)

|      % | Samples | Callee                               | Location                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------- |
| 100.0% |     514 | `parse(InputSource, DefaultHandler)` | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl` |

##### `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|     % | Samples | Callee                                 | Location                                                           |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------------ |
| 88.9% |     456 | `next()`                               | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
|  9.4% |      48 | `characters(XMLString, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`     |
|  0.4% |       2 | `next()`                               | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`   |
|  0.2% |       1 | `checkNodeCount(Entity$ScannedEntity)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`         |

##### `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`)

|      % | Samples | Callee                               | Location                      |
| -----: | ------: | ------------------------------------ | ----------------------------- |
| 100.0% |     512 | `parse(InputStream, DefaultHandler)` | `javax.xml.parsers.SAXParser` |

##### `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)

|      % | Samples | Callee                                                | Location                               |
| -----: | ------: | ----------------------------------------------------- | -------------------------------------- |
| 100.0% |     503 | `parseSAX(InputStream, ContentHandler, ParseContext)` | `org.apache.tika.utils.XMLReaderUtils` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`)

|     % | Samples | Callee   | Location                                                                                       |
| ----: | ------: | -------- | ---------------------------------------------------------------------------------------------- |
| 99.1% |     454 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
|  0.2% |       1 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl$TrailingMiscDriver`            |
|  0.2% |       1 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl$XMLDeclDriver`                 |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|      % | Samples | Callee   | Location                                                         |
| -----: | ------: | -------- | ---------------------------------------------------------------- |
| 100.0% |     456 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`)

|     % | Samples | Callee                                 | Location                                                                 |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------------------ |
| 75.6% |     344 | `scanStartElement()`                   | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |
| 10.1% |      46 | `scanEndElement()`                     | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
|  6.6% |      30 | `scanContent(XMLString)`               | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
|  4.0% |      18 | `scanEntityReference(XMLStringBuffer)` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
|  0.7% |       3 | `skipChar(int, XMLScanner$NameType)`   | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|     % | Samples | Callee                                              | Location                                                               |
| ----: | ------: | --------------------------------------------------- | ---------------------------------------------------------------------- |
| 46.8% |     161 | `scanAttribute(XMLAttributesImpl)`                  | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`     |
| 17.2% |      59 | `startElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`         |
| 16.9% |      58 | `scanQName(QName, XMLScanner$NameType)`             | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`             |
|  7.0% |      24 | `getURI(String)`                                    | `com.sun.org.apache.xerces.internal.util.NamespaceSupport`             |
|  6.7% |      23 | `emptyElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractXMLDocumentParser` |

##### `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|     % | Samples | Callee                                                                                           | Location                                                                 |
| ----: | ------: | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 54.0% |      87 | `scanQName(QName, XMLScanner$NameType)`                                                          | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
| 29.8% |      48 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner`                     |
|  6.8% |      11 | `getURI(String)`                                                                                 | `com.sun.org.apache.xerces.internal.util.NamespaceSupport`               |
|  3.1% |       5 | `addAttributeNS(QName, String, String)`                                                          | `com.sun.org.apache.xerces.internal.util.XMLAttributesImpl`              |
|  2.5% |       4 | `getString()`                                                                                    | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Callee                                                                 | Location                                                   |
| ----: | ------: | ---------------------------------------------------------------------- | ---------------------------------------------------------- |
| 40.0% |      58 | `addSymbol(char[], int, int)`                                          | `com.sun.org.apache.xerces.internal.util.SymbolTable`      |
| 20.7% |      30 | `checkLimit(XMLSecurityManager$Limit, Entity$ScannedEntity, int, int)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |
|  0.7% |       1 | `load(int, boolean, boolean)`                                          | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`)

|      % | Samples | Callee                                                       | Location                                  |
| -----: | ------: | ------------------------------------------------------------ | ----------------------------------------- |
| 100.0% |     105 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.AutoDetectParser` |

##### `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`)

|      % | Samples | Callee                                                       | Location                                  |
| -----: | ------: | ------------------------------------------------------------ | ----------------------------------------- |
| 100.0% |     105 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.DelegatingParser` |

##### `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)

|      % | Samples | Callee                                                          | Location                                                     |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |     105 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` | `org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`)

|     % | Samples | Callee                          | Location                                                 |
| ----: | ------: | ------------------------------- | -------------------------------------------------------- |
| 97.0% |      98 | `detect(InputStream, Metadata)` | `org.apache.tika.mime.MimeTypes`                         |
|  3.0% |       3 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.zip.DefaultZipContainerDetector` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.mime.MimeTypes`)

|     % | Samples | Callee                | Location                         |
| ----: | ------: | --------------------- | -------------------------------- |
| 95.9% |      94 | `getMimeType(byte[])` | `org.apache.tika.mime.MimeTypes` |
|  2.0% |       2 | `getMimeType(String)` | `org.apache.tika.mime.MimeTypes` |
|  2.0% |       2 | `<init>(String)`      | `java.net.URI`                   |

##### `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`)

|     % | Samples | Callee                       | Location                                  |
| ----: | ------: | ---------------------------- | ----------------------------------------- |
| 96.8% |      91 | `eval(byte[])`               | `org.apache.tika.mime.Magic`              |
|  1.1% |       1 | `extractRootElement(byte[])` | `org.apache.tika.detect.XmlRootExtractor` |

##### `eval(byte[])` (`org.apache.tika.mime.Magic`)

|     % | Samples | Callee         | Location                                    |
| ----: | ------: | -------------- | ------------------------------------------- |
| 84.6% |      77 | `eval(byte[])` | `org.apache.tika.mime.MagicMatch`           |
|  8.8% |       8 | `eval(byte[])` | `org.apache.tika.mime.MinShouldMatchClause` |
|  6.6% |       6 | `eval(byte[])` | `org.apache.tika.mime.AndClause`            |

##### `eval(byte[])` (`org.apache.tika.mime.MagicMatch`)

|     % | Samples | Callee                          | Location                                                                 |
| ----: | ------: | ------------------------------- | ------------------------------------------------------------------------ |
| 94.4% |      85 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.MagicDetector`                                   |
|  4.4% |       4 | `get()`                         | `org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`)

|     % | Samples | Callee             | Location                  |
| ----: | ------: | ------------------ | ------------------------- |
| 54.1% |      46 | `toLowerCase(int)` | `java.lang.Character`     |
| 30.6% |      26 | `lookingAt()`      | `java.util.regex.Matcher` |
|  5.9% |       5 | `region(int, int)` | `java.util.regex.Matcher` |

##### `startElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|     % | Samples | Callee                                             | Location                                      |
| ----: | ------: | -------------------------------------------------- | --------------------------------------------- |
| 93.3% |      70 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|     % | Samples | Callee                                             | Location                                                              |
| ----: | ------: | -------------------------------------------------- | --------------------------------------------------------------------- |
| 97.2% |      70 | `startElement(String, String, String, Attributes)` | `org.apache.tika.parser.odf.NSNormalizerContentHandler`               |
| 47.2% |      34 | `startElement(String, String, String, Attributes)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                  |
| 13.9% |      10 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.XHTMLContentHandler`                             |
| 12.5% |       9 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator`                         |
|  8.3% |       6 | `startElement(String, String, String, Attributes)` | `com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl` |

##### `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`)

|     % | Samples | Callee                   | Location                                              |
| ----: | ------: | ------------------------ | ----------------------------------------------------- |
| 44.8% |      26 | `hash(char[], int, int)` | `com.sun.org.apache.xerces.internal.util.SymbolTable` |

##### `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|      % | Samples | Callee                         | Location                                      |
| -----: | ------: | ------------------------------ | --------------------------------------------- |
| 100.0% |      56 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`)

|     % | Samples | Callee                                                                       | Location                                                   |
| ----: | ------: | ---------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 79.6% |      39 | `scanLiteral(int, XMLString, boolean)`                                       | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |
|  6.1% |       3 | `normalizeNewlines(short, XMLString, boolean, boolean, XMLScanner$NameType)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|     % | Samples | Callee                                                                 | Location                                                       |
| ----: | ------: | ---------------------------------------------------------------------- | -------------------------------------------------------------- |
| 52.2% |      24 | `endElement(QName, Augmentations)`                                     | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
| 34.8% |      16 | `skipString(String)`                                                   | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`     |
|  8.7% |       4 | `checkLimit(XMLSecurityManager$Limit, Entity$ScannedEntity, int, int)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`     |
|  4.3% |       2 | `skipSpaces()`                                                         | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`     |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.9% |      34 | `scanLiteral(int, XMLString, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 4.0% |      28 | `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 3.7% |      26 | `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 3.6% |      25 | `scanContent(XMLString)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 3.3% |      23 | `getURI(String)` (`com.sun.org.apache.xerces.internal.util.NamespaceSupport`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 3.2% |      22 | `toLowerCase(int)` (`java.lang.Character`) ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`) ← `eval(byte[])` (`org.apache.tika.mime.MagicMatch`) ← `eval(byte[])` (`org.apache.tika.mime.Magic`) ← `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 3.0% |      21 | `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`) ← `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `startElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 2.9% |      20 | `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`) ← `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 2.9% |      20 | `addValue(int, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`) ← `addValue(XMLSecurityManager$Limit, String, int)` ← `checkLimit(XMLSecurityManager$Limit, Entity$ScannedEntity, int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanQName(QName, XMLScanner$NameType)` ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 2.4% |      17 | `toLowerCase(int)` (`java.lang.Character`) ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`) ← `eval(byte[])` (`org.apache.tika.mime.MagicMatch`) ← `eval(byte[])` (`org.apache.tika.mime.Magic`) ← `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 2.3% |      16 | `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.sax.XHTMLContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 2.2% |      15 | `hash(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`) ← `addSymbol(char[], int, int)` ← `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 2.2% |      15 | `skipString(String)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 1.9% |      13 | `isInvalid(String)` (`org.apache.tika.sax.SafeContentHandler`) ← `startElement(String, String, String, Attributes)` ← `lazyEndHead(boolean)` (`org.apache.tika.sax.XHTMLContentHandler`) ← `endDocument()` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 1.7% |      12 | `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`) ← `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1.6% |      11 | `getURI(String)` (`com.sun.org.apache.xerces.internal.util.NamespaceSupport`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| 1.6% |      11 | `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 1.4% |      10 | `hash(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`) ← `addSymbol(char[], int, int)` ← `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 1.3% |       9 | `addValue(int, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`) ← `addValue(XMLSecurityManager$Limit, String, int)` ← `checkLimit(XMLSecurityManager$Limit, Entity$ScannedEntity, int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanQName(QName, XMLScanner$NameType)` ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| 1.3% |       9 | `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` (`org.apache.tika.sax.SecureContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `access$101(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`) ← `lambda$new$0(char[], int, int)` ← `write(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler$$Lambda.0x0000008001234a10`) ← `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.sax.XHTMLContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) |

# Native method sample profile

Collected 1,779 samples in a 34.31s recording.

| Category         |      % | Native method samples |
| ---------------- | -----: | --------------------: |
| Standard library | 100.0% |                 1,779 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 727 samples (40.9%) main(String[]) at org.apache.tika.cli.TikaCLI
│   └── 727 samples (40.9%) process(String)
│       ├── … 457 samples (25.7%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.CompositeParser
│       │   ├── … 357 samples (20.1%) handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil) at org.apache.tika.parser.odf.OpenDocumentParser
│       │   │   ├── … 251 samples (14.1%) loadStaticServiceProviders(Class, Collection) at org.apache.tika.config.ServiceLoader
│       │   │   │   ├── … 199 samples (11.2%) invokeExact_MT(Object, Object) at java.lang.invoke.Invokers$Holder
│       │   │   │   │   ├── 115 samples (6.5%) newInvokeSpecial(Object) at java.lang.invoke.DirectMethodHandle$Holder
│       │   │   │   │   │   └── 115 samples (6.5%) 2 more callees, led by (5.1%) <init>() at org.apache.tika.parser.external.CompositeExternalParser
│       │   │   │   │   └── 84 samples (4.7%) 2 more callees, led by (3.7%) newInvokeSpecial(Object) at java.lang.invoke.LambdaForm$DMH.0x00000080012c1800
│       │   │   │   └── 52 samples (2.9%) initialize(Map) at org.apache.tika.parser.ocr.TesseractOCRParser …
│       │   │   ├── … 86 samples (4.8%) scanDocument(boolean) at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl
│       │   │   │   ├── … 80 samples (4.5%) next() at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver
│       │   │   │   │   ├── … 24 samples (1.3%, self 5.6% globally) inflateBytesBytes(long, byte[], int, int, byte[], int, int) at java.util.zip.Inflater
│       │   │   │   │   └── 56 samples (3.1%) 4 more callees, led by (2.5%) scanStartElement() at com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl
│       │   │   │   └── … 5 samples (0.3%) writeBytes(byte[], int, int, boolean) at java.io.FileOutputStream
│       │   │   └── 13 samples (0.7%) 3 more callees, led by (0.6%) detect(InputStream, Metadata) at org.apache.tika.detect.CompositeDetector
│       │   └── … 94 samples (5.3%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.image.AbstractImageParser
│       │       └── 94 samples (5.3%) extractMetadata(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.image.ImageParser
│       │           ├── 30 samples (1.7%) close() at javax.imageio.stream.FileCacheImageInputStream
│       │           │   └── 30 samples (1.7%) dispose() at javax.imageio.stream.FileCacheImageInputStream$StreamDisposerRecord
│       │           │       ├── … 17 samples (1.0%) delete0(File) at java.io.UnixFileSystem
│       │           │       └── … 13 samples (0.7%) close0() at java.io.FileDescriptor
│       │           ├── … 28 samples (1.6%) <init>(InputStream, File) at javax.imageio.stream.FileCacheImageInputStream
│       │           │   ├── … 21 samples (1.2%) open0(long, int, int) at sun.nio.fs.UnixNativeDispatcher
│       │           │   └── … 7 samples (0.4%) open0(String, int) at java.io.RandomAccessFile
│       │           ├── … 12 samples (0.7%) writeBytes0(byte[], int, int) at java.io.RandomAccessFile
│       │           ├── … 7 samples (0.4%) load(NativeLibraries$NativeLibraryImpl, String, boolean, boolean) at jdk.internal.loader.NativeLibraries
│       │           ├── … 2 samples (0.1%) seek0(long) at java.io.RandomAccessFile
│       │           └── … 1 sample (0.1%) clone() at java.lang.Object
│       ├── … 257 samples (14.4%) invokeImpl(Object[]) at jdk.internal.reflect.DirectConstructorHandleAccessor
│       │   ├── 211 samples (11.9%) invokeExact_MT(Object, Object) at java.lang.invoke.Invokers$Holder
│       │   │   ├── 131 samples (7.4%) newInvokeSpecial(Object) at java.lang.invoke.DirectMethodHandle$Holder
│       │   │   │   ├── … 94 samples (5.3%, self 28.4% globally) forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean) at java.lang.ProcessImpl
│       │   │   │   └── 35 samples (2.0%) <init>() at org.apache.tika.parser.ocr.TesseractOCRParser …
│       │   │   └── 80 samples (4.5%) 2 more callees, led by (3.5%) newInvokeSpecial(Object) at java.lang.invoke.LambdaForm$DMH.0x00000080012c1800
│       │   └── 46 samples (2.6%) invokeExact_MT(Object, Object, Object) at java.lang.invoke.Invokers$Holder …
│       └── … 1 sample (0.1%) getBooleanAttributes0(File) at java.io.UnixFileSystem
├── … 642 samples (36.1%) readBytes(byte[], int, int) at java.io.FileInputStream
├── … 408 samples (22.9%) waitForProcessExit0(long, boolean) at java.lang.ProcessHandleImpl
└── … 1 sample (0.1%, self 0.9% globally) readBytes0(byte[], int, int) at java.io.RandomAccessFile
```

## Hottest functions

### Self native method samples

Functions with the most samples collected within the function body, excluding callees.

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Standard library

|     % | Native method samples | Function                                                                             | Location                              |
| ----: | --------------------: | ------------------------------------------------------------------------------------ | ------------------------------------- |
| 36.2% |                   644 | `readBytes(byte[], int, int)`                                                        | `java.io.FileInputStream`             |
| 28.4% |                   505 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` | `java.lang.ProcessImpl`               |
| 22.9% |                   408 | `waitForProcessExit0(long, boolean)`                                                 | `java.lang.ProcessHandleImpl`         |
|  5.6% |                   100 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)`                        | `java.util.zip.Inflater`              |
|  1.2% |                    21 | `open0(long, int, int)`                                                              | `sun.nio.fs.UnixNativeDispatcher`     |
|  1.0% |                    17 | `delete0(File)`                                                                      | `java.io.UnixFileSystem`              |
|  1.0% |                    17 | `writeBytes0(byte[], int, int)`                                                      | `java.io.RandomAccessFile`            |
|  0.9% |                    16 | `readBytes0(byte[], int, int)`                                                       | `java.io.RandomAccessFile`            |
|  0.7% |                    13 | `close0()`                                                                           | `java.io.FileDescriptor`              |
|  0.4% |                     7 | `load(NativeLibraries$NativeLibraryImpl, String, boolean, boolean)`                  | `jdk.internal.loader.NativeLibraries` |
|  0.4% |                     7 | `open0(String, int)`                                                                 | `java.io.RandomAccessFile`            |
|  0.3% |                     5 | `seek0(long)`                                                                        | `java.io.RandomAccessFile`            |
|  0.3% |                     5 | `writeBytes(byte[], int, int, boolean)`                                              | `java.io.FileOutputStream`            |
|  0.2% |                     3 | `read0(FileDescriptor, long, int)`                                                   | `sun.nio.ch.UnixFileDispatcherImpl`   |
|  0.1% |                     2 | `clone()`                                                                            | `java.lang.Object`                    |
|  0.1% |                     2 | `seek0(FileDescriptor, long)`                                                        | `sun.nio.ch.UnixFileDispatcherImpl`   |
|  0.1% |                     1 | `isArray()`                                                                          | `java.lang.Class`                     |
|  0.1% |                     1 | `getBooleanAttributes0(File)`                                                        | `java.io.UnixFileSystem`              |
|  0.1% |                     1 | `read0()`                                                                            | `java.io.RandomAccessFile`            |
|  0.1% |                     1 | `getCallerClass()`                                                                   | `jdk.internal.reflect.Reflection`     |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `readBytes(byte[], int, int)` (`java.io.FileInputStream`)

|      % | Native method samples | Caller                   | Location                  |
| -----: | --------------------: | ------------------------ | ------------------------- |
| 100.0% |                   644 | `read(byte[], int, int)` | `java.io.FileInputStream` |

##### `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`)

|      % | Native method samples | Caller                                                                      | Location                |
| -----: | --------------------: | --------------------------------------------------------------------------- | ----------------------- |
| 100.0% |                   505 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` | `java.lang.ProcessImpl` |

##### `waitForProcessExit0(long, boolean)` (`java.lang.ProcessHandleImpl`)

|      % | Native method samples | Caller  | Location                        |
| -----: | --------------------: | ------- | ------------------------------- |
| 100.0% |                   408 | `run()` | `java.lang.ProcessHandleImpl$1` |

##### `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`)

|      % | Native method samples | Caller                      | Location                 |
| -----: | --------------------: | --------------------------- | ------------------------ |
| 100.0% |                   100 | `inflate(byte[], int, int)` | `java.util.zip.Inflater` |

##### `open0(long, int, int)` (`sun.nio.fs.UnixNativeDispatcher`)

|      % | Native method samples | Caller                     | Location                          |
| -----: | --------------------: | -------------------------- | --------------------------------- |
| 100.0% |                    21 | `open(UnixPath, int, int)` | `sun.nio.fs.UnixNativeDispatcher` |

##### `delete0(File)` (`java.io.UnixFileSystem`)

|      % | Native method samples | Caller         | Location                 |
| -----: | --------------------: | -------------- | ------------------------ |
| 100.0% |                    17 | `delete(File)` | `java.io.UnixFileSystem` |

##### `writeBytes0(byte[], int, int)` (`java.io.RandomAccessFile`)

|      % | Native method samples | Caller                         | Location                   |
| -----: | --------------------: | ------------------------------ | -------------------------- |
| 100.0% |                    17 | `writeBytes(byte[], int, int)` | `java.io.RandomAccessFile` |

##### `readBytes0(byte[], int, int)` (`java.io.RandomAccessFile`)

|      % | Native method samples | Caller                        | Location                   |
| -----: | --------------------: | ----------------------------- | -------------------------- |
| 100.0% |                    16 | `readBytes(byte[], int, int)` | `java.io.RandomAccessFile` |

##### `close0()` (`java.io.FileDescriptor`)

|      % | Native method samples | Caller    | Location                 |
| -----: | --------------------: | --------- | ------------------------ |
| 100.0% |                    13 | `close()` | `java.io.FileDescriptor` |

##### `load(NativeLibraries$NativeLibraryImpl, String, boolean, boolean)` (`jdk.internal.loader.NativeLibraries`)

|      % | Native method samples | Caller   | Location                                                |
| -----: | --------------------: | -------- | ------------------------------------------------------- |
| 100.0% |                     7 | `open()` | `jdk.internal.loader.NativeLibraries$NativeLibraryImpl` |

##### `open0(String, int)` (`java.io.RandomAccessFile`)

|      % | Native method samples | Caller              | Location                   |
| -----: | --------------------: | ------------------- | -------------------------- |
| 100.0% |                     7 | `open(String, int)` | `java.io.RandomAccessFile` |

##### `seek0(long)` (`java.io.RandomAccessFile`)

|      % | Native method samples | Caller       | Location                   |
| -----: | --------------------: | ------------ | -------------------------- |
| 100.0% |                     5 | `seek(long)` | `java.io.RandomAccessFile` |

##### `writeBytes(byte[], int, int, boolean)` (`java.io.FileOutputStream`)

|      % | Native method samples | Caller                    | Location                   |
| -----: | --------------------: | ------------------------- | -------------------------- |
| 100.0% |                     5 | `write(byte[], int, int)` | `java.io.FileOutputStream` |

##### `read0(FileDescriptor, long, int)` (`sun.nio.ch.UnixFileDispatcherImpl`)

|      % | Native method samples | Caller                            | Location                            |
| -----: | --------------------: | --------------------------------- | ----------------------------------- |
| 100.0% |                     3 | `read(FileDescriptor, long, int)` | `sun.nio.ch.UnixFileDispatcherImpl` |

##### `clone()` (`java.lang.Object`)

|     % | Native method samples | Caller           | Location                                                            |
| ----: | --------------------: | ---------------- | ------------------------------------------------------------------- |
| 50.0% |                     1 | `getMIMETypes()` | `javax.imageio.spi.ImageReaderWriterSpi`                            |
| 50.0% |                     1 | `values()`       | `com.sun.org.apache.xerces.internal.utils.XMLSecurityManager$Limit` |

##### `seek0(FileDescriptor, long)` (`sun.nio.ch.UnixFileDispatcherImpl`)

|      % | Native method samples | Caller                       | Location                            |
| -----: | --------------------: | ---------------------------- | ----------------------------------- |
| 100.0% |                     2 | `seek(FileDescriptor, long)` | `sun.nio.ch.UnixFileDispatcherImpl` |

##### `isArray()` (`java.lang.Class`)

|      % | Native method samples | Caller                        | Location                       |
| -----: | --------------------: | ----------------------------- | ------------------------------ |
| 100.0% |                     1 | `isTypeVisible(Class, Class)` | `sun.invoke.util.VerifyAccess` |

##### `getBooleanAttributes0(File)` (`java.io.UnixFileSystem`)

|      % | Native method samples | Caller                            | Location                 |
| -----: | --------------------: | --------------------------------- | ------------------------ |
| 100.0% |                     1 | `hasBooleanAttributes(File, int)` | `java.io.UnixFileSystem` |

##### `read0()` (`java.io.RandomAccessFile`)

|      % | Native method samples | Caller   | Location                   |
| -----: | --------------------: | -------- | -------------------------- |
| 100.0% |                     1 | `read()` | `java.io.RandomAccessFile` |

##### `getCallerClass()` (`jdk.internal.reflect.Reflection`)

|      % | Native method samples | Caller                     | Location                   |
| -----: | --------------------: | -------------------------- | -------------------------- |
| 100.0% |                     1 | `invoke(Object, Object[])` | `java.lang.reflect.Method` |

### Total native method samples

Functions with the most samples collected within the function and its callees.

|     % | Native method samples | Function                                                                           | Location                                                                    |
| ----: | --------------------: | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 59.0% |                 1,050 | `runWith(Object, Runnable)`                                                        | `java.lang.Thread`                                                          |
| 59.0% |                 1,050 | `run()`                                                                            | `java.lang.Thread`                                                          |
| 40.9% |                   727 | `process(String)`                                                                  | `org.apache.tika.cli.TikaCLI`                                               |
| 40.9% |                   727 | `main(String[])`                                                                   | `org.apache.tika.cli.TikaCLI`                                               |
| 36.4% |                   647 | `read1(byte[], int, int)`                                                          | `java.io.BufferedInputStream`                                               |
| 36.4% |                   647 | `implRead(byte[], int, int)`                                                       | `java.io.BufferedInputStream`                                               |
| 36.4% |                   647 | `read(byte[], int, int)`                                                           | `java.io.BufferedInputStream`                                               |
| 36.2% |                   644 | `readBytes(byte[], int, int)`                                                      | `java.io.FileInputStream`                                                   |
| 36.2% |                   644 | `read(byte[], int, int)`                                                           | `java.io.FileInputStream`                                                   |
| 36.2% |                   644 | `read(byte[])`                                                                     | `java.io.FilterInputStream`                                                 |
| 36.1% |                   642 | `copyLarge(InputStream, OutputStream, byte[])`                                     | `org.apache.commons.io.IOUtils`                                             |
| 36.1% |                   642 | `copy(InputStream, OutputStream, int)`                                             | `org.apache.commons.io.IOUtils`                                             |
| 36.1% |                   642 | `copyLarge(InputStream, OutputStream)`                                             | `org.apache.commons.io.IOUtils`                                             |
| 36.1% |                   642 | `copy(InputStream, OutputStream)`                                                  | `org.apache.commons.io.IOUtils`                                             |
| 36.1% |                   642 | `lambda$ignoreStream$0(InputStream)`                                               | `org.apache.tika.parser.external.ExternalParser`                            |
| 36.1% |                   642 | `run()`                                                                            | `org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1c08` |
| 28.8% |                   512 | `loadStaticServiceProviders(Class, Collection)`                                    | `org.apache.tika.config.ServiceLoader`                                      |
| 28.6% |                   509 | `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)`         | `org.apache.tika.parser.DefaultParser`                                      |
| 28.6% |                   509 | `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` | `org.apache.tika.parser.DefaultParser`                                      |
| 28.4% |                   506 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)`        | `java.lang.ProcessImpl`                                                     |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Standard library

|     % | Native method samples | Function                                                                             | Location                                               |
| ----: | --------------------: | ------------------------------------------------------------------------------------ | ------------------------------------------------------ |
| 59.0% |                 1,050 | `runWith(Object, Runnable)`                                                          | `java.lang.Thread`                                     |
| 59.0% |                 1,050 | `run()`                                                                              | `java.lang.Thread`                                     |
| 36.4% |                   647 | `read1(byte[], int, int)`                                                            | `java.io.BufferedInputStream`                          |
| 36.4% |                   647 | `implRead(byte[], int, int)`                                                         | `java.io.BufferedInputStream`                          |
| 36.4% |                   647 | `read(byte[], int, int)`                                                             | `java.io.BufferedInputStream`                          |
| 36.2% |                   644 | `readBytes(byte[], int, int)`                                                        | `java.io.FileInputStream`                              |
| 36.2% |                   644 | `read(byte[], int, int)`                                                             | `java.io.FileInputStream`                              |
| 36.2% |                   644 | `read(byte[])`                                                                       | `java.io.FilterInputStream`                            |
| 28.4% |                   506 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)`          | `java.lang.ProcessImpl`                                |
| 28.4% |                   506 | `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)`                   | `java.lang.ProcessImpl`                                |
| 28.4% |                   506 | `start(ProcessBuilder$Redirect[])`                                                   | `java.lang.ProcessBuilder`                             |
| 28.4% |                   506 | `start()`                                                                            | `java.lang.ProcessBuilder`                             |
| 28.4% |                   506 | `exec(String[], String[], File)`                                                     | `java.lang.Runtime`                                    |
| 28.4% |                   506 | `exec(String[])`                                                                     | `java.lang.Runtime`                                    |
| 28.4% |                   505 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` | `java.lang.ProcessImpl`                                |
| 26.0% |                   462 | `invokeImpl(Object[])`                                                               | `jdk.internal.reflect.DirectConstructorHandleAccessor` |
| 26.0% |                   462 | `newInstance(Object[])`                                                              | `jdk.internal.reflect.DirectConstructorHandleAccessor` |
| 26.0% |                   462 | `newInstanceWithCaller(Object[], boolean, Class)`                                    | `java.lang.reflect.Constructor`                        |
| 26.0% |                   462 | `newInstance(Object[])`                                                              | `java.lang.reflect.Constructor`                        |
| 23.2% |                   413 | `invokeExact_MT(Object, Object)`                                                     | `java.lang.invoke.Invokers$Holder`                     |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWith(Object, Runnable)` (`java.lang.Thread`)

|      % | Native method samples | Caller  | Location           |
| -----: | --------------------: | ------- | ------------------ |
| 100.0% |                 1,050 | `run()` | `java.lang.Thread` |

##### `run()` (`java.lang.Thread`)

|     % | Native method samples | Caller  | Location                            |
| ----: | --------------------: | ------- | ----------------------------------- |
| 38.9% |                   408 | `run()` | `jdk.internal.misc.InnocuousThread` |

##### `process(String)` (`org.apache.tika.cli.TikaCLI`)

|      % | Native method samples | Caller           | Location                      |
| -----: | --------------------: | ---------------- | ----------------------------- |
| 100.0% |                   727 | `main(String[])` | `org.apache.tika.cli.TikaCLI` |

##### `read1(byte[], int, int)` (`java.io.BufferedInputStream`)

|      % | Native method samples | Caller                       | Location                      |
| -----: | --------------------: | ---------------------------- | ----------------------------- |
| 100.0% |                   647 | `implRead(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `implRead(byte[], int, int)` (`java.io.BufferedInputStream`)

|      % | Native method samples | Caller                   | Location                      |
| -----: | --------------------: | ------------------------ | ----------------------------- |
| 100.0% |                   647 | `read(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `read(byte[], int, int)` (`java.io.BufferedInputStream`)

|     % | Native method samples | Caller                   | Location                                       |
| ----: | --------------------: | ------------------------ | ---------------------------------------------- |
| 99.2% |                   642 | `read(byte[])`           | `java.io.FilterInputStream`                    |
|  0.8% |                     5 | `read(byte[], int, int)` | `org.apache.commons.io.input.ProxyInputStream` |

##### `readBytes(byte[], int, int)` (`java.io.FileInputStream`)

|      % | Native method samples | Caller                   | Location                  |
| -----: | --------------------: | ------------------------ | ------------------------- |
| 100.0% |                   644 | `read(byte[], int, int)` | `java.io.FileInputStream` |

##### `read(byte[], int, int)` (`java.io.FileInputStream`)

|     % | Native method samples | Caller                    | Location                      |
| ----: | --------------------: | ------------------------- | ----------------------------- |
| 99.7% |                   642 | `read1(byte[], int, int)` | `java.io.BufferedInputStream` |
|  0.3% |                     2 | `read(byte[], int, int)`  | `java.io.FilterInputStream`   |

##### `read(byte[])` (`java.io.FilterInputStream`)

|     % | Native method samples | Caller                                         | Location                                      |
| ----: | --------------------: | ---------------------------------------------- | --------------------------------------------- |
| 99.7% |                   642 | `copyLarge(InputStream, OutputStream, byte[])` | `org.apache.commons.io.IOUtils`               |
|  0.3% |                     2 | `readUShort()`                                 | `org.apache.poi.util.LittleEndianInputStream` |

##### `copyLarge(InputStream, OutputStream, byte[])` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Caller                                 | Location                        |
| -----: | --------------------: | -------------------------------------- | ------------------------------- |
| 100.0% |                   642 | `copy(InputStream, OutputStream, int)` | `org.apache.commons.io.IOUtils` |

##### `copy(InputStream, OutputStream, int)` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Caller                                 | Location                        |
| -----: | --------------------: | -------------------------------------- | ------------------------------- |
| 100.0% |                   642 | `copyLarge(InputStream, OutputStream)` | `org.apache.commons.io.IOUtils` |

##### `copyLarge(InputStream, OutputStream)` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Caller                            | Location                        |
| -----: | --------------------: | --------------------------------- | ------------------------------- |
| 100.0% |                   642 | `copy(InputStream, OutputStream)` | `org.apache.commons.io.IOUtils` |

##### `copy(InputStream, OutputStream)` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Caller                               | Location                                         |
| -----: | --------------------: | ------------------------------------ | ------------------------------------------------ |
| 100.0% |                   642 | `lambda$ignoreStream$0(InputStream)` | `org.apache.tika.parser.external.ExternalParser` |

##### `lambda$ignoreStream$0(InputStream)` (`org.apache.tika.parser.external.ExternalParser`)

|      % | Native method samples | Caller  | Location                                                                    |
| -----: | --------------------: | ------- | --------------------------------------------------------------------------- |
| 100.0% |                   642 | `run()` | `org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1c08` |

##### `run()` (`org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1c08`)

|      % | Native method samples | Caller                      | Location           |
| -----: | --------------------: | --------------------------- | ------------------ |
| 100.0% |                   642 | `runWith(Object, Runnable)` | `java.lang.Thread` |

##### `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`)

|     % | Native method samples | Caller                                                                     | Location                                 |
| ----: | --------------------: | -------------------------------------------------------------------------- | ---------------------------------------- |
| 99.4% |                   509 | `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` | `org.apache.tika.parser.DefaultParser`   |
|  0.6% |                     3 | `getDefaultDetectors(MimeTypes, ServiceLoader, Collection)`                | `org.apache.tika.detect.DefaultDetector` |
|  0.4% |                     2 | `loadStaticServiceProviders(Class)`                                        | `org.apache.tika.config.ServiceLoader`   |

##### `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`)

|      % | Native method samples | Caller                                                                             | Location                               |
| -----: | --------------------: | ---------------------------------------------------------------------------------- | -------------------------------------- |
| 100.0% |                   509 | `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` | `org.apache.tika.parser.DefaultParser` |

##### `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` (`org.apache.tika.parser.DefaultParser`)

|     % | Native method samples | Caller                                                                 | Location                                             |
| ----: | --------------------: | ---------------------------------------------------------------------- | ---------------------------------------------------- |
| 50.7% |                   258 | `newInvokeSpecial(Object, Object, Object, Object, Object, Object)`     | `java.lang.invoke.LambdaForm$DMH.0x00000080011d4400` |
| 49.3% |                   251 | `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` | `org.apache.tika.parser.DefaultParser`               |

##### `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` (`java.lang.ProcessImpl`)

|      % | Native method samples | Caller                                                             | Location                |
| -----: | --------------------: | ------------------------------------------------------------------ | ----------------------- |
| 100.0% |                   506 | `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` | `java.lang.ProcessImpl` |

##### `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` (`java.lang.ProcessImpl`)

|      % | Native method samples | Caller                             | Location                   |
| -----: | --------------------: | ---------------------------------- | -------------------------- |
| 100.0% |                   506 | `start(ProcessBuilder$Redirect[])` | `java.lang.ProcessBuilder` |

##### `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`)

|      % | Native method samples | Caller    | Location                   |
| -----: | --------------------: | --------- | -------------------------- |
| 100.0% |                   506 | `start()` | `java.lang.ProcessBuilder` |

##### `start()` (`java.lang.ProcessBuilder`)

|      % | Native method samples | Caller                           | Location            |
| -----: | --------------------: | -------------------------------- | ------------------- |
| 100.0% |                   506 | `exec(String[], String[], File)` | `java.lang.Runtime` |

##### `exec(String[], String[], File)` (`java.lang.Runtime`)

|      % | Native method samples | Caller           | Location            |
| -----: | --------------------: | ---------------- | ------------------- |
| 100.0% |                   506 | `exec(String[])` | `java.lang.Runtime` |

##### `exec(String[])` (`java.lang.Runtime`)

|      % | Native method samples | Caller                   | Location                                         |
| -----: | --------------------: | ------------------------ | ------------------------------------------------ |
| 100.0% |                   506 | `check(String[], int[])` | `org.apache.tika.parser.external.ExternalParser` |

##### `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`)

|      % | Native method samples | Caller                                                                      | Location                |
| -----: | --------------------: | --------------------------------------------------------------------------- | ----------------------- |
| 100.0% |                   505 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` | `java.lang.ProcessImpl` |

##### `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`)

|      % | Native method samples | Caller                  | Location                                               |
| -----: | --------------------: | ----------------------- | ------------------------------------------------------ |
| 100.0% |                   462 | `newInstance(Object[])` | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

##### `newInstance(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`)

|      % | Native method samples | Caller                                            | Location                        |
| -----: | --------------------: | ------------------------------------------------- | ------------------------------- |
| 100.0% |                   462 | `newInstanceWithCaller(Object[], boolean, Class)` | `java.lang.reflect.Constructor` |

##### `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`)

|      % | Native method samples | Caller                  | Location                        |
| -----: | --------------------: | ----------------------- | ------------------------------- |
| 100.0% |                   462 | `newInstance(Object[])` | `java.lang.reflect.Constructor` |

##### `newInstance(Object[])` (`java.lang.reflect.Constructor`)

|     % | Native method samples | Caller                                                                     | Location                                            |
| ----: | --------------------: | -------------------------------------------------------------------------- | --------------------------------------------------- |
| 89.4% |                   413 | `newInstance(Class, ServiceLoader)`                                        | `org.apache.tika.utils.ServiceLoaderUtils`          |
| 55.8% |                   258 | `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` | `org.apache.tika.config.TikaConfig$ParserXmlLoader` |
|  0.4% |                     2 | `instantiate(Class)`                                                       | `org.apache.logging.log4j.core.util.ReflectionUtil` |
|  0.2% |                     1 | `newInstance()`                                                            | `java.util.ServiceLoader$ProviderImpl`              |

##### `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`)

|      % | Native method samples | Caller                 | Location                                               |
| -----: | --------------------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |                   413 | `invokeImpl(Object[])` | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWith(Object, Runnable)` (`java.lang.Thread`)

|     % | Native method samples | Callee  | Location                                                                    |
| ----: | --------------------: | ------- | --------------------------------------------------------------------------- |
| 61.1% |                   642 | `run()` | `org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1c08` |
| 38.9% |                   408 | `run()` | `java.util.concurrent.ThreadPoolExecutor$Worker`                            |

##### `run()` (`java.lang.Thread`)

|      % | Native method samples | Callee                      | Location           |
| -----: | --------------------: | --------------------------- | ------------------ |
| 100.0% |                 1,050 | `runWith(Object, Runnable)` | `java.lang.Thread` |

##### `process(String)` (`org.apache.tika.cli.TikaCLI`)

|     % | Native method samples | Callee                                         | Location                                 |
| ----: | --------------------: | ---------------------------------------------- | ---------------------------------------- |
| 63.5% |                   462 | `process(InputStream, OutputStream, Metadata)` | `org.apache.tika.cli.TikaCLI$OutputType` |
| 36.2% |                   263 | `configure()`                                  | `org.apache.tika.cli.TikaCLI`            |
|  0.1% |                     1 | `isFile()`                                     | `java.io.File`                           |
|  0.1% |                     1 | `close()`                                      | `org.apache.tika.io.TikaInputStream`     |

##### `main(String[])` (`org.apache.tika.cli.TikaCLI`)

|      % | Native method samples | Callee            | Location                      |
| -----: | --------------------: | ----------------- | ----------------------------- |
| 100.0% |                   727 | `process(String)` | `org.apache.tika.cli.TikaCLI` |

##### `read1(byte[], int, int)` (`java.io.BufferedInputStream`)

|     % | Native method samples | Callee                   | Location                      |
| ----: | --------------------: | ------------------------ | ----------------------------- |
| 99.2% |                   642 | `read(byte[], int, int)` | `java.io.FileInputStream`     |
|  0.8% |                     5 | `fill()`                 | `java.io.BufferedInputStream` |

##### `implRead(byte[], int, int)` (`java.io.BufferedInputStream`)

|      % | Native method samples | Callee                    | Location                      |
| -----: | --------------------: | ------------------------- | ----------------------------- |
| 100.0% |                   647 | `read1(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `read(byte[], int, int)` (`java.io.BufferedInputStream`)

|      % | Native method samples | Callee                       | Location                      |
| -----: | --------------------: | ---------------------------- | ----------------------------- |
| 100.0% |                   647 | `implRead(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `read(byte[], int, int)` (`java.io.FileInputStream`)

|      % | Native method samples | Callee                        | Location                  |
| -----: | --------------------: | ----------------------------- | ------------------------- |
| 100.0% |                   644 | `readBytes(byte[], int, int)` | `java.io.FileInputStream` |

##### `read(byte[])` (`java.io.FilterInputStream`)

|     % | Native method samples | Callee                   | Location                                      |
| ----: | --------------------: | ------------------------ | --------------------------------------------- |
| 99.7% |                   642 | `read(byte[], int, int)` | `java.io.BufferedInputStream`                 |
|  0.3% |                     2 | `read(byte[], int, int)` | `org.apache.poi.util.LittleEndianInputStream` |

##### `copyLarge(InputStream, OutputStream, byte[])` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Callee         | Location                    |
| -----: | --------------------: | -------------- | --------------------------- |
| 100.0% |                   642 | `read(byte[])` | `java.io.FilterInputStream` |

##### `copy(InputStream, OutputStream, int)` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Callee                                         | Location                        |
| -----: | --------------------: | ---------------------------------------------- | ------------------------------- |
| 100.0% |                   642 | `copyLarge(InputStream, OutputStream, byte[])` | `org.apache.commons.io.IOUtils` |

##### `copyLarge(InputStream, OutputStream)` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Callee                                 | Location                        |
| -----: | --------------------: | -------------------------------------- | ------------------------------- |
| 100.0% |                   642 | `copy(InputStream, OutputStream, int)` | `org.apache.commons.io.IOUtils` |

##### `copy(InputStream, OutputStream)` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Callee                                 | Location                        |
| -----: | --------------------: | -------------------------------------- | ------------------------------- |
| 100.0% |                   642 | `copyLarge(InputStream, OutputStream)` | `org.apache.commons.io.IOUtils` |

##### `lambda$ignoreStream$0(InputStream)` (`org.apache.tika.parser.external.ExternalParser`)

|      % | Native method samples | Callee                            | Location                        |
| -----: | --------------------: | --------------------------------- | ------------------------------- |
| 100.0% |                   642 | `copy(InputStream, OutputStream)` | `org.apache.commons.io.IOUtils` |

##### `run()` (`org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1c08`)

|      % | Native method samples | Callee                               | Location                                         |
| -----: | --------------------: | ------------------------------------ | ------------------------------------------------ |
| 100.0% |                   642 | `lambda$ignoreStream$0(InputStream)` | `org.apache.tika.parser.external.ExternalParser` |

##### `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`)

|     % | Native method samples | Callee                              | Location                                        |
| ----: | --------------------: | ----------------------------------- | ----------------------------------------------- |
| 80.7% |                   413 | `newInstance(Class, ServiceLoader)` | `org.apache.tika.utils.ServiceLoaderUtils`      |
| 18.9% |                    97 | `initialize(Map)`                   | `org.apache.tika.parser.ocr.TesseractOCRParser` |
|  0.4% |                     2 | `loadClass(String)`                 | `java.lang.ClassLoader`                         |

##### `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`)

|      % | Native method samples | Callee                                          | Location                               |
| -----: | --------------------: | ----------------------------------------------- | -------------------------------------- |
| 100.0% |                   509 | `loadStaticServiceProviders(Class, Collection)` | `org.apache.tika.config.ServiceLoader` |

##### `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` (`org.apache.tika.parser.DefaultParser`)

|      % | Native method samples | Callee                                                                     | Location                               |
| -----: | --------------------: | -------------------------------------------------------------------------- | -------------------------------------- |
| 100.0% |                   509 | `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` | `org.apache.tika.parser.DefaultParser` |

##### `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` (`java.lang.ProcessImpl`)

|     % | Native method samples | Callee                                                                               | Location                      |
| ----: | --------------------: | ------------------------------------------------------------------------------------ | ----------------------------- |
| 99.8% |                   505 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` | `java.lang.ProcessImpl`       |
|  0.2% |                     1 | `getInternal(long)`                                                                  | `java.lang.ProcessHandleImpl` |

##### `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` (`java.lang.ProcessImpl`)

|      % | Native method samples | Callee                                                                      | Location                |
| -----: | --------------------: | --------------------------------------------------------------------------- | ----------------------- |
| 100.0% |                   506 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` | `java.lang.ProcessImpl` |

##### `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`)

|      % | Native method samples | Callee                                                             | Location                |
| -----: | --------------------: | ------------------------------------------------------------------ | ----------------------- |
| 100.0% |                   506 | `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` | `java.lang.ProcessImpl` |

##### `start()` (`java.lang.ProcessBuilder`)

|      % | Native method samples | Callee                             | Location                   |
| -----: | --------------------: | ---------------------------------- | -------------------------- |
| 100.0% |                   506 | `start(ProcessBuilder$Redirect[])` | `java.lang.ProcessBuilder` |

##### `exec(String[], String[], File)` (`java.lang.Runtime`)

|      % | Native method samples | Callee    | Location                   |
| -----: | --------------------: | --------- | -------------------------- |
| 100.0% |                   506 | `start()` | `java.lang.ProcessBuilder` |

##### `exec(String[])` (`java.lang.Runtime`)

|      % | Native method samples | Callee                           | Location            |
| -----: | --------------------: | -------------------------------- | ------------------- |
| 100.0% |                   506 | `exec(String[], String[], File)` | `java.lang.Runtime` |

##### `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`)

|     % | Native method samples | Callee                                   | Location                           |
| ----: | --------------------: | ---------------------------------------- | ---------------------------------- |
| 89.4% |                   413 | `invokeExact_MT(Object, Object)`         | `java.lang.invoke.Invokers$Holder` |
| 56.3% |                   260 | `invokeExact_MT(Object, Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `newInstance(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`)

|      % | Native method samples | Callee                 | Location                                               |
| -----: | --------------------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |                   462 | `invokeImpl(Object[])` | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

##### `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`)

|      % | Native method samples | Callee                         | Location                                               |
| -----: | --------------------: | ------------------------------ | ------------------------------------------------------ |
| 100.0% |                   462 | `newInstance(Object[])`        | `jdk.internal.reflect.DirectConstructorHandleAccessor` |
|   0.6% |                     3 | `acquireConstructorAccessor()` | `java.lang.reflect.Constructor`                        |

##### `newInstance(Object[])` (`java.lang.reflect.Constructor`)

|      % | Native method samples | Callee                                            | Location                        |
| -----: | --------------------: | ------------------------------------------------- | ------------------------------- |
| 100.0% |                   462 | `newInstanceWithCaller(Object[], boolean, Class)` | `java.lang.reflect.Constructor` |

##### `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`)

|     % | Native method samples | Callee                     | Location                                             |
| ----: | --------------------: | -------------------------- | ---------------------------------------------------- |
| 60.3% |                   249 | `newInvokeSpecial(Object)` | `java.lang.invoke.DirectMethodHandle$Holder`         |
| 31.0% |                   128 | `newInvokeSpecial(Object)` | `java.lang.invoke.LambdaForm$DMH.0x00000080012c1800` |
|  8.7% |                    36 | `newInvokeSpecial(Object)` | `java.lang.invoke.LambdaForm$DMH.0x00000080012d1c00` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Native method samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----: | --------------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 36.1% |                   642 | `readBytes(byte[], int, int)` (`java.io.FileInputStream`) ← `read(byte[], int, int)` ← `read1(byte[], int, int)` (`java.io.BufferedInputStream`) ← `implRead(byte[], int, int)` ← `read(byte[], int, int)` ← `read(byte[])` (`java.io.FilterInputStream`) ← `copyLarge(InputStream, OutputStream, byte[])` (`org.apache.commons.io.IOUtils`) ← `copy(InputStream, OutputStream, int)` ← `copyLarge(InputStream, OutputStream)` ← `copy(InputStream, OutputStream)` ← `lambda$ignoreStream$0(InputStream)` (`org.apache.tika.parser.external.ExternalParser`) ← `run()` (`org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1c08`) ← `runWith(Object, Runnable)` (`java.lang.Thread`) ← `run()`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 22.9% |                   408 | `waitForProcessExit0(long, boolean)` (`java.lang.ProcessHandleImpl`) ← `run()` (`java.lang.ProcessHandleImpl$1`) ← `runWorker(ThreadPoolExecutor$Worker)` (`java.util.concurrent.ThreadPoolExecutor`) ← `run()` (`java.util.concurrent.ThreadPoolExecutor$Worker`) ← `runWith(Object, Runnable)` (`java.lang.Thread`) ← `run()` ← `run()` (`jdk.internal.misc.InnocuousThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  5.3% |                    94 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `readCheckTagAndCheck(Element)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`) ← `readParser(Element)` ← `read(Element)` ← `read(Document)` ← `read(InputStream)` ← `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`) ← `create(String, ServiceLoader)` ← `create(ServiceLoader)` ← `create()` ← `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.DirectMethodHandle$Holder`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                     |
|  5.1% |                    90 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `readCheckTagAndCheck(Element)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`) ← `readParser(Element)` ← `read(Element)` ← `read(Document)` ← `read(InputStream)` ← `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`) ← `create(String, ServiceLoader)` ← `create(ServiceLoader)` ← `create()` ← `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.DirectMethodHandle$Holder`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                              |
|  3.7% |                    65 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `readCheckTagAndCheck(Element)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`) ← `readParser(Element)` ← `read(Element)` ← `read(Document)` ← `read(InputStream)` ← `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`) ← `create(String, ServiceLoader)` ← `create(ServiceLoader)` ← `create()` ← `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080012c1800`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                      |
|  3.5% |                    63 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `readCheckTagAndCheck(Element)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`) ← `readParser(Element)` ← `read(Element)` ← `read(Document)` ← `read(InputStream)` ← `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`) ← `create(String, ServiceLoader)` ← `create(ServiceLoader)` ← `create()` ← `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080012c1800`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                             |
|  2.9% |                    52 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `initialize(Map)` ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  2.5% |                    45 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `initialize(Map)` ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  2.0% |                    35 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.DirectMethodHandle$Holder`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.4% |                    25 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.DirectMethodHandle$Holder`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                              |
|  1.3% |                    24 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `skipChar(int, XMLScanner$NameType)` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                              |
|  1.2% |                    22 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanLiteral(int, XMLString, boolean)` ← `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])` |
|  1.2% |                    21 | `open0(long, int, int)` (`sun.nio.fs.UnixNativeDispatcher`) ← `open(UnixPath, int, int)` ← `open(int, UnixPath, String, UnixChannelFactory$Flags, int)` (`sun.nio.fs.UnixChannelFactory`) ← `newFileChannel(int, UnixPath, String, Set, int)` ← `newFileChannel(UnixPath, Set, int)` ← `newByteChannel(Path, Set, FileAttribute[])` (`sun.nio.fs.UnixFileSystemProvider`) ← `newByteChannel(Path, Set, FileAttribute[])` (`java.nio.file.Files`) ← `createFile(Path, FileAttribute[])` ← `create(Path, String, String, boolean, FileAttribute[])` (`java.nio.file.TempFileHelper`) ← `createTempFile(Path, String, String, FileAttribute[])` ← `createTempFile(String, String, FileAttribute[])` (`java.nio.file.Files`) ← `<init>(InputStream, File)` (`javax.imageio.stream.FileCacheImageInputStream`) ← `createInputStreamInstance(Object, boolean, File)` (`com.sun.imageio.spi.InputStreamImageInputStreamSpi`) ← `createImageInputStream(Object)` (`javax.imageio.ImageIO`) ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                         |
|  1.1% |                    19 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080012d1c00`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                      |
|  1.0% |                    17 | `delete0(File)` (`java.io.UnixFileSystem`) ← `delete(File)` ← `delete()` (`java.io.File`) ← `dispose()` (`javax.imageio.stream.FileCacheImageInputStream$StreamDisposerRecord`) ← `close()` (`javax.imageio.stream.FileCacheImageInputStream`) ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  1.0% |                    17 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080012d1c00`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.8% |                    15 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanQName(QName, XMLScanner$NameType)` ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                          |
|  0.7% |                    13 | `close0()` (`java.io.FileDescriptor`) ← `close()` ← `close()` (`java.io.RandomAccessFile$1`) ← `closeAll(Closeable)` (`java.io.FileDescriptor`) ← `close()` (`java.io.RandomAccessFile`) ← `dispose()` (`javax.imageio.stream.FileCacheImageInputStream$StreamDisposerRecord`) ← `close()` (`javax.imageio.stream.FileCacheImageInputStream`) ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  0.7% |                    12 | `writeBytes0(byte[], int, int)` (`java.io.RandomAccessFile`) ← `writeBytes(byte[], int, int)` ← `write(byte[], int, int)` ← `readUntil(long)` (`javax.imageio.stream.FileCacheImageInputStream`) ← `read()` ← `readUnsignedByte()` (`javax.imageio.stream.ImageInputStreamImpl`) ← `skipImage()` (`com.sun.imageio.plugins.gif.GIFImageReader`) ← `locateImage(int)` ← `getNumImages(boolean)` ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.4% |                     8 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `arrangeCapacity(int, boolean)` ← `skipString(String)` ← `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                            |
