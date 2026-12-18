---
module: "不定积分"
order: 6
title: "分子是分母的导数"
formula: "\\int\\frac{g'(x)}{g(x)}\\,\\mathrm dx=\\ln|g(x)|+C"
condition: "$g$ 在所求区间内可导，且 $g(x)\\ne0$。"
pitfall: "若分子只差常数倍，记得带上这个倍数。"
card: "integrals/substitution"
---

取 $g(x)=x^2+1$。$\int\frac{2x}{x^2+1}\,\mathrm dx$ 等于 $\ln(x^2+1)+C$。
