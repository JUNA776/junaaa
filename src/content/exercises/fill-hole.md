---
question: "若 $x\\ne -2$ 时 $f(x)=\\dfrac{x^2-4}{x+2}$，要使函数在 $-2$ 处连续，应该补上哪个函数值？"
module: "函数与极限"
card: "functions-limits/continuity"
tags: ["可去间断点"]
difficulty: 1
options: ["$-4$","$-2$","$0$","$4$"]
answer: 0
explanation: "约分时保留取值限制，再用极限补上缺少的值。"
source: "自编题，非真题"
---

1. 分子分解为 $(x-2)(x+2)$。
2. 在 $x\ne-2$ 时，约去 $x+2$ 得 $x-2$。从两侧靠近 $-2$，均得到 $-2-2=-4$。
3. 连续要求函数值等于这个极限，所以应补上 $f(-2)=-4$。
