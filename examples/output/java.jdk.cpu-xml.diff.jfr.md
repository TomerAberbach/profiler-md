# Sampling profile diff

Collected 697 samples in a 34.31s → 33.28s recording.

| Category         | Change | Delta |             % |   Samples |
| ---------------- | -----: | ----: | ------------: | --------: |
| Standard library |  -2.4% |   -13 | 79.2% → 77.3% | 552 → 539 |
| Ours             |  +9.0% |   +13 | 20.8% → 22.7% | 145 → 158 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 692 samples (99.3%) main(String[]) at org.apache.tika.cli.TikaCLI
│   └── 692 samples (99.3%) process(String)
│       ├── 685 → 684 samples (98.3% → 98.1%) process(InputStream, OutputStream, Metadata) at org.apache.tika.cli.TikaCLI$OutputType
│       │   └── 685 → 683 samples (98.3% → 98.0%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.AutoDetectParser
│       │       ├── … 637 → 636 samples (91.4% → 91.2%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.CompositeParser
│       │       │   ├── … 575 → 588 samples (82.5% → 84.4%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.odf.OpenDocumentParser
│       │       │   │   └── 574 → 588 samples (82.4% → 84.4%) handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)
│       │       │   │       └── 572 → 584 samples (82.1% → 83.8%) handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)
│       │       │   │           ├── … 503 → 524 samples (72.2% → 75.2%, self 0.9% → 1.1%) scanDocument(boolean) at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl
│       │       │   │           │   ├── 448 → 465 samples (64.3% → 66.7%) next() at com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl
│       │       │   │           │   │   └── 448 → 465 samples (64.3% → 66.7%) next() at com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl
│       │       │   │           │   │       └── 445 → 460 samples (63.8% → 66.0%, self 1.6% → 2.0%) next() at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver
│       │       │   │           │   │           ├── 337 → 344 samples (48.4% → 49.4%, self 1.0% → 2.2%) scanStartElement() at com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl
│       │       │   │           │   │           │   ├── 155 → 153 samples (22.2% → 22.0%, self 0.7% → 2.3%) scanAttribute(XMLAttributesImpl)
│       │       │   │           │   │           │   │   ├── 46 → 32 samples (6.6% → 4.6%, self 0.9% → 0.7%) scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean) at com.sun.org.apache.xerces.internal.impl.XMLScanner
│       │       │   │           │   │           │   │   │   └── 37 → 27 samples (5.3% → 3.9%, self 4.9% → 3.2%) scanLiteral(int, XMLString, boolean) at com.sun.org.apache.xerces.internal.impl.XMLEntityScanner
│       │       │   │           │   │           │   │   │       └── 2 samples (0.3%, self 1.1% → 0.7% globally) normalizeNewlines(short, XMLString, boolean, boolean, XMLScanner$NameType)
│       │       │   │           │   │           │   │   └── 104 → 105 samples (14.9% → 15.1%) 5 more callees, led by (11.9% → 12.2%) scanQName(QName, XMLScanner$NameType) at com.sun.org.apache.xerces.internal.impl.XMLEntityScanner
│       │       │   │           │   │           │   └── 175 → 176 samples (25.1% → 25.3%) 7 more callees, led by (8.5% → 9.2%) startElement(QName, XMLAttributes, Augmentations) at com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser
│       │       │   │           │   │           ├── … 3 → 0 samples (0.4% → 0.0%, self 1.0% → 0.3% globally) read(char[], int, int) at com.sun.org.apache.xerces.internal.impl.io.UTF8Reader
│       │       │   │           │   │           └── 94 → 101 samples (13.5% → 14.5%) 6 more callees, led by (6.6% → 6.5%) scanEndElement() at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl
│       │       │   │           │   └── 48 → 51 samples (6.9% → 7.3%) characters(XMLString, Augmentations) at com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser
│       │       │   │           │       └── 48 → 51 samples (6.9% → 7.3%, self 1.6% → 0.6%) characters(char[], int, int) at org.apache.tika.sax.ContentHandlerDecorator
│       │       │   │           │           └── 37 → 47 samples (5.3% → 6.7%) 4 more callees, led by (2.7% → 4.0%) characters(char[], int, int) at com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl
│       │       │   │           ├── … 52 → 47 samples (7.5% → 6.7%) getMimeType(byte[]) at org.apache.tika.mime.MimeTypes
│       │       │   │           │   └── 51 → 45 samples (7.3% → 6.5%) eval(byte[]) at org.apache.tika.mime.Magic
│       │       │   │           │       ├── 44 → 38 samples (6.3% → 5.5%) eval(byte[]) at org.apache.tika.mime.MagicMatch
│       │       │   │           │       │   └── 41 → 35 samples (5.9% → 5.0%, self 0.4% → 2.9%, self 1.1% → 6.5% globally) detect(InputStream, Metadata) at org.apache.tika.detect.MagicDetector
│       │       │   │           │       │       ├── 22 → 0 samples (3.2% → 0.0%, self 6.6% → 0.0% globally) toLowerCase(int) at java.lang.Character
│       │       │   │           │       │       ├── 2 → 5 samples (0.3% → 0.7%) region(int, int) at java.util.regex.Matcher
│       │       │   │           │       │       │   └── 2 → 5 samples (0.3% → 0.7%, self 0.0% → 0.7%) reset()
│       │       │   │           │       │       └── 14 → 10 samples (2.0% → 1.4%) 2 more callees, led by (2.0% → 1.3%) lookingAt() at java.util.regex.Matcher
│       │       │   │           │       └── 7 samples (1.0%) 2 more callees, led by (0.6% → 0.7%) eval(byte[]) at org.apache.tika.mime.MinShouldMatchClause
│       │       │   │           ├── 8 → 6 samples (1.1% → 0.9%) getDetector() at org.apache.tika.extractor.EmbeddedDocumentUtil …
│       │       │   │           └── … 6 → 2 samples (0.9% → 0.3%) scanAttribute(XMLAttributesImpl) at com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl
│       │       │   │               └── 4 → 2 samples (0.6% → 0.3%, self 8.0% → 7.3% globally) scanQName(QName, XMLScanner$NameType) at com.sun.org.apache.xerces.internal.impl.XMLEntityScanner
│       │       │   └── 62 → 48 samples (8.9% → 6.9%) 3 more callees, led by (4.2% → 2.7%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.image.AbstractImageParser
│       │       └── … 48 → 47 samples (6.9% → 6.7%) detect(InputStream, Metadata) at org.apache.tika.detect.CompositeDetector …
│       └── 7 → 8 samples (1.0% → 1.1%) 2 more callees, led by (0.9% → 1.1%) configure()
└── 5 samples (0.7%) 5 more root frames, led by (0.3% → 0.6%) <clinit>() at org.apache.tika.cli.TikaCLI
```

## Hottest functions

### Self samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                            | Location                                                                                       |
| ------: | ----: | ----------: | ------: | --------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| +462.5% |   +37 | 1.1% → 6.5% |  8 → 45 | `detect(InputStream, Metadata)`                     | `org.apache.tika.detect.MagicDetector`                                                         |
| +240.0% |   +12 | 0.7% → 2.4% |  5 → 17 | `scanAttribute(XMLAttributesImpl)`                  | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
| +240.0% |   +12 | 0.7% → 2.4% |  5 → 17 | `hashCode()`                                        | `java.lang.String`                                                                             |
|     new |   +11 | 0.0% → 1.6% |  0 → 11 | `ensureCapacity(int)`                               | `org.xml.sax.helpers.AttributesImpl`                                                           |
| +114.3% |    +8 | 1.0% → 2.2% |  7 → 15 | `scanStartElement()`                                | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
|     new |    +8 | 0.0% → 1.1% |   0 → 8 | `reset()`                                           | `java.util.regex.Matcher`                                                                      |
| +200.0% |    +4 | 0.3% → 0.9% |   2 → 6 | `write(String)`                                     | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`                              |
|  +40.0% |    +4 | 1.4% → 2.0% | 10 → 14 | `skipSpaces()`                                      | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
|  +11.4% |    +4 | 5.0% → 5.6% | 35 → 39 | `getURI(String)`                                    | `com.sun.org.apache.xerces.internal.util.NamespaceSupport`                                     |
|  +40.0% |    +4 | 1.4% → 2.0% | 10 → 14 | `match(Matcher, int, CharSequence)`                 | `java.util.regex.Pattern$BmpCharProperty`                                                      |
|  +26.7% |    +4 | 2.2% → 2.7% | 15 → 19 | `skipString(String)`                                | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
| +100.0% |    +4 | 0.6% → 1.1% |   4 → 8 | `get()`                                             | `org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder`                       |
|  +27.3% |    +3 | 1.6% → 2.0% | 11 → 14 | `next()`                                            | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
|  +21.4% |    +3 | 2.0% → 2.4% | 14 → 17 | `outputCharacters(char[], int, int)`                | `com.sun.org.apache.xml.internal.serializer.ToStream`                                          |
| +100.0% |    +3 | 0.4% → 0.9% |   3 → 6 | `endElement(String, String, String)`                | `org.apache.tika.sax.ContentHandlerDecorator`                                                  |
|  +60.0% |    +3 | 0.7% → 1.1% |   5 → 8 | `getNode(Object)`                                   | `java.util.HashMap`                                                                            |
| +300.0% |    +3 | 0.1% → 0.6% |   1 → 4 | `scanChar(XMLScanner$NameType)`                     | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
|  +33.3% |    +2 | 0.9% → 1.1% |   6 → 8 | `scanDocument(boolean)`                             | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`                       |
|     new |    +2 | 0.0% → 0.3% |   0 → 2 | `startElement(String, String, String, Attributes)`  | `com.sun.org.apache.xml.internal.serializer.ToStream`                                          |
|  +40.0% |    +2 | 0.7% → 1.0% |   5 → 7 | `startElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`                                 |

##### Standard library

|  Change | Delta |           % | Samples | Function                                            | Location                                                                                       |
| ------: | ----: | ----------: | ------: | --------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| +240.0% |   +12 | 0.7% → 2.4% |  5 → 17 | `scanAttribute(XMLAttributesImpl)`                  | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
| +240.0% |   +12 | 0.7% → 2.4% |  5 → 17 | `hashCode()`                                        | `java.lang.String`                                                                             |
| +114.3% |    +8 | 1.0% → 2.2% |  7 → 15 | `scanStartElement()`                                | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
|     new |    +8 | 0.0% → 1.1% |   0 → 8 | `reset()`                                           | `java.util.regex.Matcher`                                                                      |
| +200.0% |    +4 | 0.3% → 0.9% |   2 → 6 | `write(String)`                                     | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`                              |
|  +40.0% |    +4 | 1.4% → 2.0% | 10 → 14 | `skipSpaces()`                                      | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
|  +11.4% |    +4 | 5.0% → 5.6% | 35 → 39 | `getURI(String)`                                    | `com.sun.org.apache.xerces.internal.util.NamespaceSupport`                                     |
|  +40.0% |    +4 | 1.4% → 2.0% | 10 → 14 | `match(Matcher, int, CharSequence)`                 | `java.util.regex.Pattern$BmpCharProperty`                                                      |
|  +26.7% |    +4 | 2.2% → 2.7% | 15 → 19 | `skipString(String)`                                | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
|  +27.3% |    +3 | 1.6% → 2.0% | 11 → 14 | `next()`                                            | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
|  +21.4% |    +3 | 2.0% → 2.4% | 14 → 17 | `outputCharacters(char[], int, int)`                | `com.sun.org.apache.xml.internal.serializer.ToStream`                                          |
|  +60.0% |    +3 | 0.7% → 1.1% |   5 → 8 | `getNode(Object)`                                   | `java.util.HashMap`                                                                            |
| +300.0% |    +3 | 0.1% → 0.6% |   1 → 4 | `scanChar(XMLScanner$NameType)`                     | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
|  +33.3% |    +2 | 0.9% → 1.1% |   6 → 8 | `scanDocument(boolean)`                             | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`                       |
|     new |    +2 | 0.0% → 0.3% |   0 → 2 | `startElement(String, String, String, Attributes)`  | `com.sun.org.apache.xml.internal.serializer.ToStream`                                          |
|  +40.0% |    +2 | 0.7% → 1.0% |   5 → 7 | `startElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`                                 |
|   +7.4% |    +2 | 3.9% → 4.2% | 27 → 29 | `scanContent(XMLString)`                            | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
|     new |    +2 | 0.0% → 0.3% |   0 → 2 | `scanEndElement()`                                  | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`                       |
|     new |    +2 | 0.0% → 0.3% |   0 → 2 | `closeStartTag()`                                   | `com.sun.org.apache.xml.internal.serializer.ToStream`                                          |
|  +40.0% |    +2 | 0.7% → 1.0% |   5 → 7 | `clear()`                                           | `com.sun.org.apache.xerces.internal.util.AugmentationsImpl$SmallContainer`                     |

##### Ours

|  Change | Delta |           % | Samples | Function                                                                                                   | Location                                                                 |
| ------: | ----: | ----------: | ------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| +462.5% |   +37 | 1.1% → 6.5% |  8 → 45 | `detect(InputStream, Metadata)`                                                                            | `org.apache.tika.detect.MagicDetector`                                   |
|     new |   +11 | 0.0% → 1.6% |  0 → 11 | `ensureCapacity(int)`                                                                                      | `org.xml.sax.helpers.AttributesImpl`                                     |
| +100.0% |    +4 | 0.6% → 1.1% |   4 → 8 | `get()`                                                                                                    | `org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder` |
| +100.0% |    +3 | 0.4% → 0.9% |   3 → 6 | `endElement(String, String, String)`                                                                       | `org.apache.tika.sax.ContentHandlerDecorator`                            |
| +200.0% |    +2 | 0.1% → 0.4% |   1 → 3 | `updateStyleTags()`                                                                                        | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                     |
|     new |    +2 | 0.0% → 0.3% |   0 → 2 | `afterRead(int)`                                                                                           | `org.apache.tika.io.TikaInputStream`                                     |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `loadOverall(Element, MimeTypes, ServiceLoader)`                                                           | `org.apache.tika.config.TikaConfig$XmlLoader`                            |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser`                          |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `startElement(String, String, String, Attributes)`                                                         | `org.apache.tika.sax.XHTMLContentHandler`                                |
| +100.0% |    +1 | 0.1% → 0.3% |   1 → 2 | `eval(byte[])`                                                                                             | `org.apache.tika.mime.MagicMatch`                                        |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `eval(byte[])`                                                                                             | `org.apache.tika.mime.Magic`                                             |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `ignorableWhitespace(char[], int, int)`                                                                    | `org.apache.tika.sax.ContentHandlerDecorator`                            |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `isOleHeader(InputStream)`                                                                                 | `org.apache.tika.detect.microsoft.POIFSContainerDetector`                |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `isTiff(byte[])`                                                                                           | `org.apache.tika.detect.zip.DefaultZipContainerDetector`                 |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `getSupertype(MediaType)`                                                                                  | `org.apache.tika.mime.MediaTypeRegistry`                                 |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `union(Map, Map)`                                                                                          | `org.apache.tika.mime.MediaType`                                         |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `init(MutableInstant)`                                                                                     | `org.apache.logging.log4j.core.util.SystemClock`                         |
|     new |    +1 | 0.0% → 0.1% |   0 → 1 | `afterRead(int)`                                                                                           | `org.apache.commons.io.input.ProxyInputStream`                           |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Samples | Function                                                                                         | Location                                                                 |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| removed |   -46 | 6.6% → 0.0% |  46 → 0 | `toLowerCase(int)`                                                                               | `java.lang.Character`                                                    |
|  -37.1% |   -13 | 5.0% → 3.2% | 35 → 22 | `scanLiteral(int, XMLString, boolean)`                                                           | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
|  -90.9% |   -10 | 1.6% → 0.1% |  11 → 1 | `equals(Object)`                                                                                 | `javax.xml.namespace.QName`                                              |
|  -25.9% |    -7 | 3.9% → 2.9% | 27 → 20 | `startElement(String, String, String, Attributes)`                                               | `org.apache.tika.parser.odf.NSNormalizerContentHandler`                  |
|  -46.2% |    -6 | 1.9% → 1.0% |  13 → 7 | `characters(char[], int, int)`                                                                   | `org.apache.tika.sax.ContentHandlerDecorator`                            |
|  -85.7% |    -6 | 1.0% → 0.1% |   7 → 1 | `startElement(String, String, String, Attributes)`                                               | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                     |
|  -85.7% |    -6 | 1.0% → 0.1% |   7 → 1 | `addAttribute(String, String, String, String, String)`                                           | `org.xml.sax.helpers.AttributesImpl`                                     |
|  -71.4% |    -5 | 1.0% → 0.3% |   7 → 2 | `read(char[], int, int)`                                                                         | `com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`                  |
|   -8.9% |    -5 | 8.0% → 7.3% | 56 → 51 | `scanQName(QName, XMLScanner$NameType)`                                                          | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
|  -38.5% |    -5 | 1.9% → 1.1% |  13 → 8 | `match(int, int)`                                                                                | `java.util.regex.Matcher`                                                |
|  -35.7% |    -5 | 2.0% → 1.3% |  14 → 9 | `isInvalid(String)`                                                                              | `org.apache.tika.sax.SafeContentHandler`                                 |
| removed |    -5 | 0.7% → 0.0% |   5 → 0 | `length()`                                                                                       | `java.lang.String`                                                       |
| removed |    -4 | 0.6% → 0.0% |   4 → 0 | `getString()`                                                                                    | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
|  -42.9% |    -3 | 1.0% → 0.6% |   7 → 4 | `write(char[], int, int)`                                                                        | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`        |
|  -42.9% |    -3 | 1.0% → 0.6% |   7 → 4 | `endElement(String, String, String)`                                                             | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                     |
| removed |    -3 | 0.4% → 0.0% |   3 → 0 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                     | `org.apache.tika.parser.microsoft.WMFParser`                             |
| removed |    -3 | 0.4% → 0.0% |   3 → 0 | `put(Object, Object)`                                                                            | `java.util.HashMap`                                                      |
|  -37.5% |    -3 | 1.1% → 0.7% |   8 → 5 | `normalizeNewlines(short, XMLString, boolean, boolean, XMLScanner$NameType)`                     | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
|  -75.0% |    -3 | 0.6% → 0.1% |   4 → 1 | `signalNext(AbstractQueuedSynchronizer$Node)`                                                    | `java.util.concurrent.locks.AbstractQueuedSynchronizer`                  |
|  -28.6% |    -2 | 1.0% → 0.7% |   7 → 5 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner`                     |

##### Standard library

|  Change | Delta |           % | Samples | Function                                                                                         | Location                                                                 |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| removed |   -46 | 6.6% → 0.0% |  46 → 0 | `toLowerCase(int)`                                                                               | `java.lang.Character`                                                    |
|  -37.1% |   -13 | 5.0% → 3.2% | 35 → 22 | `scanLiteral(int, XMLString, boolean)`                                                           | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
|  -90.9% |   -10 | 1.6% → 0.1% |  11 → 1 | `equals(Object)`                                                                                 | `javax.xml.namespace.QName`                                              |
|  -71.4% |    -5 | 1.0% → 0.3% |   7 → 2 | `read(char[], int, int)`                                                                         | `com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`                  |
|   -8.9% |    -5 | 8.0% → 7.3% | 56 → 51 | `scanQName(QName, XMLScanner$NameType)`                                                          | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
|  -38.5% |    -5 | 1.9% → 1.1% |  13 → 8 | `match(int, int)`                                                                                | `java.util.regex.Matcher`                                                |
| removed |    -5 | 0.7% → 0.0% |   5 → 0 | `length()`                                                                                       | `java.lang.String`                                                       |
| removed |    -4 | 0.6% → 0.0% |   4 → 0 | `getString()`                                                                                    | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
|  -42.9% |    -3 | 1.0% → 0.6% |   7 → 4 | `write(char[], int, int)`                                                                        | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`        |
| removed |    -3 | 0.4% → 0.0% |   3 → 0 | `put(Object, Object)`                                                                            | `java.util.HashMap`                                                      |
|  -37.5% |    -3 | 1.1% → 0.7% |   8 → 5 | `normalizeNewlines(short, XMLString, boolean, boolean, XMLScanner$NameType)`                     | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
|  -75.0% |    -3 | 0.6% → 0.1% |   4 → 1 | `signalNext(AbstractQueuedSynchronizer$Node)`                                                    | `java.util.concurrent.locks.AbstractQueuedSynchronizer`                  |
|  -28.6% |    -2 | 1.0% → 0.7% |   7 → 5 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner`                     |
| removed |    -2 | 0.3% → 0.0% |   2 → 0 | `append(char[], int, int)`                                                                       | `com.sun.org.apache.xerces.internal.xni.XMLString`                       |
| removed |    -2 | 0.3% → 0.0% |   2 → 0 | `equals(Object)`                                                                                 | `com.sun.org.apache.xml.internal.serializer.CharInfo$CharKey`            |
| removed |    -2 | 0.3% → 0.0% |   2 → 0 | `match(Matcher, int, CharSequence)`                                                              | `java.util.regex.Pattern$Start`                                          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `zipCoderFor(byte[], int, ZipCoder)`                                                             | `java.util.zip.ZipFile`                                                  |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getEntryPos(String, boolean, ZipCoder)`                                                         | `java.util.zip.ZipFile$Source`                                           |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `append(String)`                                                                                 | `java.lang.StringBuilder`                                                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getAttributes(String)`                                                                          | `java.util.jar.Manifest`                                                 |

##### Ours

|  Change | Delta |           % | Samples | Function                                                     | Location                                                |
| ------: | ----: | ----------: | ------: | ------------------------------------------------------------ | ------------------------------------------------------- |
|  -25.9% |    -7 | 3.9% → 2.9% | 27 → 20 | `startElement(String, String, String, Attributes)`           | `org.apache.tika.parser.odf.NSNormalizerContentHandler` |
|  -46.2% |    -6 | 1.9% → 1.0% |  13 → 7 | `characters(char[], int, int)`                               | `org.apache.tika.sax.ContentHandlerDecorator`           |
|  -85.7% |    -6 | 1.0% → 0.1% |   7 → 1 | `startElement(String, String, String, Attributes)`           | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`    |
|  -85.7% |    -6 | 1.0% → 0.1% |   7 → 1 | `addAttribute(String, String, String, String, String)`       | `org.xml.sax.helpers.AttributesImpl`                    |
|  -35.7% |    -5 | 2.0% → 1.3% |  14 → 9 | `isInvalid(String)`                                          | `org.apache.tika.sax.SafeContentHandler`                |
|  -42.9% |    -3 | 1.0% → 0.6% |   7 → 4 | `endElement(String, String, String)`                         | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`    |
| removed |    -3 | 0.4% → 0.0% |   3 → 0 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.microsoft.WMFParser`            |
|  -11.1% |    -2 | 2.6% → 2.3% | 18 → 16 | `filter(char[], int, int, SafeContentHandler$Output)`        | `org.apache.tika.sax.SafeContentHandler`                |
|  -66.7% |    -2 | 0.4% → 0.1% |   3 → 1 | `startElement(String, String, String, Attributes)`           | `org.apache.tika.sax.ContentHandlerDecorator`           |
| removed |    -2 | 0.3% → 0.0% |   2 → 0 | `<init>(InputStream)`                                        | `org.apache.poi.hwmf.usermodel.HwmfPicture`             |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `<init>()`                                                   | `org.apache.tika.config.TikaConfig`                     |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `equals(Object)`                                             | `org.apache.tika.mime.MediaType`                        |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getParsers(ParseContext)`                                   | `org.apache.tika.parser.CompositeParser`                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `getQNameAsString(QName)`                                    | `org.apache.tika.sax.ElementMappingContentHandler`      |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `detect(ZipFile, TikaInputStream)`                           | `org.apache.tika.detect.zip.KMZDetector`                |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `eval(byte[])`                                               | `org.apache.tika.mime.MinShouldMatchClause`             |
|  -50.0% |    -1 | 0.3% → 0.1% |   2 → 1 | `lazyEndHead(boolean)`                                       | `org.apache.tika.sax.XHTMLContentHandler`               |
|  -25.0% |    -1 | 0.6% → 0.4% |   4 → 3 | `read(byte[], int, int)`                                     | `org.apache.commons.io.input.ProxyInputStream`          |
| removed |    -1 | 0.1% → 0.0% |   1 → 0 | `startElement(String, String, String, Attributes)`           | `org.apache.tika.sax.xpath.MatchingContentHandler`      |
|  -50.0% |    -1 | 0.3% → 0.1% |   2 → 1 | `needsCompleteFiltering(String, String)`                     | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`    |

#### Lines

Lines with the largest change in contribution to each function's self samples.

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`)

|   Change | Delta |             % | Samples | Location                                   |
| -------: | ----: | ------------: | ------: | ------------------------------------------ |
| +1800.0% |   +36 | 25.0% → 84.4% |  2 → 38 | `org.apache.tika.detect.MagicDetector:376` |
|   +20.0% |    +1 | 62.5% → 13.3% |   5 → 6 | `org.apache.tika.detect.MagicDetector:420` |

##### `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|  Change | Delta |             % | Samples | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------- |
| +300.0% |    +6 | 40.0% → 47.1% |   2 → 8 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:449` |
|     new |    +4 |  0.0% → 23.5% |   0 → 4 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:561` |
| +300.0% |    +3 | 20.0% → 23.5% |   1 → 4 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:418` |
| removed |    -1 |  20.0% → 0.0% |   1 → 0 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:413` |

##### `hashCode()` (`java.lang.String`)

|  Change | Delta |      % | Samples | Location                |
| ------: | ----: | -----: | ------: | ----------------------- |
| +240.0% |   +12 | 100.0% |  5 → 17 | `java.lang.String:2358` |

##### `ensureCapacity(int)` (`org.xml.sax.helpers.AttributesImpl`)

| Change | Delta |             % | Samples | Location                                 |
| -----: | ----: | ------------: | ------: | ---------------------------------------- |
|    new |   +11 | 0.0% → 100.0% |  0 → 11 | `org.xml.sax.helpers.AttributesImpl:592` |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|  Change | Delta |             % | Samples | Location                                                               |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------- |
| +300.0% |    +3 | 14.3% → 26.7% |   1 → 4 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:195` |
|  +66.7% |    +2 | 42.9% → 33.3% |   3 → 5 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:252` |
|     new |    +2 |  0.0% → 13.3% |   0 → 2 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:353` |
|     new |    +1 |   0.0% → 6.7% |   0 → 1 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl:295` |

##### `reset()` (`java.util.regex.Matcher`)

| Change | Delta |             % | Samples | Location                      |
| -----: | ----: | ------------: | ------: | ----------------------------- |
|    new |    +8 | 0.0% → 100.0% |   0 → 8 | `java.util.regex.Matcher:453` |

##### `write(String)` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`)

|  Change | Delta |              % | Samples | Location                                                              |
| ------: | ----: | -------------: | ------: | --------------------------------------------------------------------- |
| +100.0% |    +2 | 100.0% → 66.7% |   2 → 4 | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered:396` |
|     new |    +2 |   0.0% → 33.3% |   0 → 2 | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered:333` |

##### `skipSpaces()` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |             % | Samples | Location                                                        |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------- |
| +44.4% |    +4 | 90.0% → 92.9% |  9 → 13 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1503` |

##### `getURI(String)` (`com.sun.org.apache.xerces.internal.util.NamespaceSupport`)

| Change | Delta |      % | Samples | Location                                                       |
| -----: | ----: | -----: | ------: | -------------------------------------------------------------- |
| +11.4% |    +4 | 100.0% | 35 → 39 | `com.sun.org.apache.xerces.internal.util.NamespaceSupport:199` |

##### `match(Matcher, int, CharSequence)` (`java.util.regex.Pattern$BmpCharProperty`)

|  Change | Delta |             % | Samples | Location                                       |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- |
| +175.0% |    +7 | 40.0% → 78.6% |  4 → 11 | `java.util.regex.Pattern$BmpCharProperty:4134` |
|  -50.0% |    -3 | 60.0% → 21.4% |   6 → 3 | `java.util.regex.Pattern$BmpCharProperty:4133` |

##### `skipString(String)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |      % | Samples | Location                                                        |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------- |
| +26.7% |    +4 | 100.0% | 15 → 19 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1614` |

##### `get()` (`org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder`)

|  Change | Delta |      % | Samples | Location                                                                     |
| ------: | ----: | -----: | ------: | ---------------------------------------------------------------------------- |
| +100.0% |    +4 | 100.0% |   4 → 8 | `org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder:118` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`)

|  Change | Delta |             % | Samples | Location                                                                                            |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------------------------------------- |
|  +50.0% |    +3 | 54.5% → 64.3% |   6 → 9 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver:2726` |
|  -66.7% |    -2 |  27.3% → 7.1% |   3 → 1 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver:2679` |
|     new |    +2 |  0.0% → 14.3% |   0 → 2 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver:2667` |
|     new |    +2 |  0.0% → 14.3% |   0 → 2 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver:2899` |
| removed |    -1 |   9.1% → 0.0% |   1 → 0 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver:2992` |

##### `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

|  Change | Delta |             % | Samples | Location                                                   |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------- |
| +140.0% |    +7 | 35.7% → 70.6% |  5 → 12 | `com.sun.org.apache.xml.internal.serializer.ToStream:1485` |
|  -60.0% |    -3 | 35.7% → 11.8% |   5 → 2 | `com.sun.org.apache.xml.internal.serializer.ToStream:1495` |
| removed |    -1 |   7.1% → 0.0% |   1 → 0 | `com.sun.org.apache.xml.internal.serializer.ToStream:1456` |
|  -33.3% |    -1 | 21.4% → 11.8% |   3 → 2 | `com.sun.org.apache.xml.internal.serializer.ToStream:1465` |
|     new |    +1 |   0.0% → 5.9% |   0 → 1 | `com.sun.org.apache.xml.internal.serializer.ToStream:1515` |

##### `endElement(String, String, String)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|  Change | Delta |      % | Samples | Location                                          |
| ------: | ----: | -----: | ------: | ------------------------------------------------- |
| +100.0% |    +3 | 100.0% |   3 → 6 | `org.apache.tika.sax.ContentHandlerDecorator:134` |

##### `getNode(Object)` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Location                |
| ------: | ----: | ------------: | ------: | ----------------------- |
|     new |    +7 |  0.0% → 87.5% |   0 → 7 | `java.util.HashMap:578` |
| removed |    -2 |  40.0% → 0.0% |   2 → 0 | `java.util.HashMap:585` |
|  -66.7% |    -2 | 60.0% → 12.5% |   3 → 1 | `java.util.HashMap:587` |

##### `scanChar(XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|  Change | Delta |      % | Samples | Location                                                       |
| ------: | ----: | -----: | ------: | -------------------------------------------------------------- |
| +300.0% |    +3 | 100.0% |   1 → 4 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:568` |

##### `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|  Change | Delta |             % | Samples | Location                                                                     |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------- |
|  +50.0% |    +2 | 66.7% → 75.0% |   4 → 6 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl:475` |
| removed |    -1 |  16.7% → 0.0% |   1 → 0 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl:510` |
| +100.0% |    +1 | 16.7% → 25.0% |   1 → 2 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl:544` |

##### `startElement(String, String, String, Attributes)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

| Change | Delta |             % | Samples | Location                                                   |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `com.sun.org.apache.xml.internal.serializer.ToStream:1889` |

##### `startElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|  Change | Delta |             % | Samples | Location                                                           |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------ |
| +200.0% |    +2 | 20.0% → 42.9% |   1 → 3 | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser:518` |

##### `scanContent(XMLString)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |             % | Samples | Location                                                        |
| -----: | ----: | ------------: | ------: | --------------------------------------------------------------- |
| +40.0% |    +4 | 37.0% → 48.3% | 10 → 14 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1064` |
| -11.8% |    -2 | 63.0% → 51.7% | 17 → 15 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1057` |

##### `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

| Change | Delta |             % | Samples | Location                                                                      |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl:1699` |

##### `closeStartTag()` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

| Change | Delta |             % | Samples | Location                                                   |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `com.sun.org.apache.xml.internal.serializer.ToStream:2536` |

##### `clear()` (`com.sun.org.apache.xerces.internal.util.AugmentationsImpl$SmallContainer`)

| Change | Delta |      % | Samples | Location                                                                       |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------ |
| +40.0% |    +2 | 100.0% |   5 → 7 | `com.sun.org.apache.xerces.internal.util.AugmentationsImpl$SmallContainer:175` |

##### `updateStyleTags()` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|  Change | Delta |              % | Samples | Location                                                 |
| ------: | ----: | -------------: | ------: | -------------------------------------------------------- |
| +100.0% |    +1 | 100.0% → 66.7% |   1 → 2 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:314` |
|     new |    +1 |   0.0% → 33.3% |   0 → 1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:303` |

##### `afterRead(int)` (`org.apache.tika.io.TikaInputStream`)

| Change | Delta |             % | Samples | Location                                 |
| -----: | ----: | ------------: | ------: | ---------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `org.apache.tika.io.TikaInputStream:900` |

##### `loadOverall(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`)

| Change | Delta |             % | Samples | Location                                          |
| -----: | ----: | ------------: | ------: | ------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.apache.tika.config.TikaConfig$XmlLoader:692` |

##### `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

| Change | Delta |             % | Samples | Location                                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.apache.tika.parser.odf.OpenDocumentParser:214` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.XHTMLContentHandler`)

| Change | Delta |             % | Samples | Location                                      |
| -----: | ----: | ------------: | ------: | --------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.apache.tika.sax.XHTMLContentHandler:239` |

##### `eval(byte[])` (`org.apache.tika.mime.MagicMatch`)

|  Change | Delta |      % | Samples | Location                             |
| ------: | ----: | -----: | ------: | ------------------------------------ |
| +100.0% |    +1 | 100.0% |   1 → 2 | `org.apache.tika.mime.MagicMatch:60` |

##### `eval(byte[])` (`org.apache.tika.mime.Magic`)

| Change | Delta |             % | Samples | Location                        |
| -----: | ----: | ------------: | ------: | ------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.apache.tika.mime.Magic:49` |

##### `ignorableWhitespace(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`)

| Change | Delta |             % | Samples | Location                                          |
| -----: | ----: | ------------: | ------: | ------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.apache.tika.sax.ContentHandlerDecorator:152` |

##### `isOleHeader(InputStream)` (`org.apache.tika.detect.microsoft.POIFSContainerDetector`)

| Change | Delta |             % | Samples | Location                                                      |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.apache.tika.detect.microsoft.POIFSContainerDetector:679` |

