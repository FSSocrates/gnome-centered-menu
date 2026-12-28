import Adw from 'gi://Adw';
import {ExtensionPreferences} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class CenteredDateMenuPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();

        const page = new Adw.PreferencesPage({
            title: 'Positioning',
            icon_name: 'view-grid-symbolic',
        });

        const group = new Adw.PreferencesGroup({
            title: 'Center popups',
            description: 'Choose which GNOME popups should be centered horizontally on their monitor.',
        });

        const dateMenuRow = new Adw.SwitchRow({
            title: 'Center date menu',
            subtitle: 'Center the calendar and notification popup opened from the clock.',
        });
        dateMenuRow.set_active(settings.get_boolean('center-date-menu'));
        dateMenuRow.connect('notify::active', () => {
            settings.set_boolean('center-date-menu', dateMenuRow.get_active());
        });

        const quickSettingsRow = new Adw.SwitchRow({
            title: 'Center Quick Settings menu',
            subtitle: 'Center the Quick Settings popup, including the popup used by Unified Panel.',
        });
        quickSettingsRow.set_active(settings.get_boolean('center-quick-settings'));
        quickSettingsRow.connect('notify::active', () => {
            settings.set_boolean('center-quick-settings', quickSettingsRow.get_active());
        });

        group.add(dateMenuRow);
        group.add(quickSettingsRow);
        page.add(group);
        window.add(page);
    }
}
