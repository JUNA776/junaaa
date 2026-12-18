---
question: "计算 $\\int 2x(x^2+3)^4\\,\\mathrm{d}x$ 时，令 $u=x^2+3$，应得到哪个积分？"
module: "不定积分"
card: "integrals/substitution"
tags: ["凑微分"]
difficulty: 1
options: ["$\\int u^4\\,\\mathrm{d}u$","$2\\int u^4\\,\\mathrm{d}u$","$\\int u^5\\,\\mathrm{d}u$","$\\int 2u^3\\,\\mathrm{d}u$"]
answer: 0
explanation: "先把内层连同它的微分配成一对。"
source: "自编题，非真题"
---

1. 对 $u=x^2+3$ 求导得 $u'=2x$。
2. 所以 $2x\,\mathrm{d}x=\mathrm{d}u$，括号的四次方写成 $u^4$。
3. 两部分都替换后是 $\int u^4\,\mathrm{d}u$。
