import { Suspense, useRef, useState } from "react";
import "./App.css";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  Environment,
  Html,
  OrbitControls,
  Stage,
  useGLTF,
  useHelper,
  useProgress,
} from "@react-three/drei";

export function Model(props) {
  const { nodes, materials } = useGLTF("/Public-Bus.glb");
  console.log(materials);
  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.bus1.geometry}
        material={nodes.bus1.material}
        scale={0.01}
      />
    </group>
  );
}

function Loader() {
  const { progress } = useProgress();
  return <Html center>{progress} % loaded</Html>;
}

export function Model2(props) {
  const { nodes, materials } = useGLTF("/file-1735206227401.glb");
  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube004_Nagoya_0.geometry}
        material={materials.Nagoya}
      />
    </group>
  );
}
const Sphere = ({
  position,
  size,
  color,
}: {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
}) => {
  const [isHover, setIsHovered] = useState(false);
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (ref.current) {
      // ref.current.rotation.x += delta;
      if (isHover) {
        ref.current.rotation.y += delta * 10;
      } else {
        ref.current.rotation.y += delta * 2;
      }
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime);
    }
  });
  return (
    <mesh
      ref={ref}
      onPointerEnter={(event) => (event.stopPropagation(), setIsHovered(true))}
      onPointerLeave={() => setIsHovered(false)}
      position={position}
    >
      <sphereGeometry args={size} />
      <meshPhysicalMaterial color={color} wireframe />
    </mesh>
  );
};

const TorusKnot = ({
  position,
  size,
  color,
}: {
  position: [number, number, number];
  size?: [number, number, number, number];
  color: string;
}) => {
  return (
    <mesh position={position}>
      <torusKnotGeometry args={size} />
      <meshPhysicalMaterial color={color} />
    </mesh>
  );
};

const Cube = ({
  position,
  size,
  color,
}: {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
}) => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (ref.current) {
      // ref.current.rotation.x += delta;
      // ref.current.rotation.y += delta * 2;
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime);
    }
  });
  return (
    <mesh ref={ref} position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};

const Scene = () => {
  // const directionalLightRef = useRef(null);

  // useHelper(directionalLightRef, THREE.DirectionalLightHelper, 0.5, "white");
  return (
    <>
      {/* <directionalLight ref={directionalLightRef} position={[3, 3, 3]} /> */}
      {/* <Model /> */}
      <Model2 />
      <Environment preset="city" />

      <OrbitControls />
      {/* <group position={[0, 0, 0]}>
        <Cube position={[2, 0, 0]} size={[1, 1, 1]} color={"green"} />
        <Sphere position={[0, 0, 0]} size={[1, 32, 32]} color={"red"} />
        <TorusKnot
          position={[-3, 0, 0]}
          size={[0.8, 0.15, 1000, 50]}
          color={"blue"}
        />
        <OrbitControls enableZoom={false} />
      </group> */}
    </>
  );
};

function App() {
  // useGLTF.preload("/Public-Bus.glb");
  useGLTF.preload("/file-1735206227401.glb");

  return (
    <div className="canvas-container">
      <Canvas
        gl={{ preserveDrawingBuffer: true }}
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 150], fov: 50 }}
      >
        <Suspense fallback={<Loader />}>
          <Stage shadows adjustCamera>
            <Scene />
          </Stage>
        </Suspense>
      </Canvas>
    </div>
  );
}

export default App;
