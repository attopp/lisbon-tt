// Web app URL of the Google Apps Script that e-mails the tickets.
// The script sends only once, so calling it again is harmless.
export const SEND_URL =
  'https://script.google.com/macros/s/AKfycbwO7eZLeiNGPsyB4W2SZHPbUh5BDV7PBgE1la76uXRpXvi54SrQnUOpPs-vskID1WI/exec'

// Opening the page with ?nosend lets you preview it without sending anything.
export const SEND_ENABLED =
  Boolean(SEND_URL) && !new URLSearchParams(window.location.search).has('nosend')
