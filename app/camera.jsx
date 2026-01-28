import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { Camera } from 'expo-camera';
import { styled } from 'nativewind';
import BottomNavBar from './components/navBar';
import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import * as FileSystem from 'expo-file-system';
import { SCANNER_API_URL } from "./config/api";


const Container = styled(View);
const CaptureButton = styled(TouchableOpacity);
const ButtonText = styled(Text);

export default function CameraScreen() {
  const [hasPermission, setHasPermission] = useState(null);
  const [cameraRef, setCameraRef] = useState(null);
  const [type, setType] = useState(Camera.Constants.Type.back);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
      console.log(`Camera permission status: ${status}`);
    })();
  }, []);

  useFocusEffect(
    useCallback(() => {
      setCapturedPhoto(null);
      return () => {
        setCameraRef(null);
      };
    }, [])
  );

  if (hasPermission === null) {
    return <View />;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  const takePicture = async () => {
    if (cameraRef) {
      try {
        setLoading(true);
        const photo = await cameraRef.takePictureAsync();
        const photoUri = photo.uri;
        console.log(`Photo taken: ${photoUri}`);

        const newPhotoUri = `${FileSystem.documentDirectory}photos/photo_${Date.now()}.jpg`;
        await FileSystem.copyAsync({
          from: photoUri,
          to: newPhotoUri,
        });
        console.log(`Photo copied to: ${newPhotoUri}`);

        await FileSystem.deleteAsync(photoUri);

        console.log('Creating FormData...');
        const formData = new FormData();
        formData.append('image', {
          uri: newPhotoUri,
          name: `photo_${Date.now()}.jpg`,
          type: 'image/jpeg',
        });

        console.log('FormData created:', formData);

        console.log('Sending the image to the API...');
        const response = await fetch(`${SCANNER_API_URL}/identify`, {

          method: 'POST',
          body: formData,
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        if (!response.ok) {
          throw new Error('Error al enviar la imagen a la API');
        }

        console.log('Image sent to the API');

        const data = await response.json();
        console.log('Response from API:', data);

        setCapturedPhoto({ uri: newPhotoUri });

        console.log('Navigating to the results view...');
        router.push({ pathname: '/results', params: { photoUri: newPhotoUri, foodData: JSON.stringify(data) } });

      } catch (error) {
        console.error('Error al procesar la imagen:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <Container className="flex-1 relative">
      {capturedPhoto ? (
        <Image source={capturedPhoto} style={StyleSheet.absoluteFillObject} />
      ) : (
        <Camera style={StyleSheet.absoluteFillObject} type={type} ref={(ref) => setCameraRef(ref)}>
          <View style={styles.cameraView}>
            <TouchableOpacity
              style={styles.flipButton}
              onPress={() => {
                setType(
                  type === Camera.Constants.Type.back
                    ? Camera.Constants.Type.front
                    : Camera.Constants.Type.back
                );
              }}>
              <Text style={styles.flipText}> Flip </Text>
            </TouchableOpacity>
          </View>
        </Camera>
      )}
      <View style={styles.captureButtonContainer}>
        <CaptureButton className="bg-pink-500 p-3 rounded-full" onPress={takePicture}>
          <ButtonText className="text-white text-lg font-bold px-8">Escanear</ButtonText>
        </CaptureButton>
      </View>
      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#0000ff" />
          <Text>Loading...</Text>
        </View>
      )}
      <BottomNavBar />
    </Container>
  );
}

const styles = StyleSheet.create({
  cameraView: {
    flex: 1,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    marginBottom: 30,
  },
  flipButton: {
    flex: 0.1,
    alignSelf: 'flex-end',
    alignItems: 'center',
    marginBottom: 20,
  },
  flipText: {
    fontSize: 18,
    marginBottom: 10,
    color: 'white',
  },
  captureButtonContainer: {
    position: 'absolute',
    bottom: 120,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  loading: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});
