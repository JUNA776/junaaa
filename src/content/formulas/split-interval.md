---
module: "定积分"
order: 3
title: "区间可加性"
formula: "\\int_a^b f\\,\\mathrm dx=\\int_a^c f\\,\\mathrm dx+\\int_c^b f\\,\\mathrm dx"
condition: "$a<c<b$，$f$ 在 $[a,b]$ 上可积。"
pitfall: "两段积分方向一致，分界点是前段上限、后段下限。"
card: "definite-integrals/newton-leibniz"
---

$\int_0^2 2x\,\mathrm dx$ 在 $1$ 处分开，两段分别为 $1$ 和 $3$，合计 $4$。
