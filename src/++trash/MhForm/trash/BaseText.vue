<!-- 

	Die Componente dient als transparent Wrapper für alle Input Elemente
	
	Props:
		value	String 	Wird als value des Inputs verwendet
		label 	String 	Wird vor dem Input angezeigt
	
	Markup:
		<BaseText
			@change="myFunction( $event.target.value )"
			:value="'Mein Standardwert'"
		></BaseText>
	
	Changelog
		2020-07-27	init

-->

<template>
	<label class="BaseText" :class="elmClasses">
		<span class="BaseText__label">{{ label }}</span>
		<input
			ref="input"
			type="text"
			class="BaseText__input"
		  	:value="value"
		  	v-bind="$attrs"
		  	v-on="listeners"
		  	@input="input"
		/>
	</label>
</template>

<script>
	// @ is an alias to /src
	//import DevInfos from '@/components/DevInfos.vue'
	//import { EventBus } from '@/event-bus.js'

	export default {
		name: 'BaseText',
		components: {},
		mixins: [],
		props: ['value', 'label'],
		data() {
			return {}
		},
		watch: {},
		computed: {
			elmClasses(){
				 let classes = []
				 
				 classes.push( 'BaseText--' + this.type )
				 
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
				
				this.$emit('input', event.target.value)
			},
		},
		created() {},
		mounted() {
			this.type = this.$refs.input.type
			this.step = parseFloat( this.$refs.input.step )
		},
	}
</script>

<style lang="less">
	@import (reference) "./base.less";
	
	.BaseText {
		.BaseElm;
		
		.BaseText__input {
			padding-left: 0.3em;
			background-color: fade(black, 5);
			border: none;
			font: inherit;
			max-width: 100%;
			height: 1.6em;
			border-radius: 2px;
			border: 1px solid fade(black, 10);
			
			&::placeholder { 				
				opacity: 0.5;
				color: currentColor;
			}
			&:focus {
				outline: none;
				opacity: 1;
								
				&::placeholder { 
					opacity: 0;
				}
			}
		}
		.BaseText__input:focus {
			background-color: fade(black, 10);
			outline: none;
		}
	}
</style>
