export type DataType = 'text' | 'number' | 'date' | 'boolean' | 'file' | 'select' | 'multiselect';

export type FrameworkScope = 'global' | 'local';

export interface FrameworkRecord {
  id: string;
  name: string;
  description?: string;
  code: string;
  dataType?: DataType;
  parentId?: string;
  children?: FrameworkRecord[];
  value?: any;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface Framework {
  id: string;
  name: string;
  description: string;
  code: string;
  scope: FrameworkScope;
  clientId?: string;
  version: string;
  status: 'active' | 'draft' | 'archived';
  records: FrameworkRecord[];
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
  lastModifiedBy: string;
}

export interface Client {
  id: string;
  name: string;
  code: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FrameworkTreeNode extends FrameworkRecord {
  level: number;
  isLeaf: boolean;
  hasChildren: boolean;
  path: string[];
}