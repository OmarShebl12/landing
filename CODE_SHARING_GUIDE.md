# 🔗 Code Sharing Guide for KingTut Monorepo

## Quick Examples of What to Share vs. Keep Separate

---

## ✅ What to Share (Put in Packages)

### 1. UI Components (`packages/ui`)

```typescript
// packages/ui/src/components/input.tsx
export const Input = ({ label, error, ...props }) => {
  return (
    <div>
      {label && <label>{label}</label>}
      <input {...props} />
      {error && <span className="text-red-500">{error}</span>}
    </div>
  );
};

// Use in any app:
import { Input } from '@kingtut/ui';
```

### 2. API Integration (`packages/api-client`)

```typescript
// packages/api-client/src/endpoints/courses.ts
export const coursesApi = {
  getAll: () => apiClient.get('/courses'),
  getById: (id: string) => apiClient.get(`/courses/${id}`),
  create: (data: Course) => apiClient.post('/courses', data),
  update: (id: string, data: Course) => apiClient.put(`/courses/${id}`, data),
};

// Use in student app:
import { coursesApi } from '@kingtut/api-client';
const courses = await coursesApi.getAll();

// Use in tutor app:
import { coursesApi } from '@kingtut/api-client';
const myCourses = await coursesApi.getAll({ tutorId: user.id });
```

### 3. Utility Functions (`packages/utils`)

```typescript
// packages/utils/src/format.ts
export const formatPrice = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount / 100);
};

export const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
};
```

### 4. Type Definitions

```typescript
// packages/api-client/src/types/index.ts
export interface Course {
  id: string;
  title: string;
  description: string;
  price: number;
  tutorId: string;
  duration: number;
}

export interface Session {
  id: string;
  courseId: string;
  studentId: string;
  tutorId: string;
  scheduledAt: Date;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}
```

### 5. Custom Hooks

```typescript
// packages/ui/src/hooks/useDebounce.ts
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}
```

---

## ❌ What NOT to Share (Keep in Apps)

### 1. Page Components

```typescript
// ❌ DON'T put in packages
// apps/student/src/pages/dashboard.tsx
export function StudentDashboard() {
  // Page-specific logic
}

// apps/tutor/src/pages/dashboard.tsx
export function TutorDashboard() {
  // Different logic for tutors
}
```

### 2. App-Specific Business Logic

```typescript
// ❌ DON'T share
// apps/student/src/lib/grade-calculator.ts
export function calculateStudentGrade() {
  /* student-specific */
}

// apps/tutor/src/lib/earnings-calculator.ts
export function calculateTutorEarnings() {
  /* tutor-specific */
}
```

### 3. App-Specific Configurations

```typescript
// Keep separate
// apps/landing/src/config/features.ts
export const landingFeatures = ['seo', 'analytics'];

// apps/student/src/config/features.ts
export const studentFeatures = ['chat', 'video', 'assignments'];
```

---

## 🎯 Real-World Sharing Examples

### Example 1: Shared Authentication

```typescript
// packages/api-client/src/hooks/useAuth.ts
export function useAuth() {
  const { data: user, isLoading } = useQuery({
    queryKey: ['user'],
    queryFn: authApi.getCurrentUser,
  });

  return {
    user,
    isLoading,
    isStudent: user?.role === 'STUDENT',
    isTutor: user?.role === 'TUTOR',
    isAuthenticated: !!user,
  };
}

// Use in Student App
// apps/student/src/components/Layout.tsx
import { useAuth } from '@kingtut/api-client';

export function StudentLayout({ children }) {
  const { user, isStudent, isAuthenticated } = useAuth();

  if (!isAuthenticated || !isStudent) {
    return <Navigate to="/login" />;
  }

  return <div>{children}</div>;
}

// Use in Tutor App
// apps/tutor/src/components/Layout.tsx
import { useAuth } from '@kingtut/api-client';

export function TutorLayout({ children }) {
  const { user, isTutor, isAuthenticated } = useAuth();

  if (!isAuthenticated || !isTutor) {
    return <Navigate to="/login" />;
  }

  return <div>{children}</div>;
}
```

### Example 2: Shared Form with Different Behaviors

```typescript
// packages/ui/src/components/course-form.tsx
interface CourseFormProps {
  onSubmit: (data: CourseData) => void;
  initialData?: CourseData;
  mode: 'create' | 'edit';
  role: 'student' | 'tutor';
}

export function CourseForm({ onSubmit, initialData, mode, role }: CourseFormProps) {
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input name="title" label="Course Title" />
      <Textarea name="description" label="Description" />

      {/* Conditional fields based on role */}
      {role === 'tutor' && (
        <>
          <Input name="price" type="number" label="Price" />
          <Input name="duration" type="number" label="Duration (minutes)" />
        </>
      )}

      {role === 'student' && mode === 'edit' && (
        <Input name="notes" label="Personal Notes" />
      )}

      <Button type="submit">
        {mode === 'create' ? 'Create Course' : 'Update Course'}
      </Button>
    </form>
  );
}

// Use in Tutor App
import { CourseForm } from '@kingtut/ui';
<CourseForm role="tutor" mode="create" onSubmit={createCourse} />

// Use in Student App
import { CourseForm } from '@kingtut/ui';
<CourseForm role="student" mode="edit" onSubmit={updateNotes} />
```

