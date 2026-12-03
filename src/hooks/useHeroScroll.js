import { useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function useHeroScroll(enabled) {
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        if (!enabled || reducedMotion) return;
        let destination = null;
        let frame = 0;
        let previousY = window.scrollY;
        let touch = null;

        const heroBottom = () => {
            const hero = document.getElementById('home');
            return hero ? hero.offsetTop + hero.offsetHeight : 0;
        };
        const isEditing = (target) => target instanceof Element &&
            target.closest('input, textarea, select, [contenteditable="true"]');

        const release = () => {
            destination = null;
            window.cancelAnimationFrame(frame);
        };

        const transitionTo = (top) => {
            release();
            destination = top;
            const startedAt = performance.now();
            let settledFrames = 0;
            window.scrollTo({ top, behavior: 'smooth' });
            const checkPosition = (now) => {
                settledFrames = Math.abs(window.scrollY - top) < 1 ? settledFrames + 1 : 0;
                if (settledFrames >= 3 || now - startedAt > 1600) release();
                else frame = window.requestAnimationFrame(checkPosition);
            };
            frame = window.requestAnimationFrame(checkPosition);
        };

        const targetFor = (direction, position = window.scrollY) => {
            const bottom = heroBottom();
            if (!bottom || position > bottom + 2) return null;
            if (direction > 0 && position < bottom - 2) return bottom;
            if (direction < 0 && position > 2) return 0;
            return null;
        };

        const onWheel = (event) => {
            if (event.ctrlKey || event.metaKey || isEditing(event.target) ||
                Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
            if (destination !== null) {
                if (event.cancelable) event.preventDefault();
                return;
            }
            const target = targetFor(event.deltaY);
            if (target === null || !event.cancelable) return;
            event.preventDefault();
            transitionTo(target);
        };

        const onScroll = () => {
            const currentY = window.scrollY;
            const bottom = heroBottom();
            const enteredHero = currentY < bottom - 2 && currentY < previousY;
            previousY = currentY;
            if (destination === null && !touch && enteredHero && currentY > 2) transitionTo(0);
        };

        const onTouchStart = (event) => {
            touch = event.touches.length === 1 && !isEditing(event.target)
                ? { x: event.touches[0].clientX, y: event.touches[0].clientY, scrollY: window.scrollY }
                : null;
        };
        const onTouchEnd = (event) => {
            const origin = touch;
            touch = null;
            if (!origin || !event.changedTouches.length || destination !== null) return;
            const deltaY = origin.y - event.changedTouches[0].clientY;
            const deltaX = origin.x - event.changedTouches[0].clientX;
            if (Math.abs(deltaY) < 30 || Math.abs(deltaY) <= Math.abs(deltaX)) return;
            const target = targetFor(deltaY, origin.scrollY);
            if (target !== null) transitionTo(target);
            else if (deltaY < 0 && window.scrollY < heroBottom() - 2) transitionTo(0);
        };
        const onTouchCancel = () => { touch = null; };

        const onKeyDown = (event) => {
            if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey ||
                isEditing(event.target) || event.target.closest?.('button, a')) return;
            const direction = event.key === 'PageDown' || (event.code === 'Space' && !event.shiftKey)
                ? 1 : event.key === 'PageUp' || (event.code === 'Space' && event.shiftKey) ? -1 : 0;
            if (!direction) return;
            const target = targetFor(direction);
            if (target === null) return;
            event.preventDefault();
            if (destination === null) transitionTo(target);
        };

        window.addEventListener('wheel', onWheel, { passive: false });
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('touchstart', onTouchStart, { passive: true });
        window.addEventListener('touchend', onTouchEnd, { passive: true });
        window.addEventListener('touchcancel', onTouchCancel, { passive: true });
        window.addEventListener('keydown', onKeyDown);
        return () => {
            release();
            window.removeEventListener('wheel', onWheel);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('touchstart', onTouchStart);
            window.removeEventListener('touchend', onTouchEnd);
            window.removeEventListener('touchcancel', onTouchCancel);
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [enabled, reducedMotion]);
}
