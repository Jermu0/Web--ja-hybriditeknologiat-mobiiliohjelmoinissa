import { CameraView, CameraType, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [scanned, setScanned] = useState(false)
  const [permission, requestPermission] = useCameraPermissions();
  const [scanResult, setScanResult] = useState<BarcodeScanningResult | null>(null)

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.Permissioncontainer}>
        <Text>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  const handleScanned = (result: BarcodeScanningResult) => {
    if (scanned) return
    setScanned(true)
    setScanResult(result)
    //console.log("Type", result.type, "Data", result.data)
  }


  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera} facing="back"
        barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8', 'code128'] }}
        onBarcodeScanned={scanned ? undefined : handleScanned}
      />

      {scanned && (
        <View style={styles.overlay}>
          <Text style={styles.text}>{scanResult?.data}</Text>
          <Button title='Scan again' onPress={() => {
            setScanned(false)
            setScanResult(null)
          }} />
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  Permissioncontainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: 100,
    padding: 20,
    alignItems: 'center',
    backgroundColor: 'grey',
    width: '60%'
  },
  camera: {
    flex: 1
  },
  text: {
    fontSize: 24,
    marginBottom: 10,
    color: 'white',
  },
});