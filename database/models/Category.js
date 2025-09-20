import { Model } from '@nozbe/watermelondb'
import { field, date, readonly, children } from '@nozbe/watermelondb/decorators'

export default class Category extends Model {
  static table = 'categories'

  static associations = {
    products: { type: 'has_many', foreignKey: 'category_id' },
  }

  @field('name') name
  @field('gst_slab') gstSlab
  @readonly @date('created_at') createdAt
  @readonly @date('updated_at') updatedAt

  @children('products') products
}