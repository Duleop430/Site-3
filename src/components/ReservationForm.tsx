"use client";

import { useActionState } from "react";
import { createReservation } from "@/app/actions";
import { initialReservationState } from "@/lib/reservation-form-state";

const occasions = ["Anniversaire", "Soirée karaoké", "Match de football", "Autre"];

export default function ReservationForm() {
  const [state, formAction, pending] = useActionState(
    createReservation,
    initialReservationState
  );

  return (
    <section id="reservation" className="relative overflow-hidden bg-ink-soft py-20">
      <div
        className="ambient-glow left-1/2 top-0 h-96 w-96 -translate-x-1/2 bg-neon-violet/10"
        aria-hidden
      />
      <div className="relative mx-auto max-w-2xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl italic text-mist sm:text-4xl">
            Réserver pour un anniversaire
          </h2>
          <p className="mt-4 text-dust">
            Dites-nous-en un peu plus sur votre soirée et nous revenons vers vous rapidement pour
            confirmer votre réservation.
          </p>
        </div>

        <form action={formAction} className="mt-10 grid gap-5" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nom complet" htmlFor="name" error={state.errors.name}>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className={inputClass}
              />
            </Field>
            <Field label="E-mail" htmlFor="email" error={state.errors.email}>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className={inputClass}
              />
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Téléphone" htmlFor="phone" error={state.errors.phone}>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                className={inputClass}
              />
            </Field>
            <Field label="Nombre d'invités" htmlFor="guests" error={state.errors.guests}>
              <input
                id="guests"
                name="guests"
                type="number"
                min={1}
                max={60}
                required
                className={inputClass}
              />
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Date" htmlFor="date" error={state.errors.date}>
              <input id="date" name="date" type="date" required className={inputClass} />
            </Field>
            <Field label="Heure" htmlFor="time" error={state.errors.time}>
              <input id="time" name="time" type="time" required className={inputClass} />
            </Field>
          </div>

          <Field label="Occasion" htmlFor="occasion">
            <select
              id="occasion"
              name="occasion"
              defaultValue="Anniversaire"
              className={inputClass}
            >
              {occasions.map((occasion) => (
                <option key={occasion} value={occasion}>
                  {occasion}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Précisions (optionnel)" htmlFor="notes">
            <textarea
              id="notes"
              name="notes"
              rows={4}
              placeholder="Gâteau, décoration, espace privatisé, allergies..."
              className={inputClass}
            />
          </Field>

          <button
            type="submit"
            disabled={pending}
            className="mt-2 w-full rounded-full bg-gradient-to-r from-neon-violet to-neon-rose px-6 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(179,145,255,0.4)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100 disabled:hover:shadow-none"
          >
            {pending ? "Envoi en cours..." : "Envoyer ma demande de réservation"}
          </button>

          {state.status !== "idle" && (
            <p
              role="status"
              className={`text-center text-sm ${
                state.status === "success" ? "text-neon-violet" : "text-neon-rose"
              }`}
            >
              {state.message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-lg border border-hairline bg-ink px-4 py-2.5 text-mist placeholder:text-dust/60 focus:border-neon-violet focus:outline-none focus:ring-1 focus:ring-neon-violet";

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-dust">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-neon-rose">{error}</p>}
    </div>
  );
}
