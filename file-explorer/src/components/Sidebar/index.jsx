import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { HardDrive, Monitor } from 'lucide-react';
import TreeNode from './TreeNode';
import { selectTree } from '../../store/selectors';
import { navigateTo } from '../../store/fsSlice';

function Sidebar({ collapsed }) {
  const tree = useSelector(selectTree);
  const dispatch = useDispatch();

  if (collapsed) return null;

  return (
    <aside className="w-[220px] min-w-[180px] max-w-[300px] bg-[#fafafa] border-r border-[#e0e0e0] flex flex-col overflow-hidden flex-shrink-0">
      {/* Quick Access Header */}
      <div className="px-3 pt-3 pb-1">
        <p className="text-[10px] font-semibold text-[#616161] uppercase tracking-widest mb-1">Quick access</p>
        <button
          onClick={() => dispatch(navigateTo('root'))}
          className="flex items-center gap-1.5 w-full text-left px-2 py-1 rounded hover:bg-[#e8e8e8] text-xs text-[#202020]"
        >
          <Monitor size={14} className="text-[#0078d4]" />
          This PC
        </button>
      </div>

      {/* Divider */}
      <div className="border-t border-[#e0e0e0] mx-2 my-1" />

      {/* Folders header */}
      <div className="px-3 py-1">
        <p className="text-[10px] font-semibold text-[#616161] uppercase tracking-widest">Folders</p>
      </div>

      {/* Tree */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden pb-4">
        {tree.children?.map(node => (
          <TreeNode key={node.id} node={node} depth={0} />
        ))}
      </div>

      {/* Storage indicator */}
      <div className="border-t border-[#e0e0e0] px-3 py-2">
        <div className="flex items-center gap-1.5 mb-1">
          <HardDrive size={12} className="text-[#616161]" />
          <span className="text-[10px] text-[#616161]">Local Disk (C:)</span>
        </div>
        <div className="w-full h-1.5 bg-[#e0e0e0] rounded-full overflow-hidden">
          <div className="h-full bg-[#0078d4] rounded-full" style={{ width: '42%' }} />
        </div>
        <p className="text-[10px] text-[#616161] mt-0.5">116 GB free of 256 GB</p>
      </div>
    </aside>
  );
}

export default Sidebar;
