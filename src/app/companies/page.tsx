import type { Metadata } from "next";
import Link from "next/link";
import { allCompanies } from "@/lib/companies";
import { supplyChainNodeHref } from "@/lib/routes";

export const metadata: Metadata = { title: "Companies" };

export default function CompaniesPage() {
  const companies = allCompanies();
  const several = companies.filter((c) => c.steps.length > 1).length;

  return (
    <main className="mx-auto max-w-5xl px-5 pt-32 pb-24 sm:px-8">
      <h1 className="text-4xl font-light tracking-tight text-white sm:text-5xl">
        Who everything depends on
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60">
        {companies.length} companies across every supply chain mapped so far, ordered by how many
        steps they appear in. {several} of them appear in more than one. The count covers the major
        players listed on this site. It is not market share.
      </p>

      <ol className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {companies.map((c) => (
          <li
            key={c.slug}
            id={c.slug}
            className="grid scroll-mt-24 gap-x-8 gap-y-3 py-5 target:bg-gold/[0.08] sm:grid-cols-[15rem_1fr]"
          >
            <div>
              <h2 className="text-[15px] text-white">{c.name}</h2>
              <p className="mt-1 text-[11px] tracking-[0.12em] text-white/50 uppercase">
                <span className="font-mono text-gold">{c.ticker ?? "Private"}</span>
                {c.hq && ` · ${c.hq}`}
              </p>
              <p className="mt-1 text-sm text-white/60">
                {c.steps.length} {c.steps.length === 1 ? "step" : "steps"}
              </p>
            </div>
            <ul className="flex flex-wrap content-start gap-2">
              {c.steps.map((s) => (
                <li key={`${s.componentId}/${s.nodeId}`}>
                  <Link
                    href={supplyChainNodeHref(s.productId, s.componentId, s.nodeId)}
                    className="block rounded-lg border border-white/10 px-3 py-1.5 text-sm text-white/85 transition-colors hover:border-gold/50 hover:text-white"
                  >
                    {s.nodeName} <span className="text-white/50">· {s.componentName}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </main>
  );
}
