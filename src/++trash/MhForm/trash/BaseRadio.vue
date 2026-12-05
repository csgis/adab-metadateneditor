<!-- 

	Die Componente dient als transparent Wrapper für alle Input Elemente
	
	Props:
		value	String 	Wird als value des Inputs verwendet
		label 	String 	Wird vor dem Input angezeigt
	
	Markup:
		<BaseRadio
			name="yourGroupName"
			@change="myFunction( $event.target.value )"
			:value="true"
		></BaseRadio>
	
	Changelog
		2020-07-27	init

-->

<template>
	<label class="BaseRadio" :class="elmClasses">
		<input
			ref="input"
			class="BaseRadio__input"
			type="radio"
		  	:value="value"
		  	v-bind="$attrs"
		  	v-on="listeners"
		  	@input="input"
		/>
		<span class="BaseRadio__label">{{ label }}</span>
	</label>
</template>

<script>
	// @ is an alias to /src
	//import DevInfos from '@/components/DevInfos.vue'
	//import { EventBus } from '@/event-bus.js'

	export default {
		name: 'BaseRadio',
		components: {},
		mixins: [],
		props: ['value', 'label'],
		data() {
			return {
				type : 'radio',
			}
		},
		watch: {},
		computed: {
			elmClasses(){
				 let classes = []
				 
				 classes.push( 'BaseRadio--' + this.type )
				 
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

	.BaseRadio {
		.BaseElm;
		
		/*
		.BaseRadio__input {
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
