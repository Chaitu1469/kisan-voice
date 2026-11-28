import { openDB, IDBPDatabase } from 'idb';
import {
  AgriculturalRecord,
  ConversationTurn,
  KnowledgePack,
  Farm,
  Field,
  CropPlan,
  FarmPurchase,
  FarmActivity,
  InventoryItem,
  FarmExpense,
  FarmSummary,
  PlanVsActualEvaluation,
  HarvestRecord,
  CropSaleRecord,
  InventoryTransaction
} from '../../types';
import { INITIAL_KNOWLEDGE_PACKS } from '../../data/knowledgePacks';
import { AGRICULTURAL_KNOWLEDGE } from '../../data/agriculturalKnowledge';

const DB_NAME = 'kisan-voice-offline-db';
const DB_VERSION = 3;

function createInMemoryDb(): any {
  const tables: Record<string, Map<string, any>> = {
    packs: new Map(),
    records: new Map(),
    history: new Map(),
    settings: new Map(),
    farms: new Map(),
    fields: new Map(),
    crop_plans: new Map(),
    purchases: new Map(),
    activities: new Map(),
    inventory: new Map(),
    expenses: new Map(),
    harvests: new Map(),
    sales: new Map(),
    transactions: new Map()
  };

  const getStore = (name: string) => {
    if (!tables[name]) tables[name] = new Map();
    return tables[name];
  };

  return {
    async getAll(storeName: string) {
      return Array.from(getStore(storeName).values());
    },
    async get(storeName: string, key: string) {
      return getStore(storeName).get(key);
    },
    async put(storeName: string, value: any) {
      const key = value.id || value.key || String(Date.now() + Math.random());
      getStore(storeName).set(key, value);
      return key;
    },
    async delete(storeName: string, key: string) {
      getStore(storeName).delete(key);
    },
    async clear(storeName: string) {
      getStore(storeName).clear();
    },
    async getAllFromIndex(storeName: string, indexName: string, query: any) {
      const all = Array.from(getStore(storeName).values());
      return all.filter((item: any) => {
        if (indexName === 'by_crop') return item.crop === query || item.currentCrop === query;
        if (indexName === 'by_packId') return item.packId === query;
        if (indexName === 'by_farmId') return item.farmId === query;
        if (indexName === 'by_category') return item.category === query;
        if (indexName === 'by_type') return item.activityType === query;
        return true;
      });
    },
    transaction(storeNames: string | string[], mode: string) {
      return {
        objectStore(name: string) {
          const store = getStore(name);
          return {
            async get(key: string) {
              return store.get(key);
            },
            async getAll() {
              return Array.from(store.values());
            },
            async put(value: any) {
              const key = value.id || value.key || String(Date.now() + Math.random());
              store.set(key, value);
              return key;
            },
            async delete(key: string) {
              store.delete(key);
            },
            async clear() {
              store.clear();
            }
          };
        },
        done: Promise.resolve()
      };
    }
  };
}

export class IndexedDbService {
  private dbPromise: Promise<IDBPDatabase | any>;

