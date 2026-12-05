import _ from 'lodash'

/**
 * Splits a multiselect value string ("A, B, C") back into its single values.
 *
 * Thesaurus values may contain ", " themselves (e.g. "germanisch, Stufe B (50-180)"),
 * so a plain split(', ') would break them apart. Fragments are therefore re-joined
 * greedily whenever the joined string is a known thesaurus value.
 */
export default function splitMultiValue( value, knownValues = [] ){
	const parts  = _.toString( value ).split(', ')
	const known  = new Set( knownValues )
	const result = []

	let i = 0
	while( i < parts.length ){
		let end = i + 1
		for( let j = parts.length; j > i + 1; j-- ){
			if( known.has( parts.slice( i, j ).join(', ') ) ){
				end = j
				break
			}
		}
		result.push( parts.slice( i, end ).join(', ') )
		i = end
	}

	return result
}
