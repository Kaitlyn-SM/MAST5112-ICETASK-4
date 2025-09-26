import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Modal, Button, TextInput, Image } from 'react-native'; // <-- ADDED Image
import * as Animatable from 'react-native-animatable'; // <-- NEW IMPORT

const CustomerScreen = ({ cars, onBookCar }) => {
  const [selectedCar, setSelectedCar] = useState(null);
  const [days, setDays] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [totalCost, setTotalCost] = useState(0);

  const handleCarSelect = (car) => {
    setSelectedCar(car);
    setModalVisible(true);
    setTotalCost(0); // Reset total cost when opening modal
    setDays(''); // Clear days input when opening modal
  };

  const handleCalculateTotal = () => {
    if (days && selectedCar && !isNaN(parseFloat(days))) {
      const total = parseFloat(days) * selectedCar.cost;
      setTotalCost(total);
    }
  };

  const handleConfirmBooking = () => {
    if (days && selectedCar && totalCost > 0) {
      onBookCar({ ...selectedCar, days: parseInt(days), totalCost });
      setModalVisible(false);
      setSelectedCar(null);
      setDays('');
      setTotalCost(0);
    } else {
        alert('Please calculate the total cost first.');
    }
  };

  const handleCancelBooking = () => {
    setModalVisible(false);
    setSelectedCar(null);
    setDays('');
    setTotalCost(0);
  };

  const renderCarItem = ({ item }) => (
    // ANIMATION ADDED to each list item
    <Animatable.View animation="fadeInUp" duration={500}>
      <TouchableOpacity
        style={styles.carItem}
        onPress={() => handleCarSelect(item)}
        activeOpacity={0.7} // Press-down animation
      >
        {/* IMAGE COMPONENT ADDED */}
        <Image source={{ uri: item.image }} style={styles.carImage} />
        <View style={styles.carDetails}>
          <Text style={styles.carText}>{`${item.make} ${item.model}`}</Text>
          <Text style={styles.carCost}>R{item.cost} / day</Text>
        </View>
      </TouchableOpacity>
    </Animatable.View>
  );

  return (
    <View style={styles.container}>
      <Animatable.Text animation="fadeInDown" style={styles.title}>
        Available Cars
      </Animatable.Text>
      <FlatList
        data={cars}
        renderItem={renderCarItem}
        keyExtractor={(item) => item.make + item.model}
      />

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={handleCancelBooking}
      >
        <View style={styles.centeredView}>
          {/* ANIMATION ADDED to the modal content */}
          <Animatable.View animation="zoomIn" style={styles.modalView}>
            {selectedCar && (
              <>
                <Text style={styles.modalTitle}>{`Book ${selectedCar.make} ${selectedCar.model}`}</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Number of days"
                  keyboardType="numeric"
                  value={days}
                  onChangeText={setDays}
                />
                <Button title="Calculate Total" onPress={handleCalculateTotal} />
                {totalCost > 0 && (
                  <Text style={styles.totalText}>Total: R{totalCost}</Text>
                )}
                <View style={styles.buttonContainer}>
                  <Button
                    title="Confirm Booking"
                    onPress={handleConfirmBooking}
                    disabled={!totalCost} // Disable until total is calculated
                  />
                  <Button title="Cancel" onPress={handleCancelBooking} color="red" />
                </View>
              </>
            )}
          </Animatable.View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5', // Added background
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  carItem: {
    flexDirection: 'row', // Layout image and text horizontally
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000', // Added shadow for depth
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  carImage: { // NEW STYLE FOR IMAGE
    width: 100,
    height: 70,
    borderRadius: 8,
    marginRight: 15,
  },
  carDetails: {
    flex: 1,
  },
  carText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  carCost: {
    fontSize: 16,
    color: '#666',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Darker backdrop
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    width: 200,
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
    color: '#007bff',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 15,
  },
});

export default CustomerScreen;