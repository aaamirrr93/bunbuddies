// Inspect a GLB file: list nodes, meshes, materials and triangles.
// Usage: node scripts/inspect-glb.mjs public/models/burger/kenney-burger.glb
import fs from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("usage: node scripts/inspect-glb.mjs <file.glb>");
  process.exit(1);
}

const buf = fs.readFileSync(file);
if (buf.readUInt32LE(0) !== 0x46546c67) {
  console.error("not a GLB file");
  process.exit(1);
}

let offset = 12;
let json = null;
while (offset < buf.length) {
  const length = buf.readUInt32LE(offset);
  const type = buf.readUInt32LE(offset + 4);
  const data = buf.subarray(offset + 8, offset + 8 + length);
  if (type === 0x4e4f534a) json = JSON.parse(data.toString("utf8"));
  offset += 8 + length + ((4 - (length % 4)) % 4);
}

const nodes = json.nodes ?? [];
const meshes = json.meshes ?? [];
const materials = (json.materials ?? []).map((material) => material.name);
const triangles = meshes.reduce(
  (sum, mesh) =>
    sum +
    (mesh.primitives ?? []).reduce((primSum, primitive) => {
      const accessor = json.accessors?.[primitive.indices];
      return primSum + (accessor ? accessor.count / 3 : 0);
    }, 0),
  0,
);

const parents = new Set();
for (const node of nodes) for (const child of node.children ?? []) parents.add(child);

const lines = [];
function walk(index, depth) {
  const node = nodes[index];
  const mesh = node.mesh === undefined ? undefined : meshes[node.mesh];
  const parts = mesh
    ? ` mesh="${mesh.name ?? ""}" prims=${(mesh.primitives ?? []).length}`
    : "";
  const meshMaterials = mesh
    ? " mats=[" +
      [...new Set((mesh.primitives ?? []).map((primitive) => materials[primitive.material]))].join(
        ", ",
      ) +
      "]"
    : "";
  lines.push(`${"  ".repeat(depth)}- ${node.name ?? "(unnamed)"}${parts}${meshMaterials}`);
  for (const child of node.children ?? []) walk(child, depth + 1);
}
nodes.forEach((_, index) => {
  if (!parents.has(index)) walk(index, 0);
});

console.log(
  JSON.stringify(
    {
      file,
      bytes: buf.length,
      meshes: meshes.length,
      nodes: nodes.length,
      materials,
      triangles: Math.round(triangles),
      generator: json.asset?.generator,
      copyright: json.asset?.copyright,
      tree: lines,
    },
    null,
    2,
  ),
);
