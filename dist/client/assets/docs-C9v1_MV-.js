import{t as e}from"./jsx-runtime-CXCudH8Z.js";import{t}from"./link-DiZKOG2p.js";var n=e(),r=[[`GET`,`/API/PUBLIC/INTERACCIONES/`,`?limit=1000 → { datos: Interaccion[] }. 200 / 401`],[`GET`,`/API/PUBLIC/analitica`,`Resumen histórico del padrón, cuarentena y seguimiento. 200 / 401`],[`POST`,`/API/PUBLIC/ETL/cargar`,`Carga idempotente del dataset depurado. 201 / 400 / 401`]],i=({children:e})=>(0,n.jsx)(`pre`,{className:`overflow-x-auto rounded-md border bg-muted p-4 font-mono text-xs leading-relaxed`,children:e});function a(){return(0,n.jsxs)(`main`,{className:`mx-auto max-w-4xl space-y-10 px-4 py-10 md:px-8`,children:[(0,n.jsxs)(`div`,{children:[(0,n.jsx)(t,{to:`/dashboard`,className:`font-mono text-xs text-primary`,children:`← Dashboard`}),(0,n.jsx)(`h1`,{className:`mt-2 text-4xl font-bold`,children:`API y fórmulas`}),(0,n.jsx)(`p`,{className:`mt-2 text-muted-foreground`,children:`El inicio de sesión usa Neon Auth. Los endpoints de datos validan el token y consultan Neon mediante el backend.`})]}),(0,n.jsxs)(`section`,{className:`space-y-3`,children:[(0,n.jsx)(`h2`,{className:`text-2xl font-semibold`,children:`Endpoints REST`}),(0,n.jsx)(`div`,{className:`divide-y rounded-lg border bg-card`,children:r.map(([e,t,r])=>(0,n.jsxs)(`div`,{className:`grid gap-1 p-3 md:grid-cols-[110px_300px_1fr]`,children:[(0,n.jsx)(`span`,{className:`font-mono text-xs font-semibold text-primary`,children:e}),(0,n.jsx)(`span`,{className:`font-mono text-xs`,children:t}),(0,n.jsx)(`span`,{className:`text-sm text-muted-foreground`,children:r})]},e+t))}),(0,n.jsx)(`h3`,{className:`pt-2 font-semibold`,children:`Contrato para Postman (crear)`}),(0,n.jsx)(i,{children:`POST /API/PUBLIC/INTERACCIONES/
Authorization: Bearer <token>
Content-Type: application/json

{
  "id_usuario": "U000001",
  "canal": "Discord",
  "tipo": "comentario",
  "texto": "¡Qué buena convención!",
  "tema": "eventos_convenciones",
  "sentimiento": 0.8,
  "dispositivo": "Android",
  "etiquetas": ["evento", "arte"]
}`}),(0,n.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:`Valores válidos — canal: Telegram, Facebook, Instagram, TikTok, Twitter/X, Discord · tipo: mensaje, comentario, reaccion, respuesta_encuesta, rsvp_evento · sentimiento entre -1 y 1. Si el usuario no dio consentimiento, la base de datos borra país, estado y ciudad automáticamente.`})]}),(0,n.jsxs)(`section`,{className:`space-y-3`,children:[(0,n.jsx)(`h2`,{className:`text-2xl font-semibold`,children:`Configuración del frontend`}),(0,n.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Configura `,(0,n.jsx)(`code`,{className:`font-mono text-primary`,children:`DATABASE_URL`}),` y `,(0,n.jsx)(`code`,{className:`font-mono text-primary`,children:`NEON_AUTH_JWKS_URL`}),` en el servidor, y `,(0,n.jsx)(`code`,{className:`font-mono text-primary`,children:`VITE_NEON_AUTH_URL`}),` para Neon Auth en el navegador. La conexión SQL nunca sale del backend.`]})]}),(0,n.jsxs)(`section`,{className:`space-y-3`,children:[(0,n.jsx)(`h2`,{className:`text-2xl font-semibold`,children:`WebSockets`}),(0,n.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:`El dashboard se suscribe a los cambios (INSERT, UPDATE, DELETE) de la tabla de interacciones por un canal WebSocket. Cada evento se aplica al conjunto vigente en memoria y los indicadores se recalculan; una eliminación resta el registro y una modificación reemplaza sus valores.`})]}),(0,n.jsxs)(`section`,{className:`space-y-3`,children:[(0,n.jsx)(`h2`,{className:`text-2xl font-semibold`,children:`Definición de indicadores`}),(0,n.jsxs)(`p`,{className:`text-sm text-muted-foreground`,children:[`Sea I el conjunto vigente de interacciones, n = |I| y s`,(0,n.jsx)(`sub`,{children:`i`}),` el sentimiento de i (solo las que lo tienen).`]}),(0,n.jsx)(i,{children:`Total                 = n
Usuarios únicos       = |{ id_usuario(i) : i ∈ I }|
Sentimiento promedio  = Σ s_i / |S|
% negativas           = |{ s_i < -0.2 }| / |S| × 100
% positivas           = |{ s_i >  0.2 }| / |S| × 100
Reacciones promedio   = Σ reacciones_i / n
Mapa de calor[d][h]   = |{ i : díaSemana(t_i − 6h) = d, ⌊hora(t_i − 6h)/3⌋ = h }|

Histórico (padrón U, N = |U|):
Tasa de riesgo        = |{ u : estatus = en_riesgo }| / N × 100
Tasa de activos       = |{ u : estatus = activo }| / N × 100
% consentimiento      = |{ u : consentimiento = sí }| / N × 100
Ubicación por estado  = solo usuarios con consentimiento`})]})]})}export{a as component};