/**
 *
 *
 *	exportHook ist die Function, durch die die Value des Keys läuft bevor die
 *			 die Daten an den CSV Generator übergeben werden.
 *			 Hilfreich z.B. wenn eine Value "2019" (als String) ist aber 2019 (als Zahl)
 *			 sein sollte.
 *
 */

import _ from 'lodash'
import splitMultiValue from '@/classes/splitMultiValue.js'

const thesauri = {
	vorgangsart : {
		//url  : 'http://localhost:8111/vorgangsart',
		url  : process.env.BASE_URL + 'thesauri/vorgangsart.json',
		values : [],
	},
	kategorie : {
		//url  : 'http://localhost:8111/kategorie',
		url  : process.env.BASE_URL + 'thesauri/kategorie.json',
		values : [],
	},
	datierungen : {
		//url  : 'http://localhost:8111/datierungen',
		url  : process.env.BASE_URL + 'thesauri/datierungen.json',
		values : [],
	},
	wahrheitswert : {
		url  : null,
		values : [
			'ja',
			'nein',
		],
	},
	landkreise : {
		//url  : 'http://localhost:8111/landkreise',
		url  : process.env.BASE_URL + 'thesauri/landkreise.json',
		values : [],
	},

	gemeinden_Alb_Donau_Kreis : {
		//url  : 'http://localhost:8111/gemeinden',
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Alb_Donau_Kreis.json',
		values : [],
	},
	gemeinden_Baden_Baden: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Baden_Baden.json',
		values : [],
	},
	gemeinden_Biberach: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Biberach.json',
		values : [],
	},
	gemeinden_Böblingen: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Boblingen.json',
		values : [],
	},
	gemeinden_Bodenseekreis: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Bodenseekreis.json',
		values : [],
	},
	gemeinden_Breisgau_Hochschwarzwald: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Breisgau_Hochschwarzwald.json',
		values : [],
	},
	gemeinden_Calw: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Calw.json',
		values : [],
	},
	gemeinden_Emmendingen: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Emmendingen.json',
		values : [],
	},
	gemeinden_Enzkreis: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Enzkreis.json',
		values : [],
	},
	gemeinden_Esslingen: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Esslingen.json',
		values : [],
	},
	gemeinden_Freiburg_im_Breisgau: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Freiburg_im_Breisgau.json',
		values : [],
	},
	gemeinden_Freudenstadt: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Freudenstadt.json',
		values : [],
	},
	gemeinden_Göppingen: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Goppingen.json',
		values : [],
	},
	gemeinden_Heidelberg: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Heidelberg.json',
		values : [],
	},
	gemeinden_Heidenheim: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Heidenheim.json',
		values : [],
	},
	gemeinden_Heilbronn: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Heilbronn.json',
		values : [],
	},
	gemeinden_Hohenlohekreis: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Hohenlohekreis.json',
		values : [],
	},
	gemeinden_Karlsruhe: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Karlsruhe.json',
		values : [],
	},
	gemeinden_Konstanz: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Konstanz.json',
		values : [],
	},
	gemeinden_Lörrach: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Lorrach.json',
		values : [],
	},
	gemeinden_Ludwigsburg: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Ludwigsburg.json',
		values : [],
	},
	gemeinden_Main_Tauber_Kreis: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Main_Tauber_Kreis.json',
		values : [],
	},
	gemeinden_Mannheim: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Mannheim.json',
		values : [],
	},
	gemeinden_Neckar_Odenwald_Kreis: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Neckar_Odenwald_Kreis.json',
		values : [],
	},
	gemeinden_Ortenaukreis: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Ortenaukreis.json',
		values : [],
	},
	gemeinden_Ostalbkreis: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Ostalbkreis.json',
		values : [],
	},
	gemeinden_Pforzheim: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Pforzheim.json',
		values : [],
	},
	gemeinden_Rastatt: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Rastatt.json',
		values : [],
	},
	gemeinden_Ravensburg: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Ravensburg.json',
		values : [],
	},
	gemeinden_Rems_Murr_Kreis: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Rems_Murr_Kreis.json',
		values : [],
	},
	gemeinden_Reutlingen: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Reutlingen.json',
		values : [],
	},
	gemeinden_Rhein_Neckar_Kreis: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Rhein_Neckar_Kreis.json',
		values : [],
	},
	gemeinden_Rottweil: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Rottweil.json',
		values : [],
	},
	gemeinden_Schwäbisch_Hall: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Schwabisch_Hall.json',
		values : [],
	},
	gemeinden_Schwarzwald_Baar_Kreis: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Schwarzwald_Baar_Kreis.json',
		values : [],
	},
	gemeinden_Sigmaringen: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Sigmaringen.json',
		values : [],
	},
	gemeinden_Stuttgart: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Stuttgart.json',
		values : [],
	},
	gemeinden_Tübingen: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Tubingen.json',
		values : [],
	},
	gemeinden_Tuttlingen: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Tuttlingen.json',
		values : [],
	},
	gemeinden_Ulm: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Ulm.json',
		values : [],
	},
	gemeinden_Waldshut: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Waldshut.json',
		values : [],
	},
	gemeinden_Zollernalbkreis: {
		url  : process.env.BASE_URL + 'thesauri/gemeinden_Zollernalbkreis.json',
		values : [],
	},
}

