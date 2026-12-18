---
question: "设 $f(u)=\\sqrt{1-u}$，$g(x)=\\dfrac1x$。求 $f(g(x))$ 的定义域。"
module: "函数与极限"
card: "functions-limits/domain-composition"
tags: ["多重限制"]
difficulty: 3
options: ["$[1,+\\infty)$","$(-\\infty,0)\\cup[1,+\\infty)$","$(0,1]$","$(-\\infty,0]\\cup[1,+\\infty)$"]
answer: 1
explanation: "乘以未知符号的量之前，先分情况。"
source: "自编题，非真题"
---

1. 内层要求 $x\ne0$，外层要求 $1-\dfrac1x\ge0$。
2. 当 $x<0$ 时，$\dfrac1x<0$，根号内大于 $1$，全部符合。
3. 当 $x>0$ 时，两边乘以 $x$ 得 $x-1\ge0$，即 $x\ge1$。合并两段，排除 $0$，保留 $1$。
