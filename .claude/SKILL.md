# UI Component Design System

This document describes the component design system for this project. All components use design tokens from `src/styles/variables.css` and follow consistent patterns.

## Global Rules

### Design Tokens
- All colors MUST use CSS variables from `src/styles/variables.css`
- Do NOT hardcode hex colors in component code

### Typography
- Font: Sarabun only (`--font-family-base`)
- Line-height: 1.45 only (`--line-height-default`)
- Use appropriate font weights:
  - Regular (400): Body text
  - Bold (700): Emphasized text
  - ExtraBold (800): Headings

### Icons
- Icons are currently placeholders and will be updated later
- Use icon components consistently across the design system

---

## Components

## Typography

### Purpose
Text component for displaying text with different styles and semantic variants.

### Props
- `variant?: "H1" | "H2" | "H3" | "Body" | "BodyStrike" | "BodyLink" | "BodyBold" | "BodySmall" | "BodySmallBold"` (default: "Body")
- `className?: string` - Additional CSS classes
- `children: React.ReactNode` - Text content to display
- `color?: string` - Text color (default uses `--color-text-primary`)
- `href?: string` - For BodyLink variant - link URL

### Variants
- `H1`: 42px, ExtraBold, for main headings
- `H2`: 28px, ExtraBold, for subheadings
- `H3`: 21px, ExtraBold, for section headings
- `Body`: 14px, Regular, standard body text
- `BodyStrike`: 14px, Regular, with line-through decoration
- `BodyLink`: 14px, Regular, with underline decoration
- `BodyBold`: 14px, Bold, for emphasized text
- `BodySmall`: 10px, Regular, small auxiliary text
- `BodySmallBold`: 10px, ExtraBold, for emphasized small text

### Usage Examples

```tsx
// Heading levels
<Typography variant="H1">Main Heading</Typography>
<Typography variant="H2">Sub Heading</Typography>
<Typography variant="H3">Section Heading</Typography>

// Body text
<Typography variant="Body">Regular body text</Typography>
<Typography variant="BodyBold">Bold text</Typography>
<Typography variant="BodyStrike">Strikethrough text</Typography>

// Link
<Typography variant="BodyLink" href="/page">Navigation link</Typography>

// Small text
<Typography variant="BodySmall">Auxiliary text</Typography>
<Typography variant="BodySmallBold">Emphasized small text</Typography>

// Custom color
<Typography color="var(--color-link)">Custom color text</Typography>
```

### States
- **Normal**: สีข้อความตาม color prop หรือ default (--color-text-primary)
- **Link** (BodyLink variant): สี link (--color-link) พร้อม underline decoration, clickable
- **Hover** (BodyLink variant): สี link hover (--color-link-hover) เมื่อเอาเมาส์ไปชี้
- **Strike** (BodyStrike variant): มีเส้นทับข้อความ (line-through decoration)

### DO and DON'T
- **DO**: Use appropriate variant for semantic meaning
- **DO**: Use H1/H2/H3 for headings only
- **DO**: Use BodyLink for navigation, not links within paragraphs
- **DON'T**: Use H1/H2/H3 variants for body text - use Body variant instead
- **DON'T**: Hardcode font sizes, use variants instead

---

## Button

### Purpose
Interactive button component for primary and secondary actions.

### Props
- `className?: string` - Additional CSS classes
- `color?: "Link" | "Primary" | "Secondary" | "Black" | "Red" | "Green" | "Yellow" | "Blue" | "Purple"` (default: "Primary")
- `iconLeft1?: boolean` (default: true)
- `iconRight1?: boolean` (default: true)
- `status?: "Normal" | "Hover" | "Press" | "Disable"` (default: "Normal")
- `text?: string` (default: "{Submit}")

### Variants
- `color="Primary"`: Orange gradient (--color-gradient-primary-start to --color-gradient-primary-end), black text
- `color="Secondary"`: White to gray gradient (--color-gradient-secondary-start to --color-gradient-secondary-end), black text, border (--color-border-secondary)
- `color="Black"`: Gray gradient (--color-gradient-black-start to --color-gradient-black-end), white text
- `color="Red"`: Red gradient (--color-gradient-red-start to --color-gradient-red-end), white text
- `color="Blue"`: Blue gradient (--color-gradient-blue-start to --color-gradient-blue-end), white text
- `color="Purple"`: Purple gradient (--color-gradient-purple-start to --color-gradient-purple-end), white text
- `color="Green"`: Green gradient (--color-gradient-green-start to --color-gradient-green-end), black text
- `color="Yellow"`: Yellow gradient (--color-gradient-yellow-start to --color-gradient-yellow-end), black text
- `color="Link"`: No background, link color (--color-link), no border

### States

#### Primary Button States
- **Normal**: Gradient (--color-gradient-primary-start to --color-gradient-primary-end), no border, black text
- **Hover**: Solid background --color-primary-dark, no border, black text
- **Press**: Solid background --color-primary-hover, no border, black text, scale(0.98)
- **Focus**: แสดง focus ring หรือ outline เมื่อได้รับ focus จาก keyboard
- **Disable**: --color-bg-disabled, --color-text-disabled, no border, not clickable

#### Secondary Button States
- **Normal**: Gradient (--color-gradient-secondary-start to --color-gradient-secondary-end),
              border: --color-border-secondary, black text
- **Hover**: Gradient (--color-bg-gray-light to --color-bg-gray),
              border: --color-border-secondary, black text
- **Press**: Gradient (--color-bg-white to --color-bg-gray-dark),
              border: --color-border-secondary, black text, scale(0.98)
- **Focus**: แสดง focus ring หรือ outline เมื่อได้รับ focus จาก keyboard
- **Disable**: --color-bg-disabled, --color-text-disabled, border: --color-border-secondary, not clickable

**Note**: Border color --color-border-secondary is transparent black 10%, equivalent to `--set-transparent-black-10` concept in variables.css (TRANSPARENT COLOR section).

### Color Mapping (Background Colors & Borders)

| Color | Normal | Hover | Press | Disable |
|-------|--------|-------|-------|---------|
| Primary | Gradient (--color-gradient-primary-*)<br>No border | --color-primary-dark<br>No border | --color-primary-hover<br>No border | --color-bg-disabled<br>No border |
| Secondary | Gradient (--color-gradient-secondary-*)<br>border: --color-border-secondary | Gradient: --color-bg-gray-light<br>to --color-bg-gray<br>border: --color-border-secondary | Gradient: --color-bg-white<br>to --color-bg-gray-dark<br>border: --color-border-secondary | --color-bg-disabled<br>border: --color-border-secondary |
| Black | Gradient (--color-gradient-black-*)<br>No border | --set-tretiary-gray-60<br>No border | --set-tretiary-gray-60<br>No border | --color-bg-disabled<br>No border |
| Red | Gradient (--color-gradient-red-*)<br>No border | --color-error<br>No border | --set-tretiary-purplish-red-60<br>No border | --color-bg-disabled<br>No border |
| Blue | Gradient (--color-gradient-blue-*)<br>No border | --color-link<br>No border | --color-link-hover<br>No border | --color-bg-disabled<br>No border |
| Purple | Gradient (--color-gradient-purple-*)<br>No border | --set-tretiary-purplish-blue-100<br>No border | --set-tretiary-purplish-blue-60<br>No border | --color-bg-disabled<br>No border |
| Green | Gradient (--color-gradient-green-*)<br>No border | --color-success-dark<br>No border | --color-success-light<br>No border | --color-bg-disabled<br>No border |
| Yellow | Gradient (--color-gradient-yellow-*)<br>No border | --color-primary-hover<br>No border | --color-primary-lightest<br>No border | --color-bg-disabled<br>No border |
| Link | Transparent<br>No border | Transparent<br>No border | Transparent<br>No border | Transparent<br>No border |

### Text Colors
- Primary/Secondary/Black/Link: --color-text-primary
- Red/Blue/Purple: White
- Green/Yellow: --color-text-primary
- All Disable: --color-text-disabled

### Usage Examples

```tsx
// Basic button (default)
<Button text="Submit" />

// Different colors
<Button text="Cancel" color="Secondary" />
<Button text="Delete" color="Black" />
<Button text="Reject" color="Red" />
<Button text="Approve" color="Green" />
<Button text="Save" color="Yellow" />
<Button text="Download" color="Blue" />
<Button text="Settings" color="Purple" />
<Button text="Learn More" color="Link" />

// Different states
<Button text="Submit" status="Normal" />
<Button text="Submit" status="Hover" />
<Button text="Submit" status="Press" />
<Button text="Submit" status="Disable" />

// Disable state with different colors
<Button text="Save" color="Yellow" status="Disable" />
<Button text="Approve" color="Green" status="Disable" />

// Icon variations
<Button text="Submit" iconLeft1={true} iconRight1={false} />
<Button text="Submit" iconLeft1={false} iconRight1={true} />
<Button text="Submit" iconLeft1={true} iconRight1={true} />
<Button text="Submit" iconLeft1={false} iconRight1={false} />
```

