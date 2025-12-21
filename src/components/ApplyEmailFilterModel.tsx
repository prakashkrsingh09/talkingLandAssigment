import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

interface ApplyEmailFilterModelProps {
  isFilterModalVisible: boolean;
  onclose: () => void;
  onSelectFilter: (criteria: string) => void;
}

const ApplyEmailFilterModel = (props: ApplyEmailFilterModelProps) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={props.isFilterModalVisible}
    >
      <View style={styles.modalContainer}>
        <View style={styles.headerContainerStyle}>
          <Text style={styles.headerTextStyle}>Filter Options</Text>
          <TouchableOpacity
            onPress={() => props.onclose()}
            style={styles.closeButton}
          >
            <MaterialIcons name="close" size={30} color="#000" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.filterOption}
          onPress={() => {
            props.onSelectFilter('unread');
            props.onclose();
          }}
        >
          <Text style={styles.buttonTextStyle}>Filter by Unread</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.filterOption}
          onPress={() => {
            props.onSelectFilter('read');
            props.onclose();
          }}
        >
          <Text style={styles.buttonTextStyle}>Filter by read</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.filterOption}
          onPress={() => {
            props.onSelectFilter('starred');
            props.onclose();
          }}
        >
          <Text style={styles.buttonTextStyle}>Filter by stared</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.filterOption}
          onPress={() => {
            props.onSelectFilter('');
            props.onclose();
          }}
        >
          <Text style={styles.buttonTextStyle}>Clear filter</Text>
        </TouchableOpacity>

        {/* Implement filter options here */}
      </View>
    </Modal>
  );
};

export default ApplyEmailFilterModel;

const styles = StyleSheet.create({
  headerContainerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerTextStyle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  modalContainer: {
    width: '80%',
    height: '70%',
    backgroundColor: '#a29898ff',
    alignSelf: 'center',
    alignContent: 'center',
    marginTop: '30%',
    padding: 20,
    borderRadius: 10,
  },
  closeButton: {
    alignSelf: 'flex-end',
  },
  filterOption: {
    marginTop: '5%',
    paddingVertical: '2%',
    borderWidth: 1,
    paddingHorizontal: '2%',
    borderRadius: 10,
    borderColor: '#f7f3f3ff',
    alignItems: 'center',
  },
  buttonTextStyle: {
    fontSize: 18,
  },
});
