# Sky ✦

> **Publicada (2026-12-30):** https://sky-neon-delta.vercel.app/
> Proyecto Firebase `sky-app-b534d`, repositorio GitHub `sky`, proyecto Vercel `sky`.
> Para actualizarla: reemplazar los archivos cambiados en tu carpeta `sky`,
> luego `git add .`, `git commit -m "Sky animada"` y `git push`; Vercel publica solo.
> No borres tu `.env.local` ni tu carpeta `.git` al descomprimir el ZIP: extrae encima.

App de rutina diaria, hábitos tipo agenda y sección de estudiante.
Hecha igual que My Wallet: **React + Vite + Firebase (Auth + Firestore)**, lista para GitHub y Vercel.
Temas de colores para elegir, pensada primero para el celular, en **español e inglés** (botoncito 🌐 EN/ES).

> Nombre oficial elegido por Marian el 29 de diciembre de 2026: **Sky**, como su perrita yorkie, que también es la mascota de la app.

## Lo que trae la versión 1

Diseñada con las respuestas de Marian en la entrevista del 28 de diciembre de 2026,
principalmente para ella, que trabaja y va a estudiar:

- **Pantalla principal:** arriba una frase que la motiva (rota cada día, en español o inglés
  según el idioma) y su progreso; debajo, la agenda del día.
- **Horario por horas exactas:** línea de tiempo con la hora de cada hábito y de cada clase,
  no solo mañana/tarde/noche.
- **Primeros hábitos de ejemplo** (borrables y editables, con horas de ejemplo):
  despertarse, trabajar en Uber, practicar inglés, estudiar, hacer ejercicio,
  grabar videos y cuidar su piel.
- Hábitos: crear, editar y eliminar; hora exacta, días de repetición, fecha de inicio y
  fecha final opcional. Se marcan tocando un **check grande**.
- **Racha suave:** un día libre no la rompe; solo dos días programados seguidos sin
  completar la reinician. Sin presión.
- **Temas de colores para elegir** como en My Wallet (oscuro dorado, rosa suave, océano,
  verde calma, lavanda y agenda de papel), con selector 🎨 en la pantalla principal y en
  Ajustes; el tema se guarda en su cuenta o en el dispositivo.
- **Recordatorios opcionales:** cada persona elige la hora del recordatorio de cada hábito
  o no pone ninguno. Nada impuesto. Las notificaciones del navegador solo se activan si
  ella toca el botón de permitir en Ajustes y funcionan con la app abierta en ese
  navegador; no son notificaciones push en segundo plano.
- Vista de semana (lunes a domingo).
- Notas del día con teclado y nota pequeña a mano, **y cuaderno** de páginas completas
  para escribir o dibujar a mano (dedo, lápiz o mouse), con título editable por página.
- **Sección de estudiante completa:** materias (crear/editar/eliminar), horario de clases
  por día y hora (crear/editar/eliminar), y tareas/entregas/exámenes con fecha.
- **Mascota y recompensas (opcional):** completar cada hábito de hoy da monedas
  predeterminadas solo por tiempo, sin selector y sin tabla por tipo:
  menos de 30 min = 5; 30 min a 1 h = 10; 1 a 2 h = 15; 2 a 3 h = 20;
  3 a 4 h = 25; más de 4 h = 30. Sin hora final (momentico) = 5.
  Son canjeables
  en la **tienda de Sky**, agrupada en Ropa / Accesorios / Comida / Camitas /
  Cositas: ropa como la de Sky real y más (chaqueta rosada 90, vestido rojo 110,
  suéter navideño 130, impermeable amarillo 85, pijama rosada 95, tutú de
  bailarina 115, con miniatura de Sky vestida), accesorios (moñito, pañoleta de
  mariquitas, gafas de sol, bufanda, collar con huellita, alitas, coronita, gorro
  de fiesta, corona de flores, mochilita, botitas, capa de superheroína, collar
  de perlas), comida que se compra y se guarda en la **despensa** (cantidad por
  tipo; al darle de comer se consume de ahí, y si no tiene puede comprarla en el
  momento), camitas con diseños elegibles (redonda rosada 80, casita 120, nube
  150, princesa con dosel 200; solo una puesta y al dormir se muestra la elegida)
  y cositas (pelotita, huesito de juguete, juguete).
  Sky base va sin pañoleta: al comprarla y ponerla, su imagen cambia a la versión con
  la pañoleta de mariquitas de su foto, y al quitarla vuelve a la base. Al poner una
  ropa, Sky se ve vestida de verdad en pose normal en todas las pestañas (solo una
  ropa a la vez; poner otra la reemplaza); durante las poses la ropa va como insignia.
  Con mascota personalizada, ropa y accesorios van como insignias sobre su foto.
  Cada hábito paga solo la primera vez que se marca ese día; desmarcar descuenta lo
  ganado sin dejar saldo negativo y volver a marcar no duplica. Los artículos se pueden
  poner/quitar y devolver por el mismo precio. En Ajustes, el interruptor
  "Mascota y recompensas" la oculta sin borrar saldo ni compras.
