# frozen_string_literal: true

# Profiles profile.rb's requests with StackProf, after the app boots, so the
# dump excludes the boot.

require_relative "config/environment"
require "stackprof"

mode, out, interval, raw, seconds = ARGV

ARGV.replace([seconds])
StackProf.run(
  mode: mode.to_sym,
  out: out,
  interval: Integer(interval),
  raw: raw == "raw",
) { load "profile.rb" }
