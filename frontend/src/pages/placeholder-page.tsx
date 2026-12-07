import { Link } from "react-router";

// Temporary screen shell until each MH-xx screen is built (group 1, Đ02).
const DEV_LINKS = [
  { to: "/register", label: "MH-01 Đăng ký" },
  { to: "/login", label: "MH-02 Đăng nhập" },
  { to: "/boards", label: "MH-03 Board của tôi" },
  { to: "/b/demo-board", label: "MH-06 Bảng Kanban" },
  { to: "/c/demo-card", label: "MH-08 Chi tiết card" },
  { to: "/profile", label: "MH-09 Hồ sơ" },
  { to: "/profile/security", label: "MH-09b Mật khẩu và bảo mật" },
  { to: "/khong-ton-tai", label: "MH-10 Không tìm thấy" },
];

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
        Màn hình đang được dựng.{detail ? ` ${detail}` : ""}
      </p>
      <nav
        aria-label="Các màn hình"
        className="rounded-md border border-outline bg-surface p-gutter-sm shadow-card"
      >
        <ul>
          {DEV_LINKS.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="flex h-9 items-center rounded-sm px-gutter-md text-label-lg text-on-surface transition-colors hover:bg-surface-subtle"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
