import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, FileText } from "lucide-react";

export default function Documentation() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-heading font-bold text-foreground mb-4">Documentation</h1>
          <p className="text-lg text-muted-foreground">IoT-Based Crop Health Monitoring System using Multisensor Data.</p>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Problem Description</h2>
            <p className="text-muted-foreground leading-relaxed">
              Traditional farming methods often lack precise data on soil and environmental conditions, leading to inefficient resource usage (water, fertilizer) and lower yields. Manual monitoring is labor-intensive and prone to errors. Early detection of crop diseases or stress is difficult without continuous monitoring.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Objectives</h2>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>Develop a real-time monitoring system using IoT sensors (ESP32).</li>
              <li>Implement NDVI image analysis for non-invasive plant health assessment.</li>
              <li>Create a centralized dashboard for data visualization and alerts.</li>
              <li>Provide historical data analysis to optimize farming practices.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Technology Stack</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader><CardTitle className="text-lg">Frontend</CardTitle></CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  React.js, Tailwind CSS, Recharts, Lucide Icons
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-lg">Backend</CardTitle></CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Node.js, Express.js, MongoDB (Mongoose), REST API
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-lg">IoT Hardware</CardTitle></CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  ESP32 Microcontroller, DHT11 (Temp/Hum), Capacitive Soil Moisture Sensor, LDR (Light)
                </CardContent>
              </Card>
              <Card>
                 <CardHeader><CardTitle className="text-lg">Key Features</CardTitle></CardHeader>
                 <CardContent className="text-sm text-muted-foreground">
                    Real-time Dashboard, NDVI Analysis, Alert System, Reporting
                 </CardContent>
              </Card>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Resources</h2>
            <div className="flex gap-4">
              <Button>
                <Github className="mr-2 w-4 h-4" /> View on GitHub
              </Button>
              <Button variant="outline">
                <FileText className="mr-2 w-4 h-4" /> Download Project PDF
              </Button>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
