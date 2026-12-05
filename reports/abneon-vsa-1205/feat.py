import pandas as pd, numpy as np, pickle, sys
H = 3600_000; H4 = 4 * H; D = 86400_000
V1, V4, VD, V15 = pickle.load(open('vol.pkl', 'rb'))
h1 = pd.read_csv('h1.csv', header=None, names=['symbol', 't', 'o', 'h', 'l', 'c', 'v'])
P1 = {s: d[['t', 'o', 'h', 'l', 'c']].to_numpy() for s, d in h1.groupby('symbol')}
h4 = pd.read_csv('/home/claude/stl2/h4all.csv', header=None, names=['symbol', 't', 'o', 'h', 'l', 'c', 'v']).drop_duplicates(['symbol', 't'])
P4 = {s: d.sort_values('t')[['t', 'o', 'h', 'l', 'c']].to_numpy() for s, d in h4.groupby('symbol')}
d1 = pd.read_csv('/home/claude/stl2/d1.csv', header=None, names=['symbol', 'tf', 't', 'o', 'h', 'l', 'c', 'v']).drop_duplicates(['symbol', 't'])
PD = {s: d.sort_values('t')[['t', 'o', 'h', 'l', 'c']].to_numpy() for s, d in d1.groupby('symbol')}
BTC4 = P4.get('BTC-USDT')
BRIGHT = set('OMW')


def colat(V, s, t, step):
    """Lucy colour of the bar that opens at t (+ '+' green / '-' red from price where known), None if unknown."""
    if s not in V: return None
    g, tot, col = V[s]
    i = (t - g[0]) // step
    if i < 0 or i >= len(g) or g[i] != t: return None
    return col[i]


