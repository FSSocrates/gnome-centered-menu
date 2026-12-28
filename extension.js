import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

export default class CenteredDateMenuExtension extends Extension {
    enable() {
        const dateMenu = Main.panel.statusArea.dateMenu;
        const boxPointer = dateMenu?.menu?._boxPointer;

        console.log('[Centered Date Menu] enable(): dateMenu=%s boxPointer=%s',
            Boolean(dateMenu), Boolean(boxPointer));

        if (!boxPointer) {
            console.error('[Centered Date Menu] Could not find the date menu BoxPointer');
            return;
        }

        this._boxPointer = boxPointer;
        this._originalReposition = boxPointer._reposition;

        if (typeof this._originalReposition !== 'function') {
            console.error('[Centered Date Menu] BoxPointer._reposition is not a function');
            return;
        }

        const originalReposition = this._originalReposition;

        boxPointer._reposition = function (allocationBox) {
            console.log('[Centered Date Menu] _reposition() called');
            originalReposition.call(this, allocationBox);

            const workArea = this._workArea;
            if (!workArea) {
                console.error('[Centered Date Menu] _workArea is unavailable');
                return;
            }

            const [, , naturalWidth] = this.get_preferred_size();
            const padding = this.get_theme_node().get_length('-arrow-rise');
            const minX = workArea.x + padding;
            const maxX = Math.max(minX, workArea.x + workArea.width - padding - naturalWidth);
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
                console.error('[Centered Date Menu] Could not transform centered stage coordinates to parent coordinates');
                return;
            }

            allocationBox.set_origin(Math.floor(x), allocationBox.y1);
            this.setArrowOrigin(naturalWidth / 2);

            console.log('[Centered Date Menu] centered: workAreaX=%d workAreaWidth=%d popupWidth=%d popupX=%d',
                workArea.x, workArea.width, naturalWidth, Math.floor(x));
        };

        boxPointer.queue_relayout();
        console.log('[Centered Date Menu] Installed BoxPointer._reposition override');
    }

    disable() {
        if (this._boxPointer && this._originalReposition) {
            this._boxPointer._reposition = this._originalReposition;
            this._boxPointer.queue_relayout();
        }

        this._boxPointer = null;
        this._originalReposition = null;
        console.log('[Centered Date Menu] disabled');
    }
}
