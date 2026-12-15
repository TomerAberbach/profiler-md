# Sampling profile

Collected 697 samples in a 33.28s recording.

| Category         |     % | Samples |
| ---------------- | ----: | ------: |
| Standard library | 79.1% |     551 |
| Ours             | 20.9% |     146 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 692 samples (99.3%) main(String[]) at org.apache.tika.cli.TikaCLI
│   └── 692 samples (99.3%) process(String)
│       ├── 684 samples (98.1%) process(InputStream, OutputStream, Metadata) at org.apache.tika.cli.TikaCLI$OutputType
│       │   └── 683 samples (98.0%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.AutoDetectParser
│       │       ├── … 636 samples (91.2%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.CompositeParser
│       │       │   ├── … 588 samples (84.4%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.odf.OpenDocumentParser
│       │       │   │   └── 588 samples (84.4%) handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)
│       │       │   │       └── 584 samples (83.8%) handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)
│       │       │   │           ├── … 524 samples (75.2%, self 1.1%) scanDocument(boolean) at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl
│       │       │   │           │   ├── 465 samples (66.7%) next() at com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl
│       │       │   │           │   │   └── 465 samples (66.7%) next() at com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl
│       │       │   │           │   │       └── 460 samples (66.0%, self 2.0%) next() at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver
│       │       │   │           │   │           ├── 344 samples (49.4%, self 2.2%) scanStartElement() at com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl
│       │       │   │           │   │           │   ├── 153 samples (22.0%, self 2.3%) scanAttribute(XMLAttributesImpl)
│       │       │   │           │   │           │   │   ├── 85 samples (12.2%, self 4.2%, self 7.3% globally) scanQName(QName, XMLScanner$NameType) at com.sun.org.apache.xerces.internal.impl.XMLEntityScanner
│       │       │   │           │   │           │   │   │   ├── 37 samples (5.3%, self 2.4%, self 4.7% globally) addSymbol(char[], int, int) at com.sun.org.apache.xerces.internal.util.SymbolTable
│       │       │   │           │   │           │   │   │   │   └── 20 samples (2.9%, self 3.9% globally) hash(char[], int, int)
│       │       │   │           │   │           │   │   │   └── … 19 samples (2.7%, self 5.7% globally) addValue(int, String, int) at com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer
│       │       │   │           │   │           │   │   ├── 32 samples (4.6%, self 0.7%) scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean) at com.sun.org.apache.xerces.internal.impl.XMLScanner
│       │       │   │           │   │           │   │   │   └── 27 samples (3.9%, self 3.2%) scanLiteral(int, XMLString, boolean) at com.sun.org.apache.xerces.internal.impl.XMLEntityScanner
│       │       │   │           │   │           │   │   │       └── 3 samples (0.4%) load(int, boolean, boolean)
│       │       │   │           │   │           │   │   └── 20 samples (2.9%) 3 more callees, led by (1.6%) getURI(String) at com.sun.org.apache.xerces.internal.util.NamespaceSupport
│       │       │   │           │   │           │   ├── 26 samples (3.7%, self 5.6% globally) getURI(String) at com.sun.org.apache.xerces.internal.util.NamespaceSupport
│       │       │   │           │   │           │   └── 150 samples (21.5%) 5 more callees, led by (9.2%) startElement(QName, XMLAttributes, Augmentations) at com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser
│       │       │   │           │   │           ├── 32 samples (4.6%, self 4.2%) scanContent(XMLString) at com.sun.org.apache.xerces.internal.impl.XMLEntityScanner
│       │       │   │           │   │           └── 70 samples (10.0%) 5 more callees, led by (6.5%) scanEndElement() at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl
│       │       │   │           │   └── 51 samples (7.3%) characters(XMLString, Augmentations) at com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser
│       │       │   │           │       └── 51 samples (7.3%) characters(char[], int, int) at org.apache.tika.sax.ContentHandlerDecorator …
│       │       │   │           ├── … 47 samples (6.7%) getMimeType(byte[]) at org.apache.tika.mime.MimeTypes
│       │       │   │           │   └── 45 samples (6.5%) eval(byte[]) at org.apache.tika.mime.Magic
│       │       │   │           │       ├── 38 samples (5.5%) eval(byte[]) at org.apache.tika.mime.MagicMatch
│       │       │   │           │       │   └── 35 samples (5.0%, self 2.9%, self 6.5% globally) detect(InputStream, Metadata) at org.apache.tika.detect.MagicDetector
│       │       │   │           │       │       ├── … 7 samples (1.0%, self 2.0% globally) match(Matcher, int, CharSequence) at java.util.regex.Pattern$BmpCharProperty
│       │       │   │           │       │       └── 6 samples (0.9%) 2 more callees, led by (0.7%) region(int, int) at java.util.regex.Matcher
│       │       │   │           │       └── 7 samples (1.0%) 2 more callees, led by (0.7%) eval(byte[]) at org.apache.tika.mime.MinShouldMatchClause
│       │       │   │           └── 11 samples (1.6%) 2 more callees, led by (0.9%) getDetector() at org.apache.tika.extractor.EmbeddedDocumentUtil
│       │       │   └── 48 samples (6.9%) 3 more callees, led by (3.2%) getParser(Metadata, ParseContext) at org.apache.tika.parser.CompositeParser
│       │       └── … 47 samples (6.7%) detect(InputStream, Metadata) at org.apache.tika.detect.CompositeDetector …
│       └── 8 samples (1.1%) configure() …
└── 5 samples (0.7%) 2 more root frames, led by (0.6%) <clinit>() at org.apache.tika.cli.TikaCLI
```

## Hottest functions

### Self samples

Functions with the most samples collected within the function body, excluding callees.

|    % | Samples | Function                                              | Location                                                                                       |
| ---: | ------: | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 7.3% |      51 | `scanQName(QName, XMLScanner$NameType)`               | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 6.5% |      45 | `detect(InputStream, Metadata)`                       | `org.apache.tika.detect.MagicDetector`                                                         |
| 5.7% |      40 | `addValue(int, String, int)`                          | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`                                    |
| 5.6% |      39 | `getURI(String)`                                      | `com.sun.org.apache.xerces.internal.util.NamespaceSupport`                                     |
| 4.7% |      33 | `addSymbol(char[], int, int)`                         | `com.sun.org.apache.xerces.internal.util.SymbolTable`                                          |
| 4.2% |      29 | `scanContent(XMLString)`                              | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 3.9% |      27 | `hash(char[], int, int)`                              | `com.sun.org.apache.xerces.internal.util.SymbolTable`                                          |
| 3.2% |      22 | `scanLiteral(int, XMLString, boolean)`                | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 2.9% |      20 | `startElement(String, String, String, Attributes)`    | `org.apache.tika.parser.odf.NSNormalizerContentHandler`                                        |
| 2.7% |      19 | `skipString(String)`                                  | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 2.4% |      17 | `scanAttribute(XMLAttributesImpl)`                    | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
| 2.4% |      17 | `outputCharacters(char[], int, int)`                  | `com.sun.org.apache.xml.internal.serializer.ToStream`                                          |
| 2.4% |      17 | `hashCode()`                                          | `java.lang.String`                                                                             |
| 2.3% |      16 | `filter(char[], int, int, SafeContentHandler$Output)` | `org.apache.tika.sax.SafeContentHandler`                                                       |
| 2.2% |      15 | `scanStartElement()`                                  | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
| 2.0% |      14 | `next()`                                              | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
| 2.0% |      14 | `skipSpaces()`                                        | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 2.0% |      14 | `match(Matcher, int, CharSequence)`                   | `java.util.regex.Pattern$BmpCharProperty`                                                      |
| 1.6% |      11 | `ensureCapacity(int)`                                 | `org.xml.sax.helpers.AttributesImpl`                                                           |
| 1.3% |       9 | `isInvalid(String)`                                   | `org.apache.tika.sax.SafeContentHandler`                                                       |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Standard library

|    % | Samples | Function                                | Location                                                                                       |
| ---: | ------: | --------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 7.3% |      51 | `scanQName(QName, XMLScanner$NameType)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 5.7% |      40 | `addValue(int, String, int)`            | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`                                    |
| 5.6% |      39 | `getURI(String)`                        | `com.sun.org.apache.xerces.internal.util.NamespaceSupport`                                     |
| 4.7% |      33 | `addSymbol(char[], int, int)`           | `com.sun.org.apache.xerces.internal.util.SymbolTable`                                          |
| 4.2% |      29 | `scanContent(XMLString)`                | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 3.9% |      27 | `hash(char[], int, int)`                | `com.sun.org.apache.xerces.internal.util.SymbolTable`                                          |
| 3.2% |      22 | `scanLiteral(int, XMLString, boolean)`  | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 2.7% |      19 | `skipString(String)`                    | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 2.4% |      17 | `scanAttribute(XMLAttributesImpl)`      | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
| 2.4% |      17 | `outputCharacters(char[], int, int)`    | `com.sun.org.apache.xml.internal.serializer.ToStream`                                          |
| 2.4% |      17 | `hashCode()`                            | `java.lang.String`                                                                             |
| 2.2% |      15 | `scanStartElement()`                    | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
| 2.0% |      14 | `next()`                                | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
| 2.0% |      14 | `skipSpaces()`                          | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 2.0% |      14 | `match(Matcher, int, CharSequence)`     | `java.util.regex.Pattern$BmpCharProperty`                                                      |
| 1.6% |      11 | `ensureCapacity(int)`                   | `org.xml.sax.helpers.AttributesImpl`                                                           |
| 1.1% |       8 | `match(int, int)`                       | `java.util.regex.Matcher`                                                                      |
| 1.1% |       8 | `scanDocument(boolean)`                 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`                       |
| 1.1% |       8 | `getNode(Object)`                       | `java.util.HashMap`                                                                            |
| 1.1% |       8 | `reset()`                               | `java.util.regex.Matcher`                                                                      |

##### Ours

|    % | Samples | Function                                                                                                   | Location                                                                 |
| ---: | ------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 6.5% |      45 | `detect(InputStream, Metadata)`                                                                            | `org.apache.tika.detect.MagicDetector`                                   |
| 2.9% |      20 | `startElement(String, String, String, Attributes)`                                                         | `org.apache.tika.parser.odf.NSNormalizerContentHandler`                  |
| 2.3% |      16 | `filter(char[], int, int, SafeContentHandler$Output)`                                                      | `org.apache.tika.sax.SafeContentHandler`                                 |
| 1.3% |       9 | `isInvalid(String)`                                                                                        | `org.apache.tika.sax.SafeContentHandler`                                 |
| 1.1% |       8 | `get()`                                                                                                    | `org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder` |
| 1.0% |       7 | `characters(char[], int, int)`                                                                             | `org.apache.tika.sax.ContentHandlerDecorator`                            |
| 0.9% |       6 | `endElement(String, String, String)`                                                                       | `org.apache.tika.sax.ContentHandlerDecorator`                            |
| 0.6% |       4 | `endElement(String, String, String)`                                                                       | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                     |
| 0.4% |       3 | `isTextNode(String, String)`                                                                               | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                     |
| 0.4% |       3 | `read(byte[], int, int)`                                                                                   | `org.apache.commons.io.input.ProxyInputStream`                           |
| 0.4% |       3 | `updateStyleTags()`                                                                                        | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                     |
| 0.3% |       2 | `getMimeType(byte[])`                                                                                      | `org.apache.tika.mime.MimeTypes`                                         |
| 0.3% |       2 | `eval(byte[])`                                                                                             | `org.apache.tika.mime.MagicMatch`                                        |
| 0.3% |       2 | `afterRead(int)`                                                                                           | `org.apache.tika.io.TikaInputStream`                                     |
| 0.1% |       1 | `startElement(String, String, String, Attributes)`                                                         | `org.apache.tika.sax.SafeContentHandler`                                 |
| 0.1% |       1 | `lazyEndHead(boolean)`                                                                                     | `org.apache.tika.sax.XHTMLContentHandler`                                |
| 0.1% |       1 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser`                          |
| 0.1% |       1 | `startElement(String, String, String, Attributes)`                                                         | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                     |
| 0.1% |       1 | `startElement(String, String, String, Attributes)`                                                         | `org.apache.tika.sax.ContentHandlerDecorator`                            |
| 0.1% |       1 | `ignorableWhitespace(char[], int, int)`                                                                    | `org.apache.tika.sax.ContentHandlerDecorator`                            |

#### Lines

Lines with the largest contribution to each function's self samples.

##### `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Location                                                       |
| ----: | ------: | -------------------------------------------------------------- |
| 64.7% |      33 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:843` |
| 15.7% |       8 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:859` |
|  9.8% |       5 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:884` |
|  5.9% |       3 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:848` |
|  3.9% |       2 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:871` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`)

|     % | Samples | Location                                   |
| ----: | ------: | ------------------------------------------ |
| 84.4% |      38 | `org.apache.tika.detect.MagicDetector:376` |
| 13.3% |       6 | `org.apache.tika.detect.MagicDetector:420` |
|  2.2% |       1 | `org.apache.tika.detect.MagicDetector:408` |

##### `addValue(int, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`)

|     % | Samples | Location                                                        |
| ----: | ------: | --------------------------------------------------------------- |
| 95.0% |      38 | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer:141` |
|  5.0% |       2 | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer:143` |

##### `getURI(String)` (`com.sun.org.apache.xerces.internal.util.NamespaceSupport`)