### DO and DON'T
- **DO**: Use CSS variables for all colors
- **DO**: Use appropriate color for action (Primary = main action, Red = destructive)
- **DO**: Set status="Disable" for disabled buttons
- **DON'T**: Hardcode hex colors
- **DON'T**: Use Link button for primary actions
- **DON'T**: Mix iconLeft1 and iconRight1 incorrectly

---

## Checkbox

### Purpose
Checkbox component for multi-selection options.

### Props (Checkbox Element)
- `className?: string`
- `status?: "Enable" | "Disable" | "Error"` (default: "Enable")
- `value?: "Checked" | "Undesired" | "Unchecked"` (default: "Checked")

### Props (Checkbox + Text)
- `className?: string`
- `status?: "Disable" | "Enable" | "Error"` (default: "Enable")
- `text?: string` (default: "{ส่ง approve}")

### Icons
| State | SVG File | Description |
|-------|-----------|-------------|
| Checked | `Approve.svg` | Checkmark icon (from `/assets/icon-set/Approve.svg`) |
| Undesired | `Dash.svg` | Minus/dash icon (from `/assets/icon-set/Dash.svg`) |
| Unchecked | None | Empty box, no icon |

### Variants
- **Checked**: Shows checkmark icon (`Approve.svg`)
- **Undesired**: Shows minus/dash icon (`Dash.svg`)
- **Unchecked**: Empty box

### States
- **Enable**: Orange border (--color-primary-dark) when unchecked, filled when checked
- **Disable**: Gray background (--color-bg-gray-dark), gray border
- **Error**: Red border (--color-error), pink background (--color-error) when checked

### Usage Examples

```tsx
// Checkbox element only
<CheckboxElement status="Enable" value="Checked" />
<CheckboxElement status="Enable" value="Unchecked" />
<CheckboxElement status="Enable" value="Undesired" />
<CheckboxElement status="Disable" value="Checked" />
<CheckboxElement status="Error" value="Checked" />

// Checkbox with text
<Checkbox status="Enable" text="ส่ง approve" />
<Checkbox status="Disable" text="Disabled option" />
<Checkbox status="Error" text="Error state" />
```

### DO and DON'T
- **DO**: Use Error status for validation errors
- **DO**: Use Disable status for non-interactive checkboxes
- **DO**: Group related checkboxes together
- **DON'T**: Use checkbox for single selection (use Radio instead)

---

## Radio Button

### Purpose
Radio button component for single-selection options.

### Props (Radio Element)
- `className?: string`
- `checked?: boolean` (default: true)
- `status?: "Error" | "Enable" | "Disable"` (default: "Enable")

### Props (Radio + Text)
- `className?: string`
- `status?: "Disable" | "Enable" | "Error"` (default: "Enable")
- `text?: string` (default: "{ส่ง approve}")

### Variants
- **Checked**: Shows internal circle
- **Unchecked**: Empty circle

### States
- **Enable**:
  - Checked: Orange border (--color-primary-dark), internal circle filled with orange
  - Unchecked: Orange border (--color-primary-dark), no internal circle
- **Disable**:
  - Checked: Gray border (--color-bg-gray-dark), internal circle filled with disabled gray (--color-text-disabled)
  - Unchecked: Gray border (--color-bg-gray-dark), no internal circle, cursor not-allowed
- **Error**:
  - Checked: Red border (--color-error), internal circle filled with orange
  - Unchecked: Red border (--color-error), no internal circle

### Usage Examples

```tsx
// Radio element only - all 6 states
<RadiobuttonElement checked={true} status="Enable" />  // Enable - Checked
<RadiobuttonElement checked={false} status="Enable" /> // Enable - Unchecked
<RadiobuttonElement checked={true} status="Disable" />  // Disable - Checked
<RadiobuttonElement checked={false} status="Disable" /> // Disable - Unchecked
<RadiobuttonElement checked={true} status="Error" />   // Error - Checked
<RadiobuttonElement checked={false} status="Error" />  // Error - Unchecked

// Radio with text
<RadioButton status="Enable" text="Option A" />
<RadioButton status="Enable" text="Option B" />
<RadioButton status="Disable" text="Disabled option" />
<RadioButton status="Error" text="Error state" />
```

### DO and DON'T
- **DO**: Use for single selection from a group of options
- **DO**: Use same `name` attribute on all radio buttons in a group
- **DON'T**: Use for multiple selection (use Checkbox instead)

---

## Textfield

### Purpose
Single-line text input component with support for labels, descriptions, and icons.

### Props (Label)
- `className?: string`
- `icon?: boolean` (default: true)
- `icon1?: React.ReactNode | null` - Custom icon
- `primary?: boolean` (default: true) - Shows red asterisk if true
- `text?: string` (default: "{ชื่อบริษัท}")

### States
- **primary=true**: แสดงเครื่องหมาย * สีแดง (required field indicator)
- **primary=false**: ไม่มีเครื่องหมาย * ด้านหน้าข้อความ
- **icon=true**: แสดง icon ทางซ้ายของข้อความ
- **icon=false**: ไม่แสดง icon แสดงเฉพาะข้อความ

### Props (Textfield)
- `className?: string`
- `description?: string` (default: "{คำขยาย หรือ Error}")
- `description1?: boolean` (default: true)
- `download?: boolean` (default: true)
- `iconRight3?: boolean` (default: true)
- `iconRight4?: boolean` (default: false)
- `leftIcon?: boolean` (default: true)
- `status?: "Default" | "Active" | "Error" | "Disable" | "View only" | "Notice" | "Notice Disable"` (default: "Default")
- `text?: string` (default: "{Placeholder}")
- `value?: boolean` (default: false)

### Props (Label Textfield / Top)
- `className?: string`
- `labelText?: string` (default: "ชื่อบริษัท")
- `placeholder?: string` (default: "ex. สุดด ทองมา")

### Props (Label Checkbox / Top)
- `className?: string`
- `labelText?: string` (default: "ชื่อบริษัท")
- `checkboxes?: CheckboxItem[]` - Array of checkbox items with label

### Props (Label Radio button / Left)
- `className?: string`
- `labelText?: string` (default: "ชื่อบริษัท")
- `radios?: RadioItem[]` - Array of radio items with label

### Variants
- `status="Default"`: White background, gray border
- `status="Active"`: Orange underline (--color-primary-dark)
- `status="Error"`: Red underline (--color-error), red description
- `status="Disable"`: Gray background (--color-bg-disabled)
- `status="View only"`: Bottom border only, no border
- `status="Notice"`: Yellow background (--color-bg-notice), border
- `status="Notice Disable"`: Yellow background, no border, gray text
- `value=false`: Placeholder text (gray --color-text-placeholder)
- `value=true`: Value text (black --color-text-primary)

### States
- **Default**: Normal textfield with border (description: สีปกติ --color-text-primary)
- **Active**: Orange underline showing focus state
- **Error**: Red underline (--color-error) and error description (สีแดง)
- **Disable**: Gray background, no interaction
- **View only**: Read-only state with bottom border
- **Notice**: Informational state with yellow background
- **Notice Disable**: Disabled notice state

### Usage Examples

```tsx
// Basic textfield
<Textfield status="Default" text="Placeholder text" />
<Textfield status="Active" text="Active state" />
<Textfield status="Error" text="Error state" />
<Textfield status="Disable" text="Disabled" />
<Textfield status="View only" text="Read only" />
<Textfield status="Notice" text="Notice state" />

// Label
<Label text="ชื่อบริษัท" icon={true} primary={true} />

// Label + Textfield
<LabelTextFieldTop labelText="ชื่อบริษัท" placeholder="ex. สุดด ทองมา" />

// Label + Checkboxes
<LabelCheckboxTop labelText="ตัวเลือก" checkboxes={[
  { label: "ตัวเลือกที่ 1" },
  { label: "ตัวเลือกที่ 2" },
  { label: "ตัวเลือกที่ 3" }
]} />

// Label + Radio buttons
<LabelRadioButtonLeft labelText="ตัวเลือก" radios={[
  { label: "ตัวเลือกที่ 1" },
  { label: "ตัวเลือกที่ 2" },
  { label: "ตัวเลือกที่ 3" }
]} />
```

### DO and DON'T
- **DO**: Use Label component with required=true for required fields
- **DO**: Use Error status for validation feedback
- **DO**: Use View only for read-only fields
- **DO**: Remove `overflow-clip` from main box when using Active or Error states (underline needs to extend outside box)
- **DON'T**: Use Notice for error states
- **DON'T**: Mix Active and Error states

---

## Textarea

### Purpose
Multi-line text input component with character counter.

