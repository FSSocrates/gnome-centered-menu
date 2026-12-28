# Centered Menu

A GNOME Shell extension that centers selected popups horizontally within their monitor's work area.

## Features

- Independently center the date menu and Quick Settings popup.
- Works with GNOME's standard popup menus and the Quick Settings popup used by [Unified Panel](https://github.com/Aleixenandros/unified-panel).
- Keep panel buttons in their original positions.
- Preserve GNOME Shell's normal vertical placement, popup dimensions, and menu behavior.
- Keep centered popups within the monitor work area.

## Preferences

Open the extension preferences to control each popup independently:

- **Center date menu** — centers the calendar and notification popup opened from the clock.
- **Center Quick Settings menu** — centers the Quick Settings popup, including the popup used by Unified Panel.

Both options are enabled by default. Changes apply immediately.

## Installation

Clone this repository:

```bash
git clone https://github.com/FSSocrates/gnome-centered-menu.git
cd gnome-centered-menu
```

Install it for the current user:

```bash
UUID="centered-menu@fssocrates.github.io"
EXT_DIR="$HOME/.local/share/gnome-shell/extensions/$UUID"

mkdir -p "$EXT_DIR/schemas"
cp extension.js prefs.js metadata.json "$EXT_DIR/"
cp schemas/org.gnome.shell.extensions.centered-menu.gschema.xml "$EXT_DIR/schemas/"
glib-compile-schemas "$EXT_DIR/schemas"
gnome-extensions enable "$UUID"
```

Open preferences with:

```bash
gnome-extensions prefs centered-menu@fssocrates.github.io
```

If you are upgrading from the previous UUID (`centered-date-menu@fssocrates.github.io`), disable the old extension and install this one under its new UUID. The new settings schema uses a new ID, so its preferences start at their defaults.

On Wayland, log out and back in after installing or updating extension code. Preference changes themselves apply immediately.

## About

Centered Menu is a small GNOME Shell extension focused on popup positioning. It does not replace GNOME's menus or alter the panel layout; it adjusts the horizontal position of the selected popup while leaving GNOME responsible for its content, behavior, and vertical placement.

The extension currently uses GNOME Shell's internal `BoxPointer._reposition()` method. Because this is a private implementation detail, compatibility may require updates as GNOME Shell evolves.

## Compatibility

- GNOME Shell 46 and 51
- GJS
- Libadwaita preferences
- MIT license

## License

MIT. See [LICENSE](LICENSE).
