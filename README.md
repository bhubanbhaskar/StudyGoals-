# React TypeScript Course Goals App

A modern React application built with TypeScript for managing course goals with advanced component patterns and type safety.

## 📋 Project Description

This is an advanced React component project that demonstrates:
- **React Hooks** with proper TypeScript typing
- **Discriminated Union Types** for type-safe prop validation
- **Component Composition** and reusability
- **Conditional Rendering** based on application state
- **CSS Styling** with scoped component styles
- **Vite** for fast development and optimized builds

The application allows users to:
- Add new course goals
- View all their goals in a list
- Delete goals they no longer need
- Receive helpful hints and warnings based on goal count

## 🎯 Features

- ✅ Add new goals with title and description
- ✅ Display all goals in an organized list
- ✅ Delete individual goals
- ✅ Show hint when no goals exist
- ✅ Show warning when more than 4 goals exist
- ✅ Type-safe InfoBox component with discriminated unions
- ✅ Responsive design
- ✅ Clean and maintainable code structure

## 🏗️ Project Structure

```
src/
├── components/
│   ├── CourseGoal.tsx          # Individual goal component
│   ├── CourseGoalList.tsx      # Goals list container
│   ├── Header.tsx              # App header component
│   ├── InfoBox.tsx             # Hint/Warning display component
│   └── NewGoal.tsx             # Form for adding new goals
├── assets/
│   └── goals.jpg               # Hero image
├── App.tsx                      # Main app component
├── main.tsx                     # React entry point
├── index.css                    # Global styles
└── vite-env.d.ts               # Vite environment types
```

## 🛠️ Tech Stack

- **React** 18.2.0 - UI library
- **TypeScript** 5.0+ - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **CSS3** - Styling with modern features

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0"
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "Advance Component"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📝 Available Scripts

- `npm run dev` - Start the development server with hot reload
- `npm run build` - Build for production (TypeScript + Vite optimization)
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview the production build locally

## 🎨 Key Components

### InfoBox Component
Demonstrates **discriminated union types** for type-safe props:
- `HintBoxProps`: For displaying hints (no severity required)
- `WarningBoxProps`: For warnings (requires severity: 'low' | 'medium' | 'high')

### CourseGoalList Component
Shows conditional rendering based on goals:
- Empty state with hint message
- Warning when goals exceed 4
- List of all goals with delete functionality

### NewGoal Component
Form component for adding new goals with:
- Title and description inputs
- Validation and submission handling
- Type-safe event handling

## 🔒 TypeScript Patterns

This project demonstrates advanced TypeScript patterns:

1. **Discriminated Union Types** - Ensure type safety for component props
2. **Type Narrowing** - Proper handling of conditional logic
3. **React Hooks Typing** - Correct types for useState and callbacks
4. **Generic Types** - Reusable component patterns

## 🎓 Learning Outcomes

By studying this project, you'll learn:
- How to build type-safe React components
- Using discriminated unions for flexible props
- Component composition best practices
- State management with hooks
- Conditional rendering patterns
- TypeScript with React

## 📄 License

This project is part of the Udemy TypeScript course. All rights reserved.

## 👨‍💻 Author

Created as part of Udemy's Advanced React with TypeScript course.

## 🐛 Troubleshooting

### Port already in use
If port 5173 is already in use, Vite will automatically use the next available port.

### TypeScript errors
Ensure you're using TypeScript 5.0+:
```bash
npx tsc --version
```

## 📚 Resources

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Vite Documentation](https://vitejs.dev)

---

**Last Updated:** May 2026
