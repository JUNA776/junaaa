---
module: "导数与微分"
order: 6
card: "derivatives/chain-rule"
title: "复合函数求导"
formula: "\\big[f(g(x))\\big]'=f'(g(x))\\,g'(x)"
condition: "内层 $g$ 在 $x$ 处可导，外层 $f$ 在 $g(x)$ 处可导。"
pitfall: "对外层求导时保留内层，最后还要乘内层导数。"
---

求 $(3x+1)^2$ 的导数。外层给出 $2(3x+1)$，再乘 $3$，得到 $6(3x+1)$。
