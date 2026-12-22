# Shop Sign Age
Estimates when an Egyptian shop sign was made.

## How it works
A Bayesian timeline built from facts: mobile numbers grew to 11 digits on [6 October 2011](https://english.ahram.org.eg/News/23423.aspx), and each app logo can only appear after its launch. The starting assumption is that newer signs are more common.

## Results
No accuracy to report yet: there is no dataset of dated Egyptian signs. The sign on the page is a drawing for illustration.

## Data
None yet. The site records real photos' measurements with the true year; `ml/train.py` trains once 50 signs are collected.

## Run
```bash
python -m http.server 8000      # open http://localhost:8000
pip install numpy pandas scipy scikit-learn
cd ml && python train.py
```
