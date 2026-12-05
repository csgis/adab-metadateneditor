<!-- 

	Was macht diese Componente?
	Wofür ist die Compoente da?
	
	Welche $props gibt es?
	
	Beispiel Code:
		<Dummy></Dummy>
	
	2019-06-08	init

-->

<template>
	<div class="CvSheet maxWidth maxWidth--page background background--white" :class="elmClasses">
		<div class="CvSheet__inner">
			
			<!--
			<div class="grid grid--cols-3 vhSpace vhSpace--default">
				<pre name="...bodyRows.length">{{app.validatedData.bodyRows.length}}</pre>
				<pre name="...currentActiveTabIndex">{{tabsHeader.currentActiveTabIndex}}</pre>
				<input v-model.number="tabsHeader.currentPageIndex" type="number" /> 
			</div>
			-->
			
			<div class="CvSheet__header background background--lightGrey">
				<div class="CvSheet__title flex flex--spaceBetween vhSpace vhSpace--medium font font--sizeBig">
					<span>{{app.currentFilename}}</span>
					<a @click="app.reset()">×</a>
				</div>				
			</div>
			
			<div class="CvSheet__body vSpace vSpace--medium">
				<div class="CvSheet__datasetRow flex hSpace hSpace--medium" 
					 v-for="(dataset, datasetIndex) in _.get(activeDataset, 'cells')" 
					 :key="datasetIndex"
					 :class="{
						 'CvSheet__datasetRow--isHidden'  : (app.showErrorsOnly && dataset.isValid),
						 'CvSheet__datasetRow--isValid'   : dataset.isValid,
						 'CvSheet__datasetRow--isInvalid' : !dataset.isValid,
					 }">
					 	<div class="CvSheet__datasetRowLeft">
							<div class="CvSheet__datasetLabel vSpace vSpace--default font font--sizeSmall">
								{{dataset.key}}
							</div>
							<div class="CvSheet__datasetFormElm">
								<!-- thesauriRules werden als select abgebildet -->
								<template v-if="thesauriRules.includes( dataset.rule )">
									<CvSelect 
										@input="app.doChangeInputDatasetAndRevalidate($event, tabsHeader.currentActiveTabIndex, datasetIndex, dataset)" 
										:rule="dataset.rule" 
										:value="dataset.value"
									></CvSelect>
								</template>
								<!-- alle anderen Werte werden als input abgebildet -->
								<template v-else>
									<CvInput 
										@input="app.doChangeInputDatasetAndRevalidate($event, tabsHeader.currentActiveTabIndex, datasetIndex, dataset)" 
										:rule="dataset.rule" 
										:value="dataset.value"
									></CvInput>
								</template>
							</div>
						</div>
						<div class="CvSheet__datasetRowRight" v-if="!dataset.isValid">
							<div class="CvSheet__errorMsg font font--sizeSmall color--darkRed vSpace vSpace--default">
								<div class="CvSheet__errorMsgTitle font font--bold">
									{{ getRuleErrorMessage( dataset.rule )[0] }}
									<br/>
								</div>
								<div class="CvSheet__errorMsgText" v-if="getRuleErrorMessage( dataset.rule )[1]">
									Beispiel: {{ getRuleErrorMessage( dataset.rule )[1] }}
								</div>
							</div>
						</div>
				</div>
				<br /><br />
				
				<div class="CvSheet__debug" v-if="app.isDevEnv">
					<pre name="app.emptyDocument">{{app.emptyDocument}}</pre>
					<div class="grid grid--cols-2">
						<pre name="app.inputData">{{app.inputData}}</pre>
						<pre name="app.validatedData">{{app.validatedData}}</pre>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
	// @ is an alias to /src
	import { EventBus } from '@/event-bus.js'
	import CvSelect from '@/components/CvSelect.vue'
	import CvInput from '@/components/CvInput.vue'
	
	export default {
		name: 'CvSheet',
		components: {
			CvSelect,
			CvInput,
		},
		mixins: [],
		props: {
			//imageObject: [Object, Boolean],
			//text: [String],
		},
		data() {
			return {
				tabsHeader : {
					currentPageIndex : 0,
					tabsPerPage : 10,
					currentActiveTabIndex : 0,
				},
				thesauriRules : [ // diese regeln mit einem <select> dargestellt
					'classificationThes',
					'formPlanumThes',
					'DateThes',
					'MaterialThes',
					'VorgangsThes',
					'CategoryThes',
					'ProbenThes',
					'FormProfilThes',
					'classificationThes_v2',
					'DateThes_v2',
					'MaterialThes_v2',
					'VorgangsThes_v2',
					'CategoryThes_v2',
					'ProbenThes_v2',
					
					'PartiThes',
					'PartiThes_v2',
					'warenartThes',
					'warenartThes_v2',
				]
			}
		},
		watch: {
			'tabsHeader.currentActiveTabIndex': { 
				handler: function( to, from ) {
					this.app.currentDatasetIndex = to
				},
				deep: true,
			},
			'app.currentFilename': { // reset tabs if doc changes
				handler: function( to, from ) {
					this.tabsHeader.currentPageIndex = 0
					this.tabsHeader.currentActiveTabIndex = 0
				},
				deep: true,
			},
			'app.validatedData.countErrors': { // reset tabs if doc changes
				handler: function( to, from ) {
					//console.log('to:', to)
					//if( to === 0 ) this.app.showErrorsOnly = false
				},
				deep: true,
			},
			'app.showErrorsOnly': { // make sure that there is a visible active tab
				handler: function( to, from ) {
					if( to ){
						const currentActiveTabIndex = this.tabsHeader.currentActiveTabIndex
						const activeTabIsVisible    = !this.tabs[currentActiveTabIndex].isValid
						let firstInvalidTabIndex    = -1
						
						this.tabs.forEach((item, index)=>{
							console.log(index, item.isValid)
							if( !item.isValid && firstInvalidTabIndex < 0 ) firstInvalidTabIndex = index
						})
						
						console.log('showErrorsOnly:', to)
						console.log('currentActiveTabIndex:', currentActiveTabIndex)
						console.log('activeTabIsVisible:', activeTabIsVisible)
						console.log('firstInvalidTabIndex:', firstInvalidTabIndex)
						
						// wenn es keine sichtbaren aktiven tab gab wird hier der erste invalide verwendet
						if( !activeTabIsVisible ){
							this.tabsHeader.currentActiveTabIndex = firstInvalidTabIndex
						}
					}
				},
				deep: true,
			},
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
			tabsTrackStyles(){
				const styles = {}
				
				styles.transform = 'translateX(-' + (this.tabsHeader.currentPageIndex * 100) + '%)'
				
				return styles
			},
			isFirstTabsPage(){
				if( this.tabsHeader.currentPageIndex < 1 ){
					return true
				}else{
					return false
				}
			},
			isLastTabsPage(){
				if( (this.tabsHeader.currentPageIndex + 1) * this.tabsHeader.tabsPerPage >= this.app.validatedData.bodyRows.length ){
					return true
				}else{
					return false
				}
			},
			activeDataset(){
				return this.app.validatedData.bodyRows[ this.tabsHeader.currentActiveTabIndex ]
			},
			tabs(){
				const tabs     = []
				const datasets = this.app.validatedData.bodyRows
				
				this._.forEach( datasets, dataset=>{
					tabs.push({
						isValid : dataset.isValid
					})
				})
				
				return tabs
			},
		},
		methods: {
			isDatasetRowVisible( dataset ){
				const isValid = dataset.isValid
				
				if( this.app.showErrorsOnly ){					
					return !isValid
				}else{
					return true					
				}
			},
			gotoTabsPage( newIndex ){
				this.tabsHeader.currentPageIndex = this.tabsHeader.currentPageIndex + newIndex
			},
			doActivateTab( tabIndex ){
				this.tabsHeader.currentActiveTabIndex = tabIndex
			},
			
			/*
			// wenn ein datensatz geändert wurde:
			// 1. ändere die daten in app.inputData
			// 2. validiere app.inputData zu app.validatedData 
			onChangeDataset( newValue, bodyRowIndex, cellIndex, dataset, debugLog = false ){
				const inputValue = this._.get( this.app.inputData, 'bodyRows['+bodyRowIndex+'].cells')
				
				if( debugLog ){
					console.group('onChangeDataset()')
					console.log('bodyRowIndex:', bodyRowIndex)
					console.log('   cellIndex:', cellIndex)
					console.log('     dataset:', dataset)
					console.log('         key:', dataset.key)
					console.log('    newValue:', newValue)
					console.log('------------')
				}
				
				// find cell in inputData and set the new value				
				this._.forEach( this.app.inputData.bodyRows[bodyRowIndex].cells, (cell)=>{
					if( cell.key == dataset.key ) cell.value = newValue
				})
				
				if( debugLog ) console.groupEnd()
				
				//this._.set( this.app.inputData, 'bodyRows['+bodyRowIndex+'].cells['+cellIndex+'].value', newValue )
				
				this.app.doCreateValidatedData()
			},
			*/
			getRuleErrorMessage( ruleName ){
				const msgTitle = this.app.rules[ruleName].msgTitle
				const msgText = this.app.rules[ruleName].msgText
				const testFor = this.app.rules[ruleName].testFor
				return [
					msgTitle,
					msgText,
					testFor,
				]
			},
		},
		created() {},
		mounted() {
			EventBus.$on('changeCurrentDatasetIndex', (newIndex)=>{
				this.tabsHeader.currentActiveTabIndex = newIndex
			})
		},
		destroyed () {},
	}
