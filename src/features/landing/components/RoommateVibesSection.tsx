
const vibes = [
  { title: "Cú đêm", description: "Làm việc, học bài đến khuya, thích không gian riêng yên tĩnh.", className: "bg-secondary" },
  { title: "Dậy sớm", description: "Chạy bộ, chuẩn bị bữa sáng và đi ngủ sớm.", className: "bg-sky" },
  { title: "Hội bạn bè", description: "Thích rủ bạn về chơi, nấu chung, cuối tuần luôn có kế hoạch.", className: "bg-mint" },
  { title: "Homebody", description: "Ưu tiên phòng gọn, góc chill, phim và đồ ăn mang về.", className: "bg-lavender" },
];

export function RoommateVibesSection() {
  return (
    <section className="landing-container py-12 sm:py-14">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-[38px]">
          Bạn là kiểu roommate nào?
        </h2>
        <p className="mt-2 text-base text-accent-foreground sm:text-lg">
          Chọn vibe của bạn và và để coroom lo phần còn lại.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {vibes.map((vibe) => (
          <div key={vibe.title} className={`rounded-3xl p-7 transition hover:-translate-y-1 ${vibe.className}`}>
            <h3 className="text-xl font-extrabold">{vibe.title}</h3>
            <p className="mt-2 text-md leading-6 text-accent-foreground">{vibe.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
