<!-- 

	Die Componente dient als Transparent-Wrapper für alle Button Elemente
	
	Props:
		-
	
	Markup:
		<BaseButton
			class="BaseButton--cartNav"
			tag="a"
			:disabled="false"
			label="← Zurück zum Warenkorb"
			@click.native="$router.push({ name : 'CartView' })"
		></BaseButton>
	
	Changelog
		2020-08-08	vereinfacht
		2019-08-06	improvement: added new prop "tag" to render button as link or button aso. 
		2019-07-09	init

-->

<template>
	<div 
		class="BaseButton" 
		:class="elmClasses"
		v-bind="$attrs">
		<component :is="tag" class="BaseButton__inner" v-html="label" :disabled="disabled"></component>
		<div class="BaseButton__border"></div>
	</div>
</template>

<script>
	// @ is an alias to /src
	//import DevInfos from '@/components/DevInfos.vue'
	//import { EventBus } from '@/event-bus.js'

	export default {
		name: 'BaseButton',
		components: {},
		mixins: [],
		//props: ['type', 'label'],
		props: {
			label: {
				type: String,
				default: ''
			},
			tag: {
				type: String,
				default: 'button'
			},
			disabled: {
				type: Boolean,
				default: false
			},
		},
		data() {
			return {}
		},
		watch: {},
		computed: {
			elmClasses(){
				 const type = this.type
				 let classes = []
				 
				 if( type ) classes.push('BaseButton--' + this.type)
				 if( type && type == 'outlined'){
					  //classes.push('BaseButton--' + this.type)
				 }
				 if( type && type == 'solid'){
					 //classes.push('BaseButton--' + this.type)
				 }
				 if( this.disabled ){
					 classes.push('BaseButton--isDisabled')
				 }
				 
				 return classes
			},
			listeners(){
				const { input, ...listeners } = this.$listeners;
				return listeners;
			},
		},
		methods: {},
		created() {},
		mounted() {},
	}
</script>

<style lang="less">
	@import "../../less/vars.less";
	@import "../../less/mixins.less";
	
	.BaseButton {
		position: relative;
		display: flex;
		
		&:active {
			//.shadow--none;
			transform: translateY(0.1rem);
		}		
		
		button {
			background-color: transparent;		
			outline: none;
			color: inherit;
			white-space: nowrap;			
			overflow: hidden;
			border: 0px solid;
		}
		
		&__inner {
			padding-left: 0.5em;
			display: flex;
			//justify-content: center;
			align-items: center;
			flex-grow: 1;
			transition: inherit;
			//padding: 0.75rem 0.9rem;			
			font-weight: inherit;
			color: inherit;
			user-select: none;
		}
		&__border {
			position: absolute;
			top: 0; left: 0; right: 0; bottom: 0;
			pointer-events: none;
		}
	}
	.BaseButton--isDisabled {
		opacity: 0.75;
		pointer-events: none;
	}
	.BaseButton--loading {
		//opacity: 0.5;
		overflow: hidden;
		
		.BaseButton__inner {
			transform: translateY(100%);
		}
		
		.BaseButton__inner::before {
			position: absolute;
			top: 50%; left: 50%;
			content: "";
			height: 1em; width: 1em;
			transform: translateX(-50%) translateY(-250%);
			animation: BaseButtonSpin 1s linear infinite;
			
			clip-path: polygon(50% 0%, 50% 50%, 100% 50%, 100% 100%, 0 100%, 0 0);
			border: 2px solid currentColor;
			border-radius: 50%;
			//border-left-color: black; 
		}
		
		@keyframes BaseButtonSpin { 
			0% { 	transform: translateX(-50%) translateY(-250%); } 
			100% { 	transform: translateX(-50%) translateY(-250%) rotate(360deg); } 
		}
	}
</style>
