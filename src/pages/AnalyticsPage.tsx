import { BarChart3 } from "lucide-react";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export function AnalyticsPage() {
	return (
		<>
			<div className="mb-8">
				<h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
				<p className="text-muted-foreground">
					View detailed analytics and reports.
				</p>
			</div>

			<Card className="flex flex-col items-center justify-center py-16">
				<div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
					<BarChart3 className="h-8 w-8 text-muted-foreground" />
				</div>
				<CardHeader className="text-center pb-2">
					<CardTitle>Coming Soon</CardTitle>
					<CardDescription>
						Advanced analytics features are under development.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<p className="text-sm text-muted-foreground text-center max-w-md">
						This page will include detailed charts, custom reports, and data
						export functionality.
					</p>
				</CardContent>
			</Card>
		</>
	);
}
