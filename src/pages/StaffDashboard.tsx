import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import ComplaintCard from "@/components/ComplaintCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, Clock, CheckCircle, TrendingUp, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const StaffDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(true);
  const [complaints, setComplaints] = useState<any[]>([]);
  const [isStaff, setIsStaff] = useState(false);

  useEffect(() => {
    checkStaffAccess();
    fetchComplaints();
  }, []);

  const checkStaffAccess = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate("/auth");
      return;
    }

    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", session.user.id);

    const hasStaffAccess = roles?.some(
      (r) => r.role === "staff" || r.role === "admin"
    );

    if (!hasStaffAccess) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access the staff dashboard.",
        variant: "destructive",
      });
      navigate("/");
      return;
    }

    setIsStaff(true);
  };

  const fetchComplaints = async () => {
    try {
      const { data, error } = await supabase
        .from("complaints")
        .select(`
          *,
          profiles:student_id (
            name,
            email
          )
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;

      const formattedComplaints = data?.map((complaint) => ({
        id: complaint.id,
        title: complaint.title,
        category: complaint.category,
        status: complaint.status,
        date: new Date(complaint.created_at).toLocaleDateString(),
        description: complaint.description,
        assignedTo: complaint.assigned_to ? "Staff Member" : undefined,
      })) || [];

      setComplaints(formattedComplaints);
    } catch (error: any) {
      toast({
        title: "Error loading complaints",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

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

  if (loading || !isStaff) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </Layout>
    );
  }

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
                    <ComplaintCard 
                      key={complaint.id} 
                      {...complaint} 
                      onClick={() => navigate(`/staff/complaint/${complaint.id}`)}
                    />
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