|      % | Samples | Location                                                       |
| -----: | ------: | -------------------------------------------------------------- |
| 100.0% |      39 | `com.sun.org.apache.xerces.internal.util.NamespaceSupport:199` |

##### `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`)

|     % | Samples | Location                                                  |
| ----: | ------: | --------------------------------------------------------- |
| 66.7% |      22 | `com.sun.org.apache.xerces.internal.util.SymbolTable:219` |
| 33.3% |      11 | `com.sun.org.apache.xerces.internal.util.SymbolTable:217` |

##### `scanContent(XMLString)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Location                                                        |
| ----: | ------: | --------------------------------------------------------------- |
| 51.7% |      15 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1057` |
| 48.3% |      14 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1064` |

##### `hash(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`)

|      % | Samples | Location                                                  |
| -----: | ------: | --------------------------------------------------------- |
| 100.0% |      27 | `com.sun.org.apache.xerces.internal.util.SymbolTable:294` |

##### `scanLiteral(int, XMLString, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Location                                                        |
| ----: | ------: | --------------------------------------------------------------- |
| 68.2% |      15 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1155` |
| 31.8% |       7 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1137` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`)

|      % | Samples | Location                                                   |
| -----: | ------: | ---------------------------------------------------------- |
| 100.0% |      20 | `org.apache.tika.parser.odf.NSNormalizerContentHandler:62` |

##### `skipString(String)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|      % | Samples | Location                                                        |
| -----: | ------: | --------------------------------------------------------------- |
| 100.0% |      19 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1614` |

##### `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|     % | Samples | Location                                                               |
| ----: | ------: | ---------------------------------------------------------------------- |
| 47.1% |       8 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:449` |
| 23.5% |       4 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:561` |
| 23.5% |       4 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:418` |
|  5.9% |       1 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:410` |

##### `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

|     % | Samples | Location                                                   |
| ----: | ------: | ---------------------------------------------------------- |
| 70.6% |      12 | `com.sun.org.apache.xml.internal.serializer.ToStream:1485` |
| 11.8% |       2 | `com.sun.org.apache.xml.internal.serializer.ToStream:1465` |
| 11.8% |       2 | `com.sun.org.apache.xml.internal.serializer.ToStream:1495` |
|  5.9% |       1 | `com.sun.org.apache.xml.internal.serializer.ToStream:1515` |

##### `hashCode()` (`java.lang.String`)

|      % | Samples | Location                |
| -----: | ------: | ----------------------- |
| 100.0% |      17 | `java.lang.String:2358` |

##### `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`)

|     % | Samples | Location                                    |
| ----: | ------: | ------------------------------------------- |
| 93.8% |      15 | `org.apache.tika.sax.SafeContentHandler:98` |
|  6.3% |       1 | `org.apache.tika.sax.SafeContentHandler:82` |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|     % | Samples | Location                                                               |
| ----: | ------: | ---------------------------------------------------------------------- |
| 33.3% |       5 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:252` |
| 26.7% |       4 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:195` |
| 20.0% |       3 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:261` |
| 13.3% |       2 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:353` |
|  6.7% |       1 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:295` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`)

|     % | Samples | Location                                                                                            |
| ----: | ------: | --------------------------------------------------------------------------------------------------- |
| 64.3% |       9 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver:2726` |
| 14.3% |       2 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver:2667` |
| 14.3% |       2 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver:2899` |
|  7.1% |       1 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver:2679` |

##### `skipSpaces()` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Location                                                        |
| ----: | ------: | --------------------------------------------------------------- |
| 92.9% |      13 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1503` |
|  7.1% |       1 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1442` |

##### `match(Matcher, int, CharSequence)` (`java.util.regex.Pattern$BmpCharProperty`)

|     % | Samples | Location                                       |
| ----: | ------: | ---------------------------------------------- |
| 78.6% |      11 | `java.util.regex.Pattern$BmpCharProperty:4134` |
| 21.4% |       3 | `java.util.regex.Pattern$BmpCharProperty:4133` |

##### `ensureCapacity(int)` (`org.xml.sax.helpers.AttributesImpl`)

|      % | Samples | Location                                 |
| -----: | ------: | ---------------------------------------- |
| 100.0% |      11 | `org.xml.sax.helpers.AttributesImpl:592` |

##### `isInvalid(String)` (`org.apache.tika.sax.SafeContentHandler`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |       9 | `org.apache.tika.sax.SafeContentHandler:121` |

##### `match(int, int)` (`java.util.regex.Matcher`)

|     % | Samples | Location                       |
| ----: | ------: | ------------------------------ |
| 87.5% |       7 | `java.util.regex.Matcher:1794` |
| 12.5% |       1 | `java.util.regex.Matcher:1782` |

##### `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|     % | Samples | Location                                                                     |
| ----: | ------: | ---------------------------------------------------------------------------- |
| 75.0% |       6 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl:475` |
| 25.0% |       2 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl:544` |

##### `getNode(Object)` (`java.util.HashMap`)

|     % | Samples | Location                |
| ----: | ------: | ----------------------- |
| 87.5% |       7 | `java.util.HashMap:578` |
| 12.5% |       1 | `java.util.HashMap:587` |

##### `reset()` (`java.util.regex.Matcher`)

|      % | Samples | Location                      |
| -----: | ------: | ----------------------------- |
| 100.0% |       8 | `java.util.regex.Matcher:453` |

##### `get()` (`org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder`)

|      % | Samples | Location                                                                     |
| -----: | ------: | ---------------------------------------------------------------------------- |
| 100.0% |       8 | `org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder:118` |

##### `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|     % | Samples | Location                                          |
| ----: | ------: | ------------------------------------------------- |
| 71.4% |       5 | `org.apache.tika.sax.ContentHandlerDecorator:143` |
| 28.6% |       2 | `org.apache.tika.sax.ContentHandlerDecorator:145` |

##### `endElement(String, String, String)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|      % | Samples | Location                                          |
| -----: | ------: | ------------------------------------------------- |
| 100.0% |       6 | `org.apache.tika.sax.ContentHandlerDecorator:134` |

##### `endElement(String, String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|     % | Samples | Location                                                 |
| ----: | ------: | -------------------------------------------------------- |
| 25.0% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:468` |
| 25.0% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:458` |
| 25.0% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:501` |
| 25.0% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:481` |

##### `isTextNode(String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|      % | Samples | Location                                                 |
| -----: | ------: | -------------------------------------------------------- |
| 100.0% |       3 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:217` |

##### `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`)

|     % | Samples | Location                                           |
| ----: | ------: | -------------------------------------------------- |
| 66.7% |       2 | `org.apache.commons.io.input.ProxyInputStream:337` |
| 33.3% |       1 | `org.apache.commons.io.input.ProxyInputStream:338` |

##### `updateStyleTags()` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|     % | Samples | Location                                                 |
| ----: | ------: | -------------------------------------------------------- |
| 66.7% |       2 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:314` |
| 33.3% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:303` |

##### `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`)

|     % | Samples | Location                             |
| ----: | ------: | ------------------------------------ |
| 50.0% |       1 | `org.apache.tika.mime.MimeTypes:239` |
| 50.0% |       1 | `org.apache.tika.mime.MimeTypes:246` |

##### `eval(byte[])` (`org.apache.tika.mime.MagicMatch`)

|      % | Samples | Location                             |
| -----: | ------: | ------------------------------------ |
| 100.0% |       2 | `org.apache.tika.mime.MagicMatch:60` |

##### `afterRead(int)` (`org.apache.tika.io.TikaInputStream`)

|      % | Samples | Location                                 |
| -----: | ------: | ---------------------------------------- |
| 100.0% |       2 | `org.apache.tika.io.TikaInputStream:900` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.SafeContentHandler`)

|      % | Samples | Location                                     |
| -----: | ------: | -------------------------------------------- |
| 100.0% |       1 | `org.apache.tika.sax.SafeContentHandler:170` |

##### `lazyEndHead(boolean)` (`org.apache.tika.sax.XHTMLContentHandler`)

|      % | Samples | Location                                      |
| -----: | ------: | --------------------------------------------- |
| 100.0% |       1 | `org.apache.tika.sax.XHTMLContentHandler:159` |

