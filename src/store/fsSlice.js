import { createSlice } from '@reduxjs/toolkit';
import { INITIAL_FS, uid } from '../data/filesystem';
import {
  updateNode, deleteNode, addNode, moveNode,
  validateName, findNode, getAncestorIds,
} from '../utils/treeUtils';

const initialState = {
  tree: INITIAL_FS,
  currentFolderId: 'root',
  selectedId: null,
  expandedIds: new Set(['root', 'desktop', 'documents', 'downloads']),
  searchQuery: '',
  sortBy: 'name',       // 'name' | 'type' | 'size' | 'modified'
  sortDir: 'asc',       // 'asc' | 'desc'
  error: null,
  renamingId: null,
  viewMode: 'details',  // 'details' | 'list'
};

// Serialize Set to array for Redux (immer can't clone Set)
function toPlain(state) {
  return {
    ...state,
    expandedIds: state.expandedIds instanceof Set
      ? [...state.expandedIds]
      : state.expandedIds,
  };
}

const fsSlice = createSlice({
  name: 'fs',
  initialState: toPlain(initialState),
  reducers: {
    // Navigate into a folder
    navigateTo(state, { payload: folderId }) {
      state.currentFolderId = folderId;
      state.selectedId = folderId;
      state.searchQuery = '';
      state.error = null;
      // Expand ancestors
      const ancestors = getAncestorIds(state.tree, folderId);
      const expanded = new Set(state.expandedIds);
      ancestors.forEach(id => expanded.add(id));
      expanded.add(folderId);
      state.expandedIds = [...expanded];
    },

    // Toggle sidebar expansion
    toggleExpand(state, { payload: id }) {
      const expanded = new Set(state.expandedIds);
      if (expanded.has(id)) expanded.delete(id);
      else expanded.add(id);
      state.expandedIds = [...expanded];
    },

    // Expand a node (sidebar drill-down)
    expandNode(state, { payload: id }) {
      const expanded = new Set(state.expandedIds);
      expanded.add(id);
      state.expandedIds = [...expanded];
    },

    // Select an item
    selectItem(state, { payload: id }) {
      state.selectedId = id;
      state.error = null;
    },

    clearSelection(state) {
      state.selectedId = null;
    },

    // Create file or folder
    createItem(state, { payload: { parentId, name, type } }) {
      const err = validateName(state.tree, parentId, name);
      if (err) { state.error = err; return; }
      const trimmed = name.trim();
      const parts = trimmed.split('.');
      const ext = type === 'file' && parts.length > 1 ? parts[parts.length - 1].toLowerCase() : undefined;
      const newNode = {
        id: uid(),
        name: trimmed,
        type,
        ...(type === 'folder' ? { children: [] } : {
          ext,
          size: 0,
          modified: new Date().toISOString(),
          content: '',
        }),
      };
      state.tree = addNode(state.tree, parentId, newNode);
      state.selectedId = newNode.id;
      state.error = null;
      // Ensure parent is expanded
      const expanded = new Set(state.expandedIds);
      expanded.add(parentId);
      state.expandedIds = [...expanded];
    },

    // Rename a node
    renameItem(state, { payload: { id, newName } }) {
      const parent = findNode(state.tree, state.currentFolderId);
      const actualParentId = (() => {
        // find parent of id
        function fp(tree, target, par) {
          if (tree.id === target) return par?.id || 'root';
          if (tree.children) for (const c of tree.children) {
            const r = fp(c, target, tree);
            if (r) return r;
          }
          return null;
        }
        return fp(state.tree, id, null) || 'root';
      })();
      const err = validateName(state.tree, actualParentId, newName, id);
      if (err) { state.error = err; return; }
      const trimmed = newName.trim();
      const parts = trimmed.split('.');
      const ext = parts.length > 1 ? parts[parts.length - 1].toLowerCase() : undefined;
      state.tree = updateNode(state.tree, id, node => ({
        ...node,
        name: trimmed,
        ...(node.type === 'file' ? { ext } : {}),
      }));
      state.renamingId = null;
      state.error = null;
    },

    // Delete a node
    deleteItem(state, { payload: id }) {
      state.tree = deleteNode(state.tree, id);
      if (state.selectedId === id) state.selectedId = null;
      if (state.currentFolderId === id) state.currentFolderId = 'root';
      state.renamingId = null;
      state.error = null;
    },

    // Move (drag-and-drop)
    moveItem(state, { payload: { nodeId, targetFolderId } }) {
      if (nodeId === targetFolderId) return;
      state.tree = moveNode(state.tree, nodeId, targetFolderId);
      const expanded = new Set(state.expandedIds);
      expanded.add(targetFolderId);
      state.expandedIds = [...expanded];
    },

    // Search
    setSearch(state, { payload: query }) {
      state.searchQuery = query;
      state.selectedId = null;
    },

    // Sort
    setSort(state, { payload: { by, dir } }) {
      state.sortBy = by;
      state.sortDir = dir;
    },

    toggleSortDir(state) {
      state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
    },

    // Sort by column (toggle if same, else set asc)
    sortByColumn(state, { payload: column }) {
      if (state.sortBy === column) {
        state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortBy = column;
        state.sortDir = 'asc';
      }
    },

    setError(state, { payload: msg }) {
      state.error = msg;
    },

    clearError(state) {
      state.error = null;
    },

    setRenamingId(state, { payload: id }) {
      state.renamingId = id;
      state.selectedId = id;
    },

    cancelRename(state) {
      state.renamingId = null;
    },

    setViewMode(state, { payload: mode }) {
      state.viewMode = mode;
    },
  },
});

export const {
  navigateTo, toggleExpand, expandNode,
  selectItem, clearSelection,
  createItem, renameItem, deleteItem, moveItem,
  setSearch, setSort, toggleSortDir, sortByColumn,
  setError, clearError,
  setRenamingId, cancelRename,
  setViewMode,
} = fsSlice.actions;

export default fsSlice.reducer;
