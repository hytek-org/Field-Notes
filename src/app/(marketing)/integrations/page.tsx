import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Database,
  Fingerprint,
  Globe2,
  Image as ImageIcon,
  Layers3,
  LockKeyhole,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { MarketingPageHeader } from "@/components/marketing/page-header";
import { getMarketingMetadata } from "@/lib/marketing-seo";

export const metadata = getMarketingMetadata({
  path: "/integrations",
  title: "Integrations",
  description:
    "Understand the bring-your-own-backend architecture in Field Notes across authentication, database storage, media hosting, and deployment.",
});

const integrationGroups = [
  {
    index: "01",
    eyebrow: "Identity & access",
    title: "Authentication",
    summary:
      "Keep identity management in your hands. The starter provides a local demo session boundary, while production authentication connects through your own provider.",
    detail:
      "The application checks identity on the server before granting access to Editorial Studio.",
    icon: Fingerprint,
    visual: "auth",
    items: [
      {
        name: "Local Demo Session",
        status: "Included",
        detail:
          "In-repo helper in src/lib/demo-session.ts for exploring Studio routes locally.",
      },
      {
        name: "Supabase Auth",
        status: "Integration example",
        detail:
          "Replace session verification in src/lib/session.ts with Supabase SSR auth.",
      },
      {
        name: "Auth.js",
        status: "Integration example",
        detail:
          "Map your Auth.js session object to the existing authorization helpers.",
      },
      {
        name: "Clerk or custom providers",
        status: "Integration example",
        detail:
          "Connect any provider that returns an authenticated user identity on the server.",
      },
    ],
  },
  {
    index: "02",
    eyebrow: "Content persistence",
    title: "Database",
    summary:
      "Article reads and writes flow through a repository contract. Your persistence layer can change without rebuilding the reader or Editorial Studio.",
    detail:
      "The included JSON adapter is for local demonstration. Production publishing needs durable external storage.",
    icon: Database,
    visual: "database",
    items: [
      {
        name: "JSON Demo Adapter",
        status: "Included",
        detail:
          "Reads and writes src/data/posts.json via src/lib/posts-json-repository.ts.",
      },
      {
        name: "Repository Contract",
        status: "Included",
        detail:
          "Typed interface defined in src/lib/posts-repository-contract.ts.",
      },
      {
        name: "Supabase / PostgreSQL",
        status: "Integration example",
        detail:
          "Implement the repository contract against Postgres tables for production durability.",
      },
      {
        name: "Custom Database",
        status: "Integration example",
        detail:
          "Use Drizzle, Prisma, MongoDB, or an external API behind the same interface.",
      },
    ],
  },
  {
    index: "03",
    eyebrow: "Images & assets",
    title: "Media storage",
    summary:
      "Article covers and inline images use URLs. Choose an external media service when you need uploads, asset management, and durable storage.",
    detail:
      "The starter provides the URL integration points; upload infrastructure is something you connect.",
    icon: ImageIcon,
    visual: "media",
    items: [
      {
        name: "External Image URLs",
        status: "Included",
        detail:
          "Cover images and inline embeds accept remote URLs configured in next.config.ts.",
      },
      {
        name: "External Media Providers",
        status: "Integration example",
        detail:
          "Add upload handlers for S3-compatible storage, Cloudflare R2, or Supabase Storage.",
      },
    ],
  },
  {
    index: "04",
    eyebrow: "Infrastructure",
    title: "Deployment",
    summary:
      "Field Notes is a standard Next.js App Router application. Deploy it on your preferred platform and configure persistent services for production.",
    detail:
      "The deployment target is flexible; production storage and environment configuration remain your responsibility.",
    icon: Globe2,
    visual: "deployment",
    items: [
      {
        name: "Vercel",
        status: "Deployment target",
        detail:
          "Standard Next.js deployment; requires persistent external storage for Studio writes.",
      },
      {
        name: "Self-hosted Next.js",
        status: "Deployment target",
        detail:
          "Run next build and next start on your own server or container platform.",
      },
    ],
  },
] as const;

type IntegrationGroup = (typeof integrationGroups)[number];

