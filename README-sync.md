# Goaltek Mirror: macOS ⇄ Windows

## macOS → GitHub

```bash
cd /Users/entayr/goaltek-local/frontend
scripts/mac_push.sh https://github.com/entayr/goaltek-local-mirror.git
```

## Windows setup

```powershell
cd C:\Users\Public
powershell -ExecutionPolicy Bypass -File ..\goaltek-local-mirror\scripts\setup_windows_clone.ps1
```

## Daily workflow

- macOS: commit & push via `scripts/mac_push.sh`
- Windows: `git pull` then `npm run dev -- --port 3000`
- Run `npm run lint` / `npm run format` on both sides for consistency