### Example 3: Shared Data Fetching with Different Filters

```typescript
// packages/api-client/src/hooks/useCourses.ts
interface UseCoursesOptions {
  tutorId?: string;
  studentId?: string;
  status?: string;
  category?: string;
}

export function useCourses(options: UseCoursesOptions = {}) {
  return useQuery({
    queryKey: ['courses', options],
    queryFn: () => coursesApi.getAll(options),
  });
}

// Student App - Show available courses
const { data: availableCourses } = useCourses({
  status: 'active',
});

// Tutor App - Show my courses
const { data: myCourses } = useCourses({
  tutorId: user.id,
});

// Landing Page - Show featured courses
const { data: featuredCourses } = useCourses({
  category: 'featured',
});
```

---

## 📦 Step-by-Step: Adding a New Shared Component

### 1. Create the Component

```typescript
// packages/ui/src/components/avatar.tsx
import { cn } from '../lib/utils';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg';
  fallback?: string;
}

export function Avatar({ src, alt, size = 'md', fallback }: AvatarProps) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  };

  return (
    <div className={cn('rounded-full overflow-hidden', sizeClasses[size])}>
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <div className="h-full w-full bg-gray-300 flex items-center justify-center">
          {fallback}
        </div>
      )}
    </div>
  );
}
```

### 2. Export It

```typescript
// packages/ui/src/index.ts
export * from './components/button';
export * from './components/avatar'; // Add this line
```

### 3. Use in Apps

```typescript
// apps/student/src/components/Header.tsx
import { Avatar } from '@kingtut/ui';

export function Header({ user }) {
  return (
    <header>
      <Avatar
        src={user.profileImage}
        alt={user.name}
        fallback={user.name[0]}
        size="md"
      />
    </header>
  );
}
```

---

## 🔄 Updating Shared Code

### When You Update a Shared Package:

```bash
# 1. Make your changes in packages/ui
# 2. Rebuild the package
pnpm build --filter=@kingtut/ui

# 3. The changes are immediately available in all apps
# 4. If types changed, you might need to restart dev server
pnpm dev
```

### Best Practices for Updates:

1. **Always test in all consuming apps**

```bash
pnpm test --filter="./apps/*"
```

2. **Use TypeScript for safety**

```typescript
// Breaking change will cause compile errors in apps
export interface ButtonProps {
  // Adding required prop will break existing usage
  variant: 'primary' | 'secondary'; // Required!
}
```

3. **Version your breaking changes**

```json
// packages/ui/package.json
{
  "version": "2.0.0" // Major version for breaking changes
}
```

---

## 🎨 Sharing Styles

### Option 1: Shared Tailwind Config

```typescript
// packages/config/tailwind/colors.ts
export const colors = {
  primary: {
    50: '#eff6ff',
    500: '#3b82f6',
    900: '#1e3a8a',
  },
  success: {
    500: '#10b981',
  },
};

// apps/landing/tailwind.config.ts
import { colors } from '@kingtut/config/tailwind/colors';

export default {
  theme: {
    extend: { colors },
  },
};
```

### Option 2: CSS Variables

```css
/* packages/ui/src/styles/globals.css */
:root {
  --color-primary: #3b82f6;
  --color-secondary: #8b5cf6;
  --spacing-unit: 0.25rem;
}

/* Import in all apps */
@import '@kingtut/ui/styles/globals.css';
```

---

## 📊 Sharing State Management

### Zustand Store Example

```typescript
// packages/ui/src/stores/notification.ts
import { create } from 'zustand';

interface NotificationStore {
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  removeNotification: (id: string) => void;
}

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: [],
  addNotification: (notification) =>
    set((state) => ({
      notifications: [...state.notifications, notification],
    })),
  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
}));

// Use in any app
import { useNotificationStore } from '@kingtut/ui/stores';
```

---

## ✅ Checklist: Should This Be Shared?

Ask yourself:

- [ ] Is it used in 2+ apps?
- [ ] Is it UI/UX related?
- [ ] Is it a utility function?
- [ ] Is it a type definition?
- [ ] Is it API integration logic?
- [ ] Is it configuration that should be consistent?

If YES to any → Put in packages!
If NO to all → Keep in the specific app!

---

## 🚀 Quick Commands

```bash
# Create new shared component
cd packages/ui
touch src/components/new-component.tsx

# Test changes across all apps
pnpm dev

# Build specific package
pnpm build --filter=@kingtut/ui

# See what apps use a package
pnpm why @kingtut/ui
```

This guide should help you make the most of code sharing in your monorepo!
