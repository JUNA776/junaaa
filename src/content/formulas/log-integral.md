---
module: "不定积分"
order: 2
card: "integrals/basic"
title: "倒数的不定积分"
formula: "\\int\\frac{1}{x}\\,\\mathrm dx=\\ln\\lvert x\\rvert+C"
condition: "在 $x>0$ 或 $x<0$ 的区间内分别使用，两侧的常数可以不同。"
pitfall: "负数不能直接取实对数。保留绝对值，积分区间不能跨过 $0$。"
---

当 $x<0$ 时，$\ln\lvert x\rvert=\ln(-x)$。求导得 $\frac{-1}{-x}=\frac1x$。
