import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { cn } from "cn";

export default function BackButton({
  goTo,
  type = "icon-text",
  className = "",
}: {
  goTo?: string;
  type?: "icon-text" | "icon" | "text";
  className?: string;
}) {
  const router = useRouter();

  return (
    <div>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => {
          if (!goTo) router.back();
          else router.push(goTo);
        }}
        className={cn("-ml-2 text-muted-foreground hover:text-foreground", className)}
      >
        {(type === "icon-text" || type === "icon") && (
          <ArrowLeft className="size-4" />
        )}

        {(type === "icon-text" || type === "text") && (
          "Quay lại"
        )}
      </Button>
    </div>
  );
}