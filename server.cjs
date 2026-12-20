const express = require('express');

const multer = require('multer');

const cors = require('cors');

const libre = require('libreoffice-convert');

const util = require('util');

const path = require('path');

const fs = require('fs');

const app = express();

app.use(cors());

app.use(express.json());

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 50 * 1024 * 1024
  }
});

// Convert callback -> promise
libre.convertAsync =
  util.promisify(libre.convert);

// ROOT TEST
app.get('/', (req, res) => {

  res.send(
    'Word to PDF Server Running'
  );
});

// WORD TO PDF API
app.post(
  '/convert-word-to-pdf',

  upload.single('file'),

  async (req, res) => {

    try {

      const file = req.file;

      if (!file) {

        return res.status(400).json({
          success: false,
          message: 'No file uploaded'
        });
      }

      console.log(
        'Converting:',
        file.originalname
      );

      // Convert DOCX -> PDF
      const pdfBuffer =
        await libre.convertAsync(
          file.buffer,
          '.pdf',
          undefined
        );

      // PDF response headers
      res.setHeader(
        'Content-Type',
        'application/pdf'
      );

      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${path.parse(file.originalname).name}.pdf"`
      );

      // Send PDF
      res.send(pdfBuffer);

      console.log(
        'Conversion completed'
      );

    } catch (error) {

      console.log(
        'FULL SERVER ERROR:',
        error
      );

      res.status(500).json({
        success: false,
        message: 'Conversion failed',
        error: error.message
      });
    }
  }
);

// SERVER START
const PORT = 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on http://localhost:${PORT}`
  );
});