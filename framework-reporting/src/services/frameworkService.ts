import { Framework, FrameworkRecord, Client } from '@/types/framework';
import { mockFrameworks, mockClients } from '@/data/mockData';
import { generateId } from '@/lib/utils';

// In a real application, these would be API calls to your backend
class FrameworkService {
  // Framework CRUD operations
  async getAllFrameworks(): Promise<Framework[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockFrameworks;
  }

  async getFrameworkById(id: string): Promise<Framework | null> {
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockFrameworks.find(f => f.id === id) || null;
  }

  async createFramework(framework: Omit<Framework, 'id' | 'createdAt' | 'updatedAt'>): Promise<Framework> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const newFramework: Framework = {
      ...framework,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockFrameworks.push(newFramework);
    return newFramework;
  }

  async updateFramework(id: string, updates: Partial<Framework>): Promise<Framework | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const index = mockFrameworks.findIndex(f => f.id === id);
    if (index === -1) return null;

    mockFrameworks[index] = {
      ...mockFrameworks[index],
      ...updates,
      updatedAt: new Date(),
    };

    return mockFrameworks[index];
  }

  async deleteFramework(id: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 150));
    
    const index = mockFrameworks.findIndex(f => f.id === id);
    if (index === -1) return false;

    mockFrameworks.splice(index, 1);
    return true;
  }

  // Framework Record operations
  async updateRecordValue(frameworkId: string, recordId: string, value: any): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 150));
    
    const framework = mockFrameworks.find(f => f.id === frameworkId);
    if (!framework) return false;

    const updateRecord = (records: FrameworkRecord[]): boolean => {
      for (const record of records) {
        if (record.id === recordId) {
          record.value = value;
          record.updatedAt = new Date();
          return true;
        }
        if (record.children && updateRecord(record.children)) {
          return true;
        }
      }
      return false;
    };

    const updated = updateRecord(framework.records);
    if (updated) {
      framework.updatedAt = new Date();
    }

    return updated;
  }

  async addRecord(frameworkId: string, parentId: string | null, record: Omit<FrameworkRecord, 'id' | 'createdAt' | 'updatedAt'>): Promise<FrameworkRecord | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const framework = mockFrameworks.find(f => f.id === frameworkId);
    if (!framework) return null;

    const newRecord: FrameworkRecord = {
      ...record,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
      parentId: parentId || undefined,
      children: [],
    };

    if (!parentId) {
      // Add to root level
      framework.records.push(newRecord);
    } else {
      // Find parent and add to its children
      const findAndAddToParent = (records: FrameworkRecord[]): boolean => {
        for (const rec of records) {
          if (rec.id === parentId) {
            if (!rec.children) rec.children = [];
            rec.children.push(newRecord);
            return true;
          }
          if (rec.children && findAndAddToParent(rec.children)) {
            return true;
          }
        }
        return false;
      };

      if (!findAndAddToParent(framework.records)) {
        return null;
      }
    }

    framework.updatedAt = new Date();
    return newRecord;
  }

  async deleteRecord(frameworkId: string, recordId: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 150));
    
    const framework = mockFrameworks.find(f => f.id === frameworkId);
    if (!framework) return false;

    const deleteFromRecords = (records: FrameworkRecord[]): boolean => {
      const index = records.findIndex(r => r.id === recordId);
      if (index !== -1) {
        records.splice(index, 1);
        return true;
      }

      for (const record of records) {
        if (record.children && deleteFromRecords(record.children)) {
          return true;
        }
      }
      return false;
    };

    const deleted = deleteFromRecords(framework.records);
    if (deleted) {
      framework.updatedAt = new Date();
    }

    return deleted;
  }

  // Client operations
  async getAllClients(): Promise<Client[]> {
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockClients;
  }

  async getClientById(id: string): Promise<Client | null> {
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockClients.find(c => c.id === id) || null;
  }

  // Search and filter operations
  async searchFrameworks(query: string, scope?: 'global' | 'local'): Promise<Framework[]> {
    await new Promise(resolve => setTimeout(resolve, 150));
    
    let frameworks = mockFrameworks;
    
    if (scope) {
      frameworks = frameworks.filter(f => f.scope === scope);
    }

    if (!query) return frameworks;

    const searchTerm = query.toLowerCase();
    return frameworks.filter(f =>
      f.name.toLowerCase().includes(searchTerm) ||
      f.code.toLowerCase().includes(searchTerm) ||
      f.description.toLowerCase().includes(searchTerm) ||
      (f.metadata?.category && f.metadata.category.toLowerCase().includes(searchTerm))
    );
  }

  async getFrameworksByStatus(status: 'active' | 'draft' | 'archived'): Promise<Framework[]> {
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockFrameworks.filter(f => f.status === status);
  }

  async getFrameworksByClient(clientId: string): Promise<Framework[]> {
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockFrameworks.filter(f => f.clientId === clientId);
  }
}

export const frameworkService = new FrameworkService();