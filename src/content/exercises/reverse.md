---
question: "求 $\\displaystyle\\lim_{x\\to4}\\dfrac{4-x}{\\sqrt{x+5}-3}$。"
module: "函数与极限"
card: "functions-limits/zero-over-zero"
tags: ["分母有理化"]
difficulty: 3
options: ["$6$","$-\\dfrac16$","$-6$","$\\dfrac16$"]
answer: 2
explanation: "留意 $4-x$ 与 $x-4$ 相差一个负号。"
source: "自编题，非真题"
---

1. 直接代入得到 $0/0$。上下同乘 $\sqrt{x+5}+3$，分母变成 $x+5-9=x-4$。
2. 把 $4-x$ 写为 $-(x-4)$，在 $x\ne4$ 时约分，得到 $-(\sqrt{x+5}+3)$。
3. 让 $x$ 趋近 $4$，得到 $-(3+3)=-6$。
