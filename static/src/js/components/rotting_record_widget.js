/** @odoo-module */
import { Component, xml } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { standardFieldProps } from "@web/views/fields/standard_field_props";

export class RottingRecordWidget extends Component {
    static template = xml`
        <div class="o_rotting_widget rounded-xl p-2 border border-white/10 backdrop-blur-md"
             t-att-class="isRotting ? 'bg-red-500/20' : 'bg-gray-800/40'">
            <div class="flex items-center gap-2">
                <span t-if="isRotting" class="text-red-400 font-bold animate-pulse">
                    ⚠️ Needs Attention
                </span>
                <span class="text-xs text-gray-400">
                    <t t-if="daysSinceUpdate !== null">
                        Updated: <t t-esc="daysSinceUpdate"/> days ago
                    </t>
                    <t t-else="">
                        Updated: Unknown
                    </t>
                </span>
            </div>
        </div>
    `;
    
    static props = {
        ...standardFieldProps,
    };

    get isRotting() {
        const days = this.daysSinceUpdate;
        return days !== null && days > 5; // Поріг "застою" - 5 днів
    }

    get daysSinceUpdate() {
        try {
            // Отримуємо дату оновлення з запису (write_date)
            // Припускаємо, що поле write_date є у view
            if (!this.props.record || !this.props.record.data) {
                return null;
            }

            const lastUpdateStr = this.props.record.data.write_date;
            if (!lastUpdateStr) {
                return null; // Return null instead of 0 to indicate missing data
            }

            const lastUpdate = new Date(lastUpdateStr);

            // Validate the date is valid
            if (isNaN(lastUpdate.getTime())) {
                console.warn(`Invalid date format in rotting widget: ${lastUpdateStr}`);
                return null;
            }

            const now = new Date();
            const diffTime = now - lastUpdate; // Removed unnecessary Math.abs()

            // Handle future dates gracefully
            if (diffTime < 0) {
                console.warn(`Future date detected in rotting widget: ${lastUpdateStr}`);
                return 0;
            }

            return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        } catch (error) {
            console.error('Error calculating days since update:', error);
            return null;
        }
    }
}

// Реєстрація компонента для використання у views
registry.category("fields").add("rotting_indicator", {
    component: RottingRecordWidget,
});
