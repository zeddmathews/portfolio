"use client";
import { gsap } from "gsap";
import Image from "next/image";
import bookImg from "@/images/book.svg";
import pentacleImg from "@/images/pentacle.svg";
import { useState, useRef, useEffect } from "react";

export default function CustomCursor() {
  const [isMoving, setIsMoving] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  // just store plain div refs here
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const trailLength = 8;

  const mousePos = useRef({ x: -100, y: -100 });
  const moveTimeout = useRef<NodeJS.Timeout | null>(null);
  const animationFrameId = useRef<number | null>(null);

  // Mouse move
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      mousePos.current = { x, y };

      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          x,
          y,
          duration: 0.3,
          ease: "power2.out",
        });
      }

      setIsMoving(true);
      if (moveTimeout.current) clearTimeout(moveTimeout.current);
      moveTimeout.current = setTimeout(() => setIsMoving(false), 300);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Mouse down/up
  useEffect(() => {
    const handleMouseDown = () => {
      setIsMouseDown(true);
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          scale: 1.2,
          duration: 0.2,
          ease: "power2.out",
        });
      }
    };

    const handleMouseUp = () => {
      setIsMouseDown(false);
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          scale: 1,
          duration: 0.2,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  // Trail animation
  useEffect(() => {
    const updateTrail = () => {
      trailRefs.current.forEach((segment, index) => {
        if (!segment) return;
        const delay = (index + 1) * 0.05;
        gsap.to(segment, {
          x: mousePos.current.x,
          y: mousePos.current.y,
          duration: 0.3,
          delay,
          opacity: isMoving || isMouseDown ? 1 - index / trailLength : 0,
          ease: "power2.out",
          scale: 0.5 + index / trailLength,
        });
      });
    };

    const animateTrail = () => {
      updateTrail();
      if (isMoving || isMouseDown) {
        animationFrameId.current = requestAnimationFrame(animateTrail);
      } else if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };

    animateTrail();
    return () => {
      if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
    };
  }, [isMoving, isMouseDown]);

  return (
    <>
      {Array.from({ length: trailLength }).map((_, index) => (
        <div
          key={index}
          ref={(el) => {
            trailRefs.current[index] = el;
          }}
          style={{
            position: "fixed",
            width: 20,
            height: 20,
            pointerEvents: "none",
            zIndex: 9998,
            transform: "translate(-50%, -50%)",
          }}
        >
          <Image src={pentacleImg} alt="Pentacle trail" width={20} height={20} />
        </div>
      ))}

      <div
        ref={cursorRef}
        style={{
          position: "fixed",
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate(-50%, -50%)",
        }}
      >
        <Image src={bookImg} alt="Book Cursor" width={32} height={32} />
      </div>
    </>
  );
}