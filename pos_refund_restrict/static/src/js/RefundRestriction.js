/** @odoo-module */

import { RefundButton } from "@point_of_sale/app/screens/product_screen/control_buttons/refund_button/refund_button";
import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";
import { _t } from "@web/core/l10n/translation";
import { patch } from "@web/core/utils/patch";
import { useService } from "@web/core/utils/hooks";

const REFUND_MANAGER_GROUP = "pos_refund_restrict.group_pos_refund_manager";

patch(RefundButton.prototype, {
    setup() {
        super.setup();
        this.orm = useService("orm");
    },

    async click() {
        const hasManagerAccess = await this.orm.call("res.users", "has_group", [
            REFUND_MANAGER_GROUP,
        ]);
        if (!hasManagerAccess) {
            this.env.services.popup.add(ErrorPopup, {
                title: _t("Access Denied"),
                body: _t("You do not have the rights to access the refund functionality."),
            });
            return;
        }
        return super.click();
    },
});
