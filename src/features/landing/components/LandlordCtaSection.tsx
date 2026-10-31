"use client"

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";

export function LandlordCtaSection() {
  return (
    <section className="landing-container py-12 sm:py-14">
      <div className="grid items-center gap-8 rounded-[36px] bg-card p-7 shadow-[0_12px_30px_rgba(15,90,95,0.10)] sm:p-10 lg:grid-cols-[1fr_0.8fr] lg:p-12">
        <div>
          <span className="inline-flex rounded-full bg-secondary px-4 py-1.5 text-[13px] font-bold text-secondary-foreground">
            Dành cho chủ trọ
          </span>
          <h2 className="mt-4  max-w-lg text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Có phòng trống cần cho thuê? Đăng tin trong vài phút.
          </h2>
          <p className="mt-4 max-w-lg text-[17px] text-accent-foreground">
            Tiếp cận người thuê phù hợp và quản lý tin đăng.
          </p>
          <Link href="/login" className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 font-bold text-background transition hover:opacity-90">
            Đăng tin cho thuê <ArrowRight size={17} />
          </Link>
        </div>

        <div className="overflow-hidden rounded-4xl">
          <ImageWithFallback
            src={"https://picsum.photos/200/300"}
            alt={"Cho thuê phòng trọ"}
            className="w-full h-76 object-cover"
          />
        </div>
      </div>
    </section>
  );
}
