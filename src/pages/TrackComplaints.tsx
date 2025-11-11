import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import Layout from "@/components/Layout";
import ComplaintCard from "@/components/ComplaintCard";

const TrackComplaints = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Mock data - will be replaced with actual data from backend
  const complaints = [
    {
      id: "1",
      title: "Internet connectivity issues in Lab 2",
      category: "Technical Support",
      status: "in-progress" as const,
      date: "2025-01-15",
      description: "The Wi-Fi connection in Lab 2 keeps dropping every 15-20 minutes, affecting our ability to complete online assignments.",
      assignedTo: "John Doe",
    },
    {
      id: "2",
      title: "Broken chairs in Classroom A",
      category: "Infrastructure",
      status: "resolved" as const,
      date: "2025-01-10",
      description: "Several chairs in Classroom A are broken and uncomfortable to sit on during lectures.",
      assignedTo: "Jane Smith",
    },
    {
      id: "3",
      title: "Late response from faculty regarding project queries",
      category: "Faculty",
      status: "pending" as const,
      date: "2025-01-18",
      description: "Haven't received responses to important project-related questions submitted via email a week ago.",
    },
    {
      id: "4",
      title: "AC not working in cafeteria",
      category: "Facilities",
      status: "in-progress" as const,
      date: "2025-01-16",
      description: "The air conditioning system in the cafeteria has been malfunctioning for the past three days.",
      assignedTo: "Mike Johnson",
    },
  ];

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesSearch =
      complaint.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      complaint.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || complaint.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Track Your Complaints
          </h1>
          <p className="text-muted-foreground">
            Monitor the status and progress of your submitted complaints
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search complaints..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Complaints List */}
        <div className="space-y-4">
          {filteredComplaints.length > 0 ? (
            filteredComplaints.map((complaint) => (
              <ComplaintCard key={complaint.id} {...complaint} />
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No complaints found</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default TrackComplaints;
