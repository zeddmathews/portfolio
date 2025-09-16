'use client';

import { useState, useEffect} from "react";

export function useMouse() {
    const [pos, setPos] = useState({ x: 0, y: 0});

    useEffect(() => {
        const handleMouse = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
        window.addEventListener("mousemove", handleMouse);
        return () => window.removeEventListener("mousemove", handleMouse);
    }, []);

    return pos;
};