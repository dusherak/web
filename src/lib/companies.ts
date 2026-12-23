import { products, type Company } from "../data/products";

type Step = { productId: string; componentId: string; componentName: string; nodeId: string; nodeName: string };
export type CompanyEntry = Omit<Company, "role"> & { slug: string; steps: Step[] };

export const companySlug = (name: string) =>
  name
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Every company in every mapped chain with the steps it supplies, most steps first. */
export function allCompanies(): CompanyEntry[] {
  const bySlug = new Map<string, CompanyEntry>();
  for (const p of products)
    for (const c of p.components)
      for (const node of (c.supplyChain ?? []).flatMap((s) => s.nodes))
        for (const { name, ticker, hq } of node.companies) {
          const slug = companySlug(name);
          if (!bySlug.has(slug)) bySlug.set(slug, { slug, name, ticker, hq, steps: [] });
          bySlug.get(slug)!.steps.push({
            productId: p.id,
            componentId: c.id,
            componentName: c.name,
            nodeId: node.id,
            nodeName: node.shortName ?? node.name,
          });
        }
  return [...bySlug.values()].sort(
    (a, b) => b.steps.length - a.steps.length || a.name.localeCompare(b.name),
  );
}
