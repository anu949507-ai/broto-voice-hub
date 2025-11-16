import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StatusBadge from "@/components/StatusBadge";
import { toast } from "sonner";
import { ArrowLeft, Loader2, Send } from "lucide-react";

interface Complaint {
  id: string;
  title: string;
  description: string;
  category: string;
  status: string;
  created_at: string;
  student: {
    name: string;
    email: string;
  };
}

interface Response {
  id: string;
  message: string;
  created_at: string;
  staff: {
    name: string;
  };
}

const ComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [responses, setResponses] = useState<Response[]>([]);
  const [replyMessage, setReplyMessage] = useState("");
  const [newStatus, setNewStatus] = useState("");

  useEffect(() => {
    fetchComplaintDetails();
  }, [id]);

  const fetchComplaintDetails = async () => {
    try {
      // Fetch complaint
      const { data: complaintData, error: complaintError } = await supabase
        .from('complaints')
        .select(`
          *,
          student:profiles!complaints_student_id_fkey(name, email)
        `)
        .eq('id', id)
        .single();

      if (complaintError) throw complaintError;

      setComplaint(complaintData as any);
      setNewStatus(complaintData.status);

      // Fetch responses
      const { data: responsesData, error: responsesError } = await supabase
        .from('complaint_responses')
        .select(`
          *,
          staff:profiles!complaint_responses_staff_id_fkey(name)
        `)
        .eq('complaint_id', id)
        .order('created_at', { ascending: true });

      if (responsesError) throw responsesError;

      setResponses(responsesData as any);
    } catch (error: any) {
      toast.error(error.message || "Failed to load complaint details");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReply = async () => {
    if (!replyMessage.trim()) {
      toast.error("Please enter a reply message");
      return;
    }

    setSubmitting(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      // Insert response
      const { error: responseError } = await supabase
        .from('complaint_responses')
        .insert({
          complaint_id: id,
          staff_id: user.id,
          message: replyMessage.trim()
        });

      if (responseError) throw responseError;

      // Update status if changed
      if (newStatus !== complaint?.status) {
        const { error: statusError } = await supabase
          .from('complaints')
          .update({ status: newStatus })
          .eq('id', id);

        if (statusError) throw statusError;
      }

      toast.success("Reply sent successfully");
      setReplyMessage("");
      fetchComplaintDetails();
    } catch (error: any) {
      toast.error(error.message || "Failed to send reply");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    );
  }

  if (!complaint) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-8">
          <p className="text-center text-muted-foreground">Complaint not found</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <Button
          variant="ghost"
          onClick={() => navigate("/staff")}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>

        {/* Complaint Details */}
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="text-2xl">{complaint.title}</CardTitle>
                <CardDescription>
                  Submitted by {complaint.student.name} ({complaint.student.email})
                </CardDescription>
                <CardDescription className="text-xs">
                  {new Date(complaint.created_at).toLocaleString()}
                </CardDescription>
              </div>
              <StatusBadge status={complaint.status as any} />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Category</h3>
              <p className="text-muted-foreground">{complaint.category}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">{complaint.description}</p>
            </div>
          </CardContent>
        </Card>

        {/* Responses */}
        {responses.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Responses</h2>
            {responses.map((response) => (
              <Card key={response.id}>
                <CardHeader>
                  <CardTitle className="text-base">{response.staff.name}</CardTitle>
                  <CardDescription className="text-xs">
                    {new Date(response.created_at).toLocaleString()}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap">{response.message}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Reply Form */}
        <Card>
          <CardHeader>
            <CardTitle>Add Response</CardTitle>
            <CardDescription>Reply to this complaint and update its status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Status</label>
              <Select value={newStatus} onValueChange={setNewStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Your Response</label>
              <Textarea
                placeholder="Type your response here..."
                value={replyMessage}
                onChange={(e) => setReplyMessage(e.target.value)}
                rows={6}
                disabled={submitting}
              />
            </div>

            <Button
              onClick={handleSubmitReply}
              disabled={submitting || !replyMessage.trim()}
              className="w-full"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Send Response
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default ComplaintDetail;
