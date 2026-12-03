import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const DRAG_THRESHOLD = 6;
const AUTOPLAY_DURATION_MS = 20000;

export default function useCertificateCarousel(itemCount) {
    const viewportRef = useRef(null);
    const groupRef = useRef(null);
    const metrics = useRef({ cycleWidth: 0, loop: false });
    const pointer = useRef(null);
    const suppressClick = useRef(false);
    const [loop, setLoop] = useState(false);
    const [overflowing, setOverflowing] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [dragging, setDragging] = useState(false);
    const reducedMotion = useReducedMotion();
    const paused = hovered || focused || dragging;

    const normalize = useCallback((position) => {
        const { cycleWidth, loop: canLoop } = metrics.current;
        return canLoop && cycleWidth > 0
            ? cycleWidth + ((position - cycleWidth) % cycleWidth + cycleWidth) % cycleWidth
            : position;
    }, []);

    useLayoutEffect(() => {
        const viewport = viewportRef.current;
        const group = groupRef.current;
        if (!viewport || !group) return;

        const measure = () => {
            const cycleWidth = group.getBoundingClientRect().width + 20;
            const hasOverflow = cycleWidth - 20 > viewport.clientWidth + 1;
            const canLoop = hasOverflow && itemCount > 1 && !reducedMotion;
            const previous = metrics.current;
            const phase = previous.loop && previous.cycleWidth > 0
                ? ((viewport.scrollLeft - previous.cycleWidth) % previous.cycleWidth + previous.cycleWidth) % previous.cycleWidth / previous.cycleWidth
                : 0;
            metrics.current = { cycleWidth, loop: canLoop };
            setOverflowing(hasOverflow);
            setLoop(canLoop);
            if (canLoop && previous.loop) viewport.scrollLeft = cycleWidth * (1 + phase);
            else if (!canLoop) viewport.scrollLeft = 0;
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(viewport);
        observer.observe(group);
        return () => observer.disconnect();
    }, [itemCount, reducedMotion]);

    useLayoutEffect(() => {
        const viewport = viewportRef.current;
        if (viewport) viewport.scrollLeft = loop ? metrics.current.cycleWidth : 0;
    }, [loop, itemCount]);

    useEffect(() => {
        const viewport = viewportRef.current;
        if (!viewport || !loop || paused || reducedMotion) return;
        let frame = 0;
        let previousTime = null;
        const advance = (time) => {
            if (document.hidden) previousTime = null;
            else {
                if (previousTime !== null) {
                    const elapsed = Math.min(time - previousTime, 64);
                    viewport.scrollLeft = normalize(viewport.scrollLeft - metrics.current.cycleWidth * elapsed / AUTOPLAY_DURATION_MS);
                }
                previousTime = time;
            }
            frame = window.requestAnimationFrame(advance);
        };
        frame = window.requestAnimationFrame(advance);
        return () => window.cancelAnimationFrame(frame);
    }, [loop, paused, reducedMotion, normalize]);

    const finishPointer = (event) => {
        const origin = pointer.current;
        if (!origin || origin.id !== event.pointerId) return;
        pointer.current = null;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
        setDragging(false);
    };

    return {
        viewportRef,
        groupRef,
        loop,
        overflowing,
        dragging,
        paused,
        handlers: {
            onMouseEnter: () => setHovered(true),
            onMouseLeave: () => setHovered(false),
            onFocusCapture: () => setFocused(true),
            onBlurCapture: (event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setFocused(false);
                    event.currentTarget.scrollLeft = normalize(event.currentTarget.scrollLeft);
                }
            },
            onPointerDown: (event) => {
                if (event.button !== 0 || !overflowing) return;
                suppressClick.current = false;
                pointer.current = {
                    id: event.pointerId,
                    x: event.clientX,
                    y: event.clientY,
                    scrollLeft: event.currentTarget.scrollLeft,
                    dragging: false,
                };
                if (event.pointerType === 'mouse') event.preventDefault();
            },
            onPointerMove: (event) => {
                const origin = pointer.current;
                if (!origin || origin.id !== event.pointerId) return;
                if (event.pointerType === 'mouse' && (event.buttons & 1) === 0) {
                    pointer.current = null;
                    setDragging(false);
                    return;
                }
                const deltaX = event.clientX - origin.x;
                const deltaY = event.clientY - origin.y;
                if (!origin.dragging) {
                    if (Math.abs(deltaY) > DRAG_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX)) {
                        pointer.current = null;
                        return;
                    }
                    if (Math.abs(deltaX) < DRAG_THRESHOLD) return;
                    origin.dragging = true;
                    suppressClick.current = true;
                    setDragging(true);
                    event.currentTarget.setPointerCapture(event.pointerId);
                }
                if (event.cancelable) event.preventDefault();
                event.currentTarget.scrollLeft = normalize(origin.scrollLeft - deltaX);
            },
            onPointerLeave: () => {
                if (!pointer.current?.dragging) pointer.current = null;
            },
            onPointerUp: finishPointer,
            onPointerCancel: finishPointer,
            onLostPointerCapture: () => {
                pointer.current = null;
                setDragging(false);
            },
            onClickCapture: (event) => {
                if (suppressClick.current && event.detail !== 0) {
                    event.preventDefault();
                    event.stopPropagation();
                    suppressClick.current = false;
                }
            },
            onDragStart: (event) => event.preventDefault(),
            onScroll: (event) => {
                if (!focused && !dragging && metrics.current.loop) {
                    const position = event.currentTarget.scrollLeft;
                    const normalized = normalize(position);
                    if (Math.abs(position - normalized) > 1) event.currentTarget.scrollLeft = normalized;
                }
            },
            onKeyDown: (event) => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                event.preventDefault();
                const viewport = event.currentTarget;
                viewport.scrollBy({
                    left: (event.key === 'ArrowRight' ? 1 : -1) * Math.min(viewport.clientWidth * 0.8, 336),
                    behavior: reducedMotion ? 'auto' : 'smooth',
                });
            },
        },
    };
}