  constructor() {
    if (typeof indexedDB === 'undefined') {
      this.dbPromise = Promise.resolve(createInMemoryDb());
    } else {
      this.dbPromise = openDB(DB_NAME, DB_VERSION, {
        upgrade(db, oldVersion) {
        // v1 Stores
        if (!db.objectStoreNames.contains('packs')) {
          db.createObjectStore('packs', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('records')) {
          const recordStore = db.createObjectStore('records', { keyPath: 'id' });
          recordStore.createIndex('by_crop', 'crop');
          recordStore.createIndex('by_packId', 'packId');
        }
        if (!db.objectStoreNames.contains('history')) {
          db.createObjectStore('history', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'key' });
        }

        // v2 Farm Management Stores
        if (!db.objectStoreNames.contains('farms')) {
          db.createObjectStore('farms', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('fields')) {
          const fieldStore = db.createObjectStore('fields', { keyPath: 'id' });
          fieldStore.createIndex('by_farmId', 'farmId');
          fieldStore.createIndex('by_crop', 'currentCrop');
        }
        if (!db.objectStoreNames.contains('crop_plans')) {
          const planStore = db.createObjectStore('crop_plans', { keyPath: 'id' });
          planStore.createIndex('by_crop', 'crop');
          planStore.createIndex('by_farmId', 'farmId');
        }
        if (!db.objectStoreNames.contains('purchases')) {
          const purchaseStore = db.createObjectStore('purchases', { keyPath: 'id' });
          purchaseStore.createIndex('by_crop', 'crop');
          purchaseStore.createIndex('by_category', 'category');
          purchaseStore.createIndex('by_date', 'date');
        }
        if (!db.objectStoreNames.contains('activities')) {
          const activityStore = db.createObjectStore('activities', { keyPath: 'id' });
          activityStore.createIndex('by_crop', 'crop');
          activityStore.createIndex('by_type', 'activityType');
          activityStore.createIndex('by_date', 'date');
        }
        if (!db.objectStoreNames.contains('inventory')) {
          const inventoryStore = db.createObjectStore('inventory', { keyPath: 'id' });
          inventoryStore.createIndex('by_category', 'category');
        }
        if (!db.objectStoreNames.contains('expenses')) {
          const expenseStore = db.createObjectStore('expenses', { keyPath: 'id' });
          expenseStore.createIndex('by_category', 'category');
          expenseStore.createIndex('by_crop', 'crop');
        }
        if (!db.objectStoreNames.contains('harvests')) {
          const harvestStore = db.createObjectStore('harvests', { keyPath: 'id' });
          harvestStore.createIndex('by_crop', 'crop');
        }
        if (!db.objectStoreNames.contains('sales')) {
          const saleStore = db.createObjectStore('sales', { keyPath: 'id' });
          saleStore.createIndex('by_crop', 'crop');
        }
        if (!db.objectStoreNames.contains('transactions')) {
          const txStore = db.createObjectStore('transactions', { keyPath: 'id' });
          txStore.createIndex('by_item', 'itemName');
        }
      }
    });
  }

  this.seedInitialPacks();
}

  // ==========================================
  // KNOWLEDGE PACKS & ADVISORIES (OFFLINE ASR/TTS/KNOWLEDGE)
  // ==========================================

  public async seedInitialPacks(): Promise<void> {
    const db = await this.dbPromise;
    const existingPacks = await db.getAll('packs');

    if (existingPacks.length === 0) {
      const tx = db.transaction(['packs', 'records'], 'readwrite');
      for (const pack of INITIAL_KNOWLEDGE_PACKS) {
        await tx.objectStore('packs').put(pack);
      }
      for (const record of AGRICULTURAL_KNOWLEDGE) {
        await tx.objectStore('records').put(record);
      }
      await tx.done;
      console.log('[IndexedDB] Initial knowledge packs seeded for offline intelligence.');
    }
  }

  public async getPacks(): Promise<KnowledgePack[]> {
    const db = await this.dbPromise;
    return db.getAll('packs');
  }

  public async getDownloadedPacks(): Promise<KnowledgePack[]> {
    const packs = await this.getPacks();
    return packs.filter((p) => p.downloaded);
  }

  public async downloadPack(packId: string): Promise<void> {
    const db = await this.dbPromise;
    const pack = await db.get('packs', packId);
    if (pack) {
      pack.downloaded = true;
      pack.downloadDate = new Date().toISOString().split('T')[0];
      await db.put('packs', pack);

      const tx = db.transaction('records', 'readwrite');
      for (const record of pack.records || []) {
        await tx.store.put(record);
      }
      await tx.done;
    }
  }

  public async removePack(packId: string): Promise<void> {
    const db = await this.dbPromise;
    const pack = await db.get('packs', packId);
    if (pack) {
      pack.downloaded = false;
      pack.downloadDate = undefined;
      await db.put('packs', pack);
    }
  }

  public async getAllRecords(): Promise<AgriculturalRecord[]> {
    const db = await this.dbPromise;
    return db.getAll('records');
  }

  public async searchOfflineRecords(query: string, cropFilter?: string | null): Promise<AgriculturalRecord[]> {
    const db = await this.dbPromise;
    const allRecords: AgriculturalRecord[] = await db.getAll('records');
    const queryLower = query.toLowerCase();

    return allRecords.filter((record) => {
      if (cropFilter && !record.crop.toLowerCase().includes(cropFilter.toLowerCase())) {
        return false;
      }

      const matchKeyword = record.keywords.some((k) => queryLower.includes(k.toLowerCase()));
      const matchProblem =
        record.problemName.en.toLowerCase().includes(queryLower) ||
        record.problemName.te.includes(query) ||
        record.problemName.hi.includes(query);

      return matchKeyword || matchProblem;
    });
  }

  // ==========================================
  // CONVERSATION HISTORY (TEMPORARY SESSION STORAGE)
  // ==========================================

  public async saveTurn(turn: ConversationTurn): Promise<void> {
    const db = await this.dbPromise;
    await db.put('history', turn);
  }

  public async getRecentTurns(limit = 30): Promise<ConversationTurn[]> {
    const db = await this.dbPromise;
    const all = (await db.getAll('history')) as ConversationTurn[];
    return all.sort((a: ConversationTurn, b: ConversationTurn) => b.timestamp - a.timestamp).slice(0, limit);
  }

  /**
   * Clearing chat ONLY deletes temporary turns.
   * Farm profiles, plans, inventory, expenses and diary are preserved!
   */
  public async clearHistory(): Promise<void> {
    const db = await this.dbPromise;
    const tx = db.transaction('history', 'readwrite');
    await tx.store.clear();
    await tx.done;
    console.log('[IndexedDB] Temporary conversation chat turns cleared. Farm records preserved.');
  }

  // ==========================================
  // FARM & FIELD MANAGEMENT (PERSISTENT FARM DATA)
  // ==========================================

  public async saveFarm(farm: Farm): Promise<void> {
    const db = await this.dbPromise;
    await db.put('farms', farm);
    console.log(`[IndexedDB] Farm saved: "${farm.name}", ${farm.totalArea} ${farm.areaUnit}`);
  }

  public async getFarms(): Promise<Farm[]> {
    const db = await this.dbPromise;
    return db.getAll('farms');
  }

  public async getPrimaryFarm(): Promise<Farm | undefined> {
    const farms = await this.getFarms();
    return farms[0];
  }

  public async saveField(field: Field): Promise<void> {
    const db = await this.dbPromise;
    await db.put('fields', field);
  }

  public async getFields(): Promise<Field[]> {
    const db = await this.dbPromise;
    return db.getAll('fields');
  }

  public async getFieldsByFarm(farmId: string): Promise<Field[]> {
    const db = await this.dbPromise;
    const tx = db.transaction('fields', 'readonly');
    const index = tx.store.index('by_farmId');
    return index.getAll(farmId);
  }

  // ==========================================
  // CROP PLANS (INTELLIGENT CULTIVATION SCHEDULES)
  // ==========================================

  public async saveCropPlan(plan: CropPlan): Promise<void> {
    const db = await this.dbPromise;
    await db.put('crop_plans', plan);
    console.log(`[IndexedDB] Crop plan saved for ${plan.crop} (${plan.area} ${plan.areaUnit})`);
  }

  public async getCropPlans(): Promise<CropPlan[]> {
    const db = await this.dbPromise;
    return db.getAll('crop_plans');
  }

  public async getActiveCropPlan(cropName?: string): Promise<CropPlan | undefined> {
    const plans = await this.getCropPlans();
    if (!cropName) return plans[plans.length - 1]; // latest
    const match = plans.reverse().find((p) => p.crop.toLowerCase().includes(cropName.toLowerCase()));
    return match || plans[0];
  }

  // ==========================================
  // PURCHASES, INVENTORY & EXPENSES (TRANSACTION-SAFE)
  // ==========================================

  /**
   * Record a Purchase via Voice:
   * Atomic Transaction that:
   * 1. Inserts into purchases store
   * 2. Upserts into inventory store (increments purchasedQuantity & recordedStock)
   * 3. Inserts into expenses store
   */
  public async recordPurchase(purchase: FarmPurchase): Promise<void> {
    const db = await this.dbPromise;
    const tx = db.transaction(['purchases', 'inventory', 'expenses'], 'readwrite');

    // 1. Save purchase record
    await tx.objectStore('purchases').put(purchase);

    // 2. Update Inventory
    const invStore = tx.objectStore('inventory');
    const invId = `inv-${purchase.itemName.toLowerCase().replace(/\s+/g, '-')}-${purchase.unit.toLowerCase()}`;
    const existingInv: InventoryItem | undefined = await invStore.get(invId);

    if (existingInv) {
      existingInv.purchasedQuantity += purchase.quantity;
      existingInv.recordedStock += purchase.quantity;
      existingInv.lastUpdated = Date.now();
      await invStore.put(existingInv);
    } else {
      const newInv: InventoryItem = {
        id: invId,
        itemName: purchase.itemName,
        category: purchase.category,
        unit: purchase.unit,
        purchasedQuantity: purchase.quantity,
        usedQuantity: 0,
        recordedStock: purchase.quantity,
        lastUpdated: Date.now()
      };
      await invStore.put(newInv);
    }

    // 3. Save Expense record
    const expense: FarmExpense = {
      id: `exp-pur-${purchase.id}`,
      date: purchase.date,
      timestamp: purchase.timestamp,
      category: purchase.category,
      amount: purchase.totalCost,
      crop: purchase.crop,
      fieldId: purchase.fieldId,
      description: `Purchase: ${purchase.itemName} (${purchase.quantity} ${purchase.unit})`,
      refPurchaseId: purchase.id
    };
    await tx.objectStore('expenses').put(expense);

    await tx.done;
    console.log(`[IndexedDB] Purchase recorded: ${purchase.itemName} (${purchase.quantity} ${purchase.unit} for ₹${purchase.totalCost}). Inventory and Expenses updated.`);
  }

  public async getPurchases(cropFilter?: string): Promise<FarmPurchase[]> {
    const db = await this.dbPromise;
    const all = (await db.getAll('purchases')) as FarmPurchase[];
    if (!cropFilter) return all.sort((a: FarmPurchase, b: FarmPurchase) => b.timestamp - a.timestamp);
    return all
      .filter((p: FarmPurchase) => p.crop.toLowerCase().includes(cropFilter.toLowerCase()))
      .sort((a: FarmPurchase, b: FarmPurchase) => b.timestamp - a.timestamp);
  }

  // ==========================================
  // DAILY FARM DIARY & USAGE (TRANSACTION-SAFE)
  // ==========================================

  /**
   * Record Farm Activity & Input Usage via Voice:
   * Atomic Transaction that:
   * 1. Inserts into activities store
   * 2. If product applied, deducts quantity from inventory recordedStock
   * 3. If direct labour/expense involved, adds to expenses store
   */
  public async recordActivity(activity: FarmActivity): Promise<void> {
    const db = await this.dbPromise;
    const tx = db.transaction(['activities', 'inventory', 'expenses'], 'readwrite');

    // 1. Save activity
    await tx.objectStore('activities').put(activity);

    // 2. Deduct from inventory if input product was used
    if (activity.productName && activity.quantity && activity.quantity > 0) {
      const invStore = tx.objectStore('inventory');
      const allInv: InventoryItem[] = await invStore.getAll();
      const productLower = activity.productName.toLowerCase();

      // Find matching item
      const item = allInv.find(
        (i) => i.itemName.toLowerCase().includes(productLower) || productLower.includes(i.itemName.toLowerCase())
      );

      if (item) {
        item.usedQuantity += activity.quantity;
        item.recordedStock = Math.max(0, item.recordedStock - activity.quantity);
        item.lastUpdated = Date.now();
        await invStore.put(item);
        console.log(`[IndexedDB] Deducted ${activity.quantity} ${item.unit} from ${item.itemName}. Remaining recorded stock: ${item.recordedStock} ${item.unit}`);
      }
    }

    // 3. Save direct activity expense if cost incurred
    if (activity.cost && activity.cost > 0) {
      const expense: FarmExpense = {
        id: `exp-act-${activity.id}`,
        date: activity.date,
        timestamp: activity.timestamp,
        category: activity.activityType === 'labour' ? 'labour' : activity.activityType === 'irrigation' ? 'irrigation' : 'other',
        amount: activity.cost,
        crop: activity.crop,
        fieldId: activity.fieldId,
        description: `Activity: ${activity.activityType}${activity.labourCount ? ` (${activity.labourCount} labourers)` : ''}`,
        refActivityId: activity.id
      };
      await tx.objectStore('expenses').put(expense);
    }

    await tx.done;
    console.log(`[IndexedDB] Activity recorded: ${activity.activityType} on ${activity.crop}`);
  }

  public async getActivities(limit = 20, cropFilter?: string): Promise<FarmActivity[]> {
    const db = await this.dbPromise;
    const all = (await db.getAll('activities')) as FarmActivity[];
    let filtered = all;
    if (cropFilter) {
      filtered = all.filter((a: FarmActivity) => a.crop.toLowerCase().includes(cropFilter.toLowerCase()));
    }
    return filtered.sort((a: FarmActivity, b: FarmActivity) => b.timestamp - a.timestamp).slice(0, limit);
  }

  // ==========================================
  // INVENTORY & EXPENSES REPORTING
  // ==========================================

  public async getInventory(): Promise<InventoryItem[]> {
    const db = await this.dbPromise;
    return db.getAll('inventory');
  }

  public async getInventoryItem(productName: string): Promise<InventoryItem | undefined> {
    const all = await this.getInventory();
    const query = productName.toLowerCase();
    return all.find(
      (item) => item.itemName.toLowerCase().includes(query) || query.includes(item.itemName.toLowerCase())
    );
  }

  public async getExpenses(cropFilter?: string): Promise<FarmExpense[]> {
    const db = await this.dbPromise;
    const all = (await db.getAll('expenses')) as FarmExpense[];
    if (!cropFilter) return all.sort((a: FarmExpense, b: FarmExpense) => b.timestamp - a.timestamp);
    return all
      .filter((e: FarmExpense) => e.crop && e.crop.toLowerCase().includes(cropFilter.toLowerCase()))
      .sort((a: FarmExpense, b: FarmExpense) => b.timestamp - a.timestamp);
  }

  public async getTotalExpenses(cropFilter?: string): Promise<{
    total: number;
    byCategory: Record<string, number>;
  }> {
    const expenses = await this.getExpenses(cropFilter);
    let total = 0;
    const byCategory: Record<string, number> = {};

    for (const exp of expenses) {
      total += exp.amount;
      byCategory[exp.category] = (byCategory[exp.category] || 0) + exp.amount;
    }

    return { total, byCategory };
  }

  // ==========================================
  // REAL-TIME COMPREHENSIVE FARM SUMMARY
  // ==========================================

  public async getFarmSummary(): Promise<FarmSummary> {
    const farms = await this.getFarms();
    const fields = await this.getFields();
    const plans = await this.getCropPlans();
    const inventory = await this.getInventory();
    const expensesSummary = await this.getTotalExpenses();
    const recentActivities = await this.getActivities(10);
    const purchases = await this.getPurchases();

    // Total land
    const totalLandAcres = farms.reduce((acc, f) => {
      let acres = f.totalArea;
      if (f.areaUnit === 'hectares') acres *= 2.471;
      else if (f.areaUnit === 'cents') acres *= 0.01;
      else if (f.areaUnit === 'guntha') acres *= 0.025;
      return acc + acres;
    }, 0);

    // Crops
    const cropsPlantedSet = new Set<string>();
    fields.forEach((f) => {
      if (f.currentCrop) cropsPlantedSet.add(f.currentCrop);
    });
    plans.forEach((p) => {
      if (p.crop) cropsPlantedSet.add(p.crop);
    });
    const cropsPlanted = Array.from(cropsPlantedSet);

    // Inventory stock display
    const inventoryStock = inventory.map((i) => ({
      itemName: i.itemName,
      category: i.category,
      recordedStock: i.recordedStock,
      unit: i.unit
    }));

    // Upcoming planned tasks
    const upcomingPlannedTasks: { crop: string; task: string; stage: string }[] = [];
    plans.forEach((plan) => {
      const activeStage = plan.stages.find((s) => s.status === 'in_progress' || s.status === 'pending');
      if (activeStage && activeStage.tasks.en.length > 0) {
        upcomingPlannedTasks.push({
          crop: plan.crop,
          task: activeStage.tasks.en[0],
          stage: activeStage.name.en
        });
      }
    });

    // Plan vs Actual Evaluations per crop
    const evaluations: PlanVsActualEvaluation[] = plans.map((plan) => {
      const cropPurchases = purchases.filter((p) => p.crop.toLowerCase().includes(plan.crop.toLowerCase()));
      const cropActivities = recentActivities.filter((a) => a.crop.toLowerCase().includes(plan.crop.toLowerCase()));

      const seedPurchasedQty = cropPurchases
        .filter((p) => p.category === 'seeds')
        .reduce((sum, p) => sum + p.quantity, 0);

      const fertAppliedQty = cropActivities
        .filter((a) => a.activityType === 'fertilizer_application' && a.quantity)
        .reduce((sum, a) => sum + (a.quantity || 0), 0);

      const fertInventory = inventory.filter((i) => i.category === 'fertilizer');
      const fertRemaining = fertInventory.reduce((sum, i) => sum + i.recordedStock, 0);

      const cropExpenses = purchases
        .filter((p) => p.crop.toLowerCase().includes(plan.crop.toLowerCase()))
        .reduce((sum, p) => sum + p.totalCost, 0);

      const plannedFertTotal = plan.plannedInputs
        .filter((i) => i.category === 'fertilizer')
        .reduce((sum, i) => sum + i.totalEstimated, 0);

      const isSeedSufficient = seedPurchasedQty >= plan.seedRequirement.totalRequired;

      return {
        crop: plan.crop,
        area: plan.area,
        areaUnit: plan.areaUnit,
        plannedSeedQty: plan.seedRequirement.totalRequired,
        purchasedSeedQty: seedPurchasedQty,
        seedStatus: isSeedSufficient
          ? 'fully_purchased'
          : seedPurchasedQty > 0
          ? 'partially_purchased'
          : 'not_purchased',
        plannedFertilizerDoseTotal: plannedFertTotal,
        actualFertilizerApplied: fertAppliedQty,
        fertilizerStockRemaining: fertRemaining,
        fertilizerStatus: `${fertAppliedQty} kg applied of planned ${plannedFertTotal} kg. ${fertRemaining} kg remaining in recorded stock.`,
        budgetEstimated: plan.estimatedExpenses.total,
        actualSpent: cropExpenses,
        budgetStatus: `₹${cropExpenses} spent of estimated ₹${plan.estimatedExpenses.total} budget.`,
        completedActivitiesCount: cropActivities.length,
        pendingActivitiesCount: Math.max(0, 8 - cropActivities.length),
        currentCropStage: plan.stages[0]?.name.en || 'Vegetative',
        summaryMessage: {
          en: `For ${plan.crop} (${plan.area} ${plan.areaUnit}): Seed purchased ${seedPurchasedQty}/${plan.seedRequirement.totalRequired} ${plan.seedRequirement.unit}. Fertilizer applied ${fertAppliedQty} kg with ${fertRemaining} kg in recorded stock. Total recorded expenditure is ₹${cropExpenses}.`,
          te: `${plan.crop} (${plan.area} ${plan.areaUnit}) కోసం: అవసరమైన విత్తనాలు ${plan.seedRequirement.totalRequired} ${plan.seedRequirement.unit}, కొనుగోలు చేసింది ${seedPurchasedQty} ${plan.seedRequirement.unit}. ఉపయోగించిన ఎరువు ${fertAppliedQty} కేజీలు, మిగిలిన నిల్వ ${fertRemaining} కేజీలు. ఇప్పటివరకు మొత్తం ఖర్చు ₹${cropExpenses}.`,
          hi: `${plan.crop} (${plan.area} ${plan.areaUnit}) के लिए: योजना अनुसार बीज ${plan.seedRequirement.totalRequired} ${plan.seedRequirement.unit}, खरीदा गया ${seedPurchasedQty} ${plan.seedRequirement.unit}. खाद का उपयोग ${fertAppliedQty} किलो, शेष स्टॉक ${fertRemaining} किलो. कुल दर्ज खर्च ₹${cropExpenses}.`
        }
      };
    });

    return {
      totalLandAcres,
      activeFarmsCount: farms.length,
      activeFieldsCount: fields.length,
      cropsPlanted,
      totalExpenditure: expensesSummary.total,
      expenseByCategory: expensesSummary.byCategory,
      inventoryStock,
      recentActivities,
      upcomingPlannedTasks,
      evaluations
    };
  }

  // ==========================================
  // HARVESTS & SALES (PRODUCE & REVENUE)
  // ==========================================

  public async recordHarvest(harvest: HarvestRecord): Promise<void> {
    const db = await this.dbPromise;
    const tx = db.transaction(['harvests', 'inventory'], 'readwrite');
    await tx.objectStore('harvests').put(harvest);

    // Update produce inventory
    const invStore = tx.objectStore('inventory');
    const invKey = `inv-${harvest.crop.toLowerCase().replace(/\s+/g, '-')}-produce-kg`;
    const existing: InventoryItem | undefined = await invStore.get(invKey);
    if (existing) {
      existing.purchasedQuantity += harvest.quantityKg;
      existing.recordedStock += harvest.quantityKg;
      existing.lastUpdated = Date.now();
      await invStore.put(existing);
    } else {
      const newInv: InventoryItem = {
        id: invKey,
        itemName: `${harvest.crop} Harvested Produce`,
        category: 'harvesting',
        unit: 'kg',
        purchasedQuantity: harvest.quantityKg,
        usedQuantity: 0,
        recordedStock: harvest.quantityKg,
        lastUpdated: Date.now()
      };
      await invStore.put(newInv);
    }
    await tx.done;

    // Background sync to server if online
    if (typeof fetch !== 'undefined') {
      fetch('/api/harvests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(harvest)
      }).catch(() => {});
    }
  }

