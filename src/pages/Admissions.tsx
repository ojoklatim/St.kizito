import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useAdmissionApplications } from "@/hooks/useAdmissionApplications";
import { useSchoolLocations } from "@/hooks/useSchoolLocations";
import { Link } from "react-router-dom";

const Admissions = () => {
  const { getContent } = useSiteContent("admissions");
  const { submitApplication } = useAdmissionApplications();
  const { locations } = useSchoolLocations();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    parent_name: "",
    phone: "",
    email: "",
    child_name: "",
    child_age: "",
    program: "",
    preferred_campus: "",
    additional_info: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await submitApplication({
      ...formData,
      child_age: parseInt(formData.child_age),
    });
    if (result.success) {
      setFormData({
        parent_name: "",
        phone: "",
        email: "",
        child_name: "",
        child_age: "",
        program: "",
        preferred_campus: "",
        additional_info: "",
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
              {getContent("hero", "title", "Admissions")}
            </h1>
            <p className="font-inter text-lg">
              {getContent("hero", "subtitle", "Join the St. Kizito Primary School family - Nurturing faith, discipline, and academic excellence.")}
            </p>
          </div>
        </div>
      </section>

      {/* Enrollment Process */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold text-center mb-12">
            {getContent("process", "title", "Admission Process")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  1
                </div>
                <h3 className="font-poppins text-lg font-semibold mb-2">
                  Visit Office
                </h3>
                <p className="font-inter text-sm text-muted-foreground">
                  Visit the school office along Port Bell Road to pick up an admission form.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  2
                </div>
                <h3 className="font-poppins text-lg font-semibold mb-2">
                  Submit Documents
                </h3>
                <p className="font-inter text-sm text-muted-foreground">
                  Return the completed form with all required supporting documents.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  3
                </div>
                <h3 className="font-poppins text-lg font-semibold mb-2">
                  Assessment
                </h3>
                <p className="font-inter text-sm text-muted-foreground">
                  The child may undergo a brief interview or assessment for placement.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  4
                </div>
                <h3 className="font-poppins text-lg font-semibold mb-2">
                  Enrollment
                </h3>
                <p className="font-inter text-sm text-muted-foreground">
                  Pay the required fees to secure the vacancy and receive enrollment package.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-center mb-12">
              Admission Requirements
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-poppins text-xl">
                    Required Documents
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="font-inter text-muted-foreground">
                      Completed Admission Form
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="font-inter text-muted-foreground">
                      Copy of Child's Birth Certificate
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="font-inter text-muted-foreground">
                      Report card from previous school (where applicable)
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <p className="font-inter text-muted-foreground">
                      Two (2) recent passport size photos of the child
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary text-white">
                <CardHeader>
                  <CardTitle className="font-poppins text-xl">
                    Important Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="font-inter">
                    Admission is open to all children regardless of background, provided they meet our academic and moral standards.
                  </p>
                  <div className="p-4 bg-white/10 rounded-lg">
                    <p className="font-inter font-bold mb-1">Fee Payment:</p>
                    <p className="font-inter text-sm">
                      All fees must be paid through the bank or approved digital channels. The school does not accept cash at the office.
                    </p>
                  </div>
                  <p className="font-inter text-sm italic opacity-80">
                    * Vacancies are subject to availability in each class.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-center mb-4">
              Online Inquiry
            </h2>
            <p className="font-inter text-center text-muted-foreground mb-12">
              Interested in joining? Send us an inquiry and our team will get back to you.
            </p>

            <Card>
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="parentName" className="font-inter">Parent/Guardian Name *</Label>
                      <Input
                        id="parentName"
                        placeholder="Full Name"
                        required
                        value={formData.parent_name}
                        onChange={(e) => setFormData({ ...formData, parent_name: e.target.value })}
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="childName" className="font-inter">Child's Name *</Label>
                      <Input
                        id="childName"
                        placeholder="Child's Full Name"
                        required
                        value={formData.child_name}
                        onChange={(e) => setFormData({ ...formData, child_name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="program" className="font-inter">Class of Interest *</Label>
                      <Select
                        value={formData.program}
                        onValueChange={(value) => setFormData({ ...formData, program: value })}
                        required
                      >
                        <SelectTrigger id="program">
                          <SelectValue placeholder="Select class" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="p1">Primary 1</SelectItem>
                          <SelectItem value="p2">Primary 2</SelectItem>
                          <SelectItem value="p3">Primary 3</SelectItem>
                          <SelectItem value="p4">Primary 4</SelectItem>
                          <SelectItem value="p5">Primary 5</SelectItem>
                          <SelectItem value="p6">Primary 6</SelectItem>
                          <SelectItem value="p7">Primary 7</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="font-inter">Additional Information</Label>
                    <Textarea
                      id="message"
                      placeholder="Any specific questions or details?"
                      rows={4}
                      value={formData.additional_info}
                      onChange={(e) => setFormData({ ...formData, additional_info: e.target.value })}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full font-inter font-semibold bg-primary hover:bg-primary/90" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Send Inquiry"
                    )}
                  </Button>

                  <p className="font-inter text-xs text-center text-muted-foreground">
                    By submitting this form, you agree to be contacted by St. Kizito Primary School regarding your inquiry
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-poppins text-3xl md:text-4xl font-bold mb-6">
            Still Have Questions?
          </h2>
          <p className="font-inter text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our admissions team is happy to assist you. Contact us directly or visit the school for a guided tour.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="font-inter w-full sm:w-auto">
                Go to Contact Page
              </Button>
            </Link>
            <a href="tel:+256414221191">
              <Button size="lg" variant="outline" className="font-inter w-full sm:w-auto">
                Call Us Now
              </Button>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Admissions;
