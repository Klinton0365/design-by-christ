import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
import AnimatedText from "@/components/AnimatedText";
import ProjectEnquiryCta from "@/components/project/ProjectEnquiryCta";
import { ApiError, getProject } from "@/lib/api";

function formatDate(value: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

async function fetchProject(slug: string) {
  try {
    return await getProject(slug);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      notFound();
    }
    throw err;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await fetchProject(slug);
  return { title: `${project.title} | Design By Chris` };
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await fetchProject(slug);

  const info = [
    { label: "Client", value: project.client ?? "—" },
    { label: "Category", value: project.category },
    { label: "Tags", value: project.tags.length > 0 ? project.tags.join(", ") : "—" },
    { label: "Date", value: formatDate(project.project_date) },
    { label: "Link", value: project.external_link ?? "—" },
  ];

  return (
    <>
      <PageBanner title={project.title} breadcrumb={`Home / Project / ${project.title}`} />

      <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="flex min-w-0 flex-col gap-8 lg:flex-row lg:gap-10">
          <div className="flex w-full min-w-0 max-w-[500px] flex-col gap-4 rounded-[30px] bg-cream px-5 py-8 sm:rounded-[44px] sm:px-8 sm:py-10 lg:gap-6 lg:rounded-[70px] lg:px-10 lg:py-14">
            {info.map((row) => (
              <div key={row.label} className="grid min-w-0 grid-cols-[minmax(4.5rem,0.7fr)_minmax(0,1.3fr)] items-start gap-3 sm:gap-6">
                <span className="font-heading text-[16px] text-body sm:text-[20px] lg:text-[22px]">
                  {row.label}
                </span>
                <span className="min-w-0 break-words text-right font-body text-[15px] text-body sm:text-[18px] lg:text-[20px]">
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <AnimatedText as="h2" className="break-words font-heading text-[clamp(2rem,6vw,3.125rem)] text-ivory">
              {project.title}
            </AnimatedText>
            <AnimatedText as="p" className="break-words font-body text-[16px] leading-relaxed text-body sm:text-[20px] lg:text-[22px]">
              {project.description}
            </AnimatedText>
          </div>
        </div>

        <div className="relative mt-10 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[28px] bg-placeholder sm:mt-14 sm:aspect-[16/10] sm:rounded-[44px] lg:aspect-[16/9] lg:rounded-[70px]">
          {project.cover_image_url && (
            <Image
              src={project.cover_image_url}
              alt={project.title}
              fill
              sizes="100vw"
              className="object-cover"
            />
          )}
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-surface glow-gold-sm sm:h-[110px] sm:w-[110px] lg:h-[132px] lg:w-[132px]">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none">
              <circle cx="10" cy="10" r="7" stroke="#CA9A3E" strokeWidth="2" />
              <path d="M15 15l6 6" stroke="#CA9A3E" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {project.images.length > 1 && (
          <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {project.images
              .filter((image) => image.image_url !== project.cover_image_url)
              .map((image) => (
                <div key={image.id} className="relative aspect-[4/3] overflow-hidden rounded-[18px] sm:rounded-[24px] lg:rounded-[30px]">
                  <Image
                    src={image.image_url}
                    alt={project.title}
                    fill
                    sizes="25vw"
                    className="object-cover"
                  />
                </div>
              ))}
          </div>
        )}

        <ProjectEnquiryCta projectTitle={project.title} />
      </section>
    </>
  );
}
