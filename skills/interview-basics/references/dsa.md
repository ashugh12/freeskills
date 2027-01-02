# Data structures and algorithms

## Big O

How the work grows when the input grows.

- Question: Why is O(log n) better than O(n)?
- Answer: With a million items, O(n) looks at up to a million. O(log n) needs about twenty steps, because each step throws half away.

## Array

Items side by side, each with a number.

- Question: Why is reading an array by position instant, but inserting at the front slow?
- Answer: The place of an item can be calculated, so reading is O(1). Inserting at the front moves every other item, so it is O(n).

## String

Text, stored as a row of characters.

- Question: Why can joining strings in a loop be slow?
- Answer: In many languages a string cannot change, so each join copies everything again. Collect the parts in a list and join once.

## Hash map

Finds a value by its key, almost at once.

- Question: How does it find a key so quickly, and when does it not?
- Answer: A hash function turns the key into a position. When many keys land on the same position, they must be searched one by one, and it gets slow.

## Two pointers

Two positions that walk through a list together.

- Question: In a sorted list, find two numbers with a given sum.
- Answer: Start at both ends. If the sum is too big, move the right one. If it is too small, move the left one. One pass is enough.

## Sliding window

A frame that moves along and keeps its sum or count.

- Question: Find the longest part of a string without a repeated letter.
- Answer: Make the window longer on the right. When a letter repeats, shorten it from the left until it is fine again. Each letter enters and leaves once, so it is O(n).

## Binary search

Look in the middle and throw half away.

- Question: What must be true before you may use it?
- Answer: The list must be sorted, or the answer must change only once from no to yes. Then it takes O(log n).

## Recursion

A function that calls itself with a smaller problem.

- Question: What does every recursion need?
- Answer: A case where it stops, and a step that comes closer to that case. Each call also takes memory on the stack.

## Backtracking

Try a choice, and take it back if it fails.

- Question: How would you list every order of three cards?
- Answer: Choose a card, solve the rest, then put the card back and choose the next. Stop early when a choice can no longer work.

## Linked list

Each item points to the next one.

- Question: How do you find out if it has a circle?
- Answer: Send a slow pointer and a fast one that takes two steps. If there is a circle, they meet.

## Stack

The last one in is the first one out.

- Question: How do you check that brackets are closed correctly?
- Answer: Push each opening bracket. For a closing one, the top of the stack must match. At the end, the stack must be empty.

## Queue

The first one in is the first one out.

- Question: Where would you use a queue?
- Answer: Wherever things wait their turn: print jobs, messages, and the search of a graph level by level.

## Heap

Always gives you the smallest or the largest quickly.

- Question: How do you find the ten largest of a million numbers?
- Answer: Keep a small heap with ten numbers. When a new one is larger than the smallest in it, swap them. That is O(n log 10).

## Binary tree

Each node has at most two children.

- Question: Name the ways to walk through it.
- Answer: Preorder, inorder and postorder go deep first. Level order goes row by row with a queue.

## Binary search tree

Smaller to the left, larger to the right.

- Question: Why can searching it become slow?
- Answer: If items arrive already sorted, the tree becomes one long line and search is O(n). Trees that balance themselves prevent that.

## Trie

A tree of letters, for words with the same beginning.

- Question: What is it good for?
- Answer: Suggestions while typing. Finding a word takes as many steps as it has letters, however many words there are.

## Graph search

BFS goes level by level. DFS goes deep first.

- Question: Which one finds the shortest path when all steps cost the same?
- Answer: BFS, because it reaches everything one step away before anything two steps away.

## Shortest path

The cheapest way when steps have different costs.

- Question: When does Dijkstra's method give a wrong answer?
- Answer: When a step has a negative cost. It believes that a finished node cannot become cheaper. Bellman-Ford can handle negative costs.

## Dynamic programming

Solve each small problem once, and keep the answer.

- Question: How do you notice that a question wants it?
- Answer: The same small problem comes back many times, and the best answer is built from best answers to smaller ones. First write it as a recursion, then store the results.

## Greedy

Take what looks best now, and never go back.

- Question: When is greedy wrong?
- Answer: When a good first choice blocks a better whole. With coins of 1, 3 and 4, greedy makes 6 from 4+1+1, but 3+3 is better.

## Practice

One question a day beats ten on Sunday.

1. Choose one idea and solve two easy questions about it.
2. Say the plan aloud before you write code.
3. Stuck for 30 minutes? Read the solution, close it, and write it again tomorrow.
4. Keep a list: the question, the idea it was hiding, and your mistake.

## Sources

- VisuAlgo, National University of Singapore: Watch each structure and algorithm move. https://visualgo.net/en
- NeetCode roadmap, NeetCode: Practice questions, sorted by idea. Some extras cost money. https://neetcode.io/roadmap
- Introduction to algorithms, 6.006, MIT OpenCourseWare: The full university course, with solutions. https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/
