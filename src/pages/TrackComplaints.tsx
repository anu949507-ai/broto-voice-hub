import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Loader2 } from "lucide-react";
import Layout from "@/components/Layout";
import ComplaintCard from "@/components/ComplaintCard";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const TrackComplaints = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuthAndFetch = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        toast.error("Please login to view your complaints");
        navigate("/auth");
        return;
      }

      fetchComplaints(session.user.id);
    };

    checkAuthAndFetch();
  }, [navigate]);

  const fetchComplaints = async (userId: string) => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('complaints')
        .select(`
          *,
          assigned_profile:profiles!assigned_to(name)
        `)
        .eq('student_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const formattedComplaints = data.map((complaint) => ({
        id: complaint.id,
        title: complaint.title,
        category: complaint.category,
        status: complaint.status,
        date: new Date(complaint.created_at).toLocaleDateString(),
        description: complaint.description,
        assignedTo: complaint.assigned_profile?.name || undefined,
      }));

      setComplaints(formattedComplaints);
    } catch (error: any) {
      toast.error(error.message || "Failed to fetch complaints");
    } finally {
      setLoading(false);
    }
  };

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

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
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
          </>
        )}
      </div>
    </Layout>
  );
};

export default TrackComplaints;