const pairs = {
	vnrjahr       : {
		title     : 'Vnrjahr',
		default   : '',
		gui       : {
			element : 'input',
		},
		rule      : {
			msgTitle : 'Jahreszahl ab 1900, vierstellig',
			msgText : '2019',
			testFn : n => {
				let digitsMatching = /^[0-9]{4}$/.test( n ) // four digits in a row
				let rangeMatches   = _.toNumber( n ) > 1899
				/*
				console.log('n:', n)
				console.log('digitsMatching:', digitsMatching)
				console.log('rangeMatches:', rangeMatches)
				*/
				return digitsMatching && rangeMatches ? true : false
			},
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	vnrlfdnr      : {
		title     : 'Vnrlfdnr',
		default   : '',
		gui       : {
			element : 'input',
		},
		rule      : {
			msgTitle : 'Vorgangsnummer, vierstellig, zwischen 0001 und 5000',
			msgText : '0352',
			testFn : n => {
				let digitsMatching = /^[0-9]{4}$/.test( n ) // four digits in a row
				let rangeMatches   = _.inRange( _.toNumber( n ), 1, 5001)
				/*
				console.log('n:', n)
				console.log('digitsMatching:', digitsMatching)
				console.log('rangeMatches:', rangeMatches)
				*/
				return digitsMatching && rangeMatches ? true : false
			},
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	kreis         : {
		title     : 'Kreis',
		default   : '',
		gui       : {
			element : 'select',
			thesaurus : ( pairs )=>{
				return 'landkreise'
			},
		},
		rule      : {
			msgTitle : 'Alle Landkreise in Baden Württemberg',
			msgText : 'Ludwigsburg',
			testFn : (needle, haystack) => haystack.includes(needle),
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	gemeinde      : {
		title     : 'Gemeinde',
		default   : '',
		gui       : {
			element : 'select',
			thesaurus : ( pairs )=>{
				// das gemeinden thesaurus ist abhängig vom gewählten kreis
				let useThesaurus = null
				let kreisStr = pairs.kreis

				// anpassung des strings an den jeweiligen thesauri key
				if( _.isString( kreisStr ) && kreisStr ){
					kreisStr = 'gemeinden_' + pairs.kreis
					// replaceAll wurde wegen alten Browserversionen nicht unterstützt,
					// deswegen hier die Oldschool-Variante
					// kreisStr = kreisStr.replaceAll(' ', '_')
					// kreisStr = kreisStr.replaceAll('-', '_')
					kreisStr = kreisStr.replace( new RegExp(' ', 'g'), '_')
					kreisStr = kreisStr.replace( new RegExp('-', 'g'), '_')

					useThesaurus = kreisStr
				}

				return useThesaurus
			},
		},
		rule      : {
			msgTitle : 'Allen Gemeinden des ausgewählten Landkreises',
			msgText : 'Marbach',
			testFn : (needle, haystack, pairs, scheme) => {

				/*
				console.group('gemeinde.rule.testFn()')
				console.log('needle:', needle)
				console.log('haystack:', haystack)
				console.log('pairs:', pairs)
				console.log('kreis:', pairs.kreis)
				console.log('scheme:', scheme)
				console.groupEnd()
				*/

				return haystack ? haystack.includes(needle) : false
			}
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	gemarkung     : {
		title     : 'Gemarkung',
		default   : '',
		gui       : {
			element : 'input',
		},
		rule      : {
			msgTitle : 'Gemarkung, freie Eingabe',
			msgText : 'Oberesslingen, Flurstuecke 649 bis 677',
			testFn : n => {
				const value = _.toString( n )
				const lengthMatching = (n && n.length > 0) ? true : false
				
				return lengthMatching
			},
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	vorgangsart   : {
		title     : 'Vorgangsart',
		default   : '',
		gui       : {
			element : 'multiselect',
			thesaurus : ( pairs )=>{
				return 'vorgangsart'
			},
		},
		rule      : {
			msgTitle : 'Werte aus Vorgangsarten, Mehrfacheingaben möglich',
			msgText : 'Bauarchäologische Untersuchung',
			testFn : (needle, haystack) => {
				const needles    = splitMultiValue( needle, haystack )
				const difference = _.difference( needles, _.cloneDeep( haystack) )

				/*
				console.log('')
				console.log('needle:', needle)
				console.log('haystack:', haystack)
				console.log('difference:', difference)
				*/

				return difference.length === 0
			},
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	vorgangsname  : {
		title     : 'Vorgangsname',
		default   : '',
		gui       : {
			element : 'input',
		},
		rule      : {
			msgTitle : 'Freie Eingabe',
			msgText : 'Esslingen, Bahnhofstrasse 44',
			testFn : (n) => {
				const value = _.toString( n )
				const lengthMatching = (n && n.length > 0) ? true : false
				
				return lengthMatching
			},
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	vorgangsbeginn: {
		title     : 'Vorgangsbeginn',
		default   : '',
		gui       : {
			element : 'date',
		},
		rule      : {
			msgTitle : 'Datum im Format TT.MM.JJJJ',
			msgText : '24.06.2019',
			testFn : n => {
				let digitsMatching = /\d{2}(\.)\d{2}(\.)\d{4}/.test( n )
				let lengthMatching = (n && n.length == 10) ? true : false
				/*
				console.log('n:', n)
				console.log('digitsMatching:', digitsMatching)
				console.log('lengthMatching:', lengthMatching)
				*/
				return digitsMatching && lengthMatching ? true : false
			},
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	vorgangsende  : {
		title     : 'Vorgangsende',
		default   : '',
		gui       : {
			element : 'date',
		},
		rule      : {
			msgTitle : 'Datum im Format TT.MM.JJJJ',
			msgText : '24.06.2020',
			testFn : (needle, haystack, pairs, scheme, doLog = false) => {
				const vorgangsbeginn  = pairs.vorgangsbeginn ? pairs.vorgangsbeginn : undefined
				const vorgangsende    = needle
				const startPairs      = vorgangsbeginn ? vorgangsbeginn.split('.').reverse() : []
				const stopPairs       = vorgangsende ? vorgangsende.split('.').reverse() : []
				let dateRangeisValid  = true				
				
				if( doLog ){
					console.group('Vorgangsende rule.testFn()')
				}
				
				// wenn der beginn schon gesetzt wurde, wird hier
				// überprüft, ob der beginn vor dem ende liegt
				if( vorgangsbeginn ){
					let startInt = parseInt( startPairs.join('') )
					let stopInt  = parseInt( stopPairs.join('') )
					
					dateRangeisValid = (stopInt >= startInt) ? true : false
					
					if( doLog ){
						console.log('vorgangsbeginn:', vorgangsbeginn)
						console.log('vorgangsende:', vorgangsende)
						console.log('startPairs:', startPairs)
						console.log('stopPairs:', stopPairs)
						console.log('startInt:', startInt)
						console.log('stopInt:', stopInt)
						console.log('dateRangeisValid:', dateRangeisValid)
						console.log('-----')
					}
				}
				
				let digitsMatching    = /\d{2}(\.)\d{2}(\.)\d{4}/.test( needle )
				let lengthMatching    = (needle && needle.length == 10) ? true : false
				
				if( doLog ){
					console.log('needle:', needle)
					console.log('haystack:', haystack)
					console.log('pairs:', pairs)
					console.log('scheme:', scheme)
					console.log('dateRangeisValid:', dateRangeisValid)
					console.log('digitsMatching:', digitsMatching)
					console.log('lengthMatching:', lengthMatching)
					console.groupEnd()
				}
				
				return dateRangeisValid && digitsMatching && lengthMatching ? true : false
			},
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	befunde       : {
		title     : 'Befunde',
		default   : '',
		gui       : {
			element : 'select',
			thesaurus : ( pairs )=>{
				return 'wahrheitswert'
			},
		},
		rule      : {
			msgTitle : 'Wahrheitswert',
			msgText : 'ja, nein',
			testFn : n => {
				const validValues = [
					'J', 'JA',   'j', 'ja',
					'N', 'NEIN', 'n', 'nein',
				]
				const isValid = validValues.includes( n )

				//console.log('Wahrheitswert:', n, isValid)

				return isValid
			},
		},
		importHook: ( value )=>{
			// wahrheitswerte könen auf unterschiedlichste art und weise
			// bezeichnet werden. hier wird das zu "ja" und "nein" normalisiert
			switch( value ){
				case 'j'    : value = 'ja'; break;
				case 'J'    : value = 'ja'; break;
				case 'JA'   : value = 'ja'; break;
				case 'Ja'   : value = 'ja'; break;

				case 'n'    : value = 'nein'; break;
				case 'N'    : value = 'nein'; break;
				case 'NEIN' : value = 'nein'; break;
				case 'Nein' : value = 'nein'; break;
			}
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	kategorie     : {
		title     : 'Kategorie',
		default   : '',
		gui       : {
			element : 'multiselect',
			thesaurus : ( pairs )=>{
				return 'kategorie'
			},
		},
		rule      : {
			msgTitle : 'Werte aus Kategorie, Mehrfacheingaben möglich',
			msgText : 'Argrar allg.',
			testFn : (needle, haystack) => {
				const needles    = splitMultiValue( needle, haystack )
				const difference = _.difference( needles, _.cloneDeep( haystack) )

				/*
				console.log('')
				console.log('needle:', needle)
				console.log('haystack:', haystack)
				console.log('difference:', difference)
				*/

				return difference.length === 0
			},
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	datierung     : {
		title     : 'Datierung',
		default   : '',
		gui       : {
			element : 'multiselect',
			thesaurus : ( pairs )=>{
				return 'datierungen'
			},
		},
		rule      : {
			msgTitle : 'Werte aus Datierungen, Mehrfacheingaben möglich',
			msgText : 'Hallstattzeit',
			testFn : (needle, haystack) => {
				const needles    = splitMultiValue( needle, haystack )
				const difference = _.difference( needles, _.cloneDeep( haystack) )

				/*
				console.log('')
				console.log('needle:', needle)
				console.log('haystack:', haystack)
				console.log('difference:', difference)
				*/

				return difference.length === 0
			},
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	urheber : {
		title     : 'Urheber',
		default   : '',
		gui       : {
			element : 'input',
		},
		rule      : {
			msgTitle : 'Freie Eingabe, optional, maximal 256 Zeichen',
			msgText : 'Max Mustermann',
			testFn : (n) => {
				return _.toString( n ).length < 257
			},
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	nutzungsrechte : {
		title     : 'Nutzungsrechte',
		default   : '',
		gui       : {
			element : 'input',
		},
		rule      : {
			msgTitle : 'Freie Eingabe, optional, maximal 256 Zeichen',
			msgText : 'CC BY 4.0',
			testFn : (n) => {
				return _.toString( n ).length < 257
			},
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	bemerkung     : {
		title     : 'Bemerkung',
		default   : '',
		gui       : {
			element : 'textarea',
		},
		rule      : {
			msgTitle : 'Freie Eingabe, maximal 256 Zeichen',
			msgText : '',
			testFn : (n) => {
				const stringLength   = _.toString( n ).length
				const validateLength = stringLength < 257
				/*
				console.log('')
				console.log('n:', n)
				console.log('n.length:', n.length)
				console.log('stringLength:', stringLength)
				*/
				return validateLength
			},
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
	bearbeiter    : {
		title     : 'Bearbeiter',
		default   : '',
		gui       : {
			element : 'input',
		},
		rule      : {
			msgTitle : 'Freie Eingabe',
			msgText : 'Sabine Klein',
			testFn : (n) => {
				const value = _.toString( n )
				const lengthMatching = (n && n.length > 0) ? true : false
				
				return lengthMatching
			},
		},
		importHook: ( value )=>{
			// beim export soll für gemarkung dieser feste string vorangestellt werden
			// beim import muss er entfernt werden
			// value = value.replace('@ADMG:', '')
			return value
		},
		exportHook: ( value )=>{
			// für gemarkung soll ein fester string vorangestellt werden
			//value = '@ADMG:' + value
			return value
		},
	},
	auftraggeber  : {
		title     : 'Auftraggeber*in',
		default   : '',
		gui       : {
			element : 'input',
		},
		rule      : {
			msgTitle : 'Freie Eingabe, wird Teil des Dateinamens',
			msgText : 'Max Mustermann',
			testFn : (n) => {
				return _.trim( _.toString( n ) ).length > 0
			},
		},
		importHook: ( value )=>{
			return value
		},
		exportHook: ( value )=>{
			return value
		},
	},
}

export default { thesauri, pairs }
