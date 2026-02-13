import { Users } from "lucide-react";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export function CustomersPage() {
	return (
		<>
			<div className="mb-8">
				<h1 className="text-2xl font-bold tracking-tight">Customers</h1>
				<p className="text-muted-foreground">
					View and manage your customer base.
				</p>
			</div>

			<Card className="flex flex-col items-center justify-center py-16">
				<div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
					<Users className="h-8 w-8 text-muted-foreground" />
				</div>
				<CardHeader className="text-center pb-2">
					<CardTitle>Coming Soon</CardTitle>
					<CardDescription>
						Customer management features are under development.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<p className="text-sm text-muted-foreground text-center max-w-md">
						This page will include customer profiles, segmentation, and
						communication tools.
					</p>
				</CardContent>
			</Card>
		</>
	);
}