##### `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|      % | Samples | Location                                            |
| -----: | ------: | --------------------------------------------------- |
| 100.0% |       1 | `org.apache.tika.parser.odf.OpenDocumentParser:214` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|      % | Samples | Location                                                 |
| -----: | ------: | -------------------------------------------------------- |
| 100.0% |       1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:426` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|      % | Samples | Location                                          |
| -----: | ------: | ------------------------------------------------- |
| 100.0% |       1 | `org.apache.tika.sax.ContentHandlerDecorator:125` |

##### `ignorableWhitespace(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|      % | Samples | Location                                          |
| -----: | ------: | ------------------------------------------------- |
| 100.0% |       1 | `org.apache.tika.sax.ContentHandlerDecorator:152` |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Caller                             | Location                                                           |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------ |
| 56.9% |      29 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
| 43.1% |      22 | `scanStartElement()`               | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`)

|      % | Samples | Caller         | Location                          |
| -----: | ------: | -------------- | --------------------------------- |
| 100.0% |      45 | `eval(byte[])` | `org.apache.tika.mime.MagicMatch` |

##### `addValue(int, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`)

|      % | Samples | Caller                                            | Location                                                    |
| -----: | ------: | ------------------------------------------------- | ----------------------------------------------------------- |
| 100.0% |      40 | `addValue(XMLSecurityManager$Limit, String, int)` | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer` |

##### `getURI(String)` (`com.sun.org.apache.xerces.internal.util.NamespaceSupport`)

|     % | Samples | Caller                             | Location                                                           |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------ |
| 71.8% |      28 | `scanStartElement()`               | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
| 28.2% |      11 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`)

|      % | Samples | Caller                                  | Location                                                   |
| -----: | ------: | --------------------------------------- | ---------------------------------------------------------- |
| 100.0% |      33 | `scanQName(QName, XMLScanner$NameType)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `scanContent(XMLString)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|      % | Samples | Caller   | Location                                                                                       |
| -----: | ------: | -------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |      29 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |

##### `hash(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`)

|      % | Samples | Caller                        | Location                                              |
| -----: | ------: | ----------------------------- | ----------------------------------------------------- |
| 100.0% |      27 | `addSymbol(char[], int, int)` | `com.sun.org.apache.xerces.internal.util.SymbolTable` |

##### `scanLiteral(int, XMLString, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|      % | Samples | Caller                                                                                           | Location                                             |
| -----: | ------: | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| 100.0% |      22 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`)

|      % | Samples | Caller                                             | Location                                      |
| -----: | ------: | -------------------------------------------------- | --------------------------------------------- |
| 100.0% |      20 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `skipString(String)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|      % | Samples | Caller             | Location                                                                 |
| -----: | ------: | ------------------ | ------------------------------------------------------------------------ |
| 100.0% |      19 | `scanEndElement()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|     % | Samples | Caller                         | Location                                                           |
| ----: | ------: | ------------------------------ | ------------------------------------------------------------------ |
| 94.1% |      16 | `scanStartElement()`           | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
|  5.9% |       1 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator`                      |

##### `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

|      % | Samples | Caller                         | Location                                              |
| -----: | ------: | ------------------------------ | ----------------------------------------------------- |
| 100.0% |      17 | `characters(char[], int, int)` | `com.sun.org.apache.xml.internal.serializer.ToStream` |

##### `hashCode()` (`java.lang.String`)

|     % | Samples | Caller         | Location                         |
| ----: | ------: | -------------- | -------------------------------- |
| 47.1% |       8 | `hashCode()`   | `javax.xml.namespace.QName`      |
| 29.4% |       5 | `hash(Object)` | `java.util.HashMap`              |
| 23.5% |       4 | `hashCode()`   | `org.apache.tika.mime.MediaType` |

##### `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`)

|      % | Samples | Caller                         | Location                                 |
| -----: | ------: | ------------------------------ | ---------------------------------------- |
| 100.0% |      16 | `characters(char[], int, int)` | `org.apache.tika.sax.SafeContentHandler` |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|      % | Samples | Caller   | Location                                                                                       |
| -----: | ------: | -------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |      15 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`)

|      % | Samples | Caller   | Location                                                         |
| -----: | ------: | -------- | ---------------------------------------------------------------- |
| 100.0% |      14 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl` |

##### `skipSpaces()` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Caller                             | Location                                                                            |
| ----: | ------: | ---------------------------------- | ----------------------------------------------------------------------------------- |
| 64.3% |       9 | `seekCloseOfStartTag()`            | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`            |
| 14.3% |       2 | `scanEndElement()`                 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`            |
| 14.3% |       2 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                  |
|  7.1% |       1 | `next()`                           | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl$TrailingMiscDriver` |

##### `match(Matcher, int, CharSequence)` (`java.util.regex.Pattern$BmpCharProperty`)

|     % | Samples | Caller            | Location                         |
| ----: | ------: | ----------------- | -------------------------------- |
| 71.4% |      10 | `match(int, int)` | `java.util.regex.Matcher`        |
| 28.6% |       4 | `eval(byte[])`    | `org.apache.tika.mime.AndClause` |

##### `ensureCapacity(int)` (`org.xml.sax.helpers.AttributesImpl`)

|      % | Samples | Caller                                                 | Location                             |
| -----: | ------: | ------------------------------------------------------ | ------------------------------------ |
| 100.0% |      11 | `addAttribute(String, String, String, String, String)` | `org.xml.sax.helpers.AttributesImpl` |

##### `isInvalid(String)` (`org.apache.tika.sax.SafeContentHandler`)

|      % | Samples | Caller                                             | Location                                 |
| -----: | ------: | -------------------------------------------------- | ---------------------------------------- |
| 100.0% |       9 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.SafeContentHandler` |

##### `match(int, int)` (`java.util.regex.Matcher`)

|     % | Samples | Caller        | Location                  |
| ----: | ------: | ------------- | ------------------------- |
| 75.0% |       6 | `lookingAt()` | `java.util.regex.Matcher` |
| 25.0% |       2 | `matches()`   | `java.util.regex.Matcher` |

##### `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|      % | Samples | Caller           | Location                                                        |
| -----: | ------: | ---------------- | --------------------------------------------------------------- |
| 100.0% |       8 | `parse(boolean)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `getNode(Object)` (`java.util.HashMap`)

|     % | Samples | Caller                | Location            |
| ----: | ------: | --------------------- | ------------------- |
| 75.0% |       6 | `get(Object)`         | `java.util.HashMap` |
| 25.0% |       2 | `containsKey(Object)` | `java.util.HashMap` |

##### `reset()` (`java.util.regex.Matcher`)

|      % | Samples | Caller             | Location                  |
| -----: | ------: | ------------------ | ------------------------- |
| 100.0% |       8 | `region(int, int)` | `java.util.regex.Matcher` |

##### `get()` (`org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder`)

|      % | Samples | Caller         | Location                          |
| -----: | ------: | -------------- | --------------------------------- |
| 100.0% |       8 | `eval(byte[])` | `org.apache.tika.mime.MagicMatch` |

##### `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|     % | Samples | Caller                                             | Location                                                       |
| ----: | ------: | -------------------------------------------------- | -------------------------------------------------------------- |
| 42.9% |       3 | `characters(char[], int, int)`                     | `org.apache.tika.sax.ContentHandlerDecorator`                  |
| 28.6% |       2 | `characters(XMLString, Augmentations)`             | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
| 14.3% |       1 | `access$001(SafeContentHandler, char[], int, int)` | `org.apache.tika.sax.SafeContentHandler`                       |
| 14.3% |       1 | `startElement(String, String, String, Attributes)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`           |

##### `endElement(String, String, String)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|     % | Samples | Caller                               | Location                                                       |
| ----: | ------: | ------------------------------------ | -------------------------------------------------------------- |
| 83.3% |       5 | `endElement(QName, Augmentations)`   | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
| 16.7% |       1 | `endElement(String, String, String)` | `org.apache.tika.sax.ContentHandlerDecorator`                  |

##### `endElement(String, String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|      % | Samples | Caller                               | Location                                      |
| -----: | ------: | ------------------------------------ | --------------------------------------------- |
| 100.0% |       4 | `endElement(String, String, String)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `isTextNode(String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|      % | Samples | Caller                                             | Location                                             |
| -----: | ------: | -------------------------------------------------- | ---------------------------------------------------- |
| 100.0% |       3 | `startElement(String, String, String, Attributes)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler` |

##### `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`)

|     % | Samples | Caller                   | Location                                       |
| ----: | ------: | ------------------------ | ---------------------------------------------- |
| 66.7% |       2 | `read(byte[], int, int)` | `org.apache.commons.io.input.ProxyInputStream` |
| 33.3% |       1 | `read(byte[], int, int)` | `java.io.FilterInputStream`                    |

##### `updateStyleTags()` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|      % | Samples | Caller                         | Location                                             |
| -----: | ------: | ------------------------------ | ---------------------------------------------------- |
| 100.0% |       3 | `characters(char[], int, int)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler` |

##### `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`)

|      % | Samples | Caller                          | Location                         |
| -----: | ------: | ------------------------------- | -------------------------------- |
| 100.0% |       2 | `detect(InputStream, Metadata)` | `org.apache.tika.mime.MimeTypes` |

##### `eval(byte[])` (`org.apache.tika.mime.MagicMatch`)

|     % | Samples | Caller         | Location                         |
| ----: | ------: | -------------- | -------------------------------- |
| 50.0% |       1 | `eval(byte[])` | `org.apache.tika.mime.Magic`     |
| 50.0% |       1 | `eval(byte[])` | `org.apache.tika.mime.AndClause` |

##### `afterRead(int)` (`org.apache.tika.io.TikaInputStream`)

|     % | Samples | Caller                   | Location                                       |
| ----: | ------: | ------------------------ | ---------------------------------------------- |
| 50.0% |       1 | `read(byte[], int, int)` | `org.apache.commons.io.input.ProxyInputStream` |
| 50.0% |       1 | `read(byte[], int, int)` | `java.io.BufferedInputStream`                  |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.SafeContentHandler`)

|      % | Samples | Caller                 | Location                                  |
| -----: | ------: | ---------------------- | ----------------------------------------- |
| 100.0% |       1 | `lazyEndHead(boolean)` | `org.apache.tika.sax.XHTMLContentHandler` |

##### `lazyEndHead(boolean)` (`org.apache.tika.sax.XHTMLContentHandler`)

|      % | Samples | Caller                                             | Location                                      |
| -----: | ------: | -------------------------------------------------- | --------------------------------------------- |
| 100.0% |       1 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|      % | Samples | Caller                                                       | Location                                        |
| -----: | ------: | ------------------------------------------------------------ | ----------------------------------------------- |
| 100.0% |       1 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|      % | Samples | Caller                                             | Location                                      |
| -----: | ------: | -------------------------------------------------- | --------------------------------------------- |
| 100.0% |       1 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|      % | Samples | Caller                                              | Location                                                       |
| -----: | ------: | --------------------------------------------------- | -------------------------------------------------------------- |
| 100.0% |       1 | `startElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |

##### `ignorableWhitespace(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|      % | Samples | Caller                                  | Location                                   |
| -----: | ------: | --------------------------------------- | ------------------------------------------ |
| 100.0% |       1 | `ignorableWhitespace(char[], int, int)` | `org.apache.tika.sax.SecureContentHandler` |

### Total samples

Functions with the most samples collected within the function and its callees.

|     % | Samples | Function                                                                                                   | Location                                                                 |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 99.3% |     692 | `process(String)`                                                                                          | `org.apache.tika.cli.TikaCLI`                                            |
| 99.3% |     692 | `main(String[])`                                                                                           | `org.apache.tika.cli.TikaCLI`                                            |
| 98.1% |     684 | `process(InputStream, OutputStream, Metadata)`                                                             | `org.apache.tika.cli.TikaCLI$OutputType`                                 |
| 98.0% |     683 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.AutoDetectParser`                                |
| 97.6% |     680 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser`                          |
| 97.6% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.odf.OpenDocumentParser`                          |
| 97.6% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.CompositeParser`                                 |
| 97.0% |     676 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)`      | `org.apache.tika.parser.odf.OpenDocumentParser`                          |
| 76.0% |     530 | `scanDocument(boolean)`                                                                                    | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
| 76.0% |     530 | `parse(boolean)`                                                                                           | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`          |
| 76.0% |     530 | `parse(XMLInputSource)`                                                                                    | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`          |
| 76.0% |     530 | `parse(XMLInputSource)`                                                                                    | `com.sun.org.apache.xerces.internal.parsers.XMLParser`                   |
| 75.9% |     529 | `parse(InputSource)`                                                                                       | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`           |
| 75.9% |     529 | `parse(InputSource)`                                                                                       | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`    |
| 75.9% |     529 | `parse(InputSource, DefaultHandler)`                                                                       | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`                  |
| 75.9% |     529 | `parse(InputStream, DefaultHandler)`                                                                       | `javax.xml.parsers.SAXParser`                                            |
| 75.9% |     529 | `parseSAX(InputStream, ContentHandler, ParseContext)`                                                      | `org.apache.tika.utils.XMLReaderUtils`                                   |
| 75.2% |     524 | `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)`                                       | `org.apache.tika.parser.odf.OpenDocumentContentParser`                   |
| 67.6% |     471 | `next()`                                                                                                   | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`         |
| 67.6% |     471 | `next()`                                                                                                   | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Standard library

|     % | Samples | Function                                            | Location                                                                                       |
| ----: | ------: | --------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 76.0% |     530 | `scanDocument(boolean)`                             | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`                       |
| 76.0% |     530 | `parse(boolean)`                                    | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`                                |
| 76.0% |     530 | `parse(XMLInputSource)`                             | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`                                |
| 76.0% |     530 | `parse(XMLInputSource)`                             | `com.sun.org.apache.xerces.internal.parsers.XMLParser`                                         |
| 75.9% |     529 | `parse(InputSource)`                                | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`                                 |
| 75.9% |     529 | `parse(InputSource)`                                | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`                          |
| 75.9% |     529 | `parse(InputSource, DefaultHandler)`                | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`                                        |
| 75.9% |     529 | `parse(InputStream, DefaultHandler)`                | `javax.xml.parsers.SAXParser`                                                                  |
| 67.6% |     471 | `next()`                                            | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`                               |
| 67.6% |     471 | `next()`                                            | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
| 66.9% |     466 | `next()`                                            | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
| 50.2% |     350 | `scanStartElement()`                                | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
| 22.4% |     156 | `scanAttribute(XMLAttributesImpl)`                  | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
| 20.9% |     146 | `scanQName(QName, XMLScanner$NameType)`             | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| 11.0% |      77 | `startElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`                                 |
|  8.6% |      60 | `addSymbol(char[], int, int)`                       | `com.sun.org.apache.xerces.internal.util.SymbolTable`                                          |
|  8.3% |      58 | `characters(XMLString, Augmentations)`              | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`                                 |
|  6.5% |      45 | `scanEndElement()`                                  | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`                       |
|  6.3% |      44 | `addValue(int, String, int)`                        | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`                                    |
|  6.3% |      44 | `addValue(XMLSecurityManager$Limit, String, int)`   | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`                                    |

##### Ours

|     % | Samples | Function                                                                                                   | Location                                                     |
| ----: | ------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 99.3% |     692 | `process(String)`                                                                                          | `org.apache.tika.cli.TikaCLI`                                |
| 99.3% |     692 | `main(String[])`                                                                                           | `org.apache.tika.cli.TikaCLI`                                |
| 98.1% |     684 | `process(InputStream, OutputStream, Metadata)`                                                             | `org.apache.tika.cli.TikaCLI$OutputType`                     |
| 98.0% |     683 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.AutoDetectParser`                    |
| 97.6% |     680 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser`              |
| 97.6% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.odf.OpenDocumentParser`              |
| 97.6% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.CompositeParser`                     |
| 97.0% |     676 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)`      | `org.apache.tika.parser.odf.OpenDocumentParser`              |
| 75.9% |     529 | `parseSAX(InputStream, ContentHandler, ParseContext)`                                                      | `org.apache.tika.utils.XMLReaderUtils`                       |
| 75.2% |     524 | `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)`                                       | `org.apache.tika.parser.odf.OpenDocumentContentParser`       |
| 13.8% |      96 | `detect(InputStream, Metadata)`                                                                            | `org.apache.tika.detect.CompositeDetector`                   |
| 13.2% |      92 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.DelegatingParser`                    |
| 13.2% |      92 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)`                                            | `org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor` |
| 13.2% |      92 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)`                                            | `org.apache.tika.extractor.EmbeddedDocumentUtil`             |
| 13.1% |      91 | `detect(InputStream, Metadata)`                                                                            | `org.apache.tika.mime.MimeTypes`                             |
| 12.9% |      90 | `getMimeType(byte[])`                                                                                      | `org.apache.tika.mime.MimeTypes`                             |
| 12.6% |      88 | `eval(byte[])`                                                                                             | `org.apache.tika.mime.Magic`                                 |
| 11.9% |      83 | `eval(byte[])`                                                                                             | `org.apache.tika.mime.MagicMatch`                            |
| 10.5% |      73 | `detect(InputStream, Metadata)`                                                                            | `org.apache.tika.detect.MagicDetector`                       |
| 10.0% |      70 | `startElement(String, String, String, Attributes)`                                                         | `org.apache.tika.sax.ContentHandlerDecorator`                |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `process(String)` (`org.apache.tika.cli.TikaCLI`)

|      % | Samples | Caller           | Location                      |
| -----: | ------: | ---------------- | ----------------------------- |
| 100.0% |     692 | `main(String[])` | `org.apache.tika.cli.TikaCLI` |

##### `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`)

|      % | Samples | Caller            | Location                      |
| -----: | ------: | ----------------- | ----------------------------- |
| 100.0% |     684 | `process(String)` | `org.apache.tika.cli.TikaCLI` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`)

|      % | Samples | Caller                                                       | Location                                  |
| -----: | ------: | ------------------------------------------------------------ | ----------------------------------------- |
| 100.0% |     683 | `process(InputStream, OutputStream, Metadata)`               | `org.apache.tika.cli.TikaCLI$OutputType`  |
|  13.5% |      92 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.DelegatingParser` |

##### `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|      % | Samples | Caller                                                       | Location                                        |
| -----: | ------: | ------------------------------------------------------------ | ----------------------------------------------- |
| 100.0% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|      % | Samples | Caller                                                       | Location                                 |
| -----: | ------: | ------------------------------------------------------------ | ---------------------------------------- |
| 100.0% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`)

|      % | Samples | Caller                                                       | Location                                  |
| -----: | ------: | ------------------------------------------------------------ | ----------------------------------------- |
| 100.0% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser`  |
| 100.0% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.AutoDetectParser` |

##### `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|      % | Samples | Caller                                                                                                     | Location                                        |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 100.0% |     676 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|      % | Samples | Caller           | Location                                                        |
| -----: | ------: | ---------------- | --------------------------------------------------------------- |
| 100.0% |     530 | `parse(boolean)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`)

