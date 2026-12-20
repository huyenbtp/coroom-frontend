export default function ProfileCompletionPercent({
  completionPercent
}: {
  completionPercent: number;
}) {
  return (
    <div className="w-full rounded-xl border bg-card p-5">
      <div className="mb-2 flex items-center justify-between gap-2 text-sm font-bold">
        <span className="text-foreground">Độ hoàn thiện hồ sơ</span>
        <span className="text-primary">{completionPercent}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-accent">
        <div
          className="h-full rounded-full bg-primary transition-all duration-300"
          style={{ width: `${completionPercent}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {completionPercent === 100
          ? "Tuyệt vời! Hồ sơ của bạn đã đầy đủ thông tin."
          : "Bổ sung thêm giới thiệu bản thân để nổi bật hơn."}
      </p>
    </div>
  )
}