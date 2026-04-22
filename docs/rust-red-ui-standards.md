# Rust Red UI Standards

## 1. Design Intent
- Theme: Rust Red Industrial Pro
- Goal: Build enterprise-grade admin UI with disciplined geometry, high contrast, and consistent interaction states
- Style traits: industrial, structured, low-noise, high readability

## 2. Core Tokens
### 2.1 Color Tokens
- `rust-red`: `#9a3412`
- `rust-red-deep`: `#7f1d1d`
- `industrial-slate`: `#1e293b`
- Text title: `stone-900`
- Text body: `stone-600`
- Surface bg: `stone-50` / `white`
- Surface border: `stone-300`

### 2.2 Geometry Tokens
- Corner radius: `rounded-sm` or `rounded-md` only
- Border width: 1px default, left accent allowed with `border-l-4 border-l-rust-red`
- Shadows: avoid heavy decorative shadows

### 2.3 Motion Tokens
- Interaction transition: `duration-200`
- State transitions must be quick and deterministic

## 3. Interaction State System
Applies to all interactive components.

### 3.1 Common Rules
- Hover: light Rust Red signal (`rust-red/70` or `rust-red/10` for surface)
- Focus: explicit border to Rust Red and ring (`ring-rust-red/20`)
- Active: deeper Rust Red or stronger contrast state
- Disabled: reduced contrast with readable text

### 3.2 Field Components
For `Input/Search/Select/DatePicker`:
- Unified base/focus styles via `src/components/ui/fieldStyles.ts`
- Search action button forced to Rust Red visual language
- Date picker popup placement unified to `bottomLeft`

## 4. Base UI Components
Location: `src/components/ui`

### 4.1 Foundation
- `AppButton`: semantic tones (`neutral/cancel/confirm/agree/reject/info`)
- `AppCard`: standard panel wrapper with optional left accent
- `AppInput`, `AppSearchInput`: text input and search variants
- `AppSelect`: controlled select wrapper
- `AppDatePicker`: date selector with unified focus and placement
- `AppFormField`: standardized form item wrapper
- `AppTable`: table wrapper with unified hover/selected row behavior
- `AppPagination`: pagination wrapper with Rust Red active/hover states
- `AppToast`: system message facade (`success/error/info/warning`)

### 4.2 Dialog and Feedback
- `AppConfirmDialog`: workflow confirmation modal
- `AppInfoDialog`: enlarged typography and strong readable info block
- `AppResultState`: result wrapper with optional action
- `AppEmptyState`: empty-state wrapper with Rust Red icon

### 4.3 Advanced Composition
- `AppTabs`: Rust Red active tab + duration-200 transitions
- `AppDrawer`: industrial panel shell with stable border/header hierarchy
- `AppMetricCard`: dashboard metric card with top Rust Red line and mono numeric value

## 5. Page-Level Standards
### 5.1 Admin Shell
- Header fixed to top, full width
- Sidebar flush left, background `#1e293b`
- Sidebar menu text: uppercase, larger, bold, with Rust Red selected state
- Header line-height overridden from default Ant header value for custom typography rhythm

### 5.2 Dashboard
- Metric cards with Rust Red top accent
- Status tags use semantic Rust Red/deep variants
- Notes and alerts maintain industrial border and contrast discipline

### 5.3 Advanced Business Demo
- Includes:
  - Batch selection
  - Batch workflow confirmation dialogs
  - Record status switching
  - Process result notification
  - Advanced filter panel
- Purpose: validate reusable components in production-like workflows

## 6. Constraints and Prohibitions
- No bright pink, pure yellow, or high-neon green accents
- No large round corners (`> 6px`)
- No black text on Rust Red backgrounds
- No low-grade decorative gradient effects

## 7. Governance Checklist
Before merging UI changes:
1. Check radius/border constraints (`rounded-sm` / `rounded-md`, `stone-300` border)
2. Check hover/focus/active/disabled state consistency
3. Check Rust Red semantic usage for action vs danger
4. Check typography readability and hierarchy
5. Run build validation (`npm run build`)

## 8. Reference Files
- `tailwind.config.ts`
- `.github/copilot-instructions.md`
- `src/components/ui/index.ts`
- `src/layouts/AdminLayout.tsx`
- `src/pages/DashboardPage.tsx`
- `src/pages/AdvancedDemoPage.tsx`
