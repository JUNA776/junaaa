---
question: "下列哪个函数是 $\\frac{6x}{3x^2+1}$ 的一个原函数？"
module: "不定积分"
card: "integrals/substitution"
tags: ["对数型积分"]
difficulty: 2
options: ["$\\frac{1}{3x^2+1}$","$6\\ln(3x^2+1)$","$\\ln(3x^2+1)$","$\\frac12\\ln(3x^2+1)$"]
answer: 2
explanation: "比较分子与分母的导数，再判断是否需要调整常数。"
source: "自编题，非真题"
---

1. 设 $u=3x^2+1$，则 $\mathrm{d}u=6x\,\mathrm{d}x$。
2. 分子连同微分刚好是 $\mathrm{d}u$，因此只需找 $1/u$ 的原函数。
3. 因为 $u>0$，可取 $\ln u$，即 $\ln(3x^2+1)$。
