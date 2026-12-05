<!--

	Die Componente dient als transparent Wrapper für Select Elemente

	Props:

		value		String	Wird als value des Selects verwendet
		label		String	Erste Zeile im <select> z.B. "Bitte wählen ..."
		options		Array	Werden als <option> verwendet


	Markup:

		<BaseSelect
			:value="'Heiko'"
			:label="'Choose ...'"
			:options="[
				'Mario',
				'Heiko',
				'Silvio'
			]"
			@change="valueChanged( $event )"
		></BaseSelect>

		<BaseSelect
			:value="'heiko'"
			:label="'Choose ...'"
			:multiple="true"
			❌:options="[
				{ label : 'Mario',  value : "mario" },
				{ label : 'Heiko',  value : "heiko" },
				{ label : 'Silvio', value : "silvio" },
			]"
			@change="valueChanged( $event )"
		></BaseSelect>

	Changelog
		2020-09-02	refactored, added multiple
		2020-08-07	removed label
		2019-06-13	init

-->

<template>
	<div class="BaseSelect" :class="elmClasses">
		<select
			ref="selectElm"
			class="BaseSelect__select"
			:value="value"
			:multiple="multiple"
			v-model="model"
			XXXv-bind="$attrs"
			XXXv-on="listeners"
			@change="change"
			>
			<option
				class="BaseSelect__option BaseSelect__option--label"
				v-if="label && !multiple"
				value=""
				v-html="label"
				disabled 
				XXXselected
				>{{label}}</option>
			<option
				class="BaseSelect__option"
				v-for="(option, index) in options"
				:key="index"
				:value="option"
				v-html="option"
			></option>
		</select>
		<span class="BaseSelect__icon" v-if="!multiple"></span>
		<!--
		<br /><br /><pre name="BaseSelect.model">{{model}}</pre>
		-->
	</div>
</template>

<script>
	// @ is an alias to /src
	//import DevInfos from '@/components/DevInfos.vue'
	//import { EventBus } from '@/event-bus.js'

	export default {
		name: 'BaseSelect',
		components: {},
		mixins: [],
		props: {
    		value: {
      			type: [String, Number, Array, Boolean],
      			default: '',
    		},
    		label: {
      			type: [String, Boolean],
      			default: '',
    		},
    		multiple: {
      			type: [Boolean],
      			default: false,
    		},
    		options: {
      			type: [Array],
      			default: function(){ return [] },
    		},
    	},
		data() {
			return {
				model : null,
			}
		},
		watch: {},
		computed: {
			listeners() {
				const { change, ...listeners } = this.$listeners;
				return listeners;
			},
			elmClasses(){
				let classes = []

				if( this.multiple ) classes.push('BaseSelect--isMultiple')

				return classes
			},
		},
		methods: {
			change( event ) { // emit input (values only) and change (event)
				const returnValue = this._.isArray( this.model ) ? [...this.model] : this.model

				this.$emit('input', returnValue)
				this.$emit('change', event)
			},
		},
		created() {
			this.model = this.multiple ? this.value : this.value
			//this.model = { ...this.value }
		},
		mounted() {
			//const selectElm = this.$refs.selectElm
			//console.log('selectElm.value:', selectElm.value)
		},
	}
</script>

<style lang="less">
	@import (reference) "./vars.less";

	XXX.BaseSelect {
		position: relative;
		height: @selectElm[height];
		width: 100%;
		//padding-left: @selectElm[paddingLeft];

		background-color: @selectElm[backgroundColor];
		border-radius: @selectElm[borderRadius];
		border: @selectElm[border];
		color: inherit;
		cursor: pointer;

		&__select {
			max-width: 100%;
			width: 100%;
			height: 100%;
			text-indent: @selectElm[paddingLeft];
			cursor: pointer;

			border: none;
			outline: none;
			background-color: transparent;
			-webkit-appearance: none;
    		-moz-appearance: none;
    		appearance: none;
			font: inherit;
			color: inherit;
			padding: 0;
			margin: 0;
		}
		&__option {
			padding-left: @selectElm[paddingLeft];
			background-color: transparent;
			-webkit-appearance: none;
			-moz-appearance: none;
			appearance: none;
		}
		&__icon {
			//background-color: fade(red, 60);

			position: absolute;
			top: 0; right: 0;
			height: @selectElm[height];
			width: 2em;
			opacity: 0.6;
			color: currentColor;

			display: flex;
			justify-content: center;
			align-items: center;
			pointer-events: none;

			&::before {
				font-size: 0.65em;
				line-height: 1em;
				content: "▼";
			}
		}
	}
	XXX.BaseSelect:hover {
		border: @selectElm[hoverBorder];
		.BaseSelect__icon { opacity: 1; }
	}
	XXX.BaseSelect--isMultiple {
		padding: 0;
		min-height: @selectElm[multipleHeight];
		height: auto;

		.BaseSelect__option {
			height: @selectElm[height];
			display: flex;
			align-items: center;

			&:not(:first-child){ border-top: @selectElm[border]; }
		}
		.BaseSelect__option--label {
			display: none;
		}
	}
</style>
