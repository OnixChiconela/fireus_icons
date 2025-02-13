const fs = require('fs');
const path = require('path');

// Diretório onde os ícones estão localizados (diretório dist ou onde você armazenou os ícones compilados)
const iconsDir = path.join(__dirname, 'dist');  // Ajuste conforme o caminho correto no seu projeto
const dtsFilePath = path.join(iconsDir, 'index.d.ts');

// Lê todos os arquivos do diretório dist e filtra apenas os ícones (arquivos JS)
const iconFiles = fs.readdirSync(iconsDir).filter(file => file.endsWith('.js') && file !== 'index.esm.js');

// Gera o conteúdo do index.d.ts
const dtsContent = [
  'declare module \'@onixchiconela/fireus_icons\' {', // Abertura do módulo
  ...iconFiles.map(file => {
    const iconName = path.basename(file, '.js'); // Remove a extensão .js para obter o nome do ícone
    return `  export { default as Svg${capitalize(iconName)} } from './${iconName}';`; // Exporta com o nome correto
  }),
  '',
  '  // Tipagem para as props dos ícones',
  '  export interface IconProps extends React.SVGProps<SVGSVGElement> {',
  '    title?: string;',
  '    titleId?: string;',
  '  }',
  '}',
].join('\n');

// Escreve o conteúdo gerado no arquivo index.d.ts
fs.writeFileSync(dtsFilePath, dtsContent);

console.log('index.d.ts foi gerado com sucesso no diretório:', dtsFilePath);

// Função para capitalizar a primeira letra do nome do ícone
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
