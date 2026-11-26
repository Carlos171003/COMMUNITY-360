import { z } from "zod";

export const CANALES = ["Telegram", "Facebook", "Instagram", "TikTok", "Twitter/X", "Discord"] as const;
export const TIPOS = ["mensaje", "comentario", "reaccion", "respuesta_encuesta", "rsvp_evento"] as const;

const base = {
  id_usuario: z.string().regex(/^U\d{6}$/, "id_usuario debe tener formato U000000"),
  timestamp: z.string().datetime({ offset: true }).optional(),
  canal: z.enum(CANALES),
  tipo: z.enum(TIPOS),
  texto: z.string().max(2000).nullable().optional(),
  tema: z.string().trim().toLowerCase().min(2).max(60),
  sentimiento: z.number().min(-1).max(1).nullable().optional(),
  idioma: z.string().min(2).max(5).optional(),
  pais: z.string().max(80).nullable().optional(),
  estado: z.string().max(80).nullable().optional(),
  ciudad: z.string().max(80).nullable().optional(),
  dispositivo: z.enum(["Android", "iOS", "Web", "Escritorio"]).optional(),
  reacciones_recibidas: z.number().int().min(0).optional(),
  etiquetas: z.array(z.string().trim().toLowerCase().min(1).max(40)).max(20).nullable().optional(),
};

export const crearInteraccionSchema = z
  .object({ id_interaccion: z.string().regex(/^I\d{7}$/).optional(), ...base })
  .strict();
export const actualizarInteraccionSchema = z.object(base).partial().strict()
  .refine((o) => Object.keys(o).length > 0, "Debes enviar al menos un campo");
