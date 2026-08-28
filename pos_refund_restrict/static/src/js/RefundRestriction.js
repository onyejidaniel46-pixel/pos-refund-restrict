/** @odoo-module */

import { RefundButton } from "@point_of_sale/app/screens/product_screen/control_buttons/refund_button/refund_button";
import { ActionpadWidget } from "@point_of_sale/app/screens/product_screen/action_pad/action_pad";
import { ErrorPopup } from "@point_of_sale/app/errors/popups/error_popup";
import { _t } from "@web/core/l10n/translation";
import { patch } from "@web/core/utils/patch";
import { useService } from "@web/core/utils/hooks";
import { onWillStart, useState } from "@odoo/owl";

const REFUND_MANAGER_GROUP = "pos_refund_restrict.group_pos_refund_manager";

patch(RefundButton.prototype, {
    setup() {
        super.setup();
        this.orm = useService("orm");
        this.refundAccess = useState({ hasManagerAccess: false });
        onWillStart(async () => {
            this.refundAccess.hasManagerAccess = await this.orm.call("res.users", "has_group", [
                REFUND_MANAGER_GROUP,
            ]);
        });
    },

    async click() {
        if (!this.refundAccess.hasManagerAccess) {
            this.env.services.popup.add(ErrorPopup, {
                title: _t("Access Denied"),
                body: _t("You do not have the rights to access the refund functionality."),
            });
            return;
        }
        return super.click();
    },
});

patch(ActionpadWidget.prototype, {
    setup() {
        super.setup();
        this.orm = useService("orm");
        this.refundAccess = useState({ hasManagerAccess: false });
        onWillStart(async () => {
            if (this.props.actionType === "refund") {
                this.refundAccess.hasManagerAccess = await this.orm.call(
                    "res.users",
                    "has_group",
                    [REFUND_MANAGER_GROUP]
                );
            }
        });
    },
});
