import { Home } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
	return (
		<div className="flex flex-col items-center justify-center py-20">
			<h1 className="text-7xl font-bold text-muted-foreground/50 mb-2">404</h1>
			<h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
			<p className="text-muted-foreground mb-8 text-center max-w-md">
				The page you're looking for doesn't exist or has been moved.
			</p>
			<Button asChild>
				<Link to="/dashboard">
					<Home className="mr-2 h-4 w-4" />
					Back to Dashboard
				</Link>
			</Button>
		</div>
	);
}
