import React, { useState, useRef, useEffect } from 'react';
import { useMindMap } from '../../context/MindMapContext';
import MindNode from './MindNode';

const MindMapCanvas = () => {
    const { mindMapData } = useMindMap();
    const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });

    // Use ref to access latest transform in event listener without re-binding
    const transformRef = useRef(transform);

    useEffect(() => {
        transformRef.current = transform;
    }, [transform]);

    const containerRef = useRef(null);
    const isDragging = useRef(false);
    const lastPos = useRef({ x: 0, y: 0 });

    const handleMouseDown = (e) => {
        isDragging.current = true;
        lastPos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e) => {
        if (!isDragging.current) return;
        const dx = e.clientX - lastPos.current.x;
        const dy = e.clientY - lastPos.current.y;
        setTransform(prev => ({ ...prev, x: prev.x + dx, y: prev.y + dy }));
        lastPos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
        isDragging.current = false;
    };

    // Prevent default browser zoom
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleWheel = (e) => {
            e.preventDefault();
            const scaleSensitivity = 0.001;
            // Use ref current value
            const currentScale = transformRef.current.scale;
            const newScale = Math.min(Math.max(0.5, currentScale - e.deltaY * scaleSensitivity), 2);
            setTransform(prev => ({ ...prev, scale: newScale }));
        };

        container.addEventListener('wheel', handleWheel, { passive: false });
        // Cleanup
        return () => {
            container.removeEventListener('wheel', handleWheel);
        };
    }, []); // Empty dependency array as we use ref

    return (
        <div
            ref={containerRef}
            className="w-full h-screen overflow-hidden cursor-grab active:cursor-grabbing relative"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
        >
            <div
                id="mind-map-content"
                className="absolute inset-0 transition-transform duration-75 ease-out origin-center"
                style={{
                    transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`
                }}
            >
                <div className="min-w-max min-h-max p-20 flex justify-center items-center">
                    {mindMapData ? (
                        <MindNode node={mindMapData} isRoot={true} />
                    ) : (
                        <div className="flex flex-col items-center justify-center space-y-4">
                            <div className="text-neon-cyan text-xl animate-pulse">Waiting for Nebula input...</div>
                        </div>
                    )}
                </div>
            </div>

            {/* Background Grid/Stars effect could go here */}
            <div className="absolute inset-0 pointer-events-none opacity-20"
                style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }}>
            </div>
        </div>
    );
};

export default MindMapCanvas;
