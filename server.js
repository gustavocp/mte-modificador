const express = require('express');
const multer = require('multer');
const AdmZip = require('adm-zip');
const path = require('path');
const fs = require('fs');
const os = require('os');

const app = express();
const upload = multer({ dest: 'uploads/' });

// Servir arquivos estáticos
app.use(express.static('public'));

// Página inicial com formulário de upload
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Rota para processar o upload
app.post('/upload', upload.single('zipfile'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Nenhum arquivo foi enviado' });
    }

    const filePath = req.file.path;
    
    // Verificar se é um arquivo ZIP
    if (!req.file.originalname.toLowerCase().endsWith('.zip')) {
      fs.unlinkSync(filePath);
      return res.status(400).json({ error: 'O arquivo deve ser um ZIP' });
    }

    // Ler o ZIP
    const zip = new AdmZip(filePath);
    const entries = zip.getEntries();
    
    let renameCount = 0;
    const renamedFiles = [];

    // Processar cada arquivo no ZIP
    entries.forEach((entry) => {
      if (!entry.isDirectory && entry.name.endsWith('.png_')) {
        const newName = entry.name.slice(0, -1); // Remove o último caractere (_)
        
        // Obter conteúdo do arquivo
        const fileContent = entry.getData();
        
        // Remover entrada antiga
        zip.deleteFile(entry.name);
        
        // Adicionar com novo nome
        zip.addFile(newName, fileContent);
        
        renameCount++;
        renamedFiles.push({
          original: entry.name,
          novo: newName
        });
      }
    });

    if (renameCount === 0) {
      fs.unlinkSync(filePath);
      return res.status(400).json({ error: 'Nenhum arquivo .png_ encontrado no ZIP' });
    }

    // Salvar o ZIP modificado
    const outputDir = path.join(os.tmpdir(), `mte-${Date.now()}`);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputPath = path.join(outputDir, `modificado-${Date.now()}.zip`);
    zip.writeZip(outputPath);

    // Enviar arquivo para download
    res.download(outputPath, 'modificado.zip', (err) => {
      // Limpar arquivos temporários
      setTimeout(() => {
        fs.unlinkSync(filePath);
        fs.unlinkSync(outputPath);
        fs.rmdirSync(outputDir);
      }, 1000);
    });

  } catch (error) {
    console.error('Erro:', error);
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: 'Erro ao processar o arquivo: ' + error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
