import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="py-5 sm:py-6.5">
      <CardHeader className="px-5 sm:px-6.5">
        <CardTitle className="text-lg font-semibold">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-5 sm:px-6.5">
        {children}
      </CardContent>
    </Card>
  );
}