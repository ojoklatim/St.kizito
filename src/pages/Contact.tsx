import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Loader2 } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useContactSubmissions } from "@/hooks/useContactSubmissions";
import { useSchoolLocations } from "@/hooks/useSchoolLocations";

const Contact = () => {
  const { getContent } = useSiteContent("contact");
  const { submitContact } = useContactSubmissions();
  const { locations, loading: locationsLoading } = useSchoolLocations();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await submitContact(formData);
    if (result.success) {
      setFormData({
        full_name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }
    setIsSubmitting(false);
  };

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/90 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-poppins text-4xl md:text-5xl font-bold mb-6">
              {getContent("hero", "title", "Contact Us")}
            </h1>
            <p className="font-inter text-lg">
              {getContent("hero", "subtitle", "We'd love to hear from you! Reach out for inquiries, admissions, or any feedback.")}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info and Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-6">
              <div>
                <h2 className="font-poppins text-3xl font-bold mb-6">
                  Get In Touch
                </h2>
                <p className="font-inter text-muted-foreground mb-8">
                  Whether you're interested in enrollment, have questions about our curriculum, or want to learn more about our school, our team is ready to assist you.
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="font-poppins text-xl">
                    Main Office
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-inter font-medium">Physical Address</p>
                      <p className="font-inter text-sm text-muted-foreground">
                        Along Port Bell Road, Nakawa Division, Bugolobi, Kampala, Uganda
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-inter font-medium">Postal Address</p>
                      <p className="font-inter text-sm text-muted-foreground">
                        P.O. Box 6562, Kampala, Uganda
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-inter font-medium">Phone</p>
                      <p className="font-inter text-sm text-muted-foreground">
                        +256 414 221191
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-inter font-medium">Email</p>
                      <p className="font-inter text-sm text-muted-foreground">
                        info@stkizitoprimary.sc.ug
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Office Hours */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-poppins text-xl flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Office Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-inter text-muted-foreground">
                    Monday - Friday: 8:00 AM - 5:00 PM
                  </p>
                  <p className="font-inter text-muted-foreground">
                    Saturday: 9:00 AM - 1:00 PM
                  </p>
                  <p className="font-inter text-muted-foreground">
                    Sunday: Closed
                  </p>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card>
                <CardHeader>
                  <CardTitle className="font-poppins text-xl">Follow Our Journey</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors" aria-label="Facebook">
                      <Facebook className="h-5 w-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors" aria-label="Instagram">
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors" aria-label="YouTube">
                      <Youtube className="h-5 w-5" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="font-poppins text-2xl">
                    Send Us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="font-inter">Full Name *</Label>
                      <Input
                        id="name"
                        placeholder="Your Name"
                        required
                        value={formData.full_name}
                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-inter">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="font-inter">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+256 XXX XXXXXX"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject" className="font-inter">Subject *</Label>
                      <Input
                        id="subject"
                        placeholder="e.g. Admission Inquiry"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="font-inter">Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="How can we help you?"
                        rows={6}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full font-inter font-semibold bg-primary hover:bg-primary/90" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </Button>

                    <p className="font-inter text-xs text-center text-muted-foreground">
                      We'll respond to your message as soon as possible.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Maps Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-center mb-12">
            Find Us In Bugolobi
          </h2>

          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-0">
                <div className="bg-muted rounded-lg h-96 flex flex-col items-center justify-center text-center p-8">
                  <MapPin className="h-12 w-12 text-primary mb-4" />
                  <h3 className="font-poppins text-2xl font-bold mb-2">Google Maps View</h3>
                  <p className="font-inter text-muted-foreground mb-6 max-w-md">
                    We are located along Port Bell Road in Bugolobi, Nakawa Division.
                  </p>
                  <a 
                    href="https://www.google.com/maps/search/St.+Kizito+Primary+School+Bugolobi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Button className="font-inter">
                      Open in Google Maps
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
