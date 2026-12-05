import {rules as v} from '../scripts/rules';

const skelettbeschreibung = {
  "Befundnr": v.isNum,
	"Schnittnr": v.isNumManywithDash,
	"Planumnr": v.isNumManywithDash,
	"Profilnr": v.isNumManywithDash,
	"Bestattungsart": v.isFreetext,
	"Orientierung": v.isFreetext,
	"Lage": v.isFreetext,
	"Armhaltung": v.isFreetext,
	"Beinstellung": v.isFreetext,
	"Erhaltung": v.isFreetext,
	"mmOberarmknR": v.isNumEndless,
	"mmOberarmknL": v.isNumEndless,
	"mmOberschenkelknR": v.isNumEndless,
	"mmOberschenkelknL": v.isNumEndless,
	"mmSchienbeinknR": v.isNumEndless,
	"mmSchienbeinknL": v.isNumEndless,
	"mmScheitelFerse": v.isNumEndless,
	"mmSonstige": v.isNumEndless,
	"Bestattungsspuren": v.isFreetext,
	"Bemerkung": v.isFreetext,
	"Bearbeiter/in": v.isFreetext,
	"Datum": v.isDate
}

export default skelettbeschreibung;
