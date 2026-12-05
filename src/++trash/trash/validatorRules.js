import _ from 'lodash'

const rules = {
	// strings
	isString: {
		msgTitle : 'Freie Eingabe',
		msgText : '',
		testFor : 'isString',
		testFn : n => typeof n === 'string',
	},
	isJN: {
		msgTitle : 'Wahrheitswert ja / nein',
		msgText : '{j},{J},{Ja},{JA},{n},{N},{Nein},{NEIN}',
		testFor : 'isJN',
		testFn : n => n == 'j' || n == 'J' || n == 'ja' || n == 'JA' || n == 'Ja' || n == 'n' || n == 'N' || n == 'nein' || n == 'Nein' || n == 'NEIN' ,
	},
	isFreetext: {
		msgTitle : 'Freie Eingabe',
		msgText : '',
		testFor : 'isFreetext',
		testFn : n => true,
	},
	noNumSpecialChar: {
		msgTitle : '',
		msgText : '',
		testFor : 'noNumSpecialChar',
		testFn : n => {
			let re = /[\d#\+\$\%§]/;
			return !n.match(re);
		},
	},
	isEmpty: {
		msgTitle : '',
		msgText : '',
		testFor : 'isEmpty',
		testFn : n => n == '',
	},
	isGemarkung: {
		msgTitle : '',
		msgText : '',
		testFor : 'isGemarkung',
		testFn : n => {
			let re = /^\(?([a-z0-9]{1,4})\)?([/ ][a-z0-9]{1,})?$/;
			return n.match(re);
		},
	},
	
	// numbers
	isNum: {
		msgTitle : 'Ganzzahl',
		msgText : '{1} {25} {100025}',
		testFor : 'isNum',
		testFn : n => !isNaN(parseFloat(n)) && isFinite(n) && !n.includes('.') && !n.includes(',') ,
	},
	isNumMany: {
		msgTitle : 'Zahlenkette mit Komma und Bindestrich erlaubt',
		msgText : '{1,3,4} {1,11-17,25}, {20}',
		testFor : 'isNumMany',
		testFn : n => {
			let validates = [];
			let str = n.replace(/\s/g, "").split(', ');
			str.forEach(function(s) {
			    validates.push(!isNaN(parseFloat(s)) && isFinite(s));
			});
			return (!validates.includes(false) || n == '' || n == undefined) ? true : false;
		},
	},
	isNumManywithDash: {
		msgTitle : 'Zahlenkette mit Komma und Bindestrich erlaubt',
		msgText : '{1,3,4} {1,11-17,25}, {20}',
		testFor : 'isNumManywithDash',
		testFn : n => {
			let validates = [];
			let str = n.replace(/,\s*$/, "").replace(/\s/g, "").split(/[,-]/);
			str.forEach(function(s) {
			    validates.push(!isNaN(parseFloat(s)) && isFinite(s));
			});
			return (!validates.includes(false) || n == '' || n == undefined) ? true : false;
		},
	},
	isNumTwoDec: {
		msgTitle : 'Nachkommastelle ist bindend!',
		msgText : '{1.12}, {56.99}',
		testFor : 'isNumTwoDec',
		testFn : n => {
			let re = /\d+[.]\d{2}/;
			return n.match(re);
		},
	},
	isNumFour: {
		msgTitle : '',
		msgText : '',
		testFor : 'isNumFour',
		testFn : n => {
			console.log('n:', n)
			let re = /\d{4}/
			return re.match(n)
		},
	},

	isNumEndless: {
		msgTitle : 'Ganzzahl',
		msgText : '{1} {25} {100025}',
		testFor : 'isNumEndless',
		testFn : n => {
			let re = /\d+([.]\d+)?/;
			return n.match(re);
		},
	},
	hasNoNumbers: {
		msgTitle : '',
		msgText : '',
		testFor : 'hasNoNumbers',
		testFn : n => {
			let re = /\d/;
			return !n.match(re);
		},
	},

	// date
	isDate: {
		msgTitle : 'Datum',
		msgText : '{24.12.2020}',
		testFor : 'isDate',
		testFn : n => {
			let re = /\d{2}(\.)\d{2}(\.)\d{4}/;
			return n.match(re) === null ? false : true;
		},
	},

	// thesauri
	/*
	FormProfilThes: {
		msgTitle : 'Werte aus dem Form-Profil-Thesauri',
		msgText : '',
		testFor : 'FormProfilThes',
		testFn : n => formProfil_v3.includes(n),
	},
	PartiThes: {
		msgTitle : 'Werte aus Parti-Thesauri',
		msgText : '',
		testFor : 'PartiThes',
		testFn : function(n) {
			let validates = [];
			let str = n.split(', ');
			str.forEach(function(s) {
				validates.push( gefaesspartie_v3.includes(s) ? validates : false );
			});
			return validates.includes(false)? false : true;
		},
	},
  	*/
}

export {rules};
