import {rules as v} from '../scripts/rules';
const fundliste = {
  "Fundnr": v.isNum,
  "Schnittnr": v.isNumManywithDash,
  "Planumsnr": v.isNumManywithDash,
  "Profilnr": v.isNumManywithDash,
  "Befundnr": v.isNumManywithDash,
  "Material": v.MaterialThes,
  "Warenart/Bezeichnung/Objekttyp": v.warenartThes,
  "Partie": v.PartiThes,
  "Anzahl": v.isNum,
  "Datierung": v.DateThes,
  "Bemerkung": v.isFreetext,
  "in Restaurierung": v.isJN,
  "Fotonr": v.isNumManywithDash,
  "Datum": v.isDate,
  "BearbeiterIn": v.isFreetext
}

export default fundliste;
