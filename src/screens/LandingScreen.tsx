import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import EmailList from '../components/EmailList';
import ApplyEmailFilterModel from '../components/ApplyEmailFilterModel';

const MOCK_EMAILS = [
  {
    id: 1,
    sender: 'hr@company.com',
    subject: 'Interview Schedule',
    body: 'Your interview is scheduled for Monday at 10 AM. Please be available on time.',
    timestamp: '2025-12-18T10:30:00',
    read: false,
    starred: false,
  },
  {
    id: 2,
    sender: 'newsletter@react.dev',
    subject: 'React 19 Released',
    body: 'React 19 introduces new features including compiler optimizations...',
    timestamp: '2025-12-17T08:15:00',
    read: true,
    starred: true,
  },
  {
    id: 3,
    sender: 'prakash@react.dev',
    subject: 'React 20 Released',
    body: 'React introduces new features including compiler..',
    timestamp: '2025-12-17T12:15:00',
    read: true,
    starred: true,
  },
  {
    id: 4,
    sender: 'newsletterformUsChannel@react.dev',
    subject: 'React major Released',
    body: 'introduces new features including compiler optimizations...',
    timestamp: '2025-12-17T19:15:00',
    read: true,
    starred: true,
  },
  {
    id: 5,
    sender: 'newsletterupdate@react.dev',
    subject: 'Released',
    body: 'introduces new features including compiler optimizations...',
    timestamp: '2025-12-17T15:15:00',
    read: false,
    starred: false,
  },
  {
    id: 6,
    sender: 'letterReact@react.dev',
    subject: 'android Released',
    body: 'introduces new features including compiler optimizations by prakash...',
    timestamp: '2025-12-17T18:15:00',
    read: true,
    starred: true,
  },
  {
    id: 7,
    sender: 'newsupdate@react.dev',
    subject: 'React by Released',
    body: 'React new features including compiler optimizations and news update...',
    timestamp: '2025-12-17T23:15:00',
    read: false,
    starred: true,
  },
];
const LandingScreen: React.FC = () => {
  const [searchEmail, setSearchEmail] = useState('');
  const [filteredEmails, setFilteredEmails] = useState(MOCK_EMAILS);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);

  const onSearchEmail = (searchtext: string) => {
    const filtered = MOCK_EMAILS.filter(
      email =>
        email.sender.toLowerCase().includes(searchtext.toLowerCase()) ||
        email.subject.toLowerCase().includes(searchtext.toLowerCase()) ||
        email.body.toLowerCase().includes(searchtext.toLowerCase()),
    );
    setFilteredEmails(filtered);
  };

  const onPressFilterEmailsList = () => {
    setIsFilterModalVisible(true);
  };

  const onFilterEmailsList = (filterCriteriaValue: String) => {
    if (filterCriteriaValue === 'unread') {
      const filtered = MOCK_EMAILS.filter(email => !email.read);
      setFilteredEmails(filtered);
    } else if (filterCriteriaValue === 'read') {
      const filtered = MOCK_EMAILS.filter(email => email.read);
      setFilteredEmails(filtered);
    } else if (filterCriteriaValue === 'starred') {
      const filtered = MOCK_EMAILS.filter(email => email.starred);
      setFilteredEmails(filtered);
    } else {
      setFilteredEmails(MOCK_EMAILS);
    }
  };

  const deleteEmailFromList = (emailId: number) => {
    const updatedEmails = filteredEmails.filter(email => email.id !== emailId);
    setFilteredEmails(updatedEmails);
  };

  const markedStared = (emailId: number) => {
    const updatedEmails = filteredEmails.map(email => {
      if (email.id === emailId) {
        return { ...email, starred: !email.starred };
      }
      return email;
    });
    setFilteredEmails(updatedEmails);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>TL Email</Text>
      </View>
      <View style={styles.titleBarContainer}>
        <View style={styles.searchContainer}>
          <TextInput
            placeholder="Search Emails"
            style={styles.searchInput}
            onChangeText={searchtext => onSearchEmail(searchtext)}
          />
        </View>
        <TouchableOpacity
          style={styles.filterContainer}
          onPress={() => onPressFilterEmailsList()}
        >
          <MaterialIcons name="filter-list" size={30} color="#000" />
        </TouchableOpacity>
      </View>
      <View style={styles.emailListContainer}>
        <EmailList
          emails={filteredEmails}
          onSwipeLeft={(gestureState: any, emailId: number) => {
            deleteEmailFromList(emailId);
          }}
          onSwipeRight={(gestureState: any, emailId: number) => {
            markedStared(emailId);
          }}
          onPressStar={id => {
            markedStared(id);
          }}
        />
      </View>
      <ApplyEmailFilterModel
        isFilterModalVisible={isFilterModalVisible}
        onclose={() => setIsFilterModalVisible(false)}
        onSelectFilter={(criteria: string) => {
          onFilterEmailsList(criteria);
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: '5%',
  },

  header: {
    marginBottom: '1%',
  },
  titleBarContainer: {
    marginBottom: '5%',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  searchContainer: {
    width: '90%',
  },
  searchInput: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 8,
  },
  filterContainer: {
    width: '10%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: { fontSize: 24, fontWeight: 'bold' },
  emailListContainer: { flex: 1 },
});

export default LandingScreen;