function DiagramRow({
  icon: Icon,
  title,
  meta,
  accent = false,
}: {
  icon: typeof LockKeyhole;
  title: string;
  meta: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 px-5 py-4 ${
        accent ? "bg-primary/[0.07]" : "bg-card/85"
      }`}
    >
      <div className="flex min-w-0 items-center gap-3.5">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
            accent
              ? "bg-primary/15 text-primary"
              : "bg-muted text-foreground/80"
          }`}
        >
          <Icon className="h-4 w-4" strokeWidth={1.7} />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">
            {title}
          </p>
          <p className="truncate text-xs text-muted-foreground">{meta}</p>
        </div>
      </div>
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
          accent ? "bg-primary" : "bg-border"
        }`}
      />
    </div>
  );
}

function ArchitectureVisual({ type }: { type: IntegrationGroup["visual"] }) {
  if (type === "auth") {
    return (
      <div className="space-y-4 sm:space-y-6 lg:space-y-12">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Identity flow
          </p>
          <span className="font-mono text-[10px] text-muted-foreground">
            Illustrative preview
          </span>
        </div>

        <div className="divide-y divide-border/70 overflow-hidden rounded-2xl border border-border/70 shadow-sm">
          <DiagramRow
            icon={LockKeyhole}
            title="Sign in"
            meta="Your identity provider"
          />
          <DiagramRow
            icon={ShieldCheck}
            title="Server session check"
            meta="Authorization boundary"
            accent
          />
          <DiagramRow
            icon={Layers3}
            title="Editorial Studio"
            meta="Protected workspace"
          />
        </div>

        <p className="text-xs leading-6 text-muted-foreground">
          Provider → server verification → protected Studio routes.
        </p>
      </div>
    );
  }

  if (type === "database") {
    return (
     <div className="space-y-4 sm:space-y-6 lg:space-y-12">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Repository architecture
          </p>
          <span className="font-mono text-[10px] text-muted-foreground">
            Illustrative preview
          </span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border/70 shadow-sm">
          <div className="divide-y divide-border/70">
            <DiagramRow
              icon={Layers3}
              title="Field Notes"
              meta="Reader + Editorial Studio"
            />
            <DiagramRow
              icon={Workflow}
              title="Repository contract"
              meta="Shared data interface"
              accent
            />
          </div>
          <div className="grid grid-cols-2 divide-x divide-border/70 border-t border-border/70 bg-card/65">
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <Database className="h-3.5 w-3.5 text-primary" />
                <span>JSON adapter</span>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Local demo persistence
              </p>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <Server className="h-3.5 w-3.5 text-primary" />
                <span>Your database</span>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Production storage
              </p>
            </div>
          </div>
        </div>

        <p className="text-xs leading-6 text-muted-foreground">
          Swap the persistence implementation without changing the app contract.
        </p>
      </div>
    );
  }

  if (type === "media") {
    return (
      <div className="space-y-4 sm:space-y-6 lg:space-y-12">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Media delivery
          </p>
          <span className="font-mono text-[10px] text-muted-foreground">
            Illustrative preview
          </span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border/70 shadow-sm">
          <div className="grid grid-cols-2 divide-x divide-border/70 bg-card/85">
            <div className="p-5">
              <div className="flex aspect-16/10 items-center justify-center rounded-xl bg-muted/70">
                <ImageIcon
                  className="h-6 w-6 text-muted-foreground/75"
                  strokeWidth={1.5}
                />
              </div>
              <p className="mt-3.5 text-sm font-medium text-foreground">
                Cover image
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Article URL
              </p>
            </div>
            <div className="p-5">
              <div className="flex aspect-16/10 items-center justify-center rounded-xl bg-muted/70">
                <ImageIcon
                  className="h-6 w-6 text-muted-foreground/75"
                  strokeWidth={1.5}
                />
              </div>
              <p className="mt-3.5 text-sm font-medium text-foreground">
                Inline image
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Editor embed
              </p>
            </div>
          </div>
          <div className="border-t border-border/70">
            <DiagramRow
              icon={Server}
              title="External media storage"
              meta="Your upload and delivery provider"
              accent
            />
          </div>
        </div>

        <p className="text-xs leading-6 text-muted-foreground">
          Connect upload handlers and object storage when your workflow needs
          them.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-12">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Deployment path
        </p>
        <span className="font-mono text-[10px] text-muted-foreground">
          Illustrative preview
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border/70 shadow-sm">
        <DiagramRow
          icon={Layers3}
          title="Next.js application"
          meta="Build your publication"
          accent
        />
        <div className="grid grid-cols-2 divide-x divide-border/70 border-t border-border/70 bg-card/65">
          <div className="p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Globe2 className="h-4 w-4 text-primary" />
              <span>Vercel</span>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Managed App Router target
            </p>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Server className="h-4 w-4 text-primary" />
              <span>Self-hosted</span>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Your own infrastructure
            </p>
          </div>
        </div>
      </div>

      <p className="text-xs leading-6 text-muted-foreground">
        Choose a hosting environment and configure persistent production
        services.
      </p>
    </div>
  );
}

function StatusLabel({ status }: { status: string }) {
  const included = status === "Included";

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] ${
        included ? "text-primary" : "text-muted-foreground"
      }`}
    >
      {included && <Check className="h-3 w-3" />}
      {status}
    </span>
  );
}

