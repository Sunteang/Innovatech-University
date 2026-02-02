import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Calendar, Users, CheckCircle } from "lucide-react";

const Admissions = () => {
  const steps = [
    {
      icon: FileText,
      title: "Submit Application",
      description:
        "Complete our online application form with your academic records and personal statement",
    },
    {
      icon: Users,
      title: "Recommendations",
      description:
        "Provide two letters of recommendation from teachers or mentors",
    },
    {
      icon: Calendar,
      title: "Interview",
      description:
        "Selected candidates will be invited for a college visit and interview",
    },
    {
      icon: CheckCircle,
      title: "Admission Decision",
      description: "Receive your admission decision and financial aid package",
    },
  ];

  const deadlines = [
    { term: "Fall Semester", date: "January 15", type: "Early Decision" },
    { term: "Fall Semester", date: "March 1", type: "Regular Decision" },
    { term: "Spring Semester", date: "October 1", type: "Regular Decision" },
  ];

  return (
    <section id="admissions" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
              Admissions
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Join our community of scholars. We seek students who demonstrate
              academic excellence, intellectual curiosity, and a commitment to
              making a positive impact in the world.
            </p>
          </div>

          {/* Application Process */}
          <div className="mb-16">
            <h3 className="text-2xl font-display font-semibold text-primary mb-8 text-center">
              Application Process
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <Card
                  key={index}
                  className="text-center hover:shadow-elegant transition-all"
                >
                  <CardHeader>
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <step.icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg font-display font-semibold text-primary">
                      {step.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Deadlines */}
          <div className="bg-accent rounded-2xl p-8 md:p-12 mb-12">
            <h3 className="text-2xl font-display font-semibold text-primary mb-6 text-center">
              Application Deadlines
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {deadlines.map((deadline, index) => (
                <div key={index} className="bg-card rounded-lg p-6 shadow-card">
                  <div className="text-sm font-medium text-muted-foreground mb-2">
                    {deadline.type}
                  </div>
                  <div className="text-2xl font-display font-bold text-primary mb-1">
                    {deadline.date}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {deadline.term}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary-hover text-secondary-foreground text-lg px-8 py-6 shadow-elegant"
            >
              Start Your Application
            </Button>
            <p className="text-sm text-muted-foreground mt-4">
              Questions? Contact our admissions team at admissions@innovatech.edu
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Admissions;
