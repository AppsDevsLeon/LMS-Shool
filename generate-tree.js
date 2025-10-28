const fs = require('fs');
const path = require('path');

// Función para recorrer la estructura de directorios
const generateTree = (dirPath, depth = 2) => {
  let result = '';
  
  const files = fs.readdirSync(dirPath);
  
  files.forEach(file => {
    const filePath = path.join(dirPath, file);
    const stat = fs.statSync(filePath);
    
    // Si es un directorio, recursivamente obtiene su contenido
    if (stat.isDirectory()) {
      result += `\n- **${file}/**\n`;
      if (depth > 1) {
        result += generateTree(filePath, depth - 1);  // Llamada recursiva para profundidad
      }
    } else {
      result += `  - ${file}\n`; // Si es archivo, lo agrega al listado
    }
  });

  return result;
};

// Definir la ruta de tu proyecto (directorio raíz)
const projectDir = path.join(__dirname);

// Generar el árbol de directorios y archivos
const treeStructure = generateTree(projectDir);

// Crear el archivo README.md
const readmeContent = `
# Estructura del Proyecto

Este archivo contiene la estructura de directorios y archivos del proyecto.

## Estructura de Archivos

${treeStructure}
`;

// Guardar el archivo README.md en la raíz de tu proyecto
fs.writeFileSync(path.join(__dirname, 'README.md'), readmeContent, 'utf8');

console.log('README.md generado exitosamente con la estructura del proyecto.');
