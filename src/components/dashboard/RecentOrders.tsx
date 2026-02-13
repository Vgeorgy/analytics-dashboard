import { MoreHorizontal, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

interface Order {
  id: string;
  customer: {
    name: string;
    email: string;
    avatar?: string;
  };
  product: string;
  amount: string;
  status: "completed" | "processing" | "pending" | "cancelled";
  date: string;
}

const orders: Order[] = [
  {
    id: "#ORD-7352",
    customer: {
      name: "Sarah Wilson",
      email: "sarah@example.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    },
    product: "Premium Plan",
    amount: "$299.00",
    status: "completed",
    date: "Just now",
  },
  {
    id: "#ORD-7351",
    customer: {
      name: "Michael Chen",
      email: "michael@example.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
    },
    product: "Basic Plan",
    amount: "$99.00",
    status: "processing",
    date: "2 min ago",
  },
  {
    id: "#ORD-7350",
    customer: {
      name: "Emily Davis",
      email: "emily@example.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily",
    },
    product: "Enterprise",
    amount: "$599.00",
    status: "completed",
    date: "15 min ago",
  },
  {
    id: "#ORD-7349",
    customer: {
      name: "James Brown",
      email: "james@example.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james",
    },
    product: "Premium Plan",
    amount: "$299.00",
    status: "pending",
    date: "1 hour ago",
  },
  {
    id: "#ORD-7348",
    customer: {
      name: "Lisa Anderson",
      email: "lisa@example.com",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=lisa",
    },
    product: "Basic Plan",
    amount: "$99.00",
    status: "cancelled",
    date: "2 hours ago",
  },
];

const statusConfig = {
  completed: {
    label: "Completed",
    className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  },
  processing: {
    label: "Processing",
    className: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  },
  pending: {
    label: "Pending",
    className: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-red-500/10 text-red-600 border-red-500/20",
  },
};

export function RecentOrders() {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="space-y-1">
          <CardTitle className="text-lg font-semibold">Recent Orders</CardTitle>
          <p className="text-sm text-muted-foreground">
            Latest transactions from your store
          </p>
        </div>
        <Button variant="outline" size="sm" className="gap-1.5">
          View All
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-xs font-medium text-muted-foreground">
                Order
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground">
                Customer
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground">
                Product
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground">
                Amount
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground">
                Status
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground">
                Date
              </TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow
                key={order.id}
                className="group cursor-pointer transition-colors hover:bg-muted/50"
              >
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={order.customer.avatar} />
                      <AvatarFallback>
                        {order.customer.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">
                        {order.customer.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {order.customer.email}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {order.product}
                </TableCell>
                <TableCell className="font-medium">{order.amount}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-xs font-medium",
                      statusConfig[order.status].className
                    )}
                  >
                    {statusConfig[order.status].label}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {order.date}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View details</DropdownMenuItem>
                      <DropdownMenuItem>Edit order</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        Cancel order
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
