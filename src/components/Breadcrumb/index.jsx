import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { ChevronRight } from 'lucide-react';
import { navigateTo } from '../../store/fsSlice';
import { selectBreadcrumbs } from '../../store/selectors';

function Breadcrumb() {
  const crumbs = useSelector(selectBreadcrumbs);
  const dispatch = useDispatch();

  return (
    <nav className="flex items-center h-8 px-2 bg-white border border-[#e0e0e0] rounded min-w-0 flex-1 overflow-x-auto">
      {crumbs.map((node, i) => {
        const isLast = i === crumbs.length - 1;
        return (
          <React.Fragment key={node.id}>
            {i > 0 && <ChevronRight size={12} className="text-[#a0a0a0] mx-0.5 flex-shrink-0" />}
            <button
              onClick={() => !isLast && dispatch(navigateTo(node.id))}
              className={`text-xs px-1.5 py-0.5 rounded flex-shrink-0 whitespace-nowrap
                ${isLast
                  ? 'text-[#202020] font-medium cursor-default'
                  : 'text-[#0078d4] hover:bg-[#cce4f7] cursor-pointer'}`}
            >
              {node.name}
            </button>
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export default Breadcrumb;
