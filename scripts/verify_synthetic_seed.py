"""Verify elementary synthetic reference data; this is NOT the engineering engine."""
import json, math
from pathlib import Path
r=Path(__file__).resolve().parents[1]
c=json.loads((r/'benchmarks/synthetic/BM-001-seed.json').read_text())['checks']
def eq(a,b):
    assert math.isclose(a,b,rel_tol=1e-12,abs_tol=1e-12),(a,b)
u=c['ft_to_m'];eq(u['input_ft']*0.3048,u['expected_m'])
b=c['simply_supported_beam'];w,L=b['w_lbf_per_ft'],b['span_ft'];eq(w*L/2,b['expected_reaction_lbf']);eq(w*L**2/8,b['expected_max_moment_lbf_ft'])
s=c['rectangle_actual'];b,d=s['b_in'],s['d_in'];eq(b*d,s['expected_area_in2']);eq(b*d**3/12,s['expected_I_in4']);eq(b*d**2/6,s['expected_S_in3'])
t=c['tributary'];eq(t['surface_psf']*t['width_ft'],t['expected_line_plf'])
print('PASS: 7 elementary synthetic reference values; no production engineering calculations validated.')
