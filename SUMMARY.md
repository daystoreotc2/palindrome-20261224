# Summary

Node 22 program: one integer per stdin line, the longest palindromic
substring length. Manacher odd/even radii, O(n) per line, shared radii
buffer sized to the longest line. ASCII lines run over raw bytes;
non-ASCII lines decode to code points so length counts characters.
Empty line = 0, CRLF tolerated, no trailing newline needed.

Benchmarks (600 lines x 3,000 chars): Manacher over bytes 24 ms,
over JS string 103 ms, expand-around-center ~285 ms for only 20 lines.
