import React, { useState } from 'react';
import { BRANCHES, TREE, costOf, nodeLevel, recommendNode, visibility } from '@/game/tree';
import TreeNode from './TreeNode';
import NodeDetail from './NodeDetail';

const BRANCH_COLOR = {
  valor: '#d9a93a',
  control: '#8b6fae',
  movimiento: '#5c86a8',
  supervivencia: '#6b8e4e',
  fortuna: '#b5483a',
  comercio: '#c9a227',
};

// Árbol dibujado de verdad: raíz abajo y una rama visible cada vez, con sus
// bifurcaciones. Los nodos se colorean por rama y se desbloquean en cadena.
export default function SkillTreePanel({ save, onBuy }) {
  const rec = recommendNode(save);
  const [branch, setBranch] = useState(() => (rec && rec.branch ? rec.branch : 'valor'));
  const [selectedId, setSelectedId] = useState(() => (rec ? rec.id : 'valorBase'));

  const visible = TREE.filter((n) => !n.branch || n.branch === branch);
  const cols = visible.map((n) => n.col);
  const rows = visible.map((n) => n.row);
  const minCol = Math.min(...cols);
  const maxCol = Math.max(...cols);
  const minRow = Math.min(...rows);
  const maxRow = Math.max(...rows);
  const center = (minCol + maxCol) / 2;
  const half = Math.max(1, (maxCol - minCol) / 2);
  const rowSpan = Math.max(1, maxRow - minRow);

  const xOf = (col) => 50 + ((col - center) / half) * 34;
  const yOf = (row) => 88 - (row - minRow) * (76 / rowSpan);

  const selected = TREE.find((n) => n.id === selectedId) || null;
  const ordered = [...visible].sort((a, b) => a.row - b.row || a.col - b.col);

  return (
    <div className="tree-panel">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap gap-1">
          {BRANCHES.map((b) => (
            <button
              key={b.id}
              type="button"
              className={`equip-chip ${branch === b.id ? 'equip-chip-on' : ''}`}
              onClick={() => setBranch(b.id)}
              title={b.hint}
            >
              {b.name}
            </button>
          ))}
        </div>

        <div className="tree-canvas">
          <svg className="tree-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
            {visible.map((node) => {
              if (!node.parent) return null;
              const parent = visible.find((n) => n.id === node.parent);
              if (!parent) return null;
              const vis = visibility(save, node);
              if (vis === 'hidden') return null;
              const on = vis === 'owned';
              return (
                <line
                  key={`l-${node.id}`}
                  x1={xOf(parent.col)}
                  y1={yOf(parent.row)}
                  x2={xOf(node.col)}
                  y2={yOf(node.row)}
                  stroke={on ? BRANCH_COLOR[node.branch] || '#6b8e4e' : 'rgba(122,82,48,0.6)'}
                  strokeWidth={on ? 6 : 4}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  opacity={on ? 1 : 0.8}
                />
              );
            })}
          </svg>

          {ordered.map((node) => (
            <TreeNode
              key={node.id}
              node={node}
              vis={visibility(save, node)}
              level={nodeLevel(save, node.id)}
              cost={costOf(save, node)}
              selected={node.id === selectedId}
              x={xOf(node.col)}
              y={yOf(node.row)}
              onSelect={setSelectedId}
            />
          ))}
        </div>
      </div>

      <NodeDetail save={save} node={selected} onBuy={onBuy} />
    </div>
  );
}