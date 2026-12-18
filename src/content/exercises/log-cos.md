---
question: "设 $f(x)=\\ln x+2\\cos x$，其中 $x>0$。求 $f'(x)$。"
module: "导数与微分"
card: "derivatives/rules"
tags: ["基本求导公式"]
difficulty: 1
options: ["$x-2\\sin x$","$\\dfrac1x+2\\sin x$","$\\dfrac1x-2\\sin x$","$e^x+2\\cos x$"]
answer: 2
explanation: "余弦求导时要保留负号。"
source: "自编题，非真题"
---

1. 在 $x>0$ 时，$\ln x$ 的导数为 $\dfrac{1}{x}$。
2. $\cos x$ 的导数为 $-\sin x$。保留常数倍 $2$，得到 $-2\sin x$。
3. 两项相加得 $f'(x)=\dfrac1x-2\sin x$。
