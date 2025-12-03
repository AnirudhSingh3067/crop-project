import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "next-themes";

export default function Settings() {
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();

  const handleSave = () => {
    toast({
      title: "Settings saved",
      description: "Your configuration has been updated successfully.",
    });
  };

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground">System Settings</h1>
        <p className="text-muted-foreground">Configure thresholds, crop types, and preferences.</p>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="thresholds">Thresholds</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>General Configuration</CardTitle>
              <CardDescription>Basic system settings for your farm.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="grid gap-2">
                  <Label>Crop Type</Label>
                  <Select defaultValue="wheat">
                     <SelectTrigger>
                        <SelectValue placeholder="Select crop" />
                     </SelectTrigger>
                     <SelectContent>
                        <SelectItem value="wheat">Wheat</SelectItem>
                        <SelectItem value="corn">Corn (Maize)</SelectItem>
                        <SelectItem value="soybean">Soybean</SelectItem>
                        <SelectItem value="rice">Rice</SelectItem>
                     </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">Selecting the correct crop type optimizes NDVI analysis algorithms.</p>
               </div>

               <div className="grid gap-2">
                  <Label>Location Name</Label>
                  <Input defaultValue="Sector 7 - North Field" />
               </div>

               <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                     <Label>Dark Mode Dashboard</Label>
                     <p className="text-xs text-muted-foreground">Enable high contrast dark theme</p>
                  </div>
                  <Switch 
                    checked={theme === "dark"} 
                    onCheckedChange={(c) => setTheme(c ? "dark" : "light")}
                  />
               </div>
               
               <Button onClick={handleSave}><Save className="mr-2 w-4 h-4" /> Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="thresholds">
           <Card>
            <CardHeader>
              <CardTitle>Sensor Thresholds</CardTitle>
              <CardDescription>Set limits for triggering alerts.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                     <Label>Max Temperature (°C)</Label>
                     <Input type="number" defaultValue={35} />
                  </div>
                  <div className="space-y-2">
                     <Label>Min Soil Moisture (%)</Label>
                     <Input type="number" defaultValue={30} />
                  </div>
                  <div className="space-y-2">
                     <Label>Min Humidity (%)</Label>
                     <Input type="number" defaultValue={40} />
                  </div>
                  <div className="space-y-2">
                     <Label>Min NDVI Health Score</Label>
                     <Input type="number" defaultValue={0.5} step={0.1} />
                  </div>
               </div>
               <Button onClick={handleSave}><Save className="mr-2 w-4 h-4" /> Update Thresholds</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </Layout>
  );
}
