import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useMindMap } from '../../context/MindMapContext';
import clsx from 'clsx';

const MindNode = ({ node, isRoot = false }) => {
    const { expandNode } = useMindMap();
    const [isExpanded, setIsExpanded] = useState(true);
    const [isLoading, setIsLoading] = useState(false);

    const hasChildren = node.children && node.children.length > 0;

    const handleExpand = async (e) => {
        e.stopPropagation();
        if (hasChildren) {
            setIsExpanded(!isExpanded);
        } else {
            setIsLoading(true);
            await expandNode(node.id, node.label);
            setIsLoading(false);
            setIsExpanded(true);
        }
    };

    return (
        <div className="flex flex-col items-center">
            {/* Node Bubble */}
            <motion.div
                layout
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={clsx(
                    "relative z-10 p-4 rounded-2xl backdrop-blur-md border transition-all duration-300 cursor-pointer group min-w-[120px] text-center",
                    isRoot
                        ? "bg-neon-purple/20 border-neon-purple p-6 text-xl font-bold shadow-[0_0_30px_rgba(188,19,254,0.3)]"
                        : "bg-glass-surface border-glass-border hover:border-neon-cyan hover:shadow-[0_0_15px_rgba(0,243,255,0.3)]"
                )}
                onClick={handleExpand}
            >
                <span className={clsx("text-white", !isRoot && "group-hover:text-neon-cyan")}>
                    {node.label}
                </span>

                {/* Expand Indicator */}
                {!isRoot && (
                    <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {isLoading ? (
                            <div className="w-4 h-4 rounded-full border-2 border-neon-cyan border-t-transparent animate-spin" />
                        ) : (
                            <ChevronDown className="w-4 h-4 text-neon-cyan" />
                        )}
                    </div>
                )}
            </motion.div>

            {/* Children Container */}
            <AnimatePresence>
                {isExpanded && (hasChildren || isLoading) && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex flex-col items-center"
                    >
                        {/* Vertical Connecting Line */}
                        <div className="h-8 w-0.5 bg-gradient-to-b from-purple-500/50 to-cyan-500/50 shadow-[0_0_5px_rgba(0,243,255,0.5)]"></div>

                        <div className="flex flex-row gap-8 items-start pt-4 relative">
                            {node.children && node.children.map((child) => (
                                <div key={child.id} className="flex flex-col items-center relative">
                                    {/* Top Connector for Child */}
                                    <div className="absolute -top-4 w-full h-4 border-t-2 border-cyan-500/30"></div>
                                    <MindNode node={child} />
                                </div>
                            ))}
                        </div>

                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MindNode;
