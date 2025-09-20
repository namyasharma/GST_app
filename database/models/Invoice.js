import { Model } from '@nozbe/watermelondb'
import { field, date, readonly, relation, children } from '@nozbe/watermelondb/decorators'

export default class Invoice extends Model {
  static table = 'invoices'

  static associations = {
    user: { type: 'belongs_to', key: 'user_id' },
    invoice_items: { type: 'has_many', foreignKey: 'invoice_id' },
  }

  @field('user_id') userId
  @field('file_ref') fileRef
  @field('total_amount') totalAmount
  @readonly @date('created_at') createdAt
  @readonly @date('updated_at') updatedAt

  @relation('users', 'user_id') user
  @children('invoice_items') invoiceItems
}