### Props
- `className?: string`
- `description?: string` (default: "{คำขยาย หรือ Error}")
- `description1?: boolean` (default: true)
- `leftIcon?: boolean` (default: true)
- `status?: "Default" | "Active" | "Error" | "Disable" | "View only"` (default: "Default")
- `text?: string` (default: "{Placeholder}")
- `textLimit?: boolean` (default: true)
- `value?: boolean` (default: false)

### Variants
- `status="Default"`: White background, border, expand icon
- `status="Active"`: Orange underline (--color-primary-dark), expand icon
- `status="Error"`: Red underline (--color-error), red description
- `status="Disable"`: Gray background, expand icon
- `status="View only"`: Bottom border only, expand icon
- `value=false`: Placeholder (gray --color-text-placeholder), shows "0/200" limit
- `value=true`: Value (black --color-text-primary), expand icon visible

### States
- **Default**: Normal textarea with border
- **Active**: Orange underline showing focus state
- **Error**: Red underline and error description
- **Disable**: Gray background, no interaction
- **View only**: Read-only state with bottom border

### Usage Examples

```tsx
<Textarea status="Default" text="Placeholder text" />
<Textarea status="Active" text="Active state" />
<Textarea status="Error" text="Error state" />
<Textarea status="Disable" text="Disabled" />
<Textarea status="View only" text="Read only" />
<Textarea textLimit={true} text="With limit" />
<Textarea textLimit={false} text="Without limit" />
```

### DO and DON'T
- **DO**: Use for multi-line text input
- **DO**: Set appropriate text limit for character counting
- **DO**: Use Error status for validation feedback
- **DO**: Remove `overflow-clip` from main box when using Active or Error states (underline needs to extend outside box)
- **DON'T**: Use Textarea for single-line input (use Textfield instead)

---

## Dropdown

### Purpose
Dropdown component for selecting from a list of options.

### Icons
| Purpose | SVG File | Description |
|---------|-----------|-------------|
| Dropdown chevron | `Maximize arrow.svg` | Down arrow icon (from `/assets/icon-set/Maximize arrow.svg`) |
| Date dropdown | `Calendar.svg` | Calendar icon for date selection (from `/assets/icon-set/Calendar.svg`) |
| Selected checkmark | `Approve.svg` | Checkmark icon for selected items (from `/assets/icon-set/Approve.svg`) |

### Props (Dropdown Normal)
- `className?: string`
- `value?: boolean` (default: false)
- `description?: string`

### Props (Dropdown Single Line)
- `className?: string`
- `icon?: boolean` (default: false)
- `selected?: boolean` (default: false)

### Props (Dropdown Double Line)
- `className?: string`
- `description?: string` (default: "{บริษัทแม่, บริษัทร่วม, กลุ่มผู้ถือหุ้นปัจจุบัน}")
- `icon?: boolean` (default: false)
- `selected?: boolean` (default: false)
- `text?: string` (default: "{สุนัย ใจงาม}")

### Variants
- **Normal**: Single line with placeholder text and dropdown chevron (`Maximize arrow.svg`)
- **Normal with Icon**: Icon + text + dropdown chevron (`Maximize arrow.svg`)
- **Date Dropdown**: Text + calendar icon (`Calendar.svg`)
- **Single Line**: Text only, Text with checkmark (`Approve.svg`), Icon + Text, Icon + Text + Checkmark
- **Double Line**: Text + Description (2 lines), with optional icon and checkmark (`Approve.svg`)
- **Loading**: Spinner with "กำลังโหลดข้อมูล..." text

### States
- **value=false**: Placeholder state
- **value=true**: Selected state
- **selected=true**: Shows checkmark icon (`Approve.svg`)
- **selected=false**: No checkmark icon
- **loading**: Shows loading spinner
- **dateDropdown=true**: Shows calendar icon (`Calendar.svg`) instead of chevron

### Usage Examples

```tsx
// Normal dropdown
<DropdownNormal value={false} />
<DropdownNormal value={true} />

// Single line dropdown
<DropdownSingleLine icon={false} selected={false} />
<DropdownSingleLine icon={true} selected={true} />

// Double line dropdown
<DropdownDoubleLine
  icon={true}
  selected={true}
  text="สุนัย ใจงาม"
  description="บริษัทแม่, บริษัทร่วม"
/>

// Loading dropdown
<DropdownLoading />
```

### DO and DON'T
- **DO**: Use Single Line for simple options
- **DO**: Use Double Line for options with descriptions
- **DO**: Show loading state during data fetch
- **DON'T**: Mix icon states incorrectly

### Known Issues & Fixes
- **Dropdown Icon Rotation**: All dropdown icons (including date dropdown) were rotating 180° when active due to CSS rule `.dropdown-box.active .dropdown-icon { transform: rotate(180deg); }` in test-ui.html. Fix: Removed the rotation CSS rule entirely - dropdown icons no longer rotate when clicked/active.

---

### Props (Dropdown List Container)
- `className?: string`
- `children?: React.ReactNode`

### Variants
- **Default**: Container สำหรับครอบ list items (white bg, border, rounded-[4px], shadow)

### States
- **Normal**: White background (--color-bg-white) with border and shadow
- Container สำหรับรองรับ children เป็น list items

### Usage Examples

```tsx
// Dropdown list container
<DropdownListContainer className="custom-class">
  <DropdownSingleLine text="Option 1" />
  <DropdownSingleLine text="Option 2" selected={true} />
  <DropdownDoubleLine text="Option 3" description="Description" />
</DropdownListContainer>
```

### DO and DON'T
- **DO**: Use หมา list items ลงใน DropdownListContainer
- **DO**: Use appropriate border and shadow for visual hierarchy
- **DON'T**: Use DropdownListContainer for single item
- **DON'T**: Hardcode shadow values, use CSS variables

### Props (Dropdown Expanded)
- `className?: string`
- `options?: string[]`
- `value?: string`
- `expanded?: boolean` (default: false)
- `iconLeft?: React.ReactNode`
- `iconRight?: React.ReactNode`

### Variants
- **expanded=false**: แสดงเฉพาะ trigger button (มี placeholder icons; default chevron: `Maximize arrow.svg`)
- **expanded=true**: แสดง trigger + list container with items

### States
- **expanded=false**: List container ซ่อน
- **expanded=true**: List container แสดง with items
- **iconLeft**: Icon ด้านซ้ายของ trigger (หรือ placeholder)
- **iconRight**: Icon ด้านขวาของ trigger/chevron (default: `Maximize arrow.svg`, หรือ custom icon)

### Usage Examples

```tsx
// Expanded dropdown
<DropdownExpanded
  value="Selected option"
  expanded={true}
  options={["Option 1", "Option 2", "Option 3"]}
  iconLeft={<UserIcon />}
  iconRight={<ChevronIcon />}
/>

// Collapsed dropdown
<DropdownExpanded
  value="Select an option"
  expanded={false}
  options={["Option 1", "Option 2", "Option 3"]}
/>
```

### DO and DON'T
- **DO**: Use expanded prop to control list visibility
- **DO**: Pass options array for dynamic list rendering
- **DO**: Use iconLeft/iconRight for custom icons
- **DON'T**: Hardcode options when using options prop
- **DON'T**: Leave list visible when expanded=false

### Props (Dropdown Expanded with Icon)
- `className?: string`
- `options?: Array<{text: string; description?: string}>`
- `value?: string`
- `expanded?: boolean` (default: false)
- `iconLeft?: React.ReactNode`
- `iconRight?: React.ReactNode`
- `iconCheck?: React.ReactNode`
- `selected?: number`

### Variants
- **expanded=false**: แสดงเฉพาะ trigger button (มี icon placeholders; default chevron: `Maximize arrow.svg`)
- **expanded=true**: แสดง trigger + list container with items (มี checkmark placeholder: `Approve.svg`)

### States
- **expanded=false**: List container ซ่อน
- **expanded=true**: List container แสดง with items
- **iconLeft**: Icon ด้านซ้ายของ trigger (หรือ placeholder)
- **iconRight**: Icon ด้านขวาของ trigger/chevron (default: `Maximize arrow.svg`, หรือ custom icon)
- **iconCheck**: Checkmark icon สำหรับ selected item (default: `Approve.svg`, หรือ custom icon)
- **selected**: Index ของ item ที่ถูกเลือก

### Usage Examples

```tsx
// Expanded dropdown with icons
<DropdownExpandedWithIcon
  value="Selected option"
  expanded={true}
  selected={1}
  options={[
    { text: "Option 1", description: "Description 1" },
    { text: "Option 2", description: "Description 2" },
    { text: "Option 3" }
  ]}
  iconLeft={<UserIcon />}
  iconRight={<ChevronIcon />}
  iconCheck={<CheckIcon />}
/>

// Collapsed dropdown
<DropdownExpandedWithIcon
  value="Select an option"
  expanded={false}
  options={[
    { text: "Option 1", description: "Description 1" },
    { text: "Option 2", description: "Description 2" }
  ]}
/>
```

