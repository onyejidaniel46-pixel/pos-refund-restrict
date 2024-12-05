from odoo import models, api, _
from odoo.exceptions import ValidationError

class PosOrder(models.Model):
    _inherit = 'pos.order'

    @api.model
    def refund(self):
        if not self.env.user.has_group('pos_refund_restrict.group_pos_refund_manager'):
            raise ValidationError(_("You do not have the rights to access the refund functionality."))
        return super(PosOrder, self).refund()
