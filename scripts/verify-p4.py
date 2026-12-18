"""独立重算首批练习，并比对 Markdown 中答案下标实际指向的选项。"""
import json
from pathlib import Path
from sympy import (Abs, Interval, S, log, sqrt, limit, symbols, solve, oo,
                   FiniteSet, Rational)
from sympy.calculus.util import continuous_domain

x, a = symbols('x a', real=True)
base = Path(__file__).resolve().parents[1] / 'src/content/exercises'
checked = set()


def check(key, result, expected, label=None):
    assert result == expected, (key, result, expected)
    lines = (base / (key + '.md')).read_text(encoding='utf-8').split('---')[1].strip().splitlines()
    fields = dict(line.split(': ', 1) for line in lines)
    selected = json.loads(fields['options'])[int(fields['answer'])]
    assert selected == (label or '$' + str(result) + '$'), (key, result, selected)
    checked.add(key)


def domain(expr):
    return continuous_domain(expr, x, S.Reals)


check('root', domain(sqrt(2*x-6)), Interval(3, oo), r'$[3,+\infty)$')
check('compose', (2*x-1).subs(x, x**2).subs(x, 3), 17)
check('log', domain(log(5-x)) & domain(sqrt(x-1)), Interval.Ropen(1, 5), '$[1,5)$')
check('inverse', domain(1/(x**2-2)), S.Reals-FiniteSet(-sqrt(2), sqrt(2)), r'$x\ne\pm\sqrt2$')
check('nested', domain(sqrt(1-1/x)), Interval.open(-oo, 0) | Interval(1, oo),
      r'$(-\infty,0)\cup[1,+\infty)$')
check('left', limit(x+3, x, 2, '-'), 5)
check('point', limit(4-x, x, -1, '+-'), 5)
check('jump', (limit(2*x, x, 3, '-'), limit(x+1, x, 3, '+')), (6, 4), '不存在')
check('match', solve(limit(a*x+1, x, 2, '-') - limit(x**2+3, x, 2, '+'), a), [3], '$3$')
check('absolute', limit((x**2-1)/Abs(x-1), x, 1, '-'), -2)
check('square', limit((x**2-25)/(x-5), x, 5, '+-'), 10)
check('factor', limit((3*x**2-2*x)/(x**2+4*x), x, 0, '+-'), -S.Half, r'$-\dfrac12$')
check('conjugate', limit((sqrt(9+x)-3)/x, x, 0, '+-'), Rational(1, 6), r'$\dfrac16$')
check('reverse', limit((4-x)/(sqrt(x+5)-3), x, 4, '+-'), -6)
check('double', limit((x**2-1)/(sqrt(3*x+1)-2), x, 1, '+-'), Rational(8, 3), r'$\dfrac83$')
print(len(checked), 'exercises verified')
