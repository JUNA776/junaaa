---
question: "下列哪一项是 $e^{-2x}$ 的一个原函数？"
module: "不定积分"
card: "integrals/substitution"
tags: ["指数函数换元"]
difficulty: 2
options: ["$-2e^{-2x}$","$-\\frac12 e^{-2x}$","$\\frac12 e^{-2x}$","$e^{-2x}$"]
answer: 1
explanation: "把负系数一起带进微分，求导时再检查。"
source: "自编题，非真题"
---

1. 令 $u=-2x$，有 $\mathrm{d}x=-\mathrm{d}u/2$。
2. $e^u$ 的一个原函数是 $e^u$，乘上 $-1/2$ 并换回得 $-\frac12 e^{-2x}$。
3. 求导时 $(-1/2)(-2)=1$，系数正确。
