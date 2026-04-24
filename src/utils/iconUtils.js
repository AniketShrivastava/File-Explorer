
export const EXT_ICON_MAP = {
  // Code
  html: 'html', css: 'css', js: 'js', ts: 'ts', tsx: 'tsx', jsx: 'jsx',
  json: 'json', md: 'md', py: 'py', java: 'java', cpp: 'cpp', c: 'c',
  // Documents
  pdf: 'pdf', docx: 'word', xlsx: 'excel', pptx: 'ppt', txt: 'txt',
  // Media
  png: 'image', jpg: 'image', jpeg: 'image', gif: 'image', svg: 'svg',
  mp3: 'audio', wav: 'audio', mp4: 'video', mov: 'video',
  // Archives
  zip: 'zip', tar: 'zip', gz: 'zip', rar: 'zip',
  // System
  exe: 'exe', msi: 'exe', env: 'env',
};

// Returns a color class for each file type
export function getIconColor(node) {
  if (node.type === 'folder') return '#FFC107';
  const ext = (node.ext || '').toLowerCase();
  const colorMap = {
    html: '#E44D26', css: '#2965F1', js: '#F7DF1E', ts: '#3178C6',
    tsx: '#61DAFB', jsx: '#61DAFB', json: '#47A248', md: '#083FA1',
    pdf: '#FF0000', docx: '#2B579A', xlsx: '#217346', pptx: '#D24726',
    png: '#7C4DFF', jpg: '#7C4DFF', jpeg: '#7C4DFF', gif: '#7C4DFF',
    svg: '#FF9800', mp3: '#E91E63', mp4: '#E91E63', wav: '#E91E63',
    zip: '#78909C', exe: '#607D8B', msi: '#607D8B', txt: '#9E9E9E',
    py: '#3776AB', env: '#EF6C00',
  };
  return colorMap[ext] || '#757575';
}
