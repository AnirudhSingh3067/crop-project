import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Share2 } from "lucide-react";

export default function Reports() {
  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground">Reports & Analytics</h1>
        <p className="text-muted-foreground">Generate and download crop health summaries.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
           <Card key={i} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-4">
                 <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6 text-primary" />
                 </div>
                 <CardTitle>Weekly Crop Health Report</CardTitle>
                 <p className="text-sm text-muted-foreground">Generated on Oct {10 + i}, 2023</p>
              </CardHeader>
              <CardContent>
                 <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                       <span>Health Score</span>
                       <span className="font-bold text-green-600">9{i}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                       <span>Avg Temperature</span>
                       <span className="font-medium">24.5°C</span>
                    </div>
                    <div className="flex gap-2 mt-6">
                       <Button className="flex-1" variant="outline">
                          <Download className="mr-2 w-4 h-4" /> PDF
                       </Button>
                       <Button className="flex-1" variant="outline">
                          <Download className="mr-2 w-4 h-4" /> Excel
                       </Button>
                    </div>
                 </div>
              </CardContent>
           </Card>
        ))}
        
        <Card className="bg-secondary/30 border-dashed border-2 flex items-center justify-center min-h-[250px]">
           <div className="text-center p-6">
              <div className="w-12 h-12 bg-background rounded-full shadow-sm mx-auto flex items-center justify-center mb-4">
                 <Share2 className="w-6 h-6 text-muted-foreground" />
              </div>
              <h3 className="font-bold mb-2">Auto-Generate Report</h3>
              <p className="text-sm text-muted-foreground mb-4">Create a custom report for a specific date range.</p>
              <Button>Generate Now</Button>
           </div>
        </Card>
      </div>
    </Layout>
  );
}
