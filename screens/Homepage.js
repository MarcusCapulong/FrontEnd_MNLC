import React from 'react';
import { View, Text, Button } from 'react-native';

export default function Homepage({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20 }}>Welcome to Homepage!</Text>
      <Button title="Go to Student List" onPress={() => navigation.navigate('StudentList')} />
      <Button title="Add Student" onPress={() => navigation.navigate('AddStudent')} />
    </View>
  );
}
