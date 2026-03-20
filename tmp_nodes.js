const fs = require('fs');

try {
  const buffer = fs.readFileSync('public/lamborghini_revuelto.glb');
  const chunkLength = buffer.readUInt32LE(12);
  const jsonBuffer = buffer.subarray(20, 20 + chunkLength);
  const data = JSON.parse(jsonBuffer.toString('utf8'));

  const nodes = data.nodes || [];
  console.log(`Total nodes: ${nodes.length}`);
  console.log("\n--- ALL NODE NAMES ---");
  nodes.forEach((n, i) => {
    if (n.name) console.log(`[${i}] "${n.name}" | children: ${JSON.stringify(n.children || [])} | rotation: ${JSON.stringify(n.rotation)}`);
  });
} catch (e) {
  console.error("Failed:", e.message);
}
