"use client"

import { useState } from 'react';
import { FrameworkRecord, DataType } from '@/types/framework';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { SaveIcon, XIcon, FileIcon } from 'lucide-react';

interface DataEntryFormProps {
  record: FrameworkRecord;
  onSave: (recordId: string, value: any) => void;
  onCancel: () => void;
}

export function DataEntryForm({ record, onSave, onCancel }: DataEntryFormProps) {
  const [value, setValue] = useState(record.value || '');
  const [isDirty, setIsDirty] = useState(false);

  const handleInputChange = (newValue: any) => {
    setValue(newValue);
    setIsDirty(true);
  };

  const handleSave = () => {
    onSave(record.id, value);
    setIsDirty(false);
  };

  const renderInput = () => {
    switch (record.dataType) {
      case 'text':
        return (
          <textarea
            value={value}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder={`Enter ${record.name.toLowerCase()}...`}
            className="w-full p-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
            rows={3}
          />
        );

      case 'number':
        return (
          <input
            type="number"
            value={value}
            onChange={(e) => handleInputChange(Number(e.target.value))}
            placeholder={`Enter ${record.name.toLowerCase()}...`}
            className="w-full p-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          />
        );

      case 'date':
        return (
          <input
            type="date"
            value={value}
            onChange={(e) => handleInputChange(e.target.value)}
            className="w-full p-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          />
        );

      case 'boolean':
        return (
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={`${record.id}-boolean`}
                checked={value === true}
                onChange={() => handleInputChange(true)}
                className="w-4 h-4 text-primary border-border focus:ring-ring"
              />
              <span>Yes</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={`${record.id}-boolean`}
                checked={value === false}
                onChange={() => handleInputChange(false)}
                className="w-4 h-4 text-primary border-border focus:ring-ring"
              />
              <span>No</span>
            </label>
          </div>
        );

      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => handleInputChange(e.target.value)}
            className="w-full p-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          >
            <option value="">Select an option...</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="annually">Annually</option>
            <option value="as-needed">As Needed</option>
          </select>
        );

      case 'file':
        return (
          <div className="space-y-3">
            <input
              type="file"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  handleInputChange({
                    name: file.name,
                    size: file.size,
                    type: file.type,
                    uploadedAt: new Date().toISOString()
                  });
                }
              }}
              className="w-full p-3 border border-border rounded-lg bg-background text-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
            />
            {value && typeof value === 'object' && value.name && (
              <div className="flex items-center gap-2 p-2 bg-secondary rounded-lg">
                <FileIcon className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{value.name}</span>
                <button
                  onClick={() => handleInputChange(null)}
                  className="ml-auto p-1 hover:bg-accent rounded"
                >
                  <XIcon className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        );

      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder={`Enter ${record.name.toLowerCase()}...`}
            className="w-full p-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          />
        );
    }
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
    <Card className="border-2 border-primary/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-3">
              <FileIcon className="h-5 w-5" />
              {record.name}
              <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                {record.code}
              </span>
              {record.dataType && (
                <Badge className={getDataTypeColor(record.dataType)}>
                  {record.dataType}
                </Badge>
              )}
            </CardTitle>
            {record.description && (
              <CardDescription className="mt-2">
                {record.description}
              </CardDescription>
            )}
          </div>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-accent rounded-lg text-muted-foreground hover:text-foreground transition-colors"
          >
            <XIcon className="h-4 w-4" />
          </button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            Value
          </label>
          {renderInput()}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="text-sm text-muted-foreground">
            {isDirty ? 'Unsaved changes' : 'Up to date'}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onCancel}
              className="px-4 py-2 border border-border rounded-lg text-foreground hover:bg-accent transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!isDirty}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <SaveIcon className="h-4 w-4" />
              Save
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}