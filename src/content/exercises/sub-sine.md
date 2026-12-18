---
question: "下列哪个函数是 $\\sin x\\cos x$ 的一个原函数？"
module: "不定积分"
card: "integrals/substitution"
tags: ["三角函数凑微分"]
difficulty: 2
options: ["$\\frac12\\sin^2 x$","$\\frac12\\cos^2 x$","$\\sin^2 x$","$-\\sin x\\cos x$"]
answer: 0
explanation: "让一个三角函数作新变量，另一个与微分配对。"
source: "自编题，非真题"
---

1. 设 $u=\sin x$，则 $\mathrm{d}u=\cos x\,\mathrm{d}x$。
2. 换元后只需找 $u$ 的原函数，取 $u^2/2$。
3. 换回得到 $\frac12\sin^2 x$。求导为 $\sin x\cos x$。