export default function IntegrationsPage() {
  return (
    <>
      <MarketingPageHeader
        eyebrow="Integrations"
        title="Your stack. Your choices."
        description="Field Notes gives you a working application foundation and clear boundaries for connecting the services you already use."
      />

      <main className="mx-auto w-full max-w-7xl px-5 pb-28 pt-16 sm:px-8 sm:pt-24 lg:px-10 lg:pt-28">
        <div className="mb-20 max-w-2xl sm:mb-28">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            The architecture
          </p>
          <h2 className="mt-5 font-display text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">
            A flexible foundation.
            <span className="block text-muted-foreground">
              No locked-in stack.
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
            The reader and editorial experience stay in your application.
            Authentication, persistence, media, and hosting can be adapted to
            your needs.
          </p>
        </div>

        <div className="space-y-28 sm:space-y-36 lg:space-y-44">
          {integrationGroups.map((group, index) => {
            const Icon = group.icon;
            const reversed = index % 2 === 1;

            return (
              <section
                key={group.title}
                aria-labelledby={`integration-${group.index}`}
                className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20"
              >
                <div className={reversed ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-4 ">
                    <span className="font-mono text-sm text-primary">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </span>
                    <span className="h-px w-10 bg-border" />
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      {group.eyebrow}
                    </span>
                  </div>

                  <h2
                    id={`integration-${group.index}`}
                    className="mt-12 font-display text-3xl font-medium tracking-[-0.04em] sm:text-4xl lg:text-5xl"
                  >
                    {group.title}
                  </h2>

                  <p className="mt-6 max-w-xl text-base leading-8 text-foreground/80">
                    {group.summary}
                  </p>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground">
                    {group.detail}
                  </p>

                  <div className="mt-10">
                    <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      Available options
                    </p>

                    <div className="divide-y divide-border/70 border-y border-border/70">
                      {group.items.map((item) => (
                        <div key={item.name} className="py-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-sm font-medium text-foreground">
                              {item.name}
                            </h3>
                            <StatusLabel status={item.status} />
                          </div>
                          <p className="mt-2 text-sm leading-6 text-muted-foreground">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:sticky lg:top-28 ${
                    reversed ? "lg:order-1" : ""
                  }`}
                >
                  <div
                    className="rounded-[1.75rem] border border-border/70 bg-linear-to-b from-muted/55 via-muted/30 to-background p-6 shadow-xs sm:p-8 lg:p-9"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at top left, color-mix(in oklab, var(--primary) 9%, transparent), transparent 55%)",
                    }}
                  >
                    <ArchitectureVisual type={group.visual} />
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <section
          aria-labelledby="integration-cta-heading"
          className="mt-32 border-t border-border pt-16 sm:mt-40 sm:pt-20"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
                Go deeper
              </p>
              <h2
                id="integration-cta-heading"
                className="mt-5 max-w-2xl font-display text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl"
              >
                Understand the details.
                <span className="block text-muted-foreground">
                  Build it your way.
                </span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
                Explore the implementation guides for authentication, database
                adapters, media storage, and deployment.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <Link
                href="/documentation"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                Documentation
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex h-12 items-center gap-2 rounded-full px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                How it works
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
