import { Router } from 'express';
import { AIService } from '../services/AIService';
import { upload } from '../middleware/upload';
import fs from 'fs';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';

export function createAnalysisRouter(aiService: AIService): Router {
  const router = Router();

  router.post('/preview', upload.single('file'), async (req, res, next) => {
    try {
      let data: any[] = [];
      let fileName = 'pasted_data.csv';

      if (req.file) {
        fileName = req.file.originalname;
        if (req.file.mimetype === 'text/csv' || fileName.endsWith('.csv')) {
          const fileContent = fs.readFileSync(req.file.path, 'utf8');
          const parsed = Papa.parse(fileContent, { header: true, skipEmptyLines: true });
          data = parsed.data;
        } else if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
          const workbook = XLSX.readFile(req.file.path);
          const sheetName = workbook.SheetNames[0];
          data = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
        }
        // Cleanup file
        fs.unlinkSync(req.file.path);
      } else if (req.body.pastedData) {
        const parsed = Papa.parse(req.body.pastedData, { header: true, skipEmptyLines: true });
        data = parsed.data;
      } else {
        return res.status(400).json({ error: 'File or pastedData is required' });
      }

      if (data.length === 0) {
        return res.status(400).json({ error: 'No data found' });
      }

      const columns = Object.keys(data[0]);
      const previewRows = data.slice(0, 10);
      
      // Calculate missing values
      const missingValues: Record<string, number> = {};
      columns.forEach(col => missingValues[col] = 0);
      data.forEach(row => {
        columns.forEach(col => {
          if (row[col] === null || row[col] === undefined || row[col] === '') {
            missingValues[col]++;
          }
        });
      });

      res.json({
        fileName,
        rows: data.length,
        columns: columns.length,
        columnNames: columns,
        previewRows,
        missingValues
      });
    } catch (error) {
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      next(error);
    }
  });

  router.post('/analyze', async (req, res, next) => {
    try {
      const { data, columns, analysisType, customPrompt } = req.body;
      if (!data || !columns || !analysisType) {
        return res.status(400).json({ error: 'Data, columns, and analysisType are required' });
      }
      const result = await aiService.analyzeDataset(data, columns, analysisType, customPrompt);
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  return router;
}
