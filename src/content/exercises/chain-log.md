---
question: "若 $y=\\ln(1+x^2)$，则 $y'$ 等于哪一项？"
module: "导数与微分"
card: "derivatives/chain-rule"
tags: ["对数求导"]
difficulty: 2
options: ["$\\frac{2x}{1+x^2}$","$\\frac1{1+x^2}$","$2x$","$\\frac{1+x^2}{2x}$"]
answer: 0
explanation: "对数的导数要用真数的导数除以真数。"
source: "自编题，非真题"
---

1. 真数 $1+x^2>0$，可对所有实数求导。
2. 令 $u=1+x^2$，内层导数为 $2x$，外层导数为 $1/u$。
3. 两层相乘得到 $\frac{2x}{1+x^2}$。
