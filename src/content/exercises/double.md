---
question: "求 $\\displaystyle\\lim_{x\\to1}\\dfrac{x^2-1}{\\sqrt{3x+1}-2}$。"
module: "函数与极限"
card: "functions-limits/zero-over-zero"
tags: ["二次化简"]
difficulty: 3
options: ["$2$","$\\dfrac83$","$\\dfrac23$","$8$"]
answer: 1
explanation: "有理化后，保留分母的系数。"
source: "自编题，非真题"
---

1. 直接代入得到 $0/0$。上下同乘 $\sqrt{3x+1}+2$，分母变成 $3x+1-4=3(x-1)$。
2. 分子中 $x^2-1=(x-1)(x+1)$。在 $x\ne1$ 时约掉 $x-1$，剩下 $\dfrac{(x+1)(\sqrt{3x+1}+2)}3$。
3. 让 $x$ 趋近 $1$，得到 $\dfrac{2(2+2)}3=\dfrac83$。
