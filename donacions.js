/* Rellotge de laboratori - configuracion de les donacions
   ------------------------------------------------------------------
   Aquest fitxer diu quines vies de donacio surten a l'aplicacio. Nomes
   es mostren les que tenen una adreca (url) plena: si deixes una url
   buida, aquell metode no apareix enlloc.

   Per activar-ne un, omple la url. Per exemple:
     https://ko-fi.com/EL-TEU-NOM
     https://www.paypal.me/EL-TEU-NOM
     https://www.buymeacoffee.com/EL-TEU-NOM
     https://github.com/sponsors/EL-TEU-COMPTE

   El telefon no es publica mai en text pla, ni aqui ni en cap captura:
   qui vulgui donar escriu des de la pagina de contacte i li expliquem
   com fer-ho (Bizum o transferencia). Per aixo el metode que surt és el
   de contacte.
   ------------------------------------------------------------------ */

var DONACIONS = {
  titol: 'Convida\u2019m a un chupito de Rodinal',
  text: 'El rellotge és lliure i gratuït i es manté amb temps voluntari. ' +
        'Si t\u2019ha estalviat una còpia o una estona a la cambra fosca i vols ' +
        'contribuir a pagar les hores de proves en aparells vells, escriu-nos ' +
        'i t\u2019expliquem com fer-ho: les dades no es publiquen aquí.',
  metode: [
    {
      id: 'contacte',
      nom: 'Escriu-nos',
      url: 'https://linuxbcn.com/ca/contacte/',
      nota: 'et diem com fer-ho'
    },
    {
      id: 'paypal',
      nom: 'PayPal',
      url: '',
      nota: ''
    },
    {
      id: 'kofi',
      nom: 'Ko-fi',
      url: '',
      nota: ''
    }
  ],
  contacte: 'https://linuxbcn.com/ca/contacte/'
};
