import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./authContext";
import { AppShell } from "./AppShell";
import {
  HomePage, LoginPage, RoleSelectPage, WishlistPage, ShelvesPage,
  PublisherDashboardPage, MapPage, TicketsPage, NotificationsPage,
  SettingsPage, CommunityPage, ReservationsPage, AssistantPage,
  AdminPage, OwnerAnalyticsPage
} from "./AllPhasesPages";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register/role" element={<RoleSelectPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/shelves" element={<ShelvesPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/tickets" element={<TicketsPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/orders" element={<ReservationsPage />} />
            <Route path="/assistant" element={<AssistantPage />} />
            <Route path="/publisher/dashboard" element={<PublisherDashboardPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/owner" element={<OwnerAnalyticsPage />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </AuthProvider>
  );
}
