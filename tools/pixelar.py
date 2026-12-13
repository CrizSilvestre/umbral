#!/usr/bin/env python3
"""pixelar.py: turns an AI image (pseudo pixel art on a flat chroma background)
into a real game sprite: transparent background, true pixel grid, shared palette,
cleanup and selective outline.

Usage:
  python3 tools/pixelar.py in.png out.png --alto 112 [--colores 28] [--espejo]
         [--rejilla auto|N] [--sin-contorno] [--recorte x0,y0,x1,y1]

Writes out.png (native size, RGBA) and out@4.png (×4 preview on a dark background).
Prints a JSON line with {w,h,celda,colores}.
"""
import sys, json, argparse
import numpy as np
from PIL import Image

# ---------------- colour: sRGB <-> OKLab ----------------
def _lin(c):
    c = c / 255.0
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)

def _gam(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * np.power(c, 1 / 2.4) - 0.055) * 255.0

def rgb2ok(rgb):
    r, g, b = [_lin(rgb[..., i].astype(np.float64)) for i in range(3)]
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l, m, s = np.cbrt(l), np.cbrt(m), np.cbrt(s)
    return np.stack([0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
                     1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
                     0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s], -1)

def ok2rgb(lab):
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]
    l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
    g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
    bb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    return np.stack([_gam(r), _gam(g), _gam(bb)], -1)

# ---------------- background ----------------
def mascara_fondo(rgb, tol=0.16, tol_int=0.09):
    """True = background. Flood fill from the border by OKLab distance to the key colour."""
    H, W, _ = rgb.shape
    borde = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
    clave = np.median(borde, axis=0)
    lab = rgb2ok(rgb)
    d = np.linalg.norm(lab - rgb2ok(clave[None, None, :].astype(np.float64))[0, 0], axis=-1)
    cerca = d < tol
    fondo = np.zeros((H, W), bool)
    # BFS flood fill (iterative, vectorised by dilation)
    semilla = np.zeros((H, W), bool)
    semilla[0, :] = cerca[0, :]; semilla[-1, :] = cerca[-1, :]
    semilla[:, 0] |= cerca[:, 0]; semilla[:, -1] |= cerca[:, -1]
    fondo = semilla
    while True:
        n = fondo.copy()
        n[1:, :] |= fondo[:-1, :]; n[:-1, :] |= fondo[1:, :]
        n[:, 1:] |= fondo[:, :-1]; n[:, :-1] |= fondo[:, 1:]
        n &= cerca
        if (n == fondo).all():
            break
        fondo = n
    # pockets enclosed by the figure that are almost exactly the key colour
    fondo |= d < tol_int
    return fondo, clave

def despill(rgb, fondo, clave, radio=6, global_verde=True):
    """Removes the key colour's halo from pixels near the background."""
    banda = fondo.copy()
    for _ in range(radio):
        n = banda.copy()
        n[1:, :] |= banda[:-1, :]; n[:-1, :] |= banda[1:, :]
        n[:, 1:] |= banda[:, :-1]; n[:, :-1] |= banda[:, 1:]
        banda = n
    banda &= ~fondo
    out = rgb.astype(np.float64).copy()
    k = clave.astype(np.float64)
    dom = np.argmax(k)  # dominant channel of the key
    if k[1] > 200 and k[0] < 80 and k[2] < 80:          # green: global despill (the palettes carry no pure green)
        lim = np.maximum(out[..., 0], out[..., 2])
        if global_verde:
            out[..., 1] = np.minimum(out[..., 1], lim)
        else:
            out[..., 1] = np.where(banda, np.minimum(out[..., 1], lim), out[..., 1])
    elif k[0] > 200 and k[2] > 200 and k[1] < 80:       # magenta
        lim = out[..., 1] + 30
        for c in (0, 2):
            out[..., c] = np.where(banda, np.minimum(out[..., c], np.maximum(lim, out[..., 2 - c])), out[..., c])
    return out

# ---------------- grid ----------------
def energia(rgb, opaco):
    f = rgb.astype(np.float64)
    ex = np.abs(f[:, 1:] - f[:, :-1]).sum(-1) * (opaco[:, 1:] | opaco[:, :-1])
    ey = np.abs(f[1:, :] - f[:-1, :]).sum(-1) * (opaco[1:, :] | opaco[:-1, :])
    return ex.sum(0), ey.sum(1)

