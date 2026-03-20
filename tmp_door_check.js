const fs = require('fs');

try {
  const buffer = fs.readFileSync('public/lamborghini_revuelto.glb');
  
  // GLB format:
  // 12 byte header (magic, version, length)
  // chunk 0: length (4 bytes), type (4 bytes), data
  const chunkLength = buffer.readUInt32LE(12);
  const jsonBuffer = buffer.subarray(20, 20 + chunkLength);
  const jsonString = jsonBuffer.toString('utf8');
  const data = JSON.parse(jsonString);

  const nodes = data.nodes || [];
  
  // Search for any node that might be a door
  const doorNodes = nodes.filter(n => n.name && (
    n.name.toLowerCase().includes('door') || 
    n.name.toLowerCase().includes('porte') ||
    n.name.toLowerCase().includes('puerta')
  ));
  
  if (doorNodes.length > 0) {
    console.log("Found Door Nodes:");
    doorNodes.forEach(n => console.log(`- ${n.name}`));
  } else {
    console.log("No door nodes found. The model might be merged into a single body mesh.");
  }
} catch (e) {
  console.error("Failed to parse GLB:", e.message);
}
