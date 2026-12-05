/* v2 */
import fotoliste_v2 from '../scheme-v2/fotoliste';
import befundbeschreibung_v2 from '../scheme-v2/befundbeschreibung';
import fundliste_v2 from '../scheme-v2/fundliste';
import planumsbeschreibung_v2 from '../scheme-v2/planumsbeschreibung';
import probenliste_v2 from '../scheme-v2/probenliste';
import profilbeschreibung_v2 from '../scheme-v2/profilbeschreibung';
import skelettbeschreibung_v2 from '../scheme-v2/skelettbeschreibung';
import testfile_v2 from '../scheme-v2/testfile';
import metadaten_vorgangsnr_v2 from '../scheme-v2/metadaten_vorgangsnr';

/* v3 */
import fotoliste_v3 from '../scheme-v3/fotoliste';
import befundbeschreibung_v3 from '../scheme-v3/befundbeschreibung';
import fundliste_v3 from '../scheme-v3/fundliste';
import planumsbeschreibung_v3 from '../scheme-v3/planumsbeschreibung';
import probenliste_v3 from '../scheme-v3/probenliste';
import profilbeschreibung_v3 from '../scheme-v3/profilbeschreibung';
import skelettbeschreibung_v3 from '../scheme-v3/skelettbeschreibung';
import testfile_v3 from '../scheme-v3/testfile';

const register = {
	"Befundbeschreibung v2": befundbeschreibung_v2,
	"Fotoliste v2": fotoliste_v2,
	"Fundliste v2": fundliste_v2,
	"Metadaten_vorgangsnr v2": metadaten_vorgangsnr_v2,
	"Planumsbeschreibung v2": planumsbeschreibung_v2,
	"Probenliste v2": probenliste_v2,
	"Profilbeschreibung v2": profilbeschreibung_v2,
	"Skelettbeschreibung v2": skelettbeschreibung_v2,
	"Testfile v2": testfile_v2,

	"Befundbeschreibung v3": befundbeschreibung_v3,
	"Fotoliste v3": fotoliste_v3,
	"Fundliste v3": fundliste_v3,
	"Planumsbeschreibung v3": planumsbeschreibung_v3,
	"Probenliste v3": probenliste_v3,
	"Profilbeschreibung v3": profilbeschreibung_v3,
	"Skelettbeschreibung v3": skelettbeschreibung_v3,
	"Testfile v3": testfile_v3
};

export default register;
