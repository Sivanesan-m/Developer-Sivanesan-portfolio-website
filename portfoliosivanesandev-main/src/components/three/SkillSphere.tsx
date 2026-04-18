import { Canvas } from "@react-three/fiber";
import { OrbitControls, Text, Float } from "@react-three/drei";
import { Suspense, useMemo } from "react";
import * as THREE from "three";

const SKILLS = [
  "Python", "Django", "React", "JavaScript", "TypeScript",
  "AWS", "EC2", "S3", "Lambda", "IAM","Bootstrap",
  "MySQL", "REST", "HTML5", "CSS3", "Git",
  "GitHub", "AI", "ML", "IoT", "Tailwind",
];

function fibonacciSphere(samples: number, radius: number) {
  const points: THREE.Vector3[] = [];
  const phi = Math.PI * (Math.sqrt(5) - 1);
  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    points.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius));
  }
  return points;
}

function Sphere() {
  const positions = useMemo(() => fibonacciSphere(SKILLS.length, 2.2), []);
  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.4}>
      <group>
        {SKILLS.map((skill, i) => {
          const p = positions[i];
          return (
            <Text
              key={skill}
              position={[p.x, p.y, p.z]}
              fontSize={0.22}
              color={i % 2 === 0 ? "#22d3ee" : "#ec4899"}
              anchorX="center"
              anchorY="middle"
            >
              {skill}
            </Text>
          );
        })}
        <mesh>
          <sphereGeometry args={[2.2, 32, 32]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.06} />
        </mesh>
      </group>
    </Float>
  );
}

export function SkillSphere() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} color="#22d3ee" intensity={0.8} />
        <Sphere />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
      </Suspense>
    </Canvas>
  );
}
