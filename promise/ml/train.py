"""Real data: SiP dataset, about 10,000 tasks with the hours people promised and the hours they took."""
import pandas as pd, numpy as np, json
from pathlib import Path
from sklearn.ensemble import GradientBoostingRegressor, GradientBoostingClassifier
from sklearn.metrics import roc_auc_score
B = Path(__file__).parents[1]; d = pd.read_csv(B/"data/Sip-task-info.csv", encoding="latin1").drop_duplicates("TaskNumber").sort_values("TaskNumber")
d = d[d.StatusCode.isin(["COMPLETED", "FINISHED", "CHRONICLE", "RELEASED"])]
S = ["Enhancement", "Bug", "In House Support", "Support", "Marketing", "Client Support", "Release", "General Documentation", "Training", "Testing", "Management Meeting"]
X = np.column_stack([d.HoursEstimate, d.Priority.clip(upper=5)]+[d.SubCategory == s for s in S]).astype(float); y = np.log(d.HoursActual/d.HoursEstimate).values; est, act = d.HoursEstimate.values, d.HoursActual.values
n = int(len(d)*.8)                            # train on older tasks, test on the newest 20%
gb = lambda q: GradientBoostingRegressor(loss="quantile", alpha=q, n_estimators=120, max_depth=3, learning_rate=.06, min_samples_leaf=40, subsample=.7, random_state=0)
q = {k: gb(a).fit(X[:n], y[:n]) for k, a in (("lo", .1), ("mid", .5), ("hi", .9))}; late = GradientBoostingClassifier(n_estimators=100, max_depth=3, learning_rate=.06, min_samples_leaf=40, subsample=.7, random_state=0).fit(X[:n], y[:n] > 1e-9)
p = {k: m.predict(X[n:]) for k, m in q.items()}; T = y[n:]; big = est[n:] >= 7
met = dict(tasks=len(d), late_pct=round(float((y > 1e-9).mean()*100), 1), exact_pct=round(float((np.abs(y) < 1e-9).mean()*100), 1), early_pct=round(float((y < -1e-9).mean()*100), 1),
  log_error_model=round(float(np.abs(p["mid"]-T).mean()), 3), log_error_believe=round(float(np.abs(T).mean()), 3), coverage80=round(float(((T >= p["lo"]-1e-6) & (T <= p["hi"]+1e-6)).mean()), 3), late_auc=round(float(roc_auc_score(T > 1e-9, late.predict_proba(X[n:])[:, 1])), 3))
print(met)
def js(m, init):
    R = []
    for e in m.estimators_[:, 0]: t = e.tree_; R.append(dict(f=t.feature.tolist(), t=[float(f"{x:.9g}") for x in t.threshold], l=t.children_left.tolist(), r=t.children_right.tolist(), v=[round(float(x), 5) for x in t.value[:, 0, 0]]))
    return dict(init=float(init), lr=m.learning_rate, trees=R)
pr = (y[:n] > 1e-9).mean(); out = {k: js(m, np.ravel(m.init_.constant_)[0]) for k, m in q.items()}; out["late"] = js(late, np.log(pr/(1-pr)))
json.dump(dict(**out, kinds=S, metrics=met), open(B/"assets/model.json", "w"), separators=(",", ":"))
if __import__("os").environ.get("PARITY"): json.dump(dict(x=X[n:n+20].tolist(), y=q["hi"].predict(X[n:n+20]).tolist(), z=late.decision_function(X[n:n+20]).tolist()), open("/tmp/t_p.json", "w"))
