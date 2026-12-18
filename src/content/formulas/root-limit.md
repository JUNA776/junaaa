---
module: "函数与极限"
order: 2
title: "根式差的极限"
formula: "\\lim_{x\\to a}\\frac{\\sqrt{x}-\\sqrt{a}}{x-a}=\\frac{1}{2\\sqrt{a}}"
condition: "$a>0$。在 $x\\ne a$ 时，分子分母同乘 $\\sqrt{x}+\\sqrt{a}$，再约去 $x-a$。"
pitfall: "代入得到 $0/0$ 只说明需要化简，不能填零。"
card: "functions-limits/zero-over-zero"
---

取 $a=9$，约分后得 $\frac{1}{\sqrt{x}+3}$，极限为 $\frac16$。
