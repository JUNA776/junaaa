---
module: "定积分"
order: 4
title: "曲线与横轴之间的面积"
formula: "S=\\int_a^b |f(x)|\\,\\mathrm dx"
condition: "$a<b$，$f$ 在 $[a,b]$ 上连续。"
pitfall: "先对函数取绝对值，再积分。仅对积分结果取绝对值可能少算。"
card: "definite-integrals/newton-leibniz"
---

在 $[-1,1]$ 上，$y=x$ 与横轴围出的面积合计 $1$。
