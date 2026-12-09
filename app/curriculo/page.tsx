import type { Metadata } from "next";
import type { ReactNode } from "react";
import { contact, featuredProjects, otherProjects, profile, site, stack } from "../content";

export const metadata: Metadata = {
  title: `Currículo · ${site.name}`,
  robots: { index: false },
};

const display = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

const experience = featuredProjects.filter((project) => project.kind === "experiencia");
const projects = featuredProjects.filter((project) => project.kind === "projeto");

function Project({ project }: { project: (typeof featuredProjects)[number] }) {
  return (
    <article className="flex flex-col gap-1">
      <div className="flex break-inside-avoid break-after-avoid flex-col gap-1">
        <h3 className="font-display text-[15px] font-bold text-black">{project.title}</h3>
        <p className="font-mono text-[10.5px] tracking-[0.04em] text-neutral-500">
          {project.period ? `${project.kicker} · ${project.period.toUpperCase()}` : project.kicker}
        </p>
        <p>{project.summary}</p>
      </div>
      <ul className="flex list-disc flex-col gap-0.5 pl-4">
        {project.points.map((point) => (
          <li key={point} className="break-inside-avoid">
            {point}
          </li>
        ))}
      </ul>
      <p className="font-mono text-[10.5px] text-neutral-500">{project.tech}</p>
    </article>
  );
}

function Section({ title, long, children }: { title: string; long?: boolean; children: ReactNode }) {
  return (
    <section className={`flex flex-col gap-3 ${long ? "" : "break-inside-avoid"}`}>
      <h2 className="border-b-2 border-black pb-1 font-display text-[13px] font-bold tracking-[0.12em] uppercase">{title}</h2>
      {children}
    </section>
  );
}

export default function Curriculo() {
  return (
    <div className="cv min-h-screen bg-white text-[13px] leading-normal text-neutral-800">
      <main className="mx-auto flex max-w-[800px] flex-col gap-6 px-10 py-12 print:p-0">
        <header className="flex flex-col gap-2">
          <h1 className="font-display text-[34px] leading-none font-extrabold tracking-[-0.02em] text-black">{site.name}</h1>
          <p className="font-mono text-xs tracking-[0.04em] text-neutral-600 uppercase">
            {profile.role} · {profile.location}
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px]">
            {[`mailto:${contact.email}`, contact.linkedin, contact.github, site.url, contact.youtube].map((href) => (
              <li key={href}>
                <a href={href} className="text-black underline decoration-neutral-400 underline-offset-2">
                  {href.startsWith("mailto:") ? contact.email : display(href)}
                </a>
              </li>
            ))}
          </ul>
        </header>

        <Section title="Resumo">
          <p>{profile.tagline}</p>
          <p>{profile.currentWork}</p>
        </Section>

        <Section title="Experiência profissional">
          {experience.map((project) => (
            <Project key={project.title} project={project} />
          ))}
        </Section>

        <Section title="Stack">
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
            {stack.map((group) => (
              <div key={group.group} className="contents">
                <dt className="font-semibold text-black">{group.group}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Formação">
          <p>{profile.education}</p>
        </Section>

        <Section title="Projetos" long>
          {projects.map((project) => (
            <Project key={project.title} project={project} />
          ))}
        </Section>

        <Section title="Outros projetos" long>
          <ul className="flex flex-col gap-1">
            {otherProjects.map((project) => (
              <li key={project.title} className="break-inside-avoid">
                <strong className="text-black">{project.title}</strong>: {project.text}{" "}
                <span className="font-mono text-[10.5px] text-neutral-500">({project.tech})</span>
              </li>
            ))}
          </ul>
        </Section>

      </main>
    </div>
  );
}
