import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  ChevronLeft, ChevronRight, ArrowUp, Search, X,
  FolderPlus, FilePlus, Trash2, Edit2, LayoutList,
  PanelLeftClose, PanelLeftOpen, RefreshCw,
} from 'lucide-react';
import { setSearch, navigateTo, setViewMode } from '../../store/fsSlice';
import {
  selectSearchQuery, selectBreadcrumbs, selectSelectedNode,
  selectCurrentFolderId, selectViewMode,
} from '../../store/selectors';
import Breadcrumb from '../Breadcrumb';

function ToolbarBtn({ icon: Icon, label, onClick, disabled, danger }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={label}
      className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded
        text-[10px] min-w-[44px] h-[48px] transition-colors select-none
        ${disabled ? 'opacity-40 cursor-not-allowed text-[#a0a0a0]' :
          danger ? 'hover:bg-red-50 text-[#616161] hover:text-red-600 cursor-pointer' :
          'hover:bg-[#e8e8e8] text-[#202020] cursor-pointer active:bg-[#d0d0d0]'}`}
    >
      <Icon size={18} />
      <span className="leading-none">{label}</span>
    </button>
  );
}

function Topbar({ onNewFolder, onNewFile, onDelete, onRename, sidebarCollapsed, setSidebarCollapsed }) {
  const dispatch = useDispatch();
  const query = useSelector(selectSearchQuery);
  const crumbs = useSelector(selectBreadcrumbs);
  const selected = useSelector(selectSelectedNode);
  const currentId = useSelector(selectCurrentFolderId);
  const viewMode = useSelector(selectViewMode);
  const [searchFocused, setSearchFocused] = useState(false);

  const canGoUp = crumbs.length > 1;
  const hasSelection = !!selected && selected.id !== 'root';

  const handleGoUp = () => {
    if (crumbs.length > 1) dispatch(navigateTo(crumbs[crumbs.length - 2].id));
  };

  return (
    <div className="bg-[#f9f9f9] border-b border-[#e0e0e0] flex-shrink-0">
      {/* Ribbon */}
      <div className="flex items-center gap-0.5 px-2 border-b border-[#e0e0e0] h-[56px] overflow-x-auto">
        {/* Sidebar toggle */}
        <ToolbarBtn
          icon={sidebarCollapsed ? PanelLeftOpen : PanelLeftClose}
          label="Sidebar"
          onClick={() => setSidebarCollapsed(v => !v)}
        />
        <div className="w-px h-8 bg-[#e0e0e0] mx-1" />

        {/* Navigation */}
        <ToolbarBtn icon={ChevronLeft} label="Back" disabled onClick={() => {}} />
        <ToolbarBtn icon={ChevronRight} label="Forward" disabled onClick={() => {}} />
        <ToolbarBtn icon={ArrowUp} label="Up" onClick={handleGoUp} disabled={!canGoUp} />
        <ToolbarBtn icon={RefreshCw} label="Refresh" onClick={() => dispatch(navigateTo(currentId))} />

        <div className="w-px h-8 bg-[#e0e0e0] mx-1" />

        {/* File Operations */}
        <ToolbarBtn icon={FolderPlus} label="New folder" onClick={onNewFolder} />
        <ToolbarBtn icon={FilePlus} label="New file" onClick={onNewFile} />

        <div className="w-px h-8 bg-[#e0e0e0] mx-1" />

        <ToolbarBtn icon={Edit2} label="Rename" onClick={onRename} disabled={!hasSelection} />
        <ToolbarBtn icon={Trash2} label="Delete" onClick={onDelete} disabled={!hasSelection} danger />

        <div className="w-px h-8 bg-[#e0e0e0] mx-1" />

        {/* View */}
        <ToolbarBtn
          icon={LayoutList}
          label="Details"
          onClick={() => dispatch(setViewMode(viewMode === 'details' ? 'list' : 'details'))}
        />
      </div>

      {/* Address + Search bar */}
      <div className="flex items-center gap-2 px-2 py-1.5">
        <Breadcrumb />

        {/* Search */}
        <div className={`flex items-center gap-1.5 border rounded px-2 h-8 bg-white transition-all
          ${searchFocused ? 'border-[#0078d4] w-56' : 'border-[#e0e0e0] w-44 hover:border-[#a0a0a0]'}`}>
          <Search size={13} className="text-[#a0a0a0] flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={e => dispatch(setSearch(e.target.value))}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder="Search"
            className="flex-1 text-xs outline-none bg-transparent text-[#202020] placeholder-[#a0a0a0] min-w-0"
          />
          {query && (
            <button onClick={() => dispatch(setSearch(''))} className="text-[#a0a0a0] hover:text-[#202020]">
              <X size={12} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Topbar;
