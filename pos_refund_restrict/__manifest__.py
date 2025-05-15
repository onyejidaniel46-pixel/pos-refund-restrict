{
    'name': 'POS Refund Restrict',
    'version': '1.0',
    'summary': 'Restrict refund button access to manager group in POS',
    'author': 'Ohia Ikenna MarkHenry',
    'website': 'https://bitlect.net',
    'price': 23.99,
    'currency': 'USD',
    'category': 'Point of Sale',
    'depends': ['point_of_sale'],
    'data': [
        'security/pos_security.xml',
    ],
    'assets': {
        'point_of_sale.assets': [
            'pos_refund_restrict/static/src/js/RefundRestriction.js',
            'pos_refund_restrict/static/src/js/TicketScreenRefundLock.js',
        ],
    },
    'images':['static/description/images/denied.png','static/description/images/ref button.png','images/cover.png',],
    'installable': True,
    'application': False,
    'auto_install': False,
}
