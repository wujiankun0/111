# AGENTS.md

## Cursor Cloud specific instructions

This is a **pure static website** (HTML5 + CSS3 + vanilla JavaScript) with no build tools, no package manager, and no backend. See `README.md` for the full project description and customization guide.

### Running the dev server

Serve files locally with Python's built-in HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/` in Chrome.

### Key caveats

- There is **no `package.json`**, no `node_modules`, no build step, and no linter configured. Standard lint/test/build commands do not apply.
- Font Awesome icons are loaded from a CDN (`cdnjs.cloudflare.com`). The site works without internet but icons will be missing.
- The `.github/workflows/mdbook.yml` workflow is unrelated to the actual site content — it references mdBook but there are no mdBook source files in the repo.
- Placeholder images use `via.placeholder.com`; they require internet to render.
