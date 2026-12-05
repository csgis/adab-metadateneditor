import {rules as v} from '../scripts/rules';

const planumsbeschreibung = {
  "Planumsnr": v.isNum,
  "Schnittnr": v.isNumManywithDash,
  "Befundnr": v.isNumManywithDash,
  "Profilnr": v.isNumManywithDash,
  "Laenge m": v.isNumTwoDec,
  "Breite m": v.isNumTwoDec,
  "Beschreibung": v.isFreetext,
  "Fotonr": v.isNumManywithDash,
  "Datum": v.isDate,
  "BearbeiterIn": v.isFreetext,
  "Verworfen": v.isJN
}

export default planumsbeschreibung;
