---
question: "$\\int (5x+2)^3\\,\\mathrm{d}x$ 的结果是哪一项？$C$ 为任意常数。"
module: "不定积分"
card: "integrals/substitution"
tags: ["一次式换元"]
difficulty: 1
options: ["$\\frac{(5x+2)^4}{4}+C$","$5(5x+2)^2+C$","$\\frac{(5x+2)^4}{5}+C$","$\\frac{(5x+2)^4}{20}+C$"]
answer: 3
explanation: "分母有两个因子，分别来自换元和幂函数积分。"
source: "自编题，非真题"
---

1. 设 $u=5x+2$，则 $\mathrm{d}x=\mathrm{d}u/5$。
2. 对 $u^3$ 积分得 $u^4/4$，再乘 $1/5$ 得 $u^4/20$。
3. 换回得 $(5x+2)^4/20+C$。
