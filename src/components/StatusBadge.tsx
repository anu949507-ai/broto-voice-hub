import { Badge } from "@/components/ui/badge";

type ComplaintStatus = "pending" | "in-progress" | "resolved" | "rejected";

interface StatusBadgeProps {
  status: ComplaintStatus;
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const statusConfig = {
    pending: {
      label: "Pending",
      variant: "warning" as const,
    },
    "in-progress": {
      label: "In Progress",
      variant: "default" as const,
    },
    resolved: {
      label: "Resolved",
      variant: "success" as const,
    },
    rejected: {
      label: "Rejected",
      variant: "destructive" as const,
    },
  };

  const config = statusConfig[status];

  return (
    <Badge variant={config.variant} className="font-medium">
      {config.label}
    </Badge>
  );
};

export default StatusBadge;
