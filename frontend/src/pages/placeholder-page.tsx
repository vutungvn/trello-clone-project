import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { LanguageSwitcher } from "@/components/language-switcher";

// Temporary screen shell until each MH-xx screen is built (group 1, Đ02).
const DEV_LINKS = [
  { to: "/register", code: "MH-01", key: "screens.register" },
  { to: "/login", code: "MH-02", key: "screens.login" },
  { to: "/boards", code: "MH-03", key: "screens.boards" },
  { to: "/b/demo-board", code: "MH-06", key: "screens.board" },
  { to: "/c/demo-card", code: "MH-08", key: "screens.card" },
  { to: "/profile", code: "MH-09", key: "screens.profile" },
  { to: "/profile/security", code: "MH-09b", key: "screens.profileSecurity" },
  { to: "/khong-ton-tai", code: "MH-10", key: "screens.notFound" },
] as const;

type PlaceholderPageProps = {
  code: string;
  title: string;
  icon: string;
  detail?: string;
};

export function PlaceholderPage({
  code,
  title,
  icon,
  detail,
}: PlaceholderPageProps) {
  const { t } = useTranslation();

  return (
    <main className="mx-auto flex min-h-screen max-w-105 flex-col justify-center gap-gutter-xl px-4 py-section">
      <header className="flex items-center gap-gutter-md">
        <span className="inline-flex size-10 items-center justify-center rounded-md bg-primary-soft text-primary">
          <span
            className="material-symbols-outlined text-[22px]"
            aria-hidden="true"
          >
            {icon}
          </span>
        </span>
        <div>
          <p className="text-label-md text-text-muted">{code}</p>
          <h1 className="text-headline-md">{title}</h1>
        </div>
      </header>
      <p className="text-body-md text-text-muted">
        {t("common.underConstruction")}
        {detail ? ` ${detail}` : ""}
      </p>
      <nav
        aria-label={t("common.screenNav")}
        className="rounded-md border border-outline bg-surface p-gutter-sm shadow-card"
      >
        <ul>
          {DEV_LINKS.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="flex h-9 items-center rounded-sm px-gutter-md text-label-lg text-on-surface transition-colors hover:bg-surface-subtle"
              >
                {link.code} {t(link.key)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <footer className="flex justify-center">
        <LanguageSwitcher />
      </footer>
    </main>
  );
}
