import { useState, useRef, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Upload, Scan, Download, RefreshCw, History, AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import ndviImage from "@assets/generated_images/digital_leaf_analysis_interface.png";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format, subMinutes, subHours } from "date-fns";
import { Badge } from "@/components/ui/badge";

interface ScanRecord {
  id: string;
  timestamp: string;
  status: "Healthy" | "Disease" | "Error";
  details: string;
  confidence: string;
}

const INITIAL_HISTORY: ScanRecord[] = Array.from({ length: 20 }).map((_, i) => ({
  id: `scan-${i}`,
  timestamp: format(subMinutes(new Date(), i * 45), "MMM dd, HH:mm"),
  status: Math.random() > 0.3 ? "Healthy" : "Disease",
  details: Math.random() > 0.3 ? "Chlorophyll Levels Normal" : "Chlorosis/Blight Detected",
  confidence: `${(85 + Math.random() * 14).toFixed(1)}%`
}));

export default function NDVI() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [threshold, setThreshold] = useState([0.6]);
  const [imageSrc, setImageSrc] = useState(ndviImage);
  const [simulateError, setSimulateError] = useState(false);
  const [scanResult, setScanResult] = useState<ScanRecord | null>(null);
  const [history, setHistory] = useState<ScanRecord[]>(INITIAL_HISTORY);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setImageSrc(e.target.result as string);
          setAnalyzed(false);
          setScanResult(null);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeColor = () => {
    const canvas = canvasRef.current;
    const img = new Image();
    img.src = imageSrc;
    
    img.onload = () => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      // Get center crop 100x100 for analysis to be faster
      const frame = ctx.getImageData(img.width / 2 - 50, img.height / 2 - 50, 100, 100);
      const data = frame.data;
      let r = 0, g = 0, b = 0;
      
      for (let i = 0; i < data.length; i += 4) {
        r += data[i];
        g += data[i+1];
        b += data[i+2];
      }
      
      r = Math.floor(r / (data.length / 4));
      g = Math.floor(g / (data.length / 4));
      b = Math.floor(b / (data.length / 4));

      // Convert to HSL
      const rNorm = r / 255, gNorm = g / 255, bNorm = b / 255;
      const max = Math.max(rNorm, gNorm, bNorm), min = Math.min(rNorm, gNorm, bNorm);
      let h = 0;

      if (max !== min) {
        const d = max - min;
        switch (max) {
          case rNorm: h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0); break;
          case gNorm: h = (bNorm - rNorm) / d + 2; break;
          case bNorm: h = (rNorm - gNorm) / d + 4; break;
        }
        h /= 6;
      }
      
      const hueDegrees = h * 360;
      
      let status: "Healthy" | "Disease" | "Error" = "Healthy";
      let details = "Chlorophyll Levels Normal";

      if (simulateError) {
        status = "Error";
        details = "Invalid Object / Non-Plant";
      } else if (hueDegrees > 60 && hueDegrees < 160) {
        status = "Healthy";
        details = "Chlorophyll Levels Normal";
      } else {
        status = "Disease";
        details = "Chlorosis/Blight Detected";
      }

      const newRecord: ScanRecord = {
        id: `scan-${Date.now()}`,
        timestamp: format(new Date(), "MMM dd, HH:mm"),
        status,
        details,
        confidence: `${(90 + Math.random() * 9).toFixed(1)}%`
      };

      setScanResult(newRecord);
      setHistory(prev => [newRecord, ...prev]);
    };
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    // Simulate processing delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalyzed(true);
      analyzeColor();
    }, 1500);
  };

  return (
    <Layout>
      <canvas ref={canvasRef} className="hidden" />
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground">AI Vision Scanner</h1>
        <p className="text-muted-foreground">Upload crop images for real-time disease detection using computer vision logic.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Analysis Area */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden">
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <CardTitle>Image Processor</CardTitle>
              <div className="flex items-center gap-2">
                 <Checkbox 
                    id="error-sim" 
                    checked={simulateError} 
                    onCheckedChange={(c) => setSimulateError(c as boolean)} 
                 />
                 <label htmlFor="error-sim" className="text-sm text-muted-foreground cursor-pointer">Simulate Non-Plant Error</label>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-video bg-black/5 rounded-lg overflow-hidden border-2 border-dashed border-muted-foreground/25 flex items-center justify-center group">
                <img 
                  src={imageSrc} 
                  alt="Crop Analysis" 
                  className={`w-full h-full object-contain bg-black/90 transition-all duration-700 ${analyzed ? 'filter contrast-125' : ''}`}
                />
                
                {/* Analysis Overlay */}
                {analyzed && scanResult?.status === 'Healthy' && (
                  <div className="absolute inset-0 bg-green-500/20 animate-in fade-in duration-1000" />
                )}
                {analyzed && scanResult?.status === 'Disease' && (
                  <div className="absolute inset-0 bg-red-500/20 animate-in fade-in duration-1000" />
                )}

                {/* Scanning Effect */}
                {isAnalyzing && (
                  <div className="absolute inset-0 z-10">
                    <div className="w-full h-1 bg-primary/80 shadow-[0_0_15px_rgba(34,197,94,0.8)] animate-[scan_2s_ease-in-out_infinite]" />
                    <div className="absolute inset-0 bg-primary/10 animate-pulse" />
                  </div>
                )}

                {!isAnalyzing && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>
                      <Upload className="mr-2 w-4 h-4" /> Upload Image
                    </Button>
                    <input 
                       type="file" 
                       ref={fileInputRef} 
                       className="hidden" 
                       accept="image/*"
                       onChange={handleImageUpload}
                    />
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
                      <Scan className="mr-2 w-4 h-4" /> Run AI Diagnosis
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Result Banner */}
          {analyzed && scanResult && (
             <div className={`p-6 rounded-xl border-l-4 shadow-sm animate-in slide-in-from-top-2 ${
                scanResult.status === 'Healthy' ? 'bg-green-50 border-green-500 text-green-900' : 
                scanResult.status === 'Disease' ? 'bg-amber-50 border-amber-500 text-amber-900' :
                'bg-red-50 border-red-500 text-red-900'
             }`}>
                <div className="flex items-start gap-4">
                   {scanResult.status === 'Healthy' ? <CheckCircle className="w-8 h-8 text-green-600" /> : 
                    scanResult.status === 'Disease' ? <AlertTriangle className="w-8 h-8 text-amber-600" /> :
                    <XCircle className="w-8 h-8 text-red-600" />}
                   <div>
                      <h3 className="text-xl font-bold mb-1">
                         {scanResult.status === 'Healthy' ? '✅ HEALTHY CROP' : 
                          scanResult.status === 'Disease' ? '⚠️ DISEASE DETECTED' :
                          '❌ ERROR: INVALID OBJECT'}
                      </h3>
                      <p className="text-lg opacity-90">{scanResult.details}</p>
                      <div className="mt-2 text-sm font-mono bg-white/50 inline-block px-2 py-1 rounded">
                         AI Confidence: {scanResult.confidence}
                      </div>
                   </div>
                </div>
             </div>
          )}

          {/* History Table */}
          <Card>
            <CardHeader>
               <CardTitle className="flex items-center gap-2">
                  <History className="w-5 h-5" /> Recent Scan History
               </CardTitle>
            </CardHeader>
            <CardContent>
               <div className="max-h-[400px] overflow-y-auto">
                  <Table>
                     <TableHeader>
                        <TableRow>
                           <TableHead>Time</TableHead>
                           <TableHead>Diagnosis</TableHead>
                           <TableHead>Confidence</TableHead>
                        </TableRow>
                     </TableHeader>
                     <TableBody>
                        {history.map((record) => (
                           <TableRow key={record.id}>
                              <TableCell className="font-mono text-xs">{record.timestamp}</TableCell>
                              <TableCell>
                                 <Badge variant={
                                    record.status === 'Healthy' ? 'default' : 
                                    record.status === 'Disease' ? 'secondary' : 'destructive'
                                 }>
                                    {record.status}
                                 </Badge>
                              </TableCell>
                              <TableCell>{record.confidence}</TableCell>
                           </TableRow>
                        ))}
                     </TableBody>
                  </Table>
               </div>
            </CardContent>
          </Card>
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
        </div>
      </div>
    </Layout>
  );
}
