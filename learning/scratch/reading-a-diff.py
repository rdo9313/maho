import subprocess
import tempfile
from pathlib import Path

folder = Path(tempfile.mkdtemp())

def git(command):
    result = subprocess.run("git " + command, shell=True, cwd=folder, capture_output=True, text=True)
    print(result.stdout + result.stderr, end="")

git("init --quiet")

# 1. Create the initial file
(folder / "phrases.txt").write_text("one\ntwo\nthree\n")

# 2. Stage it
git("add phrases.txt")

# 3. Modify the file
(folder / "phrases.txt").write_text("one\nTWO\nthree\nfour\n")

# 4. Show the diff
git("diff")

# 5. Print a divider
print("=====")

# 6. Stage again and show the diff
git("add phrases.txt")
git("diff")