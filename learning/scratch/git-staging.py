import subprocess
import tempfile
from pathlib import Path

folder = Path(tempfile.mkdtemp())

def git(command):
    result = subprocess.run("git " + command, shell=True, cwd=folder, capture_output=True, text=True)
    print(result.stdout + result.stderr, end="")

git("init --quiet")
(folder / "ramen.txt").write_text("I love ramen.")
(folder / "sushi.txt").write_text("I love sushi.")
git("add ramen.txt")
(folder / "ramen.txt").write_text("Ramen is delicious.")

git("status --short")