"use client"

import { useState } from 'react';
import { Framework } from '@/types/framework';
import { mockFrameworks } from '@/data/mockData';
import { FrameworkCard } from '@/components/framework-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SearchIcon, PlusIcon, FilterIcon } from 'lucide-react';

export default function HomePage() {
  // Remove unused state
  // const [selectedFramework, setSelectedFramework] = useState<Framework | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const globalFrameworks = mockFrameworks.filter(f => f.scope === 'global');
  const localFrameworks = mockFrameworks.filter(f => f.scope === 'local');

  const filterFrameworks = (frameworks: Framework[]) => {
    if (!searchQuery) return frameworks;
    return frameworks.filter(f =>
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const handleFrameworkClick = (framework: Framework) => {
    window.location.href = `/framework/${framework.id}`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Framework Reporting Platform
              </h1>
              <p className="text-muted-foreground mt-1">
                Manage and track disclosure frameworks across your organization
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors">
                <FilterIcon className="h-4 w-4" />
                Filter
              </button>
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                <PlusIcon className="h-4 w-4" />
                New Framework
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search frameworks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            />
          </div>
        </div>

        {/* Framework Tabs */}
        <Tabs defaultValue="global" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
            <TabsTrigger value="global" className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Global Frameworks
              <span className="ml-auto bg-background text-foreground px-2 py-0.5 rounded-full text-xs">
                {filterFrameworks(globalFrameworks).length}
              </span>
            </TabsTrigger>
            <TabsTrigger value="local" className="flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
              Local Frameworks
              <span className="ml-auto bg-background text-foreground px-2 py-0.5 rounded-full text-xs">
                {filterFrameworks(localFrameworks).length}
              </span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="global" className="mt-0">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-foreground mb-2">Global Frameworks</h2>
              <p className="text-muted-foreground">
                Standardized frameworks managed across all clients and organizations
              </p>
            </div>
            
            {filterFrameworks(globalFrameworks).length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filterFrameworks(globalFrameworks).map((framework) => (
                  <FrameworkCard
                    key={framework.id}
                    framework={framework}
                    onClick={handleFrameworkClick}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-muted-foreground mb-4">
                  {searchQuery ? 'No frameworks match your search' : 'No global frameworks available'}
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                  <PlusIcon className="h-4 w-4" />
                  Create Global Framework
                </button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="local" className="mt-0">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-foreground mb-2">Local Frameworks</h2>
              <p className="text-muted-foreground">
                Client-specific frameworks tailored to individual organizational needs
              </p>
            </div>
            
            {filterFrameworks(localFrameworks).length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filterFrameworks(localFrameworks).map((framework) => (
                  <FrameworkCard
                    key={framework.id}
                    framework={framework}
                    onClick={handleFrameworkClick}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-muted-foreground mb-4">
                  {searchQuery ? 'No frameworks match your search' : 'No local frameworks available'}
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                  <PlusIcon className="h-4 w-4" />
                  Create Local Framework
                </button>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Framework overview complete */}
      </div>
    </div>
  );
}
