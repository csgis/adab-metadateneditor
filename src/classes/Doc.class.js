import _ from 'lodash'
import axios from 'axios'
import mixin from './mixin.js'

export default class {
	props  = {
		vnrjahr : {
			type : String,
			default : '',
		},
		vnrlfdnr : {
			type : String,
			default : '',
		},
		data : {
			type : Object,
			default : {},
		},
	}
	scheme = {}
	item   = {}
	
	constructor(){
		_.assign( this, _.cloneDeep( mixin ) )

		this.plant( this.props )
	}
	getTitle( date = new Date() ){
		// Foto_[Vnrjahr]_[Vnrlfdnr]_[Auftraggeber*in]_[TT_MM_JJJJ des Downloads].csv
		// e.g. Foto_2026_0123_MaxMustermann_27_10_2026.csv
		const auftraggeber = _.toString( this.get('data.auftraggeber') )
			.replace( /\s+/g, '' )            // "Max Mustermann" -> "MaxMustermann"
			.replace( /[\\/:*?"<>|]/g, '' )  // characters not allowed in filenames
		const dateStr = [
			_.padStart( date.getDate(), 2, '0' ),
			_.padStart( date.getMonth() + 1, 2, '0' ),
			date.getFullYear(),
		].join('_')
		const titleParts = [
			'Foto',
			this.get('vnrjahr'),
			this.get('vnrlfdnr'),
			auftraggeber,
			dateStr,
		]
		const filteredTitleParts = titleParts.filter(el => {
  			return el != null && el != ''
		})

		return filteredTitleParts.join('_') + '.csv'
	}
	getDatasets(){
		const pairs       = []
		const schemePairs = this.scheme.pairs

		_.forEach( schemePairs, (pairValues, pairKey)=>{
			const value      = !_.isUndefined( this.item.data[pairKey] ) ? this.item.data[pairKey]                         : pairValues.default
			const haystack   = pairValues.gui.thesaurus ? this.getThesauri( pairValues.gui.thesaurus( this.get('data') ) ) : undefined
			const isValid    = pairValues.rule ? pairValues.rule.testFn( value, haystack, this.get('data'), this.scheme )  : false
			const exportHook = pairValues.exportHook

			let pair = {
				title      : pairValues.title,
				key        : pairKey,
				value      : value,
				exportHook : exportHook,
				isValid    : isValid,
			}
			_.assign( pair, _.cloneDeep( pairValues ) )

			pairs.push( pair )

			//console.log('pair:', pair)
		})

		return pairs
	}
	getThesauri( name ){
		const thesauri = this.scheme.thesauri

		return thesauri[name] ? thesauri[name].values : []
	}
	
	setScheme( scheme, callback = ()=>{} ){
		this.scheme = _.cloneDeep( scheme )

		_.forEach( this.scheme.pairs, (pairValues, pairKey)=>{
			this.item.data[pairKey] = pairValues.default
		})

		this.fetchThesauriForScheme( callback )
	}
	fetchThesauriForScheme( callback = ()=>{}, doLog = false ){
		const axiosAllPromises = []


		_.forEach( this.scheme.thesauri, (v, k)=>{
			if( v.url ){
				axiosAllPromises.push( axios.get( v.url ) )
			}
		})

		axios.all( axiosAllPromises ).then( axios.spread((...responses) => {
			if(doLog) console.log('responses:', responses)

			let i = 0
			_.forEach( this.scheme.thesauri, (v, k)=>{
				if( v.url ){
					v.values = responses[i++].data
					if(doLog) console.log('v.values:', v.values)
				}
			})

			callback()

			//console.log('this.scheme.thesauri:', this.scheme.thesauri)

		})).catch(errors => { // react on errors
			console.log('errors:', errors)
		})
	}
	resetData(){ // reset doc data to scheme defaults 
		_.forEach( this.scheme.pairs, (pairValues, pairKey)=>{
			this.item.data[pairKey] = pairValues.default
		})

		// these keys are part of the final filename, so we reset them too
		this.set('vnrjahr', '')
		this.set('vnrlfdnr', '')
	}
	
	isValid(){
		return this.countInvalidDatasets() < 1 ? true : false
	}
	countDatasets(){
		return this.getDatasets().length
	}
	countInvalidDatasets(){
		const datasets        = this.getDatasets()
		const inValidDatasets = _.filter( datasets, { isValid : false })

		return inValidDatasets.length
	}
}
