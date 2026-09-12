// tsc does not copy non-TS files (icons, node.json). Run after `tsc` to mirror
// them into dist so the paths declared in package.json#n8n and the node's
// `icon` field resolve at runtime.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');

function copy(relSrc, relDest) {
	const src = path.join(ROOT, relSrc);
	const dest = path.join(ROOT, relDest);
	fs.mkdirSync(path.dirname(dest), { recursive: true });
	fs.copyFileSync(src, dest);
	console.log(`copied ${relSrc} -> ${relDest}`);
}

copy('nodes/icons/globaldatabase.png', 'dist/nodes/icons/globaldatabase.png');
copy(
	'nodes/GlobalDatabase/GlobalDatabase.node.json',
	'dist/nodes/GlobalDatabase/GlobalDatabase.node.json',
);
