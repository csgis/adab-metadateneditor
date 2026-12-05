import Vue from 'vue'
import Router from 'vue-router'
import HomeView from './views/HomeView.vue'

Vue.use(Router)

export default new Router({
	base: process.env.BASE_URL,
	mode: 'history',
	linkActiveClass : 'routerLink--active',
	linkExactActiveClass : 'routerLink--exactActive',
	routes: [
		{
			path: '/',
			name: 'HomeView',
			component: HomeView,
			pathToRegexpOptions: { strict: true },
		},
		{
			path: "/edit", 
			name: 'EditView',
			pathToRegexpOptions: { strict: true },
			component: () =>
				import ( /* webpackChunkName: "MhImageExampleView" */ './views/EditView.vue')			
		},
	]
})
