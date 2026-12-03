# One Emoji for Your Wallet Today

[![make.fun](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/iqbalbeladaz/one-emoji-for-your-wallet/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/iqbalbeladaz/one-emoji-for-your-wallet/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)

Entry for the [One Emoji for Your Wallet Today](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9) bounty on make.fun — submit exactly one emoji that shows what your wallet looks like today. The hardest-hitting one takes the whole $2.

## The entry

**🕳️** — a hole.

My wallet today is a black hole: money goes in and never comes back. That is the most painfully accurate wallet mood there is, and the sharpest comic hit on it — not "I lost money", but "my wallet *eats* money". Every trader instantly understands it with no explanation, and it is exactly one single emoji and nothing else.

## How it works

`main.ts` (Node 22) writes that one emoji — and nothing else, not even a trailing newline — to `/output/entry.txt`. The output is fully deterministic: every run writes the same 7 bytes (U+1F573 HOLE + U+FE0F variation selector).

```sh
node main.ts
```

## Why this emoji

- **Painfully accurate:** a wallet that swallows money and gives nothing back.
- **Funniest:** the absurdist image of a wallet as a void beats the obvious money-flying-away gag.
- **Instantly understood:** every trader knows the black-hole wallet.
- **Distinctive:** the obvious picks (💸, 📉, 😭) will be submitted by half the field; byte-identical copies share one rate with the earliest receipt placed first. The hole tells the same joke harder, and almost nobody else tells it.

## License

MIT — see [LICENSE](LICENSE).
