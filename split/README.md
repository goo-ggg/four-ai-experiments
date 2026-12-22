# Split It: Negotiation Bot
Divide books, hats and balls with a bot that learned from people.

## How it works
A conditional logit model learns which splits people agree on, given their private values. The bot uses it with Bayes' rule to guess your values from your offers, then proposes the split with the best expected points. How readily you accept is approximated by the points people settled for, and the bot's own minimum drops each round along that same distribution.

## Results
On held-out negotiations the agreed split is the model's first choice 22.8% of the time (random 4.7%) and in its top three 60.4% (random 14.2%).

## Data
[Deal or No Deal](https://github.com/facebookresearch/end-to-end-negotiator) human-human negotiations: 10,095 training records, where one dialogue can appear once from each side. Copied from [stanfordnlp/cocoa](https://github.com/stanfordnlp/cocoa). Check the source licence before any commercial use.

## Run
```bash
python -m http.server 8000      # open http://localhost:8000
pip install numpy pandas scipy scikit-learn
cd ml && python train.py
```
