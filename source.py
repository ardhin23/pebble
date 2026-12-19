"""Create the public corresponding source archive from an explicit allowlist."""
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import os
os.chdir(Path(__file__).resolve().parent)
with ZipFile('public/pebble-source.zip','w',ZIP_DEFLATED) as z:
 for folder in ['app','docs','tests','licenses','.github']:
  for p in sorted(Path(folder).rglob('*')):
   if p.is_file() and not p.is_symlink() and p.suffix in ('.js','.mjs','.json','.css','.md','.txt','.yml'):z.write(p)
 for p in ['public/about.html','public/information.js','public/pebble.svg','public/canonical.js','public/pebble-ready-v4.svg','public/robots.txt','public/sitemap.xml','handbook.py','public/handbook.html','LICENSE','NOTICE','README.md','PRIVACY.md','CHANGELOG.md','CONTRIBUTING.md','SECURITY.md','ACCESSIBILITY.md','package.json','package-lock.json','public/credits.txt','public/LICENSE.txt','prepare.mjs','offline.mjs','next.config.mjs','test.mjs','source.py','.gitignore','Default_cards.json']:
  z.write(p)
