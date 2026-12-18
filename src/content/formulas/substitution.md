---
module: "不定积分"
order: 5
title: "第一类换元法"
formula: "\\int f(u)u'\\,\\mathrm dx=F(u)+C"
condition: "$u=g(x)$ 可导，$F'=f$ 在 $u$ 的取值范围内成立。"
pitfall: "用 $\\mathrm du$ 替换 $u'\\,\\mathrm dx$，算完换回 $x$。"
card: "integrals/substitution"
---

令 $u=x^2$，则 $\int 2x\cos(x^2)\,\mathrm dx$ 等于 $\sin(x^2)+C$。
