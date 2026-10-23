# Notes Plus — Neubrutalism & Cartoon Design System (DESIGN.md)

This document establishes the official visual identity, component tokens, rules, and UI patterns for **Notes Plus (Cartoon Edition)**.

---

## 1. Visual Identity & Neubrutalism Philosophy

Notes Plus combines 90s cartoon aesthetics with high-contrast Neubrutalism:
- **Bold 3px–4px Black Borders:** Every card, button, modal, badge, and input uses solid `#000000` borders (`border-3` or `border-4 border-black`).
- **Hard-Edged Black Shadows:** No blurry diffusion. We use flat isometric offset box shadows (`shadow-[4px_4px_0px_0px_#000]`, `shadow-[3px_3px_0px_0px_#000]`, `shadow-[6px_6px_0px_0px_#000]`).
- **Tactile Click Responses:** Buttons and clickable cards physically displace on press using `active:translate-x-1 active:translate-y-1 active:shadow-none` or hover lift `-translate-y-0.5`.
- **Cartoon Color Palette:** Saturated yet friendly pastels with 100% black text and contrasting accents.
- **Zero Native Components Rule:** No native `<select>`, `alert()`, `confirm()`, or standard unstyled inputs. Every interactive widget is a custom Neubrutalist component with matching borders, shadows, and focus rings.

---

## 2. Color Palette & Semantic Tokens

| Color Name | Hex Code | Tailwind Class | Semantic Usage |
| :--- | :--- | :--- | :--- |
| **Canary Yellow** | `#FFDE59` | `bg-[#FFDE59]` | Primary CTA, sticky notes, pinned badges |
| **Bubblegum Pink** | `#FF91A4` | `bg-[#FF91A4]` | Brand logo, highlights, trash section, alerts |
| **Sky Cyan** | `#70D6FF` | `bg-[#70D6FF]` | Active navigation, folders, informational tags |
| **Lime Green** | `#8AC926` | `bg-[#8AC926]` | Success states, archive section, confirm buttons |
| **Pastel Purple** | `#C77DFF` | `bg-[#C77DFF]` | Calendar view, creative tags, study notes |
| **Mango Orange** | `#FF9F1C` | `bg-[#FF9F1C]` | Pro upgrade banner, urgent tasks, highlights |
| **Paper Canvas** | `#F4F0EA` | `bg-[#F4F0EA]` | App background canvas (warm parchment tone) |
| **Pure White** | `#FFFFFF` | `bg-white` | Card backgrounds, modal bodies, input backgrounds |
| **Solid Ink Black** | `#000000` | `bg-black`, `text-black` | Borders, shadows, headings, high-contrast badges |

---

## 3. Component Architecture & Custom Standards

### A. Custom Buttons (`CustomButton.tsx`)
- Heavy black border (`border-3` or `border-4 border-black`)
- Solid color background from palette
- Hard drop shadow `shadow-[4px_4px_0px_0px_#000]`
- Micro-interaction: `hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none`
- Variants: `primary`, `secondary`, `danger`, `ghost`, `outline`

### B. Custom Select Dropdown (`CustomSelect.tsx`)
- Replaces native browser `<select>`
- Features custom Neubrutalist popover menu with keyboard navigation
- Displays color dot swatches, folder icons, and note counts
- Click-outside dismissible and fully styled

### C. Custom Confirmation Dialog (`ConfirmDialog.tsx`)
- Replaces native browser `confirm()` and `alert()`
- Pop-in cartoon animation with backdrop blur
- Warning cartoon icon badge (`rotate-[-3deg]`)
- Distinct Cancel and Confirm actions with matching shadows

### D. Custom Inputs & Textarea (`CustomInput.tsx`, `CustomTextarea.tsx`)
- High-contrast 3px-4px black border
- Focused state: `focus:outline-none focus:ring-2 focus:ring-black`
- Integrated icons, clear button, and character/word counter

### E. Note Cards (`NoteCard.tsx`)
- Stamped date pill (`bg-black text-white px-2 py-0.5 rounded-md text-[10px] font-black`)
- Stamped folder badge
- Pin rotation effect (`rotate-[-12deg]` with yellow background)
- Hover action buttons (Pin, Archive, Trash/Restore, Permanent Delete, Quick Edit)
- Clock timestamp footer with edit indicator

### F. Calendar View (`CalendarView.tsx`)
- Full interactive cartoon monthly calendar
- Dates with notes display miniature colored dots and count badges
- Clicking a day filters notes specifically for that day or opens note creation

---

## 4. Typography Rules

- **Display & Headings:** `font-black`, `uppercase`, `tracking-tight` (e.g. `MY NOTES`, `RECENT FOLDERS`, `ADD NEW`).
- **Body & Content:** `font-bold` for crisp cartoon readability, `text-black` or `text-black/80`.
- **Badges & Labels:** `font-black uppercase tracking-wider text-[10px]` or `text-xs`.
- **Font Stack:** Plus Jakarta Sans & Space Grotesk.

---

## 5. Storage & State Management

- **Local Storage Keys:**
  - `notes_plus_notes`: Array of note objects (`id`, `title`, `content`, `folderId`, `color`, `isPinned`, `isArchived`, `isTrashed`, `tags`, `date`, `time`, `createdAt`).
  - `notes_plus_folders`: Array of folder objects (`id`, `name`, `color`, `createdAt`).
  - `notes_plus_pro_active`: Boolean flag indicating unlocked Pro features.
- All state updates automatically serialize with error handling.
- Export and Import tools allow exporting as JSON or Markdown for backups.
