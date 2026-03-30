import { View, Button, Modal, Text, Image, Pressable } from "react-native";
import styles from "../cssStyles/styles";
import {
  Camera,
  CameraMode,
  CameraType,
  CameraView,
  PermissionStatus,
  useCameraPermissions,
} from "expo-camera";
import React, { useEffect, useRef, useState } from "react";

const TakePicture = (props: any) => {
  const [cameraPermission, setCameraPermission] = useState<boolean | null>(
    null
  );
  const ref = useRef<CameraView>(null);
  const [facing, setFacing] = useState<CameraType>("back");

  const permisionFunction = async () => {
    const cameraPermission = await Camera.requestCameraPermissionsAsync();

    setCameraPermission(cameraPermission.status === PermissionStatus.GRANTED);

    if (cameraPermission.status !== PermissionStatus.GRANTED) {
      alert("Permission for camera access needed.");
    }
  };

  useEffect(() => {
    permisionFunction();
  }, []);

  const takePicture = async () => {
    if (ref.current) {
      const data = await ref.current.takePictureAsync();
      props.setImage(data?.uri);
      closeCamera();
    }
  };

  const closeCamera = () => {
    props.closeCamera();
  };

  return (
    <Modal visible={props.isModalVisible}>
      <View style={styles.container}>
        <View style={styles.cameraContainer}>
          <CameraView
            ref={ref}
            style={styles.fixedRatio}
            facing={facing}
            ratio={"1:1"}
          >
            <View>
              <Button title={"Take Picture"} onPress={takePicture} />
              <Button
                title={"Flip"}
                onPress={() => {
                  setFacing(facing === "back" ? "front" : "back");
                }}
              />
              <Button title={"Close"} onPress={closeCamera} />
            </View>
          </CameraView>
        </View>
      </View>
    </Modal>
  );
};

export default TakePicture;
