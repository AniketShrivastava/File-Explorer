import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X, FolderPlus, FilePlus } from 'lucide-react';
import { createItem } from '../../store/fsSlice';
import { selectTree, selectCurrentFolderId } from '../../store/selectors';
import { validateName } from '../../utils/treeUtils';

function NewItemDialog({ type, parentId: propParentId, onClose }) {
  const dispatch = useDispatch();
  const tree = useSelector(selectTree);
  const currentFolderId = useSelector(selectCurrentFolderId);
  const parentId = propParentId || currentFolderId;

  const defaultName = type === 'folder' ? 'New folder' : 'New file.txt';
  const [name, setName] = useState(defaultName);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.select();
  }, []);

  const handleSubmit = () => {
    const err = validateName(tree, parentId, name);
    if (err) { setError(err); return; }
    dispatch(createItem({ parentId, name: name.trim(), type }));
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
    if (e.key === 'Escape') onClose();
  };

  const Icon = type === 'folder' ? FolderPlus : FilePlus;
  const title = type === 'folder' ? 'New Folder' : 'New File';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20">
      <div className="bg-white border border-[#e0e0e0] shadow-xl rounded w-[340px]">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#e0e0e0]">
          <div className="flex items-center gap-2">
            <Icon size={16} className="text-[#0078d4]" />
            <span className="text-sm font-medium text-[#202020]">{title}</span>
          </div>
          <button onClick={onClose} className="text-[#a0a0a0] hover:text-[#202020] p-0.5 rounded hover:bg-[#f0f0f0]">
            <X size={14} />
          </button>
        </div>

        {/* Body */}
        <div className="px-4 py-4">
          <label className="block text-xs text-[#616161] mb-1.5">
            {type === 'folder' ? 'Folder name' : 'File name'}
          </label>
          <input
            ref={inputRef}
            type="text"
            value={name}
            onChange={e => { setName(e.target.value); setError(''); }}
            onKeyDown={handleKeyDown}
            className={`w-full border rounded px-3 py-1.5 text-sm outline-none
              ${error ? 'border-red-400 bg-red-50' : 'border-[#c0c0c0] focus:border-[#0078d4]'}`}
          />
          {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-2 px-4 py-3 border-t border-[#e0e0e0]">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs border border-[#c0c0c0] rounded hover:bg-[#f0f0f0] text-[#202020]"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-1.5 text-xs bg-[#0078d4] text-white rounded hover:bg-[#106ebe] active:bg-[#005a9e]"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
}

export default NewItemDialog;
