export default function ReportsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-10">
        <h1 className="text-2xl font-semibold text-zinc-100">Reports</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Sample markdown-style report using Tailwind Typography.
        </p>
      </header>
      <article className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8">
        <div
          className="prose prose-invert prose-zinc max-w-none prose-headings:scroll-mt-24 prose-headings:font-semibold prose-h1:text-3xl prose-h1:tracking-tight prose-h2:mt-10 prose-h2:text-xl prose-h3:mt-8 prose-h3:text-lg prose-p:leading-relaxed prose-strong:text-zinc-100 prose-a:text-sky-400 prose-a:no-underline hover:prose-a:underline prose-li:marker:text-zinc-500"
        >
          <h1>Competitive Intelligence Summary</h1>

          <h2>Executive overview</h2>
          <p>
            This <strong>weekly digest</strong> highlights movement among tracked
            competitors and surfaces risks and opportunities for the next sprint.
          </p>

          <h3>Key takeaways</h3>
          <ul>
            <li>
              <strong>Market positioning</strong>: Two rivals increased paid spend
              in our primary category.
            </li>
            <li>
              <strong>Product</strong>: One competitor shipped a <em>beta</em>{" "}
              feature we had on the roadmap for Q3.
            </li>
            <li>
              <strong>Risk</strong>: A new entrant is undercutting list price by{" "}
              <strong>12%</strong> on comparable SKUs.
            </li>
          </ul>

          <h2>Detailed findings</h2>

          <h3>1. Pricing &amp; promotions</h3>
          <p>
            We observed <strong>limited-time bundles</strong> and flash sales on
            three sites. The most aggressive discounting came from{" "}
            <em>NorthPeak Analytics</em>, focused on annual contracts.
          </p>

          <h3>2. Content &amp; messaging</h3>
          <p>Bullet themes from competitor blogs this week:</p>
          <ul>
            <li>AI and automation (mentioned in <strong>7</strong> of 10 posts)</li>
            <li>Customer case studies with quantified ROI</li>
            <li>Security certifications and compliance updates</li>
          </ul>

          <h3>3. Recommended next steps</h3>
          <ol>
            <li>
              Review our <strong>pricing page</strong> copy against NorthPeak’s new
              annual offer.
            </li>
            <li>Schedule a sync with product on the beta feature overlap.</li>
            <li>
              Add the new entrant to the watchlist with weekly URL checks.
            </li>
          </ol>

          <hr />

          <p>
            <em>
              Report generated for demonstration purposes. Data is illustrative, not
              live.
            </em>
          </p>
        </div>
      </article>
    </div>
  );
}
