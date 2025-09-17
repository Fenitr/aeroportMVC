import { useAppState } from "@/state/app-state";

export default function Notifications() {
  const { currentUser } = useAppState();
  const isEmployee = currentUser?.role === "employee";

  const items = isEmployee
    ? [
        { id: 1, title: "3 réservations en attente", desc: "Traitez-les depuis l'onglet Réservations.", image: "/images/notify-1.svg" },
        { id: 2, title: "Nouveau vol ajouté", desc: "TNR → NOS le 24/05 10:00", image: "/images/notify-2.svg" },
      ]
    : [
        { id: 1, title: "Réservation créée", desc: "Votre demande est en attente de validation.", image: "/images/notify-1.svg" },
        { id: 2, title: "Mise à jour de vol", desc: "Votre vol TNR → CDG est à l'heure.", image: "/images/notify-3.svg" },
      ];

  return (
    <section className="container mx-auto py-12">
      <div className="rounded-lg border bg-card p-8 shadow-sm">
        <h2 className="text-2xl font-semibold">Notifications</h2>
        <p className="mt-2 text-muted-foreground">
          {isEmployee ? "Flux opérationnel pour les agents" : "Vos dernières activités"}
        </p>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((n) => (
            <li key={n.id} className="rounded-lg overflow-hidden border">
              <div className="h-28 w-full bg-muted">
                <img alt="notif" className="h-full w-full object-cover" src={n.image} />
              </div>
              <div className="p-4">
                <p className="font-medium">{n.title}</p>
                <p className="text-sm text-muted-foreground">{n.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
