import os, zipfile
root = os.path.dirname(os.path.abspath(__file__))
dest = os.path.join(os.path.dirname(root), 'ProyectoWebEdu.zip')
with zipfile.ZipFile(dest, 'w', zipfile.ZIP_DEFLATED) as z:
    for folder, subs, files in os.walk(root):
        for f in files:
            path = os.path.join(folder, f)
            arcname = os.path.relpath(path, root)
            z.write(path, arcname)
print('ZIP_CREATED:', dest)
