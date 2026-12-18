"""复算 P6 首批公式例子。算式独立录入，例子变化时需同步复核。"""
from pathlib import Path
from sympy import symbols, limit, diff, sqrt, log, Rational, simplify

base = Path(__file__).resolve().parents[1] / 'src/content/formulas'
x = symbols('x', real=True)
a = symbols('a', positive=True)
n = symbols('n', real=True)
count = 0


def check(name, result, actual, expected):
    global count
    example = (base / (name+'.md')).read_text(encoding='utf-8').split('---', 2)[2]
    assert result in example, (name, '例子已改动，请核对算式和结果')
    assert simplify(actual-expected) == 0, (name, actual, expected)
    count += 1


# 点上单独取 5 不影响两侧极限。
assert limit(2*x, x, 1, '-') == limit(2*x, x, 1, '+')
check('two-sided', '极限为 $2$', limit(2*x, x, 1, '+-'), 2)
root = (sqrt(x)-sqrt(a))/(x-a)
assert simplify(limit(root, x, a)-1/(2*sqrt(a))) == 0
check('root-limit', r'极限为 $\frac16$', limit(root.subs(a,9), x, 9, '+-'), Rational(1,6))
check('power-rule', '$4x^3$', diff(x**4, x), 4*x**3)
check('chain-rule', '$6(3x+1)$', diff((3*x+1)**2, x), 6*(3*x+1))
assert simplify(diff(a**(n+1)/(n+1), a)-a**n) == 0
check('power-integral', r'\frac{x^4}{4}+C', diff(x**4/4, x), x**3)
assert diff(log(a), a) == 1/a
check('log-integral', r'\frac{-1}{-x}=\frac1x', diff(log(-x), x), 1/x)
print(count, 'formula examples verified')