### DO and DON'T
- **DO**: Use selected prop to highlight active option
- **DO**: Pass options as objects with text and description
- **DO**: Use iconCheck for custom checkmark icon
- **DON'T**: Show checkmark when not selected
- **DON'T**: Use DropdownExpanded for single-line options (use DropdownExpandedWithIcon instead)

---

## Attached File Button

### Purpose
File upload button component with file chip display.

### Props
- `className?: string`
- `label?: string` - Optional label text
- `required?: boolean` - Show asterisk if true (default: false)
- `buttonText?: string` - Optional button text
- `description?: string` - Optional description text
- `status?: "Enable" | "Disable" | "Error"` (default: "Enable")
- `showButton?: boolean` - If false, only show files (default: true)
- `files?: Array<{id: string; name: string; iconUrl: string}>` - Array of attached files
- `accept?: string` - File input accept attribute
- `multiple?: boolean` - Allow multiple file selection (default: true)
- `maxFiles?: number` - Maximum number of files
- `onFilesChange?: (files) => void` - Callback when files change
- `onRemoveFile?: (id) => void` - Callback when file is removed

### Variants
- **Enable**: Gradient background with border, clickable
- **Disable**: Gray background (--color-bg-disabled) with border, not clickable, gray text
- **Error**: Red border (--color-error), clickable
- **With Files**: Button shown with file chips below (files have close buttons)
- **Without Files**: Only button shown
- **Files Only** (showButton=false): Only file chips displayed

### States
- **Enable**: Clickable, allows file selection
- **Disable**: Not clickable, gray appearance
- **Error**: Red border for validation error

### Usage Examples

```tsx
// Basic file upload
<AttachedFileButton
  buttonText="เพิ่มเอกสารแนบ"
  showButton={true}
  files={[]}
/>

// With label and required
<AttachedFileButton
  label="เอกสารแนบ"
  required={true}
  buttonText="เพิ่มเอกสารแนบ"
  files={[]}
/>

// With files
<AttachedFileButton
  buttonText="เพิ่มเอกสารแนบ"
  files={[
    { id: "1", name: "document.pdf", iconUrl: "/icon-pdf.png" },
    { id: "2", name: "image.jpg", iconUrl: "/icon-jpg.png" }
  ]}
  onRemoveFile={(id) => console.log('Remove', id)}
/>

// Error state
<AttachedFileButton
  buttonText="เพิ่มเอกสารแนบ"
  status="Error"
  description="กรุณาอัพโหลดไฟล์"
  files={[]}
/>

// Files only (no button)
<AttachedFileButton
  showButton={false}
  files={[
    { id: "1", name: "document.pdf", iconUrl: "/icon-pdf.png" }
  ]}
/>

// With file limit
<AttachedFileButton
  buttonText="เพิ่มเอกสารแนบ"
  maxFiles={5}
  multiple={true}
  accept=".pdf,.jpg,.png"
  onFilesChange={(files) => console.log('Files changed', files)}
  files={[]}
/>
```

### DO and DON'T
- **DO**: Use Error status for validation feedback
- **DO**: Set maxFiles when there's a limit
- **DO**: Use appropriate accept attribute for file types
- **DO**: Use showButton=false for read-only file display
- **DON'T**: Allow file upload when status="Disable"
- **DON'T**: Exceed maxFiles limit

---

## File Chip

### Purpose
File display chip with icon, filename, and remove button.

### Props
- `className?: string`
- `name: string` - File name to display
- `iconUrl: string` - Custom file icon URL
- `showRemove?: boolean` - Show close/remove button (default: true)
- `onRemove?: () => void` - Callback when remove button clicked

### Variants
- **showRemove=true**: Shows file icon, name, and close button
- **showRemove=false**: Shows file icon and name only
- Background: --color-bg-cyan-light
- Text color: --color-link
- Rounded: --radius-md

### States
- **Normal**: Cyan background (--color-bg-cyan-light), blue text (--color-link), clickable close button
- **Hover**: เพิ่ม visual feedback เมื่อเอาเมาส์ไปชี้ (เช่น background เข้มขึ้นเล็กน้อย)
- **showRemove=true**: แสดงปุ่ม close/ลบ
- **showRemove=false**: ไม่แสดงปุ่ม close/ลบ (read-only mode)

### Usage Examples

```tsx
// Basic file chip
<FileChip
  name="document.pdf"
  iconUrl="/icon-pdf.png"
/>

// Without remove button
<FileChip
  name="document.pdf"
  iconUrl="/icon-pdf.png"
  showRemove={false}
/>

// With remove handler
<FileChip
  name="document.pdf"
  iconUrl="/icon-pdf.png"
  onRemove={() => console.log('Remove file')}
/>
```

### DO and DON'T
- **DO**: Use correct icon for file type
- **DO**: Set showRemove=false for read-only display
- **DO**: Use in AttachedFileButton for consistent styling
- **DON'T**: Use for non-file content

---

## Modal

### Purpose
Modal dialog component for alerts, confirmations, and complex inputs.

### Props (Modal Header)
- `className?: string`
- `description?: string`
- `icon?: boolean` (default: true)
- `title?: string` (default: "What happen")
- `variant?: "HeaderOnly" | "HeaderWithContent"` (default: "HeaderOnly")

### Props (Modal Command)
- `className?: string`
- `buttons?: Array<{text: string; variant?: "Default" | "Primary"; icon?: React.ReactNode}>`
- `layout?: "between" | "end" | "full"` (default: "between")
- `primaryText?: string` (default: "Approve")
- `primaryIcon?: React.ReactNode`
- `secondaryText?: string` (default: "Close")
- `showClose?: boolean` (default: true)
- `showSecondary?: boolean` (default: true)

### Props (Modal)
- `children?: React.ReactNode`
- `className?: string`
- `description?: string`
- `icon?: boolean` (default: true)
- `layout?: "between" | "end" | "full"` (default: "between")
- `onClose?: () => void`
- `primaryText?: string` (default: "Approve")
- `primaryIcon?: React.ReactNode`
- `secondaryText?: string` (default: "Close")
- `showClose?: boolean` (default: true)
- `showContent?: boolean` (default: true)
- `showSecondary?: boolean` (default: true)
- `title?: string` (default: "What happen")
- `variant?: "HeaderOnly" | "HeaderWithContent"` (default: "HeaderOnly")

### Variants
- **HeaderOnly**: Title + Close icon
- **HeaderWithContent**: Alert icon + Title + Description + Close icon
- **layout="between"**: Close on left, buttons on right
- **layout="end"**: Only primary button on right
- **layout="full"**: Equal width buttons
- **icon=false**: Hides alert icon in header
- **showContent=false**: Hides content area

### States
- **Normal**: Standard modal appearance
- **Open**: Modal visible
- **Closed**: Modal hidden

### Usage Examples

```tsx
// Simple modal
<Modal
  title="Confirm Action"
  primaryText="Confirm"
  secondaryText="Cancel"
  onClose={() => setShowModal(false)}
>
  <p>Are you sure you want to proceed?</p>
</Modal>

// With description
<Modal
  variant="HeaderWithContent"
  title="Warning"
  description="This action cannot be undone"
  primaryText="Continue"
  secondaryText="Cancel"
/>

// End layout (primary only)
<Modal
  title="Success"
  layout="end"
  primaryText="OK"
/>

// Full width buttons
<Modal
  title="Choose Option"
  layout="full"
  primaryText="Option A"
  secondaryText="Option B"
/>

// Custom buttons
<ModalCommand
  buttons={[
    { text: "Option 1", variant: "Default" },
    { text: "Option 2", variant: "Default" },
    { text: "Confirm", variant: "Primary", icon: <CheckIcon /> }
  ]}
/>
```

### DO and DON'T
- **DO**: Use HeaderWithContent variant for important modals
- **DO**: Set onClose handler to close modal
- **DO**: Use appropriate layout for button arrangement
- **DO**: Use Error color for destructive actions
- **DON'T**: Use modal for simple alerts (use Toast instead)
- **DON'T**: Nest modals

---

## Menu

### Purpose
Navigation menu component for sidebar navigation.

### Props (Menu)
- `className?: string`
- `enable?: boolean` (default: true)
- `selected?: boolean` (default: false)
- `text?: string` (default: "{Company}")
- `type?: "Sub head" | "Header"` (default: "Header")

### Props (Menu Timeline)
- `className?: string`
- `enable?: boolean` (default: true)
- `lineBottom?: boolean` (default: true)
- `lineTop?: boolean` (default: true)
- `selected?: boolean` (default: false)
- `text?: string` (default: "{Company}")
- `type?: "Sub header" | "Header"` (default: "Header")

