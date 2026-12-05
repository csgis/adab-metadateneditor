let rules = {

	// strings
	isString : {},
	isJN : {},
	isFreetext : {},
	noNumSpecialChar : {},
	isEmpty : {},
	isGemarkung : {},
	
	// numbers
	isNum: n => !isNaN(parseFloat(n)) && isFinite(n) && !n.includes('.') && !n.includes(',') ,
	isNumMany: n => {
		let validates = [];
		let str = n.replace(/\s/g, "").split(', ');
		str.forEach(function(s) {
		    validates.push(!isNaN(parseFloat(s)) && isFinite(s));
		});
		return (!validates.includes(false) || n == '' || n == undefined) ? true : false;
	},
	isNumManywithDash: n => {
		let validates = [];
		let str = n.replace(/,\s*$/, "").replace(/\s/g, "").split(/[,-]/);
		str.forEach(function(s) {
		    validates.push(!isNaN(parseFloat(s)) && isFinite(s));
		});
		return (!validates.includes(false) || n == '' || n == undefined) ? true : false;
	},
	isNumTwoDec: n => {
		let re = /\d+[.]\d{2}/;
		return n.match(re);
	},
	isNumFour: n => {
		let re = /\d{4}/;
		return n.match(re);
	},
	isNumEndless: n => {
		let re = /\d+([.]\d+)?/;
		return n.match(re);
	},
	hasNoNumbers: n => {
		let re = /\d/;
		return !n.match(re);
	},

	// date
	isDate: n => {
		let re = /\d{2}(\.)\d{2}(\.)\d{4}/;
		return n.match(re) === null ? false : true;
	},

	// thesauri v3
	classificationThes: n => klassifikation_v3.includes(n),
	formPlanumThes: n => formPlanum_v3.includes(n),
	DateThes: n => datierungen_v3.includes(n),
	MaterialThes: n => material_v3.includes(n),
	VorgangsThes: n => vorgangsart_v3.includes(n),
	CategoryThes: n => kategorie_v3.includes(n),
	ProbenThes: n => probenarten_v3.includes(n),
	FormProfilThes: n => formProfil_v3.includes(n),
	PartiThes: function(n) {
		let validates = [];
		let str = n.split(', ');
		str.forEach(function(s) {
			let substr = s.split(" ");
		    validates.push(rules.isNum(substr[0]) ? validates : false);
				validates.push(gefaesspartie_v3.includes(substr[1]) ? validates : false);

		});
		return validates.includes(false)? false : true;
	},
	warenartThes: function(n) {
		let validates = [];
		let str = n.split(', ');
		str.forEach(function(s) {
			s = s.replace(' ','_');
			validates.push(warenart_v3.includes(s) ? validates : false);
		});
		return validates.includes(false)? false : true;
	},
  	
	// thesauri v2
  	classificationThes_v2: n => klassifikation_v2.includes(n),
	//formPlanumThes_v2: n => formPlanum_v2.includes(n), // TODO: Klären warum diese Zeile enthalten war
	DateThes_v2: n => datierungen_v2.includes(n),
	MaterialThes_v2: n => material_v2.includes(n),
	VorgangsThes_v2: n => vorgangsart_v2.includes(n),
	CategoryThes_v2: n => kategorie_v2.includes(n),
	ProbenThes_v2: n => probenarten_v2.includes(n),
	//FormProfilThes_v2: n => formProfil_v2.includes(n),  // TODO: Klären warum diese Zeile enthalten war
	PartiThes_v2: function(n) {
		let validates = [];
		let str = n.split(', ');
		str.forEach(function(s) {
			let substr = s.split(" ");
		    validates.push(rules.isNum(substr[0]) ? validates : false);
				validates.push(gefaesspartie_v2.includes(substr[1]) ? validates : false);

		});
		return validates.includes(false)? false : true;
	},
	warenartThes_v2: function(n) {
		let validates = [];
		let str = n.split(', ');
		str.forEach(function(s) {
			s = s.replace(' ','_');
			validates.push(warenart_v2.includes(s) ? validates : false);
		});
		return validates.includes(false)? false : true;
	},

}

export {rules};
