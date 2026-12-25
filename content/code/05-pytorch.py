import torch
from torch import nn

torch.manual_seed(0)
X = torch.tensor([[0., 0.], [0., 1.], [1., 0.], [1., 1.]])
y = torch.tensor([[0.], [1.], [1.], [0.]])

model = nn.Sequential(nn.Linear(2, 8), nn.Tanh(), nn.Linear(8, 1))
loss_fn = nn.BCEWithLogitsLoss()
optimizer = torch.optim.Adam(model.parameters(), lr=0.05)

for step in range(500):
    loss = loss_fn(model(X), y)   # 1. forward
    optimizer.zero_grad()         # 2. clear old gradients
    loss.backward()               # 3. compute new ones
    optimizer.step()              # 4. update weights

with torch.no_grad():
    print((model(X) > 0).int().ravel().tolist())   # [0, 1, 1, 0]
