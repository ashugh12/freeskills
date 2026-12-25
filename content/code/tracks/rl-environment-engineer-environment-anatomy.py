# pip install gymnasium
import gymnasium as gym
from gymnasium.utils.env_checker import check_env

class GuessNumber(gym.Env):
    """Find a hidden number from 0 to 9 using higher or lower hints."""
    action_space = gym.spaces.Discrete(10)
    observation_space = gym.spaces.Discrete(4)   # start, higher, lower, correct

    def reset(self, seed=None, options=None):
        super().reset(seed=seed)                 # makes runs repeatable
        self.secret = int(self.np_random.integers(10))
        self.turns = 0
        return 0, {}

    def step(self, action):
        self.turns += 1
        solved = action == self.secret
        hint = 3 if solved else (1 if action < self.secret else 2)
        out_of_time = self.turns >= 5 and not solved
        return hint, float(solved), bool(solved), out_of_time, {}

check_env(GuessNumber(), skip_render_check=True)
env = GuessNumber()
env.reset(seed=7)
low, high, done = 0, 9, False
while not done:                                  # binary search
    guess = (low + high) // 2
    hint, reward, terminated, truncated, _ = env.step(guess)
    low, high = (guess + 1, high) if hint == 1 else (low, guess - 1)
    done = terminated or truncated
print("reward", reward, "in", env.turns, "turns")
