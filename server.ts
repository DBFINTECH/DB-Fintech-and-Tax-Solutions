import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

interface EnquiryRecord {
  referenceId: string;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  teamSize: string;
  modules: string[];
  requirements: string;
  submittedAt: string;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');

const memoryEnquiries: EnquiryRecord[] = [];

function loadSavedEnquiries(): EnquiryRecord[] {
  try {
    if (fs.existsSync(ENQUIRIES_FILE)) {
      const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Fall back to in-memory storage if disk read fails
  }
  return [...memoryEnquiries];
}

function persistEnquiry(record: EnquiryRecord): void {
  memoryEnquiries.unshift(record);
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const existing = loadSavedEnquiries().filter(
      (item) => item.referenceId !== record.referenceId,
    );
    const updated = [record, ...existing].slice(0, 200);
    fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(updated, null, 2), 'utf-8');
  } catch {
    // Keep record in memory if filesystem is read-only
  }
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'DB FinTech & Tax Solutions' });
  });

  app.post('/api/enquiries', (req, res) => {
    const body = req.body ?? {};
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const businessName =
      typeof body.businessName === 'string' ? body.businessName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const teamSize = typeof body.teamSize === 'string' ? body.teamSize.trim() : '2-10 Staff';
    const requirements =
      typeof body.requirements === 'string' ? body.requirements.trim() : '';
    const modules = Array.isArray(body.modules)
      ? body.modules.filter((m: unknown): m is string => typeof m === 'string' && m.trim().length > 0)
      : [];

    const errors: Record<string, string> = {};
    if (fullName.length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (businessName.length < 2) {
      errors.businessName = 'Please enter your business name.';
    }
    if (!isValidEmail(email)) {
      errors.email = 'Please enter a valid work or personal email address.';
    }
    if (!isValidPhone(phone)) {
      errors.phone = 'Please enter a valid 7 to 15 digit phone or WhatsApp number.';
    }
    if (modules.length === 0) {
      errors.modules = 'Select at least one software module or solution.';
    }
    if (requirements.length < 10) {
      errors.requirements =
        'Briefly describe your daily workflow or custom requirements (at least 10 characters).';
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        success: false,
        message: 'Please review the highlighted fields before submitting.',
        errors,
      });
      return;
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `DB-${new Date().getFullYear()}-${randomSuffix}`;
    const record: EnquiryRecord = {
      referenceId,
      fullName,
      businessName,
      email,
      phone,
      teamSize,
      modules,
      requirements,
      submittedAt: new Date().toISOString(),
    };

    persistEnquiry(record);

    res.status(201).json({
      success: true,
      referenceId,
      enquiry: record,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`DB FinTech & Tax Solutions server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
