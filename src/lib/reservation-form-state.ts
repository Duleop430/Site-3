export type ReservationFormState = {
  status: "idle" | "success" | "error";
  message: string;
  errors: Partial<Record<"name" | "email" | "phone" | "date" | "time" | "guests", string>>;
};

export const initialReservationState: ReservationFormState = {
  status: "idle",
  message: "",
  errors: {},
};
