import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Award, Heart } from "lucide-react";
import { lazy, Suspense } from "react";
const Hero3D = lazy(() => import("@/components/Hero3D"));
const HeroSlideshow = lazy(() => import("@/components/HeroSlideshow"));
const Card3D = lazy(() => import("@/components/Card3D"));
import { motion } from "framer-motion";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Link } from "react-router-dom";

const Home = () => {
  const { getContent, loading } = useSiteContent("home");

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        {/* Slideshow Background */}
        <Suspense fallback={<div className="absolute inset-0 bg-muted animate-pulse" />}>
          <HeroSlideshow fallbackImage={getContent("hero", "background_image", "")} />
        </Suspense>
        
        {/* Transparent Overlay */}
        <div className="absolute inset-0 bg-transparent z-10" />
        
        <Suspense fallback={null}>
          <Hero3D />
        </Suspense>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white"
        >
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ 
              opacity: {
                times: [0, 0.1, 0.8, 1],
                duration: 4,
                delay: 0.2
              },
              scale: { duration: 0.6, delay: 0.2 }
            }}
            className="font-poppins text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
          >
            {getContent("hero", "title", "St. Kizito Primary School Bugolobi")}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="font-inter text-lg md:text-xl mb-4 max-w-2xl mx-auto"
          >
            {getContent("hero", "subtitle", "Nurturing responsible citizens through faith and excellence.")}
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="font-serif text-xl md:text-2xl mb-8 italic text-accent font-bold"
          >
            Motto: "Study and Pray"
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/admissions">
              <Button size="lg" variant="secondary" className="font-inter font-semibold hover:scale-105 transition-transform bg-accent text-accent-foreground hover:bg-accent/90 border-none">
                {getContent("hero", "button1_text", "Apply Now")}
              </Button>
            </Link>
            <Link to="/about">
              <Button size="lg" variant="outline" className="font-inter font-semibold hover:scale-105 transition-transform bg-white/10 text-white border-white hover:bg-white hover:text-primary">
                {getContent("hero", "button2_text", "Learn More")}
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* About Snippet */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-foreground mb-6">
              {getContent("about_snippet", "title", "A Legacy of Catholic Excellence")}
            </h2>
            <p className="font-inter text-lg text-muted-foreground mb-8 text-justify md:text-center">
              {getContent("about_snippet", "description", "St. Kizito Primary School Bugolobi is a Catholic-founded mixed primary school located along Port Bell Road in Kampala, Uganda. Established in 1987 by Our Lady of Africa Parish, the school provides quality education rooted in Christian values, discipline, and academic excellence. We prepare pupils to grow intellectually, morally, socially, and spiritually while nurturing responsible citizens for the future.")}
            </p>
            <Link to="/about">
              <Button variant="default" className="font-inter">
                View School History
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-center mb-12">
            {getContent("why_choose", "title", "Our Core Highlights")}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <Suspense fallback={<Card className="h-full animate-pulse" />}>
              <Card3D>
                <Card className="border-2 hover:border-primary transition-colors h-full">
                  <CardContent className="pt-6 text-center">
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <Award className="h-6 w-6 text-primary" />
                    </motion.div>
                    <h3 className="font-poppins text-lg font-semibold mb-2">
                      {getContent("why_choose", "card1_title", "Founded in 1987")}
                    </h3>
                    <p className="font-inter text-xs text-muted-foreground">
                      Over 35 years of educational heritage.
                    </p>
                  </CardContent>
                </Card>
              </Card3D>
            </Suspense>

            <Suspense fallback={<Card className="h-full animate-pulse" />}>
              <Card3D>
                <Card className="border-2 hover:border-accent transition-colors h-full">
                  <CardContent className="pt-6 text-center">
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <Heart className="h-6 w-6 text-accent" />
                    </motion.div>
                    <h3 className="font-poppins text-lg font-semibold mb-2">
                      {getContent("why_choose", "card2_title", "Catholic-Based")}
                    </h3>
                    <p className="font-inter text-xs text-muted-foreground">
                      Guided by the teachings of the Catholic Church.
                    </p>
                  </CardContent>
                </Card>
              </Card3D>
            </Suspense>

            <Suspense fallback={<Card className="h-full animate-pulse" />}>
              <Card3D>
                <Card className="border-2 hover:border-primary transition-colors h-full">
                  <CardContent className="pt-6 text-center">
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <Users className="h-6 w-6 text-primary" />
                    </motion.div>
                    <h3 className="font-poppins text-lg font-semibold mb-2">
                      {getContent("why_choose", "card3_title", "Moral Development")}
                    </h3>
                    <p className="font-inter text-xs text-muted-foreground">
                      Nurturing discipline and strong values.
                    </p>
                  </CardContent>
                </Card>
              </Card3D>
            </Suspense>

            <Suspense fallback={<Card className="h-full animate-pulse" />}>
              <Card3D>
                <Card className="border-2 hover:border-accent transition-colors h-full">
                  <CardContent className="pt-6 text-center">
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <BookOpen className="h-6 w-6 text-accent" />
                    </motion.div>
                    <h3 className="font-poppins text-lg font-semibold mb-2">
                      {getContent("why_choose", "card4_title", "Academic Excellence")}
                    </h3>
                    <p className="font-inter text-xs text-muted-foreground">
                      Consistently high performance in UNEB exams.
                    </p>
                  </CardContent>
                </Card>
              </Card3D>
            </Suspense>

            <Suspense fallback={<Card className="h-full animate-pulse" />}>
              <Card3D>
                <Card className="border-2 hover:border-primary transition-colors h-full">
                  <CardContent className="pt-6 text-center">
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <Heart className="h-6 w-6 text-primary" />
                    </motion.div>
                    <h3 className="font-poppins text-lg font-semibold mb-2">
                      {getContent("why_choose", "card5_title", "Holistic Growth")}
                    </h3>
                    <p className="font-inter text-xs text-muted-foreground">
                      Developing intellectual, physical, and social abilities.
                    </p>
                  </CardContent>
                </Card>
              </Card3D>
            </Suspense>
          </div>
        </div>
      </section>

      {/* Academics Preview */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-center mb-12">
            {getContent("programs", "title", "Academic Programs")}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Suspense fallback={<Card className="h-full animate-pulse" />}>
                <Card3D>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full border-t-4 border-primary">
                    <CardContent className="p-6">
                      <h3 className="font-poppins text-2xl font-semibold mb-3">
                        {getContent("programs", "lower_title", "Lower Primary")}
                      </h3>
                      <p className="font-inter text-muted-foreground mb-4">
                        Primary 1 through Primary 3. Focusing on literacy, numeracy, and foundational life skills.
                      </p>
                      <Link to="/academics">
                        <Button variant="outline" className="font-inter hover:scale-105 transition-transform">
                          View Curriculum
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </Card3D>
              </Suspense>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Suspense fallback={<Card className="h-full animate-pulse" />}>
                <Card3D>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full border-t-4 border-accent">
                    <CardContent className="p-6">
                      <h3 className="font-poppins text-2xl font-semibold mb-3">
                        {getContent("programs", "upper_title", "Upper Primary")}
                      </h3>
                      <p className="font-inter text-muted-foreground mb-4">
                        Primary 4 through Primary 7. Intensive preparation for PLE with balanced co-curricular activities.
                      </p>
                      <Link to="/academics">
                        <Button variant="outline" className="font-inter hover:scale-105 transition-transform">
                          View Curriculum
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </Card3D>
              </Suspense>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Suspense fallback={<Card className="h-full animate-pulse" />}>
                <Card3D>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full border-t-4 border-primary">
                    <CardContent className="p-6">
                      <h3 className="font-poppins text-2xl font-semibold mb-3">
                        {getContent("programs", "religious_title", "Religious Formation")}
                      </h3>
                      <p className="font-inter text-muted-foreground mb-4">
                        Catholic Catechism classes and spiritual guidance for holistic moral development.
                      </p>
                      <Link to="/academics">
                        <Button variant="outline" className="font-inter hover:scale-105 transition-transform">
                          Learn More
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </Card3D>
              </Suspense>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/90 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold mb-6">
            {getContent("cta", "title", "Apply Today for the Next Intake")}
          </h2>
          <p className="font-inter text-lg mb-8 max-w-2xl mx-auto">
            {getContent("cta", "description", "Join a community dedicated to academic excellence and moral integrity. We are now accepting admissions.")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/admissions">
              <Button size="lg" variant="secondary" className="font-inter font-semibold bg-accent text-accent-foreground hover:bg-accent/90 border-none">
                Start Enrollment
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="font-inter font-semibold bg-white/10 text-white border-white hover:bg-white hover:text-primary">
                Contact Office
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
