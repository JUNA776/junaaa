---
question: "$\\int_0^1 2xe^{x^2}\\,\\mathrm{d}x$ 等于多少？"
module: "定积分"
card: "definite-integrals/newton-leibniz"
tags: ["换元与定积分"]
difficulty: 3
options: ["$e$","$e-1$","$2e$","$1-e$"]
answer: 1
explanation: "先通过换元找到原函数，换回原变量后再代入原来的上下限。"
source: "自编题，非真题"
---

1. 令 $u=x^2$，则 $\mathrm{d}u=2x\,\mathrm{d}x$。对 $e^u$ 积分可取 $e^u$。
2. 把变量换回，原函数为 $F(x)=e^{x^2}$。
3. 代入原来的上、下限得到 $e^1-e^0=e-1$。
