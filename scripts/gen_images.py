from PIL import Image, ImageDraw, ImageFont
import os, random

OUT = "src/assets/images"
os.makedirs(OUT, exist_ok=True)

FONT_DIR = "/usr/share/fonts/truetype/dejavu"
def font(size, bold=False):
    name = "DejaVuSans-Bold.ttf" if bold else "DejaVuSans.ttf"
    try:
        return ImageFont.truetype(f"{FONT_DIR}/{name}", size)
    except Exception:
        return ImageFont.load_default()

def rounded_rect(draw, box, radius, fill=None, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)

def text(draw, xy, s, size, fill, bold=False, anchor=None):
    draw.text(xy, s, font=font(size, bold), fill=fill, anchor=anchor)

# ---------- Dashboard mockup (product screenshot) ----------
W, H = 1600, 1000
img = Image.new("RGB", (W, H), "#0b1220")
d = ImageDraw.Draw(img)

for y in range(H):
    t = y / H
    r = int(11 + (24-11)*t)
    g = int(18 + (22-18)*t)
    b = int(32 + (46-32)*t)
    d.line([(0,y),(W,y)], fill=(r,g,b))

# ---- top bar ----
rounded_rect(d, [0,0,W,72], 0, fill="#111a2e")
rounded_rect(d, [32,20,56,52], 8, fill="#6366f1")
text(d, (68,26), "Apex Live", 20, "#f2f4ff", bold=True)

rounded_rect(d, [420,20,760,52], 10, fill="#1c2740", outline="#2a3654")
text(d, (444,28), "Search projects, releases, people…", 15, "#7683a8")

text(d, (W-320,30), "Ravi K.", 15, "#c7cdea", bold=True)
d.ellipse([W-360,18,W-324,54], fill="#f59e0b")
text(d, (W-352,28), "RK", 15, "#0b1220", bold=True)
for i,x in enumerate([W-260, W-220, W-180]):
    d.ellipse([x,24,x+24,48], fill="#1c2740")

# ---- sidebar ----
rounded_rect(d, [0,72,220,H], 0, fill="#0e1626")
nav_items = ["Overview", "Analytics", "Releases", "Feedback", "Team", "Settings"]
for i, label in enumerate(nav_items):
    y = 110 + i*58
    active = i == 1
    if active:
        rounded_rect(d, [16,y,204,y+40], 10, fill="#4338ca")
    d.rounded_rectangle([32,y+12,52,y+28], 6, fill="#818cf8" if active else "#2a3654")
    text(d, (64,y+11), label, 16, "#eef1fb" if active else "#8a93bd", bold=active)

# ---- stat cards ----
stats = [
    ("Active users", "12,847", "+8.2%", "#4f46e5", True),
    ("MRR", "$84,200", "+12.4%", "#0ea5e9", True),
    ("Conversion", "4.8%", "+0.6%", "#10b981", True),
    ("Churn", "1.2%", "-0.3%", "#f59e0b", False),
]
card_w, card_h, gap = 320, 150, 24
start_x = 220 + 32
for i, (label, value, delta, color, up) in enumerate(stats):
    x = start_x + i*(card_w+gap)
    y = 104
    rounded_rect(d, [x,y,x+card_w,y+card_h], 18, fill="#111c33")
    d.rounded_rectangle([x+24,y+24,x+56,y+56], 10, fill=color)
    text(d, (x+24,y+82), label, 15, "#8a93bd")
    text(d, (x+24,y+104), value, 26, "#f2f4ff", bold=True)
    delta_color = "#34d399" if up else "#f87171"
    arrow = "▲" if up else "▼"
    text(d, (x+card_w-92,y+112), f"{arrow} {delta}", 14, delta_color, bold=True)

# ---- chart panel ----
chart_x, chart_y = start_x, 104 + card_h + 32
chart_w, chart_h = card_w*4 + gap*3, 380
rounded_rect(d, [chart_x, chart_y, chart_x+chart_w, chart_y+chart_h], 20, fill="#111c33")
text(d, (chart_x+28, chart_y+22), "Weekly active users", 20, "#eef1fb", bold=True)

legend_x = chart_x+chart_w-260
d.rounded_rectangle([legend_x, chart_y+26, legend_x+14, chart_y+40], 3, fill="#6366f1")
text(d, (legend_x+22, chart_y+24), "This period", 14, "#a7b0cf")
d.rounded_rectangle([legend_x+150, chart_y+26, legend_x+164, chart_y+40], 3, fill="#22d3ee")
text(d, (legend_x+172, chart_y+24), "Peak day", 14, "#a7b0cf")

