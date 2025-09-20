import { Database } from '@nozbe/watermelondb'
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'

import schema from './schema'
import {
  User,
  Category,
  Product,
  Inventory,
  Invoice,
  InvoiceItem,
} from './models'

// First, create the adapter to the underlying database:
const adapter = new SQLiteAdapter({
  schema,
  // (You might want to comment it out for production)
  onSetUpError: error => {
    console.error('Database setup error:', error)
  }
})

// Then, make a Watermelon database from it!
const database = new Database({
  adapter,
  modelClasses: [
    User,
    Category,
    Product,
    Inventory,
    Invoice,
    InvoiceItem,
  ],
})

export default database