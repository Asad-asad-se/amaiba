import { rs } from './price'
import { waDisplay } from './config'

// Default policy text. The shop owner can replace any of these from Admin > Settings.
export const policyPages = (s) => ({
  shipping: {
    title: 'Shipping and Delivery', desc: 'Shipping and delivery information for Amaiba Collection: cash on delivery across Punjab and Islamabad, secure shipping, delivery time and charges.',
    sections: [
      { h: 'Where we deliver', p: ['We deliver all over Punjab and Islamabad, including Lahore, Rawalpindi, Faisalabad, Multan, Gujranwala, Sialkot, Bahawalpur, Sargodha and Layyah.'] },
      { h: 'Delivery time', p: [`Orders arrive in ${s.deliveryDays} after confirmation. During sales and festive seasons it may take a little longer, and we will keep you updated on WhatsApp.`] },
      { h: 'Delivery charges', p: [`Delivery is ${rs(s.deliveryCharge)} on orders below ${rs(s.freeAbove)}. Orders of ${rs(s.freeAbove)} and above get free delivery.`] },
      { h: 'Secure shipping', p: ['Every parcel is packed carefully and sent through trusted courier services. Once your order is dispatched we share the tracking details with you on WhatsApp.'] },
      { h: 'Cash on delivery', p: ['Pay only when your parcel reaches you. You are allowed to open the parcel and check your suit before paying the rider.'] },
    ],
  },
  returns: {
    title: 'Return and Refund Policy', desc: 'Amaiba Collection refund policy: cash on delivery, open parcel before paying, refund requests accepted within 15 days.',
    sections: [
      { h: 'Open parcel on delivery', p: ['Because every order is cash on delivery, you can open the parcel and check your suit in front of the rider before you pay.'] },
      { h: '15-day refund', p: ['Refund requests are accepted within 15 days of delivery. Message us on WhatsApp with your order number and the reason so we can start the process.'] },
      { h: 'Conditions', p: ['The suit must be unwashed, unworn and in its original condition and packaging.', 'If you received a wrong or damaged item, please send clear photos or an unboxing video along with your request.'] },
      { h: 'How refunds are paid', p: ['After we receive and check the returned item, your refund is sent to your JazzCash, EasyPaisa or bank account. We will confirm the timing with you on WhatsApp.'] },
      { h: 'Return shipping', p: ['Returned items are sent back by the customer at their own cost. We will give you the address to send the parcel to.'] },
    ],
  },
  exchange: {
    title: 'Exchange Policy', desc: 'Exchange policy for Amaiba Collection suits. Exchanges are allowed within 15 days.',
    sections: [
      { h: 'Exchanges are welcome', p: ['If the size or style is not right, you can exchange your suit within 15 days of delivery, subject to stock availability.'] },
      { h: 'How to exchange', p: ['Message us on WhatsApp with your order number and the suit you would like instead.', 'Send the original item back to us at your own cost, unwashed and in its original condition. We will dispatch your replacement after it reaches us.'] },
    ],
  },
  privacy: {
    title: 'Privacy Policy', desc: 'How Amaiba Collection collects, uses and protects your personal information.',
    sections: [
      { h: 'What we collect', p: ['When you place an order we collect your name, phone number, city, delivery address and any notes you add. If you pay in advance, we may also receive your payment screenshot.'] },
      { h: 'How we use it', p: ['We use your details only to confirm, pack, deliver and support your order, and to contact you about it on WhatsApp or by phone.'] },
      { h: 'Sharing', p: ['We share your name, phone number and address with our courier partner only to deliver your parcel. We do not sell your information.'] },
      { h: 'Cookies and analytics', p: ['We use basic cookies and analytics tools to understand how the website is used and to improve it.'] },
      { h: 'Your choices', p: [`You can ask us to correct or delete your information at any time by messaging us on WhatsApp ${waDisplay(s.whatsapp)} or emailing ${s.email}.`] },
    ],
  },
  terms: {
    title: 'Terms and Conditions', desc: 'Terms and conditions for shopping at Amaiba Collection.',
    sections: [
      { h: 'Orders', p: ['By placing an order you confirm that the information you provide is correct. We may contact you to confirm an order before dispatch and may cancel orders that cannot be fulfilled.'] },
      { h: 'Prices', p: ['All prices are in Pakistani rupees. Sale prices apply for the period shown on the website and may change without notice.'] },
      { h: 'Product colors', p: ['We try to show colors accurately, but they may look slightly different depending on your screen and lighting.'] },
      { h: 'Payment', p: ['We accept cash on delivery. Advance payment is optional and the details are shared at checkout or on WhatsApp.'] },
      { h: 'Returns and exchanges', p: ['Refunds and exchanges follow our Return and Refund Policy and Exchange Policy.'] },
      { h: 'Contact', p: [`Questions about these terms can be sent to ${s.email} or WhatsApp ${waDisplay(s.whatsapp)}.`] },
    ],
  },
})

export const faqs = (s) => [
  ['Do you offer cash on delivery? (COD available hai?)', `Yes. Cash on delivery is available all over Punjab and Islamabad. You can open the parcel and check your suit before paying.`],
  ['How long does delivery take?', `Delivery takes ${s.deliveryDays} after your order is confirmed.`],
  ['What are the delivery charges? (Delivery charges kitne hain?)', `Delivery is ${rs(s.deliveryCharge)} for orders below ${rs(s.freeAbove)}, and free for orders of ${rs(s.freeAbove)} and above.`],
  ['Can I return or get a refund? (Refund milta hai?)', 'Yes. Refund requests are accepted within 15 days of delivery. Please see our Return and Refund Policy for the conditions.'],
  ['Can I exchange my suit?', 'Yes, exchanges are allowed within 15 days. The item is sent back by the customer at their own cost.'],
  ['Can I pay in advance?', 'Yes, it is optional. Choose Pay in advance at checkout or message us on WhatsApp for the payment details.'],
  ['Which fabrics and styles do you sell?', 'We sell 2-piece and 3-piece women\'s suits in lawn, khaddar, winter, cotton, embroidered, party wear and bridal styles.'],
  ['How do I choose my size?', 'Please check our size guide. If you are unsure, message us on WhatsApp and we will help you choose.'],
  ['How can I track my order?', 'When your order is dispatched we send you the courier and tracking details on WhatsApp.'],
  ['How can I contact you?', `Message us on WhatsApp ${waDisplay(s.whatsapp)} at any time, or email ${s.email}.`],
]

// Turn admin-entered text into sections. Lines starting with "# " become headings.
export function overrideSections(text) {
  const out = []
  let cur = { h: '', p: [] }
  text.split(/\n{2,}/).forEach((blk) => {
    blk.trim().split('\n').forEach((line, i, arr) => {
      if (line.startsWith('# ')) { if (cur.h || cur.p.length) out.push(cur); cur = { h: line.slice(2), p: [] } }
      else if (line.trim()) cur.p.push(i === 0 && arr.length > 1 ? arr.join(' ') : line)
    })
  })
  if (cur.h || cur.p.length) out.push(cur)
  return out
}
