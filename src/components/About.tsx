import { Award, Users, BookOpen, Globe } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Users, number: "25,000+", label: "Students" },
    { icon: BookOpen, number: "200+", label: "Programs" },
    { icon: Award, number: "Top 50", label: "Global Ranking" },
    { icon: Globe, number: "120+", label: "Countries" },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
              About Innovatech Phnom Penh
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Founded in 1875, Innovatech Phnom Penh has been at the forefront
              of academic excellence and innovation for over a century. We are
              dedicated to fostering intellectual curiosity, critical thinking,
              and leadership skills that prepare our students for success in a
              rapidly changing world.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-card rounded-lg shadow-card hover:shadow-elegant transition-all"
              >
                <div className="flex justify-center mb-4">
                  <stat.icon className="w-10 h-10 text-primary" />
                </div>
                <div className="text-3xl font-display font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Mission Statement */}
          <div className="bg-accent rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-display font-semibold text-primary mb-4">
              Our Mission
            </h3>
            <p className="text-lg text-foreground leading-relaxed max-w-3xl mx-auto">
              To cultivate a diverse community of scholars dedicated to the
              pursuit of knowledge, the advancement of research, and the
              betterment of society through education, innovation, and service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
