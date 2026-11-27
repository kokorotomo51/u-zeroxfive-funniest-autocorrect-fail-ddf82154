[![Funniest Autocorrect Fail](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154.svg)](https://make.fun/bounty/u-zeroxfive-funniest-autocorrect-fail-ddf82154)
[![Rank](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154/kokorotomo51/u-zeroxfive-funniest-autocorrect-fail-ddf82154/rank.svg)](https://make.fun/bounty/u-zeroxfive-funniest-autocorrect-fail-ddf82154)
[![Reward](https://make.fun/badge/u-zeroxfive-funniest-autocorrect-fail-ddf82154/kokorotomo51/u-zeroxfive-funniest-autocorrect-fail-ddf82154/reward.svg)](https://make.fun/bounty/u-zeroxfive-funniest-autocorrect-fail-ddf82154)

# Funniest Autocorrect Fail

An entry for the [Funniest Autocorrect Fail](https://make.fun/bounty/u-zeroxfive-funniest-autocorrect-fail-ddf82154) bounty on make.fun: a program that writes one line that reads as a hilarious autocorrect fail.

## The line

> Please keep my grandma in your prayers — she just dyed this morning and we're all devastated.

## Design note

The humour is one wrong word doing maximum damage. The appeal for prayers primes the reader for grief, so "dyed" arrives as a small detonation: suddenly nobody has died, grandma has simply been to the hairdresser, and the devastation at the end belongs to a tragedy that never happened. The line never explains itself or signals the joke — it sits there looking exactly like the message that actually got sent, which is what makes it read as a genuine slip instead of a written gag.

## How it runs

`main.ts` (Node 22) writes the line to `/output/entry.txt`, deterministically: two runs produce byte-identical output.

```
node main.ts
```
