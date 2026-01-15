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
                    Updated: <t t-esc="daysSinceUpdate"/> days ago
                </span>
            </div>
        </div>
    `;
    
    static props = {
        ...standardFieldProps,
    };

    get isRotting() {
        return this.daysSinceUpdate > 5; // Поріг "застою" - 5 днів
    }

    get daysSinceUpdate() {
        // Отримуємо дату оновлення з запису (write_date)
        // Припускаємо, що поле write_date є у view
        const lastUpdateStr = this.props.record.data.write_date;
        if (!lastUpdateStr) return 0;
        
        const lastUpdate = new Date(lastUpdateStr);
        const now = new Date();
        const diffTime = Math.abs(now - lastUpdate);
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    }
}

// Реєстрація компонента для використання у views
registry.category("fields").add("rotting_indicator", {
    component: RottingRecordWidget,
});
