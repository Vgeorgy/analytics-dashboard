import type { ReactNode } from "react";
import { Outlet } from "react-router";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";

interface DashboardLayoutProps {
	children?: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
	return (
		<div className="min-h-screen bg-background">
			<Sidebar />
			<div className="pl-64 transition-all duration-300">
				<Header />
				<main className="p-6">{children ?? <Outlet />}</main>
			</div>
		</div>
	);
}
