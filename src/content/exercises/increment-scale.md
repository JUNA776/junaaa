---
question: "已知 $f'(2)=3$。当 $h\\to0$ 时，$\\dfrac{f(2-h)-f(2)}{h}$ 的极限是多少？"
module: "导数与微分"
card: "derivatives/definition"
tags: ["导数定义的变形"]
difficulty: 2
options: ["$0$","$3$","$-3$","不存在"]
answer: 2
explanation: "分母要和函数自变量的增量一致。"
source: "自编题，非真题"
---

1. 自变量从 $2$ 变到 $2-h$，增量为 $-h$。令 $t=-h$，则 $t\to0$。
2. 用 $h=-t$ 替换分母，原分式写成 $-\dfrac{f(2+t)-f(2)}{t}$。
3. 取极限得 $-f'(2)=-3$。负号来自分母的替换。
