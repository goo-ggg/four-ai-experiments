# Promised vs Actual Time
How late will it be, given what they promised?

## How it works
Quantile gradient boosting predicts the real duration from the promised hours and the type of work. A classifier predicts the chance of being late. Trained on the older 80% of tasks, tested on the newest 20%.

## Results
Over 10,022 finished tasks, 30% ran late, 35% matched the estimate exactly and 35% finished early. **The model beats the estimate itself only slightly** (mean absolute log error 0.555 against 0.573), and its late/not-late AUC is 0.57. The 80% range covers 78% of new tasks. The finding: people's own estimates are hard to improve with this information.

## Data
SiP Task Effort Estimation, 2019, Dr Stephen Cullum / Software in Partnership Limited. Licensed under [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/). [Source](https://github.com/Derek-Jones/SiP_dataset), [paper](https://doi.org/10.48550/arXiv.1901.01621). The file is unmodified. No commercial use, and no modified copies of the data.

## Run
```bash
python -m http.server 8000      # open http://localhost:8000
pip install numpy pandas scipy scikit-learn
cd ml && python train.py
```