def periodo(e, smin=3.0, smax=24.0):
    """Returns (s, offset, score): the comb that best catches the edges."""
    e = e / (e.mean() + 1e-9)
    n = len(e)
    mejor = []
    for s in np.arange(smin, smax, 0.02):
        best = (0, 0)
        for o in np.arange(0, s, 0.25):
            pos = np.round(np.arange(o, n - 1, s)).astype(int)
            pos = pos[(pos >= 0) & (pos < n)]
            if len(pos) < 8:
                continue
            sc = e[pos].mean()
            if sc > best[0]:
                best = (sc, o)
        mejor.append((s, best[1], best[0]))
    sc = np.array([m[2] for m in mejor])
    top = sc.max()
    for s, o, v in mejor:              # smallest s close to the max (avoids the 2s, 3s harmonics)
        if v >= 0.86 * top:
            return s, o, v
    return mejor[int(sc.argmax())]

# ---------------- k-means in OKLab ----------------
def kmeans(X, k, it=24, sem=7):
    rng = np.random.default_rng(sem)
    n = len(X)
    if n <= k:
        return X.copy(), np.arange(n)
    c = [X[rng.integers(n)]]
    d2 = np.full(n, np.inf)
    for _ in range(1, k):                       # k-means++
        d2 = np.minimum(d2, ((X - c[-1]) ** 2).sum(1))
        c.append(X[rng.choice(n, p=d2 / d2.sum())])
    C = np.array(c)
    for _ in range(it):
        lab = ((X[:, None, :] - C[None]) ** 2).sum(-1).argmin(1)
        for j in range(k):
            m = lab == j
            if m.any():
                C[j] = X[m].mean(0)
    lab = ((X[:, None, :] - C[None]) ** 2).sum(-1).argmin(1)
    return C, lab

