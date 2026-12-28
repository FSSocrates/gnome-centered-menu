# Centered Date Menu

A GNOME Shell extension that independently centers the date menu and Quick Settings popups horizontally within their monitor's work area.

## Compatibility

- GNOME Shell 46
- GNOME Shell 51
- JavaScript (GJS)
- MIT license

## Preferences

Open the extension preferences to control the two popup types independently:

- **Center date menu** — centers the standard calendar and notification popup opened from the clock.
- **Center Quick Settings menu** — centers the Quick Settings popup. This also handles the popup used by [Unified Panel](https://github.com/Aleixenandros/unified-panel), which redirects the clock to the Quick Settings menu.

Both options are enabled by default. Changes apply immediately.

## Behavior

- Centers each enabled popup horizontally within its monitor's work area.
- Leaves panel buttons in their original positions.
- Preserves GNOME Shell's normal vertical placement, popup dimensions, animations, and menu behavior.
- Keeps each popup within the monitor work area.
- Centers the popup arrow beneath the popup; the arrow no longer points to its original trigger.

## Installation

Clone this repository:

```bash
git clone https://github.com/FSSocrates/gnome-centered-date-menu.git
cd gnome-centered-date-menu
```

Install it for the current user:

```bash
EXT_DIR="$HOME/.local/share/gnome-shell/extensions/centered-date-menu@fssocrates.github.io"
mkdir -p "$EXT_DIR"
cp extension.js prefs.js metadata.json "$EXT_DIR/"
mkdir -p "$EXT_DIR/schemas"
cp schemas/org.gnome.shell.extensions.centered-date-menu.gschema.xml "$EXT_DIR/schemas/"
glib-compile-schemas "$EXT_DIR/schemas"
gnome-extensions enable centered-date-menu@fssocrates.github.io
```

Open preferences with:

```bash
gnome-extensions prefs centered-date-menu@fssocrates.github.io
```

On Wayland, log out and back in after installing or updating extension code. Preference changes themselves apply immediately.

## Development

The extension temporarily overrides the private `BoxPointer._reposition()` method on the selected popup objects and restores the original methods when disabled or when a preference is switched off. This relies on GNOME Shell implementation details and may need adjustment for other Shell versions.

## License

MIT. See [LICENSE](LICENSE).
