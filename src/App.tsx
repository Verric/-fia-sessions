import { Link, Route, Switch } from "wouter";
import { RaceDashboard } from "@/components/RaceDashboard";
import { FullCalendar } from "@/components/Calendar";
import { Button } from "./components/ui/button";
import { Menu, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

function App() {
  return (
    <main className="min-h-screen bg-grid">
      <div className="min-h-screen bg-background text-foreground font-sans">
        <NavBar />
        <Switch>
          <Route path="/" component={RaceDashboard} />
          <Route path="/calendar" component={FullCalendar} />
        </Switch>
        <Footer />
      </div>
    </main>
  );
}

export default App;

function NavBar() {
  const [theme, setTheme] = useState<"dark" | "light">("light");
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 sticky top-0 z-50">
      <header className="p-2 flex items-center justify-center w-full border-b-2">
        🚧 Website under construction 🚧
      </header>
      <div className="px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link
            className="text-2xl font-black tracking-tighter uppercase italic cursor-pointer"
            href="/"
          >
            Project:<span className="text-f1">Bacon Boat</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={(active) =>
                active
                  ? "text-base font-bold uppercase tracking-widest transition-colors border-b-2 border-red-400"
                  : "text-base font-bold uppercase tracking-widest transition-colors"
              }
            >
              Dashboard
            </Link>
            <Link
              href="/calendar"
              className={(active) =>
                active
                  ? "text-base font-bold uppercase tracking-widest transition-colors border-b-2 border-red-400"
                  : "text-base font-bold uppercase tracking-widest transition-colors"
              }
            >
              Full Calendar
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-muted/20 py-8 px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        <div className="space-y-2">
          <h3 className="text-lg font-black uppercase italic tracking-tighter">
            Race<span className="text-f1">Ops</span>
          </h3>
          <p className="text-[10px] md:text-xs text-muted-foreground font-mono uppercase tracking-widest max-w-2xl leading-relaxed">
            Disclaimer: This application is a fan-made project for informational
            purposes only. It is not affiliated with, endorsed by, or connected
            to the Fédération Internationale de l'Automobile (FIA), Formula One
            Group, WEC, WRC, or any of their subsidiaries. All trademarks and
            logos belong to their respective owners.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            © 2026 RaceOps Control
          </span>
        </div>
      </div>
    </footer>
  );
}
