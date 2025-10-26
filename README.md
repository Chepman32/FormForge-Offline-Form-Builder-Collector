# FormForge - Offline Form Builder & Collector

> Production-ready iOS-first mobile application built with React Native for creating custom forms, validating entries, capturing photos/signatures, and exporting responses—completely offline.

## Overview

FormForge is a fully offline, privacy-first form builder and data collection app designed for iOS with React Native. Create custom forms, validate user inputs, capture multimedia data, and export responses without ever needing an internet connection.

## Key Features

### Core Functionality
- **Offline-First Architecture**: All data stored locally with SQLite
- **Form Builder**: Drag-and-drop form creation with multiple field types
- **Data Collection**: Fill forms with validation and real-time feedback
- **Rich Media**: Photo capture and signature collection
- **Export Options**: CSV, JSON, and PDF export capabilities
- **Template Library**: Pre-built form templates for quick starts

### Field Types
- Text, Number, Email, Phone
- Date, Time, DateTime
- Photo, Signature
- Checkbox, Radio, Select/Dropdown
- Rating, Slider, Switch

### Technical Highlights
- **React Native 0.75+** with New Architecture (Fabric/TurboModules)
- **TypeScript** for type safety
- **React Native Reanimated 3** for 60fps animations
- **Shopify React Native Skia** for custom graphics and particles
- **SQLite with Drizzle ORM** for local database
- **Zustand** for state management
- **React Navigation 6** for navigation

## Architecture

### Project Structure
```
FormForge/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── animated/       # 70+ animated components library
│   │   ├── ErrorBoundary.tsx
│   │   └── TabBarIcon.tsx
│   ├── screens/            # App screens
│   │   ├── LibraryScreen.tsx
│   │   ├── FormBuilderScreen.tsx
│   │   ├── FormFillerScreen.tsx
│   │   ├── ResponsesScreen.tsx
│   │   └── ...
│   ├── navigation/         # Navigation configuration
│   ├── store/              # Zustand state stores
│   ├── db/                 # Database schema and queries
│   │   ├── schema.ts
│   │   ├── connection.ts
│   │   ├── init.ts
│   │   └── queries.ts
│   ├── theme/              # Design system
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   └── spacing.ts
│   ├── utils/              # Utility functions
│   │   ├── export.ts
│   │   ├── validation.ts
│   │   ├── notifications.ts
│   │   └── iap.ts
│   └── types/              # TypeScript types
├── ios/                    # iOS native code
├── android/                # Android native code (future)
└── App.tsx                 # Root component
```

### Database Schema

#### Tables
- **forms**: Form definitions
- **form_fields**: Field configurations
- **responses**: Form submissions
- **field_values**: Response data
- **categories**: Form categories
- **preferences**: User settings
- **exports**: Export history
- **purchases**: IAP transactions

### State Management

**Zustand Stores:**
- `formsStore`: Form and field management
- `responsesStore`: Response and value management
- `uiStore`: UI state, modals, toasts, selections

### Design System

**Color Tokens**: Accessible palette with light/dark variants following iOS HIG
**Typography**: SF Pro Text/Display with dynamic type scaling
**Spacing**: 8pt grid system for consistent layouts
**Animations**: Physics-based spring animations (stiffness 180-320, damping 14-22)

## Installation & Setup

### Prerequisites
- Node.js 18+
- Xcode 15+ (for iOS)
- CocoaPods
- React Native CLI

### Install Dependencies
```bash
npm install
# or
yarn install

# Install iOS dependencies
cd ios && pod install && cd ..
```

### Run the App
```bash
# iOS
npm run ios
# or
yarn ios

# Android (future)
npm run android
```

## Development

### Key Commands
```bash
npm start          # Start Metro bundler
npm run ios        # Run on iOS simulator
npm run lint       # Lint code
npm run typecheck  # Type checking
npm test           # Run tests
```

### Database Migrations
The database is automatically initialized on first app launch. Schema is defined in `src/db/schema.ts`.

### Adding New Components
1. Create component in `src/components/`
2. Add animations using Reanimated
3. Implement gestures with Gesture Handler
4. Add accessibility labels
5. Export from `index.ts`

### Adding New Screens
1. Create screen in `src/screens/`
2. Add navigation types to `src/types/navigation.ts`
3. Register in `RootNavigator.tsx` or `MainTabNavigator.tsx`

## Features in Detail

### Form Builder
- Drag-and-drop field management
- Field type selection
- Validation rules configuration
- Conditional logic
- Field ordering and organization

### Form Filling
- Real-time validation
- Auto-save drafts
- Photo capture integration
- Signature capture with Skia
- Offline data persistence

### Export System
- **CSV**: Spreadsheet-compatible exports
- **JSON**: Machine-readable format
- **PDF**: Formatted documents (requires setup)

### In-App Purchases
- Pro unlock for unlimited forms
- Advanced field type packs
- Premium templates
- Export format upgrades

## Performance

### Budgets
- App launch: < 2s
- Screen transitions: < 300ms
- List scrolling: 60fps minimum
- Database queries: < 100ms

### Optimizations
- React.memo for expensive renders
- FlatList with getItemLayout
- Image optimization and caching
- SQLite indexing for queries

## Accessibility

- Full VoiceOver support
- Dynamic Type scaling
- High contrast colors
- Large hit targets (44pt minimum)
- Semantic labels and roles

## Privacy & Security

- **100% Offline**: No data leaves device unless exported
- **Local Storage**: SQLite encrypted at rest (iOS)
- **No Analytics**: No tracking or telemetry
- **User Control**: Complete data ownership

## Offline Guarantees

- All features work without internet
- No cloud dependencies
- Deterministic behavior
- Local-only data storage
- RNFS for file system access

## Roadmap

### Phase 1 (Current)
- ✅ Core form builder
- ✅ Basic field types
- ✅ SQLite database
- ✅ Export to CSV/JSON
- ✅ Splash screen with animations

### Phase 2 (Next)
- Advanced field types (location, barcode)
- Conditional logic
- Form templates marketplace
- PDF export with formatting
- Data visualization

### Phase 3 (Future)
- Optional cloud sync
- Team collaboration
- Advanced analytics
- Multi-language support
- Android optimization

## Contributing

This is a production app. Contributions welcome via pull requests.

### Guidelines
- Follow TypeScript strict mode
- Add tests for new features
- Update documentation
- Follow iOS HIG for design
- Ensure offline functionality

## License

[Your License Here]

## Support

For issues, questions, or feature requests, please open an issue on GitHub.

## Technical Stack Summary

| Category | Technology |
|----------|------------|
| Framework | React Native 0.75+ |
| Language | TypeScript |
| Database | SQLite with Drizzle ORM |
| State | Zustand |
| Navigation | React Navigation 6 |
| Animations | Reanimated 3 |
| Gestures | Gesture Handler 2 |
| Graphics | Shopify Skia |
| Storage | MMKV, RNFS |
| IAP | react-native-iap |

## Acknowledgments

Built following iOS Human Interface Guidelines and React Native best practices. Designed for production use with enterprise-grade offline capabilities.

---

**FormForge** - Create, Collect, Conquer. Offline.
