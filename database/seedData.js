import database from './index'

export const seedDatabase = async () => {
  try {
    await database.write(async () => {
      // Create default categories
      const categories = await database.get('categories').query().fetch()
      if (categories.length === 0) {
        // Seed categories
        await database.get('categories').create(category => {
          category.name = 'Grains'
          category.gstSlab = 5
        })

        await database.get('categories').create(category => {
          category.name = 'Oils'
          category.gstSlab = 18
        })

        await database.get('categories').create(category => {
          category.name = 'Sweeteners'
          category.gstSlab = 5
        })

        await database.get('categories').create(category => {
          category.name = 'Beverages'
          category.gstSlab = 12
        })

        await database.get('categories').create(category => {
          category.name = 'Spices'
          category.gstSlab = 5
        })

        console.log('Database seeded with default categories')
      }

      // Create default user if none exists
      const users = await database.get('users').query().fetch()
      if (users.length === 0) {
        await database.get('users').create(user => {
          user.role = 'owner'
          user.name = 'Shop Owner'
          user.email = 'owner@shop.com'
        })

        console.log('Database seeded with default user')
      }
    })
  } catch (error) {
    console.error('Error seeding database:', error)
  }
}