---
question: "若 $y=e^{\\sin(2x)}$，则 $y'$ 等于哪一项？"
module: "导数与微分"
card: "derivatives/chain-rule"
tags: ["多层复合"]
difficulty: 3
options: ["$e^{\\sin(2x)}$","$2e^{\\sin(2x)}\\cos(2x)$","$e^{\\sin(2x)}\\cos(2x)$","$2e^{\\cos(2x)}$"]
answer: 1
explanation: "指数、正弦和一次式各贡献一个因子。"
source: "自编题，非真题"
---

1. 从外到内分成 $e^u$、$u=\sin v$ 和 $v=2x$。
2. 每一层的导数分别是 $e^u$、$\cos v$ 和 $2$。
3. 三者相乘，代回得到 $2e^{\sin(2x)}\cos(2x)$。
