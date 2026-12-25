# fix-empty-average

A tiny Harbor task used in the AI trainer lessons.

```sh
pip install harbor
harbor lint examples/harbor/fix-empty-average
harbor run -p examples/harbor/fix-empty-average -a oracle   # must score 1
harbor run -p examples/harbor/fix-empty-average -a nop      # must score 0
```

You need Docker for the last two commands.
