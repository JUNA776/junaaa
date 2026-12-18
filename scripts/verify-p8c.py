"""复算第三批指南里的自编自查、讲解与改错示例。依赖 SymPy 1.14。"""
import json
import re
from pathlib import Path

from sympy import Interval, Rational, S, cos, diff, expand, limit, log, oo, simplify, sin, sqrt, symbols, pi
from sympy.calculus.util import continuous_domain

src = Path(__file__).resolve().parents[1] / 'src'
directory = src / 'content/guides'
basics = (directory / 'basics.md').read_text(encoding='utf-8')
review = (directory / 'review.md').read_text(encoding='utf-8')
plan = (directory / 'plan.md').read_text(encoding='utf-8')
x = symbols('x', real=True)


def domain(f):
    return continuous_domain(f, x, S.Reals)


# 按当前 Markdown 中单引号、行内选项的格式读取，不解释 LaTeX 转义符。
checks = re.findall(r"^    options: \[(.+)\]\s+answer: (\d+)$", basics, flags=re.M)
expected = [
    (simplify((x**2-9)/(x-3)), x+3, '$x+3$'),
    (domain(1/sqrt(x-2)), Interval.open(2,oo), '$x>2$'),
    (log(8,2), 3, '$3$'),
    (sin(90*pi/180), 1, '$1$'),
    ((x+1).subs(x,2)**2, 9, '$9$'),
]
assert len(checks) == len(expected)
for i, ((options, index), (actual, value, answer)) in enumerate(zip(checks, expected),1):
    selected = re.findall(r"'([^']+)'", options)[int(index)]
    assert actual == value and selected == answer, (i, actual, value, selected, answer)

fraction = (x**2-4)/(x-2)
assert limit(fraction,x,2) == 4 and fraction.subs(x,2) is S.NaN
assert '结果趋近 $4$' in basics
assert domain(sqrt(x+1)/(x-2)) == Interval.Ropen(-1,2) | Interval.open(2,oo)
assert r'[-1,2)\cup(2,+\infty)' in basics
assert domain(1/sqrt(x+1)) == Interval.open(-1,oo) and '$x>-1$' in basics
assert log(Rational(1,9),3) == -2 and '3^{-2}=1/9' in basics
assert domain(log(4-x)) == Interval.open(-oo,4) and '$x<4$' in basics
assert [(cos(t),sin(t)) for t in (0,pi/2,pi)] == [(1,0),(0,1),(-1,0)]
assert ((x-1)**2).subs(x,3) == 4 and (x**2-1).subs(x,3) == 8 and '分别得到 $4$ 和 $8$' in basics

assert expand((4*x-3)**2) == 16*x**2-24*x+9 and '16x^2-24x+9' in review
assert diff((4*x-3)**2,x) == 32*x-24 and '32x-24' in review
assert simplify(diff((4*x-3)**2,x)-8*(4*x-3)) == 0 and '8(4x-3)' in review
assert simplify(diff((2*x+5)**3,x)-6*(2*x+5)**2) == 0 and '6(2x+5)^2' in review

# 对照项目模板的阶段、任务时长与文章中的时间分配。
phases = json.loads((src / 'data/plan.json').read_text(encoding='utf-8'))['phases']
assert all('## '+phase['name'] in plan for phase in phases)
times = [[int(t['hours']*60) for week in p['weeks'] for t in week['tasks']] for p in phases]
assert times == [[5+10+10+5]*3,[10+5]*3,[15,15]]
print('P8c verified: 5 choices, algebra and domains, angles and composition, 2 derivatives, 3 study phases.')
