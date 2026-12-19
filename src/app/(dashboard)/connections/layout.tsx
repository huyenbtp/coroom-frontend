import ConnectionsShell from "@/features/connections/components/ConnectionsShell";

export default function RoommateConnectionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ConnectionsShell>
      {children}
    </ConnectionsShell>
  );
}
