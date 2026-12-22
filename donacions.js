/* Rellotge de laboratori - configuracion de les donacions
   ------------------------------------------------------------------
   Aquest fitxer diu quines vies de donacio surten a l'aplicacio. Nomes
   es mostren les que tenen una adreca (url) plena: si deixes una url
   buida, aquell metode no apareix enlloc.

   Per activar-ne un, omple la url. Per exemple:
     https://github.com/sponsors/112books
     https://ko-fi.com/EL-TEU-NOM
     https://www.paypal.me/EL-TEU-NOM
     https://www.buymeacoffee.com/EL-TEU-NOM
   Per a Bizum o transferencia, posa la url buida i omple la nota amb
   les dades que vulguis fer publiques.
   ------------------------------------------------------------------ */

var DONACIONS = {
  titol: 'Convida\u2019m a un chupito de Rodinal',
  text: 'El rellotge és lliure i gratuït i es manté amb temps voluntari. ' +
        'Si t\u2019ha estalviat una còpia o una estona a la cambra fosca, ' +
        'pots convidar-me a un chupito de Rodinal: es fa servir per pagar hores ' +
        'de proves en aparells vells i per mantenir el projecte viu.',
  metode: [
    {
      id: 'github',
      nom: 'GitHub Sponsors',
      url: 'https://github.com/sponsors/112books',
      nota: 'Puntual o mensual, amb targeta'
    },
    {
      id: 'bizum',
      nom: 'Bizum',
      url: '',
      /* Bizum no te enllac: es fa des de l'app del banc amb el numero.
         Els trossos es junten al pintar, perque els cercadors automatics
         de telefons no l'engoleixin dels fitxers publics. */
      dada: ['+34', '687', '836', '757'].join(' '),
      nota: 'des del teu banc'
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
