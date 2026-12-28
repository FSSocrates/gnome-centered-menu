# Centered Date Menu

A GNOME Shell extension that centers the date and calendar popup horizontally within its monitor's work area, independently of the panel clock position.

## Compatibility

- GNOME Shell 46
- GNOME Shell 51
- JavaScript (GJS)
- MIT license

## Behavior

- Centers the date menu popup horizontally on the monitor containing the panel clock.
- Leaves the clock button in its original panel position.
- Preserves GNOME Shell's normal vertical placement, popup dimensions, animations, and menu behavior.
- Keeps the popup within the monitor work area.
- Centers the popup arrow beneath the popup; the arrow no longer points to the clock.

## Installation

Clone this repository:

```bash
git clone https://github.com/FSSocrates/gnome-centered-date-menu.git
cd gnome-centered-date-menu
```

Install it for the current user:

```bash
mkdir -p ~/.local/share/gnome-shell/extensions/centered-date-menu@fssocrates.github.io
cp extension.js metadata.json ~/.local/share/gnome-shell/extensions/centered-date-menu@fssocrates.github.io/
```

Then enable it:

```bash
gnome-extensions enable centered-date-menu@fssocrates.github.io
```

On Xorg, log out and back in if the extension does not appear. On Wayland, use GNOME's supported extension reload/session workflow; restarting GNOME Shell generally requires logging out.

## Development

The extension temporarily overrides the date menu's private `BoxPointer._reposition()` method and restores the original method when disabled. This relies on a GNOME Shell implementation detail and may need adjustment for other Shell versions. The `_reposition(allocationBox)` signature and positioning fields were checked against GNOME Shell 46 and 51 source; runtime testing is still required on each version.

## License

MIT. See [LICENSE](LICENSE).
