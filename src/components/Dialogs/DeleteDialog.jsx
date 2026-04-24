import React from 'react';
import { useDispatch } from 'react-redux';
import { Trash2, X } from 'lucide-react';
import { deleteItem } from '../../store/fsSlice';
import FileIcon from '../FileIcon';

function DeleteDialog({ node, onClose }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteItem(node.id));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20">
      <div className="bg-white border border-[#e0e0e0] shadow-xl rounded w-[360px]">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#e0e0e0]">
          <div className="flex items-center gap-2">
            <Trash2 size={16} className="text-red-500" />
            <span className="text-sm font-medium text-[#202020]">Delete</span>
          </div>
          <button onClick={onClose} className="text-[#a0a0a0] hover:text-[#202020] p-0.5 rounded hover:bg-[#f0f0f0]">
            <X size={14} />
          </button>
        </div>

        <div className="px-4 py-5">
          <div className="flex items-center gap-3 mb-3">
            <FileIcon node={node} size={32} />
            <div>
              <p className="text-sm font-medium text-[#202020]">{node.name}</p>
              <p className="text-xs text-[#616161]">{node.type === 'folder' ? 'Folder' : 'File'}</p>
            </div>
          </div>
          <p className="text-xs text-[#616161]">
            Are you sure you want to delete <strong className="text-[#202020]">"{node.name}"</strong>?
            {node.type === 'folder' && node.children?.length > 0 &&
              ` This folder contains ${node.children.length} item(s).`}
            {' '}This action cannot be undone.
          </p>
        </div>

        <div className="flex justify-end gap-2 px-4 py-3 border-t border-[#e0e0e0]">
          <button
            onClick={onClose}
            className="px-4 py-1.5 text-xs border border-[#c0c0c0] rounded hover:bg-[#f0f0f0] text-[#202020]"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-1.5 text-xs bg-red-500 text-white rounded hover:bg-red-600 active:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteDialog;
