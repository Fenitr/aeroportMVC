import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

export type Role = "client" | "employee";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

export type Flight = {
  id: string;
  origin: string;
  destination: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  price: number; // EUR
  seatsAvailable: number;
};

export type ReservationStatus = "en_attente" | "acceptee" | "refusee" | "annulee";

export type Reservation = {
  id: string;
  flightId: string;
  userId: string;
  status: ReservationStatus;
  createdAt: string;
};

const seedEmployee: User = {
  id: "emp-001",
  name: "Employé Démo",
  email: "agent@compagnie.aero",
  role: "employee",
};

const seedClient: User = {
  id: "cli-001",
  name: "Client Démo",
  email: "client@demo.aero",
  role: "client",
};

const seedFlights: Flight[] = [
  {
    id: "F-1001",
    origin: "Antananarivo (TNR)",
    destination: "Paris (CDG)",
    date: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    time: "09:30",
    price: 580,
    seatsAvailable: 6,
  },
  {
    id: "F-1012",
    origin: "Antananarivo (TNR)",
    destination: "Nosy Be (NOS)",
    date: new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10),
    time: "14:15",
    price: 120,
    seatsAvailable: 12,
  },
  {
    id: "F-1033",
    origin: "Toliara (TLE)",
    destination: "Antananarivo (TNR)",
    date: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
    time: "18:20",
    price: 95,
    seatsAvailable: 8,
  },
];

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

const STORAGE_KEYS = {
  currentUser: "skyreserve.currentUser",
  flights: "skyreserve.flights",
  reservations: "skyreserve.reservations",
  users: "skyreserve.users",
};

export type AppState = {
  currentUser: User | null;
  users: User[];
  flights: Flight[];
  reservations: Reservation[];
  // auth
  login: (email: string) => void;
  logout: () => void;
  signupClient: (name: string, email: string) => void;
  // flights
  addFlight: (f: Omit<Flight, "id">) => void;
  removeFlight: (flightId: string) => void;
  // reservations
  reserveFlight: (flightId: string) => void;
  cancelReservation: (reservationId: string) => void;
  decideReservation: (reservationId: string, decision: "accepter" | "refuser") => void;
};

const AppStateContext = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([seedEmployee, seedClient]);
  const [flights, setFlights] = useState<Flight[]>(seedFlights);
  const [reservations, setReservations] = useState<Reservation[]>([]);

  // hydrate from localStorage
  useEffect(() => {
    try {
      const u = localStorage.getItem(STORAGE_KEYS.currentUser);
      const fs = localStorage.getItem(STORAGE_KEYS.flights);
      const rs = localStorage.getItem(STORAGE_KEYS.reservations);
      const us = localStorage.getItem(STORAGE_KEYS.users);
      if (u) setCurrentUser(JSON.parse(u));
      if (fs) setFlights(JSON.parse(fs));
      if (rs) setReservations(JSON.parse(rs));
      if (us) {
        const parsed = JSON.parse(us) as User[];
        const ensureSeed = (list: User[]) => {
          let res = list;
          if (!res.some((p) => p.email === seedEmployee.email)) res = [seedEmployee, ...res];
          if (!res.some((p) => p.email === seedClient.email)) res = [seedClient, ...res];
          return res;
        };
        setUsers(ensureSeed(parsed));
      }
    } catch (e) {
      console.warn("Hydration error", e);
    }
  }, []);

  // persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.currentUser, JSON.stringify(currentUser));
  }, [currentUser]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.flights, JSON.stringify(flights));
  }, [flights]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.reservations, JSON.stringify(reservations));
  }, [reservations]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  }, [users]);

  const login = (email: string) => {
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!found) {
      toast.error("Utilisateur introuvable. Pour les clients, créez un compte.");
      return;
    }
    setCurrentUser(found);
    toast.success(
      found.role === "employee"
        ? "Connecté comme Employé"
        : "Connexion réussie"
    );
  };

  const logout = () => {
    setCurrentUser(null);
    toast("Vous êtes déconnecté");
  };

  const signupClient = (name: string, email: string) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      toast.error("Un compte avec cet email existe déjà");
      return;
    }
    const newUser: User = { id: uid("u"), name, email, role: "client" };
    setUsers((prev) => [newUser, ...prev]);
    setCurrentUser(newUser);
    toast.success("Inscription réussie. Bienvenue !");
  };

  const addFlight = (f: Omit<Flight, "id">) => {
    const newF: Flight = { ...f, id: uid("F") };
    setFlights((prev) => [newF, ...prev]);
    toast.success("Vol ajouté");
  };

  const removeFlight = (flightId: string) => {
    setFlights((prev) => prev.filter((f) => f.id !== flightId));
    // also clean up orphan reservations
    setReservations((prev) => prev.filter((r) => r.flightId !== flightId));
    toast("Vol retiré");
  };

  const reserveFlight = (flightId: string) => {
    if (!currentUser || currentUser.role !== "client") {
      toast.error("Connectez-vous en tant que client pour réserver");
      return;
    }
    const flight = flights.find((f) => f.id === flightId);
    if (!flight) return;
    if (flight.seatsAvailable <= 0) {
      toast.error("Plus de places disponibles");
      return;
    }
    const newRes: Reservation = {
      id: uid("R"),
      flightId,
      userId: currentUser.id,
      status: "en_attente",
      createdAt: new Date().toISOString(),
    };
    setReservations((prev) => [newRes, ...prev]);
    setFlights((prev) =>
      prev.map((f) =>
        f.id === flightId ? { ...f, seatsAvailable: Math.max(0, f.seatsAvailable - 1) } : f,
      ),
    );
    toast.success("Réservation créée (en attente de validation)");
  };

  const cancelReservation = (reservationId: string) => {
    const res = reservations.find((r) => r.id === reservationId);
    if (!res) return;
    setReservations((prev) => prev.map((r) => (r.id === reservationId ? { ...r, status: "annulee" } : r)));
    // give seat back
    setFlights((prev) =>
      prev.map((f) => (f.id === res.flightId ? { ...f, seatsAvailable: f.seatsAvailable + 1 } : f)),
    );
    toast("Réservation annulée");
  };

  const decideReservation = (reservationId: string, decision: "accepter" | "refuser") => {
    setReservations((prev) =>
      prev.map((r) =>
        r.id === reservationId
          ? { ...r, status: decision === "accepter" ? "acceptee" : "refusee" }
          : r,
      ),
    );
    toast.success(decision === "accepter" ? "Réservation acceptée" : "Réservation refusée");
  };

  const value = useMemo<AppState>(
    () => ({
      currentUser,
      users,
      flights,
      reservations,
      login,
      logout,
      signupClient,
      addFlight,
      removeFlight,
      reserveFlight,
      cancelReservation,
      decideReservation,
    }),
    [currentUser, users, flights, reservations],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}
