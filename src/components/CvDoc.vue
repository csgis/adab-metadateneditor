<!-- 

	Was macht diese Componente?
	Wofür ist die Compoente da?
	
	Welche $props gibt es?
	
	Beispiel Code:
		<Dummy></Dummy>
	
	2019-06-08	init

-->

<template>
	<div class="CvDoc maxWidth maxWidth--page background background--white" :class="elmClasses" v-if="doc">
		<div class="CvDoc__inner">
			
			<!--
			<pre>{{doc.get()}}</pre>
			<pre>{{doc.scheme.thesauri}}</pre>
			<pre>{{doc.getThesauri('landkreise')}}</pre>
			<pre>{{doc.getDatasets()}}</pre>
			-->
			
			<div class="CvDoc__header background background--lightGrey">
				<div class="CvDoc__headerTitle flex flex--spaceBetween vhSpace vhSpace--medium font font--sizeBig">
					<span>{{doc.getTitle()}}</span>
					<a @click="closeDoc()">×</a>
				</div>				
			</div>
			
			<div class="CvDoc__body">
				<div class="CvDoc__datasetRow flex hSpace hSpace--medium"
					 v-for="(dataset, datasetIndex) in doc.getDatasets()" 
					 :key="datasetIndex"
					 :class="{
						 'CvDoc__datasetRow--isHidden'  : (app.showErrorsOnly && dataset.isValid),
						 'CvDoc__datasetRow--isValid'   : dataset.isValid,
						 'CvDoc__datasetRow--isInvalid' : !dataset.isValid,
					 }">
					 	<div class="CvDoc__datasetRowLeft">
							<div class="CvDoc__datasetLabel vSpace vSpace--default font font--sizeSmall font--bold">
								{{dataset.title}}
							</div>
							<div class="CvDoc__datasetFormElm">
								
								<template v-if="dataset.gui.element == 'input'">
									<BaseText 
										:value="dataset.value"
										@input="app.doChangeDocData( dataset.key, $event )"
									></BaseText>
									<pre name="dataset.value" v-if="debugMode">{{dataset.value}}</pre>
								</template>
								
								<template v-if="dataset.gui.element == 'date'">
									<!--
									<BaseText 
										:value="dataset.value"
										@input="app.doChangeDocData( dataset.key, $event )"
									></BaseText>
									-->
									<BaseDate 
										:value="dataset.value"
										:format="'dd.mm.yyyy'"
										@input="app.doChangeDocData( dataset.key, $event )"
									></BaseDate>								
									<!--
									<BaseDate 
										:value="''"
										:format="'dd.mm.yyyy'"
										@input="app.doChangeDocData( dataset.key, $event )"
									></BaseDate>
									-->
									<pre name="dataset.value" v-if="debugMode">{{dataset.value}}</pre>
								</template>
								
								<template v-if="dataset.gui.element == 'select'">
									<BaseSelect
										:label="'Bitte wählen ...'"
										:value="dataset.value"
										:options="doc.getThesauri( dataset.gui.thesaurus( doc.get('data') ) )"
										@input="app.doChangeDocData( dataset.key, $event )"
									></BaseSelect>
									<pre name="dataset.value" v-if="debugMode">{{dataset.value}}</pre>
								</template>
								
								<template v-if="dataset.gui.element == 'multiselect'">
									<BaseSelect
										:label="'Bitte wählen ...'"
										:value="splitMultiValue( dataset.value, doc.getThesauri( dataset.gui.thesaurus( doc.get('data') ) ) )"
										:options="doc.getThesauri( dataset.gui.thesaurus( doc.get('data') ) )"
										:multiple="true"								
										@input="app.doChangeDocData( dataset.key, $event )"
									></BaseSelect>
									<pre name="dataset.value" v-if="debugMode">{{dataset.value}}</pre>
								</template>
								
								<template v-if="dataset.gui.element == 'textarea'">
									<BaseTextarea
										:value="dataset.value"
										@input="app.doChangeDocData( dataset.key, $event )"
									></BaseTextarea>
									<pre name="dataset.value" v-if="debugMode">{{dataset.value}}</pre>
								</template>								
							
							</div>
						</div>
						<div class="CvDoc__datasetRowRight" :class="{'color--darkGrey' : dataset.isValid, 'color--darkGrey' : !dataset.isValid}">
							<div class="CvDoc__datasetMsg font font--sizeSmall vSpace vSpace--default">
								<div class="CvDoc__datasetMsgTitle font XXXfont--bold" v-if="_.get(dataset, 'rule.msgTitle')">
									{{ _.get(dataset, 'rule.msgTitle') }}
									<br/>
								</div>
								<div class="CvDoc__datasetMsgText" v-if="dataset.rule.msgText">
									Beispiel: {{ _.get(dataset, 'rule.msgText') }}
								</div>
							</div>
						</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
	// @ is an alias to /src
	import { EventBus } from '@/event-bus.js'
	import BaseText from '@/components/MhForm/v1/BaseText.vue'
	import BaseDate from '@/components/MhForm/v1/BaseDate.vue'
	import BaseSelect from '@/components/MhForm/v1/BaseSelect.vue'
	import BaseTextarea from '@/components/MhForm/v1/BaseTextarea.vue'
	import splitMultiValue from '@/classes/splitMultiValue.js'
	
	export default {
		name: 'CvDoc',
		components: {
			BaseText,
			BaseDate,
			BaseSelect,
			BaseTextarea,
		},
		mixins: [],
		props: {},
		data() {
			return {}
		},
		watch: {},
		computed: {
			app() {
				return this.$root.$children[0]
			},
			doc() {
				return this.app.doc
			},
			elmClasses(){
				let classes = []
				
				//classes.push('new_class')
				
				return classes
			},
			debugMode(){
				return this.app.isDevEnv
			},
		},
		methods: {
			splitMultiValue,
			closeDoc(){ // reset doc and goto HomeView
				this.app.doc.resetData()
				this.$router.push({ name : 'HomeView' })
			},
		},
		created() {},
		mounted() {},
		destroyed () {},
	}
