import {rules as v} from '../scripts/rules';

const testfile = {
  "Zahl": v.isNum,
  "Zahl(en)": v.isNumManywithDash,
  "Freitext": v.isFreetext,
  "Zahl+2": v.isNumTwoDec,
  "dd.mm.yyyy": v.isDate,
  "Ja/Nein": v.isJN,
  "Name": v.isFreetext,
  "Thesaurus-Material": v.MaterialThes_v2,
  "AnzahlundThesaurus-Partie": v.PartiThes_v2,
  "Thesaurus-Klassifikation": v.classificationThes_v2,
  "Thesaurus-Datierung": v.DateThes_v2,
  "Thesaurus-Proben": v.ProbenThes_v2
}

export default testfile;
