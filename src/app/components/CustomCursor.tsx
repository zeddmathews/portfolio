'use client';
import { useMouse } from "@/app/hooks/useMouse";
import Image from "next/image";
import bookImg from "@/images/book.png";

export default function CustomCursor() {
    const pos = useMouse();

    return (
        <div
            style={{
                position: "fixed",
                left: pos.x,
                top: pos.y,
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
            }}
        >
            <Image src={bookImg} alt="Book Cursor" width={32} height={32} />
        </div>
    );
};