|      % | Samples | Caller                  | Location                                                        |
| -----: | ------: | ----------------------- | --------------------------------------------------------------- |
| 100.0% |     530 | `parse(XMLInputSource)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`)

|      % | Samples | Caller                  | Location                                               |
| -----: | ------: | ----------------------- | ------------------------------------------------------ |
| 100.0% |     530 | `parse(XMLInputSource)` | `com.sun.org.apache.xerces.internal.parsers.XMLParser` |

##### `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`)

|     % | Samples | Caller               | Location                                                       |
| ----: | ------: | -------------------- | -------------------------------------------------------------- |
| 99.8% |     529 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
|  0.2% |       1 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.parsers.DOMParser`         |

##### `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|      % | Samples | Caller               | Location                                                              |
| -----: | ------: | -------------------- | --------------------------------------------------------------------- |
| 100.0% |     529 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser` |

##### `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`)

|      % | Samples | Caller                               | Location                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------- |
| 100.0% |     529 | `parse(InputSource, DefaultHandler)` | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl` |

##### `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`)

|      % | Samples | Caller                               | Location                      |
| -----: | ------: | ------------------------------------ | ----------------------------- |
| 100.0% |     529 | `parse(InputStream, DefaultHandler)` | `javax.xml.parsers.SAXParser` |

##### `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`)

|      % | Samples | Caller                                                | Location                               |
| -----: | ------: | ----------------------------------------------------- | -------------------------------------- |
| 100.0% |     529 | `parseSAX(InputStream, ContentHandler, ParseContext)` | `org.apache.tika.utils.XMLReaderUtils` |

##### `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`)

|     % | Samples | Caller                                                               | Location                                               |
| ----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------ |
| 99.1% |     524 | `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentContentParser` |
|  0.9% |       5 | `checkForEncryption(InputStream, ParseContext)`                      | `org.apache.tika.parser.odf.OpenDocumentParser`        |

##### `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)

|      % | Samples | Caller                                                                                                | Location                                        |
| -----: | ------: | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 100.0% |     524 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`)

|      % | Samples | Caller   | Location                                                           |
| -----: | ------: | -------- | ------------------------------------------------------------------ |
| 100.0% |     471 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|      % | Samples | Caller                  | Location                                                                 |
| -----: | ------: | ----------------------- | ------------------------------------------------------------------------ |
| 100.0% |     471 | `scanDocument(boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`)

|      % | Samples | Caller   | Location                                                         |
| -----: | ------: | -------- | ---------------------------------------------------------------- |
| 100.0% |     466 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl` |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|      % | Samples | Caller   | Location                                                                                       |
| -----: | ------: | -------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |     350 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |

##### `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|     % | Samples | Caller                         | Location                                                           |
| ----: | ------: | ------------------------------ | ------------------------------------------------------------------ |
| 99.4% |     155 | `scanStartElement()`           | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
|  0.6% |       1 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator`                      |

##### `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Caller                             | Location                                                           |
| ----: | ------: | ---------------------------------- | ------------------------------------------------------------------ |
| 59.6% |      87 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
| 40.4% |      59 | `scanStartElement()`               | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`)

|     % | Samples | Caller                                                                                                | Location                                        |
| ----: | ------: | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 51.0% |      49 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |
| 49.0% |      47 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                          | `org.apache.tika.parser.AutoDetectParser`       |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`)

|      % | Samples | Caller                                                          | Location                                                     |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |      92 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` | `org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor` |

##### `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`)

|      % | Samples | Caller                                                          | Location                                         |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------ |
| 100.0% |      92 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` | `org.apache.tika.extractor.EmbeddedDocumentUtil` |

##### `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)

|      % | Samples | Caller                                                                                                | Location                                        |
| -----: | ------: | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 100.0% |      92 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.mime.MimeTypes`)

|      % | Samples | Caller                          | Location                                   |
| -----: | ------: | ------------------------------- | ------------------------------------------ |
| 100.0% |      91 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.CompositeDetector` |

##### `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`)

|      % | Samples | Caller                          | Location                         |
| -----: | ------: | ------------------------------- | -------------------------------- |
| 100.0% |      90 | `detect(InputStream, Metadata)` | `org.apache.tika.mime.MimeTypes` |

##### `eval(byte[])` (`org.apache.tika.mime.Magic`)

|      % | Samples | Caller                | Location                         |
| -----: | ------: | --------------------- | -------------------------------- |
| 100.0% |      88 | `getMimeType(byte[])` | `org.apache.tika.mime.MimeTypes` |

##### `eval(byte[])` (`org.apache.tika.mime.MagicMatch`)

|     % | Samples | Caller         | Location                                    |
| ----: | ------: | -------------- | ------------------------------------------- |
| 86.7% |      72 | `eval(byte[])` | `org.apache.tika.mime.Magic`                |
| 10.8% |       9 | `eval(byte[])` | `org.apache.tika.mime.MinShouldMatchClause` |
|  2.4% |       2 | `eval(byte[])` | `org.apache.tika.mime.AndClause`            |

##### `startElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|     % | Samples | Caller                                              | Location                                                               |
| ----: | ------: | --------------------------------------------------- | ---------------------------------------------------------------------- |
| 83.1% |      64 | `scanStartElement()`                                | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`     |
| 16.9% |      13 | `emptyElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractXMLDocumentParser` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`)

|      % | Samples | Caller         | Location                          |
| -----: | ------: | -------------- | --------------------------------- |
| 100.0% |      73 | `eval(byte[])` | `org.apache.tika.mime.MagicMatch` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|      % | Samples | Caller                                              | Location                                                       |
| -----: | ------: | --------------------------------------------------- | -------------------------------------------------------------- |
| 100.0% |      70 | `startElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
|  51.4% |      36 | `startElement(String, String, String, Attributes)`  | `org.apache.tika.parser.odf.NSNormalizerContentHandler`        |
|  12.9% |       9 | `startElement(String, String, String, Attributes)`  | `org.apache.tika.sax.ContentHandlerDecorator`                  |
|   8.6% |       6 | `startElement(String, String, String, Attributes)`  | `org.apache.tika.sax.SecureContentHandler`                     |
|   8.6% |       6 | `startElement(String, String, String, Attributes)`  | `org.apache.tika.sax.SafeContentHandler`                       |

##### `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`)

|     % | Samples | Caller                                  | Location                                                   |
| ----: | ------: | --------------------------------------- | ---------------------------------------------------------- |
| 98.3% |      59 | `scanQName(QName, XMLScanner$NameType)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |
|  1.7% |       1 | `scanName(XMLScanner$NameType)`         | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|     % | Samples | Caller                                           | Location                                                                 |
| ----: | ------: | ------------------------------------------------ | ------------------------------------------------------------------------ |
| 87.9% |      51 | `scanDocument(boolean)`                          | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
| 12.1% |       7 | `handleCharacter(char, String, XMLStringBuffer)` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|      % | Samples | Caller   | Location                                                                                       |
| -----: | ------: | -------- | ---------------------------------------------------------------------------------------------- |
| 100.0% |      45 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |

##### `addValue(int, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`)

|      % | Samples | Caller                                            | Location                                                    |
| -----: | ------: | ------------------------------------------------- | ----------------------------------------------------------- |
| 100.0% |      44 | `addValue(XMLSecurityManager$Limit, String, int)` | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer` |

##### `addValue(XMLSecurityManager$Limit, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`)

|     % | Samples | Caller                                                                 | Location                                                   |
| ----: | ------: | ---------------------------------------------------------------------- | ---------------------------------------------------------- |
| 81.8% |      36 | `checkLimit(XMLSecurityManager$Limit, Entity$ScannedEntity, int, int)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |
| 18.2% |       8 | `checkEntityLimit(boolean, String, int)`                               | `com.sun.org.apache.xerces.internal.impl.XMLScanner`       |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `process(String)` (`org.apache.tika.cli.TikaCLI`)

|     % | Samples | Callee                                         | Location                                 |
| ----: | ------: | ---------------------------------------------- | ---------------------------------------- |
| 98.8% |     684 | `process(InputStream, OutputStream, Metadata)` | `org.apache.tika.cli.TikaCLI$OutputType` |
|  1.2% |       8 | `configure()`                                  | `org.apache.tika.cli.TikaCLI`            |

##### `main(String[])` (`org.apache.tika.cli.TikaCLI`)

|      % | Samples | Callee            | Location                      |
| -----: | ------: | ----------------- | ----------------------------- |
| 100.0% |     692 | `process(String)` | `org.apache.tika.cli.TikaCLI` |

##### `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`)

|     % | Samples | Callee                                                       | Location                                  |
| ----: | ------: | ------------------------------------------------------------ | ----------------------------------------- |
| 99.9% |     683 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.AutoDetectParser` |
|  0.1% |       1 | `getContentHandler(OutputStream, Metadata)`                  | `org.apache.tika.cli.TikaCLI$11`          |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`)

|     % | Samples | Callee                                                       | Location                                   |
| ----: | ------: | ------------------------------------------------------------ | ------------------------------------------ |
| 99.6% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser`   |
|  6.9% |      47 | `detect(InputStream, Metadata)`                              | `org.apache.tika.detect.CompositeDetector` |

##### `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|     % | Samples | Callee                                                                                                | Location                                        |
| ----: | ------: | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 99.4% |     676 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |
|  0.3% |       2 | `getInputStream(ZipEntry)`                                                                            | `java.util.zip.ZipFile`                         |
|  0.1% |       1 | `nextElement(): Object`                                                                               | `java.util.zip.ZipFile$ZipEntryIterator`        |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|      % | Samples | Callee                                                                                                     | Location                                        |
| -----: | ------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| 100.0% |     680 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`)

|      % | Samples | Callee                                                       | Location                                           |
| -----: | ------: | ------------------------------------------------------------ | -------------------------------------------------- |
| 100.0% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentParser`    |
| 100.0% |     680 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser`           |
|   3.2% |      22 | `getParser(Metadata, ParseContext)`                          | `org.apache.tika.parser.CompositeParser`           |
|   2.8% |      19 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.image.AbstractImageParser` |
|   1.0% |       7 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.microsoft.WMFParser`       |

##### `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|     % | Samples | Callee                                                               | Location                                               |
| ----: | ------: | -------------------------------------------------------------------- | ------------------------------------------------------ |
| 77.5% |     524 | `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentContentParser` |
| 13.6% |      92 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)`      | `org.apache.tika.extractor.EmbeddedDocumentUtil`       |
|  7.2% |      49 | `detect(InputStream, Metadata)`                                      | `org.apache.tika.detect.CompositeDetector`             |
|  0.9% |       6 | `getDetector()`                                                      | `org.apache.tika.extractor.EmbeddedDocumentUtil`       |
|  0.7% |       5 | `checkForEncryption(InputStream, ParseContext)`                      | `org.apache.tika.parser.odf.OpenDocumentParser`        |

##### `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|     % | Samples | Callee                                 | Location                                                           |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------------ |
| 88.9% |     471 | `next()`                               | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
|  9.6% |      51 | `characters(XMLString, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`     |

##### `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`)

|      % | Samples | Callee                  | Location                                                                 |
| -----: | ------: | ----------------------- | ------------------------------------------------------------------------ |
| 100.0% |     530 | `scanDocument(boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`)

|      % | Samples | Callee           | Location                                                        |
| -----: | ------: | ---------------- | --------------------------------------------------------------- |
| 100.0% |     530 | `parse(boolean)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`)

|      % | Samples | Callee                  | Location                                                        |
| -----: | ------: | ----------------------- | --------------------------------------------------------------- |
| 100.0% |     530 | `parse(XMLInputSource)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|      % | Samples | Callee                  | Location                                               |
| -----: | ------: | ----------------------- | ------------------------------------------------------ |
| 100.0% |     529 | `parse(XMLInputSource)` | `com.sun.org.apache.xerces.internal.parsers.XMLParser` |

##### `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`)

|      % | Samples | Callee               | Location                                                       |
| -----: | ------: | -------------------- | -------------------------------------------------------------- |
| 100.0% |     529 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |

##### `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`)

|      % | Samples | Callee               | Location                                                              |
| -----: | ------: | -------------------- | --------------------------------------------------------------------- |
| 100.0% |     529 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser` |

##### `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`)

|      % | Samples | Callee                               | Location                                                |
| -----: | ------: | ------------------------------------ | ------------------------------------------------------- |
| 100.0% |     529 | `parse(InputSource, DefaultHandler)` | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl` |

##### `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`)

|      % | Samples | Callee                               | Location                      |
| -----: | ------: | ------------------------------------ | ----------------------------- |
| 100.0% |     529 | `parse(InputStream, DefaultHandler)` | `javax.xml.parsers.SAXParser` |

##### `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)