random.seed(7)
bars = 24
bar_area_x0 = chart_x+28
bar_area_x1 = chart_x+chart_w-28
bar_area_y0 = chart_y+90
bar_area_y1 = chart_y+chart_h-64
bw = (bar_area_x1-bar_area_x0)/bars * 0.6
gap_b = (bar_area_x1-bar_area_x0)/bars
month_labels = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
for i in range(bars):
    h = random.uniform(0.25,1.0)*(bar_area_y1-bar_area_y0)
    x0 = bar_area_x0 + i*gap_b
    x1 = x0+bw
    y1 = bar_area_y1
    y0 = bar_area_y1-h
    color = "#6366f1" if i != 17 else "#22d3ee"
    rounded_rect(d, [x0,y0,x1,y1], 6, fill=color)
    if i % 2 == 0:
        text(d, (x0+bw/2, bar_area_y1+14), month_labels[(i//2) % 12], 12, "#7683a8", anchor="mm")

# y-axis gridlines + labels
for gi, gy_label in enumerate(["40k","30k","20k","10k","0"]):
    gy = bar_area_y0 + gi*(bar_area_y1-bar_area_y0)/4
    d.line([(bar_area_x0, gy),(bar_area_x1, gy)], fill="#1c2947", width=1)
    text(d, (bar_area_x0-8, gy), gy_label, 12, "#5b6488", anchor="rm")

# ---- activity panel ----
panel_x = start_x
panel_y = chart_y + chart_h + 32
panel_w = chart_w
panel_h = H - panel_y - 32
rounded_rect(d, [panel_x, panel_y, panel_x+panel_w, panel_y+panel_h], 20, fill="#111c33")
text(d, (panel_x+28, panel_y+22), "Recent activity", 20, "#eef1fb", bold=True)

activity = [
    ("MK", "#f472b6", "Maya shipped", "Release v2.4.0 — checkout redesign", "2m ago"),
    ("NW", "#34d399", "New feedback from", "Northwind — “export is much faster now”", "18m ago"),
    ("+42", "#fbbf24", "Signups today", "42 new teams started a trial", "1h ago"),
]
for i, (initials, color, title, detail, when) in enumerate(activity):
    ry = panel_y + 66 + i*48
    d.ellipse([panel_x+28, ry, panel_x+56, ry+28], fill=color)
    text(d, (panel_x+42, ry+14), initials[:2], 12, "#0b1220", bold=True, anchor="mm")
    text(d, (panel_x+72, ry+2), f"{title}  {detail}", 15, "#c7cdea")
    text(d, (panel_x+panel_w-120, ry+2), when, 13, "#5b6488")

img.save(f"{OUT}/dashboard.png", optimize=True)
print("dashboard.png", img.size)

# ---------- Testimonial avatars (initials on gradient circle) ----------
avatars = [
    ("MK", "#6366f1", "#22d3ee"),
    ("RS", "#f59e0b", "#ef4444"),
    ("AL", "#10b981", "#0ea5e9"),
]
size = 200
big_font = font(76, bold=True)

for i, (initials, c1, c2) in enumerate(avatars):
    im = Image.new("RGB", (size, size), c1)
    dd = ImageDraw.Draw(im)
    for y in range(size):
        t = y/size
        def hex2rgb(h): return tuple(int(h[j:j+2],16) for j in (1,3,5))
        a = hex2rgb(c1); b = hex2rgb(c2)
        r = int(a[0]+(b[0]-a[0])*t); g = int(a[1]+(b[1]-a[1])*t); bl = int(a[2]+(b[2]-a[2])*t)
        dd.line([(0,y),(size,y)], fill=(r,g,bl))
    mask = Image.new("L", (size,size), 0)
    ImageDraw.Draw(mask).ellipse([0,0,size,size], fill=255)
    out = Image.composite(im, Image.new("RGB",(size,size),"#0b1220"), mask)
    dd2 = ImageDraw.Draw(out)
    bbox = dd2.textbbox((0,0), initials, font=big_font)
    tw, th = bbox[2]-bbox[0], bbox[3]-bbox[1]
    dd2.text(((size-tw)/2 - bbox[0], (size-th)/2 - bbox[1]), initials, font=big_font, fill="white")
    out.save(f"{OUT}/avatar-{i+1}.png", optimize=True)
    print(f"avatar-{i+1}.png saved")
