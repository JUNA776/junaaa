---
question: "在区间 $[0,4]$ 上，当 $0\\le x<4$ 时 $g(x)=\\sqrt{4-x}+2$。应取多大的 $g(4)$ 才能在右端点连续？"
module: "函数与极限"
card: "functions-limits/continuity"
tags: ["端点连续性"]
difficulty: 1
options: ["$0$","$2$","$4$","必须同时知道右极限"]
answer: 1
explanation: "在区间右端点，只需从左侧向这个端点靠近。"
source: "自编题，非真题"
---

1. 在区间内靠近 $4$ 时，$x<4$，因此只需计算左极限。
2. $4-x$ 从正数趋于 $0$，$\sqrt{4-x}$ 也趋于 $0$。
3. 左极限为 $0+2=2$。取 $g(4)=2$ 即可。
