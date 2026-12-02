
import Link from "next/link";
import { cacheLife } from "next/cache";
import { SiGithub } from "@icons-pack/react-simple-icons";
import LinkedInIcon from "@/components/ui/linkedin-icon";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="border-t border-border bg-background px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <p className="text-sm text-muted">
          © {currentYear} Amine Khalfaoui. All rights reserved.
        </p>

        <nav className="flex flex-wrap justify-center gap-6">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/aminekhalfaoui343"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted transition-colors hover:text-primary"
          >
            <SiGithub size={20} aria-hidden="true" />
          </a>

          <a
            href="https://www.linkedin.com/in/khalfaoui-amine-824371385/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted transition-colors hover:text-primary"
          >
            <LinkedInIcon size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
