import { Link } from "@tanstack/react-router";

import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid w-full max-w-[86rem] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[2fr_1fr_1fr] lg:px-12">
        <div className="max-w-md">
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {profile.roleLine}
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            {profile.location} · {profile.availability}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="index-label">Navigate</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/" className="text-muted-foreground hover:text-foreground">
                Home
              </Link>
            </li>
            <li>
              <Link to="/projects" className="text-muted-foreground hover:text-foreground">
                Projects
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-muted-foreground hover:text-foreground">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="index-label">Contact</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="text-muted-foreground hover:text-foreground"
              >
                Email
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="text-muted-foreground hover:text-foreground"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto w-full max-w-[86rem] px-5 py-6 text-xs text-muted-foreground sm:px-8 lg:px-12">
          © {new Date().getFullYear()} {profile.name}. Infrastructure imagery shown on
          this site is representative and does not depict specific project sites.
        </div>
      </div>
    </footer>
  );
}
