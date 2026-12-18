"""P8 第二批。独立录入数学表达式，再把结果与知识卡、正确选项和公式例子对照。"""
import json
import re
from collections import Counter
from pathlib import Path

from sympy import (Abs, E, Interval, Rational, S, cos, diff, exp, integrate,
                   log, oo, pi, simplify, sin, sqrt, symbols)
from sympy.calculus.util import continuous_domain

root = Path(__file__).resolve().parents[1] / 'src/content'
x, u = symbols('x u', real=True)
chain, basic, sub, area = ('derivatives/chain-rule', 'integrals/basic',
                            'integrals/substitution', 'definite-integrals/newton-leibniz')


def read(folder, name):
    return (root / folder / (name + '.md')).read_text(encoding='utf-8')


def integral(expr, a, b):
    return integrate(expr, (x, a, b))


def match(name, actual, expected, fragment, source):
    assert simplify(actual-expected) == 0, (name, actual, expected)
    assert fragment in source, (name, fragment)


def lesson(card, results):
    parts = re.split(r'^### (?:例|自测) \d+', read('knowledge', card), flags=re.M)[1:]
    assert len(parts) == len(results) == 6
    for i, (part, checks) in enumerate(zip(parts, results), 1):
        for actual, expected, text in checks:
            match((card, i), actual, expected, text, part.split('</summary>')[-1])


assert continuous_domain(log(5-2*x), x, S.Reals) == Interval.open(-oo, Rational(5, 2))
assert continuous_domain(log(-x), x, S.Reals) == Interval.open(-oo, 0)
assert continuous_domain(log(3*x-3), x, S.Reals) == Interval.open(1, oo)
assert continuous_domain(sqrt(x**2+4), x, S.Reals) == S.Reals
lesson(chain, [
    [(diff((2*x+1)**3, x), 6*(2*x+1)**2, '6(2x+1)^2')],
    [(diff(sin(x**2), x).subs(x, 1), 2*cos(1), r'2\cos 1')],
    [(diff(log(5-2*x), x), -2/(5-2*x), '-2/(5-2x)')],
    [(diff((3*x-1)**4, x), 12*(3*x-1)**3, '12(3x-1)^3')],
    [(diff(cos(2*x), x).subs(x, pi/4), -2, '$-2$')],
    [(diff(sqrt(x*x+4), x), x/sqrt(x*x+4), r'x/\sqrt{x^2+4}')],
])
# 不定积分用求导逆验，避开原函数相差常数时的等价性问题。
lesson(basic, [
    [(diff(2*x**3-4*x, x), 6*x**2-4, '2x^3-4x+C')],
    [(diff(3*log(-x), x), 3/x, r'3\ln(-x)+C')],
    [(diff(exp(x)-2*cos(x), x), exp(x)+2*sin(x), r'e^x-2\cos x+C')],
    [(diff(x**5, x), 5*x**4, 'x^5+C')],
    [(diff(2*log(x)+sin(x), x), 2/x+cos(x), r'2\ln x+\sin x+C')],
    [(4+integral(2*x+1, 0, x), x*x+x+4, 'F(x)=x^2+x+4')],
])
lesson(sub, [
    [(diff((x*x+1)**4/4, x), 2*x*(x*x+1)**3, '(x^2+1)^4/4+C')],
    [(diff(sin(3*x-1)/3, x), cos(3*x-1), r'\sin(3x-1)/3+C')],
    [(diff(log(x*x+4)/2, x), x/(x*x+4), r'\frac12\ln(x^2+4)+C')],
    [(diff(exp(2*x*x), x), 4*x*exp(2*x*x), 'e^{2x^2}+C')],
    [(diff((2*x+5)**3/6, x), (2*x+5)**2, '(2x+5)^3/6+C')],
    [(diff(log(3*x-3), x), 3/(3*x-3), r'\ln(3x-3)+C'),
     (diff(log(x-1), x), 3/(3*x-3), r'\ln(x-1)+C')],
])
lesson(area, [
    [(integral(2*x, 1, 3), 8, '9-1=8')],
    [(integral(x+1, 2, 0), -4, '0-4=-4')],
    [(integral(x, -1, 2), Rational(3, 2), '-1/2+2=3/2'),
     (integral(Abs(x), -1, 2), Rational(5, 2), '1/2+2=5/2')],
    [(integral(3*x*x, 0, 2), 8, '$8$')],
    [(integral(cos(x), pi/2, 0), -1, '0-1=-1')],
    [(integral(x, -2, 2), 0, '积分为 $0$'),
     (integral(Abs(x), -2, 2), 4, '2+2=4')],
])

coverage = Counter()


