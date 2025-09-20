import { Model } from '@nozbe/watermelondb'
import { field, date, readonly, relation, children } from '@nozbe/watermelondb/decorators'

export default class Product extends Model {
  static table = 'products'

  static associations = {
    category: { type: 'belongs_to', key: 'category_id' },
    inventory: { type: 'has_many', foreignKey: 'product_id' },
    invoice_items: { type: 'has_many', foreignKey: 'product_id' },
  }

  @field('name') name
  @field('brand') brand
  @field('category_id') categoryId
  @field('barcode') barcode
  @field('default_gst') defaultGst
  @field('image_ref') imageRef
  @readonly @date('created_at') createdAt
  @readonly @date('updated_at') updatedAt

  @relation('categories', 'category_id') category
  @children('inventory') inventory
  @children('invoice_items') invoiceItems
}