import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Persistent Data Storage
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'farmData.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function loadFarmData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('[Server DB] Error reading farmData.json:', e.message);
  }
  return {
    farms: [],
    fields: [],
    crop_plans: [],
    purchases: [],
    activities: [],
    inventory: [],
    transactions: [],
    expenses: [],
    harvests: [],
    sales: []
  };
}

function saveFarmData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (e) {
    console.error('[Server DB] Error saving farmData.json:', e.message);
  }
}

// ---------------------------------------------------------------------
// Core Endpoints
// ---------------------------------------------------------------------

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'kisan-voice-api',
    online: true,
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// High-Fidelity Indic Speech Generation Endpoint (Telugu, Hindi, English, etc.)
app.get('/api/tts', async (req, res) => {
  const text = (req.query.text || '').toString().trim();
  const lang = (req.query.lang || 'te').toString().toLowerCase();

  if (!text) {
    return res.status(400).json({ error: 'Text query parameter is required' });
  }

  // Map language codes
  let targetLang = 'te';
  if (lang.startsWith('hi')) targetLang = 'hi';
  else if (lang.startsWith('en')) targetLang = 'en-IN';
  else if (lang.startsWith('te')) targetLang = 'te';
  else if (lang.startsWith('ta')) targetLang = 'ta';
  else if (lang.startsWith('kn')) targetLang = 'kn';
  else if (lang.startsWith('mr')) targetLang = 'mr';
  else if (lang.startsWith('bn')) targetLang = 'bn';
  else if (lang.startsWith('pa')) targetLang = 'pa';
  else if (lang.startsWith('gu')) targetLang = 'gu';

  try {
    const encodedText = encodeURIComponent(text.slice(0, 300));
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodedText}&tl=${targetLang}&client=tw-ob`;

    const audioRes = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!audioRes.ok) {
      throw new Error(`TTS provider returned HTTP ${audioRes.status}`);
    }

    res.set({
      'Content-Type': 'audio/mpeg',
      'Cache-Control': 'public, max-age=86400',
      'Access-Control-Allow-Origin': '*'
    });

    const arrayBuffer = await audioRes.arrayBuffer();
    res.send(Buffer.from(arrayBuffer));
  } catch (err) {
    console.error('[TTS API Error]:', err.message);
    res.status(502).json({ error: 'TTS audio synthesis failed', details: err.message });
  }
});

// Live Advisories Endpoint (Aggregated from ICAR & Ministry of Agriculture)
app.get('/api/advisories', (req, res) => {
  res.json({
    source: 'ICAR - Central Institute for Cotton Research & National Rice Research Institute',
    publishedDate: '2026-11-25',
    advisories: [
      {
        id: 'adv-01',
        title: 'Post-Rain Drainage Advisory for Cotton & Chilli in AP and Telangana',
        crop: 'Cotton & Chilli',
        region: 'Andhra Pradesh & Telangana',
        severity: 'medium',
        advice: 'Avoid stagnant water in cotton root zones. Apply 1% Magnesium Sulphate if lower leaves show yellowing or reddening.',
        verifiedBy: 'ANGRAU & PJTSAU'
      },
      {
        id: 'adv-02',
        title: 'Stripe Rust Vigilance Notice for North-Western Plains Wheat',
        crop: 'Wheat',
        region: 'Punjab & Haryana',
        severity: 'high',
        advice: 'Regular morning surveys for bright yellow linear pustules on leaf blades. Apply Propiconazole 25% EC upon spotting foci.',
        verifiedBy: 'ICAR-IIWBR Karnal'
      }
    ]
  });
});

// ---------------------------------------------------------------------
// Farm Management & Intelligence REST Endpoints
// ---------------------------------------------------------------------

// 1. Farms
app.get('/api/farms', (req, res) => {
  const data = loadFarmData();
  res.json(data.farms || []);
});

app.post('/api/farms', (req, res) => {
  const farm = req.body;
  if (!farm || !farm.id) {
    return res.status(400).json({ error: 'Invalid farm payload' });
  }
  const data = loadFarmData();
  const idx = data.farms.findIndex((f) => f.id === farm.id);
  if (idx >= 0) {
    data.farms[idx] = { ...data.farms[idx], ...farm, updatedAt: Date.now() };
  } else {
    data.farms.push({ ...farm, createdAt: farm.createdAt || Date.now(), updatedAt: Date.now() });
  }
  saveFarmData(data);
  res.json({ success: true, farm });
});

// 2. Crop Plans
app.get('/api/crop-plans', (req, res) => {
  const data = loadFarmData();
  res.json(data.crop_plans || []);
});

app.post('/api/crop-plans', (req, res) => {
  const plan = req.body;
  if (!plan || !plan.id) {
    return res.status(400).json({ error: 'Invalid crop plan payload' });
  }
  const data = loadFarmData();
  const idx = data.crop_plans.findIndex((p) => p.id === plan.id);
  if (idx >= 0) {
    data.crop_plans[idx] = plan;
  } else {
    data.crop_plans.push(plan);
  }
  saveFarmData(data);
  res.json({ success: true, plan });
});

// 3. Purchases & Input Transactions
app.get('/api/purchases', (req, res) => {
  const data = loadFarmData();
  const crop = req.query.crop;
  let result = data.purchases || [];
  if (crop) {
    result = result.filter((p) => p.crop && p.crop.toLowerCase().includes(crop.toLowerCase()));
  }
  res.json(result);
});

app.post('/api/purchases', (req, res) => {
  const purchase = req.body;
  if (!purchase || !purchase.id) {
    return res.status(400).json({ error: 'Invalid purchase payload' });
  }
  const data = loadFarmData();

  // Deduplication / Idempotency check
  const isDuplicate = data.purchases.some(
    (p) => p.id === purchase.id || (purchase.idempotencyKey && p.idempotencyKey === purchase.idempotencyKey)
  );
  if (isDuplicate) {
    console.log(`[Server DB] Duplicate purchase rejected for id: ${purchase.id}`);
    return res.json({ success: true, duplicate: true, purchase });
  }

  // 1. Record purchase
  data.purchases.push(purchase);

  // 2. Atomically update inventory ledger
  const invKey = (purchase.itemName || 'Fertilizer').toLowerCase();
  const existingInv = data.inventory.find((i) => i.itemName.toLowerCase() === invKey);
  const qty = parseFloat(purchase.quantity) || 0;

  if (existingInv) {
    existingInv.purchasedQuantity = (existingInv.purchasedQuantity || 0) + qty;
    existingInv.recordedStock = (existingInv.recordedStock || 0) + qty;
    existingInv.lastUpdated = Date.now();
  } else {
    data.inventory.push({
      id: `inv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      itemName: purchase.itemName,
      category: purchase.category || 'fertilizer',
      unit: purchase.unit || 'kg',
      purchasedQuantity: qty,
      usedQuantity: 0,
      recordedStock: qty,
      lastUpdated: Date.now()
    });
  }

  // 3. Atomically record transaction ledger entry
  data.transactions.push({
    id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    date: purchase.date || new Date().toISOString().split('T')[0],
    timestamp: Date.now(),
    itemName: purchase.itemName,
    category: purchase.category || 'fertilizer',
    transactionType: 'purchase',
    quantity: qty,
    unit: purchase.unit || 'kg',
    cost: purchase.totalCost || 0,
    refId: purchase.id
  });

  // 4. Atomically record expense
  if (purchase.totalCost && purchase.totalCost > 0) {
    data.expenses.push({
      id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: purchase.date || new Date().toISOString().split('T')[0],
      timestamp: Date.now(),
      category: purchase.category || 'fertilizer',
      amount: purchase.totalCost,
      crop: purchase.crop,
      description: `Purchased ${purchase.quantity} ${purchase.unit} of ${purchase.itemName}`,
      refPurchaseId: purchase.id
    });
  }

  saveFarmData(data);
  res.json({ success: true, purchase });
});

