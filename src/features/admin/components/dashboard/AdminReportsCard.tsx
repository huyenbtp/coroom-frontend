import dayjs from "dayjs";
import { AdminReportItem } from "../../admin.types";
import { UserAvatar } from "@/components/shared/UserAvatar";

interface AdminReportsCardProps {
  data: AdminReportItem[];
}

export function AdminReportsCard({ data }: AdminReportsCardProps) {
  return (
    <div className="rounded-[28px] border border-border-soft bg-card p-6 sm:p-[26px]">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-xl font-extrabold text-foreground">
          Báo cáo &amp; khiếu nại
        </h2>
        <span className="rounded-full bg-error px-2.5 py-1 text-xs font-bold text-error-foreground">
          {data.length} mới
        </span>
      </div>

      <div className="flex flex-col">
        {data.map((report) => {
          return (
            <div
              key={report.id}
              className="flex items-center gap-3 border-t border-border-soft py-3"
            >
              <UserAvatar
                src={report.reporterAvatar || undefined}
                fallback={report.reporterName ? report.reporterName[0]?.toUpperCase() : "C"}
                classname="size-8 sm:size-10"
              />

              <div className="">
                <div className="line-clamp-1 text-sm font-bold text-foreground">
                  {report.title}
                </div>
                <div className="mt-1 flex gap-4 justify-between text-xs text-accent-foreground">
                  <div className="flex-1 line-clamp-1">
                    {report.reporterName}
                  </div>
                  <div className="">
                    {dayjs(report.createdAt).format("HH:mm, DD/MM")}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
