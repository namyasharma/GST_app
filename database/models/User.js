import { Model } from '@nozbe/watermelondb'
import { field, date, readonly } from '@nozbe/watermelondb/decorators'

export default class User extends Model {
  static table = 'users'

  @field('role') role
  @field('name') name
  @field('email') email
  @readonly @date('created_at') createdAt
  @readonly @date('updated_at') updatedAt
}