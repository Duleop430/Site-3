import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export type Reservation = {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  notes: string;
  createdAt: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "reservations.json");

async function readReservations(): Promise<Reservation[]> {
  try {
    const raw = await readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Reservation[];
  } catch {
    return [];
  }
}

// Stockage simple sur disque, adapté au développement local et à une démo.
// Pour la production (notamment sur un hébergement serverless au système de
// fichiers éphémère), remplacez ceci par une vraie base de données.
export async function saveReservation(
  reservation: Omit<Reservation, "id" | "createdAt">
): Promise<Reservation> {
  await mkdir(DATA_DIR, { recursive: true });
  const reservations = await readReservations();

  const newReservation: Reservation = {
    ...reservation,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };

  reservations.push(newReservation);
  await writeFile(DATA_FILE, JSON.stringify(reservations, null, 2), "utf-8");

  return newReservation;
}
