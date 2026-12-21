"""Create the installable ZIP locally. Run with Python 3.9+."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
NAME = "web-design-picker"
SOURCE = ROOT / "skills" / NAME
FILES = ("SKILL.md", "agents/openai.yaml", "assets/workbench.html",
         "references/design-review.md")


def main():
    members = {f"{NAME}/{name}": SOURCE / name for name in FILES}
    members[f"{NAME}/LICENSE"] = ROOT / "LICENSE"
    for path in members.values():
        if path.is_symlink() or not path.is_file() or not path.stat().st_size:
            raise ValueError(f"Missing or invalid file: {path}")
    target = ROOT / f"{NAME}-skill.zip"
    with ZipFile(target, "w", ZIP_DEFLATED) as archive:
        for name, path in members.items():
            archive.write(path, name)
    with ZipFile(target) as archive:
        if set(archive.namelist()) != set(members) or archive.testzip() is not None:
            raise ValueError("Archive verification failed")
    print(target.name)


if __name__ == "__main__":
    main()
