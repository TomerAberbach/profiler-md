use serde::Serialize;
use serde_json::ser::{CharEscape, Formatter, Serializer};
use serde_json::Value;
use std::io::{Result, Write};
use std::process;
use std::sync::OnceLock;

#[global_allocator]
static ALLOC: dhat::Alloc = dhat::Alloc;

// Still reachable when the process exits, so the profile records live bytes at
// its end.
static RECORDS: OnceLock<Vec<Vec<u8>>> = OnceLock::new();

// Parses a Twitter search response and re-serializes each status, as a service
// that splits a batch into records does.
fn split_statuses(document: &str, records: &mut Vec<Vec<u8>>) {
    let response: Value = serde_json::from_str(document).expect("parse JSON document");
    for status in response["statuses"].as_array().expect("read statuses") {
        let mut record = Vec::new();
        let mut serializer = Serializer::with_formatter(&mut record, AsciiFormatter);
        status.serialize(&mut serializer).expect("serialize status");
        records.push(record);
    }
}

// Escapes every character outside ASCII. Each ad hoc event's weight is the
// number of bytes the formatter writes for one part of a string.
struct AsciiFormatter;

impl Formatter for AsciiFormatter {
    fn write_string_fragment<W: ?Sized + Write>(
        &mut self,
        writer: &mut W,
        fragment: &str,
    ) -> Result<()> {
        for part in fragment.split_inclusive(|character: char| !character.is_ascii()) {
            let ascii = part.trim_end_matches(|character: char| !character.is_ascii());
            if !ascii.is_empty() {
                dhat::ad_hoc_event(ascii.len());
                writer.write_all(ascii.as_bytes())?;
            }
            for character in part[ascii.len()..].chars() {
                write_unicode_escape(writer, character)?;
            }
        }
        Ok(())
    }

    fn write_char_escape<W: ?Sized + Write>(
        &mut self,
        writer: &mut W,
        escape: CharEscape,
    ) -> Result<()> {
        let escaped = match escape {
            CharEscape::Quote => "\\\"",
            CharEscape::ReverseSolidus => "\\\\",
            CharEscape::Solidus => "\\/",
            CharEscape::Backspace => "\\b",
            CharEscape::FormFeed => "\\f",
            CharEscape::LineFeed => "\\n",
            CharEscape::CarriageReturn => "\\r",
            CharEscape::Tab => "\\t",
            CharEscape::AsciiControl(byte) => return write_unicode_escape(writer, byte as char),
        };
        dhat::ad_hoc_event(escaped.len());
        writer.write_all(escaped.as_bytes())
    }
}

#[inline(never)]
fn write_unicode_escape<W: ?Sized + Write>(writer: &mut W, character: char) -> Result<()> {
    for unit in character.encode_utf16(&mut [0; 2]) {
        dhat::ad_hoc_event(6);
        write!(writer, "\\u{unit:04x}")?;
    }
    Ok(())
}

fn main() {
    let args: Vec<String> = std::env::args().collect();
    if args.len() != 5 {
        eprintln!("usage: json_dhat <heap|ad-hoc> <out-file> <json-file> <responses>");
        process::exit(2);
    }
    let document = std::fs::read_to_string(&args[3]).expect("read JSON input file");
    let responses: usize = args[4].parse().expect("parse response count");

    // Keeps every frame of a recursive parse, where the default keeps 10.
    let builder = dhat::Profiler::builder()
        .trim_backtraces(Some(usize::MAX))
        .file_name(&args[2]);
    let _profiler = if args[1] == "ad-hoc" {
        builder.ad_hoc().build()
    } else {
        builder.build()
    };

    RECORDS.get_or_init(|| {
        let mut records = Vec::new();
        for _ in 0..responses {
            split_statuses(&document, &mut records);
        }
        records
    });
}
