import Link from "next/link";

const footerGroups = [
  {
    title: "Khám phá",
    links: [
      { label: "Tìm phòng", href: "/rooms" },
      { label: "Tìm roommate", href: "/roommates" },
      { label: "Bài test lối sống", href: "/lifestyle" }
    ]
  },
  {
    title: "Chủ trọ", links: [
      { label: "Đăng tin cho thuê", href: "/landlord/rooms/new" },
      { label: "Quản lý tin đăng", href: "/landlord/rooms" }
    ]
  },
  {
    title: "Hỗ trợ", links: [
      { label: "Câu hỏi thường gặp", href: "#faq" },
      { label: "Liên hệ", href: "/contact" },
      { label: "Điều khoản", href: "/terms" }
    ]
  },
];

export function SiteFooter() {
  return (
    <footer className="landing-container pb-8 pt-2">
      <div className="grid gap-8 border-t pt-9 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="mb-2 block text-2xl font-extrabold">coroom</Link>
          <p className="max-w-[280px] text-[15px] text-accent-foreground">
            Thuê phòng và kết nối roommate theo lối sống.
          </p>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 font-extrabold">{group.title}</h3>
            <ul className="space-y-3 text-[15px] text-accent-foreground">
              {group.links.map((link) =>
                <li key={link.href + link.label}>
                  <Link href={link.href} className="hover:text-primary">
                    {link.label}
                  </Link>
                </li>)}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-12 text-center text-sm text-muted-foreground">
        © 2026 coroom · [Email liên hệ]
      </p>
    </footer>
  );
}
