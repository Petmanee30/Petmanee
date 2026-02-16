import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, SafeAreaView, TextInput } from 'react-native';

export default function FacebookRealClone() {
  const [likes, setLikes] = useState(45);
  const [isLiked, setIsLiked] = useState(false);
  const [imgUrl, setImgUrl] = useState('https://picsum.photos/500/350');

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const changeImage = () => {
    setImgUrl(`https://picsum.photos/500/350?random=${Math.random()}`);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f0f2f5' }}>
      {/* Header */}
      <View style={styles.fbHeader}>
        <Text style={styles.fbLogo}>facebook</Text>
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity style={styles.headerIcon}><Text>🔍</Text></TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}><Text>💬</Text></TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* What's on your mind? Section */}
        <View style={styles.inputContainer}>
          <View style={styles.inputRow}>
            <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png' }} style={styles.avatarSmall} />
            <TouchableOpacity style={styles.inputButton}>
              <Text style={{ color: '#65676b' }}>คุณกำลังคิดอะไรอยู่?</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.divider} />
          <View style={styles.postOptions}>
            <TouchableOpacity style={styles.optionBtn}><Text>🎥 ไลฟ์สด</Text></TouchableOpacity>
            <TouchableOpacity style={styles.optionBtn}><Text>🖼️ รูปภาพ</Text></TouchableOpacity>
            <TouchableOpacity style={styles.optionBtn}><Text>📍 เช็คอิน</Text></TouchableOpacity>
          </View>
        </View>

        {/* Stories Section */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storySection}>
          <View style={[styles.storyCard, { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd' }]}>
             <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png' }} style={styles.storyImageTop} />
             <Text style={styles.storyTextBlack}>สร้างสตอรี่</Text>
             <View style={styles.addStoryBtn}><Text style={{color: '#fff', fontWeight: 'bold'}}>+</Text></View>
          </View>
          {[1, 2, 3, 4].map((i) => (
            <View key={i} style={styles.storyCard}>
              <Image source={{ uri: `https://picsum.photos/200/300?sig=${i}` }} style={styles.storyImage} />
              <View style={styles.storyAvatar} />
              <Text style={styles.storyText}>User {i}</Text>
            </View>
          ))}
        </ScrollView>

        {/* The Post Card */}
        <View style={styles.postCard}>
          <View style={styles.header}>
            <Image source={{ uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png' }} style={styles.avatar} />
            <View>
              <Text style={styles.userName}>Petmanee Dev</Text>
              <Text style={styles.time}>เมื่อสักครู่ · 🌎</Text>
            </View>
          </View>

          <Text style={styles.postText}>ยินดีต้อนรับสู่ Facebook Clone ที่เขียนด้วย React Native! ลองกดเปลี่ยนรูปดูนะ 🚀</Text>

          <TouchableOpacity onPress={changeImage} activeOpacity={0.9}>
            <Image source={{ uri: imgUrl }} style={styles.postImage} />
          </TouchableOpacity>

          <View style={styles.stats}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
               <View style={styles.likeIconCircle}><Text style={{fontSize: 10}}>👍</Text></View>
               <Text style={styles.statsText}>{likes}</Text>
            </View>
            <Text style={styles.statsText}>ความเห็น 8 รายการ</Text>
          </View>

          <View style={styles.actionSection}>
            <TouchableOpacity onPress={handleLike} style={styles.actionBtn}>
              <Text style={{ fontSize: 18, color: isLiked ? '#1877F2' : '#65676b' }}>{isLiked ? '💙' : '👍'}</Text>
              <Text style={[styles.btnText, { color: isLiked ? '#1877F2' : '#65676b' }]}>ถูกใจ</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <Text style={{ fontSize: 18 }}>💬</Text>
              <Text style={styles.btnText}>แสดงความเห็น</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <Text style={{ fontSize: 18 }}>➡️</Text>
              <Text style={styles.btnText}>แชร์</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fbHeader: { height: 60, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15 },
  fbLogo: { color: '#1877F2', fontSize: 28, fontWeight: 'bold', letterSpacing: -1 },
  headerIcon: { width: 35, height: 35, backgroundColor: '#eee', borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  inputContainer: { backgroundColor: '#fff', padding: 12, marginTop: 8 },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  avatarSmall: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  inputButton: { flex: 1, height: 40, borderRadius: 20, borderWidth: 1, borderColor: '#ddd', justifyContent: 'center', paddingLeft: 15 },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 10 },
  postOptions: { flexDirection: 'row', justifyContent: 'space-around' },
  optionBtn: { alignItems: 'center' },
  storySection: { padding: 10, backgroundColor: '#fff', marginTop: 8 },
  storyCard: { width: 100, height: 170, borderRadius: 12, marginRight: 8, overflow: 'hidden', position: 'relative' },
  storyImage: { width: '100%', height: '100%' },
  storyImageTop: { width: '100%', height: '70%' },
  storyAvatar: { position: 'absolute', top: 8, left: 8, width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: '#1877F2', backgroundColor: '#ddd' },
  storyText: { position: 'absolute', bottom: 8, left: 8, color: '#fff', fontWeight: 'bold', fontSize: 12 },
  storyTextBlack: { textAlign: 'center', marginTop: 15, fontWeight: 'bold', fontSize: 11 },
  addStoryBtn: { position: 'absolute', top: '65%', alignSelf: 'center', backgroundColor: '#1877F2', width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  postCard: { backgroundColor: 'white', marginTop: 10 },
  header: { flexDirection: 'row', padding: 12, alignItems: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  userName: { fontWeight: 'bold', fontSize: 16 },
  time: { color: 'gray', fontSize: 12 },
  postText: { paddingHorizontal: 12, paddingBottom: 10, fontSize: 15 },
  postImage: { width: '100%', height: 300 },
  stats: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, borderBottomWidth: 0.5, borderBottomColor: '#eee' },
  likeIconCircle: { width: 18, height: 18, backgroundColor: '#1877F2', borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginRight: 5 },
  statsText: { color: '#65676b', fontSize: 13 },
  actionSection: { flexDirection: 'row', borderBottomWidth: 8, borderBottomColor: '#f0f2f5' },
  actionBtn: { flex: 1, flexDirection: 'row', padding: 10, alignItems: 'center', justifyContent: 'center' },
  btnText: { fontWeight: '600', fontSize: 13, color: '#65676b', marginLeft: 5 }
});