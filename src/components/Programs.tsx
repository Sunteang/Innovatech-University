import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Microscope, Code, Briefcase, Palette, Heart, Scale } from "lucide-react";

const Programs = () => {
  const programs = [
    {
      icon: Microscope,
      title: "Sciences",
      description: "Biology, Chemistry, Physics, Environmental Science",
      color: "text-blue-600",
    },
    {
      icon: Code,
      title: "Engineering & Technology",
      description: "Computer Science, Electrical, Mechanical, Civil Engineering",
      color: "text-purple-600",
    },
    {
      icon: Briefcase,
      title: "Business & Economics",
      description: "MBA, Finance, Marketing, International Business",
      color: "text-green-600",
    },
    {
      icon: Palette,
      title: "Arts & Humanities",
      description: "Literature, History, Philosophy, Fine Arts",
      color: "text-pink-600",
    },
    {
      icon: Heart,
      title: "Health Sciences",
      description: "Medicine, Nursing, Public Health, Psychology",
      color: "text-red-600",
    },
    {
      icon: Scale,
      title: "Law & Social Sciences",
      description: "Law, Political Science, Sociology, Anthropology",
      color: "text-amber-600",
    },
  ];

  return (
    <section id="programs" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">Academic Programs</h2>
            <div className="w-24 h-1 bg-secondary mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Choose from over 200 undergraduate and graduate programs across multiple disciplines. Our
              world-renowned faculty and cutting-edge research facilities provide an unparalleled learning
              experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((program, index) => (
              <Card
                key={index}
                className="hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 bg-card"
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-4`}>
                    <program.icon className={`w-6 h-6 ${program.color}`} />
                  </div>
                  <CardTitle className="text-xl font-display font-semibold text-primary">
                    {program.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">{program.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <button className="text-primary hover:text-primary-hover font-medium transition-colors">
                    Learn More →
                  </button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
