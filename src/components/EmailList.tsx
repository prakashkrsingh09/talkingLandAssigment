import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import GestureRecognizer, {
  swipeDirections,
} from 'react-native-swipe-gestures';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

interface EmailListProps {
  emails: Array<any>;
  onSwipeLeft?: (gestureState: any, emailId: number) => void;
  onSwipeRight?: (gestureState: any, emailId: number) => void;
  onPressStar?: (emailId: number) => void;
}

const EmailList: React.FC<EmailListProps> = (props: EmailListProps) => {
  const navigation = useNavigation();
  const [backgroundColorEmailItem, setBackgroundColorEmailItem] =
    React.useState('white');
  const [gestureName, setGestureName] = React.useState('none');
  const [swipeText, setSwipeText] = React.useState('Swipe Me');
  const config = {
    velocityThreshold: 0.3,
    directionalOffsetThreshold: 80,
  };

  function onSwipeLeft(gestureState: any, id: number) {
    setSwipeText(gestureState);
    props.onSwipeLeft && props.onSwipeLeft(gestureState, id);
  }

  function onSwipeRight(gestureState: any, id: number) {
    setSwipeText(gestureState);
    props.onSwipeRight && props.onSwipeRight(gestureState, id);
  }

  const onSwipe = (gestureNameValue: any, gestureState: any) => {
    const { SWIPE_LEFT, SWIPE_RIGHT } = swipeDirections;
    setGestureName(gestureNameValue);
    console.log('gestureName', gestureNameValue);
    console.log('gestureState', gestureState);
    switch (gestureName) {
      case SWIPE_LEFT:
        setBackgroundColorEmailItem('blue');
        break;
      case SWIPE_RIGHT:
        setBackgroundColorEmailItem('yellow');
        break;
    }
  };

  const updateStarredStatus = useCallback(
    (emailId: number) => {
      props.onPressStar && props.onPressStar(emailId);
    },
    [props.onPressStar],
  );

  const renderItem = useCallback(({ item }: any) => {
    return (
      <View
        style={[
          styles.emailItem,
          {
            backgroundColor: item.read ? '#f0f0f0' : '#ffffff',
          },
        ]}
      >
        <GestureRecognizer
          onSwipe={(direction, state) => onSwipe(direction, state)}
          onSwipeLeft={state => onSwipeLeft(state, item.id)}
          onSwipeRight={state => onSwipeRight(state, item.id)}
          config={config}
          style={[
            styles.gestureRecognizerConatiner,
            {
              backgroundColor: backgroundColorEmailItem,
            },
          ]}
        >
          <TouchableOpacity
            onPress={() => {
              console.log('Pressed email item: ', item.id);
              navigation.navigate('EmailDetails', { emailData: item });
            }}
            style={{
              backgroundColor: item.read ? '#f0f0f0' : '#ffffff',
            }}
          >
            <View style={styles.emailItemHeader}>
              <Text style={styles.sender}>{item.sender}</Text>
              <TouchableOpacity onPress={() => updateStarredStatus(item.id)}>
                {item.starred ? (
                  <MaterialIcons name="star" size={30} color={'#fcd12A'} />
                ) : (
                  <EvilIcons name="star" size={30} />
                )}
              </TouchableOpacity>
            </View>

            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between' }}
            >
              <Text style={styles.subject}>{item.subject}</Text>
              <Text style={styles.timestamp}>
                {new Date(item.timestamp).toLocaleString()}
              </Text>
            </View>
            <Text>{swipeText}</Text>
          </TouchableOpacity>
        </GestureRecognizer>
      </View>
    );
  }, []);

  return (
    <FlatList
      data={props.emails}
      renderItem={renderItem}
      keyExtractor={item => item.id.toString()}
    />
  );
};

export default EmailList;

const styles = StyleSheet.create({
  emailItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  sender: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  subject: {
    fontSize: 14,
    color: '#555',
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  gestureRecognizerConatiner: {
    flex: 1,
  },
  emailItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
