/** @odoo-module */
import { Component, xml } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { standardFieldProps } from "@web/views/fields/standard_field_props";

/**
 * RottingRecordWidget - Visual indicator for stale/outdated records
 *
 * Displays an alert when a record hasn't been updated within the threshold period.
 * Features:
 * - Progressive status levels (fresh, warning, critical)
 * - Animated pulse for attention
 * - Glassmorphism design
 * - Responsive layout
 *
 * Usage in view:
 * <field name="write_date" widget="rotting_indicator" options="{'threshold_days': 7}"/>
 */
export class RottingRecordWidget extends Component {
    static template = xml`
        <div class="o_rotting_widget bento-card transition-all animate-fade-in"
             t-att-class="statusClass"
             t-att-title="tooltipText">
            <div class="flex items-center justify-between gap-3 p-3">
                <!-- Icon & Status -->
                <div class="flex items-center gap-2">
                    <span class="text-lg" t-att-class="iconClass">
                        <t t-esc="statusIcon"/>
                    </span>
                    <div class="flex flex-col gap-1">
                        <span class="font-semibold text-sm" t-att-class="textClass">
                            <t t-esc="statusLabel"/>
                        </span>
                        <span class="text-xs text-gray-400">
                            Last updated: <t t-esc="formattedLastUpdate"/>
                        </span>
                    </div>
                </div>

                <!-- Days Badge -->
                <div class="badge rounded-full px-3 py-1" t-att-class="badgeClass">
                    <span class="font-bold text-xs">
                        <t t-esc="daysSinceUpdate"/> days
                    </span>
                </div>
            </div>

            <!-- Progress Bar (optional, for visual appeal) -->
            <div t-if="showProgressBar" class="progress" style="height: 3px; margin-top: -3px;">
                <div class="progress-bar"
                     t-att-style="'width: ' + progressPercentage + '%;'"
                     t-att-class="progressBarClass">
                </div>
            </div>
        </div>
    `;

    static props = {
        ...standardFieldProps,
    };

    /**
     * Get the number of days since last update
     * @returns {number} Days since update
     */
    get daysSinceUpdate() {
        try {
            const lastUpdateStr = this.props.record.data.write_date;
            if (!lastUpdateStr) return 0;

            const lastUpdate = new Date(lastUpdateStr);
            const now = new Date();

            // Validate date
            if (isNaN(lastUpdate.getTime())) {
                console.warn('[RottingWidget] Invalid date:', lastUpdateStr);
                return 0;
            }

            const diffTime = Math.abs(now - lastUpdate);
            return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        } catch (error) {
            console.error('[RottingWidget] Error calculating days:', error);
            return 0;
        }
    }

    /**
     * Get threshold from options or use default
     * @returns {number} Threshold in days
     */
    get thresholdDays() {
        return this.props.options?.threshold_days || 5;
    }

    /**
     * Get warning threshold (70% of critical threshold)
     * @returns {number} Warning threshold in days
     */
    get warningThreshold() {
        return Math.floor(this.thresholdDays * 0.7);
    }

    /**
     * Determine status level
     * @returns {string} 'fresh', 'warning', or 'critical'
     */
    get statusLevel() {
        const days = this.daysSinceUpdate;
        if (days >= this.thresholdDays) return 'critical';
        if (days >= this.warningThreshold) return 'warning';
        return 'fresh';
    }

    /**
     * Check if record is rotting (critical state)
     * @returns {boolean}
     */
    get isRotting() {
        return this.statusLevel === 'critical';
    }

    /**
     * Get status icon based on level
     * @returns {string} Emoji icon
     */
    get statusIcon() {
        const icons = {
            fresh: '✓',
            warning: '⏱',
            critical: '⚠️'
        };
        return icons[this.statusLevel] || '•';
    }

    /**
     * Get human-readable status label
     * @returns {string}
     */
    get statusLabel() {
        const labels = {
            fresh: 'Up to date',
            warning: 'Needs review soon',
            critical: 'Needs immediate attention'
        };
        return labels[this.statusLevel] || 'Unknown';
    }

    /**
     * Get CSS classes for container based on status
     * @returns {string}
     */
    get statusClass() {
        const classes = {
            fresh: 'bg-green-500/20 border-green-500/30',
            warning: 'bg-yellow-500/20 border-yellow-500/30',
            critical: 'bg-red-500/20 border-red-500/30'
        };
        return classes[this.statusLevel] || '';
    }

    /**
     * Get CSS classes for text based on status
     * @returns {string}
     */
    get textClass() {
        const classes = {
            fresh: 'text-green-400',
            warning: 'text-yellow-400',
            critical: 'text-red-400'
        };
        return classes[this.statusLevel] || 'text-gray-400';
    }

    /**
     * Get CSS classes for icon with animation
     * @returns {string}
     */
    get iconClass() {
        const baseClass = this.textClass;
        return this.isRotting ? `${baseClass} animate-pulse` : baseClass;
    }

    /**
     * Get CSS classes for badge
     * @returns {string}
     */
    get badgeClass() {
        const classes = {
            fresh: 'bg-green-500/30 text-green-400',
            warning: 'bg-yellow-500/30 text-yellow-400',
            critical: 'bg-red-500/30 text-red-400'
        };
        return classes[this.statusLevel] || 'bg-gray-800/40 text-gray-400';
    }

    /**
     * Get formatted last update date
     * @returns {string}
     */
    get formattedLastUpdate() {
        try {
            const lastUpdateStr = this.props.record.data.write_date;
            if (!lastUpdateStr) return 'Never';

            const date = new Date(lastUpdateStr);
            if (isNaN(date.getTime())) return 'Invalid date';

            // Format: "Jan 15, 2026"
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            });
        } catch (error) {
            console.error('[RottingWidget] Error formatting date:', error);
            return 'Error';
        }
    }

    /**
     * Get tooltip text
     * @returns {string}
     */
    get tooltipText() {
        return `This record was last updated ${this.daysSinceUpdate} days ago. ` +
               `Threshold: ${this.thresholdDays} days.`;
    }

    /**
     * Whether to show progress bar
     * @returns {boolean}
     */
    get showProgressBar() {
        return this.props.options?.show_progress !== false;
    }

    /**
     * Calculate progress percentage (inverse - more days = more "full")
     * @returns {number}
     */
    get progressPercentage() {
        const max = this.thresholdDays * 1.5; // Allow overflow
        const percentage = Math.min((this.daysSinceUpdate / max) * 100, 100);
        return Math.round(percentage);
    }

    /**
     * Get progress bar color class
     * @returns {string}
     */
    get progressBarClass() {
        const classes = {
            fresh: 'bg-green-400',
            warning: 'bg-yellow-400',
            critical: 'bg-red-400'
        };
        return classes[this.statusLevel] || 'bg-gray-400';
    }
}

// Register the widget for use in views
registry.category("fields").add("rotting_indicator", {
    component: RottingRecordWidget,
    supportedTypes: ["datetime"],
});
