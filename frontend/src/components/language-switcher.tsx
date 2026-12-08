import { DropdownMenu } from "radix-ui";
import { useTranslation } from "react-i18next";
import { setLanguage } from "@/i18n";
import {
  LANGUAGES,
  toSupportedLanguage,
  type Language,
} from "@/i18n/languages";

// Language switcher (F43, GD-71). Spec: docs/06-design/DESIGN.md §10.
export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const current = toSupportedLanguage(i18n.resolvedLanguage);
  const currentName =
    LANGUAGES.find((language) => language.code === current)?.name ?? "";

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label={t("language.triggerLabel", { name: currentName })}
        className="inline-flex h-11 items-center gap-gutter-xs rounded-sm px-gutter-sm text-label-lg text-text-muted transition-colors hover:bg-surface-subtle hover:text-on-surface data-[state=open]:bg-surface-subtle data-[state=open]:text-on-surface sm:h-8"
      >
        <span
          className="material-symbols-outlined text-[18px]"
          aria-hidden="true"
        >
          language
        </span>
        <span lang={current}>{currentName}</span>
        <span
          className="material-symbols-outlined text-[18px]"
          aria-hidden="true"
        >
          expand_more
        </span>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={4}
          collisionPadding={8}
          className="z-50 min-w-45 origin-(--radix-dropdown-menu-content-transform-origin) rounded-md border border-outline bg-surface p-gutter-xs shadow-overlay data-[state=closed]:animate-surface-exit data-[state=open]:animate-surface-enter"
        >
          <DropdownMenu.RadioGroup
            value={current}
            onValueChange={(value) => void setLanguage(value as Language)}
          >
            {LANGUAGES.map((language) => (
              <DropdownMenu.RadioItem
                key={language.code}
                value={language.code}
                lang={language.code}
                className="flex h-11 cursor-pointer items-center gap-gutter-sm rounded-sm pr-gutter-md pl-gutter-sm text-body-md text-on-surface outline-none select-none data-highlighted:bg-surface-subtle sm:h-9"
              >
                <span className="flex size-4.5px items-center justify-center">
                  <DropdownMenu.ItemIndicator>
                    <span
                      className="material-symbols-outlined text-[18px] text-primary"
                      aria-hidden="true"
                    >
                      check
                    </span>
                  </DropdownMenu.ItemIndicator>
                </span>
                {language.name}
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
