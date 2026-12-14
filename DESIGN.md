# Evan Yang Professional Portfolio

## Composition

The opening viewport contains just a left-aligned name, one-line role, city and email. The group sits at 45% of viewport height, aligned with the left edge of the work below. The cover occupies one full viewport. The header is hidden at the top. As the visitor scrolls, the cover text fades out and the fixed header fades in. Both opacities follow the scroll position in either direction. Reduced-motion mode keeps the nameplate opaque and switches navigation visibility without animation. The header has no bottom border. The existing line above the work section marks the beginning of the collection. Work, About and Contact share the same section title typography. Each heading stays below the fixed header while its section scrolls, then leaves with its section. With JavaScript disabled, navigation follows the cover in normal reading order. Below all cases, About uses the original layout of a section heading beside a readable column of experience and education. A narrow sticky audience index sits to the left of the cases. Each case has a permanent anchor, a brief introduction and a code-rendered cover. Both its title and cover open a native dialog with a localized product reconstruction, a connected workflow diagram and a short account of the product. Each product has its own cover and dialog. The two parallel chord-analysis paths join at playback. The page uses the existing self-hosted sans serif and the original mark.

## Vertical spacing

Take spacing between major sections from the original portfolio. At desktop width the gap between audience groups and before About is 140px. The contact block follows with 160–230px of separation. On narrow screens these gaps are 100px and 150px respectively. Keep the title, copy and link within each project close together. The original whitespace is a section-level decision and does not enlarge the project rows.

## Responsive and print

In the single-column layout, only the section title stays pinned. The audience links scroll with the work, and theme and project anchors clear the pinned title. On phones, each case forms a single column. Print uses compact spacing and omits navigation. Four language versions share this layout and support native hash navigation and visible keyboard focus.

See `src/components/portfolio/portfolio.module.css` and `Portfolio.tsx` for the implemented values.

## Product interfaces and engineering figures

The portfolio provides the surrounding typography, whitespace and modal navigation. Each product reconstruction follows its own source interface, including its controls, imagery and information order. The film posters, reference covers, template thumbnails and slide pages are local product material used within an HTML interface. Demo interactions stay inside the case.

Engineering figures render inline as interactive layered architecture SVGs (`EngineeringPlate.tsx`) driven by `atlas.ts` and `implementation.ts`. Each diagram groups nodes into subsystem containers, color-codes node roles (`input`, `process`, `model`, `store`, `gate`, `out`), routes orthogonal edges with labels, and exposes an Input / Output contract and tech stack badge for every node across all ten projects. Selecting a node highlights its connections and updates the implementation note; zoom controls and a mobile selector remain available on narrow screens.
