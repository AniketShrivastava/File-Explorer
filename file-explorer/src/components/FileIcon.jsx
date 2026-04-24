import React from 'react';
import { getIconColor } from '../utils/iconUtils';

function FolderIcon({ size = 16, open = false, color = '#FFC107' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      {open ? (
        <>
          <path d="M1 3.5C1 2.67 1.67 2 2.5 2H6l1 1.5h6.5C14.33 3.5 15 4.17 15 5v7c0 .83-.67 1.5-1.5 1.5h-11C1.67 13.5 1 12.83 1 12V3.5z" fill={color} opacity="0.9" />
          <path d="M1 5.5h14l-1.5 7H2.5L1 5.5z" fill={color} />
        </>
      ) : (
        <>
          <path d="M1.5 3C1.22 3 1 3.22 1 3.5v9c0 .28.22.5.5.5h13c.28 0 .5-.22.5-.5V5.5c0-.28-.22-.5-.5-.5H7.5L6 3H1.5z" fill={color} />
          <path d="M1 5.5h14" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" />
        </>
      )}
    </svg>
  );
}

function GenericFileIcon({ size = 16, color = '#757575', ext = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M3 1h7l4 4v10H3V1z" fill="white" stroke={color} strokeWidth="1" />
      <path d="M10 1l4 4h-4V1z" fill={color} opacity="0.6" />
      {ext && (
        <text x="8" y="12.5" textAnchor="middle" fontSize="4" fontFamily="'Segoe UI', sans-serif" fontWeight="600" fill={color}>
          {ext.toUpperCase().slice(0, 4)}
        </text>
      )}
    </svg>
  );
}

// Specific icon types
function ImageIcon({ size, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <rect x="1" y="1" width="14" height="14" rx="1" fill="white" stroke={color} strokeWidth="1" />
      <circle cx="5" cy="5" r="1.5" fill={color} opacity="0.7" />
      <path d="M1 11l4-4 3 3 2-2 5 5H1v-2z" fill={color} opacity="0.5" />
    </svg>
  );
}

function CodeIcon({ size, color, label }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M3 1h7l4 4v10H3V1z" fill="white" stroke={color} strokeWidth="1" />
      <path d="M10 1l4 4h-4V1z" fill={color} opacity="0.6" />
      <text x="8" y="12.5" textAnchor="middle" fontSize="3.5" fontFamily="'Segoe UI', monospace" fontWeight="700" fill={color}>
        {label}
      </text>
    </svg>
  );
}

export function FileIcon({ node, size = 16 }) {
  const color = getIconColor(node);
  if (node.type === 'folder') return <FolderIcon size={size} color={color} />;

  const ext = (node.ext || '').toLowerCase();
  const imgExts = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp'];
  if (imgExts.includes(ext)) return <ImageIcon size={size} color={color} />;

  const codeLabels = { html: 'HTML', css: 'CSS', js: 'JS', ts: 'TS', tsx: 'TSX', jsx: 'JSX', json: 'JSON', md: 'MD', py: 'PY' };
  if (codeLabels[ext]) return <CodeIcon size={size} color={color} label={codeLabels[ext]} />;

  return <GenericFileIcon size={size} color={color} ext={ext} />;
}

export function FolderIconComp({ size = 16, open = false }) {
  return <FolderIcon size={size} open={open} />;
}

export default FileIcon;
