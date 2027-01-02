import { Fragment, cloneElement, useEffect, useMemo, useRef, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from './firebase.js';
import skyCharacterImage from './assets/sky-character.webp'; // Sky 3D realista aprobada, recortada sin fondo: personaje, no foto
import skyBabyImage from './assets/sky-baby.webp'; // Sky bebé primera pantalla Mascota, como Angela (2026-12-30)
import skyBabyEatingOpenImage from './assets/sky-baby-eating-open.webp';
import skyBabyEatingChewImage from './assets/sky-baby-eating-chew.webp';
import skyBabySleepingImage from './assets/sky-baby-sleeping.webp';
import skyBabyToothbrushImage from './assets/sky-baby-toothbrush.webp';
import skyBandanaImage from './assets/sky-bandana.webp';
import skyBandanaEatingOpenImage from './assets/sky-bandana-eating-open.webp';
import skyBandanaEatingChewImage from './assets/sky-bandana-eating-chew.webp';
import skyPinkJacketEatingOpenImage from './assets/sky-pink-jacket-eating-open.webp';
import skyPinkJacketEatingChewImage from './assets/sky-pink-jacket-eating-chew.webp';
import skyRedDressEatingOpenImage from './assets/sky-red-dress-eating-open.webp';
import skyRedDressEatingChewImage from './assets/sky-red-dress-eating-chew.webp';
import skyChristmasSweaterEatingOpenImage from './assets/sky-christmas-sweater-eating-open.webp';
import skyChristmasSweaterEatingChewImage from './assets/sky-christmas-sweater-eating-chew.webp';
import skyRaincoatEatingOpenImage from './assets/sky-raincoat-eating-open.webp';
import skyRaincoatEatingChewImage from './assets/sky-raincoat-eating-chew.webp';
import skyPajamaEatingOpenImage from './assets/sky-pajama-eating-open.webp';
import skyPajamaEatingChewImage from './assets/sky-pajama-eating-chew.webp';
import skyTutuEatingOpenImage from './assets/sky-tutu-eating-open.webp';
import skyTutuEatingChewImage from './assets/sky-tutu-eating-chew.webp';
import skyDenimVestEatingOpenImage from './assets/sky-denim-vest-eating-open.webp';
import skyDenimVestEatingChewImage from './assets/sky-denim-vest-eating-chew.webp';
import skyStarDressEatingOpenImage from './assets/sky-star-dress-eating-open.webp';
import skyStarDressEatingChewImage from './assets/sky-star-dress-eating-chew.webp';
import skyBabyEatingAnimImage from './assets/sky-baby-eating-anim.webp';
import skyBandanaEatingAnimImage from './assets/sky-bandana-eating-anim.webp';
import skyPinkJacketEatingAnimImage from './assets/sky-pink-jacket-eating-anim.webp';
import skyRedDressEatingAnimImage from './assets/sky-red-dress-eating-anim.webp';
import skyChristmasSweaterEatingAnimImage from './assets/sky-christmas-sweater-eating-anim.webp';
import skyRaincoatEatingAnimImage from './assets/sky-raincoat-eating-anim.webp';
import skyPajamaEatingAnimImage from './assets/sky-pajama-eating-anim.webp';
import skyTutuEatingAnimImage from './assets/sky-tutu-eating-anim.webp';
import skyDenimVestEatingAnimImage from './assets/sky-denim-vest-eating-anim.webp';
import skyStarDressEatingAnimImage from './assets/sky-star-dress-eating-anim.webp';
import skyPinkJacketImage from './assets/sky-pink-jacket.webp';
import skyRedDressImage from './assets/sky-red-dress.webp';
import skyChristmasSweaterImage from './assets/sky-christmas-sweater.webp';
import skyRaincoatImage from './assets/sky-raincoat.webp';
import skyPajamaImage from './assets/sky-pajama.webp';
import skyTutuImage from './assets/sky-tutu.webp';
import skyDenimVestImage from './assets/sky-denim-vest.webp';
import skyStarDressImage from './assets/sky-star-dress.webp';
import skyBabyBlinkImage from './assets/sky-baby-blink.webp';
import skyCharacterBlinkImage from './assets/sky-character-blink.webp';
import skyBandanaBlinkImage from './assets/sky-bandana-blink.webp';
import skyPinkJacketBlinkImage from './assets/sky-pink-jacket-blink.webp';
import skyRedDressBlinkImage from './assets/sky-red-dress-blink.webp';
import skyChristmasSweaterBlinkImage from './assets/sky-christmas-sweater-blink.webp';
import skyRaincoatBlinkImage from './assets/sky-raincoat-blink.webp';
import skyPajamaBlinkImage from './assets/sky-pajama-blink.webp';
import skyTutuBlinkImage from './assets/sky-tutu-blink.webp';
import skyDenimVestBlinkImage from './assets/sky-denim-vest-blink.webp';
import skyStarDressBlinkImage from './assets/sky-star-dress-blink.webp';
import bedRoundImage from './assets/bed-round.webp';
import bedHouseImage from './assets/bed-house.webp';
import bedCloudImage from './assets/bed-cloud.webp';
import bedPrincessImage from './assets/bed-princess.webp';
import sceneBathroomImage from './assets/scene-bathroom.webp';
import sceneBedroomImage from './assets/scene-bedroom.webp';
import sceneKitchenWinterImage from './assets/scene-kitchen-winter.webp';
import sceneKitchenSpringImage from './assets/scene-kitchen-spring.webp';
import sceneKitchenSummerImage from './assets/scene-kitchen-summer.webp';
import sceneKitchenAutumnImage from './assets/scene-kitchen-autumn.webp';
import kitchenTableImage from './assets/kitchen-table.webp';
import sceneHappyWinterImage from './assets/scene-happy-winter.webp';
import sceneHappySpringImage from './assets/scene-happy-spring.webp';
import sceneHappySummerImage from './assets/scene-happy-summer.webp';
import sceneHappyAutumnImage from './assets/scene-happy-autumn.webp';

// Sky quietica como Angela, con gestos suaves y pestañeo: cada versión
// de ojos cerrados es la MISMA imagen (bebé/ropa) con solo los párpados
// cerrados, mismo tamaño, para que no salte la imagen al pestañear.
// Sin imagen vieja en recuadro: saludar, acariciar, dormir o bañarla
// nunca cambia a la foto anterior; siempre Sky bebé/3D personaje.


// Emojis de estado de ánimo de Sky (2026-12-29): Marian quitó la nota del
// día de Hoy y puso caritas de Sky para marcar cómo se siente. Son de Sky
// por defecto; cuando una usuaria conecte Sky con Muse, su Muse podrá
// crear los emojis de su propia mascota (petProfile.moodEmojis, fase futura).
const moodOf = (data, key) => { const v = (data?.moods || {})[key]; return typeof v === 'string' ? { id: v, comment: '' } : (v || { id: '', comment: '' }); };
const MOODS = [
  { id: 'happy', color: '#f5b301', badge: '☀️', image: skyBabyImage, es: 'Feliz', en: 'Happy', msgEs: '¡Qué bonito! Sky celebra contigo. 💛', msgEn: 'How lovely! Sky celebrates with you. 💛' },
  { id: 'calm', color: '#3fa46a', badge: '🌿', image: skyBabyImage, es: 'Tranquila', en: 'Calm', msgEs: 'Respira suave. Hoy a tu ritmo. 🌿', msgEn: 'Breathe softly. Today at your pace. 🌿' },
  { id: 'motivated', color: '#ff7a1a', badge: '⚡', image: skyBabyImage, es: 'Motivada', en: 'Motivated', msgEs: '¡Esa es la actitud! Paso a paso. ✨', msgEn: "That's the spirit! Step by step. ✨" },
  { id: 'tired', color: '#7c6bd9', badge: '🌙', image: skyBabyImage, es: 'Cansada', en: 'Tired', msgEs: 'Descansar también es parte de tu rutina. 💛', msgEn: 'Resting is also part of your routine. 💛' },
  { id: 'sad', color: '#3d8bfd', badge: '💧', image: skyBabyImage, es: 'Triste', en: 'Sad', msgEs: 'Sky te acompaña. Hoy suavecito, sin presión. 🫂', msgEn: 'Sky is with you. Gently today, no pressure. 🫂' },
  { id: 'stressed', color: '#e5484d', badge: '🌀', image: skyBabyImage, es: 'Estresada', en: 'Stressed', msgEs: 'Una cosita a la vez. Tú puedes. 💛', msgEn: 'One little thing at a time. You can do this. 💛' },
  { id: 'angry', color: '#c1121f', badge: '💢', image: skyBabyImage, es: 'Enojada', en: 'Angry', msgEs: 'Respira hondo. Está bien sentir enojo, ya pasará. 💛', msgEn: "Take a deep breath. It's okay to feel angry, it will pass. 💛" },
];

const LOCAL_KEY = 'my-routine-data-v1';
const LANG_KEY = 'my-routine-lang';
const THEME_KEY = 'my-routine-theme';
const STUDENT_KEY = 'my-routine-student-section';
const PET_KEY = 'sky-pet-rewards';
const NOTEBOOK_KEY = 'sky-notebook-section';
const NOTIFIED_KEY = 'my-routine-notified';
const VIEW_KEY = 'sky-view-mode';

// Nombre oficial elegido por Marian el 2026-12-29: Sky, como su perrita.
const APP_NAME = 'Sky';

// --- Conexión Sky con Muse (patrón My Wallet) ---
// Simple para Marian: casilla de condiciones + tocar Conectar a Muse,
// sin copiar tokens y sin ventanas emergentes (navegación completa, así
// funciona también desde el icono instalado). Cada usuaria conecta solo
// su propio Muse con su sesión de Sky; su información es privada.
const SKY_API_URL = String(
  import.meta.env.VITE_SKY_API_URL
    || 'https://sky-assistant-api.marianquinteromunoz.workers.dev',
).replace(/\/+$/, '');
const MUSE_TERMS_KEY = 'skyClaudeTermsAcceptedAt';
const MUSE_TERMS_WINDOW_MS = 30 * 60 * 1000;

function rememberMuseTerms() {
  try {
    localStorage.setItem(MUSE_TERMS_KEY, String(Date.now()));
  } catch {
    // Sin almacenamiento, al volver se pedirá Permitir en el modal.
  }
}

function forgetMuseTerms() {
  try {
    localStorage.removeItem(MUSE_TERMS_KEY);
  } catch {
    // Nada que limpiar si el navegador bloquea el almacenamiento.
  }
}

function museTermsRecentlyAccepted() {
  try {
    const acceptedAt = Number(localStorage.getItem(MUSE_TERMS_KEY) || 0);
    const age = Date.now() - acceptedAt;
    return acceptedAt > 0 && age >= 0 && age < MUSE_TERMS_WINDOW_MS;
  } catch {
    return false;
  }
}

// Al volver de Muse, el authorize de la API redirige a Sky con estos
// parámetros. Sin los tres obligatorios no hay solicitud que completar.
function readOAuthRequest() {
  try {
    const params = new URLSearchParams(window.location.search);
    const clientId = params.get('oauth_client_id') || '';
    const redirectUri = params.get('oauth_redirect_uri') || '';
    const codeChallenge = params.get('oauth_code_challenge') || '';
    if (!clientId || !redirectUri || !codeChallenge) return null;
    return {
      client_id: clientId,
      redirect_uri: redirectUri,
      scope: params.get('oauth_scope') || 'read write advice',
      state: params.get('oauth_state') || '',
      code_challenge: codeChallenge,
      code_challenge_method: params.get('oauth_code_challenge_method') || 'S256',
    };
  } catch {
    return null;
  }
}

function buildMuseConnectUrl() {
  const api = new URL(SKY_API_URL);
  const spec = {
    credential: {
      domains: [api.hostname],
      name: 'custom.sky-oauth',
      oauth: {
        authorization_url: `${SKY_API_URL}/oauth/authorize`,
        issuer_domain: api.hostname,
        redirect_uri: 'https://agent.meta.ai/api/hatch/oauth/callback',
        registration_url: `${SKY_API_URL}/oauth/register`,
        revoke_url: `${SKY_API_URL}/oauth/revoke`,
        scope: 'read write advice',
        token_endpoint_auth_method: 'none',
        token_url: `${SKY_API_URL}/oauth/token`,
      },
    },
    version: 1,
  };
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(spec))))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
  return `https://agent.meta.ai/connect/oauth?service=sky-oauth&spec=${encoded}`;
}

// Llamadas a la API de Sky con el ID token de Firebase de la usuaria.
// El token nunca se muestra ni se guarda en la app: solo viaja en el
// encabezado Authorization de esta petición.
async function skyApiRequest(currentUser, path, options = {}) {
  const idToken = await currentUser.getIdToken();
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 20000);
  let response;
  try {
    response = await fetch(`${SKY_API_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${idToken}`,
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {}),
      },
    });
  } finally {
    window.clearTimeout(timeout);
  }
  const payload = await response.json().catch(() => null);
  if (!response.ok) throw new Error('sky_api_error');
  return payload;
}

function isMuseConnected(status) {
  return status?.status === 'connected'
    || status?.connected === true
    || status?.connection?.status === 'connected'
    || status?.connection?.connected === true;
}

// Tienda de Sky: artículos únicos (no se cobran dos veces), equipables y
// devolvibles por el mismo precio. Ropa como la de Sky real (2026-12-29):
// al ponerla, Sky por defecto se ve vestida de verdad en pose normal; solo
// una ropa puesta a la vez. Accesorios y cositas van como insignias, y la
// ropa también es insignia durante las poses o con mascota personalizada
// (hasta que su Muse cree su personaje vestido, ver petProfile.outfits).
const SKY_OUTFITS = {
  pinkJacket: skyPinkJacketImage,
  redDress: skyRedDressImage,
  christmasSweater: skyChristmasSweaterImage,
  raincoat: skyRaincoatImage,
  pajama: skyPajamaImage,
  tutu: skyTutuImage,
  denimVest: skyDenimVestImage,
  starDress: skyStarDressImage,
};
// Poses COMPLETAS de comer por outfit/base (Marian, 2027-01-01):
// cada pose es Sky entera con su ropa, mismo lienzo/tamaño que la
// imagen normal. Nada de overlay de cara: la carita borrosa sin
// rasgos venía de recortar/fundir una cara sobre el outfit.
const SKY_EATING_POSES = {
  none: [skyBabyEatingOpenImage, skyBabyEatingChewImage],
  bandana: [skyBandanaEatingOpenImage, skyBandanaEatingChewImage],
  pinkJacket: [skyPinkJacketEatingOpenImage, skyPinkJacketEatingChewImage],
  redDress: [skyRedDressEatingOpenImage, skyRedDressEatingChewImage],
  christmasSweater: [skyChristmasSweaterEatingOpenImage, skyChristmasSweaterEatingChewImage],
  raincoat: [skyRaincoatEatingOpenImage, skyRaincoatEatingChewImage],
  pajama: [skyPajamaEatingOpenImage, skyPajamaEatingChewImage],
  tutu: [skyTutuEatingOpenImage, skyTutuEatingChewImage],
  denimVest: [skyDenimVestEatingOpenImage, skyDenimVestEatingChewImage],
  starDress: [skyStarDressEatingOpenImage, skyStarDressEatingChewImage],
};

// Animación realista de comer (Marian, 2027-01-01): WebP animado con
// transparencia por outfit, mismo lienzo/tamaño que la imagen normal.
// Sky abre la boca, mastica con cachetes y ojitos cerrados y se mueve
// natural, sin hacerse pequeña ni cara borrosa. Solo se descarga la
// animación del outfit puesto, al entrar a la cocina.
const SKY_EATING_ANIM = {
  none: skyBabyEatingAnimImage,
  bandana: skyBandanaEatingAnimImage,
  pinkJacket: skyPinkJacketEatingAnimImage,
  redDress: skyRedDressEatingAnimImage,
  christmasSweater: skyChristmasSweaterEatingAnimImage,
  raincoat: skyRaincoatEatingAnimImage,
  pajama: skyPajamaEatingAnimImage,
  tutu: skyTutuEatingAnimImage,
  denimVest: skyDenimVestEatingAnimImage,
  starDress: skyStarDressEatingAnimImage,
};
const SKY_BLINK = new Map([
  [skyBabyImage, skyBabyBlinkImage],
  [skyCharacterImage, skyCharacterBlinkImage],
  [skyBandanaImage, skyBandanaBlinkImage],
  [skyPinkJacketImage, skyPinkJacketBlinkImage],
  [skyRedDressImage, skyRedDressBlinkImage],
  [skyChristmasSweaterImage, skyChristmasSweaterBlinkImage],
  [skyRaincoatImage, skyRaincoatBlinkImage],
  [skyPajamaImage, skyPajamaBlinkImage],
  [skyTutuImage, skyTutuBlinkImage],
  [skyDenimVestImage, skyDenimVestBlinkImage],
  [skyStarDressImage, skyStarDressBlinkImage],
]);
// Camitas con diseños (2026-12-29): solo una puesta a la vez; al dormir se
// muestra la elegida junto a la pose pancita arriba.
// Precarga inmediata (antes del primer render) de Sky bebé y Sky 3D
// personaje, para que al ingresar nunca aparezca otra imagen primero.
if (typeof Image !== 'undefined') {
  [skyBabyImage, skyCharacterImage, skyBabyBlinkImage, skyCharacterBlinkImage, skyBabySleepingImage, ...Object.values(SKY_EATING_POSES).flat()].forEach((src) => {
    const img = new Image();
    img.fetchPriority = 'high';
    img.decoding = 'async';
    img.src = src;
  });
}
const BED_IMAGES = {
  bedRound: bedRoundImage,
  bedHouse: bedHouseImage,
  bedCloud: bedCloudImage,
  bedPrincess: bedPrincessImage,
};
const SHOP_ITEMS = [
  { id: 'pinkJacket', group: 'clothes', icon: '👚', price: 90, name: { es: 'Chaqueta rosada', en: 'Pink jacket' }, desc: { es: 'Como la de Sky, con morado', en: 'Like Sky\'s, with purple' } },
  { id: 'redDress', group: 'clothes', icon: '👗', price: 110, name: { es: 'Vestido rojo', en: 'Red dress' }, desc: { es: 'De terciopelo, con cinturón y moñito', en: 'Velvet, with belt and little bow' } },
  { id: 'christmasSweater', group: 'clothes', icon: '🎄', price: 130, name: { es: 'Suéter navideño', en: 'Christmas sweater' }, desc: { es: 'Rojo y verde, con gorrito Santa', en: 'Red and green, with Santa hat' } },
  { id: 'raincoat', group: 'clothes', icon: '🧥', price: 85, name: { es: 'Impermeable amarillo', en: 'Yellow raincoat' }, desc: { es: 'Para salir aunque llueva', en: 'For going out in the rain' } },
  { id: 'pajama', group: 'clothes', icon: '🌙', price: 95, name: { es: 'Pijama rosada', en: 'Pink pajama' }, desc: { es: 'Suavecita para dormir', en: 'Soft and cozy for sleeping' } },
  { id: 'tutu', group: 'clothes', icon: '🩰', price: 115, name: { es: 'Tutú de bailarina', en: 'Ballerina tutu' }, desc: { es: 'Para bailar de felicidad', en: 'For dancing with joy' } },
  { id: 'bow', group: 'accessories', icon: '🎀', price: 30, name: { es: 'Moñito', en: 'Little bow' }, desc: { es: 'Para verse más tierna', en: 'To look extra cute' } },
  { id: 'bandana', group: 'accessories', icon: '🐞', price: 40, name: { es: 'Pañoleta de mariquitas', en: 'Ladybug bandana' }, desc: { es: 'La de su foto, se le pone de verdad', en: 'The one from her photo, really worn' } },
  { id: 'sunglasses', group: 'accessories', icon: '🕶️', price: 45, name: { es: 'Gafas de sol', en: 'Sunglasses' }, desc: { es: 'Con mucho estilo', en: 'So stylish' } },
  { id: 'scarf', group: 'accessories', icon: '🧣', price: 55, name: { es: 'Bufanda', en: 'Scarf' }, desc: { es: 'Calientita para el invierno', en: 'Warm for winter' } },
  { id: 'pawCollar', group: 'accessories', icon: '🐾', price: 65, name: { es: 'Collar con huellita', en: 'Paw collar' }, desc: { es: 'Con dije de huellita dorada', en: 'With a golden paw charm' } },
  { id: 'wings', group: 'accessories', icon: '🪽', price: 100, name: { es: 'Alitas', en: 'Little wings' }, desc: { es: 'Como un angelito', en: 'Like a little angel' } },
  { id: 'crown', group: 'accessories', icon: '👑', price: 120, name: { es: 'Coronita', en: 'Little crown' }, desc: { es: 'La reina de tu rutina', en: 'Queen of your routine' } },
  { id: 'partyHat', group: 'accessories', icon: '🥳', price: 35, name: { es: 'Gorro de fiesta', en: 'Party hat' }, desc: { es: 'Para celebrar tus logros', en: 'To celebrate your wins' } },
  { id: 'flowerCrown', group: 'accessories', icon: '🌸', price: 50, name: { es: 'Corona de flores', en: 'Flower crown' }, desc: { es: 'Tierna como la primavera', en: 'Sweet as spring' } },
  { id: 'backpack', group: 'accessories', icon: '🎒', price: 60, name: { es: 'Mochilita', en: 'Little backpack' }, desc: { es: 'Lista para la aventura', en: 'Ready for adventure' } },
  { id: 'boots', group: 'accessories', icon: '🥾', price: 65, name: { es: 'Botitas', en: 'Little boots' }, desc: { es: 'Para pasear con estilo', en: 'For stylish walks' } },
  { id: 'superheroCape', group: 'accessories', icon: '🦸', price: 70, name: { es: 'Capa de superheroína', en: 'Superhero cape' }, desc: { es: 'La heroína de tu rutina', en: 'The hero of your routine' } },
  { id: 'pearlCollar', group: 'accessories', icon: '📿', price: 75, name: { es: 'Collar de perlas', en: 'Pearl collar' }, desc: { es: 'Elegante y brillante', en: 'Elegant and shiny' } },
  { id: 'bedRound', group: 'beds', icon: '🛏️', price: 80, name: { es: 'Camita redonda rosada', en: 'Round pink bed' }, desc: { es: 'Suavecita con corazón', en: 'Soft with a little heart' } },
  { id: 'bedHouse', group: 'beds', icon: '🏠', price: 120, name: { es: 'Camita casita', en: 'Little house bed' }, desc: { es: 'Su casita para soñar', en: 'Her little dream house' } },
  { id: 'bedCloud', group: 'beds', icon: '☁️', price: 150, name: { es: 'Camita nube', en: 'Cloud bed' }, desc: { es: 'Como dormir en una nube', en: 'Like sleeping on a cloud' } },
  { id: 'bedPrincess', group: 'beds', icon: '👑', price: 200, name: { es: 'Camita princesa con dosel', en: 'Princess canopy bed' }, desc: { es: 'Digna de una princesa', en: 'Fit for a princess' } },
  { id: 'ballToy', group: 'things', icon: '🎾', price: 35, name: { es: 'Pelotita', en: 'Little ball' }, desc: { es: 'Su favorita para jugar', en: 'Her favorite for playing' } },
  { id: 'boneToy', group: 'things', icon: '🦴', price: 40, name: { es: 'Huesito de juguete', en: 'Toy bone' }, desc: { es: 'Para morder feliz', en: 'For happy chewing' } },
  { id: 'toy', group: 'things', icon: '🧸', price: 50, name: { es: 'Juguete', en: 'Toy' }, desc: { es: 'Para jugar contigo', en: 'To play with you' } },
  { id: 'denimVest', group: 'clothes', icon: '🦺', price: 45, name: { es: 'Chalequito de jean', en: 'Denim vest' }, desc: { es: 'Fresco y con estilo', en: 'Fresh and stylish' } },
  { id: 'starDress', group: 'clothes', icon: '⭐', price: 60, name: { es: 'Vestido de estrellas', en: 'Star dress' }, desc: { es: 'Brilla como Luna', en: 'Shines like Luna' } },
  { id: 'pumpkinHat', group: 'accessories', icon: '🎃', price: 25, name: { es: 'Gorrito calabaza', en: 'Pumpkin hat' }, desc: { es: 'Para Halloween', en: 'For Halloween' } },
  { id: 'santaHat', group: 'accessories', icon: '🎅', price: 25, name: { es: 'Gorrito Santa', en: 'Santa hat' }, desc: { es: 'Para Navidad', en: 'For Christmas' } },
  { id: 'heartGlasses', group: 'accessories', icon: '😍', price: 30, name: { es: 'Gafas de corazón', en: 'Heart glasses' }, desc: { es: 'Tiernas y divertidas', en: 'Cute and fun' } },
  { id: 'moonCharm', group: 'accessories', icon: '🌙', price: 35, name: { es: 'Dije de Luna', en: 'Luna charm' }, desc: { es: 'Luna siempre cerquita', en: 'Luna always close' } },
  { id: 'rainbowBed', group: 'beds', icon: '🌈', price: 70, name: { es: 'Camita arcoíris', en: 'Rainbow bed' }, desc: { es: 'Colores para soñar', en: 'Colors for dreaming' } },
  { id: 'moonBed', group: 'beds', icon: '🌙', price: 90, name: { es: 'Camita Luna', en: 'Luna bed' }, desc: { es: 'Bajo la lunita dorada', en: 'Under the golden moon' } },
  { id: 'frisbee', group: 'things', icon: '🥏', price: 20, name: { es: 'Frisbee', en: 'Frisbee' }, desc: { es: 'Para correr feliz', en: 'For happy running' } },
  { id: 'moonPlush', group: 'things', icon: '🌙', price: 40, name: { es: 'Peluchito Luna', en: 'Luna plush' }, desc: { es: 'Para abrazar al dormir', en: 'To hug at bedtime' } },
  { id: 'puzzleToy', group: 'things', icon: '🧩', price: 30, name: { es: 'Rompecabezas', en: 'Puzzle toy' }, desc: { es: 'Para pensar jugando', en: 'Think while playing' } },
  { id: 'bubbleToy', group: 'things', icon: '🫧', price: 15, name: { es: 'Burbujas', en: 'Bubbles' }, desc: { es: 'A perseguir burbujas', en: 'Chase the bubbles' } },
];
const CLOTHING_IDS = SHOP_ITEMS.filter((item) => item.group === 'clothes').map((item) => item.id);
const BED_IDS = SHOP_ITEMS.filter((item) => item.group === 'beds').map((item) => item.id);
// Grupos exclusivos: solo una ropa y una camita puestas a la vez.
const EXCLUSIVE_GROUPS = { clothes: CLOTHING_IDS, beds: BED_IDS };

// Comida que se compra (2026-12-29): se guarda en la despensa
// (rewards.pantry, cantidad por tipo) y al darle de comer se consume de
// ahí; si no tiene, puede comprarla en el momento al darle de comer.
const FOOD_ITEMS = [
  { id: 'kibble', icon: '🥣', price: 5, hunger: 20, happiness: 5, name: { es: 'Croquetas', en: 'Kibble' } },
  { id: 'carrot', icon: '🥕', price: 6, hunger: 18, happiness: 6, name: { es: 'Zanahoria', en: 'Carrot' } },
  { id: 'apple', icon: '🍎', price: 8, hunger: 25, happiness: 8, name: { es: 'Manzana', en: 'Apple' } },
  { id: 'cheese', icon: '🧀', price: 10, hunger: 22, happiness: 10, name: { es: 'Queso', en: 'Cheese' } },
  { id: 'boneCookie', icon: '🍪', price: 12, hunger: 20, happiness: 16, name: { es: 'Galletita de hueso', en: 'Bone cookie' } },
  { id: 'chicken', icon: '🍗', price: 15, hunger: 45, happiness: 12, name: { es: 'Pollito', en: 'Chicken' } },
  { id: 'dogIceCream', icon: '🍦', price: 18, hunger: 18, happiness: 28, name: { es: 'Helado para perritos', en: 'Dog ice cream' } },
  { id: 'cupcake', icon: '🧁', price: 20, hunger: 30, happiness: 25, name: { es: 'Pastelito', en: 'Cupcake' } },
  { id: 'salmon', icon: '🐟', price: 25, hunger: 55, happiness: 18, name: { es: 'Salmón', en: 'Salmon' } },
  { id: 'strawberry', icon: '🍓', price: 7, hunger: 16, happiness: 12, name: { es: 'Fresa', en: 'Strawberry' } },
  { id: 'banana', icon: '🍌', price: 7, hunger: 22, happiness: 8, name: { es: 'Banano', en: 'Banana' } },
  { id: 'yogurt', icon: '🥛', price: 9, hunger: 20, happiness: 12, name: { es: 'Yogur', en: 'Yogurt' } },
  { id: 'pumpkinSoup', icon: '🍲', price: 14, hunger: 38, happiness: 14, name: { es: 'Sopita de calabaza', en: 'Pumpkin soup' } },
];


const THEMES = [
  { id: 'gold', name: { es: 'Oscuro dorado', en: 'Dark gold' }, vars: { '--bg': '#070605', '--card': '#14110b', '--card-2': '#1b1710', '--accent': '#d4af37', '--accent-light': '#f3d27a', '--on-accent': '#1a1405', '--text': '#f5f1e6', '--muted': '#b3aa9c', '--border': 'rgba(212,175,55,.38)', '--input-bg': '#100d08', '--canvas-bg': '#12100b', '--nav-bg': 'rgba(10,8,5,.97)', '--chip-bg': '#241d11', '--glow': '#3a2c10', '--danger': '#f08a80' } },
  { id: 'rose', name: { es: 'Rosa suave', en: 'Soft rose' }, vars: { '--bg': '#1d1016', '--card': '#2a1820', '--card-2': '#35202a', '--accent': '#e58bb1', '--accent-light': '#f6c3d8', '--on-accent': '#2b0f1c', '--text': '#fdf0f5', '--muted': '#d3aebe', '--border': '#4a2c3a', '--input-bg': '#21131a', '--canvas-bg': '#24151d', '--nav-bg': 'rgba(29,16,22,.96)', '--chip-bg': '#3d2431', '--glow': '#3d1d2c', '--danger': '#ff9d9d' } },
  { id: 'ocean', name: { es: 'Océano', en: 'Ocean' }, vars: { '--bg': '#08141c', '--card': '#0f2231', '--card-2': '#143044', '--accent': '#38b6d3', '--accent-light': '#8fdcf0', '--on-accent': '#04222e', '--text': '#ecf7fb', '--muted': '#a5c6d4', '--border': '#1e4258', '--input-bg': '#0a1a26', '--canvas-bg': '#0c1f2d', '--nav-bg': 'rgba(8,20,28,.96)', '--chip-bg': '#1a3a4f', '--glow': '#0d2f42', '--danger': '#ff9d8a' } },
  { id: 'forest', name: { es: 'Verde calma', en: 'Calm green' }, vars: { '--bg': '#0c1710', '--card': '#15241a', '--card-2': '#1c3023', '--accent': '#5fbf77', '--accent-light': '#a5e3b5', '--on-accent': '#0a2412', '--text': '#effaf1', '--muted': '#aec9b5', '--border': '#294434', '--input-bg': '#101d14', '--canvas-bg': '#122016', '--nav-bg': 'rgba(12,23,16,.96)', '--chip-bg': '#223c2b', '--glow': '#17301f', '--danger': '#ff9d8a' } },
  { id: 'lavender', name: { es: 'Lavanda', en: 'Lavender' }, vars: { '--bg': '#14101f', '--card': '#201a33', '--card-2': '#2a2244', '--accent': '#a78bfa', '--accent-light': '#d3c2ff', '--on-accent': '#1d1238', '--text': '#f4f0ff', '--muted': '#bfb3dd', '--border': '#3a3060', '--input-bg': '#191331', '--canvas-bg': '#1c1636', '--nav-bg': 'rgba(20,16,31,.96)', '--chip-bg': '#322a52', '--glow': '#2a1f4d', '--danger': '#ff9db1' } },
  { id: 'paper', name: { es: 'Agenda de papel', en: 'Paper agenda' }, vars: { '--bg': '#f6f1e7', '--card': '#fffaf0', '--card-2': '#fffdf8', '--accent': '#8f5c0d', '--accent-light': '#744a08', '--on-accent': '#ffffff', '--text': '#2b2118', '--muted': '#66553f', '--border': '#d8c49c', '--input-bg': '#fffdf8', '--canvas-bg': '#fffdf8', '--nav-bg': 'rgba(255,250,240,.97)', '--chip-bg': '#f0e6d2', '--glow': '#f3e5c8', '--danger': '#b3261e' } },
];

