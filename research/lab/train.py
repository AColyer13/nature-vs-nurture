"""Sole mutable experiment script.

Do not edit or run this file while research/program.md is DRAFT or BLOCKED.
An approved experiment changes only this file, commits only this file, then
runs the harness. This placeholder does not fabricate a result.
"""

from __future__ import annotations

import sys


def main() -> int:
    print(
        "UNCONFIGURED: research/lab/train.py has no approved hypothesis or metric.",
        file=sys.stderr,
    )
    print("BLOCKED: refusing to fabricate a result.", file=sys.stderr)
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
