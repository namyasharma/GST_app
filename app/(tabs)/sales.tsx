import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Search, Mic, Camera, Scan, ShoppingCart, Trash2, CreditCard as Edit3 } from 'lucide-react-native';

export default function Sales() {
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [isListening, setIsListening] = useState(false);

  const sampleProducts = [
    { id: 1, name: 'Rice (25kg)', price: 1500, gst: 5, stock: 25, category: 'Grains' },
    { id: 2, name: 'Cooking Oil (1L)', price: 180, gst: 18, stock: 48, category: 'Oils' },
    { id: 3, name: 'Wheat Flour (10kg)', price: 450, gst: 5, stock: 32, category: 'Grains' },
    { id: 4, name: 'Sugar (1kg)', price: 55, gst: 5, stock: 67, category: 'Sweeteners' },
    { id: 5, name: 'Tea Powder (250g)', price: 95, gst: 12, stock: 23, category: 'Beverages' },
  ];

  const filteredProducts = sampleProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, quantity) => {
    if (quantity === 0) {
      setCart(cart.filter(item => item.id !== id));
    } else {
      setCart(cart.map(item => 
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const getTotalAmount = () => {
    return cart.reduce((total, item) => {
      const itemTotal = item.price * item.quantity;
      const gstAmount = (itemTotal * item.gst) / 100;
      return total + itemTotal + gstAmount;
    }, 0);
  };

  const handleVoiceInput = () => {
    setIsListening(true);
    // Simulate voice recognition
    setTimeout(() => {
      setIsListening(false);
      Alert.alert(
        'Voice Input Detected',
        'Did you say "Add 2 kg rice"?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Yes, Add', onPress: () => addToCart(sampleProducts[0]) }
        ]
      );
    }, 2000);
  };

  const handlePhotoInput = () => {
    Alert.alert(
      'Photo Recognition',
      'Point camera at product or barcode',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Camera', onPress: () => console.log('Camera opened') }
      ]
    );
  };

  const handleBarcodeScanner = () => {
    Alert.alert(
      'Barcode Scanner',
      'Product found: Cooking Oil (1L) - ₹180',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Add to Cart', onPress: () => addToCart(sampleProducts[1]) }
      ]
    );
  };

  const generateBill = () => {
    if (cart.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to cart first');
      return;
    }
    Alert.alert(
      'Bill Generated',
      `Total: ₹${getTotalAmount().toFixed(2)}\nBill saved successfully!`,
      [{ text: 'OK', onPress: () => setCart([]) }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>New Sale / नई बिक्री</Text>
        <TouchableOpacity style={styles.cartButton}>
          <ShoppingCart size={24} color="#059669" />
          {cart.length > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cart.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.inputMethods}>
        <View style={styles.searchContainer}>
          <Search size={20} color="#6b7280" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products / उत्पाद खोजें"
            placeholderTextColor="#6b7280"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        <View style={styles.inputButtons}>
          <TouchableOpacity
            style={[styles.inputButton, isListening && styles.listeningButton]}
            onPress={handleVoiceInput}
          >
            <Mic size={24} color={isListening ? "#fff" : "#059669"} />
            <Text style={[styles.inputButtonText, isListening && styles.listeningText]}>
              Voice
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.inputButton} onPress={handlePhotoInput}>
            <Camera size={24} color="#059669" />
            <Text style={styles.inputButtonText}>Photo</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.inputButton} onPress={handleBarcodeScanner}>
            <Scan size={24} color="#059669" />
            <Text style={styles.inputButtonText}>Scan</Text>
          </TouchableOpacity>
        </View>
      </View>

      {isListening && (
        <View style={styles.listeningIndicator}>
          <Text style={styles.listeningText}>🎤 Listening... Speak now</Text>
          <Text style={styles.listeningSubtext}>सुन रहा हूँ... अब बोलें</Text>
        </View>
      )}

      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>Products / उत्पाद</Text>
        
        {filteredProducts.map((product) => (
          <TouchableOpacity
            key={product.id}
            style={styles.productCard}
            onPress={() => addToCart(product)}
          >
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productCategory}>{product.category}</Text>
              <View style={styles.productDetails}>
                <Text style={styles.productPrice}>₹{product.price}</Text>
                <Text style={styles.productGst}>GST: {product.gst}%</Text>
                <Text style={styles.productStock}>Stock: {product.stock}</Text>
              </View>
            </View>
            <Plus size={24} color="#059669" />
          </TouchableOpacity>
        ))}

        {cart.length > 0 && (
          <View style={styles.cartSection}>
            <Text style={styles.sectionTitle}>Cart / कार्ट</Text>
            
            {cart.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <View style={styles.cartItemInfo}>
                  <Text style={styles.cartItemName}>{item.name}</Text>
                  <Text style={styles.cartItemPrice}>
                    ₹{item.price} × {item.quantity} = ₹{(item.price * item.quantity).toFixed(2)}
                  </Text>
                  <Text style={styles.cartItemGst}>
                    GST ({item.gst}%): ₹{((item.price * item.quantity * item.gst) / 100).toFixed(2)}
                  </Text>
                </View>
                
                <View style={styles.quantityControls}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Text style={styles.quantityButtonText}>−</Text>
                  </TouchableOpacity>
                  
                  <TextInput
                    style={styles.quantityInput}
                    value={item.quantity.toString()}
                    onChangeText={(text) => updateQuantity(item.id, parseInt(text) || 0)}
                    keyboardType="numeric"
                  />
                  
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Text style={styles.quantityButtonText}>+</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => updateQuantity(item.id, 0)}
                  >
                    <Trash2 size={18} color="#dc2626" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            <View style={styles.cartTotal}>
              <Text style={styles.totalText}>
                Total Amount: ₹{getTotalAmount().toFixed(2)}
              </Text>
              <Text style={styles.totalSubtext}>
                कुल राशि: ₹{getTotalAmount().toFixed(2)}
              </Text>
            </View>

            <TouchableOpacity style={styles.billButton} onPress={generateBill}>
              <Text style={styles.billButtonText}>Generate Bill / बिल बनाएं</Text>
            </TouchableOpacity>
          </View>
        )}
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
  cartButton: {
    position: 'relative',
    padding: 8,
  },
  cartBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#dc2626',
    borderRadius: 12,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  inputMethods: {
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
  inputButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  inputButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#bbf7d0',
    borderRadius: 12,
    paddingVertical: 12,
    gap: 8,
  },
  listeningButton: {
    backgroundColor: '#059669',
    borderColor: '#059669',
  },
  inputButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#059669',
  },
  listeningText: {
    color: '#fff',
  },
  listeningIndicator: {
    backgroundColor: '#1f2937',
    padding: 16,
    alignItems: 'center',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 8,
  },
  productDetails: {
    flexDirection: 'row',
    gap: 16,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#059669',
  },
  productGst: {
    fontSize: 12,
    color: '#7c3aed',
  },
  productStock: {
    fontSize: 12,
    color: '#6b7280',
  },
  cartSection: {
    marginTop: 24,
  },
  cartItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  cartItemPrice: {
    fontSize: 12,
    color: '#059669',
    marginBottom: 2,
  },
  cartItemGst: {
    fontSize: 11,
    color: '#7c3aed',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  quantityButton: {
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#374151',
  },
  quantityInput: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    width: 48,
    height: 32,
    textAlign: 'center',
    fontSize: 14,
  },
  deleteButton: {
    padding: 8,
  },
  cartTotal: {
    backgroundColor: '#f0fdf4',
    borderRadius: 12,
    padding: 16,
    marginVertical: 16,
    alignItems: 'center',
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  totalSubtext: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  billButton: {
    backgroundColor: '#059669',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 32,
  },
  billButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});