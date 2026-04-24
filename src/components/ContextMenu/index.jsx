import React, { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { FilePlus, FolderPlus, Edit2, Trash2, FolderOpen, Eye } from 'lucide-react';
import { deleteItem, setRenamingId, navigateTo, selectItem } from '../../store/fsSlice';

function MenuItem({ icon: Icon, label, onClick, danger, disabled, divider }) {
  if (divider) return <div className="border-t border-[#e0e0e0] my-0.5 mx-1" />;
  return (
    <button
      onClick={disabled ? undefined : onClick}
      className={`flex items-center gap-2.5 w-full px-3 py-1.5 text-xs text-left
        ${disabled ? 'text-[#c0c0c0] cursor-default' :
          danger ? 'text-red-600 hover:bg-red-50 cursor-pointer' :
          'text-[#202020] hover:bg-[#e8e8e8] cursor-pointer'}`}
    >
      {Icon && <Icon size={14} className="flex-shrink-0" />}
      {label}
    </button>
  );
}

function ContextMenu({ x, y, node, onClose, onNewFolder, onNewFile }) {
  const dispatch = useDispatch();
  const menuRef = useRef(null);

  // Adjust position to avoid going off screen
  useEffect(() => {
    if (!menuRef.current) return;
    const el = menuRef.current;
    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (rect.right > vw) el.style.left = `${x - rect.width}px`;
    if (rect.bottom > vh) el.style.top = `${y - rect.height}px`;
  }, [x, y]);

  useEffect(() => {
    const close = () => onClose();
    document.addEventListener('mousedown', close, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); }, { once: true });
    return () => document.removeEventListener('mousedown', close, true);
  }, [onClose]);

  const handleDelete = () => {
    dispatch(deleteItem(node.id));
    onClose();
  };

  const handleRename = () => {
    dispatch(selectItem(node.id));
    dispatch(setRenamingId(node.id));
    onClose();
  };

  const handleOpen = () => {
    if (node.type === 'folder') dispatch(navigateTo(node.id));
    else dispatch(selectItem(node.id));
    onClose();
  };

  const isFolder = node?.type === 'folder';

  return (
    <div
      ref={menuRef}
      className="fixed z-50 bg-white border border-[#d0d0d0] shadow-lg rounded py-1 min-w-[180px]"
      style={{ top: y, left: x }}
      onMouseDown={e => e.stopPropagation()}
    >
      {node ? (
        <>
          <MenuItem
            icon={isFolder ? FolderOpen : Eye}
            label={isFolder ? 'Open' : 'View'}
            onClick={handleOpen}
          />
          <MenuItem divider />
          {isFolder && (
            <>
              <MenuItem icon={FolderPlus} label="New folder" onClick={() => { onNewFolder(node.id); onClose(); }} />
              <MenuItem icon={FilePlus} label="New file" onClick={() => { onNewFile(node.id); onClose(); }} />
              <MenuItem divider />
            </>
          )}
          <MenuItem icon={Edit2} label="Rename" onClick={handleRename} />
          <MenuItem divider />
          <MenuItem icon={Trash2} label="Delete" onClick={handleDelete} danger />
        </>
      ) : (
        <>
          <MenuItem icon={FolderPlus} label="New folder" onClick={() => { onNewFolder(); onClose(); }} />
          <MenuItem icon={FilePlus} label="New file" onClick={() => { onNewFile(); onClose(); }} />
        </>
      )}
    </div>
  );
}

export default ContextMenu;
