import { useAppState } from "@/state/app-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

const flightSchema = z.object({
  origin: z.string().min(2),
  destination: z.string().min(2),
  date: z.string().min(8),
  time: z.string().min(4),
  price: z.coerce.number().min(0),
  seatsAvailable: z.coerce.number().int().min(1),
});

type FlightForm = z.infer<typeof flightSchema>;

export default function Available() {
  const { currentUser, flights, reserveFlight, addFlight, removeFlight } = useAppState();
  const isEmployee = currentUser?.role === "employee";
  const navigate = useNavigate();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FlightForm>({ resolver: zodResolver(flightSchema), defaultValues: {
    origin: "Antananarivo (TNR)", destination: "Nosy Be (NOS)", date: new Date().toISOString().slice(0,10), time: "10:00", price: 150, seatsAvailable: 10,
  }});

  const onSubmit = (data: FlightForm) => {
    addFlight({ ...data });
    reset();
  };

  const getImage = (dest: string) => {
    const key = dest.toLowerCase();
    if (key.includes("paris") || key.includes("cdg")) return "/images/dest-paris.svg";
    if (key.includes("nosy")) return "/images/dest-nosy.svg";
    if (key.includes("antananarivo") || key.includes("tnr")) return "/images/dest-tnr.svg";
    return "/images/dest-generic.svg";
  };

  return (
    <section className="container mx-auto py-10 space-y-8">
      <div className="flex flex-col items-start gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Vols disponibles</h1>
        <p className="text-muted-foreground">Réservez un vol par heure et date. Les employés peuvent ajouter/retirer des vols.</p>
      </div>

      {isEmployee && (
        <Card>
          <CardHeader>
            <CardTitle>Ajouter un vol</CardTitle>
            <CardDescription>Formulaire réservé aux employés</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-6 gap-3">
              <div className="md:col-span-2">
                <label className="text-sm font-medium">Origine</label>
                <Input {...register("origin")} />
                {errors.origin && <p className="text-sm text-destructive">Origine invalide</p>}
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium">Destination</label>
                <Input {...register("destination")} />
                {errors.destination && <p className="text-sm text-destructive">Destination invalide</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Date</label>
                <Input type="date" {...register("date")} />
              </div>
              <div>
                <label className="text-sm font-medium">Heure</label>
                <Input type="time" {...register("time")} />
              </div>
              <div>
                <label className="text-sm font-medium">Prix (€)</label>
                <Input type="number" step="1" {...register("price")} />
              </div>
              <div>
                <label className="text-sm font-medium">Places</label>
                <Input type="number" step="1" {...register("seatsAvailable")} />
              </div>
              <div className="md:col-span-6 flex justify-end">
                <Button type="submit">Ajouter</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {flights.map((f) => (
          <Card key={f.id} className="overflow-hidden">
            <div className="h-32 w-full bg-muted">
              <img alt="destination" className="h-full w-full object-cover" src={getImage(f.destination)} />
            </div>
            <CardHeader>
              <CardTitle className="text-xl">{f.origin} → {f.destination}</CardTitle>
              <CardDescription>{f.date} à {f.time}</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{f.price.toFixed(0)} €</p>
                <p className="text-sm text-muted-foreground">{f.seatsAvailable} places</p>
              </div>
              <div className="flex items-center gap-2">
                {isEmployee ? (
                  <Button variant="destructive" onClick={() => removeFlight(f.id)}>Retirer</Button>
                ) : (
                  <Button onClick={() => { reserveFlight(f.id); navigate("/reservations"); }} disabled={f.seatsAvailable <= 0}>
                    {f.seatsAvailable > 0 ? "Réserver" : "Complet"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
