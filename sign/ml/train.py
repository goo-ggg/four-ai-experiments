"""Trains on REAL signs only. Put the CSV exported from the site in data/real_signs.csv (50 signs or more)."""
import sys, numpy as np, pandas as pd
from pathlib import Path
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import cross_val_predict
f = Path(__file__).parents[1]/"data/real_signs.csv"
if not f.exists(): sys.exit("No data yet: collect signs on the site and save the CSV as data/real_signs.csv")
d = pd.read_csv(f, encoding="utf-8-sig"); print(len(d), "signs")
if len(d) < 50: sys.exit("Collect at least 50 signs first")
X, y = d.drop(columns="year"), d.year; p = cross_val_predict(RandomForestRegressor(400, min_samples_leaf=3, random_state=0), X, y, cv=5)
print(f"Average error: {np.abs(p-y).mean():.1f} years | always guessing the median: {np.abs(y-y.median()).mean():.1f} years")
