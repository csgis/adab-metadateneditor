<!-- 

	Was macht diese Componente?
	Wofür ist die Compoente da?
	
	Welche $props gibt es?
	
	Beispiel Code:
		<Dummy></Dummy>
	
	2019-06-08	init

-->

<template>
	<div class="CvSidebar background background--white sticky" :class="elmClasses">		
		<div class="CvSidebar__inner">
			
			<!-- header mit logo -->
			<div class="CvSidebar__header hSpace hSpace--medium">
				<router-link class="CvSidebar__headerLink block" :to="{ name: 'HomeView' }">
					Baden-Württemberg<br />
					Landesamt für Denkmalpflege
					<span class="CvSidebar__headerLogo block"></span>
				</router-link>
				<div class="CvSidebar__hr background background--middleGrey"></div>				
			</div>
			
			<!-- body mit contextbased content -->
			<div class="CvSidebar__body hSpace hSpace--medium">
				
				<!--
				<pre name="app.doc.isValid()" v-if="app.doc">{{app.doc.isValid()}}</pre>
				<pre name="app.doc.countDatasets()" v-if="app.doc">{{app.doc.countDatasets()}}</pre>
				<pre name="app.doc.countInvalidDatasets()" v-if="app.doc">{{app.doc.countInvalidDatasets()}}</pre>
				<pre name="$route.name">{{$route.name}}</pre>
				-->
				
				<!-- download buttons -->
				<template v-if="app.doc && app.doc.isValid() && $route.name == 'EditView'">
					<div class="CvSidebar__download vSpace vSpace--medium">
						<div class="CvSidebar__downloadText">
							<div class="color color--darkGreen font font--bold">Download</div>
							<div class="color XXcolor--darkGreen font font--sizeSmall">
								<br/>
								Es wurden alle Felder erfolgreich korrigiert.
								Die Daten können nun heruntergeladen werden.
								<br/>
								<br/>
							</div>
							<BaseButton
								class="BaseButton--downloadBtn CvSidebar__downloadBtn"
								tag="a"
								label="Download als CSV Tabelle"
								@click.native="app.doDownloadCsv()"
							></BaseButton>
						</div>					
					</div>
				</template>
				<!-- progressBar für validierungs status -->
				<template v-if="app.doc && !app.doc.isValid() && $route.name == 'EditView'">
					<div class="CvSidebar__progress vSpace vSpace--medium" v-if="app.doc">
						<div class="CvSidebar__progressText">
							<div class="color color--grey">Zu bearbeitende Felder</div>
							<div class="color font XXfont--bold font--sizeBig"
							     :class="{
									 'color--darkRed'   : !app.doc.isValid(),
									 'color--darkGreen' : app.doc.isValid(),
								 }">
								{{app.doc.countInvalidDatasets()}}
							</div>
						</div>
						<div class="CvSidebar__progressBar">
							<div class="CvSidebar__progressBarDone"></div>
							<div class="CvSidebar__progressBarTodo" :style="progressBarTodoStyles"></div>
						</div>
					</div>
				</template>
				<!-- Link zu Modal "Tabellenansicht" -->
				<template v-if="1==2">
					<div class="CvSidebar__hr background background--middleGrey"></div>				
					<br />
					<a @click="app.showTableModal = true">Tabellenansicht</a>
				</template>
				
			</div>
			
			<!-- Footer mit Hilfe- und Impressums-Links -->
			<div class="CvSidebar__footer hSpace hSpace--medium">				
				<div class="CvSidebar__hr background background--middleGrey"></div>
				<div class="CvSidebar__footerInner">
					<a class="CvSidebar__footerLink" @click="app.showImprintModal = true">Impressum</a>
				</div>
			</div>
		
		</div>
	</div>
</template>

