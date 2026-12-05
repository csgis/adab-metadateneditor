<!-- 

	Changelog
		2020-09-02	init

-->

<template>
	<div class="MhFormTests" :class="elmClasses">
		
		<strong>MhFormTests</strong><hr /><br />
		
		<div>
			<strong>Events</strong><hr />
			@change : returns the native event<br />
			@input : returns the changed value as string. returns array for multiple="true"<br />
			<br /><br />
		</div>
		
		<div class="MhFormTests__example">
			<div class="MhFormTests__exampleHeader">
				<strong>BaseSelect with emtpy value and label</strong><br/>
			</div>
			<div class="MhFormTests__exampleBody">
				<div class="">
					<textarea class="MhFormTests__exampleCode" v-model="code1"></textarea>
				</div>
				<div class="">
					<BaseSelect 
						:value="''"
						:label="'Choose ...'"
						:options="[
							'Mario',
							'Heiko',
							'Silvio'
						]"
						@input="input1"
						@change="change1"
					></BaseSelect>
				</div>
			</div>
		</div>
		<div class="MhFormTests__example">
			<div class="MhFormTests__exampleHeader">
				<strong>BaseSelect with value</strong><br/>
			</div>
			<div class="MhFormTests__exampleBody">
				<div class="">
					<textarea class="MhFormTests__exampleCode" v-model="code2"></textarea>
				</div>
				<div class="">
					<BaseSelect 
						:value="'Mario'"
						:label="'Choose ...'"
						:options="[
							'Mario',
							'Heiko',
							'Silvio'
						]"
						@input="input2"
						@change="change2"
					></BaseSelect>
				</div>
			</div>
		</div>
		<div class="MhFormTests__example">
			<div class="MhFormTests__exampleHeader">
				<strong>BaseSelect multiple with two values</strong><br/>
			</div>
			<div class="MhFormTests__exampleBody">
				<div class="">
					<textarea class="MhFormTests__exampleCode" v-model="code3"></textarea>
				</div>
				<div class="">
					<BaseSelect 
						:value="['Mario', 'Heiko']"
						:label="'Choose ...'"
						:multiple="true"
						:options="[
							'Mario',
							'Heiko',
							'Silvio'
						]"
						@input="input3"
						@change="change3"
					></BaseSelect>
				</div>
			</div>
		</div>
		<div class="MhFormTests__example">
			<div class="MhFormTests__exampleHeader">
				<strong>BaseSelect multiple with one valid value and one invalid</strong><br/>
			</div>
			<div class="MhFormTests__exampleBody">
				<div class="">
					<textarea class="MhFormTests__exampleCode" v-model="code4"></textarea>
				</div>
				<div class="">
					<BaseSelect 
						:value="['Mario', 'Philipp']"
						:label="'Choose ...'"
						:multiple="true"
						:options="[
							'Mario',
							'Heiko',
							'Silvio'
						]"
						@input="input4"
						@change="change4"
					></BaseSelect>
				</div>
			</div>
		</div>

	</div>
</template>

<script>
	// @ is an alias to /src
	//import { EventBus } from '@/event-bus.js'
	import BaseSelect from '@/components/MhForm/BaseSelect.vue'

	export default {
		name: 'MhFormTests',
		components: {
			BaseSelect,
		},
		mixins: [],
		props: {},
		data() {
			return {
				code1 : [
					`<BaseSelect`,
					`	:value="''"`,
					`	:label="'Choose ...'"`,
					`	:options="[`,
					`		"Mario",`,
					`		"Heiko",`,
					`		"Silvio",`,
					`	]"`,
					`	@input="input1"`,
					`	@change="change1"`,						
					`></BaseSelect>`,
				].join('\n'),
				code2 : [
					`<BaseSelect`,
					`	:value="'Mario'"`,
					`	:label="'Choose ...'"`,
					`	:options="[`,
					`		"Mario",`,
					`		"Heiko",`,
					`		"Silvio",`,
					`	]"`,
					`	@input="input2"`,
					`	@change="change2"`,
					`></BaseSelect>`,
				].join('\n'),
				code3 : [
					`<BaseSelect`,
					`	:value="['Mario', 'Heiko']"`,
					`	:label="'Choose ...'"`,
					`	:multiple="true"`,
					`	:options="[`,
					`		"Mario",`,
					`		"Heiko",`,
					`		"Silvio",`,
					`	]"`,
					`	@input="input3"`,
					`	@change="change3"`,
					`></BaseSelect>`,
				].join('\n'),
				code4 : [
					`<BaseSelect`,
					`	:value="['Mario', 'Philipp']"`,
					`	:label="'Choose ...'"`,
					`	:multiple="true"`,
					`	:options="[`,
					`		"Mario",`,
					`		"Heiko",`,
					`		"Silvio",`,
					`	]"`,
					`	@input="input4"`,
					`	@change="change4"`,
					`></BaseSelect>`,
				].join('\n'),
			}
		},
		watch: {},
		computed: {
			elmClasses(){
				const classes = []
				 
				return classes
			},
		},
		methods: {
			change1( e ){
				console.log('change1:', e)
				return true
			},
			change2( e ){
				console.log('change2:', e)
				return true
			},
			change3( e ){
				console.log('change3:', e)
				return true
			},
			change4( e ){
				console.log('change4:', e)
				return true
			},
			input1( value ){
				console.log('input1:', value)
				return true
			},
			input2( value ){
				console.log('input2:', value)
				return true
			},
			input3( value ){
				console.log('input3:', value)
				return true
			},
			input4( value ){
				console.log('input4:', value)
				return true
			},
		},
		created() {},
		mounted() {},
	}
</script>

<style lang="less">
	.MhFormTests {
		display: none;
		
		position: fixed;
		top: 0; left: 0; right: 0; bottom: 0;
		padding: 1em;
		z-index: 1;
		background-color: white;
		overflow: auto;
		
		&__example {
			//outline: 1px solid red;
			padding-bottom: 2em;
			overflow: hidden;
		}
		&__exampleHeader {
			padding-bottom: 0.5em;
		}
		&__exampleBody {
			//& > * { outline: 1px solid blue; }
			
			display: grid;
			grid-template-columns: 1fr 1fr;
			grid-gap: 1em;
		}
		&__exampleCode {
			width: 100%;
			min-height: 15em;
			white-space: pre;
			tab-size: 4;
			font-family: monospace;
			font-size: 13px;
			padding: 0.5em;
			background-color: fade(black, 75);
			color: fade(white, 95);
		}
	}
</style>