|      % | Samples | Callee                                                | Location                               |
| -----: | ------: | ----------------------------------------------------- | -------------------------------------- |
| 100.0% |     524 | `parseSAX(InputStream, ContentHandler, ParseContext)` | `org.apache.tika.utils.XMLReaderUtils` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`)

|     % | Samples | Callee                          | Location                                                                                       |
| ----: | ------: | ------------------------------- | ---------------------------------------------------------------------------------------------- |
| 98.9% |     466 | `next()`                        | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
|  0.2% |       1 | `next()`                        | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl$TrailingMiscDriver`            |
|  0.2% |       1 | `scanChar(XMLScanner$NameType)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|      % | Samples | Callee   | Location                                                         |
| -----: | ------: | -------- | ---------------------------------------------------------------- |
| 100.0% |     471 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`)

|     % | Samples | Callee                                 | Location                                                                 |
| ----: | ------: | -------------------------------------- | ------------------------------------------------------------------------ |
| 75.1% |     350 | `scanStartElement()`                   | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |
|  9.7% |      45 | `scanEndElement()`                     | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
|  6.9% |      32 | `scanContent(XMLString)`               | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
|  4.1% |      19 | `scanEntityReference(XMLStringBuffer)` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
|  0.6% |       3 | `scanChar(XMLScanner$NameType)`        | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|     % | Samples | Callee                                              | Location                                                               |
| ----: | ------: | --------------------------------------------------- | ---------------------------------------------------------------------- |
| 44.3% |     155 | `scanAttribute(XMLAttributesImpl)`                  | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`     |
| 18.3% |      64 | `startElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`         |
| 16.9% |      59 | `scanQName(QName, XMLScanner$NameType)`             | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`             |
|  8.0% |      28 | `getURI(String)`                                    | `com.sun.org.apache.xerces.internal.util.NamespaceSupport`             |
|  4.3% |      15 | `emptyElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractXMLDocumentParser` |

##### `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|     % | Samples | Callee                                                                                           | Location                                                    |
| ----: | ------: | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| 55.8% |      87 | `scanQName(QName, XMLScanner$NameType)`                                                          | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`  |
| 20.5% |      32 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner`        |
|  7.1% |      11 | `getURI(String)`                                                                                 | `com.sun.org.apache.xerces.internal.util.NamespaceSupport`  |
|  4.5% |       7 | `addAttributeNS(QName, String, String)`                                                          | `com.sun.org.apache.xerces.internal.util.XMLAttributesImpl` |
|  1.3% |       2 | `skipSpaces()`                                                                                   | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`  |

##### `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|     % | Samples | Callee                                                                 | Location                                                   |
| ----: | ------: | ---------------------------------------------------------------------- | ---------------------------------------------------------- |
| 40.4% |      59 | `addSymbol(char[], int, int)`                                          | `com.sun.org.apache.xerces.internal.util.SymbolTable`      |
| 24.0% |      35 | `checkLimit(XMLSecurityManager$Limit, Entity$ScannedEntity, int, int)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |
|  0.7% |       1 | `load(int, boolean, boolean)`                                          | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`)

|     % | Samples | Callee                                     | Location                                                  |
| ----: | ------: | ------------------------------------------ | --------------------------------------------------------- |
| 94.8% |      91 | `detect(InputStream, Metadata)`            | `org.apache.tika.mime.MimeTypes`                          |
|  3.1% |       3 | `detect(InputStream, Metadata)`            | `org.apache.tika.detect.zip.DefaultZipContainerDetector`  |
|  1.0% |       1 | `detect(InputStream, Metadata)`            | `org.apache.tika.detect.microsoft.POIFSContainerDetector` |
|  1.0% |       1 | `isSpecializationOf(MediaType, MediaType)` | `org.apache.tika.mime.MediaTypeRegistry`                  |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`)

|      % | Samples | Callee                                                       | Location                                  |
| -----: | ------: | ------------------------------------------------------------ | ----------------------------------------- |
| 100.0% |      92 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.AutoDetectParser` |

##### `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`)

|      % | Samples | Callee                                                       | Location                                  |
| -----: | ------: | ------------------------------------------------------------ | ----------------------------------------- |
| 100.0% |      92 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.DelegatingParser` |

##### `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)

|      % | Samples | Callee                                                          | Location                                                     |
| -----: | ------: | --------------------------------------------------------------- | ------------------------------------------------------------ |
| 100.0% |      92 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` | `org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.mime.MimeTypes`)

|     % | Samples | Callee                          | Location                                                 |
| ----: | ------: | ------------------------------- | -------------------------------------------------------- |
| 98.9% |      90 | `getMimeType(byte[])`           | `org.apache.tika.mime.MimeTypes`                         |
|  1.1% |       1 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.zip.DefaultZipContainerDetector` |

##### `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`)

|     % | Samples | Callee         | Location                     |
| ----: | ------: | -------------- | ---------------------------- |
| 97.8% |      88 | `eval(byte[])` | `org.apache.tika.mime.Magic` |

##### `eval(byte[])` (`org.apache.tika.mime.Magic`)

|     % | Samples | Callee         | Location                                    |
| ----: | ------: | -------------- | ------------------------------------------- |
| 81.8% |      72 | `eval(byte[])` | `org.apache.tika.mime.MagicMatch`           |
| 10.2% |       9 | `eval(byte[])` | `org.apache.tika.mime.MinShouldMatchClause` |
|  6.8% |       6 | `eval(byte[])` | `org.apache.tika.mime.AndClause`            |

##### `eval(byte[])` (`org.apache.tika.mime.MagicMatch`)

|     % | Samples | Callee                          | Location                                                                 |
| ----: | ------: | ------------------------------- | ------------------------------------------------------------------------ |
| 88.0% |      73 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.MagicDetector`                                   |
|  9.6% |       8 | `get()`                         | `org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder` |

##### `startElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|     % | Samples | Callee                                             | Location                                      |
| ----: | ------: | -------------------------------------------------- | --------------------------------------------- |
| 90.9% |      70 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`)

|     % | Samples | Callee               | Location                   |
| ----: | ------: | -------------------- | -------------------------- |
| 21.9% |      16 | `lookingAt()`        | `java.util.regex.Matcher`  |
| 11.0% |       8 | `region(int, int)`   | `java.util.regex.Matcher`  |
|  2.7% |       2 | `decode(ByteBuffer)` | `java.nio.charset.Charset` |
|  2.7% |       2 | `wrap(byte[])`       | `java.nio.ByteBuffer`      |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|     % | Samples | Callee                                             | Location                                                              |
| ----: | ------: | -------------------------------------------------- | --------------------------------------------------------------------- |
| 98.6% |      69 | `startElement(String, String, String, Attributes)` | `org.apache.tika.parser.odf.NSNormalizerContentHandler`               |
| 51.4% |      36 | `startElement(String, String, String, Attributes)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                  |
| 15.7% |      11 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.XHTMLContentHandler`                             |
| 12.9% |       9 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator`                         |
|  8.6% |       6 | `startElement(String, String, String, Attributes)` | `com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl` |

##### `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`)

|     % | Samples | Callee                   | Location                                              |
| ----: | ------: | ------------------------ | ----------------------------------------------------- |
| 45.0% |      27 | `hash(char[], int, int)` | `com.sun.org.apache.xerces.internal.util.SymbolTable` |

##### `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|      % | Samples | Callee                         | Location                                      |
| -----: | ------: | ------------------------------ | --------------------------------------------- |
| 100.0% |      58 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|     % | Samples | Callee                                                                 | Location                                                       |
| ----: | ------: | ---------------------------------------------------------------------- | -------------------------------------------------------------- |
| 44.4% |      20 | `endElement(QName, Augmentations)`                                     | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
| 42.2% |      19 | `skipString(String)`                                                   | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`     |
|  6.7% |       3 | `skipSpaces()`                                                         | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`     |
|  2.2% |       1 | `checkLimit(XMLSecurityManager$Limit, Entity$ScannedEntity, int, int)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`     |

##### `addValue(int, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`)

|    % | Samples | Callee                | Location            |
| ---: | ------: | --------------------- | ------------------- |
| 4.5% |       2 | `containsKey(Object)` | `java.util.HashMap` |
| 4.5% |       2 | `get(Object)`         | `java.util.HashMap` |

##### `addValue(XMLSecurityManager$Limit, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`)

|      % | Samples | Callee                       | Location                                                    |
| -----: | ------: | ---------------------------- | ----------------------------------------------------------- |
| 100.0% |      44 | `addValue(int, String, int)` | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

Common call stack: `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`

