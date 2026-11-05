import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Modal, Pressable } from 'react-native';

export default function App() {
  const [showModal, setShowModal] = useState<boolean>(false)

  return (
    <View style={styles.container}>
        <Pressable onPress={() => setShowModal(true)}>
          <Text style={styles.heading}>Show Modal message</Text>
        </Pressable>
      <Modal 
        visible={showModal}
        onRequestClose={() => setShowModal(false)}

      >
      <View style={styles.modalBox}>
        <Text style={styles.modalMessage}>This is modal...</Text>
          <Pressable onPress={() => setShowModal(false)}>
           <Text style={styles.modalClose}>Close</Text>
          </Pressable>
        </View>
          </Modal>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  heading: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  modalBox: {
    marginTop: 100,
    backgroundColor: 'lightgrey',
    padding: 35,

  },

  modalMessage: {
    fontSize: 20,
    textAlign: 'center',
    position: 'relative',
    marginBottom: 20,
  },

  modalClose: {
    marginTop: 20,
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },

});
