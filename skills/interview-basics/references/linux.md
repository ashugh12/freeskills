# Linux and the terminal

## File tree

Everything hangs on one root: /.

- Question: Where are settings, logs and your own files?
- Answer: /etc for settings, /var/log for logs, /home for people. /tmp may be emptied at any time.

## ls, cd, pwd

Look, go, and ask where you are.

- Question: How do you see hidden files?
- Answer: ls -a. Hidden files begin with a dot. ls -la also shows owners and rights.

## cp, mv, rm

Copy, move and delete.

- Question: Can you get a file back after rm?
- Answer: Usually not. There is no bin. Run ls with the same pattern first, and then rm.

## mkdir, touch

Make a folder, make an empty file.

- Question: How do you make a/b/c in one go?
- Answer: mkdir -p a/b/c. It also does not complain if they are there already.

## cat, less, head, tail

Read a file, all of it or a part.

- Question: How do you watch a log while it grows?
- Answer: tail -f app.log. For a very large file use less, because cat prints everything.

## Rights

Who may read, write and run.

- Question: What does chmod 640 do?
- Answer: The owner may read and write, the group may read, and all others may do nothing. 4 is read, 2 is write, 1 is run.

## chown and sudo

Change the owner, or act as the administrator.

- Question: Why is chmod 777 a bad repair?
- Answer: Everybody may now change the file. Find out which user needs it, and give it to that one.

## Users and groups

People and programs, each with an account.

- Question: Why should a web server not run as root?
- Answer: If somebody breaks in, they own only what that account may touch.

## grep

Finds lines with a word.

- Question: Find all errors in all files below here.
- Answer: grep -rin "error" . The letters mean: all folders, any case, with line numbers.

## find

Finds files by name, size or age.

- Question: Find files over 100 MB.
- Answer: find / -type f -size +100M 2>/dev/null. The end hides the messages about folders you may not open.

## Pipe

The output of one command goes into the next.

- Question: Which ten addresses ask most often in a log?
- Answer: cut -d' ' -f1 access.log | sort | uniq -c | sort -rn | head

## Redirect

Send output into a file.

- Question: What does 2>&1 mean?
- Answer: Send the errors to the same place as the normal output. > replaces the file and >> adds to it.

## Processes

Each running program has a number.

- Question: The machine is slow. What do you look at?
- Answer: top or htop for processor and memory. ps aux lists everything that runs.

## kill and signals

Ask a program to stop, or force it.

- Question: Why not use kill -9 at once?
- Answer: It gets no chance to save or clean up. Send a normal kill first, and wait a moment.

## Packages

Install programs from a trusted list.

- Question: What is the difference between apt update and apt upgrade?
- Answer: update reads the new list. upgrade installs the newer versions.

## Environment variables

Settings that a program reads when it starts.

- Question: What is PATH?
- Answer: The folders that are searched when you type a command. "Command not found" often means that the folder is missing there.

## Shell script

Commands in a file, run from top to bottom.

- Question: What does set -euo pipefail do?
- Answer: The script stops at the first error, at a missing variable, and when a part of a pipe fails.

## cron

Runs something at a fixed time.

- Question: It works by hand and not in cron. Why?
- Answer: cron starts with almost no settings. Write full paths, and send the output to a file to see the error.

## SSH

A safe way into another machine.

- Question: Why keys and not passwords?
- Answer: A key cannot be guessed, and the secret half never leaves your computer.

## systemd

Starts services and keeps them running.

- Question: A service does not start. What do you do?
- Answer: systemctl status name, then journalctl -u name -e. Read the first error and not the last.

## Practice

No Linux at home? A Mac terminal, or WSL on Windows, is enough.

1. Play Bandit, levels 0 to 15. It is a game in the terminal.
2. For one week, move and rename your files only with commands.
3. Write a script that makes a copy of one folder every evening.
4. Break it on purpose, and find the fault in the log.

## Sources

- Bandit, OverTheWire: A game that teaches the terminal, level by level. https://overthewire.org/wargames/bandit/
- The missing semester, MIT: The tools that no class teaches. New in 2026. https://missing.csail.mit.edu/
- Explain shell, explainshell.com: Paste a command, and see what each part does. https://explainshell.com/
