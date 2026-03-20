const fs = require('fs');

try {
  const buffer = fs.readFileSync('public/lamborghini_revuelto.glb');
  const chunkLength = buffer.readUInt32LE(12);
  const jsonBuffer = buffer.subarray(20, 20 + chunkLength);
  const jsonString = jsonBuffer.toString('utf8');
  const data = JSON.parse(jsonString);

  const nodes = data.nodes || [];
  const materials = data.materials || [];
  
  const lightNodes = nodes.filter(n => n.name && (
    n.name.toLowerCase().includes('light') || 
    n.name.toLowerCase().includes('lamp') ||
    n.name.toLowerCase().includes('led') ||
    n.name.toLowerCase().includes('glow')
  ));
  
  const lightMats = materials.filter(m => m.name && (
    m.name.toLowerCase().includes('light') || 
    m.name.toLowerCase().includes('lamp') ||
    m.name.toLowerCase().includes('led') ||
    m.name.toLowerCase().includes('glow') ||
    m.name.toLowerCase().includes('emission')
  ));

  console.log("Found Light Nodes:");
  lightNodes.forEach(n => console.log(`- ${n.name}`));

  console.log("\nFound Light Materials:");
  lightMats.forEach(m => console.log(`- ${m.name}`));
  
} catch (e) {
  console.error("Failed to parse GLB:", e.message);
}
