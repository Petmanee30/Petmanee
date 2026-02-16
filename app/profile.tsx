import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 โปรไฟล์ของฉัน</Text>

      <Text>ชื่อ: ผู้ใช้งาน</Text>
      <Text>อีเมล: user@email.com</Text>

      <Link href="/" style={styles.link}>
        กลับหน้าแรก
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  link: {
    marginTop: 20,
    color: "blue",
  },
});