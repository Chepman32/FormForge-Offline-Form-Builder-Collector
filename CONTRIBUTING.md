# Contributing to FormForge

Thank you for your interest in contributing to FormForge! This document provides guidelines and instructions for contributing.

## Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd FormForge-Offline-Form-Builder-Collector
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd ios && pod install && cd ..
   ```

3. **Run the app**
   ```bash
   npm run ios
   ```

## Code Standards

### TypeScript
- Use TypeScript strict mode
- Provide explicit types for function parameters and return values
- Avoid `any` type unless absolutely necessary
- Use interface for object shapes, type for unions/intersections

### React
- Use functional components with hooks
- Implement proper error boundaries
- Add accessibility props to all interactive elements
- Follow iOS Human Interface Guidelines

### Styling
- Use theme colors and spacing from design system
- Follow 8pt grid system
- Ensure designs work in light and dark mode
- Test with Dynamic Type sizes

### Animations
- Use Reanimated for 60fps animations
- Spring animations for natural feel
- Avoid overanimating - respect user preferences
- Test on actual devices

## File Organization

```
src/
├── components/     # Reusable components
├── screens/        # Screen components
├── navigation/     # Navigation configuration
├── store/          # State management
├── db/             # Database layer
├── theme/          # Design system
├── utils/          # Utility functions
└── types/          # TypeScript types
```

## Naming Conventions

- **Components**: PascalCase (e.g., `FormBuilder.tsx`)
- **Hooks**: camelCase with 'use' prefix (e.g., `useFormData.ts`)
- **Utils**: camelCase (e.g., `validation.ts`)
- **Types**: PascalCase (e.g., `FormTypes.ts`)
- **Constants**: UPPER_SNAKE_CASE

## Git Workflow

1. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make changes**
   - Write clear, focused commits
   - Follow conventional commit format
   - Include tests for new features

3. **Test your changes**
   ```bash
   npm run typecheck
   npm run lint
   npm test
   ```

4. **Submit a pull request**
   - Clear description of changes
   - Link to related issues
   - Include screenshots for UI changes

## Commit Message Format

```
type(scope): subject

body

footer
```

**Types:**
- feat: New feature
- fix: Bug fix
- docs: Documentation
- style: Formatting
- refactor: Code restructuring
- test: Adding tests
- chore: Maintenance

**Example:**
```
feat(forms): add conditional field logic

Implement conditional display of fields based on previous answers.
Includes validation and state management updates.

Closes #123
```

## Pull Request Guidelines

- Keep PRs focused and small
- Update documentation
- Add tests for new features
- Ensure CI passes
- Request review from maintainers

## Testing

### Unit Tests
```bash
npm test
```

### Type Checking
```bash
npm run typecheck
```

### Linting
```bash
npm run lint
```

## Accessibility

All contributions must meet accessibility standards:
- Proper accessibility labels
- VoiceOver support
- Dynamic Type compatibility
- High contrast support
- Minimum touch target size (44pt)

## Performance

Maintain performance standards:
- 60fps animations
- Fast database queries
- Optimized list rendering
- Minimal re-renders

## Documentation

Update documentation for:
- New features
- API changes
- Breaking changes
- Configuration updates

## Code Review

All submissions require review:
- Code quality
- Test coverage
- Documentation
- Performance impact
- Accessibility compliance

## Questions?

Open an issue for:
- Feature requests
- Bug reports
- Questions
- Discussions

Thank you for contributing to FormForge!
