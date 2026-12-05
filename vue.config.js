// const path = require('path');
// outputDir: path.resolve(__dirname, '../priv/static'),

console.log( 'NODE_ENV: ' + process.env.NODE_ENV )

module.exports = {
	// GitHub Pages serves the app below /adab-metadateneditor/, see npm run build:ghpages
	publicPath: process.env.PUBLIC_PATH || '/',
	outputDir: process.env.OUTPUT_DIR || './dist',
	assetsDir: 'assets',
	productionSourceMap: true,
	parallel: undefined,
	css: {
		extract: process.env.NODE_ENV !== 'development',
		sourceMap: true,
	},
	indexPath: 'index.html',	// cant be index.* to get htaccess rules working
	filenameHashing: true,
	lintOnSave: 'error',
	configureWebpack: {
		// vue-loader 15 imports a default export from each <style> block that
		// vue-style-loader does not provide; harmless, styles are injected anyway
		ignoreWarnings: [ /export 'default' \(imported as 'style\d+'\) was not found/ ],
	},
	devServer: {
		port: 3000,
		//proxy: 'http://abtei-st-stephan.local:8080',
		client: {
			overlay: {
				warnings: true,
				errors: true,
			},
		},
	},
	// taken from https://stackoverflow.com/a/61394862
	// this keeps the whitespaces in textareas (used for code examples)
	/*
	chainWebpack: config => {
		config.module
			.rule("vue")
			.use("vue-loader")
			.loader("vue-loader")
			.tap(options => {
				// modify the options...
				options.compilerOptions.preserveWhitespace = true;
				options.compilerOptions.whitespace = 'preserve';
				return options;
			}
		);
	},
	*/
}
