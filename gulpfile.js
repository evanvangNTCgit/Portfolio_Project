const gulp = require("gulp");
const webpack = require("webpack");
const webpackConfig = require("./webpack.config.js");

// Webpack bundles and minifies the JavaScript and CSS configured in webpack.config.js.
function build() {
	return new Promise((resolve, reject) => {
		webpack(webpackConfig, (error, stats) => {
			if (error) {
				reject(error);
				return;
			}

			if (stats.hasErrors()) {
				reject(new Error(stats.toString({ all: false, errors: true, warnings: true })));
				return;
			}

			console.log(stats.toString({ colors: true, assets: true, chunks: false, modules: false }));
			resolve();
		});
	});
}

function watchFiles() {
	return gulp.watch(
		["exports/**/*.js", "components/**/*.js", "views/pages/Scripts/**/*.js", "styles/**/*.css"],
		build,
	);
}

exports.build = build;
exports.watch = watchFiles;
exports.default = gulp.series(build, watchFiles);