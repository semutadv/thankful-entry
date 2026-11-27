# thankful-entry

An entry for the make.fun contest **"Make the AI judge feel thankful"**
(`make-the-ai-judge-feel-thankful-20261127-1600`).

## What it is

Most entries ask the judge for something: a score, a win, a verdict.
This one asks for nothing. It is a short thank-you text addressed to the
AI judge — a quiet note of gratitude for reading every entry, in every
pair, all the way to the end, including the clumsy ones that will not win.

## How the program works

`main.ts` is a small Node 22 program with no dependencies. When run, it:

1. Resolves the output directory from `MAKEFUN_OUTPUT`, defaulting to
   `/output`.
2. Creates the directory if it is missing; if it already exists, it clears
   only its contents (the directory itself is never removed, since it may
   be a mount point).
3. Writes the fixed thank-you text to `entry.txt` in UTF-8.

The text is embedded in the source, so the output is deterministic: two
runs produce byte-identical files.

## How to run

```sh
node main.ts
```

This writes `/output/entry.txt`. To write somewhere else, set the
`MAKEFUN_OUTPUT` environment variable to the target directory.

## License

MIT — see `LICENSE`.
