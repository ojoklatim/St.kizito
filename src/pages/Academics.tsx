import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Palette, Music, Globe, MapPin, Heart, Award } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Link } from "react-router-dom";
const Academics = () => {
  const {
    getContent
  } = useSiteContent("programs");
  return <main className="flex-1">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/90 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-6">
              {getContent("hero", "title", "Academics")}
            </h1>
            <p className="font-inter text-lg">
              {getContent("hero", "subtitle", "Following the Uganda National Primary Curriculum with a focus on academic excellence and moral growth.")}
            </p>
          </div>
        </div>
      </section>

      {/* Curriculum Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold mb-6">National Curriculum</h2>
            <p className="font-inter text-lg text-muted-foreground">
              The school follows the Uganda National Primary Curriculum as set by the Ministry of Education and Sports. Our approach integrates rigorous academic study with spiritual formation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <Card className="border-t-4 border-primary">
              <CardHeader>
                <CardTitle className="font-poppins text-2xl">Classes Offered</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid grid-cols-2 gap-4 font-inter text-lg text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    Primary One (P1)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    Primary Two (P2)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    Primary Three (P3)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    Primary Four (P4)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    Primary Five (P5)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    Primary Six (P6)
                  </li>
                  <li className="flex items-center gap-2 col-span-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    Primary Seven (P7) - Candidate Class
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-accent">
              <CardHeader>
                <CardTitle className="font-poppins text-2xl">Subjects Offered</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 font-inter text-lg text-muted-foreground">
                  <li className="flex items-center gap-2 border-b pb-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    English Language
                  </li>
                  <li className="flex items-center gap-2 border-b pb-2">
                    <span className="font-bold text-primary font-mono w-5">∑</span>
                    Mathematics
                  </li>
                  <li className="flex items-center gap-2 border-b pb-2">
                    <Globe className="h-5 w-5 text-primary" />
                    Science
                  </li>
                  <li className="flex items-center gap-2 border-b pb-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Social Studies
                  </li>
                  <li className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-primary" />
                    Religious Education (R.E)
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Additional Programs */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-center mb-12">
            Religious & Moral Instruction
          </h2>
          
          <div className="max-w-3xl mx-auto">
            <Card className="bg-primary text-white p-8">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <Award className="h-10 w-10 text-accent" />
                  </div>
                  <h3 className="font-poppins text-2xl font-bold italic">Catholic Catechism</h3>
                </div>
                <p className="font-inter text-lg mb-6 leading-relaxed">
                  In addition to the national R.E curriculum, we conduct Catholic Catechism classes to strengthen moral and spiritual growth. These sessions are essential in forming the character of our pupils in line with our Catholic foundation.
                </p>
                <Badge variant="outline" className="text-white border-white text-md py-1 px-4">Spiritual Formation</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Placeholders for Results */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-center mb-12">Academic Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-dashed border-2 flex items-center justify-center min-h-[200px] text-muted-foreground font-inter italic">
              PLE Results (Coming Soon)
            </Card>
            <Card className="border-dashed border-2 flex items-center justify-center min-h-[200px] text-muted-foreground font-inter italic">
              Top Performing Pupils (Coming Soon)
            </Card>
            <Card className="border-dashed border-2 flex items-center justify-center min-h-[200px] text-muted-foreground font-inter italic">
              Academic Awards (Coming Soon)
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/90 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold mb-6">
            Enroll Your Child in a Center of Excellence
          </h2>
          <p className="font-inter text-lg mb-8 max-w-2xl mx-auto">
            Give your child the foundation for lifelong success through quality integrated education.
          </p>
          <Link to="/admissions">
            <Button size="lg" variant="secondary" className="font-inter font-semibold bg-accent text-accent-foreground hover:bg-accent/90 border-none">
              Inquire About Admissions
            </Button>
          </Link>
        </div>
      </section>
    </main>;
};

export default Academics;