|    % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---: | ------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.2% |      29 | `scanContent(XMLString)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 4.2% |      29 | `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 3.7% |      26 | `getURI(String)` (`com.sun.org.apache.xerces.internal.util.NamespaceSupport`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 3.2% |      22 | `scanLiteral(int, XMLString, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 3.0% |      21 | `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 2.9% |      20 | `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`) ← `eval(byte[])` (`org.apache.tika.mime.MagicMatch`) ← `eval(byte[])` (`org.apache.tika.mime.Magic`) ← `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 2.9% |      20 | `hash(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`) ← `addSymbol(char[], int, int)` ← `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 2.7% |      19 | `addValue(int, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`) ← `addValue(XMLSecurityManager$Limit, String, int)` ← `checkLimit(XMLSecurityManager$Limit, Entity$ScannedEntity, int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanQName(QName, XMLScanner$NameType)` ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 2.7% |      19 | `skipString(String)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 2.4% |      17 | `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`) ← `eval(byte[])` (`org.apache.tika.mime.MagicMatch`) ← `eval(byte[])` (`org.apache.tika.mime.Magic`) ← `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 2.4% |      17 | `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`) ← `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 2.3% |      16 | `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.sax.XHTMLContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 2.3% |      16 | `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` (`org.apache.tika.sax.SecureContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `access$001(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`) ← `lambda$charactersOutput$0(char[], int, int)` ← `write(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler$$Lambda.0x0000008001235b70`) ← `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.sax.XHTMLContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) |
| 2.3% |      16 | `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 2.2% |      15 | `addValue(int, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`) ← `addValue(XMLSecurityManager$Limit, String, int)` ← `checkLimit(XMLSecurityManager$Limit, Entity$ScannedEntity, int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanQName(QName, XMLScanner$NameType)` ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 2.2% |      15 | `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`) ← `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `startElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| 2.2% |      15 | `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`) ← `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 2.2% |      15 | `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 2.0% |      14 | `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 1.6% |      11 | `getURI(String)` (`com.sun.org.apache.xerces.internal.util.NamespaceSupport`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

# Native method sample profile

Collected 1,702 samples in a 33.28s recording.

| Category         |      % | Native method samples |
| ---------------- | -----: | --------------------: |
| Standard library | 100.0% |                 1,702 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest functions.

```
├── 680 samples (40.0%) main(String[]) at org.apache.tika.cli.TikaCLI
│   └── 680 samples (40.0%) process(String)
│       ├── … 426 samples (25.0%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.CompositeParser
│       │   ├── … 346 samples (20.3%) handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil) at org.apache.tika.parser.odf.OpenDocumentParser
│       │   │   ├── … 247 samples (14.5%) loadStaticServiceProviders(Class, Collection) at org.apache.tika.config.ServiceLoader
│       │   │   │   ├── … 187 samples (11.0%) invokeExact_MT(Object, Object) at java.lang.invoke.Invokers$Holder
│       │   │   │   │   ├── 118 samples (6.9%) newInvokeSpecial(Object) at java.lang.invoke.DirectMethodHandle$Holder
│       │   │   │   │   │   ├── … 93 samples (5.5%, self 28.5% globally) forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean) at java.lang.ProcessImpl
│       │   │   │   │   │   └── 24 samples (1.4%) <init>() at org.apache.tika.parser.ocr.TesseractOCRParser …
│       │   │   │   │   └── 69 samples (4.1%) 2 more callees, led by (3.3%) newInvokeSpecial(Object) at java.lang.invoke.LambdaForm$DMH.0x00000080012c1800
│       │   │   │   └── 60 samples (3.5%) initialize(Map) at org.apache.tika.parser.ocr.TesseractOCRParser …
│       │   │   └── … 89 samples (5.2%) scanDocument(boolean) at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl
│       │   │       ├── … 79 samples (4.6%) next() at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver
│       │   │       │   ├── … 23 samples (1.4%) read(byte[], int, int) at java.util.zip.InflaterInputStream
│       │   │       │   │   ├── 20 samples (1.2%) inflate(byte[], int, int) at java.util.zip.Inflater
│       │   │       │   │   │   └── 20 samples (1.2%, self 5.5% globally) inflateBytesBytes(long, byte[], int, int, byte[], int, int)
│       │   │       │   │   └── … 2 samples (0.1%) seek0(long) at java.io.RandomAccessFile
│       │   │       │   └── 56 samples (3.3%) 4 more callees, led by (2.8%) scanStartElement() at com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl
│       │   │       └── … 8 samples (0.5%) writeBytes(byte[], int, int, boolean) at java.io.FileOutputStream
│       │   └── … 75 samples (4.4%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.image.AbstractImageParser
│       │       └── 75 samples (4.4%) extractMetadata(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.image.ImageParser
│       │           ├── … 25 samples (1.5%) <init>(InputStream, File) at javax.imageio.stream.FileCacheImageInputStream
│       │           │   ├── … 16 samples (0.9%) open0(long, int, int) at sun.nio.fs.UnixNativeDispatcher
│       │           │   └── … 7 samples (0.4%) open0(String, int) at java.io.RandomAccessFile
│       │           ├── 21 samples (1.2%) close() at javax.imageio.stream.FileCacheImageInputStream
│       │           │   └── 21 samples (1.2%) dispose() at javax.imageio.stream.FileCacheImageInputStream$StreamDisposerRecord
│       │           │       ├── … 17 samples (1.0%) delete0(File) at java.io.UnixFileSystem
│       │           │       └── … 4 samples (0.2%) close0() at java.io.FileDescriptor
│       │           ├── … 9 samples (0.5%, self 1.1% globally) writeBytes0(byte[], int, int) at java.io.RandomAccessFile
│       │           ├── 5 samples (0.3%) getWidth(int) at com.sun.imageio.plugins.png.PNGImageReader
│       │           └── … 2 samples (0.1%) read0() at java.io.RandomAccessFile
│       ├── … 241 samples (14.2%) invokeImpl(Object[]) at jdk.internal.reflect.DirectConstructorHandleAccessor
│       │   ├── 193 samples (11.3%) invokeExact_MT(Object, Object) at java.lang.invoke.Invokers$Holder
│       │   │   ├── 125 samples (7.3%) newInvokeSpecial(Object) at java.lang.invoke.DirectMethodHandle$Holder
│       │   │   │   └── 125 samples (7.3%) 2 more callees, led by (5.4%) <init>() at org.apache.tika.parser.external.CompositeExternalParser
│       │   │   └── 68 samples (4.0%) 2 more callees, led by (3.0%) newInvokeSpecial(Object) at java.lang.invoke.LambdaForm$DMH.0x00000080012c1800
│       │   └── 48 samples (2.8%) invokeExact_MT(Object, Object, Object) at java.lang.invoke.Invokers$Holder …
│       └── … 2 samples (0.1%) clear0() at java.lang.ref.Reference
├── … 615 samples (36.1%) readBytes(byte[], int, int) at java.io.FileInputStream
└── … 403 samples (23.7%) waitForProcessExit0(long, boolean) at java.lang.ProcessHandleImpl
```

## Hottest functions

### Self native method samples

Functions with the most samples collected within the function body, excluding callees.

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Standard library

|     % | Native method samples | Function                                                                             | Location                            |
| ----: | --------------------: | ------------------------------------------------------------------------------------ | ----------------------------------- |
| 36.2% |                   616 | `readBytes(byte[], int, int)`                                                        | `java.io.FileInputStream`           |
| 28.5% |                   485 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` | `java.lang.ProcessImpl`             |
| 23.7% |                   403 | `waitForProcessExit0(long, boolean)`                                                 | `java.lang.ProcessHandleImpl`       |
|  5.5% |                    93 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)`                        | `java.util.zip.Inflater`            |
|  1.1% |                    19 | `writeBytes0(byte[], int, int)`                                                      | `java.io.RandomAccessFile`          |
|  1.0% |                    17 | `delete0(File)`                                                                      | `java.io.UnixFileSystem`            |
|  0.9% |                    16 | `open0(long, int, int)`                                                              | `sun.nio.fs.UnixNativeDispatcher`   |
|  0.5% |                     9 | `seek0(long)`                                                                        | `java.io.RandomAccessFile`          |
|  0.5% |                     9 | `writeBytes(byte[], int, int, boolean)`                                              | `java.io.FileOutputStream`          |
|  0.5% |                     8 | `open0(String, int)`                                                                 | `java.io.RandomAccessFile`          |
|  0.3% |                     5 | `close0()`                                                                           | `java.io.FileDescriptor`            |
|  0.2% |                     4 | `seek0(FileDescriptor, long)`                                                        | `sun.nio.ch.UnixFileDispatcherImpl` |
|  0.2% |                     4 | `read0(FileDescriptor, long, int)`                                                   | `sun.nio.ch.UnixFileDispatcherImpl` |
|  0.2% |                     4 | `readBytes0(byte[], int, int)`                                                       | `java.io.RandomAccessFile`          |
|  0.1% |                     2 | `isAlive0(long)`                                                                     | `java.lang.ProcessHandleImpl`       |
|  0.1% |                     2 | `read0()`                                                                            | `java.io.RandomAccessFile`          |
|  0.1% |                     2 | `clear0()`                                                                           | `java.lang.ref.Reference`           |
|  0.1% |                     1 | `findBootstrapClass(String)`                                                         | `java.lang.ClassLoader`             |
|  0.1% |                     1 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)`      | `java.lang.ClassLoader`             |
|  0.1% |                     1 | `isAssignableFrom(Class)`                                                            | `java.lang.Class`                   |

#### Callers

Callers with the largest contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `readBytes(byte[], int, int)` (`java.io.FileInputStream`)

|      % | Native method samples | Caller                   | Location                  |
| -----: | --------------------: | ------------------------ | ------------------------- |
| 100.0% |                   616 | `read(byte[], int, int)` | `java.io.FileInputStream` |

##### `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`)

|      % | Native method samples | Caller                                                                      | Location                |
| -----: | --------------------: | --------------------------------------------------------------------------- | ----------------------- |
| 100.0% |                   485 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` | `java.lang.ProcessImpl` |

##### `waitForProcessExit0(long, boolean)` (`java.lang.ProcessHandleImpl`)

|      % | Native method samples | Caller  | Location                        |
| -----: | --------------------: | ------- | ------------------------------- |
| 100.0% |                   403 | `run()` | `java.lang.ProcessHandleImpl$1` |

##### `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`)

|      % | Native method samples | Caller                      | Location                 |
| -----: | --------------------: | --------------------------- | ------------------------ |
| 100.0% |                    93 | `inflate(byte[], int, int)` | `java.util.zip.Inflater` |

##### `writeBytes0(byte[], int, int)` (`java.io.RandomAccessFile`)

|      % | Native method samples | Caller                         | Location                   |
| -----: | --------------------: | ------------------------------ | -------------------------- |
| 100.0% |                    19 | `writeBytes(byte[], int, int)` | `java.io.RandomAccessFile` |

##### `delete0(File)` (`java.io.UnixFileSystem`)

|      % | Native method samples | Caller         | Location                 |
| -----: | --------------------: | -------------- | ------------------------ |
| 100.0% |                    17 | `delete(File)` | `java.io.UnixFileSystem` |

##### `open0(long, int, int)` (`sun.nio.fs.UnixNativeDispatcher`)

|      % | Native method samples | Caller                     | Location                          |
| -----: | --------------------: | -------------------------- | --------------------------------- |
| 100.0% |                    16 | `open(UnixPath, int, int)` | `sun.nio.fs.UnixNativeDispatcher` |

##### `seek0(long)` (`java.io.RandomAccessFile`)

|      % | Native method samples | Caller       | Location                   |
| -----: | --------------------: | ------------ | -------------------------- |
| 100.0% |                     9 | `seek(long)` | `java.io.RandomAccessFile` |

##### `writeBytes(byte[], int, int, boolean)` (`java.io.FileOutputStream`)

|      % | Native method samples | Caller                    | Location                   |
| -----: | --------------------: | ------------------------- | -------------------------- |
| 100.0% |                     9 | `write(byte[], int, int)` | `java.io.FileOutputStream` |

##### `open0(String, int)` (`java.io.RandomAccessFile`)

|      % | Native method samples | Caller              | Location                   |
| -----: | --------------------: | ------------------- | -------------------------- |
| 100.0% |                     8 | `open(String, int)` | `java.io.RandomAccessFile` |

##### `close0()` (`java.io.FileDescriptor`)

|      % | Native method samples | Caller    | Location                 |
| -----: | --------------------: | --------- | ------------------------ |
| 100.0% |                     5 | `close()` | `java.io.FileDescriptor` |

##### `seek0(FileDescriptor, long)` (`sun.nio.ch.UnixFileDispatcherImpl`)

|      % | Native method samples | Caller                       | Location                            |
| -----: | --------------------: | ---------------------------- | ----------------------------------- |
| 100.0% |                     4 | `seek(FileDescriptor, long)` | `sun.nio.ch.UnixFileDispatcherImpl` |

##### `read0(FileDescriptor, long, int)` (`sun.nio.ch.UnixFileDispatcherImpl`)

|      % | Native method samples | Caller                            | Location                            |
| -----: | --------------------: | --------------------------------- | ----------------------------------- |
| 100.0% |                     4 | `read(FileDescriptor, long, int)` | `sun.nio.ch.UnixFileDispatcherImpl` |

##### `readBytes0(byte[], int, int)` (`java.io.RandomAccessFile`)

|      % | Native method samples | Caller                        | Location                   |
| -----: | --------------------: | ----------------------------- | -------------------------- |
| 100.0% |                     4 | `readBytes(byte[], int, int)` | `java.io.RandomAccessFile` |

##### `isAlive0(long)` (`java.lang.ProcessHandleImpl`)

|      % | Native method samples | Caller              | Location                      |
| -----: | --------------------: | ------------------- | ----------------------------- |
| 100.0% |                     2 | `getInternal(long)` | `java.lang.ProcessHandleImpl` |

##### `read0()` (`java.io.RandomAccessFile`)

|      % | Native method samples | Caller   | Location                   |
| -----: | --------------------: | -------- | -------------------------- |
| 100.0% |                     2 | `read()` | `java.io.RandomAccessFile` |

##### `clear0()` (`java.lang.ref.Reference`)

|      % | Native method samples | Caller    | Location                  |
| -----: | --------------------: | --------- | ------------------------- |
| 100.0% |                     2 | `clear()` | `java.lang.ref.Reference` |

##### `findBootstrapClass(String)` (`java.lang.ClassLoader`)

|      % | Native method samples | Caller                             | Location                |
| -----: | --------------------: | ---------------------------------- | ----------------------- |
| 100.0% |                     1 | `findBootstrapClassOrNull(String)` | `java.lang.ClassLoader` |

##### `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` (`java.lang.ClassLoader`)

|      % | Native method samples | Caller                                                    | Location                |
| -----: | --------------------: | --------------------------------------------------------- | ----------------------- |
| 100.0% |                     1 | `defineClass(String, byte[], int, int, ProtectionDomain)` | `java.lang.ClassLoader` |

##### `isAssignableFrom(Class)` (`java.lang.Class`)

|      % | Native method samples | Caller                                          | Location                               |
| -----: | --------------------: | ----------------------------------------------- | -------------------------------------- |
| 100.0% |                     1 | `loadStaticServiceProviders(Class, Collection)` | `org.apache.tika.config.ServiceLoader` |

### Total native method samples

Functions with the most samples collected within the function and its callees.

|     % | Native method samples | Function                                                                           | Location                                                                    |
| ----: | --------------------: | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 59.8% |                 1,018 | `runWith(Object, Runnable)`                                                        | `java.lang.Thread`                                                          |
| 59.8% |                 1,018 | `run()`                                                                            | `java.lang.Thread`                                                          |
| 40.0% |                   680 | `process(String)`                                                                  | `org.apache.tika.cli.TikaCLI`                                               |
| 40.0% |                   680 | `main(String[])`                                                                   | `org.apache.tika.cli.TikaCLI`                                               |
| 36.3% |                   618 | `read1(byte[], int, int)`                                                          | `java.io.BufferedInputStream`                                               |
| 36.3% |                   618 | `implRead(byte[], int, int)`                                                       | `java.io.BufferedInputStream`                                               |
| 36.3% |                   618 | `read(byte[], int, int)`                                                           | `java.io.BufferedInputStream`                                               |
| 36.2% |                   616 | `readBytes(byte[], int, int)`                                                      | `java.io.FileInputStream`                                                   |
| 36.2% |                   616 | `read(byte[], int, int)`                                                           | `java.io.FileInputStream`                                                   |
| 36.2% |                   616 | `read(byte[])`                                                                     | `java.io.FilterInputStream`                                                 |
| 36.1% |                   615 | `copyLarge(InputStream, OutputStream, byte[])`                                     | `org.apache.commons.io.IOUtils`                                             |
| 36.1% |                   615 | `copy(InputStream, OutputStream, int)`                                             | `org.apache.commons.io.IOUtils`                                             |
| 36.1% |                   615 | `copyLarge(InputStream, OutputStream)`                                             | `org.apache.commons.io.IOUtils`                                             |
| 36.1% |                   615 | `copy(InputStream, OutputStream)`                                                  | `org.apache.commons.io.IOUtils`                                             |
| 36.1% |                   615 | `lambda$ignoreStream$0(InputStream)`                                               | `org.apache.tika.parser.external.ExternalParser`                            |
| 36.1% |                   615 | `run()`                                                                            | `org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1e38` |
| 28.8% |                   491 | `loadStaticServiceProviders(Class, Collection)`                                    | `org.apache.tika.config.ServiceLoader`                                      |
| 28.7% |                   489 | `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)`         | `org.apache.tika.parser.DefaultParser`                                      |
| 28.7% |                   489 | `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` | `org.apache.tika.parser.DefaultParser`                                      |
| 28.6% |                   487 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)`        | `java.lang.ProcessImpl`                                                     |

#### Categories

Categories accounting for at least 1.0% of self samples.

##### Standard library

|     % | Native method samples | Function                                                                             | Location                                               |
| ----: | --------------------: | ------------------------------------------------------------------------------------ | ------------------------------------------------------ |
| 59.8% |                 1,018 | `runWith(Object, Runnable)`                                                          | `java.lang.Thread`                                     |
| 59.8% |                 1,018 | `run()`                                                                              | `java.lang.Thread`                                     |
| 36.3% |                   618 | `read1(byte[], int, int)`                                                            | `java.io.BufferedInputStream`                          |
| 36.3% |                   618 | `implRead(byte[], int, int)`                                                         | `java.io.BufferedInputStream`                          |
| 36.3% |                   618 | `read(byte[], int, int)`                                                             | `java.io.BufferedInputStream`                          |
| 36.2% |                   616 | `readBytes(byte[], int, int)`                                                        | `java.io.FileInputStream`                              |
| 36.2% |                   616 | `read(byte[], int, int)`                                                             | `java.io.FileInputStream`                              |
| 36.2% |                   616 | `read(byte[])`                                                                       | `java.io.FilterInputStream`                            |
| 28.6% |                   487 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)`          | `java.lang.ProcessImpl`                                |
| 28.6% |                   487 | `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)`                   | `java.lang.ProcessImpl`                                |
| 28.6% |                   487 | `start(ProcessBuilder$Redirect[])`                                                   | `java.lang.ProcessBuilder`                             |
| 28.6% |                   487 | `start()`                                                                            | `java.lang.ProcessBuilder`                             |
| 28.6% |                   487 | `exec(String[], String[], File)`                                                     | `java.lang.Runtime`                                    |
| 28.6% |                   487 | `exec(String[])`                                                                     | `java.lang.Runtime`                                    |
| 28.5% |                   485 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` | `java.lang.ProcessImpl`                                |
| 25.3% |                   430 | `newInstanceWithCaller(Object[], boolean, Class)`                                    | `java.lang.reflect.Constructor`                        |
| 25.3% |                   430 | `newInstance(Object[])`                                                              | `java.lang.reflect.Constructor`                        |
| 25.3% |                   430 | `invokeImpl(Object[])`                                                               | `jdk.internal.reflect.DirectConstructorHandleAccessor` |
| 25.3% |                   430 | `newInstance(Object[])`                                                              | `jdk.internal.reflect.DirectConstructorHandleAccessor` |
| 23.7% |                   403 | `waitForProcessExit0(long, boolean)`                                                 | `java.lang.ProcessHandleImpl`                          |

#### Callers

Callers with the largest contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWith(Object, Runnable)` (`java.lang.Thread`)

|      % | Native method samples | Caller  | Location           |
| -----: | --------------------: | ------- | ------------------ |
| 100.0% |                 1,018 | `run()` | `java.lang.Thread` |

##### `run()` (`java.lang.Thread`)

|     % | Native method samples | Caller  | Location                            |
| ----: | --------------------: | ------- | ----------------------------------- |
| 39.6% |                   403 | `run()` | `jdk.internal.misc.InnocuousThread` |

##### `process(String)` (`org.apache.tika.cli.TikaCLI`)

|      % | Native method samples | Caller           | Location                      |
| -----: | --------------------: | ---------------- | ----------------------------- |
| 100.0% |                   680 | `main(String[])` | `org.apache.tika.cli.TikaCLI` |

##### `read1(byte[], int, int)` (`java.io.BufferedInputStream`)

|      % | Native method samples | Caller                       | Location                      |
| -----: | --------------------: | ---------------------------- | ----------------------------- |
| 100.0% |                   618 | `implRead(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `implRead(byte[], int, int)` (`java.io.BufferedInputStream`)

|      % | Native method samples | Caller                   | Location                      |
| -----: | --------------------: | ------------------------ | ----------------------------- |
| 100.0% |                   618 | `read(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `read(byte[], int, int)` (`java.io.BufferedInputStream`)

|     % | Native method samples | Caller                   | Location                                       |
| ----: | --------------------: | ------------------------ | ---------------------------------------------- |
| 99.7% |                   616 | `read(byte[])`           | `java.io.FilterInputStream`                    |
|  0.3% |                     2 | `read(byte[], int, int)` | `org.apache.commons.io.input.ProxyInputStream` |

##### `readBytes(byte[], int, int)` (`java.io.FileInputStream`)

|      % | Native method samples | Caller                   | Location                  |
| -----: | --------------------: | ------------------------ | ------------------------- |
| 100.0% |                   616 | `read(byte[], int, int)` | `java.io.FileInputStream` |

##### `read(byte[], int, int)` (`java.io.FileInputStream`)

|     % | Native method samples | Caller                    | Location                      |
| ----: | --------------------: | ------------------------- | ----------------------------- |
| 99.8% |                   615 | `read1(byte[], int, int)` | `java.io.BufferedInputStream` |
|  0.2% |                     1 | `read(byte[], int, int)`  | `java.io.FilterInputStream`   |

##### `read(byte[])` (`java.io.FilterInputStream`)

|     % | Native method samples | Caller                                         | Location                                       |
| ----: | --------------------: | ---------------------------------------------- | ---------------------------------------------- |
| 99.8% |                   615 | `copyLarge(InputStream, OutputStream, byte[])` | `org.apache.commons.io.IOUtils`                |
|  0.2% |                     1 | `read(byte[])`                                 | `org.apache.commons.io.input.ProxyInputStream` |

##### `copyLarge(InputStream, OutputStream, byte[])` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Caller                                 | Location                        |
| -----: | --------------------: | -------------------------------------- | ------------------------------- |
| 100.0% |                   615 | `copy(InputStream, OutputStream, int)` | `org.apache.commons.io.IOUtils` |

##### `copy(InputStream, OutputStream, int)` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Caller                                 | Location                        |
| -----: | --------------------: | -------------------------------------- | ------------------------------- |
| 100.0% |                   615 | `copyLarge(InputStream, OutputStream)` | `org.apache.commons.io.IOUtils` |

##### `copyLarge(InputStream, OutputStream)` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Caller                            | Location                        |
| -----: | --------------------: | --------------------------------- | ------------------------------- |
| 100.0% |                   615 | `copy(InputStream, OutputStream)` | `org.apache.commons.io.IOUtils` |

##### `copy(InputStream, OutputStream)` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Caller                               | Location                                         |
| -----: | --------------------: | ------------------------------------ | ------------------------------------------------ |
| 100.0% |                   615 | `lambda$ignoreStream$0(InputStream)` | `org.apache.tika.parser.external.ExternalParser` |

##### `lambda$ignoreStream$0(InputStream)` (`org.apache.tika.parser.external.ExternalParser`)

|      % | Native method samples | Caller  | Location                                                                    |
| -----: | --------------------: | ------- | --------------------------------------------------------------------------- |
| 100.0% |                   615 | `run()` | `org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1e38` |

##### `run()` (`org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1e38`)

|      % | Native method samples | Caller                      | Location           |
| -----: | --------------------: | --------------------------- | ------------------ |
| 100.0% |                   615 | `runWith(Object, Runnable)` | `java.lang.Thread` |

##### `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`)

|     % | Native method samples | Caller                                                                     | Location                                 |
| ----: | --------------------: | -------------------------------------------------------------------------- | ---------------------------------------- |
| 99.6% |                   489 | `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` | `org.apache.tika.parser.DefaultParser`   |
|  0.4% |                     2 | `getDefaultDetectors(MimeTypes, ServiceLoader, Collection)`                | `org.apache.tika.detect.DefaultDetector` |
|  0.2% |                     1 | `loadStaticServiceProviders(Class)`                                        | `org.apache.tika.config.ServiceLoader`   |

##### `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`)

|      % | Native method samples | Caller                                                                             | Location                               |
| -----: | --------------------: | ---------------------------------------------------------------------------------- | -------------------------------------- |
| 100.0% |                   489 | `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` | `org.apache.tika.parser.DefaultParser` |

##### `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` (`org.apache.tika.parser.DefaultParser`)

|     % | Native method samples | Caller                                                                 | Location                                             |
| ----: | --------------------: | ---------------------------------------------------------------------- | ---------------------------------------------------- |
| 50.5% |                   247 | `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` | `org.apache.tika.parser.DefaultParser`               |
| 49.5% |                   242 | `newInvokeSpecial(Object, Object, Object, Object, Object, Object)`     | `java.lang.invoke.LambdaForm$DMH.0x00000080011d4400` |

##### `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` (`java.lang.ProcessImpl`)

|      % | Native method samples | Caller                                                             | Location                |
| -----: | --------------------: | ------------------------------------------------------------------ | ----------------------- |
| 100.0% |                   487 | `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` | `java.lang.ProcessImpl` |

##### `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` (`java.lang.ProcessImpl`)

|      % | Native method samples | Caller                             | Location                   |
| -----: | --------------------: | ---------------------------------- | -------------------------- |
| 100.0% |                   487 | `start(ProcessBuilder$Redirect[])` | `java.lang.ProcessBuilder` |

##### `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`)

|      % | Native method samples | Caller    | Location                   |
| -----: | --------------------: | --------- | -------------------------- |
| 100.0% |                   487 | `start()` | `java.lang.ProcessBuilder` |

##### `start()` (`java.lang.ProcessBuilder`)

|      % | Native method samples | Caller                           | Location            |
| -----: | --------------------: | -------------------------------- | ------------------- |
| 100.0% |                   487 | `exec(String[], String[], File)` | `java.lang.Runtime` |

##### `exec(String[], String[], File)` (`java.lang.Runtime`)

|      % | Native method samples | Caller           | Location            |
| -----: | --------------------: | ---------------- | ------------------- |
| 100.0% |                   487 | `exec(String[])` | `java.lang.Runtime` |

##### `exec(String[])` (`java.lang.Runtime`)

|      % | Native method samples | Caller                   | Location                                         |
| -----: | --------------------: | ------------------------ | ------------------------------------------------ |
| 100.0% |                   487 | `check(String[], int[])` | `org.apache.tika.parser.external.ExternalParser` |

##### `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`)

|      % | Native method samples | Caller                                                                      | Location                |
| -----: | --------------------: | --------------------------------------------------------------------------- | ----------------------- |
| 100.0% |                   485 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` | `java.lang.ProcessImpl` |

##### `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`)

|      % | Native method samples | Caller                  | Location                        |
| -----: | --------------------: | ----------------------- | ------------------------------- |
| 100.0% |                   430 | `newInstance(Object[])` | `java.lang.reflect.Constructor` |

##### `newInstance(Object[])` (`java.lang.reflect.Constructor`)

|     % | Native method samples | Caller                                                                     | Location                                            |
| ----: | --------------------: | -------------------------------------------------------------------------- | --------------------------------------------------- |
| 88.8% |                   382 | `newInstance(Class, ServiceLoader)`                                        | `org.apache.tika.utils.ServiceLoaderUtils`          |
| 56.3% |                   242 | `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` | `org.apache.tika.config.TikaConfig$ParserXmlLoader` |

##### `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`)

|      % | Native method samples | Caller                  | Location                                               |
| -----: | --------------------: | ----------------------- | ------------------------------------------------------ |
| 100.0% |                   430 | `newInstance(Object[])` | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

##### `newInstance(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`)

|      % | Native method samples | Caller                                            | Location                        |
| -----: | --------------------: | ------------------------------------------------- | ------------------------------- |
| 100.0% |                   430 | `newInstanceWithCaller(Object[], boolean, Class)` | `java.lang.reflect.Constructor` |

##### `waitForProcessExit0(long, boolean)` (`java.lang.ProcessHandleImpl`)

|      % | Native method samples | Caller  | Location                        |
| -----: | --------------------: | ------- | ------------------------------- |
| 100.0% |                   403 | `run()` | `java.lang.ProcessHandleImpl$1` |

#### Callees

Callees with the largest contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `runWith(Object, Runnable)` (`java.lang.Thread`)

|     % | Native method samples | Callee  | Location                                                                    |
| ----: | --------------------: | ------- | --------------------------------------------------------------------------- |
| 60.4% |                   615 | `run()` | `org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1e38` |
| 39.6% |                   403 | `run()` | `java.util.concurrent.ThreadPoolExecutor$Worker`                            |

##### `run()` (`java.lang.Thread`)

|      % | Native method samples | Callee                      | Location           |
| -----: | --------------------: | --------------------------- | ------------------ |
| 100.0% |                 1,018 | `runWith(Object, Runnable)` | `java.lang.Thread` |

##### `process(String)` (`org.apache.tika.cli.TikaCLI`)

|     % | Native method samples | Callee                                         | Location                                 |
| ----: | --------------------: | ---------------------------------------------- | ---------------------------------------- |
| 63.8% |                   434 | `process(InputStream, OutputStream, Metadata)` | `org.apache.tika.cli.TikaCLI$OutputType` |
| 35.9% |                   244 | `configure()`                                  | `org.apache.tika.cli.TikaCLI`            |
|  0.3% |                     2 | `close()`                                      | `org.apache.tika.io.TikaInputStream`     |

##### `main(String[])` (`org.apache.tika.cli.TikaCLI`)

|      % | Native method samples | Callee            | Location                      |
| -----: | --------------------: | ----------------- | ----------------------------- |
| 100.0% |                   680 | `process(String)` | `org.apache.tika.cli.TikaCLI` |

##### `read1(byte[], int, int)` (`java.io.BufferedInputStream`)

|     % | Native method samples | Callee                   | Location                      |
| ----: | --------------------: | ------------------------ | ----------------------------- |
| 99.5% |                   615 | `read(byte[], int, int)` | `java.io.FileInputStream`     |
|  0.5% |                     3 | `fill()`                 | `java.io.BufferedInputStream` |

##### `implRead(byte[], int, int)` (`java.io.BufferedInputStream`)

|      % | Native method samples | Callee                    | Location                      |
| -----: | --------------------: | ------------------------- | ----------------------------- |
| 100.0% |                   618 | `read1(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `read(byte[], int, int)` (`java.io.BufferedInputStream`)

|      % | Native method samples | Callee                       | Location                      |
| -----: | --------------------: | ---------------------------- | ----------------------------- |
| 100.0% |                   618 | `implRead(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `read(byte[], int, int)` (`java.io.FileInputStream`)

|      % | Native method samples | Callee                        | Location                  |
| -----: | --------------------: | ----------------------------- | ------------------------- |
| 100.0% |                   616 | `readBytes(byte[], int, int)` | `java.io.FileInputStream` |

##### `read(byte[])` (`java.io.FilterInputStream`)

|      % | Native method samples | Callee                   | Location                      |
| -----: | --------------------: | ------------------------ | ----------------------------- |
| 100.0% |                   616 | `read(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `copyLarge(InputStream, OutputStream, byte[])` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Callee         | Location                    |
| -----: | --------------------: | -------------- | --------------------------- |
| 100.0% |                   615 | `read(byte[])` | `java.io.FilterInputStream` |

##### `copy(InputStream, OutputStream, int)` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Callee                                         | Location                        |
| -----: | --------------------: | ---------------------------------------------- | ------------------------------- |
| 100.0% |                   615 | `copyLarge(InputStream, OutputStream, byte[])` | `org.apache.commons.io.IOUtils` |

##### `copyLarge(InputStream, OutputStream)` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Callee                                 | Location                        |
| -----: | --------------------: | -------------------------------------- | ------------------------------- |
| 100.0% |                   615 | `copy(InputStream, OutputStream, int)` | `org.apache.commons.io.IOUtils` |

##### `copy(InputStream, OutputStream)` (`org.apache.commons.io.IOUtils`)

|      % | Native method samples | Callee                                 | Location                        |
| -----: | --------------------: | -------------------------------------- | ------------------------------- |
| 100.0% |                   615 | `copyLarge(InputStream, OutputStream)` | `org.apache.commons.io.IOUtils` |

##### `lambda$ignoreStream$0(InputStream)` (`org.apache.tika.parser.external.ExternalParser`)

|      % | Native method samples | Callee                            | Location                        |
| -----: | --------------------: | --------------------------------- | ------------------------------- |
| 100.0% |                   615 | `copy(InputStream, OutputStream)` | `org.apache.commons.io.IOUtils` |

##### `run()` (`org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1e38`)

|      % | Native method samples | Callee                               | Location                                         |
| -----: | --------------------: | ------------------------------------ | ------------------------------------------------ |
| 100.0% |                   615 | `lambda$ignoreStream$0(InputStream)` | `org.apache.tika.parser.external.ExternalParser` |

##### `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`)

|     % | Native method samples | Callee                              | Location                                        |
| ----: | --------------------: | ----------------------------------- | ----------------------------------------------- |
| 77.8% |                   382 | `newInstance(Class, ServiceLoader)` | `org.apache.tika.utils.ServiceLoaderUtils`      |
| 21.8% |                   107 | `initialize(Map)`                   | `org.apache.tika.parser.ocr.TesseractOCRParser` |
|  0.2% |                     1 | `loadClass(String)`                 | `java.lang.ClassLoader`                         |
|  0.2% |                     1 | `isAssignableFrom(Class)`           | `java.lang.Class`                               |

##### `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`)

|      % | Native method samples | Callee                                          | Location                               |
| -----: | --------------------: | ----------------------------------------------- | -------------------------------------- |
| 100.0% |                   489 | `loadStaticServiceProviders(Class, Collection)` | `org.apache.tika.config.ServiceLoader` |

##### `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` (`org.apache.tika.parser.DefaultParser`)

|      % | Native method samples | Callee                                                                     | Location                               |
| -----: | --------------------: | -------------------------------------------------------------------------- | -------------------------------------- |
| 100.0% |                   489 | `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` | `org.apache.tika.parser.DefaultParser` |

##### `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` (`java.lang.ProcessImpl`)

|     % | Native method samples | Callee                                                                               | Location                      |
| ----: | --------------------: | ------------------------------------------------------------------------------------ | ----------------------------- |
| 99.6% |                   485 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` | `java.lang.ProcessImpl`       |
|  0.4% |                     2 | `getInternal(long)`                                                                  | `java.lang.ProcessHandleImpl` |

##### `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` (`java.lang.ProcessImpl`)

|      % | Native method samples | Callee                                                                      | Location                |
| -----: | --------------------: | --------------------------------------------------------------------------- | ----------------------- |
| 100.0% |                   487 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` | `java.lang.ProcessImpl` |

##### `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`)

|      % | Native method samples | Callee                                                             | Location                |
| -----: | --------------------: | ------------------------------------------------------------------ | ----------------------- |
| 100.0% |                   487 | `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` | `java.lang.ProcessImpl` |

##### `start()` (`java.lang.ProcessBuilder`)

|      % | Native method samples | Callee                             | Location                   |
| -----: | --------------------: | ---------------------------------- | -------------------------- |
| 100.0% |                   487 | `start(ProcessBuilder$Redirect[])` | `java.lang.ProcessBuilder` |

##### `exec(String[], String[], File)` (`java.lang.Runtime`)

|      % | Native method samples | Callee    | Location                   |
| -----: | --------------------: | --------- | -------------------------- |
| 100.0% |                   487 | `start()` | `java.lang.ProcessBuilder` |

##### `exec(String[])` (`java.lang.Runtime`)

|      % | Native method samples | Callee                           | Location            |
| -----: | --------------------: | -------------------------------- | ------------------- |
| 100.0% |                   487 | `exec(String[], String[], File)` | `java.lang.Runtime` |

##### `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`)

|      % | Native method samples | Callee                         | Location                                               |
| -----: | --------------------: | ------------------------------ | ------------------------------------------------------ |
| 100.0% |                   430 | `newInstance(Object[])`        | `jdk.internal.reflect.DirectConstructorHandleAccessor` |
|   0.5% |                     2 | `acquireConstructorAccessor()` | `java.lang.reflect.Constructor`                        |

##### `newInstance(Object[])` (`java.lang.reflect.Constructor`)

|      % | Native method samples | Callee                                            | Location                        |
| -----: | --------------------: | ------------------------------------------------- | ------------------------------- |
| 100.0% |                   430 | `newInstanceWithCaller(Object[], boolean, Class)` | `java.lang.reflect.Constructor` |

##### `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`)

|     % | Native method samples | Callee                                   | Location                           |
| ----: | --------------------: | ---------------------------------------- | ---------------------------------- |
| 88.4% |                   380 | `invokeExact_MT(Object, Object)`         | `java.lang.invoke.Invokers$Holder` |
| 56.5% |                   243 | `invokeExact_MT(Object, Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `newInstance(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`)

|      % | Native method samples | Callee                 | Location                                               |
| -----: | --------------------: | ---------------------- | ------------------------------------------------------ |
| 100.0% |                   430 | `invokeImpl(Object[])` | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

## Hottest call stacks

Call stacks with the most samples collected in their leaf frame.

|     % | Native method samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----: | --------------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 36.1% |                   615 | `readBytes(byte[], int, int)` (`java.io.FileInputStream`) ← `read(byte[], int, int)` ← `read1(byte[], int, int)` (`java.io.BufferedInputStream`) ← `implRead(byte[], int, int)` ← `read(byte[], int, int)` ← `read(byte[])` (`java.io.FilterInputStream`) ← `copyLarge(InputStream, OutputStream, byte[])` (`org.apache.commons.io.IOUtils`) ← `copy(InputStream, OutputStream, int)` ← `copyLarge(InputStream, OutputStream)` ← `copy(InputStream, OutputStream)` ← `lambda$ignoreStream$0(InputStream)` (`org.apache.tika.parser.external.ExternalParser`) ← `run()` (`org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1e38`) ← `runWith(Object, Runnable)` (`java.lang.Thread`) ← `run()`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 23.7% |                   403 | `waitForProcessExit0(long, boolean)` (`java.lang.ProcessHandleImpl`) ← `run()` (`java.lang.ProcessHandleImpl$1`) ← `runWorker(ThreadPoolExecutor$Worker)` (`java.util.concurrent.ThreadPoolExecutor`) ← `run()` (`java.util.concurrent.ThreadPoolExecutor$Worker`) ← `runWith(Object, Runnable)` (`java.lang.Thread`) ← `run()` ← `run()` (`jdk.internal.misc.InnocuousThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  5.5% |                    93 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `readCheckTagAndCheck(Element)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`) ← `readParser(Element)` ← `read(Element)` ← `read(Document)` ← `read(InputStream)` ← `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`) ← `create(String, ServiceLoader)` ← `create(ServiceLoader)` ← `create()` ← `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.DirectMethodHandle$Holder`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  5.3% |                    91 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `readCheckTagAndCheck(Element)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`) ← `readParser(Element)` ← `read(Element)` ← `read(Document)` ← `read(InputStream)` ← `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`) ← `create(String, ServiceLoader)` ← `create(ServiceLoader)` ← `create()` ← `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.DirectMethodHandle$Holder`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  3.5% |                    60 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `initialize(Map)` ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  3.3% |                    56 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `readCheckTagAndCheck(Element)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`) ← `readParser(Element)` ← `read(Element)` ← `read(Document)` ← `read(InputStream)` ← `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`) ← `create(String, ServiceLoader)` ← `create(ServiceLoader)` ← `create()` ← `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080012c1800`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  3.0% |                    51 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `readCheckTagAndCheck(Element)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`) ← `readParser(Element)` ← `read(Element)` ← `read(Document)` ← `read(InputStream)` ← `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`) ← `create(String, ServiceLoader)` ← `create(ServiceLoader)` ← `create()` ← `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080012c1800`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  2.8% |                    47 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `initialize(Map)` ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  1.9% |                    33 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.DirectMethodHandle$Holder`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  1.4% |                    24 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.DirectMethodHandle$Holder`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.2% |                    20 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `skipChar(int, XMLScanner$NameType)` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  1.1% |                    19 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanLiteral(int, XMLString, boolean)` ← `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  1.0% |                    17 | `delete0(File)` (`java.io.UnixFileSystem`) ← `delete(File)` ← `delete()` (`java.io.File`) ← `dispose()` (`javax.imageio.stream.FileCacheImageInputStream$StreamDisposerRecord`) ← `close()` (`javax.imageio.stream.FileCacheImageInputStream`) ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  1.0% |                    17 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080012d1c00`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.9% |                    16 | `open0(long, int, int)` (`sun.nio.fs.UnixNativeDispatcher`) ← `open(UnixPath, int, int)` ← `open(int, UnixPath, String, UnixChannelFactory$Flags, int)` (`sun.nio.fs.UnixChannelFactory`) ← `newFileChannel(int, UnixPath, String, Set, int)` ← `newFileChannel(UnixPath, Set, int)` ← `newByteChannel(Path, Set, FileAttribute[])` (`sun.nio.fs.UnixFileSystemProvider`) ← `newByteChannel(Path, Set, FileAttribute[])` (`java.nio.file.Files`) ← `createFile(Path, FileAttribute[])` ← `create(Path, String, String, boolean, FileAttribute[])` (`java.nio.file.TempFileHelper`) ← `createTempFile(Path, String, String, FileAttribute[])` ← `createTempFile(String, String, FileAttribute[])` (`java.nio.file.Files`) ← `<init>(InputStream, File)` (`javax.imageio.stream.FileCacheImageInputStream`) ← `createInputStreamInstance(Object, boolean, File)` (`com.sun.imageio.spi.InputStreamImageInputStreamSpi`) ← `createImageInputStream(Object)` (`javax.imageio.ImageIO`) ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  0.9% |                    15 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanQName(QName, XMLScanner$NameType)` ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  0.8% |                    13 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080012d1c00`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  0.6% |                    11 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanQName(QName, XMLScanner$NameType)` ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  0.5% |                     9 | `writeBytes0(byte[], int, int)` (`java.io.RandomAccessFile`) ← `writeBytes(byte[], int, int)` ← `write(byte[], int, int)` ← `readUntil(long)` (`javax.imageio.stream.FileCacheImageInputStream`) ← `read()` ← `readUnsignedByte()` (`javax.imageio.stream.ImageInputStreamImpl`) ← `skipImage()` (`com.sun.imageio.plugins.gif.GIFImageReader`) ← `locateImage(int)` ← `getNumImages(boolean)` ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  0.5% |                     8 | `writeBytes(byte[], int, int, boolean)` (`java.io.FileOutputStream`) ← `write(byte[], int, int)` ← `implWrite(byte[], int, int)` (`java.io.BufferedOutputStream`) ← `write(byte[], int, int)` ← `implWrite(byte[], int, int)` (`java.io.PrintStream`) ← `write(byte[], int, int)` ← `flushBuffer()` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`) ← `write(char[], int, int)` ← `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` (`org.apache.tika.sax.SecureContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `access$001(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`) ← `lambda$charactersOutput$0(char[], int, int)` ← `write(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler$$Lambda.0x0000008001235b70`) ← `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.sax.XHTMLContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])` |