##### `isTiff(byte[])` (`org.apache.tika.detect.zip.DefaultZipContainerDetector`)

| Change | Delta |             % | Samples | Location                                                     |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.apache.tika.detect.zip.DefaultZipContainerDetector:114` |

##### `getSupertype(MediaType)` (`org.apache.tika.mime.MediaTypeRegistry`)

| Change | Delta |             % | Samples | Location                                     |
| -----: | ----: | ------------: | ------: | -------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.apache.tika.mime.MediaTypeRegistry:189` |

##### `union(Map, Map)` (`org.apache.tika.mime.MediaType`)

| Change | Delta |             % | Samples | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.apache.tika.mime.MediaType:349` |

##### `init(MutableInstant)` (`org.apache.logging.log4j.core.util.SystemClock`)

| Change | Delta |             % | Samples | Location                                            |
| -----: | ----: | ------------: | ------: | --------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.apache.logging.log4j.core.util.SystemClock:39` |

##### `afterRead(int)` (`org.apache.commons.io.input.ProxyInputStream`)

| Change | Delta |             % | Samples | Location                                           |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.apache.commons.io.input.ProxyInputStream:161` |

##### `toLowerCase(int)` (`java.lang.Character`)

|  Change | Delta |             % | Samples | Location                    |
| ------: | ----: | ------------: | ------: | --------------------------- |
| removed |   -46 | 100.0% → 0.0% |  46 → 0 | `java.lang.Character:10965` |

##### `scanLiteral(int, XMLString, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|  Change | Delta |             % | Samples | Location                                                        |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------- |
|  -48.3% |   -14 | 82.9% → 68.2% | 29 → 15 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1155` |
| +133.3% |    +4 |  8.6% → 31.8% |   3 → 7 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1137` |
| removed |    -2 |   5.7% → 0.0% |   2 → 0 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1149` |
| removed |    -1 |   2.9% → 0.0% |   1 → 0 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:1163` |

##### `equals(Object)` (`javax.xml.namespace.QName`)

| Change | Delta |      % | Samples | Location                        |
| -----: | ----: | -----: | ------: | ------------------------------- |
| -90.9% |   -10 | 100.0% |  11 → 1 | `javax.xml.namespace.QName:311` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`)

| Change | Delta |      % | Samples | Location                                                   |
| -----: | ----: | -----: | ------: | ---------------------------------------------------------- |
| -25.9% |    -7 | 100.0% | 27 → 20 | `org.apache.tika.parser.odf.NSNormalizerContentHandler:62` |

##### `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|  Change | Delta |             % | Samples | Location                                          |
| ------: | ----: | ------------: | ------: | ------------------------------------------------- |
|  -58.3% |    -7 | 92.3% → 71.4% |  12 → 5 | `org.apache.tika.sax.ContentHandlerDecorator:143` |
| +100.0% |    +1 |  7.7% → 28.6% |   1 → 2 | `org.apache.tika.sax.ContentHandlerDecorator:145` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|  Change | Delta |            % | Samples | Location                                                 |
| ------: | ----: | -----------: | ------: | -------------------------------------------------------- |
| removed |    -2 | 28.6% → 0.0% |   2 → 0 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:383` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:354` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:421` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:425` |
| removed |    -1 | 14.3% → 0.0% |   1 → 0 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:428` |

##### `addAttribute(String, String, String, String, String)` (`org.xml.sax.helpers.AttributesImpl`)

|  Change | Delta |             % | Samples | Location                                 |
| ------: | ----: | ------------: | ------: | ---------------------------------------- |
| removed |    -7 | 100.0% → 0.0% |   7 → 0 | `org.xml.sax.helpers.AttributesImpl:395` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `org.xml.sax.helpers.AttributesImpl:398` |

##### `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`)

|  Change | Delta |              % | Samples | Location                                                    |
| ------: | ----: | -------------: | ------: | ----------------------------------------------------------- |
| removed |    -3 |   42.9% → 0.0% |   3 → 0 | `com.sun.org.apache.xerces.internal.impl.io.UTF8Reader:327` |
|  -50.0% |    -2 | 57.1% → 100.0% |   4 → 2 | `com.sun.org.apache.xerces.internal.impl.io.UTF8Reader:336` |

##### `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |             % | Samples | Location                                                       |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------------- |
|  -5.7% |    -2 | 62.5% → 64.7% | 35 → 33 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:843` |
| -40.0% |    -2 |   8.9% → 5.9% |   5 → 3 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:848` |
| -50.0% |    -2 |   7.1% → 3.9% |   4 → 2 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:871` |
| +25.0% |    +1 |   7.1% → 9.8% |   4 → 5 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:884` |

##### `match(int, int)` (`java.util.regex.Matcher`)

| Change | Delta |              % | Samples | Location                       |
| -----: | ----: | -------------: | ------: | ------------------------------ |
| -46.2% |    -6 | 100.0% → 87.5% |  13 → 7 | `java.util.regex.Matcher:1794` |
|    new |    +1 |   0.0% → 12.5% |   0 → 1 | `java.util.regex.Matcher:1782` |

##### `isInvalid(String)` (`org.apache.tika.sax.SafeContentHandler`)

| Change | Delta |      % | Samples | Location                                     |
| -----: | ----: | -----: | ------: | -------------------------------------------- |
| -35.7% |    -5 | 100.0% |  14 → 9 | `org.apache.tika.sax.SafeContentHandler:121` |

##### `length()` (`java.lang.String`)

|  Change | Delta |             % | Samples | Location                |
| ------: | ----: | ------------: | ------: | ----------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `java.lang.String:1508` |

##### `getString()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|  Change | Delta |             % | Samples | Location                                                                      |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------------------- |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl:3220` |

##### `write(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`)

|  Change | Delta |             % | Samples | Location                                                              |
| ------: | ----: | ------------: | ------: | --------------------------------------------------------------------- |
|  -83.3% |    -5 | 85.7% → 25.0% |   6 → 1 | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered:268` |
| +200.0% |    +2 | 14.3% → 75.0% |   1 → 3 | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered:271` |

##### `endElement(String, String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|  Change | Delta |             % | Samples | Location                                                 |
| ------: | ----: | ------------: | ------: | -------------------------------------------------------- |
|  -75.0% |    -3 | 57.1% → 25.0% |   4 → 1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:501` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:478` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:486` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:458` |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:468` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.microsoft.WMFParser`)

|  Change | Delta |            % | Samples | Location                                        |
| ------: | ----: | -----------: | ------: | ----------------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `org.apache.tika.parser.microsoft.WMFParser:74` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `org.apache.tika.parser.microsoft.WMFParser:84` |

##### `put(Object, Object)` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Location                |
| ------: | ----: | ------------: | ------: | ----------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `java.util.HashMap:618` |

##### `normalizeNewlines(short, XMLString, boolean, boolean, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |      % | Samples | Location                                                        |
| -----: | ----: | -----: | ------: | --------------------------------------------------------------- |
| -37.5% |    -3 | 100.0% |   8 → 5 | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner:2191` |

##### `signalNext(AbstractQueuedSynchronizer$Node)` (`java.util.concurrent.locks.AbstractQueuedSynchronizer`)

| Change | Delta |      % | Samples | Location                                                    |
| -----: | ----: | -----: | ------: | ----------------------------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `java.util.concurrent.locks.AbstractQueuedSynchronizer:644` |

##### `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`)

| Change | Delta |             % | Samples | Location                                                 |
| -----: | ----: | ------------: | ------: | -------------------------------------------------------- |
| -50.0% |    -2 | 57.1% → 40.0% |   4 → 2 | `com.sun.org.apache.xerces.internal.impl.XMLScanner:874` |

##### `append(char[], int, int)` (`com.sun.org.apache.xerces.internal.xni.XMLString`)

|  Change | Delta |             % | Samples | Location                                               |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `com.sun.org.apache.xerces.internal.xni.XMLString:253` |

##### `equals(Object)` (`com.sun.org.apache.xml.internal.serializer.CharInfo$CharKey`)

|  Change | Delta |             % | Samples | Location                                                          |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `com.sun.org.apache.xml.internal.serializer.CharInfo$CharKey:742` |

##### `match(Matcher, int, CharSequence)` (`java.util.regex.Pattern$Start`)

|  Change | Delta |             % | Samples | Location                             |
| ------: | ----: | ------------: | ------: | ------------------------------------ |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `java.util.regex.Pattern$Start:3787` |

##### `zipCoderFor(byte[], int, ZipCoder)` (`java.util.zip.ZipFile`)

|  Change | Delta |             % | Samples | Location                    |
| ------: | ----: | ------------: | ------: | --------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.util.zip.ZipFile:433` |

##### `getEntryPos(String, boolean, ZipCoder)` (`java.util.zip.ZipFile$Source`)

|  Change | Delta |             % | Samples | Location                            |
| ------: | ----: | ------------: | ------: | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.util.zip.ZipFile$Source:1880` |

##### `append(String)` (`java.lang.StringBuilder`)

|  Change | Delta |             % | Samples | Location                      |
| ------: | ----: | ------------: | ------: | ----------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.lang.StringBuilder:179` |

##### `getAttributes(String)` (`java.util.jar.Manifest`)

|  Change | Delta |             % | Samples | Location                     |
| ------: | ----: | ------------: | ------: | ---------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `java.util.jar.Manifest:160` |

##### `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`)

| Change | Delta |              % | Samples | Location                                    |
| -----: | ----: | -------------: | ------: | ------------------------------------------- |
| -16.7% |    -3 | 100.0% → 93.8% | 18 → 15 | `org.apache.tika.sax.SafeContentHandler:98` |
|    new |    +1 |    0.0% → 6.3% |   0 → 1 | `org.apache.tika.sax.SafeContentHandler:82` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|  Change | Delta |              % | Samples | Location                                          |
| ------: | ----: | -------------: | ------: | ------------------------------------------------- |
|  -50.0% |    -1 | 66.7% → 100.0% |   2 → 1 | `org.apache.tika.sax.ContentHandlerDecorator:125` |
| removed |    -1 |   33.3% → 0.0% |   1 → 0 | `org.apache.tika.sax.ContentHandlerDecorator:127` |

##### `<init>(InputStream)` (`org.apache.poi.hwmf.usermodel.HwmfPicture`)

|  Change | Delta |            % | Samples | Location                                        |
| ------: | ----: | -----------: | ------: | ----------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `org.apache.poi.hwmf.usermodel.HwmfPicture:100` |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `org.apache.poi.hwmf.usermodel.HwmfPicture:125` |

##### `<init>()` (`org.apache.tika.config.TikaConfig`)

|  Change | Delta |             % | Samples | Location                                |
| ------: | ----: | ------------: | ------: | --------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.apache.tika.config.TikaConfig:260` |

##### `equals(Object)` (`org.apache.tika.mime.MediaType`)

|  Change | Delta |             % | Samples | Location                             |
| ------: | ----: | ------------: | ------: | ------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.apache.tika.mime.MediaType:418` |

##### `getParsers(ParseContext)` (`org.apache.tika.parser.CompositeParser`)

|  Change | Delta |             % | Samples | Location                                     |
| ------: | ----: | ------------: | ------: | -------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.apache.tika.parser.CompositeParser:103` |

##### `getQNameAsString(QName)` (`org.apache.tika.sax.ElementMappingContentHandler`)

|  Change | Delta |             % | Samples | Location                                              |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.apache.tika.sax.ElementMappingContentHandler:49` |

##### `detect(ZipFile, TikaInputStream)` (`org.apache.tika.detect.zip.KMZDetector`)

|  Change | Delta |             % | Samples | Location                                    |
| ------: | ----: | ------------: | ------: | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.apache.tika.detect.zip.KMZDetector:49` |

##### `eval(byte[])` (`org.apache.tika.mime.MinShouldMatchClause`)

|  Change | Delta |             % | Samples | Location                                       |
| ------: | ----: | ------------: | ------: | ---------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.apache.tika.mime.MinShouldMatchClause:54` |

##### `lazyEndHead(boolean)` (`org.apache.tika.sax.XHTMLContentHandler`)

| Change | Delta |      % | Samples | Location                                      |
| -----: | ----: | -----: | ------: | --------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `org.apache.tika.sax.XHTMLContentHandler:159` |

##### `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`)

|  Change | Delta |            % | Samples | Location                                           |
| ------: | ----: | -----------: | ------: | -------------------------------------------------- |
| removed |    -1 | 25.0% → 0.0% |   1 → 0 | `org.apache.commons.io.input.ProxyInputStream:341` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.xpath.MatchingContentHandler`)

|  Change | Delta |             % | Samples | Location                                              |
| ------: | ----: | ------------: | ------: | ----------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `org.apache.tika.sax.xpath.MatchingContentHandler:46` |

##### `needsCompleteFiltering(String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

| Change | Delta |      % | Samples | Location                                                 |
| -----: | ----: | -----: | ------: | -------------------------------------------------------- |
| -50.0% |    -1 | 100.0% |   2 → 1 | `org.apache.tika.parser.odf.OpenDocumentBodyHandler:187` |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`)

|  Change | Delta |      % | Samples | Caller         | Location                          |
| ------: | ----: | -----: | ------: | -------------- | --------------------------------- |
| +462.5% |   +37 | 100.0% |  8 → 45 | `eval(byte[])` | `org.apache.tika.mime.MagicMatch` |

##### `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|  Change | Delta |              % | Samples | Caller                         | Location                                                           |
| ------: | ----: | -------------: | ------: | ------------------------------ | ------------------------------------------------------------------ |
| +220.0% |   +11 | 100.0% → 94.1% |  5 → 16 | `scanStartElement()`           | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
|     new |    +1 |    0.0% → 5.9% |   0 → 1 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator`                      |

##### `hashCode()` (`java.lang.String`)

|  Change | Delta |             % | Samples | Caller         | Location                         |
| ------: | ----: | ------------: | ------: | -------------- | -------------------------------- |
|     new |    +8 |  0.0% → 47.1% |   0 → 8 | `hashCode()`   | `javax.xml.namespace.QName`      |
| +300.0% |    +3 | 20.0% → 23.5% |   1 → 4 | `hashCode()`   | `org.apache.tika.mime.MediaType` |
|  +25.0% |    +1 | 80.0% → 29.4% |   4 → 5 | `hash(Object)` | `java.util.HashMap`              |

##### `ensureCapacity(int)` (`org.xml.sax.helpers.AttributesImpl`)

| Change | Delta |             % | Samples | Caller                                                 | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------ | ------------------------------------ |
|    new |   +11 | 0.0% → 100.0% |  0 → 11 | `addAttribute(String, String, String, String, String)` | `org.xml.sax.helpers.AttributesImpl` |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|  Change | Delta |      % | Samples | Caller   | Location                                                                                       |
| ------: | ----: | -----: | ------: | -------- | ---------------------------------------------------------------------------------------------- |
| +114.3% |    +8 | 100.0% |  7 → 15 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |

##### `reset()` (`java.util.regex.Matcher`)

| Change | Delta |             % | Samples | Caller             | Location                  |
| -----: | ----: | ------------: | ------: | ------------------ | ------------------------- |
|    new |    +8 | 0.0% → 100.0% |   0 → 8 | `region(int, int)` | `java.util.regex.Matcher` |

##### `write(String)` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`)

|  Change | Delta |            % | Samples | Caller                                                                 | Location                                                              |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------- | --------------------------------------------------------------------- |
|     new |    +2 | 0.0% → 33.3% |   0 → 2 | `accumDefaultEntity(Writer, char, int, char[], int, boolean, boolean)` | `com.sun.org.apache.xml.internal.serializer.ToStream`                 |
|     new |    +2 | 0.0% → 33.3% |   0 → 2 | `processAttributes(Writer, int)`                                       | `com.sun.org.apache.xml.internal.serializer.ToStream`                 |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `startElement(String, String, String, Attributes)`                     | `com.sun.org.apache.xml.internal.serializer.ToStream`                 |
|     new |    +1 | 0.0% → 16.7% |   0 → 1 | `endElement(String, String, String)`                                   | `com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl` |

##### `skipSpaces()` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|  Change | Delta |             % | Samples | Caller                             | Location                                                                 |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ------------------------------------------------------------------------ |
|  +50.0% |    +3 | 60.0% → 64.3% |   6 → 9 | `seekCloseOfStartTag()`            | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
| +100.0% |    +1 | 10.0% → 14.3% |   1 → 2 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |

##### `getURI(String)` (`com.sun.org.apache.xerces.internal.util.NamespaceSupport`)

| Change | Delta |             % | Samples | Caller               | Location                                                           |
| -----: | ----: | ------------: | ------: | -------------------- | ------------------------------------------------------------------ |
| +16.7% |    +4 | 68.6% → 71.8% | 24 → 28 | `scanStartElement()` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `match(Matcher, int, CharSequence)` (`java.util.regex.Pattern$BmpCharProperty`)

| Change | Delta |            % | Samples | Caller         | Location                         |
| -----: | ----: | -----------: | ------: | -------------- | -------------------------------- |
|    new |    +4 | 0.0% → 28.6% |   0 → 4 | `eval(byte[])` | `org.apache.tika.mime.AndClause` |

##### `skipString(String)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |      % | Samples | Caller             | Location                                                                 |
| -----: | ----: | -----: | ------: | ------------------ | ------------------------------------------------------------------------ |
| +26.7% |    +4 | 100.0% | 15 → 19 | `scanEndElement()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `get()` (`org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder`)

|  Change | Delta |      % | Samples | Caller         | Location                          |
| ------: | ----: | -----: | ------: | -------------- | --------------------------------- |
| +100.0% |    +4 | 100.0% |   4 → 8 | `eval(byte[])` | `org.apache.tika.mime.MagicMatch` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`)

| Change | Delta |      % | Samples | Caller   | Location                                                         |
| -----: | ----: | -----: | ------: | -------- | ---------------------------------------------------------------- |
| +27.3% |    +3 | 100.0% | 11 → 14 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl` |

##### `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

| Change | Delta |      % | Samples | Caller                         | Location                                              |
| -----: | ----: | -----: | ------: | ------------------------------ | ----------------------------------------------------- |
| +21.4% |    +3 | 100.0% | 14 → 17 | `characters(char[], int, int)` | `com.sun.org.apache.xml.internal.serializer.ToStream` |