def cols_range(V, s, t0, t1, step):
    if s not in V: return []
    g, tot, col = V[s]
    i0 = max(0, (t0 - g[0]) // step); i1 = min(len(g), (t1 - g[0]) // step)
    return list(col[i0:i1]) if i1 > i0 else []


def bar(P, s, t):
    a = P.get(s)
    if a is None: return None
    i = np.searchsorted(a[:, 0], t)
    return a[i] if i < len(a) and a[i, 0] == t else None


def sign(b):
    return None if b is None else ('+' if b[4] >= b[1] else '-')


def simulate(s, entry_t_close, entry, bottom, partial=False):
    """Current ABNeon management on 1H bars: stop -8, BE at +10, trail from +20 at 20pp, cancel on 4H close < bottom,
    4 days. Same-bar conflicts → stop first. Fee 0.1%."""
    a = P1.get(s)
    if a is None: return None
    i = np.searchsorted(a[:, 0], entry_t_close)
    end = entry_t_close + 4 * 24 * H
    stop = entry * 0.92; peak = entry; be = False; trail = False; part = None
    last = None
    while i < len(a) and a[i, 0] < end:
        t, o, h, l, c = a[i]
        last = c
        if l <= stop:
            px = min(stop, o)
            r = (px / entry - 1) * 100
            how = 'stop' if not be else ('trail' if trail else 'be')
            return fin(r, how, peak, entry, part, t + H)
        if partial and part is None and h >= entry * 1.08: part = 8.0
        if h > peak: peak = h
        pk = (peak / entry - 1) * 100
        if pk >= 10 and not be: be = True; stop = max(stop, entry)
        if pk >= 20:
            trail = True; stop = max(stop, entry * (1 + (pk - 20) / 100))
        if (t + H) % H4 == 0:
            b4 = bar(P4, s, t + H - H4)
            if b4 is not None and b4[4] < bottom:
                return fin((c / entry - 1) * 100, 'cancel', peak, entry, part, t + H)
        i += 1
    if last is None: return None
    if i >= len(a) and a[-1, 0] + H < end: return fin((last / entry - 1) * 100, 'open', peak, entry, part, end)
    return fin((last / entry - 1) * 100, 'expired', peak, entry, part, end)


def fin(r, how, peak, entry, part, tx):
    if part is not None: r = 0.25 * part + 0.75 * r
    return {'pnl': r - 0.1, 'how': how, 'peak': (peak / entry - 1) * 100, 'tx': tx}


def features(s, top, bottom, count, testT, testLow, lowAt, buyerT, entryT, entry):
    f = {}
    eclose = entryT + H
    # ---- 1H Lucy colours
    for k, t in [('c1_test', testT), ('c1_low', lowAt - H), ('c1_entry', entryT), ('c1_prev', entryT - H)]:
        c = colat(V1, s, t, H); b = bar(P1, s, t)
        f[k] = c; f[k + '_d'] = sign(b)
    for n in (4, 8, 24, 72):
        cs = cols_range(V1, s, eclose - n * H, eclose, H)
        f[f'n1_bright{n}'] = sum(c in BRIGHT for c in cs if c) if cs else np.nan
        f[f'n1_W{n}'] = sum(c == 'W' for c in cs if c) if cs else np.nan
        f[f'n1_grey{n}'] = sum(c == 'N' for c in cs if c) if cs else np.nan
    # bright red 1H between test and entry (stopping volume) / bright green
    br, bg = 0, 0
    for t in range(int(testT), int(eclose), H):
        c = colat(V1, s, t, H); b = bar(P1, s, t)
        if c in BRIGHT and b is not None:
            if b[4] < b[1]: br += 1
            else: bg += 1
    f['n1_bright_red_test'] = br; f['n1_bright_green_test'] = bg
    # ---- 4H
    t4 = (testT // H4) * H4
    for k, t in [('c4_touch', t4), ('c4_buyer', buyerT), ('c4_prev', t4 - H4), ('c4_prev2', t4 - 2 * H4)]:
        f[k] = colat(V4, s, t, H4); f[k + '_d'] = sign(bar(P4, s, t))
    cs = cols_range(V4, s, t4 - 6 * H4, t4, H4)
    f['n4_bright6'] = sum(c in BRIGHT for c in cs if c) if cs else np.nan
    cs = cols_range(V4, s, t4 - 42 * H4, t4, H4)
    f['n4_bright42'] = sum(c in BRIGHT for c in cs if c) if cs else np.nan
    # ---- 1D (closed days before the entry)
    dday = (eclose // D) * D
    for k, t in [('cd_prev', dday - D), ('cd_prev2', dday - 2 * D)]:
        f[k] = colat(VD, s, t, D); f[k + '_d'] = sign(bar(PD, s, t))
    cs = cols_range(VD, s, dday - 5 * D, dday, D)
    f['nd_bright5'] = sum(c in BRIGHT for c in cs if c) if cs else np.nan
    cs = cols_range(VD, s, dday - 20 * D, dday, D)
    f['nd_bright20'] = sum(c in BRIGHT for c in cs if c) if cs else np.nan
    # ---- 15m around the test low hour and the entry hour
    for k, t0 in [('m15_low', lowAt - H), ('m15_entry', entryT)]:
        cs = cols_range(V15, s, t0, t0 + H, 900_000)
        f[k + '_bright'] = sum(c in BRIGHT for c in cs if c) if cs and all(c is not None for c in cs) else np.nan
        f[k + '_W'] = sum(c == 'W' for c in cs if c) if cs and all(c is not None for c in cs) else np.nan
    # ---- price action
    zw = (top - bottom) / top * 100
    f['zone_w'] = zw; f['count'] = count
    f['sweep'] = (testLow < bottom)
    f['depth'] = (top - testLow) / (top - bottom) if top > bottom else np.nan  # 0 = top, 1 = bottom, >1 under
    f['entry_vs_top'] = (entry / top - 1) * 100
    f['h_low_to_entry'] = (eclose - lowAt) / H
    f['h_test_to_entry'] = (eclose - testT) / H
    b = bar(P1, s, entryT)
    if b is not None:
        rng = b[2] - b[3]
        f['e_body'] = (b[4] - b[1]) / b[1] * 100
        f['e_closepos'] = (b[4] - b[3]) / rng if rng > 0 else np.nan
    a4 = P4.get(s)
    if a4 is not None:
        i = np.searchsorted(a4[:, 0], t4)
        if i < len(a4) and a4[i, 0] == t4:
            o, h, l, c = a4[i, 1:]
            rng = h - l
            f['t4_lowwick'] = (min(o, c) - l) / rng if rng > 0 else np.nan
            f['t4_closepos'] = (c - l) / rng if rng > 0 else np.nan
            f['t4_red'] = c < o
        j = np.searchsorted(a4[:, 0], (eclose // H4) * H4)
        if j >= 42:
            w = a4[j - 42:j]
            f['drop7d'] = (entry / w[:, 2].max() - 1) * 100
            f['rise7d'] = (entry / w[:, 3].min() - 1) * 100
            f['ret24h'] = (entry / a4[j - 6, 1] - 1) * 100
            # breakout of this zone in the last 14 days (flip resistance -> support)
            k0 = max(1, j - 84)
            f['flip'] = any(a4[k, 4] > top and a4[k - 1, 4] <= top for k in range(k0, j))
    ad = PD.get(s)
    if ad is not None:
        k = np.searchsorted(ad[:, 0], dday)
        if k >= 50:
            cl = ad[k - 50:k, 4]
            f['ma20d'] = (entry / cl[-20:].mean() - 1) * 100
            f['ma50d'] = (entry / cl.mean() - 1) * 100
            f['d_ret7'] = (entry / ad[k - 7, 4] - 1) * 100
    if BTC4 is not None:
        j = np.searchsorted(BTC4[:, 0], (eclose // H4) * H4)
        if j >= 6:
            f['btc24h'] = (BTC4[j - 1, 4] / BTC4[j - 6, 1] - 1) * 100
    return f
