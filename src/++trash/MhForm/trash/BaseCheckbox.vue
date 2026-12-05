<!-- 

	Die Componente dient als transparent Wrapper für alle Input Elemente
	
	Props:
		value	String 	Wird als value des Inputs verwendet
		label 	String 	Wird vor dem Input angezeigt
	
	Markup:
		<BaseCheckbox
			name="yourGroupName"
			@change="myFunction( $event.target.value )"
			:value="true"
		></BaseCheckbox>
	
	Changelog
		2020-07-27	init

-->

<template>
	<label class="BaseCheckbox" :class="elmClasses">
		<input
			ref="input"
			class="BaseCheckbox__input"
			type="checkbox"
		  	:checked="value"
		  	v-bind="$attrs"
		  	v-on="listeners"
		  	@input="input"
		/>
		<span class="BaseCheckbox__label">
			{{ label }}
			{{ value }}
		</span>
	</label>
</template>

<script>
	// @ is an alias to /src
	//import DevInfos from '@/components/DevInfos.vue'
	//import { EventBus } from '@/event-bus.js'

	export default {
		name: 'BaseCheckbox',
		components: {},
		mixins: [],
		props: ['value', 'label'],
		data() {
			return {
				type : 'radio',
			}
		},
		watch: {
			value: {
				handler: function( to, from ) {
					console.log('to:', to)
				},
				immediate: true
				//deep: true,
			},
		},
		computed: {
			elmClasses(){
				 let classes = []
				 
				 classes.push( 'BaseCheckbox--' + this.type )
				 
				 return classes
			},
			listeners(){
				const { input, ...listeners } = this.$listeners;
				return listeners;
			},
		},
		methods: {
			input( event ) {
				//if( event.target.type == 'number' ){
								
				this.$emit('input', event.target.value)
			},
		},
		created() {},
		mounted() {
			this.type = this.$refs.input.type
		},
	}
</script>

<style lang="less">
	@import (reference) "./base.less";

	.BaseCheckbox {
		.BaseElm;
		
		/*
		.BaseCheckbox__input {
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
		*/
	}
</style>
