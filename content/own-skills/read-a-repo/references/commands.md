# Read a repo: commands

These only read. Use them after you have copied the repository into a new, empty folder.

Copy it, with enough history to see what changes often:

    git clone --depth 300 https://github.com/OWNER/NAME.git

The code files that change most often. This is usually where the real work happens. Lists of packages and settings are left out, because they change without much meaning:

    git log --format= --name-only | grep -vE '^$|^\.|lock|requirements|CHANGE|\.(md|rst|txt|ya?ml|toml|json)$' | sort | uniq -c | sort -rn | head -20

Some of these files may have moved or gone since. Check that a file still exists before you name it.

The last changes, and how many people made them:

    git log -10 --format="%ad %an: %s" --date=short
    git shortlog -sn HEAD | head

What the project is made of, without the folders of other packages:

    git ls-files | sed 's|/.*||' | sort | uniq -c | sort -rn
    git ls-files | grep -iE "test|spec" | head

Notes that people left for later:

    git grep -nE "TODO|FIXME|HACK" | head -20

## Before an install

An install can run programs on the computer. Look at these first, and tell the person what you see:

- package.json: the scripts called preinstall, install, postinstall and prepare
- setup.py, and the build part of pyproject.toml
- build.rs in a Rust project
- Makefile, Dockerfile and every script that the README asks them to run

If they want to run it, suggest a container or a computer without private files. Never ask for passwords or keys. If the project needs a key, use a new one with a low limit.
