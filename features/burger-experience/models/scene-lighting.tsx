export function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[2.4, 3.2, 2.2]}
        intensity={1.5}
        color="#fff2df"
      />
      <directionalLight
        position={[-2.8, 1.6, -1.8]}
        intensity={0.6}
        color="#ff9a4d"
      />
      <pointLight
        position={[0, 0.6, 2.2]}
        intensity={2.5}
        distance={6}
        color="#ffd9a8"
      />
    </>
  );
}
