// 'use client';
// import { useEffect, useState } from "react";
// import Image from "next/image";
// import pentacleImg from "@/images/pentacle.svg";

// type Particle = {
//     x: number;
//     y: number;
//     id: string;
// };

// export default function AmuletTrail() {
//     const [particles, setParticles] = useState<Particle[]>([]);

//     useEffect(() => {
//         let lastSpawn = 0;
        
//         const handleMouse = (e: MouseEvent) => {
//             const now = Date.now();
//             const spawnDelay = Math.random() * 200 + 150;
            
//             if (now - lastSpawn > spawnDelay) {
//                 const burst = Math.random() < 0.2;
//                 const count = burst ? Math.floor(Math.random() * 3) + 3 : 1;
//                 const newParticles: Particle[] = [];
//                 for (let i = 0; i < count; i++) {
//                     const offsetX = burst ? (Math.random() - 0.5) * 30: 0;
//                     const offsetY = burst ? (Math.random() - 0.5) * 30: 0;
//                     newParticles.push({
//                         x: e.clientX + offsetX,
//                         y: e.clientY + offsetY,
//                         id: crypto.randomUUID(),
//                     });
//                 }
//                 // const id = crypto.randomUUID();
//                 setParticles((prev) => [...prev, ...newParticles]);
//                 newParticles.forEach((pt) => {
//                     setTimeout(() => {
//                         setParticles((p) => p.filter((p2) => p2.id !== pt.id));
//                     });
//                 });
//                 // setTimeout(() => setParticles((p) => p.filter((pt) => pt.id !== id)), 500);
//             }
//             lastSpawn = now;
//         };
//         window.addEventListener("mousemove", handleMouse);
//         return () => window.removeEventListener("mousemove", handleMouse);
//     }, []);

//     return (
//         <>
//             {particles.map((p) =>(
//                 <div
//                     key={p.id}
//                     style={{
//                         position: "fixed",
//                         left: p.x,
//                         top: p.y,
//                         transform: "translate(-50%, -50%)",
//                         pointerEvents: "none",
//                         opacity: 0.5,
//                         width: 12,
//                         height: 12,
//                         transition: "opacity 0.5s ease-out, transform 0.5s ease-out",
//                         // filter: "hue-rotate(180deg) brightness(1.2) drop-shadow(0 0 2px cyan)",
//                     }}
//                 >
//                     <Image src={pentacleImg} alt="Pentacle" width={12} height={12} />
//                 </div>
//             ))}
//         </>
//     );
// };