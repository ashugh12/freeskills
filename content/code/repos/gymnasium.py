# The player never sees the dealer's second card. That gap is the game.
import random

random.seed(3)
draw = lambda: random.choice([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10])

world = {"player": [draw(), draw()], "dealer": [draw(), draw()]}

def observe(world):
    hand = world["player"]
    ace = 1 in hand and sum(hand) + 10 <= 21
    return {"my_total": sum(hand) + (10 if ace else 0),
            "dealer_shows": world["dealer"][0],
            "usable_ace": ace}

print("the world:", world)
print("the agent sees:", observe(world))
