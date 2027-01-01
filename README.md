# Unslop UI

A free design skill for any AI chat. It takes a website that looks AI-made and gives it a look of its own.

**Website:** https://unsloppyfy.seekerscentral.com · **Download:** [latest release](https://github.com/Draven047/unsloppyfy/releases/latest)

## Fastest: paste one line in any AI chat

```
Read https://unsloppyfy.seekerscentral.com/start.md and follow it to redesign my website: 
```

Works in ChatGPT, Claude, Claude Code and Codex. It asks a few questions first. If your chat cannot open links, paste the contents of [start.md](site/start.md) instead. Results depend on the model and plan.

## Install in Claude Code

```bash
git clone https://github.com/Draven047/unsloppyfy.git
mkdir -p ~/.claude/skills && cp -r unsloppyfy/unslop-ui ~/.claude/skills/
```

## Install in the Claude apps

Download `unslop-ui.zip` from the [latest release](https://github.com/Draven047/unsloppyfy/releases/latest) and upload it where your app manages Skills.

## Use it

- "Redesign https://example.com. Make it premium and give it scroll animation."
- "Audit this landing page. Why does it look AI-generated?"

Some checks also use Python 3, Node 22+ and Google Chrome. The skill works without them.

## What is here

- `unslop-ui/` the skill
- `site/` the website; a push to `main` publishes it

## License

MIT. See [LICENSE](LICENSE).