const PHRASES = {
  es: [
    'Paso a paso, Marian: hoy también estás construyendo tu futuro. ✨',
    'No tienes que hacerlo perfecto, solo seguir avanzando.',
    'Tu constancia vale más que un día perfecto.',
    'Trabajas, estudias y creas: eso ya es ser productiva.',
    'Un hábito a la vez. Tú puedes con este día. 💛',
    'Descansar también es parte de tu rutina.',
    'Lo que haces hoy te acerca a la desarrolladora que quieres ser.',
    'Si hoy es difícil, hazlo suave, pero no te rindas.',
    'Tu progreso cuenta, aunque sea poquito.',
    'Organiza tu día, respira y empieza por lo primero.',
    'Eres buena en lo que te propones. Demuéstratelo hoy.',
    'Un día libre no borra todo lo que has avanzado.',
    'Tu futuro yo te va a agradecer este esfuerzo.',
    'Hoy es un buen día para cumplirte a ti misma.',
  ],
  en: [
    'Step by step, Marian: today you are building your future too. ✨',
    "You don't have to be perfect, just keep moving forward.",
    'Your consistency matters more than one perfect day.',
    'You work, study and create: that is already being productive.',
    'One habit at a time. You can handle this day. 💛',
    'Resting is also part of your routine.',
    'What you do today brings you closer to the developer you want to be.',
    'If today is hard, go gently, but do not give up.',
    'Your progress counts, even when it is small.',
    'Organize your day, breathe, and start with the first thing.',
    'You are good at what you set your mind to. Show yourself today.',
    'One day off does not erase how far you have come.',
    'Your future self will thank you for this effort.',
    'Today is a good day to keep a promise to yourself.',
  ],
};

const TEXT = {
  es: {
    today: 'Hoy', week: 'Semana', student: 'Estudiante', settings: 'Ajustes',
    morning: 'Mañana', afternoon: 'Tarde', night: 'Noche',
    addHabit: 'Agregar hábito', editHabit: 'Editar hábito', newHabit: 'Nuevo hábito',
    habitName: 'Nombre del hábito', icon: 'Icono', chooseIcon: 'Elegir icono', autoIcon: 'Automático según el nombre', time: 'Hora', block: 'Bloque del día',
    startDate: 'Fecha de inicio', endDate: 'Fecha final (opcional)',
    save: 'Guardar', cancel: 'Cancelar', delete: 'Eliminar', edit: 'Editar',
    progress: 'Progreso del día', streak: 'Racha', days: 'días', day: 'día',
    doneOf: 'de', completed: 'completados',
    emptyDay: 'No hay hábitos para este día. Agrega el primero con el botón +.',
    notes: 'Notas del día', notesPlaceholder: 'Escribe aquí tu nota del día…',
    handNote: 'Nota a mano', handHint: 'Dibuja o escribe con el dedo, lápiz o mouse.',
    saveDrawing: 'Guardar trazo', clearDrawing: 'Borrar trazo', drawingSaved: 'Trazo guardado ✓',
    subjects: 'Materias', addSubject: 'Agregar materia', subjectPlaceholder: 'Nombre de la materia',
    tasks: 'Tareas y exámenes', addTask: 'Agregar', editTask: 'Editar', newTask: 'Nueva tarea / examen',
    taskTitle: 'Título', subject: 'Materia', noSubject: 'Sin materia', type: 'Tipo',
    task: 'Tarea', exam: 'Examen', delivery: 'Entrega', date: 'Fecha',
    emptyTasks: 'Todavía no hay tareas ni exámenes. Agrega el primero.',
    emptySubjects: 'Agrega tu primera materia, por ejemplo Inglés o Matemáticas.',
    overdue: 'Vencida', pending: 'Pendientes', all: 'Todas',
    login: 'Iniciar sesión', register: 'Crear cuenta', email: 'Correo', password: 'Contraseña',
    haveAccount: '¿Ya tienes cuenta? Inicia sesión', noAccount: '¿No tienes cuenta? Créala',
    useLocal: 'Usar sin cuenta en este dispositivo',
    localMode: 'Modo local: tus datos se guardan solo en este dispositivo.',
    cloudMode: 'Cuenta conectada: tus datos se guardan en Firebase.',
    signOut: 'Cerrar sesión', signIn: 'Iniciar sesión',
    language: 'Idioma / Language', account: 'Cuenta',
    examplesBanner: 'Estos son datos de ejemplo para que pruebes la app.',
    deleteExamples: 'Borrar ejemplos',
    resetLocal: 'Borrar todos los datos locales',
    confirmDelete: '¿Seguro que quieres eliminar esto?',
    confirmReset: '¿Seguro? Se borrarán todos los datos guardados en este dispositivo.',
    loading: 'Cargando…', backToToday: 'Volver a hoy',
    weekOf: 'Semana del', noHabitsShort: 'Sin hábitos',
    authError: 'No se pudo completar. Revisa tu correo y contraseña e inténtalo otra vez.',
    dayNames: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    exWater: 'Ejemplo: tomar agua', exEnglish: 'Ejemplo: estudiar inglés',
    exPlan: 'Ejemplo: preparar mañana', exSubject: 'Ejemplo: Inglés',
    exTask: 'Ejemplo: entregar tarea',
    settingsText: 'Esta app guarda tu rutina, hábitos, notas, cuaderno y sección de estudiante. Tu información es privada: en Firebase solo tu cuenta puede ver tu documento.',
    notebook: 'Cuaderno', schedule: 'Horario del día', noTime: 'Sin hora',
    gentleStreak: 'Racha suave: un día libre no la rompe. 💛',
    theme: 'Tema de colores',
    studentSection: 'Sección de estudiante',
    studentSectionHint: 'Márcala si estudias. Si la desmarcas, se oculta la pestaña de estudiante y las clases y tareas de tu horario, pero no se borra nada: al volver a marcarla, todo reaparece igual.',
    studentSectionOn: 'Activada', studentSectionOff: 'Desactivada',
    studentSectionQuestion: '¿Estudias? Mostrar la sección de estudiante',
    reminder: 'Recordatorio', reminderNone: 'Sin recordatorio',
    reminderHint: 'Solo si tú quieres. Si no eliges hora, no hay recordatorio.',
    reminderAt: 'Hora de recordarme', reminderClear: 'Limpiar', reminderNoneValue: 'Ninguno',
    repeat: 'Repetir', repeatNone: 'Ninguno', repeatDaily: 'Diario',
    repeatWeekly: 'Semanalmente', repeatMonthly: 'Mensual', repeatYearly: 'Anualmente',
    repeatWeekdays: 'Todos los días laborables (lun–vie)', repeatCustom: 'Personalizado',
    repeatDay: 'día', repeatEvery: 'Cada', repeatUnitDay: 'día', repeatUnitWeek: 'semana',
    repeatUnitMonth: 'mes', repeatUnitYear: 'año', previousMonth: 'Mes anterior', nextMonth: 'Mes siguiente',
    classes: 'Horario de clases', addClass: 'Agregar clase', editClass: 'Editar clase', newClass: 'Nueva clase',
    classDay: 'Día', startTime: 'Hora de inicio', endTime: 'Hora final', endTimeOptional: 'Hora final (opcional)', place: 'Lugar (opcional)',
    invalidTimeRange: 'La hora final debe ser después de la hora de inicio. Revisa las horas, por favor. 💛',
    timeRangeHint: 'La hora final es opcional: déjala vacía si tu hábito es de un momentico.',
    emptyClasses: 'Todavía no hay clases en tu horario. Agrega la primera.',
    editSubject: 'Editar materia',
    notebookHint: 'Páginas completas para escribir o dibujar a mano, como un cuaderno.',
    addPage: 'Nueva página', pageTitle: 'Título de la página', emptyNotebook: 'Todavía no hay páginas. Crea la primera.',
    notifications: 'Notificaciones del navegador',
    notificationsHint: 'Opcional, solo si tú das permiso. Sky se instala como app (PWA) y programa tus recordatorios en este dispositivo para avisarte aunque la cierres, mientras el navegador lo permita. En iPhone hay que instalar Sky en la pantalla de inicio y permitir notificaciones; el aviso garantizado con la app cerrada por días requiere publicación con servidor push, que es el siguiente paso.',
    enableNotifications: 'Permitir notificaciones', notificationsOn: 'Notificaciones permitidas ✓',
    notificationsBlocked: 'El navegador bloqueó las notificaciones. Puedes cambiarlo en los ajustes del navegador.',
    notificationsUnsupported: 'Este navegador no soporta notificaciones.',
    exWake: 'Ejemplo: despertarme', exUber: 'Ejemplo: trabajar en Uber',
    exEnglishPractice: 'Ejemplo: practicar inglés', exStudy: 'Ejemplo: estudiar',
    exExercise: 'Ejemplo: hacer ejercicio', exVideos: 'Ejemplo: grabar videos',
    exSkin: 'Ejemplo: cuidar mi piel', exClassPlace: 'Ejemplo: virtual',
    pet: 'Mascota', coins: 'monedas', coinReward: 'Recompensa en monedas',
    petRewards: 'Mascota y recompensas',
    testCoinsTitle:'Monedas de prueba', testCoinsBtn:'🧪 +20.000 monedas de prueba', testCoinsHint:'Alcanza para comprar todo y hacer todas las pruebas. Se suman a tu saldo, no borran nada.', testCoinsDone:'Listo: +20.000 monedas de prueba. Tu saldo ahora es', petRewardsHint: 'Si lo apagas, se ocultan la pestaña Mascota y las monedas, pero no se borra nada: tu saldo y tus compras vuelven igual al encenderlo. Mientras está apagado no se ganan monedas.',
    petRewardsOn: 'Activada', petRewardsOff: 'Desactivada',
    skyHappy: 'Sky está feliz porque estás cumpliendo tu rutina. 💛',
    skyShop: 'Tienda de Sky', shopClothes: 'Ropa', shopAccessories: 'Accesorios', shopFood: 'Comida', shopBeds: 'Camitas', shopThings: 'Cositas', pantry: 'Tu despensa', youHave: 'Tienes', buyFood: 'Comprar', giveFromPantry: 'Dar de tu despensa', buyAndFeed: 'Comprar y darle', sleepingIn: 'Durmiendo en su', boughtFood: 'Compraste comida:', skyBalance: 'Tu saldo', buy: 'Comprar', owned: 'Tuyo',
    equip: 'Poner', unequip: 'Quitar', equipped: 'Puesto', refund: 'Devolver',
    notEnough: 'Te faltan monedas: completa tu rutina de hoy. Sin presión, paso a paso.',
    rewardHistory: 'Historial de monedas', noHistory: 'Todavía no hay movimientos. Completa un hábito de hoy y gana tus primeras monedas.',
    earnedFor: 'Ganaste por', unEarnedFor: 'Se descontó por desmarcar', boughtItem: 'Compraste', refundedItem: 'Devolviste',
    rewardOnlyToday: 'Las monedas se ganan solo al completar los hábitos de hoy.',
    confirmRefund: '¿Devolver este artículo y recuperar tus monedas?',
    hunger: 'Hambre', happiness: 'Felicidad', feedSky: 'Darle comida a Sky',
    tapToPet: 'Tócala para acariciarla 💛', yummy: '¡Qué rico! Gracias 💛',
    petGreetings: ['¡Hola! Qué bueno verte 💛', '¡Llegaste! Te estaba esperando 🐾', '¡Hola, hola! Vamos paso a paso ✨'],
    petPhrases: ['Estoy aquí contigo 💛', 'Un pasito a la vez 🐾', '¿Ya tomaste agüita? 💧', 'Tú puedes, yo te acompaño ✨', 'Respira suave… yo también 🌿', 'Me encanta verte por aquí 💛'],
    petTapPhrases: ['¡Jeje! Me encantan tus caricias 💛', '¡Eso! Meneo de felicidad 🐾', '¡Te quiero! Otra caricia, porfa 💗'],
    petHabitPhrase: '¡Lo lograste! Estoy orgullosa de ti 🎉',
    skyHungry: 'Sky tiene un poquito de hambre. ¿Le das algo rico? 🥣',
    skyFull: 'Sky está llenita y feliz. 💛', petReaction: '¡Le encantan tus caricias! 💛',
    petEnough: 'Sky ya recibió muchas caricias hoy. Mañana más. 💛',
    notEnoughFood: 'No te alcanzan las monedas para eso todavía. Completa un hábito de hoy.',
    fedSky: 'Le diste de comer a Sky',
    cleanliness: 'Limpieza', energy: 'Energía', bath: 'Bañarla', sleep: 'Dormir', wakeUp: 'Despertarla',
    play: 'Jugar', bathing: '¡Burbujas! Sky quedó limpita 🫧', alreadyClean: 'Sky ya está limpita hoy. 💛',
    sleepingMsg: 'Sky está durmiendo… shhh 💤', wokeMsg: '¡Buenos días, Sky! 💛',
    skySleepy: 'Sky tiene sueñito. ¿La dejamos dormir? 💤',
    skyDirty: 'Sky quiere un bañito con burbujas. 🫧',
    playTitle: 'Atrapa la pelotita', playHint: 'Toca la pelotita todas las veces que puedas en 25 segundos.',
    playStart: 'Empezar a jugar', playScore: 'Puntos', playTime: 'Tiempo',
    playDone: '¡Qué divertido! Sky está feliz. 💛', playReward: 'Premio por jugar',
    careActions: 'Cuidar a Sky',
    createPet: 'Crea tu mascota',
    uploadPetPhoto: 'Sube la foto de tu mascota', changePetPhoto: 'Cambiar la foto de tu mascota',
    petPhotoHint: 'Cada quien crea su mascota: sube una foto y será la protagonista de la app, con las mismas animaciones, comida, baño, dormir, jugar y tienda. Si no subes una foto, te acompaña Sky. La foto se recorta y se comprime en tu navegador y se guarda solo en tu cuenta o en este dispositivo: es privada, no se comparte con nadie.',
    petName: 'Nombre de tu mascota', petNamePlaceholder: 'Ejemplo: Luna',
    backToSky: 'Volver a Sky', useMyPet: 'Usar la foto de mi mascota', yourPet: 'Tu mascota',
    photoSaved: '¡Listo! Tu mascota ya está en la app. 💛',
    photoErrorType: 'Ese archivo no es una foto. Elige una imagen (JPG o PNG).',
    photoErrorSize: 'Esa foto es muy pesada. Prueba con una de menos de 12 MB.',
    photoErrorRead: 'No se pudo leer esa foto. Prueba con otra imagen.',
    aiPetTitle: 'Tu Muse crea el personaje de tu mascota',
    aiPetText: 'Si conectas Sky con Muse, tu Muse puede crear el personaje tierno de tu mascota desde esta foto, solo para ti, privado en tu cuenta: tu Muse no comparte tu foto ni tu personaje con nadie. Sin conectar, tu foto queda como tu mascota animada con su marco tierno. Puedes conectarla en Ajustes, en ✨ Conectar Sky con Muse: marcas las condiciones, tocas Conectar a Muse y confirmas, sin copiar tokens.',
    characterWaiting: 'Foto lista: cuando conectes Sky con Muse, tu Muse podrá crear su personaje.',
    characterReady: 'Personaje creado por tu Muse. 💛',
    yourDay: 'Tu día', goalsLeft: 'cosas por hoy', goalLeft: 'cosa por hoy', allDoneToday: '¡Todo hecho por hoy! 💛', weekProgress: 'Progreso de la semana', freeDay: 'Día libre',
    freeDayNote: 'Sin castigo, solo descanso y recargar energía 💛', doingGreat: '¡Vas muy bien!',
    weekHabits: 'Hábitos de la semana', mySubjects: 'Mis materias', inCourse: 'en curso',
    nextExam: 'Próximo examen', noExam: 'Sin exámenes próximos. Respira tranquila. 💛',
    helloStudent: '¡Hola, estudiante!', studentHello: 'Sky te acompaña en tus clases y tareas',
    inkColor: 'Color de tinta', notebookTagline: 'Tus notas, tus ideas, tu ritmo',
    notebooks: 'Cuadernos', personalNotebook: 'Cuaderno personal', personal: 'Personal',
    newNotebook: 'Nuevo cuaderno', editNotebook: 'Editar cuaderno', createNotebook: 'Crear cuaderno',
    openNotebook: 'Abrir cuaderno', notebookTitle: 'Título del cuaderno',
    notebookTitlePlaceholder: 'Ejemplo: Apuntes de Inglés', notebookColor: 'Color de portada',
    notebookFor: '¿Para qué es?', pages: 'páginas', page: 'página', noPagesInNotebook: 'Este cuaderno todavía no tiene páginas. Crea la primera.',
    noNotebookForSubject: 'Todavía no hay cuaderno para esta materia.',
    confirmDeleteNotebook: '¿Eliminar este cuaderno? No se pierde nada: sus páginas pasan a tu cuaderno personal. 💛',
    confirmDeletePage: '¿Eliminar esta página? Esta acción no se puede deshacer. 💛',
    pageText: 'Escribir con teclado', pageTextPlaceholder: 'Escribe aquí tus apuntes…',
    notebookHint2: 'Un cuaderno por materia y tu cuaderno personal para tus ideas.',
    createPetShort: 'Sube su foto y tu Muse crea su personaje', food: 'Comida',
    viewList: 'Lista', viewAgenda: 'Agenda', agendaHint: '', market: 'Mercado', cart: 'Carrito', addToCart: 'Al carrito', inCart: 'En el carrito', emptyCart: 'Tu carrito está vacío. Desliza en el mercado y agrega lo que quieras.', checkout: 'Comprar todo', total: 'Total', clearCart: 'Vaciar', wardrobe: 'Armario', pantryShelf: 'Alacena', scheduleTile: 'Horario', exams: 'Exámenes', nextClass: 'Próxima clase', noNextClass: 'Sin clases próximas', swipeHint: 'Desliza con el dedo →', emptyWardrobe: 'Todavía no tienes ropa ni cositas. Compra en el mercado y aparecerán aquí.', emptyPantry: 'Tu alacena está vacía. Compra comida en el mercado y aparecerá aquí.', emptyPantryShort:'Alacena vacía', lunaMoon: 'Luna cuidando a Sky', shopMenu:'Tienda', kitchen:'Cocina', back:'Volver', basket:'Canasta', tapToBasket:'Toca un producto y cae a tu canasta', prevCategory:'Categoría anterior', nextCategory:'Categoría siguiente', goMarket:'Ir al mercado', closeShop:'Cerrar', needHappy:'Felicidad', needFood:'Comida', needBath:'Ducha', needSleep:'Dormir', needPlay:'Jugar', spaceHappy:'Acariciar a Sky', spaceFood:'Cocina', spaceBath:'Ducha', spaceSleep:'Su camita', spacePlay:'A jugar', kitchenTable:'Toca un plato de la mesa para darle de comer', plateQty:'Tienes', showerHint:'Toca la bañera para bañarla', soapHint:'🫧 Frota a Sky para enjabonar', rinseHint:'🚿 Toca la ducha para enjuagar', rinsingHint:'💧 Enjuagando…', teethHint:'🪥 Frota para cepillarle los dientes', teethDone:'¡Dientitos limpios! 🪥✨', tubHint:'🛁 Toca la bañera', sleepHint:'Toca su camita para dormir o despertar', playSpaceHint:'Atrapa la pelotita con Sky', happyHint:'Tócala y acaríciala para subir su felicidad',
    testNotification: 'Probar notificación', testNotificationBody: 'Así se verán tus recordatorios de Sky. 💛',
    advancedSettings: 'Opciones avanzadas', appearance: 'Apariencia', sections: 'Secciones', connectMuse: 'Conectar a Muse', connectMuseTitle: 'Conectar Sky con Muse',
    connectMuseText: 'Es así de simple: marcas las condiciones, tocas Conectar a Muse, confirmas en Muse y, si te lo pide, tocas Permitir al volver a Sky. Sin copiar tokens ni contraseñas. Tu información es completamente privada: solo tu Muse la usa para ayudarte a ti, cada usuaria conecta solo su propio Muse y no se comparte con nadie.',
    connectMuseTerms: 'Acepto las condiciones y que mi Muse use solo mi información para ayudarme.',
    allow: 'Permitir', connected: 'Conectada', disconnect: 'Desconectar',
    signInFirst: 'Primero inicia sesión con tu cuenta de Sky para conectar tu Muse. En modo local no se conecta.',
    connecting: 'Conectando…',
    connectError: 'No se pudo completar la conexión. Revisa tu internet e inténtalo otra vez. 💛',
    disconnected: 'Desconectada de Muse. Tu información sigue privada en tu cuenta. 💛',
    accountSyncHint: 'Con tu cuenta, Sky se sincroniza en tu computador, tablet y celular. Para activarla hay que crear el proyecto Firebase nuevo de Sky y publicar la app (guía paso a paso en el README). Sin cuenta, Sky funciona en modo local en este dispositivo.',
    howFeel: '¿Cómo te sientes hoy?', moodButton: 'Emociones', moodDone: 'Listo', moodClose: 'Cerrar emociones', moodHint: 'Toca la carita de Sky que más se parece a ti hoy. Puedes cambiarla cuando quieras.', moodComment: '¿Quieres contar algo? (opcional)', moodCommentPlaceholder: 'Escribe cortito cómo va tu día…',
  },
  en: {
    today: 'Today', week: 'Week', student: 'Student', settings: 'Settings',
    morning: 'Morning', afternoon: 'Afternoon', night: 'Night',
    addHabit: 'Add habit', editHabit: 'Edit habit', newHabit: 'New habit',
    habitName: 'Habit name', icon: 'Icon', chooseIcon: 'Choose icon', autoIcon: 'Automatic from the name', time: 'Time', block: 'Time of day',
    startDate: 'Start date', endDate: 'End date (optional)',
    save: 'Save', cancel: 'Cancel', delete: 'Delete', edit: 'Edit',
    progress: 'Day progress', streak: 'Streak', days: 'days', day: 'day',
    doneOf: 'of', completed: 'completed',
    emptyDay: 'No habits for this day. Add the first one with the + button.',
    notes: 'Day notes', notesPlaceholder: 'Write your note for today here…',
    handNote: 'Handwritten note', handHint: 'Draw or write with your finger, pencil or mouse.',
    saveDrawing: 'Save drawing', clearDrawing: 'Clear drawing', drawingSaved: 'Drawing saved ✓',
    subjects: 'Subjects', addSubject: 'Add subject', subjectPlaceholder: 'Subject name',
    tasks: 'Tasks and exams', addTask: 'Add', editTask: 'Edit', newTask: 'New task / exam',
    taskTitle: 'Title', subject: 'Subject', noSubject: 'No subject', type: 'Type',
    task: 'Task', exam: 'Exam', delivery: 'Assignment', date: 'Date',
    emptyTasks: 'No tasks or exams yet. Add the first one.',
    emptySubjects: 'Add your first subject, for example English or Math.',
    overdue: 'Overdue', pending: 'Pending', all: 'All',
    login: 'Log in', register: 'Create account', email: 'Email', password: 'Password',
    haveAccount: 'Already have an account? Log in', noAccount: "Don't have an account? Create one",
    useLocal: 'Use without an account on this device',
    localMode: 'Local mode: your data is saved only on this device.',
    cloudMode: 'Account connected: your data is saved in Firebase.',
    signOut: 'Log out', signIn: 'Log in',
    language: 'Language / Idioma', account: 'Account',
    examplesBanner: 'This is example data so you can try the app.',
    deleteExamples: 'Delete examples',
    resetLocal: 'Delete all local data',
    confirmDelete: 'Are you sure you want to delete this?',
    confirmReset: 'Are you sure? All data saved on this device will be deleted.',
    loading: 'Loading…', backToToday: 'Back to today',
    weekOf: 'Week of', noHabitsShort: 'No habits',
    authError: 'That did not work. Check your email and password and try again.',
    dayNames: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    exWater: 'Example: drink water', exEnglish: 'Example: study English',
    exPlan: 'Example: plan tomorrow', exSubject: 'Example: English',
    exTask: 'Example: hand in homework',
    settingsText: 'This app saves your routine, habits, notes, notebook and student section. Your information is private: in Firebase only your account can see your document.',
    notebook: 'Notebook', schedule: 'Day schedule', noTime: 'No time',
    gentleStreak: 'Gentle streak: one day off does not break it. 💛',
    theme: 'Color theme',
    studentSection: 'Student section',
    studentSectionHint: 'Check it if you study. If you uncheck it, the Student tab and classes and tasks in your schedule are hidden, but nothing is deleted: check it again and everything comes back as it was.',
    studentSectionOn: 'On', studentSectionOff: 'Off',
    studentSectionQuestion: 'Do you study? Show the student section',
    reminder: 'Reminder', reminderNone: 'No reminder',
    reminderHint: 'Only if you want one. If you pick no time, there is no reminder.',
    reminderAt: 'Remind me at', reminderClear: 'Clear', reminderNoneValue: 'None',
    repeat: 'Repeat', repeatNone: 'None', repeatDaily: 'Daily',
    repeatWeekly: 'Weekly', repeatMonthly: 'Monthly', repeatYearly: 'Yearly',
    repeatWeekdays: 'Every weekday (Mon–Fri)', repeatCustom: 'Custom',
    repeatDay: 'day', repeatEvery: 'Every', repeatUnitDay: 'day', repeatUnitWeek: 'week',
    repeatUnitMonth: 'month', repeatUnitYear: 'year', previousMonth: 'Previous month', nextMonth: 'Next month',
    classes: 'Class schedule', addClass: 'Add class', editClass: 'Edit class', newClass: 'New class',
    classDay: 'Day', startTime: 'Start time', endTime: 'End time', endTimeOptional: 'End time (optional)', place: 'Place (optional)',
    invalidTimeRange: 'The end time must be after the start time. Please check the times. 💛',
    timeRangeHint: 'The end time is optional: leave it empty if your habit only takes a moment.',
    emptyClasses: 'No classes in your schedule yet. Add the first one.',
    editSubject: 'Edit subject',
    notebookHint: 'Full pages to write or draw by hand, like a notebook.',
    addPage: 'New page', pageTitle: 'Page title', emptyNotebook: 'No pages yet. Create the first one.',
    notifications: 'Browser notifications',
    notificationsHint: 'Optional, only if you allow them. Sky installs as an app (PWA) and schedules your reminders on this device so it can notify you even if you close it, while the browser allows it. On iPhone, install Sky on your home screen and allow notifications; guaranteed delivery after days closed requires publishing with a push server, which is the next step.',
    enableNotifications: 'Allow notifications', notificationsOn: 'Notifications allowed ✓',
    notificationsBlocked: 'The browser blocked notifications. You can change that in your browser settings.',
    notificationsUnsupported: 'This browser does not support notifications.',
    exWake: 'Example: wake up', exUber: 'Example: work on Uber',
    exEnglishPractice: 'Example: practice English', exStudy: 'Example: study',
    exExercise: 'Example: exercise', exVideos: 'Example: record videos',
    exSkin: 'Example: skincare', exClassPlace: 'Example: online',
    pet: 'Pet', coins: 'coins', coinReward: 'Coin reward',
    petRewards: 'Pet and rewards',
    testCoinsTitle:'Test coins', testCoinsBtn:'🧪 +20,000 test coins', testCoinsHint:'Enough to buy everything and run every test. They add to your balance and delete nothing.', testCoinsDone:'Done: +20,000 test coins. Your balance is now', petRewardsHint: 'If you turn it off, the Pet tab and coins are hidden, but nothing is deleted: your balance and purchases come back as they were when you turn it on. No coins are earned while it is off.',
    petRewardsOn: 'On', petRewardsOff: 'Off',
    skyHappy: 'Sky is happy because you are keeping up with your routine. 💛',
    skyShop: "Sky's shop", shopClothes: 'Clothes', shopAccessories: 'Accessories', shopFood: 'Food', shopBeds: 'Beds', shopThings: 'Little things', pantry: 'Your pantry', youHave: 'You have', buyFood: 'Buy', giveFromPantry: 'Give from your pantry', buyAndFeed: 'Buy and feed', sleepingIn: 'Sleeping in her', boughtFood: 'Bought food:', skyBalance: 'Your balance', buy: 'Buy', owned: 'Yours',
    equip: 'Put on', unequip: 'Take off', equipped: 'On Sky', refund: 'Return',
    notEnough: 'You need more coins: complete today\'s routine. No pressure, step by step.',
    rewardHistory: 'Coin history', noHistory: 'No movements yet. Complete one of today\'s habits and earn your first coins.',
    earnedFor: 'Earned for', unEarnedFor: 'Deducted for unchecking', boughtItem: 'Bought', refundedItem: 'Returned',
    rewardOnlyToday: 'Coins are earned only by completing today\'s habits.',
    confirmRefund: 'Return this item and get your coins back?',
    hunger: 'Hunger', happiness: 'Happiness', feedSky: 'Feed Sky',
    tapToPet: 'Tap her to pet her 💛', yummy: 'Yummy! Thank you 💛',
    petGreetings: ['Hi! So good to see you 💛', 'You are here! I was waiting for you 🐾', 'Hello, hello! One step at a time ✨'],
    petPhrases: ['I am right here with you 💛', 'One little step at a time 🐾', 'Did you drink some water? 💧', 'You can do it, I am with you ✨', 'Breathe softly… me too 🌿', 'I love seeing you here 💛'],
    petTapPhrases: ['Hehe! I love your pets 💛', 'Yes! Happy wiggle 🐾', 'Love you! One more pet, please 💗'],
    petHabitPhrase: 'You did it! I am so proud of you 🎉',
    skyHungry: 'Sky is a little hungry. Give her something yummy? 🥣',
    skyFull: 'Sky is full and happy. 💛', petReaction: 'She loves your pets! 💛',
    petEnough: 'Sky already got lots of pets today. More tomorrow. 💛',
    notEnoughFood: 'You do not have enough coins for that yet. Complete one of today\'s habits.',
    fedSky: 'Fed Sky',
    cleanliness: 'Cleanliness', energy: 'Energy', bath: 'Bathe her', sleep: 'Sleep', wakeUp: 'Wake her up',
    play: 'Play', bathing: 'Bubbles! Sky is all clean 🫧', alreadyClean: 'Sky is already clean today. 💛',
    sleepingMsg: 'Sky is sleeping… shhh 💤', wokeMsg: 'Good morning, Sky! 💛',
    skySleepy: 'Sky is sleepy. Let her sleep? 💤',
    skyDirty: 'Sky would love a bubble bath. 🫧',
    playTitle: 'Catch the ball', playHint: 'Tap the ball as many times as you can in 25 seconds.',
    playStart: 'Start playing', playScore: 'Points', playTime: 'Time',
    playDone: 'So fun! Sky is happy. 💛', playReward: 'Play reward',
    careActions: 'Care for Sky',
    createPet: 'Create your pet',
    uploadPetPhoto: "Upload your pet's photo", changePetPhoto: "Change your pet's photo",
    petPhotoHint: 'Everyone creates their own pet: upload a photo and they become the star of the app, with the same animations, food, bath, sleep, play and shop. If you don\'t upload a photo, Sky stays with you. The photo is cropped and compressed in your browser and saved only in your account or on this device: it is private and never shared.',
    petName: "Your pet's name", petNamePlaceholder: 'Example: Luna',
    backToSky: 'Back to Sky', useMyPet: "Use my pet's photo", yourPet: 'Your pet',
    photoSaved: 'Done! Your pet is now in the app. 💛',
    photoErrorType: 'That file is not a photo. Choose an image (JPG or PNG).',
    photoErrorSize: 'That photo is too large. Try one under 12 MB.',
    photoErrorRead: 'That photo could not be read. Try another image.',
    aiPetTitle: 'Your Muse creates your pet\'s character',
    aiPetText: 'If you connect Sky with Muse, your Muse can create the cute character of your pet from this photo, just for you, private in your account: your Muse never shares your photo or character with anyone. Without connecting, your photo stays as your animated pet in its cute frame. You can connect it in Settings, under ✨ Connect Sky with Muse: check the terms, tap Connect to Muse and confirm, with no copying tokens.',
    characterWaiting: 'Photo ready: when you connect Sky with Muse, your Muse can create their character.',
    characterReady: 'Character created by your Muse. 💛',
    yourDay: 'Your day', goalsLeft: 'things left today', goalLeft: 'thing left today', allDoneToday: 'All done for today! 💛', weekProgress: 'Week progress', freeDay: 'Day off',
    freeDayNote: 'No punishment, just rest and recharge 💛', doingGreat: 'You are doing great!',
    weekHabits: 'Habits this week', mySubjects: 'My subjects', inCourse: 'in progress',
    nextExam: 'Next exam', noExam: 'No upcoming exams. Breathe easy. 💛',
    helloStudent: 'Hello, student!', studentHello: 'Sky is with you in your classes and tasks',
    inkColor: 'Ink color', notebookTagline: 'Your notes, your ideas, your pace',
    notebooks: 'Notebooks', personalNotebook: 'Personal notebook', personal: 'Personal',
    newNotebook: 'New notebook', editNotebook: 'Edit notebook', createNotebook: 'Create notebook',
    openNotebook: 'Open notebook', notebookTitle: 'Notebook title',
    notebookTitlePlaceholder: 'Example: English notes', notebookColor: 'Cover color',
    notebookFor: 'What is it for?', pages: 'pages', page: 'page', noPagesInNotebook: 'This notebook has no pages yet. Create the first one.',
    noNotebookForSubject: 'There is no notebook for this subject yet.',
    confirmDeleteNotebook: 'Delete this notebook? Nothing is lost: its pages move to your personal notebook. 💛',
    confirmDeletePage: 'Delete this page? This cannot be undone. 💛',
    pageText: 'Type with keyboard', pageTextPlaceholder: 'Write your notes here…',
    notebookHint2: 'One notebook per subject, plus your personal notebook for your ideas.',
    howFeel: 'How do you feel today?', moodButton: 'Feelings', moodDone: 'Done', moodClose: 'Close feelings', moodHint: "Tap the Sky face that feels most like you today. You can change it anytime.", moodComment: 'Want to share something? (optional)', moodCommentPlaceholder: 'Write a little about your day…', 
    createPetShort: 'Upload their photo and your Muse creates their character', food: 'Food',
    viewList: 'List', viewAgenda: 'Agenda', agendaHint: '', market: 'Market', cart: 'Cart', addToCart: 'Add to cart', inCart: 'In cart', emptyCart: 'Your cart is empty. Swipe in the market and add what you like.', checkout: 'Buy everything', total: 'Total', clearCart: 'Clear', wardrobe: 'Wardrobe', pantryShelf: 'Pantry', scheduleTile: 'Schedule', exams: 'Exams', nextClass: 'Next class', noNextClass: 'No upcoming classes', swipeHint: 'Swipe with your finger →', emptyWardrobe: 'No clothes or little things yet. Buy in the market and they will appear here.', emptyPantry: 'Your pantry is empty. Buy food in the market and it will appear here.', emptyPantryShort:'Empty pantry', lunaMoon: 'Luna watching over Sky', shopMenu:'Shop', kitchen:'Kitchen', back:'Back', basket:'Basket', tapToBasket:'Tap a product and it drops into your basket', prevCategory:'Previous category', nextCategory:'Next category', goMarket:'Go to the market', closeShop:'Close', needHappy:'Happiness', needFood:'Food', needBath:'Shower', needSleep:'Sleep', needPlay:'Play', spaceHappy:'Pet Sky', spaceFood:'Kitchen', spaceBath:'Shower', spaceSleep:'Her little bed', spacePlay:'Play time', kitchenTable:'Tap a plate on the table to feed her', plateQty:'You have', showerHint:'Tap the tub to bathe her', soapHint:'🫧 Rub Sky to soap her up', rinseHint:'🚿 Tap the shower to rinse', rinsingHint:'💧 Rinsing…', teethHint:'🪥 Rub to brush her teeth', teethDone:'Clean little teeth! 🪥✨', tubHint:'🛁 Tap the tub', sleepHint:'Tap her little bed to sleep or wake up', playSpaceHint:'Catch the little ball with Sky', happyHint:'Tap and pet her to raise her happiness',
    testNotification: 'Test notification', testNotificationBody: 'This is how your Sky reminders will look. 💛',
    advancedSettings: 'Advanced options', appearance: 'Appearance', sections: 'Sections', connectMuse: 'Connect to Muse', connectMuseTitle: 'Connect Sky with Muse',
    connectMuseText: 'It is this simple: check the terms, tap Connect to Muse, confirm in Muse and, if it asks, tap Allow when you come back to Sky. No copying tokens or passwords. Your information is completely private: only your Muse uses it to help you, each user connects only their own Muse, and it is never shared with anyone.',
    connectMuseTerms: 'I accept the terms and that my Muse uses only my information to help me.',
    allow: 'Allow', connected: 'Connected', disconnect: 'Disconnect',
    signInFirst: 'First sign in to your Sky account to connect your Muse. It does not connect in local mode.',
    connecting: 'Connecting…',
    connectError: 'The connection could not be completed. Check your internet and try again. 💛',
    disconnected: 'Disconnected from Muse. Your information stays private in your account. 💛',
    accountSyncHint: 'With your account, Sky syncs across your computer, tablet and phone. To activate it, create the new Firebase project for Sky and publish the app (step-by-step guide in the README). Without an account, Sky works locally on this device.',
  },
};

