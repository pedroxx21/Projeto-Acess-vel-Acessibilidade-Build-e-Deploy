const esbuild = require('esbuild');
const fs = require('fs');

(async () => {
  try {
    await esbuild.build({
      entryPoints: ['src/app.js'],
      bundle: true,
      minify: true,
      sourcemap: false,
      outfile: 'build/app.js'
    });
    fs.copyFileSync('src/index.html', 'build/index.html');
    fs.copyFileSync('src/styles.css', 'build/styles.css');
    console.log('Build concluído.');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
