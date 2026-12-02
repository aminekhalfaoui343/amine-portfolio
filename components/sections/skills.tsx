import {
  Cloud,
  Container,
  Workflow,
  Server,
  Network,
  Code2,
} from "lucide-react";

import {
  SiGooglecloud,
  SiOpenstack,
  SiDocker,
  SiKubernetes,
  SiJenkins,
  SiGit,
  SiAnsible,
  SiLinux,
  SiPython,
} from "@icons-pack/react-simple-icons";

import { skillCategories } from "@/data/skills";

const categoryIcons = [
  Cloud,
  Container,
  Workflow,
  Server,
  Network,
  Code2,
];

const technologyIcons: Record<
  string,
  { icon: React.ElementType; color?: string }
> = {
  AWS: { icon: Cloud, color: "#FF9900" },
  "Microsoft Azure": { icon: Cloud, color: "#0078D4" },
  "Google Cloud (GCP)": { icon: SiGooglecloud, color: "#4285F4" },
  OpenStack: { icon: SiOpenstack, color: "#ED1944" },

  Docker: { icon: SiDocker, color: "#2496ED" },
  "Docker Compose": { icon: SiDocker, color: "#2496ED" },
  Kubernetes: { icon: SiKubernetes, color: "#326CE5" },

  Jenkins: { icon: SiJenkins, color: "#D24939" },
  Git: { icon: SiGit, color: "#F05032" },
  Ansible: { icon: SiAnsible, color: "#EE0000" },

  Linux: { icon: SiLinux },
  "Windows Server": { icon: Server, color: "#0078D6" },

  Python: { icon: SiPython, color: "#3776AB" },
  Java: { icon: Code2, color: "#ED8B00" },
};

function TechnologyIcon({ name }: { name: string }) {
  const technology = technologyIcons[name];

  if (technology) {
    const Icon = technology.icon;

    return (
      <Icon
        size={16}
        color={technology.color ?? "currentColor"}
        className="shrink-0"
        aria-hidden="true"
      />
    );
  }

  return (
    <Network
      size={16}
      className="shrink-0 text-muted"
      aria-hidden="true"
    />
  );
}

export default function Skills() {
  return (
    <section id="skills" className="bg-surface px-6 py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            My Technical Stack
          </p>

          <h2 className="mb-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Skills & Technologies
            <span className="text-primary">.</span>
          </h2>

          <p className="text-base leading-8 text-muted sm:text-lg">
            Technologies and tools I use to explore cloud
            infrastructure, automate workflows, and build
            reliable systems.
          </p>
        </div>

        {/* Skills cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[index] ?? Code2;

            return (
              <article
                key={category.title}
                className="group rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
              >
                {/* Category icon */}
                <div className="mb-5 inline-flex rounded-xl bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon size={26} aria-hidden="true" />
                </div>

                {/* Category title */}
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {category.title}
                </h3>

                {/* Category description */}
                <p className="mb-6 text-sm leading-6 text-muted">
                  {category.description}
                </p>

                {/* Technology badges */}
                <div className="flex flex-wrap gap-2">
                  {category.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-muted transition-all duration-200 hover:border-primary/50 hover:text-foreground"
                    >
                      <TechnologyIcon name={technology} />
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
