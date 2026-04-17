import { Card, CardContent } from "@/components/ui/card";
import { Heart, Target, Eye, Award, Users } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Organogram } from "@/components/Organogram";
import schoolBadge from "../assets/school-logo-final.png";

const About = () => {
  const { getContent } = useSiteContent("about");

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/90 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-6">
              {getContent("hero", "title", "About St. Kizito Primary School Bugolobi")}
            </h1>
            <p className="font-inter text-lg">
              {getContent("hero", "subtitle", "A legacy of faith and academic achievement rooted in Catholic values since 1987.")}
            </p>
          </div>
        </div>
      </section>

      {/* Organizational Structure */}
      <Organogram />

      {/* Mission, Vision, Motto */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-2 border-primary/20">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-poppins text-2xl font-semibold mb-4">
                  {getContent("mission", "title", "Our Mission")}
                </h3>
                <p className="font-inter text-muted-foreground">
                  {getContent("mission", "description", "To provide quality integrated education that promotes academic excellence and moral values.")}
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <Eye className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-poppins text-2xl font-semibold mb-4">
                  {getContent("vision", "title", "Our Vision")}
                </h3>
                <p className="font-inter text-muted-foreground">
                  {getContent("vision", "description", "Enhancing creativity through quality education to produce self-sustaining citizens.")}
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary/20">
              <CardContent className="pt-6 text-center bg-primary/5">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 mx-auto shadow-sm p-1">
                  <img src={schoolBadge} alt="School Badge" className="w-full h-full object-contain" />
                </div>
                <h3 className="font-poppins text-2xl font-semibold mb-4">
                  Our Motto
                </h3>
                <p className="font-serif text-3xl font-bold text-primary italic">
                  "Study and Pray"
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-center mb-12">
              {getContent("story", "title", "Our History")}
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6 font-inter text-lg text-muted-foreground">
                <p>
                  {getContent("story", "paragraph1", "St. Kizito Primary School Bugolobi was founded on 2nd February 1987 by Our Lady of Africa Parish in Mbuya under the Kampala Archdiocese. The school was established to provide affordable and quality education to children in the surrounding communities.")}
                </p>
                
                <p>
                  {getContent("story", "paragraph2", "The school was named after St. Kizito, the youngest of the Uganda Martyrs, to inspire pupils to emulate his faith, discipline, and courage. From our humble beginnings with 150 pupils and 5 teachers, we have grown significantly.")}
                </p>
                
                <p>
                  {getContent("story", "paragraph3", "Today, the school serves approximately 1,000 pupils, supported by a dedicated team of 49 teachers, 8 technical staff, and 17 support staff. We remain committed to our founding mission of promoting academic excellence and moral values.")}
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-lg shadow-md border border-primary/10">
                <h3 className="font-poppins text-2xl font-bold text-primary mb-6">Quick Facts</h3>
                <ul className="space-y-4 font-inter">
                  <li className="flex justify-between border-b pb-2">
                    <span className="font-semibold text-foreground">Founded:</span>
                    <span>2nd Feb 1987</span>
                  </li>
                  <li className="flex justify-between border-b pb-2">
                    <span className="font-semibold text-foreground">Founder:</span>
                    <span>Our Lady of Africa Parish</span>
                  </li>
                  <li className="flex justify-between border-b pb-2">
                    <span className="font-semibold text-foreground">Patron Saint:</span>
                    <span>St. Kizito</span>
                  </li>
                  <li className="flex justify-between border-b pb-2">
                    <span className="font-semibold text-foreground">Registration:</span>
                    <span>PPS/S.23</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="font-semibold text-foreground">PLE Centre:</span>
                    <span>003284</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-center mb-12">Headteacher's Message</h2>
          
          <Card className="max-w-2xl mx-auto">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="w-32 h-32 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award className="h-16 w-16 text-white" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="font-poppins text-2xl font-semibold mb-2">
                    {getContent("leadership", "name", "Message from the Headteacher")}
                  </h3>
                  <p className="font-inter text-primary font-medium mb-3">
                    St. Kizito Primary School Bugolobi
                  </p>
                  <p className="font-inter text-muted-foreground italic">
                    "Welcome to St. Kizito Primary School Bugolobi. We are dedicated to providing a nurturing environment where your child can grow intellectually and spiritually. Following in the footsteps of our patron saint, we instill courage, faith, and discipline in every pupil."
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Core Objectives */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-center mb-12">
              Our Core Objectives
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-poppins text-xl font-semibold mb-3 flex items-center gap-2">
                    <Target className="h-5 w-5 text-primary" />
                    Holistic Development
                  </h3>
                  <p className="font-inter text-muted-foreground">
                    To develop children's intellectual, moral, physical, and emotional abilities.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-poppins text-xl font-semibold mb-3 flex items-center gap-2">
                    <Award className="h-5 w-5 text-primary" />
                    Discipline & Values
                  </h3>
                  <p className="font-inter text-muted-foreground">
                    To promote discipline and strong values in accordance with Catholic teachings.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-poppins text-xl font-semibold mb-3 flex items-center gap-2">
                    <Heart className="h-5 w-5 text-primary" />
                    Catholic Traditions
                  </h3>
                  <p className="font-inter text-muted-foreground">
                    To maintain Catholic teachings and traditions as the foundation of our spiritual growth.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-poppins text-xl font-semibold mb-3 flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    Responsible Citizens
                  </h3>
                  <p className="font-inter text-muted-foreground">
                    To build responsible and productive citizens who will contribute positively to the future.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
