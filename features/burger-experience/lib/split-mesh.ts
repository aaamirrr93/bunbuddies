import {
  Box3,
  BufferGeometry,
  Float32BufferAttribute,
  type BufferAttribute,
  type Mesh,
} from "three";

type SplitResult = {
  top: BufferGeometry;
  bottom: BufferGeometry;
};

/**
 * Split a mesh into two geometries along its local Y axis.
 * `fraction` is 0 at the bottom of the mesh and 1 at the top.
 */
export function splitMeshByHeight(mesh: Mesh, fraction: number): SplitResult {
  const geometry = mesh.geometry.index
    ? mesh.geometry.toNonIndexed()
    : mesh.geometry.clone();

  const position = geometry.getAttribute("position");
  const normal = geometry.getAttribute("normal");
  const uv = geometry.getAttribute("uv");

  const box = new Box3().setFromBufferAttribute(position as BufferAttribute);
  const cut = box.min.y + (box.max.y - box.min.y) * fraction;

  const topPositions: number[] = [];
  const topNormals: number[] = [];
  const topUvs: number[] = [];
  const bottomPositions: number[] = [];
  const bottomNormals: number[] = [];
  const bottomUvs: number[] = [];

  for (let index = 0; index < position.count; index += 3) {
    const centerY =
      (position.getY(index) +
        position.getY(index + 1) +
        position.getY(index + 2)) /
      3;

    const positions = centerY > cut ? topPositions : bottomPositions;
    const normals = centerY > cut ? topNormals : bottomNormals;
    const uvs = centerY > cut ? topUvs : bottomUvs;

    for (let vertex = index; vertex < index + 3; vertex += 1) {
      positions.push(position.getX(vertex), position.getY(vertex), position.getZ(vertex));
      if (normal) normals.push(normal.getX(vertex), normal.getY(vertex), normal.getZ(vertex));
      if (uv) uvs.push(uv.getX(vertex), uv.getY(vertex));
    }
  }

  geometry.dispose();

  const build = (positions: number[], normals: number[], uvs: number[]) => {
    const result = new BufferGeometry();
    result.setAttribute("position", new Float32BufferAttribute(positions, 3));
    if (normals.length) {
      result.setAttribute("normal", new Float32BufferAttribute(normals, 3));
    }
    if (uvs.length) {
      result.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
    }
    return result;
  };

  return {
    top: build(topPositions, topNormals, topUvs),
    bottom: build(bottomPositions, bottomNormals, bottomUvs),
  };
}
