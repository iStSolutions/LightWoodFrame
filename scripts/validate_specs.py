"""Check starter documentation structure/traceability only, not engineering correctness."""
from pathlib import Path
import csv, json, re
root = Path(__file__).resolve().parents[1]
errors = []
features = sorted((root / 'specs').iterdir())
required = ('spec.md','plan.md','tasks.md','research.md','data-model.md','contracts/operations.md','quickstart.md','checklists/requirements.md')
with (root/'docs/REQUIREMENTS_TRACEABILITY.csv').open(encoding='utf-8',newline='') as f:
    rows=list(csv.DictReader(f))
seen=set()
for feat in features:
    if not feat.is_dir(): continue
    for name in required:
        if not (feat/name).is_file(): errors.append(f'{feat.name}: missing {name}')
    if any(not (feat/n).is_file() for n in required): continue
    spec=(feat/'spec.md').read_text(encoding='utf-8'); tasks=(feat/'tasks.md').read_text(encoding='utf-8')
    reqs=set(re.findall(r'\*\*(FR-\d{3}-\d{2})\*\*:',spec))
    tids=re.findall(r'^- \[.\] (T\d{3}) ',tasks,re.M)
    if len(tids)!=len(set(tids)): errors.append(f'{feat.name}: duplicate task IDs')
    mapped=[r for r in rows if r['feature']==feat.name]
    if reqs!={r['requirement_id'] for r in mapped}: errors.append(f'{feat.name}: requirement mapping mismatch')
    for r in mapped:
        if r['requirement_id'] in seen: errors.append('duplicate requirement '+r['requirement_id'])
        seen.add(r['requirement_id'])
        if any(x not in tids for x in r['task_ids'].split(';')): errors.append('unknown task for '+r['requirement_id'])
    if not reqs: errors.append(f'{feat.name}: no functional requirements')
active=json.loads((root/'.specify/feature.json').read_text())['feature_directory']
if not (root/active/'spec.md').is_file(): errors.append('invalid active feature')
if not (root/'.specify/memory/constitution.md').is_file(): errors.append('missing constitution')
if errors:
    print('FAIL: ' + '\n'.join(errors)); raise SystemExit(1)
print(f'PASS: {len(features)} feature folders, {len(rows)} traced requirements; all referenced task IDs exist; active feature {active}. Documentation checks only.')
