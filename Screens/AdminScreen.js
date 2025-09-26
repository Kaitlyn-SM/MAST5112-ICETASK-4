import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity } from 'react-native';
import * as Animatable from 'react-native-animatable'; // <-- NEW IMPORT

const AdminScreen = ({ onAddCar }) => {
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [cost, setCost] = useState('');
  const [image, setImage] = useState(''); // <-- NEW STATE FOR IMAGE URL

  const handleAddCar = () => {
    if (make && model && cost && image) { // <-- ADDED image validation
      onAddCar({ make, model, cost: parseFloat(cost), image }); // <-- ADDED image to the car object
      // Clear input fields after adding a car
      setMake('');
      setModel('');
      setCost('');
      setImage(''); // <-- Clear image input
      alert('Car added successfully!');
    } else {
      alert('Please fill in all fields.');
    }
  };

  return (
    <View style={styles.container}>
      {/* ANIMATION ADDED */}
      <Animatable.Text animation="fadeInDown" style={styles.title}>
        Add a Car
      </Animatable.Text>
      <Animatable.View animation="fadeIn" delay={300}>
        <TextInput
          style={styles.input}
          placeholder="Make"
          value={make}
          onChangeText={setMake}
        />
        <TextInput
          style={styles.input}
          placeholder="Model"
          value={model}
          onChangeText={setModel}
        />
        <TextInput
          style={styles.input}
          placeholder="Cost per day"
          keyboardType="numeric"
          value={cost}
          onChangeText={setCost}
        />
        {/* NEW INPUT FIELD FOR IMAGE */}
        <TextInput
          style={styles.input}
          placeholder="Image URL"
          value={image}
          onChangeText={setImage}
        />
        {/* Button changed to TouchableOpacity for better styling */}
        <TouchableOpacity onPress={handleAddCar} style={styles.addButton}>
          <Text style={styles.addButtonText}>Add Car</Text>
        </TouchableOpacity>
      </Animatable.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5', // Added background
  },
  title: {
    fontSize: 28, // Increased font size
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  input: {
    height: 50, // Adjusted height
    borderColor: '#ccc', // Lighter border
    borderWidth: 1,
    borderRadius: 8, // Rounded corners
    marginBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  },
  addButton: {
    backgroundColor: '#007bff', // Blue button
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AdminScreen;