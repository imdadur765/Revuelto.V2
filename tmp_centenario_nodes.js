const fs = require('fs');
const buf = fs.readFileSync('public/lamborghini_centenario.glb');
const len = buf.readUInt32LE(12);
const json = buf.subarray(20, 20 + len).toString('utf8');

const allNames = [];
const re = /"name"\s*:\s*"([^"]+)"/g;
let m;
while ((m = re.exec(json)) !== null) allNames.push(m[1]);
const unique = [...new Set(allNames)];

const kw = ['door', 'interior', 'seat', 'cockpit', 'dashboard', 'steering', 'cabin', 'dash', 'hinge'];
console.log('=== DOOR / INTERIOR NODES ===');
kw.forEach(k => {
  const found = unique.filter(n => n.toLowerCase().includes(k));
  if (found.length) {
    console.log('\n[' + k.toUpperCase() + ']');
    found.forEach(n => console.log(' - ' + n));
  }
});

console.log('\n=== ALL UNIQUE NAMES ===');
unique.slice(0, 100).forEach(n => console.log(' - ' + n));
