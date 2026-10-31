
const steps = [
  { number: "1", title: "Làm bài test lối sống", description: "Giờ giấc, độ sạch sẽ, thú cưng, khách đến chơi. Chỉ mất 3 phút.", color: "sky" },
  { number: "2", title: "Nhận gợi ý roommate", description: "Danh sách xếp theo mức độ hợp với thói quen của bạn.", color: "lavender" },
  { number: "3", title: "Kết nối", description: "Gửi yêu cầu kết nối đến người bạn ưng ý.", color: "mint" },
  { number: "4", title: "Trò chuyện và tìm phòng", description: "Nhắn tin, hẹn xem phòng và thống nhất kế hoạch ở cùng.", color: "secondary" },
];

export function HowItWorksSection() {
  return (
    <section className="landing-container py-12 sm:py-14">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-[38px]">
          Cách coroom hoạt động
        </h2>
        <p className="mt-2 text-base text-accent-foreground sm:text-lg">
          Bốn bước để tìm được căn phòng và người ở cùng hợp gu.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(({ number, title, description, color }) => (
          <article key={number} className="rounded-3xl bg-card/80 p-7">
            <span className={`mb-5 flex h-11 w-11 items-center justify-center rounded-2xl font-bold bg-${color}`}>{number}</span>
            <h3 className="text-xl font-extrabold">{title}</h3>
            <p className="mt-2 text-md leading-6 text-accent-foreground">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
