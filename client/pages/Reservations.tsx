import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppState } from "@/state/app-state";
import { toast } from "sonner";

export default function Reservations() {
  const { currentUser, reservations, flights, decideReservation, cancelReservation, login } = useAppState();
  const isEmployee = currentUser?.role === "employee";

  const myReservations = currentUser?.role === "client" ? reservations.filter(r => r.userId === currentUser.id) : reservations;

  return (
    <section className="container mx-auto py-12 space-y-6">
      {!currentUser && (
        <Card>
          <CardHeader>
            <CardTitle>Connectez-vous pour continuer</CardTitle>
            <CardDescription>Choisissez un profil de test pour explorer l'application.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button onClick={() => login("client@demo.aero")}>Connexion rapide Client</Button>
            <Button variant="secondary" onClick={() => login("agent@compagnie.aero")}>Connexion rapide Employé</Button>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Réservations</CardTitle>
          <CardDescription>
            {isEmployee ? "Acceptez ou refusez les réservations en attente." : "Consultez ou annulez vos réservations."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {myReservations.length === 0 ? (
            <p className="text-muted-foreground">Aucune réservation pour le moment.</p>
          ) : (
            <ul className="space-y-4">
              {myReservations.map((r) => {
                const f = flights.find((x) => x.id === r.flightId);
                const statusColor = r.status === "acceptee" ? "bg-emerald-100 text-emerald-700" : r.status === "refusee" ? "bg-rose-100 text-rose-700" : r.status === "annulee" ? "bg-amber-100 text-amber-700" : "bg-sky-100 text-sky-700";
                const statusLabel = r.status === "acceptee" ? "Acceptée" : r.status === "refusee" ? "Refusée" : r.status === "annulee" ? "Annulée" : "En attente";
                return (
                  <li key={r.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-md border p-4">
                    <div>
                      <p className="font-medium">{f?.origin} → {f?.destination}</p>
                      <p className="text-sm text-muted-foreground">{f?.date} à {f?.time}</p>
                      <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${statusColor}`}>{statusLabel}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {currentUser?.role === "client" && (
                        <div className="hidden sm:block h-16 w-32 rounded-md overflow-hidden border bg-muted">
                          <img
                            alt="Billet d'avion"
                            className="h-full w-full object-cover"
                            src="/images/ticket.svg"
                          />
                        </div>
                      )}
                      {isEmployee && r.status === "en_attente" && (
                        <>
                          <Button onClick={() => decideReservation(r.id, "accepter")}>Accepter</Button>
                          <Button variant="destructive" onClick={() => decideReservation(r.id, "refuser")}>Refuser</Button>
                        </>
                      )}
                      {currentUser?.role === "client" && r.status === "en_attente" && (
                        <Button variant="outline" onClick={() => cancelReservation(r.id)}>Annuler</Button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>
      <div className="rounded-lg border bg-card p-6">
        <p className="text-sm text-muted-foreground">
          Conseil: cette page est une première version. Demandez-moi d'ajouter des filtres avancés, des exports, et une timeline de statut si vous le souhaitez.
        </p>
        <Button className="mt-3" variant="secondary" onClick={() => toast("Exemple de notification de statut.")}>Voir un toast</Button>
      </div>
    </section>
  );
}
