"""Import finalized resumes without regenerating or rewriting their contents.

Usage: python3 scripts/build_resume.py /path/to/Senior_IC.pdf /path/to/Team_Lead.pdf
The historical public filename remains an alias of the primary Senior IC resume.
"""

import argparse
from pathlib import Path
from shutil import copyfile

ROOT = Path(__file__).resolve().parents[1]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("senior_ic", type=Path)
    parser.add_argument("team_lead", type=Path)
    args = parser.parse_args()

    for source in [args.senior_ic, args.team_lead]:
        if not source.is_file() or not source.read_bytes().startswith(b"%PDF-"):
            parser.error(f"Expected a finalized PDF: {source}")

    targets = [
        (args.senior_ic, "Monique_Dejarlo_Senior_IC.pdf"),
        (args.team_lead, "Monique_Dejarlo_Hands_On_Team_Lead.pdf"),
        (args.senior_ic, "Monique_Dejarlo_Resume.pdf"),
    ]
    for source, filename in targets:
        target = ROOT / "static" / filename
        if source.resolve() != target.resolve():
            copyfile(source, target)
        print(target)


if __name__ == "__main__":
    main()