### Props (Lifting)
- `className?: string`
- `icon?: boolean` (default: true)
- `selected?: boolean` (default: true)
- `children?: React.ReactNode`

### Props (Lift Accordion)
- `className?: string`
- `expand?: boolean` (default: true)
- `onClick?: () => void`

### Props (Lifting Bar)
- `className?: string`
- `items: LiftingItem[]` - Array of items with id, text, icon, selected
- `expanded?: boolean` (default: true)
- `onToggle?: () => void`
- `onItemClick?: (id) => void`

### Variants
- **Menu Header**: Folder icon + bold text + chevron icon
- **Menu Sub head**: Dot + bold text
- **Menu Timeline Header**: Status + bold text + connecting lines
- **Menu Timeline Sub header**: Small status + bold text
- **enable=true, selected=true**: Orange background (--color-bg-selected) + orange indicator
- **enable=false**: Gray colors
- **Lifting**: Status badge + text
- **Lifting Bar**: Collection of liftings with expand/collapse

### States
- **Enable**: Normal appearance, interactive, clickable
- **Hover** (เมื่อเอาเมาส์ไปชี้): Background เปลี่ยนหรือเพิ่ม visual feedback (เช่น background เข้มขึ้น)
- **Disable**: Gray colors, not interactive, opacity ลดลง
- **Selected**: Orange background (--color-bg-selected) + orange indicator
- **Not Selected**: No background or indicator
- **Expanded**: All items visible, accordion expanded
- **Collapsed**: Limited items visible, accordion collapsed

### Usage Examples

```tsx
// Header menu
<Menu type="Header" enable={true} selected={false} text="Dashboard" />
<Menu type="Header" enable={true} selected={true} text="Active Menu" />
<Menu type="Header" enable={false} selected={false} text="Disabled" />

// Sub head menu
<Menu type="Sub head" enable={true} selected={false} text="Sub Item" />
<Menu type="Sub head" enable={true} selected={true} text="Active Sub" />

// Timeline menu
<MenuTimeline
  type="Header"
  enable={true}
  selected={true}
  lineTop={true}
  lineBottom={true}
  text="In Progress"
/>

// Lifting
<Lifting icon={true} selected={true}>Filter Applied</Lifting>
<Lifting icon={false} selected={false}>Filter Name</Lifting>

// Lifting bar
<LiftingBar
  items={[
    { id: "1", text: "ข้อมูลบริษัท", selected: true },
    { id: "2", text: "โครงสร้างหุ้น", selected: false },
    { id: "3", text: "คณะกรรมการ", selected: false }
  ]}
  expanded={isExpanded}
  onToggle={() => setIsExpanded(!isExpanded)}
  onItemClick={(id) => scrollToSection(id)}
/>
```

### DO and DON'T
- **DO**: Use Header for top-level menu items
- **DO**: Use Sub head for nested items
- **DO**: Use selected prop to show active item
- **DO**: Use Lifting Bar for filter selections
- **DON'T**: Mix Header and Sub head incorrectly
- **DON'T**: Use MenuTimeline without connecting lines

---

## Breadcrumb

### Purpose
Breadcrumb navigation component with tags and pin feature.

### Props (Breadcrumb Push Pin)
- `className?: string`
- `select?: boolean` (default: false)

### Props (Breadcrumb Tag)
- `className?: string`
- `select?: boolean` (default: false)
- `text?: string` (default: "{65-128: BBL}")

### Props (Breadcrumb Navigation Link)
- `className?: string`
- `text?: string` (default: "Nav1")
- `href?: string`

### Props (Breadcrumb Navigation Current)
- `className?: string`
- `text?: string` (default: "NavCurrent")

### Props (Breadcrumb Separator)
- `className?: string`
- `separator?: string` (default: "/")

### Props (Breadcrumb Full)
- `className?: string`
- `items?: Array<{text: string, isCurrent?: boolean, href?: string}>`
- `showPin?: boolean` (default: true)
- `tags?: Array<{text: string, select?: boolean}>`

### Variants
- **Push Pin**: select=false (Default gray), select=true (Yellow/active color)
- **Tag**: select=false (Semi-transparent yellow --color-bg-tag-unselected), select=true (Solid yellow --color-bg-tag-selected)
- **Navigation Link**: Clickable with blue color (--color-link)
- **Navigation Current**: Non-clickable black text
- **Separator**: "/" between items

### States
- **select=false**: Semi-transparent yellow (--color-bg-tag-unselected), clickable
- **select=true**: Solid yellow (--color-bg-tag-selected), active state, not clickable
- **Hover** (select=false เท่านั้น): เพิ่ม visual feedback เมื่อเอาเมาส์ไปชี้ (เช่น background เข้มขึ้น)
- **isCurrent=true**: Current page (not clickable)

### Usage Examples

```tsx
// Individual components
<BreadcrumbPushPin select={false} />
<BreadcrumbPushPin select={true} />

<BreadcrumbTag text="Tag 1" select={false} />
<BreadcrumbTag text="Tag 2" select={true} />

<BreadcrumbNavLink text="Nav1" href="/page1" />
<BreadcrumbNavCurrent text="NavCurrent" />
<BreadcrumbSeparator separator="/" />

// Full breadcrumb
<Breadcrumb
  showPin={true}
  items={[
    { text: "Home", href: "/" },
    { text: "Products", href: "/products" },
    { text: "Product Detail", isCurrent: true }
  ]}
  tags={[
    { text: "65-128: BBL", select: false },
    { text: "SET", select: true }
  ]}
/>
```

### DO and DON'T
- **DO**: Use last item as current (isCurrent=true)
- **DO**: Use tags for filter selections
- **DO**: Use separator consistently
- **DON'T**: Make current item clickable
- **DON'T**: Use push pin on current page

---

## Tooltip

### Purpose
Tooltip component for displaying additional information on hover.

### Props (Tooltip)
- `className?: string`
- `align?: "Left" | "Center" | "Right"` (default: "Center")
- `text?: string` (default: "{information}")

### Props (Tooltip with Icon)
- `className?: string`
- `toolTip?: boolean` (default: true)
- `iconComponent?: React.ReactNode`

### Props (Tooltip with Button)
- `className?: string`
- `toolTip?: boolean` (default: true)
- `align?: "Center"` (default)
- `buttonComponent?: React.ReactNode`

### Variants
- **align="Left"**: Pointer aligned left, text left-aligned
- **align="Center"**: Pointer centered, text centered (default)
- **align="Right"**: Pointer aligned right, text right-aligned
- **toolTip=true**: Shows tooltip on hover
- **toolTip=false**: Hides tooltip

### States
- **Normal**: Tooltip hidden, ไม่แสดง
- **Hover**: Tooltip visible, แสดงเมื่อเอาเมาส์ไปชี้
- **toolTip=false**: Tooltip ถูกซ่อนอย่างถาวร, ไม่แสดงเมื่อ hover
- **toolTip=true**: Tooltip แสดงเมื่อ hover, ค่า default

### Usage Examples

```tsx
// Basic tooltip
<Tooltip align="Left" text="Information text" />
<Tooltip align="Center" text="Centered info" />
<Tooltip align="Right" text="Right aligned info" />

// Tooltip with icon
<TooltipWithIcon toolTip={true} />
<TooltipWithIcon toolTip={false} />

// Tooltip with button
<TooltipWithButton toolTip={true} />
<TooltipWithButton toolTip={false} />
```

### DO and DON'T
- **DO**: Use Left align for short text
- **DO**: Use Center align for balanced appearance
- **DO**: Use Right align for right-aligned content
- **DON'T**: Use tooltip for essential information
- **DON'T**: Place tooltip over interactive elements

---

## Segmented

### Purpose
Segmented control for toggling between options.

### Props (Segmented Button)
- `className?: string`
- `selected?: boolean` (default: true)
- `state?: "Left" | "Middle" | "Right"` (default: "Left")
- `text?: string` (default: "{Menu}")

### Props (Segmented Tab)
- `className?: string`
- `select?: boolean` (default: true)

### Variants
- **Segmented Button**:
  - selected=false, state=Left: Unselected left item with white gradient and rounded corners
  - selected=false, state=Middle: Unselected middle item with white gradient
  - selected=false, state=Right: Unselected right item with white gradient and rounded corners
  - selected=true, state=Left: Selected left item with orange gradient and rounded corners
  - selected=true, state=Middle: Selected middle item with orange gradient
  - selected=true, state=Right: Selected right item with orange gradient and rounded corners
- **Segmented Tab**:
  - select=false: Unselected tab (regular font, black text, no underline)
  - select=true: Selected tab (extra bold font, orange color, with bottom border)

