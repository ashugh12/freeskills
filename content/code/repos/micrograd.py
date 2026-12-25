# Our own tiny version of the idea: each result remembers how to send
# its gradient back to the numbers that made it.
class Number:
    def __init__(self, value, parents=()):
        self.value, self.parents = value, parents
        self.grad = 0.0
        self.send_back = lambda: None

    def __add__(self, other):
        out = Number(self.value + other.value, (self, other))
        def send_back():
            self.grad += out.grad                  # adding passes it on
            other.grad += out.grad
        out.send_back = send_back
        return out

    def __mul__(self, other):
        out = Number(self.value * other.value, (self, other))
        def send_back():
            self.grad += other.value * out.grad    # scaled by the partner
            other.grad += self.value * out.grad
        out.send_back = send_back
        return out

def backward(result):
    order, seen = [], set()
    def visit(n):
        if n not in seen:
            seen.add(n)
            for p in n.parents:
                visit(p)
            order.append(n)
    visit(result)
    result.grad = 1.0
    for n in reversed(order):                      # last step first
        n.send_back()

a, b = Number(3.0), Number(4.0)
backward(a * b + a)
print(a.grad, b.grad)                              # 5.0 3.0
