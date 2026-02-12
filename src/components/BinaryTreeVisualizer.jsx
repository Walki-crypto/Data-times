
import React, { useMemo, useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const BinaryTreeVisualizer = ({ items }) => {
    const containerRef = useRef();
    const [width, setWidth] = useState(800);

    useEffect(() => {
        if (containerRef.current) {
            setWidth(containerRef.current.offsetWidth);
        }
        const handleResize = () => {
            if (containerRef.current) setWidth(containerRef.current.offsetWidth);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const treeData = useMemo(() => {
        if (items.length === 0) return null;

        const nodes = items.map((item, i) => ({
            ...item,
            x: 0,
            y: 0,
        }));

        const layout = (index, x, y, level, spacing) => {
            if (index >= nodes.length) return;

            nodes[index].x = x;
            nodes[index].y = y;

            const nextSpacing = spacing / 2;
            layout(2 * index + 1, x - spacing, y + 80, level + 1, nextSpacing);
            layout(2 * index + 2, x + spacing, y + 80, level + 1, nextSpacing);
        };

        layout(0, 0, 0, 0, width / 4);
        return nodes;
    }, [items, width]);

    if (!treeData) return <div style={{ color: 'var(--text-dim)', textAlign: 'center' }}>Empty tree. Add some values!</div>;

    return (
        <div ref={containerRef} style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', justifyContent: 'center', paddingTop: '40px' }}>
            <svg style={{ position: 'absolute', width: '100%', height: '100%', overflow: 'visible' }}>
                <g transform={`translate(${width / 2}, 50)`}>
                    {/* Lines */}
                    {treeData.map((node, i) => {
                        const leftChild = 2 * i + 1;
                        const rightChild = 2 * i + 2;
                        const lines = [];

                        if (leftChild < treeData.length) {
                            lines.push(
                                <motion.line
                                    key={`l-${i}`}
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    x1={node.x} y1={node.y}
                                    x2={treeData[leftChild].x} y2={treeData[leftChild].y}
                                    stroke="var(--ds-link)"
                                    strokeWidth="2"
                                />
                            );
                        }
                        if (rightChild < treeData.length) {
                            lines.push(
                                <motion.line
                                    key={`r-${i}`}
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    x1={node.x} y1={node.y}
                                    x2={treeData[rightChild].x} y2={treeData[rightChild].y}
                                    stroke="var(--ds-link)"
                                    strokeWidth="2"
                                />
                            );
                        }
                        return lines;
                    })}

                    {/* Nodes */}
                    {treeData.map((node, i) => (
                        <motion.g
                            key={node.id}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1, x: node.x, y: node.y }}
                            transition={{ type: 'spring', damping: 12 }}
                        >
                            <circle r="25" fill="var(--ds-node-bg)" stroke="var(--ds-node-border)" strokeWidth="2" />
                            <text
                                textAnchor="middle"
                                dy=".3em"
                                fill="var(--text-main)"
                                fontSize="14px"
                                fontWeight="600"
                            >
                                {node.value}
                            </text>
                        </motion.g>
                    ))}
                </g>
            </svg>
        </div>
    );
};

export default BinaryTreeVisualizer;
