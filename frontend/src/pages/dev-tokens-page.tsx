// Dev-only page (/app/_tokens) to compare tokens with docs/06-design/DESIGN.md. Not registered in production builds.
const COLORS: [string, string][] = [
  ['primary', '#0C66E4'],
  ['primary-hover', '#0055CC'],
  ['primary-soft', '#DEEBFF'],
  ['on-primary-soft', '#091E42'],
  ['link', '#0055CC'],
  ['secondary', '#172B4D'],
  ['surface', '#FFFFFF'],
  ['surface-subtle', '#F4F5F7'],
  ['surface-list', '#F1F2F4'],
  ['text-muted', '#505F79'],
  ['outline', '#E3E4F2'],
  ['outline-strong', '#C1C7D0'],
  ['danger', '#C9372C'],
  ['danger-soft', '#FFECEB'],
  ['on-danger-soft', '#AE2E24'],
  ['warning', '#F5CD47'],
  ['warning-soft', '#FFF7D6'],
  ['on-warning-soft', '#533F04'],
  ['success', '#1F845A'],
  ['success-soft', '#DCFFF1'],
  ['on-success-soft', '#164B35'],
  ['label-purple', '#DFD8FD'],
  ['label-red', '#FFD5D2'],
  ['label-orange', '#FEDEC8'],
  ['label-green', '#BAF3DB'],
  ['label-blue', '#CCE0FF'],
]

// Full class names so Tailwind can find them in source.
const SWATCH_CLASS: Record<string, string> = {
  primary: 'bg-primary',
  'primary-hover': 'bg-primary-hover',
  'primary-soft': 'bg-primary-soft',
  'on-primary-soft': 'bg-on-primary-soft',
  link: 'bg-link',
  secondary: 'bg-secondary',
  surface: 'bg-surface',
  'surface-subtle': 'bg-surface-subtle',
  'surface-list': 'bg-surface-list',
  'text-muted': 'bg-text-muted',
  outline: 'bg-outline',
  'outline-strong': 'bg-outline-strong',
  danger: 'bg-danger',
  'danger-soft': 'bg-danger-soft',
  'on-danger-soft': 'bg-on-danger-soft',
  warning: 'bg-warning',
  'warning-soft': 'bg-warning-soft',
  'on-warning-soft': 'bg-on-warning-soft',
  success: 'bg-success',
  'success-soft': 'bg-success-soft',
  'on-success-soft': 'bg-on-success-soft',
  'label-purple': 'bg-label-purple',
  'label-red': 'bg-label-red',
  'label-orange': 'bg-label-orange',
  'label-green': 'bg-label-green',
  'label-blue': 'bg-label-blue',
}

const TYPE_SCALE: [string, string, string][] = [
  ['text-display-lg', 'display-lg', '40/48 · 700'],
  ['text-display-lg-mobile', 'display-lg-mobile', '28/36 · 700'],
  ['text-headline-lg', 'headline-lg', '24/32 · 700'],
  ['text-headline-md', 'headline-md', '20/28 · 600'],
  ['text-title-md', 'title-md', '16/24 · 600'],
  ['text-body-md', 'body-md', '14/20 · 400'],
  ['text-body-sm', 'body-sm', '13/18 · 400'],
  ['text-label-lg', 'label-lg', '14/20 · 600'],
  ['text-label-md', 'label-md', '12/16 · 600'],
  ['text-label-sm', 'label-sm', '11/14 · 600'],
  ['text-mono-sm font-mono', 'mono-sm', '12/16 · 500'],
]

const ICONS = ['view_kanban', 'star', 'schedule', 'error', 'check_box', 'more_horiz', 'add', 'close']

export function DevTokensPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-section px-4 py-section sm:px-page-margin">
      <h1 className="text-headline-lg">Design tokens - Taskboard</h1>

      <section aria-labelledby="colors" className="space-y-gutter-md">
        <h2 id="colors" className="text-title-md">
          Màu
        </h2>
        <ul className="grid grid-cols-2 gap-gutter-md sm:grid-cols-3 lg:grid-cols-4">
          {COLORS.map(([name, hex]) => (
            <li key={name} className="overflow-hidden rounded-md border border-outline bg-surface shadow-card">
              <div data-token={name} className={`h-14 ${SWATCH_CLASS[name]}`} />
              <div className="px-gutter-md py-gutter-sm">
                <p className="text-label-md">{name}</p>
                <p className="font-mono text-mono-sm text-text-muted">{hex}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="type" className="space-y-gutter-md">
        <h2 id="type" className="text-title-md">
          Chữ (Inter, JetBrains Mono)
        </h2>
        <ul className="space-y-gutter-md rounded-md border border-outline bg-surface p-gutter-lg">
          {TYPE_SCALE.map(([cls, name, spec]) => (
            <li key={name} className="flex flex-col gap-gutter-xs sm:flex-row sm:items-baseline sm:gap-gutter-lg">
              <span className="w-44 shrink-0 text-label-sm text-text-muted">
                {name} · {spec}
              </span>
              <span data-token={name} className={cls}>
                Tạo tài khoản Taskboard - Đã lưu trữ thẻ
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="shape" className="space-y-gutter-md">
        <h2 id="shape" className="text-title-md">
          Bo góc, độ nổi
        </h2>
        <div className="flex flex-wrap gap-gutter-lg">
          <div data-token="rounded-sm" className="flex size-24 items-center justify-center rounded-sm border border-outline-strong bg-surface text-label-md">
            sm 4px
          </div>
          <div data-token="rounded-md" className="flex size-24 items-center justify-center rounded-md border border-outline-strong bg-surface text-label-md">
            md 6px
          </div>
          <div data-token="shadow-card" className="flex size-24 items-center justify-center rounded-md border border-outline bg-surface text-label-md shadow-card">
            Mức 1
          </div>
          <div data-token="shadow-overlay" className="flex size-24 items-center justify-center rounded-md border border-outline bg-surface text-label-md shadow-overlay">
            Mức 2
          </div>
        </div>
      </section>

      <section aria-labelledby="icons" className="space-y-gutter-md">
        <h2 id="icons" className="text-title-md">
          Icon (Material Symbols Outlined)
        </h2>
        <ul className="flex flex-wrap gap-gutter-md">
          {ICONS.map((icon) => (
            <li key={icon} className="flex w-24 flex-col items-center gap-gutter-xs rounded-md border border-outline bg-surface p-gutter-sm">
              <span data-token={`icon-${icon}`} className="material-symbols-outlined text-[20px] text-on-surface" aria-hidden="true">
                {icon}
              </span>
              <span className="text-label-sm text-text-muted">{icon}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
