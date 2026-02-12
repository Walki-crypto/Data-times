
import React, { useState, useEffect } from 'react';
import {
  Layers, ArrowRight, Link as LinkIcon, GitMerge, Share2,
  Plus, Trash2, Play, ChevronRight, Code
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import StackVisualizer from './components/StackVisualizer';
import QueueVisualizer from './components/QueueVisualizer';
import LinkedListVisualizer from './components/LinkedListVisualizer';
import BinaryTreeVisualizer from './components/BinaryTreeVisualizer';
import GraphVisualizer from './components/GraphVisualizer';
import { dsOptions, pseudocode, implementations } from './constants';

function App() {
  const [activeDS, setActiveDS] = useState('stack');
  const [items, setItems] = useState([{ id: 1, value: 10 }, { id: 2, value: 20 }]);
  const [inputValue, setInputValue] = useState('');
  const [activeLines, setActiveLines] = useState([]);
  const [operationInProgress, setOperationInProgress] = useState(false);
  const [codeTab, setCodeTab] = useState('pseudo');

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Layers': return <Layers size={20} />;
      case 'ArrowRight': return <ArrowRight size={20} />;
      case 'Link': return <LinkIcon size={20} />;
      case 'GitMerge': return <GitMerge size={20} />;
      case 'Share2': return <Share2 size={20} />;
      default: return null;
    }
  };

  const handlePush = async () => {
    if (!inputValue || operationInProgress) return;
    setOperationInProgress(true);

    // Simulate steps for pseudocode
    const steps = activeDS === 'stack' ? [0, 1, 2] : [0, 1, 2];
    for (let step of steps) {
      setActiveLines([step]);
      await new Promise(r => setTimeout(r, 600));
    }

    const newItem = { id: Date.now(), value: parseInt(inputValue) };
    setItems([...items, newItem]);
    setInputValue('');
    setActiveLines([]);
    setOperationInProgress(false);
  };

  const handlePop = async () => {
    if (items.length === 0 || operationInProgress) return;
    setOperationInProgress(true);

    const steps = activeDS === 'stack' ? [0, 1, 2, 3] : [0, 1, 2, 3];
    for (let step of steps) {
      setActiveLines([step]);
      await new Promise(r => setTimeout(r, 600));
    }

    if (activeDS === 'stack') {
      setItems(items.slice(0, -1));
    } else if (activeDS === 'queue') {
      setItems(items.slice(1));
    } else {
      setItems(items.slice(0, -1));
    }

    setActiveLines([]);
    setOperationInProgress(false);
  };

  const resetDS = (id) => {
    setActiveDS(id);
    setItems([]);
    setActiveLines([]);
  };

  const currentPseudocode = activeDS === 'stack'
    ? pseudocode.stack.push
    : (activeDS === 'queue' ? pseudocode.queue.enqueue
      : (activeDS === 'linkedlist' ? pseudocode.linkedlist.insert
        : (activeDS === 'binarytree' ? pseudocode.binarytree.insert : [])));

  const currentImplementation = implementations[activeDS] ? implementations[activeDS][codeTab] : '';

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h1>DS Visualizer<span style={{ color: 'var(--accent)' }}>.</span></h1>

        <div className="ds-selector">
          <p style={{ color: 'var(--text-dim)', fontSize: '0.8rem', marginBottom: '0.5rem', fontWeight: 600 }}>STRUCTURES</p>
          {dsOptions.map(opt => (
            <div
              key={opt.id}
              className={`ds-option ${activeDS === opt.id ? 'active' : ''}`}
              onClick={() => resetDS(opt.id)}
            >
              {getIcon(opt.icon)}
              <span>{opt.name}</span>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 'auto' }}>
          <div style={{ background: 'var(--glass)', padding: '1.2rem', borderRadius: '16px', border: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-dim)', lineHeight: 1.6 }}>Tip: Explore how operations affect the memory structure and real code implementation.</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <div className="bg-blob" style={{ top: '10%', left: '20%' }} />
        <div className="bg-blob" style={{ bottom: '20%', right: '10%', background: '#818cf8' }} />

        <div className="visualizer-stage">
          {activeDS === 'stack' && <StackVisualizer items={items} />}
          {activeDS === 'queue' && <QueueVisualizer items={items} />}
          {activeDS === 'linkedlist' && <LinkedListVisualizer items={items} />}
          {activeDS === 'binarytree' && <BinaryTreeVisualizer items={items} />}
          {activeDS === 'graph' && <GraphVisualizer items={items} />}

          {/* Code Viewer */}
          <motion.div
            className="code-viewer"
            initial={{ x: 200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <div className="code-header" style={{ padding: '0.5rem 1rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <span
                  onClick={() => setCodeTab('pseudo')}
                  style={{ cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600, color: codeTab === 'pseudo' ? 'var(--accent-light)' : 'var(--text-dim)' }}
                >
                  PSEUDO
                </span>
                <span
                  onClick={() => setCodeTab('javascript')}
                  style={{ cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600, color: codeTab === 'javascript' ? 'var(--accent-light)' : 'var(--text-dim)' }}
                >
                  JS
                </span>
                <span
                  onClick={() => setCodeTab('python')}
                  style={{ cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600, color: codeTab === 'python' ? 'var(--accent-light)' : 'var(--text-dim)' }}
                >
                  PY
                </span>
              </div>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: operationInProgress ? 'var(--warning)' : 'var(--success)' }} />
            </div>
            <div className="code-content" style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {codeTab === 'pseudo' ? (
                <>
                  {currentPseudocode.map((line, idx) => (
                    <div key={idx} className={`code-line ${activeLines.includes(idx) ? 'active' : ''}`}>
                      <span style={{ opacity: 0.3, marginRight: '1rem', fontSize: '0.7rem' }}>{idx + 1}</span>
                      {line}
                    </div>
                  ))}
                  {currentPseudocode.length === 0 && <p style={{ opacity: 0.5, fontStyle: 'italic' }}>Select a structure.</p>}
                </>
              ) : (
                <pre style={{ margin: 0, fontSize: '0.8rem', color: '#e2e8f0', fontFamily: 'JetBrains Mono, monospace', whiteSpace: 'pre-wrap' }}>
                  {currentImplementation || '// No implementation available'}
                </pre>
              )}
            </div>
          </motion.div>
        </div>

        <footer className="controls-panel">
          <input
            type="number"
            className="input-field"
            placeholder="Val"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={operationInProgress}
          />

          <button className="btn btn-primary" onClick={handlePush} disabled={operationInProgress}>
            <Plus size={18} /> {activeDS === 'stack' ? 'Push' : activeDS === 'queue' ? 'Enqueue' : 'Add'}
          </button>

          <button className="btn btn-secondary" onClick={handlePop} disabled={operationInProgress}>
            <Trash2 size={18} /> {activeDS === 'stack' ? 'Pop' : activeDS === 'queue' ? 'Dequeue' : 'Remove'}
          </button>

          <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-secondary" onClick={() => setItems([])}>Clear</button>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
