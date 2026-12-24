# Deep Dive: `RawHtmlPage.tsx`

File path: `bc-nursing/src/components/RawHtmlPage.tsx`

## What it is
`RawHtmlPage` is a **React Client Component** (marked with `"use client"`) that acts as an **adapter / hydration bridge** between static HTML exported from the Stitch design tool and the Next.js React runtime.

In professional terms: it is an **"HTML-injection adapter component"** or **"legacy-markup hydration wrapper"**. It lets us render pre-built HTML markup inside React without rewriting every tag as JSX, while still executing the original JavaScript so the page stays interactive.

## Why we need it
The UI was designed in Stitch and exported as full HTML documents (`code.html`). Rewriting ~5,000 lines of markup into JSX by hand is slow and error-prone. `RawHtmlPage` lets us:

1. Keep the exact visual design (Tailwind classes, structure) intact.
2. Reuse the original vanilla-JS behaviors (slideshow, dropdowns, counters, faculty flip).
3. Still participate in Next.js routing (each route is a `page.tsx` that calls this component).

## Source code (annotated)

```tsx
"use client";                                    // 1. Marks as Client Component

import { useEffect, useRef } from "react";       // 2. React hooks

export default function RawHtmlPage({            // 3. Component definition
  body,
  scripts,
}: {
  body: string;                                 // HTML markup string
  scripts: string;                              // JavaScript string
}) {
  const ref = useRef<HTMLDivElement>(null);      // 4. DOM reference (unused for logic, kept for future)

  useEffect(() => {                             // 5. Runs after render
    if (!ref.current) return;
    const scriptEl = document.createElement("script"); // 6. Create <script> element
    scriptEl.textContent = scripts;              // 7. Put JS code inside it
    document.body.appendChild(scriptEl);          // 8. Inject into DOM -> browser executes it
    return () => {
      scriptEl.remove();                        // 9. Cleanup on unmount
    };
  }, [scripts]);                                // 10. Re-run only if scripts change

  return (                                      // 11. Render markup
    <div ref={ref} dangerouslySetInnerHTML={{ __html: body }} />
  );
}
```

## Line-by-line explanation

### 1. `"use client"`
Next.js App Router components are **Server Components by default** (rendered on the server, sent as HTML, no client JS). Because this component uses browser-only APIs (`document`, `useEffect`), it must be a Client Component. The directive tells Next.js to ship its JavaScript to the browser and hydrate it there.

### 2. Imports
- `useEffect`: runs side effects after the component renders in the browser. Used here to inject scripts.
- `useRef`: creates a mutable reference to a DOM node. Here it holds the wrapping `<div>`.

### 3–4. Props & ref
- `body: string` — the HTML markup to render.
- `scripts: string` — the JavaScript to execute.
- `ref` points to the container div; currently used only as a guard, but kept for future enhancements (e.g., scoping queries).

### 5. `useEffect`
React's effect hook. It runs **after** the DOM has been painted, so `dangerouslySetInnerHTML` has already inserted the markup. This guarantees the elements the scripts expect exist before execution.

### 6–8. Script injection
Instead of `<script>` tags in JSX (which React won't execute when injected via `innerHTML`), we manually create a `<script>` element, set its `textContent` to the extracted JS, and append it to `document.body`. The browser then parses and runs it, restoring the original interactivity.

### 9. Cleanup
When the component unmounts (route change), the injected script element is removed to avoid duplicate execution or memory leaks.

### 10. Dependency array `[scripts]`
The effect re-runs only if the `scripts` string changes. Since each page passes a stable string, it runs once per mount.

### 11. `dangerouslySetInnerHTML`
React's escape hatch for raw HTML. It sets the `innerHTML` of the `<div>` to the `body` string. "Dangerous" because it bypasses React's XSS protections — only safe here because the HTML is our own trusted Stitch export.

## Data flow

```
stitch/code.html
   │
   ▼
loadStitchPage(folder)  [src/lib/stitch.ts]
   ├── rewrites image paths
   ├── rewrites legacy links
   ├── extracts <body> inner HTML  -> body
   └── extracts inline <script>s   -> scripts
   │
   ▼
page.tsx (Server Component)
   │
   ▼
<RawHtmlPage body={body} scripts={scripts} />
   │
   ├── renders <div dangerouslySetInnerHTML={body} />
   └── useEffect injects <script>scripts</script>
```

## Professional vocabulary
- **Client Component**: React component that runs in the browser (Next.js).
- **Server Component**: Default Next.js component rendered on the server.
- **Hydration**: Attaching client-side interactivity to server-rendered HTML.
- **Adapter pattern**: Wrapping one interface (raw HTML) into another (React component).
- **Escape hatch**: A deliberate bypass of framework safety (`dangerouslySetInnerHTML`).
- **Side effect**: Code that interacts with the outside world (DOM, network) — handled in `useEffect`.
- **Cleanup function**: Returned from `useEffect` to undo side effects on unmount.
- **Ref**: A mutable container that persists across renders without triggering re-renders.

## Risks & best practices
- **XSS**: `dangerouslySetInnerHTML` is safe only with trusted content. Never feed user input.
- **Script re-execution**: If `scripts` change identity each render, effects re-run. Keep them stable (as done).
- **Global scope**: Injected scripts run in the global scope and may pollute `window`. Acceptable for legacy Stitch JS; refactor to React when moving to API-backed data.
- **Future migration**: Replace this adapter with native React components once the Laravel backend supplies data, eliminating the HTML-injection layer.

## Related files
- `src/lib/stitch.ts` — produces the `body`/`scripts` inputs.
- `src/app/*/page.tsx` — consumers of this component.
- `tailwind.config.ts` & `globals.css` — provide the classes and animations the injected HTML relies on.
