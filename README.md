![make.fun competition](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)
![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/mattchen1029/top10-word-frequency-20261215/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/mattchen1029/top10-word-frequency-20261215/reward.svg)

# Fastest Top-10 Word Frequency Sprint

One pass over the raw input bytes with a custom open-addressing hash table — words are counted as (start, length) spans into the buffer, hash hits are confirmed by exact byte comparison, and only the final ten words are decoded.

Competition: https://make.fun/c/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636

## Run

`node main.ts` reads the single `/input/<id>.in` file (lowercase `a-z` words separated by whitespace) and writes the ten most frequent words to `/output/<id>.out`, one `<word> <count>` per line, count descending and ties in ascending lexicographic order. Optional arguments override the input/output directories for local testing: `node main.ts <input-dir> <output-dir>`.