##### `endElement(String, String, String)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|  Change | Delta |             % | Samples | Caller                               | Location                                                       |
| ------: | ----: | ------------: | ------: | ------------------------------------ | -------------------------------------------------------------- |
| +400.0% |    +4 | 33.3% → 83.3% |   1 → 5 | `endElement(QName, Augmentations)`   | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `endParagraph()`                     | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`           |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `endElement(String, String, String)` | `org.apache.tika.parser.odf.NSNormalizerContentHandler`        |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `endElement(String, String, String)` | `org.apache.tika.sax.ContentHandlerDecorator`                  |

##### `getNode(Object)` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller        | Location            |
| ------: | ----: | ------------: | ------: | ------------- | ------------------- |
| +100.0% |    +3 | 60.0% → 75.0% |   3 → 6 | `get(Object)` | `java.util.HashMap` |

##### `scanChar(XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|  Change | Delta |             % | Samples | Caller                  | Location                                                                                       |
| ------: | ----: | ------------: | ------: | ----------------------- | ---------------------------------------------------------------------------------------------- |
|     new |    +3 |  0.0% → 75.0% |   0 → 3 | `next()`                | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `seekCloseOfStartTag()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`                       |
|     new |    +1 |  0.0% → 25.0% |   0 → 1 | `next()`                | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`                               |

##### `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

| Change | Delta |      % | Samples | Caller           | Location                                                        |
| -----: | ----: | -----: | ------: | ---------------- | --------------------------------------------------------------- |
| +33.3% |    +2 | 100.0% |   6 → 8 | `parse(boolean)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `startElement(String, String, String, Attributes)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

| Change | Delta |             % | Samples | Caller                                             | Location                                                              |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | --------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `startElement(String, String, String, Attributes)` | `com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl` |

##### `startElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

|  Change | Delta |             % | Samples | Caller                                              | Location                                                               |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | ---------------------------------------------------------------------- |
| +100.0% |    +3 | 60.0% → 85.7% |   3 → 6 | `scanStartElement()`                                | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`     |
|  -50.0% |    -1 | 40.0% → 14.3% |   2 → 1 | `emptyElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractXMLDocumentParser` |

##### `scanContent(XMLString)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |      % | Samples | Caller   | Location                                                                                       |
| -----: | ----: | -----: | ------: | -------- | ---------------------------------------------------------------------------------------------- |
|  +7.4% |    +2 | 100.0% | 27 → 29 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |

##### `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

| Change | Delta |             % | Samples | Caller   | Location                                                                                       |
| -----: | ----: | ------------: | ------: | -------- | ---------------------------------------------------------------------------------------------- |
|    new |    +2 | 0.0% → 100.0% |   0 → 2 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |

##### `closeStartTag()` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

| Change | Delta |            % | Samples | Caller                                             | Location                                              |
| -----: | ----: | -----------: | ------: | -------------------------------------------------- | ----------------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `characters(char[], int, int)`                     | `com.sun.org.apache.xml.internal.serializer.ToStream` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `startElement(String, String, String, Attributes)` | `com.sun.org.apache.xml.internal.serializer.ToStream` |

##### `clear()` (`com.sun.org.apache.xerces.internal.util.AugmentationsImpl$SmallContainer`)

| Change | Delta |      % | Samples | Caller             | Location                                                    |
| -----: | ----: | -----: | ------: | ------------------ | ----------------------------------------------------------- |
| +40.0% |    +2 | 100.0% |   5 → 7 | `removeAllItems()` | `com.sun.org.apache.xerces.internal.util.AugmentationsImpl` |

##### `updateStyleTags()` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|  Change | Delta |      % | Samples | Caller                         | Location                                             |
| ------: | ----: | -----: | ------: | ------------------------------ | ---------------------------------------------------- |
| +200.0% |    +2 | 100.0% |   1 → 3 | `characters(char[], int, int)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler` |

##### `afterRead(int)` (`org.apache.tika.io.TikaInputStream`)

| Change | Delta |            % | Samples | Caller                   | Location                                       |
| -----: | ----: | -----------: | ------: | ------------------------ | ---------------------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `read(byte[], int, int)` | `org.apache.commons.io.input.ProxyInputStream` |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `read(byte[], int, int)` | `java.io.BufferedInputStream`                  |

##### `loadOverall(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`)

| Change | Delta |             % | Samples | Caller                           | Location                            |
| -----: | ----: | ------------: | ------: | -------------------------------- | ----------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(Element, ServiceLoader)` | `org.apache.tika.config.TikaConfig` |

##### `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

| Change | Delta |             % | Samples | Caller                                                       | Location                                        |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------ | ----------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.XHTMLContentHandler`)

| Change | Delta |             % | Samples | Caller                                             | Location                                      |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | --------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `eval(byte[])` (`org.apache.tika.mime.MagicMatch`)

| Change | Delta |            % | Samples | Caller         | Location                         |
| -----: | ----: | -----------: | ------: | -------------- | -------------------------------- |
|    new |    +1 | 0.0% → 50.0% |   0 → 1 | `eval(byte[])` | `org.apache.tika.mime.AndClause` |

##### `eval(byte[])` (`org.apache.tika.mime.Magic`)

| Change | Delta |             % | Samples | Caller                | Location                         |
| -----: | ----: | ------------: | ------: | --------------------- | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `getMimeType(byte[])` | `org.apache.tika.mime.MimeTypes` |

##### `ignorableWhitespace(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`)

| Change | Delta |             % | Samples | Caller                                  | Location                                   |
| -----: | ----: | ------------: | ------: | --------------------------------------- | ------------------------------------------ |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `ignorableWhitespace(char[], int, int)` | `org.apache.tika.sax.SecureContentHandler` |

##### `isOleHeader(InputStream)` (`org.apache.tika.detect.microsoft.POIFSContainerDetector`)

| Change | Delta |             % | Samples | Caller                                        | Location                                                  |
| -----: | ----: | ------------: | ------: | --------------------------------------------- | --------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `handleTikaStream(TikaInputStream, Metadata)` | `org.apache.tika.detect.microsoft.POIFSContainerDetector` |

##### `isTiff(byte[])` (`org.apache.tika.detect.zip.DefaultZipContainerDetector`)

| Change | Delta |             % | Samples | Caller                             | Location                                                 |
| -----: | ----: | ------------: | ------: | ---------------------------------- | -------------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `detectArchiveFormat(byte[], int)` | `org.apache.tika.detect.zip.DefaultZipContainerDetector` |

##### `getSupertype(MediaType)` (`org.apache.tika.mime.MediaTypeRegistry`)

| Change | Delta |             % | Samples | Caller                                     | Location                                 |
| -----: | ----: | ------------: | ------: | ------------------------------------------ | ---------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `isSpecializationOf(MediaType, MediaType)` | `org.apache.tika.mime.MediaTypeRegistry` |

##### `union(Map, Map)` (`org.apache.tika.mime.MediaType`)

| Change | Delta |             % | Samples | Caller                   | Location                         |
| -----: | ----: | ------------: | ------: | ------------------------ | -------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `<init>(MediaType, Map)` | `org.apache.tika.mime.MediaType` |

##### `init(MutableInstant)` (`org.apache.logging.log4j.core.util.SystemClock`)

| Change | Delta |             % | Samples | Caller            | Location                                            |
| -----: | ----: | ------------: | ------: | ----------------- | --------------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `initFrom(Clock)` | `org.apache.logging.log4j.core.time.MutableInstant` |

##### `afterRead(int)` (`org.apache.commons.io.input.ProxyInputStream`)

| Change | Delta |             % | Samples | Caller                   | Location                                       |
| -----: | ----: | ------------: | ------: | ------------------------ | ---------------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |   0 → 1 | `read(byte[], int, int)` | `org.apache.commons.io.input.ProxyInputStream` |

##### `toLowerCase(int)` (`java.lang.Character`)

|  Change | Delta |             % | Samples | Caller                          | Location                               |
| ------: | ----: | ------------: | ------: | ------------------------------- | -------------------------------------- |
| removed |   -46 | 100.0% → 0.0% |  46 → 0 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.MagicDetector` |

##### `scanLiteral(int, XMLString, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |      % | Samples | Caller                                                                                           | Location                                             |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| -37.1% |   -13 | 100.0% | 35 → 22 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner` |

##### `equals(Object)` (`javax.xml.namespace.QName`)

| Change | Delta |      % | Samples | Caller            | Location            |
| -----: | ----: | -----: | ------: | ----------------- | ------------------- |
| -90.9% |   -10 | 100.0% |  11 → 1 | `getNode(Object)` | `java.util.HashMap` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`)

| Change | Delta |      % | Samples | Caller                                             | Location                                      |
| -----: | ----: | -----: | ------: | -------------------------------------------------- | --------------------------------------------- |
| -25.9% |    -7 | 100.0% | 27 → 20 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|  Change | Delta |             % | Samples | Caller                                             | Location                                                       |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | -------------------------------------------------------------- |
| removed |    -4 |  30.8% → 0.0% |   4 → 0 | `characters(char[], int, int)`                     | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`           |
|  -50.0% |    -3 | 46.2% → 42.9% |   6 → 3 | `characters(char[], int, int)`                     | `org.apache.tika.sax.ContentHandlerDecorator`                  |
| removed |    -1 |   7.7% → 0.0% |   1 → 0 | `characters(char[], int, int)`                     | `org.apache.tika.sax.SecureContentHandler`                     |
| +100.0% |    +1 |  7.7% → 28.6% |   1 → 2 | `characters(XMLString, Augmentations)`             | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
|     new |    +1 |  0.0% → 14.3% |   0 → 1 | `startElement(String, String, String, Attributes)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`           |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

| Change | Delta |      % | Samples | Caller                                             | Location                                      |
| -----: | ----: | -----: | ------: | -------------------------------------------------- | --------------------------------------------- |
| -85.7% |    -6 | 100.0% |   7 → 1 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `addAttribute(String, String, String, String, String)` (`org.xml.sax.helpers.AttributesImpl`)

|  Change | Delta |              % | Samples | Caller                                             | Location                                                    |
| ------: | ----: | -------------: | ------: | -------------------------------------------------- | ----------------------------------------------------------- |
|  -83.3% |    -5 | 85.7% → 100.0% |   6 → 1 | `startElement(String, String, String, Attributes)` | `org.apache.tika.parser.odf.NSNormalizerContentHandler`     |
| removed |    -1 |   14.3% → 0.0% |   1 → 0 | `addAttributes(Attributes)`                        | `com.sun.org.apache.xml.internal.serializer.SerializerBase` |

##### `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`)

| Change | Delta |      % | Samples | Caller                        | Location                                                   |
| -----: | ----: | -----: | ------: | ----------------------------- | ---------------------------------------------------------- |
| -71.4% |    -5 | 100.0% |   7 → 2 | `load(int, boolean, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |             % | Samples | Caller                             | Location                                                           |
| -----: | ----: | ------------: | ------: | ---------------------------------- | ------------------------------------------------------------------ |
| -15.4% |    -4 | 46.4% → 43.1% | 26 → 22 | `scanStartElement()`               | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
|  -3.3% |    -1 | 53.6% → 56.9% | 30 → 29 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `match(int, int)` (`java.util.regex.Matcher`)

| Change | Delta |              % | Samples | Caller        | Location                  |
| -----: | ----: | -------------: | ------: | ------------- | ------------------------- |
| -53.8% |    -7 | 100.0% → 75.0% |  13 → 6 | `lookingAt()` | `java.util.regex.Matcher` |
|    new |    +2 |   0.0% → 25.0% |   0 → 2 | `matches()`   | `java.util.regex.Matcher` |

##### `isInvalid(String)` (`org.apache.tika.sax.SafeContentHandler`)

| Change | Delta |      % | Samples | Caller                                             | Location                                 |
| -----: | ----: | -----: | ------: | -------------------------------------------------- | ---------------------------------------- |
| -35.7% |    -5 | 100.0% |  14 → 9 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.SafeContentHandler` |

##### `length()` (`java.lang.String`)

|  Change | Delta |             % | Samples | Caller            | Location                  |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `getTextLength()` | `java.util.regex.Matcher` |

##### `getString()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|  Change | Delta |             % | Samples | Caller                             | Location                                                           |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ------------------------------------------------------------------ |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `write(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`)

|  Change | Delta |             % | Samples | Caller                                               | Location                                                              |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | --------------------------------------------------------------------- |
|  -66.7% |    -4 | 85.7% → 50.0% |   6 → 2 | `outputCharacters(char[], int, int)`                 | `com.sun.org.apache.xml.internal.serializer.ToStream`                 |
|     new |    +2 |  0.0% → 50.0% |   0 → 2 | `characters(char[], int, int)`                       | `com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl` |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `processDirty(char[], int, int, char, int, boolean)` | `com.sun.org.apache.xml.internal.serializer.ToStream`                 |

##### `endElement(String, String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

| Change | Delta |      % | Samples | Caller                               | Location                                      |
| -----: | ----: | -----: | ------: | ------------------------------------ | --------------------------------------------- |
| -42.9% |    -3 | 100.0% |   7 → 4 | `endElement(String, String, String)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.microsoft.WMFParser`)

|  Change | Delta |             % | Samples | Caller                                                       | Location                                 |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------ | ---------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser` |

##### `put(Object, Object)` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller                     | Location                                 |
| ------: | ----: | ------------: | ------: | -------------------------- | ---------------------------------------- |
| removed |    -3 | 100.0% → 0.0% |   3 → 0 | `getParsers(ParseContext)` | `org.apache.tika.parser.CompositeParser` |

##### `normalizeNewlines(short, XMLString, boolean, boolean, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|  Change | Delta |            % | Samples | Caller                                                                                           | Location                                             |
| ------: | ----: | -----------: | ------: | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| removed |    -3 | 37.5% → 0.0% |   3 → 0 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner` |

##### `signalNext(AbstractQueuedSynchronizer$Node)` (`java.util.concurrent.locks.AbstractQueuedSynchronizer`)

| Change | Delta |      % | Samples | Caller         | Location                                                |
| -----: | ----: | -----: | ------: | -------------- | ------------------------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `release(int)` | `java.util.concurrent.locks.AbstractQueuedSynchronizer` |

##### `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`)

| Change | Delta |      % | Samples | Caller                             | Location                                                           |
| -----: | ----: | -----: | ------: | ---------------------------------- | ------------------------------------------------------------------ |
| -28.6% |    -2 | 100.0% |   7 → 5 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `append(char[], int, int)` (`com.sun.org.apache.xerces.internal.xni.XMLString`)

|  Change | Delta |             % | Samples | Caller              | Location                                           |
| ------: | ----: | ------------: | ------: | ------------------- | -------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `append(XMLString)` | `com.sun.org.apache.xerces.internal.xni.XMLString` |

##### `equals(Object)` (`com.sun.org.apache.xml.internal.serializer.CharInfo$CharKey`)

|  Change | Delta |             % | Samples | Caller            | Location            |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `getNode(Object)` | `java.util.HashMap` |

##### `match(Matcher, int, CharSequence)` (`java.util.regex.Pattern$Start`)

|  Change | Delta |             % | Samples | Caller        | Location                  |
| ------: | ----: | ------------: | ------: | ------------- | ------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `search(int)` | `java.util.regex.Matcher` |

##### `zipCoderFor(byte[], int, ZipCoder)` (`java.util.zip.ZipFile`)

|  Change | Delta |             % | Samples | Caller                                   | Location                       |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getEntryPos(String, boolean, ZipCoder)` | `java.util.zip.ZipFile$Source` |

##### `getEntryPos(String, boolean, ZipCoder)` (`java.util.zip.ZipFile$Source`)

|  Change | Delta |             % | Samples | Caller             | Location                |
| ------: | ----: | ------------: | ------: | ------------------ | ----------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getEntry(String)` | `java.util.zip.ZipFile` |

##### `append(String)` (`java.lang.StringBuilder`)

|  Change | Delta |             % | Samples | Caller                                      | Location                                   |
| ------: | ----: | ------------: | ------: | ------------------------------------------- | ------------------------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `loadNode(Metadata, Node, String, boolean)` | `org.apache.tika.parser.image.ImageParser` |

##### `getAttributes(String)` (`java.util.jar.Manifest`)

|  Change | Delta |             % | Samples | Caller                         | Location                 |
| ------: | ----: | ------------: | ------: | ------------------------------ | ------------------------ |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getTrustedAttributes(String)` | `java.util.jar.Manifest` |

##### `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`)

| Change | Delta |      % | Samples | Caller                         | Location                                 |
| -----: | ----: | -----: | ------: | ------------------------------ | ---------------------------------------- |
| -11.1% |    -2 | 100.0% | 18 → 16 | `characters(char[], int, int)` | `org.apache.tika.sax.SafeContentHandler` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|  Change | Delta |             % | Samples | Caller                                              | Location                                                       |
| ------: | ----: | ------------: | ------: | --------------------------------------------------- | -------------------------------------------------------------- |
| removed |    -2 |  66.7% → 0.0% |   2 → 0 | `startElement(String, String, String, Attributes)`  | `org.apache.tika.parser.odf.NSNormalizerContentHandler`        |
| removed |    -1 |  33.3% → 0.0% |   1 → 0 | `startElement(String, String, String, Attributes)`  | `org.apache.tika.sax.ContentHandlerDecorator`                  |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `startElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |

##### `<init>(InputStream)` (`org.apache.poi.hwmf.usermodel.HwmfPicture`)

|  Change | Delta |             % | Samples | Caller                                                       | Location                                     |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------ | -------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.microsoft.WMFParser` |

##### `<init>()` (`org.apache.tika.config.TikaConfig`)

|  Change | Delta |             % | Samples | Caller               | Location                            |
| ------: | ----: | ------------: | ------: | -------------------- | ----------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getDefaultConfig()` | `org.apache.tika.config.TikaConfig` |

##### `equals(Object)` (`org.apache.tika.mime.MediaType`)

|  Change | Delta |             % | Samples | Caller        | Location                                 |
| ------: | ----: | ------------: | ------: | ------------- | ---------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `get(Object)` | `java.util.concurrent.ConcurrentHashMap` |

##### `getParsers(ParseContext)` (`org.apache.tika.parser.CompositeParser`)

|  Change | Delta |             % | Samples | Caller                     | Location                               |
| ------: | ----: | ------------: | ------: | -------------------------- | -------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `getParsers(ParseContext)` | `org.apache.tika.parser.DefaultParser` |

##### `getQNameAsString(QName)` (`org.apache.tika.sax.ElementMappingContentHandler`)

|  Change | Delta |             % | Samples | Caller                      | Location                                                         |
| ------: | ----: | ------------: | ------: | --------------------------- | ---------------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `mapAttributes(Attributes)` | `org.apache.tika.sax.ElementMappingContentHandler$TargetElement` |

##### `detect(ZipFile, TikaInputStream)` (`org.apache.tika.detect.zip.KMZDetector`)

|  Change | Delta |             % | Samples | Caller                                             | Location                                                 |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | -------------------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `detectZipFormatOnFile(TikaInputStream, Metadata)` | `org.apache.tika.detect.zip.DefaultZipContainerDetector` |

##### `eval(byte[])` (`org.apache.tika.mime.MinShouldMatchClause`)

|  Change | Delta |             % | Samples | Caller         | Location                     |
| ------: | ----: | ------------: | ------: | -------------- | ---------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `eval(byte[])` | `org.apache.tika.mime.Magic` |

##### `lazyEndHead(boolean)` (`org.apache.tika.sax.XHTMLContentHandler`)

|  Change | Delta |            % | Samples | Caller                         | Location                                      |
| ------: | ----: | -----------: | ------: | ------------------------------ | --------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |   1 → 0 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`)

| Change | Delta |             % | Samples | Caller                   | Location                    |
| -----: | ----: | ------------: | ------: | ------------------------ | --------------------------- |
| -50.0% |    -1 | 50.0% → 33.3% |   2 → 1 | `read(byte[], int, int)` | `java.io.FilterInputStream` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.xpath.MatchingContentHandler`)

|  Change | Delta |             % | Samples | Caller                                  | Location                                      |
| ------: | ----: | ------------: | ------: | --------------------------------------- | --------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |   1 → 0 | `ignorableWhitespace(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `needsCompleteFiltering(String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|  Change | Delta |             % | Samples | Caller                                             | Location                                             |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ---------------------------------------------------- |
| removed |    -2 | 100.0% → 0.0% |   2 → 0 | `endElement(String, String, String)`               | `org.apache.tika.parser.odf.OpenDocumentBodyHandler` |
|     new |    +1 | 0.0% → 100.0% |   0 → 1 | `startElement(String, String, String, Attributes)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler` |

### Total samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |   Samples | Function                                                             | Location                                                                                       |
| ------: | ----: | ------------: | --------: | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
|     new |   +34 |   0.0% → 4.9% |    0 → 34 | `lambda$charactersOutput$0(char[], int, int)`                        | `org.apache.tika.sax.SafeContentHandler`                                                       |
| +580.0% |   +29 |   0.7% → 4.9% |    5 → 34 | `access$001(SafeContentHandler, char[], int, int)`                   | `org.apache.tika.sax.SafeContentHandler`                                                       |
|   +4.2% |   +21 | 72.2% → 75.2% | 503 → 524 | `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentContentParser`                                         |
|   +3.3% |   +17 | 73.6% → 76.0% | 513 → 530 | `scanDocument(boolean)`                                              | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`                       |
|   +3.3% |   +17 | 73.5% → 75.9% | 512 → 529 | `parseSAX(InputStream, ContentHandler, ParseContext)`                | `org.apache.tika.utils.XMLReaderUtils`                                                         |
|   +3.1% |   +16 | 73.7% → 76.0% | 514 → 530 | `parse(boolean)`                                                     | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`                                |
|   +3.1% |   +16 | 73.7% → 76.0% | 514 → 530 | `parse(XMLInputSource)`                                              | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`                                |
|   +3.1% |   +16 | 73.7% → 76.0% | 514 → 530 | `parse(XMLInputSource)`                                              | `com.sun.org.apache.xerces.internal.parsers.XMLParser`                                         |
|   +2.9% |   +15 | 73.7% → 75.9% | 514 → 529 | `parse(InputSource)`                                                 | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`                                 |
|   +2.9% |   +15 | 73.7% → 75.9% | 514 → 529 | `parse(InputSource)`                                                 | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`                          |
|   +2.9% |   +15 | 73.7% → 75.9% | 514 → 529 | `parse(InputSource, DefaultHandler)`                                 | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`                                        |
|   +2.9% |   +15 | 73.7% → 75.9% | 514 → 529 | `parse(InputStream, DefaultHandler)`                                 | `javax.xml.parsers.SAXParser`                                                                  |
|   +3.3% |   +15 | 65.4% → 67.6% | 456 → 471 | `next()`                                                             | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
|   +2.8% |   +13 | 65.7% → 67.6% | 458 → 471 | `next()`                                                             | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`                               |
| +240.0% |   +12 |   0.7% → 2.4% |    5 → 17 | `hashCode()`                                                         | `java.lang.String`                                                                             |
|   +2.4% |   +11 | 65.3% → 66.9% | 455 → 466 | `next()`                                                             | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
|     new |   +11 |   0.0% → 1.6% |    0 → 11 | `ensureCapacity(int)`                                                | `org.xml.sax.helpers.AttributesImpl`                                                           |
| +114.3% |    +8 |   1.0% → 2.2% |    7 → 15 | `hash(Object)`                                                       | `java.util.HashMap`                                                                            |
|     new |    +8 |   0.0% → 1.1% |     0 → 8 | `hashCode()`                                                         | `javax.xml.namespace.QName`                                                                    |
|   +1.7% |    +6 | 49.4% → 50.2% | 344 → 350 | `scanStartElement()`                                                 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |

##### Standard library

|  Change | Delta |             % |   Samples | Function                             | Location                                                                                       |
| ------: | ----: | ------------: | --------: | ------------------------------------ | ---------------------------------------------------------------------------------------------- |
|   +3.3% |   +17 | 73.6% → 76.0% | 513 → 530 | `scanDocument(boolean)`              | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`                       |
|   +3.1% |   +16 | 73.7% → 76.0% | 514 → 530 | `parse(boolean)`                     | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`                                |
|   +3.1% |   +16 | 73.7% → 76.0% | 514 → 530 | `parse(XMLInputSource)`              | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`                                |
|   +3.1% |   +16 | 73.7% → 76.0% | 514 → 530 | `parse(XMLInputSource)`              | `com.sun.org.apache.xerces.internal.parsers.XMLParser`                                         |
|   +2.9% |   +15 | 73.7% → 75.9% | 514 → 529 | `parse(InputSource)`                 | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`                                 |
|   +2.9% |   +15 | 73.7% → 75.9% | 514 → 529 | `parse(InputSource)`                 | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`                          |
|   +2.9% |   +15 | 73.7% → 75.9% | 514 → 529 | `parse(InputSource, DefaultHandler)` | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`                                        |
|   +2.9% |   +15 | 73.7% → 75.9% | 514 → 529 | `parse(InputStream, DefaultHandler)` | `javax.xml.parsers.SAXParser`                                                                  |
|   +3.3% |   +15 | 65.4% → 67.6% | 456 → 471 | `next()`                             | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
|   +2.8% |   +13 | 65.7% → 67.6% | 458 → 471 | `next()`                             | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`                               |
| +240.0% |   +12 |   0.7% → 2.4% |    5 → 17 | `hashCode()`                         | `java.lang.String`                                                                             |
|   +2.4% |   +11 | 65.3% → 66.9% | 455 → 466 | `next()`                             | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
| +114.3% |    +8 |   1.0% → 2.2% |    7 → 15 | `hash(Object)`                       | `java.util.HashMap`                                                                            |
|     new |    +8 |   0.0% → 1.1% |     0 → 8 | `hashCode()`                         | `javax.xml.namespace.QName`                                                                    |
|   +1.7% |    +6 | 49.4% → 50.2% | 344 → 350 | `scanStartElement()`                 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`                             |
|  +19.2% |    +5 |   3.7% → 4.4% |   26 → 31 | `characters(char[], int, int)`       | `com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`                          |
| +125.0% |    +5 |   0.6% → 1.3% |     4 → 9 | `invokeExact_MT(Object, Object)`     | `java.lang.invoke.Invokers$Holder`                                                             |
|  +36.4% |    +4 |   1.6% → 2.2% |   11 → 15 | `skipSpaces()`                       | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |
|  +11.4% |    +4 |   5.0% → 5.6% |   35 → 39 | `getURI(String)`                     | `com.sun.org.apache.xerces.internal.util.NamespaceSupport`                                     |
| +200.0% |    +4 |   0.3% → 0.9% |     2 → 6 | `newInvokeSpecial(Object)`           | `java.lang.invoke.DirectMethodHandle$Holder`                                                   |

##### Ours

|  Change | Delta |             % |   Samples | Function                                                             | Location                                                                 |
| ------: | ----: | ------------: | --------: | -------------------------------------------------------------------- | ------------------------------------------------------------------------ |
|     new |   +34 |   0.0% → 4.9% |    0 → 34 | `lambda$charactersOutput$0(char[], int, int)`                        | `org.apache.tika.sax.SafeContentHandler`                                 |
| +580.0% |   +29 |   0.7% → 4.9% |    5 → 34 | `access$001(SafeContentHandler, char[], int, int)`                   | `org.apache.tika.sax.SafeContentHandler`                                 |
|   +4.2% |   +21 | 72.2% → 75.2% | 503 → 524 | `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentContentParser`                   |
|   +3.3% |   +17 | 73.5% → 75.9% | 512 → 529 | `parseSAX(InputStream, ContentHandler, ParseContext)`                | `org.apache.tika.utils.XMLReaderUtils`                                   |
|     new |   +11 |   0.0% → 1.6% |    0 → 11 | `ensureCapacity(int)`                                                | `org.xml.sax.helpers.AttributesImpl`                                     |
| +500.0% |    +5 |   0.1% → 0.9% |     1 → 6 | `read(InputStream)`                                                  | `org.apache.tika.parser.external.ExternalParsersConfigReader`            |
| +500.0% |    +5 |   0.1% → 0.9% |     1 → 6 | `create(URL[])`                                                      | `org.apache.tika.parser.external.ExternalParsersFactory`                 |
| +500.0% |    +5 |   0.1% → 0.9% |     1 → 6 | `create(String, ServiceLoader)`                                      | `org.apache.tika.parser.external.ExternalParsersFactory`                 |
| +500.0% |    +5 |   0.1% → 0.9% |     1 → 6 | `create(ServiceLoader)`                                              | `org.apache.tika.parser.external.ExternalParsersFactory`                 |
| +500.0% |    +5 |   0.1% → 0.9% |     1 → 6 | `create()`                                                           | `org.apache.tika.parser.external.ExternalParsersFactory`                 |
| +500.0% |    +5 |   0.1% → 0.9% |     1 → 6 | `<init>(MediaTypeRegistry)`                                          | `org.apache.tika.parser.external.CompositeExternalParser`                |
| +500.0% |    +5 |   0.1% → 0.9% |     1 → 6 | `<init>()`                                                           | `org.apache.tika.parser.external.CompositeExternalParser`                |
|  +71.4% |    +5 |   1.0% → 1.7% |    7 → 12 | `addAttribute(String, String, String, String, String)`               | `org.xml.sax.helpers.AttributesImpl`                                     |
|  +80.0% |    +4 |   0.7% → 1.3% |     5 → 9 | `newInstance(Class, ServiceLoader)`                                  | `org.apache.tika.utils.ServiceLoaderUtils`                               |
|  +14.8% |    +4 |   3.9% → 4.4% |   27 → 31 | `characters(char[], int, int)`                                       | `org.apache.tika.sax.SecureContentHandler`                               |
|  +40.0% |    +4 |   1.4% → 2.0% |   10 → 14 | `startElement(String, String, String, Attributes)`                   | `org.apache.tika.sax.ElementMappingContentHandler`                       |
| +200.0% |    +4 |   0.3% → 0.9% |     2 → 6 | `normalize(MediaType)`                                               | `org.apache.tika.mime.MediaTypeRegistry`                                 |
|  +22.2% |    +4 |   2.6% → 3.2% |   18 → 22 | `getSupportedTypes(ParseContext)`                                    | `org.apache.tika.parser.CompositeParser`                                 |
|  +22.2% |    +4 |   2.6% → 3.2% |   18 → 22 | `getParser(Metadata, ParseContext)`                                  | `org.apache.tika.parser.CompositeParser`                                 |
| +100.0% |    +4 |   0.6% → 1.1% |     4 → 8 | `get()`                                                              | `org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder` |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |             % |  Samples | Function                                                                                         | Location                                                       |
| ------: | ----: | ------------: | -------: | ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| removed |   -46 |   6.6% → 0.0% |   46 → 0 | `toLowerCase(int)`                                                                               | `java.lang.Character`                                          |
| removed |   -30 |   4.3% → 0.0% |   30 → 0 | `lambda$new$0(char[], int, int)`                                                                 | `org.apache.tika.sax.SafeContentHandler`                       |
|  -90.0% |   -27 |   4.3% → 0.4% |   30 → 3 | `access$101(SafeContentHandler, char[], int, int)`                                               | `org.apache.tika.sax.SafeContentHandler`                       |
|  -34.7% |   -17 |   7.0% → 4.6% |  49 → 32 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner`           |
|  -43.3% |   -13 |   4.3% → 2.4% |  30 → 17 | `endElement(String, String, String)`                                                             | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`           |
|  -12.4% |   -13 | 15.1% → 13.2% | 105 → 92 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                     | `org.apache.tika.parser.DelegatingParser`                      |
|  -12.4% |   -13 | 15.1% → 13.2% | 105 → 92 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)`                                  | `org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`   |
|  -12.4% |   -13 | 15.1% → 13.2% | 105 → 92 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)`                                  | `org.apache.tika.extractor.EmbeddedDocumentUtil`               |
|  -43.3% |   -13 |   4.3% → 2.4% |  30 → 17 | `endElement(String, String, String)`                                                             | `org.apache.tika.parser.odf.NSNormalizerContentHandler`        |
|  -30.8% |   -12 |   5.6% → 3.9% |  39 → 27 | `scanLiteral(int, XMLString, boolean)`                                                           | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`     |
|  -14.1% |   -12 | 12.2% → 10.5% |  85 → 73 | `detect(InputStream, Metadata)`                                                                  | `org.apache.tika.detect.MagicDetector`                         |
|  -31.3% |   -10 |   4.6% → 3.2% |  32 → 22 | `endElement(String, String, String)`                                                             | `org.apache.tika.sax.ContentHandlerDecorator`                  |
|  -38.5% |   -10 |   3.7% → 2.3% |  26 → 16 | `lookingAt()`                                                                                    | `java.util.regex.Matcher`                                      |
|  -34.5% |   -10 |   4.2% → 2.7% |  29 → 19 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                     | `org.apache.tika.parser.image.AbstractImageParser`             |
|  -90.9% |   -10 |   1.6% → 0.1% |   11 → 1 | `equals(Object)`                                                                                 | `javax.xml.namespace.QName`                                    |
|  -29.0% |    -9 |   4.4% → 3.2% |  31 → 22 | `endElement(QName, Augmentations)`                                                               | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
|  -33.3% |    -8 |   3.4% → 2.3% |  24 → 16 | `startElement(String, String, String, Attributes)`                                               | `org.apache.tika.sax.SafeContentHandler`                       |
|  -30.8% |    -8 |   3.7% → 2.6% |  26 → 18 | `match(int, int)`                                                                                | `java.util.regex.Matcher`                                      |
|  -53.3% |    -8 |   2.2% → 1.0% |   15 → 7 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                     | `org.apache.tika.parser.microsoft.WMFParser`                   |
|  -47.1% |    -8 |   2.4% → 1.3% |   17 → 9 | `lazyEndHead(boolean)`                                                                           | `org.apache.tika.sax.XHTMLContentHandler`                      |

##### Standard library

|  Change | Delta |             % |   Samples | Function                                                                                         | Location                                                                 |
| ------: | ----: | ------------: | --------: | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| removed |   -46 |   6.6% → 0.0% |    46 → 0 | `toLowerCase(int)`                                                                               | `java.lang.Character`                                                    |
|  -34.7% |   -17 |   7.0% → 4.6% |   49 → 32 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner`                     |
|  -30.8% |   -12 |   5.6% → 3.9% |   39 → 27 | `scanLiteral(int, XMLString, boolean)`                                                           | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
|  -38.5% |   -10 |   3.7% → 2.3% |   26 → 16 | `lookingAt()`                                                                                    | `java.util.regex.Matcher`                                                |
|  -90.9% |   -10 |   1.6% → 0.1% |    11 → 1 | `equals(Object)`                                                                                 | `javax.xml.namespace.QName`                                              |
|  -29.0% |    -9 |   4.4% → 3.2% |   31 → 22 | `endElement(QName, Augmentations)`                                                               | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`           |
|  -30.8% |    -8 |   3.7% → 2.6% |   26 → 18 | `match(int, int)`                                                                                | `java.util.regex.Matcher`                                                |
|  -34.8% |    -8 |   3.3% → 2.2% |   23 → 15 | `emptyElement(QName, XMLAttributes, Augmentations)`                                              | `com.sun.org.apache.xerces.internal.parsers.AbstractXMLDocumentParser`   |
|   -3.1% |    -5 | 23.1% → 22.4% | 161 → 156 | `scanAttribute(XMLAttributesImpl)`                                                               | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |
| removed |    -5 |   0.7% → 0.0% |     5 → 0 | `length()`                                                                                       | `java.lang.String`                                                       |
| removed |    -5 |   0.7% → 0.0% |     5 → 0 | `getTextLength()`                                                                                | `java.util.regex.Matcher`                                                |
|  -50.0% |    -4 |   1.1% → 0.6% |     8 → 4 | `write(char[], int, int)`                                                                        | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`        |
|  -16.0% |    -4 |   3.6% → 3.0% |   25 → 21 | `outputCharacters(char[], int, int)`                                                             | `com.sun.org.apache.xml.internal.serializer.ToStream`                    |
|  -20.0% |    -4 |   2.9% → 2.3% |   20 → 16 | `get(Object)`                                                                                    | `java.util.HashMap`                                                      |
| removed |    -4 |   0.6% → 0.0% |     4 → 0 | `getString()`                                                                                    | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
| removed |    -3 |   0.4% → 0.0% |     3 → 0 | `getEntry(String)`                                                                               | `java.util.zip.ZipFile`                                                  |
| removed |    -3 |   0.4% → 0.0% |     3 → 0 | `getResource(String, boolean)`                                                                   | `jdk.internal.loader.URLClassPath$JarLoader`                             |
|  -37.5% |    -3 |   1.1% → 0.7% |     8 → 5 | `read(char[], int, int)`                                                                         | `com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`                  |
|  -37.5% |    -3 |   1.1% → 0.7% |     8 → 5 | `load(int, boolean, boolean)`                                                                    | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
|  -75.0% |    -3 |   0.6% → 0.1% |     4 → 1 | `ignorableWhitespace(char[], int, int)`                                                          | `com.sun.org.apache.xml.internal.serializer.ToStream`                    |

##### Ours

|  Change | Delta |             % |  Samples | Function                                                        | Location                                                     |
| ------: | ----: | ------------: | -------: | --------------------------------------------------------------- | ------------------------------------------------------------ |
| removed |   -30 |   4.3% → 0.0% |   30 → 0 | `lambda$new$0(char[], int, int)`                                | `org.apache.tika.sax.SafeContentHandler`                     |
|  -90.0% |   -27 |   4.3% → 0.4% |   30 → 3 | `access$101(SafeContentHandler, char[], int, int)`              | `org.apache.tika.sax.SafeContentHandler`                     |
|  -43.3% |   -13 |   4.3% → 2.4% |  30 → 17 | `endElement(String, String, String)`                            | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`         |
|  -12.4% |   -13 | 15.1% → 13.2% | 105 → 92 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`    | `org.apache.tika.parser.DelegatingParser`                    |
|  -12.4% |   -13 | 15.1% → 13.2% | 105 → 92 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` | `org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor` |
|  -12.4% |   -13 | 15.1% → 13.2% | 105 → 92 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` | `org.apache.tika.extractor.EmbeddedDocumentUtil`             |
|  -43.3% |   -13 |   4.3% → 2.4% |  30 → 17 | `endElement(String, String, String)`                            | `org.apache.tika.parser.odf.NSNormalizerContentHandler`      |
|  -14.1% |   -12 | 12.2% → 10.5% |  85 → 73 | `detect(InputStream, Metadata)`                                 | `org.apache.tika.detect.MagicDetector`                       |
|  -31.3% |   -10 |   4.6% → 3.2% |  32 → 22 | `endElement(String, String, String)`                            | `org.apache.tika.sax.ContentHandlerDecorator`                |
|  -34.5% |   -10 |   4.2% → 2.7% |  29 → 19 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`    | `org.apache.tika.parser.image.AbstractImageParser`           |
|  -33.3% |    -8 |   3.4% → 2.3% |  24 → 16 | `startElement(String, String, String, Attributes)`              | `org.apache.tika.sax.SafeContentHandler`                     |
|  -53.3% |    -8 |   2.2% → 1.0% |   15 → 7 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`    | `org.apache.tika.parser.microsoft.WMFParser`                 |
|  -47.1% |    -8 |   2.4% → 1.3% |   17 → 9 | `lazyEndHead(boolean)`                                          | `org.apache.tika.sax.XHTMLContentHandler`                    |
|  -53.3% |    -8 |   2.2% → 1.0% |   15 → 7 | `endDocument()`                                                 | `org.apache.tika.sax.XHTMLContentHandler`                    |
|   -7.8% |    -7 | 12.9% → 11.9% |  90 → 83 | `eval(byte[])`                                                  | `org.apache.tika.mime.MagicMatch`                            |
|   -7.1% |    -7 | 14.1% → 13.1% |  98 → 91 | `detect(InputStream, Metadata)`                                 | `org.apache.tika.mime.MimeTypes`                             |
|  -54.5% |    -6 |   1.6% → 0.7% |   11 → 5 | `endElement(String, String, String)`                            | `org.apache.tika.sax.ElementMappingContentHandler`           |
|  -40.0% |    -6 |   2.2% → 1.3% |   15 → 9 | `isInvalid(String)`                                             | `org.apache.tika.sax.SafeContentHandler`                     |
|   -5.0% |    -5 | 14.5% → 13.8% | 101 → 96 | `detect(InputStream, Metadata)`                                 | `org.apache.tika.detect.CompositeDetector`                   |
|  -41.7% |    -5 |   1.7% → 1.0% |   12 → 7 | `<init>(InputStream)`                                           | `org.apache.poi.hwmf.usermodel.HwmfPicture`                  |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `lambda$charactersOutput$0(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`)

| Change | Delta |             % | Samples | Caller                    | Location                                         |
| -----: | ----: | ------------: | ------: | ------------------------- | ------------------------------------------------ |
|    new |   +34 | 0.0% → 100.0% |  0 → 34 | `write(char[], int, int)` | `org.apache.tika.sax.SafeContentHandler$$Lambda` |

##### `access$001(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`)

|  Change | Delta |             % | Samples | Caller                                        | Location                                 |
| ------: | ----: | ------------: | ------: | --------------------------------------------- | ---------------------------------------- |
|     new |   +34 | 0.0% → 100.0% |  0 → 34 | `lambda$charactersOutput$0(char[], int, int)` | `org.apache.tika.sax.SafeContentHandler` |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `lambda$new$1(char[], int, int)`              | `org.apache.tika.sax.SafeContentHandler` |

##### `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)

| Change | Delta |      % |   Samples | Caller                                                                                                | Location                                        |
| -----: | ----: | -----: | --------: | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
|  +4.2% |   +21 | 100.0% | 503 → 524 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

| Change | Delta |      % |   Samples | Caller           | Location                                                        |
| -----: | ----: | -----: | --------: | ---------------- | --------------------------------------------------------------- |
|  +3.3% |   +17 | 100.0% | 513 → 530 | `parse(boolean)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`)

|  Change | Delta |             % |   Samples | Caller                                                               | Location                                               |
| ------: | ----: | ------------: | --------: | -------------------------------------------------------------------- | ------------------------------------------------------ |
|   +4.2% |   +21 | 98.2% → 99.1% | 503 → 524 | `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentContentParser` |
|  -37.5% |    -3 |   1.6% → 0.9% |     8 → 5 | `checkForEncryption(InputStream, ParseContext)`                      | `org.apache.tika.parser.odf.OpenDocumentParser`        |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `extractRootElement(InputStream, boolean)`                           | `org.apache.tika.detect.XmlRootExtractor`              |

##### `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`)

| Change | Delta |      % |   Samples | Caller                  | Location                                                        |
| -----: | ----: | -----: | --------: | ----------------------- | --------------------------------------------------------------- |
|  +3.1% |   +16 | 100.0% | 514 → 530 | `parse(XMLInputSource)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`)

| Change | Delta |      % |   Samples | Caller                  | Location                                               |
| -----: | ----: | -----: | --------: | ----------------------- | ------------------------------------------------------ |
|  +3.1% |   +16 | 100.0% | 514 → 530 | `parse(XMLInputSource)` | `com.sun.org.apache.xerces.internal.parsers.XMLParser` |

##### `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`)

| Change | Delta |              % |   Samples | Caller               | Location                                                       |
| -----: | ----: | -------------: | --------: | -------------------- | -------------------------------------------------------------- |
|  +2.9% |   +15 | 100.0% → 99.8% | 514 → 529 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
|    new |    +1 |    0.0% → 0.2% |     0 → 1 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.parsers.DOMParser`         |

##### `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

| Change | Delta |      % |   Samples | Caller               | Location                                                              |
| -----: | ----: | -----: | --------: | -------------------- | --------------------------------------------------------------------- |
|  +2.9% |   +15 | 100.0% | 514 → 529 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser` |

##### `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`)

| Change | Delta |      % |   Samples | Caller                               | Location                                                |
| -----: | ----: | -----: | --------: | ------------------------------------ | ------------------------------------------------------- |
|  +2.9% |   +15 | 100.0% | 514 → 529 | `parse(InputSource, DefaultHandler)` | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl` |

##### `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`)

| Change | Delta |      % |   Samples | Caller                               | Location                      |
| -----: | ----: | -----: | --------: | ------------------------------------ | ----------------------------- |
|  +2.9% |   +15 | 100.0% | 514 → 529 | `parse(InputStream, DefaultHandler)` | `javax.xml.parsers.SAXParser` |

##### `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`)

|  Change | Delta |              % |   Samples | Caller                                                | Location                               |
| ------: | ----: | -------------: | --------: | ----------------------------------------------------- | -------------------------------------- |
|   +3.3% |   +17 | 99.6% → 100.0% | 512 → 529 | `parseSAX(InputStream, ContentHandler, ParseContext)` | `org.apache.tika.utils.XMLReaderUtils` |
| removed |    -2 |    0.4% → 0.0% |     2 → 0 | `read(InputStream)`                                   | `org.apache.tika.mime.MimeTypesReader` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

| Change | Delta |      % |   Samples | Caller                  | Location                                                                 |
| -----: | ----: | -----: | --------: | ----------------------- | ------------------------------------------------------------------------ |
|  +3.3% |   +15 | 100.0% | 456 → 471 | `scanDocument(boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`)

|  Change | Delta |              % |   Samples | Caller                  | Location                                                                 |
| ------: | ----: | -------------: | --------: | ----------------------- | ------------------------------------------------------------------------ |
|   +3.3% |   +15 | 99.6% → 100.0% | 456 → 471 | `next()`                | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |
| removed |    -2 |    0.4% → 0.0% |     2 → 0 | `scanDocument(boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `hashCode()` (`java.lang.String`)

|  Change | Delta |             % | Samples | Caller         | Location                         |
| ------: | ----: | ------------: | ------: | -------------- | -------------------------------- |
|     new |    +8 |  0.0% → 47.1% |   0 → 8 | `hashCode()`   | `javax.xml.namespace.QName`      |
| +300.0% |    +3 | 20.0% → 23.5% |   1 → 4 | `hashCode()`   | `org.apache.tika.mime.MediaType` |
|  +25.0% |    +1 | 80.0% → 29.4% |   4 → 5 | `hash(Object)` | `java.util.HashMap`              |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`)

|  Change | Delta |              % |   Samples | Caller       | Location                                                         |
| ------: | ----: | -------------: | --------: | ------------ | ---------------------------------------------------------------- |
|   +2.6% |   +12 | 99.8% → 100.0% | 454 → 466 | `next()`     | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `getTable()` | `java.util.WeakHashMap`                                          |

##### `ensureCapacity(int)` (`org.xml.sax.helpers.AttributesImpl`)

| Change | Delta |             % | Samples | Caller                                                 | Location                             |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------ | ------------------------------------ |
|    new |   +11 | 0.0% → 100.0% |  0 → 11 | `addAttribute(String, String, String, String, String)` | `org.xml.sax.helpers.AttributesImpl` |

##### `hash(Object)` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller                | Location            |
| ------: | ----: | ------------: | ------: | --------------------- | ------------------- |
| +140.0% |    +7 | 71.4% → 80.0% |  5 → 12 | `getNode(Object)`     | `java.util.HashMap` |
|  +50.0% |    +1 | 28.6% → 20.0% |   2 → 3 | `put(Object, Object)` | `java.util.HashMap` |

##### `hashCode()` (`javax.xml.namespace.QName`)

| Change | Delta |             % | Samples | Caller         | Location            |
| -----: | ----: | ------------: | ------: | -------------- | ------------------- |
|    new |    +8 | 0.0% → 100.0% |   0 → 8 | `hash(Object)` | `java.util.HashMap` |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

| Change | Delta |      % |   Samples | Caller   | Location                                                                                       |
| -----: | ----: | -----: | --------: | -------- | ---------------------------------------------------------------------------------------------- |
|  +1.7% |    +6 | 100.0% | 344 → 350 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |

##### `characters(char[], int, int)` (`com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`)

| Change | Delta |      % | Samples | Caller                         | Location                                      |
| -----: | ----: | -----: | ------: | ------------------------------ | --------------------------------------------- |
| +19.2% |    +5 | 100.0% | 26 → 31 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`)

|  Change | Delta |      % | Samples | Caller                 | Location                                               |
| ------: | ----: | -----: | ------: | ---------------------- | ------------------------------------------------------ |
| +125.0% |    +5 | 100.0% |   4 → 9 | `invokeImpl(Object[])` | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

##### `skipSpaces()` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|  Change | Delta |             % | Samples | Caller                                     | Location                                                                 |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ------------------------------------------------------------------------ |
|  +50.0% |    +3 | 54.5% → 60.0% |   6 → 9 | `seekCloseOfStartTag()`                    | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
|  +50.0% |    +1 | 18.2% → 20.0% |   2 → 3 | `scanEndElement()`                         | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
| +100.0% |    +1 |  9.1% → 13.3% |   1 → 2 | `scanAttribute(XMLAttributesImpl)`         | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |
| removed |    -1 |   9.1% → 0.0% |   1 → 0 | `scanXMLDeclOrTextDecl(boolean, String[])` | `com.sun.org.apache.xerces.internal.impl.XMLScanner`                     |

##### `getURI(String)` (`com.sun.org.apache.xerces.internal.util.NamespaceSupport`)

| Change | Delta |             % | Samples | Caller               | Location                                                           |
| -----: | ----: | ------------: | ------: | -------------------- | ------------------------------------------------------------------ |
| +16.7% |    +4 | 68.6% → 71.8% | 24 → 28 | `scanStartElement()` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `newInvokeSpecial(Object)` (`java.lang.invoke.DirectMethodHandle$Holder`)

|  Change | Delta |      % | Samples | Caller                           | Location                           |
| ------: | ----: | -----: | ------: | -------------------------------- | ---------------------------------- |
| +200.0% |    +4 | 100.0% |   2 → 6 | `invokeExact_MT(Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `read(InputStream)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`)

|  Change | Delta |      % | Samples | Caller          | Location                                                 |
| ------: | ----: | -----: | ------: | --------------- | -------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `create(URL[])` | `org.apache.tika.parser.external.ExternalParsersFactory` |

##### `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`)

|  Change | Delta |      % | Samples | Caller                          | Location                                                 |
| ------: | ----: | -----: | ------: | ------------------------------- | -------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `create(String, ServiceLoader)` | `org.apache.tika.parser.external.ExternalParsersFactory` |

##### `create(String, ServiceLoader)` (`org.apache.tika.parser.external.ExternalParsersFactory`)

|  Change | Delta |      % | Samples | Caller                  | Location                                                 |
| ------: | ----: | -----: | ------: | ----------------------- | -------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `create(ServiceLoader)` | `org.apache.tika.parser.external.ExternalParsersFactory` |

##### `create(ServiceLoader)` (`org.apache.tika.parser.external.ExternalParsersFactory`)

|  Change | Delta |      % | Samples | Caller     | Location                                                 |
| ------: | ----: | -----: | ------: | ---------- | -------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `create()` | `org.apache.tika.parser.external.ExternalParsersFactory` |