def quiz(card, slug, actual, expected, option=None):
    _, front, body = read('exercises', slug).split('---', 2)
    fields = {k: json.loads(v) for k, v in (line.split(': ', 1) for line in front.strip().splitlines())}
    assert fields['source'] == '自编题，非真题' and fields['card'] == card
    assert len(re.findall(r'^\d+\. ', body, re.M)) == 3
    chosen = fields['options'][fields['answer']]
    assert chosen == '$' + (option or str(expected)) + '$', (slug, chosen)
    assert simplify(actual-expected) == 0, (slug, actual, expected)
    coverage[card] += 1


quiz(chain, 'chain-power', diff((4*x-3)**2, x), 8*(4*x-3), '8(4x-3)')
quiz(chain, 'chain-sine', diff(sin(5*x), x).subs(x, 0), 5)
quiz(chain, 'chain-log', diff(log(1+x*x), x), 2*x/(1+x*x), r'\frac{2x}{1+x^2}')
quiz(chain, 'chain-root', diff(sqrt(9-2*x), x).subs(x, 0), -S.One/3, r'-\frac13')
quiz(chain, 'chain-triple', diff(exp(sin(2*x)), x), 2*exp(sin(2*x))*cos(2*x), r'2e^{\sin(2x)}\cos(2x)')
quiz(basic, 'basic-cube', integrate(8*x**3, x), 2*x**4, '2x^4+C')
quiz(basic, 'basic-reciprocal', diff(2*log(-x), x), 2/x, r'2\ln(-x)+C')
quiz(basic, 'basic-cos', diff(-3*sin(x), x), -3*cos(x), r'-3\sin x')
quiz(basic, 'basic-exp', diff(exp(x)-2*x, x), exp(x)-2, 'e^x-2x')
quiz(basic, 'basic-constant', 5+integral(6*x, 1, 2), 14)
quiz(sub, 'sub-square', (u**4).subs(u, x*x+3)*diff(x*x+3, x), 2*x*(x*x+3)**4, r'\int u^4\,\mathrm{d}u')
quiz(sub, 'sub-linear', diff((5*x+2)**4/20, x), (5*x+2)**3, r'\frac{(5x+2)^4}{20}+C')
quiz(sub, 'sub-negative', diff(-exp(-2*x)/2, x), exp(-2*x), r'-\frac12 e^{-2x}')
quiz(sub, 'sub-quotient', diff(log(3*x*x+1), x), 6*x/(3*x*x+1), r'\ln(3x^2+1)')
quiz(sub, 'sub-sine', diff(sin(x)**2/2, x), sin(x)*cos(x), r'\frac12\sin^2 x')
quiz(area, 'def-bounds', integral(3*x*x, 1, 2), 7)
quiz(area, 'def-reverse', integral(2, 3, 1), -4)
quiz(area, 'def-split', 5-(-2), 7)
quiz(area, 'def-area', integral(Abs(2*x), -1, 1), 2)
quiz(area, 'def-sub', integral(2*x*exp(x*x), 0, 1), E-1, 'e-1')
assert coverage == {chain: 5, basic: 5, sub: 5, area: 5}

for name, actual, expected, text in [
    ('exp-integral', diff(3*exp(x), x), 3*exp(x), '3e^x+C'),
    ('sine-integral', diff(-2*cos(x), x), 2*sin(x), r'-2\cos x+C'),
    ('substitution', diff(sin(x*x), x), 2*x*cos(x*x), r'\sin(x^2)+C'),
    ('log-substitution', diff(log(x*x+1), x), 2*x/(x*x+1), r'\ln(x^2+1)+C'),
    ('newton-leibniz', integral(2*x, 1, 2), 3, '2^2-1^2=3'),
    ('reverse-bounds', integral(x, 2, 0), -2, '=-2'),
    ('split-interval', integral(2*x, 0, 1)+integral(2*x, 1, 2), 4, '合计 $4$'),
    ('area', integral(Abs(x), -1, 1), 1, '合计 $1$'),
]:
    match(name, actual, expected, text, read('formulas', name).split('---', 2)[2])

for inner, factor in [(2*x+1, 2), (x*x+1, 2*x), (sin(x), cos(x))]:
    assert simplify(diff(inner**3, x)-3*inner**2*factor) == 0
for c in range(-2, 3):
    assert diff(x*x+c, x).subs(x, 1) == 2
for i in range(-2, 5):
    b = Rational(i, 2)
    negative, positive = (min(b, 0)**2-1)*S.Half, max(b, 0)**2*S.Half
    assert negative+positive == integral(x, -1, b)
    assert positive-negative == integral(Abs(x), -1, b)
print('P8b verified: 24 lesson problems, 20 quiz answers, 8 formula examples and 4 demo models.')
