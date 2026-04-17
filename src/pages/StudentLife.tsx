import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useVlogs } from "@/hooks/useVlogs";
import { useSiteContent } from "@/hooks/useSiteContent";
import { Skeleton } from "@/components/ui/skeleton";
import { Play, Calendar, Music, Trophy, Users, Palette, Book } from "lucide-react";
import { motion } from "framer-motion";

const CATEGORIES = ["all", "events", "lessons", "announcements", "activities", "general"];

// YouTube/Video ID extraction logic (omitted for brevity in replacement but kept in actual implementation)
const getYouTubeId = (url: string): string | null => {
  const patterns = [
    /(?:youtube\.com\/watch\?v=)([^&\s]+)/,
    /(?:youtu\.be\/)([^?\s]+)/,
    /(?:youtube\.com\/embed\/)([^?\s]+)/,
    /(?:youtube\.com\/shorts\/)([^?\s]+)/,
    /(?:youtube\.com\/v\/)([^?\s]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
};

const getVimeoId = (url: string): string | null => {
  const match = url.match(/(?:vimeo\.com\/)(\d+)/);
  return match ? match[1] : null;
};

const StudentLife = () => {
  const { vlogs, loading } = useVlogs();
  const { getContent } = useSiteContent("student_life");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedVlog, setSelectedVlog] = useState<{ title: string; url: string } | null>(null);
  const [vimeoThumbnails, setVimeoThumbnails] = useState<Record<string, string>>({});

  const filteredVlogs = selectedCategory === "all" 
    ? vlogs 
    : vlogs.filter(vlog => vlog.category === selectedCategory);

  const coCurricular = [
    {
      title: "Sports & Athletics",
      description: "Our pupils participate in football, netball, athletics, and swimming. We emphasize teamwork, discipline, and physical fitness.",
      icon: <Trophy className="h-8 w-8 text-primary" />,
      color: "border-primary"
    },
    {
      title: "Music, Dance & Drama",
      description: "A vibrant department where pupils express their creativity through traditional dance, choir, and annual school concerts.",
      icon: <Music className="h-8 w-8 text-accent" />,
      color: "border-accent"
    },
    {
      title: "Clubs & Societies",
      description: "Including Debating Club, Scouting, Red Cross, and various religious clubs that build leadership and social skills.",
      icon: <Users className="h-8 w-8 text-primary" />,
      color: "border-primary"
    },
    {
      title: "Religious Formation",
      description: "Catholic clubs and catechism classes that nurture the spiritual growth of our pupils according to our motto: Study and Pray.",
      icon: <Book className="h-8 w-8 text-accent" />,
      color: "border-accent"
    }
  ];

  const getVideoEmbedUrl = (url: string) => {
    const ytId = getYouTubeId(url);
    if (ytId) return `https://www.youtube.com/embed/${ytId}`;
    return url;
  };

  const getVideoThumbnail = (url: string, customThumbnail?: string | null) => {
    if (customThumbnail) return customThumbnail;
    const ytId = getYouTubeId(url);
    if (ytId) return `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
    return null;
  };

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary to-primary/90 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-poppins text-4xl md:text-5xl font-bold mb-4"
          >
            Student Life at St. Kizito
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-inter text-lg max-w-2xl mx-auto"
          >
            Nurturing talents and building character through a rich variety of co-curricular activities and spiritual formation.
          </motion.p>
        </div>
      </section>

      {/* Co-Curricular Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-3xl font-bold mb-4">Beyond the Classroom</h2>
            <p className="font-inter text-muted-foreground max-w-2xl mx-auto">
              We believe in a holistic education that develops the mind, body, and soul.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coCurricular.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className={`h-full border-t-4 ${item.color} hover:shadow-lg transition-shadow`}>
                  <CardHeader>
                    <div className="mb-4">{item.icon}</div>
                    <CardTitle className="font-poppins text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-inter text-muted-foreground text-sm">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vlogs Section Title */}
      <section className="pt-16 pb-8 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-poppins text-3xl font-bold mb-4">Our Moments in Video</h2>
          <p className="font-inter text-muted-foreground mb-8">
            Watch highlights from our school events and activities.
          </p>
          
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="font-inter capitalize"
              >
                {category}
              </Button>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-72 rounded-lg" />
              ))}
            </div>
          ) : filteredVlogs.length === 0 ? (
            <div className="text-center py-12">
              <p className="font-inter text-muted-foreground italic">
                Video gallery is being updated.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVlogs.map((vlog, index) => (
                <motion.div
                  key={vlog.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card 
                    className="overflow-hidden cursor-pointer group hover:shadow-xl transition-all"
                    onClick={() => setSelectedVlog({ title: vlog.title, url: vlog.video_url })}
                  >
                    <CardContent className="p-0">
                      <div className="relative">
                        {getVideoThumbnail(vlog.video_url, vlog.thumbnail_url) ? (
                          <img
                            src={getVideoThumbnail(vlog.video_url, vlog.thumbnail_url)!}
                            alt={vlog.title}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-48 bg-muted flex items-center justify-center">
                            <Play className="h-12 w-12 text-muted-foreground opacity-30" />
                          </div>
                        )}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                            <Play className="h-6 w-6 text-primary ml-1" />
                          </div>
                        </div>
                      </div>
                      <div className="p-4 text-left">
                        <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase rounded mb-2">
                          {vlog.category}
                        </span>
                        <h3 className="font-poppins font-semibold text-lg mb-2 line-clamp-1">
                          {vlog.title}
                        </h3>
                        <div className="flex items-center text-[10px] text-muted-foreground font-inter">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(vlog.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Video Modal */}
      <Dialog open={!!selectedVlog} onOpenChange={() => setSelectedVlog(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden border-none bg-black">
          <DialogHeader className="p-4 bg-white">
            <DialogTitle className="font-poppins text-lg">{selectedVlog?.title}</DialogTitle>
          </DialogHeader>
          <div className="aspect-video w-full">
            {selectedVlog && (
              <iframe
                src={getVideoEmbedUrl(selectedVlog.url)}
                title={selectedVlog.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
};

export default StudentLife;
