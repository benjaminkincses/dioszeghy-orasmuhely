const esbuild = require('esbuild');
const path = require('path');
const root = __dirname;
const threeRoot = path.join(root, 'node_modules', 'three');

const threeAddonsPlugin = {
  name: 'three-addons',
  setup(build) {
    build.onResolve({ filter: /^three\/addons\// }, args => ({
      path: path.join(threeRoot, 'examples', 'jsm', args.path.replace('three/addons/', ''))
    }));
  }
};

const shared = {
  bundle: true,
  minify: true,
  target: ['es2020'],
  logLevel: 'info',
  legalComments: 'none'
};

Promise.all([
  esbuild.build({
    ...shared,
    entryPoints: [path.join(root, 'src', 'experience.js')],
    outfile: path.join(root, 'site', 'assets', 'js', 'experience.js'),
    format: 'esm',
    alias: { three: path.join(threeRoot, 'build', 'three.module.js') },
    plugins: [threeAddonsPlugin]
  }),
  esbuild.build({
    ...shared,
    entryPoints: [path.join(root, 'src', 'ui.js')],
    outfile: path.join(root, 'site', 'assets', 'js', 'ui.js'),
    format: 'iife'
  })
]).catch(() => process.exit(1));