</script>

<style lang="less">
	@import (reference) "../less/vars.less";
	@import (reference) "../less/mixins.less";
	@import (reference) "../less/atoms.less";
	
	.CvDoc {
		display: flex;
		flex-direction: row;
		flex-grow: 1;
		width: 100%;
		margin: 0 auto;
		overflow: hidden;
		
		border: 1px solid fade( black, 40 );
		box-shadow: 0 0 1em 0em fade( black, 10 );
		border-top-left-radius: 0.25em;
		border-top-right-radius: 0.25em;
	}
	.CvDoc__inner {
		flex-grow: 1;
		max-width: 100%;
	}
	.CvDoc__header {
		border-bottom: 1px solid @swatches[middleGrey];
		
		&Title {
			span {
				opacity: 0.75;
				text-overflow: ellipsis;
				overflow: hidden;
				max-width: calc( 100% - 1em );
			}			
		}
		a {
			text-decoration: none; 
		}
	}
	.CvDoc__body {		
		padding-bottom: 0 !important;
	}

	.CvDoc__datasetRow {
		//& > * { outline: 1px solid fade(red, 25); }
		
		display: flex;
		border-bottom: 1px solid @swatches[middleGrey];
		padding-bottom: 1em;
		
		&--isHidden {
			display: none;
		}
		&--isInvalid {
			background-color: @swatches[lightRed];
			border-top: 1px solid @swatches[darkRed];		
			border-bottom: 1px solid @swatches[darkRed];
			margin-top: -1px;		
		}
		
		&Left {  width: 60%; padding-right: 0.5em; flex-shrink: 0; }
		&Right { flex-grow: 1; padding-left: 0.5em; }
		
		&--isInvalid .CvDoc__datasetLabel {
			color: @swatches[darkRed];
		}
	}
	.CvDoc__datasetMsg {
		&Title {
			padding-bottom: 0.5em;
			line-height: 1em;
		}
		&Text {}
	}
	
	@media @mediaQueries[xs] {}
	@media @mediaQueries[sm] {}
	@media @mediaQueries[md] {}
	@media @mediaQueries[dt] {}
	@media @mediaQueries[lg] {}
	@media @mediaQueries[xl] {}
</style>
