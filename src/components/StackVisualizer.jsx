
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StackVisualizer = ({ items }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '8px', alignItems: 'center' }}>
            <AnimatePresence>
                {items.map((item, index) => (
                    <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: -50, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 100, scale: 0.5 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className={`node ${index === items.length - 1 ? 'highlight' : ''}`}
                    >
                        {item.value}
                        {index === items.length - 1 && (
                            <div style={{ position: 'absolute', left: '-60px', color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                TOP →
                            </div>
                        )}
                    </motion.div>
                ))}
            </AnimatePresence>
            <div style={{
                width: '80px',
                height: '10px',
                background: 'var(--ds-node-border)',
                borderRadius: '5px',
                marginTop: '10px'
            }} />
        </div>
    );
};

export default StackVisualizer;
