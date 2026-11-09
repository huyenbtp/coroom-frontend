import {
  AlertDialog as Dialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface Props {
  visible: boolean;
  onVisibleChange: (v: boolean) => void;
  message: string;
  description?: string;
  onConfirm: () => void;
  confirmText?: string;
  cancelText?: string;
}

export default function AlertDialog({
  visible,
  onVisibleChange,
  message = "Bạn có chắc chắn tiếp tục không?",
  description = "",
  onConfirm,
  confirmText = "Tiếp tục",
  cancelText = "Không",
}: Props) {
  return (
    <Dialog open={visible} onOpenChange={onVisibleChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{message}</AlertDialogTitle>
          {description && (
            <AlertDialogDescription>
              {description}
            </AlertDialogDescription>
          )}
        </AlertDialogHeader>

        <AlertDialogFooter>
          {cancelText && (
            <AlertDialogCancel>{cancelText}</AlertDialogCancel>
          )}
          <AlertDialogAction onClick={onConfirm}>{confirmText}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </Dialog>
  )
}