- **Sky viva y animada (2026-12-30):** respiración, rebotito suave, inclinación y
  meneo, sombra que acompaña y destellitos del tema; saluda al abrir la app con
  burbujita, dice una frase cortita de vez en cuando y reacciona al tocarla
  (salta/menea con corazones y frase distinta). Al completar un hábito, comer,
  bañarse, dormir y jugar usa sus poses con movimiento. Sin parpadeo, como pidió
  Marian, y respeta el movimiento reducido del dispositivo. La mascota
  personalizada (foto o personaje) se anima igual.
- **Cuidado de Sky tipo mascota virtual:** barras de Hambre y Felicidad que bajan
  suave con el tiempo, sin castigo (si tiene hambre solo avisa con cariño). Se le da
  comida comprada con monedas y guardada en su despensa (croquetas, zanahoria,
  manzana, queso, galletita de hueso, pollito, helado para perritos, pastelito,
  salmón) y se la puede
  acariciar tocando su imagen, con corazones y un saltito. También se la puede
  **bañar** (burbujas, sube Limpieza), **dormir/despertar** (pantalla suave oscura,
  Zzz, la Energía sube dormida; dormida no come ni juega) y **jugar** atrapando la
  pelotita 25 segundos (sube Felicidad, gasta un poco de Energía/Hambre y da un
  premio chiquito de monedas con tope diario). Cuatro barras: Hambre, Felicidad,
  Limpieza y Energía, todas sin castigo.
- Inglés/español con menú 🌐 en la pantalla principal y opción en Ajustes.
- **Sin Firebase configurado funciona en modo local** (localStorage), con datos de ejemplo la primera vez que se pueden borrar con un botón. Así la puedes probar de inmediato sin cuenta.
- **Con Firebase configurado**: registro e inicio de sesión con correo y contraseña, y cada usuaria guarda su información en su documento `users/{uid}` de Firestore, con sincronización en tiempo real.

## Probarla ya en tu computador (modo local, sin Firebase)

1. Descomprime `sky-v1.zip` y abre la carpeta `sky` en Visual Studio Code.
2. Abre la terminal de VS Code y ejecuta:

   ```bash
   npm install
   npm run dev
   ```

3. Abre en el navegador la dirección que muestra la terminal (normalmente `http://localhost:5173`).
4. Prueba los hábitos de ejemplo y bórralos con el botón **Borrar ejemplos** cuando quieras empezar con los tuyos.

## Conectar Firebase (cuentas y guardado en la nube)

⚠️ **Crea un proyecto Firebase NUEVO para Sky. No reutilices el proyecto de My Wallet**:
las dos apps guardan en el documento `users/{uid}`, así que si comparten proyecto se pisarían los datos entre sí.

