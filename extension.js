import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

export default class CenteredDateMenuExtension extends Extension {
    enable() {
        const dateMenu = Main.panel.statusArea.dateMenu;
        const boxPointer = dateMenu?.menu?._boxPointer;

        if (!boxPointer) {
            console.error('[Centered Date Menu] Could not find the date menu BoxPointer');
            return;
        }

        this._boxPointer = boxPointer;
        this._originalReposition = boxPointer._reposition;

        const originalReposition = this._originalReposition;

        boxPointer._reposition = function (allocationBox) {
            originalReposition.call(this, allocationBox);

            const workArea = this._workArea;
            if (!workArea)
                return;

            const [, , naturalWidth] = this.get_preferred_size();
            const padding = this.get_theme_node().get_length('-arrow-rise');

            // Center the popup in the source actor's monitor work area.
            // Clamp it to the work area so it remains fully visible.
            const minX = workArea.x + padding;
            const maxX = Math.max(minX, workArea.x + workArea.width - padding - naturalWidth);
            const centeredX = Math.clamp(
                workArea.x + (workArea.width - naturalWidth) / 2,
                minX,
                maxX
            );

            // Convert the centered stage coordinate into the popup parent's
            // coordinate space, as GNOME Shell does in its own positioning code.
            let parent = this.get_parent();
            let success = false;
            let x = 0;
            let y = 0;

            while (!success && parent) {
                [success, x, y] = parent.transform_stage_point(centeredX, workArea.y);
                parent = parent.get_parent();
            }

            if (!success)
                return;

            allocationBox.set_origin(Math.floor(x), allocationBox.y1);

            // Keep the arrow centered on the popup rather than pointing at
            // the clock, whose position is intentionally independent.
            this.setArrowOrigin(naturalWidth / 2);
        };

        boxPointer.queue_relayout();
    }

    disable() {
        if (this._boxPointer && this._originalReposition) {
            this._boxPointer._reposition = this._originalReposition;
            this._boxPointer.queue_relayout();
        }

        this._boxPointer = null;
        this._originalReposition = null;
    }
}
