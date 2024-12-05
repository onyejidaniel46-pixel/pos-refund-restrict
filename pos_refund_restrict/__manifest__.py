{
    'name': 'POS Refund Restrict',
    'version': '1.0',
    'summary': 'Restrict refund button access to manager group in POS',
    'author': 'Ohia Ikenna MarkHenry',
    'website': 'https://bitlect.net',
    'price': 30,
    'currency': 'USD',
    'category': 'Point of Sale',
    'depends': ['point_of_sale'],
    'data': [
        'security/pos_security.xml',
    ],
    'assets': {
        'point_of_sale.assets': [
            'pos_refund_restrict/static/src/js/RefundRestriction.js',
        ],
    },
    'images':['images/denied.png','images/ref button.png','images/refund.png'],
    'installable': True,
    'application': False,
    'auto_install': False,
}
