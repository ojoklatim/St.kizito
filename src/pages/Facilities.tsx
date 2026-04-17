import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Monitor, Music, Activity, Heart, Shield, School, Church } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Link } from "react-router-dom";

const Facilities = () => {
  const { getContent } = useSiteContent("facilities");

  const facilityItems = [
    {
      title: "Science & Computer Labs",
      description: "Equipped with modern computers and science apparatus to encourage practical learning and digital literacy.",
      icon: <Monitor className="h-8 w-8 text-primary" />,
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "School Library",
      description: "A well-stocked library with a wide range of academic books, storybooks, and reference materials to foster a reading culture.",
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "St. Kizito Catholic Church",
      description: "Located within the vicinity, the church serves as the spiritual heart of our school for weekly Mass and religious activities.",
      icon: <Church className="h-8 w-8 text-primary" />,
      image: "https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Playgrounds & Sports",
      description: "Spacious and safe playgrounds for football, athletics, and other outdoor physical activities.",
      icon: <Activity className="h-8 w-8 text-primary" />,
      image: "https://images.unsplash.com/photo-1544644011-37d38386f68c?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Multipurpose Hall",
      description: "A large facility for school assemblies, drama performances, indoor games, and community gatherings.",
      icon: <School className="h-8 w-8 text-primary" />,
      image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "School Transport",
      description: "A fleet of well-maintained school vans ensuring safe and timely pick-up and drop-off for our pupils.",
      icon: <Shield className="h-8 w-8 text-primary" />,
      image: "https://images.unsplash.com/photo-1557223562-6c77ef16210f?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "School Sickbay",
      description: "A clean and equipped health facility with a qualified nurse to handle minor health issues and first aid.",
      icon: <Heart className="h-8 w-8 text-primary" />,
      image: "https://images.unsplash.com/photo-1538108149393-fdfd81895907?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/90 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-6">
              Our Facilities
            </h1>
            <p className="font-inter text-lg">
              Creating a conducive environment for academic excellence and holistic growth.
            </p>
          </div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilityItems.map((item, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow border-t-4 border-primary/20">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="p-2 bg-primary/5 rounded-lg">
                    {item.icon}
                  </div>
                  <CardTitle className="font-poppins text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-inter text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Parish Connection */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white p-8 md:p-12 border-l-8 border-accent shadow-lg">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                  <h2 className="font-poppins text-3xl font-bold mb-4 text-primary">Our Parish Foundation</h2>
                  <p className="font-inter text-lg text-muted-foreground mb-6">
                    St. Kizito Primary School Bugolobi enjoys a close spiritual and communal bond with <strong>Our Lady of Africa Parish, Mbuya</strong>. Our pupils benefit from regular religious formation and community service opportunities through the parish.
                  </p>
                  <a href="https://mbuya-parish.org" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="font-inter">
                      Visit Parish Website
                    </Button>
                  </a>
                </div>
                <div className="w-full md:w-1/3 aspect-square bg-accent/10 rounded-2xl flex items-center justify-center">
                  <Church className="h-24 w-24 text-accent opacity-50" />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Visit Us CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-r from-primary to-primary/90 text-white border-0 shadow-2xl overflow-hidden relative">
            <CardContent className="py-16 text-center relative z-10">
              <h2 className="font-poppins text-3xl md:text-5xl font-bold mb-6">
                See Our Campus Today
              </h2>
              <p className="font-inter text-lg md:text-xl mb-10 max-w-2xl mx-auto opacity-90">
                We welcome parents and guardians to visit our school and experience our facilities firsthand. Schedule a tour with our administrative team.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="secondary" className="font-inter font-bold px-8 h-14 text-lg bg-accent text-accent-foreground border-none">
                  Book a School Tour
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
};

export default Facilities;

