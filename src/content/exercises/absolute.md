---
question: "求 $\\displaystyle\\lim_{x\\to1^-}\\dfrac{x^2-1}{\\lvert x-1\\rvert}$。"
module: "函数与极限"
card: "functions-limits/one-sided-limits"
tags: ["绝对值"]
difficulty: 3
options: ["$-2$","$2$","$0$","不存在"]
answer: 0
explanation: "先判断绝对值里面的正负。"
source: "自编题，非真题"
---

1. 左侧有 $x-1<0$，因此 $\lvert x-1\rvert=-(x-1)$。
2. 分子分解成 $(x-1)(x+1)$。在 $x<1$ 时，约去非零的 $x-1$，剩下 $-(x+1)$。
3. 让 $x$ 从左边趋近 $1$，得到 $-(1+1)=-2$。