### States
- **selected=false** (Segmented Button): Unselected appearance with white gradient background
- **selected=true** (Segmented Button): Selected appearance with orange gradient background
- **select=false** (Segmented Tab): Unselected tab (regular font, black text, no underline), clickable
- **select=true** (Segmented Tab): Selected tab (extra bold font, orange color, with bottom border)
- **Hover**: เพิ่ม visual feedback เมื่อเอาเมาส์ไปชี้

### Usage Examples

```tsx
// Segmented buttons
<SegmentedButton selected={true} state="Left" text="Menu" />
<SegmentedButton selected={false} state="Middle" text="Menu" />
<SegmentedButton selected={false} state="Right" text="Menu" />

// Segmented tabs
<SegmentedTab select={false}>Account Info</SegmentedTab>
<SegmentedTab select={true}>General Profile</SegmentedTab>
```

### DO and DON'T
- **DO**: Use Left/Right state for edge items
- **DO**: Use Middle state for center items
- **DO**: Ensure at least one item is selected
- **DON'T**: Use only one item in segmented control
- **DON'T**: Mix button and tab variants

---

## Pagination

### Purpose
Pagination component for navigating through pages of content.

### Props (Pagination Button)
- `className?: string`
- `number?: boolean` (default: true)
- `select?: boolean` (default: false)

### Props (Button More)
- `className?: string`

### Props (Pagination)
- `className?: string`

### Variants
- **Pagination Button**:
  - number=false, select=false: Arrow button (navigation left/right)
  - number=true, select=true: Selected number (orange border --color-primary-dark)
  - number=true, select=false: Unselected number (gray border)
- **Button More**: Three dots (ellipsis) indicating more pages
- **Pagination**: Full bar with prev arrow, selected page, page numbers, more button, page size, next arrow, page input

### States
- **select=true**: Selected appearance with orange border
- **select=false**: Unselected appearance with gray border

### Usage Examples

```tsx
// Individual buttons
<PaginationButton number={false} select={false} /> {/* Prev/Next arrow */}
<PaginationButton number={true} select={true} text="1" />
<PaginationButton number={true} select={false} text="2" />
<ButtonMore />

// Full pagination
<Pagination />
```

### DO and DON'T
- **DO**: Show more button when pages exceed display limit
- **DO**: Highlight current page
- **DO**: Include page size selector
- **DON'T**: Show all pages when there are many (use more button)
- **DON'T**: Disable navigation without reason

---

## Header

### Purpose
Header components for pages, cards, and forms.

### Props (Header Page)
- `className?: string`
- `text?: string` (default: "{ข้อมูลความยั่งยืน}")

### Props (Header Card)
- `className?: string`
- `text?: string` (default: "{Long Header}")

### Props (Header Form)
- `className?: string`
- `text?: string` (default: "{การใช้ไฟ้ล์}")

### Variants
- **Header Page**: Back button + Title (22px) + Action buttons (Export, Add)
- **Header Card**: Info icon + Title (14px) + One Report icon + Expander + Action buttons
- **Header Form**: Title (14px) + Action buttons only (no back button, no icons)

### States
- **Normal**: Standard header appearance, all elements visible
- **Hover** (action buttons): เพิ่ม visual feedback เมื่อเอาเมาส์ไปชี้ที่ปุ่ม action

### Usage Examples

```tsx
// Page header
<HeaderPage text="ข้อมูลความยั่งยืน" />

// Card header
<HeaderCard text="Long Header" />

// Form header
<HeaderForm text="การใช้ไฟ้ล์" />
```

### DO and DON'T
- **DO**: Use HeaderPage for top-level page headers
- **DO**: Use HeaderCard for collapsible card headers
- **DO**: Use HeaderForm for form section headers
- **DON'T**: Use HeaderCard for page headers
- **DON'T**: Mix header variants incorrectly

---

## Table

### Purpose
Data table component with headers, rows, and pagination.

### Props (Table Header)
- `className?: string`
- `info?: boolean` (default: false)
- `sorting?: boolean` (default: false)
- `type?: "Text" | "Number" | "Date" | "Status" | "Action" | "Action PDF" | "Checkbox" | "Type9"` (default: "Text")

### Props (Table Row)
- `className?: string`
- `type?: "Action" | "Text" | "Number" | "Date" | "Status" | "Empty" | "Checkbox" | "Tag" | "Dropdown" | "Text area"` (default: "Text")

### Variants
- **Header Types**:
  - Text: Header text with optional info icon and sorting icon
  - Number: Header number aligned right (ExtraBold, 14px)
  - Date: Header date aligned right (ExtraBold, 14px)
  - Status: Header status (ExtraBold, 14px)
  - Action: Header action aligned right (Bold, 11px)
  - Action PDF: Header action PDF aligned right (Bold, 11px)
  - **Checkbox** (Header): Custom checkbox element using `div` with `checkbox-box` class
    - States: `checked`, `unchecked` (default), `undesired` (partially checked)
    - Supports `info` and `sorting` optional icons
    - NOT a native `<input type="checkbox">` - use custom component
    - Should have `role="checkbox"`, `aria-checked`, and `tabindex="0"` for accessibility
    - Implements "check all" functionality that toggles all row checkboxes
    - Shows undesired (dash) state when some but not all rows are checked
  - Type9: Bold text centered with checkbox
- **Row Types**:
  - Text: Simple text content (left aligned, 14px)
  - Number: Number content (right aligned, 14px)
  - Date: Date content (left aligned, 14px)
  - Status: Circle filled icon + "True" text
  - Action: Three action icons (External link, Edit filled, Delete)
  - Empty: Empty cell with minimal height
  - **Checkbox** (Row): Custom checkbox element using `div` with `checkbox-box` class
    - States: `checked`, `unchecked` (default), `undesired`
    - Supports `disable` state (gray, non-interactive)
    - NOT a native `<input type="checkbox">` - use custom component
  - Tag: Chip component (orange pill with icon and text)
  - Dropdown: Textfield component with description and download link
  - Text area: Textarea component with placeholder, description, and character counter

### States
- **Normal**: Standard row appearance
- **Hover**: Row highlight (optional)
- **Selected**: Selected row appearance

### Usage Examples

```tsx
// Table headers
<Header type="Text" info={true} sorting={true} text="Name" />
<Header type="Number" sorting={true} text="Value" />
<Header type="Status" info={true} text="Status" />
<Header type="Action" text="Action" />
<Header type="Checkbox" sorting={true} info={true} />

// Table rows
<Row type="Text">Item 1</Row>
<Row type="Number">1,234</Row>
<Row type="Date">12 มกราคม 2562</Row>
<Row type="Status" />
<Row type="Action" />
<Row type="Empty" />
<Row type="Checkbox" />
<Row type="Tag" />
<Row type="Dropdown" />
<Row type="Text area" />

// Complete table example
<Table>
  <Header type="Checkbox" sorting={true} info={true} />
  <Header type="Text" sorting={true} text="Name" />
  <Header type="Number" sorting={true} text="Amount" />
  <Header type="Date" sorting={true} text="Date" />
  <Header type="Status" info={true} text="Status" />
  <Header type="Action" text="Actions" />

  <Row type="Checkbox" />
  <Row type="Text">Product A</Row>
  <Row type="Number">5,000</Row>
  <Row type="Date">12 มกราคม 2562</Row>
  <Row type="Status" />
  <Row type="Action" />

  {/* More rows... */}
  <Pagination />
</Table>
```

### DO and DON'T
- **DO**: Use appropriate header type for each column
- **DO**: Right-align number and date columns
- **DO**: Use consistent row types across table
- **DO**: Include pagination for large datasets
- **DO**: Use `div.checkbox-box` for header and row checkboxes (NOT `<input type="checkbox">`)
- **DO**: Implement "check all" functionality in header checkbox
- **DO**: Show undesired state in header when some rows are checked
- **DON'T**: Mix row types in same column
- **DON'T**: Use Dropdown row in header
- **DON'T**: Use native `<input type="checkbox">` in tables

---

## Inline Editor

### Purpose
Rich text editor toolbar with formatting, block, and media options.

### Props (InlineEditor)
- `className?: string`

### Props (Inline Editor Icons - Formatting)
- `className?: string`
- `active?: boolean` (default: false) - Active state for Bold, Italic, Underline, StrikeThrough, BackgroundColor, TextColor

### Props (Inline Editor Icons - Paragraph)
- `className?: string`
- `disabled?: boolean` (default: true for OutdentIcon, false for others)

### Props (Inline Editor Icons - Content)
- `className?: string`

### Props (Inline Editor Icons - Actions)
- `className?: string`
- `disabled?: boolean` (default: true) - For UndoIcon, RedoIcon

### Variants
- **Formatting Icons**: Bold, Italic, Underline, StrikeThrough, BackgroundColor, TextColor, FontSize
- **Paragraph Icons**: AlignLeft (with dropdown), OrderedList (with dropdown), UnorderedList (with dropdown), Indent, Outdent (disabled by default)
- **Content Icons**: Media frame, InsertImage, InsertLink, InsertFile
- **Action Icons**: Undo (disabled by default), Redo (disabled by default), Delete

