/*import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Button,
} from "react-native";
import { DetailsScreenProps } from "../navigation/NavStackParams";
import { EMPTY_REPORT, SmartReport } from "../models/smart-report";
import { useEffect, useLayoutEffect, useState } from "react";
import { FIRESTORE_DB } from "../../FirebaseConfig";
import { doc, onSnapshot, updateDoc } from "firebase/firestore";
import { uploadImage } from "../services/firebase-utils";
import EditReport from "../components/EditReport";

const DetailsScreen = ({ navigation, route }: DetailsScreenProps) => {
  const [report, setReport] = useState<SmartReport>(EMPTY_REPORT);
  const [isModalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const reportDocRef = doc(FIRESTORE_DB, `reports/${route.params.reportId}`);

    const subscriber = onSnapshot(reportDocRef, {
      next: (snapshot) => {
        if (snapshot.exists()) {
          setReport({ id: snapshot.id, ...snapshot.data() } as SmartReport);
        }
      },
    });

    // Unsubscribe from events when no longer in use
    return () => subscriber();
  }, [route.params.reportId]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={openEditReport} style={{ marginRight: 10 }}>
          <Text style={{ color: "red" }}>Edit</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const updateReport = async (report: SmartReport) => {
    try {
      // If the report has a Base64 image URL, upload it to Firebase Storage
      if (report.imageUrl.startsWith("data:")) {
        const imageUrl = await uploadImage(
          report.id!,
          report.imageUrl!,
          report.id! + ".png"
        );
        if (imageUrl) {
          report.imageUrl = imageUrl;
        } else {
          console.error("Error uploading image");
          return;
        }
      }

      const reportDocRef = doc(FIRESTORE_DB, `reports/${report.id}`);
      await updateDoc(reportDocRef, {
        title: report.title,
        text: report.text,
        imageUrl: report.imageUrl,
      });
    } catch (error) {
      console.error("Error updating report:", error);
    }
  };

  const openEditReport = () => {
    setModalVisible(true);
  };

  const closeEditReport = () => {
    setModalVisible(false);
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={localStyles.title}>Details Screen</Text>
      <Text style={localStyles.text}>ID: {route.params.reportId}</Text>
      <Text style={localStyles.text}>Title: {report.title}</Text>
      <Text style={localStyles.text}>Text: {report.text}</Text>

      {/* Display the image if available */ /*}
      {report.imageUrl && (
        <Image source={{ uri: report.imageUrl }} style={localStyles.image} />
      )}

      {/* Open edit modal */ /*}
      <EditReport
        isModalVisible={isModalVisible}
        close={closeEditReport}
        addSaveLabel="Save Changes"
        addSaveReport={updateReport}
        report={report} // Pass the current report to the EditReport component
      />

      {/* Option to manually trigger edit */ /*}
      <Button title="Edit Report" onPress={openEditReport} />
    </View>
  );
};

const localStyles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  text: {
    fontSize: 18,
    marginVertical: 10,
  },
  image: {
    width: 200,
    height: 200,
    marginVertical: 20,
    resizeMode: "cover",
  },
});

export default DetailsScreen;*/
