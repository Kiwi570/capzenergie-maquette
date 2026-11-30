"""Premier écran v2 : le ciel de l'aube sans son petit soleil (le grand soleil de la page se lève à sa place),
et le sol (collines et brume) détouré, posé par-dessus le soleil pour qu'il se cache derrière l'horizon.
Source : recu/grok/g-horizon-aube.jpg. Sorties : assets/images/grok/aube-ciel-*.webp et aube-sol-*.webp.
Lancer : python3 -I outils/aube.py"""
import os
import numpy as np
from PIL import Image, ImageFilter

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = Image.open(os.path.join(R, 'recu/grok/g-horizon-aube.jpg')).convert('RGB')
a = np.asarray(src).astype(np.float32)
H, W = a.shape[:2]
lum = a @ np.array([.299, .587, .114], dtype=np.float32)

# 1. Le petit soleil : point le plus chaud et lumineux près de l'horizon, au centre.
y0, y1, x0, x1 = int(H * .78), int(H * .93), int(W * .35), int(W * .65)
chaud = a[y0:y1, x0:x1, 0] - a[y0:y1, x0:x1, 2] + lum[y0:y1, x0:x1] * .5
sy, sx = np.unravel_index(np.argmax(chaud), chaud.shape)
sy, sx = sy + y0, sx + x0
r = int(H * .03)
ciel = a.copy()
for y in range(sy - r, sy + r + 1):
    g, d = ciel[y, sx - r - 3:sx - r].mean(0), ciel[y, sx + r + 1:sx + r + 4].mean(0)
    for x in range(sx - r, sx + r + 1):
        t = (x - (sx - r)) / (2 * r)
        ciel[y, x] = g * (1 - t) + d * t
# léger flou sur la zone réparée pour effacer la couture
ci = Image.fromarray(ciel.clip(0, 255).astype(np.uint8))
boite = (sx - r - 6, sy - r - 6, sx + r + 7, sy + r + 7)
ci.paste(ci.crop(boite).filter(ImageFilter.GaussianBlur(2.2)), boite[:2])
ciel = np.asarray(ci).astype(np.float32)

# 2. La ligne d'horizon, colonne par colonne : premier pixel nettement plus sombre que le ciel juste au-dessus.
lum2 = ciel @ np.array([.299, .587, .114], dtype=np.float32)
ligne = np.zeros(W, dtype=np.float32)
for x in range(W):
    col = lum2[:, x]
    yh = None
    for y in range(int(H * .78), int(H * .95)):
        ref = col[y - 12:y - 4].mean()
        if col[y] < ref * .88:
            yh = y; break
    ligne[x] = yh if yh is not None else np.nan
ok = ~np.isnan(ligne)
ligne = np.interp(np.arange(W), np.arange(W)[ok], ligne[ok])
from scipy.ndimage import median_filter, uniform_filter1d  # noqa
ligne = uniform_filter1d(median_filter(ligne, 25), 9)
yy = np.arange(H)[:, None]
alpha = np.clip((yy - (ligne[None, :] - 2)) / 3, 0, 1)
sol = np.dstack([ciel, alpha * 255]).clip(0, 255).astype(np.uint8)
print(f'soleil retiré en {sx},{sy} (rayon {r}) · horizon de {ligne.min() / H:.3f} à {ligne.max() / H:.3f} de la hauteur')

out = os.path.join(R, 'assets/images/grok')
ciel_im, sol_im = Image.fromarray(ciel.clip(0, 255).astype(np.uint8)), Image.fromarray(sol, 'RGBA')
for w in (960, 1440, 1920):
    h = round(w * H / W)
    ciel_im.resize((w, h), Image.LANCZOS).save(f'{out}/aube-ciel-{w}.webp', 'WEBP', quality=80, method=6)
    sol_im.resize((w, h), Image.LANCZOS).save(f'{out}/aube-sol-{w}.webp', 'WEBP', quality=82, method=6)
# Téléphone (portrait 9:16) : bande centrale.
cw = round(H * 9 / 16); cx = (W - cw) // 2
for w in (640,):
    h = round(w * 16 / 9)
    ciel_im.crop((cx, 0, cx + cw, H)).resize((w, h), Image.LANCZOS).save(f'{out}/aube-ciel-mobile-{w}.webp', 'WEBP', quality=80, method=6)
    sol_im.crop((cx, 0, cx + cw, H)).resize((w, h), Image.LANCZOS).save(f'{out}/aube-sol-mobile-{w}.webp', 'WEBP', quality=82, method=6)
print('ciel et sol écrits')
