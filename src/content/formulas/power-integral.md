---
module: "不定积分"
order: 1
card: "integrals/basic"
title: "幂函数的不定积分"
formula: "\\int x^n\\,\\mathrm dx=\\frac{x^{n+1}}{n+1}+C"
condition: "实数 $n\\ne-1$，$x>0$。若 $n$ 为正整数，$x$ 可取任意实数。"
pitfall: "指数先加 $1$，再除以新指数，别漏了常数 $C$。"
---

$\int x^3\,\mathrm dx=\frac{x^4}{4}+C$。对结果求导，得到 $x^3$。
