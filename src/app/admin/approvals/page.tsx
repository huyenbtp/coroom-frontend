import { Suspense } from "react";
import { AdminApprovalsPage } from "@/features/admin/components/approvals/AdminApprovalsPage";

export default function Page() {
  return (
    <Suspense>
      <AdminApprovalsPage />
    </Suspense>
  );
}
