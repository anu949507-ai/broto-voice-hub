import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { InfoIcon, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import { Link } from "react-router-dom";

const SubmitComplaint = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    title: "",
    category: "",
    description: "",
  });

  const categories = [
    "Infrastructure",
    "Faculty",
    "Administration",
    "Technical Support",
    "Facilities",
    "Other",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.password || !formData.title || !formData.category || !formData.description) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    // Password validation
    if (formData.password.length < 6) {
      toast({
        title: "Weak Password",
        description: "Password must be at least 6 characters long",
        variant: "destructive",
      });
      return;
    }

    // TODO: Implement actual submission logic with backend
    toast({
      title: "Complaint Submitted",
      description: "Your complaint has been submitted successfully. You can track its progress in the Track Complaints page.",
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      password: "",
      title: "",
      category: "",
      description: "",
    });
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Submit a Complaint
          </h1>
          <p className="text-muted-foreground">
            Tell us about your concern and we'll help resolve it
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Complaint Details</CardTitle>
                <CardDescription>
                  Please provide as much detail as possible to help us understand and resolve your issue
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4 p-4 bg-muted/50 rounded-lg border">
                    <h3 className="text-sm font-semibold text-foreground">Student Information</h3>
                    
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        Full Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">
                        Password <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter a password (min 6 characters)"
                        value={formData.password}
                        onChange={(e) =>
                          setFormData({ ...formData, password: e.target.value })
                        }
                        required
                      />
                      <p className="text-xs text-muted-foreground">
                        Use this password to track your complaint later
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="title">
                      Complaint Title <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="title"
                      placeholder="Brief summary of your complaint"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">
                      Category <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) =>
                        setFormData({ ...formData, category: value })
                      }
                    >
                      <SelectTrigger id="category">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">
                      Description <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your complaint in detail..."
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      rows={8}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      Minimum 50 characters. Be specific and include relevant details.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" className="flex-1">
                      <Send className="mr-2 h-4 w-4" />
                      Submit Complaint
                    </Button>
                    <Link to="/guidance">
                      <Button type="button" variant="outline">
                        Need Help?
                      </Button>
                    </Link>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Writing Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <h4 className="font-semibold mb-1">Be Specific</h4>
                  <p className="text-muted-foreground">
                    Include dates, times, locations, and names when relevant
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Stay Objective</h4>
                  <p className="text-muted-foreground">
                    Focus on facts rather than emotions
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Suggest Solutions</h4>
                  <p className="text-muted-foreground">
                    If possible, mention what would help resolve the issue
                  </p>
                </div>
              </CardContent>
            </Card>

            <Alert>
              <InfoIcon className="h-4 w-4" />
              <AlertDescription>
                All complaints are reviewed within 24 hours. You'll receive updates via the tracking page.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SubmitComplaint;
