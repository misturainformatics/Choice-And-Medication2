import { ModeToggle } from "@/components/theme-toggle";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  Building2,
  CloudRain,
  Earth,
  FileText,
  Home,
  LayoutDashboard,
  PawPrintIcon,
  Pill,
  Settings,
  Tablets,
  Tv,
  Users,
  Image as ImageIcon,
  CameraIcon,
} from "lucide-react";
import AdminSidebarFooter from "./admin-sidebar-footer";

// Menu items.
const items = [
  {
    title: "Dashboard",
    url: "/mistura-admin",
    icon: LayoutDashboard,
  },
  {
    title: "Main Site",
    url: "/",
    icon: Home,
  },
  {
    title: "Regions",
    url: "/mistura-admin/regions",
    icon: Earth,
  },
  {
    title: "Display Type",
    url: "/mistura-admin/screen-types",
    icon: Tv,
  },
  {
    title: "Medications",
    url: "/mistura-admin/medications",
    icon: Pill,
  },
  {
    title: "Conditions",
    url: "/mistura-admin/conditions",
    icon: CloudRain,
  },
  {
    title: "Fact Sheets",
    url: "/mistura-admin/fact-sheets",
    icon: FileText,
  },
  {
    title: "Drug Class",
    url: "/mistura-admin/drug-class",
    icon: Tablets,
  },
  {
    title: "Side Effects",
    url: "/mistura-admin/side-effects",
    icon: PawPrintIcon,
  },
  {
    title: "Trusts/Organisations",
    url: "/mistura-admin/organisations",
    icon: Building2,
  },
  {
    title: "Media",
    url: "/mistura-admin/media",
    icon: CameraIcon,
  },
  {
    title: "Administrators",
    url: "/mistura-admin/administrators",
    icon: Users,
  },
  { title: "Media", url: "/mistura-admin/media", icon: ImageIcon },
  { title: "Settings", url: "#", icon: Settings },
];

export function AdminSidebar() {
  return (
    <Sidebar className="border-r-0">
      <SidebarHeader className="p-4 border-b border-border/20">
        <div className="flex items-center justify-center">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/70 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-primary-foreground font-bold text-sm">
              CM
            </span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-3">
        <SidebarGroup />
        <SidebarGroupLabel className="px-3 py-2 text-xs font-semibold text-muted-foreground/80 uppercase tracking-wider">
          CandM Admin
        </SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu className="space-y-1">
            {items.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  className="group relative overflow-hidden transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <a
                    href={item.url}
                    className="flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200
                             bg-transparent hover:bg-accent/50 
                             border border-transparent hover:border-border/20
                             shadow-none hover:shadow-sm
                             group-hover:translate-x-1"
                  >
                    <div className="relative">
                      <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-200" />
                      <div className="absolute inset-0 bg-primary/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                    </div>
                    <span className="text-sm font-medium text-foreground/90 group-hover:text-foreground transition-colors duration-200">
                      {item.title}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
            <SidebarMenuItem>
              <div className="px-3 py-2">
                <ModeToggle />
              </div>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
        <SidebarGroup />
      </SidebarContent>
      <AdminSidebarFooter />
    </Sidebar>
  );
}

// Add custom styles to globals.css for enhanced sidebar effects
// Add this to your globals.css file:
/*
.sidebar-glass {
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  background: rgba(255, 255, 255, 0.8);
}

.dark .sidebar-glass {
  background: rgba(0, 0, 0, 0.8);
}

.sidebar-gradient {
  background: linear-gradient(135deg, 
    hsl(var(--sidebar)) 0%,
    hsl(var(--sidebar) / 0.95) 50%,
    hsl(var(--sidebar) / 0.9) 100%
  );
}
*/
