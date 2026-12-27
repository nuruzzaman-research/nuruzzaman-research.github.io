"""Educational example: normalized KdV soliton, not original research.
Run: python -m pip install numpy matplotlib
Then: python kdv_soliton.py
"""
import numpy as np
import matplotlib.pyplot as plt
k, t = 1.0, 0.0
x = np.linspace(-10, 10, 600)
u = 2*k**2 / np.cosh(k*(x-4*k**2*t))**2
plt.plot(x, u, color="teal", lw=2)
plt.xlabel("x")
plt.ylabel("u(x,t)")
plt.title("Normalized KdV soliton")
plt.grid(alpha=.2)
plt.tight_layout()
plt.show()
