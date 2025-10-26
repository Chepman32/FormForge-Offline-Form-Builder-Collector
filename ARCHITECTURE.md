# FormForge Architecture Documentation

## System Overview

FormForge is a fully offline-first mobile application built with React Native, designed for iOS with a focus on performance, accessibility, and user privacy.

## Core Principles

### 1. Offline-First
- All features work without internet connectivity
- SQLite as single source of truth
- No external API dependencies
- Deterministic behavior regardless of network state

### 2. Privacy-First
- Data never leaves device unless explicitly exported
- No telemetry or analytics
- User has complete control over data
- Encrypted local storage (iOS default)

### 3. Performance-First
- 60fps animations via Reanimated
- Optimized list rendering with FlatList
- Memoized components
- Indexed database queries
- Lazy loading where appropriate

## Technology Stack

### Core Framework
- **React Native 0.75+**: Cross-platform mobile framework
- **TypeScript 5.6+**: Type safety and developer experience
- **New Architecture**: Fabric renderer and TurboModules for better performance

### UI & Animations
- **React Native Reanimated 3**: 60fps animations on UI thread
- **React Native Gesture Handler 2**: Native gesture recognition
- **Shopify React Native Skia**: Custom graphics, particles, signatures
- **React Navigation 6**: Native stack and tab navigation

### Data Layer
- **SQLite**: Embedded relational database
- **Drizzle ORM**: Type-safe database queries
- **MMKV**: Fast key-value storage for preferences
- **RNFS**: File system access for exports and media

### State Management
- **Zustand**: Lightweight state management
- **React Context**: Theme and global providers
- **Shared Values**: Animation state with Reanimated

## Architecture Patterns

### 1. Clean Architecture Layers

```
┌─────────────────────────────────────┐
│         Presentation Layer          │
│  (Screens, Components, Navigation)  │
└─────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────┐
│         Application Layer           │
│      (Stores, Hooks, Utils)         │
└─────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────┐
│          Domain Layer               │
│     (Types, Business Logic)         │
└─────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────┐
│       Infrastructure Layer          │
│    (DB, Storage, File System)       │
└─────────────────────────────────────┘
```

### 2. Component Hierarchy

```
App
 ├─ ErrorBoundary
 ├─ GestureHandlerRootView
 ├─ SafeAreaProvider
 ├─ ThemeProvider
 └─ NavigationContainer
     └─ RootNavigator
         ├─ MainTabNavigator
         │   ├─ LibraryScreen
         │   ├─ TemplatesScreen
         │   ├─ ResponsesScreen
         │   └─ SettingsScreen
         └─ Modal Screens
             ├─ FormBuilderScreen
             ├─ FormFillerScreen
             ├─ CameraScreen
             └─ SignatureCaptureScreen
```

## Data Flow

### Read Flow
```
User Action → Store Action → DB Query → Update Store → Re-render UI
```

### Write Flow
```
User Input → Validation → Store Action → DB Write → Update Store → UI Feedback
```

### Example: Creating a Form
```typescript
1. User taps "Create Form" button
2. Navigation → FormBuilderScreen
3. User enters form data
4. User taps "Save"
5. FormBuilderScreen → formsStore.createForm()
6. formsStore → formQueries.create()
7. formQueries → db.insert(forms)
8. SQLite writes data
9. formQueries returns new form
10. formsStore updates state
11. UI navigates back and refreshes list
```

## Database Design

### Entity Relationships
```
categories 1───┬── forms
               │
forms 1────────┼── form_fields
               │
forms 1────────┼── responses
               │
form_fields ───┼── field_values
               │
responses 1────┴── field_values
```

### Indexing Strategy
```sql
CREATE INDEX idx_forms_category ON forms(category_id);
CREATE INDEX idx_fields_form ON form_fields(form_id);
CREATE INDEX idx_responses_form ON responses(form_id);
CREATE INDEX idx_values_response ON field_values(response_id);
```

## State Management Strategy

### Store Organization
```typescript
// Form State
useFormsStore: {
  forms: Form[]
  currentForm: Form | null
  currentFields: FormField[]
  actions: { loadForms, createForm, updateForm, ... }
}

// Response State
useResponsesStore: {
  responses: Response[]
  currentResponse: ResponseData | null
  actions: { loadResponses, createResponse, ... }
}

// UI State
useUIStore: {
  toasts, modals, selection, filters
  actions: { showToast, openModal, ... }
}
```

### State Update Flow
1. Component dispatches action
2. Store updates state
3. Database persists change
4. React re-renders affected components

## Animation Architecture

### Motion Specifications
- **Duration**: 220-360ms for transitions
- **Spring**: stiffness 180-320, damping 14-22
- **Easing**: Cubic bezier for timing functions
- **FPS Target**: 60fps minimum

### Animation Patterns
```typescript
// Shared value
const scale = useSharedValue(1);

// Gesture handler
const gesture = useAnimatedGestureHandler({
  onStart: () => scale.value = withSpring(0.96),
  onEnd: () => scale.value = withTiming(1),
});

// Animated style
const style = useAnimatedStyle(() => ({
  transform: [{scale: scale.value}]
}));
```

## Navigation Architecture

### Route Structure
```
RootStack (Modal presentations)
 ├─ Main (Tab navigation)
 │   ├─ Library
 │   ├─ Templates
 │   ├─ Responses
 │   └─ Settings
 ├─ FormBuilder (Modal)
 ├─ FormFiller (Push)
 ├─ ResponseDetail (Push)
 ├─ Camera (Full screen modal)
 └─ SignatureCapture (Modal)
```

### Navigation Patterns
- Tab navigation for main sections
- Stack navigation for hierarchical flows
- Modal presentation for create/edit flows
- Full screen modals for immersive experiences

## Security Architecture

### Data Protection
- SQLite encryption at rest (iOS default)
- No network requests
- Secure file storage
- Permission-based media access

### Input Validation
- Client-side validation
- Type checking with TypeScript
- Sanitization before database write
- XSS prevention (no HTML rendering)

## Performance Optimizations

### Rendering
- React.memo for expensive components
- useMemo for expensive calculations
- useCallback for stable function references
- FlatList with optimized props

### Database
- Connection pooling
- Prepared statements
- Batch inserts
- Indexed queries

### Memory
- Image optimization
- Cleanup on unmount
- Garbage collection considerations
- Lazy loading

## Testing Strategy

### Unit Tests
- Utility functions
- Validation logic
- Database queries
- State management

### Integration Tests
- Component interactions
- Navigation flows
- Database operations
- Export functionality

### E2E Tests
- Critical user flows
- Form creation and filling
- Data export
- IAP flows

## Deployment

### iOS Build Process
```bash
1. npm run typecheck
2. npm run lint
3. npm run test
4. cd ios && pod install
5. xcodebuild (via Xcode)
6. Archive for App Store
```

### Version Management
- Semantic versioning (MAJOR.MINOR.PATCH)
- Changelog maintenance
- Migration scripts for database changes

## Monitoring & Debugging

### Development
- React Native Debugger
- Flipper for debugging
- Console logging
- Error boundaries

### Production
- Crash reporting (optional)
- User feedback mechanism
- Error logs (local only)

## Future Considerations

### Scalability
- Support for 1000+ forms
- 10,000+ responses per form
- Large media attachments
- Background processing

### Extensibility
- Plugin system for custom fields
- Template marketplace
- Export format plugins
- Theme customization

## Conclusion

FormForge's architecture prioritizes offline functionality, user privacy, and performance. The modular design allows for future enhancements while maintaining stability and user trust.