1. Entra a [console.firebase.google.com](https://console.firebase.google.com) y crea un proyecto nuevo, por ejemplo `sky-app`. El plan gratuito Spark alcanza.
2. En el proyecto, ve a **Authentication → Sign-in method** y activa **Email/Password** (correo y contraseña).
3. Ve a **Firestore Database → Create database** y créala en modo de producción.
4. En **Firestore → Rules**, pega el contenido del archivo `firestore.rules` de este proyecto y publica. Esas reglas hacen que cada usuaria solo pueda leer y escribir su propio `users/{uid}`.
5. Ve a **Project settings → General → Your apps** y agrega una app **Web** (`</>`). Firebase te muestra un objeto `firebaseConfig` con `apiKey`, `authDomain`, etc.
6. En la carpeta del proyecto, copia `.env.example` como **`.env.local`** y pega ahí los valores:

   ```bash
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```

   `.env.local` está en `.gitignore`: no se sube a GitHub.
7. Detén y vuelve a correr `npm run dev`. Ahora la app pedirá iniciar sesión o crear cuenta. También queda el botón para usarla sin cuenta en ese dispositivo.
8. Crea tu cuenta de prueba y verifica en Firestore que apareció tu documento en `users/{tu-uid}`.

## Compilar

```bash
npm run build
```

Si termina sin errores, la carpeta `dist` queda lista. (Vercel hace este paso solo al desplegar.)

## Subir a GitHub

1. Crea un repositorio nuevo en GitHub, por ejemplo `sky` (sin README, para que no choque).
2. En la terminal de VS Code, dentro de la carpeta del proyecto:

   ```bash
   git init
   git add .
   git commit -m "Sky v1"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/sky.git
   git push -u origin main
   ```

   Cambia `TU-USUARIO` por tu usuario de GitHub. Confirma que `.env.local` **no** aparece en el commit.

## Desplegar en Vercel

1. En [vercel.com](https://vercel.com), **Add New → Project** e importa el repositorio `sky`.
2. Vercel detecta Vite solo: Build Command `npm run build`, Output Directory `dist`. No cambies nada.
3. Antes de desplegar, en **Environment Variables** agrega las mismas 6 variables `VITE_FIREBASE_*` de tu `.env.local`.
4. Toca **Deploy**. Al terminar, Vercel te da la dirección pública de la app.
5. En Firebase, ve a **Authentication → Settings → Authorized domains** y agrega el dominio de Vercel (por ejemplo `sky.vercel.app`) para que el inicio de sesión funcione ahí.
6. Abre la dirección en tu iPhone, crea tu cuenta y prueba crear un hábito. De ahí en adelante, cada cambio que subas a GitHub se despliega solo, igual que My Wallet.

## Estructura

```text
sky/
├── index.html
├── package.json
├── vite.config.js
├── .env.example        ← plantilla de variables (sin credenciales reales)
├── firestore.rules     ← reglas owner-only para users/{uid}
├── public/             ← PWA: manifest, sw.js (service worker) e iconos de Sky
└── src/
    ├── main.jsx
    ├── App.jsx         ← toda la app v1
    ├── firebase.js     ← conexión Firebase / modo local si no hay config
    ├── assets/sky.webp ← Sky base, sin pañoleta (a imagen de la perrita de Marian)
    ├── assets/sky-bandana.webp ← Sky con la pañoleta de mariquitas puesta
    ├── assets/sky-blink.webp / sky-happy.webp ← poses: parpadeando / saltando feliz
    ├── assets/sky-eating.webp / sky-sleeping.webp ← poses: comiendo / dormida
    ├── assets/sky-pink-jacket.webp / sky-red-dress.webp ← ropa: chaqueta rosada / vestido rojo
    ├── assets/sky-christmas-sweater.webp ← ropa: suéter navideño con gorrito Santa
    └── styles.css      ← temas de colores, mobile-first
```

## Fase 2 (después del 1 de enero)

- **Conexión con Muse** (todavía no está conectada): Marian quiere que Muse le ayude a
  organizar su día, registre hábitos cuando ella le diga y revise su progreso para
  motivarla. Se hará con el mismo proceso simple y privado de My Wallet: casilla de
  condiciones y Connect/Allow, sin copiar tokens, y cada usuaria solo con su información.
- **Personaje de tu mascota creado por tu Muse**: no hay galería de mascotas
  predefinidas; en Mascota/Ajustes cada persona crea la suya subiendo su foto
  (se recorta y comprime en el navegador y se guarda solo en su cuenta o
  dispositivo, privada). Si no sube una foto, se queda Sky por defecto. Sin
  conectar, esa foto es su mascota animada con marco. Al conectar Sky con Muse, el Muse de cada usuaria
  podrá leer la foto de SU cuenta, crear el personaje tierno de su mascota y
  guardarlo de vuelta en Sky (`petProfile.character`, estado
  `not_connected` → `waiting` → `ready`), junto con sus poses en
  `petProfile.poses` (`blink`, `happy`, `eating`, `sleeping`): parpadeando,
  feliz, comiendo y dormida, igual que Sky. La app ya muestra el personaje y
  sus poses cuando existen; sin poses, usa la foto/personaje con los
  movimientos de siempre. Su Muse también podrá crear versiones vestidas
  de su personaje y guardarlas en `petProfile.outfits`
  (`pinkJacket`, `redDress`, `christmasSweater`): si existen, su mascota se
  ve vestida de verdad en pose normal; si no, la ropa va como insignia. Cada foto y personaje quedan solo en la cuenta de su dueña: su Muse no
  los comparte con nadie. Todavía no está conectado; no se promete generación.
- Push real con servidor: Sky ya es PWA instalable con service worker y programa
  los recordatorios en el dispositivo para avisar con la app cerrada mientras el
  navegador mantenga vivo el worker. El aviso garantizado tras días sin abrirla
  requiere servidor push (VAPID + envío programado) al publicar; el service
  worker ya trae el manejador `push` listo.
- Convertir la escritura a mano en texto.
- Estadísticas más completas.


## Correcciones del 2026-12-29 (lista de Marian)

Hecho en código:

- **Cuaderno por materia**: en Estudiante cada materia tiene botón **📓 Abrir
  cuaderno** (lo crea si no existe). En Cuaderno se ven agrupados por materia
  más el personal; título y color de portada editables, páginas a mano y con
  teclado, eliminar cuaderno pasa sus páginas al personal (no se pierde nada)
  y apagar Estudiante no borra cuadernos.
- **Vista Agenda opcional** en Hoy y Semana, sin quitar la vista Lista que ya
  gustaba: selector Lista/Agenda guardado en cuenta/dispositivo. En Agenda se
  escribe cada cosa en su hora (toca una hora vacía), los bloques se editan y
  se marcan hechos igual, con monedas, racha, clases y ánimo intactos.
- **Recordatorios con la app cerrada (preparado)**: Sky es PWA instalable
  (`public/manifest.webmanifest` + `public/sw.js` + iconos). Al dar permiso en
  Ajustes, los recordatorios de hoy y mañana se programan en el service
  worker. En iPhone: abre la dirección publicada en Safari → Compartir →
  **Agregar a pantalla de inicio**, abre Sky desde el icono y permite
  notificaciones en Ajustes; prueba con **Probar notificación**. Límite
  honesto: si el sistema mata el worker o pasan días sin abrir Sky, el aviso
  garantizado requiere push con servidor, siguiente paso al publicar.
- **Conectar a Muse (preparado, no activo)**: en Ajustes quedó la casilla de
  condiciones y el botón **Conectar a Muse**, simple y privado como My
  Wallet, sin copiar tokens. Al tocarlo avisa con honestidad que la conexión
  todavía no está activa: se activa después de publicar y crear la cuenta.

Pendiente de Marian, paso a paso (sin tocar My Wallet):

1. **Cuenta y sincronización**: crear el proyecto Firebase **nuevo** de Sky y
   seguir la sección «Conectar Firebase» de arriba (Auth correo/contraseña,
   Firestore, reglas `firestore.rules`, `.env.local` con las 6 variables).
   Con la cuenta creada, computador, tablet y celular ven los mismos cambios.
2. **Publicar**: repositorio GitHub **nuevo** `sky` y proyecto Vercel **nuevo**
   (secciones de arriba), variables `VITE_FIREBASE_*` en Vercel y dominio de
   Vercel en Firebase → Authentication → Authorized domains. Así Sky funciona
   siempre con su propio enlace, sin depender de Vite encendido.
3. **Instalar y probar recordatorios**: agregar Sky a la pantalla de inicio
   del iPhone, permitir notificaciones y probar un recordatorio con la app
   cerrada.
4. **Conectar Muse**: cuando Sky esté publicada y con cuenta, se activa la
   conexión simple y privada; cada usuaria conecta solo su cuenta con su Muse.