##### `create()` (`org.apache.tika.parser.external.ExternalParsersFactory`)

|  Change | Delta |      % | Samples | Caller                      | Location                                                  |
| ------: | ----: | -----: | ------: | --------------------------- | --------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `<init>(MediaTypeRegistry)` | `org.apache.tika.parser.external.CompositeExternalParser` |

##### `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`)

|  Change | Delta |      % | Samples | Caller     | Location                                                  |
| ------: | ----: | -----: | ------: | ---------- | --------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `<init>()` | `org.apache.tika.parser.external.CompositeExternalParser` |

##### `<init>()` (`org.apache.tika.parser.external.CompositeExternalParser`)

|  Change | Delta |              % | Samples | Caller                     | Location                                             |
| ------: | ----: | -------------: | ------: | -------------------------- | ---------------------------------------------------- |
| +300.0% |    +3 | 100.0% → 66.7% |   1 → 4 | `newInvokeSpecial(Object)` | `java.lang.invoke.DirectMethodHandle$Holder`         |
|     new |    +2 |   0.0% → 33.3% |   0 → 2 | `newInvokeSpecial(Object)` | `java.lang.invoke.LambdaForm$DMH.0x00000080012c1800` |

##### `addAttribute(String, String, String, String, String)` (`org.xml.sax.helpers.AttributesImpl`)

|  Change | Delta |             % | Samples | Caller                                                 | Location                                                              |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------ | --------------------------------------------------------------------- |
|  +83.3% |    +5 | 85.7% → 91.7% |  6 → 11 | `startElement(String, String, String, Attributes)`     | `org.apache.tika.parser.odf.NSNormalizerContentHandler`               |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `addAttributes(Attributes)`                            | `com.sun.org.apache.xml.internal.serializer.SerializerBase`           |
|     new |    +1 |   0.0% → 8.3% |   0 → 1 | `addAttribute(String, String, String, String, String)` | `com.sun.org.apache.xml.internal.serializer.AttributesImplSerializer` |

##### `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`)

| Change | Delta |      % | Samples | Caller                                          | Location                               |
| -----: | ----: | -----: | ------: | ----------------------------------------------- | -------------------------------------- |
| +80.0% |    +4 | 100.0% |   5 → 9 | `loadStaticServiceProviders(Class, Collection)` | `org.apache.tika.config.ServiceLoader` |

##### `characters(char[], int, int)` (`org.apache.tika.sax.SecureContentHandler`)

| Change | Delta |      % | Samples | Caller                         | Location                                      |
| -----: | ----: | -----: | ------: | ------------------------------ | --------------------------------------------- |
| +14.8% |    +4 | 100.0% | 27 → 31 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ElementMappingContentHandler`)

| Change | Delta |      % | Samples | Caller                                             | Location                                             |
| -----: | ----: | -----: | ------: | -------------------------------------------------- | ---------------------------------------------------- |
| +40.0% |    +4 | 100.0% | 10 → 14 | `startElement(String, String, String, Attributes)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler` |

##### `normalize(MediaType)` (`org.apache.tika.mime.MediaTypeRegistry`)

|  Change | Delta |      % | Samples | Caller                     | Location                                 |
| ------: | ----: | -----: | ------: | -------------------------- | ---------------------------------------- |
| +200.0% |    +4 | 100.0% |   2 → 6 | `getParsers(ParseContext)` | `org.apache.tika.parser.CompositeParser` |

##### `getSupportedTypes(ParseContext)` (`org.apache.tika.parser.CompositeParser`)

| Change | Delta |             % | Samples | Caller                                                       | Location                                           |
| -----: | ----: | ------------: | ------: | ------------------------------------------------------------ | -------------------------------------------------- |
| +18.8% |    +3 | 88.9% → 86.4% | 16 → 19 | `getParsers(ParseContext)`                                   | `org.apache.tika.parser.CompositeParser`           |
| -25.0% |    -1 | 22.2% → 13.6% |   4 → 3 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.image.AbstractImageParser` |

##### `getParser(Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`)

| Change | Delta |      % | Samples | Caller                                                       | Location                                 |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------ | ---------------------------------------- |
| +22.2% |    +4 | 100.0% | 18 → 22 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser` |

##### `get()` (`org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder`)

|  Change | Delta |      % | Samples | Caller         | Location                          |
| ------: | ----: | -----: | ------: | -------------- | --------------------------------- |
| +100.0% |    +4 | 100.0% |   4 → 8 | `eval(byte[])` | `org.apache.tika.mime.MagicMatch` |

##### `toLowerCase(int)` (`java.lang.Character`)

|  Change | Delta |             % | Samples | Caller                          | Location                               |
| ------: | ----: | ------------: | ------: | ------------------------------- | -------------------------------------- |
| removed |   -46 | 100.0% → 0.0% |  46 → 0 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.MagicDetector` |

##### `lambda$new$0(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`)

|  Change | Delta |             % | Samples | Caller                    | Location                                         |
| ------: | ----: | ------------: | ------: | ------------------------- | ------------------------------------------------ |
| removed |   -30 | 100.0% → 0.0% |  30 → 0 | `write(char[], int, int)` | `org.apache.tika.sax.SafeContentHandler$$Lambda` |

##### `access$101(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`)

|  Change | Delta |             % | Samples | Caller                                                 | Location                                 |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------ | ---------------------------------------- |
| removed |   -30 | 100.0% → 0.0% |  30 → 0 | `lambda$new$0(char[], int, int)`                       | `org.apache.tika.sax.SafeContentHandler` |
|     new |    +3 | 0.0% → 100.0% |   0 → 3 | `lambda$ignorableWhitespaceOutput$0(char[], int, int)` | `org.apache.tika.sax.SafeContentHandler` |

##### `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`)

|  Change | Delta |              % | Samples | Caller                             | Location                                                                 |
| ------: | ----: | -------------: | ------: | ---------------------------------- | ------------------------------------------------------------------------ |
|  -33.3% |   -16 | 98.0% → 100.0% | 48 → 32 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |
| removed |    -1 |    2.0% → 0.0% |   1 → 0 | `scanAttribute(XMLAttributes)`     | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `endElement(String, String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

| Change | Delta |              % | Samples | Caller                               | Location                                      |
| -----: | ----: | -------------: | ------: | ------------------------------------ | --------------------------------------------- |
| -41.4% |   -12 | 96.7% → 100.0% | 29 → 17 | `endElement(String, String, String)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`)

| Change | Delta |      % |  Samples | Caller                                                          | Location                                                     |
| -----: | ----: | -----: | -------: | --------------------------------------------------------------- | ------------------------------------------------------------ |
| -12.4% |   -13 | 100.0% | 105 → 92 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` | `org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor` |

##### `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`)

| Change | Delta |      % |  Samples | Caller                                                          | Location                                         |
| -----: | ----: | -----: | -------: | --------------------------------------------------------------- | ------------------------------------------------ |
| -12.4% |   -13 | 100.0% | 105 → 92 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` | `org.apache.tika.extractor.EmbeddedDocumentUtil` |

##### `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)

| Change | Delta |      % |  Samples | Caller                                                                                                | Location                                        |
| -----: | ----: | -----: | -------: | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| -12.4% |   -13 | 100.0% | 105 → 92 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `endElement(String, String, String)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`)

| Change | Delta |      % | Samples | Caller                               | Location                                      |
| -----: | ----: | -----: | ------: | ------------------------------------ | --------------------------------------------- |
| -43.3% |   -13 | 100.0% | 30 → 17 | `endElement(String, String, String)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `scanLiteral(int, XMLString, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |      % | Samples | Caller                                                                                           | Location                                             |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| -30.8% |   -12 | 100.0% | 39 → 27 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`)

| Change | Delta |      % | Samples | Caller         | Location                          |
| -----: | ----: | -----: | ------: | -------------- | --------------------------------- |
| -14.1% |   -12 | 100.0% | 85 → 73 | `eval(byte[])` | `org.apache.tika.mime.MagicMatch` |

##### `endElement(String, String, String)` (`org.apache.tika.sax.ContentHandlerDecorator`)

| Change | Delta |              % | Samples | Caller                               | Location                                                       |
| -----: | ----: | -------------: | ------: | ------------------------------------ | -------------------------------------------------------------- |
| -43.3% |   -13 |  93.8% → 77.3% | 30 → 17 | `endElement(String, String, String)` | `org.apache.tika.parser.odf.NSNormalizerContentHandler`        |
| -29.0% |    -9 | 96.9% → 100.0% | 31 → 22 | `endElement(QName, Augmentations)`   | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
| -28.6% |    -2 |  21.9% → 22.7% |   7 → 5 | `endParagraph()`                     | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`           |
| +40.0% |    +2 |  15.6% → 31.8% |   5 → 7 | `endElement(String, String, String)` | `org.apache.tika.sax.ContentHandlerDecorator`                  |
| +50.0% |    +2 |  12.5% → 27.3% |   4 → 6 | `endElement(String, String, String)` | `org.apache.tika.sax.SafeContentHandler`                       |

##### `lookingAt()` (`java.util.regex.Matcher`)

| Change | Delta |      % | Samples | Caller                          | Location                               |
| -----: | ----: | -----: | ------: | ------------------------------- | -------------------------------------- |
| -38.5% |   -10 | 100.0% | 26 → 16 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.MagicDetector` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`)

