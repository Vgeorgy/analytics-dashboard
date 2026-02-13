import {
  UserPlus,
  ShoppingCart,
  CreditCard,
  Package,
  MessageSquare,
  Star,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Activity {
  id: string;
  type: "order" | "payment" | "user" | "shipment" | "review" | "message";
  title: string;
  description: string;
  time: string;
  user?: {
    name: string;
    avatar?: string;
  };
}

const activities: Activity[] = [
  {
    id: "1",
    type: "order",
    title: "New order received",
    description: "Order #7352 for Premium Plan",
    time: "Just now",
    user: {
      name: "Sarah Wilson",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    },
  },
  {
    id: "2",
    type: "payment",
    title: "Payment successful",
    description: "$299.00 via Stripe",
    time: "2 min ago",
  },
  {
    id: "3",
    type: "user",
    title: "New user registered",
    description: "michael@example.com",
    time: "5 min ago",
    user: {
      name: "Michael Chen",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
    },
  },
  {
    id: "4",
    type: "shipment",
    title: "Order shipped",
    description: "Order #7348 is on the way",
    time: "15 min ago",
  },
  {
    id: "5",
    type: "review",
    title: "New 5-star review",
    description: '"Amazing service!" - Emily Davis',
    time: "30 min ago",
    user: {
      name: "Emily Davis",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily",
    },
  },
  {
    id: "6",
    type: "message",
    title: "Support ticket opened",
    description: "Question about billing",
    time: "1 hour ago",
    user: {
      name: "James Brown",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james",
    },
  },
];

const iconConfig = {
  order: {
    icon: ShoppingCart,
    className: "bg-blue-500/10 text-blue-500",
  },
  payment: {
    icon: CreditCard,
    className: "bg-emerald-500/10 text-emerald-500",
  },
  user: {
    icon: UserPlus,
    className: "bg-violet-500/10 text-violet-500",
  },
  shipment: {
    icon: Package,
    className: "bg-amber-500/10 text-amber-500",
  },
  review: {
    icon: Star,
    className: "bg-yellow-500/10 text-yellow-500",
  },
  message: {
    icon: MessageSquare,
    className: "bg-pink-500/10 text-pink-500",
  },
};

export function ActivityFeed() {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="space-y-1">
          <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
          <p className="text-sm text-muted-foreground">
            Real-time updates from your store
          </p>
        </div>
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          View all
        </Button>
      </CardHeader>
      <CardContent className="space-y-0">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px bg-border" />

          {activities.map((activity, index) => {
            const config = iconConfig[activity.type];
            const Icon = config.icon;

            return (
              <div
                key={activity.id}
                className={cn(
                  "group relative flex gap-4 pb-6 transition-colors",
                  index === activities.length - 1 && "pb-0"
                )}
              >
                {/* Icon */}
                <div
                  className={cn(
                    "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-background transition-transform group-hover:scale-110",
                    config.className
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col gap-1 pt-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="text-sm font-medium leading-tight">
                        {activity.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activity.description}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {activity.time}
                    </span>
                  </div>
                  {activity.user && (
                    <div className="mt-1 flex items-center gap-2">
                      <Avatar className="h-5 w-5">
                        <AvatarImage src={activity.user.avatar} />
                        <AvatarFallback className="text-[10px]">
                          {activity.user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-muted-foreground">
                        {activity.user.name}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
