"""Add Polish letters to Dimbo (CC BY-SA 3.0, GrandChaos9000) -> "Dimbo PL" (same licence).
Composes acute/dot/ogonek/stroke from Dimbo's own shapes so the new letters match the original."""
import math, sys
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.recordingPen import RecordingPen, DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.reverseContourPen import ReverseContourPen

src, out = sys.argv[1], sys.argv[2]
f = TTFont(src)
glyf, hmtx, cmap = f["glyf"], f["hmtx"], f.getBestCmap()
gs = f.getGlyphSet()

def bounds(name):
    bp = BoundsPen(gs); gs[name].draw(bp); return bp.bounds

def contours(name):
    rp = DecomposingRecordingPen(gs); gs[name].draw(rp)
    cs, cur = [], []
    for op, args in rp.value:
        cur.append((op, args))
        if op in ("closePath", "endPath"):
            cs.append(cur); cur = []
    return cs

def replay(ops, pen):
    for op, args in ops:
        getattr(pen, op)(*args)

def cbounds(ops):
    pts = [p for _, args in ops for p in args]
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    return min(xs), min(ys), max(xs), max(ys)

# --- accent sources ---------------------------------------------------------
acute_ops = contours("acute")[0]
ab = cbounds(acute_ops)
# lowercase acute height: measured from oacute (o + acute)
oac = [c for c in contours("oacute")]
o_cs = contours("o")
extra = [c for c in oac if cbounds(c)[1] > bounds("o")[3] - 10][0]
lc_acute_dy = cbounds(extra)[1] - ab[1]
Oac = contours("Oacute")
extraU = [c for c in Oac if cbounds(c)[1] > bounds("O")[3] - 10][0]
uc_acute_dy = cbounds(extraU)[1] - ab[1]

i_cs = contours("i")
dot_ops = max(i_cs, key=lambda c: cbounds(c)[1])
db = cbounds(dot_ops)
lc_dot_y = db[1]  # dot bottom as on i
x_height = bounds("o")[3]

def new_glyph(name, base, parts, unicode, adv=None):
    pen = TTGlyphPen(gs)
    for c in contours(base):
        replay(c, pen)
    for ops, dx, dy, transform in parts:
        t = TransformPen(pen, transform or (1, 0, 0, 1, dx, dy))
        replay(ops, t)
    g = pen.glyph()
    glyf[name] = g
    g.recalcBounds(glyf)
    hmtx[name] = (adv or hmtx[base][0], g.xMin)
    for table in f["cmap"].tables:
        if table.isUnicode():
            table.cmap[unicode] = name
    if name not in f.getGlyphOrder():
        f.setGlyphOrder(f.getGlyphOrder() + [name])

def centered_dx(base, part_bounds, bias=0):
    b = bounds(base)
    return (b[0] + b[2]) / 2 - (part_bounds[0] + part_bounds[2]) / 2 + bias

# acute letters
for base, uni, upper, bias in [("c", 0x107, False, 20), ("n", 0x144, False, 0), ("s", 0x15B, False, 0), ("z", 0x17A, False, 0),
                               ("C", 0x106, True, 30), ("N", 0x143, True, 0), ("S", 0x15A, True, 0), ("Z", 0x179, True, 0)]:
    dy = uc_acute_dy if upper else lc_acute_dy
    if upper:
        dy += bounds(base)[3] - bounds("O")[3]
    else:
        dy += bounds(base)[3] - bounds("o")[3]
    dx = centered_dx(base, ab, bias)
    new_glyph(base + "acute", base, [(acute_ops, dx, dy, None)], uni)

# dot above
for base, uni, upper in [("z", 0x17C, False), ("Z", 0x17B, True)]:
    gap = db[1] - bounds("i")[3] if False else 0
    # same gap between letter top and dot as i's dot over x-height
    gap = db[1] - x_height
    dy = bounds(base)[3] + gap - db[1]
    dx = centered_dx(base, db)
    new_glyph(base + "dotaccent", base, [(dot_ops, dx, dy, None)], uni)

