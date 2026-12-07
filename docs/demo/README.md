# Reveal.js Demo

Use `reveal-md` for the best rendering, including Mermaid diagrams:

```sh
cd docs/demo
reveal-md 01-stanag-basics.md --css custom.css --scripts mermaid-init.js
reveal-md 02-code-demo.md --css custom.css --scripts mermaid-init.js
```

`reveal-md` serves the presentation at http://localhost:1948 and renders Mermaid
diagrams automatically.

If you prefer a static HTML entry point, `index.html` is also provided, but
`reveal-md` is recommended because it includes the Mermaid plugin.
