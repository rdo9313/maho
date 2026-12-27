request = """
Update the drills page in web/src/Drills.jsx.

Make the requested changes to the page's layout and presentation.
Preserve the existing functionality, drill content, component behavior,
and navigation. Do not modify any other files.

After making the changes, verify that the page works correctly and
that no unrelated functionality has been affected.
"""

allowed = ["web/src/Drills.jsx"]

changed = ["web/src/Drills.jsx", "web/src/index.css", "web/package.json"]

print(request)

for file in changed:
    if file not in allowed:
        print(file)