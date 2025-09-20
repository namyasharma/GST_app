import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calculator, FileText, Calendar, Download, CircleAlert as AlertCircle, TrendingUp } from 'lucide-react-native';

export default function GST() {
  const [selectedPeriod, setSelectedPeriod] = useState('current');

  const gstData = {
    current: {
      period: 'January 2025',
      dueDate: '20 Feb 2025',
      totalSales: 325000,
      cgst: 15000,
      sgst: 15000,
      igst: 5000,
      totalTax: 35000,
      inputTaxCredit: 8500,
      netPayable: 26500,
      status: 'pending',
    },
    previous: {
      period: 'December 2024',
      dueDate: '20 Jan 2025',
      totalSales: 298000,
      cgst: 13200,
      sgst: 13200,
      igst: 4800,
      totalTax: 31200,
      inputTaxCredit: 7800,
      netPayable: 23400,
      status: 'filed',
    },
  };

  const data = gstData[selectedPeriod];

  const salesByGstRate = [
    { rate: '5%', sales: 125000, tax: 6250 },
    { rate: '12%', sales: 85000, tax: 10200 },
    { rate: '18%', sales: 95000, tax: 17100 },
    { rate: '28%', sales: 20000, tax: 5600 },
  ];

  const handleFileReturn = () => {
    Alert.alert(
      'File GST Return',
      'Are you sure you want to file GST return for the selected period?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'File Now', 
          onPress: () => Alert.alert('Success', 'GST Return filed successfully!') 
        }
      ]
    );
  };

  const handleDownloadReport = () => {
    Alert.alert(
      'Download Report',
      'GST report will be downloaded to your device',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>GST Management</Text>
        <Text style={styles.subtitle}>जीएसटी प्रबंधन</Text>
      </View>

      <View style={styles.periodSelector}>
        <TouchableOpacity
          style={[
            styles.periodButton,
            selectedPeriod === 'current' && styles.activePeriod,
          ]}
          onPress={() => setSelectedPeriod('current')}
        >
          <Text
            style={[
              styles.periodText,
              selectedPeriod === 'current' && styles.activePeriodText,
            ]}
          >
            Current Month
          </Text>
          <Text
            style={[
              styles.periodSubtext,
              selectedPeriod === 'current' && styles.activePeriodText,
            ]}
          >
            वर्तमान महीना
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.periodButton,
            selectedPeriod === 'previous' && styles.activePeriod,
          ]}
          onPress={() => setSelectedPeriod('previous')}
        >
          <Text
            style={[
              styles.periodText,
              selectedPeriod === 'previous' && styles.activePeriodText,
            ]}
          >
            Previous Month
          </Text>
          <Text
            style={[
              styles.periodSubtext,
              selectedPeriod === 'previous' && styles.activePeriodText,
            ]}
          >
            पिछला महीना
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <View>
              <Text style={styles.periodTitle}>{data.period}</Text>
              <Text style={styles.dueDate}>Due: {data.dueDate}</Text>
            </View>
            <View style={[
              styles.statusBadge,
              data.status === 'filed' ? styles.filedStatus : styles.pendingStatus,
            ]}>
              <Text style={styles.statusText}>
                {data.status === 'filed' ? 'Filed' : 'Pending'}
              </Text>
            </View>
          </View>

          <View style={styles.taxSummary}>
            <View style={styles.taxRow}>
              <Text style={styles.taxLabel}>Total Sales:</Text>
              <Text style={styles.taxValue}>₹{data.totalSales.toLocaleString('hi-IN')}</Text>
            </View>

            <View style={styles.taxBreakdown}>
              <View style={styles.taxItem}>
                <Text style={styles.taxTypeLabel}>CGST</Text>
                <Text style={styles.taxTypeValue}>₹{data.cgst.toLocaleString('hi-IN')}</Text>
              </View>
              <View style={styles.taxItem}>
                <Text style={styles.taxTypeLabel}>SGST</Text>
                <Text style={styles.taxTypeValue}>₹{data.sgst.toLocaleString('hi-IN')}</Text>
              </View>
              <View style={styles.taxItem}>
                <Text style={styles.taxTypeLabel}>IGST</Text>
                <Text style={styles.taxTypeValue}>₹{data.igst.toLocaleString('hi-IN')}</Text>
              </View>
            </View>

            <View style={styles.taxRow}>
              <Text style={styles.taxLabel}>Total Tax Collected:</Text>
              <Text style={styles.taxValue}>₹{data.totalTax.toLocaleString('hi-IN')}</Text>
            </View>

            <View style={styles.taxRow}>
              <Text style={styles.taxLabel}>Input Tax Credit:</Text>
              <Text style={[styles.taxValue, styles.creditValue]}>
                -₹{data.inputTaxCredit.toLocaleString('hi-IN')}
              </Text>
            </View>

            <View style={[styles.taxRow, styles.finalAmount]}>
              <Text style={styles.finalLabel}>Net GST Payable:</Text>
              <Text style={styles.finalValue}>₹{data.netPayable.toLocaleString('hi-IN')}</Text>
            </View>
          </View>
        </View>

        <View style={styles.gstRateBreakdown}>
          <Text style={styles.sectionTitle}>Sales by GST Rate</Text>
          <Text style={styles.sectionSubtitle}>जीएसटी दर के अनुसार बिक्री</Text>
          
          {salesByGstRate.map((item, index) => (
            <View key={index} style={styles.rateCard}>
              <View style={styles.rateHeader}>
                <Text style={styles.rateTitle}>GST Rate: {item.rate}</Text>
                <Text style={styles.rateTax}>Tax: ₹{item.tax.toLocaleString('hi-IN')}</Text>
              </View>
              <Text style={styles.rateSales}>Sales: ₹{item.sales.toLocaleString('hi-IN')}</Text>
              
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill,
                    { width: `${(item.sales / data.totalSales) * 100}%` }
                  ]} 
                />
              </View>
            </View>
          ))}
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.primaryButton} 
            onPress={handleFileReturn}
            disabled={data.status === 'filed'}
          >
            <FileText size={20} color="#fff" />
            <Text style={styles.primaryButtonText}>
              {data.status === 'filed' ? 'Already Filed' : 'File GST Return'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={handleDownloadReport}>
            <Download size={20} color="#059669" />
            <Text style={styles.secondaryButtonText}>Download Report</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.reminders}>
          <Text style={styles.sectionTitle}>Important Reminders</Text>
          <Text style={styles.sectionSubtitle}>महत्वपूर्ण अनुस्मारक</Text>
          
          <View style={styles.reminderCard}>
            <AlertCircle size={20} color="#f59e0b" />
            <View style={styles.reminderContent}>
              <Text style={styles.reminderTitle}>Monthly GST Filing</Text>
              <Text style={styles.reminderText}>
                File your GST return by 20th of every month to avoid penalties
              </Text>
              <Text style={styles.reminderSubtext}>
                पेनल्टी से बचने के लिए हर महीने की 20 तारीख तक जीएसटी रिटर्न फाइल करें
              </Text>
            </View>
          </View>

          <View style={styles.reminderCard}>
            <Calculator size={20} color="#0891b2" />
            <View style={styles.reminderContent}>
              <Text style={styles.reminderTitle}>Input Tax Credit</Text>
              <Text style={styles.reminderText}>
                Keep all purchase invoices to claim maximum input tax credit
              </Text>
              <Text style={styles.reminderSubtext}>
                अधिकतम इनपुट टैक्स क्रेडिट के लिए सभी खरीद बिल संभाल कर रखें
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.gstCalculator}>
          <Text style={styles.sectionTitle}>Quick GST Calculator</Text>
          <Text style={styles.sectionSubtitle}>त्वरित जीएसटी कैलकुलेटर</Text>
          
          <View style={styles.calculatorGrid}>
            <TouchableOpacity style={styles.calculatorButton}>
              <Text style={styles.calculatorRate}>5%</Text>
              <Text style={styles.calculatorLabel}>Essential Items</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.calculatorButton}>
              <Text style={styles.calculatorRate}>12%</Text>
              <Text style={styles.calculatorLabel}>Standard Items</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.calculatorButton}>
              <Text style={styles.calculatorRate}>18%</Text>
              <Text style={styles.calculatorLabel}>Regular Items</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.calculatorButton}>
              <Text style={styles.calculatorRate}>28%</Text>
              <Text style={styles.calculatorLabel}>Luxury Items</Text>
            </TouchableOpacity>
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
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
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
  periodSubtext: {
    fontSize: 11,
    color: '#9ca3af',
    marginTop: 2,
  },
  activePeriodText: {
    color: '#fff',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  periodTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  dueDate: {
    fontSize: 14,
    color: '#dc2626',
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  filedStatus: {
    backgroundColor: '#d1fae5',
  },
  pendingStatus: {
    backgroundColor: '#fef3c7',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#065f46',
  },
  taxSummary: {
    gap: 12,
  },
  taxRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taxLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  taxValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
  },
  creditValue: {
    color: '#059669',
  },
  taxBreakdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f8fafc',
    padding: 12,
    borderRadius: 12,
  },
  taxItem: {
    alignItems: 'center',
  },
  taxTypeLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  taxTypeValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#7c3aed',
  },
  finalAmount: {
    backgroundColor: '#f0fdf4',
    padding: 12,
    borderRadius: 12,
  },
  finalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  finalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#059669',
  },
  gstRateBreakdown: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 16,
  },
  rateCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  rateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  rateTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
  },
  rateTax: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#7c3aed',
  },
  rateSales: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#e5e7eb',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#059669',
  },
  actionButtons: {
    gap: 12,
    marginBottom: 16,
  },
  primaryButton: {
    backgroundColor: '#059669',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#059669',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#059669',
  },
  reminders: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  reminderContent: {
    flex: 1,
    marginLeft: 12,
  },
  reminderTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  reminderText: {
    fontSize: 12,
    color: '#6b7280',
    lineHeight: 16,
    marginBottom: 4,
  },
  reminderSubtext: {
    fontSize: 11,
    color: '#9ca3af',
    lineHeight: 14,
  },
  gstCalculator: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  calculatorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  calculatorButton: {
    width: '48%',
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#bbf7d0',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  calculatorRate: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 8,
  },
  calculatorLabel: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
});