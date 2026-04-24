import React from 'react';
import { useSelector } from 'react-redux';
import { X } from 'lucide-react';
import { selectSelectedNode } from '../../store/selectors';
import { formatSize, formatDate, getFileType } from '../../utils/treeUtils';
import FileIcon from '../FileIcon';

function InfoRow({ label, value }) {
  return (
    <div className="flex flex-col py-1.5 border-b border-[#f0f0f0] last:border-0">
      <span className="text-[10px] text-[#a0a0a0] uppercase tracking-wide">{label}</span>
      <span className="text-xs text-[#202020] mt-0.5 break-words">{value || '—'}</span>
    </div>
  );
}

function FileViewer({ onClose }) {
  const node = useSelector(selectSelectedNode);

  if (!node) {
    return (
      <div className="w-[240px] border-l border-[#e0e0e0] bg-[#fafafa] flex items-center justify-center flex-shrink-0">
        <p className="text-xs text-[#c0c0c0] text-center px-4">Select a file or folder to see details</p>
      </div>
    );
  }

  const isTextPreviewable = ['txt', 'md', 'js', 'ts', 'jsx', 'tsx', 'html', 'css', 'json', 'env', 'py'].includes((node.ext || '').toLowerCase());

  return (
    <div className="w-[240px] border-l border-[#e0e0e0] bg-[#fafafa] flex flex-col flex-shrink-0 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-[#e0e0e0]">
        <span className="text-xs font-medium text-[#202020]">Details</span>
        {onClose && (
          <button onClick={onClose} className="text-[#a0a0a0] hover:text-[#202020]">
            <X size={12} />
          </button>
        )}
      </div>

      {/* Icon + Name */}
      <div className="flex flex-col items-center py-5 px-3 border-b border-[#e0e0e0] bg-white">
        <FileIcon node={node} size={40} />
        <p className="text-xs font-medium text-[#202020] mt-2 text-center break-all">{node.name}</p>
        <p className="text-[10px] text-[#a0a0a0] mt-0.5">{getFileType(node)}</p>
      </div>

      {/* Properties */}
      <div className="flex-1 overflow-y-auto px-3 py-2">
        <InfoRow label="Type" value={getFileType(node)} />
        {node.size !== undefined && node.type !== 'folder' && (
          <InfoRow label="Size" value={formatSize(node.size)} />
        )}
        {node.type === 'folder' && node.children && (
          <InfoRow label="Contains" value={`${node.children.length} item${node.children.length !== 1 ? 's' : ''}`} />
        )}
        {node.modified && <InfoRow label="Date modified" value={formatDate(node.modified)} />}
        {node.ext && <InfoRow label="Extension" value={`.${node.ext}`} />}
      </div>

      {/* Content preview */}
      {isTextPreviewable && node.content && (
        <div className="border-t border-[#e0e0e0] flex flex-col overflow-hidden" style={{ maxHeight: '200px' }}>
          <p className="text-[10px] text-[#a0a0a0] uppercase tracking-wide px-3 py-1.5 border-b border-[#f0f0f0]">Preview</p>
          <pre className="text-[10px] font-mono text-[#616161] p-3 overflow-auto flex-1 whitespace-pre-wrap break-all leading-relaxed">
            {node.content.slice(0, 600)}{node.content.length > 600 ? '\n...' : ''}
          </pre>
        </div>
      )}
    </div>
  );
}

export default FileViewer;
