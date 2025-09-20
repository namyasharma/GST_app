import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Search, Package, Edit3, Trash2, TrendingDown, AlertTriangle } from 'lucide-react-native';

export default function Inventory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Grains', 'Oils', 'Sweeteners', 'Beverages', 'Spices'];

  const inventory = [
    { 
      id: 1, 
      name: 'Rice (25kg)', 
      category: 'Grains',
      currentStock: 25, 
      minStock: 10, 
      costPrice: 1200, 
      sellingPrice: 1500,
      gst: 5,
      supplier: 'Sharma Traders',
      lastUpdated: '2025-01-15'
    },
    { 
      id: 2, 
      name: 'Cooking Oil (1L)', 
      category: 'Oils',
      currentStock: 48, 
      minStock: 20, 
      costPrice: 150, 
      sellingPrice: 180,
      gst: 18,
      supplier: 'Oil Depot',
      lastUpdated: '2025-01-14'
    },
    { 
      id: 3, 
      name: 'Wheat Flour (10kg)', 
      category: 'Grains',
      currentStock: 32, 
      minStock: 15, 
      costPrice: 380, 
      sellingPrice: 450,
      gst: 5,
      supplier: 'Flour Mills',
      lastUpdated: '2025-01-13'
    },
    { 
      id: 4, 
      name: 'Sugar (1kg)', 
      category: 'Sweeteners',
      currentStock: 67, 
      minStock: 25, 
      costPrice: 45, 
      sellingPrice: 55,
      gst: 5,
      supplier: 'Sugar Co.',
      lastUpdated: '2025-01-12'
    },
    { 
      id: 5, 
      name: 'Tea Powder (250g)', 
      category: 'Beverages',
      currentStock: 8, 
      minStock: 15, 
      costPrice: 75, 
      sellingPrice: 95,
      gst: 12,
      supplier: 'Tea Garden',
      lastUpdated: '2025-01-11'
    },
  ];

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const lowStockItems = inventory.filter(item => item.currentStock <= item.minStock);
  
  const handleAddItem = () => {
    Alert.alert(
      'Add New Item',
      'Choose how to add the item:',
      [
        { text: 'Manual Entry', onPress: () => console.log('Manual entry') },
        { text: 'Scan Barcode', onPress: () => console.log('Scan barcode') },
        { text: 'Voice Input', onPress: () => console.log('Voice input') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleEditItem = (item) => {
    Alert.alert(
      'Edit Item',
      `Update details for ${item.name}`,
      [
        { text: 'Edit Stock', onPress: () => console.log('Edit stock') },
        { text: 'Edit Price', onPress: () => console.log('Edit price') },
        { text: 'Edit Details', onPress: () => console.log('Edit details') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Inventory / इन्वेंटरी</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddItem}>
          <Plus size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Search size={20} color="#6b7280" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search inventory / खोजें"
            placeholderTextColor="#6b7280"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.activeCategoryButton,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryButtonText,
                  selectedCategory === category && styles.activeCategoryButtonText,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {lowStockItems.length > 0 && (
        <View style={styles.alertSection}>
          <View style={styles.alertHeader}>
            <AlertTriangle size={20} color="#dc2626" />
            <Text style={styles.alertTitle}>Low Stock Alert / कम स्टॉक चेतावनी</Text>
          </View>
          <Text style={styles.alertText}>
            {lowStockItems.length} items need restocking
          </Text>
        </View>
      )}

      <ScrollView style={styles.content}>
        {filteredInventory.map((item) => {
          const isLowStock = item.currentStock <= item.minStock;
          const profitMargin = ((item.sellingPrice - item.costPrice) / item.costPrice) * 100;

          return (
            <View key={item.id} style={[styles.itemCard, isLowStock && styles.lowStockCard]}>
              <View style={styles.itemHeader}>
                <View style={styles.itemTitleSection}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemCategory}>{item.category}</Text>
                </View>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => handleEditItem(item)}
                >
                  <Edit3 size={18} color="#6b7280" />
                </TouchableOpacity>
              </View>

              <View style={styles.stockInfo}>
                <View style={styles.stockIndicator}>
                  <View style={styles.stockRow}>
                    <Package size={16} color={isLowStock ? "#dc2626" : "#059669"} />
                    <Text style={[styles.stockText, isLowStock && styles.lowStockText]}>
                      Stock: {item.currentStock} units
                    </Text>
                  </View>
                  {isLowStock && (
                    <View style={styles.lowStockWarning}>
                      <TrendingDown size={14} color="#dc2626" />
                      <Text style={styles.lowStockWarningText}>
                        Below minimum ({item.minStock})
                      </Text>
                    </View>
                  )}
                </View>
              </View>

              <View style={styles.priceInfo}>
                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Cost Price:</Text>
                  <Text style={styles.priceValue}>₹{item.costPrice}</Text>
                </View>
                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Selling Price:</Text>
                  <Text style={styles.priceValue}>₹{item.sellingPrice}</Text>
                </View>
                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Profit Margin:</Text>
                  <Text style={[styles.priceValue, styles.profitText]}>
                    {profitMargin.toFixed(1)}%
                  </Text>
                </View>
              </View>

              <View style={styles.additionalInfo}>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>GST Rate:</Text>
                  <Text style={styles.infoValue}>{item.gst}%</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Supplier:</Text>
                  <Text style={styles.infoValue}>{item.supplier}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Last Updated:</Text>
                  <Text style={styles.infoValue}>{item.lastUpdated}</Text>
                </View>
              </View>

              <View style={styles.actionButtons}>
                <TouchableOpacity style={styles.restockButton}>
                  <Text style={styles.restockButtonText}>Restock</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.updateButton}>
                  <Text style={styles.updateButtonText}>Update Price</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}

        {filteredInventory.length === 0 && (
          <View style={styles.emptyState}>
            <Package size={64} color="#d1d5db" />
            <Text style={styles.emptyTitle}>No items found</Text>
            <Text style={styles.emptyText}>
              Try adjusting your search or category filter
            </Text>
          </View>
        )}

        <View style={styles.inventorySummary}>
          <Text style={styles.summaryTitle}>Inventory Summary</Text>
          <View style={styles.summaryGrid}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{inventory.length}</Text>
              <Text style={styles.summaryLabel}>Total Items</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>{lowStockItems.length}</Text>
              <Text style={styles.summaryLabel}>Low Stock</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>
                ₹{inventory.reduce((total, item) => total + (item.costPrice * item.currentStock), 0).toLocaleString()}
              </Text>
              <Text style={styles.summaryLabel}>Total Value</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  addButton: {
    backgroundColor: '#059669',
    borderRadius: 12,
    padding: 12,
  },
  searchSection: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1f2937',
  },
  categoryScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  categoryButton: {
    backgroundColor: '#f3f4f6',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  activeCategoryButton: {
    backgroundColor: '#059669',
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  activeCategoryButtonText: {
    color: '#fff',
  },
  alertSection: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    margin: 16,
    padding: 12,
    borderRadius: 12,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#dc2626',
    marginLeft: 8,
  },
  alertText: {
    fontSize: 12,
    color: '#7f1d1d',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  itemCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lowStockCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#dc2626',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  itemTitleSection: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  itemCategory: {
    fontSize: 12,
    color: '#6b7280',
  },
  editButton: {
    padding: 8,
  },
  stockInfo: {
    marginBottom: 12,
  },
  stockIndicator: {},
  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  stockText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#059669',
    marginLeft: 8,
  },
  lowStockText: {
    color: '#dc2626',
  },
  lowStockWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef2f2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  lowStockWarningText: {
    fontSize: 12,
    color: '#dc2626',
    marginLeft: 4,
  },
  priceInfo: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  priceLabel: {
    fontSize: 13,
    color: '#6b7280',
  },
  priceValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1f2937',
  },
  profitText: {
    color: '#059669',
  },
  additionalInfo: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  infoLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  infoValue: {
    fontSize: 12,
    color: '#374151',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  restockButton: {
    flex: 1,
    backgroundColor: '#0891b2',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  restockButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  updateButton: {
    flex: 1,
    backgroundColor: '#7c3aed',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  updateButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 48,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 16,
  },
  emptyText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 8,
  },
  inventorySummary: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginTop: 24,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
  },
  summaryGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
});