// screens/AddStudent.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import axios from 'axios';

export default function AddStudent() {
  const [student, setStudent] = useState({
    student_id: '',
    full_name: '',
    course: '',
    year_level: '',
  });

  const handleChange = (field, value) => {
    setStudent({ ...student, [field]: value });
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/students/', student);
      Alert.alert('Success', 'Student added successfully!');
      setStudent({ student_id: '', full_name: '', course: '', year_level: '' });
    } catch (error) {
      console.log(error.response.data);
      Alert.alert('Error', 'Failed to add student.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add New Student</Text>
      <TextInput
        style={styles.input}
        placeholder="Student ID"
        value={student.student_id}
        onChangeText={(text) => handleChange('student_id', text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={student.full_name}
        onChangeText={(text) => handleChange('full_name', text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Course"
        value={student.course}
        onChangeText={(text) => handleChange('course', text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Year Level"
        value={student.year_level}
        onChangeText={(text) => handleChange('year_level', text)}
      />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});
