"use client"

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { FrameworkRecord } from '@/types/framework';
import { mockFrameworks, mockClients } from '@/data/mockData';
import { formatDate } from '@/lib/utils';
import { frameworkService } from '@/services/frameworkService';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DataEntryForm } from '@/components/data-entry-form';
import { 
  ArrowLeftIcon, 
  CalendarIcon, 
  CodeIcon, 
  UserIcon, 
  BuildingIcon,
  TreePineIcon,
  SettingsIcon,
  EditIcon,
  FolderIcon,
  FileIcon,
  ChevronDownIcon,
  ChevronRightIcon
} from 'lucide-react';

interface FrameworkTreeProps {
  records: FrameworkRecord[];
  level?: number;
}

function FrameworkTree({ records, level = 0 }: FrameworkTreeProps) {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());
  const [editingRecord, setEditingRecord] = useState<FrameworkRecord | null>(null);

  const toggleNode = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const getDataTypeColor = (dataType?: string) => {
    switch (dataType) {
      case 'text': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'number': return 'bg-green-100 text-green-800 border-green-200';
      case 'date': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'boolean': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'file': return 'bg-red-100 text-red-800 border-red-200';
      case 'select': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'multiselect': return 'bg-pink-100 text-pink-800 border-pink-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-1">
      {records.map((record) => {
        const hasChildren = record.children && record.children.length > 0;
        const isExpanded = expandedNodes.has(record.id);
        const isLeaf = !hasChildren;

        return (
          <div key={record.id}>
            <div 
              className={`flex items-center gap-2 p-3 rounded-lg border hover:bg-accent/50 transition-colors cursor-pointer ${
                level > 0 ? 'ml-6 border-l-2 border-l-border' : ''
              }`}
              onClick={() => hasChildren && toggleNode(record.id)}
            >
              <div className="flex items-center gap-2 flex-1">
                {hasChildren ? (
                  <button className="p-1 hover:bg-accent rounded">
                    {isExpanded ? (
                      <ChevronDownIcon className="h-4 w-4" />
                    ) : (
                      <ChevronRightIcon className="h-4 w-4" />
                    )}
                  </button>
                ) : (
                  <div className="w-6 h-6 flex items-center justify-center">
                    {isLeaf ? (
                      <FileIcon className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <FolderIcon className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                )}

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-medium text-foreground">
                      {record.name}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                      {record.code}
                    </span>
                    {record.dataType && (
                      <Badge className={getDataTypeColor(record.dataType)}>
                        {record.dataType}
                      </Badge>
                    )}
                  </div>
                  {record.description && (
                    <p className="text-sm text-muted-foreground">
                      {record.description}
                    </p>
                  )}
                </div>

                {isLeaf && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingRecord(record);
                    }}
                    className="p-2 hover:bg-accent rounded-lg text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <EditIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {hasChildren && isExpanded && (
              <div className="mt-2">
                <FrameworkTree records={record.children!} level={level + 1} />
              </div>
            )}

            {editingRecord && editingRecord.id === record.id && (
              <div className="mt-4 ml-8">
                <DataEntryForm
                  record={editingRecord}
                  onSave={async (recordId, value) => {
                                         // Get frameworkId from URL pathname
                     const frameworkId = window.location.pathname.split('/')[2];
                    
                    try {
                      await frameworkService.updateRecordValue(frameworkId, recordId, value);
                      setEditingRecord(null);
                      // Optionally refresh the data or update local state
                    } catch (error) {
                      console.error('Failed to save record value:', error);
                    }
                  }}
                  onCancel={() => setEditingRecord(null)}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function FrameworkDetailPage() {
  const params = useParams();
  const router = useRouter();
  const frameworkId = params.id as string;

  const framework = mockFrameworks.find(f => f.id === frameworkId);
  
  if (!framework) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Framework Not Found</h1>
          <p className="text-muted-foreground mb-4">The requested framework could not be found.</p>
          <button 
            onClick={() => router.push('/')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Back to Frameworks
          </button>
        </div>
      </div>
    );
  }

  const client = framework.clientId 
    ? mockClients.find(c => c.id === framework.clientId)
    : null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'draft': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'archived': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getScopeColor = (scope: string) => {
    return scope === 'global' 
      ? 'bg-blue-100 text-blue-800 border-blue-200'
      : 'bg-purple-100 text-purple-800 border-purple-200';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => router.push('/')}
                className="p-2 hover:bg-accent rounded-lg transition-colors"
              >
                <ArrowLeftIcon className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {framework.name}
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <CodeIcon className="h-4 w-4 text-muted-foreground" />
                  <span className="font-mono text-muted-foreground">{framework.code}</span>
                  <span className="text-muted-foreground">v{framework.version}</span>
                  <Badge className={getScopeColor(framework.scope)}>
                    {framework.scope.charAt(0).toUpperCase() + framework.scope.slice(1)}
                  </Badge>
                  <Badge className={getStatusColor(framework.status)}>
                    {framework.status.charAt(0).toUpperCase() + framework.status.slice(1)}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors">
                <SettingsIcon className="h-4 w-4" />
                Settings
              </button>
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                <EditIcon className="h-4 w-4" />
                Edit Framework
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full max-w-lg grid-cols-3 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="structure">Structure</TabsTrigger>
            <TabsTrigger value="metadata">Metadata</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-0">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <SettingsIcon className="h-5 w-5" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Description</label>
                    <p className="text-foreground mt-1">{framework.description}</p>
                  </div>
                  
                  {client && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Client</label>
                      <div className="flex items-center gap-2 mt-1">
                        <BuildingIcon className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{client.name}</span>
                        <span className="text-muted-foreground">({client.code})</span>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Version</label>
                      <p className="text-foreground mt-1">{framework.version}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Status</label>
                      <div className="mt-1">
                        <Badge className={getStatusColor(framework.status)}>
                          {framework.status.charAt(0).toUpperCase() + framework.status.slice(1)}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-sm">
                      <UserIcon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Created by:</span>
                      <span className="font-medium">{framework.createdBy}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Created:</span>
                      <span className="font-medium">{formatDate(framework.createdAt)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Last modified:</span>
                      <span className="font-medium">{formatDate(framework.updatedAt)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <UserIcon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Last modified by:</span>
                      <span className="font-medium">{framework.lastModifiedBy}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TreePineIcon className="h-5 w-5" />
                    Framework Statistics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 border border-border rounded-lg">
                      <div className="text-2xl font-bold text-primary">{framework.records.length}</div>
                      <div className="text-sm text-muted-foreground">Top Level Records</div>
                    </div>
                    <div className="text-center p-4 border border-border rounded-lg">
                      <div className="text-2xl font-bold text-primary">
                        {framework.records.reduce((acc, record) => 
                          acc + (record.children?.length || 0), 0)}
                      </div>
                      <div className="text-sm text-muted-foreground">Child Records</div>
                    </div>
                  </div>
                  
                  {framework.metadata?.category && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Category</label>
                      <p className="text-foreground mt-1">{framework.metadata.category}</p>
                    </div>
                  )}

                  {framework.metadata?.compliance && (
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Compliance Standards</label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {framework.metadata.compliance.map((standard: string, index: number) => (
                          <Badge key={index} variant="outline">
                            {standard}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="structure" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TreePineIcon className="h-5 w-5" />
                  Framework Structure
                </CardTitle>
                <CardDescription>
                  Hierarchical view of all records within this framework. Click on folders to expand/collapse.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {framework.records.length > 0 ? (
                  <FrameworkTree records={framework.records} />
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    No records found in this framework.
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="metadata" className="mt-0">
            <Card>
              <CardHeader>
                <CardTitle>Framework Metadata</CardTitle>
                <CardDescription>
                  Additional information and configuration for this framework.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {framework.metadata ? (
                  <div className="space-y-4">
                    {Object.entries(framework.metadata).map(([key, value]) => (
                      <div key={key}>
                        <label className="text-sm font-medium text-muted-foreground capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </label>
                        <div className="mt-1">
                          {Array.isArray(value) ? (
                            <div className="flex flex-wrap gap-2">
                              {value.map((item, index) => (
                                <Badge key={index} variant="outline">{item}</Badge>
                              ))}
                            </div>
                          ) : (
                            <p className="text-foreground">{String(value)}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    No metadata available for this framework.
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}