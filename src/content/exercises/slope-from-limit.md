---
question: "用导数的定义计算 $f(x)=x^2-2x$ 在 $x=-1$ 处的切线斜率。"
module: "导数与微分"
card: "derivatives/definition"
tags: ["导数的定义"]
difficulty: 1
options: ["$3$","$-4$","$-2$","$4$"]
answer: 1
explanation: "先求函数值之差，再除以横坐标的变化量。"
source: "自编题，非真题"
---

1. $f(-1)=1+2=3$。展开 $f(-1+h)$ 得 $1-2h+h^2+2-2h$，即 $3-4h+h^2$。
2. 减去 $3$ 得 $-4h+h^2$，再除以非零的 $h$ 得 $-4+h$。
3. 当 $h\to0$ 时，差商趋于 $-4$。切线斜率为 $f'(-1)=-4$。
