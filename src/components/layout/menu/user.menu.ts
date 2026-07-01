import { Anchor, LayoutDashboard, Lollipop, PiggyBank, Popcorn } from "lucide-react";

export const userMenu = [
  { to: "/user", icon: Anchor, label: "Dashboard" },
  { to: "/user/transaksi", icon: PiggyBank, label: "Riwayat Booking" },
]

export type IMenu = typeof userMenu[0]