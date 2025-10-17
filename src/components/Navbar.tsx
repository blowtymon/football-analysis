import { Link, useLocation } from "react-router-dom";
import { Trophy, Users, User, Calendar, Brain, Target, BarChart3, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/", label: "Dashboard", icon: Trophy },
  { path: "/teams", label: "Teams", icon: Users },
  { path: "/players", label: "Players", icon: User },
  { path: "/matches", label: "Matches", icon: Calendar },
  { path: "/tactical", label: "Tactical Analysis", icon: Target },
  { path: "/ml-insights", label: "ML Insights", icon: BarChart3 },
  { path: "/player-comparison", label: "Player Comparison", icon: Users },
  { path: "/scouting", label: "Scouting", icon: Search },
  { path: "/insights", label: "AI Chat", icon: Brain },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-8 flex items-center gap-2">
          <Trophy className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            FootballPro Analytics
          </span>
        </div>
        
        <div className="flex gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-glow"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
