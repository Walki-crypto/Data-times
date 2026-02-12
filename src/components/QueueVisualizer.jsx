
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const QueueVisualizer = ({ items }) => {
    return (
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{ color: 'var(--text-dim)', fontSize: '0.8rem', marginRight: '20px' }}>EXIT ←</div>
            <AnimatePresence mode="popLayout">
                {items.map((item, index) => (
                    <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 100, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -100, scale: 0.5 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className={`node ${index === 0 ? 'highlight' : ''}`}
                    >
                        {item.value}
                        {index === 0 && (
                            <div style={{ position: 'absolute', top: '-30px', color: 'var(--accent)', fontSize: '0.7rem' }}>FRONT</div>
                        )}
                        {index === items.length - 1 && (
                            <div style={{ position: 'absolute', bottom: '-30px', color: 'var(--accent)', fontSize: '0.7rem' }}>REAR</div>
                        )}
                    </motion.div>
                ))}
            </AnimatePresence>
            <div style={{ color: 'var(--text-dim)', fontSize: '0.8rem', marginLeft: '20px' }}>← ENTER</div>
        </div>
    );
};

export default QueueVisualizer;