### States
- **active=true**: Icon appears highlighted/selected
- **disabled=true**: Icon appears grayed out (opacity 0.25), not clickable
- **Normal**: Standard icon appearance

### Usage Examples

```tsx
// Main inline editor toolbar
<InlineEditor className="custom-class" />

// Formatting icons
<BoldIcon active={false} />
<BoldIcon active={true} />
<ItalicIcon />
<UnderlineIcon />
<StrikeThroughIcon />
<BackgroundColorIcon />
<TextColorIcon />
<FontSizeIcon />

// Paragraph icons
<AlignLeftIcon />
<OrderedListIcon />
<UnorderedListIcon />
<IndentIcon />
<OutdentIcon disabled={true} />
<OutdentIcon disabled={false} />

// Content icons
<AlignmentFrame />
<InsertImageIcon />
<InsertLinkIcon />
<InsertFileIcon />

// Action icons
<UndoIcon disabled={true} />
<UndoIcon disabled={false} />
<RedoIcon disabled={true} />
<RedoIcon disabled={false} />
<DeleteIcon />
<DropdownArrow />
```

### DO and DON'T
- **DO**: Use disabled prop for unavailable actions
- **DO**: Use active prop to show current formatting state
- **DO**: Group related icons (Formatting, Paragraph, Content, Actions)
- **DON'T**: Use OutdentIcon when content is at leftmost position
- **DON'T**: Enable Undo/Redo when no history available

---

## Date Picker

### Purpose
Calendar component for date selection with Thai calendar support.

### Props (Date Element)
- `className?: string`
- `day?: string` (default: "1") - Day number to display
- `fontColor?: "Black" | "Gray" | "Red"` (default: "Black")
- `range?: boolean` (default: false) - Part of date range selection
- `select?: boolean` (default: false) - Selected state

### Props (Weekday Label)
- `className?: string`
- `day?: string` (default: "อา") - Weekday name in Thai

### Props (Navigation Arrow)
- `className?: string`
- `direction?: "left" | "right"` (default: "right")

### Props (DatePickerHeader)
- `className?: string`
- `month?: string` (default: "กันยายน") - Thai month name
- `year?: string` (default: "2569") - Thai Buddhist year
- `onPrevious?: () => void` - Previous month callback
- `onNext?: () => void` - Next month callback

### Props (CalendarColumn)
- `className?: string`
- `weekday?: string` - Weekday label
- `dates?: Array<{day: string, fontColor?: string, select?: boolean, range?: boolean}>` - Date items in column

### Props (DatePicker)
- `className?: string`
- `month?: string` (default: "กันยายน")
- `year?: string` (default: "2569")
- `selectedDate?: string` - Currently selected date
- `onDateSelect?: (date: string) => void` - Date selection callback
- `onPreviousMonth?: () => void` - Previous month callback
- `onNextMonth?: () => void` - Next month callback
- `calendarData?: {weekday: string, dates: Array<{day: string, fontColor?: string, select?: boolean, range?: boolean}>}[]` - Full calendar data

### Variants
- **Date Element**:
  - Black, select=false: White background, black text (--color-text-primary)
  - Black, select=true: Orange background (--color-primary-dark), white text
  - Gray, select=false: White background, gray text (--color-text-placeholder)
  - Gray, select=true: Orange background, white text
  - Red, select=false: White background, red text (--color-error)
  - Red, select=true, range=false: Light orange background (--set-tretiary-orange-60), red text
  - Red, select=true, range=true: Light peach background (--set-tretiary-orange-30), red text
- **Navigation Arrow**: Left (previous), Right (next)
- **DatePicker**: Thai calendar starting Sunday (อา), white background with border and shadow

### States
- **select=false**: Unselected appearance
- **select=true**: Selected appearance with colored background
- **range=true**: Lighter background for date range
- **disabled**: Gray text for unavailable dates

### Usage Examples

```tsx
// Date elements
<Date day="1" fontColor="Black" select={false} />
<Date day="15" fontColor="Black" select={true} />
<Date day="30" fontColor="Gray" />
<Date day="5" fontColor="Red" />
<Date day="12" fontColor="Red" select={true} />

// Weekday labels (Thai)
<WeekdayLabel day="อา" /> {/* Sunday */}
<WeekdayLabel day="จ" /> {/* Monday */}
<WeekdayLabel day="อ" /> {/* Tuesday */}
<WeekdayLabel day="พ" /> {/* Wednesday */}
<WeekdayLabel day="พฤ" /> {/* Thursday */}
<WeekdayLabel day="ศ" /> {/* Friday */}
<WeekdayLabel day="ส" /> {/* Saturday */}

// Navigation arrows
<NavigationArrow direction="left" />
<NavigationArrow direction="right" />

// Date picker header
<DatePickerHeader
  month="กันยายน"
  year="2569"
  onPrevious={() => console.log('Previous')}
  onNext={() => console.log('Next')}
/>

// Full date picker
<DatePicker
  month="กันยายน"
  year="2569"
  selectedDate="15"
  onDateSelect={(date) => console.log('Selected:', date)}
  onPreviousMonth={() => console.log('Previous month')}
  onNextMonth={() => console.log('Next month')}
/>
```

### DO and DON'T
- **DO**: Use Thai month and year for Thai calendar
- **DO**: Start calendar with Sunday (อา)
- **DO**: Use Gray for previous/next month dates
- **DO**: Use Red for Sundays
- **DO**: Use range=true for date range selection
- **DON'T**: Use English weekday names in Thai calendar
- **DON'T**: Mix color props incorrectly

---

## Time Picker

### Purpose
Time selection component with hours and minutes columns.

### Props (TimeElement)
- `className?: string`
- `value?: string` (default: "00") - Time value to display
- `select?: boolean` (default: false) - Selected state

### Props (TimePicker)
- `className?: string`
- `hours?: string[]` (default: ["00", "01", "02", "03", "04", "05", "06"]) - Hour options
- `minutes?: string[]` (default: ["00", "01", "02", "03", "04", "05", "06"]) - Minute options
- `selectedHour?: string` - Currently selected hour
- `selectedMinute?: string` - Currently selected minute

### Variants
- **Time Element**:
  - select=false: White background (--color-bg-white), black text (--color-text-primary)
  - select=true: Orange background (--color-primary-dark), white text
- **TimePicker**: Two columns (Hours, Minutes), 4px gap between columns

### States
- **select=false**: Unselected appearance
- **select=true**: Selected appearance with orange background

### Usage Examples

```tsx
// Time elements
<TimeElement value="00" select={false} />
<TimeElement value="30" select={true} />

// Time picker
<TimePicker
  hours={["00", "01", "02", "03", "04", "05", "06"]}
  minutes={["00", "15", "30", "45"]}
  selectedHour="02"
  selectedMinute="30"
/>
```

### DO and DON'T
- **DO**: Use appropriate hour and minute lists
- **DO**: Highlight selected time with orange background
- **DO**: Use two-column layout for hours and minutes
- **DON'T**: Mix hours and minutes in same column
- **DON'T**: Use single time element for time selection (use TimePicker)

---

## Menu Timeline

### Purpose
Timeline navigation menu with status indicators and connecting lines.

### Props (MenuTimelineStatus)
- `className?: string`
- `status?: "WIP" | "Disable"` (default: "Disable")

### Props (MenuTimelineHeader)
- `className?: string`
- `enable?: boolean` (default: true) - Enable/disable menu item
- `lineBottom?: boolean` (default: true) - Show bottom connecting line
- `lineTop?: boolean` (default: true) - Show top connecting line
- `selected?: boolean` (default: false) - Selected state
- `text?: string` (default: "{Company}") - Menu text

### Props (MenuTimelineSubHeader)
- `className?: string`
- `enable?: boolean` (default: true)
- `lineBottom?: boolean` (default: true)
- `lineTop?: boolean` (default: true)
- `selected?: boolean` (default: false)
- `text?: string` (default: "{Sub item}") - Sub menu text

### Variants
- **MenuTimelineStatus**:
  - status="WIP": Blue circular status indicator with WIP icon
  - status="Disable": Gray status icon with pattern
- **MenuTimelineHeader**:
  - enable=true, selected=true: Blue WIP status + orange selected bar + bold text
  - enable=true, selected=false: Blue WIP status + no bar + bold text
  - enable=false, selected=true: Gray Disable status + gray selected bar + faded text
  - enable=false, selected=false: Gray Disable status + no bar + faded text
- **MenuTimelineSubHeader**:
  - enable=true, selected=true: Small WIP status + orange selected bar + bold text
  - enable=true, selected=false: Small WIP status + no bar + bold text
  - enable=false, selected=true: Small Disable status + gray selected bar + faded text
  - enable=false, selected=false: Small Disable status + no bar + faded text

