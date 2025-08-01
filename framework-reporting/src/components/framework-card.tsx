"use client"

import { Framework } from '@/types/framework';
import { formatDate } from '@/lib/utils';
import { mockClients } from '@/data/mockData';
import { Badge } from './ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { CalendarIcon, CodeIcon, UserIcon, BuildingIcon } from 'lucide-react';

interface FrameworkCardProps {
  framework: Framework;
  onClick: (framework: Framework) => void;
}

export function FrameworkCard({ framework, onClick }: FrameworkCardProps) {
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
    <Card 
      className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] border-border"
      onClick={() => onClick(framework)}
    >
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg font-semibold text-foreground">
              {framework.name}
            </CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CodeIcon className="h-4 w-4" />
              <span className="font-mono">{framework.code}</span>
              <span className="text-muted-foreground">v{framework.version}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Badge className={getScopeColor(framework.scope)}>
              {framework.scope.charAt(0).toUpperCase() + framework.scope.slice(1)}
            </Badge>
            <Badge className={getStatusColor(framework.status)}>
              {framework.status.charAt(0).toUpperCase() + framework.status.slice(1)}
            </Badge>
          </div>
        </div>
        
        <CardDescription className="text-sm text-muted-foreground line-clamp-2">
          {framework.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {client && (
          <div className="flex items-center gap-2 text-sm">
            <BuildingIcon className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{client.name}</span>
            <span className="text-muted-foreground">({client.code})</span>
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <UserIcon className="h-4 w-4" />
            <span>Last modified by {framework.lastModifiedBy}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarIcon className="h-4 w-4" />
            <span>Updated {formatDate(framework.updatedAt)}</span>
          </div>
        </div>

        <div className="pt-2 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Records:</span>
            <span className="font-medium">{framework.records.length}</span>
          </div>
          {framework.metadata?.category && (
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-muted-foreground">Category:</span>
              <span className="font-medium">{framework.metadata.category}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}