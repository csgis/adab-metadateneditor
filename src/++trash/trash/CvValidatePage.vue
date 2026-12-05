<!-- 

	Was macht diese Componente?
	Wofür ist die Compoente da?
	
	Welche $props gibt es?
	
	Beispiel Code:
		<CvValidatePage></CvValidatePage>
	
	2019-06-08	init

-->

<template>
	<div class="CvValidatePage" :class="elmClasses">
		<div class="CvValidatePage__inner">
			
			<pre name="app.validatedData.isValid">{{app.validatedData.isValid}}</pre>
			<pre name="app.validatedData.countErrors">{{app.validatedData.countErrors}}</pre>
			
			<table>
				<tr>
					<td>•</td>
					<td v-for="(value, i) in app.validatedData.headerCols" :key="i" v-html="value"></td>
				</tr>
				<tr v-for="(row, j) in app.validatedData.bodyRows" :key="j" :class="{ 'background--lightRed' : !row.isValid }">
					<td>{{j}} {{row.isValid}}</td>
					<td v-for="(obj, i) in row.cells" :key="i" v-html="obj.value" :class="{ 'background--lightRed' : !obj.isValid }"></td>
				</tr>
			</table>
			
			<!--
			<div v-for="(row, rowIndex) in app.csvData.bodyRows" :key="rowIndex">
				<strong>{{rowIndex}}</strong>
				
				<table>
					<tr>
						<td>1</td>
						<td>2</td>
						<td v-for="(key, value) in row" :key="'r' + rowIndex + key" v-html="value"></td>
					</tr>
				</table>
				<pre name="">{{row}}</pre>
				
			</div>
			-->
			<hr/>
			<div class="grid grid--cols-2">
				<pre name="app.csvData">{{app.csvData}}</pre>
				<pre name="app.validatedData">{{app.validatedData}}</pre>
			</div>
			
		</div>
	</div>
</template>

<script>
	// @ is an alias to /src
	//import DevInfos from '@/components/DevInfos.vue'
	import { EventBus } from '@/event-bus.js'

	export default {
		name: 'CvValidatePage',
		components: {},
		mixins: [],
		props: {
			//imageObject: [Object, Boolean],
			//text: [String],
		},
		data() {
			return {}
		},
		watch: {
			someVar: {
				handler: function( to, from ) {
				},
				deep: true,
			}
		},
		computed: {
			app() {
				return this.$root.$children[0]
			},
			elmClasses(){
				let classes = []
				
				//classes.push('new_class')
				
				return classes
			},
		},
		methods: {
			handleScroll(){
				console.log('scrolled')
			}
		},
		created() {
			//window.addEventListener('scroll', this.handleScroll);
		},
		mounted() {},
		destroyed () {
   			//window.removeEventListener('scroll', this.handleScroll);
 		},
	}
</script>

<style lang="less">
	@import "../less/vars.less";
	@import (reference) "../less/mixins.less";
	@import (reference) "../less/atoms.less";
	
	.CvValidatePage {
		display: flex;
		flex-direction: row;
		width: 100%;
		
		table { 
			border: 1px solid black;
			border-collapse: collapse; 
			//width: 100%;
		}
		td {
			border: 1px solid black; 			
		}
		
	}
	
	@media @mediaQueries[xs] {}
	@media @mediaQueries[sm] {}
	@media @mediaQueries[md] {}
	@media @mediaQueries[dt] {}
	@media @mediaQueries[lg] {}
	@media @mediaQueries[xl] {}
</style>
