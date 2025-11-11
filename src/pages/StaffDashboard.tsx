import { useState } from "react";
import Layout from "@/components/Layout";
import ComplaintCard from "@/components/ComplaintCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, Clock, CheckCircle, TrendingUp } from "lucide-react";

const StaffDashboard = () => {
  const [activeTab, setActiveTab] = useState("all");

  // Mock data - will be replaced with actual data from backend
  const complaints = [
    {
      id: "1",
      title: "Internet connectivity issues in Lab 2",
      category: "Technical Support",
      status: "in-progress" as const,
      date: "2025-01-15",
      description: "The Wi-Fi connection in Lab 2 keeps dropping every 15-20 minutes.",
      assignedTo: "John Doe",
    },
    {
      id: "2",
      title: "Broken chairs in Classroom A",
      category: "Infrastructure",
      status: "resolved" as const,
      date: "2025-01-10",
      description: "Several chairs in Classroom A are broken and uncomfortable.",
      assignedTo: "Jane Smith",
    },
    {
      id: "3",
      title: "Late response from faculty",
      category: "Faculty",
      status: "pending" as const,
      date: "2025-01-18",
      description: "Haven't received responses to project-related questions.",
    },
    {
      id: "4",
      title: "AC not working in cafeteria",
      category: "Facilities",
      status: "in-progress" as const,
      date: "2025-01-16",
      description: "AC system malfunctioning for three days.",
      assignedTo: "Mike Johnson",
    },
  ];

  const stats = [
    {
      title: "Total Complaints",
      value: complaints.length,
      icon: AlertCircle,
      description: "All time",
      color: "text-primary",
    },
    {
      title: "Pending",
      value: complaints.filter((c) => c.status === "pending").length,
      icon: Clock,
      description: "Awaiting review",
      color: "text-warning",
    },
    {
      title: "In Progress",
      value: complaints.filter((c) => c.status === "in-progress").length,
      icon: TrendingUp,
      description: "Being resolved",
      color: "text-primary",
    },
    {
      title: "Resolved",
      value: complaints.filter((c) => c.status === "resolved").length,
      icon: CheckCircle,
      description: "Completed",
      color: "text-success",
    },
  ];

  const filteredComplaints = complaints.filter((complaint) => {
    if (activeTab === "all") return true;
    return complaint.status === activeTab;
  });

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Staff Dashboard
          </h1>
          <p className="text-muted-foreground">
            Manage and resolve student complaints efficiently
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Complaints Tabs */}
        <Card>
          <CardHeader>
            <CardTitle>Complaints Overview</CardTitle>
            <CardDescription>
              View and manage complaints by status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="pending">Pending</TabsTrigger>
                <TabsTrigger value="in-progress">In Progress</TabsTrigger>
                <TabsTrigger value="resolved">Resolved</TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="mt-6 space-y-4">
                {filteredComplaints.length > 0 ? (
                  filteredComplaints.map((complaint) => (
                    <ComplaintCard key={complaint.id} {...complaint} />
                  ))
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">
                      No complaints in this category
                    </p>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default StaffDashboard;
