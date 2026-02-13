import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { DashboardLayout } from "@/components/layout";
import {
	AnalyticsPage,
	CustomersPage,
	DashboardPage,
	HelpPage,
	NotFoundPage,
	OrdersPage,
	SettingsPage,
} from "@/pages";

export function AppRouter() {
	return (
		<BrowserRouter>
			<Routes>
				{/* Layout wrapper route */}
				<Route element={<DashboardLayout />}>
					{/* Default redirect */}
					<Route index element={<Navigate to="/dashboard" replace />} />

					{/* Main routes */}
					<Route path="dashboard" element={<DashboardPage />} />
					<Route path="settings" element={<SettingsPage />} />

					{/* Placeholder routes */}
					<Route path="analytics" element={<AnalyticsPage />} />
					<Route path="orders" element={<OrdersPage />} />
					<Route path="customers" element={<CustomersPage />} />
					<Route path="help" element={<HelpPage />} />

					{/* 404 catch-all */}
					<Route path="*" element={<NotFoundPage />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
