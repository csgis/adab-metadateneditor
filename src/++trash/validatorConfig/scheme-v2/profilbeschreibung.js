import {rules as v} from '../scripts/rules';

const profilbeschreibung = {
  "Profilnr": v.isNum,
  "Schnittnr": v.isNum,
  "Planumsnr": v.isNumManywithDash,
  "Befundnr": v.isNumManywithDash,
  "Laenge cm": v.isNumTwoDec,
  "Hoehe cm": v.isNumTwoDec,
  "Beschreibung": v.isFreetext,
  "Fotonr": v.isNumManywithDash,
  "Datum": v.isDate,
  "BearbeiterIn": v.isFreetext,
  "Verworfen": v.isJN
}

export default profilbeschreibung;
