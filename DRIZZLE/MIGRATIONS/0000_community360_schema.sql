CREATE TABLE IF NOT EXISTS public.usuarios (
  id_usuario text PRIMARY KEY CHECK (id_usuario ~ '^U[0-9]{6}$'),
  alias text NOT NULL,
  fecha_ingreso date,
  pais text,
  estado text,
  ciudad text,
  latitud double precision,
  longitud double precision,
  zona_horaria text,
  rango_edad text,
  especie_fursona text,
  interes_principal text,
  plataforma_principal text,
  es_artista boolean,
  mensajes_30d integer,
  reacciones_30d integer,
  eventos_asistidos integer,
  comisiones_compradas integer,
  sentimiento_promedio numeric CHECK (sentimiento_promedio BETWEEN -1 AND 1),
  ultima_actividad date,
  estatus text CHECK (estatus IN ('activo', 'en_riesgo', 'inactivo')),
  consentimiento_datos boolean NOT NULL DEFAULT false
);
--> statement-breakpoint

CREATE TABLE IF NOT EXISTS public.interacciones (
  id_interaccion text PRIMARY KEY DEFAULT ('I' || lpad((floor(random() * 9000000) + 1000000)::text, 7, '0')),
  id_usuario text NOT NULL REFERENCES public.usuarios(id_usuario) ON DELETE CASCADE,
  "timestamp" timestamptz NOT NULL DEFAULT now(),
  canal text NOT NULL,
  tipo text NOT NULL,
  texto text,
  tema text NOT NULL,
  sentimiento numeric CHECK (sentimiento BETWEEN -1 AND 1),
  idioma text DEFAULT 'es',
  pais text,
  estado text,
  ciudad text,
  dispositivo text,
  longitud_texto integer CHECK (longitud_texto >= 0),
  reacciones_recibidas integer NOT NULL DEFAULT 0 CHECK (reacciones_recibidas >= 0),
  etiquetas text[],
  updated_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS interacciones_id_usuario_idx ON public.interacciones (id_usuario);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS interacciones_timestamp_idx ON public.interacciones ("timestamp");
--> statement-breakpoint

CREATE TABLE IF NOT EXISTS public.interacciones_cuarentena (
  id_interaccion text PRIMARY KEY,
  id_usuario text,
  "timestamp" timestamptz,
  canal text,
  tipo text,
  texto text,
  tema text,
  sentimiento numeric,
  idioma text,
  pais text,
  estado text,
  ciudad text,
  dispositivo text,
  longitud_texto integer,
  reacciones_recibidas integer,
  etiquetas text[],
  motivo text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint

CREATE TABLE IF NOT EXISTS public.etl_bitacora (
  id bigserial PRIMARY KEY,
  etapa text NOT NULL,
  archivo text,
  recibidos integer,
  aceptados integer,
  transformados integer,
  rechazados integer,
  detalle jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
--> statement-breakpoint

CREATE OR REPLACE FUNCTION public.interacciones_privacidad()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT COALESCE((SELECT consentimiento_datos FROM public.usuarios WHERE id_usuario = NEW.id_usuario), false) THEN
    NEW.pais := NULL;
    NEW.estado := NULL;
    NEW.ciudad := NULL;
  END IF;
  IF NEW.texto IS NOT NULL AND NEW.longitud_texto IS NULL THEN
    NEW.longitud_texto := length(NEW.texto);
  END IF;
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;
--> statement-breakpoint

DROP TRIGGER IF EXISTS trg_interacciones_privacidad ON public.interacciones;
--> statement-breakpoint
CREATE TRIGGER trg_interacciones_privacidad
BEFORE INSERT OR UPDATE ON public.interacciones
FOR EACH ROW EXECUTE FUNCTION public.interacciones_privacidad();
