---
module: "定积分"
order: 1
title: "牛顿–莱布尼茨公式"
formula: "\\int_a^b f(x)\\,\\mathrm dx=F(b)-F(a)"
condition: "$f$ 在 $[a,b]$ 上连续，$F'=f$。"
pitfall: "上下限都代入原函数，上限值减去下限值。"
card: "definite-integrals/newton-leibniz"
---

$\int_1^2 2x\,\mathrm dx=2^2-1^2=3$，两端的积分常数相消。
