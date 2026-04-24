import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import {
  navigateTo, selectItem, sortByColumn,
  setRenamingId, renameItem, cancelRename, deleteItem,
} from '../../store/fsSlice';
import {
  selectCurrentItems, selectSelectedId, selectSortBy,
  selectSortDir, selectRenamingId, selectSearchQuery,
  selectCurrentFolderId, selectSearchResults,
} from '../../store/selectors';
import { formatSize, formatDate, getFileType } from '../../utils/treeUtils';
import FileIcon from '../FileIcon';

function SortIcon({ col, sortBy, sortDir }) {
  if (sortBy !== col) return <ChevronsUpDown size={12} className="text-[#c0c0c0]" />;
  return sortDir === 'asc'
    ? <ChevronUp size={12} className="text-[#0078d4]" />
    : <ChevronDown size={12} className="text-[#0078d4]" />;
}

function RenameInput({ node, onCommit, onCancel }) {
  const [val, setVal] = useState(node.name);
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); ref.current?.select(); }, []);
  return (
    <input
      ref={ref}
      value={val}
      onChange={e => setVal(e.target.value)}
      onBlur={() => val.trim() ? onCommit(val) : onCancel()}
      onKeyDown={e => {
        if (e.key === 'Enter') val.trim() ? onCommit(val) : onCancel();
        if (e.key === 'Escape') onCancel();
        e.stopPropagation();
      }}
      onClick={e => e.stopPropagation()}
      className="w-full text-xs border border-[#0078d4] outline-none px-1 py-0 bg-white h-5"
    />
  );
}

function FileRow({ node, isSelected, isRenaming, onSelect, onOpen, onRenameCommit, onRenameCancel, onContextMenu }) {
  return (
    <tr
      className={`group cursor-pointer border-b border-transparent select-none
        ${isSelected ? 'bg-[#cce4f7]' : 'hover:bg-[#f0f0f0]'}`}
      onClick={() => onSelect(node.id)}
      onDoubleClick={() => onOpen(node)}
      onContextMenu={e => onContextMenu(e, node)}
    >
      {/* Name */}
      <td className="py-0.5 px-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex-shrink-0"><FileIcon node={node} size={16} /></span>
          {isRenaming ? (
            <div className="flex-1 min-w-0">
              <RenameInput node={node} onCommit={onRenameCommit} onCancel={onRenameCancel} />
            </div>
          ) : (
            <span className="text-xs text-[#202020] truncate">{node.name}</span>
          )}
        </div>
      </td>
      {/* Date modified */}
      <td className="py-0.5 px-2 text-xs text-[#616161] whitespace-nowrap w-44">{formatDate(node.modified)}</td>
      {/* Type */}
      <td className="py-0.5 px-2 text-xs text-[#616161] whitespace-nowrap w-36">{getFileType(node)}</td>
      {/* Size */}
      <td className="py-0.5 px-2 text-xs text-[#616161] text-right whitespace-nowrap w-24 pr-4">
        {node.type === 'folder' ? '' : formatSize(node.size)}
      </td>
    </tr>
  );
}

function FileTable({ onContextMenu }) {
  const dispatch = useDispatch();
  const query = useSelector(selectSearchQuery);
  const currentItems = useSelector(selectCurrentItems);
  const searchResults = useSelector(selectSearchResults);
  const selectedId = useSelector(selectSelectedId);
  const sortBy = useSelector(selectSortBy);
  const sortDir = useSelector(selectSortDir);
  const renamingId = useSelector(selectRenamingId);
  const currentFolderId = useSelector(selectCurrentFolderId);

  const items = query.trim() ? searchResults : currentItems;
  const isSearch = !!query.trim();

  const handleOpen = useCallback((node) => {
    if (node.type === 'folder') {
      dispatch(navigateTo(node.id));
    } else {
      dispatch(selectItem(node.id));
    }
  }, [dispatch]);

  const handleSelect = useCallback((id) => {
    dispatch(selectItem(id));
  }, [dispatch]);

  const handleSort = (col) => dispatch(sortByColumn(col));

  const handleKeyDown = (e) => {
    if (e.key === 'Delete' && selectedId) dispatch(deleteItem(selectedId));
    if (e.key === 'F2' && selectedId) dispatch(setRenamingId(selectedId));
  };

  const columns = [
    { key: 'name', label: 'Name', className: 'text-left' },
    { key: 'modified', label: 'Date modified', className: 'text-left w-44' },
    { key: 'type', label: 'Type', className: 'text-left w-36' },
    { key: 'size', label: 'Size', className: 'text-right w-24 pr-4' },
  ];

  return (
    <div
      className="flex-1 overflow-auto focus:outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onClick={e => { if (e.target === e.currentTarget) dispatch({ type: 'fs/clearSelection' }); }}
    >
      {isSearch && (
        <div className="px-4 py-2 text-xs text-[#616161] bg-[#fffbe6] border-b border-[#e0e0e0]">
          Search results for <strong>"{query}"</strong> — {items.length} item{items.length !== 1 ? 's' : ''} found
        </div>
      )}

      <table className="w-full border-collapse min-w-[480px]">
        <thead className="sticky top-0 z-10 bg-[#f3f3f3]">
          <tr className="border-b border-[#e0e0e0]">
            {columns.map(col => (
              <th
                key={col.key}
                className={`py-1 px-2 font-normal text-xs text-[#616161] select-none cursor-pointer
                  hover:bg-[#e8e8e8] ${col.className}`}
                onClick={() => handleSort(col.key)}
              >
                <span className="flex items-center gap-1">
                  {col.label}
                  <SortIcon col={col.key} sortBy={sortBy} sortDir={sortDir} />
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan={4} className="py-16 text-center text-xs text-[#a0a0a0]">
                {isSearch ? `No items match "${query}"` : 'This folder is empty'}
              </td>
            </tr>
          ) : (
            items.map(node => (
              <FileRow
                key={node.id}
                node={node}
                isSelected={selectedId === node.id}
                isRenaming={renamingId === node.id}
                onSelect={handleSelect}
                onOpen={handleOpen}
                onRenameCommit={(name) => dispatch(renameItem({ id: node.id, newName: name }))}
                onRenameCancel={() => dispatch(cancelRename())}
                onContextMenu={onContextMenu}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default FileTable;
