import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Product {
  id: string;
  name: string;
  category: string;
  sales: number;
  revenue: string;
  growth: number;
  image: string;
}

const products: Product[] = [
  {
    id: "1",
    name: "Premium Plan",
    category: "Subscription",
    sales: 892,
    revenue: "$266,708",
    growth: 23.5,
    image: "https://api.dicebear.com/7.x/shapes/svg?seed=premium&backgroundColor=3b82f6",
  },
  {
    id: "2",
    name: "Enterprise Suite",
    category: "Software",
    sales: 456,
    revenue: "$273,144",
    growth: 18.2,
    image: "https://api.dicebear.com/7.x/shapes/svg?seed=enterprise&backgroundColor=8b5cf6",
  },
  {
    id: "3",
    name: "Basic Plan",
    category: "Subscription",
    sales: 1234,
    revenue: "$122,166",
    growth: 12.8,
    image: "https://api.dicebear.com/7.x/shapes/svg?seed=basic&backgroundColor=10b981",
  },
  {
    id: "4",
    name: "API Access",
    category: "Add-on",
    sales: 678,
    revenue: "$67,800",
    growth: -5.2,
    image: "https://api.dicebear.com/7.x/shapes/svg?seed=api&backgroundColor=f59e0b",
  },
];

export function TopProducts() {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="space-y-1">
          <CardTitle className="text-lg font-semibold">Top Products</CardTitle>
          <p className="text-sm text-muted-foreground">
            Best performing products this month
          </p>
        </div>
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          View all
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {products.map((product, index) => (
          <div
            key={product.id}
            className="group flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-muted/50"
          >
            {/* Rank */}
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-semibold">
              {index + 1}
            </div>

            {/* Product Image */}
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform group-hover:scale-110"
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-1 flex-col">
              <span className="font-medium">{product.name}</span>
              <span className="text-xs text-muted-foreground">
                {product.category} • {product.sales.toLocaleString()} sales
              </span>
            </div>

            {/* Revenue & Growth */}
            <div className="text-right">
              <p className="font-semibold">{product.revenue}</p>
              <p
                className={cn(
                  "text-xs",
                  product.growth >= 0 ? "text-emerald-600" : "text-red-600"
                )}
              >
                {product.growth >= 0 ? "+" : ""}
                {product.growth}%
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
