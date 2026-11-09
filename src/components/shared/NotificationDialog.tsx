import {
  AlertDialog as Dialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogMedia,
} from "@/components/ui/alert-dialog"
import { Check, MessageCircleWarning, X } from "lucide-react";

interface Props {
  variant?: "default" | "success" | "error";
  visible: boolean;
  onVisibleChange: (v: boolean) => void;
  message: string;
  description?: string;
  onConfirm: () => void;
  confirmText?: string;
}

export default function NotificationDialog({
  variant = "default",
  visible,
  onVisibleChange,
  message = "",
  description = "",
  onConfirm,
  confirmText = "Tiếp tục",
}: Props) {
  return (
    <Dialog open={visible} onOpenChange={onVisibleChange}>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          {variant === "success" ? (
            <AlertDialogMedia className="bg-success">
              <Check className="text-success-foreground" />
            </AlertDialogMedia>
          ) : variant === "error" ? (
            <AlertDialogMedia className="bg-destructive">
              <X className="text-destructive-foreground" />
            </AlertDialogMedia>
          ) : (
            <AlertDialogMedia className="border border-border-soft">
              <MessageCircleWarning className="text-primary" />
            </AlertDialogMedia>
          )}

          <AlertDialogTitle>{message}</AlertDialogTitle>

          {description && (
            <AlertDialogDescription>
              {description}
            </AlertDialogDescription>
          )}
        </AlertDialogHeader>

        <AlertDialogFooter className="sm:justify-center px-20">
          <AlertDialogAction className="col-span-2" onClick={onConfirm}>{confirmText}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </Dialog>
  )
}
