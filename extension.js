import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

const DATE_MENU_KEY = 'center-date-menu';
const QUICK_SETTINGS_KEY = 'center-quick-settings';

export default class CenteredDateMenuExtension extends Extension {
    enable() {
        this._settings = this.getSettings();
        this._patches = new Map();

        this._settingsChangedId = this._settings.connect('changed', () => {
            this._syncPatches();
        });

        this._syncPatches();
    }

    _getTargets() {
        const statusArea = Main.panel.statusArea;

        return [
            {
                key: DATE_MENU_KEY,
                boxPointer: statusArea.dateMenu?.menu?._boxPointer,
            },
            {
                key: QUICK_SETTINGS_KEY,
                boxPointer: statusArea.quickSettings?.menu?._boxPointer,
            },
        ];
    }

    _syncPatches() {
        const targets = this._getTargets();
        const desired = new Map();

        for (const {key, boxPointer} of targets) {
            if (!boxPointer)
                continue;

            const shouldCenter = this._settings.get_boolean(key);
            desired.set(boxPointer, (desired.get(boxPointer) ?? false) || shouldCenter);
        }

        // Remove overrides that are no longer enabled.
        for (const [boxPointer, originalReposition] of this._patches) {
            if (desired.get(boxPointer))
                continue;

            boxPointer._reposition = originalReposition;
            boxPointer.queue_relayout();
            this._patches.delete(boxPointer);
        }

        // Install overrides for enabled popup types.
        for (const [boxPointer, shouldCenter] of desired) {
            if (!shouldCenter || this._patches.has(boxPointer))
                continue;

            const originalReposition = boxPointer._reposition;

            if (typeof originalReposition !== 'function') {
                console.error('[Centered Date Menu] BoxPointer._reposition is unavailable');
                continue;
            }

            this._patches.set(boxPointer, originalReposition);

            boxPointer._reposition = function (allocationBox) {
                originalReposition.call(this, allocationBox);

                const workArea = this._workArea;
                if (!workArea)
                    return;

                const [, , naturalWidth] = this.get_preferred_size();
                const padding = this.get_theme_node().get_length('-arrow-rise');
                const minX = workArea.x + padding;
                const maxX = Math.max(
                    minX,
                    workArea.x + workArea.width - padding - naturalWidth
                );
                const centeredX = Math.clamp(
                    workArea.x + (workArea.width - naturalWidth) / 2,
                    minX,
                    maxX
                );

                let parent = this.get_parent();
                let success = false;
                let x = 0;
                let y = 0;

                while (!success && parent) {
                    [success, x, y] = parent.transform_stage_point(centeredX, workArea.y);
                    if (!success)
                        parent = parent.get_parent();
                }

                if (!success) {
                    console.error(
                        '[Centered Date Menu] Could not transform centered stage coordinates'
                    );
                    return;
                }

                allocationBox.set_origin(Math.floor(x), allocationBox.y1);
                this.setArrowOrigin(naturalWidth / 2);
            };

            boxPointer.queue_relayout();
        }
    }

    disable() {
        if (this._settings && this._settingsChangedId) {
            this._settings.disconnect(this._settingsChangedId);
            this._settingsChangedId = null;
        }

        if (this._patches) {
            for (const [boxPointer, originalReposition] of this._patches) {
                boxPointer._reposition = originalReposition;
                boxPointer.queue_relayout();
            }

            this._patches.clear();
            this._patches = null;
        }

        this._settings = null;
    }
}
