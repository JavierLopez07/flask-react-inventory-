import { DateTime } from "luxon";

export function formatearFechaISO(fechaISO) {
  return DateTime.fromISO(fechaISO)
    .toFormat("M/d/yyyy - h:mma")
    .toLowerCase();
}
