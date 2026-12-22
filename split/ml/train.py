"""Real data: Deal or No Deal, human-human negotiations over books, hats and balls.
Conditional logit: out of all possible splits, which one do people agree on, given one side's private values?"""
import re, json, itertools, numpy as np
from pathlib import Path
from scipy.optimize import minimize
B = Path(__file__).parents[1]
def load(f):
    R, seen = [], {}
    for L in open(B/"data"/f):
        v = list(map(int, re.search("<input> (.*?) </input>", L)[1].split())); o = re.findall(r"item\d=(\d+)", re.search("<output> (.*?) </output>", L)[1])
        R.append((tuple(v[::2]), tuple(v[1::2]), tuple(map(int, o[:3])) if len(o) == 6 else None))
    return R
def feats(c, v, k):                            # k = what I take
    c, v, k = map(np.array, (c, v, k)); pts = (k*v).sum()/10; top = int(np.argmax(v*c)); left = c-k
    return [pts, pts**2, k.sum()/c.sum(), (k.sum()/c.sum())**2, k[top]/c[top], (k*(v == 0)).sum()/c.sum(), float(left.sum() == 0), float(k.sum() == 0), abs(k.sum()-left.sum())/c.sum()]
cand = lambda c: list(itertools.product(*[range(x+1) for x in c]))
tr, te = load("train.txt"), load("test.txt"); ok = [r for r in tr if r[2]]; okt = [r for r in te if r[2]]
def pack(R):
    F = []
    for c, v, k in R:
        C = cand(c)
        if k in C: F.append((np.array([feats(c, v, x) for x in C]), C.index(k)))
    return F
A, Z = pack(ok), pack(okt); F = np.concatenate([a for a, _ in A]); n = np.cumsum([0]+[len(a) for a, _ in A]); hit = n[:-1]+np.array([i for _, i in A])
def nll(w):
    s = F@w; m = np.maximum.reduceat(s, n[:-1]); e = np.exp(s-np.repeat(m, np.diff(n))); t = np.add.reduceat(e, n[:-1]); p = e/np.repeat(t, np.diff(n))
    return (-(s[hit]-m-np.log(t)).sum()+.5*(w**2).sum())/len(A), (F.T@p-F[hit].sum(0)+w)/len(A)
w = minimize(nll, np.zeros(F.shape[1]), jac=True, method="L-BFGS-B").x
rank = [int((a@w > a[i]@w).sum()) for a, i in Z]; R = lambda k: round(float(np.mean([r < k for r in rank]))*100, 1); rnd = lambda k: round(float(np.mean([min(1, k/len(a)) for a, _ in Z]))*100, 1)
greedy = round(float(np.mean([a[i][0] >= a[:, 0].max()-1e-9 for a, i in Z]))*100, 1)
pts = np.array([sum(a*b for a, b in zip(k, v)) for c, v, k in ok]); cdf = [round(float((pts <= x).mean()), 4) for x in range(11)]
seen = sorted({(c, v) for c, v, _ in tr}); by = {}
for c, v in seen: by.setdefault(",".join(map(str, c)), []).append(v)
met = dict(perspectives=len(tr), agreement_pct=round(len(ok)/len(tr)*100, 1), avg_points=round(float(pts.mean()), 2), top1=R(1), top3=R(3), random_top1=rnd(1), random_top3=rnd(3), takes_max_points=greedy); print(met, w.round(2), cdf)
json.dump(dict(w=w.round(4).tolist(), cdf=cdf, scenes=by, metrics=met), open(B/"assets/model.json", "w"), separators=(",", ":"))
