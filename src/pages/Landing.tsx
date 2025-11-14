import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, FileText, MessageSquare, TrendingUp, CheckCircle, Clock, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import brototypeHub from "@/assets/brototype-hub.jpg";

const Landing = () => {
  const features = [
    {
      icon: AlertCircle,
      title: "Easy Submission",
      description: "Submit complaints anytime, anywhere with our mobile-first platform",
    },
    {
      icon: FileText,
      title: "Track Progress",
      description: "Monitor your complaint status in real-time from submission to resolution",
    },
    {
      icon: MessageSquare,
      title: "Get Support",
      description: "Access FAQs and guidance to write effective complaints",
    },
    {
      icon: TrendingUp,
      title: "Transparent Process",
      description: "See who's handling your complaint and when you can expect a response",
    },
  ];

  const stats = [
    { label: "Average Resolution Time", value: "48 hours" },
    { label: "Satisfaction Rate", value: "95%" },
    { label: "Complaints Resolved", value: "500+" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
                Welcome to <span className="text-primary">Brototype Hub</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
                Your premier tech training and innovation center
              </p>
            </div>
            
            {/* Hub Image */}
            <div className="max-w-5xl mx-auto rounded-xl overflow-hidden shadow-2xl">
              <img 
                src={brototypeHub} 
                alt="Brototype Training Hub" 
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="space-y-4 pt-8">
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
                Submit, Track & Resolve Complaints Efficiently
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                BrotoHelp - Making your voice heard at Brototype
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/auth">
                <Button size="lg" className="text-lg px-8 min-w-[200px]">
                  Student Sign Up
                </Button>
              </Link>
              <Link to="/auth">
                <Button size="lg" variant="outline" className="text-lg px-8 min-w-[200px]">
                  Student Login
                </Button>
              </Link>
              <Link to="/admin">
                <Button size="lg" variant="secondary" className="text-lg px-8 min-w-[200px]">
                  <Shield className="mr-2 h-5 w-5" />
                  Admin Login
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardHeader className="text-center pb-2">
                    <CardTitle className="text-3xl font-bold text-primary">
                      {stat.value}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {stat.label}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose BrotoHelp?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A streamlined complaint management system designed for students and staff
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Simple steps to get your complaint resolved
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold">Submit Your Complaint</h3>
              <p className="text-muted-foreground">
                Fill out a simple form with details about your issue. Use our guidance to write effectively.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold">Track Progress</h3>
              <p className="text-muted-foreground">
                Monitor your complaint status in real-time. Get updates when staff responds.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold">Get Resolution</h3>
              <p className="text-muted-foreground">
                Receive a response from staff. Provide feedback to help us improve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Make Your Voice Heard?
          </h2>
          <p className="text-lg opacity-90">
            Join hundreds of students who have successfully resolved their concerns through BrotoHelp
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/submit">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                <AlertCircle className="mr-2 h-5 w-5" />
                Submit Complaint Now
              </Button>
            </Link>
            <Link to="/faq">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                View FAQs
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Landing;
