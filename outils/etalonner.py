"""Étalonnage commun des photos du client (v2) : une seule lumière sur tout le site.
Saturation baissée, rouges et prunes ramenés vers le corail du site, ombres relevées, légère chaleur d'aube.
À relancer après chaque `produire.mjs` qui refait ces images : python3 -I outils/etalonner.py
Les fichiers déjà étalonnés sont notés dans donnees/etalonnage.json (jamais deux fois)."""
import json, glob, os, sys
import numpy as np
from PIL import Image

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# Force par image : 1 = étalonnage complet ; plus bas pour les photos déjà douces.
PHOTOS = {
    'massage-dos': 1.0, 'reflexologie-pied': 1.0, 'sportif-jambe': 1.0, 'sportif-plein-air': .8, 'mains-dos': 1.0,
    'carole-cabinet': .7, 'cabinet': .8, 'cabinet-table': 1.0, 'salle-attente': .7, 'amma': .8, 'salon': .9,
    'carole-seance': .45, 'carole-portrait': .35, 'cabinet-clair': .8,
}
# Photos trop orangées (coucher de soleil) : on refroidit en plus les orangés et les blancs.
FROIDES = {'carole-portrait': 1.0}

def refroidir(im, k):
    hsv = np.asarray(im.convert('RGB').convert('HSV')).astype(np.float32)
    h, s, v = hsv[..., 0] * 360 / 255, hsv[..., 1] / 255, hsv[..., 2] / 255
    orange = np.clip(1 - np.abs(h - 30) / 22, 0, 1) * k
    s = s * (1 - .32 * orange)
    hsv2 = np.stack([h * 255 / 360, s * 255, v * 255], -1).clip(0, 255).astype(np.uint8)
    out = np.asarray(Image.fromarray(hsv2, 'HSV').convert('RGB')).astype(np.float32) / 255
    out[..., 0] *= 1 - .035 * k
    out[..., 2] *= 1 + .05 * k
    return Image.fromarray((out.clip(0, 1) * 255).astype(np.uint8))

def etalonner(im, k):
    rgb = np.asarray(im.convert('RGB')).astype(np.float32) / 255
    hsv = np.asarray(im.convert('RGB').convert('HSV')).astype(np.float32)
    h, s, v = hsv[..., 0] * 360 / 255, hsv[..., 1] / 255, hsv[..., 2] / 255
    # Rouges (330°–20°) et prunes (290°–330°), seulement quand ils sont saturés.
    rouge = np.clip(1 - np.minimum(np.abs(((h - 2 + 180) % 360) - 180) / 28, 1), 0, 1)
    prune = np.clip(1 - np.abs(h - 315) / 30, 0, 1)
    poids = np.clip((s - .3) / .3, 0, 1)
    wr, wp = rouge * poids * k, prune * poids * k
    # Teinte : le rouge glisse vers le corail (12°).
    d = ((12 - h + 180) % 360) - 180
    h = (h + d * .55 * wr) % 360
    s = s * (1 - .5 * wr) * (1 - .6 * wp) * (1 - .2 * k)
    v = np.clip(v + (1 - v) * .07 * k, 0, 1)
    v = v ** (1 - .08 * k)
    hsv2 = np.stack([h * 255 / 360, s * 255, v * 255], -1).clip(0, 255).astype(np.uint8)
    out = np.asarray(Image.fromarray(hsv2, 'HSV').convert('RGB')).astype(np.float32) / 255
    out[..., 0] *= 1 + .02 * k
    out[..., 2] *= 1 - .03 * k
    return Image.fromarray((out.clip(0, 1) * 255).astype(np.uint8))

def main():
    fiche = os.path.join(RACINE, 'donnees', 'etalonnage.json')
    faits = json.load(open(fiche)) if os.path.exists(fiche) else {}
    seulement = sys.argv[1:]
    n = 0
    for nom, k in PHOTOS.items():
        if seulement and nom not in seulement: continue
        for f in sorted(glob.glob(os.path.join(RACINE, 'assets', 'images', f'{nom}-*.webp'))):
            base = os.path.basename(f)
            if not base[len(nom) + 1:].split('.')[0].replace('mobile-', '').isdigit(): continue
            taille = os.path.getsize(f)
            if faits.get(base) == taille: continue
            im = Image.open(f)
            etalonner(im, k).save(f, 'WEBP', quality=82, method=6)
            faits[base] = os.path.getsize(f)
            n += 1
    for nom, k in FROIDES.items():
        if seulement and nom not in seulement: continue
        for f in sorted(glob.glob(os.path.join(RACINE, 'assets', 'images', f'{nom}-*.webp'))):
            base = os.path.basename(f)
            if faits.get('froid:' + base) == os.path.getsize(f): continue
            refroidir(Image.open(f), k).save(f, 'WEBP', quality=82, method=6)
            faits['froid:' + base] = faits[base] = os.path.getsize(f)
            n += 1
    json.dump(faits, open(fiche, 'w'), indent=1, sort_keys=True)
    print(f'{n} fichier(s) étalonné(s)')

if __name__ == '__main__':
    main()
