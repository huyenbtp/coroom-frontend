"use client"
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";
import { MapPin, Search } from "lucide-react";

export function HeroSection() {
  return (
    <section className="landing-container grid items-center gap-20 pb-12 pt-8 lg:pb-16 lg:pt-12 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
        <h1 className="max-w-[680px] text-4xl sm:text-5xl lg:text-[58px] font-extrabold leading-[1.1] tracking-[-1.5px]">
          Một căn phòng đẹp, một người bạn cùng phòng <span className="text-primary">hợp vibe.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-sprimary">
          Tìm phòng ưng ý và gặp roommate có thói quen giống bạn, trong cùng một nơi.
        </p>

        <form action="/rooms" className="shadow mt-12 grid w-full max-w-[650px] gap-2 rounded-xl bg-card text-start p-3 sm:grid-cols-[1fr_0.9fr_auto] sm:items-center">
          <label className="flex min-w-0 items-center gap-3 px-3 py-2">
            <MapPin className="shrink-0 text-primary" size={19} />
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold text-muted-foreground">Khu vực</span>
              <input
                name="city"
                defaultValue="TP. Hồ Chí Minh"
                className="w-full bg-transparent text-sm font-semibold outline-none"
              />
            </span>
          </label>
          <label className="flex min-w-0 items-center gap-3 border-border-soft px-3 py-2 sm:border-l">
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold text-muted-foreground">Loại phòng</span>
              <select name="type" defaultValue="room" className="w-full bg-transparent text-sm font-semibold outline-none">
                <option value="room">
                  Phòng trọ
                </option>
                <option value="dorm">
                  Ký túc xá
                </option>
                <option value="apartment">
                  Căn hộ
                </option>
                <option value="whole-house">
                  Nhà nguyên căn
                </option>
              </select>
            </span>
          </label>
          <button type="submit" className="flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 font-bold text-primary-foreground transition hover:opacity-90">
            <Search size={18} /> Tìm ngay
          </button>
        </form>
      </div>

      <div className="relative mx-auto min-h-[420px] w-full">
        <div className="hero-art absolute inset-0 left-8 rounded-[40px]" />
        <div className="shadow absolute right-2 sm:right-7 top-9 w-[min(282px,90%)] rounded-3xl bg-card p-4">
          <ImageWithFallback
            src={"/minh-hoa-hero-art.jpg"}
            alt={"Cho thuê phòng trọ"}
            className="w-full h-48 rounded-md object-cover"
          />
          {/* 
          <div className="mt-4 flex flex-wrap gap-2.5 text-sm font-medium">
            <span className="rounded-full bg-success px-3.5 py-1.5">Phòng trọ</span>
            <span className="rounded-full bg-success px-3.5 py-1.5">Ký túc xá</span>
            <span className="rounded-full bg-success px-3.5 py-1.5">Nhà nguyên căn</span>
            <span className="rounded-full bg-success px-3.5 py-1.5">Căn hộ</span>
          </div>
          */}
        </div>

        <div className="shadow absolute bottom-5 sm:bottom-8 left-0 w-[min(340px,90%)] rounded-3xl bg-card p-5">
          <div className="mb-5 flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-mint" />
            <div className="min-w-0 flex-1">
              <p className="font-bold">Roommate</p>
              <p className="text-xs text-muted-foreground">Điểm tương đồng</p>
            </div>
            <strong className="text-2xl text-primary">[92%]</strong>
          </div>
          {[
            { label: "Giờ giấc sinh hoạt", score: 90, color: "#4F6BED" },
            { label: "Độ gọn gàng", score: 95, color: "#4FB89C" }
          ].map((item) => (
            <div key={item.label} className="mb-3 last:mb-0">
              <div className="mb-1.5 flex justify-between gap-2 text-[13px] font-semibold">
                <span>{item.label}</span><span>{item.score}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-accent">
                <div className="h-full rounded-full" style={{ width: `${item.score}%`, backgroundColor: item.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
