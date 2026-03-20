const fs = require('fs');

try {
  const buffer = fs.readFileSync('public/lamborghini_revuelto.glb');
  const chunkLength = buffer.readUInt32LE(12);
  const data = JSON.parse(buffer.subarray(20, 20 + chunkLength).toString('utf8'));

  const nodes = data.nodes || [];
  const materials = data.materials || [];
  const meshes = data.meshes || [];
  const animations = data.animations || [];

  // File size
  const sizeMB = (buffer.length / 1024 / 1024).toFixed(2);
  console.log(`📦 File Size: ${sizeMB} MB`);
  console.log(`📐 Meshes: ${meshes.length}`);
  console.log(`🎨 Materials: ${materials.length}`);  
  console.log(`🦴 Nodes: ${nodes.length}`);
  console.log(`🎬 Animations: ${animations.length}`);

  // Named nodes (interactable parts)
  console.log("\n=== NAMED NODES (Unique interactable parts) ===");
  const named = nodes.filter(n => n.name && !n.name.match(/^[\d_]/));
  const uniqueNames = [...new Set(named.map(n => n.name))];
  uniqueNames.forEach(name => console.log(`  - ${name}`));

  // Skinned meshes = rigged / animatable
  const hasSkinnedMesh = data.skins && data.skins.length > 0;
  console.log(`\n🦾 Has Rig/Skin (Animated bones): ${hasSkinnedMesh ? 'YES ✅' : 'NO ❌'}`);
  
  // Morph targets (shape keys)
  const hasMorphs = meshes.some(m => m.primitives?.some(p => p.targets?.length > 0));
  console.log(`🎭 Has Morph Targets (Shape Keys): ${hasMorphs ? 'YES ✅' : 'NO ❌'}`);

  // Texture count
  const textures = data.textures || [];
  console.log(`🖼️ Textures: ${textures.length}`);

  // Emissive Materials
  const emissiveMats = materials.filter(m => {
    const e = m.emissiveFactor;
    return e && (e[0] > 0 || e[1] > 0 || e[2] > 0);
  });
  console.log(`💡 Emissive (Glow) Materials: ${emissiveMats.length}`);
  emissiveMats.forEach(m => console.log(`   - "${m.name}"`));

} catch (e) {
  console.error("Failed:", e.message);
}