# ogonek: Dimbo-style rounded hook drawn as a filled shape
def ogonek_ops(scale=1.0):
    pen = RecordingPen()
    s = scale
    # outer edge from attachment (top) down, sweep to the right tip, back up inner edge
    pts_q = [
        ("moveTo", ((0, 40),)),
        ("qCurveTo", ((-150*s, -60*s), (-130*s, -230*s))),
        ("qCurveTo", ((-110*s, -380*s), (60*s, -385*s))),
        ("qCurveTo", ((140*s, -385*s), (190*s, -350*s))),
        ("lineTo", ((180*s, -235*s),)),
        ("qCurveTo", ((125*s, -258*s), (78*s, -255*s))),
        ("qCurveTo", ((28*s, -252*s), (28*s, -190*s))),
        ("qCurveTo", ((28*s, -95*s), (160*s, 30*s))),
        ("closePath", ()),
    ]
    pen.value = pts_q
    return pen.value

for base, uni, upper in [("a", 0x105, False), ("e", 0x119, False), ("A", 0x104, True), ("E", 0x118, True)]:
    b = bounds(base)
    s = 1.12 if upper else 1.0
    ops = ogonek_ops(s)
    # attach near the bottom right; the hook sits just under the baseline curve
    ax = b[2] - (230 if not upper else 260) * (1 if base != "e" else 1.0)
    ay = b[1] + (95 if not upper else 70)
    new_glyph(base + "ogonek", base, [(ops, ax, ay, None)], uni)

# l/L with stroke: rounded capsule rotated ~ 28 degrees
def capsule_ops(cx, cy, length, thick, angle_deg):
    r = thick / 2; a = math.radians(angle_deg)
    ux, uy = math.cos(a), math.sin(a); nx, ny = -uy, ux
    half = length / 2 - r
    p1 = (cx - ux*half, cy - uy*half); p2 = (cx + ux*half, cy + uy*half)
    def pt(p, sx, sy): return (round(p[0] + sx), round(p[1] + sy))
    k = 1.0  # quadratic control at corner of square around the cap gives a decent round
    ops = [
        ("moveTo", (pt(p1, nx*r, ny*r),)),
        ("lineTo", (pt(p2, nx*r, ny*r),)),
        ("qCurveTo", (pt(p2, nx*r + ux*r*k, ny*r + uy*r*k), pt(p2, ux*r, uy*r))),
        ("qCurveTo", (pt(p2, -nx*r + ux*r*k, -ny*r + uy*r*k), pt(p2, -nx*r, -ny*r))),
        ("lineTo", (pt(p1, -nx*r, -ny*r),)),
        ("qCurveTo", (pt(p1, -nx*r - ux*r*k, -ny*r - uy*r*k), pt(p1, -ux*r, -uy*r))),
        ("qCurveTo", (pt(p1, nx*r - ux*r*k, ny*r - uy*r*k), pt(p1, nx*r, ny*r))),
        ("closePath", ()),
    ]
    return ops

lb = bounds("l"); Lb = bounds("L")
l_cx = (lb[0] + lb[2]) / 2
new_glyph("lslash", "l", [(capsule_ops(l_cx, 760, 560, 150, 32), 0, 0, None)], 0x142, adv=hmtx["l"][0] + 60)
stemL = Lb[0] + 135
new_glyph("Lslash", "L", [(capsule_ops(stemL + 20, 820, 600, 160, 32), 0, 0, None)], 0x141)

# naming: keep original credit, mark as modified
name = f["name"]
for rec in list(name.names):
    if rec.nameID in (1, 4, 6, 16):
        val = rec.toUnicode()
        rec.string = val.replace("Dimbo", "Dimbo PL") if rec.nameID != 6 else val.replace("Dimbo", "DimboPL")
name.setName("Dimbo PL: Dimbo by GrandChaos9000 (CC BY-SA 3.0) with Polish letters added for abc.org.pl (2026).", 5, 3, 1, 0x409)
f["maxp"].recalc(f)
f.save(out)
print("ok", out)
