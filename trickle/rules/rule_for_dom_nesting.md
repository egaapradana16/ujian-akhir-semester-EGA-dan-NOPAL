When using Lucide icons (which are rendered as `div` elements):
- Never place an icon `div` inside a `<p>` tag, as browsers do not allow block-level elements inside paragraphs.
- Use a `div` or `span` (if appropriate) as the parent container instead of `<p>` when an icon is present.