import {rules as v} from '../scripts/rules';

const metadatenVorgangsnr = {
	"vnrjahr": v.isDate,
	"vnrlfdnr": v.isNumFour,
	"kreis": v.isFreetext,
	"gemeinde": v.isFreetext,
	"gemarkung": v.isNumManywithDash,
	"vorgangsart": v.VorgangsThes_v2,
	"vorgangsname": v.isFreetext,
	"vorgangsbeginn": v.isDate,
	"vorgangsende": v.isDate,
	"befunde": v.isJN,
	"kategorie": v.CategoryThes_v2,
	"datierung": v.DateThes_v2,
	"bemerkung": v.isFreetext,
	"bearbeiter": v.isFreetext
}

export default metadatenVorgangsnr;
