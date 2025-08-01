# Framework Reporting Platform

A comprehensive platform for managing framework reporting disclosures with support for hierarchical data structures, global and local frameworks, and flexible data entry capabilities.

## Features

### 🏠 Homepage Dashboard
- **Global Frameworks**: Standardized frameworks managed across all clients and organizations
- **Local Frameworks**: Client-specific frameworks tailored to individual organizational needs
- **Search & Filter**: Real-time search across framework names, codes, and descriptions
- **Framework Cards**: Rich preview cards showing framework metadata, status, and statistics

### 📊 Framework Detail View
- **Overview Tab**: Basic information, client details, version history, and statistics
- **Structure Tab**: Interactive hierarchical tree view of framework records
- **Metadata Tab**: Additional framework configuration and compliance information
- **Real-time Navigation**: Seamless navigation between frameworks and detail views

### 🌳 Hierarchical Framework Structure
- **Flexible Hierarchy**: Support for unlimited parent-child relationships
- **Root Framework**: Framework serves as the root parent for all records
- **Leaf Node Data Entry**: Data input capability at leaf nodes only
- **Interactive Tree**: Expandable/collapsible tree structure with visual indicators

### 📝 Data Entry & Management
- **Multiple Data Types**: Support for text, number, date, boolean, file, select, and multiselect fields
- **Inline Editing**: Edit data directly within the framework structure
- **Form Validation**: Type-specific input validation and formatting
- **Auto-save**: Automatic saving of data changes with status indicators

### 🔧 CRUD Operations
- **Framework Management**: Create, read, update, and delete frameworks
- **Record Management**: Add, edit, and remove framework records
- **Client Management**: Support for multiple clients and client-specific frameworks
- **Version Control**: Track framework versions and modification history

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives with custom styling
- **Icons**: Lucide React icons
- **State Management**: React hooks for local state management

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. **Clone and install dependencies**:
   ```bash
   cd framework-reporting
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Sample Data

The platform comes with pre-populated sample data including:

- **Global Frameworks**:
  - ESG Reporting Framework (Environmental, Social, Governance)
  - GRI Standards Framework (Global Reporting Initiative)

- **Local Frameworks**:
  - ACME Custom Framework (for Acme Corporation)
  - TechStart Innovation Metrics (for TechStart Inc)

## Architecture

### Data Models

#### Framework
```typescript
interface Framework {
  id: string;
  name: string;
  description: string;
  code: string;
  scope: 'global' | 'local';
  clientId?: string;
  version: string;
  status: 'active' | 'draft' | 'archived';
  records: FrameworkRecord[];
  metadata?: Record<string, any>;
  // ... timestamps and audit fields
}
```

#### Framework Record
```typescript
interface FrameworkRecord {
  id: string;
  name: string;
  description?: string;
  code: string;
  dataType?: DataType;
  parentId?: string;
  children?: FrameworkRecord[];
  value?: any;
  // ... timestamps and metadata
}
```

### Component Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                 # Homepage with framework tabs
│   └── framework/[id]/page.tsx  # Framework detail view
├── components/
│   ├── framework-card.tsx       # Framework preview cards
│   ├── data-entry-form.tsx      # Data entry form for leaf nodes
│   └── ui/                      # Reusable UI components
├── types/
│   └── framework.ts             # TypeScript type definitions
├── data/
│   └── mockData.ts             # Sample data
├── services/
│   └── frameworkService.ts     # API service layer
└── lib/
    └── utils.ts                # Utility functions
```

## Usage Guide

### Creating a New Framework

1. Click the "New Framework" button on the homepage
2. Fill in the framework details (name, description, code, scope)
3. Choose between Global (cross-client) or Local (client-specific)
4. Add initial framework records and define the hierarchy

### Managing Framework Records

1. Navigate to a framework detail view
2. Go to the "Structure" tab to see the hierarchical tree
3. Click the expand/collapse buttons to navigate the structure
4. For leaf nodes (data entry points), click the edit button to enter values

### Data Entry Process

1. Click the edit icon on any leaf node in the framework structure
2. A data entry form will appear with the appropriate input type
3. Enter the required data based on the field's data type
4. Click "Save" to store the value or "Cancel" to discard changes

### Framework Organization

- **Global Frameworks**: Shared across all clients, managed centrally
- **Local Frameworks**: Client-specific, customized for individual needs
- **Status Management**: Draft → Active → Archived lifecycle
- **Version Control**: Track changes and maintain framework history

## Customization

### Adding New Data Types

To add a new data type, update:

1. `src/types/framework.ts` - Add to the `DataType` union
2. `src/components/data-entry-form.tsx` - Add rendering logic
3. Update validation and styling as needed

### Extending Metadata

Framework metadata is flexible and can include:
- Compliance standards
- Review cycles
- Approval workflows
- Custom categorization
- Integration endpoints

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production bundle
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Future Enhancements

- [ ] Real backend API integration
- [ ] User authentication and authorization
- [ ] Advanced search and filtering
- [ ] Data validation rules
- [ ] Export/import functionality
- [ ] Collaboration features
- [ ] Audit trail and versioning
- [ ] Dashboard analytics
- [ ] Mobile responsive design improvements

## Contributing

This platform is designed to be extensible and customizable for various reporting framework needs. The modular architecture allows for easy addition of new features and data types.

## License

This project is created for demonstration purposes and showcases a comprehensive framework reporting platform implementation.
