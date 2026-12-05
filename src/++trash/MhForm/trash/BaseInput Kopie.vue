<!-- 

	Die Componente dient als transparent Wrapper für alle Input Elemente
	
	Props:
		value	String 	Wird als value des Inputs verwendet
		label 	String 	Wird vor dem Input angezeigt
	
	Markup:
		<BaseInput
			:value="'Mein Standardwert'"
			:placeholder="'Bitte ausfüllen ...'"
			@input="myFunction( $event.target.value )"
		></BaseInput>
	
	Changelog
		2020-09-02	init

-->

<template>
	<div class="BaseInput" :class="elmClasses">
		<input class="BaseInput__input"
			ref="input"
			:type="type"
		  	:value="value"
			:placeholder="placeholder"
		  	v-bind="$attrs"
		  	v-on="listeners"
		  	@input="input"
		/>
	</div>
</template>

<script>
	// @ is an alias to /src
	//import DevInfos from '@/components/DevInfos.vue'
	//import { EventBus } from '@/event-bus.js'

	export default {
		name: 'BaseInput',
		components: {},
		mixins: [],
		props: {
    		value: {
      			type: [String, Number],
      			default: '',
    		},
    		placeholder: {
      			type: [Boolean, String, Number],
      			default: '',
    		},
    		type: {
      			type: [Boolean, String],
      			default: 'text',
    		},
    	},
		data() {
			return {}
		},
		watch: {},
		computed: {
			elmClasses(){
				 let classes = []
				 
				 classes.push( 'BaseInput--type-' + this.type )
				 
				 return classes
			},
			listeners(){
				const { input, ...listeners } = this.$listeners;
				return listeners;
			},
		},
		methods: {
			input( event ) {
				// handle empty, min and max values for numbers
				if( event.target.type == 'number' ){
					let value = parseFloat( event.target.value )
					let min   = event.target.min ? parseFloat( event.target.min ) : false
					let max   = event.target.max ? parseFloat( event.target.max ) : false
					
					/*
					console.log('')
					console.log('on input', value)					
					console.log('event.target.value', event.target.value)					
					console.log('event.target.max', event.target.max)
					console.log('event.target.min', event.target.min)
					*/
					
					// prevent empty values
					if( min && !value ){
						event.target.value = min
					}
					// prevent values below min
					if( min && value < min ){
						event.target.value = min
					}
					// prevent values above max
					if( max && value > max ){
						event.target.value = max
					}
				}
				
				this.$emit('input', event)
			},
		},
		created() {},
		mounted() {
			//this.type = this.$refs.input.type
			//this.step = parseFloat( this.$refs.input.step )
		},
	}
</script>

<style lang="less">
	@import (reference) "./vars.less";
	
	.BaseInput {
		position: relative;
		
		height: @inputElm[height];
		width: 100%;
		
		background-color: @inputElm[backgroundColor];
		border-radius: @inputElm[borderRadius];		
		border: @inputElm[border];
		color: inherit;
		
		&__input {
			padding: 0;
			margin: 0;
			padding-left: @inputElm[paddingLeft];
			max-width: 100%;
			width: 100%;
			height: 100%;
			
			border: none;
			outline: none;
			background-color: transparent;
			-webkit-appearance: none;
			-moz-appearance: none;
			appearance: none;
			font: inherit;
			color: inherit;
		}
	}
	.BaseInput:hover {
		border: @inputElm[hoverBorder];
	}
	.BaseInput:focus-within {
		border: @inputElm[hoverBorder];
	}
	/*
	.BaseInput {
		
		.BaseInput__input::placeholder { 				
			opacity: 0.5;
			color: currentColor;
		}
		.BaseInput__input:focus {
			outline: none;
			opacity: 1;
			
			&::placeholder { 
				opacity: 0;
			}
		}
		.BaseInput__input:focus {
			background-color: fade(black, 10);
			outline: none;
		}
	}
	*/
</style>
