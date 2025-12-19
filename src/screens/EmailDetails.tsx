import React from "react";
import {View, Text, StyleSheet} from "react-native";

const EmailDetails: React.FC = ({ route }:any) => {
    const { emailData } = route.params;
    console.log('EmailDetails received emailData:', emailData);

    return (
        <View style={styles.container}>
            <View>
                 <View>
                    <Text style={styles.subject}>Subject: {emailData.subject}</Text>
                </View>
                    <View style={styles.senderTimestampContainer}>
                    <Text style={styles.title}>from</Text>

                    <Text style={styles.title}>{emailData.sender}</Text>
                    
                </View>                 

                <View style={styles.senderTimestampContainer}>
                    <Text style={styles.title}>at</Text>
                    <Text style={styles.title}>{new Date(emailData.timestamp).toLocaleString()}</Text>
                </View>
               
            </View>
            <Text style={styles.content}>{emailData.body}</Text>
        </View>
    );

}

export default EmailDetails;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 16,
        
    },
    content: {
        fontSize: 16,
        color: '#333',
    },
    senderTimestampContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    subject: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
    },
});         