import Link from "next/link";
import type { ToolGuide as ToolGuideData } from "@/lib/tool-guides";

/**
 * Crawlable how-to, privacy note and FAQ under a tool's workspace.
 * Server-rendered with the page, so search engines see real content.
 */
export default function ToolGuide({ guide }: { guide: ToolGuideData }) {
  return (
    <section
      aria-labelledby={`${guide.slug}-guide-heading`}
      className="bg-white rounded-2xl border border-gray-200 p-6 space-y-6 text-sm text-gray-600 leading-relaxed"
    >
      <div className="space-y-3">
        <h2 id={`${guide.slug}-guide-heading`} className="text-lg font-bold text-gray-900">
          {guide.heading}
        </h2>
        {guide.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <div className="space-y-2">
        <h3 className="text-base font-bold text-gray-900">{guide.stepsHeading}</h3>
        <ol className="list-decimal list-inside space-y-1.5">
          {guide.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </div>

      <div className="space-y-2">
        <h3 className="text-base font-bold text-gray-900">Frequently asked questions</h3>
        <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl">
          {guide.faqs.map((f, i) => (
            <details key={i} className="group px-4 py-3" open={i === 0}>
              <summary className="cursor-pointer font-semibold text-gray-800 list-none flex justify-between gap-4">
                <span>{f.q}</span>
                <span className="text-gray-400 group-open:rotate-45 transition-transform" aria-hidden>+</span>
              </summary>
              <p className="mt-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-base font-bold text-gray-900">Related tools</h3>
        <div className="flex flex-wrap gap-2">
          {guide.related.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="px-3 py-1.5 bg-red-50 border border-red-100 rounded-full text-sm text-red-700 hover:bg-red-100 transition-colors"
            >
              {r.name}
            </Link>
          ))}
        </div>
        {guide.guide && (
          <p>
            Want more detail? Read our guide:{" "}
            <Link href={guide.guide.href} className="text-red-600 hover:underline font-medium">
              {guide.guide.title}
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}
