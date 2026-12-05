
export default {
	name : 'doc',
	props : {
		title : {
			type : String,
			default : 'Neues Dokument',
		},		
		data : {
			type : Object,
			default : [],
		},
		scheme : {
			type : Object,
			default : {},
		},
	},
	methods : {
		isValid(){
			// console.log('addTodo()')
		},
		getDatasets(){
			return 
		},
	},
}
