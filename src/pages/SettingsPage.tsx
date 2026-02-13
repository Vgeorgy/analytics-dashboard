import { Bell, Lock, Palette, User } from "lucide-react";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export function SettingsPage() {
	return (
		<>
			<div className="mb-8">
				<h1 className="text-2xl font-bold tracking-tight">Settings</h1>
				<p className="text-muted-foreground">
					Manage your account settings and preferences.
				</p>
			</div>

			<div className="grid gap-6 md:grid-cols-2">
				<Card>
					<CardHeader>
						<div className="flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
								<User className="h-5 w-5 text-blue-600" />
							</div>
							<div>
								<CardTitle>Profile</CardTitle>
								<CardDescription>
									Manage your personal information
								</CardDescription>
							</div>
						</div>
					</CardHeader>
					<CardContent>
						<p className="text-sm text-muted-foreground">
							Update your name, email, avatar, and other profile details.
						</p>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<div className="flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
								<Lock className="h-5 w-5 text-emerald-600" />
							</div>
							<div>
								<CardTitle>Security</CardTitle>
								<CardDescription>Password and authentication</CardDescription>
							</div>
						</div>
					</CardHeader>
					<CardContent>
						<p className="text-sm text-muted-foreground">
							Change your password, enable two-factor authentication, and manage
							sessions.
						</p>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<div className="flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10">
								<Bell className="h-5 w-5 text-violet-600" />
							</div>
							<div>
								<CardTitle>Notifications</CardTitle>
								<CardDescription>
									Configure notification preferences
								</CardDescription>
							</div>
						</div>
					</CardHeader>
					<CardContent>
						<p className="text-sm text-muted-foreground">
							Choose which notifications you want to receive and how.
						</p>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<div className="flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
								<Palette className="h-5 w-5 text-amber-600" />
							</div>
							<div>
								<CardTitle>Appearance</CardTitle>
								<CardDescription>Customize the look and feel</CardDescription>
							</div>
						</div>
					</CardHeader>
					<CardContent>
						<p className="text-sm text-muted-foreground">
							Switch between light and dark mode, adjust display settings.
						</p>
					</CardContent>
				</Card>
			</div>
		</>
	);
}