| Change | Delta |      % | Samples | Caller                                                       | Location                                 |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------ | ---------------------------------------- |
| -34.5% |   -10 | 100.0% | 29 → 19 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser` |

##### `equals(Object)` (`javax.xml.namespace.QName`)

| Change | Delta |      % | Samples | Caller            | Location            |
| -----: | ----: | -----: | ------: | ----------------- | ------------------- |
| -90.9% |   -10 | 100.0% |  11 → 1 | `getNode(Object)` | `java.util.HashMap` |

##### `endElement(QName, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

| Change | Delta |             % | Samples | Caller                                              | Location                                                                 |
| -----: | ----: | ------------: | ------: | --------------------------------------------------- | ------------------------------------------------------------------------ |
| -71.4% |    -5 |  22.6% → 9.1% |   7 → 2 | `emptyElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractXMLDocumentParser`   |
| -16.7% |    -4 | 77.4% → 90.9% | 24 → 20 | `scanEndElement()`                                  | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.SafeContentHandler`)

| Change | Delta |             % | Samples | Caller                                             | Location                                  |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | ----------------------------------------- |
| -46.7% |    -7 | 62.5% → 50.0% |  15 → 8 | `lazyEndHead(boolean)`                             | `org.apache.tika.sax.XHTMLContentHandler` |
| -11.1% |    -1 | 37.5% → 50.0% |   9 → 8 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.XHTMLContentHandler` |

##### `match(int, int)` (`java.util.regex.Matcher`)

| Change | Delta |              % | Samples | Caller        | Location                  |
| -----: | ----: | -------------: | ------: | ------------- | ------------------------- |
| -38.5% |   -10 | 100.0% → 88.9% | 26 → 16 | `lookingAt()` | `java.util.regex.Matcher` |
|    new |    +2 |   0.0% → 11.1% |   0 → 2 | `matches()`   | `java.util.regex.Matcher` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.microsoft.WMFParser`)

| Change | Delta |      % | Samples | Caller                                                       | Location                                 |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------ | ---------------------------------------- |
| -53.3% |    -8 | 100.0% |  15 → 7 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser` |

##### `lazyEndHead(boolean)` (`org.apache.tika.sax.XHTMLContentHandler`)

|  Change | Delta |             % | Samples | Caller                         | Location                                      |
| ------: | ----: | ------------: | ------: | ------------------------------ | --------------------------------------------- |
|  -53.3% |    -8 | 88.2% → 77.8% |  15 → 7 | `endDocument()`                | `org.apache.tika.sax.XHTMLContentHandler`     |
| removed |    -1 |   5.9% → 0.0% |   1 → 0 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator` |
|     new |    +1 |  0.0% → 11.1% |   0 → 1 | `characters(char[], int, int)` | `org.apache.tika.sax.XHTMLContentHandler`     |

##### `emptyElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractXMLDocumentParser`)

| Change | Delta |      % | Samples | Caller               | Location                                                           |
| -----: | ----: | -----: | ------: | -------------------- | ------------------------------------------------------------------ |
| -34.8% |    -8 | 100.0% | 23 → 15 | `scanStartElement()` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

| Change | Delta |              % |   Samples | Caller                         | Location                                                           |
| -----: | ----: | -------------: | --------: | ------------------------------ | ------------------------------------------------------------------ |
|  -3.7% |    -6 | 100.0% → 99.4% | 161 → 155 | `scanStartElement()`           | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
|    new |    +1 |    0.0% → 0.6% |     0 → 1 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator`                      |

##### `length()` (`java.lang.String`)

|  Change | Delta |             % | Samples | Caller            | Location                  |
| ------: | ----: | ------------: | ------: | ----------------- | ------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `getTextLength()` | `java.util.regex.Matcher` |

##### `getTextLength()` (`java.util.regex.Matcher`)

|  Change | Delta |             % | Samples | Caller    | Location                  |
| ------: | ----: | ------------: | ------: | --------- | ------------------------- |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `reset()` | `java.util.regex.Matcher` |

##### `write(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`)

|  Change | Delta |             % | Samples | Caller                                               | Location                                                              |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------- | --------------------------------------------------------------------- |
|  -71.4% |    -5 | 87.5% → 50.0% |   7 → 2 | `outputCharacters(char[], int, int)`                 | `com.sun.org.apache.xml.internal.serializer.ToStream`                 |
|     new |    +2 |  0.0% → 50.0% |   0 → 2 | `characters(char[], int, int)`                       | `com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `processDirty(char[], int, int, char, int, boolean)` | `com.sun.org.apache.xml.internal.serializer.ToStream`                 |

##### `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

| Change | Delta |      % | Samples | Caller                         | Location                                              |
| -----: | ----: | -----: | ------: | ------------------------------ | ----------------------------------------------------- |
| -16.0% |    -4 | 100.0% | 25 → 21 | `characters(char[], int, int)` | `com.sun.org.apache.xml.internal.serializer.ToStream` |

##### `get(Object)` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Caller                                             | Location                                                       |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | -------------------------------------------------------------- |
|  -62.5% |    -5 | 40.0% → 18.8% |   8 → 3 | `endElement(String, String, String)`               | `org.apache.tika.sax.ElementMappingContentHandler`             |
| +200.0% |    +4 | 10.0% → 37.5% |   2 → 6 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ElementMappingContentHandler`             |
|  -66.7% |    -2 |  15.0% → 6.3% |   3 → 1 | `getOutputStringForChar(char)`                     | `com.sun.org.apache.xml.internal.serializer.CharInfo`          |
|  -66.7% |    -2 |  15.0% → 6.3% |   3 → 1 | `lookupNamespace(String)`                          | `com.sun.org.apache.xml.internal.serializer.NamespaceMappings` |
|     new |    +2 |  0.0% → 12.5% |   0 → 2 | `addValue(int, String, int)`                       | `com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`    |

##### `getString()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|  Change | Delta |             % | Samples | Caller                             | Location                                                           |
| ------: | ----: | ------------: | ------: | ---------------------------------- | ------------------------------------------------------------------ |
| removed |    -4 | 100.0% → 0.0% |   4 → 0 | `scanAttribute(XMLAttributesImpl)` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `getEntry(String)` (`java.util.zip.ZipFile`)

|  Change | Delta |            % | Samples | Caller                                                                                                     | Location                                        |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `getEntry(String)`                                                                                         | `java.util.jar.JarFile`                         |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `getResource(String, boolean)` (`jdk.internal.loader.URLClassPath$JarLoader`)

|  Change | Delta |            % | Samples | Caller                          | Location                                     |
| ------: | ----: | -----------: | ------: | ------------------------------- | -------------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `getResource(String, boolean)`  | `jdk.internal.loader.URLClassPath`           |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `findResource(String, boolean)` | `jdk.internal.loader.URLClassPath$JarLoader` |

##### `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`)

| Change | Delta |      % | Samples | Caller                        | Location                                                   |
| -----: | ----: | -----: | ------: | ----------------------------- | ---------------------------------------------------------- |
| -37.5% |    -3 | 100.0% |   8 → 5 | `load(int, boolean, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

|  Change | Delta |             % | Samples | Caller                                 | Location                                                   |
| ------: | ----: | ------------: | ------: | -------------------------------------- | ---------------------------------------------------------- |
| removed |    -3 |  37.5% → 0.0% |   3 → 0 | `skipChar(int, XMLScanner$NameType)`   | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |
|  +50.0% |    +1 | 25.0% → 60.0% |   2 → 3 | `scanLiteral(int, XMLString, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |
| removed |    -1 |  12.5% → 0.0% |   1 → 0 | `arrangeCapacity(int, boolean)`        | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `ignorableWhitespace(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

| Change | Delta |      % | Samples | Caller                                  | Location                                                              |
| -----: | ----: | -----: | ------: | --------------------------------------- | --------------------------------------------------------------------- |
| -75.0% |    -3 | 100.0% |   4 → 1 | `ignorableWhitespace(char[], int, int)` | `com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl` |

##### `endDocument()` (`org.apache.tika.sax.XHTMLContentHandler`)

| Change | Delta |      % | Samples | Caller                                                       | Location                                           |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------ | -------------------------------------------------- |
| -53.3% |    -8 | 100.0% |  15 → 7 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.image.AbstractImageParser` |

##### `eval(byte[])` (`org.apache.tika.mime.MagicMatch`)

| Change | Delta |             % | Samples | Caller         | Location                                    |
| -----: | ----: | ------------: | ------: | -------------- | ------------------------------------------- |
|  -6.5% |    -5 | 85.6% → 86.7% | 77 → 72 | `eval(byte[])` | `org.apache.tika.mime.Magic`                |
| -66.7% |    -4 |   6.7% → 2.4% |   6 → 2 | `eval(byte[])` | `org.apache.tika.mime.AndClause`            |
| +28.6% |    +2 |  7.8% → 10.8% |   7 → 9 | `eval(byte[])` | `org.apache.tika.mime.MinShouldMatchClause` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.mime.MimeTypes`)

| Change | Delta |      % | Samples | Caller                          | Location                                   |
| -----: | ----: | -----: | ------: | ------------------------------- | ------------------------------------------ |
|  -7.1% |    -7 | 100.0% | 98 → 91 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.CompositeDetector` |

##### `endElement(String, String, String)` (`org.apache.tika.sax.ElementMappingContentHandler`)

| Change | Delta |      % | Samples | Caller                               | Location                                             |
| -----: | ----: | -----: | ------: | ------------------------------------ | ---------------------------------------------------- |
| -54.5% |    -6 | 100.0% |  11 → 5 | `endElement(String, String, String)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler` |

##### `isInvalid(String)` (`org.apache.tika.sax.SafeContentHandler`)

| Change | Delta |      % | Samples | Caller                                             | Location                                 |
| -----: | ----: | -----: | ------: | -------------------------------------------------- | ---------------------------------------- |
| -40.0% |    -6 | 100.0% |  15 → 9 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.SafeContentHandler` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`)

| Change | Delta |             % | Samples | Caller                                                                                                | Location                                        |
| -----: | ----: | ------------: | ------: | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
|  -7.5% |    -4 | 52.5% → 51.0% | 53 → 49 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |
|  -2.1% |    -1 | 47.5% → 49.0% | 48 → 47 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                          | `org.apache.tika.parser.AutoDetectParser`       |

##### `<init>(InputStream)` (`org.apache.poi.hwmf.usermodel.HwmfPicture`)

| Change | Delta |      % | Samples | Caller                                                       | Location                                     |
| -----: | ----: | -----: | ------: | ------------------------------------------------------------ | -------------------------------------------- |
| -41.7% |    -5 | 100.0% |  12 → 7 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.microsoft.WMFParser` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `lambda$charactersOutput$0(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`)

| Change | Delta |             % | Samples | Callee                                             | Location                                 |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | ---------------------------------------- |
|    new |   +34 | 0.0% → 100.0% |  0 → 34 | `access$001(SafeContentHandler, char[], int, int)` | `org.apache.tika.sax.SafeContentHandler` |

##### `access$001(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`)

|  Change | Delta |             % | Samples | Callee                                  | Location                                      |
| ------: | ----: | ------------: | ------: | --------------------------------------- | --------------------------------------------- |
|     new |   +34 | 0.0% → 100.0% |  0 → 34 | `characters(char[], int, int)`          | `org.apache.tika.sax.ContentHandlerDecorator` |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `ignorableWhitespace(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)

| Change | Delta |      % |   Samples | Callee                                                | Location                               |
| -----: | ----: | -----: | --------: | ----------------------------------------------------- | -------------------------------------- |
|  +4.2% |   +21 | 100.0% | 503 → 524 | `parseSAX(InputStream, ContentHandler, ParseContext)` | `org.apache.tika.utils.XMLReaderUtils` |

##### `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`)

|  Change | Delta |           % |   Samples | Callee                                 | Location                                                           |
| ------: | ----: | ----------: | --------: | -------------------------------------- | ------------------------------------------------------------------ |
|   +3.3% |   +15 |       88.9% | 456 → 471 | `next()`                               | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
|   +6.3% |    +3 | 9.4% → 9.6% |   48 → 51 | `characters(XMLString, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`     |
| removed |    -2 | 0.4% → 0.0% |     2 → 0 | `next()`                               | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`   |
| removed |    -1 | 0.2% → 0.0% |     1 → 0 | `checkNodeCount(Entity$ScannedEntity)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`         |

##### `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`)

| Change | Delta |      % |   Samples | Callee                               | Location                      |
| -----: | ----: | -----: | --------: | ------------------------------------ | ----------------------------- |
|  +3.3% |   +17 | 100.0% | 512 → 529 | `parse(InputStream, DefaultHandler)` | `javax.xml.parsers.SAXParser` |

##### `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`)

|  Change | Delta |              % |   Samples | Callee                  | Location                                                                 |
| ------: | ----: | -------------: | --------: | ----------------------- | ------------------------------------------------------------------------ |
|   +3.3% |   +17 | 99.8% → 100.0% | 513 → 530 | `scanDocument(boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
| removed |    -1 |    0.2% → 0.0% |     1 → 0 | `reset()`               | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration`          |

##### `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`)

| Change | Delta |      % |   Samples | Callee           | Location                                                        |
| -----: | ----: | -----: | --------: | ---------------- | --------------------------------------------------------------- |
|  +3.1% |   +16 | 100.0% | 514 → 530 | `parse(boolean)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`)

| Change | Delta |      % |   Samples | Callee                  | Location                                                        |
| -----: | ----: | -----: | --------: | ----------------------- | --------------------------------------------------------------- |
|  +3.1% |   +16 | 100.0% | 514 → 530 | `parse(XMLInputSource)` | `com.sun.org.apache.xerces.internal.parsers.XML11Configuration` |

##### `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

| Change | Delta |      % |   Samples | Callee                  | Location                                               |
| -----: | ----: | -----: | --------: | ----------------------- | ------------------------------------------------------ |
|  +2.9% |   +15 | 100.0% | 514 → 529 | `parse(XMLInputSource)` | `com.sun.org.apache.xerces.internal.parsers.XMLParser` |

##### `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`)

| Change | Delta |      % |   Samples | Callee               | Location                                                       |
| -----: | ----: | -----: | --------: | -------------------- | -------------------------------------------------------------- |
|  +2.9% |   +15 | 100.0% | 514 → 529 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |

##### `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`)

| Change | Delta |      % |   Samples | Callee               | Location                                                              |
| -----: | ----: | -----: | --------: | -------------------- | --------------------------------------------------------------------- |
|  +2.9% |   +15 | 100.0% | 514 → 529 | `parse(InputSource)` | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser` |

##### `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`)

| Change | Delta |      % |   Samples | Callee                               | Location                                                |
| -----: | ----: | -----: | --------: | ------------------------------------ | ------------------------------------------------------- |
|  +2.9% |   +15 | 100.0% | 514 → 529 | `parse(InputSource, DefaultHandler)` | `com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

| Change | Delta |      % |   Samples | Callee   | Location                                                         |
| -----: | ----: | -----: | --------: | -------- | ---------------------------------------------------------------- |
|  +3.3% |   +15 | 100.0% | 456 → 471 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`)

|  Change | Delta |             % |   Samples | Callee                          | Location                                                                                       |
| ------: | ----: | ------------: | --------: | ------------------------------- | ---------------------------------------------------------------------------------------------- |
|   +2.6% |   +12 | 99.1% → 98.9% | 454 → 466 | `next()`                        | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |
| removed |    -1 |   0.2% → 0.0% |     1 → 0 | `next()`                        | `com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl$XMLDeclDriver`                 |
|     new |    +1 |   0.0% → 0.2% |     0 → 1 | `scanChar(XMLScanner$NameType)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`                                     |

##### `hashCode()` (`java.lang.String`)

|  Change | Delta |            % | Samples | Callee                               | Location                                  |
| ------: | ----: | -----------: | ------: | ------------------------------------ | ----------------------------------------- |
| removed |    -1 | 20.0% → 0.0% |   1 → 0 | `endElement(String, String, String)` | `org.apache.tika.sax.XHTMLContentHandler` |

##### `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`)

|  Change | Delta |             % |   Samples | Callee                               | Location                                                                 |
| ------: | ----: | ------------: | --------: | ------------------------------------ | ------------------------------------------------------------------------ |
|   +1.7% |    +6 | 75.6% → 75.1% | 344 → 350 | `scanStartElement()`                 | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |
|     new |    +3 |   0.0% → 0.6% |     0 → 3 | `scanChar(XMLScanner$NameType)`      | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
|   +6.7% |    +2 |   6.6% → 6.9% |   30 → 32 | `scanContent(XMLString)`             | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
| removed |    -2 |   0.4% → 0.0% |     2 → 0 | `bufferContent()`                    | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
|  -66.7% |    -2 |   0.7% → 0.2% |     3 → 1 | `skipChar(int, XMLScanner$NameType)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |

##### `hash(Object)` (`java.util.HashMap`)

|  Change | Delta |             % | Samples | Callee                               | Location                                      |
| ------: | ----: | ------------: | ------: | ------------------------------------ | --------------------------------------------- |
|     new |    +8 |  0.0% → 53.3% |   0 → 8 | `hashCode()`                         | `javax.xml.namespace.QName`                   |
| removed |    -1 |  14.3% → 0.0% |   1 → 0 | `endElement(String, String, String)` | `org.apache.tika.sax.ContentHandlerDecorator` |
| +100.0% |    +1 | 14.3% → 13.3% |   1 → 2 | `hashCode()`                         | `org.apache.tika.mime.MediaType`              |
|  +25.0% |    +1 | 57.1% → 33.3% |   4 → 5 | `hashCode()`                         | `java.lang.String`                            |

##### `hashCode()` (`javax.xml.namespace.QName`)

| Change | Delta |             % | Samples | Callee       | Location           |
| -----: | ----: | ------------: | ------: | ------------ | ------------------ |
|    new |    +8 | 0.0% → 100.0% |   0 → 8 | `hashCode()` | `java.lang.String` |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

| Change | Delta |             % |   Samples | Callee                                              | Location                                                                 |
| -----: | ----: | ------------: | --------: | --------------------------------------------------- | ------------------------------------------------------------------------ |
| -34.8% |    -8 |   6.7% → 4.3% |   23 → 15 | `emptyElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractXMLDocumentParser`   |
|  -3.7% |    -6 | 46.8% → 44.3% | 161 → 155 | `scanAttribute(XMLAttributesImpl)`                  | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |
|  +8.5% |    +5 | 17.2% → 18.3% |   59 → 64 | `startElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`           |
| +16.7% |    +4 |   7.0% → 8.0% |   24 → 28 | `getURI(String)`                                    | `com.sun.org.apache.xerces.internal.util.NamespaceSupport`               |
| +20.0% |    +2 |   2.9% → 3.4% |   10 → 12 | `seekCloseOfStartTag()`                             | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `characters(char[], int, int)` (`com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`)

| Change | Delta |             % | Samples | Callee                         | Location                                                          |
| -----: | ----: | ------------: | ------: | ------------------------------ | ----------------------------------------------------------------- |
| +12.0% |    +3 | 96.2% → 90.3% | 25 → 28 | `characters(char[], int, int)` | `com.sun.org.apache.xml.internal.serializer.ToStream`             |
|    new |    +2 |   0.0% → 6.5% |   0 → 2 | `write(char[], int, int)`      | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered` |

##### `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`)

|  Change | Delta |             % | Samples | Callee                          | Location                                             |
| ------: | ----: | ------------: | ------: | ------------------------------- | ---------------------------------------------------- |
| +200.0% |    +4 | 50.0% → 66.7% |   2 → 6 | `newInvokeSpecial(Object)`      | `java.lang.invoke.DirectMethodHandle$Holder`         |
|     new |    +2 |  0.0% → 22.2% |   0 → 2 | `newInvokeSpecial(Object)`      | `java.lang.invoke.LambdaForm$DMH.0x00000080012c1800` |
| removed |    -1 |  25.0% → 0.0% |   1 → 0 | `checkCustomized(MethodHandle)` | `java.lang.invoke.Invokers`                          |

##### `newInvokeSpecial(Object)` (`java.lang.invoke.DirectMethodHandle$Holder`)

|  Change | Delta |             % | Samples | Callee     | Location                                                  |
| ------: | ----: | ------------: | ------: | ---------- | --------------------------------------------------------- |
| +300.0% |    +3 | 50.0% → 66.7% |   1 → 4 | `<init>()` | `org.apache.tika.parser.external.CompositeExternalParser` |
|     new |    +1 |  0.0% → 16.7% |   0 → 1 | `<init>()` | `org.apache.tika.parser.code.SourceCodeParser`            |

##### `read(InputStream)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`)

|  Change | Delta |              % | Samples | Callee                 | Location                                                      |
| ------: | ----: | -------------: | ------: | ---------------------- | ------------------------------------------------------------- |
| +300.0% |    +3 | 100.0% → 66.7% |   1 → 4 | `read(Document)`       | `org.apache.tika.parser.external.ExternalParsersConfigReader` |
|     new |    +1 |   0.0% → 16.7% |   0 → 1 | `parse(InputSource)`   | `com.sun.org.apache.xerces.internal.jaxp.DocumentBuilderImpl` |
|     new |    +1 |   0.0% → 16.7% |   0 → 1 | `getDocumentBuilder()` | `org.apache.tika.utils.XMLReaderUtils`                        |

##### `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`)

|  Change | Delta |      % | Samples | Callee              | Location                                                      |
| ------: | ----: | -----: | ------: | ------------------- | ------------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `read(InputStream)` | `org.apache.tika.parser.external.ExternalParsersConfigReader` |

##### `create(String, ServiceLoader)` (`org.apache.tika.parser.external.ExternalParsersFactory`)

|  Change | Delta |      % | Samples | Callee          | Location                                                 |
| ------: | ----: | -----: | ------: | --------------- | -------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `create(URL[])` | `org.apache.tika.parser.external.ExternalParsersFactory` |

##### `create(ServiceLoader)` (`org.apache.tika.parser.external.ExternalParsersFactory`)

|  Change | Delta |      % | Samples | Callee                          | Location                                                 |
| ------: | ----: | -----: | ------: | ------------------------------- | -------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `create(String, ServiceLoader)` | `org.apache.tika.parser.external.ExternalParsersFactory` |

##### `create()` (`org.apache.tika.parser.external.ExternalParsersFactory`)

|  Change | Delta |      % | Samples | Callee                  | Location                                                 |
| ------: | ----: | -----: | ------: | ----------------------- | -------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `create(ServiceLoader)` | `org.apache.tika.parser.external.ExternalParsersFactory` |

##### `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`)

|  Change | Delta |      % | Samples | Callee     | Location                                                 |
| ------: | ----: | -----: | ------: | ---------- | -------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `create()` | `org.apache.tika.parser.external.ExternalParsersFactory` |

##### `<init>()` (`org.apache.tika.parser.external.CompositeExternalParser`)

|  Change | Delta |      % | Samples | Callee                      | Location                                                  |
| ------: | ----: | -----: | ------: | --------------------------- | --------------------------------------------------------- |
| +500.0% |    +5 | 100.0% |   1 → 6 | `<init>(MediaTypeRegistry)` | `org.apache.tika.parser.external.CompositeExternalParser` |

##### `addAttribute(String, String, String, String, String)` (`org.xml.sax.helpers.AttributesImpl`)

| Change | Delta |            % | Samples | Callee                | Location                             |
| -----: | ----: | -----------: | ------: | --------------------- | ------------------------------------ |
|    new |   +11 | 0.0% → 91.7% |  0 → 11 | `ensureCapacity(int)` | `org.xml.sax.helpers.AttributesImpl` |

##### `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`)

|  Change | Delta |              % | Samples | Callee                            | Location                        |
| ------: | ----: | -------------: | ------: | --------------------------------- | ------------------------------- |
| +125.0% |    +5 | 80.0% → 100.0% |   4 → 9 | `newInstance(Object[])`           | `java.lang.reflect.Constructor` |
| removed |    -1 |   20.0% → 0.0% |   1 → 0 | `getDeclaredConstructor(Class[])` | `java.lang.Class`               |

##### `characters(char[], int, int)` (`org.apache.tika.sax.SecureContentHandler`)

| Change | Delta |      % | Samples | Callee                         | Location                                      |
| -----: | ----: | -----: | ------: | ------------------------------ | --------------------------------------------- |
| +14.8% |    +4 | 100.0% | 27 → 31 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ElementMappingContentHandler`)

|  Change | Delta |             % | Samples | Callee        | Location            |
| ------: | ----: | ------------: | ------: | ------------- | ------------------- |
| +200.0% |    +4 | 20.0% → 42.9% |   2 → 6 | `get(Object)` | `java.util.HashMap` |

##### `normalize(MediaType)` (`org.apache.tika.mime.MediaTypeRegistry`)

| Change | Delta |            % | Samples | Callee                   | Location                         |
| -----: | ----: | -----------: | ------: | ------------------------ | -------------------------------- |
|    new |    +4 | 0.0% → 66.7% |   0 → 4 | `<init>(MediaType, Map)` | `org.apache.tika.mime.MediaType` |

##### `getSupportedTypes(ParseContext)` (`org.apache.tika.parser.CompositeParser`)

| Change | Delta |             % | Samples | Callee                     | Location                                 |
| -----: | ----: | ------------: | ------: | -------------------------- | ---------------------------------------- |
| +36.4% |    +4 | 61.1% → 68.2% | 11 → 15 | `getParsers(ParseContext)` | `org.apache.tika.parser.DefaultParser`   |
| +14.3% |    +2 | 77.8% → 72.7% | 14 → 16 | `getParsers(ParseContext)` | `org.apache.tika.parser.CompositeParser` |

##### `getParser(Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`)

|  Change | Delta |              % | Samples | Callee                     | Location                                 |
| ------: | ----: | -------------: | ------: | -------------------------- | ---------------------------------------- |
|  +37.5% |    +6 | 88.9% → 100.0% | 16 → 22 | `getParsers(ParseContext)` | `org.apache.tika.parser.CompositeParser` |
| removed |    -2 |   11.1% → 0.0% |   2 → 0 | `getParsers(ParseContext)` | `org.apache.tika.parser.DefaultParser`   |

##### `lambda$new$0(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`)

|  Change | Delta |             % | Samples | Callee                                             | Location                                 |
| ------: | ----: | ------------: | ------: | -------------------------------------------------- | ---------------------------------------- |
| removed |   -30 | 100.0% → 0.0% |  30 → 0 | `access$101(SafeContentHandler, char[], int, int)` | `org.apache.tika.sax.SafeContentHandler` |

##### `access$101(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`)

|  Change | Delta |             % | Samples | Callee                                  | Location                                      |
| ------: | ----: | ------------: | ------: | --------------------------------------- | --------------------------------------------- |
| removed |   -30 | 100.0% → 0.0% |  30 → 0 | `characters(char[], int, int)`          | `org.apache.tika.sax.ContentHandlerDecorator` |
|     new |    +3 | 0.0% → 100.0% |   0 → 3 | `ignorableWhitespace(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`)

|  Change | Delta |             % | Samples | Callee                                                                       | Location                                                   |
| ------: | ----: | ------------: | ------: | ---------------------------------------------------------------------------- | ---------------------------------------------------------- |
|  -30.8% |   -12 | 79.6% → 84.4% | 39 → 27 | `scanLiteral(int, XMLString, boolean)`                                       | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |
| removed |    -3 |   6.1% → 0.0% |   3 → 0 | `normalizeNewlines(short, XMLString, boolean, boolean, XMLScanner$NameType)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `endElement(String, String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`)

|  Change | Delta |             % | Samples | Callee                                   | Location                                             |
| ------: | ----: | ------------: | ------: | ---------------------------------------- | ---------------------------------------------------- |
|  -54.5% |    -6 | 36.7% → 29.4% |  11 → 5 | `endElement(String, String, String)`     | `org.apache.tika.sax.ElementMappingContentHandler`   |
| removed |    -3 |  10.0% → 0.0% |   3 → 0 | `needsCompleteFiltering(String, String)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler` |
|  -28.6% |    -2 | 23.3% → 29.4% |   7 → 5 | `endParagraph()`                         | `org.apache.tika.parser.odf.OpenDocumentBodyHandler` |
|     new |    +2 |  0.0% → 11.8% |   0 → 2 | `endList()`                              | `org.apache.tika.parser.odf.OpenDocumentBodyHandler` |
| removed |    -1 |   3.3% → 0.0% |   1 → 0 | `pop()`                                  | `java.util.Stack`                                    |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`)

| Change | Delta |      % |  Samples | Callee                                                       | Location                                  |
| -----: | ----: | -----: | -------: | ------------------------------------------------------------ | ----------------------------------------- |
| -12.4% |   -13 | 100.0% | 105 → 92 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.AutoDetectParser` |

##### `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`)

| Change | Delta |      % |  Samples | Callee                                                       | Location                                  |
| -----: | ----: | -----: | -------: | ------------------------------------------------------------ | ----------------------------------------- |
| -12.4% |   -13 | 100.0% | 105 → 92 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.DelegatingParser` |

##### `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)

| Change | Delta |      % |  Samples | Callee                                                          | Location                                                     |
| -----: | ----: | -----: | -------: | --------------------------------------------------------------- | ------------------------------------------------------------ |
| -12.4% |   -13 | 100.0% | 105 → 92 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` | `org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor` |

##### `endElement(String, String, String)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`)

| Change | Delta |      % | Samples | Callee                               | Location                                      |
| -----: | ----: | -----: | ------: | ------------------------------------ | --------------------------------------------- |
| -43.3% |   -13 | 100.0% | 30 → 17 | `endElement(String, String, String)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `scanLiteral(int, XMLString, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |            % | Samples | Callee                        | Location                                                   |
| -----: | ----: | -----------: | ------: | ----------------------------- | ---------------------------------------------------------- |
| +50.0% |    +1 | 5.1% → 11.1% |   2 → 3 | `load(int, boolean, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`)

|  Change | Delta |             % | Samples | Callee               | Location                   |
| ------: | ----: | ------------: | ------: | -------------------- | -------------------------- |
| removed |   -46 |  54.1% → 0.0% |  46 → 0 | `toLowerCase(int)`   | `java.lang.Character`      |
|  -38.5% |   -10 | 30.6% → 21.9% | 26 → 16 | `lookingAt()`        | `java.util.regex.Matcher`  |
|  +60.0% |    +3 |  5.9% → 11.0% |   5 → 8 | `region(int, int)`   | `java.util.regex.Matcher`  |
|     new |    +2 |   0.0% → 2.7% |   0 → 2 | `decode(ByteBuffer)` | `java.nio.charset.Charset` |
|     new |    +2 |   0.0% → 2.7% |   0 → 2 | `wrap(byte[])`       | `java.nio.ByteBuffer`      |

##### `endElement(String, String, String)` (`org.apache.tika.sax.ContentHandlerDecorator`)

|  Change | Delta |             % | Samples | Callee                               | Location                                                              |
| ------: | ----: | ------------: | ------: | ------------------------------------ | --------------------------------------------------------------------- |
|  -43.3% |   -13 | 93.8% → 77.3% | 30 → 17 | `endElement(String, String, String)` | `org.apache.tika.parser.odf.NSNormalizerContentHandler`               |
|  -41.4% |   -12 | 90.6% → 77.3% | 29 → 17 | `endElement(String, String, String)` | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                  |
|  +40.0% |    +2 | 15.6% → 31.8% |   5 → 7 | `endElement(String, String, String)` | `org.apache.tika.sax.ContentHandlerDecorator`                         |
| removed |    -1 |   3.1% → 0.0% |   1 → 0 | `isTextNode(String, String)`         | `org.apache.tika.parser.odf.OpenDocumentBodyHandler`                  |
|  +25.0% |    +1 | 12.5% → 22.7% |   4 → 5 | `endElement(String, String, String)` | `com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl` |

##### `lookingAt()` (`java.util.regex.Matcher`)

| Change | Delta |      % | Samples | Callee            | Location                  |
| -----: | ----: | -----: | ------: | ----------------- | ------------------------- |
| -38.5% |   -10 | 100.0% | 26 → 16 | `match(int, int)` | `java.util.regex.Matcher` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`)

| Change | Delta |             % | Samples | Callee                                                                 | Location                                   |
| -----: | ----: | ------------: | ------: | ---------------------------------------------------------------------- | ------------------------------------------ |
| -53.3% |    -8 | 51.7% → 36.8% |  15 → 7 | `endDocument()`                                                        | `org.apache.tika.sax.XHTMLContentHandler`  |
| -10.0% |    -1 | 34.5% → 47.4% |  10 → 9 | `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.image.ImageParser` |
| -25.0% |    -1 | 13.8% → 15.8% |   4 → 3 | `getSupportedTypes(ParseContext)`                                      | `org.apache.tika.parser.CompositeParser`   |

##### `endElement(QName, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

| Change | Delta |      % | Samples | Callee                               | Location                                      |
| -----: | ----: | -----: | ------: | ------------------------------------ | --------------------------------------------- |
| -29.0% |    -9 | 100.0% | 31 → 22 | `endElement(String, String, String)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.SafeContentHandler`)

| Change | Delta |             % | Samples | Callee                                             | Location                                      |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | --------------------------------------------- |
| -40.0% |    -6 | 62.5% → 56.3% |  15 → 9 | `isInvalid(String)`                                | `org.apache.tika.sax.SafeContentHandler`      |
| -25.0% |    -2 | 33.3% → 37.5% |   8 → 6 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `match(int, int)` (`java.util.regex.Matcher`)

|  Change | Delta |             % | Samples | Callee                              | Location                                  |
| ------: | ----: | ------------: | ------: | ----------------------------------- | ----------------------------------------- |
|  -16.7% |    -2 | 46.2% → 55.6% | 12 → 10 | `match(Matcher, int, CharSequence)` | `java.util.regex.Pattern$BmpCharProperty` |
| removed |    -1 |   3.8% → 0.0% |   1 → 0 | `match(Matcher, int, CharSequence)` | `java.util.regex.Pattern$Branch`          |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.microsoft.WMFParser`)

| Change | Delta |              % | Samples | Callee                | Location                                    |
| -----: | ----: | -------------: | ------: | --------------------- | ------------------------------------------- |
| -41.7% |    -5 | 80.0% → 100.0% |  12 → 7 | `<init>(InputStream)` | `org.apache.poi.hwmf.usermodel.HwmfPicture` |

##### `lazyEndHead(boolean)` (`org.apache.tika.sax.XHTMLContentHandler`)

| Change | Delta |             % | Samples | Callee                                             | Location                                 |
| -----: | ----: | ------------: | ------: | -------------------------------------------------- | ---------------------------------------- |
| -46.7% |    -7 | 88.2% → 88.9% |  15 → 8 | `startElement(String, String, String, Attributes)` | `org.apache.tika.sax.SafeContentHandler` |

##### `emptyElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractXMLDocumentParser`)

| Change | Delta |             % | Samples | Callee                                              | Location                                                       |
| -----: | ----: | ------------: | ------: | --------------------------------------------------- | -------------------------------------------------------------- |
| -71.4% |    -5 | 30.4% → 13.3% |   7 → 2 | `endElement(QName, Augmentations)`                  | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |
| -18.8% |    -3 | 69.6% → 86.7% | 16 → 13 | `startElement(QName, XMLAttributes, Augmentations)` | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser` |

##### `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

|  Change | Delta |             % | Samples | Callee                                                                                           | Location                                                                 |
| ------: | ----: | ------------: | ------: | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
|  -33.3% |   -16 | 29.8% → 20.5% | 48 → 32 | `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLScanner`                     |
| removed |    -4 |   2.5% → 0.0% |   4 → 0 | `getString()`                                                                                    | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |
|  +40.0% |    +2 |   3.1% → 4.5% |   5 → 7 | `addAttributeNS(QName, String, String)`                                                          | `com.sun.org.apache.xerces.internal.util.XMLAttributesImpl`              |
| +100.0% |    +1 |   0.6% → 1.3% |   1 → 2 | `skipSpaces()`                                                                                   | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |

##### `getTextLength()` (`java.util.regex.Matcher`)

|  Change | Delta |             % | Samples | Callee     | Location           |
| ------: | ----: | ------------: | ------: | ---------- | ------------------ |
| removed |    -5 | 100.0% → 0.0% |   5 → 0 | `length()` | `java.lang.String` |

##### `write(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`)

|  Change | Delta |            % | Samples | Callee          | Location                                                          |
| ------: | ----: | -----------: | ------: | --------------- | ----------------------------------------------------------------- |
| removed |    -1 | 12.5% → 0.0% |   1 → 0 | `flushBuffer()` | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered` |

##### `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

|  Change | Delta |            % | Samples | Callee                                               | Location                                                          |
| ------: | ----: | -----------: | ------: | ---------------------------------------------------- | ----------------------------------------------------------------- |
|  -71.4% |    -5 | 28.0% → 9.5% |   7 → 2 | `write(char[], int, int)`                            | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered` |
|  -33.3% |    -1 | 12.0% → 9.5% |   3 → 2 | `processDirty(char[], int, int, char, int, boolean)` | `com.sun.org.apache.xml.internal.serializer.ToStream`             |
| removed |    -1 |  4.0% → 0.0% |   1 → 0 | `isCharacterInC0orC1Range(char)`                     | `com.sun.org.apache.xml.internal.serializer.ToStream`             |

##### `get(Object)` (`java.util.HashMap`)

| Change | Delta |      % | Samples | Callee            | Location            |
| -----: | ----: | -----: | ------: | ----------------- | ------------------- |
| -20.0% |    -4 | 100.0% | 20 → 16 | `getNode(Object)` | `java.util.HashMap` |

##### `getEntry(String)` (`java.util.zip.ZipFile`)

|  Change | Delta |            % | Samples | Callee                                   | Location                       |
| ------: | ----: | -----------: | ------: | ---------------------------------------- | ------------------------------ |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `getEntryPos(String, boolean, ZipCoder)` | `java.util.zip.ZipFile$Source` |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `getZipEntry(String, int)`               | `java.util.zip.ZipFile`        |

##### `getResource(String, boolean)` (`jdk.internal.loader.URLClassPath$JarLoader`)

|  Change | Delta |            % | Samples | Callee                                     | Location                                     |
| ------: | ----: | -----------: | ------: | ------------------------------------------ | -------------------------------------------- |
| removed |    -2 | 66.7% → 0.0% |   2 → 0 | `getJarEntry(String)`                      | `java.util.jar.JarFile`                      |
| removed |    -1 | 33.3% → 0.0% |   1 → 0 | `checkResource(String, boolean, JarEntry)` | `jdk.internal.loader.URLClassPath$JarLoader` |

##### `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`)

|  Change | Delta |             % | Samples | Callee                   | Location                                                                         |
| ------: | ----: | ------------: | ------: | ------------------------ | -------------------------------------------------------------------------------- |
| +200.0% |    +2 | 12.5% → 60.0% |   1 → 3 | `read(byte[], int, int)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream` |

##### `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |      % | Samples | Callee                   | Location                                                |
| -----: | ----: | -----: | ------: | ------------------------ | ------------------------------------------------------- |
| -37.5% |    -3 | 100.0% |   8 → 5 | `read(char[], int, int)` | `com.sun.org.apache.xerces.internal.impl.io.UTF8Reader` |

##### `ignorableWhitespace(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

|  Change | Delta |            % | Samples | Callee                         | Location                                              |
| ------: | ----: | -----------: | ------: | ------------------------------ | ----------------------------------------------------- |
| removed |    -3 | 75.0% → 0.0% |   3 → 0 | `characters(char[], int, int)` | `com.sun.org.apache.xml.internal.serializer.ToStream` |

##### `endDocument()` (`org.apache.tika.sax.XHTMLContentHandler`)

| Change | Delta |      % | Samples | Callee                 | Location                                  |
| -----: | ----: | -----: | ------: | ---------------------- | ----------------------------------------- |
| -53.3% |    -8 | 100.0% |  15 → 7 | `lazyEndHead(boolean)` | `org.apache.tika.sax.XHTMLContentHandler` |

##### `eval(byte[])` (`org.apache.tika.mime.MagicMatch`)

|  Change | Delta |             % | Samples | Callee                          | Location                                                                 |
| ------: | ----: | ------------: | ------: | ------------------------------- | ------------------------------------------------------------------------ |
|  -14.1% |   -12 | 94.4% → 88.0% | 85 → 73 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.MagicDetector`                                   |
| +100.0% |    +4 |   4.4% → 9.6% |   4 → 8 | `get()`                         | `org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.mime.MimeTypes`)

|  Change | Delta |             % | Samples | Callee                          | Location                                                 |
| ------: | ----: | ------------: | ------: | ------------------------------- | -------------------------------------------------------- |
|   -4.3% |    -4 | 95.9% → 98.9% | 94 → 90 | `getMimeType(byte[])`           | `org.apache.tika.mime.MimeTypes`                         |
| removed |    -2 |   2.0% → 0.0% |   2 → 0 | `getMimeType(String)`           | `org.apache.tika.mime.MimeTypes`                         |
| removed |    -2 |   2.0% → 0.0% |   2 → 0 | `<init>(String)`                | `java.net.URI`                                           |
|     new |    +1 |   0.0% → 1.1% |   0 → 1 | `detect(InputStream, Metadata)` | `org.apache.tika.detect.zip.DefaultZipContainerDetector` |

##### `endElement(String, String, String)` (`org.apache.tika.sax.ElementMappingContentHandler`)

| Change | Delta |             % | Samples | Callee                               | Location                                      |
| -----: | ----: | ------------: | ------: | ------------------------------------ | --------------------------------------------- |
| -62.5% |    -5 | 72.7% → 60.0% |   8 → 3 | `get(Object)`                        | `java.util.HashMap`                           |
| -33.3% |    -1 | 27.3% → 40.0% |   3 → 2 | `endElement(String, String, String)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `isInvalid(String)` (`org.apache.tika.sax.SafeContentHandler`)

|  Change | Delta |           % | Samples | Callee           | Location                                  |
| ------: | ----: | ----------: | ------: | ---------------- | ----------------------------------------- |
| removed |    -1 | 6.7% → 0.0% |   1 → 0 | `isInvalid(int)` | `org.apache.tika.sax.XHTMLContentHandler` |

##### `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`)

| Change | Delta |             % | Samples | Callee                                     | Location                                                  |
| -----: | ----: | ------------: | ------: | ------------------------------------------ | --------------------------------------------------------- |
|  -7.1% |    -7 | 97.0% → 94.8% | 98 → 91 | `detect(InputStream, Metadata)`            | `org.apache.tika.mime.MimeTypes`                          |
|    new |    +1 |   0.0% → 1.0% |   0 → 1 | `detect(InputStream, Metadata)`            | `org.apache.tika.detect.microsoft.POIFSContainerDetector` |
|    new |    +1 |   0.0% → 1.0% |   0 → 1 | `isSpecializationOf(MediaType, MediaType)` | `org.apache.tika.mime.MediaTypeRegistry`                  |

##### `<init>(InputStream)` (`org.apache.poi.hwmf.usermodel.HwmfPicture`)

|  Change | Delta |             % | Samples | Callee                                     | Location                                                   |
| ------: | ----: | ------------: | ------: | ------------------------------------------ | ---------------------------------------------------------- |
| removed |    -3 |  25.0% → 0.0% |   3 → 0 | `readShort()`                              | `org.apache.poi.util.LittleEndianInputStream`              |
| +100.0% |    +2 | 16.7% → 57.1% |   2 → 4 | `init(LittleEndianInputStream, long, int)` | `org.apache.poi.hwmf.record.HwmfDraw$WmfPolygon`           |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `<clinit>()`                               | `org.apache.poi.hwmf.record.HwmfRecordType`                |
| removed |    -1 |   8.3% → 0.0% |   1 → 0 | `readUInt()`                               | `org.apache.poi.util.LittleEndianInputStream`              |
| +100.0% |    +1 |  8.3% → 28.6% |   1 → 2 | `init(LittleEndianInputStream, long, int)` | `org.apache.poi.hwmf.record.HwmfMisc$WmfCreatePenIndirect` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

Common call stack: `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| +566.7% |   +17 | 0.4% → 2.9% |  3 → 20 | `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`) ← `eval(byte[])` (`org.apache.tika.mime.MagicMatch`) ← `eval(byte[])` (`org.apache.tika.mime.Magic`) ← `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|     new |   +16 | 0.0% → 2.3% |  0 → 16 | `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` (`org.apache.tika.sax.SecureContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `access$001(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`) ← `lambda$charactersOutput$0(char[], int, int)` ← `write(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler$$Lambda`) ← `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.sax.XHTMLContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) |
| +750.0% |   +15 | 0.3% → 2.4% |  2 → 17 | `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`) ← `eval(byte[])` (`org.apache.tika.mime.MagicMatch`) ← `eval(byte[])` (`org.apache.tika.mime.Magic`) ← `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| +220.0% |   +11 | 0.7% → 2.3% |  5 → 16 | `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +9 | 0.0% → 1.3% |   0 → 9 | `ensureCapacity(int)` (`org.xml.sax.helpers.AttributesImpl`) ← `addAttribute(String, String, String, String, String)` ← `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`) ← `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `startElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| +114.3% |    +8 | 1.0% → 2.2% |  7 → 15 | `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  +66.7% |    +6 | 1.3% → 2.2% |  9 → 15 | `addValue(int, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`) ← `addValue(XMLSecurityManager$Limit, String, int)` ← `checkLimit(XMLSecurityManager$Limit, Entity$ScannedEntity, int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanQName(QName, XMLScanner$NameType)` ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  +33.3% |    +5 | 2.2% → 2.9% | 15 → 20 | `hash(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`) ← `addSymbol(char[], int, int)` ← `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|     new |    +5 | 0.0% → 0.7% |   0 → 5 | `reset()` (`java.util.regex.Matcher`) ← `region(int, int)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`) ← `eval(byte[])` (`org.apache.tika.mime.MagicMatch`) ← `eval(byte[])` (`org.apache.tika.mime.Magic`) ← `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|  +26.7% |    +4 | 2.2% → 2.7% | 15 → 19 | `skipString(String)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  +16.0% |    +4 | 3.6% → 4.2% | 25 → 29 | `scanContent(XMLString)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |    +4 | 0.0% → 0.6% |   0 → 4 | `get()` (`org.apache.commons.io.input.UnsynchronizedByteArrayInputStream$Builder`) ← `eval(byte[])` (`org.apache.tika.mime.MagicMatch`) ← `eval(byte[])` (`org.apache.tika.mime.Magic`) ← `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +4 | 0.0% → 0.6% |   0 → 4 | `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`) ← `eval(byte[])` (`org.apache.tika.mime.MagicMatch`) ← `eval(byte[])` (`org.apache.tika.mime.MinShouldMatchClause`) ← `eval(byte[])` (`org.apache.tika.mime.Magic`) ← `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|  +50.0% |    +3 | 0.9% → 1.3% |   6 → 9 | `skipSpaces()` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `seekCloseOfStartTag()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  +13.0% |    +3 | 3.3% → 3.7% | 23 → 26 | `getURI(String)` (`com.sun.org.apache.xerces.internal.util.NamespaceSupport`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  +27.3% |    +3 | 1.6% → 2.0% | 11 → 14 | `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| +100.0% |    +3 | 0.4% → 0.9% |   3 → 6 | `startElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  +25.0% |    +3 | 1.7% → 2.2% | 12 → 15 | `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`) ← `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| +300.0% |    +3 | 0.1% → 0.6% |   1 → 4 | `endElement(String, String, String)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `endElement(QName, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|     new |    +3 | 0.0% → 0.4% |   0 → 3 | `scanChar(XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

Common call stack: `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`

|  Change | Delta |           % | Samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------: | ----: | ----------: | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| removed |   -22 | 3.2% → 0.0% |  22 → 0 | `toLowerCase(int)` (`java.lang.Character`) ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`) ← `eval(byte[])` (`org.apache.tika.mime.MagicMatch`) ← `eval(byte[])` (`org.apache.tika.mime.Magic`) ← `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| removed |   -17 | 2.4% → 0.0% |  17 → 0 | `toLowerCase(int)` (`java.lang.Character`) ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`) ← `eval(byte[])` (`org.apache.tika.mime.MagicMatch`) ← `eval(byte[])` (`org.apache.tika.mime.Magic`) ← `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -35.3% |   -12 | 4.9% → 3.2% | 34 → 22 | `scanLiteral(int, XMLString, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| removed |    -9 | 1.3% → 0.0% |   9 → 0 | `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` (`org.apache.tika.sax.SecureContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `access$101(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`) ← `lambda$new$0(char[], int, int)` ← `write(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler$$Lambda`) ← `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.sax.XHTMLContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|  -28.6% |    -6 | 3.0% → 2.2% | 21 → 15 | `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`) ← `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `startElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -75.0% |    -6 | 1.1% → 0.3% |   8 → 2 | `match(int, int)` (`java.util.regex.Matcher`) ← `lookingAt()` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`) ← `eval(byte[])` (`org.apache.tika.mime.MagicMatch`) ← `eval(byte[])` (`org.apache.tika.mime.Magic`) ← `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -6 | 0.9% → 0.0% |   6 → 0 | `equals(Object)` (`javax.xml.namespace.QName`) ← `getNode(Object)` (`java.util.HashMap`) ← `get(Object)` ← `endElement(String, String, String)` (`org.apache.tika.sax.ElementMappingContentHandler`) ← `endElement(String, String, String)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`) ← `endElement(String, String, String)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `endElement(String, String, String)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`) ← `endElement(String, String, String)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `endElement(QName, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|  -46.2% |    -6 | 1.9% → 1.0% |  13 → 7 | `isInvalid(String)` (`org.apache.tika.sax.SafeContentHandler`) ← `startElement(String, String, String, Attributes)` ← `lazyEndHead(boolean)` (`org.apache.tika.sax.XHTMLContentHandler`) ← `endDocument()` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  -19.2% |    -5 | 3.7% → 3.0% | 26 → 21 | `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|  -83.3% |    -5 | 0.9% → 0.1% |   6 → 1 | `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`) ← `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`) ← `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `startElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|  -83.3% |    -5 | 0.9% → 0.1% |   6 → 1 | `addAttribute(String, String, String, String, String)` (`org.xml.sax.helpers.AttributesImpl`) ← `startElement(String, String, String, Attributes)` (`org.apache.tika.parser.odf.NSNormalizerContentHandler`) ← `startElement(String, String, String, Attributes)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `startElement(QName, XMLAttributes, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| removed |    -5 | 0.7% → 0.0% |   5 → 0 | `write(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`) ← `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` (`org.apache.tika.sax.SecureContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `access$101(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`) ← `lambda$new$0(char[], int, int)` ← `write(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler$$Lambda`) ← `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.sax.XHTMLContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                  |
|  -40.0% |    -4 | 1.4% → 0.9% |  10 → 6 | `hash(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`) ← `addSymbol(char[], int, int)` ← `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -4 | 0.6% → 0.0% |   4 → 0 | `toLowerCase(int)` (`java.lang.Character`) ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.MagicDetector`) ← `eval(byte[])` (`org.apache.tika.mime.MagicMatch`) ← `eval(byte[])` (`org.apache.tika.mime.MinShouldMatchClause`) ← `eval(byte[])` (`org.apache.tika.mime.Magic`) ← `getMimeType(byte[])` (`org.apache.tika.mime.MimeTypes`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| removed |    -4 | 0.6% → 0.0% |   4 → 0 | `getString()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| removed |    -3 | 0.4% → 0.0% |   3 → 0 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.microsoft.WMFParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|  -75.0% |    -3 | 0.6% → 0.1% |   4 → 1 | `addValue(int, String, int)` (`com.sun.org.apache.xerces.internal.utils.XMLLimitAnalyzer`) ← `addValue(XMLSecurityManager$Limit, String, int)` ← `checkLimit(XMLSecurityManager$Limit, Entity$ScannedEntity, int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -15.0% |    -3 | 2.9% → 2.4% | 20 → 17 | `addSymbol(char[], int, int)` (`com.sun.org.apache.xerces.internal.util.SymbolTable`) ← `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| removed |    -3 | 0.4% → 0.0% |   3 → 0 | `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` (`org.apache.tika.sax.SecureContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `access$101(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`) ← `lambda$new$0(char[], int, int)` ← `write(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler$$Lambda`) ← `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.sax.XHTMLContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `handleCharacter(char, String, XMLStringBuffer)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `scanEntityReference(XMLStringBuffer)` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) |
| removed |    -3 | 0.4% → 0.0% |   3 → 0 | `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `skipChar(int, XMLScanner$NameType)` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

# Native method sample profile diff

Collected 1,779 → 1,702 samples (-77 samples, -4.3%) in a 34.31s → 33.28s recording.

| Category         | Change | Delta |      % | Native method samples |
| ---------------- | -----: | ----: | -----: | --------------------: |
| Standard library |  -4.3% |   -77 | 100.0% |         1,779 → 1,702 |

`…` stands for omitted frames.

## Call tree

Call paths to the hottest and most changed functions.

```
├── 727 → 680 samples (40.9% → 40.0%) main(String[]) at org.apache.tika.cli.TikaCLI
│   └── 727 → 680 samples (40.9% → 40.0%) process(String)
│       ├── … 457 → 426 samples (25.7% → 25.0%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.CompositeParser
│       │   ├── … 357 → 346 samples (20.1% → 20.3%) handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil) at org.apache.tika.parser.odf.OpenDocumentParser
│       │   │   ├── … 251 → 247 samples (14.1% → 14.5%) loadStaticServiceProviders(Class, Collection) at org.apache.tika.config.ServiceLoader
│       │   │   │   ├── … 199 → 187 samples (11.2% → 11.0%) invokeExact_MT(Object, Object) at java.lang.invoke.Invokers$Holder
│       │   │   │   │   ├── 115 → 118 samples (6.5% → 6.9%) newInvokeSpecial(Object) at java.lang.invoke.DirectMethodHandle$Holder
│       │   │   │   │   │   └── 115 → 118 samples (6.5% → 6.9%) 2 more callees, led by (5.1% → 5.5%) <init>() at org.apache.tika.parser.external.CompositeExternalParser
│       │   │   │   │   └── 84 → 69 samples (4.7% → 4.1%) 2 more callees, led by (3.7% → 3.3%) newInvokeSpecial(Object) at java.lang.invoke.LambdaForm$DMH.0x00000080012c1800
│       │   │   │   └── 52 → 60 samples (2.9% → 3.5%) initialize(Map) at org.apache.tika.parser.ocr.TesseractOCRParser …
│       │   │   ├── … 86 → 89 samples (4.8% → 5.2%) scanDocument(boolean) at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl
│       │   │   │   ├── … 80 → 79 samples (4.5% → 4.6%) next() at com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver
│       │   │   │   │   ├── 44 → 48 samples (2.5% → 2.8%) scanStartElement() at com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl
│       │   │   │   │   │   ├── … 6 → 11 samples (0.3% → 0.6%, self 5.6% → 5.5% globally) inflateBytesBytes(long, byte[], int, int, byte[], int, int) at java.util.zip.Inflater
│       │   │   │   │   │   └── 38 → 37 samples (2.1% → 2.2%) 2 more callees, led by (2.1% → 2.0%) scanAttribute(XMLAttributesImpl)
│       │   │   │   │   └── 36 → 31 samples (2.0% → 1.8%) 4 more callees, led by (1.3% → 1.4%) skipChar(int, XMLScanner$NameType) at com.sun.org.apache.xerces.internal.impl.XMLEntityScanner
│       │   │   │   └── … 5 → 8 samples (0.3% → 0.5%) writeBytes(byte[], int, int, boolean) at java.io.FileOutputStream
│       │   │   └── 13 → 7 samples (0.7% → 0.4%) 3 more callees, led by (0.6% → 0.4%) detect(InputStream, Metadata) at org.apache.tika.detect.CompositeDetector
│       │   └── … 94 → 75 samples (5.3% → 4.4%) parse(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.image.AbstractImageParser
│       │       └── 94 → 75 samples (5.3% → 4.4%) extractMetadata(InputStream, ContentHandler, Metadata, ParseContext) at org.apache.tika.parser.image.ImageParser
│       │           ├── 30 → 21 samples (1.7% → 1.2%) close() at javax.imageio.stream.FileCacheImageInputStream
│       │           │   └── 30 → 21 samples (1.7% → 1.2%) dispose() at javax.imageio.stream.FileCacheImageInputStream$StreamDisposerRecord
│       │           │       ├── 17 samples (1.0%) delete() at java.io.File …
│       │           │       └── … 13 → 4 samples (0.7% → 0.2%) close0() at java.io.FileDescriptor
│       │           ├── … 21 → 17 samples (1.2% → 1.0%) createFile(Path, FileAttribute[]) at java.nio.file.Files
│       │           │   └── … 21 → 16 samples (1.2% → 0.9%) open0(long, int, int) at sun.nio.fs.UnixNativeDispatcher
│       │           ├── … 12 → 9 samples (0.7% → 0.5%, self 1.0% → 1.1% globally) writeBytes0(byte[], int, int) at java.io.RandomAccessFile
│       │           ├── 2 → 5 samples (0.1% → 0.3%) getWidth(int) at com.sun.imageio.plugins.png.PNGImageReader
│       │           ├── … 7 → 0 samples (0.4% → 0.0%) load(NativeLibraries$NativeLibraryImpl, String, boolean, boolean) at jdk.internal.loader.NativeLibraries
│       │           └── … 2 → 0 samples (0.1% → 0.0%, self 0.3% → 0.5% globally) seek0(long) at java.io.RandomAccessFile
│       └── … 257 → 241 samples (14.4% → 14.2%) invokeImpl(Object[]) at jdk.internal.reflect.DirectConstructorHandleAccessor
│           ├── 211 → 193 samples (11.9% → 11.3%) invokeExact_MT(Object, Object) at java.lang.invoke.Invokers$Holder
│           │   ├── 131 → 125 samples (7.4% → 7.3%) newInvokeSpecial(Object) at java.lang.invoke.DirectMethodHandle$Holder
│           │   │   └── 131 → 125 samples (7.4% → 7.3%) 2 more callees, led by (5.4%) <init>() at org.apache.tika.parser.external.CompositeExternalParser
│           │   ├── … 63 → 51 samples (3.5% → 3.0%, self 28.4% → 28.5% globally) forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean) at java.lang.ProcessImpl
│           │   └── 17 samples (1.0%) newInvokeSpecial(Object) at java.lang.invoke.LambdaForm$DMH.0x00000080012d1c00 …
│           └── 46 → 48 samples (2.6% → 2.8%) invokeExact_MT(Object, Object, Object) at java.lang.invoke.Invokers$Holder …
├── … 642 → 615 samples (36.1%) readBytes(byte[], int, int) at java.io.FileInputStream
├── … 408 → 403 samples (22.9% → 23.7%) waitForProcessExit0(long, boolean) at java.lang.ProcessHandleImpl
└── … 1 → 0 samples (0.1% → 0.0%, self 0.9% → 0.2% globally) readBytes0(byte[], int, int) at java.io.RandomAccessFile
```

## Hottest functions

### Self native method samples

#### Regressions

Functions with the largest increase in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

##### Standard library

|  Change | Delta |           % | Native method samples | Function                                                                        | Location                            |
| ------: | ----: | ----------: | --------------------: | ------------------------------------------------------------------------------- | ----------------------------------- |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `seek0(long)`                                                                   | `java.io.RandomAccessFile`          |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `writeBytes(byte[], int, int, boolean)`                                         | `java.io.FileOutputStream`          |
|  +11.8% |    +2 | 1.0% → 1.1% |               17 → 19 | `writeBytes0(byte[], int, int)`                                                 | `java.io.RandomAccessFile`          |
| +100.0% |    +2 | 0.1% → 0.2% |                 2 → 4 | `seek0(FileDescriptor, long)`                                                   | `sun.nio.ch.UnixFileDispatcherImpl` |
|     new |    +2 | 0.0% → 0.1% |                 0 → 2 | `clear0()`                                                                      | `java.lang.ref.Reference`           |
|     new |    +1 | 0.0% → 0.1% |                 0 → 1 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` | `java.lang.ClassLoader`             |
| +100.0% |    +1 |        0.1% |                 1 → 2 | `read0()`                                                                       | `java.io.RandomAccessFile`          |
|  +14.3% |    +1 | 0.4% → 0.5% |                 7 → 8 | `open0(String, int)`                                                            | `java.io.RandomAccessFile`          |
|  +33.3% |    +1 |        0.2% |                 3 → 4 | `read0(FileDescriptor, long, int)`                                              | `sun.nio.ch.UnixFileDispatcherImpl` |
| +100.0% |    +1 |        0.1% |                 1 → 2 | `isAlive0(long)`                                                                | `java.lang.ProcessHandleImpl`       |
|     new |    +1 | 0.0% → 0.1% |                 0 → 1 | `findBootstrapClass(String)`                                                    | `java.lang.ClassLoader`             |
|     new |    +1 | 0.0% → 0.1% |                 0 → 1 | `isAssignableFrom(Class)`                                                       | `java.lang.Class`                   |

#### Improvements

Functions with the largest decrease in samples collected within the function body, excluding callees. Categories account for at least 1.0% of self samples on the base or the current side.

##### Standard library

|  Change | Delta |             % | Native method samples | Function                                                                             | Location                              |
| ------: | ----: | ------------: | --------------------: | ------------------------------------------------------------------------------------ | ------------------------------------- |
|   -4.3% |   -28 |         36.2% |             644 → 616 | `readBytes(byte[], int, int)`                                                        | `java.io.FileInputStream`             |
|   -4.0% |   -20 | 28.4% → 28.5% |             505 → 485 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` | `java.lang.ProcessImpl`               |
|  -75.0% |   -12 |   0.9% → 0.2% |                16 → 4 | `readBytes0(byte[], int, int)`                                                       | `java.io.RandomAccessFile`            |
|  -61.5% |    -8 |   0.7% → 0.3% |                13 → 5 | `close0()`                                                                           | `java.io.FileDescriptor`              |
|   -7.0% |    -7 |   5.6% → 5.5% |              100 → 93 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)`                        | `java.util.zip.Inflater`              |
| removed |    -7 |   0.4% → 0.0% |                 7 → 0 | `load(NativeLibraries$NativeLibraryImpl, String, boolean, boolean)`                  | `jdk.internal.loader.NativeLibraries` |
|   -1.2% |    -5 | 22.9% → 23.7% |             408 → 403 | `waitForProcessExit0(long, boolean)`                                                 | `java.lang.ProcessHandleImpl`         |
|  -23.8% |    -5 |   1.2% → 0.9% |               21 → 16 | `open0(long, int, int)`                                                              | `sun.nio.fs.UnixNativeDispatcher`     |
| removed |    -2 |   0.1% → 0.0% |                 2 → 0 | `clone()`                                                                            | `java.lang.Object`                    |
| removed |    -1 |   0.1% → 0.0% |                 1 → 0 | `isArray()`                                                                          | `java.lang.Class`                     |
| removed |    -1 |   0.1% → 0.0% |                 1 → 0 | `getBooleanAttributes0(File)`                                                        | `java.io.UnixFileSystem`              |
| removed |    -1 |   0.1% → 0.0% |                 1 → 0 | `allocateInstance(Class)`                                                            | `jdk.internal.misc.Unsafe`            |
| removed |    -1 |   0.1% → 0.0% |                 1 → 0 | `end(long)`                                                                          | `java.util.zip.Inflater`              |

#### Callers

Callers with the largest change in contribution to each function's self samples. Inlining can make caller attribution imprecise.

##### `seek0(long)` (`java.io.RandomAccessFile`)

| Change | Delta |      % | Native method samples | Caller       | Location                   |
| -----: | ----: | -----: | --------------------: | ------------ | -------------------------- |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `seek(long)` | `java.io.RandomAccessFile` |

##### `writeBytes(byte[], int, int, boolean)` (`java.io.FileOutputStream`)

| Change | Delta |      % | Native method samples | Caller                    | Location                   |
| -----: | ----: | -----: | --------------------: | ------------------------- | -------------------------- |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `write(byte[], int, int)` | `java.io.FileOutputStream` |

##### `writeBytes0(byte[], int, int)` (`java.io.RandomAccessFile`)

| Change | Delta |      % | Native method samples | Caller                         | Location                   |
| -----: | ----: | -----: | --------------------: | ------------------------------ | -------------------------- |
| +11.8% |    +2 | 100.0% |               17 → 19 | `writeBytes(byte[], int, int)` | `java.io.RandomAccessFile` |

##### `seek0(FileDescriptor, long)` (`sun.nio.ch.UnixFileDispatcherImpl`)

|  Change | Delta |      % | Native method samples | Caller                       | Location                            |
| ------: | ----: | -----: | --------------------: | ---------------------------- | ----------------------------------- |
| +100.0% |    +2 | 100.0% |                 2 → 4 | `seek(FileDescriptor, long)` | `sun.nio.ch.UnixFileDispatcherImpl` |

##### `clear0()` (`java.lang.ref.Reference`)

| Change | Delta |             % | Native method samples | Caller    | Location                  |
| -----: | ----: | ------------: | --------------------: | --------- | ------------------------- |
|    new |    +2 | 0.0% → 100.0% |                 0 → 2 | `clear()` | `java.lang.ref.Reference` |

##### `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` (`java.lang.ClassLoader`)

| Change | Delta |             % | Native method samples | Caller                                                    | Location                |
| -----: | ----: | ------------: | --------------------: | --------------------------------------------------------- | ----------------------- |
|    new |    +1 | 0.0% → 100.0% |                 0 → 1 | `defineClass(String, byte[], int, int, ProtectionDomain)` | `java.lang.ClassLoader` |

##### `read0()` (`java.io.RandomAccessFile`)

|  Change | Delta |      % | Native method samples | Caller   | Location                   |
| ------: | ----: | -----: | --------------------: | -------- | -------------------------- |
| +100.0% |    +1 | 100.0% |                 1 → 2 | `read()` | `java.io.RandomAccessFile` |

##### `open0(String, int)` (`java.io.RandomAccessFile`)

| Change | Delta |      % | Native method samples | Caller              | Location                   |
| -----: | ----: | -----: | --------------------: | ------------------- | -------------------------- |
| +14.3% |    +1 | 100.0% |                 7 → 8 | `open(String, int)` | `java.io.RandomAccessFile` |

##### `read0(FileDescriptor, long, int)` (`sun.nio.ch.UnixFileDispatcherImpl`)

| Change | Delta |      % | Native method samples | Caller                            | Location                            |
| -----: | ----: | -----: | --------------------: | --------------------------------- | ----------------------------------- |
| +33.3% |    +1 | 100.0% |                 3 → 4 | `read(FileDescriptor, long, int)` | `sun.nio.ch.UnixFileDispatcherImpl` |

##### `isAlive0(long)` (`java.lang.ProcessHandleImpl`)

|  Change | Delta |      % | Native method samples | Caller              | Location                      |
| ------: | ----: | -----: | --------------------: | ------------------- | ----------------------------- |
| +100.0% |    +1 | 100.0% |                 1 → 2 | `getInternal(long)` | `java.lang.ProcessHandleImpl` |

##### `findBootstrapClass(String)` (`java.lang.ClassLoader`)

| Change | Delta |             % | Native method samples | Caller                             | Location                |
| -----: | ----: | ------------: | --------------------: | ---------------------------------- | ----------------------- |
|    new |    +1 | 0.0% → 100.0% |                 0 → 1 | `findBootstrapClassOrNull(String)` | `java.lang.ClassLoader` |

##### `isAssignableFrom(Class)` (`java.lang.Class`)

| Change | Delta |             % | Native method samples | Caller                                          | Location                               |
| -----: | ----: | ------------: | --------------------: | ----------------------------------------------- | -------------------------------------- |
|    new |    +1 | 0.0% → 100.0% |                 0 → 1 | `loadStaticServiceProviders(Class, Collection)` | `org.apache.tika.config.ServiceLoader` |

##### `readBytes(byte[], int, int)` (`java.io.FileInputStream`)

| Change | Delta |      % | Native method samples | Caller                   | Location                  |
| -----: | ----: | -----: | --------------------: | ------------------------ | ------------------------- |
|  -4.3% |   -28 | 100.0% |             644 → 616 | `read(byte[], int, int)` | `java.io.FileInputStream` |

##### `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`)

| Change | Delta |      % | Native method samples | Caller                                                                      | Location                |
| -----: | ----: | -----: | --------------------: | --------------------------------------------------------------------------- | ----------------------- |
|  -4.0% |   -20 | 100.0% |             505 → 485 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` | `java.lang.ProcessImpl` |

##### `readBytes0(byte[], int, int)` (`java.io.RandomAccessFile`)

| Change | Delta |      % | Native method samples | Caller                        | Location                   |
| -----: | ----: | -----: | --------------------: | ----------------------------- | -------------------------- |
| -75.0% |   -12 | 100.0% |                16 → 4 | `readBytes(byte[], int, int)` | `java.io.RandomAccessFile` |

##### `close0()` (`java.io.FileDescriptor`)

| Change | Delta |      % | Native method samples | Caller    | Location                 |
| -----: | ----: | -----: | --------------------: | --------- | ------------------------ |
| -61.5% |    -8 | 100.0% |                13 → 5 | `close()` | `java.io.FileDescriptor` |

##### `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`)

| Change | Delta |      % | Native method samples | Caller                      | Location                 |
| -----: | ----: | -----: | --------------------: | --------------------------- | ------------------------ |
|  -7.0% |    -7 | 100.0% |              100 → 93 | `inflate(byte[], int, int)` | `java.util.zip.Inflater` |

##### `load(NativeLibraries$NativeLibraryImpl, String, boolean, boolean)` (`jdk.internal.loader.NativeLibraries`)

|  Change | Delta |             % | Native method samples | Caller   | Location                                                |
| ------: | ----: | ------------: | --------------------: | -------- | ------------------------------------------------------- |
| removed |    -7 | 100.0% → 0.0% |                 7 → 0 | `open()` | `jdk.internal.loader.NativeLibraries$NativeLibraryImpl` |

##### `waitForProcessExit0(long, boolean)` (`java.lang.ProcessHandleImpl`)

| Change | Delta |      % | Native method samples | Caller  | Location                        |
| -----: | ----: | -----: | --------------------: | ------- | ------------------------------- |
|  -1.2% |    -5 | 100.0% |             408 → 403 | `run()` | `java.lang.ProcessHandleImpl$1` |

##### `open0(long, int, int)` (`sun.nio.fs.UnixNativeDispatcher`)

| Change | Delta |      % | Native method samples | Caller                     | Location                          |
| -----: | ----: | -----: | --------------------: | -------------------------- | --------------------------------- |
| -23.8% |    -5 | 100.0% |               21 → 16 | `open(UnixPath, int, int)` | `sun.nio.fs.UnixNativeDispatcher` |

##### `clone()` (`java.lang.Object`)

|  Change | Delta |            % | Native method samples | Caller           | Location                                                            |
| ------: | ----: | -----------: | --------------------: | ---------------- | ------------------------------------------------------------------- |
| removed |    -1 | 50.0% → 0.0% |                 1 → 0 | `getMIMETypes()` | `javax.imageio.spi.ImageReaderWriterSpi`                            |
| removed |    -1 | 50.0% → 0.0% |                 1 → 0 | `values()`       | `com.sun.org.apache.xerces.internal.utils.XMLSecurityManager$Limit` |

##### `isArray()` (`java.lang.Class`)

|  Change | Delta |             % | Native method samples | Caller                        | Location                       |
| ------: | ----: | ------------: | --------------------: | ----------------------------- | ------------------------------ |
| removed |    -1 | 100.0% → 0.0% |                 1 → 0 | `isTypeVisible(Class, Class)` | `sun.invoke.util.VerifyAccess` |

##### `getBooleanAttributes0(File)` (`java.io.UnixFileSystem`)

|  Change | Delta |             % | Native method samples | Caller                            | Location                 |
| ------: | ----: | ------------: | --------------------: | --------------------------------- | ------------------------ |
| removed |    -1 | 100.0% → 0.0% |                 1 → 0 | `hasBooleanAttributes(File, int)` | `java.io.UnixFileSystem` |

##### `allocateInstance(Class)` (`jdk.internal.misc.Unsafe`)

|  Change | Delta |             % | Native method samples | Caller                     | Location                              |
| ------: | ----: | ------------: | --------------------: | -------------------------- | ------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |                 1 → 0 | `allocateInstance(Object)` | `java.lang.invoke.DirectMethodHandle` |

##### `end(long)` (`java.util.zip.Inflater`)

|  Change | Delta |             % | Native method samples | Caller  | Location                                    |
| ------: | ----: | ------------: | --------------------: | ------- | ------------------------------------------- |
| removed |    -1 | 100.0% → 0.0% |                 1 → 0 | `run()` | `java.util.zip.Inflater$InflaterZStreamRef` |

### Total native method samples

#### Regressions

Functions with the largest increase in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

|  Change | Delta |           % | Native method samples | Function                                           | Location                                                           |
| ------: | ----: | ----------: | --------------------: | -------------------------------------------------- | ------------------------------------------------------------------ |
|  +10.3% |   +10 | 5.5% → 6.3% |              97 → 107 | `initialize(Map)`                                  | `org.apache.tika.parser.ocr.TesseractOCRParser`                    |
|     new |    +8 | 0.0% → 0.5% |                 0 → 8 | `access$001(SafeContentHandler, char[], int, int)` | `org.apache.tika.sax.SafeContentHandler`                           |
|     new |    +8 | 0.0% → 0.5% |                 0 → 8 | `lambda$charactersOutput$0(char[], int, int)`      | `org.apache.tika.sax.SafeContentHandler`                           |
|  +23.8% |    +5 | 1.2% → 1.5% |               21 → 26 | `scanQName(QName, XMLScanner$NameType)`            | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`         |
|   +9.1% |    +4 | 2.5% → 2.8% |               44 → 48 | `scanStartElement()`                               | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |
|  +22.2% |    +4 | 1.0% → 1.3% |               18 → 22 | `readUntil(long)`                                  | `javax.imageio.stream.FileCacheImageInputStream`                   |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `seek0(long)`                                      | `java.io.RandomAccessFile`                                         |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `seek(long)`                                       | `java.io.RandomAccessFile`                                         |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `writeBytes(byte[], int, int, boolean)`            | `java.io.FileOutputStream`                                         |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `write(byte[], int, int)`                          | `java.io.FileOutputStream`                                         |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `implWrite(byte[], int, int)`                      | `java.io.BufferedOutputStream`                                     |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `write(byte[], int, int)`                          | `java.io.BufferedOutputStream`                                     |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `implWrite(byte[], int, int)`                      | `java.io.PrintStream`                                              |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `write(byte[], int, int)`                          | `java.io.PrintStream`                                              |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `flushBuffer()`                                    | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`  |
|  +44.4% |    +4 | 0.5% → 0.8% |                9 → 13 | `read(byte[], int, int)`                           | `javax.imageio.stream.FileCacheImageInputStream`                   |
| +200.0% |    +4 | 0.1% → 0.4% |                 2 → 6 | `setDataOffset(ZipArchiveEntry)`                   | `org.apache.commons.compress.archivers.zip.ZipFile`                |
|  +60.0% |    +3 | 0.3% → 0.5% |                 5 → 8 | `write(char[], int, int)`                          | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`  |
|  +60.0% |    +3 | 0.3% → 0.5% |                 5 → 8 | `outputCharacters(char[], int, int)`               | `com.sun.org.apache.xml.internal.serializer.ToStream`              |
|  +60.0% |    +3 | 0.3% → 0.5% |                 5 → 8 | `characters(char[], int, int)`                     | `com.sun.org.apache.xml.internal.serializer.ToStream`              |

##### Standard library

|  Change | Delta |           % | Native method samples | Function                                | Location                                                              |
| ------: | ----: | ----------: | --------------------: | --------------------------------------- | --------------------------------------------------------------------- |
|  +23.8% |    +5 | 1.2% → 1.5% |               21 → 26 | `scanQName(QName, XMLScanner$NameType)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`            |
|   +9.1% |    +4 | 2.5% → 2.8% |               44 → 48 | `scanStartElement()`                    | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`    |
|  +22.2% |    +4 | 1.0% → 1.3% |               18 → 22 | `readUntil(long)`                       | `javax.imageio.stream.FileCacheImageInputStream`                      |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `seek0(long)`                           | `java.io.RandomAccessFile`                                            |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `seek(long)`                            | `java.io.RandomAccessFile`                                            |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `writeBytes(byte[], int, int, boolean)` | `java.io.FileOutputStream`                                            |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `write(byte[], int, int)`               | `java.io.FileOutputStream`                                            |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `implWrite(byte[], int, int)`           | `java.io.BufferedOutputStream`                                        |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `write(byte[], int, int)`               | `java.io.BufferedOutputStream`                                        |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `implWrite(byte[], int, int)`           | `java.io.PrintStream`                                                 |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `write(byte[], int, int)`               | `java.io.PrintStream`                                                 |
|  +80.0% |    +4 | 0.3% → 0.5% |                 5 → 9 | `flushBuffer()`                         | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`     |
|  +44.4% |    +4 | 0.5% → 0.8% |                9 → 13 | `read(byte[], int, int)`                | `javax.imageio.stream.FileCacheImageInputStream`                      |
|  +60.0% |    +3 | 0.3% → 0.5% |                 5 → 8 | `write(char[], int, int)`               | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`     |
|  +60.0% |    +3 | 0.3% → 0.5% |                 5 → 8 | `outputCharacters(char[], int, int)`    | `com.sun.org.apache.xml.internal.serializer.ToStream`                 |
|  +60.0% |    +3 | 0.3% → 0.5% |                 5 → 8 | `characters(char[], int, int)`          | `com.sun.org.apache.xml.internal.serializer.ToStream`                 |
|  +60.0% |    +3 | 0.3% → 0.5% |                 5 → 8 | `characters(char[], int, int)`          | `com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl` |
|  +60.0% |    +3 | 0.3% → 0.5% |                 5 → 8 | `characters(XMLString, Augmentations)`  | `com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`        |
| +150.0% |    +3 | 0.1% → 0.3% |                 2 → 5 | `readHeader()`                          | `com.sun.imageio.plugins.png.PNGImageReader`                          |
| +150.0% |    +3 | 0.1% → 0.3% |                 2 → 5 | `getWidth(int)`                         | `com.sun.imageio.plugins.png.PNGImageReader`                          |

#### Improvements

Functions with the largest decrease in samples collected within the function and its callees. Categories account for at least 1.0% of self samples on the base or the current side.

| Change | Delta |             % | Native method samples | Function                                                                                                   | Location                                               |
| -----: | ----: | ------------: | --------------------: | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
|  -6.5% |   -47 | 40.9% → 40.0% |             727 → 680 | `process(String)`                                                                                          | `org.apache.tika.cli.TikaCLI`                          |
|  -6.5% |   -47 | 40.9% → 40.0% |             727 → 680 | `main(String[])`                                                                                           | `org.apache.tika.cli.TikaCLI`                          |
|  -8.0% |   -33 | 23.2% → 22.3% |             413 → 380 | `invokeExact_MT(Object, Object)`                                                                           | `java.lang.invoke.Invokers$Holder`                     |
|  -7.2% |   -33 | 25.7% → 24.9% |             457 → 424 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)`      | `org.apache.tika.parser.odf.OpenDocumentParser`        |
|  -7.2% |   -33 | 25.7% → 24.9% |             457 → 424 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser`        |
|  -6.9% |   -32 | 26.0% → 25.3% |             462 → 430 | `invokeImpl(Object[])`                                                                                     | `jdk.internal.reflect.DirectConstructorHandleAccessor` |
|  -6.9% |   -32 | 26.0% → 25.3% |             462 → 430 | `newInstance(Object[])`                                                                                    | `jdk.internal.reflect.DirectConstructorHandleAccessor` |
|  -6.9% |   -32 | 26.0% → 25.3% |             462 → 430 | `newInstanceWithCaller(Object[], boolean, Class)`                                                          | `java.lang.reflect.Constructor`                        |
|  -6.9% |   -32 | 26.0% → 25.3% |             462 → 430 | `newInstance(Object[])`                                                                                    | `java.lang.reflect.Constructor`                        |
|  -3.0% |   -32 | 59.0% → 59.8% |         1,050 → 1,018 | `runWith(Object, Runnable)`                                                                                | `java.lang.Thread`                                     |
|  -3.0% |   -32 | 59.0% → 59.8% |         1,050 → 1,018 | `run()`                                                                                                    | `java.lang.Thread`                                     |
|  -7.5% |   -31 | 23.2% → 22.4% |             413 → 382 | `newInstance(Class, ServiceLoader)`                                                                        | `org.apache.tika.utils.ServiceLoaderUtils`             |
|  -6.8% |   -31 | 25.7% → 25.0% |             457 → 426 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.odf.OpenDocumentParser`        |
|  -6.8% |   -31 | 25.7% → 25.0% |             457 → 426 | `parse(InputStream, ContentHandler, Metadata, ParseContext)`                                               | `org.apache.tika.parser.CompositeParser`               |
|  -4.5% |   -29 | 36.4% → 36.3% |             647 → 618 | `read1(byte[], int, int)`                                                                                  | `java.io.BufferedInputStream`                          |
|  -4.5% |   -29 | 36.4% → 36.3% |             647 → 618 | `implRead(byte[], int, int)`                                                                               | `java.io.BufferedInputStream`                          |
|  -4.5% |   -29 | 36.4% → 36.3% |             647 → 618 | `read(byte[], int, int)`                                                                                   | `java.io.BufferedInputStream`                          |
|  -4.3% |   -28 |         36.2% |             644 → 616 | `readBytes(byte[], int, int)`                                                                              | `java.io.FileInputStream`                              |
|  -4.3% |   -28 |         36.2% |             644 → 616 | `read(byte[], int, int)`                                                                                   | `java.io.FileInputStream`                              |
|  -4.3% |   -28 |         36.2% |             644 → 616 | `read(byte[])`                                                                                             | `java.io.FilterInputStream`                            |

##### Standard library

| Change | Delta |             % | Native method samples | Function                                                                             | Location                                               |
| -----: | ----: | ------------: | --------------------: | ------------------------------------------------------------------------------------ | ------------------------------------------------------ |
|  -8.0% |   -33 | 23.2% → 22.3% |             413 → 380 | `invokeExact_MT(Object, Object)`                                                     | `java.lang.invoke.Invokers$Holder`                     |
|  -6.9% |   -32 | 26.0% → 25.3% |             462 → 430 | `invokeImpl(Object[])`                                                               | `jdk.internal.reflect.DirectConstructorHandleAccessor` |
|  -6.9% |   -32 | 26.0% → 25.3% |             462 → 430 | `newInstance(Object[])`                                                              | `jdk.internal.reflect.DirectConstructorHandleAccessor` |
|  -6.9% |   -32 | 26.0% → 25.3% |             462 → 430 | `newInstanceWithCaller(Object[], boolean, Class)`                                    | `java.lang.reflect.Constructor`                        |
|  -6.9% |   -32 | 26.0% → 25.3% |             462 → 430 | `newInstance(Object[])`                                                              | `java.lang.reflect.Constructor`                        |
|  -3.0% |   -32 | 59.0% → 59.8% |         1,050 → 1,018 | `runWith(Object, Runnable)`                                                          | `java.lang.Thread`                                     |
|  -3.0% |   -32 | 59.0% → 59.8% |         1,050 → 1,018 | `run()`                                                                              | `java.lang.Thread`                                     |
|  -4.5% |   -29 | 36.4% → 36.3% |             647 → 618 | `read1(byte[], int, int)`                                                            | `java.io.BufferedInputStream`                          |
|  -4.5% |   -29 | 36.4% → 36.3% |             647 → 618 | `implRead(byte[], int, int)`                                                         | `java.io.BufferedInputStream`                          |
|  -4.5% |   -29 | 36.4% → 36.3% |             647 → 618 | `read(byte[], int, int)`                                                             | `java.io.BufferedInputStream`                          |
|  -4.3% |   -28 |         36.2% |             644 → 616 | `readBytes(byte[], int, int)`                                                        | `java.io.FileInputStream`                              |
|  -4.3% |   -28 |         36.2% |             644 → 616 | `read(byte[], int, int)`                                                             | `java.io.FileInputStream`                              |
|  -4.3% |   -28 |         36.2% |             644 → 616 | `read(byte[])`                                                                       | `java.io.FilterInputStream`                            |
| -16.4% |   -21 |   7.2% → 6.3% |             128 → 107 | `newInvokeSpecial(Object)`                                                           | `java.lang.invoke.LambdaForm$DMH.0x00000080012c1800`   |
|  -4.0% |   -20 | 28.4% → 28.5% |             505 → 485 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` | `java.lang.ProcessImpl`                                |
|  -3.8% |   -19 | 28.4% → 28.6% |             506 → 487 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)`          | `java.lang.ProcessImpl`                                |
|  -3.8% |   -19 | 28.4% → 28.6% |             506 → 487 | `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)`                   | `java.lang.ProcessImpl`                                |
|  -3.8% |   -19 | 28.4% → 28.6% |             506 → 487 | `start(ProcessBuilder$Redirect[])`                                                   | `java.lang.ProcessBuilder`                             |
|  -3.8% |   -19 | 28.4% → 28.6% |             506 → 487 | `start()`                                                                            | `java.lang.ProcessBuilder`                             |
|  -3.8% |   -19 | 28.4% → 28.6% |             506 → 487 | `exec(String[], String[], File)`                                                     | `java.lang.Runtime`                                    |

#### Callers

Callers with the largest change in contribution to each function's total samples. Inlining can make caller attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `initialize(Map)` (`org.apache.tika.parser.ocr.TesseractOCRParser`)

| Change | Delta |      % | Native method samples | Caller                                          | Location                               |
| -----: | ----: | -----: | --------------------: | ----------------------------------------------- | -------------------------------------- |
| +10.3% |   +10 | 100.0% |              97 → 107 | `loadStaticServiceProviders(Class, Collection)` | `org.apache.tika.config.ServiceLoader` |

##### `access$001(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`)

| Change | Delta |             % | Native method samples | Caller                                        | Location                                 |
| -----: | ----: | ------------: | --------------------: | --------------------------------------------- | ---------------------------------------- |
|    new |    +8 | 0.0% → 100.0% |                 0 → 8 | `lambda$charactersOutput$0(char[], int, int)` | `org.apache.tika.sax.SafeContentHandler` |

##### `lambda$charactersOutput$0(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`)

| Change | Delta |             % | Native method samples | Caller                    | Location                                                            |
| -----: | ----: | ------------: | --------------------: | ------------------------- | ------------------------------------------------------------------- |
|    new |    +8 | 0.0% → 100.0% |                 0 → 8 | `write(char[], int, int)` | `org.apache.tika.sax.SafeContentHandler$$Lambda.0x0000008001235b70` |

##### `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |             % | Native method samples | Caller               | Location                                                           |
| -----: | ----: | ------------: | --------------------: | -------------------- | ------------------------------------------------------------------ |
| +83.3% |    +5 | 28.6% → 42.3% |                6 → 11 | `scanStartElement()` | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl` |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

| Change | Delta |      % | Native method samples | Caller   | Location                                                                                       |
| -----: | ----: | -----: | --------------------: | -------- | ---------------------------------------------------------------------------------------------- |
|  +9.1% |    +4 | 100.0% |               44 → 48 | `next()` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver` |

##### `readUntil(long)` (`javax.imageio.stream.FileCacheImageInputStream`)

|  Change | Delta |             % | Native method samples | Caller                   | Location                                         |
| ------: | ----: | ------------: | --------------------: | ------------------------ | ------------------------------------------------ |
| +150.0% |    +6 | 22.2% → 45.5% |                4 → 10 | `read(byte[], int, int)` | `javax.imageio.stream.FileCacheImageInputStream` |
|  -14.3% |    -2 | 77.8% → 54.5% |               14 → 12 | `read()`                 | `javax.imageio.stream.FileCacheImageInputStream` |

##### `seek0(long)` (`java.io.RandomAccessFile`)

| Change | Delta |      % | Native method samples | Caller       | Location                   |
| -----: | ----: | -----: | --------------------: | ------------ | -------------------------- |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `seek(long)` | `java.io.RandomAccessFile` |

##### `seek(long)` (`java.io.RandomAccessFile`)

|  Change | Delta |             % | Native method samples | Caller                                | Location                                         |
| ------: | ----: | ------------: | --------------------: | ------------------------------------- | ------------------------------------------------ |
| +200.0% |    +2 | 20.0% → 33.3% |                 1 → 3 | `readUntil(long)`                     | `javax.imageio.stream.FileCacheImageInputStream` |
|  -50.0% |    -1 | 40.0% → 11.1% |                 2 → 1 | `read()`                              | `javax.imageio.stream.FileCacheImageInputStream` |
| +100.0% |    +1 | 20.0% → 22.2% |                 1 → 2 | `readFullyAt(byte[], int, int, long)` | `java.util.zip.ZipFile$Source`                   |
| +100.0% |    +1 | 20.0% → 22.2% |                 1 → 2 | `readAt(byte[], int, int, long)`      | `java.util.zip.ZipFile$Source`                   |
|     new |    +1 |  0.0% → 11.1% |                 0 → 1 | `read(byte[], int, int)`              | `javax.imageio.stream.FileCacheImageInputStream` |

##### `writeBytes(byte[], int, int, boolean)` (`java.io.FileOutputStream`)

| Change | Delta |      % | Native method samples | Caller                    | Location                   |
| -----: | ----: | -----: | --------------------: | ------------------------- | -------------------------- |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `write(byte[], int, int)` | `java.io.FileOutputStream` |

##### `write(byte[], int, int)` (`java.io.FileOutputStream`)

| Change | Delta |      % | Native method samples | Caller                        | Location                       |
| -----: | ----: | -----: | --------------------: | ----------------------------- | ------------------------------ |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `implWrite(byte[], int, int)` | `java.io.BufferedOutputStream` |

##### `implWrite(byte[], int, int)` (`java.io.BufferedOutputStream`)

| Change | Delta |      % | Native method samples | Caller                    | Location                       |
| -----: | ----: | -----: | --------------------: | ------------------------- | ------------------------------ |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `write(byte[], int, int)` | `java.io.BufferedOutputStream` |

##### `write(byte[], int, int)` (`java.io.BufferedOutputStream`)

| Change | Delta |      % | Native method samples | Caller                        | Location              |
| -----: | ----: | -----: | --------------------: | ----------------------------- | --------------------- |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `implWrite(byte[], int, int)` | `java.io.PrintStream` |

##### `implWrite(byte[], int, int)` (`java.io.PrintStream`)

| Change | Delta |      % | Native method samples | Caller                    | Location              |
| -----: | ----: | -----: | --------------------: | ------------------------- | --------------------- |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `write(byte[], int, int)` | `java.io.PrintStream` |

##### `write(byte[], int, int)` (`java.io.PrintStream`)

| Change | Delta |      % | Native method samples | Caller          | Location                                                          |
| -----: | ----: | -----: | --------------------: | --------------- | ----------------------------------------------------------------- |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `flushBuffer()` | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered` |

##### `flushBuffer()` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`)

| Change | Delta |              % | Native method samples | Caller                    | Location                                                          |
| -----: | ----: | -------------: | --------------------: | ------------------------- | ----------------------------------------------------------------- |
| +60.0% |    +3 | 100.0% → 88.9% |                 5 → 8 | `write(char[], int, int)` | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered` |
|    new |    +1 |   0.0% → 11.1% |                 0 → 1 | `flush()`                 | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered` |

##### `read(byte[], int, int)` (`javax.imageio.stream.FileCacheImageInputStream`)

|  Change | Delta |             % | Native method samples | Caller                        | Location                                    |
| ------: | ----: | ------------: | --------------------: | ----------------------------- | ------------------------------------------- |
|  +66.7% |    +2 | 33.3% → 38.5% |                 3 → 5 | `readFully(byte[], int, int)` | `javax.imageio.stream.ImageInputStreamImpl` |
| +100.0% |    +2 | 22.2% → 30.8% |                 2 → 4 | `readShort()`                 | `javax.imageio.stream.ImageInputStreamImpl` |

##### `setDataOffset(ZipArchiveEntry)` (`org.apache.commons.compress.archivers.zip.ZipFile`)

|  Change | Delta |      % | Native method samples | Caller                            | Location                                            |
| ------: | ----: | -----: | --------------------: | --------------------------------- | --------------------------------------------------- |
| +200.0% |    +4 | 100.0% |                 2 → 6 | `resolveLocalFileHeaderData(Map)` | `org.apache.commons.compress.archivers.zip.ZipFile` |

##### `write(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`)

| Change | Delta |      % | Native method samples | Caller                               | Location                                              |
| -----: | ----: | -----: | --------------------: | ------------------------------------ | ----------------------------------------------------- |
| +60.0% |    +3 | 100.0% |                 5 → 8 | `outputCharacters(char[], int, int)` | `com.sun.org.apache.xml.internal.serializer.ToStream` |

##### `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

| Change | Delta |      % | Native method samples | Caller                         | Location                                              |
| -----: | ----: | -----: | --------------------: | ------------------------------ | ----------------------------------------------------- |
| +60.0% |    +3 | 100.0% |                 5 → 8 | `characters(char[], int, int)` | `com.sun.org.apache.xml.internal.serializer.ToStream` |

##### `characters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

| Change | Delta |      % | Native method samples | Caller                         | Location                                                              |
| -----: | ----: | -----: | --------------------: | ------------------------------ | --------------------------------------------------------------------- |
| +60.0% |    +3 | 100.0% |                 5 → 8 | `characters(char[], int, int)` | `com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl` |

##### `characters(char[], int, int)` (`com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`)

| Change | Delta |      % | Native method samples | Caller                         | Location                                      |
| -----: | ----: | -----: | --------------------: | ------------------------------ | --------------------------------------------- |
| +60.0% |    +3 | 100.0% |                 5 → 8 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

| Change | Delta |      % | Native method samples | Caller                  | Location                                                                 |
| -----: | ----: | -----: | --------------------: | ----------------------- | ------------------------------------------------------------------------ |
| +60.0% |    +3 | 100.0% |                 5 → 8 | `scanDocument(boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `readHeader()` (`com.sun.imageio.plugins.png.PNGImageReader`)

|  Change | Delta |      % | Native method samples | Caller          | Location                                     |
| ------: | ----: | -----: | --------------------: | --------------- | -------------------------------------------- |
| +150.0% |    +3 | 100.0% |                 2 → 5 | `getWidth(int)` | `com.sun.imageio.plugins.png.PNGImageReader` |

##### `getWidth(int)` (`com.sun.imageio.plugins.png.PNGImageReader`)

|  Change | Delta |      % | Native method samples | Caller                                                                 | Location                                   |
| ------: | ----: | -----: | --------------------: | ---------------------------------------------------------------------- | ------------------------------------------ |
| +150.0% |    +3 | 100.0% |                 2 → 5 | `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.image.ImageParser` |

##### `process(String)` (`org.apache.tika.cli.TikaCLI`)

| Change | Delta |      % | Native method samples | Caller           | Location                      |
| -----: | ----: | -----: | --------------------: | ---------------- | ----------------------------- |
|  -6.5% |   -47 | 100.0% |             727 → 680 | `main(String[])` | `org.apache.tika.cli.TikaCLI` |

##### `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`)

| Change | Delta |      % | Native method samples | Caller                 | Location                                               |
| -----: | ----: | -----: | --------------------: | ---------------------- | ------------------------------------------------------ |
|  -8.0% |   -33 | 100.0% |             413 → 380 | `invokeImpl(Object[])` | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

##### `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

| Change | Delta |      % | Native method samples | Caller                                                                                                     | Location                                        |
| -----: | ----: | -----: | --------------------: | ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
|  -7.2% |   -33 | 100.0% |             457 → 424 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

| Change | Delta |      % | Native method samples | Caller                                                       | Location                                        |
| -----: | ----: | -----: | --------------------: | ------------------------------------------------------------ | ----------------------------------------------- |
|  -7.2% |   -33 | 100.0% |             457 → 424 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`)

| Change | Delta |      % | Native method samples | Caller                  | Location                                               |
| -----: | ----: | -----: | --------------------: | ----------------------- | ------------------------------------------------------ |
|  -6.9% |   -32 | 100.0% |             462 → 430 | `newInstance(Object[])` | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

##### `newInstance(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`)

| Change | Delta |      % | Native method samples | Caller                                            | Location                        |
| -----: | ----: | -----: | --------------------: | ------------------------------------------------- | ------------------------------- |
|  -6.9% |   -32 | 100.0% |             462 → 430 | `newInstanceWithCaller(Object[], boolean, Class)` | `java.lang.reflect.Constructor` |

##### `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`)

| Change | Delta |      % | Native method samples | Caller                  | Location                        |
| -----: | ----: | -----: | --------------------: | ----------------------- | ------------------------------- |
|  -6.9% |   -32 | 100.0% |             462 → 430 | `newInstance(Object[])` | `java.lang.reflect.Constructor` |

##### `newInstance(Object[])` (`java.lang.reflect.Constructor`)

|  Change | Delta |             % | Native method samples | Caller                                                                     | Location                                            |
| ------: | ----: | ------------: | --------------------: | -------------------------------------------------------------------------- | --------------------------------------------------- |
|   -7.5% |   -31 | 89.4% → 88.8% |             413 → 382 | `newInstance(Class, ServiceLoader)`                                        | `org.apache.tika.utils.ServiceLoaderUtils`          |
|   -6.2% |   -16 | 55.8% → 56.3% |             258 → 242 | `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` | `org.apache.tika.config.TikaConfig$ParserXmlLoader` |
| removed |    -2 |   0.4% → 0.0% |                 2 → 0 | `instantiate(Class)`                                                       | `org.apache.logging.log4j.core.util.ReflectionUtil` |
| removed |    -1 |   0.2% → 0.0% |                 1 → 0 | `newInstance()`                                                            | `java.util.ServiceLoader$ProviderImpl`              |

##### `runWith(Object, Runnable)` (`java.lang.Thread`)

| Change | Delta |      % | Native method samples | Caller  | Location           |
| -----: | ----: | -----: | --------------------: | ------- | ------------------ |
|  -3.0% |   -32 | 100.0% |         1,050 → 1,018 | `run()` | `java.lang.Thread` |

##### `run()` (`java.lang.Thread`)

| Change | Delta |             % | Native method samples | Caller  | Location                            |
| -----: | ----: | ------------: | --------------------: | ------- | ----------------------------------- |
|  -1.2% |    -5 | 38.9% → 39.6% |             408 → 403 | `run()` | `jdk.internal.misc.InnocuousThread` |

##### `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`)

| Change | Delta |      % | Native method samples | Caller                                          | Location                               |
| -----: | ----: | -----: | --------------------: | ----------------------------------------------- | -------------------------------------- |
|  -7.5% |   -31 | 100.0% |             413 → 382 | `loadStaticServiceProviders(Class, Collection)` | `org.apache.tika.config.ServiceLoader` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

| Change | Delta |      % | Native method samples | Caller                                                       | Location                                 |
| -----: | ----: | -----: | --------------------: | ------------------------------------------------------------ | ---------------------------------------- |
|  -6.8% |   -31 | 100.0% |             457 → 426 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`)

| Change | Delta |      % | Native method samples | Caller                                                       | Location                                  |
| -----: | ----: | -----: | --------------------: | ------------------------------------------------------------ | ----------------------------------------- |
|  -6.8% |   -31 | 100.0% |             457 → 426 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser`  |
|  -6.8% |   -31 | 100.0% |             457 → 426 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.AutoDetectParser` |

##### `read1(byte[], int, int)` (`java.io.BufferedInputStream`)

| Change | Delta |      % | Native method samples | Caller                       | Location                      |
| -----: | ----: | -----: | --------------------: | ---------------------------- | ----------------------------- |
|  -4.5% |   -29 | 100.0% |             647 → 618 | `implRead(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `implRead(byte[], int, int)` (`java.io.BufferedInputStream`)

| Change | Delta |      % | Native method samples | Caller                   | Location                      |
| -----: | ----: | -----: | --------------------: | ------------------------ | ----------------------------- |
|  -4.5% |   -29 | 100.0% |             647 → 618 | `read(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `read(byte[], int, int)` (`java.io.BufferedInputStream`)

| Change | Delta |             % | Native method samples | Caller                   | Location                                       |
| -----: | ----: | ------------: | --------------------: | ------------------------ | ---------------------------------------------- |
|  -4.0% |   -26 | 99.2% → 99.7% |             642 → 616 | `read(byte[])`           | `java.io.FilterInputStream`                    |
| -60.0% |    -3 |   0.8% → 0.3% |                 5 → 2 | `read(byte[], int, int)` | `org.apache.commons.io.input.ProxyInputStream` |

##### `readBytes(byte[], int, int)` (`java.io.FileInputStream`)

| Change | Delta |      % | Native method samples | Caller                   | Location                  |
| -----: | ----: | -----: | --------------------: | ------------------------ | ------------------------- |
|  -4.3% |   -28 | 100.0% |             644 → 616 | `read(byte[], int, int)` | `java.io.FileInputStream` |

##### `read(byte[], int, int)` (`java.io.FileInputStream`)

| Change | Delta |             % | Native method samples | Caller                    | Location                      |
| -----: | ----: | ------------: | --------------------: | ------------------------- | ----------------------------- |
|  -4.2% |   -27 | 99.7% → 99.8% |             642 → 615 | `read1(byte[], int, int)` | `java.io.BufferedInputStream` |
| -50.0% |    -1 |   0.3% → 0.2% |                 2 → 1 | `read(byte[], int, int)`  | `java.io.FilterInputStream`   |

##### `read(byte[])` (`java.io.FilterInputStream`)

|  Change | Delta |             % | Native method samples | Caller                                         | Location                                       |
| ------: | ----: | ------------: | --------------------: | ---------------------------------------------- | ---------------------------------------------- |
|   -4.2% |   -27 | 99.7% → 99.8% |             642 → 615 | `copyLarge(InputStream, OutputStream, byte[])` | `org.apache.commons.io.IOUtils`                |
| removed |    -2 |   0.3% → 0.0% |                 2 → 0 | `readUShort()`                                 | `org.apache.poi.util.LittleEndianInputStream`  |
|     new |    +1 |   0.0% → 0.2% |                 0 → 1 | `read(byte[])`                                 | `org.apache.commons.io.input.ProxyInputStream` |

##### `newInvokeSpecial(Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080012c1800`)

| Change | Delta |      % | Native method samples | Caller                           | Location                           |
| -----: | ----: | -----: | --------------------: | -------------------------------- | ---------------------------------- |
| -16.4% |   -21 | 100.0% |             128 → 107 | `invokeExact_MT(Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`)

| Change | Delta |      % | Native method samples | Caller                                                                      | Location                |
| -----: | ----: | -----: | --------------------: | --------------------------------------------------------------------------- | ----------------------- |
|  -4.0% |   -20 | 100.0% |             505 → 485 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` | `java.lang.ProcessImpl` |

##### `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` (`java.lang.ProcessImpl`)

| Change | Delta |      % | Native method samples | Caller                                                             | Location                |
| -----: | ----: | -----: | --------------------: | ------------------------------------------------------------------ | ----------------------- |
|  -3.8% |   -19 | 100.0% |             506 → 487 | `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` | `java.lang.ProcessImpl` |

##### `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` (`java.lang.ProcessImpl`)

| Change | Delta |      % | Native method samples | Caller                             | Location                   |
| -----: | ----: | -----: | --------------------: | ---------------------------------- | -------------------------- |
|  -3.8% |   -19 | 100.0% |             506 → 487 | `start(ProcessBuilder$Redirect[])` | `java.lang.ProcessBuilder` |

##### `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`)

| Change | Delta |      % | Native method samples | Caller    | Location                   |
| -----: | ----: | -----: | --------------------: | --------- | -------------------------- |
|  -3.8% |   -19 | 100.0% |             506 → 487 | `start()` | `java.lang.ProcessBuilder` |

##### `start()` (`java.lang.ProcessBuilder`)

| Change | Delta |      % | Native method samples | Caller                           | Location            |
| -----: | ----: | -----: | --------------------: | -------------------------------- | ------------------- |
|  -3.8% |   -19 | 100.0% |             506 → 487 | `exec(String[], String[], File)` | `java.lang.Runtime` |

##### `exec(String[], String[], File)` (`java.lang.Runtime`)

| Change | Delta |      % | Native method samples | Caller           | Location            |
| -----: | ----: | -----: | --------------------: | ---------------- | ------------------- |
|  -3.8% |   -19 | 100.0% |             506 → 487 | `exec(String[])` | `java.lang.Runtime` |

#### Callees

Callees with the largest change in contribution to each function's total samples. Inlining can make callee attribution imprecise, and percentages can sum to more than 100% for recursive calls.

##### `initialize(Map)` (`org.apache.tika.parser.ocr.TesseractOCRParser`)

| Change | Delta |      % | Native method samples | Callee           | Location                                        |
| -----: | ----: | -----: | --------------------: | ---------------- | ----------------------------------------------- |
| +10.3% |   +10 | 100.0% |              97 → 107 | `hasTesseract()` | `org.apache.tika.parser.ocr.TesseractOCRParser` |

##### `access$001(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`)

| Change | Delta |             % | Native method samples | Callee                         | Location                                      |
| -----: | ----: | ------------: | --------------------: | ------------------------------ | --------------------------------------------- |
|    new |    +8 | 0.0% → 100.0% |                 0 → 8 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `lambda$charactersOutput$0(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`)

| Change | Delta |             % | Native method samples | Callee                                             | Location                                 |
| -----: | ----: | ------------: | --------------------: | -------------------------------------------------- | ---------------------------------------- |
|    new |    +8 | 0.0% → 100.0% |                 0 → 8 | `access$001(SafeContentHandler, char[], int, int)` | `org.apache.tika.sax.SafeContentHandler` |

##### `scanQName(QName, XMLScanner$NameType)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`)

| Change | Delta |      % | Native method samples | Callee                        | Location                                                   |
| -----: | ----: | -----: | --------------------: | ----------------------------- | ---------------------------------------------------------- |
| +23.8% |    +5 | 100.0% |               21 → 26 | `load(int, boolean, boolean)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner` |

##### `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`)

| Change | Delta |             % | Native method samples | Callee                                  | Location                                                                 |
| -----: | ----: | ------------: | --------------------: | --------------------------------------- | ------------------------------------------------------------------------ |
| +83.3% |    +5 | 13.6% → 22.9% |                6 → 11 | `scanQName(QName, XMLScanner$NameType)` | `com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`               |
| -10.5% |    -4 | 86.4% → 70.8% |               38 → 34 | `scanAttribute(XMLAttributesImpl)`      | `com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`       |
|    new |    +3 |   0.0% → 6.3% |                 0 → 3 | `seekCloseOfStartTag()`                 | `com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl` |

##### `readUntil(long)` (`javax.imageio.stream.FileCacheImageInputStream`)

|  Change | Delta |             % | Native method samples | Callee                    | Location                   |
| ------: | ----: | ------------: | --------------------: | ------------------------- | -------------------------- |
|  +11.8% |    +2 | 94.4% → 86.4% |               17 → 19 | `write(byte[], int, int)` | `java.io.RandomAccessFile` |
| +200.0% |    +2 |  5.6% → 13.6% |                 1 → 3 | `seek(long)`              | `java.io.RandomAccessFile` |

##### `seek(long)` (`java.io.RandomAccessFile`)

| Change | Delta |      % | Native method samples | Callee        | Location                   |
| -----: | ----: | -----: | --------------------: | ------------- | -------------------------- |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `seek0(long)` | `java.io.RandomAccessFile` |

##### `write(byte[], int, int)` (`java.io.FileOutputStream`)

| Change | Delta |      % | Native method samples | Callee                                  | Location                   |
| -----: | ----: | -----: | --------------------: | --------------------------------------- | -------------------------- |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `writeBytes(byte[], int, int, boolean)` | `java.io.FileOutputStream` |

##### `implWrite(byte[], int, int)` (`java.io.BufferedOutputStream`)

| Change | Delta |      % | Native method samples | Callee                    | Location                   |
| -----: | ----: | -----: | --------------------: | ------------------------- | -------------------------- |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `write(byte[], int, int)` | `java.io.FileOutputStream` |

##### `write(byte[], int, int)` (`java.io.BufferedOutputStream`)

| Change | Delta |      % | Native method samples | Callee                        | Location                       |
| -----: | ----: | -----: | --------------------: | ----------------------------- | ------------------------------ |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `implWrite(byte[], int, int)` | `java.io.BufferedOutputStream` |

##### `implWrite(byte[], int, int)` (`java.io.PrintStream`)

| Change | Delta |      % | Native method samples | Callee                    | Location                       |
| -----: | ----: | -----: | --------------------: | ------------------------- | ------------------------------ |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `write(byte[], int, int)` | `java.io.BufferedOutputStream` |

##### `write(byte[], int, int)` (`java.io.PrintStream`)

| Change | Delta |      % | Native method samples | Callee                        | Location              |
| -----: | ----: | -----: | --------------------: | ----------------------------- | --------------------- |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `implWrite(byte[], int, int)` | `java.io.PrintStream` |

##### `flushBuffer()` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`)

| Change | Delta |      % | Native method samples | Callee                    | Location              |
| -----: | ----: | -----: | --------------------: | ------------------------- | --------------------- |
| +80.0% |    +4 | 100.0% |                 5 → 9 | `write(byte[], int, int)` | `java.io.PrintStream` |

##### `read(byte[], int, int)` (`javax.imageio.stream.FileCacheImageInputStream`)

|  Change | Delta |             % | Native method samples | Callee                        | Location                                         |
| ------: | ----: | ------------: | --------------------: | ----------------------------- | ------------------------------------------------ |
| +150.0% |    +6 | 44.4% → 76.9% |                4 → 10 | `readUntil(long)`             | `javax.imageio.stream.FileCacheImageInputStream` |
|  -60.0% |    -3 | 55.6% → 15.4% |                 5 → 2 | `readFully(byte[], int, int)` | `java.io.RandomAccessFile`                       |
|     new |    +1 |   0.0% → 7.7% |                 0 → 1 | `seek(long)`                  | `java.io.RandomAccessFile`                       |

##### `setDataOffset(ZipArchiveEntry)` (`org.apache.commons.compress.archivers.zip.ZipFile`)

| Change | Delta |              % | Native method samples | Callee                                       | Location                                    |
| -----: | ----: | -------------: | --------------------: | -------------------------------------------- | ------------------------------------------- |
|    new |    +3 |   0.0% → 50.0% |                 0 → 3 | `position(long): SeekableByteChannel`        | `sun.nio.ch.FileChannelImpl`                |
| +50.0% |    +1 | 100.0% → 50.0% |                 2 → 3 | `readFully(ReadableByteChannel, ByteBuffer)` | `org.apache.commons.compress.utils.IOUtils` |

##### `write(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`)

| Change | Delta |      % | Native method samples | Callee          | Location                                                          |
| -----: | ----: | -----: | --------------------: | --------------- | ----------------------------------------------------------------- |
| +60.0% |    +3 | 100.0% |                 5 → 8 | `flushBuffer()` | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered` |

##### `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

| Change | Delta |      % | Native method samples | Callee                    | Location                                                          |
| -----: | ----: | -----: | --------------------: | ------------------------- | ----------------------------------------------------------------- |
| +60.0% |    +3 | 100.0% |                 5 → 8 | `write(char[], int, int)` | `com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered` |

##### `characters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`)

| Change | Delta |      % | Native method samples | Callee                               | Location                                              |
| -----: | ----: | -----: | --------------------: | ------------------------------------ | ----------------------------------------------------- |
| +60.0% |    +3 | 100.0% |                 5 → 8 | `outputCharacters(char[], int, int)` | `com.sun.org.apache.xml.internal.serializer.ToStream` |

##### `characters(char[], int, int)` (`com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`)

| Change | Delta |      % | Native method samples | Callee                         | Location                                              |
| -----: | ----: | -----: | --------------------: | ------------------------------ | ----------------------------------------------------- |
| +60.0% |    +3 | 100.0% |                 5 → 8 | `characters(char[], int, int)` | `com.sun.org.apache.xml.internal.serializer.ToStream` |

##### `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`)

| Change | Delta |      % | Native method samples | Callee                         | Location                                      |
| -----: | ----: | -----: | --------------------: | ------------------------------ | --------------------------------------------- |
| +60.0% |    +3 | 100.0% |                 5 → 8 | `characters(char[], int, int)` | `org.apache.tika.sax.ContentHandlerDecorator` |

##### `readHeader()` (`com.sun.imageio.plugins.png.PNGImageReader`)

|  Change | Delta |             % | Native method samples | Callee                        | Location                                    |
| ------: | ----: | ------------: | --------------------: | ----------------------------- | ------------------------------------------- |
|     new |    +2 |  0.0% → 40.0% |                 0 → 2 | `readFully(byte[], int, int)` | `javax.imageio.stream.ImageInputStreamImpl` |
| +100.0% |    +1 | 50.0% → 40.0% |                 1 → 2 | `readInt()`                   | `javax.imageio.stream.ImageInputStreamImpl` |

##### `getWidth(int)` (`com.sun.imageio.plugins.png.PNGImageReader`)

|  Change | Delta |      % | Native method samples | Callee         | Location                                     |
| ------: | ----: | -----: | --------------------: | -------------- | -------------------------------------------- |
| +150.0% |    +3 | 100.0% |                 2 → 5 | `readHeader()` | `com.sun.imageio.plugins.png.PNGImageReader` |

##### `process(String)` (`org.apache.tika.cli.TikaCLI`)

|  Change | Delta |             % | Native method samples | Callee                                         | Location                                 |
| ------: | ----: | ------------: | --------------------: | ---------------------------------------------- | ---------------------------------------- |
|   -6.1% |   -28 | 63.5% → 63.8% |             462 → 434 | `process(InputStream, OutputStream, Metadata)` | `org.apache.tika.cli.TikaCLI$OutputType` |
|   -7.2% |   -19 | 36.2% → 35.9% |             263 → 244 | `configure()`                                  | `org.apache.tika.cli.TikaCLI`            |
| removed |    -1 |   0.1% → 0.0% |                 1 → 0 | `isFile()`                                     | `java.io.File`                           |
| +100.0% |    +1 |   0.1% → 0.3% |                 1 → 2 | `close()`                                      | `org.apache.tika.io.TikaInputStream`     |

##### `main(String[])` (`org.apache.tika.cli.TikaCLI`)

| Change | Delta |      % | Native method samples | Callee            | Location                      |
| -----: | ----: | -----: | --------------------: | ----------------- | ----------------------------- |
|  -6.5% |   -47 | 100.0% |             727 → 680 | `process(String)` | `org.apache.tika.cli.TikaCLI` |

##### `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`)

| Change | Delta |             % | Native method samples | Callee                     | Location                                             |
| -----: | ----: | ------------: | --------------------: | -------------------------- | ---------------------------------------------------- |
| -16.4% |   -21 | 31.0% → 28.2% |             128 → 107 | `newInvokeSpecial(Object)` | `java.lang.invoke.LambdaForm$DMH.0x00000080012c1800` |
|  -2.4% |    -6 | 60.3% → 63.9% |             249 → 243 | `newInvokeSpecial(Object)` | `java.lang.invoke.DirectMethodHandle$Holder`         |
| -16.7% |    -6 |   8.7% → 7.9% |               36 → 30 | `newInvokeSpecial(Object)` | `java.lang.invoke.LambdaForm$DMH.0x00000080012d1c00` |

##### `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

|  Change | Delta |             % | Native method samples | Callee                                                               | Location                                               |
| ------: | ----: | ------------: | --------------------: | -------------------------------------------------------------------- | ------------------------------------------------------ |
|  -22.8% |   -23 | 22.1% → 18.4% |              101 → 78 | `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)`      | `org.apache.tika.extractor.EmbeddedDocumentUtil`       |
|   -1.6% |    -4 | 54.9% → 58.3% |             251 → 247 | `getDetector()`                                                      | `org.apache.tika.extractor.EmbeddedDocumentUtil`       |
|  -36.4% |    -4 |   2.4% → 1.7% |                11 → 7 | `detect(InputStream, Metadata)`                                      | `org.apache.tika.detect.CompositeDetector`             |
|   -1.1% |    -1 | 20.4% → 21.7% |               93 → 92 | `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentContentParser` |
| removed |    -1 |   0.2% → 0.0% |                 1 → 0 | `get(InputStream)`                                                   | `org.apache.tika.io.TikaInputStream`                   |

##### `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

| Change | Delta |      % | Native method samples | Callee                                                                                                | Location                                        |
| -----: | ----: | -----: | --------------------: | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
|  -7.2% |   -33 | 100.0% |             457 → 424 | `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser` |

##### `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`)

| Change | Delta |             % | Native method samples | Callee                                   | Location                           |
| -----: | ----: | ------------: | --------------------: | ---------------------------------------- | ---------------------------------- |
|  -8.0% |   -33 | 89.4% → 88.4% |             413 → 380 | `invokeExact_MT(Object, Object)`         | `java.lang.invoke.Invokers$Holder` |
|  -6.5% |   -17 | 56.3% → 56.5% |             260 → 243 | `invokeExact_MT(Object, Object, Object)` | `java.lang.invoke.Invokers$Holder` |

##### `newInstance(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`)

| Change | Delta |      % | Native method samples | Callee                 | Location                                               |
| -----: | ----: | -----: | --------------------: | ---------------------- | ------------------------------------------------------ |
|  -6.9% |   -32 | 100.0% |             462 → 430 | `invokeImpl(Object[])` | `jdk.internal.reflect.DirectConstructorHandleAccessor` |

##### `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`)

| Change | Delta |           % | Native method samples | Callee                         | Location                                               |
| -----: | ----: | ----------: | --------------------: | ------------------------------ | ------------------------------------------------------ |
|  -6.9% |   -32 |      100.0% |             462 → 430 | `newInstance(Object[])`        | `jdk.internal.reflect.DirectConstructorHandleAccessor` |
| -33.3% |    -1 | 0.6% → 0.5% |                 3 → 2 | `acquireConstructorAccessor()` | `java.lang.reflect.Constructor`                        |

##### `newInstance(Object[])` (`java.lang.reflect.Constructor`)

| Change | Delta |      % | Native method samples | Callee                                            | Location                        |
| -----: | ----: | -----: | --------------------: | ------------------------------------------------- | ------------------------------- |
|  -6.9% |   -32 | 100.0% |             462 → 430 | `newInstanceWithCaller(Object[], boolean, Class)` | `java.lang.reflect.Constructor` |

##### `runWith(Object, Runnable)` (`java.lang.Thread`)

| Change | Delta |             % | Native method samples | Callee  | Location                                                                    |
| -----: | ----: | ------------: | --------------------: | ------- | --------------------------------------------------------------------------- |
|  -4.2% |   -27 | 61.1% → 60.4% |             642 → 615 | `run()` | `org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1e38` |
|  -1.2% |    -5 | 38.9% → 39.6% |             408 → 403 | `run()` | `java.util.concurrent.ThreadPoolExecutor$Worker`                            |

##### `run()` (`java.lang.Thread`)

| Change | Delta |      % | Native method samples | Callee                      | Location           |
| -----: | ----: | -----: | --------------------: | --------------------------- | ------------------ |
|  -3.0% |   -32 | 100.0% |         1,050 → 1,018 | `runWith(Object, Runnable)` | `java.lang.Thread` |

##### `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`)

| Change | Delta |      % | Native method samples | Callee                  | Location                        |
| -----: | ----: | -----: | --------------------: | ----------------------- | ------------------------------- |
|  -7.5% |   -31 | 100.0% |             413 → 382 | `newInstance(Object[])` | `java.lang.reflect.Constructor` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentParser`)

| Change | Delta |              % | Native method samples | Callee                                                                                                     | Location                                                 |
| -----: | ----: | -------------: | --------------------: | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
|  -7.2% |   -33 | 100.0% → 99.5% |             457 → 424 | `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` | `org.apache.tika.parser.odf.OpenDocumentParser`          |
|    new |    +1 |    0.0% → 0.2% |                 0 → 1 | `<init>(File)`                                                                                             | `java.util.zip.ZipFile`                                  |
|    new |    +1 |    0.0% → 0.2% |                 0 → 1 | `reallyEndDocument()`                                                                                      | `org.apache.tika.sax.EndDocumentShieldingContentHandler` |

##### `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`)

| Change | Delta |             % | Native method samples | Callee                                                       | Location                                           |
| -----: | ----: | ------------: | --------------------: | ------------------------------------------------------------ | -------------------------------------------------- |
|  -6.8% |   -31 |        100.0% |             457 → 426 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.odf.OpenDocumentParser`    |
|  -6.8% |   -31 |        100.0% |             457 → 426 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.CompositeParser`           |
| -20.2% |   -19 | 20.6% → 17.6% |               94 → 75 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.image.AbstractImageParser` |
| -50.0% |    -3 |   1.3% → 0.7% |                 6 → 3 | `parse(InputStream, ContentHandler, Metadata, ParseContext)` | `org.apache.tika.parser.microsoft.WMFParser`       |

##### `read1(byte[], int, int)` (`java.io.BufferedInputStream`)

| Change | Delta |             % | Native method samples | Callee                   | Location                      |
| -----: | ----: | ------------: | --------------------: | ------------------------ | ----------------------------- |
|  -4.2% |   -27 | 99.2% → 99.5% |             642 → 615 | `read(byte[], int, int)` | `java.io.FileInputStream`     |
| -40.0% |    -2 |   0.8% → 0.5% |                 5 → 3 | `fill()`                 | `java.io.BufferedInputStream` |

##### `implRead(byte[], int, int)` (`java.io.BufferedInputStream`)

| Change | Delta |      % | Native method samples | Callee                    | Location                      |
| -----: | ----: | -----: | --------------------: | ------------------------- | ----------------------------- |
|  -4.5% |   -29 | 100.0% |             647 → 618 | `read1(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `read(byte[], int, int)` (`java.io.BufferedInputStream`)

| Change | Delta |      % | Native method samples | Callee                       | Location                      |
| -----: | ----: | -----: | --------------------: | ---------------------------- | ----------------------------- |
|  -4.5% |   -29 | 100.0% |             647 → 618 | `implRead(byte[], int, int)` | `java.io.BufferedInputStream` |

##### `read(byte[], int, int)` (`java.io.FileInputStream`)

| Change | Delta |      % | Native method samples | Callee                        | Location                  |
| -----: | ----: | -----: | --------------------: | ----------------------------- | ------------------------- |
|  -4.3% |   -28 | 100.0% |             644 → 616 | `readBytes(byte[], int, int)` | `java.io.FileInputStream` |

##### `read(byte[])` (`java.io.FilterInputStream`)

|  Change | Delta |              % | Native method samples | Callee                   | Location                                      |
| ------: | ----: | -------------: | --------------------: | ------------------------ | --------------------------------------------- |
|   -4.0% |   -26 | 99.7% → 100.0% |             642 → 616 | `read(byte[], int, int)` | `java.io.BufferedInputStream`                 |
| removed |    -2 |    0.3% → 0.0% |                 2 → 0 | `read(byte[], int, int)` | `org.apache.poi.util.LittleEndianInputStream` |

##### `newInvokeSpecial(Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080012c1800`)

| Change | Delta |      % | Native method samples | Callee     | Location                                                  |
| -----: | ----: | -----: | --------------------: | ---------- | --------------------------------------------------------- |
| -16.4% |   -21 | 100.0% |             128 → 107 | `<init>()` | `org.apache.tika.parser.external.CompositeExternalParser` |

##### `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` (`java.lang.ProcessImpl`)

|  Change | Delta |             % | Native method samples | Callee                                                                               | Location                      |
| ------: | ----: | ------------: | --------------------: | ------------------------------------------------------------------------------------ | ----------------------------- |
|   -4.0% |   -20 | 99.8% → 99.6% |             505 → 485 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` | `java.lang.ProcessImpl`       |
| +100.0% |    +1 |   0.2% → 0.4% |                 1 → 2 | `getInternal(long)`                                                                  | `java.lang.ProcessHandleImpl` |

##### `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` (`java.lang.ProcessImpl`)

| Change | Delta |      % | Native method samples | Callee                                                                      | Location                |
| -----: | ----: | -----: | --------------------: | --------------------------------------------------------------------------- | ----------------------- |
|  -3.8% |   -19 | 100.0% |             506 → 487 | `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` | `java.lang.ProcessImpl` |

##### `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`)

| Change | Delta |      % | Native method samples | Callee                                                             | Location                |
| -----: | ----: | -----: | --------------------: | ------------------------------------------------------------------ | ----------------------- |
|  -3.8% |   -19 | 100.0% |             506 → 487 | `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` | `java.lang.ProcessImpl` |

##### `start()` (`java.lang.ProcessBuilder`)

| Change | Delta |      % | Native method samples | Callee                             | Location                   |
| -----: | ----: | -----: | --------------------: | ---------------------------------- | -------------------------- |
|  -3.8% |   -19 | 100.0% |             506 → 487 | `start(ProcessBuilder$Redirect[])` | `java.lang.ProcessBuilder` |

##### `exec(String[], String[], File)` (`java.lang.Runtime`)

| Change | Delta |      % | Native method samples | Callee    | Location                   |
| -----: | ----: | -----: | --------------------: | --------- | -------------------------- |
|  -3.8% |   -19 | 100.0% |             506 → 487 | `start()` | `java.lang.ProcessBuilder` |

## Hottest call stacks

### Regressions

Call stacks with the largest increase in samples collected in their leaf frame.

|  Change | Delta |           % | Native method samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------: | ----: | ----------: | --------------------: | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  +15.4% |    +8 | 2.9% → 3.5% |               52 → 60 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `initialize(Map)` ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|     new |    +8 | 0.0% → 0.5% |                 0 → 8 | `writeBytes(byte[], int, int, boolean)` (`java.io.FileOutputStream`) ← `write(byte[], int, int)` ← `implWrite(byte[], int, int)` (`java.io.BufferedOutputStream`) ← `write(byte[], int, int)` ← `implWrite(byte[], int, int)` (`java.io.PrintStream`) ← `write(byte[], int, int)` ← `flushBuffer()` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`) ← `write(char[], int, int)` ← `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` (`org.apache.tika.sax.SecureContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `access$001(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`) ← `lambda$charactersOutput$0(char[], int, int)` ← `write(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler$$Lambda.0x0000008001235b70`) ← `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.sax.XHTMLContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])` |
|  +83.3% |    +5 | 0.3% → 0.6% |                6 → 11 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanQName(QName, XMLScanner$NameType)` ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|   +3.3% |    +3 | 5.1% → 5.5% |               90 → 93 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `readCheckTagAndCheck(Element)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`) ← `readParser(Element)` ← `read(Element)` ← `read(Document)` ← `read(InputStream)` ← `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`) ← `create(String, ServiceLoader)` ← `create(ServiceLoader)` ← `create()` ← `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.DirectMethodHandle$Holder`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|     new |    +3 | 0.0% → 0.2% |                 0 → 3 | `seek0(FileDescriptor, long)` (`sun.nio.ch.UnixFileDispatcherImpl`) ← `seek(FileDescriptor, long)` ← `position(long): FileChannel` (`sun.nio.ch.FileChannelImpl`) ← `position(long): SeekableByteChannel` ← `setDataOffset(ZipArchiveEntry)` (`org.apache.commons.compress.archivers.zip.ZipFile`) ← `resolveLocalFileHeaderData(Map)` ← `<init>(SeekableByteChannel, String, Charset, boolean, boolean, boolean, IOFunction)` ← `<init>(SeekableByteChannel, String, Charset, boolean, boolean, boolean, IOFunction, ZipFile$1)` ← `get()` (`org.apache.commons.compress.archivers.zip.ZipFile$Builder`) ← `detectZipFormatOnFile(TikaInputStream, Metadata)` (`org.apache.tika.detect.zip.DefaultZipContainerDetector`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|   +4.4% |    +2 | 2.5% → 2.8% |               45 → 47 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `initialize(Map)` ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +2 | 0.0% → 0.1% |                 0 → 2 | `writeBytes0(byte[], int, int)` (`java.io.RandomAccessFile`) ← `writeBytes(byte[], int, int)` ← `write(byte[], int, int)` ← `readUntil(long)` (`javax.imageio.stream.FileCacheImageInputStream`) ← `read(byte[], int, int)` ← `readShort()` (`javax.imageio.stream.ImageInputStreamImpl`) ← `readUnsignedShort()` ← `readHeader()` (`com.sun.imageio.plugins.gif.GIFImageReader`) ← `locateImage(int)` ← `getNumImages(boolean)` ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|     new |    +2 | 0.0% → 0.1% |                 0 → 2 | `writeBytes0(byte[], int, int)` (`java.io.RandomAccessFile`) ← `writeBytes(byte[], int, int)` ← `write(byte[], int, int)` ← `readUntil(long)` (`javax.imageio.stream.FileCacheImageInputStream`) ← `read(byte[], int, int)` ← `readInt()` (`javax.imageio.stream.ImageInputStreamImpl`) ← `readHeader()` (`com.sun.imageio.plugins.png.PNGImageReader`) ← `getWidth(int)` ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|     new |    +2 | 0.0% → 0.1% |                 0 → 2 | `read0()` (`java.io.RandomAccessFile`) ← `read()` ← `read()` (`javax.imageio.stream.FileCacheImageInputStream`) ← `readUnsignedByte()` (`javax.imageio.stream.ImageInputStreamImpl`) ← `readMetadata()` (`com.sun.imageio.plugins.gif.GIFImageReader`) ← `getHeight(int)` ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|     new |    +2 | 0.0% → 0.1% |                 0 → 2 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `skipSpaces()` ← `seekCloseOfStartTag()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `scanStartElement()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|     new |    +2 | 0.0% → 0.1% |                 0 → 2 | `seek0(long)` (`java.io.RandomAccessFile`) ← `seek(long)` ← `readAt(byte[], int, int, long)` (`java.util.zip.ZipFile$Source`) ← `read(byte[], int, int)` (`java.util.zip.ZipFile$ZipFileInputStream`) ← `fill()` (`java.util.zip.ZipFile$ZipFileInflaterInputStream`) ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `skipChar(int, XMLScanner$NameType)` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|     new |    +2 | 0.0% → 0.1% |                 0 → 2 | `clear0()` (`java.lang.ref.Reference`) ← `clear()` ← `clean()` (`jdk.internal.ref.PhantomCleanable`) ← `clean()` (`java.util.zip.Inflater$InflaterZStreamRef`) ← `end()` (`java.util.zip.Inflater`) ← `run()` (`java.util.zip.ZipFile$CleanableResource`) ← `performCleanup()` (`jdk.internal.ref.CleanerImpl$PhantomCleanableRef`) ← `clean()` (`jdk.internal.ref.PhantomCleanable`) ← `clean()` (`java.util.zip.ZipFile$CleanableResource`) ← `close()` (`java.util.zip.ZipFile`) ← `close()` (`org.apache.tika.io.TemporaryResources`) ← `close()` (`org.apache.tika.io.TikaInputStream`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|  +50.0% |    +1 | 0.1% → 0.2% |                 2 → 3 | `read0(FileDescriptor, long, int)` (`sun.nio.ch.UnixFileDispatcherImpl`) ← `read(FileDescriptor, long, int)` ← `readIntoNativeBuffer(FileDescriptor, ByteBuffer, long, boolean, boolean, int, NativeDispatcher)` (`sun.nio.ch.IOUtil`) ← `read(FileDescriptor, ByteBuffer, long, boolean, boolean, int, NativeDispatcher)` ← `read(FileDescriptor, ByteBuffer, long, boolean, int, NativeDispatcher)` ← `read(ByteBuffer)` (`sun.nio.ch.FileChannelImpl`) ← `read(ReadableByteChannel, ByteBuffer)` (`org.apache.commons.io.IOUtils`) ← `readFully(ReadableByteChannel, ByteBuffer)` (`org.apache.commons.compress.utils.IOUtils`) ← `setDataOffset(ZipArchiveEntry)` (`org.apache.commons.compress.archivers.zip.ZipFile`) ← `resolveLocalFileHeaderData(Map)` ← `<init>(SeekableByteChannel, String, Charset, boolean, boolean, boolean, IOFunction)` ← `<init>(SeekableByteChannel, String, Charset, boolean, boolean, boolean, IOFunction, ZipFile$1)` ← `get()` (`org.apache.commons.compress.archivers.zip.ZipFile$Builder`) ← `detectZipFormatOnFile(TikaInputStream, Metadata)` (`org.apache.tika.detect.zip.DefaultZipContainerDetector`) ← `detect(InputStream, Metadata)` ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| +100.0% |    +1 |        0.1% |                 1 → 2 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `skipSpaces()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl$PrologDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|     new |    +1 | 0.0% → 0.1% |                 0 → 1 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `getBytes()` (`jdk.internal.loader.Resource`) ← `getBytes()` (`jdk.internal.loader.URLClassPath$JarLoader$2`) ← `defineClass(String, Resource)` (`jdk.internal.loader.BuiltinClassLoader`) ← `findClassOnClassPathOrNull(String)` ← `loadClassOrNull(String, boolean)` ← `loadClass(String, boolean)` ← `loadClass(String, boolean)` (`jdk.internal.loader.ClassLoaders$AppClassLoader`) ← `loadClass(String)` (`java.lang.ClassLoader`) ← `lazyInit()` (`org.apache.logging.log4j.util.ProviderUtil`) ← `getProvider()` ← `<clinit>()` (`org.apache.logging.log4j.LogManager`) ← `getContext()` (`org.apache.logging.slf4j.Log4jLoggerFactory`) ← `getLogger(String)` (`org.apache.logging.log4j.spi.AbstractLoggerAdapter`) ← `getLogger(String)` (`org.apache.logging.slf4j.Log4jLoggerFactory`) ← `getLogger(String)` (`org.slf4j.LoggerFactory`) ← `getLogger(Class)` ← `<clinit>()` (`org.apache.tika.cli.TikaCLI`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|     new |    +1 | 0.0% → 0.1% |                 0 → 1 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `getBytes()` (`jdk.internal.loader.Resource`) ← `getBytes()` (`jdk.internal.loader.URLClassPath$JarLoader$2`) ← `defineClass(String, Resource)` (`jdk.internal.loader.BuiltinClassLoader`) ← `findClassOnClassPathOrNull(String)` ← `loadClassOrNull(String, boolean)` ← `loadClass(String, boolean)` ← `loadClass(String, boolean)` (`jdk.internal.loader.ClassLoaders$AppClassLoader`) ← `loadClass(String)` (`java.lang.ClassLoader`) ← `decodeCacheFiles(ClassLoader)` (`org.apache.logging.log4j.core.config.plugins.util.PluginRegistry`) ← `loadFromMainClassLoader()` ← `collectPlugins(List)` (`org.apache.logging.log4j.core.config.plugins.util.PluginManager`) ← `<init>(StrLookup, List)` (`org.apache.logging.log4j.core.lookup.Interpolator`) ← `<init>(Map)` ← `<init>(LoggerContext, ConfigurationSource)` (`org.apache.logging.log4j.core.config.AbstractConfiguration`) ← `<init>()` (`org.apache.logging.log4j.core.config.NullConfiguration`) ← `<clinit>()` (`org.apache.logging.log4j.core.LoggerContext`) ← `createContext(String, URI)` (`org.apache.logging.log4j.core.selector.ClassLoaderContextSelector`) ← `locateContext(ClassLoader, Map$Entry, URI)` ← `getContext(String, ClassLoader, Map$Entry, boolean, URI)` ← `getContext(String, ClassLoader, boolean, URI)` ← `getContext(String, ClassLoader, boolean)` ← `getContext(String, ClassLoader, Object, boolean)` (`org.apache.logging.log4j.core.impl.Log4jContextFactory`) ← `getContext(String, ClassLoader, Object, boolean)` ← `getContext(ClassLoader, boolean)` (`org.apache.logging.log4j.LogManager`) ← `getContext(Class)` (`org.apache.logging.log4j.spi.AbstractLoggerAdapter`) ← `getContext()` (`org.apache.logging.slf4j.Log4jLoggerFactory`) ← `getLogger(String)` (`org.apache.logging.log4j.spi.AbstractLoggerAdapter`) ← `getLogger(String)` (`org.apache.logging.slf4j.Log4jLoggerFactory`) ← `getLogger(String)` (`org.slf4j.LoggerFactory`) ← `getLogger(Class)` ← `<clinit>()` (`org.apache.tika.cli.TikaCLI`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|     new |    +1 | 0.0% → 0.1% |                 0 → 1 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `getBytes()` (`jdk.internal.loader.Resource`) ← `getBytes()` (`jdk.internal.loader.URLClassPath$JarLoader$2`) ← `defineClass(String, Resource)` (`jdk.internal.loader.BuiltinClassLoader`) ← `findClassOnClassPathOrNull(String)` ← `loadClassOrNull(String, boolean)` ← `loadClass(String, boolean)` ← `loadClass(String, boolean)` (`jdk.internal.loader.ClassLoaders$AppClassLoader`) ← `loadClass(String)` (`java.lang.ClassLoader`) ← `<init>(StrLookup, List)` (`org.apache.logging.log4j.core.lookup.Interpolator`) ← `<init>(Map)` ← `<init>(LoggerContext, ConfigurationSource)` (`org.apache.logging.log4j.core.config.AbstractConfiguration`) ← `<init>()` (`org.apache.logging.log4j.core.config.NullConfiguration`) ← `<clinit>()` (`org.apache.logging.log4j.core.LoggerContext`) ← `createContext(String, URI)` (`org.apache.logging.log4j.core.selector.ClassLoaderContextSelector`) ← `locateContext(ClassLoader, Map$Entry, URI)` ← `getContext(String, ClassLoader, Map$Entry, boolean, URI)` ← `getContext(String, ClassLoader, boolean, URI)` ← `getContext(String, ClassLoader, boolean)` ← `getContext(String, ClassLoader, Object, boolean)` (`org.apache.logging.log4j.core.impl.Log4jContextFactory`) ← `getContext(String, ClassLoader, Object, boolean)` ← `getContext(ClassLoader, boolean)` (`org.apache.logging.log4j.LogManager`) ← `getContext(Class)` (`org.apache.logging.log4j.spi.AbstractLoggerAdapter`) ← `getContext()` (`org.apache.logging.slf4j.Log4jLoggerFactory`) ← `getLogger(String)` (`org.apache.logging.log4j.spi.AbstractLoggerAdapter`) ← `getLogger(String)` (`org.apache.logging.slf4j.Log4jLoggerFactory`) ← `getLogger(String)` (`org.slf4j.LoggerFactory`) ← `getLogger(Class)` ← `<clinit>()` (`org.apache.tika.cli.TikaCLI`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|     new |    +1 | 0.0% → 0.1% |                 0 → 1 | `seek0(long)` (`java.io.RandomAccessFile`) ← `seek(long)` ← `readFullyAt(byte[], int, int, long)` (`java.util.zip.ZipFile$Source`) ← `initDataOffset()` (`java.util.zip.ZipFile$ZipFileInputStream`) ← `read(byte[], int, int)` ← `fill()` (`java.util.zip.ZipFile$ZipFileInflaterInputStream`) ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `getBytes()` (`jdk.internal.loader.Resource`) ← `getBytes()` (`jdk.internal.loader.URLClassPath$JarLoader$2`) ← `defineClass(String, Resource)` (`jdk.internal.loader.BuiltinClassLoader`) ← `findClassOnClassPathOrNull(String)` ← `loadClassOrNull(String, boolean)` ← `loadClass(String, boolean)` ← `loadClass(String, boolean)` (`jdk.internal.loader.ClassLoaders$AppClassLoader`) ← `loadClass(String)` (`java.lang.ClassLoader`) ← `convert(String, Object)` (`org.apache.logging.log4j.core.config.plugins.visitors.AbstractPluginVisitor`) ← `visit(Configuration, Node, LogEvent, StringBuilder)` (`org.apache.logging.log4j.core.config.plugins.visitors.PluginBuilderAttributeVisitor`) ← `injectFields(Builder)` (`org.apache.logging.log4j.core.config.plugins.util.PluginBuilder`) ← `build()` ← `createPluginObject(PluginType, Node, LogEvent)` (`org.apache.logging.log4j.core.config.AbstractConfiguration`) ← `createConfiguration(Node, LogEvent)` ← `createConfiguration(Node, LogEvent)` ← `createConfiguration(Node, LogEvent)` ← `doConfigure()` ← `initialize()` ← `start()` ← `setConfiguration(Configuration)` (`org.apache.logging.log4j.core.LoggerContext`) ← `reconfigure(URI)` ← `reconfigure()` ← `start()` ← `getContext(String, ClassLoader, Object, boolean)` (`org.apache.logging.log4j.core.impl.Log4jContextFactory`) ← `getContext(String, ClassLoader, Object, boolean)` ← `getContext(ClassLoader, boolean)` (`org.apache.logging.log4j.LogManager`) ← `getContext(Class)` (`org.apache.logging.log4j.spi.AbstractLoggerAdapter`) ← `getContext()` (`org.apache.logging.slf4j.Log4jLoggerFactory`) ← `getLogger(String)` (`org.apache.logging.log4j.spi.AbstractLoggerAdapter`) ← `getLogger(String)` (`org.apache.logging.slf4j.Log4jLoggerFactory`) ← `getLogger(String)` (`org.slf4j.LoggerFactory`) ← `getLogger(Class)` ← `<clinit>()` (`org.apache.tika.cli.TikaCLI`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|     new |    +1 | 0.0% → 0.1% |                 0 → 1 | `findBootstrapClass(String)` (`java.lang.ClassLoader`) ← `findBootstrapClassOrNull(String)` ← `findBootstrapClassOrNull(String)` (`java.lang.System$2`) ← `loadClassOrNull(String, boolean)` (`jdk.internal.loader.ClassLoaders$BootClassLoader`) ← `loadClassOrNull(String)` (`jdk.internal.loader.BuiltinClassLoader`) ← `loadClassOrNull(String, boolean)` ← `loadClassOrNull(String)` ← `loadClassOrNull(String, boolean)` ← `loadClass(String, boolean)` ← `loadClass(String, boolean)` (`jdk.internal.loader.ClassLoaders$AppClassLoader`) ← `loadClass(String)` (`java.lang.ClassLoader`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultDetectors(MimeTypes, ServiceLoader, Collection)` (`org.apache.tika.detect.DefaultDetector`) ← `<init>(MimeTypes, ServiceLoader, Collection)` ← `<init>(MimeTypes, ServiceLoader)` ← `getDefaultDetector(MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `createDefault(MimeTypes, ServiceLoader): CompositeDetector` (`org.apache.tika.config.TikaConfig$DetectorXmlLoader`) ← `createDefault(MimeTypes, ServiceLoader): Object` ← `loadOverall(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|     new |    +1 | 0.0% → 0.1% |                 0 → 1 | `defineClass1(ClassLoader, String, byte[], int, int, ProtectionDomain, String)` (`java.lang.ClassLoader`) ← `defineClass(String, byte[], int, int, ProtectionDomain)` ← `defineClass(String, byte[], int, int, CodeSource)` (`java.security.SecureClassLoader`) ← `defineClass(String, Resource)` (`jdk.internal.loader.BuiltinClassLoader`) ← `findClassOnClassPathOrNull(String)` ← `loadClassOrNull(String, boolean)` ← `loadClass(String, boolean)` ← `loadClass(String, boolean)` (`jdk.internal.loader.ClassLoaders$AppClassLoader`) ← `loadClass(String)` (`java.lang.ClassLoader`) ← `init(LittleEndianInputStream, long, int)` (`org.apache.poi.hwmf.record.HwmfMisc$WmfCreatePenIndirect`) ← `<init>(InputStream)` (`org.apache.poi.hwmf.usermodel.HwmfPicture`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.microsoft.WMFParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

### Improvements

Call stacks with the largest decrease in samples collected in their leaf frame.

|  Change | Delta |             % | Native method samples | Call stack                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------: | ----: | ------------: | --------------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|   -4.2% |   -27 |         36.1% |             642 → 615 | `readBytes(byte[], int, int)` (`java.io.FileInputStream`) ← `read(byte[], int, int)` ← `read1(byte[], int, int)` (`java.io.BufferedInputStream`) ← `implRead(byte[], int, int)` ← `read(byte[], int, int)` ← `read(byte[])` (`java.io.FilterInputStream`) ← `copyLarge(InputStream, OutputStream, byte[])` (`org.apache.commons.io.IOUtils`) ← `copy(InputStream, OutputStream, int)` ← `copyLarge(InputStream, OutputStream)` ← `copy(InputStream, OutputStream)` ← `lambda$ignoreStream$0(InputStream)` (`org.apache.tika.parser.external.ExternalParser`) ← `run()` (`org.apache.tika.parser.external.ExternalParser$$Lambda.0x00000080011d1e38`) ← `runWith(Object, Runnable)` (`java.lang.Thread`) ← `run()`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|  -19.0% |   -12 |   3.5% → 3.0% |               63 → 51 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `readCheckTagAndCheck(Element)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`) ← `readParser(Element)` ← `read(Element)` ← `read(Document)` ← `read(InputStream)` ← `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`) ← `create(String, ServiceLoader)` ← `create(ServiceLoader)` ← `create()` ← `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080012c1800`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|  -69.2% |    -9 |   0.7% → 0.2% |                13 → 4 | `close0()` (`java.io.FileDescriptor`) ← `close()` ← `close()` (`java.io.RandomAccessFile$1`) ← `closeAll(Closeable)` (`java.io.FileDescriptor`) ← `close()` (`java.io.RandomAccessFile`) ← `dispose()` (`javax.imageio.stream.FileCacheImageInputStream$StreamDisposerRecord`) ← `close()` (`javax.imageio.stream.FileCacheImageInputStream`) ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|  -13.8% |    -9 |   3.7% → 3.3% |               65 → 56 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `readCheckTagAndCheck(Element)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`) ← `readParser(Element)` ← `read(Element)` ← `read(Document)` ← `read(InputStream)` ← `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`) ← `create(String, ServiceLoader)` ← `create(ServiceLoader)` ← `create()` ← `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080012c1800`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -31.6% |    -6 |   1.1% → 0.8% |               19 → 13 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080012d1c00`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `<init>(MediaTypeRegistry, ServiceLoader, EncodingDetector, Renderer)` ← `getDefaultParser(MimeTypes, ServiceLoader, EncodingDetector, Renderer)` (`org.apache.tika.config.TikaConfig`) ← `<init>()` ← `getDefaultConfig()` ← `getTikaConfig()` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `getDetector()` ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|   -1.2% |    -5 | 22.9% → 23.7% |             408 → 403 | `waitForProcessExit0(long, boolean)` (`java.lang.ProcessHandleImpl`) ← `run()` (`java.lang.ProcessHandleImpl$1`) ← `runWorker(ThreadPoolExecutor$Worker)` (`java.util.concurrent.ThreadPoolExecutor`) ← `run()` (`java.util.concurrent.ThreadPoolExecutor$Worker`) ← `runWith(Object, Runnable)` (`java.lang.Thread`) ← `run()` ← `run()` (`jdk.internal.misc.InnocuousThread`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|  -23.8% |    -5 |   1.2% → 0.9% |               21 → 16 | `open0(long, int, int)` (`sun.nio.fs.UnixNativeDispatcher`) ← `open(UnixPath, int, int)` ← `open(int, UnixPath, String, UnixChannelFactory$Flags, int)` (`sun.nio.fs.UnixChannelFactory`) ← `newFileChannel(int, UnixPath, String, Set, int)` ← `newFileChannel(UnixPath, Set, int)` ← `newByteChannel(Path, Set, FileAttribute[])` (`sun.nio.fs.UnixFileSystemProvider`) ← `newByteChannel(Path, Set, FileAttribute[])` (`java.nio.file.Files`) ← `createFile(Path, FileAttribute[])` ← `create(Path, String, String, boolean, FileAttribute[])` (`java.nio.file.TempFileHelper`) ← `createTempFile(Path, String, String, FileAttribute[])` ← `createTempFile(String, String, FileAttribute[])` (`java.nio.file.Files`) ← `<init>(InputStream, File)` (`javax.imageio.stream.FileCacheImageInputStream`) ← `createInputStreamInstance(Object, boolean, File)` (`com.sun.imageio.spi.InputStreamImageInputStreamSpi`) ← `createImageInputStream(Object)` (`javax.imageio.ImageIO`) ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| removed |    -5 |   0.3% → 0.0% |                 5 → 0 | `writeBytes(byte[], int, int, boolean)` (`java.io.FileOutputStream`) ← `write(byte[], int, int)` ← `implWrite(byte[], int, int)` (`java.io.BufferedOutputStream`) ← `write(byte[], int, int)` ← `implWrite(byte[], int, int)` (`java.io.PrintStream`) ← `write(byte[], int, int)` ← `flushBuffer()` (`com.sun.org.apache.xml.internal.serializer.WriterToUTF8Buffered`) ← `write(char[], int, int)` ← `outputCharacters(char[], int, int)` (`com.sun.org.apache.xml.internal.serializer.ToStream`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`com.sun.org.apache.xalan.internal.xsltc.trax.TransformerHandlerImpl`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` (`org.apache.tika.sax.SecureContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `characters(char[], int, int)` ← `access$101(SafeContentHandler, char[], int, int)` (`org.apache.tika.sax.SafeContentHandler`) ← `lambda$new$0(char[], int, int)` ← `write(char[], int, int)` (`org.apache.tika.sax.SafeContentHandler$$Lambda.0x0000008001234a10`) ← `filter(char[], int, int, SafeContentHandler$Output)` (`org.apache.tika.sax.SafeContentHandler`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.sax.XHTMLContentHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(char[], int, int)` (`org.apache.tika.parser.odf.OpenDocumentBodyHandler`) ← `characters(char[], int, int)` (`org.apache.tika.sax.ContentHandlerDecorator`) ← `characters(char[], int, int)` ← `characters(XMLString, Augmentations)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])` |
| removed |    -4 |   0.2% → 0.0% |                 4 → 0 | `load(NativeLibraries$NativeLibraryImpl, String, boolean, boolean)` (`jdk.internal.loader.NativeLibraries`) ← `open()` (`jdk.internal.loader.NativeLibraries$NativeLibraryImpl`) ← `loadLibrary(Class, String, boolean)` (`jdk.internal.loader.NativeLibraries`) ← `loadLibrary(Class, File)` ← `findFromPaths(String[], Class, String)` ← `loadLibrary(Class, String)` ← `loadLibrary(Class, String)` (`java.lang.ClassLoader`) ← `loadLibrary0(Class, String)` (`java.lang.Runtime`) ← `loadLibrary(String)` (`java.lang.System`) ← `run()` (`java.awt.Toolkit$2`) ← `run()` ← `executePrivileged(PrivilegedAction, AccessControlContext, Class)` (`java.security.AccessController`) ← `doPrivileged(PrivilegedAction)` ← `loadLibraries()` (`java.awt.Toolkit`) ← `initStatic()` ← `<clinit>()` ← `run()` (`sun.awt.AppContext$2`) ← `run()` ← `executePrivileged(PrivilegedAction, AccessControlContext, Class)` (`java.security.AccessController`) ← `doPrivileged(PrivilegedAction)` ← `initMainAppContext()` (`sun.awt.AppContext`) ← `run()` (`sun.awt.AppContext$3`) ← `run()` ← `executePrivileged(PrivilegedAction, AccessControlContext, Class)` (`java.security.AccessController`) ← `doPrivileged(PrivilegedAction)` ← `getAppContext()` (`sun.awt.AppContext`) ← `getDefaultInstance()` (`javax.imageio.spi.IIORegistry`) ← `<clinit>()` (`javax.imageio.ImageIO`) ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|  -50.0% |    -4 |   0.4% → 0.2% |                 8 → 4 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `arrangeCapacity(int, boolean)` ← `skipString(String)` ← `scanEndElement()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|  -16.7% |    -4 |   1.3% → 1.2% |               24 → 20 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `skipChar(int, XMLScanner$NameType)` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|   -3.2% |    -3 |          5.3% |               94 → 91 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `readCheckTagAndCheck(Element)` (`org.apache.tika.parser.external.ExternalParsersConfigReader`) ← `readParser(Element)` ← `read(Element)` ← `read(Document)` ← `read(InputStream)` ← `create(URL[])` (`org.apache.tika.parser.external.ExternalParsersFactory`) ← `create(String, ServiceLoader)` ← `create(ServiceLoader)` ← `create()` ← `<init>(MediaTypeRegistry)` (`org.apache.tika.parser.external.CompositeExternalParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.DirectMethodHandle$Holder`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |    -3 |   0.2% → 0.0% |                 3 → 0 | `load(NativeLibraries$NativeLibraryImpl, String, boolean, boolean)` (`jdk.internal.loader.NativeLibraries`) ← `open()` (`jdk.internal.loader.NativeLibraries$NativeLibraryImpl`) ← `loadLibrary(Class, String, boolean)` (`jdk.internal.loader.NativeLibraries`) ← `loadLibrary(Class, File)` ← `loadLibrary(Class, File)` (`java.lang.ClassLoader`) ← `load0(Class, String)` (`java.lang.Runtime`) ← `load(String)` (`java.lang.System`) ← `load(NativeLibraries$NativeLibraryImpl, String, boolean, boolean)` (`jdk.internal.loader.NativeLibraries`) ← `open()` (`jdk.internal.loader.NativeLibraries$NativeLibraryImpl`) ← `loadLibrary(Class, String, boolean)` (`jdk.internal.loader.NativeLibraries`) ← `loadLibrary(Class, File)` ← `findFromPaths(String[], Class, String)` ← `loadLibrary(Class, String)` ← `loadLibrary(Class, String)` (`java.lang.ClassLoader`) ← `loadLibrary0(Class, String)` (`java.lang.Runtime`) ← `loadLibrary(String)` (`java.lang.System`) ← `run()` (`java.awt.Toolkit$2`) ← `run()` ← `executePrivileged(PrivilegedAction, AccessControlContext, Class)` (`java.security.AccessController`) ← `doPrivileged(PrivilegedAction)` ← `loadLibraries()` (`java.awt.Toolkit`) ← `initStatic()` ← `<clinit>()` ← `run()` (`sun.awt.AppContext$2`) ← `run()` ← `executePrivileged(PrivilegedAction, AccessControlContext, Class)` (`java.security.AccessController`) ← `doPrivileged(PrivilegedAction)` ← `initMainAppContext()` (`sun.awt.AppContext`) ← `run()` (`sun.awt.AppContext$3`) ← `run()` ← `executePrivileged(PrivilegedAction, AccessControlContext, Class)` (`java.security.AccessController`) ← `doPrivileged(PrivilegedAction)` ← `getAppContext()` (`sun.awt.AppContext`) ← `getDefaultInstance()` (`javax.imageio.spi.IIORegistry`) ← `<clinit>()` (`javax.imageio.ImageIO`) ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`        |
|  -13.6% |    -3 |   1.2% → 1.1% |               22 → 19 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `scanLiteral(int, XMLString, boolean)` ← `scanAttributeValue(XMLString, XMLString, String, XMLAttributes, int, boolean, String, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLScanner`) ← `scanAttribute(XMLAttributesImpl)` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanStartElement()` ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl$FragmentContentDriver`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentScannerImpl`) ← `next()` (`com.sun.org.apache.xerces.internal.impl.XMLNSDocumentScannerImpl`) ← `scanDocument(boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLDocumentFragmentScannerImpl`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|  -25.0% |    -3 |   0.7% → 0.5% |                12 → 9 | `writeBytes0(byte[], int, int)` (`java.io.RandomAccessFile`) ← `writeBytes(byte[], int, int)` ← `write(byte[], int, int)` ← `readUntil(long)` (`javax.imageio.stream.FileCacheImageInputStream`) ← `read()` ← `readUnsignedByte()` (`javax.imageio.stream.ImageInputStreamImpl`) ← `skipImage()` (`com.sun.imageio.plugins.gif.GIFImageReader`) ← `locateImage(int)` ← `getNumImages(boolean)` ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|   -5.7% |    -2 |   2.0% → 1.9% |               35 → 33 | `forkAndExec(int, byte[], byte[], byte[], int, byte[], int, byte[], int[], boolean)` (`java.lang.ProcessImpl`) ← `<init>(byte[], byte[], int, byte[], int, byte[], int[], boolean, boolean)` ← `start(String[], Map, String, ProcessBuilder$Redirect[], boolean)` ← `start(ProcessBuilder$Redirect[])` (`java.lang.ProcessBuilder`) ← `start()` ← `exec(String[], String[], File)` (`java.lang.Runtime`) ← `exec(String[])` ← `check(String[], int[])` (`org.apache.tika.parser.external.ExternalParser`) ← `hasTesseract()` (`org.apache.tika.parser.ocr.TesseractOCRParser`) ← `<init>()` ← `newInvokeSpecial(Object)` (`java.lang.invoke.DirectMethodHandle$Holder`) ← `invokeExact_MT(Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `newInstance(Class, ServiceLoader)` (`org.apache.tika.utils.ServiceLoaderUtils`) ← `loadStaticServiceProviders(Class, Collection)` (`org.apache.tika.config.ServiceLoader`) ← `getDefaultParsers(ServiceLoader, EncodingDetector, Renderer, Collection)` (`org.apache.tika.parser.DefaultParser`) ← `<init>(MediaTypeRegistry, ServiceLoader, Collection, EncodingDetector, Renderer)` ← `newInvokeSpecial(Object, Object, Object, Object, Object, Object)` (`java.lang.invoke.LambdaForm$DMH.0x00000080011d4400`) ← `invoke(Object, Object)` (`java.lang.invoke.LambdaForm$MH.0x00000080011d6c00`) ← `invokeExact_MT(Object, Object, Object)` (`java.lang.invoke.Invokers$Holder`) ← `invokeImpl(Object[])` (`jdk.internal.reflect.DirectConstructorHandleAccessor`) ← `newInstance(Object[])` ← `newInstanceWithCaller(Object[], boolean, Class)` (`java.lang.reflect.Constructor`) ← `newInstance(Object[])` ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Parser` (`org.apache.tika.config.TikaConfig$ParserXmlLoader`) ← `createComposite(Class, List, Set, Map, MimeTypes, ServiceLoader): Object` ← `loadOne(Element, MimeTypes, ServiceLoader)` (`org.apache.tika.config.TikaConfig$XmlLoader`) ← `loadOverall(Element, MimeTypes, ServiceLoader)` ← `<init>(Element, ServiceLoader)` (`org.apache.tika.config.TikaConfig`) ← `<init>(Element)` ← `<init>(Document)` ← `<init>(InputStream)` ← `configure()` (`org.apache.tika.cli.TikaCLI`) ← `process(String)` ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| removed |    -2 |   0.1% → 0.0% |                 2 → 0 | `seek0(long)` (`java.io.RandomAccessFile`) ← `seek(long)` ← `read()` (`javax.imageio.stream.FileCacheImageInputStream`) ← `readUnsignedByte()` (`javax.imageio.stream.ImageInputStreamImpl`) ← `readMetadata()` (`com.sun.imageio.plugins.gif.GIFImageReader`) ← `getImageMetadata(int)` ← `extractMetadata(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.ImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.image.AbstractImageParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|  -28.6% |    -2 |   0.4% → 0.3% |                 7 → 5 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `fill()` (`java.io.BufferedInputStream`) ← `implRead()` ← `read()` ← `read()` (`org.apache.commons.io.input.ProxyInputStream`) ← `detect(InputStream, Metadata)` (`org.gagravarr.tika.OggDetector`) ← `detect(InputStream, Metadata)` (`org.apache.tika.detect.CompositeDetector`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| removed |    -2 |   0.1% → 0.0% |                 2 → 0 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `fill()` (`java.io.BufferedInputStream`) ← `read1(byte[], int, int)` ← `implRead(byte[], int, int)` ← `read(byte[], int, int)` ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` ← `read(byte[], int, int)` ← `read(byte[], int, int)` ← `read(byte[], int, int)` (`java.io.FilterInputStream`) ← `read(byte[], int, int)` (`org.apache.poi.util.LittleEndianInputStream`) ← `read(byte[])` (`java.io.FilterInputStream`) ← `readUShort()` (`org.apache.poi.util.LittleEndianInputStream`) ← `readShort()` ← `init(LittleEndianInputStream, long, int)` (`org.apache.poi.hwmf.record.HwmfDraw$WmfPolygon`) ← `<init>(InputStream)` (`org.apache.poi.hwmf.usermodel.HwmfPicture`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.microsoft.WMFParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.DelegatingParser`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.ParsingEmbeddedDocumentExtractor`) ← `parseEmbedded(InputStream, ContentHandler, Metadata, boolean)` (`org.apache.tika.extractor.EmbeddedDocumentUtil`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| removed |    -2 |   0.1% → 0.0% |                 2 → 0 | `inflateBytesBytes(long, byte[], int, int, byte[], int, int)` (`java.util.zip.Inflater`) ← `inflate(byte[], int, int)` ← `read(byte[], int, int)` (`java.util.zip.InflaterInputStream`) ← `read(byte[], int, int)` (`org.apache.commons.io.input.ProxyInputStream`) ← `read(byte[], int, int)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityManager$RewindableInputStream`) ← `read(char[], int, int)` (`com.sun.org.apache.xerces.internal.impl.io.UTF8Reader`) ← `load(int, boolean, boolean)` (`com.sun.org.apache.xerces.internal.impl.XMLEntityScanner`) ← `arrangeCapacity(int, boolean)` ← `skipString(String)` ← `determineDocVersion(XMLInputSource)` (`com.sun.org.apache.xerces.internal.impl.XMLVersionDetector`) ← `parse(boolean)` (`com.sun.org.apache.xerces.internal.parsers.XML11Configuration`) ← `parse(XMLInputSource)` ← `parse(XMLInputSource)` (`com.sun.org.apache.xerces.internal.parsers.XMLParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.parsers.AbstractSAXParser`) ← `parse(InputSource)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl$JAXPSAXParser`) ← `parse(InputSource, DefaultHandler)` (`com.sun.org.apache.xerces.internal.jaxp.SAXParserImpl`) ← `parse(InputStream, DefaultHandler)` (`javax.xml.parsers.SAXParser`) ← `parseSAX(InputStream, ContentHandler, ParseContext)` (`org.apache.tika.utils.XMLReaderUtils`) ← `parseInternal(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.odf.OpenDocumentContentParser`) ← `handleZipEntry(ZipEntry, InputStream, Metadata, ParseContext, ContentHandler, EmbeddedDocumentUtil)` (`org.apache.tika.parser.odf.OpenDocumentParser`) ← `handleZipFile(ZipFile, Metadata, ParseContext, EndDocumentShieldingContentHandler, EmbeddedDocumentUtil)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.CompositeParser`) ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` ← `parse(InputStream, ContentHandler, Metadata, ParseContext)` (`org.apache.tika.parser.AutoDetectParser`) ← `process(InputStream, OutputStream, Metadata)` (`org.apache.tika.cli.TikaCLI$OutputType`) ← `process(String)` (`org.apache.tika.cli.TikaCLI`) ← `main(String[])`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