# ---------------- main pipeline ----------------
def pixelar(ruta, alto=112, colores=28, espejo=False, rejilla='auto', contorno=True, recorte=None,
            tol=0.16, max_ancho=None, conserva_verde=False, margen_rejilla=0.25):
    im = Image.open(ruta).convert('RGB')
    if recorte:
        im = im.crop(recorte)
    rgb = np.asarray(im).astype(np.float64)
    fondo, clave = mascara_fondo(rgb, tol=tol)
    rgb = despill(rgb, fondo, clave, global_verde=not conserva_verde)
    opaco = ~fondo
    ys, xs = np.where(opaco)
    if not len(ys):
        raise SystemExit('nothing left after removing the background')
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    alto_src = y1 - y0
    f = alto_src / float(alto)
    if max_ancho and (x1 - x0) / f > max_ancho:
        f = (x1 - x0) / float(max_ancho)
    # grid: if the detected one fits the desired scale (±14 %), it is used for fidelity
    s, ox, oy = f, x0 % f, y0 % f
    info = {'celda_objetivo': round(f, 2)}
    if rejilla == 'auto':
        ex, ey = energia(rgb, opaco)
        sx, oxx, scx = periodo(ex)
        sy, oyy, scy = periodo(ey)
        sd = (sx + sy) / 2
        info.update(celda_detectada=round(sd, 2), puntuacion=round(float(min(scx, scy)), 2))
        # the harmonic (1x, 2x, 3x, 4x) closest to the desired scale, if it is close enough
        mult = min((1, 2, 3, 4), key=lambda m: abs(sd * m - f))
        if abs(sd * mult - f) / f < margen_rejilla and min(scx, scy) > 1.6:
            s, ox, oy = sd * mult, oxx, oyy
    elif rejilla not in (None, 'auto'):
        s = float(rejilla); ox, oy = x0 % s, y0 % s
    info['celda'] = round(s, 2)
    # cell grid covering the figure's box
    gx = np.arange(ox + np.floor((x0 - ox) / s) * s, x1 + s, s)
    gy = np.arange(oy + np.floor((y0 - oy) / s) * s, y1 + s, s)
    W, H = len(gx) - 1, len(gy) - 1
    lab = rgb2ok(rgb)
    out = np.zeros((H, W, 3)); al = np.zeros((H, W), bool)
    m = max(0, int(s * 0.2))
    for j in range(H):
        a0, a1 = int(round(gy[j])), int(round(gy[j + 1]))
        for i in range(W):
            b0, b1 = int(round(gx[i])), int(round(gx[i + 1]))
            if a1 <= a0 or b1 <= b0:
                continue
            blk = opaco[max(0, a0):a1, max(0, b0):b1]
            if blk.size == 0 or blk.mean() < 0.5:
                continue
            c0, c1, d0, d1 = a0 + m, a1 - m, b0 + m, b1 - m
            if c1 <= c0 or d1 <= d0:
                c0, c1, d0, d1 = a0, a1, b0, b1
            sub = lab[max(0, c0):c1, max(0, d0):d1]
            ok = opaco[max(0, c0):c1, max(0, d0):d1]
            px = sub[ok] if ok.any() else sub.reshape(-1, 3)
            out[j, i] = np.median(px, 0)
            al[j, i] = True
    # palette
    X = out[al]
    C, et = kmeans(X, min(colores, len(X)))
    q = np.zeros_like(out); q[al] = C[et]
    idx = -np.ones((H, W), int); idx[al] = et
    # cleanup: lone pixels and one-pixel holes
    def vecinos(a):
        p = np.pad(a, 1)
        return [p[:-2, 1:-1], p[2:, 1:-1], p[1:-1, :-2], p[1:-1, 2:]]
    v = vecinos(al)
    solos = al & ~(v[0] | v[1] | v[2] | v[3])
    al &= ~solos
    v = vecinos(al)
    huecos = ~al & v[0] & v[1] & v[2] & v[3]
    if huecos.any():
        pi = np.pad(idx, 1, constant_values=-1)
        for j, i in zip(*np.where(huecos)):
            nb = [pi[j, i + 1], pi[j + 2, i + 1], pi[j + 1, i], pi[j + 1, i + 2]]
            nb = [x for x in nb if x >= 0]
            if nb:
                idx[j, i] = max(set(nb), key=nb.count); q[j, i] = C[idx[j, i]]; al[j, i] = True
    rgbq = ok2rgb(q)
    alfa = al.astype(np.uint8) * 255
    # selective outline: the outer silhouette gets a dark edge where the edge is light
    if contorno:
        W2, H2 = W + 2, H + 2
        rgb2 = np.zeros((H2, W2, 3)); a2 = np.zeros((H2, W2), np.uint8)
        rgb2[1:-1, 1:-1] = rgbq; a2[1:-1, 1:-1] = alfa
        L = q[..., 0]
        oscuro = C[np.argmin(C[:, 0])].copy()
        oscuro[0] = min(oscuro[0], 0.16)
        col_os = ok2rgb(oscuro[None, None, :])[0, 0]
        Lp = np.ones((H2, W2)); Lp[1:-1, 1:-1] = np.where(al, L, 1)
        ap = a2 > 0
        nb = np.zeros_like(ap); lmin = np.ones((H2, W2))
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            sh = np.roll(np.roll(ap, dy, 0), dx, 1)
            shL = np.roll(np.roll(Lp, dy, 0), dx, 1)
            nb |= sh
            lmin = np.where(sh, np.minimum(lmin, shL), lmin)
        poner = ~ap & nb & (lmin > 0.30)
        rgb2[poner] = col_os; a2[poner] = 255
        rgbq, alfa = rgb2, a2
    img = np.dstack([np.clip(rgbq, 0, 255), alfa]).astype(np.uint8)
    if espejo:
        img = img[:, ::-1]
    info.update(w=int(img.shape[1]), h=int(img.shape[0]), colores=int(len(C)))
    return Image.fromarray(img), info

def vista(img, esc=4, fondo=(18, 16, 24)):
    w, h = img.size
    big = img.resize((w * esc, h * esc), Image.NEAREST)
    bg = Image.new('RGBA', big.size, fondo + (255,))
    bg.alpha_composite(big)
    return bg

if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('entrada'); ap.add_argument('salida')
    ap.add_argument('--alto', type=int, default=112)
    ap.add_argument('--ancho-max', type=int, default=None)
    ap.add_argument('--colores', type=int, default=28)
    ap.add_argument('--espejo', action='store_true')
    ap.add_argument('--rejilla', default='auto')
    ap.add_argument('--sin-contorno', action='store_true')
    ap.add_argument('--tol', type=float, default=0.16)
    ap.add_argument('--recorte', default=None)
    ap.add_argument('--conserva-verde', action='store_true')
    a = ap.parse_args()
    rec = tuple(int(x) for x in a.recorte.split(',')) if a.recorte else None
    img, info = pixelar(a.entrada, a.alto, a.colores, a.espejo, a.rejilla, not a.sin_contorno, rec, a.tol, a.ancho_max, a.conserva_verde)
    img.save(a.salida)
    vista(img).save(a.salida.replace('.png', '@4.png'))
    print(json.dumps(info))
