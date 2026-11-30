import { BufferGeometry, Shape, ShapeGeometry } from "three";

/** A cupped rose petal, about one unit tall, centred on the origin. */
export function createPetalGeometry(): BufferGeometry {
  const shape = new Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.42, 0.12, 0.5, 0.72, 0.08, 1);
  shape.quadraticCurveTo(0, 0.94, -0.08, 1);
  shape.bezierCurveTo(-0.5, 0.72, -0.42, 0.12, 0, 0);

  const geometry = new ShapeGeometry(shape, 9);
  geometry.translate(0, -0.5, 0);

  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const cup = x * x * 0.9;
    const curl = Math.pow(Math.max(y, 0), 2) * 0.35;
    pos.setZ(i, cup - curl);
  }
  geometry.computeVertexNormals();
  return geometry;
}
