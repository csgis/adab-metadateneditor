import Vue from 'vue'
import Router from 'vue-router'
import HomeView from './views/HomeView.vue'

Vue.use(Router)

export default new Router({
	base: '/',
	mode: 'history',
	linkActiveClass : 'routerLink--active',
	linkExactActiveClass : 'routerLink--exactActive',
	routes: [
		{
			path: '/',
			redirect: '/de/', // set root route language
		},
		{
			path: '/:lang/',
			name: 'HomeView',
			component: HomeView,
			pathToRegexpOptions: { strict: true },
		},
		{
			path: "/:lang/mhImageExample/", 
			name: 'MhImageExampleView',
			pathToRegexpOptions: { strict: true },
			component: () =>
				import ( /* webpackChunkName: "MhImageExampleView" */ './views/MhImageExampleView.vue')			
		},		
		{
			path: "*", 
			name: 'NotFoundView',
			component: () =>
				import ( /* webpackChunkName: "NotFoundView" */ './views/NotFoundView.vue')			
		},
	]
})