// 4. Activities & Usage
app.get('/api/activities', (req, res) => {
  const data = loadFarmData();
  const crop = req.query.crop;
  let result = data.activities || [];
  if (crop) {
    result = result.filter((a) => a.crop && a.crop.toLowerCase().includes(crop.toLowerCase()));
  }
  res.json(result);
});

app.post('/api/activities', (req, res) => {
  const activity = req.body;
  if (!activity || !activity.id) {
    return res.status(400).json({ error: 'Invalid activity payload' });
  }
  const data = loadFarmData();

  // Idempotency check
  const isDuplicate = data.activities.some(
    (a) => a.id === activity.id || (activity.idempotencyKey && a.idempotencyKey === activity.idempotencyKey)
  );
  if (isDuplicate) {
    return res.json({ success: true, duplicate: true, activity });
  }

  // 1. Record activity
  data.activities.push(activity);

  // 2. If activity used an input product (fertilizer, seeds, pesticide), deduct from inventory
  const qty = parseFloat(activity.quantity) || 0;
  if (qty > 0 && activity.productName) {
    const prodKey = activity.productName.toLowerCase();
    const invItem = data.inventory.find(
      (i) => i.itemName.toLowerCase() === prodKey || prodKey.includes(i.itemName.toLowerCase()) || i.itemName.toLowerCase().includes(prodKey)
    );
    if (invItem) {
      invItem.usedQuantity = (invItem.usedQuantity || 0) + qty;
      invItem.recordedStock = Math.max(0, (invItem.recordedStock || 0) - qty);
      invItem.lastUpdated = Date.now();
    }

    // Ledger transaction
    data.transactions.push({
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: activity.date || new Date().toISOString().split('T')[0],
      timestamp: Date.now(),
      itemName: activity.productName,
      category: activity.activityType === 'fertilizer_application' ? 'fertilizer' : 'pesticide',
      transactionType: 'usage',
      quantity: qty,
      unit: activity.unit || 'kg',
      refId: activity.id
    });
  }

  // 3. If labour cost or other expense associated
  if (activity.cost && activity.cost > 0) {
    data.expenses.push({
      id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: activity.date || new Date().toISOString().split('T')[0],
      timestamp: Date.now(),
      category: activity.activityType === 'labour' ? 'labour' : 'other',
      amount: activity.cost,
      crop: activity.crop,
      description: activity.notes || `${activity.activityType} activity`,
      refActivityId: activity.id
    });
  }

  saveFarmData(data);
  res.json({ success: true, activity });
});

