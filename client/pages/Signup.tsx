import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppState } from "@/state/app-state";
import { useNavigate } from "react-router-dom";

const schema = z.object({
  name: z.string().min(2, "Nom trop court"),
  email: z.string().email("Email invalide"),
});

type FormData = z.infer<typeof schema>;

export default function Signup() {
  const { signupClient } = useAppState();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    signupClient(data.name, data.email);
    navigate("/");
  };

  return (
    <section className="container mx-auto max-w-lg py-12">
      <Card>
        <CardHeader>
          <CardTitle>Inscription Client</CardTitle>
          <CardDescription>
            Réservez et gérez vos vols facilement. Les employés n'utilisent pas cette page.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Nom</label>
              <Input placeholder="Votre nom" {...register("name")} />
              {errors.name && (
                <p className="mt-1 text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Email</label>
              <Input placeholder="vous@exemple.com" type="email" {...register("email")} />
              {errors.email && (
                <p className="mt-1 text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>
            <div className="flex items-center justify-between">
              <Button type="submit" disabled={isSubmitting}>Créer mon compte</Button>
              <Button type="button" variant="link" onClick={() => navigate("/login")}>J'ai déjà un compte</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
