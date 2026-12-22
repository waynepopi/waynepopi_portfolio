import { useEffect, useRef, useState } from "react";
import { Check, Menu, Monitor, Moon, Sun, X } from "lucide-react";
import * as MenuUI from "@radix-ui/react-dropdown-menu";
import { currentAppearance, setAppearance, type Appearance } from "@/lib/theme";
import { profile, sections } from "@/lib/portfolio";
import { Monogram, WhatsAppIcon } from "./Brand";

const themes = [
  { value: "system", label: "Use browser theme", Icon: Monitor },
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
] as const;

function ThemeMenu() {
  const [mode, setMode] = useState(currentAppearance);
  const selected = themes.find(item => item.value === mode)!;
  function choose(value: Appearance) {
    setAppearance(value);
    setMode(value);
  }

  return (
    <MenuUI.Root modal={false}>
      <MenuUI.Trigger className="icon-button theme" title="Change theme" aria-label={"Theme, " + selected.label}>
        <selected.Icon aria-hidden="true" />
      </MenuUI.Trigger>
      <MenuUI.Portal>
        <MenuUI.Content className="theme-menu" aria-label="Appearance" align="end" sideOffset={9} collisionPadding={12}>
          <MenuUI.RadioGroup value={mode} onValueChange={choose}>
            {themes.map(({ value, label, Icon }) => (
              <MenuUI.RadioItem className="theme-option" key={value} value={value}>
                <Icon size={17} aria-hidden="true" />{label}
                <MenuUI.ItemIndicator><Check size={17} aria-hidden="true" /></MenuUI.ItemIndicator>
              </MenuUI.RadioItem>
            ))}
          </MenuUI.RadioGroup>
        </MenuUI.Content>
      </MenuUI.Portal>
    </MenuUI.Root>
  );
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string>("home");
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = sections.map(id => document.getElementById(id)!);
    function updateSection() {
      const marker = (header.current?.offsetHeight ?? 0) + 0.2 * window.innerHeight;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let active = targets[0];
      for (const section of targets) {
        if (section.getBoundingClientRect().top <= marker) active = section;
      }
      setCurrent(atEnd ? "contact" : active.id);
    }
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="header" ref={header} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="shell header-inner">
        <a href="#home" className="wordmark" aria-label="Wayne Popi home" onClick={() => setOpen(false)}>
          <Monogram />
        </a>
        <div className="header-actions">
          <ThemeMenu />
          <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="button talk"
            aria-label="Let&rsquo;s talk on WhatsApp" title="Chat with Wayne on WhatsApp" onClick={() => setOpen(false)}>
            Let’s talk <WhatsAppIcon />
          </a>
          <button className="icon-button menu-toggle" ref={toggle} onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="main-nav">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="main-nav" aria-label="Main" className={open ? "expanded" : undefined}>
          {sections.map(id => (
            <a key={id} href={"#" + id} aria-current={current === id ? "location" : undefined}
              onClick={() => setOpen(false)}>
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
