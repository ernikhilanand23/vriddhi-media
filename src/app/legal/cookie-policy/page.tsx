import { buildMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description: "Details on minimal browser storage used by the Vriddhi Media frontend website.",
  path: "/legal/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container max-w-4xl">
        <Breadcrumbs items={[{ label: "Legal" }, { label: "Cookie Policy" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Legal"
          title="Cookie & Browser Storage Policy"
          description="Transparent summary of what this website stores in your browser."
        />
        <div className="mt-10 space-y-6 rounded-3xl border border-border bg-surface p-6 text-sm leading-relaxed text-muted-foreground sm:p-8 sm:text-base">
          <p>
            This website does not set advertising cookies, cross-site tracking pixels or analytics
            identifiers.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-foreground">
                  <th className="py-3 pr-4 font-bold">Key</th>
                  <th className="py-3 pr-4 font-bold">Storage</th>
                  <th className="py-3 font-bold">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="py-3 pr-4 font-mono text-xs text-foreground">
                    vriddhi-media-theme
                  </td>
                  <td className="py-3 pr-4">localStorage</td>
                  <td className="py-3">Remembers your chosen Dark or Light visual theme.</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-mono text-xs text-foreground">
                    vriddhi-cookie-notice-ack
                  </td>
                  <td className="py-3 pr-4">localStorage</td>
                  <td className="py-3">Remembers dismissal of the storage notice banner.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            You may clear these entries at any time through your browser settings. No personal
            contact details entered into the enquiry form are ever written to cookies or local
            storage.
          </p>
        </div>
      </div>
    </section>
  );
}
