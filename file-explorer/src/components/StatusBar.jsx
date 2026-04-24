import React from 'react';
import { useSelector } from 'react-redux';
import {
  selectCurrentItems, selectSelectedNode, selectSearchQuery,
  selectSearchResults,
} from '../store/selectors';
import { formatSize } from '../utils/treeUtils';

function StatusBar() {
  const query = useSelector(selectSearchQuery);
  const items = useSelector(selectCurrentItems);
  const searchResults = useSelector(selectSearchResults);
  const selected = useSelector(selectSelectedNode);

  const displayItems = query.trim() ? searchResults : items;
  const count = displayItems.length;

  return (
    <div className="h-[22px] bg-[#f9f9f9] border-t border-[#e0e0e0] flex items-center px-4 gap-6 flex-shrink-0">
      <span className="text-[11px] text-[#616161]">
        {count} item{count !== 1 ? 's' : ''}
        {query && ` matching "${query}"`}
      </span>
      {selected && (
        <span className="text-[11px] text-[#616161]">
          Selected: <strong className="text-[#202020] font-medium">{selected.name}</strong>
          {selected.size !== undefined && selected.type !== 'folder' && ` · ${formatSize(selected.size)}`}
        </span>
      )}
    </div>
  );
}

export default StatusBar;
