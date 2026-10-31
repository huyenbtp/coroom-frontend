
const values = [
  { title: "Hồ sơ lối sống", description: "Bộ câu hỏi ngắn về thói quen sinh hoạt hằng ngày.", color: "bg-[#AFFFED]" },
  { title: "Ghép đôi theo độ hợp", description: "Gợi ý roommate dựa trên mức tương thích.", color: "bg-sky" },
  { title: "Phòng đúng nhu cầu", description: "Tìm phòng theo khu vực, ngân sách và tiện nghi.", color: "bg-pink" },
  { title: "Nhắn tin trực tiếp", description: "Trò chuyện với roommate hoặc chủ trọ ngay trên nền tảng.", color: "bg-purple" },
];

export function CoreValuesSection() {
  return (
    <section className="landing-container py-12 sm:py-14">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {values.map(({ title, description, color }) => (
          <article key={title} className="rounded-3xl bg-card/80 p-7 transition hover:-translate-y-1 hover:shadow-lg">
            <div className={`mb-4 h-11 w-11 rounded-2xl ${color}`} />
            <h3 className="mb-2 text-xl font-extrabold">{title}</h3>
            <p className="text-md text-accent-foreground">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