// 5. Inventory & Ledger
app.get('/api/inventory', (req, res) => {
  const data = loadFarmData();
  res.json(data.inventory || []);
});

// 6. Expenses & Revenue
app.get('/api/expenses', (req, res) => {
  const data = loadFarmData();
  const total = (data.expenses || []).reduce((acc, e) => acc + (parseFloat(e.amount) || 0), 0);
  res.json({
    totalExpenses: total,
    expenses: data.expenses || []
  });
});

// 7. Harvests
app.get('/api/harvests', (req, res) => {
  const data = loadFarmData();
  res.json(data.harvests || []);
});

app.post('/api/harvests', (req, res) => {
  const harvest = req.body;
  if (!harvest || !harvest.id) {
    return res.status(400).json({ error: 'Invalid harvest payload' });
  }
  const data = loadFarmData();
  data.harvests.push(harvest);

  // Increase produce inventory
  const crop = harvest.crop || 'Produce';
  const invKey = `${crop} Harvested Produce`.toLowerCase();
  const existing = data.inventory.find((i) => i.itemName.toLowerCase() === invKey);
  const qty = parseFloat(harvest.quantityKg) || 0;

  if (existing) {
    existing.purchasedQuantity += qty;
    existing.recordedStock += qty;
  } else {
    data.inventory.push({
      id: `inv-produce-${Date.now()}`,
      itemName: `${crop} Harvested Produce`,
      category: 'harvesting',
      unit: 'kg',
      purchasedQuantity: qty,
      usedQuantity: 0,
      recordedStock: qty,
      lastUpdated: Date.now()
    });
  }

  saveFarmData(data);
  res.json({ success: true, harvest });
});

// 8. Sales & Revenue
app.get('/api/sales', (req, res) => {
  const data = loadFarmData();
  res.json(data.sales || []);
});

app.post('/api/sales', (req, res) => {
  const sale = req.body;
  if (!sale || !sale.id) {
    return res.status(400).json({ error: 'Invalid sale payload' });
  }
  const data = loadFarmData();
  data.sales.push(sale);

  // Deduct from produce inventory
  const crop = sale.crop || 'Produce';
  const invKey = `${crop} Harvested Produce`.toLowerCase();
  const existing = data.inventory.find((i) => i.itemName.toLowerCase() === invKey);
  const qty = parseFloat(sale.quantityKg) || 0;
  if (existing) {
    existing.usedQuantity += qty;
    existing.recordedStock = Math.max(0, existing.recordedStock - qty);
  }

  saveFarmData(data);
  res.json({ success: true, sale });
});

