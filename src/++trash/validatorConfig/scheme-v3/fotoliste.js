import {rules as v} from '../scripts/rules';

const fotoliste = {
  "Fotonr": v.isNum,
  "Schnittnr": v.isNumManywithDash,
  "Planumsnr": v.isNumManywithDash,
  "Profilnr": v.isNumManywithDash,
  "Befundnr": v.isNumManywithDash,
  "Blickrichtung": v.isFreetext,
  "Bemerkung": v.isFreetext,
  "Datum": v.isDate,
  "UrheberIn": v.isFreetext,
}

export default fotoliste;
