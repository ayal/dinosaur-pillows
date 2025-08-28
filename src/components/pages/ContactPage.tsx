import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Mail, Phone, Clock, MapPin } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="bg-background min-h-screen">
      {/* Header Section */}
      <section className="bg-primary py-24">
        <div className="max-w-[120rem] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
              Get in Touch
            </h1>
            <p className="font-paragraph text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Have questions about our dinosaur collection? We'd love to hear from you! Reach out and let's make bedtime magical for your little paleontologist.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="max-w-[120rem] mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="border-subtleborder">
              <CardHeader>
                <CardTitle className="font-heading text-2xl text-darktext">
                  Send us a Message
                </CardTitle>
                <p className="font-paragraph text-base text-darktext/80">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-secondary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-darktext mb-2">
                      Message Sent!
                    </h3>
                    <p className="font-paragraph text-base text-darktext/80">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="font-paragraph text-sm font-medium text-darktext">
                          Name *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="mt-1 border-subtleborder focus:border-secondary"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="font-paragraph text-sm font-medium text-darktext">
                          Email *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="mt-1 border-subtleborder focus:border-secondary"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="subject" className="font-paragraph text-sm font-medium text-darktext">
                        Subject *
                      </Label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="mt-1 border-subtleborder focus:border-secondary"
                        placeholder="What's this about?"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="message" className="font-paragraph text-sm font-medium text-darktext">
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className="mt-1 border-subtleborder focus:border-secondary resize-none"
                        placeholder="Tell us about your inquiry, which products you're interested in, or any questions you have..."
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 font-paragraph"
                    >
                      Send Message
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-heading text-3xl font-bold text-darktext mb-6">
                Contact Information
              </h2>
              <p className="font-paragraph text-lg text-darktext/80 leading-relaxed mb-8">
                We're here to help make your child's bedtime dreams come true. Whether you have questions about our products, need sizing help, or want to learn more about our materials, don't hesitate to reach out.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-darktext mb-1">
                    Email Us
                  </h3>
                  <p className="font-paragraph text-base text-darktext/80">
                    hello@dinocomfort.com
                  </p>
                  <p className="font-paragraph text-sm text-darktext/60 mt-1">
                    We typically respond within 24 hours
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-darktext mb-1">
                    Call Us
                  </h3>
                  <p className="font-paragraph text-base text-darktext/80">
                    (555) 123-DINO
                  </p>
                  <p className="font-paragraph text-sm text-darktext/60 mt-1">
                    Monday - Friday, 9AM - 6PM EST
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-darktext mb-1">
                    Business Hours
                  </h3>
                  <div className="font-paragraph text-base text-darktext/80 space-y-1">
                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p>Saturday: 10:00 AM - 4:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-darktext mb-1">
                    Location
                  </h3>
                  <p className="font-paragraph text-base text-darktext/80">
                    123 Prehistoric Lane<br />
                    Fossil Valley, NY 12345<br />
                    United States
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="bg-mutedolive/5 rounded-2xl p-8">
              <h3 className="font-heading text-xl font-semibold text-darktext mb-4">
                Quick Questions?
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-paragraph text-base font-medium text-darktext mb-1">
                    What materials are used?
                  </h4>
                  <p className="font-paragraph text-sm text-darktext/80">
                    All our products are made from hypoallergenic, soft cotton blends that are safe for children and machine washable.
                  </p>
                </div>
                <div>
                  <h4 className="font-paragraph text-base font-medium text-darktext mb-1">
                    What sizes are available?
                  </h4>
                  <p className="font-paragraph text-sm text-darktext/80">
                    Our pillows come in standard and toddler sizes, while blankets are available in throw and twin sizes.
                  </p>
                </div>
                <div>
                  <h4 className="font-paragraph text-base font-medium text-darktext mb-1">
                    Do you offer custom designs?
                  </h4>
                  <p className="font-paragraph text-sm text-darktext/80">
                    We occasionally offer custom designs for special orders. Contact us to discuss your specific needs.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}