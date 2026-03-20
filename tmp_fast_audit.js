const fs = require('fs');

const buffer = fs.readFileSync('public/lamborghini_centenario.glb');
const chunkLength = buffer.readUInt32LE(12);
const jsonStr = buffer.subarray(20, 20 + chunkLength).toString('utf8');

console.log('📦 File size:', (buffer.length/1024/1024).toFixed(2), 'MB');

// Fast string-based counts (no full parse)
const meshCount = (jsonStr.match(/"MESH"/g)||[]).length;
const animCount = (jsonStr.match(/"animations"/g)||[]).length;
const skinCount = (jsonStr.match(/"skins"/g)||[]).length;
const nodeCount = (jsonStr.match(/"nodes"/g)||[]).length;

// Check for animation data presence
const hasAnimations = jsonStr.includes('"samplers"') && jsonStr.includes('"channels"');
console.log('🎬 Has Animation Data:', hasAnimations ? 'YES ✅ (ANIMATED MODEL!)' : 'NO ❌');

// Find all "name" fields that look like part names
const nameMatches = jsonStr.matchAll(/"name"\s*:\s*"([^"]+)"/g);
const names = new Set();
for (const m of nameMatches) {
  const n = m[1];
  if (n.length < 60) names.add(n); // filter out base64 noise
}

// Scout for interesting keywords
const interestingKeywords = ['door', 'light', 'wheel', 'engine', 'hood', 'trunk', 'window', 'headlight', 'brake', 'exhaust', 'spoiler', 'wing'];
console.log('\n=== INTERACTABLE / ANIMATED PARTS ===');
interestingKeywords.forEach(kw => {
  const matches = [...names].filter(n => n.toLowerCase().includes(kw));
  if (matches.length > 0) {
    console.log(`\n🔑 "${kw.toUpperCase()}" found (${matches.length}):`);
    matches.slice(0, 5).forEach(n => console.log(`   - ${n}`));
    if (matches.length > 5) console.log(`   ... and ${matches.length - 5} more`);
  }
});

// Emissive search
const emissiveHit = jsonStr.includes('"emissiveFactor"');
console.log('\n💡 Has Emissive Materials:', emissiveHit ? 'YES ✅' : 'NO ❌');

// Morph targets
const hasMorphs = jsonStr.includes('"targets"');
console.log('🎭 Has Morph Targets:', hasMorphs ? 'YES ✅' : 'NO ❌');

console.log('\n=== ALL UNIQUE NAMES ===');
[...names].slice(0, 60).forEach(n => console.log(' -', n));
