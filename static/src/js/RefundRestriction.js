odoo.define('pos_refund_restrict.RefundButton', function (require) {
    'use strict';

    const RefundButton = require('point_of_sale.RefundButton');
    const Registries = require('point_of_sale.Registries');
    const rpc = require('web.rpc');
    const { Gui } = require('point_of_sale.Gui');

    const PosRefundButton = RefundButton => class extends RefundButton {
        setup() {
            super.setup();
            this.hasManagerAccess = false;
            this.env.pos.on('change:cashier', this._onCashierChange, this);
        }

        async _onCashierChange() {
            console.log('POS Refund: Cashier changed, checking access...');
            try {
                const result = await rpc.query({
                    model: 'res.users',
                    method: 'has_group',
                    args: ['pos_refund_restrict.group_pos_refund_manager'],
                }, {
                    shadow: true
                });
                this.hasManagerAccess = result;
                console.log('POS Refund: Access check complete:', this.hasManagerAccess);
                
                if (this.el) {
                    if (!this.hasManagerAccess) {
                        this.el.classList.add('readonly');
                        if (!this.el.querySelector('.fa-lock')) {
                            const lockIcon = document.createElement('i');
                            lockIcon.className = 'fa fa-lock';
                            this.el.appendChild(lockIcon);
                        }
                    } else {
                        this.el.classList.remove('readonly');
                        const lockIcon = this.el.querySelector('.fa-lock');
                        if (lockIcon) {
                            lockIcon.remove();
                        }
                    }
                }
            } catch (error) {
                console.log('POS Refund: Access check failed:', error);
                this.hasManagerAccess = false;
            }
        }

        async _onClick() {
            console.log('POS Refund: Button clicked, access:', this.hasManagerAccess);
            if (!this.hasManagerAccess) {
                Gui.showPopup('ErrorPopup', {
                    title: 'Access Denied',
                    body: 'You do not have the rights to access the refund functionality.',
                });
                return;
            }
            await super._onClick();
        }
    };

    Registries.Component.extend(RefundButton, PosRefundButton);

    return PosRefundButton;
});
