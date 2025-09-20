import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Store, Globe, Bell, Shield, CircleHelp as HelpCircle, Download, Upload, Trash2, ChevronRight } from 'lucide-react-native';

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);
  const [lowStockAlerts, setLowStockAlerts] = useState(true);
  const [gstReminders, setGstReminders] = useState(true);

  const handleLanguageChange = () => {
    Alert.alert(
      'Select Language / भाषा चुनें',
      '',
      [
        { text: 'English', onPress: () => console.log('English selected') },
        { text: 'हिंदी (Hindi)', onPress: () => console.log('Hindi selected') },
        { text: 'বাংলা (Bengali)', onPress: () => console.log('Bengali selected') },
        { text: 'ગુજરાતી (Gujarati)', onPress: () => console.log('Gujarati selected') },
        { text: 'मराठी (Marathi)', onPress: () => console.log('Marathi selected') },
        { text: 'தமிழ் (Tamil)', onPress: () => console.log('Tamil selected') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleBackup = () => {
    Alert.alert(
      'Backup Data',
      'Your data will be backed up to cloud storage',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Backup Now', onPress: () => console.log('Backing up...') }
      ]
    );
  };

  const handleRestore = () => {
    Alert.alert(
      'Restore Data',
      'This will replace current data with backup. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Restore', style: 'destructive', onPress: () => console.log('Restoring...') }
      ]
    );
  };

  const handleDeleteData = () => {
    Alert.alert(
      'Delete All Data',
      'This action cannot be undone. All your data will be permanently deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete All', 
          style: 'destructive', 
          onPress: () => Alert.alert('Data Deleted', 'All data has been permanently deleted')
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>सेटिंग्स</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Profile Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile / प्रोफाइल</Text>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <User size={24} color="#059669" />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Shop Owner Details</Text>
                <Text style={styles.settingSubtext}>दुकान मालिक की जानकारी</Text>
              </View>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Store size={24} color="#059669" />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Shop Information</Text>
                <Text style={styles.settingSubtext}>दुकान की जानकारी</Text>
              </View>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Language & Regional */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Language & Regional</Text>
          
          <TouchableOpacity style={styles.settingItem} onPress={handleLanguageChange}>
            <View style={styles.settingLeft}>
              <Globe size={24} color="#0891b2" />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Language</Text>
                <Text style={styles.settingSubtext}>English / हिंदी</Text>
              </View>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications / सूचनाएं</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Bell size={24} color="#f59e0b" />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Push Notifications</Text>
                <Text style={styles.settingSubtext}>पुश नोटिफिकेशन</Text>
              </View>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#e5e5e5', true: '#bbf7d0' }}
              thumbColor={notifications ? '#059669' : '#9ca3af'}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={styles.iconPlaceholder} />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Low Stock Alerts</Text>
                <Text style={styles.settingSubtext}>कम स्टॉक अलर्ट</Text>
              </View>
            </View>
            <Switch
              value={lowStockAlerts}
              onValueChange={setLowStockAlerts}
              trackColor={{ false: '#e5e5e5', true: '#bbf7d0' }}
              thumbColor={lowStockAlerts ? '#059669' : '#9ca3af'}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={styles.iconPlaceholder} />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>GST Filing Reminders</Text>
                <Text style={styles.settingSubtext}>जीएसटी फाइलिंग रिमाइंडर</Text>
              </View>
            </View>
            <Switch
              value={gstReminders}
              onValueChange={setGstReminders}
              trackColor={{ false: '#e5e5e5', true: '#bbf7d0' }}
              thumbColor={gstReminders ? '#059669' : '#9ca3af'}
            />
          </View>
        </View>

        {/* Data & Backup */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data & Backup / डेटा और बैकअप</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Shield size={24} color="#7c3aed" />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Auto Backup</Text>
                <Text style={styles.settingSubtext}>स्वचालित बैकअप</Text>
              </View>
            </View>
            <Switch
              value={autoBackup}
              onValueChange={setAutoBackup}
              trackColor={{ false: '#e5e5e5', true: '#bbf7d0' }}
              thumbColor={autoBackup ? '#059669' : '#9ca3af'}
            />
          </View>

          <TouchableOpacity style={styles.settingItem} onPress={handleBackup}>
            <View style={styles.settingLeft}>
              <Upload size={24} color="#0891b2" />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Backup Now</Text>
                <Text style={styles.settingSubtext}>अभी बैकअप करें</Text>
              </View>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem} onPress={handleRestore}>
            <View style={styles.settingLeft}>
              <Download size={24} color="#0891b2" />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Restore Data</Text>
                <Text style={styles.settingSubtext}>डेटा रिस्टोर करें</Text>
              </View>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Help & Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Help & Support / सहायता</Text>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <HelpCircle size={24} color="#6b7280" />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Tutorial Videos</Text>
                <Text style={styles.settingSubtext}>ट्यूटोरियल वीडियो</Text>
              </View>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={styles.iconPlaceholder} />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>Contact Support</Text>
                <Text style={styles.settingSubtext}>सहायता संपर्क</Text>
              </View>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={styles.iconPlaceholder} />
              <View style={styles.settingText}>
                <Text style={styles.settingLabel}>GST Compliance Guide</Text>
                <Text style={styles.settingSubtext}>जीएसटी अनुपालन गाइड</Text>
              </View>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, styles.dangerTitle]}>Danger Zone</Text>
          
          <TouchableOpacity 
            style={[styles.settingItem, styles.dangerItem]} 
            onPress={handleDeleteData}
          >
            <View style={styles.settingLeft}>
              <Trash2 size={24} color="#dc2626" />
              <View style={styles.settingText}>
                <Text style={[styles.settingLabel, styles.dangerText]}>Delete All Data</Text>
                <Text style={styles.settingSubtext}>सभी डेटा मिटाएं</Text>
              </View>
            </View>
            <ChevronRight size={20} color="#dc2626" />
          </TouchableOpacity>
        </View>

        {/* App Version */}
        <View style={styles.versionInfo}>
          <Text style={styles.versionText}>ShopKeeper GST v1.0.0</Text>
          <Text style={styles.versionSubtext}>Made with ❤️ for Indian Shopkeepers</Text>
          <Text style={styles.versionSubtext}>भारतीय दुकानदारों के लिए बनाया गया</Text>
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
  content: {
    flex: 1,
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 16,
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1f2937',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#f8fafc',
  },
  dangerTitle: {
    color: '#dc2626',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  dangerItem: {
    backgroundColor: '#fef2f2',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconPlaceholder: {
    width: 24,
    height: 24,
    marginRight: 16,
  },
  settingText: {
    marginLeft: 16,
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 2,
  },
  dangerText: {
    color: '#dc2626',
  },
  settingSubtext: {
    fontSize: 12,
    color: '#6b7280',
  },
  versionInfo: {
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 16,
    marginBottom: 32,
  },
  versionText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 8,
  },
  versionSubtext: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 2,
  },
});