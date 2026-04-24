
export function findNode(tree, id) {
  if (tree.id === id) return tree;
  if (tree.children) {
    for (const child of tree.children) {
      const result = findNode(child, id);
      if (result) return result;
    }
  }
  return null;
}

export function findParent(tree, id, parent = null) {
  if (tree.id === id) return parent;
  if (tree.children) {
    for (const child of tree.children) {
      const result = findParent(child, id, tree);
      if (result) return result;
    }
  }
  return null;
}

/**
 * Get the path from root to a node as an array of nodes
 */
export function getPathToNode(tree, id) {
  if (tree.id === id) return [tree];
  if (tree.children) {
    for (const child of tree.children) {
      const path = getPathToNode(child, id);
      if (path) return [tree, ...path];
    }
  }
  return null;
}

/**
 * Immutably update a node in the tree
 */
export function updateNode(tree, id, updater) {
  if (tree.id === id) return updater(tree);
  if (!tree.children) return tree;
  return {
    ...tree,
    children: tree.children.map(child => updateNode(child, id, updater)),
  };
}

/**
 * Immutably delete a node from the tree
 */
export function deleteNode(tree, id) {
  if (!tree.children) return tree;
  return {
    ...tree,
    children: tree.children
      .filter(child => child.id !== id)
      .map(child => deleteNode(child, id)),
  };
}

/**
 * Add a node to a parent's children
 */
export function addNode(tree, parentId, newNode) {
  return updateNode(tree, parentId, parent => ({
    ...parent,
    children: [...(parent.children || []), newNode],
  }));
}

/**
 * Move a node from its current parent to a new parent
 */
export function moveNode(tree, nodeId, targetFolderId) {
  const node = findNode(tree, nodeId);
  if (!node) return tree;
  const withoutNode = deleteNode(tree, nodeId);
  return addNode(withoutNode, targetFolderId, node);
}

/**
 * Check if targetId is a descendant of nodeId
 */
export function isDescendant(tree, ancestorId, targetId) {
  const ancestor = findNode(tree, ancestorId);
  if (!ancestor || !ancestor.children) return false;
  for (const child of ancestor.children) {
    if (child.id === targetId) return true;
    if (isDescendant(tree, child.id, targetId)) return true;
  }
  return false;
}

/**
 * Validate a name within a folder (no duplicates, no empty, no invalid chars)
 */
export function validateName(tree, parentId, name, excludeId = null) {
  const trimmed = name.trim();
  if (!trimmed) return 'Name cannot be empty.';
  if (/[/\\:*?"<>|]/.test(trimmed)) return 'Name contains invalid characters ( / \\ : * ? " < > | )';
  const parent = findNode(tree, parentId);
  if (parent && parent.children) {
    const dup = parent.children.find(
      c => c.name.toLowerCase() === trimmed.toLowerCase() && c.id !== excludeId
    );
    if (dup) return `"${trimmed}" already exists in this location.`;
  }
  return null;
}

/**
 * Format bytes to human-readable size
 */
export function formatSize(bytes) {
  if (bytes === undefined || bytes === null) return '—';
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  const value = bytes / Math.pow(1024, i);
  return `${i === 0 ? value : value.toFixed(value < 10 ? 1 : 0)} ${units[i]}`;
}

/**
 * Format a date string to locale string
 */
export function formatDate(isoString) {
  if (!isoString) return '—';
  const d = new Date(isoString);
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) +
    ' ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

/**
 * Get file type description from extension
 */
export function getFileType(node) {
  if (node.type === 'folder') return 'File folder';
  const extMap = {
    html: 'HTML Document', css: 'CSS Stylesheet', js: 'JavaScript File',
    ts: 'TypeScript File', tsx: 'TypeScript JSX', jsx: 'JavaScript JSX',
    json: 'JSON File', md: 'Markdown File', txt: 'Text Document',
    pdf: 'PDF Document', xlsx: 'Excel Spreadsheet', docx: 'Word Document',
    pptx: 'PowerPoint Presentation', png: 'PNG Image', jpg: 'JPEG Image',
    jpeg: 'JPEG Image', gif: 'GIF Image', svg: 'SVG Image',
    mp3: 'MP3 Audio', mp4: 'MP4 Video', zip: 'ZIP Archive',
    exe: 'Application', msi: 'Windows Installer', env: 'Environment File',
  };
  return extMap[node.ext?.toLowerCase()] || `${(node.ext || '').toUpperCase()} File`;
}

/**
 * Search tree for nodes matching a query
 */
export function searchTree(tree, query) {
  const q = query.toLowerCase().trim();
  const results = [];
  function walk(node) {
    if (node.id !== 'root' && node.name.toLowerCase().includes(q)) {
      results.push(node);
    }
    if (node.children) node.children.forEach(walk);
  }
  walk(tree);
  return results;
}

/**
 * Get all ids of all ancestors of a node (for sidebar expand)
 */
export function getAncestorIds(tree, id) {
  const path = getPathToNode(tree, id);
  if (!path) return [];
  return path.slice(0, -1).map(n => n.id);
}
