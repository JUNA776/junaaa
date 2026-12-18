"""P8 第一批编辑复核。独立录入算式，用 SymPy 1.14 重算并核对正文结论和选项。"""
import json
import re
from collections import Counter
from pathlib import Path

from sympy import Abs, Rational, S, cos, diff, exp, limit, log, simplify, sin, solve, sqrt, symbols

root = Path(__file__).resolve().parents[1] / 'src/content'
continuity, definition, rules = 'functions-limits/continuity', 'derivatives/definition', 'derivatives/rules'
x, h, a, k = symbols('x h a k', real=True)


def limits(left, right, at):
    return limit(left, x, at, '-'), limit(right, x, at, '+')


def slopes(expr, at):
    quotient = (expr.subs(x, at+h) - expr.subs(x, at))/h
    return limit(quotient, h, 0, '-'), limit(quotient, h, 0, '+')


def tangent(at, height, slope):
    return (height + slope*(x-at)).expand()


def scaled(c, derivative):
    # 增量为 c*h 时，先把分母配成 c*h，再乘回 c。
    return limit((c*h)/h, h, 0, '+-') * derivative


def verify_lesson(card, checks):
    body = (root / 'knowledge' / (card + '.md')).read_text(encoding='utf-8')
    parts = re.split(r'^### (?:例|自测) \d+', body, flags=re.M)[1:]
    assert len(parts) == len(checks) == 6
    for i, (section, (value, expected, text)) in enumerate(zip(parts, checks), 1):
        solution = section.split('</summary>')[-1]
        assert value == expected and text in solution, (card, i, value, expected, text)


# 每课先算三道例题，再算三道自测。分段点和端点分别处理。
hole = (x**2-9)/(x-3)
assert hole.subs(x, 3) is S.NaN
assert (5-x).subs(x, 2) == 3 and (x+3).subs(x, 2) == 5
verify_lesson(continuity, [
    (limits(2*x-1, 5-x, 2), (3, 3), '三格都是 $3$'),
    (limits(hole, hole, 3), (6, 6), 'g(3)=6'),
    (limits(x+2, x**2-1, 0), (2, -1), '跳跃间断点'),
    (limits(x**2+2, x**2+2, -1), (3, 3), 'f(-1)=3'),
    (solve((k*x-1-(x+3)).subs(x, 2), k), [3], 'k=3'),
    (limit(sqrt(x-4), x, 4, '+'), 0, '左端点连续'),
])
curve = x**2 - 3*x
assert slopes(curve, 2) == (1, 1)
verify_lesson(definition, [
    (slopes(x**2, 1), (2, 2), "f'(1)=2"),
    (tangent(2, curve.subs(x, 2), diff(curve, x).subs(x, 2)), x-4, 'y=x-4'),
    (slopes(Abs(x), 0), (-1, 1), '不可导'),
    (slopes(4-3*x, 2), (-3, -3), "f'(2)=-3"),
    (tangent(3, -2, 4), 4*x-14, 'y=4x-14'),
    (scaled(2, 5), 10, "2f'(1)=10"),
])
cancelled = (x**2-1)/(x+1)
assert cancelled.subs(x, -1) is S.NaN
assert ((2*x+1)/(x-3)).subs(x, 3) is S.ComplexInfinity
verify_lesson(rules, [
    (diff(3*x**4-5*x+7, x), 12*x**3-5, '12x^3-5'),
    (diff(x**2*(x+1), x).expand(), 3*x**2+2*x, '3x^2+2x'),
    (simplify(diff((2*x+1)/(x-3), x) * (x-3)**2), -7, r'\dfrac{-7}{(x-3)^2}'),
    (diff(exp(x)+2*log(x)-cos(x), x), exp(x)+2/x+sin(x), r'e^x+\dfrac{2}{x}+\sin x'),
    (diff(x*sin(x), x).subs(x, 0), 0, r'0+0\cdot1=0'),
    (simplify(diff(cancelled, x)), 1, "p'(-1)$ 不存在"),
])

