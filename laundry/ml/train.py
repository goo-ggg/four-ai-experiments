"""Real data: 42 months of measured pan evaporation + 3-hourly weather, Kent Town station, Adelaide.
Evaporation per hour = VPD * (a + b * wind), fitted so that the monthly totals match the measurements."""
import pandas as pd, numpy as np, json
from pathlib import Path
from scipy.optimize import nnls
B = Path(__file__).parents[1]; w = pd.read_csv(B/"data/weather_3hourly.csv"); e = pd.read_csv(B/"data/pan_evaporation_monthly.csv")
es = lambda t: .6108*np.exp(17.27*t/(t+237.3))
w["vpd"] = es(w.Temp)*(1-w.RH.clip(upper=100)/100); w["vw"] = w.vpd*w.uz
g = w.groupby(["Year", "Month"]); days = g.Day.nunique(); m = g[["vpd", "vw"]].mean().mul(24*days, axis=0)     # hours in the month
m["y"] = e.set_index(["Year", "Month"])["EVAP.Obs"]; m = m.dropna(); X, y, yr = m[["vpd", "vw"]].values, m.y.values, m.index.get_level_values(0)
p = np.empty(len(y)); month = m.index.get_level_values(1); base = np.empty(len(y))
for k in np.unique(yr):                       # test on a year the model never saw
    a = yr != k; p[~a] = X[~a] @ nnls(X[a], y[a])[0]; base[~a] = [y[a & (month == q)].mean() for q in month[~a]]
c, _ = nnls(X, y); r2 = 1-((y-p)**2).sum()/((y-y.mean())**2).sum(); mape = lambda q: float(np.mean(np.abs(q-y)/y)*100)
met = dict(months=len(y), r2_unseen_year=round(float(r2), 3), error_pct=round(mape(p), 1), same_month_average_error_pct=round(mape(base), 1))
print(met, c); json.dump(dict(a=c[0], b=c[1], metrics=met), open(B/"assets/model.json", "w"))