function uid() {
  return Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
}

// Cuaderno por materia (2026-12-29, pedido de Marian): cada cuaderno puede
// ser de una materia (subjectId) o personal (subjectId ''). El cuaderno
// personal siempre existe y recibe las páginas viejas sin notebookId, para
// no perder nada de lo que ya había.
const PERSONAL_NOTEBOOK_ID = 'personal-notebook';
const NOTEBOOK_COLORS = [
  { id: 'gold', value: '#d4af37' },
  { id: 'pink', value: '#d94f7a' },
  { id: 'purple', value: '#7c5cd6' },
  { id: 'blue', value: '#1f8fb5' },
  { id: 'green', value: '#2e9e57' },
  { id: 'orange', value: '#e07b24' },
];
function notebookColorValue(colorId) {
  return (NOTEBOOK_COLORS.find((c) => c.id === colorId) || NOTEBOOK_COLORS[0]).value;
}
function personalNotebook(lang) {
  return { id: PERSONAL_NOTEBOOK_ID, title: TEXT[lang]?.personalNotebook || TEXT.es.personalNotebook, subjectId: '', color: 'gold' };
}
function normalizeNotebooks(raw, lang) {
  const list = Array.isArray(raw) ? raw : [];
  const seen = new Set();
  const notebooks = [];
  for (const item of list) {
    if (!item || typeof item !== 'object' || !item.id || seen.has(item.id)) continue;
    seen.add(item.id);
    notebooks.push({
      id: String(item.id),
      title: typeof item.title === 'string' && item.title.trim() ? item.title : (TEXT[lang]?.notebook || 'Cuaderno'),
      subjectId: item.id === PERSONAL_NOTEBOOK_ID ? '' : (typeof item.subjectId === 'string' ? item.subjectId : ''),
      color: NOTEBOOK_COLORS.some((c) => c.id === item.color) ? item.color : 'gold',
    });
  }
  if (!notebooks.some((n) => n.id === PERSONAL_NOTEBOOK_ID)) notebooks.unshift(personalNotebook(lang));
  return notebooks;
}
function normalizeNotebookPages(raw, notebooks) {
  const validIds = new Set(notebooks.map((n) => n.id));
  return (Array.isArray(raw) ? raw : [])
    .filter((page) => page && typeof page === 'object' && page.id)
    .map((page) => ({
      id: String(page.id),
      notebookId: validIds.has(page.notebookId) ? page.notebookId : PERSONAL_NOTEBOOK_ID,
      title: typeof page.title === 'string' ? page.title : '',
      text: typeof page.text === 'string' ? page.text : '',
      drawing: typeof page.drawing === 'string' ? page.drawing : '',
    }));
}
function withNotebooks(base, lang) {
  const notebooks = normalizeNotebooks(base.notebooks, lang);
  return { ...base, notebooks, notebook: normalizeNotebookPages(base.notebook, notebooks) };
}

function toKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function fromKey(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function addDaysKey(key, days) {
  const date = fromKey(key);
  date.setDate(date.getDate() + days);
  return toKey(date);
}

function emptyData(lang) {
  return {
    habits: [], completions: {}, notes: {}, moods: {}, subjects: [], tasks: [], classes: [],
    notebooks: [personalNotebook(lang)], notebook: [], lang, theme: localStorage.getItem(THEME_KEY) || 'gold',
    // Marcada por defecto (Marian va a estudiar); quien ya no estudia la
    // desmarca en Ajustes. Solo oculta la sección: nunca borra sus datos.
    studentSection: localStorage.getItem(STUDENT_KEY) !== 'false',
    // Mascota y recompensas: marcadas por defecto, opcionales como estudiante.
    petRewards: localStorage.getItem(PET_KEY) !== 'false',
    // Cuaderno opcional (2027-01-01, pedido de Marian): marcado por
    // defecto; desmarcar en Ajustes solo oculta la pestaña, sin borrar
    // cuadernos ni páginas.
    notebookSection: localStorage.getItem(NOTEBOOK_KEY) !== 'false',
    rewards: { balance: 0, debt: 0, earned: {}, owned: [], equipped: [], pantry: {}, history: [] },
    // Cuidado de Sky: baja suave con el tiempo, sin castigo (ver effectiveCare).
    // Sin galería de mascotas predefinidas: cada quien crea la suya con su
    // foto y, si no sube ninguna, Sky se queda por defecto (useCustom false).
    // La foto reemplaza visualmente a Sky sin borrar progreso y se guarda
    // comprimida solo en cuenta/local.
    petProfile: { name: '', photo: '', character: '', characterStatus: 'not_connected', useCustom: false, poses: { blink: '', happy: '', eating: '', sleeping: '' }, scenes: { shower: '' }, outfits: { pinkJacket: '', redDress: '', christmasSweater: '', raincoat: '', pajama: '', tutu: '' } },
    petCare: { hunger: 80, happiness: 80, cleanliness: 80, energy: 80, sleeping: false, lastAt: new Date().toISOString(), petDay: '', petCount: 0, bathDay: '', bathCount: 0, playDay: '', playCoins: 0 },
  };
}

// Primeros hábitos aprobados por Marian el 2026-12-28, con horas de ejemplo
// editables. Sin recordatorios: ella elige si quiere poner alguno.
function exampleData(lang) {
  const t = TEXT[lang];
  const today = toKey(new Date());
  const habit = (id, title, icon, time, days, endTime = '') => ({
    id, title, icon, time, endTime, days, startDate: today, endDate: '', reminderTime: '', coins: habitCoins({ title, icon, time, endTime }),
  });
  return {
    ...emptyData(lang),
    habits: [
      habit('ex-habit-wake', t.exWake, '☀️', '07:00', [0, 1, 2, 3, 4, 5, 6]),
      habit('ex-habit-uber', t.exUber, '🚗', '09:00', [1, 2, 3, 4, 5, 6], '15:00'),
      habit('ex-habit-english', t.exEnglishPractice, '🗣️', '17:00', [1, 2, 3, 4, 5], '17:30'),
      habit('ex-habit-study', t.exStudy, '📚', '18:00', [1, 2, 3, 4, 5], '19:00'),
      habit('ex-habit-exercise', t.exExercise, '🏃‍♀️', '19:30', [1, 3, 5], '20:15'),
      habit('ex-habit-videos', t.exVideos, '🎥', '20:30', [2, 4, 6], '21:15'),
      habit('ex-habit-skin', t.exSkin, '🧴', '21:30', [0, 1, 2, 3, 4, 5, 6], '21:45'),
    ],
    subjects: [{ id: 'ex-subject-1', name: t.exSubject }],
    notebooks: [personalNotebook(lang), { id: 'ex-notebook-1', title: t.exSubject, subjectId: 'ex-subject-1', color: 'purple' }],
    classes: [
      { id: 'ex-class-1', subjectId: 'ex-subject-1', day: 1, startTime: '18:00', endTime: '19:00', place: t.exClassPlace },
      { id: 'ex-class-2', subjectId: 'ex-subject-1', day: 3, startTime: '18:00', endTime: '19:00', place: t.exClassPlace },
    ],
    tasks: [
      { id: 'ex-task-1', title: t.exTask, subjectId: 'ex-subject-1', type: 'delivery', date: addDaysKey(today, 2), time: '23:59', done: false },
    ],
  };
}

// Repetición del hábito (2026-12-30, hoja tipo Apple Recordatorios):
// repeatType none/daily/weekly/monthly/yearly/weekdays/custom. Los
// hábitos viejos sin repeatType se interpretan desde days/endDate, tal
// cual funcionaban: una sola vez, diario, entre semana, semanal o
// personalizado semanal. Mensual/anual usan startDate como ancla (con
// ajuste al último día del mes: 31 ene -> 28/29 feb; 29 feb -> 28 feb).
const REPEAT_TYPES = ['none', 'daily', 'weekly', 'monthly', 'yearly', 'weekdays', 'custom'];
const REPEAT_UNITS = ['day', 'week', 'month', 'year'];
function sameDaySet(days, expected) {
  const list = [...new Set(Array.isArray(days) ? days : [])].sort((a, b) => a - b);
  return list.length === expected.length && list.every((day, i) => day === expected[i]);
}
function inferRepeatType(habit) {
  if (REPEAT_TYPES.includes(habit?.repeatType)) return habit.repeatType;
  if (habit?.startDate && habit?.endDate && habit.endDate === habit.startDate) return 'none';
  if (sameDaySet(habit?.days, [0, 1, 2, 3, 4, 5, 6])) return 'daily';
  if (sameDaySet(habit?.days, [1, 2, 3, 4, 5])) return 'weekdays';
  if (Array.isArray(habit?.days) && habit.days.length === 1) return 'weekly';
  return 'custom';
}
function normalizeHabitRepeat(habit) {
  const repeatType = inferRepeatType(habit);
  const repeatUnit = REPEAT_UNITS.includes(habit?.repeatUnit)
    ? habit.repeatUnit
    : ({ daily: 'day', weekly: 'week', monthly: 'month', yearly: 'year', weekdays: 'week', none: 'day', custom: 'week' }[repeatType]);
  const repeatInterval = Math.min(99, Math.max(1, Math.floor(Number(habit?.repeatInterval) || 1)));
  const anchorDay = habit?.startDate ? fromKey(habit.startDate).getDay() : 1;
  let days = [...new Set(Array.isArray(habit?.days) ? habit.days.filter((d) => d >= 0 && d <= 6) : [])].sort((a, b) => a - b);
  if (repeatType === 'daily') days = [0, 1, 2, 3, 4, 5, 6];
  else if (repeatType === 'weekdays') days = [1, 2, 3, 4, 5];
  else if (['none', 'weekly', 'monthly', 'yearly'].includes(repeatType)) days = [anchorDay];
  else if (repeatUnit === 'week' && days.length === 0) days = [anchorDay];
  else if (days.length === 0) days = [anchorDay];
  return { ...habit, days, repeatType, repeatUnit, repeatInterval };
}
function utcDayNumber(date) {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
}
function lastDayOfMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function anchoredMonthDay(anchor, date) {
  return date.getDate() === Math.min(anchor.getDate(), lastDayOfMonth(date.getFullYear(), date.getMonth()));
}
function habitOnDate(habit, key) {
  if (!habit?.startDate || key < habit.startDate) return false;
  if (habit.endDate && key > habit.endDate) return false;
  const anchor = fromKey(habit.startDate);
  const date = fromKey(key);
  const repeatType = inferRepeatType(habit);
  if (repeatType === 'none') return key === habit.startDate;
  if (repeatType === 'daily') return true;
  if (repeatType === 'weekdays') return date.getDay() >= 1 && date.getDay() <= 5;
  if (repeatType === 'weekly') return date.getDay() === anchor.getDay();
  if (repeatType === 'monthly') return anchoredMonthDay(anchor, date);
  if (repeatType === 'yearly') return date.getMonth() === anchor.getMonth() && anchoredMonthDay(anchor, date);
  const { repeatUnit, repeatInterval, days } = normalizeHabitRepeat(habit);
  if (repeatUnit === 'day') return (utcDayNumber(date) - utcDayNumber(anchor)) % repeatInterval === 0;
  if (repeatUnit === 'week') {
    if (!days.includes(date.getDay())) return false;
    const anchorMonday = utcDayNumber(anchor) - ((anchor.getDay() + 6) % 7);
    const dateMonday = utcDayNumber(date) - ((date.getDay() + 6) % 7);
    return ((dateMonday - anchorMonday) / 7) % repeatInterval === 0;
  }
  if (repeatUnit === 'month') {
    const months = (date.getFullYear() - anchor.getFullYear()) * 12 + date.getMonth() - anchor.getMonth();
    return months % repeatInterval === 0 && anchoredMonthDay(anchor, date);
  }
  return (date.getFullYear() - anchor.getFullYear()) % repeatInterval === 0
    && date.getMonth() === anchor.getMonth() && anchoredMonthDay(anchor, date);
}

// Hora de inicio y hora final (2026-12-29, pedido de Marian): la final es
// opcional. Datos viejos sin endTime siguen funcionando tal cual.
function timeRange(start, end) {
  if (!start) return '';
  return end ? `${start} – ${end}` : start;
}
function validTimeRange(start, end) {
  return !end || (Boolean(start) && end > start);
}

// --- Recompensas de Sky (anti-trampa, sin presión) ---
// Cada hábito paga solo la primera vez que se marca en su fecha de HOY.
// Desmarcar descuenta lo ganado sin dejar saldo negativo: si ya se gastó,
// la diferencia queda como deuda interna que se descuenta del próximo
// premio, así desmarcar/volver a marcar nunca duplica monedas.
function normalizeRewards(raw) {
  const r = raw || {};
  let owned = Array.isArray(r.owned) ? [...r.owned] : [];
  let equipped = Array.isArray(r.equipped) ? [...r.equipped] : [];
  // Despensa: cantidad por comida, solo tipos válidos y nunca negativa.
  const pantry = {};
  for (const food of FOOD_ITEMS) {
    const count = Math.floor(Number(r.pantry?.[food.id]) || 0);
    if (count > 0) pantry[food.id] = count;
  }
  // Migración sin perder nada: la antigua "Comida rica" pasa a 1 pollito en
  // la despensa y la antigua camita única a la camita redonda rosada.
  if (owned.includes('food')) {
    owned = owned.filter((id) => id !== 'food');
    equipped = equipped.filter((id) => id !== 'food');
    pantry.chicken = (pantry.chicken || 0) + 1;
  }
  if (owned.includes('bed')) {
    owned = [...owned.filter((id) => id !== 'bed'), 'bedRound'];
    if (equipped.includes('bed')) equipped = [...equipped.filter((id) => id !== 'bed'), 'bedRound'];
  }
  return {
    balance: Math.max(0, Number(r.balance) || 0),
    debt: Math.max(0, Number(r.debt) || 0),
    earned: r.earned || {},
    owned,
    equipped,
    pantry,
    history: Array.isArray(r.history) ? r.history : [],
  };
}

// Monedas predeterminadas SOLO por tiempo (decisión de Marian,
// 2026-12-30), sin selector y sin tabla por tipo: menos de 30 min = 5;
// 30 min a 1 h = 10; 1 a 2 h = 15; 2 a 3 h = 20; 3 a 4 h = 25; más de
// 4 h = 30. Sin hora final (momentico) = 5. Lo ya ganado vive en
// rewards.earned y no se toca, así recalcular nunca duplica ni quita saldo.
function habitCoins(habit) {
  const toMin = (v) => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(v || '')); return m ? Number(m[1]) * 60 + Number(m[2]) : null; };
  const start = toMin(habit?.time); const end = toMin(habit?.endTime);
  const mins = start !== null && end !== null && end > start ? end - start : 0;
  if (mins < 30) return 5;
  if (mins <= 60) return 10;
  if (mins <= 120) return 15;
  if (mins <= 180) return 20;
  if (mins <= 240) return 25;
  return 30;
}

// Icono automático según el nombre (2026-12-30): Marian escribe y el
// icono aparece solo, en español o inglés. Si toca el icono y elige
// uno de la grilla, su elección manual manda y ya no cambia al escribir.
const HABIT_ICON_CHOICES = ['✨', '☀️', '🚗', '💪', '🇬🇧', '📚', '🎬', '🧴', '🌙', '💧', '🍽️', '🧹', '🛒', '💰', '🧘', '✍️', '💻', '🎵', '💃', '🐾', '🚿', '🪥', '💊', '📞', '❤️', '🙏', '✈️', '🎮', '🎨', '📖', '👩‍🍳', '🏃', '🎒', '🌸', '⭐', '🔔'];
const HABIT_ICON_RULES = [
  [/uber|conduc|drive|driving|carro|auto\b/, '🚗'],
  [/ingles|english/, '🇬🇧'],
  [/espanol|spanish/, '🇪🇸'],
  [/frances|french/, '🇫🇷'],
  [/idioma|language|vocabulario|vocabulary/, '🗣️'],
  [/video|tiktok|youtube|grabar|record|contenido|content|reel/, '🎬'],
  [/ejerc|exercise|gym|gimnasio|entren|workout|pesas|weights/, '💪'],
  [/correr|run|running|trotar/, '🏃'],
  [/yoga|medit|respirar|breathe/, '🧘'],
  [/piel|skin|skincare|facial|cara|face|maquillaje|makeup/, '✨'],
  [/despert|wake|levantar|get up/, '☀️'],
  [/dormir|sleep|siesta|nap|descansar|rest/, '🌙'],
  [/estudi|study|clase|class|universidad|university|tarea|homework|examen|exam|curso|course|aprender|learn/, '📚'],
  [/leer|read|libro|book/, '📖'],
  [/program|code|coding|computador|computer|app\b/, '💻'],
  [/trabaj|work|job|empleo|oficina|office|entrega|delivery/, '💼'],
  [/agua|water|hidrat/, '💧'],
  [/cocinar|cook|cocina|kitchen/, '👩‍🍳'],
  [/comer|eat|desayuno|breakfast|almuerzo|lunch|cena|dinner|comida|food/, '🍽️'],
  [/limp|clean|ordenar|organizar|organize|lavar|laundry/, '🧹'],
  [/comprar|buy|mercado|grocery|groceries|tienda|store/, '🛒'],
  [/dinero|money|finanza|finance|banco|bank|pagar|pay|presupuesto|budget/, '💰'],
  [/escrib|write|diario|journal/, '✍️'],
  [/musica|music|cantar|sing|piano|guitarra|guitar/, '🎵'],
  [/bailar|dance|baile/, '💃'],
  [/caminar|walk|pasear|perro|dog|mascota|pet/, '🐾'],
  [/ducha|shower|bano|bath|banar/, '🚿'],
  [/dientes|teeth|dental/, '🪥'],
  [/medicina|medicine|vitamina|vitamin|pastilla|pill/, '💊'],
  [/llamar|call|telefono|phone/, '📞'],
  [/familia|family|mama|mom|hermana|sister/, '❤️'],
  [/iglesia|church|orar|pray|oracion/, '🙏'],
  [/viajar|travel|viaje|trip|vuelo|flight/, '✈️'],
  [/jugar|play|juego|game/, '🎮'],
  [/dibujar|draw|pintar|paint|arte|art/, '🎨'],
];
function habitIconForTitle(title) {
  const clean = String(title || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const rule = HABIT_ICON_RULES.find(([pattern]) => pattern.test(clean));
  return rule ? rule[1] : '✨';
}

function pushHistory(rewards, entry) {
  return [{ id: uid(), at: new Date().toISOString(), ...entry }, ...rewards.history].slice(0, 200);
}

function earnCoins(rewards, key, amount, title) {
  if (rewards.earned[key]) return rewards;
  const paidDebt = Math.min(rewards.debt, amount);
  const net = amount - paidDebt;
  return {
    ...rewards,
    balance: rewards.balance + net,
    debt: rewards.debt - paidDebt,
    earned: { ...rewards.earned, [key]: amount },
    history: pushHistory(rewards, { type: 'earn', amount: net, label: title, date: key.split(':')[0] }),
  };
}

function reverseCoins(rewards, key, title) {
  const amount = rewards.earned[key];
  if (!amount) return rewards;
  const deducted = Math.min(rewards.balance, amount);
  const earned = { ...rewards.earned };
  delete earned[key];
  return {
    ...rewards,
    balance: rewards.balance - deducted,
    debt: rewards.debt + (amount - deducted),
    earned,
    history: pushHistory(rewards, { type: 'unearn', amount: -deducted, label: title, date: key.split(':')[0] }),
  };
}

// --- Cuidado de Sky, tipo mascota virtual (sin castigo) ---
// Hambre baja ~2 por hora y Felicidad ~1 por hora desde la última visita.
// Si llega a 0 no pasa nada malo: Sky solo avisa con cariño que tiene hambre.
// La estructura queda lista para agregar baño/dormir/jugar como nuevas
// barras en petCare sin rehacer nada.
function normalizeCare(raw) {
  const c = raw || {};
  const clamp = (value) => Math.min(100, Math.max(0, Number(value ?? 80)));
  return {
    hunger: clamp(c.hunger),
    happiness: clamp(c.happiness),
    cleanliness: clamp(c.cleanliness),
    energy: clamp(c.energy),
    sleeping: Boolean(c.sleeping),
    lastAt: c.lastAt || new Date().toISOString(),
    petDay: c.petDay || '',
    petCount: Math.max(0, Number(c.petCount) || 0),
    bathDay: c.bathDay || '',
    bathCount: Math.max(0, Number(c.bathCount) || 0),
    playDay: c.playDay || '',
    playCoins: Math.max(0, Number(c.playCoins) || 0),
  };
}

// Las 4 barras bajan suave sin castigo. Durmiendo, la Energía sube (+12/hora)
// y lo demás baja más despacio. Sky nunca se enferma: solo pide con cariño.
function effectiveCare(raw, now = new Date()) {
  const care = normalizeCare(raw);
  const hours = Math.max(0, (now - new Date(care.lastAt)) / 3600000);
  if (care.sleeping) {
    return {
      ...care,
      hunger: Math.max(0, Math.round(care.hunger - hours * 1)),
      happiness: Math.max(0, Math.round(care.happiness - hours * 0.5)),
      cleanliness: Math.max(0, Math.round(care.cleanliness - hours * 0.4)),
      energy: Math.min(100, Math.round(care.energy + hours * 12)),
    };
  }
  return {
    ...care,
    hunger: Math.max(0, Math.round(care.hunger - hours * 2)),
    happiness: Math.max(0, Math.round(care.happiness - hours * 1)),
    cleanliness: Math.max(0, Math.round(care.cleanliness - hours * 0.8)),
    energy: Math.max(0, Math.round(care.energy - hours * 1.5)),
  };
}

// Perfil de mascota personalizada: foto comprimida (data URL chica) + nombre.
// El límite protege localStorage y el documento de Firestore.
const PET_PHOTO_MAX_CHARS = 900000;
function normalizePetProfile(raw) {
  const profile = raw || {};
  const photo = typeof profile.photo === 'string'
    && profile.photo.startsWith('data:image/')
    && profile.photo.length <= PET_PHOTO_MAX_CHARS ? profile.photo : '';
  // Fase conexión con Muse: cuando Sky se conecte (tipo My Wallet), el Muse
  // de cada usuaria leerá `photo` de SU cuenta, generará el personaje y lo
  // guardará de vuelta en `character` con characterStatus 'ready'. Estados:
  // 'not_connected' (sin conectar) -> 'waiting' (esperando a Muse) -> 'ready'.
  const character = typeof profile.character === 'string'
    && profile.character.startsWith('data:image/')
    && profile.character.length <= PET_PHOTO_MAX_CHARS ? profile.character : '';
  const characterStatus = character
    ? 'ready'
    : (['not_connected', 'waiting'].includes(profile.characterStatus) ? profile.characterStatus : 'not_connected');
  // Poses de la mascota personalizada: al conectar con Muse, su Muse crea
  // el personaje CON sus poses (parpadeando, feliz, comiendo, dormida) y las
  // guarda aquí. Sin poses, se usa su foto/personaje con los movimientos de
  // siempre. Cada pose es una data URL chica, privada en su cuenta.
  const rawPoses = profile.poses && typeof profile.poses === 'object' ? profile.poses : {};
  const poses = {};
  for (const poseName of ['blink', 'happy', 'eating', 'sleeping']) {
    const value = rawPoses[poseName];
    poses[poseName] = typeof value === 'string'
      && value.startsWith('data:image/')
      && value.length <= PET_PHOTO_MAX_CHARS ? value : '';
  }
  // Ropa de la mascota personalizada: hoy se ve como insignia sobre su
  // foto/personaje; al conectar con Muse, su Muse podrá crear versiones
  // vestidas de su personaje (chaqueta rosada, vestido rojo, suéter
  // navideño) y guardarlas aquí. Si existe, se muestra vestida de verdad
  // en pose normal, igual que Sky por defecto.
  const rawOutfits = profile.outfits && typeof profile.outfits === 'object' ? profile.outfits : {};
  const outfits = {};
  for (const outfitId of CLOTHING_IDS) {
    const value = rawOutfits[outfitId];
    outfits[outfitId] = typeof value === 'string'
      && value.startsWith('data:image/')
      && value.length <= PET_PHOTO_MAX_CHARS ? value : '';
  }
  // Escenas de la mascota personalizada: hoy al bañarla se muestra su
  // foto/personaje con marco de ducha y burbujas; al conectar con Muse,
  // su Muse podrá crear su escena de ducha de verdad y guardarla aquí
  // (petProfile.scenes.shower), igual que poses y ropa.
  const rawScenes = profile.scenes && typeof profile.scenes === 'object' ? profile.scenes : {};
  const showerScene = typeof rawScenes.shower === 'string'
    && rawScenes.shower.startsWith('data:image/')
    && rawScenes.shower.length <= PET_PHOTO_MAX_CHARS ? rawScenes.shower : '';
  return {
    name: typeof profile.name === 'string' ? profile.name.slice(0, 30) : '',
    photo,
    character,
    characterStatus,
    useCustom: Boolean(profile.useCustom && (photo || character)),
    poses,
    scenes: { shower: showerScene },
    outfits,
  };
}


// Iconos SVG propios (sin librerías): trazo dorado elegante del rediseño.
const ICON_PATHS = {
  paw: 'M12 13.5c2.9 0 5.5 2.2 5.5 4.7 0 1.7-1.3 2.8-3 2.8-1 0-1.6-.4-2.5-.4s-1.5.4-2.5.4c-1.7 0-3-1.1-3-2.8 0-2.5 2.6-4.7 5.5-4.7ZM6.2 8.2c1 .3 1.5 1.6 1.1 2.9-.4 1.2-1.5 2-2.5 1.7-1-.3-1.5-1.6-1.1-2.9.4-1.2 1.5-2 2.5-1.7Zm11.6 0c1-.3 2.1.5 2.5 1.7.4 1.3-.1 2.6-1.1 2.9-1 .3-2.1-.5-2.5-1.7-.4-1.3.1-2.6 1.1-2.9ZM9.4 4.6c1.1.2 1.8 1.5 1.6 2.9-.2 1.3-1.2 2.3-2.3 2.1C7.6 9.4 6.9 8.1 7.1 6.7c.2-1.3 1.2-2.3 2.3-2.1Zm5.2 0c1.1-.2 2.1.8 2.3 2.1.2 1.4-.5 2.7-1.6 2.9-1.1.2-2.1-.8-2.3-2.1-.2-1.4.5-2.7 1.6-2.9Z',
  home: 'M4 11.5 12 4l8 7.5M6.5 10v9h11v-9M10 19v-5h4v5',
  calendar: 'M5 6h14v14H5zM5 10h14M8.5 4v4M15.5 4v4M8.5 14h.01M12 14h.01M15.5 14h.01',
  book: 'M6 4h12a1 1 0 0 1 1 1v15H7a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1ZM5 18a2 2 0 0 1 2-2h12',
  grad: 'M12 5 2.5 9.5 12 14l9.5-4.5L12 5ZM6.5 11.5V16c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4.5M21.5 9.5V15',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1',
  coin: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.2l1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4L12 7.2Z',
  flame: 'M12 3c1 3.2 5 5.4 5 9.6A5 5 0 0 1 7 12.6c0-1.8.8-3.2 1.8-4.5.4 1 1 1.7 2 2.1C10.5 7.7 11 5.2 12 3Z',
  bowl: 'M4 12h16a8 8 0 0 1-16 0ZM8.5 8.5c1-1.2 2.5-1.8 3.5-1.8s2.5.6 3.5 1.8M9 20.5h6',
  shower: 'M6 20V7a4 4 0 0 1 4-4h1M6 9h9l-1 3H7L6 9ZM8 15.5h.01M12 15.5h.01M8 18.5h.01M12 18.5h.01',
  moon: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z',
  ball: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM4.5 8.5c4 2 11 2 15 0M4.5 15.5c4-2 11-2 15 0',
  heart: 'M12 20.5S4 15.3 4 9.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.6c0 5.7-8 10.9-8 10.9Z',
  bolt: 'M13 2.5 4.5 13.5H11L9.8 21.5 18.5 10H12L13 2.5Z',
  bubbles: 'M9 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM17.5 19a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM18.5 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  smile: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8.5 10h.01M15.5 10h.01M8 14.5c1 1.4 2.4 2 4 2s3-.6 4-2',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3.5 2',
  sparkle: 'M12 3l1.8 5.7L19.5 10l-5.7 1.8L12 17.5l-1.8-5.7L4.5 10l5.7-1.3L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z',
  camera: 'M4 8h3l2-2.5h6L17 8h3v11H4V8ZM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z',
  check: 'M4.5 12.5 10 18 19.5 6.5',
  repeat: 'M17 2.5 21 6.5l-4 4M21 6.5H8a4 4 0 0 0-4 4v1M7 21.5 3 17.5l4-4M3 17.5h13a4 4 0 0 0 4-4v-1',
  alarm: 'M12 21a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15ZM12 9.5V13l2.5 1.5M5.5 3.5 3 6M18.5 3.5 21 6',
};
function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICON_PATHS[name] || ICON_PATHS.sparkle} />
    </svg>
  );
}