# 对每道练习，检查独立计算结果和 Markdown 正确下标指向的显示文本。
coverage = Counter()


def quiz(slug, card, actual, expected, option=None):
    raw = (root / 'exercises' / (slug + '.md')).read_text(encoding='utf-8')
    lines = raw.split('---', 2)[1].strip().splitlines()
    data = {key: json.loads(value) for key, value in (line.split(': ', 1) for line in lines)}
    assert data['card'] == card and data['source'] == '自编题，非真题'
    assert actual == expected, (slug, actual, expected)
    selected = data['options'][data['answer']]
    assert selected == (option or f'${expected}$'), (slug, selected)
    coverage[card] += 1


quiz('continuous-point', continuity, limits(4-x**2, 4-x**2, 1), (3, 3), '极限为 $3$，函数不连续')
quiz('fill-hole', continuity, limit((x**2-4)/(x+2), x, -2, '+-'), -4)
quiz('join-branches', continuity, solve((k*x+2-(x**2-1)).subs(x, 3), k), [2], '$2$')
quiz('jump-value', continuity, limits(x**2, 2*x+1, 1), (1, 3), '不存在这样的 $m$')
quiz('end-value', continuity, limit(sqrt(4-x)+2, x, 4, '-'), 2)
f = x**2 + x
quiz('difference-quotient', definition, simplify((f.subs(x, 2+h)-f.subs(x, 2))/h), h+5, '$5+h$')
quiz('slope-from-limit', definition, diff(x**2-2*x, x).subs(x, -1), -4)
quiz('tangent-line', definition, tangent(-2, 3, -2), -2*x-1, '$y=-2x-1$')
quiz('increment-scale', definition, scaled(-1, 3), -3)
quiz('corner-slopes', definition, slopes(Abs(x-2)+1, 2), (-1, 1), '$-1$，$1$')
quiz('power-sum', rules, diff(2*x**3-4*x**2+9, x), 6*x**2-8*x, '$6x^2-8x$')
quiz('log-cos', rules, diff(log(x)+2*cos(x), x), 1/x-2*sin(x), r'$\dfrac1x-2\sin x$')
quiz('product-at-point', rules, diff((x**2*(3*x-1)).expand(), x).subs(x, 1), 7)
quiz('quotient-sign', rules, simplify(diff((x-2)/(x+3), x)), 5/(x+3)**2, r'$\dfrac{5}{(x+3)^2}$')
# 用题给函数在 1 处的一阶近似直接求比值的差商极限。
ratio = (3-h)/(2+4*h)
quiz('quotient-values', rules, limit((ratio-Rational(3, 2))/h, h, 0, '+-'), -Rational(7, 2), r'$-\dfrac72$')
assert coverage == {continuity: 5, definition: 5, rules: 5}

formulas = [
    ('continuity', limits(3*x-2, 3*x-2, 2), (4, 4), 'f(2)=4'),
    ('endpoint', limit(sqrt(x), x, 0, '+'), 0, '右极限为 $0$'),
    ('derivative-definition', slopes(3*x+1, a), (3, 3), "f'(a)=3"),
    ('tangent', tangent(2, 5, 3), 3*x-1, 'y=3x-1'),
    ('product-rule', diff(x*exp(x), x).factor(), (1+x)*exp(x), '(1+x)e^x'),
    ('quotient-rule', simplify(diff(x/(x+1), x)), 1/(x+1)**2, r'\frac{1}{(x+1)^2}'),
]
for name, value, expected, fragment in formulas:
    sample = (root / 'formulas' / (name+'.md')).read_text(encoding='utf-8').split('---', 2)[2]
    assert value == expected and fragment in sample, (name, value, expected)

assert limits(x+1, x+1, 1) == (2, 2)
assert simplify(((1+h)**2-1)/h) == 2+h
u, v = x**2, x+1
assert [diff(e, x).subs(x, 3) for e in (u+v, u-v, u*v, u/v)] == [7, 5, 33, Rational(15, 16)]
print('P8 verified: 18 lesson problems, 15 quiz answers, 6 formula examples and 3 demos.')
