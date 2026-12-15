[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/mattchen1029/top10-word-frequency-20261215/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/mattchen1029/top10-word-frequency-20261215/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

# Fastest Top-10 Word Frequency Sprint

One pass over the raw input bytes with a custom open-addressing hash table — words are counted as (start, length) spans into the buffer, hash hits are confirmed by exact byte comparison, and only the final ten words are decoded.

Competition: https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636

## Run

`node main.ts` reads the single `/input/<id>.in` file (lowercase `a-z` words separated by whitespace) and writes the ten most frequent words to `/output/<id>.out`, one `<word> <count>` per line, count descending and ties in ascending lexicographic order. Optional arguments override the input/output directories for local testing: `node main.ts <input-dir> <output-dir>`.
