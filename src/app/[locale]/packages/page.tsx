import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { staticPageMetadata } from "@/lib/metadata";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Container } from "@/components/ui/Container";
import { CTAButton } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { HeroMedia } from "@/components/HeroMedia";
import { PackageBuilder, type BuilderItem } from "@/components/PackageBuilder";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { siteUrl, whatsappLink } from "@/lib/business";
import { packages } from "@/data/packages";
import { getTourBySlug, surfLessonPhotoName, tourPhotoName, tours } from "@/data/tours";
import { findMedia } from "@/lib/findMedia";

type Locale = "en" | "es";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return staticPageMetadata(locale as "en" | "es", "/packages");
}

export default async function PackagesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale as Locale;

  const t = await getTranslations("packages");
  const tCommon = await getTranslations("common");
  const tWhatsapp = await getTranslations("whatsapp");

  // Group lesson rate — matches the pricing on the Surf Lessons page.
  const surfLessonPriceFrom = 60;

  const firstPhoto = (dir: string, slug: string) =>
    findMedia(dir, slug).find((item) => item.type === "image")?.src ?? null;
  const builderItems: BuilderItem[] = [
    {
      id: "surf-lessons",
      name: t("builder.surfLessons"),
      image: firstPhoto("surf-lessons", surfLessonPhotoName),
      priceFrom: surfLessonPriceFrom,
    },
    ...tours.map((tour) => ({
      id: tour.slug,
      name: tour.name[l],
      image: firstPhoto("tours", tourPhotoName(tour.slug)),
      priceFrom: tour.pricing?.priceFromNumber,
    })),
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: locale === "es" ? "Inicio" : "Home", url: `${siteUrl}/${locale}` },
          { name: t("hero.title"), url: `${siteUrl}${getPathname({ locale: locale as "en" | "es", href: "/packages" })}` },
        ])}
      />

      <section className="relative isolate overflow-hidden py-24 text-white [text-shadow:0_2px_4px_rgb(0_0_0/0.6),0_4px_24px_rgb(0_0_0/0.5)] sm:py-36">
        <HeroMedia
          imageSrc="/images/tours/paddle-board-puerto-viejo.jpg"
          waveClassName="text-[#eef9ef]"
          imageAlt={
            l === "es"
              ? "Vista aérea de paddle boards y kayaks por un río en la selva de Talamanca"
              : "Aerial view of paddle boards and kayaks on a jungle river in Talamanca"
          }
        />
        <Container>
          <p className="text-sm font-semibold uppercase tracking-widest text-white">
            {t("hero.eyebrow")}
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-tight sm:text-5xl">
            {t("hero.title")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-medium text-white">
            {t("hero.subtitle")}
          </p>
        </Container>
      </section>

      <div className="bg-[#eef9ef]">
        <section className="pt-16 sm:pt-20">
          <Container className="grid gap-8 lg:grid-cols-3">
            {packages.map((pkg) => {
              const includedTours = pkg.includesTourSlugs
                .map((slug) => getTourBySlug(slug))
                .filter((tour): tour is NonNullable<typeof tour> => Boolean(tour));

              return (
                <div
                  key={pkg.slug}
                  className="flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm"
                >
                  <PlaceholderImage
                    src={pkg.image}
                    alt={pkg.name[l]}
                    aspect="aspect-[16/10]"
                    className="rounded-none"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                      {pkg.durationLabel[l]} · {pkg.goodFor[l]}
                    </p>
                    <h2 className="mt-2 font-heading text-xl font-bold text-ink-900">
                      {pkg.name[l]}
                    </h2>
                    <p className="mt-2 flex-1 text-sm text-ink-700">
                      {pkg.shortDescription[l]}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm text-ink-700">
                      {pkg.includesSurfLessons && (
                        <li className="flex items-center justify-between gap-2">
                          <span className="flex gap-2">
                            <span aria-hidden="true" className="text-brand-600">✓</span>
                            {l === "es" ? "Clases de surf" : "Surf lessons"}
                          </span>
                          <span className="shrink-0 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">
                            {tCommon("from")} ${surfLessonPriceFrom}
                          </span>
                        </li>
                      )}
                      {includedTours.map((tour) => (
                        <li key={tour.slug} className="flex items-center justify-between gap-2">
                          <span className="flex gap-2">
                            <span aria-hidden="true" className="text-brand-600">✓</span>
                            {tour.name[l]}
                          </span>
                          {tour.pricing && (
                            <span className="shrink-0 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">
                              {tCommon("from")} ${tour.pricing.priceFromNumber}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 border-t border-brand-100 pt-4 text-ink-900">
                      <span className="text-sm text-ink-700">{tCommon("from")} </span>
                      <span className="font-heading text-3xl font-extrabold">
                        ${pkg.priceFromPerPerson}
                      </span>
                      <span className="text-sm text-ink-700"> {tCommon("perPerson")}</span>
                    </p>
                    {pkg.individualPricePerPerson && (
                      <p className="mt-1 text-sm text-ink-700">
                        {l === "es"
                          ? `Desde $${pkg.priceFromPerPerson} por persona reservando en grupo. Reserva individual: $${pkg.individualPricePerPerson} por persona.`
                          : `Starting at $${pkg.priceFromPerPerson} per person when booked as a group. Individual booking: $${pkg.individualPricePerPerson} per person.`}
                      </p>
                    )}

                    <CTAButton
                      href={whatsappLink(
                        `${tWhatsapp("prefilledMessage")} (${pkg.name[l]})`,
                      )}
                      external
                      variant="whatsapp"
                      className="mt-6"
                    >
                      {tCommon("bookNow")}
                    </CTAButton>
                  </div>
                </div>
              );
            })}
          </Container>
        </section>

        <PackageBuilder
          items={builderItems}
          labels={{
            title: t("builder.title"),
            body: t("builder.body"),
            from: tCommon("from"),
            selected: t.raw("builder.selected"),
            clear: t("builder.clear"),
            cta: t("builder.cta"),
            emptyCta: t("builder.emptyCta"),
            message: t("builder.message"),
          }}
        />
      </div>
    </>
  );
}
