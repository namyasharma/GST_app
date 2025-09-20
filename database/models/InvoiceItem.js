import { Model } from '@nozbe/watermelondb'
import { field, date, readonly, relation } from '@nozbe/watermelondb/decorators'

export default class InvoiceItem extends Model {
  static table = 'invoice_items'

  static associations = {
    invoice: { type: 'belongs_to', key: 'invoice_id' },
    product: { type: 'belongs_to', key: 'product_id' },
  }

  @field('invoice_id') invoiceId
  @field('product_id') productId
  @field('quantity') quantity
  @field('price') price
  @field('gst_applied') gstApplied
  @readonly @date('created_at') createdAt
  @readonly @date('updated_at') updatedAt

  @relation('invoices', 'invoice_id') invoice
  @relation('products', 'product_id') product
}