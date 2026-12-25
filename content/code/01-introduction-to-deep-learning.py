# One neuron learns y = 2x + 1. No libraries.
data = [(x, 2 * x + 1) for x in range(-3, 4)]
w, b, lr = 0.0, 0.0, 0.05

for step in range(200):
    grad_w = grad_b = 0.0
    for x, y in data:
        error = (w * x + b) - y          # prediction minus target
        grad_w += 2 * error * x / len(data)
        grad_b += 2 * error / len(data)
    w -= lr * grad_w                     # step downhill
    b -= lr * grad_b

print(round(w, 2), round(b, 2))          # 2.0 1.0
