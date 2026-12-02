import { useEffect, useState } from 'react';
import { Alert, Pressable, Text } from 'react-native';
import styles from './styles';

export default function Section({
  title,
  content,
  backgroundColor = '#ffffff',
  order,
}) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    console.log(`Section "${title}" đã được hiển thị`);
    return () => {
      console.log(`Section "${title}" đã bị gỡ khỏi giao diện`);
    };
  }, [title]);

  const displayTitle =
    order != null ? `Section ${order}: ${title}` : title;

  const handlePress = () => {
    Alert.alert('Thông báo', `Bạn đã click vào ${title} - ${content}`);
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.container,
        { backgroundColor },
        pressed && { opacity: 0.6 },
      ]}
    >
      <Text style={styles.title}>{displayTitle}</Text>

      {visible && <Text style={styles.content}>{content}</Text>}

      <Pressable
        onPress={(e) => {
          e?.stopPropagation?.();
          setVisible((prev) => !prev);
        }}
        style={styles.toggleButton}
      >
        <Text style={styles.toggleText}>
          {visible ? 'Ẩn nội dung' : 'Hiện nội dung'}
        </Text>
      </Pressable>
    </Pressable>
  );
}
