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
      <View
        style={styles.modalContainer}
      >
        <TouchableOpacity
          onPress={() => props.onclose()}
          style={styles.closeButton}
        >
          <MaterialIcons name="close" size={30} color="#000" />
        </TouchableOpacity>

        <Text>Filter Options</Text>

        <TouchableOpacity
          style={styles.filterOption}
          onPress={() => {
            props.onSelectFilter('unread');
            props.onclose()
          }}
        >
          <Text>Filter by Unread</Text>
        </TouchableOpacity>
        <TouchableOpacity
                  style={styles.filterOption}

          onPress={() => {
            props.onSelectFilter('read');
            props.onclose()
          }}
        >
          <Text>Filter by read</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.filterOption}

          onPress={() => {
            props.onSelectFilter('starred');
            props.onclose()
          }}
        >
          <Text>Filter by stared</Text>
        </TouchableOpacity>

                <TouchableOpacity
          style={styles.filterOption}

          onPress={() => {
            props.onSelectFilter('');
            props.onclose()
          }}
        >
          <Text>clear filter</Text>
        </TouchableOpacity>

        {/* Implement filter options here */}
      </View>
    </Modal>
  );
};

export default ApplyEmailFilterModel;

const styles = StyleSheet.create({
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
    marginTop: "5%",
  },
});

