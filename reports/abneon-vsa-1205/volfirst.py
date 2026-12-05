# Volume first: Lucy's VSA 1H/4H candle combinations anywhere on the chart, then where they stand vs daily ABNeon zones.
import pandas as pd, numpy as np
from feat import P1, P4, V1, V4, H, H4, D
B = set('OMW')
START = pd.Timestamp('2026-07-15', tz='UTC').value // 10**6
z = pd.read_csv('zones_daily.csv')
Z = {k: g[['bottom', 'top', 'count']].to_numpy() for k, g in z.groupby(['symbol', 'day'])}


def outcome(a, i0, entry):
    """ABNeon-like management without the zone cancel (comparable across locations): stop −8, BE +10, trail +20/20,
    4 days; plus which of +10 / −10 comes first within 72 h."""
    end = a[i0, 0] + 96 * H
    st = entry * 0.92; pk = entry; first = None; i = i0; res = None
    while i < len(a) and a[i, 0] < end:
        t, o, h, l, c = a[i]
        if first is None and i - i0 < 72:
            if l <= entry * 0.9: first = 'down'
            elif h >= entry * 1.1: first = 'up'
        if res is None and l <= st: res = (min(st, o) / entry - 1) * 100
        if res is None:
            pk = max(pk, h); p = (pk / entry - 1) * 100
            if p >= 10: st = max(st, entry)
            if p >= 20: st = max(st, entry * (1 + (p - 20) / 100))
        if res is not None and first is not None: break
        i += 1
    if i >= len(a) and a[-1, 0] + H < end: return None
    if res is None: res = (a[min(i, len(a)) - 1, 4] / entry - 1) * 100
    return res - 0.1, first or 'none'


def location(s, t, close, low):
    zz = Z.get((s, (t // D) * D))
    if zz is None or len(zz) == 0: return 'no_zones'
    for bot, top, cnt in zz:
        if low <= top * 1.02 and close >= bot * 0.99 and close <= top * 1.06: return 'at_support'
    above = [(bot, top) for bot, top, cnt in zz if bot > close]
    below = [(bot, top) for bot, top, cnt in zz if top < close]
    if above:
        nb = min(b for b, _ in above)
        if (nb / close - 1) * 100 <= 3: return 'under_resistance'
    if below:
        nt = max(t_ for _, t_ in below)
        if (close / nt - 1) * 100 <= 4: return 'just_above_zone'
    return 'mid_air' if above and below else ('above_all' if not above else 'below_all')


def combos(cols, dirs, bodies):
    """cols/dirs over the last 3 bars (oldest first). Returns the set of combination names this bar completes."""
    out = []
    c0, c1, c2 = cols; d0, d1, d2 = dirs
    bg = lambda c, d: c in B and d == '+'
    br = lambda c, d: c in B and d == '-'
    if bg(c2, d2): out.append('1 bright green')
    if c2 == 'W' and d2 == '+': out.append('1 white green')
    if bg(c1, d1) and bg(c2, d2): out.append('2 bright green')
    if bg(c1, d1) and c2 == 'W' and d2 == '+': out.append('2 bright green, 2nd white')
    if bg(c0, d0) and bg(c1, d1) and bg(c2, d2): out.append('3 bright green')
    if bg(c0, d0) and bg(c1, d1) and c2 == 'W' and d2 == '+' and bodies[2] >= 2: out.append('3 bright green, last white, body>=2 (IB)')
    if br(c1, d1) and bg(c2, d2): out.append('bright red → bright green')
    if c1 == 'W' and d1 == '-' and d2 == '+': out.append('white red → green')
    if br(c0, d0) and br(c1, d1) and d2 == '+': out.append('2 bright red → green')
    if c2 == 'W' and d2 == '-': out.append('1 white red')
    return out


rows = []
for tf, P, V, step in [('1h', P1, V1, H), ('4h', P4, V4, H4)]:
    for s, a in P.items():
        if s not in V or s == 'BTC-USDT' or s.startswith('NC') or s not in P1: continue
        g, tot, col = V[s]
        idx = {int(t): k for k, t in enumerate(g)}
        a1 = P1[s]
        last = {}
        for i in range(2, len(a)):
            t = int(a[i, 0])
            if t < START: continue
            cs, ds, bs = [], [], []
            for k in (2, 1, 0):
                b = a[i - k]; j = idx.get(int(b[0]))
                cs.append(col[j] if j is not None else None)
                ds.append('+' if b[4] > b[1] else '-')
                bs.append((b[4] / b[1] - 1) * 100)
            if cs[2] is None: continue
            names = combos(cs, ds, bs)
            if not names: continue
            tclose = t + step
            i0 = np.searchsorted(a1[:, 0], tclose)
            if i0 >= len(a1): continue
            entry = a[i, 4]
            r = outcome(a1, i0, entry)
            if r is None: continue
            loc = location(s, tclose, entry, a[i, 3])
            for n in names:
                key = (tf, n)
                if tclose < last.get(key, -1e18) + 24 * H: continue  # one per coin per 24 h per combination
                last[key] = tclose
                rows.append((tf, n, s, tclose, loc, r[0], r[1]))
d = pd.DataFrame(rows, columns=['tf', 'combo', 'symbol', 't', 'loc', 'pnl', 'first'])
d['dt'] = pd.to_datetime(d.t, unit='ms', utc=True)
d['per'] = np.where(d.dt < pd.Timestamp('2026-10-01', tz='UTC'), 'JulSep', 'OctDec')
d.to_pickle('volfirst.pkl'); print(len(d))
