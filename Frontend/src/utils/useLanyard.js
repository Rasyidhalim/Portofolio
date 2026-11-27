/**
 * useLanyard — Hook fisika lanyard/tali 3D yang bisa ditarik
 *
 * Implementasi physics spring sederhana murni React + rAF (tanpa library eksternal).
 * Menghasilkan titik-titik SVG cubic bezier rope + offset kartu foto.
 */

import { useState, useRef, useEffect, useCallback } from 'react';

// Konfigurasi spring / fisika tali
const STIFFNESS = 0.08;   // seberapa kuat balik ke posisi awal
const DAMPING   = 0.75;   // redaman (0 = tidak teredam, 1 = teredam penuh)
const GRAVITY   = 0.4;    // tarikan gravitasi ke bawah
const MAX_DRAG  = 110;    // batas maksimum geser (px)

function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
}

export function useLanyard() {
    // Posisi ujung bawah tali (yang ikut gerakan kartu)
    const posRef  = useRef({ x: 0, y: 0 });
    const velRef  = useRef({ x: 0, y: 0 });
    const rafRef  = useRef(null);

    const [ropeState, setRopeState] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);

    // Simpan pointer start saat drag
    const dragStartRef = useRef({ px: 0, py: 0, ox: 0, oy: 0 });

    // ── Loop fisika ──────────────────────────────────────────────────
    const startLoop = useCallback(() => {
        if (rafRef.current) return;

        const tick = () => {
            const pos = posRef.current;
            const vel = velRef.current;

            // Spring menuju (0,0)
            vel.x += (-pos.x - vel.x * DAMPING) * STIFFNESS;
            vel.y += (-pos.y + GRAVITY - vel.y * DAMPING) * STIFFNESS;

            pos.x += vel.x;
            pos.y += vel.y;

            // Hentikan loop kalau sudah sangat dekat rest position
            if (
                Math.abs(pos.x) < 0.05 &&
                Math.abs(pos.y) < 0.05 &&
                Math.abs(vel.x) < 0.05 &&
                Math.abs(vel.y) < 0.05
            ) {
                pos.x = 0;
                pos.y = 0;
                vel.x = 0;
                vel.y = 0;
                setRopeState({ x: 0, y: 0 });
                rafRef.current = null;
                return;
            }

            setRopeState({ x: pos.x, y: pos.y });
            rafRef.current = requestAnimationFrame(tick);
        };

        rafRef.current = requestAnimationFrame(tick);
    }, []);

    const stopLoop = useCallback(() => {
        if (rafRef.current) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
        }
    }, []);

    // ── Pointer handlers ─────────────────────────────────────────────
    const onPointerDown = useCallback((e) => {
        e.preventDefault();
        setIsDragging(true);
        dragStartRef.current = {
            px: e.clientX,
            py: e.clientY,
            ox: posRef.current.x,
            oy: posRef.current.y,
        };
        // Hentikan spring sementara saat drag
        stopLoop();
        velRef.current = { x: 0, y: 0 };

        const onMove = (ev) => {
            const dx = ev.clientX - dragStartRef.current.px;
            const dy = ev.clientY - dragStartRef.current.py;
            posRef.current.x = clamp(dragStartRef.current.ox + dx, -MAX_DRAG, MAX_DRAG);
            posRef.current.y = clamp(dragStartRef.current.oy + dy, -MAX_DRAG * 0.6, MAX_DRAG);
            setRopeState({ x: posRef.current.x, y: posRef.current.y });
        };

        const onUp = () => {
            setIsDragging(false);
            // Momentum kecil saat lepas
            velRef.current.x = posRef.current.x * 0.03;
            velRef.current.y = posRef.current.y * 0.03;
            startLoop();
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
    }, [startLoop, stopLoop]);

    // Cleanup saat unmount
    useEffect(() => () => stopLoop(), [stopLoop]);

    // ── Kalkulasi path SVG cubic bezier ─────────────────────────────
    // Titik awal tali: atas tengah (anchor ke dinding/klip)
    // Titik akhir tali: tengah atas kartu foto (bergerak dengan ropeState)
    const ROPE_HEIGHT = 96; // tinggi area SVG (px)

    // Anchor atas (relatif ke SVG viewBox)
    const ax = 0, ay = 0;
    // Ujung bawah (ikut kartu)
    const bx = ropeState.x * 0.6; // rope ikut tapi lebih sedikit dari kartu
    const by = ROPE_HEIGHT + ropeState.y * 0.3;

    // Control points kubik bezier → efek lengkung/kendor tali
    const cp1x = ax + bx * 0.3;
    const cp1y = ay + ROPE_HEIGHT * 0.4 + Math.abs(ropeState.x) * 0.1;
    const cp2x = bx * 0.7;
    const cp2y = by - ROPE_HEIGHT * 0.4;

    const ropePath = `M ${ax},${ay} C ${cp1x},${cp1y} ${cp2x},${cp2y} ${bx},${by}`;

    return {
        ropeState,     // { x, y } — offset kartu foto
        isDragging,
        onPointerDown,
        ropePath,
        ROPE_HEIGHT,
    };
}

