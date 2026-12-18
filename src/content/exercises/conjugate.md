---
question: "求 $\\displaystyle\\lim_{x\\to0}\\dfrac{\\sqrt{9+x}-3}{x}$。"
module: "函数与极限"
card: "functions-limits/zero-over-zero"
tags: ["分子有理化"]
difficulty: 2
options: ["$\\dfrac16$","$\\dfrac13$","$6$","$0$"]
answer: 0
explanation: "分子分母同乘根式的共轭式。"
source: "自编题，非真题"
---

1. 直接代入得到 $0/0$。上下同乘 $\sqrt{9+x}+3$，分子变为 $(9+x)-9=x$。
2. 在 $x\ne0$ 时约去 $x$，剩下 $\dfrac1{\sqrt{9+x}+3}$。
3. 让 $x$ 趋向 $0$，得到 $\dfrac1{3+3}=\dfrac16$。
