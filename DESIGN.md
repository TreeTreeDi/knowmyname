# DESIGN.md — knowmyname (Shane's Blog)

Project-scoped visual taste for `seaside-blog-grokbot`. Keep work-project taste (e.g. `dt-insight-studio`) in its own repo.

## Illustrations & Color

- **Use the Sea-Salt Editorial style for all blog post illustrations.**
  Warm cotton-paper base (`#F7F5F0`), neutral warm charcoal/stone ink, and a single accent color—deep sea-salt teal (`#2B6B68`, with pale mist tint `#E3EFEA`).
  Why: keeps a cohesive editorial magazine identity across posts that harmonizes with the seaside theme.
  <!-- 2026-12-15: "海盐杂志编辑插画 好了" / "/learn-taste 文章发布后面都用这种图来" -->

- **Inline post illustrations must explain the article's core structure, never serve as pure decoration.**
  A reader scanning only the images should grasp the post's main argument. Only the top hero cover may be purely atmospheric.
  Why: illustrations exist to guide content comprehension, not fill space.
  <!-- 2026-12-15: "配图不是只是配图 / 而是记得我只看配图也引导内容 / 帮我理解内容" -->

- **Default to Nano Banana (`image-generator`) for post illustrations; minimalist `.svg` diagrams are allowed only if they strictly follow the 7 restraint rules below.**
  Never ship hand-written `.svg` diagrams that look like rigid, nested-card PPT templates.
  Why: Nano Banana preserves the editorial paper texture effortlessly; `.svg` is acceptable only when restrained and clean.
  <!-- 2026-12-15: "图片只使用 banana 不要自己写" -> clarified "svg 也可以" -->

- **Enforce 7 restraint rules on every conceptual diagram:**
  1. **One idea per diagram (一图一意)** — never pack concept explanation + problem analysis + solution + conclusion into one image.
  2. **Shape over text (图形优先)** — express logic through spatial position, shapes, and arrows, not bullet lists.
  3. **Cut ~70% of text (减少文字)** — keep only minimal short Chinese labels; leave full explanations to the article prose.
  4. **Whitespace over borders (减少边框 + 适当留白)** — leave ≥45% whitespace; never nest cards inside cards or tags inside boxes.
  5. **Asymmetric rhythm (弱化对称)** — allow light-left / dominant-right or organic asymmetry instead of equal-width side-by-side cards.
  6. **Controlled palette (控制色彩)** — neutral base + 1 accent color (`#2B6B68`) only; no competing secondary hues.
  7. **No title repetition (不重复标题)** — never repeat the same heading across outer title, inner title, and bottom caption.
  Why: prevents high-density PPT-slop and visual hierarchy clutter.
  <!-- 2026-12-15: "图片有点 slop ... 建议采用的设计原则：一图一意 / 图形优先 / 减少边框 / 弱化对称 / 控制色彩 / 适当留白 / 减少文字（删减约 70%）" -->
