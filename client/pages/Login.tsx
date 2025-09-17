import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppState } from "@/state/app-state";
import { useNavigate } from "react-router-dom";

const schema = z.object({
  email: z.string().email("Email invalide"),
});

type FormData = z.infer<typeof schema>;

export default function Login() {
  const { login } = useAppState();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    login(data.email);
    navigate("/");
  };

  return (
    <section className="container mx-auto max-w-lg py-12">
      <Card>
        <CardHeader>
          <CardTitle>Connexion</CardTitle>
          <CardDescription>
            Les employés se connectent avec un compte pré-créé. Exemple: agent@compagnie.aero
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 grid gap-2 sm:grid-cols-2">
            <Button variant="secondary" onClick={() => { login("agent@compagnie.aero"); navigate("/"); }}>Connexion rapide Employé</Button>
            <Button variant="secondary" onClick={() => { login("client@demo.aero"); navigate("/"); }}>Connexion rapide Client</Button>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium">Email</label>
              <Input placeholder="vous@exemple.com" type="email" {...register("email")} />
              {errors.email && (
                <p className="mt-1 text-sm text-destructive">{errors.email.message}</p>
              )}
            </div>
            <div className="flex items-center justify-between">
              <Button type="submit" disabled={isSubmitting}>
                Se connecter
              </Button>
              <Button type="button" variant="link" onClick={() => navigate("/signup")}>Créer un compte client</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
