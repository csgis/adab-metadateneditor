import {rules as v} from '../scripts/rules';

const probenliste = {
	"Probennr"    : v.isNum,
	"Schnittnr"   : v.isNum,
	"Planumsnr"   : v.isNumManywithDash,
	"Profilnr"    : v.isNumManywithDash,
	"Befundnr"    : v.isNumManywithDash,
	"Probenart"   : v.ProbenThes,
	"Bemerkung"   : v.isFreetext,
	"Fotonr"      : v.isNumManywithDash,
	"Datum"       : v.isDate,
	"BearbeiterIn": v.isFreetext
}

export default probenliste;
