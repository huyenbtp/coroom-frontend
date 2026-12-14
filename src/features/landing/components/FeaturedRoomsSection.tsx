"use client"

import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";

const rooms = [
  { id: 1, publicId: "000001", title: "Phòng sáng, thoáng gần trung tâm", location: "Bình Thạnh, TP.HCM", area: 25, price: "3,500,000đ", availability: "Còn phòng", image: "https://picsum.photos/200/300" },
  { id: 2, publicId: "000002", title: "Phòng tiện nghi cho sinh viên", location: "Thủ Đức, TP.HCM", area: 22, price: "2,800,000đ", availability: "Còn phòng", image: "https://picsum.photos/200/300" },
  { id: 3, publicId: "000003", title: "Studio riêng tư, nhiều ánh sáng", location: "Phú Nhuận, TP.HCM", area: 30, price: "4,500,000đ", availability: "Còn phòng", image: "https://picsum.photos/200/300" },
  { id: 4, publicId: "000004", title: "Phòng chia sẻ không gian sinh hoạt", location: "Gò Vấp, TP.HCM", area: 20, price: "2,400,000đ", availability: "Còn chỗ", image: "https://picsum.photos/200/300" },
  { id: 5, publicId: "000005", title: "Phòng trọ có gác sạch sẽ", location: "Thủ Đức, TP.HCM", area: 20, price: "2,400,000đ", availability: "Còn phòng", image: "https://picsum.photos/200/300" },
];

export function FeaturedRoomsSection() {
  return (
    <section className="landing-container py-12 sm:py-14" id="featured-rooms">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-[38px]">
            Phòng nổi bật
          </h2>
        </div>

        <Link href="/rooms" className="mb-8 inline-flex items-center gap-2 rounded-full bg-card/85 px-5 py-3 font-semibold shadow-sm transition hover:bg-card">
          Xem tất cả <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {rooms.map((room) => (
          <article key={room.id} className="overflow-hidden rounded-3xl bg-card shadow-[0_12px_30px_rgba(60,80,140,0.10)] transition hover:-translate-y-1 hover:shadow-lg">
            <Link href={`/rooms/${room.publicId}`} aria-label={`Xem ${room.title}`}>
              <ImageWithFallback
                src={room.image}
                alt={room.title}
                className="w-full h-52 object-cover"
              />
              <div className="p-4">
                <h3 className="line-clamp-2 min-h-12 font-semibold">{room.title}</h3>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin size={14} /> {room.location}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-sm">{room.price}<span className="text-xs font-medium text-muted-foreground">/tháng</span></strong>
                  <span className="rounded-full bg-success px-2 py-1 text-xs font-bold text-success-foreground">{room.area} m²</span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
