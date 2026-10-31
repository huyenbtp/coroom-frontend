import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section className="landing-container pb-16 pt-8 sm:pb-20 sm:pt-12">
      <div className="primary-gradient rounded-[40px] px-6 py-14 text-center text-white sm:px-10 sm:py-16">
        <Sparkles className="mx-auto mb-4 text-secondary" size={28} />
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-[40px]">
          Sẵn sàng tìm “nhà” mới?
        </h2>
        <p className="mx-auto mb-7 mt-3 max-w-lg text-base text-secondary sm:text-lg">
          Tạo hồ sơ lối sống để nhận gợi ý roommate miễn phí ngay trong vài phút.
        </p>
        <Link href="/register" className="inline-flex items-center gap-2 rounded-full bg-card px-9 py-4 font-bold text-foreground transition hover:-translate-y-0.5">
          Bắt đầu miễn phí <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
