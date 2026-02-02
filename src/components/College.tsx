import libraryImage from "@/assets/uc-group.jpg";
import labImage from "@/assets/sabaicode-group.jpg";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, Utensils, Dumbbell, Theater } from "lucide-react";

const College = () => {
  const facilities = [
    {
      icon: Building2,
      title: "Modern Facilities",
      description: "State-of-the-art classrooms and labs",
    },
    {
      icon: Utensils,
      title: "Dining Options",
      description: "Multiple cafeterias and restaurants",
    },
    {
      icon: Dumbbell,
      title: "Recreation Center",
      description: "Fitness facilities and sports complexes",
    },
    {
      icon: Theater,
      title: "Arts & Culture",
      description: "Theaters, galleries, and performance spaces",
    },
  ];

  return (
    <section id="college" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
              College Life
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Experience a vibrant college community with world-class
              facilities, diverse student organizations, and endless
              opportunities for personal growth and connection.
            </p>
          </div>

          {/* Image Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={libraryImage}
                alt="University Library"
                className="w-full h-80 object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-elegant">
              <img
                src={labImage}
                alt="Science Laboratory"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>

          {/* Facilities Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility, index) => (
              <Card
                key={index}
                className="hover:shadow-elegant transition-all text-center"
              >
                <CardContent className="pt-6">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <facility.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="font-display font-semibold text-lg text-primary mb-2">
                    {facility.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {facility.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Student Life Highlight */}
          <div className="mt-12 bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
              Join Our Community
            </h3>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              With over 300 student organizations, Division I athletics, and a
              thriving arts scene, there's something for everyone at Innovatech
              Phnom Penh.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-center">
              <div>
                <div className="text-4xl font-display font-bold mb-2">300+</div>
                <div className="text-sm opacity-90">Student Clubs</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold mb-2">20</div>
                <div className="text-sm opacity-90">Sports Teams</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold mb-2">95%</div>
                <div className="text-sm opacity-90">Live on College</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default College;
