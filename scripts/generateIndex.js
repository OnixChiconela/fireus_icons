const fs = require('fs');
const path = require('path');

const iconsDir = path.join(__dirname, '../src');
const indexPath = path.join(iconsDir, 'index.js');

// Apaga o index.js antes de recriar
if (fs.existsSync(indexPath)) {
  fs.unlinkSync(indexPath);
}

// Lê todos os arquivos da pasta src
const files = fs.readdirSync(iconsDir)
  .filter(file => file.endsWith('.js') && file !== 'index.js') // Evita reimportar index.js

const exportStatements = files.map(file => {
  const name = path.basename(file, '.js'); // Remove extensão
  return `export { default as ${name} } from './${name}';`;
});

fs.writeFileSync(indexPath, exportStatements.join('\n'), 'utf8');

console.log('✅ Arquivo index.js gerado com sucesso!');
