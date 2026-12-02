
import { Mail, ArrowUpRight } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import LinkedInIcon from "@/components/ui/linkedin-icon";

const contactLinks = [
  {
    label: "GitHub",
    value: "aminekhalfaoui343",
    href: "https://github.com/aminekhalfaoui343",
    icon: SiGithub,
  },
  {
    label: "LinkedIn",
    value: "Connect with me",
    href: "https://www.linkedin.com/in/khalfaoui-amine-824371385/",
    icon: LinkedInIcon,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-surface px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Get In Touch
          </p>

          <h2 className="mb-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Let&apos;s Build Something
            <span className="text-primary">.</span>
          </h2>

          <p className="mb-10 text-base leading-8 text-muted sm:text-lg">
            I&apos;m currently looking for a PFE internship opportunity in Cloud
            Computing and DevOps. Feel free to reach out if you&apos;d like to
            discuss an opportunity or collaborate on a project.
          </p>

          <a
            href="mailto:amine.khalfaoui@gmail.com"
            className="inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20"
          >
            <Mail size={19} />
            Send Me an Email
            <ArrowUpRight size={18} />
          </a>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {contactLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-border bg-background px-5 py-4 transition-all hover:-translate-y-1 hover:border-primary/50"
                >
                  <Icon
                    size={21}
                    className="text-muted transition-colors group-hover:text-primary"
                    aria-hidden="true"
                  />

                  <div className="text-left">
                    <p className="text-sm font-semibold text-foreground">
                      {link.label}
                    </p>
                    <p className="text-xs text-muted">{link.value}</p>
                  </div>

                  <ArrowUpRight
                    size={15}
                    className="text-muted transition-colors group-hover:text-primary"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
