import Link from "next/link";
import { adminApiFetch } from "@/lib/admin-api";

type Lead = {
  id: number;
  name: string;
  email: string;
  project_type: string | null;
  subject: string | null;
  status: string;
  created_at: string;
};

type AdminList<T> = { data: T[]; meta?: { total?: number } };
type Service = { id: number; title: string; is_published: boolean };
type Project = { id: number; title: string; is_published: boolean };
type BlogPost = { id: number; title: string; is_published: boolean };
type Subscriber = { id: number; email: string };

function formatRelativeDate(iso: string) {
  const date = new Date(iso);
  const days = Math.floor((Date.now() - date.getTime()) / 86_400_000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function MetricCard({
  label,
  value,
  detail,
  accent,
  href,
  icon,
}: {
  label: string;
  value: number;
  detail: string;
  accent: string;
  href: string;
  icon: React.ReactNode;
}) {
  return (
    <Link href={href} className="group rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-gold/50">
      <div className="flex items-start justify-between">
        <span className="font-body text-[14px] text-body">{label}</span>
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>{icon}</span>
      </div>
      <p className="mt-5 font-heading text-[34px] leading-none text-ivory">{value}</p>
      <p className="mt-3 font-body text-[13px] text-body">{detail}</p>
    </Link>
  );
}

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      {children}
    </svg>
  );
}

export default async function AdminDashboardPage() {
  const [leadsResult, servicesResult, projectsResult, postsResult, subscribersResult] = await Promise.all([
    adminApiFetch<AdminList<Lead>>("/api/admin/leads"),
    adminApiFetch<AdminList<Service>>("/api/admin/services"),
    adminApiFetch<AdminList<Project>>("/api/admin/projects"),
    adminApiFetch<AdminList<BlogPost>>("/api/admin/blog-posts"),
    adminApiFetch<AdminList<Subscriber>>("/api/admin/newsletter-subscribers"),
  ]);

  const leads = leadsResult.data;
  const services = servicesResult.data;
  const projects = projectsResult.data;
  const posts = postsResult.data;
  const subscribers = subscribersResult.data;
  const publishedTotal = [...services, ...projects, ...posts].filter((item) => item.is_published).length;
  const totalContent = services.length + projects.length + posts.length;

  return (
    <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-2 font-body text-[13px] font-semibold uppercase tracking-[0.18em] text-gold">Overview</p>
          <h1 className="font-heading text-[36px] text-ivory sm:text-[42px]">Good to see you.</h1>
          <p className="mt-2 font-body text-[15px] text-body">Here&apos;s what&apos;s happening across your site.</p>
        </div>
        <Link href="/admin/leads" className="inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-3 font-body text-[14px] font-semibold text-white transition-opacity hover:opacity-90">
          View enquiries <span aria-hidden="true">→</span>
        </Link>
      </header>

      <section aria-label="Site metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Enquiries" value={leadsResult.meta?.total ?? leads.length} detail="All time" href="/admin/leads" accent="bg-amber-400/10 text-amber-300" icon={<Icon><path d="M4 5h16v11H8l-4 4V5Z"/><path d="M8 9h8M8 12h5"/></Icon>} />
        <MetricCard label="Services" value={services.length} detail={`${services.filter((item) => item.is_published).length} published`} href="/admin/services" accent="bg-sky-400/10 text-sky-300" icon={<Icon><path d="M4 7h16M4 12h16M4 17h16"/><circle cx="7" cy="7" r="1"/><circle cx="7" cy="12" r="1"/><circle cx="7" cy="17" r="1"/></Icon>} />
        <MetricCard label="Projects" value={projects.length} detail={`${projects.filter((item) => item.is_published).length} published`} href="/admin/projects" accent="bg-violet-400/10 text-violet-300" icon={<Icon><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M10 10v10"/></Icon>} />
        <MetricCard label="Blog posts" value={posts.length} detail={`${posts.filter((item) => item.is_published).length} published`} href="/admin/blog" accent="bg-emerald-400/10 text-emerald-300" icon={<Icon><path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/></Icon>} />
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.8fr)]">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="flex items-center justify-between border-b border-border px-5 py-5 sm:px-6">
            <div>
              <h2 className="font-heading text-[21px] text-ivory">Recent enquiries</h2>
              <p className="mt-1 font-body text-[13px] text-body">The latest messages from your visitors</p>
            </div>
            <Link href="/admin/leads" className="font-body text-[13px] font-medium text-gold hover:text-ivory">All enquiries →</Link>
          </div>
          {leads.length ? (
            <div className="divide-y divide-border">
              {leads.slice(0, 5).map((lead) => (
                <div key={lead.id} className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-base font-heading text-[15px] text-gold">{lead.name.trim().charAt(0).toUpperCase()}</span>
                    <div className="min-w-0">
                      <p className="truncate font-body text-[14px] font-medium text-ivory">{lead.name}</p>
                      <p className="truncate font-body text-[12px] text-body">{lead.project_type ?? lead.subject ?? lead.email}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className={`rounded-full px-2.5 py-1 font-body text-[11px] capitalize ${lead.status === "new" ? "bg-gold/10 text-gold" : "bg-base text-body"}`}>{lead.status}</span>
                    <span className="font-body text-[11px] text-body">{formatRelativeDate(lead.created_at)}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-6 py-12 text-center">
              <p className="font-body text-[15px] text-ivory">No enquiries yet</p>
              <p className="mt-1 font-body text-[13px] text-body">New visitor messages will appear here.</p>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-heading text-[21px] text-ivory">Content library</h2>
                <p className="mt-1 font-body text-[13px] text-body">Published content at a glance</p>
              </div>
              <span className="font-heading text-[25px] text-gold">{publishedTotal}<span className="font-body text-[14px] text-body">/{totalContent}</span></span>
            </div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-base">
              <div className="h-full rounded-full bg-gradient-to-r from-gold to-amber-200" style={{ width: `${totalContent ? (publishedTotal / totalContent) * 100 : 0}%` }} />
            </div>
            <p className="mt-3 font-body text-[12px] text-body">{totalContent ? Math.round((publishedTotal / totalContent) * 100) : 0}% of your services, projects, and posts are live</p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-heading text-[21px] text-ivory">Newsletter</h2>
                <p className="mt-1 font-body text-[13px] text-body">People following your updates</p>
              </div>
              <span className="font-heading text-[30px] text-ivory">{subscribers.length}</span>
            </div>
            <Link href="/admin/newsletter" className="mt-5 inline-flex font-body text-[13px] font-medium text-gold hover:text-ivory">View subscribers <span className="ml-2" aria-hidden="true">→</span></Link>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <h2 className="font-heading text-[21px] text-ivory">Quick actions</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link href="/admin/projects/new" className="rounded-xl border border-border px-4 py-3 font-body text-[13px] text-body transition-colors hover:border-gold hover:text-gold">＋ New project</Link>
              <Link href="/admin/blog/new" className="rounded-xl border border-border px-4 py-3 font-body text-[13px] text-body transition-colors hover:border-gold hover:text-gold">＋ New post</Link>
              <Link href="/admin/services/new" className="rounded-xl border border-border px-4 py-3 font-body text-[13px] text-body transition-colors hover:border-gold hover:text-gold">＋ New service</Link>
              <Link href="/admin/faqs/new" className="rounded-xl border border-border px-4 py-3 font-body text-[13px] text-body transition-colors hover:border-gold hover:text-gold">＋ New FAQ</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
