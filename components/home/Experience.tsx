import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/data/site-copy";

export const Experience = (): React.ReactElement => (
  <section className="surface-light bg-keepers-warm section-band">
    <div className="section-pad">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <SectionHeading
            tone="light"
            eyebrow="The Keepers Experience"
            title={homeCopy.experience.headline}
          />
        </div>
        <p
          className="max-w-md text-keepers-ink-soft leading-relaxed lg:col-span-5 lg:pb-2"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          Capabilities available to approved members inside the Keepers App —
          described only where the product is already implemented.
        </p>
      </div>

      <ol className="mt-16 border-t border-[var(--keepers-line-warm)]">
        {homeCopy.experience.items.map((item, index) => (
          <li
            key={item.title}
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: `${Math.min(index, 4) * 70}ms` }}
            className="grid gap-3 border-b border-[var(--keepers-line-warm)] py-9 md:grid-cols-[6.5rem_minmax(0,0.9fr)_minmax(0,1.3fr)] md:items-baseline md:gap-12 md:py-11"
          >
            <span className="font-display text-3xl text-keepers-orange md:text-4xl">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-2xl text-keepers-ink md:text-[1.85rem]">
              {item.title}
            </h3>
            <p className="text-keepers-ink-soft leading-relaxed">{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
