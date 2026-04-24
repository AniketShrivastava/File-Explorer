import { createSelector } from '@reduxjs/toolkit';
import { findNode, getPathToNode, searchTree } from '../utils/treeUtils';
import { formatSize, formatDate, getFileType } from '../utils/treeUtils';

export const selectTree = state => state.fs.tree;
export const selectCurrentFolderId = state => state.fs.currentFolderId;
export const selectSelectedId = state => state.fs.selectedId;
export const selectExpandedIds = state => new Set(state.fs.expandedIds);
export const selectSearchQuery = state => state.fs.searchQuery;
export const selectSortBy = state => state.fs.sortBy;
export const selectSortDir = state => state.fs.sortDir;
export const selectError = state => state.fs.error;
export const selectRenamingId = state => state.fs.renamingId;
export const selectViewMode = state => state.fs.viewMode;

export const selectCurrentFolder = createSelector(
  selectTree, selectCurrentFolderId,
  (tree, id) => findNode(tree, id)
);

export const selectBreadcrumbs = createSelector(
  selectTree, selectCurrentFolderId,
  (tree, id) => getPathToNode(tree, id) || []
);

export const selectSelectedNode = createSelector(
  selectTree, selectSelectedId,
  (tree, id) => id ? findNode(tree, id) : null
);

function sortItems(items, by, dir) {
  const sorted = [...items].sort((a, b) => {
    // Folders always first
    if (a.type === 'folder' && b.type !== 'folder') return -1;
    if (a.type !== 'folder' && b.type === 'folder') return 1;

    let cmp = 0;
    if (by === 'name') {
      cmp = a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
    } else if (by === 'type') {
      cmp = getFileType(a).localeCompare(getFileType(b));
    } else if (by === 'size') {
      cmp = (a.size || 0) - (b.size || 0);
    } else if (by === 'modified') {
      cmp = new Date(a.modified || 0) - new Date(b.modified || 0);
    }
    return dir === 'asc' ? cmp : -cmp;
  });
  return sorted;
}

export const selectCurrentItems = createSelector(
  selectCurrentFolder, selectSortBy, selectSortDir, selectSearchQuery,
  (folder, sortBy, sortDir, query) => {
    if (!folder || !folder.children) return [];
    let items = folder.children;
    if (query.trim()) {
      const q = query.toLowerCase();
      items = items.filter(n => n.name.toLowerCase().includes(q));
    }
    return sortItems(items, sortBy, sortDir);
  }
);

export const selectSearchResults = createSelector(
  selectTree, selectSearchQuery,
  (tree, query) => query.trim() ? searchTree(tree, query) : []
);
