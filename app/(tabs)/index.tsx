import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TrendingUp, TrendingDown, Receipt, Package, CircleAlert as AlertCircle, Calendar } from 'lucide-react-native';

export default function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('today');
  
  const dashboardData = {
    today: {
      sales: 12500,
      profit: 2500,
      transactions: 45,
      topProduct: 'Rice (25kg)',
      gstDue: 850,
    },
    week: {
      sales: 78500,
      profit: 15700,
      transactions: 287,
      topProduct: 'Cooking Oil (1L)',
      gstDue: 5350,
    },
    month: {
      sales: 325000,
      profit: 65000,
      transactions: 1156,
      topProduct: 'Wheat Flour (10kg)',
      gstDue: 22100,
    },
  };

  const data = dashboardData[selectedPeriod];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>नमस्ते! Good Morning</Text>
          <Text style={styles.shopName}>Sharma General Store</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <AlertCircle size={24} color="#f59e0b" />
        </TouchableOpacity>
      </View>

      <View style={styles.periodSelector}>
        {['today', 'week', 'month'].map((period) => (
          <TouchableOpacity
            key={period}
            style={[
              styles.periodButton,
              selectedPeriod === period && styles.activePeriod,
            ]}
            onPress={() => setSelectedPeriod(period)}
          >
            <Text
              style={[
                styles.periodText,
                selectedPeriod === period && styles.activePeriodText,
              ]}
            >
              {period === 'today' ? 'आज / Today' : 
               period === 'week' ? 'सप्ताह / Week' : 
               'महीना / Month'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.metricsGrid}>
          <View style={[styles.metricCard, styles.salesCard]}>
            <View style={styles.metricHeader}>
              <TrendingUp size={24} color="#059669" />
              <Text style={styles.metricValue}>₹{data.sales.toLocaleString('hi-IN')}</Text>
            </View>
            <Text style={styles.metricLabel}>Total Sales</Text>
            <Text style={styles.metricSubtext}>बिक्री</Text>
          </View>

          <View style={[styles.metricCard, styles.profitCard]}>
            <View style={styles.metricHeader}>
              <TrendingUp size={24} color="#0891b2" />
              <Text style={styles.metricValue}>₹{data.profit.toLocaleString('hi-IN')}</Text>
            </View>
            <Text style={styles.metricLabel}>Profit</Text>
            <Text style={styles.metricSubtext}>लाभ</Text>
          </View>

          <View style={[styles.metricCard, styles.transactionCard]}>
            <View style={styles.metricHeader}>
              <Receipt size={24} color="#7c3aed" />
              <Text style={styles.metricValue}>{data.transactions}</Text>
            </View>
            <Text style={styles.metricLabel}>Transactions</Text>
            <Text style={styles.metricSubtext}>लेन-देन</Text>
          </View>

          <View style={[styles.metricCard, styles.gstCard]}>
            <View style={styles.metricHeader}>
              <Calendar size={24} color="#dc2626" />
              <Text style={styles.metricValue}>₹{data.gstDue.toLocaleString('hi-IN')}</Text>
            </View>
            <Text style={styles.metricLabel}>GST Due</Text>
            <Text style={styles.metricSubtext}>जीएसटी देय</Text>
          </View>
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionGrid}>
            <TouchableOpacity style={styles.actionButton}>
              <Package size={32} color="#059669" />
              <Text style={styles.actionText}>Add Item</Text>
              <Text style={styles.actionSubtext}>वस्तु जोड़ें</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton}>
              <Receipt size={32} color="#0891b2" />
              <Text style={styles.actionText}>New Sale</Text>
              <Text style={styles.actionSubtext}>नई बिक्री</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton}>
              <TrendingUp size={32} color="#7c3aed" />
              <Text style={styles.actionText}>Bill</Text>
              <Text style={styles.actionSubtext}>बिल</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton}>
              <Calendar size={32} color="#dc2626" />
              <Text style={styles.actionText}>GST Report</Text>
              <Text style={styles.actionSubtext}>जीएसटी रिपोर्ट</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.topProduct}>
          <Text style={styles.sectionTitle}>Top Selling Product</Text>
          <View style={styles.productCard}>
            <Package size={40} color="#059669" />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{data.topProduct}</Text>
              <Text style={styles.productSubtext}>सबसे ज्यादा बिकने वाला</Text>
            </View>
            <View style={styles.productStats}>
              <Text style={styles.productSales}>₹8,500</Text>
              <Text style={styles.productUnits}>34 units</Text>
            </View>
          </View>
        </View>

        <View style={styles.gstReminder}>
          <AlertCircle size={24} color="#f59e0b" />
          <View style={styles.reminderContent}>
            <Text style={styles.reminderTitle}>GST Filing Reminder</Text>
            <Text style={styles.reminderText}>
              Next filing due: 20th March 2025
            </Text>
            <Text style={styles.reminderSubtext}>
              अगली फाइलिंग: 20 मार्च 2025
            </Text>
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
  greeting: {
    fontSize: 16,
    color: '#6b7280',
  },
  shopName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    marginTop: 2,
  },
  notificationButton: {
    padding: 8,
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 12,
    padding: 4,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  activePeriod: {
    backgroundColor: '#059669',
  },
  periodText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6b7280',
    textAlign: 'center',
  },
  activePeriodText: {
    color: '#fff',
  },
  content: {
    flex: 1,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    gap: 12,
  },
  metricCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  salesCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#059669',
  },
  profitCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#0891b2',
  },
  transactionCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#7c3aed',
  },
  gstCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#dc2626',
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  metricValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  metricLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 2,
  },
  metricSubtext: {
    fontSize: 12,
    color: '#6b7280',
  },
  quickActions: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 12,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionButton: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginTop: 8,
  },
  actionSubtext: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  topProduct: {
    padding: 16,
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productInfo: {
    flex: 1,
    marginLeft: 16,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  productSubtext: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  productStats: {
    alignItems: 'flex-end',
  },
  productSales: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#059669',
  },
  productUnits: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  gstReminder: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fffbeb',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#fbbf24',
  },
  reminderContent: {
    flex: 1,
    marginLeft: 12,
  },
  reminderTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#92400e',
  },
  reminderText: {
    fontSize: 12,
    color: '#92400e',
    marginTop: 2,
  },
  reminderSubtext: {
    fontSize: 11,
    color: '#a16207',
    marginTop: 1,
  },
});