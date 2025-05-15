odoo.define('pos_refund_restrict.TicketScreenRefundLock', function (require) {
    'use strict';

    const TicketScreen = require('point_of_sale.TicketScreen');
    const Registries = require('point_of_sale.Registries');
    const rpc = require('web.rpc');
    const { Gui } = require('point_of_sale.Gui');

    const TicketScreenRefundLock = (TicketScreen) =>
        class extends TicketScreen {
            async setup() {
                await super.setup();
                this.hasManagerAccess = false;
                await this._checkRefundAccess();
                this.env.pos.on('change:cashier', this._checkRefundAccess, this);
            }

            async _checkRefundAccess() {
                try {
                    const result = await rpc.query({
                        model: 'res.users',
                        method: 'has_group',
                        args: ['pos_refund_restrict.group_pos_refund_manager'],
                    }, { shadow: true });
                    this.hasManagerAccess = result;
                } catch (error) {
                    this.hasManagerAccess = false;
                }
            }

            async mounted() {
                await super.mounted();
                this._lockRefundButtonIfNeeded();
            }

            async render() {
                await super.render();
                this._lockRefundButtonIfNeeded();
            }

            _lockRefundButtonIfNeeded() {
                if (!this.el) return; // <-- Add this line
                // Find the Refund button inside .actionpad
                const actionpad = this.el.querySelector('.actionpad');
                if (!actionpad) return;
                const refundButton = Array.from(actionpad.querySelectorAll('button')).find(
                    btn => btn.textContent.trim().includes('Refund')
                );
                if (refundButton) {
                    // Remove any previous lock
                    const prevLock = refundButton.querySelector('.fa-lock');
                    if (prevLock) prevLock.remove();

                    if (!this.hasManagerAccess) {
                        refundButton.classList.add('readonly');
                        // Add lock icon after the text
                        const lockIcon = document.createElement('i');
                        lockIcon.className = 'fa fa-lock';
                        lockIcon.style.marginLeft = '8px';
                        refundButton.appendChild(lockIcon);

                        // Prevent click
                        refundButton.onclick = async (ev) => {
                            ev.stopPropagation();
                            ev.preventDefault();
                            await Gui.showPopup('ErrorPopup', {
                                title: 'Access Denied',
                                body: 'You do not have the rights to access the refund functionality.',
                            });
                        };
                    } else {
                        refundButton.classList.remove('readonly');
                        refundButton.onclick = null; // This restores the default behavior if no other handler is set.
                    }
                }
            }

            async _onDoRefund() {
                if (!this.hasManagerAccess) {
                    await Gui.showPopup('ErrorPopup', {
                        title: 'Access Denied',
                        body: 'You do not have the rights to access the refund functionality.',
                    });
                    return;
                }
                await super._onDoRefund();
            }
        };

    Registries.Component.extend(TicketScreen, TicketScreenRefundLock);

    return TicketScreenRefundLock;
});