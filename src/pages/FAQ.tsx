import Layout from "@/components/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle } from "lucide-react";

const FAQ = () => {
  const faqs = [
    {
      question: "How do I submit a complaint?",
      answer: "Click on the 'Submit Complaint' button in the navigation menu, fill out the form with your complaint details, and submit. You'll receive a confirmation and can track your complaint's progress.",
    },
    {
      question: "How long does it take to resolve a complaint?",
      answer: "Most complaints are resolved within 48 hours. Complex issues may take longer, but you'll receive regular updates on the progress through the tracking page.",
    },
    {
      question: "Can I edit my complaint after submission?",
      answer: "Currently, you cannot edit a complaint after submission. If you need to add more information, you can submit a new complaint referencing the original one, or contact staff directly.",
    },
    {
      question: "How do I check the status of my complaint?",
      answer: "Visit the 'Track Complaints' page to see all your submitted complaints and their current status. You can also search and filter complaints by status.",
    },
    {
      question: "What happens after I submit a complaint?",
      answer: "Your complaint is reviewed by the relevant staff member within 24 hours. They will update the status and may reach out for additional information if needed. You'll see all updates on the tracking page.",
    },
    {
      question: "Can I attach files to my complaint?",
      answer: "File attachment feature is coming soon. For now, please describe your issue in detail in the description field.",
    },
    {
      question: "Who can see my complaint?",
      answer: "Only you and the assigned staff members can see your complaint details. All complaints are kept confidential.",
    },
    {
      question: "What should I do if my complaint is marked as resolved but the issue persists?",
      answer: "You can provide feedback on the resolution and rate it. If the issue isn't actually resolved, mention this in your feedback, and staff will reopen the complaint.",
    },
    {
      question: "How do I provide feedback on a resolved complaint?",
      answer: "Once your complaint is marked as resolved, you'll be able to rate the resolution and provide optional comments on your experience.",
    },
    {
      question: "What categories of complaints can I submit?",
      answer: "You can submit complaints in the following categories: Infrastructure, Faculty, Administration, Technical Support, Facilities, and Other.",
    },
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <HelpCircle className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Frequently Asked Questions
          </h1>
          <p className="text-muted-foreground">
            Find answers to common questions about BrotoHelp
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Common Questions</CardTitle>
            <CardDescription>
              Click on any question to see the answer
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Still have questions?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              If you couldn't find the answer you were looking for, feel free to submit a complaint or contact our support team directly.
            </p>
            <p className="text-sm text-muted-foreground">
              Email: support@brototype.com
            </p>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default FAQ;
