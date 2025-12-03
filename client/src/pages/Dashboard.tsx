import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MOCK_SENSORS, MOCK_HISTORY } from "@/lib/mockData";
import { Switch } from "@/components/ui/switch";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area
} from "recharts";
import { Droplets, Thermometer, Sun, Sprout, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  // Simulation state
  const [readings, setReadings] = useState(MOCK_SENSORS[0].readings);
  const [sensorStatus, setSensorStatus] = useState({
    temperature: true,
    humidity: true,
    soilMoisture: true,
    ndvi: true
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setReadings(prev => ({
        temperature: sensorStatus.temperature ? prev.temperature + (Math.random() - 0.5) : prev.temperature,
        humidity: sensorStatus.humidity ? Math.max(0, Math.min(100, prev.humidity + (Math.random() - 0.5) * 2)) : prev.humidity,
        soilMoisture: sensorStatus.soilMoisture ? Math.max(0, Math.min(100, prev.soilMoisture + (Math.random() - 0.5) * 2)) : prev.soilMoisture,
        lightIntensity: Math.max(0, prev.lightIntensity + (Math.random() - 0.5) * 10),
        ndvi: sensorStatus.ndvi ? Math.max(0, Math.min(1, prev.ndvi + (Math.random() - 0.5) * 0.01)) : prev.ndvi,
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, [sensorStatus]);

  const toggleSensor = (key: keyof typeof sensorStatus) => {
    setSensorStatus(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Layout>
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Real-time monitoring of Field Node Alpha</p>
        </div>
        <div className="flex items-center gap-2 text-sm bg-green-500/10 text-green-700 px-3 py-1 rounded-full border border-green-200">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Live Data Stream
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Temperature" 
          value={sensorStatus.temperature ? `${readings.temperature.toFixed(1)}°C` : "OFFLINE"} 
          icon={Thermometer}
          color="text-red-500"
          subtext="Optimal range: 20-30°C"
          isActive={sensorStatus.temperature}
          onToggle={() => toggleSensor('temperature')}
        />
        <StatCard 
          title="Humidity" 
          value={sensorStatus.humidity ? `${readings.humidity.toFixed(1)}%` : "OFFLINE"} 
          icon={Droplets}
          color="text-blue-500"
          subtext="Optimal range: 50-70%"
          isActive={sensorStatus.humidity}
          onToggle={() => toggleSensor('humidity')}
        />
        <StatCard 
          title="Soil Moisture" 
          value={sensorStatus.soilMoisture ? `${readings.soilMoisture.toFixed(1)}%` : "OFFLINE"} 
          icon={Sprout}
          color="text-amber-700"
          subtext="Irrigation needed < 30%"
          isActive={sensorStatus.soilMoisture}
          onToggle={() => toggleSensor('soilMoisture')}
        />
        <StatCard 
          title="NDVI Health" 
          value={sensorStatus.ndvi ? readings.ndvi.toFixed(2) : "OFFLINE"} 
          icon={Activity}
          color="text-green-600"
          subtext="Healthy range: > 0.6"
          isActive={sensorStatus.ndvi}
          onToggle={() => toggleSensor('ndvi')}
        />
      </div>

      {/* Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Environmental Trends (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_HISTORY}>
                <defs>
                  <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="temperature" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorTemp)" 
                  name="Temp (°C)"
                />
                <Area 
                  type="monotone" 
                  dataKey="humidity" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  fillOpacity={0} 
                  fill="#3b82f6" 
                  name="Humidity (%)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Soil Moisture History</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_HISTORY}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                   contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="step" 
                  dataKey="soilMoisture" 
                  stroke="hsl(var(--chart-3))" 
                  strokeWidth={2}
                  dot={{ r: 4, fill: "hsl(var(--chart-3))" }}
                  name="Moisture (%)"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <Card>
            <CardHeader>
              <CardTitle>Light Intensity (Lux)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center h-40">
                <div className="relative w-full max-w-md h-6 bg-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-yellow-400 transition-all duration-500"
                    style={{ width: `${Math.min(100, readings.lightIntensity / 10)}%` }}
                  />
                </div>
              </div>
              <div className="text-center mt-4">
                <span className="text-4xl font-bold text-foreground">{readings.lightIntensity.toFixed(0)}</span>
                <span className="text-muted-foreground ml-2">Lux</span>
              </div>
            </CardContent>
         </Card>

         <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle>Crop Status Summary</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Overall Health</span>
                    <span className="font-bold text-green-600">Excellent</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Estimated Yield</span>
                    <span className="font-bold text-foreground">High</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Next Irrigation</span>
                    <span className="font-bold text-foreground">Tomorrow, 06:00 AM</span>
                  </div>
                  <div className="pt-4 border-t border-primary/20">
                    <p className="text-sm text-muted-foreground">
                      System is running optimally. No critical alerts in the last 24 hours.
                    </p>
                  </div>
               </div>
            </CardContent>
         </Card>
      </div>
    </Layout>
  );
}

function StatCard({ title, value, icon: Icon, color, subtext, isActive, onToggle }: any) {
  return (
    <Card className={cn("transition-opacity duration-300", !isActive && "opacity-70")}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon className={cn("w-5 h-5", isActive ? color : "text-muted-foreground")} />
            <span className="text-sm font-medium text-muted-foreground">{title}</span>
          </div>
          <Switch checked={isActive} onCheckedChange={onToggle} />
        </div>
        <div className="text-3xl font-bold mb-1">{value}</div>
        <p className="text-xs text-muted-foreground">{subtext}</p>
      </CardContent>
    </Card>
  );
}
