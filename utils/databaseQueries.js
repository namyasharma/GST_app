import { Q } from '@nozbe/watermelondb'
import database from '@/database'

// Product queries
export const getProductsWithInventory = async () => {
  return await database.get('products').query(
    Q.experimentalJoinTables(['inventory']),
    Q.on('inventory', 'product_id', Q.column('id'))
  ).fetch()
}

export const searchProducts = async (searchTerm) => {
  return await database.get('products').query(
    Q.where('name', Q.like(`%${Q.sanitizeLikeString(searchTerm)}%`))
  ).fetch()
}

// Inventory queries
export const getLowStockProducts = async (threshold = 10) => {
  return await database.get('inventory').query(
    Q.where('quantity', Q.lte(threshold)),
    Q.experimentalJoinTables(['products']),
    Q.on('products', 'id', Q.column('product_id'))
  ).fetch()
}

export const getInventoryByDateRange = async (startDate, endDate) => {
  return await database.get('inventory').query(
    Q.where('timestamp', Q.gte(startDate)),
    Q.where('timestamp', Q.lte(endDate)),
    Q.sortBy('timestamp', Q.desc)
  ).fetch()
}

// Invoice queries
export const getTodaysInvoices = async () => {
  const today = new Date()
  const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()
  const endOfDay = startOfDay + 24 * 60 * 60 * 1000 - 1

  return await database.get('invoices').query(
    Q.where('created_at', Q.gte(startOfDay)),
    Q.where('created_at', Q.lte(endOfDay)),
    Q.sortBy('created_at', Q.desc)
  ).fetch()
}

export const getMonthlyInvoices = async (year, month) => {
  const startOfMonth = new Date(year, month, 1).getTime()
  const endOfMonth = new Date(year, month + 1, 0, 23, 59, 59, 999).getTime()

  return await database.get('invoices').query(
    Q.where('created_at', Q.gte(startOfMonth)),
    Q.where('created_at', Q.lte(endOfMonth)),
    Q.sortBy('created_at', Q.desc)
  ).fetch()
}

// GST calculation queries
export const getGSTDataForPeriod = async (startDate, endDate) => {
  const invoices = await database.get('invoices').query(
    Q.where('created_at', Q.gte(startDate)),
    Q.where('created_at', Q.lte(endDate))
  ).fetch()

  const invoiceItems = await database.get('invoice_items').query(
    Q.where('invoice_id', Q.oneOf(invoices.map(inv => inv.id)))
  ).fetch()

  return {
    invoices,
    invoiceItems,
    totalSales: invoices.reduce((sum, inv) => sum + inv.totalAmount, 0),
    totalGST: invoiceItems.reduce((sum, item) => sum + item.gstApplied, 0)
  }
}

// Category queries
export const getCategoriesWithProductCount = async () => {
  const categories = await database.get('categories').query().fetch()
  
  const categoriesWithCount = await Promise.all(
    categories.map(async (category) => {
      const productCount = await database.get('products').query(
        Q.where('category_id', category.id)
      ).fetchCount()
      
      return {
        ...category,
        productCount
      }
    })
  )

  return categoriesWithCount
}