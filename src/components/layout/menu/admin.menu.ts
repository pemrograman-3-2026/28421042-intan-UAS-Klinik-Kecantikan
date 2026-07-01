import { LayoutDashboard, Lollipop, PiggyBank, Popcorn } from "lucide-react";

export const adminMenu = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/admin/treatments", icon: Lollipop, label: "Treatments" },
  { to: "/admin/transaksi", icon: PiggyBank, label: "Transaksi" },
]

export type IMenu = typeof adminMenu[0]