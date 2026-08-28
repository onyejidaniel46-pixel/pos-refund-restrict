/** @odoo-module */

import { TicketScreen } from "@point_of_sale/app/screens/ticket_screen/ticket_screen";
import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";
import { _t } from "@web/core/l10n/translation";
import { patch } from "@web/core/utils/patch";
import { useService } from "@web/core/utils/hooks";

const REFUND_MANAGER_GROUP = "pos_refund_restrict.group_pos_refund_manager";

patch(TicketScreen.prototype, {
    setup() {
        super.setup();
        this.orm = useService("orm");
    },

    async onDoRefund() {
        const hasManagerAccess = await this.orm.call("res.users", "has_group", [
            REFUND_MANAGER_GROUP,
        ]);
        if (!hasManagerAccess) {
            this.popup.add(ErrorPopup, {
                title: _t("Access Denied"),
                body: _t("You do not have the rights to access the refund functionality."),
            });
            return;
        }
        return super.onDoRefund();
    },
});