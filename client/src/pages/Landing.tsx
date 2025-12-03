import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, Sprout, Database, BarChart3, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/futuristic_smart_farm_aerial_view.png";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navbar */}
      <header className="h-16 border-b bg-background/80 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto h-full flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Sprout className="w-6 h-6 text-primary" />
            <span className="font-heading font-bold text-xl">AgriSense</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/docs">
              <Button variant="ghost">Documentation</Button>
            </Link>
            <Link href="/dashboard">
              <Button>Go to Dashboard</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              IoT Crop Monitoring System
            </div>
            <h1 className="text-5xl md:text-6xl font-heading font-bold leading-tight mb-6">
              Smart Farming for a <span className="text-primary">Better Harvest</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              Real-time monitoring of crop health, soil moisture, and environmental conditions using advanced IoT sensors and NDVI analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="text-lg px-8 h-12">
                  Launch Dashboard <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/docs">
                <Button variant="outline" size="lg" className="text-lg px-8 h-12">
                  View System Docs
                </Button>
              </Link>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-blue-500/20 rounded-3xl blur-2xl"></div>
            <img 
              src={heroImage} 
              alt="Smart Farm Dashboard" 
              className="relative rounded-2xl shadow-2xl border border-border w-full object-cover aspect-video"
            />
          </motion.div>
        </div>
        
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent z-0"></div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4">Complete Crop Management</h2>
            <p className="text-muted-foreground">
              Our integrated system provides everything you need to monitor and optimize your crop yield from a single dashboard.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Activity} 
              title="Real-Time Monitoring" 
              desc="Live data from ESP32 sensors tracking Temperature, Humidity, and Soil Moisture."
            />
            <FeatureCard 
              icon={Sprout} 
              title="NDVI Analysis" 
              desc="Advanced image processing to detect plant stress levels and chlorophyll content."
            />
            <FeatureCard 
              icon={ShieldCheck} 
              title="Instant Alerts" 
              desc="Get notified immediately via Email or SMS when environmental conditions exceed thresholds."
            />
            <FeatureCard 
              icon={Database} 
              title="Historical Data" 
              desc="Store and analyze long-term trends with our robust MongoDB database integration."
            />
            <FeatureCard 
              icon={BarChart3} 
              title="Automated Reports" 
              desc="Weekly and monthly health reports generated automatically for better decision making."
            />
            <FeatureCard 
              icon={Database} 
              title="Sensor Management" 
              desc="Easily add, configure, and monitor the status of all your IoT sensor nodes."
            />
          </div>
        </div>
      </section>

      {/* System Architecture */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-heading font-bold mb-12">System Architecture</h2>
          <div className="max-w-4xl mx-auto bg-card border rounded-xl p-8 shadow-lg relative overflow-hidden">
             <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                <div className="p-4 border rounded bg-secondary/50">
                  <div className="font-bold mb-2">IoT Sensors</div>
                  <div className="text-xs text-muted-foreground">ESP32 + Sensors</div>
                </div>
                <ArrowRight className="hidden md:block mx-auto text-muted-foreground" />
                <div className="p-4 border rounded bg-secondary/50">
                  <div className="font-bold mb-2">Backend API</div>
                  <div className="text-xs text-muted-foreground">Node.js + Express</div>
                </div>
                <ArrowRight className="hidden md:block mx-auto text-muted-foreground" />
                <div className="p-4 border rounded bg-secondary/50">
                  <div className="font-bold mb-2">Dashboard</div>
                  <div className="text-xs text-muted-foreground">React + Tailwind</div>
                </div>
             </div>
             <div className="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-2 gap-4 max-w-lg mx-auto">
                <div className="p-2 border rounded bg-secondary/20 text-sm">
                  MongoDB Storage
                </div>
                <div className="p-2 border rounded bg-secondary/20 text-sm">
                  Image Processing (NDVI)
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <div className="bg-card p-6 rounded-xl border shadow-sm hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{desc}</p>
    </div>
  );
}
