import {
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout";
import {
  MetricCard,
  RevenueChart,
  SalesChart,
  RecentOrders,
  ActivityFeed,
  TopProducts,
} from "@/components/dashboard";

function App() {
  return (
    <DashboardLayout>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, John! Here's what's happening with your store today.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Revenue"
          value="$48,574"
          change={12.5}
          changeLabel="vs last month"
          icon={DollarSign}
          iconColor="text-emerald-600"
          iconBgColor="bg-emerald-500/10"
        />
        <MetricCard
          title="Total Customers"
          value="2,847"
          change={8.2}
          changeLabel="vs last month"
          icon={Users}
          iconColor="text-blue-600"
          iconBgColor="bg-blue-500/10"
        />
        <MetricCard
          title="Total Orders"
          value="1,234"
          change={-2.4}
          changeLabel="vs last month"
          icon={ShoppingCart}
          iconColor="text-violet-600"
          iconBgColor="bg-violet-500/10"
        />
        <MetricCard
          title="Conversion Rate"
          value="3.24%"
          change={4.1}
          changeLabel="vs last month"
          icon={TrendingUp}
          iconColor="text-amber-600"
          iconBgColor="bg-amber-500/10"
        />
      </div>

      {/* Charts Row */}
      <div className="mb-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div>
          <SalesChart />
        </div>
      </div>

      {/* Orders Table */}
      <div className="mb-8">
        <RecentOrders />
      </div>

      {/* Bottom Row - Activity & Top Products */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ActivityFeed />
        <TopProducts />
      </div>
    </DashboardLayout>
  );
}

export default App;
