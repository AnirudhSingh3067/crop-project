import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MOCK_ALERTS } from "@/lib/mockData";
import { Bell, CheckCircle, AlertTriangle, Info, Trash2 } from "lucide-react";

export default function Alerts() {
  const [alerts, setAlerts] = useState(MOCK_ALERTS);

  const clearAlert = (id: string) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  return (
    <Layout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Alerts & Notifications</h1>
          <p className="text-muted-foreground">Real-time system notifications and warnings</p>
        </div>
        <Button variant="outline" onClick={() => setAlerts([])}>Clear All</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500/20" />
                  <p>All systems normal. No active alerts.</p>
                </div>
              ) : (
                alerts.map((alert) => (
                  <div 
                    key={alert.id} 
                    className={`flex items-start gap-4 p-4 rounded-lg border ${
                      alert.severity === 'critical' ? 'bg-red-500/5 border-red-500/20' : 
                      alert.severity === 'warning' ? 'bg-yellow-500/5 border-yellow-500/20' : 
                      'bg-blue-500/5 border-blue-500/20'
                    }`}
                  >
                    <div className={`p-2 rounded-full ${
                      alert.severity === 'critical' ? 'bg-red-100 text-red-600' : 
                      alert.severity === 'warning' ? 'bg-yellow-100 text-yellow-600' : 
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {alert.severity === 'critical' ? <AlertTriangle className="w-5 h-5" /> :
                       alert.severity === 'warning' ? <Bell className="w-5 h-5" /> :
                       <Info className="w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-sm uppercase tracking-wider mb-1 flex items-center gap-2">
                           {alert.severity}
                           {!alert.read && <Badge variant="secondary" className="h-5 text-[10px]">NEW</Badge>}
                        </h4>
                        <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                      </div>
                      <p className="text-sm text-foreground/80">{alert.message}</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => clearAlert(alert.id)}>
                      <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
           <Card>
              <CardHeader>
                 <CardTitle>Notification Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Email Alerts</label>
                    <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer">
                       <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                 </div>
                 <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">SMS Alerts</label>
                    <div className="w-10 h-6 bg-muted rounded-full relative cursor-pointer">
                       <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                 </div>
                 <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Push Notifications</label>
                    <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer">
                       <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                 </div>
              </CardContent>
           </Card>

           <Card className="bg-primary text-primary-foreground">
              <CardContent className="p-6">
                 <h3 className="font-bold text-lg mb-2">Pro Tip</h3>
                 <p className="text-sm opacity-90">
                    Configure specific thresholds for each sensor in the Settings page to reduce false alarms.
                 </p>
              </CardContent>
           </Card>
        </div>
      </div>
    </Layout>
  );
}
