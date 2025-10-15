"use client"

import * as React from "react"
import {
  Boxes,
  Computer,
  Contact,
  Database,
  FileText,
  GalleryVerticalEnd,
  HardDriveDownload,
  HardDriveUpload,
  Package,
  Settings,
  Sparkles,
  SquareTerminal,
  Users,
  Wallet,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import api from "@/lib/api"

// ====================
// 🔹 Tipe Data
// ====================
interface User {
  name: string
  email: string
  avatar: string
}

interface Team {
  name: string
  logo: React.ElementType
  plan: string
}

interface NavItem {
  title: string
  url: string
  icon?: React.ElementType
  items?: { title: string; url: string }[]
}

interface OrganizationData {
  name: string
  teams?: Team[]
}

// ====================
// 🔹 Data Dummy (Fallback)
// ====================
const data = {
  user: {
    name: "error",
    email: "error@error.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "ADIDAS CORPORATE",
      logo: GalleryVerticalEnd,
      plan: "Perusahaan",
    },
  ],
  navMain: [
    { title: "Dashboard", url: "/dashboard", icon: SquareTerminal },
    { title: "Tanya AI", url: "#", icon: Sparkles },
    { title: "Produk", url: "#", icon: Package },
    {
      title: "Kontak",
      url: "#",
      icon: Users,
      items: [
        { title: "Pelanggan", url: "#" },
        { title: "Pemasok", url: "#" },
        { title: "Karyawan", url: "#" },
        { title: "Kategori Kontak", url: "#" },
      ],
    },
    { title: "Penjualan", url: "#", icon: HardDriveUpload },
    { title: "Pembelian", url: "#", icon: HardDriveDownload },
    {
      title: "Keuangan",
      url: "#",
      icon: Wallet,
      items: [
        { title: "Pengeluaran", url: "#" },
        { title: "Pemasukan", url: "#" },
        { title: "Transfer Kas/Bank", url: "#" },
        { title: "Hutang", url: "#" },
        { title: "Piutang", url: "#" },
        { title: "Kategori Pengeluaran", url: "#" },
        { title: "Akun Keuangan", url: "#" },
        { title: "Manual Jurnal", url: "#" },
        { title: "Pengecekan", url: "#" },
      ],
    },
    {
      title: "Kasir",
      url: "#",
      icon: Computer,
      items: [
        { title: "Akses", url: "#" },
        { title: "Metode Pembayaran", url: "#" },
        { title: "Mode Kasir", url: "#" },
        { title: "Laporan Shift", url: "#" },
        { title: "Cetak Label Harga", url: "#" },
        { title: "Laporan Kasir", url: "#" },
        { title: "Pengaturan Print", url: "#" },
        { title: "Pengaturan Kasir", url: "#" },
      ],
    },
    {
      title: "Data Master",
      url: "#",
      icon: Database,
      items: [
        { title: "Proyek", url: "#" },
        { title: "Kategori Produk", url: "#" },
        { title: "Outlet/Gudang", url: "#" },
        { title: "Satuan", url: "#" },
        { title: "Konversi Satuan", url: "#" },
        { title: "Diskon", url: "#" },
        { title: "Pajak", url: "#" },
        { title: "Harga Ojek Online", url: "#" },
        { title: "File", url: "#" },
      ],
    },
    {
      title: "Persediaan",
      url: "#",
      icon: Boxes,
      items: [
        { title: "Stok Produk", url: "#" },
        { title: "Penyesuaian Stok", url: "#" },
        { title: "Pindah Gudang", url: "#" },
      ],
    },
    {
      title: "CRM",
      url: "#",
      icon: Contact,
      items: [
        { title: "Program Loyalitas", url: "#" },
        { title: "Peningkatan Pelanggan", url: "#" },
        { title: "Riwayat Poin", url: "#" },
      ],
    },
    {
      title: "Laporan",
      url: "#",
      icon: FileText,
      items: [
        { title: "Laba Rugi", url: "#" },
        { title: "Neraca", url: "#" },
        { title: "Laporan Penjualan", url: "#" },
        { title: "Penjualan Item", url: "#" },
        { title: "Penjualan Produk", url: "#" },
        { title: "Penjualan Pelanggan", url: "#" },
        { title: "Pengeluaran Kontrak", url: "#" },
        { title: "HPP Produk", url: "#" },
        { title: "Riwayat Jurnal", url: "#" },
      ],
    },
    { title: "Pengaturan", url: "#", icon: Settings },
  ],
}

// ====================
// 🔹 Komponen Utama
// ====================
export default function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const [dataActive, setDataActive] = React.useState<OrganizationData | null>(null)
  const [user, setUser] = React.useState<User | null>(null)
  const [activeButton, setActiveButton] = React.useState<"ERP" | "Work">("ERP")

  React.useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return

    // Ambil data organisasi
    api
      .get("/auth/organization/get-full-organization", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setDataActive(res.data))
      .catch((err) => console.error("Gagal ambil organisasi:", err))

    // Ambil user session
    api
      .get("/auth/get-session", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data.user))
      .catch((err) => console.error("Gagal ambil user:", err))
  }, [])

  return (
    <Sidebar {...props}>
      {/* Header */}
      <SidebarHeader className="p-4 border-b">
        <TeamSwitcher teams={dataActive?.teams ?? data.teams} />

        <div className="flex items-center gap-4 bg-gray-100 border-gray-200 rounded-md p-1 mt-2">
          <button
            onClick={() => setActiveButton("ERP")}
            className={`text-sm w-1/2 py-[2px] font-medium cursor-pointer ${
              activeButton === "ERP" ? "bg-white border rounded-md shadow-sm" : ""
            }`}
          >
            ERP
          </button>
          <button
            onClick={() => setActiveButton("Work")}
            className={`text-sm w-1/2 py-[2px] font-medium cursor-pointer ${
              activeButton === "Work" ? "bg-white border rounded-md shadow-sm" : ""
            }`}
          >
            Workspace
          </button>
        </div>
      </SidebarHeader>

      {/* Konten Navigasi */}
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="border-t p-2">
        <NavUser user={user ?? data.user} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
