import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native'; // <-- ADDED Image
import * as Animatable from 'react-native-animatable'; // <-- NEW IMPORT

const ConfirmationScreen = ({ bookingDetails }) => {
  return (
    <View style={styles.container}>
      {/* ANIMATION ADDED */}
      <Animatable.Text animation="bounceIn" style={styles.title}>
        Booking Confirmed! 🥳
      </Animatable.Text>
      {bookingDetails && (
        <Animatable.View animation="fadeIn" delay={500} style={styles.detailsContainer}>
          {/* IMAGE COMPONENT ADDED */}
          <Image source={{ uri: bookingDetails.image }} style={styles.carImage} />
          <Text style={styles.detailText}>Car: {bookingDetails.make} {bookingDetails.model}</Text>
          <Text style={styles.detailText}>Days: {bookingDetails.days}</Text>
          <Text style={styles.detailText}>
            Amount Due on Pickup: R{bookingDetails.totalCost}
          </Text>
        </Animatable.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#e6f7ff', // Light blue background
  },
  title: {
    fontSize: 28, // Larger title
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#0056b3',
  },
  detailsContainer: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  carImage: { // NEW STYLE FOR IMAGE
    width: 250,
    height: 150,
    borderRadius: 10,
    marginBottom: 15,
  },
  detailText: {
    fontSize: 18,
    marginBottom: 10,
    color: '#333',
  },
});

export default ConfirmationScreen;