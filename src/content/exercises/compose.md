---
question: "已知 $f(x)=2x-1$，$g(x)=x^2$，求 $f(g(3))$。"
module: "函数与极限"
card: "functions-limits/domain-composition"
tags: ["复合顺序"]
difficulty: 1
options: ["$25$","$9$","$5$","$17$"]
answer: 3
explanation: "从最里面的括号开始算。"
source: "自编题，非真题"
---

1. 先算 $g(3)=3^2=9$。
2. 把 $9$ 送进外层函数，得到 $f(9)=2\times9-1=17$。
3. 如果得到 $25$，你算的是 $g(f(3))$，两层的顺序颠倒了。