function CareBar({ label, icon, value }) {
  return (
    <div className="care-row">
      <span className="care-icon"><Icon name={icon} size={20} /></span>
      <span className="care-main">
        <span className="care-label">{label}</span>
        <span className="care-bar"><span style={{ width: `${value}%` }} /></span>
      </span>
      <strong>{value}%</strong>
    </div>
  );
}

function HandNote({ dateKey, savedDrawing, onSave, onClear, t, canvasBg = '#14141c', stroke = '#f3d27a', lineColor = '#d4af37', tall = false }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastRef = useRef(null);
  const [savedMsg, setSavedMsg] = useState(false);
  const [ink, setInk] = useState(stroke);
  const inkColors = [...new Set([stroke, '#d94f7a', '#7c5cd6', '#1f8fb5', '#2e9e57', '#e07b24'])];
  function paintPage(ctx, canvas) {
    ctx.fillStyle = canvasBg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 0.28;
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1.5;
    for (let y = 70; y < canvas.height; y += 56) { ctx.beginPath(); ctx.moveTo(28, y); ctx.lineTo(canvas.width - 28, y); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    paintPage(ctx, canvas);
    setSavedMsg(false);
    if (savedDrawing) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      img.src = savedDrawing;
    }
    // Solo recargar al cambiar de día; guardar no debe redibujar encima.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateKey]);

  function pos(event) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function start(event) {
    event.preventDefault();
    drawingRef.current = true;
    lastRef.current = pos(event);
  }

  function move(event) {
    if (!drawingRef.current) return;
    event.preventDefault();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const p = pos(event);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastRef.current.x, lastRef.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    lastRef.current = p;
    setSavedMsg(false);
  }

  function stop() {
    drawingRef.current = false;
    lastRef.current = null;
  }

  function clear() {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    paintPage(ctx, canvas);
    setSavedMsg(false);
    onClear();
  }

  return (
    <div className="hand-note">
      <canvas
        ref={canvasRef}
        width={800}
        height={tall ? 1000 : 440}
        className={tall ? 'hand-canvas tall' : 'hand-canvas'}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={stop}
        onPointerLeave={stop}
        onPointerCancel={stop}
      />
      <div className="ink-row" aria-label={t.inkColor}>
        <span className="ink-label">{t.inkColor}</span>
        {inkColors.map((color) => (
          <button key={color} type="button" aria-label={color}
            className={ink === color ? 'ink-dot active' : 'ink-dot'}
            style={{ background: color }} onClick={() => setInk(color)} />
        ))}
      </div>
      <div className="row gap">
        <button
          type="button"
          className="btn gold"
          onClick={() => {
            onSave(canvasRef.current.toDataURL('image/png'));
            setSavedMsg(true);
          }}
        >
          {t.saveDrawing}
        </button>
        <button type="button" className="btn ghost" onClick={clear}>
          {t.clearDrawing}
        </button>
        {savedMsg && <span className="saved-msg">{t.drawingSaved}</span>}
      </div>
    </div>
  );
}

// Fondo segun la hora local (Marian): amanecer, dia, atardecer y noche,
// con transicion suave; de noche manda la lunita de Luna.
function skyDayPhase(date = new Date()) {
  const h = date.getHours();
  if (h >= 5 && h < 8) return 'dawn';
  if (h >= 8 && h < 17) return 'day';
  if (h >= 17 && h < 20) return 'sunset';
  return 'night';
}
function useSkyDayPhase() {
  const [phase, setPhase] = useState(() => skyDayPhase());
  useEffect(() => {
    const tick = () => setPhase(skyDayPhase());
    const id = setInterval(tick, 60000);
    document.addEventListener('visibilitychange', tick);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', tick); };
  }, []);
  return phase;
}
// Sala de Felicidad segun la temporada (Marian, 2027-01-01): ventana
// grande tipo foto, TV y sofa atras, centro libre para que Sky sea la
// protagonista. Cambia sola por fecha local (hemisferio norte, Canada):
// invierno dic-feb, primavera mar-may, verano jun-ago, otono sep-nov.
const HAPPY_SEASON_IMAGES = {
  winter: sceneHappyWinterImage,
  spring: sceneHappySpringImage,
  summer: sceneHappySummerImage,
  autumn: sceneHappyAutumnImage,
};
// La cocina usa LA MISMA temporada que la sala (Marian): su ventanita
// muestra el mismo paisaje estacional que la ventana grande de Felicidad.
const KITCHEN_SEASON_IMAGES = {
  winter: sceneKitchenWinterImage,
  spring: sceneKitchenSpringImage,
  summer: sceneKitchenSummerImage,
  autumn: sceneKitchenAutumnImage,
};
function skySeason(date = new Date()) {
  const m = date.getMonth(); // 0 = enero
  if (m === 11 || m <= 1) return 'winter';
  if (m <= 4) return 'spring';
  if (m <= 7) return 'summer';
  return 'autumn';
}
function SkyTimeBackdrop() {
  return (
    <span className="sky-time-bg" aria-hidden="true">
      <i className="sky-time-layer layer-dawn" />
      <i className="sky-time-layer layer-day" />
      <i className="sky-time-layer layer-sunset" />
      <i className="sky-time-layer layer-night" />
      <i className="sky-time-sun">☀️</i>
    </span>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem(LANG_KEY) || 'es');
  const skyPhase = useSkyDayPhase();
  const currentSeason = skySeason();
  const t = TEXT[lang];
  const [tab, setTab] = useState('today');
  const [selectedDate, setSelectedDate] = useState(() => toKey(new Date()));
  const [data, setData] = useState(null);
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(!isFirebaseConfigured);
  const [useLocalMode, setUseLocalMode] = useState(!isFirebaseConfigured);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [habitForm, setHabitForm] = useState(null);
  const [habitIconPickerOpen, setHabitIconPickerOpen] = useState(false);
  const [habitIconManual, setHabitIconManual] = useState(false);
  const [reminderSheet, setReminderSheet] = useState(null);
  const [taskForm, setTaskForm] = useState(null);
  const [classForm, setClassForm] = useState(null);
  const [subjectName, setSubjectName] = useState('');
  const [editingSubject, setEditingSubject] = useState(null);
  const [selectedPageId, setSelectedPageId] = useState(null);
  const [selectedNotebookId, setSelectedNotebookId] = useState(PERSONAL_NOTEBOOK_ID);
  const [notebookForm, setNotebookForm] = useState(null);
  const [museTerms, setMuseTerms] = useState(false);
  // museConnectMsg guarda la clave del texto ('disconnected'), no el texto,
  // para que el mensaje siga el idioma elegido.
  const [museConnectMsg, setMuseConnectMsg] = useState('');
  const [museConnectError, setMuseConnectError] = useState(false);
  const [museConnection, setMuseConnection] = useState(null);
  const [museBusy, setMuseBusy] = useState(false);
  const [museAllowTerms, setMuseAllowTerms] = useState(false);
  const [museAllowOpen, setMuseAllowOpen] = useState(false);
  const [oauthRequest, setOauthRequest] = useState(readOAuthRequest);
  const museAutoAttemptedRef = useRef(false);
  const [testCoinsMsg, setTestCoinsMsg] = useState('');
  const [notifPermission, setNotifPermission] = useState(
    () => ('Notification' in window ? Notification.permission : 'unsupported'),
  );
  const [taskFilter, setTaskFilter] = useState('pending');
  const [studentPanel, setStudentPanel] = useState('subjects');
  const [cart, setCart] = useState([]);
  const [petShopView, setPetShopView] = useState(null); // null | menu | market | foodMarket | wardrobe | kitchen
  const [marketCategory, setMarketCategory] = useState('clothes');
  const [wardrobeGroup, setWardrobeGroup] = useState('clothes');
  const [wardrobeIndex, setWardrobeIndex] = useState(0);
  const [basketFall, setBasketFall] = useState(null);
  const [petSpace, setPetSpace] = useState('happy'); // happy | food | bath | sleep | play
  const [petNeedOpen, setPetNeedOpen] = useState(false); // botones laterales: icono solo, click despliega
  const [eatingFood, setEatingFood] = useState(null); // { id, foodId, icon, hunger, flight }
  const [displayHunger, setDisplayHunger] = useState(null); // % Comida subiendo mientras mastica
  const eatTimersRef = useRef([]);
  const foodPlatesRef = useRef(null);
  const [moodOpen, setMoodOpen] = useState(false);
  const [skyReaction, setSkyReaction] = useState({ id: 0, message: '', kind: '' });
  const [petReactionPose, setPetReactionPose] = useState('');
  const [petShowering, setPetShowering] = useState(false);
  const [bathPhase, setBathPhase] = useState('idle'); // idle | soap | rinse | rinsing | teeth
  const [teethProgress, setTeethProgress] = useState(0);
  const [bathFoam, setBathFoam] = useState([]);
  const [soapProgress, setSoapProgress] = useState(0);
  const bathRubRef = useRef(null);
  const [petBlinking, setPetBlinking] = useState(false);
  const [petBubble, setPetBubble] = useState({ id: 0, text: '' });
  const petGreetedRef = useRef(false);
  const petTapRef = useRef(0);
  const [petPhotoError, setPetPhotoError] = useState('');
  const [authForm, setAuthForm] = useState({ email: '', password: '', mode: 'login', error: '', busy: false });
  const [studentChoice, setStudentChoice] = useState(() => localStorage.getItem(STUDENT_KEY) !== 'false');
  const lastSavedRef = useRef('');

  const cloudMode = isFirebaseConfigured && !useLocalMode;
  const museConnected = isMuseConnected(museConnection);

  // --- Conexión con Muse ---
  // En Ajustes: casilla + Conectar a Muse. Se guarda la aceptación por
  // 30 minutos y se navega a Muse (sin popups, funciona desde el icono
  // instalado). En modo local no se conecta: primero iniciar sesión.
  function connectMuse() {
    if (museBusy) return;
    if (!cloudMode || !user) {
      setMuseConnectError(false);
      setMuseConnectMsg('signInFirst');
      return;
    }
    if (!museTerms) return;
    setMuseBusy(true);
    setMuseConnectError(false);
    setMuseConnectMsg('');
    try {
      rememberMuseTerms();
      window.location.href = buildMuseConnectUrl();
    } catch {
      setMuseBusy(false);
      setMuseConnectError(true);
    }
  }

  // Completa el OAuth al volver de Muse: la API devuelve a dónde seguir
  // y Sky navega ahí. La usuaria nunca ve ni copia ningún token.
  async function completeMuseOAuth() {
    if (!cloudMode || !user || !oauthRequest || museBusy) return;
    setMuseBusy(true);
    setMuseConnectError(false);
    setMuseConnectMsg('');
    try {
      rememberMuseTerms();
      const result = await skyApiRequest(user, '/oauth/authorize/complete', {
        method: 'POST',
        body: JSON.stringify({ consent: true, ...oauthRequest }),
      });
      if (!result?.redirectUrl) throw new Error('sky_api_error');
      window.location.assign(result.redirectUrl);
      // La página se va a Muse: el botón queda ocupado, sin doble toque.
    } catch {
      setMuseBusy(false);
      setMuseConnectError(true);
      setMuseAllowOpen(true);
    }
  }

  function cancelMuseAllow() {
    if (museBusy) return;
    setMuseAllowOpen(false);
    setMuseConnectError(false);
    setOauthRequest(null);
    try {
      const url = new URL(window.location.href);
      ['oauth_client_id', 'oauth_redirect_uri', 'oauth_scope', 'oauth_state',
        'oauth_code_challenge', 'oauth_code_challenge_method']
        .forEach((key) => url.searchParams.delete(key));
      window.history.replaceState(null, '', url);
    } catch {
      // Si no se puede limpiar la URL, el modal ya quedó cerrado.
    }
  }

  async function disconnectMuse() {
    if (!cloudMode || !user || museBusy) return;
    setMuseBusy(true);
    setMuseConnectError(false);
    setMuseConnectMsg('');
    try {
      const status = await skyApiRequest(user, '/v1/connections/revoke', {
        method: 'POST',
      });
      setMuseConnection(status || { status: 'revoked' });
      setMuseTerms(false);
      forgetMuseTerms();
      setMuseConnectMsg('disconnected');
    } catch {
      setMuseConnectError(true);
    } finally {
      setMuseBusy(false);
    }
  }

  // Al iniciar sesión se provisiona la conexión de esta usuaria y se lee
  // su estado para mostrar Conectada + Desconectar en Ajustes. Provisionar
  // no da acceso por sí solo: el acceso empieza con su consentimiento.
  useEffect(() => {
    if (!cloudMode || !user) {
      setMuseConnection(null);
      return undefined;
    }
    let cancelled = false;
    (async () => {
      try {
        const provisioned = await skyApiRequest(user, '/v1/connections/provision', {
          method: 'POST',
        });
        if (!cancelled && provisioned) setMuseConnection(provisioned);
      } catch {
        // Sin estado todavía: Ajustes sigue ofreciendo Conectar a Muse.
      }
      try {
        const status = await skyApiRequest(user, '/v1/connections/status');
        if (!cancelled && status) setMuseConnection(status);
      } catch {
        // Se conserva el estado de provision, si llegó.
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cloudMode, user?.uid]);

  // Vuelta de Muse con oauth_*: si aceptó las condiciones hace menos de
  // 30 minutos, se completa solo; si no, modal Permitir/Allow encima de
  // cualquier pestaña, con su casilla. Sin sesión, primero inicia sesión
  // (la solicitud queda guardada y este efecto corre al entrar).
  useEffect(() => {
    if (!cloudMode || !user || !oauthRequest || museAutoAttemptedRef.current) return;
    museAutoAttemptedRef.current = true;
    if (museTermsRecentlyAccepted()) {
      setMuseAllowTerms(true);
      completeMuseOAuth();
    } else {
      setMuseAllowOpen(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cloudMode, user?.uid, oauthRequest]);

  // --- Sesión Firebase ---
  useEffect(() => {
    if (!isFirebaseConfigured) return undefined;
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthChecked(true);
      if (!currentUser) setData(null);
    });
  }, []);

  // --- Cargar datos locales ---
  useEffect(() => {
    if (!useLocalMode) return;
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        lastSavedRef.current = raw;
        setData(withNotebooks({ ...emptyData(lang), ...parsed, rewards: normalizeRewards(parsed.rewards), petCare: normalizeCare(parsed.petCare), petProfile: normalizePetProfile(parsed.petProfile) }, parsed.lang || lang));
        if (parsed.lang) setLang(parsed.lang);
      } else {
        const seeded = exampleData(lang);
        lastSavedRef.current = JSON.stringify(seeded);
        localStorage.setItem(LOCAL_KEY, lastSavedRef.current);
        setData(seeded);
      }
    } catch {
      setData(exampleData(lang));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useLocalMode]);

  // --- Cargar datos de Firestore (users/{uid}) con sincronización ---
  useEffect(() => {
    if (!cloudMode || !user) return undefined;
    const ref = doc(db, 'users', user.uid);
    return onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        const remote = withNotebooks({ ...emptyData(lang), ...snap.data(), rewards: normalizeRewards(snap.data().rewards), petCare: normalizeCare(snap.data().petCare), petProfile: normalizePetProfile(snap.data().petProfile) }, snap.data().lang || lang);
        lastSavedRef.current = JSON.stringify(remote);
        setData(remote);
        if (remote.lang) setLang(remote.lang);
      } else {
        const fresh = emptyData(lang);
        lastSavedRef.current = JSON.stringify(fresh);
        setData(fresh);
        setDoc(ref, fresh).catch(() => {});
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cloudMode, user]);

  // --- Guardar cambios (local o Firestore) ---
  useEffect(() => {
    if (!data) return undefined;
    const json = JSON.stringify(data);
    if (json === lastSavedRef.current) return undefined;
    const timer = setTimeout(() => {
      lastSavedRef.current = json;
      if (useLocalMode) {
        try {
          localStorage.setItem(LOCAL_KEY, json);
        } catch {
          // Si el dibujo es muy grande para localStorage, la app sigue funcionando.
        }
      } else if (user) {
        setDoc(doc(db, 'users', user.uid), data).catch(() => {});
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [data, useLocalMode, user]);

  function changeLang(next) {
    setLang(next);
    localStorage.setItem(LANG_KEY, next);
    setLangMenuOpen(false);
    if (data) setData({ ...data, lang: next });
  }

  function update(patch) {
    setData((prev) => ({ ...prev, ...patch }));
  }

  const theme = THEMES.find((item) => item.id === (data?.theme || localStorage.getItem(THEME_KEY))) || THEMES[0];

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([key, value]) => root.style.setProperty(key, value));
    root.style.colorScheme = theme.id === 'paper' ? 'light' : 'dark';
    document.body.style.background = theme.vars['--bg'];
  }, [theme]);

  function changeTheme(next) {
    localStorage.setItem(THEME_KEY, next);
    setThemeMenuOpen(false);
    if (data) setData({ ...data, theme: next });
  }

  // Marcar/desmarcar la sección de estudiante: se guarda en la cuenta/local
  // como el tema y el idioma. Desmarcar solo la oculta (pestaña, clases y
  // tareas); materias, horario y tareas quedan guardados tal cual.
  function changeStudentSection(next) {
    localStorage.setItem(STUDENT_KEY, String(next));
    if (!next) {
      if (tab === 'student') setTab('today');
      setClassForm(null);
      setTaskForm(null);
    }
    if (data) update({ studentSection: next });
  }

  // Mascota y recompensas opcionales: apagar solo oculta pestaña y monedas;
  // saldo, compras e historial quedan guardados tal cual.
  function changePetRewards(next) {
    localStorage.setItem(PET_KEY, String(next));
    if (!next && tab === 'pet') setTab('today');
    if (data) update({ petRewards: next });
  }

  // Cuaderno opcional: apagar solo oculta su pestaña de la navegación;
  // cuadernos y páginas quedan guardados tal cual para cuando vuelva.
  function changeNotebookSection(next) {
    localStorage.setItem(NOTEBOOK_KEY, String(next));
    if (!next) {
      if (tab === 'notebook') setTab('today');
      setNotebookForm(null);
    }
    if (data) update({ notebookSection: next });
  }

  // Vista Lista (la de siempre, aprobada) o Agenda (escribir cada cosa por
  // hora), según le guste a cada persona. Se guarda en cuenta/local y en
  // este dispositivo; cambiar de vista no toca hábitos ni monedas.
  const viewMode = data?.viewMode === 'agenda' || (!data?.viewMode && localStorage.getItem(VIEW_KEY) === 'agenda')
    ? 'agenda' : 'list';
  function changeViewMode(next) {
    localStorage.setItem(VIEW_KEY, next);
    if (data) update({ viewMode: next });
  }
  // Formulario de hábito simple (2026-12-30): Nombre, Icono, Hora
  // inicio/final y un solo botón 🔔 Recordatorio. Repetición, fecha de
  // inicio (calendario, puede ser otra fecha) y fecha final viven solo
  // en la hoja de recordatorio. ✕ descarta y ✓ aplica al habitForm sin
  // guardar todavía el hábito ni perder ningún dato existente.
  function openHabitForm(form) {
    const normalized = normalizeHabitRepeat({ reminderTime: '', endTime: '', coins: 10, ...form });
    setReminderSheet(null);
    setHabitIconPickerOpen(false);
    setHabitIconManual(Boolean(normalized.id));
    setHabitForm(normalized);
  }

  function openReminderSheet() {
    if (!habitForm) return;
    const date = habitForm.startDate || selectedDate;
    setReminderSheet({
      date,
      monthCursor: date.slice(0, 7),
      reminderTime: habitForm.reminderTime || '',
      repeatType: inferRepeatType(habitForm),
      repeatUnit: habitForm.repeatUnit || 'week',
      repeatInterval: habitForm.repeatInterval || 1,
      customDays: [...(habitForm.days || [])],
      endDate: habitForm.endDate || '',
      originalRepeatType: inferRepeatType(habitForm),
      repeatMenuOpen: false,
    });
  }

  function chooseReminderRepeat(repeatType) {
    setReminderSheet((sheet) => {
      if (!sheet) return sheet;
      const weekday = fromKey(sheet.date).getDay();
      let { repeatUnit, repeatInterval, customDays } = sheet;
      if (repeatType === 'custom' && sheet.repeatType !== 'custom') {
        repeatInterval = 1;
        if (sheet.repeatType === 'daily') { repeatUnit = 'day'; customDays = [weekday]; }
        else if (sheet.repeatType === 'monthly') { repeatUnit = 'month'; customDays = [weekday]; }
        else if (sheet.repeatType === 'yearly') { repeatUnit = 'year'; customDays = [weekday]; }
        else if (sheet.repeatType === 'weekdays') { repeatUnit = 'week'; customDays = [1, 2, 3, 4, 5]; }
        else { repeatUnit = 'week'; customDays = [weekday]; }
      }
      return { ...sheet, repeatType, repeatUnit, repeatInterval, customDays, repeatMenuOpen: false };
    });
  }

  function applyReminderSheet() {
    if (!habitForm || !reminderSheet) return;
    const weekday = fromKey(reminderSheet.date).getDay();
    const customDays = [...new Set(reminderSheet.customDays)].sort((a, b) => a - b);
    if (reminderSheet.repeatType === 'custom' && reminderSheet.repeatUnit === 'week' && customDays.length === 0) return;
    let days = [weekday];
    if (reminderSheet.repeatType === 'daily') days = [0, 1, 2, 3, 4, 5, 6];
    else if (reminderSheet.repeatType === 'weekdays') days = [1, 2, 3, 4, 5];
    else if (reminderSheet.repeatType === 'custom' && reminderSheet.repeatUnit === 'week') days = customDays;
    let endDate = reminderSheet.endDate || '';
    if (reminderSheet.repeatType === 'none') endDate = reminderSheet.date;
    else if (endDate && endDate < reminderSheet.date) endDate = '';
    setHabitForm(normalizeHabitRepeat({
      ...habitForm,
      startDate: reminderSheet.date,
      endDate,
      reminderTime: reminderSheet.reminderTime,
      days,
      repeatType: reminderSheet.repeatType,
      repeatUnit: reminderSheet.repeatUnit,
      repeatInterval: reminderSheet.repeatInterval,
    }));
    setReminderSheet(null);
  }

  function repeatOptionLabel(repeatType, dateKey) {
    const date = fromKey(dateKey);
    const weekday = date.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', { weekday: 'long' });
    if (repeatType === 'none') return t.repeatNone;
    if (repeatType === 'daily') return t.repeatDaily;
    if (repeatType === 'weekly') return `${t.repeatWeekly} (${weekday})`;
    if (repeatType === 'monthly') return `${t.repeatMonthly} (${t.repeatDay} ${date.getDate()})`;
    if (repeatType === 'yearly') {
      const label = date.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-US', { day: 'numeric', month: 'long' });
      return `${t.repeatYearly} (${label})`;
    }
    if (repeatType === 'weekdays') return t.repeatWeekdays;
    return t.repeatCustom;
  }

  function openNewHabitAt(dateKey, hour) {
    const hh = String(hour).padStart(2, '0');
    const endHh = String(Math.min(23, hour + 1)).padStart(2, '0');
    setSelectedDate(dateKey);
    openHabitForm({
      id: '', title: '', icon: '✨', time: `${hh}:00`, endTime: hour < 23 ? `${endHh}:00` : '',
      days: [fromKey(dateKey).getDay()], startDate: dateKey, endDate: '', reminderTime: '', coins: 10, repeatType: 'weekly', repeatUnit: 'week', repeatInterval: 1,
    });
  }

  // Recordatorios opcionales: solo si la usuaria puso hora en el hábito Y dio
  // permiso de notificaciones. Funciona con la app abierta; no es push en
  // segundo plano y nunca se pide el permiso sin que ella toque el botón.
  useEffect(() => {
    if (!data || notifPermission !== 'granted') return undefined;
    function check() {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const key = toKey(now);
      let notified = {};
      try { notified = JSON.parse(localStorage.getItem(NOTIFIED_KEY) || '{}'); } catch { notified = {}; }
      let changed = false;
      data.habits.forEach((habit) => {
        if (!habit.reminderTime || habit.reminderTime !== hhmm) return;
        if (!habitOnDate(habit, key) || data.completions?.[key]?.[habit.id]) return;
        const mark = `${key}-${habit.id}-${hhmm}`;
        if (notified[mark]) return;
        notified[mark] = true;
        changed = true;
        showSkyNotification(`${habit.icon || '✨'} ${habit.title}`, habit.time || '');
      });
      if (changed) {
        const recent = Object.fromEntries(Object.entries(notified).filter(([mark]) => mark.startsWith(key)));
        localStorage.setItem(NOTIFIED_KEY, JSON.stringify(recent));
      }
    }
    check();
    const timer = setInterval(check, 30000);
    return () => clearInterval(timer);
  }, [data, notifPermission]);

  // Notificación por el service worker cuando existe: así el aviso puede
  // salir aunque la pestaña/app esté cerrada (PWA instalada). Sin service
  // worker se usa la Notification API normal con la app abierta.
  async function showSkyNotification(title, body) {
    try {
      const registration = 'serviceWorker' in navigator
        ? await navigator.serviceWorker.getRegistration() : null;
      if (registration) {
        await registration.showNotification(title, { body, icon: '/icon-192.png', badge: '/icon-192.png', tag: `sky-${title}` });
        return;
      }
      new Notification(title, { body, icon: '/icon-192.png' });
    } catch { /* el navegador puede bloquearla; la app sigue igual */ }
  }

  async function enableNotifications() {
    if (!('Notification' in window)) { setNotifPermission('unsupported'); return; }
    const result = await Notification.requestPermission();
    setNotifPermission(result);
    if (result === 'granted') scheduleRemindersWithWorker();
  }

  // Programa en el service worker los recordatorios de hoy y mañana para
  // que avise con la app cerrada mientras el navegador mantenga vivo el
  // worker. Límite honesto: si el sistema mata el worker o pasan días sin
  // abrir Sky, hace falta push con servidor (siguiente paso al publicar).
  function scheduleRemindersWithWorker() {
    if (!data || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.ready.then((registration) => {
      const worker = registration.active;
      if (!worker) return;
      const now = Date.now();
      const items = [];
      [todayKey, addDaysKey(todayKey, 1)].forEach((key) => {
        data.habits.forEach((habit) => {
          if (!habit.reminderTime || !habitOnDate(habit, key)) return;
          if (data.completions?.[key]?.[habit.id]) return;
          const at = new Date(`${key}T${habit.reminderTime}:00`).getTime();
          if (at > now) items.push({ at, title: `${habit.icon || '✨'} ${habit.title}`, body: habit.time || '' });
        });
      });
      worker.postMessage({ type: 'SCHEDULE_REMINDERS', items });
    }).catch(() => {});
  }

  useEffect(() => {
    if (data && notifPermission === 'granted') scheduleRemindersWithWorker();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, notifPermission]);

  // Pose según la reacción: feliz al acariciar/completar/jugar, comiendo
  // al darle comida. Al bañarla (pedido de Marian: "que al bañarla la
  // muestre en una ducha") primero se ve la escena de ducha unos
  // segundos y luego vuelve limpia y feliz a su pose normal.
  useEffect(() => {
    if (skyReaction.kind === 'bath') {
      setPetShowering(true);
      setPetReactionPose('');
      const showerTimer = setTimeout(() => {
        setPetShowering(false);
        setPetReactionPose('happy');
      }, 3400);
      const happyTimer = setTimeout(() => setPetReactionPose(''), 4800);
      return () => { clearTimeout(showerTimer); clearTimeout(happyTimer); };
    }
    setPetShowering(false);
    const poseByKind = { greet: 'happy', pet: 'happy', habit: 'happy', wake: 'happy', feed: 'eating' };
    const pose = poseByKind[skyReaction.kind] || '';
    if (!pose) return undefined;
    setPetReactionPose(pose);
    // El meneo feliz dura ~1,8 s; la pose feliz lo acompaña hasta que termina.
    const wagging = ['pet', 'habit'].includes(skyReaction.kind);
    const timer = setTimeout(() => setPetReactionPose(''), skyReaction.kind === 'feed' ? 4300 : skyReaction.kind === 'greet' ? 2400 : wagging ? 1900 : 1700);
    return () => clearTimeout(timer);
  }, [skyReaction]);


  // Sky viva (2026-12-30, Marian: "quiero que sky se vea mas animada
  // como muse"): saluda al abrir la app, muestra burbujita con la
  // reacción y de vez en cuando dice una frase cortita. Sin parpadeo:
  // nunca se cambia la imagen periódicamente, solo se mueve suave.
  useEffect(() => {
    if (!data || petGreetedRef.current || data.petRewards === false) return undefined;
    petGreetedRef.current = true;
    const sleepingNow = effectiveCare(data.petCare).sleeping;
    const timer = setTimeout(() => {
      if (sleepingNow) {
        setPetBubble({ id: Date.now(), text: t.sleepingMsg });
      } else {
        const greetings = t.petGreetings || [];
        const text = greetings[Math.floor(Math.random() * greetings.length)] || '';
        setSkyReaction({ id: Date.now(), message: text, kind: 'greet' });
      }
    }, 650);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  // La reacción se limpia sola: si no, al cambiar de pestaña la imagen
  // se remonta y la animación de la reacción se repite rara.
  useEffect(() => {
    if (!skyReaction.id || !skyReaction.kind) return undefined;
    const timer = setTimeout(() => {
      setSkyReaction((cur) => (cur.id === skyReaction.id ? { id: 0, message: '', kind: '' } : cur));
    }, skyReaction.kind === 'bath' ? 3800 : skyReaction.kind === 'feed' ? 4700 : 2600);
    return () => clearTimeout(timer);
  }, [skyReaction]);

  // Al cambiar de pestaña se empieza arriba, sin salto de scroll.
  useEffect(() => { window.scrollTo(0, 0); }, [tab]);

  // Burbujita sincronizada con cada reacción (completar, comer, bañar,
  // dormir, jugar, acariciar, saludar). Se esconde sola.
  useEffect(() => {
    if (!skyReaction.id) return undefined;
    const text = skyReaction.message || (skyReaction.kind === 'habit' ? t.petHabitPhrase : '');
    if (!text) return undefined;
    setPetBubble({ id: skyReaction.id, text });
    const timer = setTimeout(() => {
      setPetBubble((bubble) => (bubble.id === skyReaction.id ? { id: 0, text: '' } : bubble));
    }, skyReaction.kind === 'bath' ? 3600 : 4200);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [skyReaction]);

  // Frase ocasional, sin molestar: cada ~30-45 s, solo con la app
  // visible, despierta, sin ducha ni juego y sin burbuja activa.
  const petBubbleRef = useRef(0);
  useEffect(() => { petBubbleRef.current = petBubble.id; }, [petBubble]);
  useEffect(() => {
    if (!data || data.petRewards === false) return undefined;
    let timer;
    let hideTimer;
    const schedule = () => {
      timer = setTimeout(() => {
        const sleepingNow = effectiveCare(data.petCare).sleeping;
        if (!document.hidden && !sleepingNow && !petShowering && !petBubbleRef.current) {
          const phrases = t.petPhrases || [];
          const text = phrases[Math.floor(Math.random() * phrases.length)] || '';
          if (text) {
            const id = Date.now();
            setPetBubble({ id, text });
            hideTimer = setTimeout(() => {
              setPetBubble((bubble) => (bubble.id === id ? { id: 0, text: '' } : bubble));
            }, 4600);
          }
        }
        schedule();
      }, 30000 + Math.random() * 15000);
    };
    schedule();
    return () => { clearTimeout(timer); clearTimeout(hideTimer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Boolean(data), data?.petRewards, data?.petCare?.sleeping, petShowering, lang]);

  // Pestañeo natural (Marian, 2026-12-30): ojos cerrados ~110 ms cada
  // 4,5-7 s, solo despierta, sin ducha y con la app visible. Respeta
  // movimiento reducido. La imagen de ojos cerrados ya va precargada.
  useEffect(() => {
    if (!data || data.petRewards === false) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    let timer; let openTimer; let alive = true;
    const schedule = () => {
      timer = setTimeout(() => {
        if (!alive) return;
        const sleepingNow = effectiveCare(data.petCare).sleeping;
        if (!document.hidden && !sleepingNow && !petShowering) {
          setPetBlinking(true);
          openTimer = setTimeout(() => { if (alive) setPetBlinking(false); }, 110);
        }
        schedule();
      }, 4500 + Math.random() * 2500);
    };
    schedule();
    return () => { alive = false; clearTimeout(timer); clearTimeout(openTimer); setPetBlinking(false); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Boolean(data), data?.petRewards, data?.petCare?.sleeping, petShowering]);

  // Precarga de poses y ojos cerrados para que el cambio no parpadee en blanco.
  useEffect(() => {
    [skyBabyImage, skyCharacterImage, skyBandanaImage, ...Object.values(SKY_OUTFITS), ...SKY_BLINK.values()].forEach((src) => { const img = new Image(); img.src = src; });
  }, []);

  // Precarga solo la animación de comer del outfit puesto en la cocina.
  // OJO: este hook va aquí, con los demás y ANTES de cualquier return
  // temprano; si va después, React tumba la app (pantalla negra) al
  // pasar de "cargando" a la app.
  useEffect(() => {
    if (!data || tab !== 'pet' || petSpace !== 'food') return;
    if (normalizePetProfile(data.petProfile).useCustom) return;
    const equipped = normalizeRewards(data.rewards).equipped;
    const clothing = CLOTHING_IDS.find((id) => equipped.includes(id)) || '';
    const src = SKY_EATING_ANIM[clothing || (equipped.includes('bandana') ? 'bandana' : 'none')];
    if (src) { const img = new Image(); img.src = src; }
  }, [data, tab, petSpace]);

  const todayKey = toKey(new Date());
  const dayHabits = useMemo(() => {
    if (!data) return [];
    return data.habits
      .filter((habit) => habitOnDate(habit, selectedDate))
      .sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  }, [data, selectedDate]);

  const doneCount = dayHabits.filter((h) => data?.completions?.[selectedDate]?.[h.id]).length;
  const progress = dayHabits.length ? Math.round((doneCount / dayHabits.length) * 100) : 0;

  // Racha suave (decisión de Marian): un día libre no la rompe. Un día cuenta
  // si completó todos sus hábitos programados; se perdona UN día programado
  // sin completar entre días completos. Dos seguidos sin completar sí la
  // reinician. Los días sin hábitos programados no cuentan ni rompen nada.
  const streak = useMemo(() => {
    if (!data) return 0;
    let count = 0;
    let missedStreak = 0;
    let key = todayKey;
    const scheduledToday = data.habits.filter((h) => habitOnDate(h, key));
    const todayComplete =
      scheduledToday.length > 0 && scheduledToday.every((h) => data.completions?.[key]?.[h.id]);
    if (todayComplete) count += 1;
    key = addDaysKey(key, -1);
    for (let i = 0; i < 365; i += 1) {
      const scheduled = data.habits.filter((h) => habitOnDate(h, key));
      if (scheduled.length > 0) {
        if (scheduled.every((h) => data.completions?.[key]?.[h.id])) {
          count += 1;
          missedStreak = 0;
        } else {
          missedStreak += 1;
          if (missedStreak > 1) break;
        }
      }
      key = addDaysKey(key, -1);
    }
    return count;
  }, [data, todayKey]);

  const phrase = useMemo(() => {
    const start = new Date(fromKey(selectedDate).getFullYear(), 0, 0);
    const dayOfYear = Math.floor((fromKey(selectedDate) - start) / 86400000);
    return PHRASES[lang][dayOfYear % PHRASES[lang].length];
  }, [selectedDate, lang]);

  const hasExamples = Boolean(
    data &&
      (data.habits.some((h) => h.id.startsWith('ex-')) ||
        (data.studentSection !== false &&
          (data.subjects.some((s) => s.id.startsWith('ex-')) ||
            (data.classes || []).some((c) => c.id.startsWith('ex-')) ||
            data.tasks.some((task) => task.id.startsWith('ex-'))))),
  );

  function deleteExamples() {
    let rewards = normalizeRewards(data.rewards);
    data.habits.filter((h) => h.id.startsWith('ex-')).forEach((habit) => {
      Object.keys(rewards.earned)
        .filter((key) => key.endsWith(`:${habit.id}`))
        .forEach((key) => { rewards = reverseCoins(rewards, key, habit.title); });
    });
    update({
      rewards,
      habits: data.habits.filter((h) => !h.id.startsWith('ex-')),
      subjects: data.subjects.filter((s) => !s.id.startsWith('ex-')),
      classes: (data.classes || []).filter((c) => !c.id.startsWith('ex-')),
      tasks: data.tasks.filter((task) => !task.id.startsWith('ex-')),
      notebooks: (data.notebooks || []).filter((n) => !n.id.startsWith('ex-')),
      notebook: (data.notebook || []).map((page) => (
        (page.notebookId || '').startsWith('ex-') ? { ...page, notebookId: PERSONAL_NOTEBOOK_ID } : page
      )),
    });
  }

  function toggleHabit(habitId) {
    const habit = data.habits.find((h) => h.id === habitId);
    const day = { ...(data.completions[selectedDate] || {}) };
    let rewards = normalizeRewards(data.rewards);
    const key = `${selectedDate}:${habitId}`;
    if (day[habitId]) {
      delete day[habitId];
      rewards = reverseCoins(rewards, key, habit?.title || '');
    } else {
      day[habitId] = true;
      // Solo hoy y solo con la mascota activada: nada de farmear otros días.
      if (data.petRewards !== false && selectedDate === todayKey && habit) {
        rewards = earnCoins(rewards, key, habitCoins(habit), habit.title);
      }
    }
    update({ completions: { ...data.completions, [selectedDate]: day }, rewards });
    if (!day[habitId]) return;
    if (data.petRewards !== false && selectedDate === todayKey) {
      setSkyReaction({ id: Date.now(), message: '', kind: 'habit' });
    }
  }

  function buyItem(item) {
    const rewards = normalizeRewards(data.rewards);
    if (rewards.owned.includes(item.id) || rewards.balance < item.price) return;
    update({
      rewards: {
        ...rewards,
        balance: rewards.balance - item.price,
        owned: [...rewards.owned, item.id],
        equipped: [...rewards.equipped.filter((id) => !(EXCLUSIVE_GROUPS[item.group] || []).includes(id)), item.id],
        history: pushHistory(rewards, { type: 'buy', amount: -item.price, itemId: item.id, date: todayKey }),
      },
    });
  }

  function toggleEquip(item) {
    const rewards = normalizeRewards(data.rewards);
    if (!rewards.owned.includes(item.id)) return;
    update({
      rewards: {
        ...rewards,
        equipped: rewards.equipped.includes(item.id)
          ? rewards.equipped.filter((id) => id !== item.id)
          : [...rewards.equipped.filter((id) => !(EXCLUSIVE_GROUPS[item.group] || []).includes(id)), item.id],
      },
    });
  }

  function refundItem(item) {
    const rewards = normalizeRewards(data.rewards);
    if (!rewards.owned.includes(item.id)) return;
    if (!window.confirm(t.confirmRefund)) return;
    update({
      rewards: {
        ...rewards,
        balance: rewards.balance + item.price,
        owned: rewards.owned.filter((id) => id !== item.id),
        equipped: rewards.equipped.filter((id) => id !== item.id),
        history: pushHistory(rewards, { type: 'refund', amount: item.price, itemId: item.id, date: todayKey }),
      },
    });
  }

  // Comprar comida para la despensa: se guarda y se consume al darle.
  function buyFood(food) {
    const rewards = normalizeRewards(data.rewards);
    if (rewards.balance < food.price) {
      setSkyReaction({ id: Date.now(), message: t.notEnoughFood });
      return;
    }
    update({
      rewards: {
        ...rewards,
        balance: rewards.balance - food.price,
        pantry: { ...rewards.pantry, [food.id]: (rewards.pantry[food.id] || 0) + 1 },
        history: pushHistory(rewards, { type: 'buyFood', amount: -food.price, itemId: food.id, date: todayKey }),
      },
    });
  }

  function addToCart(kind, item) {
    setBasketFall({ icon: item.icon, key: Date.now() });
    setCart((prev) => {
      const found = prev.find((entry) => entry.kind === kind && entry.id === item.id);
      if (found) return kind === 'food' ? prev.map((entry) => (entry === found ? { ...entry, qty: entry.qty + 1 } : entry)) : prev;
      return [...prev, { kind, id: item.id, qty: 1 }];
    });
  }
  function checkoutCart() {
    let rewards = normalizeRewards(data.rewards);
    const entries = cart.map((entry) => ({ ...entry, item: entry.kind === 'food' ? FOOD_ITEMS.find((f) => f.id === entry.id) : SHOP_ITEMS.find((i) => i.id === entry.id) })).filter((entry) => entry.item && (entry.kind === 'food' || !rewards.owned.includes(entry.id)));
    const total = entries.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0);
    if (!entries.length || rewards.balance < total) return;
    let history = rewards.history;
    const pantry = { ...rewards.pantry }; const owned = [...rewards.owned]; let equipped = [...rewards.equipped];
    for (const entry of entries) {
      if (entry.kind === 'food') pantry[entry.id] = (pantry[entry.id] || 0) + entry.qty;
      else { owned.push(entry.id); equipped = [...equipped.filter((id) => !(EXCLUSIVE_GROUPS[entry.item.group] || []).includes(id)), entry.id]; }
      history = pushHistory({ history }, { type: entry.kind === 'food' ? 'buyFood' : 'buy', amount: -entry.item.price * entry.qty, itemId: entry.id, date: todayKey });
    }
    update({ rewards: { ...rewards, balance: rewards.balance - total, pantry, owned, equipped, history } });
    setCart([]);
  }

  function feedSky(food, event) {
    if (eatingFood) return;
    if (effectiveCare(data.petCare).hunger >= 100) {
      setSkyReaction({ id: Date.now(), message: t.skyFull });
      return;
    }
    if (effectiveCare(data.petCare).sleeping) {
      setSkyReaction({ id: Date.now(), message: t.sleepingMsg });
      return;
    }
    const rewards = normalizeRewards(data.rewards);
    const inPantry = rewards.pantry[food.id] || 0;
    // Primero la despensa; si no tiene, la compra en el momento si alcanza.
    if (inPantry === 0 && rewards.balance < food.price) {
      setSkyReaction({ id: Date.now(), message: t.notEnoughFood });
      return;
    }
    const care = effectiveCare(data.petCare);
    update({
      rewards: {
        ...rewards,
        balance: inPantry > 0 ? rewards.balance : rewards.balance - food.price,
        pantry: inPantry > 1 ? { ...rewards.pantry, [food.id]: inPantry - 1 } : Object.fromEntries(Object.entries(rewards.pantry).filter(([id]) => id !== food.id)),
        history: pushHistory(rewards, { type: 'food', amount: inPantry > 0 ? 0 : -food.price, itemId: food.id, date: todayKey }),
      },
      petCare: {
        ...care,
        hunger: Math.min(100, care.hunger + food.hunger),
        happiness: Math.min(100, care.happiness + food.happiness),
        lastAt: new Date().toISOString(),
      },
    });
    const eatId = Date.now();
    // Como el video de Marian: la comida sale del plato que tocó, vuela
    // hasta la boca de Sky, ella mastica con cachetes y ojos cerrados,
    // el plato queda vacío y el % de Comida sube poco a poco.
    let flight = null;
    const plateEl = event?.currentTarget;
    const sceneEl = plateEl?.closest?.('.sky-photo-wrap');
    if (plateEl && sceneEl) {
      const plate = plateEl.getBoundingClientRect();
      const scene = sceneEl.getBoundingClientRect();
      const fromX = plate.left + plate.width / 2 - scene.left;
      const fromY = plate.top + 34 - scene.top;
      const skyEl = sceneEl.querySelector('.pet-alive-breathe > img, .pet-alive-breathe > .eating-stack');
      const skyRect = skyEl?.getBoundingClientRect();
      const mouthX = skyRect ? skyRect.left + skyRect.width * 0.42 - scene.left : (scene.width - 34) / 2;
      const mouthY = skyRect ? skyRect.top + skyRect.height * 0.45 - scene.top : scene.height * 0.45;
      flight = {
        fromX, fromY,
        dx: mouthX - fromX,
        dy: mouthY - fromY,
      };
    }
    eatTimersRef.current.forEach((timer) => clearTimeout(timer));
    eatTimersRef.current = [];
    const fromHunger = care.hunger;
    const toHunger = Math.min(100, care.hunger + food.hunger);
    setDisplayHunger(fromHunger);
    // El % empieza a subir cuando la comida llega a su boca y termina
    // de subir mientras mastica, no de golpe al tocar el plato.
    eatTimersRef.current.push(setTimeout(() => {
      const startedAt = Date.now();
      const tick = () => {
        const progress = Math.min(1, (Date.now() - startedAt) / 2000);
        const eased = 1 - (1 - progress) * (1 - progress);
        setDisplayHunger(Math.round(fromHunger + (toHunger - fromHunger) * eased));
        if (progress < 1) eatTimersRef.current.push(setTimeout(tick, 50));
      };
      tick();
    }, 650));
    setEatingFood({ id: eatId, foodId: food.id, icon: food.icon, hunger: Math.max(0, toHunger - fromHunger), flight });
    eatTimersRef.current.push(setTimeout(() => {
      setEatingFood((cur) => (cur && cur.id === eatId ? null : cur));
      setDisplayHunger(null);
    }, 3650));
    setSkyReaction({ id: eatId, message: t.yummy, kind: 'feed' });
  }

  function petSky() {
    const care = effectiveCare(data.petCare);
    if (care.sleeping) {
      setSkyReaction({ id: Date.now(), message: t.sleepingMsg });
      return;
    }
    const petCount = care.petDay === todayKey ? care.petCount : 0;
    const variant = petTapRef.current % 3;
    petTapRef.current += 1;
    if (petCount < 10) {
      update({
        petCare: {
          ...care,
          happiness: Math.min(100, care.happiness + 2),
          lastAt: new Date().toISOString(),
          petDay: todayKey,
          petCount: petCount + 1,
        },
      });
    }
    // Aunque ya no sume felicidad hoy, siempre reacciona al tocarla:
    // salta/menea con corazón y frase distinta según el toque.
    setSkyReaction({
      id: Date.now(),
      message: petCount >= 10 ? t.petEnough : (t.petTapPhrases?.[variant] || t.petReaction),
      kind: 'pet',
      variant,
    });
  }

  // Baño interactivo (Marian): tocar la bañera mete a Sky, frotarla
  // con el dedo la enjabona (espuma donde frota) y tocar la ducha
  // echa el agua y enjuaga. La limpieza sube solo al enjuagar.
  function startBath() {
    const care = effectiveCare(data.petCare);
    if (care.sleeping) {
      setSkyReaction({ id: Date.now(), message: t.sleepingMsg });
      return;
    }
    setTab('pet');
    setPetSpace('bath');
    if (care.cleanliness >= 98 && bathPhase === 'idle') {
      setSkyReaction({ id: Date.now(), message: t.alreadyClean });
      return;
    }
    if (bathPhase === 'idle') {
      setBathFoam([]);
      setSoapProgress(0);
      setBathPhase('soap');
      setPetBubble({ id: Date.now(), text: t.soapHint });
    }
  }

  function rubBath(event) {
    if (bathPhase === 'teeth') {
      const last = bathRubRef.current;
      if (last && Math.hypot(event.clientX - last.x, event.clientY - last.y) < 14) return;
      bathRubRef.current = { x: event.clientX, y: event.clientY };
      setTeethProgress((progress) => {
        const next = Math.min(100, progress + 9);
        if (next >= 100) {
          setTimeout(() => {
            setBathPhase('idle');
            setTeethProgress(0);
            setSkyReaction({ id: Date.now(), message: t.teethDone, kind: 'happy' });
          }, 450);
        }
        return next;
      });
      return;
    }
    if (bathPhase !== 'soap') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const last = bathRubRef.current;
    if (last && Math.hypot(event.clientX - last.x, event.clientY - last.y) < 16) return;
    bathRubRef.current = { x: event.clientX, y: event.clientY };
    const id = `${Date.now()}-${Math.random()}`;
    setBathFoam((foam) => [...foam.slice(-46), { id, x, y, size: 22 + Math.random() * 30 }]);
    setSoapProgress((progress) => {
      const next = Math.min(100, progress + 7);
      if (next >= 100) {
        setBathPhase('rinse');
        setPetBubble({ id: Date.now(), text: t.rinseHint });
      }
      return next;
    });
  }

  function rinseBath() {
    if (bathPhase === 'idle') { startBath(); return; }
    if (bathPhase === 'soap') {
      setPetBubble({ id: Date.now(), text: t.soapHint });
      return;
    }
    if (bathPhase !== 'rinse') return;
    const care = effectiveCare(data.petCare);
    const bathCount = care.bathDay === todayKey ? care.bathCount : 0;
    setBathPhase('rinsing');
    setPetShowering(true);
    setPetBubble({ id: Date.now(), text: t.rinsingHint });
    setTimeout(() => {
      update({
        petCare: {
          ...effectiveCare(data.petCare),
          cleanliness: 100,
          happiness: bathCount < 3 ? Math.min(100, care.happiness + 8) : care.happiness,
          lastAt: new Date().toISOString(),
          bathDay: todayKey,
          bathCount: Math.min(3, bathCount + 1),
        },
      });
      setPetShowering(false);
      setBathFoam([]);
      setSoapProgress(0);
      setTeethProgress(0);
      bathRubRef.current = null;
      setBathPhase('teeth');
      setPetBubble({ id: Date.now(), text: t.teethHint });
    }, 2800);
  }

  function bathSky() { startBath(); }

  function toggleSleepSky() {
    const care = effectiveCare(data.petCare);
    update({
      petCare: { ...care, sleeping: !care.sleeping, lastAt: new Date().toISOString() },
    });
    setSkyReaction({ id: Date.now(), message: care.sleeping ? t.wokeMsg : t.sleepingMsg, kind: care.sleeping ? 'wake' : 'sleep' });
  }

  // Foto de la mascota de la persona: se recorta cuadrada y se comprime en
  // el navegador (máx. 512px) antes de guardarla solo en cuenta/local.
  // Nunca se sube a ningún servicio de IA (eso es una fase por decidir).
  async function handlePetPhoto(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) { setPetPhotoError(t.photoErrorType); return; }
    if (file.size > 12 * 1024 * 1024) { setPetPhotoError(t.photoErrorSize); return; }
    try {
      const url = URL.createObjectURL(file);
      const img = new Image();
      await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; img.src = url; });
      URL.revokeObjectURL(url);
      let photo = '';
      for (const [size, quality] of [[512, 0.82], [448, 0.78], [384, 0.72], [320, 0.66]]) {
        const canvas = document.createElement('canvas');
        canvas.width = size; canvas.height = size;
        const ctx = canvas.getContext('2d');
        const side = Math.min(img.naturalWidth, img.naturalHeight);
        ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, size, size);
        photo = canvas.toDataURL('image/jpeg', quality);
        if (photo.length <= PET_PHOTO_MAX_CHARS) break;
      }
      if (!photo || photo.length > PET_PHOTO_MAX_CHARS) { setPetPhotoError(t.photoErrorSize); return; }
      setPetPhotoError('');
      update({ petProfile: { ...normalizePetProfile(data.petProfile), photo, character: '', characterStatus: 'waiting', useCustom: true, poses: { blink: '', happy: '', eating: '', sleeping: '' }, scenes: { shower: '' }, outfits: Object.fromEntries(CLOTHING_IDS.map((id) => [id, ''])) } });
      setSkyReaction({ id: Date.now(), message: t.photoSaved, kind: 'pet' });
    } catch {
      setPetPhotoError(t.photoErrorRead);
    }
  }

  function openNewHabit() {
    openHabitForm({
      id: '', title: '', icon: '✨', time: '08:00', endTime: '09:00',
      days: [fromKey(selectedDate).getDay()], startDate: selectedDate, endDate: '', reminderTime: '', coins: 10, repeatType: 'weekly', repeatUnit: 'week', repeatInterval: 1,
    });
  }

  function saveHabit(event) {
    event.preventDefault();
    if (!habitForm.title.trim() || habitForm.days.length === 0) return;
    if (!habitForm.startDate) { setHabitMoreOpen(true); return; }
    if (!validTimeRange(habitForm.time, habitForm.endTime)) return;
    const habit = normalizeHabitRepeat({ ...habitForm, endTime: habitForm.endTime || '', reminderTime: habitForm.reminderTime || '', title: habitForm.title.trim(), coins: habitCoins(habitForm), id: habitForm.id || uid() });
    const habits = habitForm.id
      ? data.habits.map((h) => (h.id === habit.id ? habit : h))
      : [...data.habits, habit];
    update({ habits });
    setReminderSheet(null);
    setHabitForm(null);
  }

  function deleteHabit(id) {
    if (!window.confirm(t.confirmDelete)) return;
    update({ habits: data.habits.filter((h) => h.id !== id) });
    setReminderSheet(null);
    setHabitForm(null);
  }

  function openNewTask() {
    setTaskForm({ id: '', title: '', subjectId: '', type: 'task', date: selectedDate, time: '', done: false });
  }

  function saveTask(event) {
    event.preventDefault();
    if (!taskForm.title.trim() || !taskForm.date) return;
    const task = { ...taskForm, title: taskForm.title.trim(), id: taskForm.id || uid() };
    const tasks = taskForm.id
      ? data.tasks.map((item) => (item.id === task.id ? task : item))
      : [...data.tasks, task];
    update({ tasks });
    setTaskForm(null);
  }

  function deleteTask(id) {
    if (!window.confirm(t.confirmDelete)) return;
    update({ tasks: data.tasks.filter((task) => task.id !== id) });
    setTaskForm(null);
  }

  function addSubject(event) {
    event.preventDefault();
    if (!subjectName.trim()) return;
    update({ subjects: [...data.subjects, { id: uid(), name: subjectName.trim() }] });
    setSubjectName('');
  }

  function deleteSubject(id) {
    if (!window.confirm(t.confirmDelete)) return;
    update({
      subjects: data.subjects.filter((s) => s.id !== id),
      tasks: data.tasks.map((task) => (task.subjectId === id ? { ...task, subjectId: '' } : task)),
      classes: (data.classes || []).filter((c) => c.subjectId !== id),
      // El cuaderno de la materia no se borra: queda como cuaderno personal
      // con su título y sus páginas, solo deja de estar agrupado por materia.
      notebooks: (data.notebooks || []).map((n) => (n.subjectId === id ? { ...n, subjectId: '' } : n)),
    });
    if (editingSubject?.id === id) setEditingSubject(null);
  }

  function saveSubjectEdit(event) {
    event.preventDefault();
    if (!editingSubject.name.trim()) return;
    update({
      subjects: data.subjects.map((s) => (s.id === editingSubject.id ? { ...s, name: editingSubject.name.trim() } : s)),
    });
    setEditingSubject(null);
  }

  function openNewClass() {
    setClassForm({
      id: '', subjectId: data.subjects[0]?.id || '', day: fromKey(selectedDate).getDay(),
      startTime: '18:00', endTime: '19:00', place: '',
    });
  }

  function saveClass(event) {
    event.preventDefault();
    if (!classForm.subjectId || !classForm.startTime) return;
    if (!validTimeRange(classForm.startTime, classForm.endTime)) return;
    const item = { ...classForm, endTime: classForm.endTime || '', place: classForm.place.trim(), id: classForm.id || uid() };
    const classes = classForm.id
      ? (data.classes || []).map((c) => (c.id === item.id ? item : c))
      : [...(data.classes || []), item];
    update({ classes });
    setClassForm(null);
  }

  function deleteClass(id) {
    if (!window.confirm(t.confirmDelete)) return;
    update({ classes: (data.classes || []).filter((c) => c.id !== id) });
    setClassForm(null);
  }

  // --- Cuadernos por materia + personal ---
  function openNotebook(notebookId) {
    setSelectedNotebookId(notebookId);
    setSelectedPageId(null);
    setTab('notebook');
  }

  function openSubjectNotebook(subject) {
    const existing = (data.notebooks || []).find((n) => n.subjectId === subject.id);
    if (existing) {
      openNotebook(existing.id);
      return;
    }
    const color = NOTEBOOK_COLORS[(data.subjects.findIndex((s) => s.id === subject.id) + 1) % NOTEBOOK_COLORS.length].id;
    const notebook = { id: uid(), title: subject.name, subjectId: subject.id, color };
    update({ notebooks: [...(data.notebooks || []), notebook] });
    openNotebook(notebook.id);
  }

  function openNewNotebook(subjectId = '') {
    const subject = data.subjects.find((s) => s.id === subjectId);
    setNotebookForm({
      id: '', title: subject ? subject.name : '', subjectId: subject ? subject.id : '', color: 'gold',
    });
  }

  function saveNotebook(event) {
    event.preventDefault();
    if (!notebookForm.title.trim()) return;
    const isPersonal = notebookForm.id === PERSONAL_NOTEBOOK_ID;
    const subjectId = isPersonal || !data.subjects.some((s) => s.id === notebookForm.subjectId)
      ? '' : notebookForm.subjectId;
    const notebook = {
      id: notebookForm.id || uid(),
      title: notebookForm.title.trim(),
      subjectId,
      color: NOTEBOOK_COLORS.some((c) => c.id === notebookForm.color) ? notebookForm.color : 'gold',
    };
    const notebooks = notebookForm.id
      ? (data.notebooks || []).map((n) => (n.id === notebook.id ? notebook : n))
      : [...(data.notebooks || []), notebook];
    update({ notebooks });
    setNotebookForm(null);
    openNotebook(notebook.id);
  }

  function deleteNotebook(id) {
    if (id === PERSONAL_NOTEBOOK_ID) return;
    if (!window.confirm(t.confirmDeleteNotebook)) return;
    update({
      notebooks: (data.notebooks || []).filter((n) => n.id !== id),
      // Sin perder páginas: pasan al cuaderno personal.
      notebook: (data.notebook || []).map((page) => (
        page.notebookId === id ? { ...page, notebookId: PERSONAL_NOTEBOOK_ID } : page
      )),
    });
    setNotebookForm(null);
    openNotebook(PERSONAL_NOTEBOOK_ID);
  }

  function addNotebookPage(notebookId) {
    const page = {
      id: uid(),
      notebookId: typeof notebookId === 'string' && notebookId ? notebookId : PERSONAL_NOTEBOOK_ID,
      title: `${t.notebook} · ${new Date().toLocaleDateString(locale)}`,
      text: '',
      drawing: '',
    };
    update({ notebook: [page, ...(data.notebook || [])] });
    setSelectedNotebookId(page.notebookId);
    setSelectedPageId(page.id);
  }

  function updatePage(id, patch) {
    update({ notebook: (data.notebook || []).map((page) => (page.id === id ? { ...page, ...patch } : page)) });
  }

  function deletePage(id) {
    if (!window.confirm(t.confirmDeletePage)) return;
    update({ notebook: (data.notebook || []).filter((page) => page.id !== id) });
    if (selectedPageId === id) setSelectedPageId(null);
  }

  async function submitAuth(event) {
    event.preventDefault();
    setAuthForm((prev) => ({ ...prev, error: '', busy: true }));
    try {
      if (authForm.mode === 'register') {
        // La elección de la casilla queda para la cuenta nueva (emptyData la lee).
        localStorage.setItem(STUDENT_KEY, String(studentChoice));
        await createUserWithEmailAndPassword(auth, authForm.email.trim(), authForm.password);
      } else {
        await signInWithEmailAndPassword(auth, authForm.email.trim(), authForm.password);
      }
    } catch {
      setAuthForm((prev) => ({ ...prev, error: t.authError, busy: false }));
    }
  }

  const locale = lang === 'es' ? 'es' : 'en-US';
  const prettyDate = fromKey(selectedDate).toLocaleDateString(locale, {
    weekday: 'long', day: 'numeric', month: 'long',
  });

  // Modal Permitir/Allow: solo al volver de Muse sin aceptación reciente
  // (o si el completado automático falló y toca reintentar). Va encima de
  // cualquier pestaña y no se cierra tocando fuera, para no perder la
  // solicitud sin querer; Cancelar sí la descarta.
  const museAllowModal = museAllowOpen && oauthRequest && cloudMode && user ? (
    <div className="modal-backdrop muse-allow-backdrop" role="dialog" aria-modal="true" aria-labelledby="muse-allow-title">
      <div className="modal muse-allow-modal">
        <h2 id="muse-allow-title">✨ {t.connectMuseTitle}</h2>
        <p className="hint">{t.connectMuseText}</p>
        <label className="switch-row">
          <span>{t.connectMuseTerms}</span>
          <input type="checkbox" className="switch-input" checked={museAllowTerms}
            disabled={museBusy}
            aria-label={t.connectMuseTerms}
            onChange={(e) => {
              setMuseAllowTerms(e.target.checked);
              setMuseConnectError(false);
              if (!e.target.checked) forgetMuseTerms();
            }} />
        </label>
        {museConnectError && <p className="error" role="alert">{t.connectError}</p>}
        <button type="button" className="btn gold big"
          disabled={!museAllowTerms || museBusy}
          onClick={completeMuseOAuth}>
          {museBusy ? t.connecting : t.allow}
        </button>
        <button type="button" className="btn ghost big" disabled={museBusy}
          onClick={cancelMuseAllow}>
          {t.cancel}
        </button>
      </div>
    </div>
  ) : null;

  const langMenu = (
    <div className="lang-wrap">
      <button type="button" className="lang-btn" onClick={() => { setLangMenuOpen((open) => !open); setThemeMenuOpen(false); }}>
🌐 {lang.toUpperCase()}
      </button>
      {langMenuOpen && (
        <div className="lang-menu">
          <button type="button" onClick={() => changeLang('en')}>English</button>
          <button type="button" onClick={() => changeLang('es')}>Español</button>
        </div>
      )}
    </div>
  );

  const themeMenu = (
    <div className="lang-wrap">
      <button type="button" className="lang-btn theme-btn" aria-label={`${t.theme}: ${theme.name[lang]}`} title={`${t.theme}: ${theme.name[lang]}`} onClick={() => { setThemeMenuOpen((open) => !open); setLangMenuOpen(false); }}>
        🎨<span className="theme-dot" style={{ background: `linear-gradient(135deg, ${theme.vars['--bg']} 50%, ${theme.vars['--accent']} 50%)` }} />
      </button>
      {themeMenuOpen && (
        <div className="lang-menu theme-menu">
          {THEMES.map((item) => (
            <button key={item.id} type="button" onClick={() => changeTheme(item.id)}>
              <span className="theme-dot" style={{ background: `linear-gradient(135deg, ${item.vars['--bg']} 50%, ${item.vars['--accent']} 50%)` }} />
              {item.name[lang]}{item.id === theme.id ? ' ✓' : ''}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const headerControls = (
    <div className="row gap">
      {themeMenu}
      {langMenu}
    </div>
  );

  // --- Pantalla de acceso (solo si Firebase está configurado) ---
  if (cloudMode && authChecked && !user) {
    return (
      <div className="app auth-app" style={theme.vars}>
        <header className="topbar">
          <div className="brand"><span className="brand-paw"><Icon name="paw" size={24} /></span><span className="brand-name">{APP_NAME}<span className="brand-spark">✦</span></span></div>
          {headerControls}
        </header>
        <main className="auth-card">
          <img src={skyBabyImage} alt="Sky" className="boot-sky auth-sky character-img is-character" fetchPriority="high" decoding="async" />
          <h1>{authForm.mode === 'register' ? t.register : t.login}</h1>
          {oauthRequest && <p className="hint" role="status">✨ {t.signInFirst}</p>}
          <form onSubmit={submitAuth} className="form">
            <label>
              {t.email}
              <input
                type="email" required autoComplete="email" value={authForm.email}
                onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
              />
            </label>
            <label>
              {t.password}
              <input
                type="password" required minLength={6}
                autoComplete={authForm.mode === 'register' ? 'new-password' : 'current-password'}
                value={authForm.password}
                onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
              />
            </label>
            {authForm.mode === 'register' && (
              <label className="switch-row">
                <span>{t.studentSectionQuestion}</span>
                <input
                  type="checkbox" className="switch-input" checked={studentChoice}
                  onChange={(e) => setStudentChoice(e.target.checked)}
                />
              </label>
            )}
            {authForm.error && <p className="error">{authForm.error}</p>}
            <button type="submit" className="btn gold big" disabled={authForm.busy}>
              {authForm.mode === 'register' ? t.register : t.login}
            </button>
          </form>
          <button
            type="button" className="link-btn"
            onClick={() => setAuthForm({ ...authForm, mode: authForm.mode === 'register' ? 'login' : 'register', error: '' })}
          >
            {authForm.mode === 'register' ? t.haveAccount : t.noAccount}
          </button>
          <button type="button" className="btn ghost big" onClick={() => setUseLocalMode(true)}>
            {t.useLocal}
          </button>
        </main>
      </div>
    );
  }

  if (!data || !authChecked) {
    return (
      <div className="app" style={theme.vars}>
        <img src={skyBabyImage} alt="Sky" className="boot-sky character-img is-character" fetchPriority="high" decoding="async" />
        <p className="loading">✦ {t.loading}</p>
        {museAllowModal}
      </div>
    );
  }

  const note = data.notes[selectedDate] || { text: '', drawing: '' };
  const studentEnabled = data.studentSection !== false;
  const petEnabled = data.petRewards !== false;
  const notebookEnabled = data.notebookSection !== false;
  const rewards = normalizeRewards(data.rewards);
  const care = effectiveCare(data.petCare);
  const petProfile = normalizePetProfile(data.petProfile);
  const petName = petProfile.useCustom ? (petProfile.name.trim() || t.yourPet) : 'Sky';
  // Sky base va sin pañoleta: la de mariquitas se compra en la tienda y al
  // ponerla la imagen cambia. Con foto propia, la pañoleta va como insignia.
  const equippedClothing = CLOTHING_IDS.find((id) => rewards.equipped.includes(id)) || '';
  const equippedBed = SHOP_ITEMS.find((item) => item.group === 'beds' && rewards.equipped.includes(item.id)) || null;
  const customOutfitImage = equippedClothing ? petProfile.outfits[equippedClothing] : '';
  const basePetImage = petProfile.useCustom
    ? (customOutfitImage || petProfile.character || petProfile.photo)
    : (equippedClothing ? SKY_OUTFITS[equippedClothing]
      : rewards.equipped.includes('bandana') ? skyBandanaImage : skyCharacterImage);
  // Pose actual de la mascota activa: dormida manda; luego la reacción
  // (feliz/comiendo) y jugar. La mascota personalizada usa las
  // poses que su Muse le creó; si aún no tiene, su foto/personaje de siempre.
  const petPose = care.sleeping
    ? 'sleeping'
    : petReactionPose;
  // Escena de ducha: Sky por defecto se ve bajo la regadera dorada con
  // espuma y su patito. La mascota personalizada usa su escena si su
  // Muse ya la creó; si no, su foto/personaje con marco de ducha.
  const showering = petShowering && !care.sleeping;
  // Al comer NO se cambia a la pose vieja en recuadro: Sky bebé
  // transparente (o con su ropa/pañoleta puesta) mastica con la
  // animación is-eating y los bocados suben a su boca.
  // Sky por defecto SIEMPRE es la bebé/3D personaje transparente (con su
  // ropa o pañoleta si la trae), también al saludar al ingresar, comer,
  // dormir y bañarla: ninguna pose vuelve a la imagen vieja en recuadro.
  // La mascota personalizada sí usa las poses/escena que su Muse le creó.
  const skyCharacterNow = equippedClothing ? SKY_OUTFITS[equippedClothing]
    : rewards.equipped.includes('bandana') ? skyBandanaImage : skyBabyImage;
  const currentPetImage = petProfile.useCustom
    ? (showering
      ? (petProfile.scenes.shower || basePetImage)
      : petPose ? (petProfile.poses[petPose] || basePetImage) : basePetImage)
    : (care.sleeping ? skyBabySleepingImage : petPose || showering ? skyCharacterNow : basePetImage);
  const customShowerFrame = showering && (!petProfile.useCustom || !petProfile.scenes.shower);
  const isSkyCharacter = !petProfile.useCustom && [skyCharacterImage, skyBabyImage, skyBandanaImage, skyBabySleepingImage, ...Object.values(SKY_OUTFITS)].includes(currentPetImage);
  const showerBubbles = showering ? (
    <span className="shower-bubbles" aria-hidden="true">
      {[
        [12, 18, 0], [24, 11, 0.5], [38, 15, 0.2], [52, 10, 0.8],
        [66, 16, 0.35], [79, 12, 0.65], [88, 19, 0.1], [45, 8, 1],
      ].map(([left, size, delay]) => (
        <i key={`${left}-${size}`} style={{ left: `${left}%`, width: size, height: size, animationDelay: `${delay}s` }} />
      ))}
    </span>
  ) : null;
  // Insignias: se oculta solo lo que ya se ve puesto en la imagen actual
  // (ropa puesta o pañoleta sin ropa, en pose normal). Durante poses y con
  // mascota personalizada sin versión vestida, todo va como insignia.
  const badgeVisible = (id) => {
    if (BED_IDS.includes(id)) return false;
    if (showering) return false;
    if (petPose && petPose !== 'eating') return true;
    if (petProfile.useCustom) return !(id === equippedClothing && customOutfitImage);
    if (id === equippedClothing) return false;
    if (id === 'bandana' && !equippedClothing) return false;
    return true;
  };
  const withPetName = (text) => (petName === 'Sky' ? text : text.replaceAll('Sky', petName));
  const petAnimClass = care.sleeping
    ? 'pet-anim-sleep'
    : showering ? 'pet-anim-shower'
        : skyReaction.kind
          ? `pet-anim-${skyReaction.kind}${skyReaction.kind === 'pet' ? ` pet-anim-pet-${skyReaction.variant || 0}` : ''}`
          : '';
  // Capas vivas: respiración + rebotito + inclinación en envolturas
  // separadas para que se compongan con la reacción de la imagen.
  // Igual para Sky por defecto y mascota personalizada (foto/personaje).
  const alivePet = (img, extraClass = '') => {
    const blinkSrc = petBlinking && !care.sleeping && !showering ? SKY_BLINK.get(img.props.src) : '';
    const shownImg = blinkSrc ? cloneElement(img, { src: blinkSrc }) : img;
    return (
    <span className={`pet-alive ${extraClass} ${care.sleeping ? 'pet-alive-sleeping' : ''}`}>
      <span className="pet-alive-sway">
        <span className="pet-alive-breathe">{shownImg}</span>
      </span>
      <span className="pet-wave-paw" aria-hidden="true">🐾</span>
      <span className="pet-alive-shadow" aria-hidden="true" />
    </span>
    );
  };
  const petSparkles = (
    <span className="pet-sparkles" aria-hidden="true"><i>✦</i><i>✦</i><i>✦</i><i>✦</i></span>
  );
  const renderPetBubble = (mini = false) => (petBubble.text && !showering ? (
    <span key={`bubble-${petBubble.id}`} className={`pet-bubble${mini ? ' pet-bubble-mini' : ''}`} role="status">
      {withPetName(petBubble.text)}
    </span>
  ) : null);
  const renderPetHearts = (prefix) => {
    if (!skyReaction.id || showering) return null;
    const icons = skyReaction.kind === 'bath'
      ? ['🫧', '🫧', '🫧', '🫧', '🫧']
      : skyReaction.kind === 'feed' ? ['💛', '🍽️', '💛', '✨']
        : skyReaction.kind === 'sleep' ? ['💤', '🌙', '💤']
          : ['💛', '💗', '💛', '✨', '💗'];
    return (
      <span key={`${prefix}-hearts-${skyReaction.id}`} className="sky-hearts" aria-hidden="true">
        {icons.map((icon, index) => (
          <i key={index} style={{ '--heart-x': `${(index - (icons.length - 1) / 2) * 34}px`, animationDelay: `${index * 0.09}s` }}>{icon}</i>
        ))}
      </span>
    );
  };
  const shopCategories = [['clothes', t.shopClothes, '👗'], ['accessories', t.shopAccessories, '🎀'], ['beds', t.shopBeds, '🛏️'], ['things', t.shopThings, '🧸']];
  const cartTotal = cart.reduce((sum, e) => { const item = e.kind === 'food' ? FOOD_ITEMS.find((f) => f.id === e.id) : SHOP_ITEMS.find((i) => i.id === e.id); return sum + (item ? item.price * e.qty : 0); }, 0);
  const shopHeader = (title, backTo = 'menu') => (
    <div className="pet-shop-head">
      <button type="button" className="btn ghost small" onClick={() => setPetShopView(backTo)}>← {t.back}</button>
      <h2>{title}</h2>
      <span className="pet-shop-balance">🪙 {rewards.balance}</span>
    </div>
  );
  const renderPetShop = () => {
    if (petShopView === 'foodMarket') {
      // Directo al mercado con TODAS las comidas en los estantes
      // (Marian quitó la pantalla de edificios).
      const shelfFoods = FOOD_ITEMS;
      return (
        <section className="card pet-shop-screen food-market-screen" aria-label={`${t.market} · ${t.food}`}>
          <div className="food-market-awning" aria-hidden="true" />
          <div className="food-shop-topbar over-awning">
            <span className="food-shop-coins">{rewards.balance} <i aria-hidden="true">🪙</i></span>
            <button type="button" className="food-shop-close" aria-label={t.closeShop} onClick={() => setPetShopView(null)}>✕</button>
          </div>
          <div className="food-shelves">
            {shelfFoods.map((food) => {
              const inCart = cart.find((e) => e.kind === 'food' && e.id === food.id);
              return (
                <button key={food.id} type="button" className="food-shelf-item"
                  aria-label={`${food.name[lang]} · ${food.price}`}
                  onClick={() => addToCart('food', food)}>
                  <span className="food-tray"><span className="food-shelf-icon">{food.icon}</span></span>
                  <strong>{food.name[lang]}</strong>
                  <span className="food-price-tag">{food.price} <i aria-hidden="true">🪙</i>{inCart ? ` · 🧺×${inCart.qty}` : ''}</span>
                </button>
              );
            })}
          </div>
          {basketFall && <span key={basketFall.key} className="basket-fall food-basket-fall" aria-hidden="true">{basketFall.icon}</span>}
          <div className="food-basket-zone">
            <span className="food-basket" aria-hidden="true">🧺</span>
            <div className="food-basket-info">
              <strong>{t.basket} · 🪙 {cartTotal}</strong>
              {cart.length === 0 ? <small>{t.tapToBasket}</small> : (
                <span className="market-basket-chips">
                  {cart.map((entry) => { const item = entry.kind === 'food' ? FOOD_ITEMS.find((f) => f.id === entry.id) : SHOP_ITEMS.find((i) => i.id === entry.id); return item ? (
                    <button key={`${entry.kind}-${entry.id}`} type="button" className="basket-chip" aria-label={`${t.delete} ${item.name[lang]}`}
                      onClick={() => setCart(cart.filter((e) => e !== entry))}>{item.icon}×{entry.qty} ✕</button>) : null; })}
                </span>
              )}
            </div>
            <button type="button" className="btn gold" disabled={!cart.length || rewards.balance < cartTotal} onClick={checkoutCart}>{t.checkout}</button>
          </div>
          <div className="food-market-footer">
            <strong>🍰 {t.food.toUpperCase()}</strong>
          </div>
        </section>
      );
    }
    if (petShopView === 'market') {
      const catIndex = Math.max(0, shopCategories.findIndex(([id]) => id === marketCategory));
      const moveCategory = (dir) => setMarketCategory(shopCategories[(catIndex + dir + shopCategories.length) % shopCategories.length][0]);
      const shelfItems = marketCategory === 'food' ? FOOD_ITEMS : SHOP_ITEMS.filter((item) => item.group === marketCategory);
      return (
        <section className="card pet-shop-screen market-screen">
          {shopHeader(`🛒 ${t.market}`)}
          <div className="market-cat-row">
            <button type="button" className="market-arrow" aria-label={t.prevCategory} onClick={() => moveCategory(-1)}>‹</button>
            <strong>{shopCategories[catIndex][2]} {shopCategories[catIndex][1]}</strong>
            <button type="button" className="market-arrow" aria-label={t.nextCategory} onClick={() => moveCategory(1)}>›</button>
          </div>
          <p className="hint market-hint">{t.tapToBasket}</p>
          <div className="market-shelves">
            {shelfItems.map((item) => {
              const isFood = marketCategory === 'food';
              const isOwned = !isFood && rewards.owned.includes(item.id);
              const inCart = cart.find((e) => e.id === item.id);
              return (
                <button key={item.id} type="button" className="market-item" disabled={isOwned}
                  onClick={() => addToCart(isFood ? 'food' : 'item', item)}>
                  {!isFood && SKY_OUTFITS[item.id] ? <img className="market-thumb" src={SKY_OUTFITS[item.id]} alt="" />
                    : !isFood && BED_IMAGES[item.id] ? <img className="market-thumb" src={BED_IMAGES[item.id]} alt="" />
                      : <span className="market-icon">{item.icon}</span>}
                  <strong>{item.name[lang]}</strong>
                  <span className="shop-price">{isOwned ? `✓ ${t.owned}` : `🪙 ${item.price}`}{inCart ? ` · 🧺×${inCart.qty}` : ''}</span>
                </button>
              );
            })}
          </div>
          {basketFall && <span key={basketFall.key} className="basket-fall" aria-hidden="true">{basketFall.icon}</span>}
          <div className="market-basket">
            <span className="market-basket-icon">🧺</span>
            <div className="market-basket-info">
              <strong>{t.basket} · 🪙 {cartTotal}</strong>
              {cart.length === 0 ? <small>{t.emptyCart}</small> : (
                <span className="market-basket-chips">
                  {cart.map((entry) => { const item = entry.kind === 'food' ? FOOD_ITEMS.find((f) => f.id === entry.id) : SHOP_ITEMS.find((i) => i.id === entry.id); return item ? (
                    <button key={`${entry.kind}-${entry.id}`} type="button" className="basket-chip" aria-label={`${t.delete} ${item.name[lang]}`}
                      onClick={() => setCart(cart.filter((e) => e !== entry))}>{item.icon}×{entry.qty} ✕</button>) : null; })}
                </span>
              )}
            </div>
            <button type="button" className="btn gold" disabled={!cart.length || rewards.balance < cartTotal} onClick={checkoutCart}>{t.checkout}</button>
          </div>
        </section>
      );
    }
    if (petShopView === 'wardrobe') {
      const groups = shopCategories.filter(([id]) => id !== 'food');
      const items = SHOP_ITEMS.filter((item) => item.group === wardrobeGroup);
      const index = items.length ? ((wardrobeIndex % items.length) + items.length) % items.length : 0;
      const current = items[index];
      const isOwned = current && rewards.owned.includes(current.id);
      const isEquipped = current && rewards.equipped.includes(current.id);
      return (
        <section className="card pet-shop-screen wardrobe-screen">
          {shopHeader(`👗 ${t.wardrobe}`)}
          <div className="wardrobe-stage">
            <div className="wardrobe-side-icons">
              {groups.map(([id, label, icon]) => (
                <button key={id} type="button" aria-label={label} title={label}
                  className={wardrobeGroup === id ? 'wardrobe-side-btn active' : 'wardrobe-side-btn'}
                  onClick={() => { setWardrobeGroup(id); setWardrobeIndex(0); }}>{icon}</button>
              ))}
            </div>
            <div className="wardrobe-pet">
              <img src={currentPetImage} alt={petName} className={`wardrobe-pet-img character-img ${isSkyCharacter ? 'is-character' : ''}`} />
              <span className="luna-moon" aria-hidden="true">🌙</span>
              {current && rewards.equipped.some((id) => badgeVisible(id)) && (
                <div className="sky-badges">{SHOP_ITEMS.filter((item) => badgeVisible(item.id) && rewards.equipped.includes(item.id)).map((item) => <span key={item.id} className="sky-badge">{item.icon}</span>)}</div>
              )}
            </div>
            <div className="wardrobe-side-icons">
              <span className="wardrobe-side-btn static" aria-hidden="true">🪙</span>
              <span className="wardrobe-side-btn static" aria-hidden="true">✨</span>
            </div>
          </div>
          {current && (
            <>
              <div className="wardrobe-carousel-row">
                <button type="button" className="market-arrow" aria-label={t.prevCategory} onClick={() => setWardrobeIndex(index - 1)}>‹</button>
                <div className="wardrobe-carousel">
                  {[-1, 0, 1].map((offset) => { const item = items[(index + offset + items.length) % items.length]; return (
                    <button key={`${offset}-${item.id}`} type="button"
                      className={offset === 0 ? 'wardrobe-item active' : 'wardrobe-item'}
                      onClick={() => setWardrobeIndex(index + offset)}>
                      {SKY_OUTFITS[item.id] ? <img className="market-thumb" src={SKY_OUTFITS[item.id]} alt="" />
                        : BED_IMAGES[item.id] ? <img className="market-thumb" src={BED_IMAGES[item.id]} alt="" />
                          : <span className="market-icon">{item.icon}</span>}
                    </button>); })}
                </div>
                <button type="button" className="market-arrow" aria-label={t.nextCategory} onClick={() => setWardrobeIndex(index + 1)}>›</button>
              </div>
              <div className="wardrobe-current">
                <strong>{current.name[lang]}</strong>
                <span className="shop-price">🪙 {current.price}{isOwned ? ` · ✓ ${t.owned}` : ''}</span>
                <div className="row gap wrap">
                  {isOwned
                    ? <button type="button" className="btn gold big grow" onClick={() => toggleEquip(current)}>{isEquipped ? t.unequip : t.equip}</button>
                    : <button type="button" className="btn gold big grow" disabled={rewards.balance < current.price} onClick={() => buyItem(current)}>{t.buy} · 🪙 {current.price}</button>}
                  {isOwned && <button type="button" className="btn ghost" onClick={() => refundItem(current)}>{t.refund}</button>}
                </div>
              </div>
            </>
          )}
        </section>
      );
    }
    // Cocina / alacena
    const pantryFoods = FOOD_ITEMS.filter((food) => rewards.pantry[food.id] > 0);
    return (
      <section className="card pet-shop-screen kitchen-screen">
        {shopHeader(`🍳 ${t.kitchen} · ${t.pantryShelf}`)}
        <div className="pet-shop-menu-pet small">
          <img src={currentPetImage} alt={petName} className={`pet-shop-menu-img character-img ${isSkyCharacter ? 'is-character' : ''}`} />
          <span className="luna-moon" aria-hidden="true">🌙</span>
        </div>
        {pantryFoods.length === 0 ? (
          <>
            <p className="empty">{t.emptyPantry}</p>
            <button type="button" className="btn gold big" onClick={() => setPetShopView('foodMarket')}>🛒 {t.goMarket}</button>
          </>
        ) : (
          <div className="market-shelves">
            {pantryFoods.map((food) => (
              <button key={food.id} type="button" className="market-item" disabled={care.sleeping} onClick={() => feedSky(food)}>
                <span className="market-icon">{food.icon}</span>
                <strong>{food.name[lang]}</strong>
                <span className="owned-label">{t.youHave}: {rewards.pantry[food.id]} · {t.giveFromPantry}</span>
              </button>
            ))}
          </div>
        )}
      </section>
    );
  };
  const petPhotoSettings = (
    <div className="pet-photo-settings">
      <h3>📸 {petProfile.photo ? t.changePetPhoto : t.createPet}</h3>
      <label className="settings-label">
        {t.petName}
        <input
          type="text" maxLength={30} value={petProfile.name} placeholder={t.petNamePlaceholder}
          onChange={(e) => update({ petProfile: { ...petProfile, name: e.target.value } })}
        />
      </label>
      <label className="btn gold big pet-upload-btn">
        📸 {petProfile.photo ? t.changePetPhoto : t.uploadPetPhoto}
        <input type="file" accept="image/*" className="pet-upload-input" onChange={handlePetPhoto} />
      </label>
      {petPhotoError && <p className="error">{petPhotoError}</p>}
      {petProfile.photo && petProfile.useCustom && (
        <button type="button" className="btn ghost big" onClick={() => update({ petProfile: { ...petProfile, useCustom: false } })}>
          🐶 {t.backToSky}
        </button>
      )}
      {petProfile.photo && !petProfile.useCustom && (
        <button type="button" className="btn ghost big" onClick={() => update({ petProfile: { ...petProfile, useCustom: true } })}>
          📸 {t.useMyPet}
        </button>
      )}
    </div>
  );
  // Horario por horas exactas: hábitos y clases del día en una línea de tiempo.
  // Con la sección de estudiante desmarcada, las clases no se muestran aquí
  // (ni las tareas en Semana, que solo lista hábitos); los datos no se tocan.
  const dayClasses = (studentEnabled ? data.classes || [] : [])
    .filter((c) => c.day === fromKey(selectedDate).getDay())
    .sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));
  const dayTasks = (studentEnabled ? data.tasks || [] : []).filter((task) => task.date === selectedDate);
  const timeline = [
    ...dayHabits.map((habit) => ({ kind: 'habit', time: habit.time || '99:99', habit })),
    ...dayClasses.map((item) => ({ kind: 'class', time: item.startTime || '99:99', item })),
    ...dayTasks.map((task) => ({ kind: 'task', time: task.time || '99:99', task })),
  ].sort((a, b) => a.time.localeCompare(b.time));
  const selectedPage = (data.notebook || []).find((page) => page.id === selectedPageId) || null;

  // Semana (lunes a domingo) que contiene el día seleccionado.
  const selectedDow = fromKey(selectedDate).getDay();
  const mondayKey = addDaysKey(selectedDate, -((selectedDow + 6) % 7));
  const weekDays = Array.from({ length: 7 }, (_, i) => addDaysKey(mondayKey, i));

  const weekStats = weekDays.map((key) => {
    const habits = data.habits.filter((h) => habitOnDate(h, key));
    const done = habits.filter((h) => data.completions[key]?.[h.id]).length;
    return { key, total: habits.length, done, pct: habits.length ? Math.round((done / habits.length) * 100) : null };
  });
  const weekTotal = weekStats.reduce((sum, d) => sum + d.total, 0);
  const weekDone = weekStats.reduce((sum, d) => sum + d.done, 0);
  const weekPct = weekTotal ? Math.round((weekDone / weekTotal) * 100) : 0;
  const nextExam = data.tasks
    .filter((task) => task.type === 'exam' && !task.done && task.date >= todayKey)
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))[0] || null;

  const nextClass = (() => { const now = new Date(); const list = (studentEnabled ? data.classes || [] : []).map((c) => { const d = new Date(now); d.setDate(d.getDate() + ((c.day - now.getDay() + 7) % 7)); const [h,m] = (c.startTime || '00:00').split(':').map(Number); d.setHours(h||0,m||0,0,0); if (d < now) d.setDate(d.getDate()+7); return { ...c, at: d }; }).sort((a,b)=>a.at-b.at); return list[0] || null; })();
  const visibleTasks = data.tasks
    .filter((task) => taskFilter === 'all' || !task.done)
    .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));

  // Navegación compartida: inferior en celular/tablet, lateral en computador.
  // Las pestañas opcionales (estudiante/mascota) no dejan huecos en ningún tamaño.
  const navItems = [
    { key: 'today', icon: 'home', label: t.today },
    { key: 'week', icon: 'calendar', label: t.week },
    { key: 'student', icon: 'grad', label: t.student },
    { key: 'notebook', icon: 'book', label: t.notebook },
    { key: 'pet', icon: 'paw', label: t.pet },
    { key: 'settings', icon: 'gear', label: t.settings },
  ].filter((item) => (item.key !== 'student' || studentEnabled) && (item.key !== 'pet' || petEnabled) && (item.key !== 'notebook' || notebookEnabled));
  // Panel derecho de la mascota activa, solo en computador (>=1100px, CSS)
  // y fuera de la pestaña Mascota/Ajustes, donde ya tiene su espacio.
  const showPetPanel = petEnabled && (['today', 'week', 'student'].includes(tab) || (tab === 'notebook' && notebookEnabled));
  const petStateText = withPetName(care.sleeping ? t.sleepingMsg : care.hunger < 35 ? t.skyHungry : care.energy < 30 ? t.skySleepy : care.cleanliness < 35 ? t.skyDirty : care.hunger > 85 ? t.skyFull : t.skyHappy);

  return (
    <div className={`app app-main${showPetPanel ? ' app-with-pet-panel' : ''}${tab === 'pet' && petEnabled && (!petShopView || petShopView === 'menu') ? ' app-pet-fullscreen' : ''}${tab === 'pet' && petEnabled && petShopView === 'foodMarket' ? ' app-market-fullscreen' : ''}`} style={theme.vars}>
      <aside className="desktop-sidebar">
        <div className="brand"><span className="brand-paw"><Icon name="paw" size={24} /></span><span className="brand-name">{APP_NAME}<span className="brand-spark">✦</span></span></div>
        <nav className="side-nav">
          {navItems.map((item) => (
            <button
              key={item.key} type="button"
              className={tab === item.key ? 'side-nav-btn active' : 'side-nav-btn'}
              onClick={() => setTab(item.key)}
            >
              <span className="nav-icon"><Icon name={item.icon} size={22} /></span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        {petEnabled && (
          <button type="button" className="coin-pill side-coin" onClick={() => setTab('pet')} aria-label={`${rewards.balance} ${t.coins}`}>
            <span className="coin-icon"><Icon name="coin" size={26} /></span>
            <span className="coin-text"><strong>{rewards.balance}</strong><small>{t.coins}</small></span>
          </button>
        )}
      </aside>
      <header className="topbar">
        <div className="brand"><span className="brand-paw"><Icon name="paw" size={24} /></span><span className="brand-name">{APP_NAME}<span className="brand-spark">✦</span></span></div>
        <div className="row gap header-right">
          {petEnabled && (
            <button type="button" className="coin-pill" onClick={() => setTab('pet')} aria-label={`${rewards.balance} ${t.coins}`}>
              <span className="coin-icon"><Icon name="coin" size={26} /></span>
              <span className="coin-text"><strong>{rewards.balance}</strong><small>{t.coins}</small></span>
            </button>
          )}
          {headerControls}
        </div>
      </header>

      <main className={`content tab-${tab}`}>
        {hasExamples && (
          <div className="banner">
            <span>{t.examplesBanner}</span>
            <button type="button" className="btn small gold" onClick={deleteExamples}>
              {t.deleteExamples}
            </button>
          </div>
        )}

        {tab === 'today' && (
          <>
            <section className="hero-card simple-hero character-hero">
              {petEnabled ? (
                <button type="button" className={`sky-hero simple-hero-scene character-scene character-scene-today day-phase-${skyPhase}`} onClick={() => setTab('pet')} aria-label={petName}>
                  <SkyTimeBackdrop />
                  <span className="pet-thumb-wrap">
                    {alivePet(<img src={currentPetImage} alt={petName} className={`sky-thumb simple-hero-img character-img ${isSkyCharacter ? 'is-character' : ''} ${petAnimClass}`} />, 'pet-alive-thumb')}
                    <span className="luna-moon character-moon" role="img" aria-label={t.lunaMoon} title={t.lunaMoon}>🌙</span>
                    {petSparkles}
                    {renderPetBubble(true)}
                    {renderPetHearts('today')}
                  </span>
                </button>
              ) : (
                <div className="simple-hero-scene simple-hero-empty" aria-hidden="true"><span>🌙</span></div>
              )}
              <div className="simple-hero-bottom">
                <p className="phrase simple-phrase">{phrase}</p>
                <div className="simple-progress-row">
                  <div className="progress-bar simple-progress"><div style={{ width: `${progress}%` }} /></div>
                  <strong>{doneCount}/{dayHabits.length}</strong>
                </div>
                <div className="simple-hero-meta">
                  <p className="simple-goals-left">
                    {dayHabits.length - doneCount > 0
                      ? `${dayHabits.length - doneCount} ${dayHabits.length - doneCount === 1 ? t.goalLeft : t.goalsLeft}`
                      : t.allDoneToday}
                    {streak > 0 ? ` · 🔥 ${streak} ${streak === 1 ? t.day : t.days}` : ''}
                  </p>
                  {(() => {
                    const currentMood = MOODS.find((m) => m.id === moodOf(data, selectedDate).id);
                    return (
                      <button type="button" className="mood-small-btn" onClick={() => setMoodOpen(true)} aria-haspopup="dialog">
                        {currentMood ? <img src={currentMood.image} alt="" /> : <span aria-hidden="true">💛</span>}
                        <span>{currentMood ? (lang === 'es' ? currentMood.es : currentMood.en) : t.moodButton}</span>
                      </button>
                    );
                  })()}
                </div>
              </div>
            </section>

            <section className="date-nav simple-date-nav">
              <button type="button" className="icon-btn" aria-label="←" onClick={() => setSelectedDate(addDaysKey(selectedDate, -1))}>‹</button>
              <div className="date-center">
                <h1 className="date-title">{prettyDate}</h1>
                {selectedDate !== todayKey && (
                  <button type="button" className="link-btn" onClick={() => setSelectedDate(todayKey)}>
                    {t.backToToday}
                  </button>
                )}
              </div>
              <button type="button" className="icon-btn" aria-label="→" onClick={() => setSelectedDate(addDaysKey(selectedDate, 1))}>›</button>
            </section>

            <section className="card timeline-card simple-day-card">
              <h2 className="section-h"><span className="h-icon"><Icon name="sparkle" size={18} /></span>{t.yourDay}</h2>
              {timeline.length === 0 && <p className="empty">{t.emptyDay}</p>}
              <ol className="timeline simple-day-list">
                {timeline.map((entry) => {
                  if (entry.kind === 'class') { const subject = data.subjects.find((sub) => sub.id === entry.item.subjectId); return (
                    <li key={`class-${entry.item.id}`} className="timeline-item simple-day-item">
                      <button type="button" className="habit class-row grow" onClick={() => setClassForm({ ...entry.item })}>
                        <span className="habit-icon"><Icon name="grad" size={24} /></span>
                        <span className="habit-text"><span className="habit-title">{subject ? subject.name : t.classes}</span><span className="habit-time">🕐 {timeRange(entry.item.startTime, entry.item.endTime)}{entry.item.place ? ` · ${entry.item.place}` : ''}</span></span>
                      </button></li>); }
                  if (entry.kind === 'task') { const task = entry.task; const subject = data.subjects.find((sub) => sub.id === task.subjectId); return (
                    <li key={`task-${task.id}`} className="timeline-item simple-day-item">
                      <div className={task.done ? 'habit done grow' : 'habit grow'}>
                        <button type="button" className="habit-main" onClick={() => setTaskForm({ ...task })}>
                          <span className="habit-icon">{task.type === 'exam' ? '🎓' : task.type === 'delivery' ? '📦' : '📝'}</span>
                          <span className="habit-text"><span className="habit-title">{task.title}</span><span className="habit-time">🕐 {task.time || t.noTime} · {t[task.type]}{subject ? ` · ${subject.name}` : ''}</span></span>
                        </button>
                        <button type="button" className="check big-check" aria-label={task.title} onClick={() => update({ tasks: data.tasks.map((item) => (item.id === task.id ? { ...item, done: !item.done } : item)) })}>{task.done ? '✓' : ''}</button>
                      </div></li>); }
                  const habit = entry.habit; const done = Boolean(data.completions[selectedDate]?.[habit.id]); return (
                    <li key={habit.id} className="timeline-item simple-day-item">
                      <div className={done ? 'habit done grow' : 'habit grow'}>
                        <button type="button" className="habit-main" onClick={() => openHabitForm({ reminderTime: '', endTime: '', ...habit })}>
                          <span className="habit-icon">{habit.icon || '✨'}</span>
                          <span className="habit-text"><span className="habit-title">{habit.title}</span>
                            <span className="habit-time">🕐 {timeRange(habit.time, habit.endTime) || t.noTime}{habit.reminderTime ? ` · 🔔 ${habit.reminderTime}` : ''}</span>
                            {petEnabled && <span className="coin-tag"><Icon name="coin" size={14} /> +{habitCoins(habit)} {t.coins}</span>}</span>
                        </button>
                        <button type="button" className="check big-check" aria-label={habit.title} onClick={() => toggleHabit(habit.id)}>{done ? '✓' : ''}</button>
                      </div></li>);
                })}
              </ol>
            </section>

            <button type="button" className="btn gold big add-habit-btn" onClick={openNewHabit}>
              ＋ {t.addHabit}
            </button>

            {moodOpen && (
              <div className="modal-backdrop mood-modal-backdrop" onClick={() => setMoodOpen(false)}>
                <section className="modal mood-modal" role="dialog" aria-modal="true" aria-label={t.howFeel} onClick={(e) => e.stopPropagation()}>
                  <button type="button" className="mood-modal-close" aria-label={t.moodClose} onClick={() => setMoodOpen(false)}>✕</button>
              <h2 className="section-h"><span className="h-icon"><Icon name="heart" size={18} /></span>{t.howFeel}</h2>
              <p className="hint">{t.moodHint}</p>
              <div className="mood-grid" role="radiogroup" aria-label={t.howFeel}>
                {MOODS.map((mood) => {
                  const selected = moodOf(data, selectedDate).id === mood.id; const anySelected = Boolean(moodOf(data, selectedDate).id);
                  return (
                    <button
                      key={mood.id} type="button" role="radio" aria-checked={selected}
                      className={`mood-option${selected ? ' selected' : anySelected ? ' dimmed' : ''}`} style={{ '--mood-color': mood.color }}
                      onClick={() => update({ moods: { ...(data.moods || {}), [selectedDate]: { ...moodOf(data, selectedDate), id: mood.id } } })}
                    >
                      <span className="mood-badge" aria-hidden="true">{mood.badge}</span><img src={mood.image} alt="" className="mood-emoji" />
                      <span>{lang === 'es' ? mood.es : mood.en}</span>
                      {selected && <span className="mood-check">✓</span>}
                    </button>
                  );
                })}
              </div>
              {(() => {
                const current = MOODS.find((m) => m.id === moodOf(data, selectedDate).id);
                return current ? <p className="mood-message">{lang === 'es' ? current.msgEs : current.msgEn}</p> : null;
              })()}
              <label className="mood-comment-label">
                {t.moodComment}
                <input
                  type="text" maxLength={140} value={moodOf(data, selectedDate).comment || ''}
                  placeholder={t.moodCommentPlaceholder}
                  onChange={(e) => update({ moods: { ...(data.moods || {}), [selectedDate]: { ...moodOf(data, selectedDate), comment: e.target.value } } })}
                />
              </label>
                  <button type="button" className="btn gold big mood-done-btn" onClick={() => setMoodOpen(false)}>{t.moodDone}</button>
                </section>
              </div>
            )}
          </>
        )}

        {tab === 'week' && (
          <>
            <div className="row between week-head">
              <button type="button" className="icon-btn" onClick={() => setSelectedDate(addDaysKey(selectedDate, -7))}>‹</button>
              <h1 className="section-title">
                {t.weekOf} {fromKey(mondayKey).toLocaleDateString(locale, { day: 'numeric', month: 'long' })}
              </h1>
              <button type="button" className="icon-btn" onClick={() => setSelectedDate(addDaysKey(selectedDate, 7))}>›</button>
            </div>
            <section className="card week-summary">
              <div className="row between">
                <h2 className="section-h"><span className="h-icon"><Icon name="calendar" size={18} /></span>{t.week}</h2>
                <span className="streak-pill"><Icon name="flame" size={16} /> {t.streak}: {streak} {streak === 1 ? t.day : t.days}</span>
              </div>
              <div className="week-circles">
                {weekStats.map((d, index) => (
                  <button key={d.key} type="button" className={`week-circle-btn${d.key === selectedDate ? ' selected' : ''}`}
                    onClick={() => setSelectedDate(d.key)}>
                    <span className="week-circle-day">{t.dayNames[index]}</span>
                    <span className={`week-circle${d.pct === 100 ? ' full' : ''}${d.key === todayKey ? ' today' : ''}`}
                      style={d.pct !== null && d.pct < 100 ? { background: `conic-gradient(var(--accent) ${d.pct * 3.6}deg, var(--chip-bg) 0deg)` } : undefined}>
                      <span className="week-circle-inner">{d.pct === 100 ? '✓' : d.pct === null ? '✦' : `${d.pct}%`}</span>
                    </span>
                    <span className="week-circle-num">{fromKey(d.key).getDate()}</span>
                    <span className="week-circle-sub">{d.pct === null ? t.freeDay : `${d.done}/${d.total}`}</span>
                    {(() => { const m = MOODS.find((x) => x.id === moodOf(data, d.key).id); return m ? <span className="week-mood-wrap" style={{ '--mood-color': m.color }}><img src={m.image} alt={lang === 'es' ? m.es : m.en} className="week-mood-emoji" /><span className="week-mood-badge">{m.badge}</span></span> : null; })()}
                  </button>
                ))}
              </div>
              <div className="progress-bar"><div style={{ width: `${weekPct}%` }} /></div>
              <div className="row between">
                <span className="hint">{t.weekProgress}</span>
                <strong>{weekDone}/{weekTotal} {t.completed} · {weekPct}%</strong>
              </div>
            </section>
            {petEnabled && (
              <section className="card mood-card">
                <div>
                  <h2 className="mood-title"><Icon name="flame" size={22} /> {t.doingGreat}</h2>
                  <p className="hint">{t.gentleStreak}</p>
                </div>
                <button type="button" className="sky-hero" onClick={() => setTab('pet')} aria-label={petName}>
                  <span className="pet-thumb-wrap">
                    {alivePet(<img src={currentPetImage} alt={petName} className={`sky-thumb mood-thumb ${isSkyCharacter ? 'is-character' : ''} ${petAnimClass}`} />, 'pet-alive-thumb')}
                    {renderPetHearts('week')}
                  </span>
                </button>
              </section>
            )}
            <section className="card week-selected-card">
              <h2 className="section-h"><span className="h-icon"><Icon name="sparkle" size={18} /></span>{fromKey(selectedDate).toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
              {(() => { const habits = data.habits.filter((h) => habitOnDate(h, selectedDate)).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
                const classes = (studentEnabled ? data.classes || [] : []).filter((c)=>c.day===fromKey(selectedDate).getDay()).sort((a,b)=>(a.startTime||'').localeCompare(b.startTime||''));
                const tasks = (studentEnabled ? data.tasks || [] : []).filter((task)=>task.date===selectedDate);
                if (!habits.length && !classes.length && !tasks.length) return <p className="empty">{t.emptyDay}</p>;
                return <ol className="timeline simple-day-list">
                  {classes.map((item)=>{const subject=data.subjects.find((sub)=>sub.id===item.subjectId);return <li key={`wc-${item.id}`} className="timeline-item simple-day-item"><button type="button" className="habit class-row grow" onClick={()=>setClassForm({...item})}><span className="habit-icon"><Icon name="grad" size={24}/></span><span className="habit-text"><span className="habit-title">{subject?subject.name:t.classes}</span><span className="habit-time">🕐 {timeRange(item.startTime,item.endTime)}</span></span></button></li>;})}
                  {tasks.map((task)=><li key={`wt-${task.id}`} className="timeline-item simple-day-item"><div className={task.done?'habit done grow':'habit grow'}><button type="button" className="habit-main" onClick={()=>setTaskForm({...task})}><span className="habit-icon">{task.type==='exam'?'🎓':'📝'}</span><span className="habit-text"><span className="habit-title">{task.title}</span><span className="habit-time">🕐 {task.time||t.noTime} · {t[task.type]}</span></span></button><button type="button" className="check big-check" aria-label={task.title} onClick={()=>update({tasks:data.tasks.map((item)=>(item.id===task.id?{...item,done:!item.done}:item))})}>{task.done?'✓':''}</button></div></li>)}
                  {habits.map((habit)=>{const done=Boolean(data.completions[selectedDate]?.[habit.id]);return <li key={habit.id} className="timeline-item simple-day-item"><div className={done?'habit done grow':'habit grow'}><button type="button" className="habit-main" onClick={()=>openHabitForm({reminderTime:'',endTime:'',...habit})}><span className="habit-icon">{habit.icon||'✨'}</span><span className="habit-text"><span className="habit-title">{habit.title}</span><span className="habit-time">🕐 {timeRange(habit.time,habit.endTime)||t.noTime}</span>{petEnabled&&<span className="coin-tag"><Icon name="coin" size={14}/> +{habitCoins(habit)} {t.coins}</span>}</span></button><button type="button" className="check big-check" aria-label={habit.title} onClick={()=>toggleHabit(habit.id)}>{done?'✓':''}</button></div></li>;})}
                </ol>; })()}
            </section>
            <section className="card free-day-card">
              <span className="h-icon big"><Icon name="moon" size={26} /></span>
              <div>
                <strong>{t.freeDay}</strong>
                <p className="hint">{t.freeDayNote}</p>
              </div>
            </section>
          </>
        )}

        {tab === 'notebook' && notebookEnabled && (
          <>
            <div className="notebook-head">
              <h1 className="notebook-title">{t.notebook} <span className="brand-spark">✦</span></h1>
              <p className="hint">· {t.notebookTagline} ·</p>
            </div>
            <section className="card notebook-card">
              {petEnabled && (
                <div className="notebook-sky">
                  <span className="pet-thumb-wrap">
                    {alivePet(<img src={currentPetImage} alt={petName} className={`sky-thumb notebook-thumb ${isSkyCharacter ? 'is-character' : ''} ${petAnimClass}`} />, 'pet-alive-thumb')}
                    {renderPetHearts('notebook')}
                  </span>
                  <p className="notebook-phrase">{phrase}</p>
                </div>
              )}
              <p className="hint">{t.notebookHint2}</p>
              {(() => {
                const notebooks = data.notebooks || [];
                const groups = [
                  { key: 'personal', title: t.personal, items: notebooks.filter((n) => !n.subjectId || !data.subjects.some((sub) => sub.id === n.subjectId)) },
                  ...data.subjects.map((subject) => ({
                    key: subject.id, title: subject.name,
                    items: notebooks.filter((n) => n.subjectId === subject.id),
                  })).filter((group) => group.items.length > 0 || studentEnabled),
                ];
                return groups.map((group) => (
                  <div key={group.key} className="notebook-group">
                    <h3 className="notebook-group-title">{group.key === 'personal' ? '💛' : '🎓'} {group.title}</h3>
                    {group.items.length === 0 && <p className="hint">{t.noNotebookForSubject}</p>}
                    <div className="notebook-grid">
                      {group.items.map((notebook) => {
                        const count = (data.notebook || []).filter((page) => page.notebookId === notebook.id).length;
                        const active = notebook.id === selectedNotebookId;
                        return (
                          <div key={notebook.id} className={active ? 'notebook-cover active' : 'notebook-cover'}
                            style={{ '--cover': notebookColorValue(notebook.color) }}>
                            <button type="button" className="notebook-cover-main" onClick={() => { setSelectedNotebookId(notebook.id); setSelectedPageId(null); }}>
                              <span className="notebook-cover-icon">📓</span>
                              <strong>{notebook.title}</strong>
                              <small>{count} {count === 1 ? t.page : t.pages}{active ? ' ✓' : ''}</small>
                            </button>
                            <button type="button" className="btn small ghost" aria-label={`${t.editNotebook}: ${notebook.title}`}
                              onClick={() => setNotebookForm({ ...notebook })}>✏️ {t.edit}</button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ));
              })()}
              <button type="button" className="btn ghost big" onClick={() => openNewNotebook('')}>
                ＋ {t.newNotebook}
              </button>
              {(() => {
                const current = (data.notebooks || []).find((n) => n.id === selectedNotebookId)
                  || (data.notebooks || [])[0];
                if (!current) return null;
                const pages = (data.notebook || []).filter((page) => page.notebookId === current.id);
                return (
                  <>
                    <h3 className="notebook-current-title">
                      <span className="notebook-dot" style={{ background: notebookColorValue(current.color) }} />
                      {current.title}
                    </h3>
                    {pages.length === 0 && <p className="empty">{t.noPagesInNotebook}</p>}
                    <div className="chips">
                      {pages.map((page) => (
                        <span key={page.id} className="chip subject-chip">
                          <button type="button" className="chip-name"
                            onClick={() => setSelectedPageId(page.id === selectedPageId ? null : page.id)}>
                            {page.title}{page.id === selectedPageId ? ' ✓' : ''}
                          </button>
                          <button type="button" aria-label={t.delete} onClick={() => deletePage(page.id)}>×</button>
                        </span>
                      ))}
                    </div>
                    <button type="button" className="btn gold big" onClick={() => addNotebookPage(current.id)}>
                      ＋ {t.addPage}
                    </button>
                  </>
                );
              })()}
            </section>

            {selectedPage && (
              <section className="card notebook-page-card">
                <label>
                  {t.pageTitle}
                  <input
                    value={selectedPage.title}
                    onChange={(e) => updatePage(selectedPage.id, { title: e.target.value })}
                  />
                </label>
                <label>
                  {t.pageText}
                  <textarea
                    rows={5} value={selectedPage.text || ''} placeholder={t.pageTextPlaceholder}
                    onChange={(e) => updatePage(selectedPage.id, { text: e.target.value })}
                  />
                </label>
                <p className="hint">{t.handHint}</p>
                <HandNote
                  dateKey={selectedPage.id}
                  savedDrawing={selectedPage.drawing}
                  t={t}
                  tall
                  canvasBg={theme.vars['--canvas-bg']}
                  stroke={theme.id === 'paper' ? '#5b4326' : theme.vars['--accent-light']} lineColor={theme.vars['--accent']}
                  onSave={(drawing) => updatePage(selectedPage.id, { drawing })}
                  onClear={() => updatePage(selectedPage.id, { drawing: '' })}
                />
              </section>
            )}
          </>
        )}

        {tab === 'student' && studentEnabled && (
          <>
            <section className="card student-hero">
              {petEnabled && (
                <span className="pet-thumb-wrap">
                  {alivePet(<img src={currentPetImage} alt={petName} className={`sky-thumb student-thumb ${isSkyCharacter ? 'is-character' : ''} ${petAnimClass}`} />, 'pet-alive-thumb')}
                  {renderPetHearts('student')}
                </span>
              )}
              <div className="hero-main">
                <strong className="hero-title">{t.helloStudent}</strong>
                <p className="hint">{t.nextClass}: {nextClass ? `${data.subjects.find((sub)=>sub.id===nextClass.subjectId)?.name || t.classes} · ${nextClass.at.toLocaleDateString(locale,{weekday:'short',day:'numeric',month:'short'})} ${timeRange(nextClass.startTime,nextClass.endTime)}` : t.noNextClass}</p>
              </div>
              <label className="switch-row student-switch">
                <span>{t.studentSection}<small>{studentEnabled ? t.studentSectionOn : t.studentSectionOff}</small></span>
                <input type="checkbox" className="switch-input" checked={studentEnabled}
                  aria-label={t.studentSection}
                  onChange={(e) => changeStudentSection(e.target.checked)} />
              </label>
            </section>
            <div className="student-tiles" role="tablist" aria-label={t.student}>
              {[['subjects','📚',t.subjects],['schedule','🗓️',t.scheduleTile],['tasks','📝',t.tasks.split(' y ')[0].split(' and ')[0]],['exams','🎓',t.exams]].map(([key,icon,label]) => (
                <button key={key} type="button" role="tab" aria-selected={studentPanel===key} className={studentPanel===key?'student-tile selected':'student-tile'} onClick={()=>setStudentPanel(key)}>
                  <span className="student-tile-icon">{icon}</span><strong>{label}</strong>
                </button>))}
            </div>
            {studentPanel === 'subjects' && (<section className="card subjects-card student-panel">
              <div className="row between">
                <h2 className="section-h"><span className="h-icon"><Icon name="grad" size={18} /></span>{t.mySubjects}</h2>
                <span className="hint">{data.subjects.length} {t.inCourse}</span>
              </div>
              {data.subjects.length === 0 && <p className="empty">{t.emptySubjects}</p>}
              <div className="subject-grid">
                {data.subjects.map((subject) => (
                  <div key={subject.id} className="subject-card">
                    <span className="subject-icon"><Icon name="book" size={26} /></span>
                    <button type="button" className="chip-name subject-name" aria-label={t.editSubject} onClick={() => setEditingSubject({ ...subject })}>
                      {subject.name}
                    </button>
                    <span className="hint">{(data.classes || []).filter((c) => c.subjectId === subject.id).length} {t.classes}</span>
                    <button type="button" className="subject-delete" aria-label={t.delete} onClick={() => deleteSubject(subject.id)}>×</button>
                  </div>
                ))}
              </div>
              {editingSubject && (
                <form className="row gap subject-edit" onSubmit={saveSubjectEdit}>
                  <input
                    value={editingSubject.name} aria-label={t.editSubject}
                    onChange={(e) => setEditingSubject({ ...editingSubject, name: e.target.value })}
                  />
                  <button type="submit" className="btn gold">{t.save}</button>
                  <button type="button" className="btn ghost" onClick={() => setEditingSubject(null)}>{t.cancel}</button>
                </form>
              )}
              <form className="row gap" onSubmit={addSubject}>
                <input
                  value={subjectName} placeholder={t.subjectPlaceholder}
                  onChange={(e) => setSubjectName(e.target.value)}
                />
                <button type="submit" className="btn gold">{t.addSubject}</button>
              </form>
            </section>


                        )}
            {studentPanel === 'schedule' && (<section className="card classes-card student-panel">
              <h2 className="section-h"><span className="h-icon"><Icon name="calendar" size={18} /></span>{t.classes}</h2>
              {(data.classes || []).length === 0 && <p className="empty">{t.emptyClasses}</p>}
              {[1, 2, 3, 4, 5, 6, 0].map((day, index) => {
                const dayItems = (data.classes || [])
                  .filter((c) => c.day === day)
                  .sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));
                if (dayItems.length === 0) return null;
                return (
                  <div key={day} className="class-day">
                    <h3>{t.dayNames[index]}</h3>
                    <ul className="habit-list">
                      {dayItems.map((item) => {
                        const subject = data.subjects.find((sub) => sub.id === item.subjectId);
                        return (
                          <li key={item.id}>
                            <button type="button" className="habit class-row full" onClick={() => setClassForm({ ...item })}>
                              <span className="habit-icon"><Icon name="grad" size={24} /></span>
                              <span className="habit-text">
                                <span className="habit-title">{subject ? subject.name : t.classes}</span>
                                <span className="habit-time">
                                  {timeRange(item.startTime, item.endTime)}
                                  {item.place ? ` · ${item.place}` : ''}
                                </span>
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
              <button type="button" className="btn gold big" onClick={openNewClass} disabled={data.subjects.length === 0}>
                ＋ {t.addClass}
              </button>
            </section>

                        )}
            {studentPanel === 'tasks' && (<section className="card tasks-card student-panel">
              <div className="row between">
                <h2 className="section-h"><span className="h-icon"><Icon name="book" size={18} /></span>{t.tasks}</h2>
                <div className="row gap">
                  <button type="button" className={taskFilter === 'pending' ? 'btn small gold' : 'btn small ghost'} onClick={() => setTaskFilter('pending')}>{t.pending}</button>
                  <button type="button" className={taskFilter === 'all' ? 'btn small gold' : 'btn small ghost'} onClick={() => setTaskFilter('all')}>{t.all}</button>
                </div>
              </div>
              {visibleTasks.length === 0 && <p className="empty">{t.emptyTasks}</p>}
              <ul className="habit-list">
                {visibleTasks.filter((task)=>task.type!=='exam').map((task) => {
                  const subject = data.subjects.find((s) => s.id === task.subjectId);
                  const overdue = !task.done && task.date < todayKey;
                  return (
                    <li key={task.id} className={task.done ? 'habit done' : 'habit'}>
                      <button
                        type="button" className="check" aria-label={task.title}
                        onClick={() => update({ tasks: data.tasks.map((item) => (item.id === task.id ? { ...item, done: !item.done } : item)) })}
                      >
                        {task.done ? '✓' : ''}
                      </button>
                      <button type="button" className="habit-main" onClick={() => setTaskForm({ ...task })}>
                        <span className="habit-icon">{task.type === 'exam' ? '🧪' : task.type === 'delivery' ? '📦' : '📖'}</span>
                        <span className="habit-text">
                          <span className="habit-title">{task.title}</span>
                          <span className="habit-time">
                            {t[task.type]} · {fromKey(task.date).toLocaleDateString(locale, { day: 'numeric', month: 'short' })}
                            {task.time ? ` · ${task.time}` : ''}
                            {subject ? ` · ${subject.name}` : ''}
                            {overdue ? ` · ⚠️ ${t.overdue}` : ''}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <button type="button" className="btn gold big" onClick={openNewTask}>
                ＋ {t.addTask}
              </button>
            </section>

                        )}
            {studentPanel === 'exams' && (<section className="card next-exam-card student-panel">
              <span className="exam-tag">📌 {t.nextExam}</span>
              {nextExam ? (
                <>
                  <strong className="exam-title">{nextExam.title}</strong>
                  <p className="hint">
                    {fromKey(nextExam.date).toLocaleDateString(locale, { weekday: 'short', day: 'numeric', month: 'short' })}
                    {nextExam.time ? ` · ${nextExam.time}` : ''}
                    {data.subjects.find((sub) => sub.id === nextExam.subjectId)
                      ? ` · ${data.subjects.find((sub) => sub.id === nextExam.subjectId).name}` : ''}
                  </p>
                </>
              ) : <p className="hint">{t.noExam}</p>}
              <ul className="habit-list">{data.tasks.filter((task)=>task.type==='exam').sort((a,b)=>`${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)).map((task)=>(<li key={task.id} className={task.done?'habit done':'habit'}><button type="button" className="check" aria-label={task.title} onClick={()=>update({tasks:data.tasks.map((item)=>(item.id===task.id?{...item,done:!item.done}:item))})}>{task.done?'✓':''}</button><button type="button" className="habit-main" onClick={()=>setTaskForm({...task})}><span className="habit-icon">🎓</span><span className="habit-text"><span className="habit-title">{task.title}</span><span className="habit-time">{fromKey(task.date).toLocaleDateString(locale,{day:'numeric',month:'short'})}{task.time?` · ${task.time}`:''}</span></span></button></li>))}</ul>
              <button type="button" className="btn gold big" onClick={openNewTask}>＋ {t.addTask}</button>
            </section>)}
          </>
        )}

        {tab === 'pet' && petEnabled && petShopView && petShopView !== 'menu' && renderPetShop()}
        {tab === 'pet' && petEnabled && (!petShopView || petShopView === 'menu') && (
          <>
            <section className="sky-card pet-stage-card character-stage">
              <div className={`sky-photo-wrap character-scene pet-character-scene has-luna-moon day-phase-${skyPhase} ${petSpace === 'happy' ? 'is-happy-scene' : ''} ${petSpace === 'food' ? 'is-food-scene' : ''} ${petSpace === 'bath' ? `is-bath-scene bath-state-${bathPhase}` : ''} ${petSpace === 'sleep' ? 'is-sleep-scene' : ''} ${care.sleeping ? 'sky-sleeping' : ''} ${showering ? 'sky-showering' : ''} ${customShowerFrame ? 'custom-shower-frame' : ''}`}>
                <SkyTimeBackdrop />
                <button type="button" className="sky-photo-btn" onClick={petSky} aria-label={withPetName(t.spaceHappy)}>
                  {alivePet(
                    petSpace === 'bath' && bathPhase === 'teeth' && !petProfile.useCustom ? (
                      <img src={skyBabyToothbrushImage} alt={petName}
                        className={`sky-photo character-img is-character is-baby toothbrush-pose ${petAnimClass}`} />
                    ) : eatingFood && !petProfile.useCustom ? (
                      <span key={`eating-${eatingFood.id}`} className={`eating-stack eating-outfit-${equippedClothing || (rewards.equipped.includes('bandana') ? 'bandana' : 'none')}`}>
                        {/* Solo la animación completa: sin imagen base debajo,
                            para que no asomen los ojos ni la lengua de la
                            pose normal sobre la masticada (Marian, 2027-01-01).
                            La animación se precarga al entrar a la cocina y
                            su primer fotograma es Sky normal, así no desaparece. */}
                        <img src={SKY_EATING_ANIM[equippedClothing || (rewards.equipped.includes('bandana') ? 'bandana' : 'none')]} alt={petName} fetchPriority="high" className="sky-photo character-img is-character is-baby eating-anim" />
                      </span>
                    ) : (
                      <img
                        src={(!petProfile.useCustom && !showering && !care.sleeping && (!petPose || petPose === 'eating') && !equippedClothing && !rewards.equipped.includes('bandana')) ? skyBabyImage : currentPetImage} alt={petName}
                        className={`sky-photo character-img ${isSkyCharacter ? 'is-character is-baby' : ''} ${petProfile.useCustom ? 'pet-custom-photo' : ''} ${petSpace === 'sleep' && care.sleeping && !petProfile.useCustom ? 'is-lying-hidden' : ''} ${petAnimClass}`}
                      />
                    ),
                    'pet-alive-stage',
                  )}
                </button>
                {petSpace === 'happy' && <img className={`scene-bg scene-bg-happy season-${currentSeason}`} src={HAPPY_SEASON_IMAGES[currentSeason]} alt="" aria-hidden="true" />}
                <span className="pet-scene-decor" aria-hidden="true"><i className="pet-arch" /><i className="pet-hills" /><i className="pet-railing" /><i className="pet-floor" /><i className="pet-rug" /><i className="pet-tree pet-tree-left">🌲</i><i className="pet-tree pet-tree-right">🌲</i></span>
                {petSpace === 'bath' && (
                  <div className={`bath-room bath-phase-${bathPhase}`}>
                    <img className="scene-bg" src={sceneBathroomImage} alt="" aria-hidden="true" />
                    <button type="button" className={`bath-shower${showering ? ' is-on' : ''}${bathPhase === 'rinse' ? ' is-ready' : ''}`} onClick={rinseBath} disabled={care.sleeping} aria-label={t.rinseHint}>
                      {showering && <span className="bath-water" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></span>}
                      {bathPhase === 'rinse' && <span className="bath-shower-drop" aria-hidden="true">💧</span>}
                    </button>
                    <img className="scene-fg scene-fg-bath" src={sceneBathroomImage} alt="" aria-hidden="true" />
                    <button type="button" className="bath-tub-hit" onClick={startBath} disabled={care.sleeping} aria-label={t.tubHint} />
                    {bathPhase !== 'idle' && (
                      <span className={`bath-foam-layer${bathPhase === 'rinsing' ? ' is-rinsing' : ''}`} aria-hidden="true">
                        {bathFoam.map((bubble) => (
                          <i key={bubble.id} style={{ left: `${bubble.x}%`, top: `${bubble.y}%`, width: bubble.size, height: bubble.size }} />
                        ))}
                        <b className="bath-foam-cap" style={{ opacity: Math.min(1, soapProgress / 70), transform: `translateX(-50%) scale(${0.55 + soapProgress / 160})` }}>🫧🫧🫧</b>
                      </span>
                    )}
                    {(bathPhase === 'soap' || bathPhase === 'teeth') && (
                      <button type="button" className={`bath-rub-layer${bathPhase === 'teeth' ? ' teeth-rub-layer' : ''}`} aria-label={bathPhase === 'teeth' ? t.teethHint : t.soapHint}
                        onPointerDown={rubBath} onPointerMove={(event) => { if (event.buttons > 0 || event.pointerType === 'touch') rubBath(event); }} />
                    )}
                    <span className="bath-hint" role="status">
                      {bathPhase === 'idle' ? t.tubHint : bathPhase === 'soap' ? t.soapHint : bathPhase === 'rinse' ? t.rinseHint : bathPhase === 'teeth' ? `${t.teethHint} ${teethProgress}%` : t.rinsingHint}
                    </span>
                  </div>
                )}
                {petSpace === 'sleep' && (
                  <div className="sleep-room">
                    <img className="scene-bg" src={sceneBedroomImage} alt="" aria-hidden="true" />
                    <button type="button" className={`sleep-bed${equippedBed ? ` sleep-bed-${equippedBed.id}` : ' sleep-bed-default'}`} onClick={toggleSleepSky}
                      aria-label={care.sleeping ? withPetName(t.wakeUp) : withPetName(t.sleep)}>
                      <img className="sleep-bed-img" src={equippedBed ? BED_IMAGES[equippedBed.id] : bedHouseImage} alt={equippedBed ? equippedBed.name[lang] : ''} />
                      {care.sleeping && !petProfile.useCustom && (
                        <img src={skyBabySleepingImage} alt="" aria-hidden="true"
                          className={`sleep-lying sleep-lying-${equippedBed ? equippedBed.id : 'bedHouse'}`} />
                      )}
                    </button>
                  </div>
                )}
                {petSpace === 'food' && (
                  <>
                    <img className={`scene-bg scene-bg-kitchen season-${currentSeason}`} src={KITCHEN_SEASON_IMAGES[currentSeason]} alt="" aria-hidden="true" />
                    <div className="ks-table">
                      <img className="ks-table-img" src={kitchenTableImage} alt="" aria-hidden="true" />
                      <div className="ks-plates" ref={foodPlatesRef}>
                        {(() => {
                          const foods = FOOD_ITEMS.filter((food) => rewards.pantry[food.id] > 0 || (eatingFood && eatingFood.foodId === food.id));
                          if (foods.length === 0) return (
                            <button type="button" className="ks-empty" onClick={() => setPetShopView('foodMarket')} aria-label={t.emptyPantry}>
                              <span className="ks-plate-dish ks-empty-dish"><span className="ks-plate-food">🍽️</span></span>
                              <small>{t.emptyPantryShort} · 🛒 {t.goMarket}</small>
                            </button>
                          );
                          return foods.map((food) => {
                            const qty = rewards.pantry[food.id] || 0;
                            const eatingThis = eatingFood && eatingFood.foodId === food.id;
                            return (
                              <button key={food.id} type="button" disabled={care.sleeping || !!eatingFood || qty === 0}
                                className={`ks-plate${eatingThis ? ' plate-eating' : ''}`}
                                aria-label={`${food.name[lang]} · ${t.plateQty}: ${qty}`}
                                onClick={(event) => feedSky(food, event)}>
                                <span className="ks-plate-dish"><span className="ks-plate-food">{food.icon}</span></span>
                                {qty > 0 && <span className="ks-plate-qty">{qty}</span>}
                                <small>{food.name[lang]}</small>
                              </button>
                            );
                          });
                        })()}
                      </div>
                    </div>
                    {eatingFood && (
                      <span key={`bites-${eatingFood.id}`} className="flying-bites" aria-hidden="true"
                        style={eatingFood.flight ? {
                          left: eatingFood.flight.fromX, top: eatingFood.flight.fromY,
                          '--eat-dx': `${eatingFood.flight.dx}px`, '--eat-dy': `${eatingFood.flight.dy}px`,
                        } : undefined}>
                        <i className="flying-food">{eatingFood.icon}</i>
                        <i className="eat-crumb crumb-1">✨</i>
                        <i className="eat-crumb crumb-2">💛</i>
                        <b className="bite-hearts">💛 ✨ 💛</b>
                        <b className="bite-plus">+{eatingFood.hunger}% 🍽️</b>
                      </span>
                    )}
                  </>
                )}
                <div className="pet-hud">
                  <span className="pet-hud-coins">{rewards.balance} <i aria-hidden="true">🪙</i></span>
                  <span className="pet-hud-level" aria-label={`${t.streak}: ${streak}`}>{streak + 1}</span>
                  <button type="button" className="pet-hud-chat" aria-label={petName} onClick={() => { const phrases = t.petPhrases || []; const text = phrases[Math.floor(Math.random() * phrases.length)] || ''; if (text) setPetBubble({ id: Date.now(), text }); }}>💬</button>
                </div>
                {petSparkles}<button type="button" className={`pet-cart-fab${petShopView === 'menu' ? ' menu-open' : ''}`} aria-label={t.shopMenu} aria-expanded={petShopView === 'menu'} onClick={() => setPetShopView(petSpace === 'food' ? 'foodMarket' : petShopView === 'menu' ? null : 'menu')}>🛒{cart.length > 0 && <span className="pet-cart-badge">{cart.reduce((n, e) => n + e.qty, 0)}</span>}</button>
                {petShopView === 'menu' && (
                  <div className="pet-cart-menu" role="menu" aria-label={t.shopMenu}>
                    <button type="button" className="pet-cart-menu-backdrop" aria-label={t.back} onClick={() => setPetShopView(null)} />
                    <span className="pet-cart-menu-line" aria-hidden="true" />
                    {[
                      ['wardrobe', '👗', t.wardrobe, () => setPetShopView('wardrobe'), 0],
                      ['food', '🍰', t.food, () => setPetShopView('foodMarket'), cart.filter((e) => e.kind === 'food').reduce((n, e) => n + e.qty, 0)],
                    ].map(([id, icon, label, go, badge]) => (
                      <button key={id} type="button" role="menuitem" className={`pet-cart-pill pill-${id}`} onClick={go}>
                        <span className="pet-cart-pill-icon" aria-hidden="true">{icon}</span>
                        <span className="pet-cart-pill-label">{label}</span>
                        {badge > 0 && <span className="pet-cart-pill-badge">{badge}</span>}
                      </button>
                    ))}
                  </div>
                )}{<span className="luna-moon character-moon" role="img" aria-label={t.lunaMoon} title={t.lunaMoon}>🌙</span>}
                {renderPetBubble()}
                {showerBubbles}
                {renderPetHearts('stage')}
                {care.sleeping && <span className="sky-zzz" aria-hidden="true">Z z z</span>}
                {rewards.equipped.some((id) => badgeVisible(id)) && (
                  <div className="sky-badges">
                    {SHOP_ITEMS.filter((item) => badgeVisible(item.id) && rewards.equipped.includes(item.id)).map((item) => (
                      <span key={item.id} className="sky-badge" title={item.name[lang]}>{item.icon}</span>
                    ))}
                  </div>
                )}
              </div>
              <nav className="pet-needs-bar pet-needs-side" aria-label={withPetName(t.careActions)}>
                {[
                  ['happy', '😊', t.needHappy, care.happiness],
                  ['food', '🍽️', t.needFood, displayHunger ?? care.hunger],
                  ['bath', '🚿', t.needBath, care.cleanliness],
                  ['sleep', '🌙', t.needSleep, care.energy],
                ].map(([id, icon, label, value]) => (
                  <button key={id} type="button" aria-pressed={petSpace === id}
                    aria-expanded={petNeedOpen && petSpace === id}
                    aria-label={`${label} ${Math.round(value)}%`}
                    className={`${petSpace === id ? 'pet-need-tile active' : 'pet-need-tile'}${petNeedOpen && petSpace === id ? ' open' : ''}${id === 'food' && eatingFood ? ' need-rising' : ''}`}
                    onClick={() => { if (petSpace === id) setPetNeedOpen((open) => !open); else { setPetSpace(id); setPetNeedOpen(true); } }}>
                    <span className="pet-need-fill" aria-hidden="true" style={{ height: `${Math.max(0, Math.min(100, value))}%` }} />
                    <span className="pet-need-icon" aria-hidden="true">{icon}</span>
                    <span className="pet-need-details" aria-hidden={!(petNeedOpen && petSpace === id)}>
                      <strong>{Math.round(value)}%</strong>
                      <small>{label}</small>
                    </span>
                  </button>
                ))}
              </nav>
            </section>

          </>
        )}

        {tab === 'settings' && (
          <section className="card settings-card settings-simple">
            <h2>⚙️ {t.settings}</h2>
            <div className="settings-group">
              <h3>🎨 {t.appearance}</h3>
              <label className="settings-row">
                <span>🌐 {t.language}</span>
                <select value={lang} onChange={(e) => changeLang(e.target.value)} aria-label={t.language}>
                  <option value="es">Español</option>
                  <option value="en">English</option>
                </select>
              </label>
              <div className="theme-swatches">
                {THEMES.map((item) => (
                  <button key={item.id} type="button"
                    className={item.id === theme.id ? 'theme-swatch active' : 'theme-swatch'}
                    onClick={() => changeTheme(item.id)}>
                    <span className="theme-dot big-dot" style={{ background: `linear-gradient(135deg, ${item.vars['--bg']} 50%, ${item.vars['--accent']} 50%)` }} />
                    {item.name[lang]}{item.id === theme.id ? ' ✓' : ''}
                  </button>
                ))}
              </div>
            </div>
            <div className="settings-group">
              <h3>🧩 {t.sections}</h3>
              <label className="switch-row settings-row">
                <span>🎓 {t.studentSection}</span>
                <input type="checkbox" className="switch-input" checked={studentEnabled}
                  aria-label={t.studentSection}
                  onChange={(e) => changeStudentSection(e.target.checked)} />
              </label>
              <label className="switch-row settings-row">
                <span>🐶 {t.petRewards} <small>🪙 {rewards.balance}</small></span>
                <input type="checkbox" className="switch-input" checked={petEnabled}
                  aria-label={t.petRewards}
                  onChange={(e) => changePetRewards(e.target.checked)} />
              </label>
              <label className="switch-row settings-row">
                <span>📓 {t.notebook}</span>
                <input type="checkbox" className="switch-input" checked={notebookEnabled}
                  aria-label={t.notebook}
                  onChange={(e) => changeNotebookSection(e.target.checked)} />
              </label>
            </div>
            <div className="settings-group">
              <h3>✨ {t.connectMuseTitle}</h3>
              {!(cloudMode && user) ? (
                <>
                  <p className="hint" role="status">{t.signInFirst}</p>
                  <button type="button" className="btn gold big" disabled>{t.connectMuse}</button>
                </>
              ) : museConnected ? (
                <>
                  <p className="saved-msg" role="status">✓ {t.connected}</p>
                  <button type="button" className="btn ghost big" disabled={museBusy} onClick={disconnectMuse}>{t.disconnect}</button>
                </>
              ) : (
                <>
                  <label className="switch-row settings-row">
                    <span>🔒 {t.connectMuseTerms}</span>
                    <input type="checkbox" className="switch-input" checked={museTerms} disabled={museBusy}
                      aria-label={t.connectMuseTerms}
                      onChange={(e) => { setMuseTerms(e.target.checked); setMuseConnectMsg(''); setMuseConnectError(false); if (!e.target.checked) forgetMuseTerms(); }} />
                  </label>
                  <button type="button" className="btn gold big" disabled={!museTerms || museBusy} onClick={connectMuse}>
                    {museBusy ? t.connecting : t.connectMuse}
                  </button>
                </>
              )}
              {museConnectError && !museAllowOpen && <p className="error" role="alert">{t.connectError}</p>}
              {museConnectMsg && <p className="hint" role="status">{t[museConnectMsg]}</p>}
            </div>
            <div className="settings-group">
              <h3>👤 {t.account}</h3>
              {cloudMode && user ? (
                <>
                  <p className="settings-account">☁️ {user.email}</p>
                  <button type="button" className="btn ghost big" onClick={() => signOut(auth)}>{t.signOut}</button>
                </>
              ) : (
                <>
                  <p className="settings-account">📱 {t.localMode}</p>
                  {isFirebaseConfigured && (
                    <button type="button" className="btn gold big" onClick={() => { setData(null); setUseLocalMode(false); }}>{t.signIn}</button>
                  )}
                </>
              )}
            </div>
            <details className="settings-advanced">
              <summary>🛠️ {t.advancedSettings}</summary>
              <div className="settings-advanced-body">
                {petPhotoSettings}
                <h3>🔔 {t.notifications}</h3>
                {notifPermission === 'granted' && (
                  <>
                    <p className="saved-msg">✓ {t.notificationsOn}</p>
                    <button type="button" className="btn ghost big" onClick={() => showSkyNotification('Sky 💛', t.testNotificationBody)}>🔔 {t.testNotification}</button>
                  </>
                )}
                {notifPermission === 'denied' && <p className="hint">{t.notificationsBlocked}</p>}
                {notifPermission === 'unsupported' && <p className="hint">{t.notificationsUnsupported}</p>}
                {notifPermission === 'default' && (
                  <button type="button" className="btn ghost big" onClick={enableNotifications}>{t.enableNotifications}</button>
                )}
                <h3>🧪 {t.testCoinsTitle}</h3>
                <button type="button" className="btn gold big" onClick={() => { const r = normalizeRewards(data.rewards); const balance = r.balance + 20000; update({ rewards: { ...r, balance } }); setTestCoinsMsg(`${t.testCoinsDone} 🪙 ${balance}`); }}>
                  {t.testCoinsBtn}
                </button>
                {testCoinsMsg && <p className="saved-msg" role="status">{testCoinsMsg}</p>}
                {!(cloudMode && user) && (
                  <button type="button" className="btn danger big"
                    onClick={() => {
                      if (!window.confirm(t.confirmReset)) return;
                      localStorage.removeItem(LOCAL_KEY);
                      const fresh = emptyData(lang);
                      lastSavedRef.current = JSON.stringify(fresh);
                      localStorage.setItem(LOCAL_KEY, lastSavedRef.current);
                      setData(fresh);
                    }}>
                    {t.resetLocal}
                  </button>
                )}
              </div>
            </details>
          </section>
        )}
      </main>

      {showPetPanel && (
        <aside className="desktop-pet-panel card">
          <div className={`sky-photo-wrap character-scene panel-character-scene ${care.sleeping ? 'sky-sleeping' : ''} ${showering ? 'sky-showering' : ''} ${customShowerFrame ? 'custom-shower-frame' : ''}`}>
            <button type="button" className="sky-photo-btn" onClick={petSky} aria-label={petName}>
              {alivePet(
                <img
                  src={currentPetImage} alt={petName}
                  className={`sky-photo character-img ${isSkyCharacter ? 'is-character' : ''} ${petProfile.useCustom ? 'pet-custom-photo' : ''} ${petAnimClass}`}
                />,
                'pet-alive-stage',
              )}
            </button>
            <span className="luna-moon character-moon" role="img" aria-label={t.lunaMoon} title={t.lunaMoon}>🌙</span>
            {petSparkles}
            {renderPetBubble()}
            {showerBubbles}
            {renderPetHearts('panel')}
            {care.sleeping && <span className="sky-zzz" aria-hidden="true">Z z z</span>}
            {care.sleeping && equippedBed && (
              <span className="sleeping-bed">
                <img className="sleep-bed-img" src={BED_IMAGES[equippedBed.id]} alt={equippedBed.name[lang]} />
                <small>{t.sleepingIn} {equippedBed.name[lang].toLowerCase()}</small>
              </span>
            )}
            {rewards.equipped.some((id) => badgeVisible(id)) && (
              <div className="sky-badges">
                {SHOP_ITEMS.filter((item) => badgeVisible(item.id) && rewards.equipped.includes(item.id)).map((item) => (
                  <span key={item.id} className="sky-badge" title={item.name[lang]}>{item.icon}</span>
                ))}
              </div>
            )}
          </div>
          <h2 className="pet-name-big">{petName} <span className="brand-spark">✦</span></h2>
          <p className="pet-state-pill"><Icon name="heart" size={15} /> {petStateText}</p>
          {skyReaction.message && <p className="sky-reaction">{withPetName(skyReaction.message)}</p>}
          <div className="care-grid panel-care-grid">
            <CareBar label={t.hunger} icon="bowl" value={displayHunger ?? care.hunger} />
            <CareBar label={t.happiness} icon="smile" value={care.happiness} />
            <CareBar label={t.cleanliness} icon="bubbles" value={care.cleanliness} />
            <CareBar label={t.energy} icon="bolt" value={care.energy} />
          </div>
          <div className="care-actions-grid panel-actions">
            <button type="button" className="care-action-btn" onClick={() => setTab('pet')}><span className="care-action-icon"><Icon name="bowl" size={24} /></span>{t.food}</button>
            <button type="button" className="care-action-btn" disabled={care.sleeping} onClick={bathSky}><span className="care-action-icon"><Icon name="shower" size={24} /></span>{t.bath}</button>
            <button type="button" className="care-action-btn" onClick={toggleSleepSky}><span className="care-action-icon"><Icon name="moon" size={24} /></span>{care.sleeping ? t.wakeUp : t.sleep}</button>
          </div>
          <p className="sky-balance">🪙 {rewards.balance} {t.coins}</p>
        </aside>
      )}

      {habitForm && (
        <div className="modal-backdrop habit-modal-backdrop" onClick={() => { setReminderSheet(null); setHabitForm(null); }}>
          <form className="modal schedule-form-modal habit-form-modal" onClick={(e) => e.stopPropagation()} onSubmit={saveHabit}>
            <h2>{habitForm.id ? t.editHabit : t.newHabit}</h2>
            <label>
              {t.habitName}
              <input required value={habitForm.title} onChange={(e) => setHabitForm({ ...habitForm, title: e.target.value, icon: habitIconManual ? habitForm.icon : habitIconForTitle(e.target.value) })} />
            </label>
            <div className="habit-time-grid">
              <div className="icon-field">
                <span className="field-label">{t.icon}</span>
                <button
                  type="button" className="habit-icon-button" aria-label={t.chooseIcon}
                  aria-expanded={habitIconPickerOpen}
                  onClick={() => setHabitIconPickerOpen(!habitIconPickerOpen)}
                >
                  <span aria-hidden="true">{habitForm.icon || '✨'}</span>
                  <span className="habit-icon-chevron" aria-hidden="true">▾</span>
                </button>
              </div>
              <label className="grow">
                {t.startTime}
                <input
                  type="time" value={habitForm.time}
                  onChange={(e) => setHabitForm({ ...habitForm, time: e.target.value })}
                />
              </label>
              <label className="grow">
                {t.endTimeOptional}
                <input
                  type="time" value={habitForm.endTime || ''}
                  onChange={(e) => setHabitForm({ ...habitForm, endTime: e.target.value })}
                />
              </label>
            </div>
            {habitIconPickerOpen && (
              <div className="habit-icon-picker" role="group" aria-label={t.chooseIcon}>
                <button
                  type="button" className={!habitIconManual ? 'habit-icon-auto active' : 'habit-icon-auto'}
                  onClick={() => { setHabitIconManual(false); setHabitForm({ ...habitForm, icon: habitIconForTitle(habitForm.title) }); setHabitIconPickerOpen(false); }}
                >
                  ✨ {t.autoIcon}
                </button>
                <div className="habit-icon-grid">
                  {HABIT_ICON_CHOICES.map((choice) => (
                    <button
                      key={choice} type="button" aria-label={choice} aria-pressed={habitForm.icon === choice}
                      className={habitForm.icon === choice ? 'habit-icon-choice active' : 'habit-icon-choice'}
                      onClick={() => { setHabitIconManual(true); setHabitForm({ ...habitForm, icon: choice }); setHabitIconPickerOpen(false); }}
                    >
                      {choice}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {!validTimeRange(habitForm.time, habitForm.endTime) && (
              <p className="error" role="alert">{t.invalidTimeRange}</p>
            )}
            <button type="button" className="habit-reminder-button" onClick={openReminderSheet}>
              <span>🔔 {t.reminder}</span>
              <span className="habit-reminder-button-value">
                {habitForm.reminderTime
                  ? new Date(`2000-01-01T${habitForm.reminderTime}:00`).toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' })
                  : ''}
                <span aria-hidden="true">›</span>
              </span>
            </button>
            <div className="habit-form-actions">
              <button type="submit" className="btn gold big" disabled={!validTimeRange(habitForm.time, habitForm.endTime)}>{t.save}</button>
              <div className="row gap">
                <button type="button" className="btn ghost grow" onClick={() => { setReminderSheet(null); setHabitForm(null); }}>{t.cancel}</button>
                {habitForm.id && (
                  <button type="button" className="btn danger grow" onClick={() => deleteHabit(habitForm.id)}>{t.delete}</button>
                )}
              </div>
            </div>
          </form>
        </div>
      )}


      {habitForm && reminderSheet && (() => {
        const [cursorYear, cursorMonth] = reminderSheet.monthCursor.split('-').map(Number);
        const firstOfMonth = new Date(cursorYear, cursorMonth - 1, 1);
        const leadingBlanks = (firstOfMonth.getDay() + 6) % 7;
        const daysInMonth = lastDayOfMonth(cursorYear, cursorMonth - 1);
        const calendarCells = [
          ...Array.from({ length: leadingBlanks }, () => null),
          ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
        ];
        const monthTitle = firstOfMonth.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
        const moveMonth = (delta) => {
          const next = new Date(cursorYear, cursorMonth - 1 + delta, 1);
          setReminderSheet({
            ...reminderSheet,
            monthCursor: `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}`,
            repeatMenuOpen: false,
          });
        };
        const timeRow = (label, icon, field) => (
          <div className="reminder-sheet-row">
            <span className="reminder-sheet-row-label"><Icon name={icon} size={22} />{label}</span>
            <span className="reminder-sheet-time-control">
              {!reminderSheet[field] && <span className="reminder-sheet-none">{t.reminderNoneValue}</span>}
              <input
                type="time" aria-label={label} value={reminderSheet[field] || ''}
                className={reminderSheet[field] ? '' : 'is-empty'}
                onChange={(e) => setReminderSheet({ ...reminderSheet, [field]: e.target.value, repeatMenuOpen: false })}
              />
              {reminderSheet[field] && (
                <button
                  type="button" className="reminder-sheet-time-clear" aria-label={`${t.reminderClear} ${label}`}
                  onClick={() => setReminderSheet({ ...reminderSheet, [field]: '', repeatMenuOpen: false })}
                >×</button>
              )}
            </span>
          </div>
        );
        return (
          <div className="reminder-sheet-backdrop" onClick={() => setReminderSheet(null)}>
            <section
              className="reminder-sheet" role="dialog" aria-modal="true" aria-label={t.reminder}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="reminder-sheet-head">
                <button type="button" className="reminder-sheet-circle" aria-label={t.cancel} onClick={() => setReminderSheet(null)}>×</button>
                <strong>{t.reminder}</strong>
                <button
                  type="button" className="reminder-sheet-circle confirm" aria-label={t.save}
                  disabled={reminderSheet.repeatType === 'custom' && reminderSheet.repeatUnit === 'week' && reminderSheet.customDays.length === 0}
                  onClick={applyReminderSheet}
                >✓</button>
              </div>

              <span className="field-label reminder-start-label">{t.startDate}</span>
              <div className="reminder-calendar-head">
                <button type="button" aria-label={t.previousMonth} onClick={() => moveMonth(-1)}>‹</button>
                <strong>{monthTitle}</strong>
                <button type="button" aria-label={t.nextMonth} onClick={() => moveMonth(1)}>›</button>
              </div>
              <div className="reminder-calendar-weekdays" aria-hidden="true">
                {t.dayNames.map((day) => <span key={day}>{day.charAt(0)}</span>)}
              </div>
              <div className="reminder-calendar-grid">
                {calendarCells.map((day, index) => {
                  if (!day) return <span key={`blank-${index}`} aria-hidden="true" />;
                  const key = `${cursorYear}-${String(cursorMonth).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  const selected = key === reminderSheet.date;
                  return (
                    <button
                      key={key} type="button" aria-pressed={selected}
                      aria-label={fromKey(key).toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                      className={`reminder-calendar-day${selected ? ' selected' : ''}${key === todayKey ? ' today' : ''}`}
                      onClick={() => setReminderSheet({ ...reminderSheet, date: key, monthCursor: key.slice(0, 7), repeatMenuOpen: false })}
                    >{day}</button>
                  );
                })}
              </div>

              <div className="reminder-sheet-rows">
                {timeRow(t.reminderAt, 'alarm', 'reminderTime')}
                <div className="reminder-sheet-row">
                  <span className="reminder-sheet-row-label"><Icon name="calendar" size={22} />{t.endDate}</span>
                  <span className="reminder-sheet-time-control reminder-sheet-date-control">
                    {!reminderSheet.endDate && <span className="reminder-sheet-none">{t.reminderNoneValue}</span>}
                    <input
                      type="date" aria-label={t.endDate} value={reminderSheet.endDate || ''} min={reminderSheet.date}
                      className={reminderSheet.endDate ? '' : 'is-empty'}
                      onChange={(e) => setReminderSheet({ ...reminderSheet, endDate: e.target.value, repeatMenuOpen: false })}
                    />
                    {reminderSheet.endDate && (
                      <button
                        type="button" className="reminder-sheet-time-clear" aria-label={`${t.reminderClear} ${t.endDate}`}
                        onClick={() => setReminderSheet({ ...reminderSheet, endDate: '', repeatMenuOpen: false })}
                      >×</button>
                    )}
                  </span>
                </div>
                <div className="reminder-sheet-row reminder-repeat-row">
                  <span className="reminder-sheet-row-label"><Icon name="repeat" size={22} />{t.repeat}</span>
                  <button
                    type="button" className="reminder-repeat-value" aria-haspopup="menu" aria-expanded={reminderSheet.repeatMenuOpen}
                    onClick={() => setReminderSheet({ ...reminderSheet, repeatMenuOpen: !reminderSheet.repeatMenuOpen })}
                  >
                    <span>{repeatOptionLabel(reminderSheet.repeatType, reminderSheet.date)}</span>
                    <span aria-hidden="true">⌄</span>
                  </button>
                  {reminderSheet.repeatMenuOpen && (
                    <div className="reminder-repeat-menu" role="menu" aria-label={t.repeat}>
                      {REPEAT_TYPES.map((repeatType) => (
                        <button
                          key={repeatType} type="button" role="menuitemradio"
                          aria-checked={reminderSheet.repeatType === repeatType}
                          className={reminderSheet.repeatType === repeatType ? 'selected' : ''}
                          onClick={() => chooseReminderRepeat(repeatType)}
                        >
                          <span>{repeatOptionLabel(repeatType, reminderSheet.date)}</span>
                          {reminderSheet.repeatType === repeatType && <span aria-hidden="true">✓</span>}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {reminderSheet.repeatType === 'custom' && (
                <div className="reminder-custom-panel">
                  <label>
                    {t.repeatEvery}
                    <input
                      type="number" min="1" max="99" inputMode="numeric" value={reminderSheet.repeatInterval}
                      onChange={(e) => setReminderSheet({
                        ...reminderSheet,
                        repeatInterval: Math.min(99, Math.max(1, Math.floor(Number(e.target.value) || 1))),
                      })}
                    />
                  </label>
                  <label>
                    {t.repeat}
                    <select
                      value={reminderSheet.repeatUnit}
                      onChange={(e) => setReminderSheet({ ...reminderSheet, repeatUnit: e.target.value })}
                    >
                      <option value="day">{t.repeatUnitDay}</option>
                      <option value="week">{t.repeatUnitWeek}</option>
                      <option value="month">{t.repeatUnitMonth}</option>
                      <option value="year">{t.repeatUnitYear}</option>
                    </select>
                  </label>
                  {reminderSheet.repeatUnit === 'week' && (
                    <div className="day-picker reminder-custom-days">
                      {[1, 2, 3, 4, 5, 6, 0].map((day, index) => (
                        <button
                          key={day} type="button" aria-pressed={reminderSheet.customDays.includes(day)}
                          className={reminderSheet.customDays.includes(day) ? 'day-btn active' : 'day-btn'}
                          onClick={() => setReminderSheet({
                            ...reminderSheet,
                            customDays: reminderSheet.customDays.includes(day)
                              ? reminderSheet.customDays.filter((d) => d !== day)
                              : [...reminderSheet.customDays, day].sort((a, b) => a - b),
                          })}
                        >{t.dayNames[index]}</button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <button
                type="button" className="reminder-sheet-clear"
                onClick={() => setReminderSheet({ ...reminderSheet, reminderTime: '', repeatMenuOpen: false })}
              >{t.reminderClear}</button>
            </section>
          </div>
        );
      })()}

      {classForm && studentEnabled && (
        <div className="modal-backdrop" onClick={() => setClassForm(null)}>
          <form className="modal schedule-form-modal class-form-modal" onClick={(e) => e.stopPropagation()} onSubmit={saveClass}>
            <h2>{classForm.id ? t.editClass : t.newClass}</h2>
            <label>
              {t.subject}
              <select required value={classForm.subjectId} onChange={(e) => setClassForm({ ...classForm, subjectId: e.target.value })}>
                <option value="">{t.noSubject}</option>
                {data.subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>{subject.name}</option>
                ))}
              </select>
            </label>
            <div>
              <span className="field-label">{t.classDay}</span>
              <div className="day-picker">
                {[1, 2, 3, 4, 5, 6, 0].map((day, index) => (
                  <button
                    key={day} type="button"
                    className={classForm.day === day ? 'day-btn active' : 'day-btn'}
                    onClick={() => setClassForm({ ...classForm, day })}
                  >
                    {t.dayNames[index]}
                  </button>
                ))}
              </div>
            </div>
            <div className="class-time-grid">
              <label>
                {t.startTime}
                <input type="time" required value={classForm.startTime} onChange={(e) => setClassForm({ ...classForm, startTime: e.target.value })} />
              </label>
              <label>
                {t.endTimeOptional}
                <input type="time" value={classForm.endTime || ''} onChange={(e) => setClassForm({ ...classForm, endTime: e.target.value })} />
              </label>
            </div>
            {!validTimeRange(classForm.startTime, classForm.endTime) && (
              <p className="error" role="alert">{t.invalidTimeRange}</p>
            )}
            <label>
              {t.place}
              <input value={classForm.place} onChange={(e) => setClassForm({ ...classForm, place: e.target.value })} />
            </label>
            <button type="submit" className="btn gold big" disabled={!validTimeRange(classForm.startTime, classForm.endTime)}>{t.save}</button>
            <div className="row gap">
              <button type="button" className="btn ghost grow" onClick={() => setClassForm(null)}>{t.cancel}</button>
              {classForm.id && (
                <button type="button" className="btn danger grow" onClick={() => deleteClass(classForm.id)}>{t.delete}</button>
              )}
            </div>
          </form>
        </div>
      )}

      {taskForm && studentEnabled && (
        <div className="modal-backdrop" onClick={() => setTaskForm(null)}>
          <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={saveTask}>
            <h2>{taskForm.id ? t.editTask : t.newTask}</h2>
            <label>
              {t.taskTitle}
              <input required value={taskForm.title} onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })} />
            </label>
            <div className="row gap">
              <label className="grow">
                {t.type}
                <select value={taskForm.type} onChange={(e) => setTaskForm({ ...taskForm, type: e.target.value })}>
                  <option value="task">📖 {t.task}</option>
                  <option value="delivery">📦 {t.delivery}</option>
                  <option value="exam">🧪 {t.exam}</option>
                </select>
              </label>
              <label className="grow">
                {t.subject}
                <select value={taskForm.subjectId} onChange={(e) => setTaskForm({ ...taskForm, subjectId: e.target.value })}>
                  <option value="">{t.noSubject}</option>
                  {data.subjects.map((subject) => (
                    <option key={subject.id} value={subject.id}>{subject.name}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="row gap">
              <label className="grow">
                {t.date}
                <input type="date" required value={taskForm.date} onChange={(e) => setTaskForm({ ...taskForm, date: e.target.value })} />
              </label>
              <label className="grow">
                {t.time}
                <input type="time" value={taskForm.time} onChange={(e) => setTaskForm({ ...taskForm, time: e.target.value })} />
              </label>
            </div>
            <button type="submit" className="btn gold big">{t.save}</button>
            <div className="row gap">
              <button type="button" className="btn ghost grow" onClick={() => setTaskForm(null)}>{t.cancel}</button>
              {taskForm.id && (
                <button type="button" className="btn danger grow" onClick={() => deleteTask(taskForm.id)}>{t.delete}</button>
              )}
            </div>
          </form>
        </div>
      )}

      {notebookForm && notebookEnabled && (
        <div className="modal-backdrop" onClick={() => setNotebookForm(null)}>
          <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={saveNotebook}>
            <h2>{notebookForm.id ? t.editNotebook : t.newNotebook}</h2>
            <label>
              {t.notebookTitle}
              <input required value={notebookForm.title} placeholder={t.notebookTitlePlaceholder}
                onChange={(e) => setNotebookForm({ ...notebookForm, title: e.target.value })} />
            </label>
            <label>
              {t.notebookFor}
              <select value={notebookForm.subjectId || ''} disabled={notebookForm.id === PERSONAL_NOTEBOOK_ID}
                onChange={(e) => setNotebookForm({ ...notebookForm, subjectId: e.target.value })}>
                <option value="">💛 {t.personal}</option>
                {data.subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>🎓 {subject.name}</option>
                ))}
              </select>
            </label>
            <div>
              <span className="field-label">{t.notebookColor}</span>
              <div className="row gap wrap">
                {NOTEBOOK_COLORS.map((color) => (
                  <button key={color.id} type="button" aria-label={color.id}
                    className={notebookForm.color === color.id ? 'cover-swatch active' : 'cover-swatch'}
                    style={{ background: color.value }}
                    onClick={() => setNotebookForm({ ...notebookForm, color: color.id })}>
                    {notebookForm.color === color.id ? '✓' : ''}
                  </button>
                ))}
              </div>
            </div>
            <button type="submit" className="btn gold big">{notebookForm.id ? t.save : t.createNotebook}</button>
            <div className="row gap">
              <button type="button" className="btn ghost grow" onClick={() => setNotebookForm(null)}>{t.cancel}</button>
              {notebookForm.id && notebookForm.id !== PERSONAL_NOTEBOOK_ID && (
                <button type="button" className="btn danger grow" onClick={() => deleteNotebook(notebookForm.id)}>{t.delete}</button>
              )}
            </div>
          </form>
        </div>
      )}

      {museAllowModal}

      <nav className="bottom-nav">
        {navItems.map((item) => (
          <button
            key={item.key} type="button"
            className={tab === item.key ? 'nav-btn active' : 'nav-btn'}
            onClick={() => setTab(item.key)}
          >
            <span className="nav-icon"><Icon name={item.icon} size={24} /></span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
