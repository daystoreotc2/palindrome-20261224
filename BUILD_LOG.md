# Build log

- v1: Manacher over decoded lines with ASCII byte fast path.
- Benchmarked bytes vs string vs expand-around-center; bytes won.
- v2 (revision): single buffer, LF range scan, shared radii array,
  code-point fallback only for non-ASCII lines.
- Bug found in testing: empty input emitted '0'; fixed range scan.
- node test.mjs: 7 tests passed, exit 0.