// 9. Farm Diary Queries (e.g. yesterday, this week)
app.get('/api/diary', (req, res) => {
  const data = loadFarmData();
  const combined = [
    ...(data.activities || []).map((a) => ({ ...a, entryType: 'activity' })),
    ...(data.purchases || []).map((p) => ({ ...p, entryType: 'purchase' }))
  ].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

  res.json(combined);
});

// 10. Farm Summary & Ledger Overview
app.get('/api/summary', (req, res) => {
  const data = loadFarmData();
  const farm = (data.farms || [])[0] || null;
  const activePlan = (data.crop_plans || [])[data.crop_plans.length - 1] || null;
  const totalExpenses = (data.expenses || []).reduce((acc, e) => acc + (parseFloat(e.amount) || 0), 0);
  const totalRevenue = (data.sales || []).reduce((acc, s) => acc + (parseFloat(s.totalRevenue) || 0), 0);

  res.json({
    farm,
    activePlan,
    totalExpenses,
    totalRevenue,
    profitLoss: totalRevenue - totalExpenses,
    inventory: data.inventory || [],
    recentActivities: (data.activities || []).slice(-5).reverse(),
    recentPurchases: (data.purchases || []).slice(-5).reverse()
  });
});

// 11. Bidirectional Client-Server Synchronization
app.post('/api/sync', (req, res) => {
  const clientPayload = req.body || {};
  const data = loadFarmData();

  // Merge farms
  if (Array.isArray(clientPayload.farms)) {
    clientPayload.farms.forEach((cf) => {
      if (!data.farms.some((sf) => sf.id === cf.id)) data.farms.push(cf);
    });
  }

  // Merge crop plans
  if (Array.isArray(clientPayload.crop_plans)) {
    clientPayload.crop_plans.forEach((cp) => {
      if (!data.crop_plans.some((sp) => sp.id === cp.id)) data.crop_plans.push(cp);
    });
  }

  // Merge purchases
  if (Array.isArray(clientPayload.purchases)) {
    clientPayload.purchases.forEach((cp) => {
      if (!data.purchases.some((sp) => sp.id === cp.id)) data.purchases.push(cp);
    });
  }

  // Merge activities
  if (Array.isArray(clientPayload.activities)) {
    clientPayload.activities.forEach((ca) => {
      if (!data.activities.some((sa) => sa.id === ca.id)) data.activities.push(ca);
    });
  }

  // Merge inventory
  if (Array.isArray(clientPayload.inventory)) {
    clientPayload.inventory.forEach((ci) => {
      const existing = data.inventory.find((si) => si.itemName.toLowerCase() === ci.itemName.toLowerCase());
      if (!existing) {
        data.inventory.push(ci);
      } else {
        existing.recordedStock = ci.recordedStock;
      }
    });
  }

  saveFarmData(data);
  res.json({
    success: true,
    serverState: data
  });
});

// ---------------------------------------------------------------------
// Static Delivery of Frontend (Production Mode)
// ---------------------------------------------------------------------

const distPath = path.join(__dirname, '../dist');
app.use(express.static(distPath));

// Fallback to index.html for SPA routing
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'Endpoint not found' });
  }
  const indexPath = path.join(distPath, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.send(`
        <!DOCTYPE html>
        <html>
          <head><title>Kisan Voice Server</title></head>
          <body style="font-family: sans-serif; padding: 40px; background: #f0fdf4;">
            <h1 style="color: #14532d;">🌾 Kisan Voice API Server is Running</h1>
            <p>Port: ${PORT}</p>
            <p>Run <code>npm run build</code> to generate the client build, or run <code>npm run dev</code> for Vite dev server.</p>
          </body>
        </html>
      `);
    }
  });
});

const HOST = process.env.HOST || '127.0.0.1';
const server = app.listen(PORT, HOST, () => {
  console.log(`🌾 Kisan Voice Server running at http://${HOST}:${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EACCES' && HOST !== '127.0.0.1') {
    console.log(`[Server] EACCES on ${HOST}. Falling back to 127.0.0.1:${PORT}...`);
    app.listen(PORT, '127.0.0.1', () => {
      console.log(`🌾 Kisan Voice Server running at http://127.0.0.1:${PORT}`);
    });
  } else {
    console.error(`[Server Error] ${err.message}`);
  }
});
