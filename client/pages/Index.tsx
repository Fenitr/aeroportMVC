import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Plane, CheckCircle2, Shield, User, Wrench } from "lucide-react";
import { useAppState } from "@/state/app-state";

export default function Index() {
  const { currentUser } = useAppState();

  return (
    <>
      <section id="hero" className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-200/60 via-sky-100 to-background" />
        <div className="container mx-auto py-16 lg:py-24 grid gap-8 lg:grid-cols-2 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-primary text-sm font-medium">
              <Plane className="h-4 w-4" /> Gestion de réservations de vols
            </div>
            <h1 className="mt-4 text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
              Réservez, validez et gérez vos vols en toute simplicité
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-prose">
              Deux espaces selon votre profil: Client (réservation/annulation) et Employé (validation & gestion des vols). Front-end uniquement avec données statiques et notifications par toasts.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/flights"><Button size="lg">Voir les vols disponibles</Button></Link>
              {currentUser ? (
                <Link to="/reservations"><Button size="lg" variant="outline">Mes réservations</Button></Link>
              ) : (
                <>
                  <Link to="/signup"><Button size="lg" variant="outline">Créer un compte client</Button></Link>
                  <Link to="/login"><Button size="lg" variant="ghost">Espace employé</Button></Link>
                </>
              )}
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary"/> Réservation par date & heure</div>
              <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-primary"/> Toasters UX, pas d'alert()</div>
              <div className="flex items-center gap-2"><Wrench className="h-4 w-4 text-primary"/> Sans backend, données locales</div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-xl border bg-card shadow-lg overflow-hidden">
              <img
                className="h-full w-full object-cover"
                alt="AeroMad"
                src="/images/hero.svg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto py-12 lg:py-16">
        <h2 className="text-2xl font-bold">Choisissez votre espace</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border p-6 bg-card">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-lg bg-primary text-primary-foreground grid place-items-center"><User className="h-5 w-5"/></div>
              <h3 className="text-xl font-semibold">Client</h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>• Rechercher et réserver un vol par date/heure</li>
              <li>• Annuler une réservation en attente</li>
              <li>• Recevoir des toasts de confirmation</li>
            </ul>
            <div className="mt-4 flex gap-3">
              <Link to="/signup"><Button>Inscription</Button></Link>
              <Link to="/flights"><Button variant="outline">Réserver un vol</Button></Link>
            </div>
          </div>
          <div className="rounded-xl border p-6 bg-card">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-lg bg-primary text-primary-foreground grid place-items-center"><Shield className="h-5 w-5"/></div>
              <h3 className="text-xl font-semibold">Employé</h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>• Accepter ou refuser les réservations</li>
              <li>• Ajouter/retirer des vols disponibles</li>
              <li>• Comptes employés gérés côté base (statique)</li>
            </ul>
            <div className="mt-4 flex gap-3">
              <Link to="/login"><Button>Se connecter</Button></Link>
              <Link to="/reservations"><Button variant="outline">Gérer les réservations</Button></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
