import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { navigateTo, toggleExpand, selectItem, setRenamingId, renameItem, cancelRename } from '../../store/fsSlice';
import { selectExpandedIds, selectSelectedId, selectRenamingId } from '../../store/selectors';
import { FileIcon } from '../FileIcon';

function TreeNode({ node, depth = 0 }) {
  const dispatch = useDispatch();
  const expandedIds = useSelector(selectExpandedIds);
  const selectedId = useSelector(selectSelectedId);
  const renamingId = useSelector(selectRenamingId);
  const [renameVal, setRenameVal] = useState('');
  const renameRef = useRef(null);

  const isExpanded = expandedIds.has(node.id);
  const isSelected = selectedId === node.id;
  const isRenaming = renamingId === node.id;
  const hasChildren = node.type === 'folder' && node.children && node.children.length > 0;

  useEffect(() => {
    if (isRenaming) {
      setRenameVal(node.name);
      setTimeout(() => { renameRef.current?.focus(); renameRef.current?.select(); }, 30);
    }
  }, [isRenaming, node.name]);

  const handleClick = (e) => {
    e.stopPropagation();
    dispatch(selectItem(node.id));
    if (node.type === 'folder') {
      dispatch(toggleExpand(node.id));
      dispatch(navigateTo(node.id));
    }
  };

  const handleRenameCommit = () => {
    if (renameVal.trim()) dispatch(renameItem({ id: node.id, newName: renameVal }));
    else dispatch(cancelRename());
  };

  const handleRenameKey = (e) => {
    if (e.key === 'Enter') handleRenameCommit();
    if (e.key === 'Escape') dispatch(cancelRename());
    e.stopPropagation();
  };

  const indentPx = depth * 12;

  return (
    <div>
      <div
        className={`flex items-center h-[22px] cursor-pointer select-none group
          ${isSelected ? 'bg-[#cce4f7] text-[#202020]' : 'hover:bg-[#e8e8e8]'}`}
        style={{ paddingLeft: `${indentPx + 4}px` }}
        onClick={handleClick}
        onDoubleClick={() => isRenaming || dispatch(setRenamingId(node.id))}
      >
        {/* Expand arrow */}
        <span className="w-4 h-4 flex items-center justify-center flex-shrink-0 mr-0.5">
          {hasChildren ? (
            isExpanded
              ? <ChevronDown size={12} className="text-[#616161]" />
              : <ChevronRight size={12} className="text-[#616161]" />
          ) : (
            node.type === 'folder' && node.children
              ? <span className="w-3" /> : null
          )}
        </span>

        {/* Icon */}
        <span className="flex-shrink-0 mr-1.5">
          <FileIcon node={
            node.type === 'folder'
              ? { ...node, _open: isExpanded }
              : node
          } size={16} />
        </span>

        {/* Label */}
        {isRenaming ? (
          <input
            ref={renameRef}
            value={renameVal}
            onChange={e => setRenameVal(e.target.value)}
            onBlur={handleRenameCommit}
            onKeyDown={handleRenameKey}
            onClick={e => e.stopPropagation()}
            className="flex-1 text-xs bg-white border border-[#0078d4] outline-none px-1 py-0 h-5 min-w-0"
          />
        ) : (
          <span className="text-xs text-[#202020] truncate leading-none">{node.name}</span>
        )}
      </div>

      {/* Children */}
      {isExpanded && hasChildren && (
        <div>
          {node.children
            .filter(c => c.type === 'folder')
            .map(child => (
              <TreeNode key={child.id} node={child} depth={depth + 1} />
            ))}
        </div>
      )}
    </div>
  );
}

export default TreeNode;
