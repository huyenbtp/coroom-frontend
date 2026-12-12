import Link from "next/link";

export function CoroomLogo() {
  return (
    <Link
      href="/"
      aria-label="coroom"
      className="flex items-center gap-2.5 text-2xl lg:text-[26px] font-extrabold transition-opacity hover:opacity-80"
    >
      <span className="h-[34px] w-[34px] rounded-sm bg-gradient-to-br from-primary to-primary-soft" />
      coroom
    </Link>
  )

}