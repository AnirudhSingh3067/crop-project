import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Upload, Scan, Download, RefreshCw } from "lucide-react";
import ndviImage from "@assets/generated_images/digital_leaf_analysis_interface.png";

export default function NDVI() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [threshold, setThreshold] = useState([0.6]);

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalyzed(true);
    }, 2000);
  };

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground">NDVI Image Analysis</h1>
        <p className="text-muted-foreground">Upload crop images to analyze plant health using Normalized Difference Vegetation Index.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Analysis Area */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle>Image Processor</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-video bg-black/5 rounded-lg overflow-hidden border-2 border-dashed border-muted-foreground/25 flex items-center justify-center group">
                <img 
                  src={ndviImage} 
                  alt="Crop Analysis" 
                  className={`w-full h-full object-cover transition-all duration-700 ${analyzed ? 'filter contrast-125 saturate-150' : 'filter grayscale-[20%]'}`}
                />
                
                {/* Analysis Overlay */}
                {analyzed && (
                  <div className="absolute inset-0 bg-gradient-to-tr from-red-500/30 via-transparent to-green-500/30 mix-blend-overlay animate-in fade-in duration-1000" />
                )}

                {/* Scanning Effect */}
                {isAnalyzing && (
                  <div className="absolute inset-0 z-10">
                    <div className="w-full h-1 bg-primary/80 shadow-[0_0_15px_rgba(34,197,94,0.8)] animate-[scan_2s_ease-in-out_infinite]" />
                    <div className="absolute inset-0 bg-primary/10 animate-pulse" />
                  </div>
                )}

                {!analyzed && !isAnalyzing && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="secondary">
                      <Upload className="mr-2 w-4 h-4" /> Change Image
                    </Button>
                  </div>
                )}
              </div>

              <div className="flex gap-4 mt-6">
                <Button 
                  size="lg" 
                  className="flex-1" 
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <RefreshCw className="mr-2 w-4 h-4 animate-spin" /> Processing...
                    </>
                  ) : (
                    <>
                      <Scan className="mr-2 w-4 h-4" /> Analyze Image
                    </>
                  )}
                </Button>
                {analyzed && (
                  <Button variant="outline" size="lg">
                    <Download className="mr-2 w-4 h-4" /> Save Report
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-red-500/10 p-4 rounded-lg border border-red-500/20 text-center">
              <div className="text-2xl font-bold text-red-600">12%</div>
              <div className="text-xs text-muted-foreground">Stressed Area</div>
            </div>
            <div className="bg-yellow-500/10 p-4 rounded-lg border border-yellow-500/20 text-center">
              <div className="text-2xl font-bold text-yellow-600">28%</div>
              <div className="text-xs text-muted-foreground">Moderate Health</div>
            </div>
            <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/20 text-center">
              <div className="text-2xl font-bold text-green-600">60%</div>
              <div className="text-xs text-muted-foreground">Healthy Area</div>
            </div>
          </div>
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Analysis Settings</CardTitle>
              <CardDescription>Adjust NDVI sensitivity thresholds</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Health Threshold</span>
                  <span className="font-bold">{threshold[0]}</span>
                </div>
                <Slider 
                  value={threshold} 
                  onValueChange={setThreshold} 
                  max={1} 
                  step={0.01} 
                />
                <p className="text-xs text-muted-foreground">
                  Values above {threshold[0]} are considered healthy vegetation.
                </p>
              </div>

              <div className="pt-4 border-t">
                 <h4 className="font-medium mb-2 text-sm">Legend</h4>
                 <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                       <div className="w-3 h-3 rounded-full bg-green-500" />
                       <span>Healthy (High Chlorophyll)</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="w-3 h-3 rounded-full bg-yellow-500" />
                       <span>Moderate (Early Stress)</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="w-3 h-3 rounded-full bg-red-500" />
                       <span>Stressed (Water/Nutrient deficient)</span>
                    </div>
                 </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
               <CardTitle>Recent Scans</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                     <div key={i} className="flex items-center gap-3 p-2 rounded hover:bg-secondary/50 cursor-pointer">
                        <div className="w-10 h-10 bg-muted rounded overflow-hidden">
                           <img src={ndviImage} className="w-full h-full object-cover opacity-50" />
                        </div>
                        <div className="flex-1">
                           <div className="text-sm font-medium">Scan_00{i}.jpg</div>
                           <div className="text-xs text-muted-foreground">Yesterday, 14:30</div>
                        </div>
                     </div>
                  ))}
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
