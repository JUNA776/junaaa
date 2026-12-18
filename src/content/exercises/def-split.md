---
question: "设 $f$ 在 $[0,3]$ 上连续。已知 $\\int_0^3 f(x)\\,\\mathrm{d}x=5$，$\\int_0^1 f(x)\\,\\mathrm{d}x=-2$，求 $\\int_1^3 f(x)\\,\\mathrm{d}x$。"
module: "定积分"
card: "definite-integrals/newton-leibniz"
tags: ["区间可加性"]
difficulty: 2
options: ["$3$","$-7$","$7$","$-3$"]
answer: 2
explanation: "从整段积分减去左段积分，注意左段是负值。"
source: "自编题，非真题"
---

1. 在 $x=1$ 处分段，整段积分等于左右两段之和。
2. 设右段的积分为 $I$，则 $5=-2+I$。
3. 两边同加 $2$，得到 $I=7$。
