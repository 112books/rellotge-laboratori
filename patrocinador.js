/* Rellotge de laboratori - patrocinador principal (nivell Gold)
   ------------------------------------------------------------------
   Aquest fitxer diu si hi ha patrocinador principal i que s'ensenya a
   l'aplicacio. Si 'nom' es buit, no surt res enlloc: ni al panell
   d'ajustos ni al peu.

   El patrocinador principal (Gold) te dret a:
     - una linia discreta al peu de l'aplicacio, amb el seu enllac;
     - un bloc "Amb el suport de" al panell d'ajustos, amb el seu
       enllac i la recomanacio dels seus productes.

   Els enllacos son links normals: l'aplicacio no demana res a la
   xarxa fins que algu els toca, i el rellotge funciona igual sense
   internet.

   Exemple (no activat):
     nom: 'ADOX Fotowerke',
     url: 'https://www.adox.de/',
     text: 'Quimica i paper de cambra fosca.',
     productes: [
       { nom: 'ADOX Adonal (Rodinal)', nota: 'revelador 1+50', url: 'https://www.adox.de/...' }
     ]
   ------------------------------------------------------------------ */

var PATROCINADOR = {
  nom: '',
  url: '',
  text: '',
  productes: []
};
