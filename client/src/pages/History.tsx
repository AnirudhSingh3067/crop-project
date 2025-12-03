import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MOCK_HISTORY } from "@/lib/mockData";
import { Download, Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function History() {
  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground">Historical Data</h1>
        <p className="text-muted-foreground">View and export long-term sensor logs.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <CardTitle>Data Logs</CardTitle>
             <div className="flex items-center gap-2">
                <div className="relative">
                   <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                   <Input
                      type="search"
                      placeholder="Search logs..."
                      className="pl-8 w-[200px] lg:w-[300px]"
                   />
                </div>
                <Button variant="outline">
                   <Filter className="mr-2 w-4 h-4" /> Filter
                </Button>
                <Button>
                   <Download className="mr-2 w-4 h-4" /> Export CSV
                </Button>
             </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date & Time</TableHead>
                <TableHead>Temperature</TableHead>
                <TableHead>Humidity</TableHead>
                <TableHead>Soil Moisture</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_HISTORY.map((row, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{row.time}</TableCell>
                  <TableCell>{row.temperature.toFixed(1)}°C</TableCell>
                  <TableCell>{row.humidity.toFixed(1)}%</TableCell>
                  <TableCell>{row.soilMoisture.toFixed(1)}%</TableCell>
                  <TableCell className="text-right">
                     <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Normal
                     </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Layout>
  );
}
