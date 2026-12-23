# Physical AI Explorer

Take a physical AI product apart and follow each component back to raw materials: which steps it goes through, who the major companies are, and what feeds what. The AI chip is live, with full supply chains for the compute die, HBM memory and heat spreader.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Where things are

| | |
|---|---|
| `src/data/products.ts` | Products and their components |
| `src/data/supply-chains/` | Stages, inputs and companies for each component |
| `src/data/overviews/` | Longer overview content (HBM memory so far) |
| `src/components/product/` | The scroll-driven "take it apart" page |
| `src/components/component/` | Component pages, supply-chain tree and graph |
| `scripts/generate-placeholders.mjs` | Regenerates the chip artwork in `public/placeholders` |

## Add a supply chain

1. Copy a file in `src/data/supply-chains/` and fill in its stages. An input's `inputs` list names the ids that feed it, which draws the graph.
2. Attach it to its component in `src/data/products.ts`.

Built with Next.js, React, Tailwind CSS and Framer Motion.