### States
- **enable=true**: Normal appearance, interactive
- **enable=false**: Gray colors, not interactive
- **selected=true**: Orange background (enable) or gray background (disable) + indicator bar
- **selected=false**: No background or indicator

### Usage Examples

```tsx
// Timeline status
<MenuTimelineStatus status="WIP" />
<MenuTimelineStatus status="Disable" />

// Timeline header
<MenuTimelineHeader
  enable={true}
  selected={true}
  lineTop={true}
  lineBottom={true}
  text="In Progress"
/>

<MenuTimelineHeader
  enable={true}
  selected={false}
  text="Completed"
/>

<MenuTimelineHeader
  enable={false}
  selected={false}
  text="Pending"
/>

// Timeline sub header
<MenuTimelineSubHeader
  enable={true}
  selected={true}
  text="Review"
/>

<MenuTimelineSubHeader
  enable={false}
  selected={false}
  text="Draft"
/>
```

### DO and DON'T
- **DO**: Use lineTop=true for first item, lineBottom=true for last item
- **DO**: Use enable=false for unavailable menu items
- **DO**: Use selected=true for current active item
- **DO**: Connect timeline items with lines
- **DON'T**: Mix enable and selected states incorrectly
- **DON'T**: Use MenuTimeline without connecting lines

---

## Notification

### Purpose
Notification bell icon with badge count and status indicators.

### Props (Notification)
- `className?: string`
- `count?: number` (default: 0) - Number of notifications

### Props (SmdNotification)
- `className?: string`
- `statuses?: Array<{type: 'WIP' | 'remind'}>` - Array of status indicators

### Variants
- **Notification**:
  - count=0: Without badge count
  - count>0: With red badge (--color-bg-pink) showing count (99+ for >99)
- **SmdNotification**:
  - statuses=[]: Without status indicators
  - statuses with items: Shows stacked status dots
  - WIP status: Blue/gray dot (--color-bg-timeline-wip)
  - Remind status: Red dot with exclamation mark

### States
- **count=0**: No badge shown
- **count>0**: Badge with count visible
- **Normal**: Standard notification icon

### Usage Examples

```tsx
// Basic notification
<Notification count={0} />
<Notification count={3} />
<Notification count={99} />
<Notification count={150} /> {/* Shows 99+ */}

// SMD notification
<SmdNotification statuses={[]} />
<SmdNotification statuses={[
  { type: 'WIP' },
  { type: 'remind' },
  { type: 'WIP' }
]} />
```

### DO and DON'T
- **DO**: Use count to show notification count
- **DO**: Show 99+ for counts > 99
- **DO**: Use SmdNotification for status indicators
- **DO**: Use --color-bg-pink for badge background
- **DO**: Use --color-bg-timeline-wip for WIP status dot
- **DO**: Use WIP type for work in progress status
- **DO**: Use remind type for urgent reminders
- **DON'T**: Show count for zero notifications
- **DON'T**: Mix WIP and remind types incorrectly

---

## Color Reference (CSS Variables)

When working with colors, always use these CSS variables from `variables.css`:

### Brand Colors
- `--color-primary`: Primary yellow-orange
- `--color-primary-dark`: Primary dark
- `--color-primary-hover`: Primary hover
- `--color-link`: Link blue
- `--color-link-hover`: Link hover

### Text Colors
- `--color-text-primary`: Primary text
- `--color-text-title`: Title text
- `--color-text-placeholder`: Placeholder text
- `--color-text-disabled`: Disabled text
- `--color-error`: Error red

### Background Colors
- `--color-bg-white`: White
- `--color-bg-cyan-light`: Cyan light
- `--color-bg-header`: Header
- `--color-bg-gray-light`: Gray light
- `--color-bg-gray`: Gray
- `--color-bg-disabled`: Disabled
- `--color-bg-selected`: Selected
- `--color-bg-notice`: Notice
- `--color-bg-tag-unselected`: Tag unselected
- `--color-bg-tag-selected`: Tag selected
- `--color-bg-tooltip`: Tooltip
- `--color-bg-segment`: rgba(0, 0, 0, 0.06) - Segment background
- `--color-bg-segment-hover`: rgba(255, 255, 255, 0.5) - Segment hover
- `--color-border-secondary`: rgba(0, 0, 0, 0.1) - Button secondary border
- `--color-border-secondary-hover`: rgba(0, 0, 0, 0.2) - Button secondary hover border

### Gradient Colors
- `--color-gradient-primary-start`: Primary gradient start
- `--color-gradient-primary-end`: Primary gradient end
- `--color-gradient-black-start`: Black gradient start
- `--color-gradient-black-end`: Black gradient end
- `--color-gradient-red-start`: Red gradient start
- `--color-gradient-red-end`: Red gradient end
- `--color-gradient-purple-start`: Purple gradient start
- `--color-gradient-purple-end`: Purple gradient end
- `--color-gradient-blue-start`: Blue gradient start
- `--color-gradient-blue-end`: Blue gradient end
- `--color-gradient-green-start`: Green gradient start
- `--color-gradient-green-end`: Green gradient end
- `--color-gradient-yellow-start`: Yellow gradient start
- `--color-gradient-yellow-end`: Yellow gradient end
- `--color-gradient-secondary-start`: Secondary gradient start
- `--color-gradient-secondary-end`: Secondary gradient end

### Gradient Chart Colors
- `--gradient-primary-start`: Primary gradient start
- `--gradient-primary-end`: Primary gradient end
- `--gradient-secondary-start`: Secondary gradient start
- `--gradient-secondary-end`: Secondary gradient end
- `--gradient-green-start`: Green gradient start
- `--gradient-green-end`: Green gradient end
- `--gradient-yellow-start`: Yellow gradient start
- `--gradient-yellow-end`: Yellow gradient end
- `--gradient-orange-start`: Orange gradient start
- `--gradient-orange-end`: Orange gradient end
- `--gradient-sky-blue-start`: Sky blue gradient start
- `--gradient-sky-blue-end`: Sky blue gradient end
- `--gradient-purplish-blue-start`: Purplish blue gradient start
- `--gradient-purplish-blue-end`: Purplish blue gradient end
- `--gradient-purplish-red-start`: Purplish red gradient start
- `--gradient-purplish-red-end`: Purplish red gradient end
- `--gradient-gray-start`: Gray gradient start
- `--gradient-gray-end`: Gray gradient end

### Typography Variables
- `--font-family-base`: 'Sarabun', sans-serif
- `--font-weight-regular`: 400
- `--font-weight-bold`: 700
- `--font-weight-extrabold`: 800
- `--font-size-h1`: 42px
- `--font-size-h2`: 28px
- `--font-size-h3`: 21px
- `--font-size-body`: 14px
- `--font-size-small`: 10px
- `--line-height-default`: 1.45

### Spacing Variables
- `--spacing-2`: 2px
- `--spacing-4`: 4px
- `--spacing-6`: 6px
- `--spacing-7`: 7px
- `--spacing-8`: 8px
- `--spacing-9`: 9px
- `--spacing-10`: 10px
- `--spacing-12`: 12px
- `--spacing-16`: 16px
- `--spacing-20`: 20px
- `--spacing-24`: 24px
- `--spacing-32`: 32px
- `--spacing-40`: 40px
- `--spacing-48`: 48px
- `--spacing-98`: 98px

### Border Radius Variables
- `--radius-sm`: 2px
- `--radius-md`: 4px
- `--radius-lg`: 10px
- `--radius-pill`: 20px
- `--radius-round`: 40px

---

## Quick Reference

### When to use which component:

| Use Case | Component |
|-----------|-----------|
| Main action | Button color="Primary" |
| Secondary action | Button color="Secondary" |
| Destructive action | Button color="Red" |
| Navigation link | Button color="Link" |
| Multi-selection | Checkbox |
| Single selection | Radio Button |
| Text input | Textfield |
| Multi-line input | Textarea |
| File upload | Attached File Button |
| Page header | Header Page |
| Card header | Header Card |
| Form header | Header Form |
| Page navigation | Pagination |
| Navigation path | Breadcrumb |
| Sidebar menu | Menu |
| Filter selection | Lifting Bar |
| Tab selection | Segmented Tab |
| Data display | Table |
| Help text | Tooltip |
| Alert/Confirm | Modal |
| Text styling | Typography |
| Rich text editing | Inline Editor |
| Date selection | Date Picker |
| Time selection | Time Picker |
| Timeline navigation | Menu Timeline |
| Notification display | Notification |

### Common Patterns

1. **Form Field Group**: Label + Textfield + Description
2. **Filter Group**: Lifting Bar with multiple items
3. **Card**: Header Card + Content + Action buttons
4. **Modal**: Modal Header + Content + Modal Command
5. **Table**: Header row + Multiple Row rows + Pagination