<script>
	// @ is an alias to /src
	import { EventBus } from '@/event-bus.js'
	//import BaseButton from '@/components/MhForm/BaseButton.vue'
	import BaseButton from '@/components/MhForm/v1/BaseButton.vue'
	
	export default {
		name: 'CvSidebar',
		components: {
			BaseButton,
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
			elmClasses(){
				let classes = []
				
				//classes.push('new_class')
				
				return classes
			},
			progressBarTodoStyles(){
				let styles = {}
				
				const width = (this.app.doc.countInvalidDatasets() / this.app.doc.countDatasets() ) * 100
				
				if( this._.isNumber( width ) ) styles.width = width + '%'
				
				return styles
			}
		},
		methods: {},
		created() {},
		mounted() {},
		destroyed () {},
	}
</script>

<style lang="less">
	@import "../less/vars.less";
	@import (reference) "../less/mixins.less";
	@import (reference) "../less/atoms.less";
	
	.CvSidebar {
		.relative;
		//.outline( red );
		
		max-height: 100vh;		
		max-width: 100%;
		min-width: 0;
		box-shadow: 0 0 1em 0.5em fade(black, 10);
	}
	.CvSidebar__inner {
		//& > * { outline: 1px solid red; }
		
		display: flex;
		flex-direction: column;
		height: 100vh;
	}
	.CvSidebar__header {
		position: relative;
		flex-shrink: 0;
		
		&Link {
			//outline: 1px solid red;
			position: relative;
			padding-bottom: 25%;
			color: transparent;
			margin: 2em 0;
			cursor: pointer;
		}
		&Logo {
			position: absolute;
			top: 0; left: 0; right: 0; bottom: 0;
			background-image: url('../assets/images/logo.png');
			background-repeat: no-repeat;
			background-position: top center;
			background-size: contain;
		}
	}
	.CvSidebar__body {
		flex-grow: 1;
		overflow-x: hidden;
		overflow-y: auto;
	}
	.CvSidebar__footer {
		position: relative;
		flex-shrink: 0;
		
		&Inner {
			display: flex;
			justify-content: center;			
		}
		
		&Link {
			padding: 1.5em 1em;
			color: inherit;
			text-decoration: none;
			transition: all 0.1s ease;
			opacity: 0.5;
		}
		&Link:hover {
			opacity: 0.85;
		}
	}
	.CvSidebar__hr {
		height: 1px;
	}
	
	.CvSidebar__downloadBtn {
		margin-bottom: 0.5em;
	}
	
	.CvSidebar__debug {
		[showBorders1] & { display: block; }
		display: none;
		background-color: fade( yellow, 50 );
		padding: 0.5em;
		margin-top: 1em;
	}
	
	.CvSidebar__progress {
		&Text {
			display: flex;
			justify-content: space-between;
			padding-bottom: 0.5em;
		}
		
		&Bar {
			display: flex;
			height: 0.8em;
			border-radius: 0.3em;
			overflow: hidden;
			background-color: fade( @swatches[darkRed], 70 );
		}
		&BarDone {
			height: inherit;
			flex-grow: 1;
			
			transition: all 0.1s ease;
			border: 1px solid @swatches[green];
			border-top-left-radius: inherit;
			border-bottom-left-radius: inherit;
			border-top-right-radius: inherit;
			border-bottom-right-radius: inherit;
			background-color: @swatches[lightGreen];
		}
		&BarTodo {
			height: inherit;
			
			transition: all 0.1s ease;
			/*
			border: 1px solid @swatches[red];			
			margin-right: -3px;
			border-top-right-radius: inherit;
			border-bottom-right-radius: inherit;
			background-color: @swatches[lightRed];
			*/
		}
	}
	.CvSidebar__selectedScheme {
		&Text {
			display: flex;
			justify-content: space-between;
			padding-bottom: 0.5em;
		}
	}
	.CvSidebar__filters {
		&Text {
			display: flex;
			justify-content: space-between;
			padding-bottom: 0.5em;
			align-items: flex-start;
			//line-height: 1em;
		}
		
		&InputWrapper {
			display: block;			
		}
	}
	
	@media @mediaQueries[xs] {}
	@media @mediaQueries[sm] {}
	@media @mediaQueries[md] {}
	@media @mediaQueries[dt] {}
	@media @mediaQueries[lg] {}
	@media @mediaQueries[xl] {}
</style>
