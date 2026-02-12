
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const LinkedListVisualizer = ({ items }) => {
    return (
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
            <AnimatePresence>
                {items.map((item, index) => (
                    <React.Fragment key={item.id}>
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0 }}
                            className="node"
                            style={{ position: 'relative' }}
                        >
                            <div style={{ display: 'flex', width: '100%', height: '100%' }}>
                                <div style={{ flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRight: '1px solid var(--ds-node-border)' }}>
                                    {item.value}
                                </div>
                                <div style={{ flex: 1, background: 'rgba(255,255,255,0.05)', borderRadius: '0 10px 10px 0' }} />
                            </div>
                            {index === 0 && (
                                <div style={{ position: 'absolute', top: '-25px', color: 'var(--accent)', fontSize: '0.7rem', width: '100%', textAlign: 'center' }}>HEAD</div>
                            )}
                        </motion.div>

                        {index < items.length - 1 && (
                            <motion.div
                                initial={{ opacity: 0, width: 0 }}
                                animate={{ opacity: 1, width: '40px' }}
                                exit={{ opacity: 0, width: 0 }}
                                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                <ArrowRight size={24} color="var(--ds-link)" />
                            </motion.div>
                        )}

                        {index === items.length - 1 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                style={{ marginLeft: '-30px', color: 'var(--text-dim)', fontSize: '0.8rem' }}
                            >
                                / NULL
                            </motion.div>
                        )}
                    </React.Fragment>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default LinkedListVisualizer;
