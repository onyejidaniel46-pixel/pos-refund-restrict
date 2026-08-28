{
    'name': 'POS Refund Restrict',
    'version': '17.0.1.0.0',
    'summary': 'Restrict refund button access to manager group in POS',
    'author': 'Onyeji Daniel',
    'website': 'https://bitlect.net',
    'category': 'Point of Sale',
    'depends': ['point_of_sale'],
    'data': [
        'security/pos_security.xml',
    ],
    'assets': {
        'point_of_sale._assets_pos': [
            'pos_refund_restrict/static/src/js/RefundRestriction.js',
            'pos_refund_restrict/static/src/js/TicketScreenRefundLock.js',
            'pos_refund_restrict/static/src/xml/refund_restriction.xml',
        ],
    },
    'images': [
        'static/description/icon.png',
        'static/description/images/denied.png',
        'static/description/images/ref button.png',
        'images/cover.png',
    ],
    'installable': True,
    'application': False,
    'auto_install': False,
}
