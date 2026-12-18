"""Independent checks of the functions in the initial three knowledge cards.
Run with SymPy 1.14. This is an editorial check, separate from the web build.
"""
from sympy import Abs, Interval, Rational, S, Union, limit, log, oo, sqrt, symbols
from sympy.calculus.util import continuous_domain

x = symbols("x", real=True)
# Each of these elementary formulas is continuous throughout its real domain.
domains = [
    (sqrt(x + 2)/(x - 1), Union(Interval.Ropen(-2, 1), Interval.open(1, oo))),
    (1/sqrt(5 - 2*x), Interval.open(-oo, Rational(5, 2))),
    (sqrt(x - 3), Interval(3, oo)),
    (sqrt(3 - x), Interval(-oo, 3)),
    (log(x + 1)/(x - 2), Union(Interval.open(-1, 2), Interval.open(2, oo))),
    (1/sqrt(x - 4), Interval.open(4, oo)),
]
for i, (expr, expected) in enumerate(domains, 1):
    assert continuous_domain(expr, x, S.Reals) == expected, (i, expr)
assert continuous_domain(sqrt(x) - 3, x, S.Reals) == Interval(0, oo)
assert (sqrt(x) - 3).subs(x, 1) == -2

# Left branch, right branch, target, expected left and right limits.
sides = [
    (x + 1, x + 1, 1, 2, 2),
    (2*x - 1, x + 2, 0, -1, 2),
    ((x**2 - 1)/(x - 1), (x**2 - 1)/(x - 1), 1, 2, 2),
    (3*x - 1, 3*x - 1, 2, 5, 5),
    (x + 2, 4 - x, 1, 3, 3),
    (Abs(x)/x, Abs(x)/x, 0, -1, 1),
]
assert (x + 2).subs(x, 0) == 2 and (4 - x).subs(x, 1) == 3
assert (sides[2][0].subs(x, 1)) is S.NaN
fractions = [
    ((x**2 - 4)/(x - 2), 2, 4, 4),
    ((x**2 - 5*x + 6)/(x - 3), 3, 1, 1),
    ((sqrt(1 + x) - 1)/x, 0, S.Half, S.Half),
    ((x**2 - 9)/(x + 3), -3, -6, -6),
    ((sqrt(x) - 2)/(x - 4), 4, Rational(1, 4), Rational(1, 4)),
    ((x**2 + x)/Abs(x), 0, -1, 1),
]
for expr, a, left, right in fractions:
    assert all(part.subs(x, a) == 0 for part in expr.as_numer_denom())
    sides.append((expr, expr, a, left, right))
for i, (f, g, a, left, right) in enumerate(sides, 1):
    assert limit(f, x, a, '-') == left, (i, f)
    assert limit(g, x, a, '+') == right, (i, g)
print('P3 verified: 6 domain questions, 6 one-sided limit questions, 6 indeterminate forms.')
