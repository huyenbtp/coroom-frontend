
const faqs = [
  { question: "Bài test lối sống mất bao lâu?", answer: "Khoảng 3 phút với các câu hỏi ngắn về thói quen sinh hoạt." },
  { question: "Tôi có thể đăng tin cho thuê phòng không?", answer: "Có. Khi đăng ký, bạn có thể chọn vai trò chủ trọ và tạo tin đăng theo hướng dẫn." },
  { question: "Tôi có phải trả phí khi dùng CoRoom không?", answer: "Thông tin về chi phí sẽ được cập nhật khi chính sách sử dụng của nền tảng được hoàn thiện." },
  { question: "Làm sao để liên hệ với roommate?", answer: "Sau khi xem gợi ý, bạn có thể gửi yêu cầu kết nối đến người bạn ưng ý. Khi đối phương đồng ý kết nối, hai bạn có thể nhắn tin trực tiếp trên nền tảng." },
];

export function FaqSection() {
  return (
    <section className="landing-container py-12 sm:py-14" id="faq">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-[38px]">
          Câu hỏi thường gặp
        </h2>
      </div>

      <div className="mx-auto flex max-w-4xl flex-col gap-3">
        {faqs.map((faq, index) => (
          <details key={faq.question} open={index === 0} className="group rounded-2xl bg-card p-5 open:shadow-sm sm:px-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold [&::-webkit-details-marker]:hidden">
              {faq.question}
              <span className="text-xl font-medium text-primary transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pt-3 text-[15px] leading-6 text-accent-foreground">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
