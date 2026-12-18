---
title: 零基础学高数，先补哪几项？
topic: 零基础衔接
summary: 用 5 道小题检查代数、根式、对数、三角函数和复合函数。哪一步卡住，就从那一节补起。
tags: [零基础, 高中数学, 基础衔接, 入门自测, 因式分解, 弧度, 指数与对数]
order: 1
updated: 2026-12-18
action:
  title: 从定义域与复合函数开始
  href: /learn/functions-limits/domain-composition/
checks:
  - section: 因式分解与约分
    question: '当 $x\ne 3$ 时，$\dfrac{x^2-9}{x-3}$ 可以化简成什么？'
    options: ['$x-3$', '$x+3$', '$x$']
    answer: 1
    explanation: '分子是 $(x-3)(x+3)$。约掉非零因子 $x-3$，还剩 $x+3$。'
  - section: 根式与分母
    question: '$\dfrac{1}{\sqrt{x-2}}$ 在什么范围内有意义？'
    options: ['$x\ge 2$', '$x\ne 2$', '$x>2$']
    answer: 2
    explanation: '根号内不能为负，分母也不能为零。这两个条件一起要求 $x-2>0$。'
  - section: 指数与对数
    question: '已知 $2^3=8$，那么 $\log_2 8$ 等于多少？'
    options: ['$3$', '$4$', '$16$']
    answer: 0
    explanation: '对数问的是底数的几次方等于真数。$2$ 的三次方是 $8$。'
  - section: 弧度与三角函数
    question: '角度为 $90^\circ$ 时，正弦值是多少？'
    options: ['$0$', '$1$', '$-1$']
    answer: 1
    explanation: '逆时针转四分之一圈，单位圆上的点是 $(0,1)$。正弦读纵坐标。'
  - section: 复合函数的顺序
    question: '设 $f(t)=t^2$，$g(x)=x+1$。求 $f(g(2))$。'
    options: ['$5$', '$4$', '$9$']
    answer: 2
    explanation: '先算内层 $g(2)=3$，再算外层 $f(3)=9$。选 $5$ 时，可能把顺序颠倒了。'
---

## 因式分解与约分

拿一张纸，写出 $x^2-4$。看到两个平方相减，先试着把它拆成乘积。

$$
x^2-4=(x-2)(x+2).
$$

假设要把它除以 $x-2$。只有在 $x\ne 2$ 时，分母才不为零，才能把上下共有的因子一起约掉。化简后是 $x+2$，原来的限制仍然保留。

**检查自己**　如果 $x$ 越来越靠近 $2$，原分式的值会靠近几？能直接往原分式里填 $2$ 吗？

<details>
<summary>展开核对</summary>

在 $x\ne 2$ 时用 $x+2$ 算，结果趋近 $4$。恰好取 $2$ 时原分母等于零，原分式无定义。要分清“靠近”和“取到”。

</details>

接着学[分解因式后怎样求极限](/learn/functions-limits/zero-over-zero/)，也可以[先试一道约分题](/practice/?question=factor)。

## 根式与分母

给式子里的每个限制单独写一行，最后找同时满足它们的数。以 $\dfrac{\sqrt{x+1}}{x-2}$ 为例。

1. 根号要求 $x+1\ge 0$，得到 $x\ge -1$。
2. 分母要求 $x-2\ne 0$，排除 $2$。
3. 合起来是 $[-1,2)\cup(2,+\infty)$。左端点 $-1$ 可以取，因为根号在分子，分子为零没有问题。

**检查自己**　若把根号移到分母，改成 $\dfrac{1}{\sqrt{x+1}}$，还能取 $-1$ 吗？

<details>
<summary>展开核对</summary>

不能。取 $-1$ 时整个分母变成零。应要求 $x+1>0$，即 $x>-1$。

</details>

去[定义域与复合函数](/learn/functions-limits/domain-composition/)拖动数轴上的点，再做[根式定义域练习](/practice/?question=root)。

## 指数与对数

遇到 $\log_a b=c$，可以把它读成“$a$ 的几次方等于 $b$”。在实数范围内，底数满足 $a>0$ 且 $a\ne 1$，真数满足 $b>0$。

$$
\log_a b=c\quad\Longleftrightarrow\quad a^c=b.
$$

例如 $3^{-2}=1/9$，所以 $\log_3(1/9)=-2$。**真数要为正，对数的结果可以为负。** 常见的 $\ln x$ 就是以 $e$ 为底的对数。

**检查自己**　$\ln(4-x)$ 要求 $x$ 满足什么条件？

<details>
<summary>展开核对</summary>

先写 $4-x>0$，两边同时加上 $x$ 得 $4>x$，也就是 $x<4$。代入 $4$ 会得到 $\ln 0$，因此不含端点。

</details>

试做[对数和根式同时出现的题](/practice/?question=log)，以后学[复合函数求导](/learn/derivatives/chain-rule/)时也要先检查真数。

## 弧度与三角函数

在单位圆上，从最右边的点 $(1,0)$ 沿逆时针方向走。半圈是 $180^\circ$，也就是 $\pi$ 弧度。走到角 $t$ 对应的位置，横坐标是 $\cos t$，纵坐标是 $\sin t$。

- 起点对应 $t=0$，坐标是 $(1,0)$。
- 四分之一圈对应 $t=\pi/2$，坐标是 $(0,1)$。
- 半圈对应 $t=\pi$，坐标是 $(-1,0)$。

**检查自己**　$\cos\pi$ 和 $\sin\pi$ 分别是多少？

<details>
<summary>展开核对</summary>

读半圈终点的横、纵坐标，依次得到 $-1$ 和 $0$。练习求导时用弧度，使用计算器验算要检查是否处在弧度模式。

</details>

带着这几个特殊角去看[复合函数求导里的三角函数](/learn/derivatives/chain-rule/)。

## 复合函数的顺序

把 $g$ 看成先做的动作，再把结果交给 $f$。例如 $g(x)=x-1$，$f(t)=t^2$，从 $3$ 开始算。

1. 算 $f(g(3))$，先减一得到 $2$，再平方得到 $4$。
2. 算 $g(f(3))$，先平方得到 $9$，再减一得到 $8$。

**检查自己**　去掉具体数字，$f(g(x))$ 和 $g(f(x))$ 分别是什么？

<details>
<summary>展开核对</summary>

前者是 $(x-1)^2$，后者是 $x^2-1$。把 $3$ 代回去验算，分别得到 $4$ 和 $8$。

</details>

试做[复合函数代入题](/practice/?question=compose)。如果能在纸上写出内层和外层，就可以开始第一张知识卡了。
