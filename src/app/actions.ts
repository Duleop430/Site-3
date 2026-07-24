"use server";

import { saveReservation } from "@/lib/reservations";
import type { ReservationFormState } from "@/lib/reservation-form-state";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function createReservation(
  _prevState: ReservationFormState,
  formData: FormData
): Promise<ReservationFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const date = String(formData.get("date") ?? "").trim();
  const time = String(formData.get("time") ?? "").trim();
  const guestsRaw = String(formData.get("guests") ?? "").trim();
  const occasion = String(formData.get("occasion") ?? "Anniversaire").trim();
  const notes = String(formData.get("notes") ?? "").trim();
  const guests = Number(guestsRaw);

  const errors: ReservationFormState["errors"] = {};

  if (name.length < 2) errors.name = "Merci d'indiquer votre nom.";
  if (!EMAIL_REGEX.test(email)) errors.email = "Adresse e-mail invalide.";
  if (phone.length < 6) errors.phone = "Merci d'indiquer un numéro de téléphone valide.";
  if (!date) errors.date = "Merci de choisir une date.";
  if (!time) errors.time = "Merci de choisir un horaire.";
  if (!guestsRaw || Number.isNaN(guests) || guests < 1 || guests > 60) {
    errors.guests = "Merci d'indiquer un nombre d'invités entre 1 et 60.";
  }

  if (date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosenDate = new Date(date);
    if (chosenDate < today) {
      errors.date = "La date choisie est déjà passée.";
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Merci de corriger les champs indiqués ci-dessous.",
      errors,
    };
  }

  try {
    await saveReservation({ name, email, phone, date, time, guests, occasion, notes });
  } catch (error) {
    console.error("Erreur lors de l'enregistrement de la réservation :", error);
    return {
      status: "error",
      message: "Une erreur est survenue, merci de réessayer ou de nous appeler directement.",
      errors: {},
    };
  }

  return {
    status: "success",
    message:
      "Votre demande de réservation a bien été envoyée ! Nous vous confirmerons la disponibilité par e-mail ou téléphone dans les plus brefs délais.",
    errors: {},
  };
}
