import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import StatusBadge from "./StatusBadge";
import { Clock, User } from "lucide-react";

interface ComplaintCardProps {
  id: string;
  title: string;
  category: string;
  status: "pending" | "in-progress" | "resolved" | "rejected";
  date: string;
  description?: string;
  assignedTo?: string;
  onClick?: () => void;
}

const ComplaintCard = ({
  title,
  category,
  status,
  date,
  description,
  assignedTo,
  onClick,
}: ComplaintCardProps) => {
  return (
    <Card
      className="hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1">
            <CardTitle className="text-lg">{title}</CardTitle>
            <CardDescription className="text-sm">{category}</CardDescription>
          </div>
          <StatusBadge status={status} />
        </div>
      </CardHeader>
      {(description || assignedTo) && (
        <CardContent>
          {description && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {description}
            </p>
          )}
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{date}</span>
            </div>
            {assignedTo && (
              <div className="flex items-center gap-1">
                <User className="h-3 w-3" />
                <span>{assignedTo}</span>
              </div>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default ComplaintCard;
