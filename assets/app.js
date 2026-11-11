const TIME_SLOTS = [
  'Ma 09:00–10:30', 'Ma 10:30–12:00', 'Ma 13:30–15:00', 'Ma 15:00–16:30',
  'Di 09:00–10:30', 'Di 10:30–12:00', 'Di 13:30–15:00', 'Di 15:00–16:30',
  'Wo 09:00–10:30', 'Wo 10:30–12:00', 'Wo 13:30–15:00', 'Wo 15:00–16:30',
  'Do 09:00–10:30', 'Do 10:30–12:00', 'Do 13:30–15:00', 'Do 15:00–16:30',
  'Vr 09:00–10:30', 'Vr 10:30–12:00', 'Vr 13:30–15:00', 'Vr 15:00–16:30'
];

const LOCATIONS = ['2e Braamstraat 6, Den Haag', 'Eekhoornrade 215, Den Haag', 'Aart van der Leeuwlaan 4, Delft'];

// Leeg totdat de introvideo is opgenomen — het videoblok op de bedankpagina
// blijft verborgen zolang dit leeg is. Zet hier de directe videobestand-URL
// (bv. via Drive-gedeelde link naar een .mp4) zodra hij er is.
const INTRO_VIDEO_URL = '';

// Vervang na Taak 3 door de echte Web App-URL (eindigt op /exec)
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzrgDyFtc3MUoWcuvii66ZZW9m-k-15n090cyvdTt8ZnIzNfGBASc6r19vBC6fSVWlP/exec';

async function postAction(action, params) {
  const body = new URLSearchParams({ action, ...params });
  const res = await fetch(APPS_SCRIPT_URL, { method: 'POST', body });
  try {
    return await res.json();
  } catch (e) {
    // Apps Script voert de actie uit voordat het antwoord klaarstaat. Bij een trage
    // actie (mail aan veel mensen) verloopt dat antwoord en komt er HTML terug,
    // terwijl de actie meestal wel is uitgevoerd. Dus niet als "mislukt" melden.
    const err = new Error('geen bevestiging van de server ontvangen. Mogelijk is het wel gelukt.');
    err.unconfirmed = true;
    throw err;
  }
}

async function getAdminData(token) {
  const res = await fetch(APPS_SCRIPT_URL + '?token=' + encodeURIComponent(token));
  return res.json();
}
