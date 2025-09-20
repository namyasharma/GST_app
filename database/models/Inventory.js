import { Model } from '@nozbe/watermelondb'
import { field, date, readonly, relation } from '@nozbe/watermelondb/decorators'

export default class Inventory extends Model {
  static table = 'inventory'

  static associations = {
    product: { type: 'belongs_to', key: 'product_id' },
  }

  @field('product_id') productId
  @field('quantity') quantity
  @field('unit') unit
  @field('price') price
  @date('timestamp') timestamp
  @readonly @date('created_at') createdAt
  @readonly @date('updated_at') updatedAt

  @relation('products', 'product_id') product
}