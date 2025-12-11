import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Bot, Calendar, BarChart3, ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/modern_real_estate_technology_hero_background.png";

export default function Home() {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              <motion.div 
                className="lg:w-1/2 space-y-8"
                initial="hidden"
                animate="visible"
                variants={stagger}
              >
                <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent font-medium text-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                  </span>
                  AI-Powered Real Estate
                </motion.div>
                
                <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl font-heading font-bold tracking-tight text-foreground leading-[1.1]">
                  Automate Sales. <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Close More Deals.</span>
                </motion.h1>
                
                <motion.p variants={fadeIn} className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                  Luzza helps real estate agencies automate customer qualification, manage broker schedules, and track every opportunity with intelligent CRM.
                </motion.p>
                
                <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-8 h-12 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                    Start Free Trial <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5 font-semibold rounded-full px-8 h-12">
                    Book Demo
                  </Button>
                </motion.div>
                
                <motion.div variants={fadeIn} className="pt-4 flex items-center gap-8 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" /> No credit card required
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" /> 14-day free trial
                  </div>
                </motion.div>
              </motion.div>

              <motion.div 
                className="lg:w-1/2 relative"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20">
                   <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay z-10"></div>
                   <img 
                     src={heroImage} 
                     alt="Luzza Dashboard Interface" 
                     className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                   />
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 flex items-center gap-3 animate-bounce-slow">
                  <div className="bg-green-100 p-2 rounded-full">
                    <MessageSquare className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">New Lead Qualified</p>
                    <p className="font-bold text-sm">Meeting Scheduled</p>
                  </div>
                </div>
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