</script>

<style lang="less">
	@import (reference) "../less/vars.less";
	@import (reference) "../less/mixins.less";
	@import (reference) "../less/atoms.less";
	
	.CvSheet {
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
	.CvSheet__inner {
		flex-grow: 1;
		max-width: 100%;
	}
	
	@tabsActiveBorderColor   : lighten( black, 55 );
	@tabsInActiveBorderColor : lighten( black, 75 );
	
	.CvSheet__header {}
	.CvSheet__title {
		span {
			opacity: 0.75;
			text-overflow: ellipsis;
			overflow: hidden;
			max-width: calc( 100% - 1em );
		}
	}
	.CvSheet__debug {
		[showBorders2] & { display: block; }
		display: none;
		
		& > * {
			min-width: 0;
			min-height: 0;
		}
	}
	
	.CvSheet__tabSpacerBefore {
		border-bottom: 1px solid @tabsActiveBorderColor;
		width: @spacings[medium];
		flex-shrink: 0;
	}
	.CvSheet__tabSpacerAfter {
		border-bottom: 1px solid @tabsActiveBorderColor;
		width: 5em;		
		flex-shrink: 0;
	}
	.CvSheet__tabs {
		//outline: 1px solid fade(red, 15);
		position: relative;
		flex-grow: 1;		
		overflow: hidden;
		user-select: none;
	}
	.CvSheet__tabsTrack {
		display: flex;
		transition: all 0.2s ease;
		//overflow: hidden;
	}
	.CvSheet__tab {
		position: relative;
		width: calc( 10% + 1px );
		padding: 0.5em;
		margin-right: -1px;
		flex-shrink: 0;
		flex-grow: 0;
		
		transition: all 0.05s ease;		
		border-top-left-radius: 0.25em;
		border-top-right-radius: 0.25em;
		text-align: center;
		user-select: none;
		color: inherit;
		
		border-top   : 1px solid @tabsInActiveBorderColor;
		border-left  : 1px solid @tabsInActiveBorderColor;
		border-right : 1px solid @tabsInActiveBorderColor;
		border-bottom: 1px solid @tabsActiveBorderColor;
		
		// last tab in the row
		&:nth-child(10n) {
			//border-left: none;
			margin-left: -1px;
			z-index: 1;
		}
		&:nth-child(10n) + & {
			margin-left: 1px;
		}
		
		&Label {
			display: block;			
			color: @tabsInActiveBorderColor;
		}
		&--isActive &Label { 
			color: @tabsActiveBorderColor;			
		}
		&:hover &Label { 
			opacity: 1; 
		}
		
		&--isInactive {
			background-color: darken( white, 5 );
			
			&:hover {
				background-color: white;				
			}
		}
		&--isInactive {
			background-color: darken( white, 5 );
		}
		&--isActive { 
			background-color: white;
			border-color: @tabsActiveBorderColor;
			border-bottom: 1px solid transparent; 
			z-index: 2;
		}
		&--isHidden {
			display: none;
		}
		
		&--isInvalid { // red dot
			&::after {
				position: absolute;
				top: 50%; right: 15%;
				height: 0.4em;
				width: 0.4em;
				transform: translateY(-50%);
				
				border-radius: 50%;
				background-color: @swatches[darkRed];
				content: "";
			}
		}
	}
	.CvSheet__tabSpacer {
		flex-grow: 1;
		border-bottom: 1px solid @tabsActiveBorderColor;
	}
	.CvSheet__tabsNav {
		position: absolute;
		top: 0; right: @spacings[medium];
		display: flex;
		justify-content: center;
		align-items: center;
		margin-left: 1em;
		transition: all 0.1s ease;
		font-size: 0.65em;
		line-height: 1em;
		
		&Btn {
			transition: inherit;
			border: 1px solid @tabsActiveBorderColor;
			display: inline-flex;
			padding: 0.65em;
			user-select: none;
			color: inherit;
			background-color: white;
		}
		&Btn:first-child {
			margin-right: -1px;
		}
		&Btn--isDisabled {
			opacity: 0.75;
			color: @tabsInActiveBorderColor;
			pointer-events: none;
			border-color: currentColor;
			background-color: transparent;
		}
	}
	
	.CvSheet__body {		
		padding-bottom: 0 !important;
	}
	
	.CvSheet__datasetRow {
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
		
		&Left { width: 60%; padding-right: 0.5em; flex-shrink: 0; }
		&Right { flex-grow: 1; padding-left: 0.5em; }
		/*
		&Label {
			padding-bottom: 0.5em;
			line-height: 1em;
			opacity: 0.75;
		}
		*/
		&--isInvalid .CvSheet__datasetLabel {
			.font--bold;
			color: @swatches[darkRed];
			//color: green;
		}
	}
	
	.CvSheet__errorMsg {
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
