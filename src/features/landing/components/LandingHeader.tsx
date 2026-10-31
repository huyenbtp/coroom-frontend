import Link from "next/link";

const navItems = [
  { label: "Tìm phòng", href: "/rooms" },
  { label: "Tìm roommate", href: "/roommates" },
  { label: "Đăng tin cho thuê", href: "/login" },
];

export function LandingHeader() {
  return (
    <header className="landing-container flex flex-wrap items-center justify-between gap-4 py-6">
      <Link href="/" className="flex items-center gap-2.5 text-[26px] font-extrabold">
        <span className="h-[34px] w-[34px] rounded-sm bg-gradient-to-br from-primary to-primary-soft"/>
        coroom
      </Link>

      <nav className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm font-semibold md:text-base">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="transition-opacity hover:opacity-70">
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-2.5">
        <Link href="/login" className="rounded-full bg-card/85 px-5 py-3 font-semibold transition hover:bg-card">
          Đăng nhập
        </Link>
        <Link href="/register" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90">
          Đăng ký
        </Link>
      </div>
    </header>
  );
}
