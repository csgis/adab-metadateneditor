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

const register = {
	"befundbeschreibung": befundbeschreibung_v2,
	"fotoliste": fotoliste_v2,
	"fundliste": fundliste_v2,
	"metadaten_vorgangsnr": metadaten_vorgangsnr_v2,
	"planumsbeschreibung": planumsbeschreibung_v2,
	"probenliste": probenliste_v2,
	"profilbeschreibung": profilbeschreibung_v2,
	"skelettbeschreibung": skelettbeschreibung_v2,
	"testfile": testfile_v2
};

export default register;