  public async getHarvests(): Promise<HarvestRecord[]> {
    const db = await this.dbPromise;
    const all = (await db.getAll('harvests')) as HarvestRecord[];
    return all.sort((a, b) => b.timestamp - a.timestamp);
  }

  public async recordSale(sale: CropSaleRecord): Promise<void> {
    const db = await this.dbPromise;
    const tx = db.transaction(['sales', 'inventory'], 'readwrite');
    await tx.objectStore('sales').put(sale);

    // Deduct sold quantity from produce inventory
    const invStore = tx.objectStore('inventory');
    const invKey = `inv-${sale.crop.toLowerCase().replace(/\s+/g, '-')}-produce-kg`;
    const existing: InventoryItem | undefined = await invStore.get(invKey);
    if (existing) {
      existing.usedQuantity += sale.quantityKg;
      existing.recordedStock = Math.max(0, existing.recordedStock - sale.quantityKg);
      existing.lastUpdated = Date.now();
      await invStore.put(existing);
    }
    await tx.done;

    // Background sync to server if online
    if (typeof fetch !== 'undefined') {
      fetch('/api/sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sale)
      }).catch(() => {});
    }
  }

  public async getSales(): Promise<CropSaleRecord[]> {
    const db = await this.dbPromise;
    const all = (await db.getAll('sales')) as CropSaleRecord[];
    return all.sort((a, b) => b.timestamp - a.timestamp);
  }

  public async getTotalRevenue(): Promise<number> {
    const sales = await this.getSales();
    return sales.reduce((sum, s) => sum + (s.totalRevenue || 0), 0);
  }

  public async getDiaryEntries(filter?: { days?: number; crop?: string }): Promise<any[]> {
    const activities = await this.getActivities(50, filter?.crop);
    const purchases = await this.getPurchases(filter?.crop);
    const combined = [
      ...activities.map((a) => ({ ...a, entryType: 'activity' })),
      ...purchases.map((p) => ({ ...p, entryType: 'purchase' }))
    ].sort((a, b) => b.timestamp - a.timestamp);

    if (filter?.days) {
      const cutoff = Date.now() - filter.days * 24 * 60 * 60 * 1000;
      return combined.filter((e) => e.timestamp >= cutoff);
    }
    return combined;
  }

  public async syncWithServer(): Promise<boolean> {
    if (typeof fetch === 'undefined') return false;
    try {
      const farms = await this.getFarms();
      const crop_plans = await this.getCropPlans();
      const purchases = await this.getPurchases();
      const activities = await this.getActivities();
      const inventory = await this.getInventory();

      const res = await fetch('/api/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ farms, crop_plans, purchases, activities, inventory })
      });
      return res.ok;
    } catch (e) {
      return false;
    }
  }

  /**
   * Reset Farm Data (Permanent Farm Records Delete with explicit confirmation)
   */
  public async clearFarmData(): Promise<void> {
    const db = await this.dbPromise;
    const tx = db.transaction(
      ['farms', 'fields', 'crop_plans', 'purchases', 'activities', 'inventory', 'expenses'],
      'readwrite'
    );
    await tx.objectStore('farms').clear();
    await tx.objectStore('fields').clear();
    await tx.objectStore('crop_plans').clear();
    await tx.objectStore('purchases').clear();
    await tx.objectStore('activities').clear();
    await tx.objectStore('inventory').clear();
    await tx.objectStore('expenses').clear();
    await tx.done;
    console.log('[IndexedDB] All persistent farm management records cleared.');
  }
}

export const indexedDbService = new IndexedDbService();
