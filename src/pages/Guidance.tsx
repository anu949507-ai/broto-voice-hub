import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Lightbulb, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const Guidance = () => {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <FileText className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Complaint Writing Guide
          </h1>
          <p className="text-muted-foreground">
            Learn how to write effective complaints that get resolved quickly
          </p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Why Good Complaints Matter</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                A well-written complaint helps staff understand your issue quickly and accurately, 
                leading to faster resolution. Clear, detailed complaints save time for everyone involved.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-success" />
                Do's: What to Include
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Be specific with details:</strong> Include dates, times, locations, and names when relevant
                  </div>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>State the facts:</strong> Describe what happened objectively without emotional language
                  </div>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Explain the impact:</strong> Describe how the issue affects you or others
                  </div>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Suggest a solution:</strong> If possible, mention what would help resolve the issue
                  </div>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Use clear language:</strong> Write in simple, easy-to-understand sentences
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <XCircle className="h-5 w-5 text-destructive" />
                Don'ts: What to Avoid
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Don't use aggressive language:</strong> Stay professional and respectful
                  </div>
                </li>
                <li className="flex gap-3">
                  <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Don't be vague:</strong> Avoid general statements without specific examples
                  </div>
                </li>
                <li className="flex gap-3">
                  <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Don't make it personal:</strong> Focus on the issue, not individual people
                  </div>
                </li>
                <li className="flex gap-3">
                  <XCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Don't submit duplicate complaints:</strong> Check if you've already reported the issue
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Example: Good vs. Bad Complaint</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Alert className="border-destructive/50 bg-destructive/5 mb-3">
                  <XCircle className="h-4 w-4 text-destructive" />
                  <AlertTitle>Bad Example</AlertTitle>
                  <AlertDescription className="mt-2">
                    "The internet is always broken and nobody fixes it. This is really annoying and makes me angry."
                  </AlertDescription>
                </Alert>
                <p className="text-sm text-muted-foreground">
                  Problem: Too vague, emotional, and doesn't provide specific details.
                </p>
              </div>

              <div>
                <Alert className="border-success/50 bg-success/5">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <AlertTitle>Good Example</AlertTitle>
                  <AlertDescription className="mt-2">
                    "The Wi-Fi connection in Lab 2 has been disconnecting every 15-20 minutes since January 10th. 
                    This is affecting my ability to complete online assignments and submit work on time. 
                    Could you please check the router or network settings in that lab?"
                  </AlertDescription>
                </Alert>
                <p className="text-sm text-muted-foreground mt-3">
                  Why it's good: Specific location, timeline, impact described, and solution suggested.
                </p>
              </div>
            </CardContent>
          </Card>

          <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertTitle>Pro Tip</AlertTitle>
            <AlertDescription>
              Before submitting, read your complaint from a staff member's perspective. 
              Would you have enough information to understand and resolve the issue?
            </AlertDescription>
          </Alert>

          <div className="flex justify-center pt-4">
            <Link to="/submit">
              <Button size="lg">
                Ready to Submit a Complaint
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Guidance;
