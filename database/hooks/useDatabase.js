import { useDatabase } from '@nozbe/watermelondb/hooks'
import database from '../index'

// Custom hook to provide database instance
export const useAppDatabase = () => {
  return database
}

// Hook for common database operations
export const useDatabaseOperations = () => {
  const db = useAppDatabase()

  const createUser = async (userData) => {
    return await db.write(async () => {
      return await db.get('users').create(user => {
        user.role = userData.role
        user.name = userData.name
        user.email = userData.email
      })
    })
  }

  const createCategory = async (categoryData) => {
    return await db.write(async () => {
      return await db.get('categories').create(category => {
        category.name = categoryData.name
        category.gstSlab = categoryData.gstSlab
      })
    })
  }

  const createProduct = async (productData) => {
    return await db.write(async () => {
      return await db.get('products').create(product => {
        product.name = productData.name
        product.brand = productData.brand
        product.categoryId = productData.categoryId
        product.barcode = productData.barcode
        product.defaultGst = productData.defaultGst
        product.imageRef = productData.imageRef
      })
    })
  }

  const createInventoryEntry = async (inventoryData) => {
    return await db.write(async () => {
      return await db.get('inventory').create(inventory => {
        inventory.productId = inventoryData.productId
        inventory.quantity = inventoryData.quantity
        inventory.unit = inventoryData.unit
        inventory.price = inventoryData.price
        inventory.timestamp = inventoryData.timestamp || Date.now()
      })
    })
  }

  const createInvoice = async (invoiceData) => {
    return await db.write(async () => {
      return await db.get('invoices').create(invoice => {
        invoice.userId = invoiceData.userId
        invoice.fileRef = invoiceData.fileRef
        invoice.totalAmount = invoiceData.totalAmount
      })
    })
  }

  const createInvoiceItem = async (invoiceItemData) => {
    return await db.write(async () => {
      return await db.get('invoice_items').create(invoiceItem => {
        invoiceItem.invoiceId = invoiceItemData.invoiceId
        invoiceItem.productId = invoiceItemData.productId
        invoiceItem.quantity = invoiceItemData.quantity
        invoiceItem.price = invoiceItemData.price
        invoiceItem.gstApplied = invoiceItemData.gstApplied
      })
    })
  }

  const getAllProducts = async () => {
    return await db.get('products').query().fetch()
  }

  const getProductsByCategory = async (categoryId) => {
    return await db.get('products').query(
      Q.where('category_id', categoryId)
    ).fetch()
  }

  const getInventoryByProduct = async (productId) => {
    return await db.get('inventory').query(
      Q.where('product_id', productId),
      Q.sortBy('timestamp', Q.desc)
    ).fetch()
  }

  const getInvoicesByDateRange = async (startDate, endDate) => {
    return await db.get('invoices').query(
      Q.where('created_at', Q.gte(startDate)),
      Q.where('created_at', Q.lte(endDate)),
      Q.sortBy('created_at', Q.desc)
    ).fetch()
  }

  return {
    createUser,
    createCategory,
    createProduct,
    createInventoryEntry,
    createInvoice,
    createInvoiceItem,
    getAllProducts,
    getProductsByCategory,
    getInventoryByProduct,
    getInvoicesByDateRange,
  }
}