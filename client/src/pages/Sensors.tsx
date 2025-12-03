import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MOCK_SENSORS, SensorData } from "@/lib/mockData";
import { Plus, Wifi, WifiOff, Trash2, Edit2, Cpu } from "lucide-react";

export default function Sensors() {
  const [sensors, setSensors] = useState<SensorData[]>(() => 
    MOCK_SENSORS.map(s => ({ ...s, status: "offline" }))
  );
  const [newSensorOpen, setNewSensorOpen] = useState(false);

  const handleDelete = (id: string) => {
    setSensors(sensors.filter(s => s.id !== id));
  };

  return (
    <Layout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Sensor Management</h1>
          <p className="text-muted-foreground">Manage your IoT devices and nodes</p>
        </div>
        
        <Dialog open={newSensorOpen} onOpenChange={setNewSensorOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 w-4 h-4" /> Add New Device
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Sensor Node</DialogTitle>
              <DialogDescription>
                Enter the device details to register a new ESP32 node.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input id="name" defaultValue="New Field Node" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="id" className="text-right">Device ID</Label>
                <Input id="id" placeholder="ESP-XXXX" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">Type</Label>
                <Input id="type" defaultValue="ESP32" className="col-span-3" disabled />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setNewSensorOpen(false)}>Cancel</Button>
              <Button onClick={() => setNewSensorOpen(false)}>Register Device</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sensors.map((sensor) => (
          <Card key={sensor.id} className="hover:shadow-lg transition-shadow group">
            <CardHeader className="pb-2 flex flex-row items-start justify-between space-y-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                   <Cpu className="w-6 h-6 text-primary" />
                </div>
                <div>
                   <CardTitle className="text-lg">{sensor.name}</CardTitle>
                   <CardDescription className="font-mono text-xs mt-1">{sensor.id}</CardDescription>
                </div>
              </div>
              <Badge variant={sensor.status === 'online' ? 'default' : 'destructive'}>
                 {sensor.status}
              </Badge>
            </CardHeader>
            <CardContent>
               <div className="py-4 space-y-3">
                  <div className="flex justify-between text-sm">
                     <span className="text-muted-foreground">Type</span>
                     <span className="font-medium">{sensor.type}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                     <span className="text-muted-foreground">Last Seen</span>
                     <span className="font-medium">{sensor.lastSeen}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                     <span className="text-muted-foreground">Signal Strength</span>
                     <span className="font-medium flex items-center gap-1">
                        {sensor.status === 'online' ? <Wifi className="w-4 h-4 text-green-500" /> : <WifiOff className="w-4 h-4 text-red-500" />}
                        {sensor.status === 'online' ? '-42 dBm' : 'N/A'}
                     </span>
                  </div>
               </div>
               
               <div className="pt-4 border-t flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="outline" size="sm" className="flex-1">
                     <Edit2 className="w-4 h-4 mr-2" /> Edit
                  </Button>
                  <Button variant="destructive" size="sm" className="flex-1" onClick={() => handleDelete(sensor.id)}>
                     <Trash2 className="w-4 h-4 mr-2" /> Delete
                  </Button>
               </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Layout>
  );
}
