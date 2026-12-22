# When to Hang the Laundry
Finds the fastest drying hour in Egyptian cities.

## How it works
A physical regression learns how air dryness and wind drive evaporation: `VPD * (a + b * wind)`. The site applies it to the hourly forecast. After you log one garment, it converts evaporation into hours for that garment.

## Results
Tested on years the model never saw: R² 0.93, average error 10.3%. Using the same month's average from other years gives 10.8%, so the gain on monthly totals is small; the value is the hour-by-hour estimate, which monthly data cannot verify.

## Data
42 months of measured pan evaporation and 3-hourly weather, Kent Town station, Adelaide (Australian Bureau of Meteorology), from the R package [Evapotranspiration](https://github.com/cran/Evapotranspiration), GPL (>= 2), converted to CSV. It is open-water evaporation in Australia, not laundry in Egypt. Forecasts: [Open-Meteo](https://open-meteo.com), free for non-commercial use.

## Run
```bash
python -m http.server 8000      # open http://localhost:8000
pip install numpy pandas scipy scikit-learn
cd ml && python train.py
```
