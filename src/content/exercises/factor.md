---
question: "求 $\\displaystyle\\lim_{x\\to0}\\dfrac{3x^2-2x}{x^2+4x}$。"
module: "函数与极限"
card: "functions-limits/zero-over-zero"
tags: ["提取公因式"]
difficulty: 2
options: ["$0$","$-\\dfrac12$","$\\dfrac12$","$3$"]
answer: 1
explanation: "分子、分母各提取一个公因式。"
source: "自编题，非真题"
---

1. 直接代入得到 $0/0$，将分子写成 $x(3x-2)$，分母写成 $x(x+4)$。
2. 在零点附近且 $x\ne0$ 时，约去 $x$ 得 $\dfrac{3x-2}{x+4}$。
3. 此时分母趋向 $4$，可以直接代入，结果为 $-2/4=-1/2$。
