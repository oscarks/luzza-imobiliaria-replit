import { Link } from "wouter";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Bot, Calendar, BarChart3, ArrowRight, CheckCircle2, MessageSquare, Check, Quote } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/modern_glass_office_building_hero_background.png";
import robotImage from "@assets/generated_images/cute_3d_robot_character.png";
import testimonial1 from "@assets/generated_images/professional_headshot_of_a_female_real_estate_agent.png";
import testimonial2 from "@assets/generated_images/professional_headshot_of_a_male_agency_owner.png";
import testimonial3 from "@assets/generated_images/professional_headshot_of_a_young_male_broker.png";

export default function Home() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.2 } }
  };

  // Animation for the floating robot
  const floatAnimation = {
    animate: {
      y: [0, -15, 0],
      rotate: [0, 2, 0, -2, 0],
      transition: {
        duration: 4,
        repeat: Infinity
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 dark:bg-slate-900">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative min-h-[100vh] flex items-center pt-20 pb-0 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img 
              src={heroBg} 
              alt="Modern Office Building" 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Gradient Overlay for Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/30"></div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              <motion.div 
                className="lg:w-1/2 space-y-8 text-white"
                initial="hidden"
                animate="visible"
                variants={stagger}
              >
                <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white font-medium text-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                  </span>
                  AI-Powered Real Estate
                </motion.div>
                
                <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-heading font-bold tracking-tight leading-[1.1] drop-shadow-lg">
                  Automate Sales. <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Close More Deals.</span>
                </motion.h1>
                
                <motion.p variants={fadeIn} className="text-xl text-slate-200 max-w-lg leading-relaxed drop-shadow-md">
                  Luzza helps real estate agencies automate customer qualification, manage broker schedules, and track every opportunity with intelligent CRM.
                </motion.p>
                
                <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white border-none font-semibold rounded-full px-8 h-14 text-lg shadow-xl shadow-primary/20 hover:shadow-2xl hover:-translate-y-0.5 transition-all" data-testid="button-start-trial">
                    <Link href="/signup">
                      Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 font-semibold rounded-full px-8 h-14 text-lg" data-testid="button-book-demo">
                    Book Demo
                  </Button>
                </motion.div>
                
                <motion.div variants={fadeIn} className="pt-4 flex items-center gap-8 text-sm text-slate-300 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-accent" /> No credit card required
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-accent" /> 14-day free trial
                  </div>
                </motion.div>
              </motion.div>

              {/* 3D Robot Container */}
              <motion.div 
                className="lg:w-5/12 relative flex justify-center lg:justify-end"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <motion.div 
                  variants={floatAnimation}
                  animate="animate"
                  className="relative z-10"
                >
                  {/* Robot Image with Glow Effect */}
                  <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                    <div className="absolute inset-0 bg-blue-500/30 rounded-full blur-[60px] animate-pulse"></div>
                    <div className="relative overflow-hidden rounded-[2rem] border-4 border-white/20 shadow-2xl bg-white/5 backdrop-blur-sm">
                        <img 
                          src={robotImage} 
                          alt="AI Assistant Robot" 
                          className="w-full h-full object-cover"
                        />
                    </div>
                    
                    {/* Chat Bubble Interaction */}
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1, duration: 0.5 }}
                      className="absolute -left-12 top-10 bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-4 rounded-2xl rounded-tr-none shadow-xl border border-slate-100 dark:border-slate-700 max-w-[200px]"
                    >
                      <p className="text-sm font-medium">Hi! I found 3 new qualified leads for you today. 🚀</p>
                    </motion.div>

                    {/* Stats Card Interaction */}
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.5, duration: 0.5 }}
                      className="absolute -right-6 bottom-10 bg-white/90 backdrop-blur-md dark:bg-slate-800/90 p-4 rounded-xl shadow-xl border border-white/50 flex items-center gap-3"
                    >
                      <div className="bg-green-100 p-2 rounded-full">
                        <BarChart3 className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Conversion</p>
                        <p className="font-bold text-sm text-foreground">+24% This Week</p>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-slate-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                Everything you need to <span className="text-primary">scale</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Powerful tools designed specifically for modern real estate agencies to streamline operations and boost sales.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                <CardContent className="p-8">
                  <div className="h-12 w-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Bot className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Intelligent SDR</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    AI assistant that engages leads 24/7, qualifies their intent, and automatically routes high-value prospects to your best brokers.
                  </p>
                </CardContent>
              </Card>

              {/* Feature 2 */}
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                <CardContent className="p-8">
                  <div className="h-12 w-12 rounded-2xl bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Calendar className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Smart Calendars</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Seamlessly sync with Google Calendar. Manage multiple broker schedules and let clients book viewing slots directly.
                  </p>
                </CardContent>
              </Card>

              {/* Feature 3 */}
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
                <CardContent className="p-8">
                  <div className="h-12 w-12 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <BarChart3 className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Advanced CRM</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Track every interaction, visualize your sales pipeline, and never let a potential deal slip through the cracks again.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                Trusted by top <span className="text-primary">agencies</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                See how Luzza is transforming real estate businesses across the country.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-none shadow-sm hover:shadow-md transition-shadow h-full bg-card">
                <CardContent className="p-8 flex flex-col h-full">
                  <Quote className="h-8 w-8 text-primary/20 mb-6" />
                  <p className="text-muted-foreground mb-6 flex-grow leading-relaxed">
                    "Luzza's AI SDR has completely changed how we handle leads. We're booking 3x more appointments without hiring extra staff. It's like having a 24/7 sales team."
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <img src={testimonial1} alt="Sarah Jenkins" className="w-12 h-12 rounded-full object-cover border-2 border-primary/10" />
                    <div>
                      <p className="font-bold text-sm">Sarah Jenkins</p>
                      <p className="text-xs text-muted-foreground">Top Agent, Urban Living</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm hover:shadow-md transition-shadow h-full bg-card">
                <CardContent className="p-8 flex flex-col h-full">
                  <Quote className="h-8 w-8 text-primary/20 mb-6" />
                  <p className="text-muted-foreground mb-6 flex-grow leading-relaxed">
                    "The calendar sync feature is a lifesaver. No more double bookings or missed viewings. My brokers can focus on closing deals instead of managing schedules."
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <img src={testimonial2} alt="Michael Chen" className="w-12 h-12 rounded-full object-cover border-2 border-primary/10" />
                    <div>
                      <p className="font-bold text-sm">Michael Chen</p>
                      <p className="text-xs text-muted-foreground">Founder, Chen Realty Group</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm hover:shadow-md transition-shadow h-full bg-card">
                <CardContent className="p-8 flex flex-col h-full">
                  <Quote className="h-8 w-8 text-primary/20 mb-6" />
                  <p className="text-muted-foreground mb-6 flex-grow leading-relaxed">
                    "I was skeptical about another CRM, but Luzza is different. It actually helps me sell. The automated follow-ups have saved me countless hours every week."
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <img src={testimonial3} alt="David Ross" className="w-12 h-12 rounded-full object-cover border-2 border-primary/10" />
                    <div>
                      <p className="font-bold text-sm">David Ross</p>
                      <p className="text-xs text-muted-foreground">Senior Broker, Skyline Properties</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-24 bg-background relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                Simple, transparent <span className="text-primary">pricing</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Choose the plan that fits your agency size. No hidden fees.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Starter Plan */}
              <Card className="border shadow-sm hover:shadow-md transition-shadow relative bg-card">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">Starter</CardTitle>
                  <CardDescription>Perfect for solo brokers</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">$49</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary" /> 1 User Seat
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary" /> Basic CRM
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary" /> Calendar Sync
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary" /> 100 AI SDR Conversations
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">Get Started</Button>
                </CardFooter>
              </Card>

              {/* Professional Plan */}
              <Card className="border-primary border-2 shadow-xl relative bg-card scale-105 z-10">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">Professional</CardTitle>
                  <CardDescription>For growing teams</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">$99</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2 text-sm text-foreground font-medium">
                      <Check className="h-4 w-4 text-primary" /> Up to 5 User Seats
                    </li>
                    <li className="flex items-center gap-2 text-sm text-foreground font-medium">
                      <Check className="h-4 w-4 text-primary" /> Advanced CRM & Pipeline
                    </li>
                    <li className="flex items-center gap-2 text-sm text-foreground font-medium">
                      <Check className="h-4 w-4 text-primary" /> 2-Way Calendar Sync
                    </li>
                    <li className="flex items-center gap-2 text-sm text-foreground font-medium">
                      <Check className="h-4 w-4 text-primary" /> Unlimited AI SDR Conversations
                    </li>
                    <li className="flex items-center gap-2 text-sm text-foreground font-medium">
                      <Check className="h-4 w-4 text-primary" /> Performance Analytics
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-primary hover:bg-primary/90">Start Free Trial</Button>
                </CardFooter>
              </Card>

              {/* Agency Plan */}
              <Card className="border shadow-sm hover:shadow-md transition-shadow relative bg-card">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">Agency</CardTitle>
                  <CardDescription>For large organizations</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">$299</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary" /> Unlimited Seats
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary" /> Custom CRM Fields
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary" /> Priority Support
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary" /> API Access
                    </li>
                    <li className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-primary" /> White Labeling
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">Contact Sales</Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="bg-primary rounded-3xl p-12 md:p-20 text-center relative overflow-hidden">
              {/* Abstract shapes */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
              
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">
                  Ready to modernize your agency?
                </h2>
                <p className="text-primary-foreground/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                  Join hundreds of forward-thinking real estate teams using Luzza to close more deals with less effort.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold h-14 px-8 rounded-full text-lg">
                    Get Started Now
                  </Button>
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-bold h-14 px-8 rounded-full text-lg">
                    Contact Sales
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
