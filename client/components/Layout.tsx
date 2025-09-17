import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAppState } from "@/state/app-state";
import { cn } from "@/lib/utils";
import { Plane, Bell, LogIn, LogOut, UserPlus2 } from "lucide-react";
import React from "react";

function ActiveLink({ to, children }: { to: string; children: React.ReactNode }) {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <NavLink
      to={to}
      className={cn(
        "px-3 py-2 rounded-md text-sm font-medium transition-colors",
        active ? "bg-primary text-primary-foreground" : "text-foreground/80 hover:bg-secondary",
      )}
    >
      {children}
    </NavLink>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout } = useAppState();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50 to-background">
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="container mx-auto flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2" aria-label="AeroMad - Accueil">
            <div className="relative h-9 w-9 rounded-full overflow-hidden shadow-md ring-2 ring-primary/30 bg-black">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
              <img
                src="/images/logo.svg"
                alt="Logo AeroMad"
                className="relative h-full w-full object-contain"
                height={36}
                width={36}
              />
            </div>
            <span className="font-extrabold tracking-tight text-lg">AeroMad</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            <ActiveLink to="/">Accueil</ActiveLink>
            <ActiveLink to="/flights">Vols disponibles</ActiveLink>
            <ActiveLink to="/reservations">Réservations</ActiveLink>
            <ActiveLink to="/notifications">Notifications</ActiveLink>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/notifications" className="md:hidden" aria-label="Notifications">
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
            </Link>
            {currentUser ? (
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline text-sm text-foreground/70">
                  {currentUser.name} · {currentUser.role === "employee" ? "Employé" : "Client"}
                </span>
                <Button
                  variant="outline"
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                >
                  <LogOut className="mr-2 h-4 w-4" /> Déconnexion
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login">
                  <Button variant="outline">
                    <LogIn className="mr-2 h-4 w-4" /> Connexion
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button>
                    <UserPlus2 className="mr-2 h-4 w-4" /> Inscription
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t bg-background/60">
        <div className="container mx-auto py-6 text-sm text-foreground/60 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} AeroMad · Tous droits réserv��s</p>
          <div className="flex items-center gap-4">
            <Link className="hover:underline" to="/mentions">Mentions légales</Link>
            <a className="hover:underline" href="#hero">Haut de page</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
