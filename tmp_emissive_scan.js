const fs = require('fs');

try {
  const buffer = fs.readFileSync('public/lamborghini_revuelto.glb');
  const chunkLength = buffer.readUInt32LE(12);
  const data = JSON.parse(buffer.subarray(20, 20 + chunkLength).toString('utf8'));

  const materials = data.materials || [];
  const nodes = data.nodes || [];

  // Find ALL materials that have emissive color set (not pure black)
  console.log("=== EMISSIVE MATERIALS (These glow!) ===");
  const emissiveMats = materials.filter(m => {
    const e = m.emissiveFactor;
    return e && (e[0] > 0 || e[1] > 0 || e[2] > 0);
  });
  emissiveMats.forEach((m, i) => {
    console.log(`[${i}] Name: "${m.name}" | emissiveFactor: [${m.emissiveFactor.map(v => v.toFixed(2)).join(', ')}]`);
  });

  // Also check for any material with "light" keyword
  console.log("\n=== ALL MATERIALS WITH 'LIGHT' IN NAME ===");
  materials
    .filter(m => m.name && m.name.toLowerCase().includes('light'))
    .forEach(m => console.log(`  - "${m.name}" | emissiveFactor: ${JSON.stringify(m.emissiveFactor)}`));

  console.log(`\nTotal emissive materials found: ${emissiveMats.length}`);

} catch (e) {
  console.error("Failed:", e.message);
}
