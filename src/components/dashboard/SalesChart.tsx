import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  { name: "Mon", sales: 120 },
  { name: "Tue", sales: 150 },
  { name: "Wed", sales: 180 },
  { name: "Thu", sales: 140 },
  { name: "Fri", sales: 200 },
  { name: "Sat", sales: 250 },
  { name: "Sun", sales: 190 },
];

const colors = [
  "#e2e8f0",
  "#e2e8f0",
  "#e2e8f0",
  "#e2e8f0",
  "#e2e8f0",
  "#3b82f6",
  "#e2e8f0",
];

export function SalesChart() {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="pb-2">
        <div className="space-y-1">
          <CardTitle className="text-lg font-semibold">Weekly Sales</CardTitle>
          <p className="text-sm text-muted-foreground">
            Daily sales performance this week
          </p>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
                dx={-10}
              />
              <Tooltip
                cursor={{ fill: "rgba(59, 130, 246, 0.1)", radius: 4 }}
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "none",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  padding: "12px",
                }}
                labelStyle={{ color: "#0f172a", fontWeight: 600, marginBottom: "4px" }}
                formatter={(value: number) => [`${value} orders`, "Sales"]}
              />
              <Bar dataKey="sales" radius={[6, 6, 0, 0]}>
                {data.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={colors[index]}
                    className="transition-all duration-200 hover:opacity-80"
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        {/* Stats */}
        <div className="mt-4 grid grid-cols-3 gap-4 border-t pt-4">
          <div className="text-center">
            <p className="text-2xl font-bold">1,230</p>
            <p className="text-xs text-muted-foreground">Total Orders</p>
          </div>
          <div className="text-center border-x">
            <p className="text-2xl font-bold">$48.5k</p>
            <p className="text-xs text-muted-foreground">Revenue</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">+12.5%</p>
            <p className="text-xs text-muted-foreground">vs Last Week</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
