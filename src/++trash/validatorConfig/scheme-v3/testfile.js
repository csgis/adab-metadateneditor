import {rules as v} from '../scripts/rules';

const testfile = {
  "Zahl": v.isNum,
  "Zahl(en)": v.isNumManywithDash,
  "Freitext": v.isFreetext,
  "Zahl+2": v.isNumTwoDec,
  "dd.mm.yyyy": v.isDate,
  "Ja/Nein": v.isJN,
  "Name": v.isFreetext,
  "Thesaurus-Material": v.MaterialThes,
  "AnzahlundThesaurus-Partie": v.PartiThes,
  "Thesaurus-Klassifikation": v.classificationThes,
  "Thesaurus-Datierung": v.DateThes,
  "Thesaurus-Proben": v.ProbenThes
}

export default testfile;
