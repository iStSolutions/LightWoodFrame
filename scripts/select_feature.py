"""Select an authored Spec Kit feature; does not switch Git branches."""
import json, sys
from pathlib import Path
root = Path(__file__).resolve().parents[1]
if len(sys.argv) != 2:
    raise SystemExit('Usage: python scripts/select_feature.py 001-core-model')
name = sys.argv[1]
if Path(name).name != name or not name[:3].isdigit():
    raise SystemExit('Invalid feature name')
folder = root / 'specs' / name
if not (folder / 'spec.md').is_file():
    raise SystemExit('Unknown feature: ' + name)
(root / '.specify/feature.json').write_text(json.dumps({'feature_directory': 'specs/' + name}, indent=2) + '\n', encoding='utf-8')
print('Active feature: ' + name)
