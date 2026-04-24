import React, { useState, useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Toaster, toast } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import FileTable from './components/FileTable';
import FileViewer from './components/FileViewer';
import StatusBar from './components/StatusBar';
import ContextMenu from './components/ContextMenu';
import NewItemDialog from './components/Dialogs/NewItemDialog';
import DeleteDialog from './components/Dialogs/DeleteDialog';
import { selectError, selectSelectedNode, selectCurrentFolderId } from './store/selectors';
import { clearError, setRenamingId } from './store/fsSlice';

function App() {
  const dispatch = useDispatch();
  const error = useSelector(selectError);
  const selectedNode = useSelector(selectSelectedNode);
  const currentFolderId = useSelector(selectCurrentFolderId);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showDetails, setShowDetails] = useState(true);
  const [newItemDialog, setNewItemDialog] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState(null);
  const [ctxMenu, setCtxMenu] = useState(null);

  useEffect(() => {
    if (error) {
      toast.error(error, { duration: 3000, id: 'fs-error' });
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const closeCtx = useCallback(() => setCtxMenu(null), []);

  const handleContextMenu = useCallback((e, node) => {
    e.preventDefault();
    e.stopPropagation();
    setCtxMenu({ x: e.clientX, y: e.clientY, node });
  }, []);

  const handleBgContextMenu = useCallback((e) => {
    if (!e.target.closest('tr[data-id]') && !e.target.closest('[data-id]')) {
      e.preventDefault();
      setCtxMenu({ x: e.clientX, y: e.clientY, node: null });
    }
  }, []);

  const handleNewFolder = useCallback((parentId) => {
    setNewItemDialog({ type: 'folder', parentId: parentId || currentFolderId });
  }, [currentFolderId]);

  const handleNewFile = useCallback((parentId) => {
    setNewItemDialog({ type: 'file', parentId: parentId || currentFolderId });
  }, [currentFolderId]);

  const handleDelete = useCallback(() => {
    if (selectedNode && selectedNode.id !== 'root') setDeleteDialog(selectedNode);
    else toast.error('Select an item to delete.');
  }, [selectedNode]);

  const handleRename = useCallback(() => {
    if (selectedNode && selectedNode.id !== 'root') dispatch(setRenamingId(selectedNode.id));
    else toast.error('Select an item to rename.');
  }, [selectedNode, dispatch]);

  return (
    <div className="flex flex-col h-screen bg-[#f3f3f3] overflow-hidden" style={{ fontFamily: '"Segoe UI", system-ui, sans-serif' }}>
      <Toaster position="bottom-right" toastOptions={{
        style: { fontSize: '12px', padding: '8px 12px', borderRadius: '4px' },
        error: { style: { border: '1px solid #ffcdd2', background: '#fff5f5', color: '#b71c1c' } },
      }} />

      <Topbar
        onNewFolder={() => handleNewFolder()}
        onNewFile={() => handleNewFile()}
        onDelete={handleDelete}
        onRename={handleRename}
        sidebarCollapsed={sidebarCollapsed}
        setSidebarCollapsed={setSidebarCollapsed}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar collapsed={sidebarCollapsed} />
        <div className="flex flex-1 overflow-hidden" onContextMenu={handleBgContextMenu}>
          <FileTable onContextMenu={handleContextMenu} />
          {showDetails && <FileViewer onClose={() => setShowDetails(false)} />}
        </div>
      </div>

      <StatusBar />

      {ctxMenu && (
        <ContextMenu
          x={ctxMenu.x} y={ctxMenu.y} node={ctxMenu.node}
          onClose={closeCtx}
          onNewFolder={handleNewFolder}
          onNewFile={handleNewFile}
        />
      )}

      {newItemDialog && (
        <NewItemDialog
          type={newItemDialog.type}
          parentId={newItemDialog.parentId}
          onClose={() => setNewItemDialog(null)}
        />
      )}

      {deleteDialog && (
        <DeleteDialog node={deleteDialog} onClose={() => setDeleteDialog(null)} />
      )}
    </div>
  );
}

export default App;
