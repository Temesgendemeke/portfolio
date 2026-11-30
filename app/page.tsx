import {
  BriefcaseBusinessIcon,
  DownloadIcon,
  EyeIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { CopyEmail } from "@/components/copy-email";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/content";

const nav = [
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  const { contact } = site;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        url: site.url,
        jobTitle: site.role,
        description:
          "Ethiopia-based software engineer building web and mobile applications, backend services, and automation tools.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Wolkite",
          addressCountry: "ET",
        },
        sameAs: site.follow.map((profile) => profile.href),
        knowsAbout: Object.values(site.skills).flat(),
        worksFor: {
          "@type": "Organization",
          name: site.experience[0].company,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: `${site.name} - Software Engineer`,
        inLanguage: "en",
        author: { "@id": `${site.url}/#person` },
      },
      {
        "@type": "ItemList",
        name: `${site.name}'s software projects`,
        itemListElement: site.projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.title,
            description: project.blurb,
            url: project.href,
            keywords: project.tags,
            author: { "@id": `${site.url}/#person` },
          },
        })),
      },
    ],
  };
  const contactItems = [
    { icon: MapPinIcon, text: contact.location },
    {
      icon: GlobeIcon,
      text: contact.website,
      href: `https://${contact.website}`,
    },
    {
      icon: PhoneIcon,
      text: contact.phone,
      href: `tel:${contact.phone.replace(/\s/g, "")}`,
    },
    { icon: MailIcon, text: contact.email, href: `mailto:${contact.email}` },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div
        aria-hidden="true"
        className="scroll-progress fixed inset-x-0 top-0 z-[60] h-0.5 bg-foreground"
      />

      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-5">
          <a
            href="#top"
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <BriefcaseBusinessIcon className="size-5" />
            <span className="uppercase">{site.name}</span>
          </a>
          <nav
            className="flex items-center gap-1 sm:gap-3"
            aria-label="Primary"
          >
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="hidden rounded-md px-2 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline"
              >
                {n.label}
              </a>
            ))}
            {/* <CommandLauncher /> */}
          </nav>
        </div>
      </header>

      <main
        id="top"
        className="mx-auto flex max-w-3xl flex-col gap-10 px-5 py-12 sm:gap-12 sm:py-14"
      >
        <section className="grid items-start gap-8 sm:grid-cols-[1fr_200px]">
          <Reveal className="order-2 sm:order-1">
            <h1 className="mb-2 text-4xl font-bold leading-tight tracking-tight uppercase sm:text-5xl">
              {site.name}
            </h1>
            <h2 className="mb-5 text-lg font-semibold tracking-tight text-muted-foreground">
              {site.role}
            </h2>
            {site.bio.map((p) => (
              <p
                key={p}
                className="mb-3 max-w-[62ch] text-base leading-7 text-muted-foreground"
              >
                {p}
              </p>
            ))}
            <Button asChild className="mt-2">
              <a href="/temesgen-cv.pdf" download>
                <DownloadIcon />
                View resume
              </a>
            </Button>
          </Reveal>
          <Reveal delay={0.1} className="order-1 sm:order-2">
            {site.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={site.photo}
                alt={site.name}
                width={200}
                height={240}
                fetchPriority="high"
                className="h-60 w-36 rounded-xl object-cover sm:w-[200px] grayscale-100 hover:grayscale-0"
              />
            ) : (
              <div
                role="img"
                aria-label={site.name}
                className="grid h-48 w-full place-items-center rounded-xl bg-gradient-to-br from-sky-500/30 via-violet-500/20 to-muted text-6xl font-bold sm:h-60 sm:w-[200px]"
              >
                {site.initials}
              </div>
            )}
          </Reveal>
        </section>

        {/* <section id="experience">
          <Reveal>
            <h2 className="mb-5 text-2xl font-semibold tracking-tight">
              Experience
            </h2>
            <div className="space-y-8">
              {site.experience.map((job) => (
                <article key={job.company} className="border-l-2 pl-5">
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="text-base font-semibold">{job.company}</h3>
                    <span className="text-sm text-muted-foreground">
                      {job.period}
                    </span>
                  </div>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {job.role} · {job.location}
                  </p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
                    {job.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>
        </section> */}

        {/* <section aria-label="Education">
          <Reveal>
            <h2 className="mb-5 text-2xl font-semibold tracking-tight">
              Education
            </h2>
            <div className="space-y-5">
              {site.education.map((item) => (
                <article
                  key={item.institution}
                  className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <h3 className="text-base font-semibold">
                      {item.institution}
                    </h3>
                    <p className="text-sm leading-6 text-muted-foreground">
                      {item.program}
                    </p>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {item.period}
                  </span>
                </article>
              ))}
            </div>
          </Reveal>
        </section> */}

        <section id="projects">
          <Reveal>
            <h2 className="mb-5 text-2xl font-semibold tracking-tight">
              Projects
            </h2>
            <Projects />
          </Reveal>
        </section>

        <section id="skills">
          <Reveal>
            <h2 className="mb-5 text-2xl font-semibold tracking-tight">
              Skills
            </h2>
            <Skills />
          </Reveal>
        </section>

        <section id="contact">
          <Reveal>
            <h2 className="mb-5 text-2xl font-semibold tracking-tight">
              Contact
            </h2>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {contactItems.map(({ icon: Icon, text, href }) => (
                <li
                  key={text}
                  className="flex items-center gap-3 rounded-lg border px-4 py-3 text-sm transition-colors hover:bg-accent"
                >
                  <Icon className="size-4 shrink-0 text-muted-foreground" />
                  {href ? (
                    <a href={href} className="break-all hover:underline">
                      {text}
                    </a>
                  ) : (
                    <span className="break-all">{text}</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-muted px-4 py-3 text-sm">
              <span className="text-muted-foreground">
                Have a project in mind? Say hello.
              </span>
              <CopyEmail email={contact.email} />
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 px-5 py-6 text-sm text-muted-foreground sm:flex-row">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <span className="flex gap-3">
              {site.follow.map((f) => (
                <a
                  key={f.label}
                  href={f.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground hover:underline"
                >
                  {f.label}
                </a>
              ))}
            </span>
          </div>
          <ThemeToggle />
        </div>
      </footer>
    </>
  );
}
