---
title: 换元积分法怎么用？找出内层函数和它的导数
module: 不定积分
order: 2
tags: [换元积分法, 第一类换元法, 凑微分, 链式法则]
difficulty: 2
updated: 2026-12-17
related: [integrals/basic, derivatives/chain-rule, definite-integrals/newton-leibniz]
source: 同济《高等数学》第八版上册 · 第四章第二节
summary: 把复合函数求导的步骤倒过来，练习找内层、配系数、换回原变量，最后求导验算。
demo: substitution
---

## 考点说明

看到 $2x(x^2+1)^3$，先别急着把括号展开。括号里的 $x^2+1$ 求导恰好是前面的 $2x$。把括号记作 $u$，就可以把 $2x\,\mathrm{d}x$ 一起写成 $\mathrm{d}u$，只剩一个熟悉的幂函数积分。

这种方法叫**第一类换元法**，也叫凑微分。它把链式法则倒过来用。

## 核心公式

设 $g$ 在所讨论的区间上可导，$F'=f$ 在内层函数的取值范围内成立。令 $u=g(x)$，则

$$
\mathrm{d}u=g'(x)\,\mathrm{d}x.
$$

$$
\begin{aligned}
&\int f(g(x))g'(x)\,\mathrm{d}x\\
&=\int f(u)\,\mathrm{d}u\\
&=F(g(x))+C.
\end{aligned}
$$

检验方法很直接。对 $F(g(x))$ 求导，外层给出 $f(g(x))$，内层给出 $g'(x)$，两者相乘就还原了被积函数。

## 分步例题

### 例 1　内层导数恰好出现

计算 $\int 2x(x^2+1)^3\,\mathrm{d}x$。

1. 设 $u=x^2+1$。求导得 $u'=2x$。
2. 把 $2x\,\mathrm{d}x$ 换成 $\mathrm{d}u$，括号的三次方换成 $u^3$。
3. 用幂函数公式得到 $\int u^3\,\mathrm{d}u=u^4/4+C$。
4. 把 $u$ 换回去，结果为 $(x^2+1)^4/4+C$。

### 例 2　少了一个常数因子

计算 $\int\cos(3x-1)\,\mathrm{d}x$。

1. 令 $u=3x-1$，则 $\mathrm{d}u=3\,\mathrm{d}x$。
2. 两边除以 $3$，得到 $\mathrm{d}x=\mathrm{d}u/3$。
3. 提出 $1/3$，余下 $\cos u$ 对 $u$ 积分，得到 $\sin u$。
4. 换回得 $\sin(3x-1)/3+C$。求导时内层产生的 $3$ 正好约掉分母。

### 例 3　分子和分母的导数只差常数

计算 $\int \frac{x}{x^2+4}\,\mathrm{d}x$。

1. 令 $u=x^2+4$，则 $\mathrm{d}u=2x\,\mathrm{d}x$。
2. 分子连同微分可写成 $x\,\mathrm{d}x=\mathrm{d}u/2$。分母直接换成 $u$。
3. 于是积分变成 $\frac12\int\frac{1}{u}\,\mathrm{d}u$，得到 $\frac12\ln|u|+C$。
4. 因为 $x^2+4>0$，换回得 $\frac12\ln(x^2+4)+C$。

## 易错点

- 差一个非零常数可以调整系数。若差了一个随 $x$ 变化的因子，不能直接把它当作常数提出。
- 换元后检查整行。被积函数和微分都要换成新变量。
- 不定积分的最后一步要换回原变量。含对数时，先判断真数的符号，再考虑是否去掉绝对值。

## 随堂自测

### 自测 1

计算 $\int 4x e^{2x^2}\,\mathrm{d}x$。

<details>
<summary>查看答案与步骤</summary>

设 $u=2x^2$，则 $\mathrm{d}u=4x\,\mathrm{d}x$。对 $e^u$ 积分得 $e^u+C$。换回得 $e^{2x^2}+C$。

</details>

### 自测 2

计算 $\int (2x+5)^2\,\mathrm{d}x$。

<details>
<summary>查看答案与步骤</summary>

令 $u=2x+5$，则 $\mathrm{d}x=\mathrm{d}u/2$。对 $u^2$ 积分得 $u^3/3$，再乘 $1/2$。最终得 $(2x+5)^3/6+C$。

</details>

### 自测 3

在 $x>1$ 时计算 $\int \frac{3}{3x-3}\,\mathrm{d}x$。

<details>
<summary>查看答案与步骤</summary>

令 $u=3x-3$，则 $\mathrm{d}u=3\,\mathrm{d}x$。余下 $1/u$ 的积分。因 $u>0$，所以结果为 $\ln(3x-3)+C$。写成 $\ln(x-1)+C$ 也对，两种原函数只差常数 $\ln 3$。

</details>
