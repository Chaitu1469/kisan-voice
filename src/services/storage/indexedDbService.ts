import { openDB, IDBPDatabase } from 'idb';
import { AgriculturalRecord, ConversationTurn, KnowledgePack } from '../../types';
import { INITIAL_KNOWLEDGE_PACKS } from '../../data/knowledgePacks';
import { AGRICULTURAL_KNOWLEDGE } from '../../data/agriculturalKnowledge';

const DB_NAME = 'kisan-voice-offline-db';
const DB_VERSION = 1;

export class IndexedDbService {
  private dbPromise: Promise<IDBPDatabase>;

  constructor() {
    this.dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        // Knowledge Packs Store
        if (!db.objectStoreNames.contains('packs')) {
          db.createObjectStore('packs', { keyPath: 'id' });
        }
        // Agricultural Records Store
        if (!db.objectStoreNames.contains('records')) {
          const recordStore = db.createObjectStore('records', { keyPath: 'id' });
          recordStore.createIndex('by_crop', 'crop');
          recordStore.createIndex('by_packId', 'packId');
        }
        // Conversation History Store
        if (!db.objectStoreNames.contains('history')) {
          db.createObjectStore('history', { keyPath: 'id' });
        }
        // User Settings Store
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'key' });
        }
      }
    });

    this.seedInitialPacks();
  }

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
      console.log('IndexedDB seeded with initial knowledge packs for offline access');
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

      // Also ensure its records are indexed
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

  public async saveTurn(turn: ConversationTurn): Promise<void> {
    const db = await this.dbPromise;
    await db.put('history', turn);
  }

  public async getRecentTurns(limit = 20): Promise<ConversationTurn[]> {
    const db = await this.dbPromise;
    const all = await db.getAll('history');
    return all.sort((a, b) => b.timestamp - a.timestamp).slice(0, limit);
  }

  public async clearHistory(): Promise<void> {
    const db = await this.dbPromise;
    const tx = db.transaction('history', 'readwrite');
    await tx.store.clear();
    await tx.done;
    console.log('[IndexedDB] Conversation history cleared.');
  }
}

export const indexedDbService = new IndexedDbService();
