import { AppSidebar } from "@/components/app-sidebar";
import ChartPenjualan from "@/components/chart-penjualan";
import PenjualanPerHari from "@/components/penjualan-perhari";
import BestSellerList from "@/components/penjualan-terlaris";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Filter, RefreshCcw } from "lucide-react";

export default function Page() {
  return (
    <div className="mx-4">
      <div className="flex justify-between mt-4 ">
        <h2 className="text-xl font-semibold">Dashboard</h2>
        <div className="flex items-center gap-2">
          <Button size="icon" variant="outline">
            <RefreshCcw className="h-4 w-4"/>
          </Button>
          <Button size="icon" variant="outline">
            <Filter className="h-4 w-4"/>
          </Button>
        </div>
      </div>

      <PenjualanPerHari />

      <div className="md:flex grid gap-4">
        {/* Grafik Penjualan */}
        <div className="md:w-2/3">
          <ChartPenjualan />
        </div>

        {/* Produk Terlaris */}
        <div className="md:w-1/3">
          <BestSellerList />
        </div>
      </div>
    </div>
  );
}
