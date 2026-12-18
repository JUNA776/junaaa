---
question: "设 $f(x)=x^2+x$，$h\\ne 0$。差商 $\\dfrac{f(2+h)-f(2)}{h}$ 化简后等于什么？"
module: "导数与微分"
card: "derivatives/definition"
tags: ["差商化简"]
difficulty: 1
options: ["$5$","$4+h$","$5h+h^2$","$5+h$"]
answer: 3
explanation: "求的是化简后的差商，暂时保留增量。"
source: "自编题，非真题"
---

1. $f(2)=4+2=6$。展开 $f(2+h)$，得 $4+4h+h^2+2+h$，合并为 $6+5h+h^2$。
2. 减去 $6$，得到 $5h+h^2=h(5+h)$。
3. $h\ne0$，所以除以 $h$ 后得到 $5+h$。继续令 $h\to0$ 才得到导数 $5$。
