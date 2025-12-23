import React, { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Screen } from '../../components/Screen';
import { Card } from '../../components/Card';
import { colors } from '../../theme/colors';
import { listConversations } from '../../data/mockDb';

export default function MessagesListScreen({ navigation }) {
  const [items, setItems] = useState(() => listConversations());

  const refresh = useCallback(() => setItems(listConversations()), []);
  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
        <Text style={styles.subtitle}>Tenant chats and updates</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(x) => x.id}
        contentContainerStyle={{ gap: 12, paddingTop: 12, paddingBottom: 20 }}
        renderItem={({ item }) => (
          <Card onPress={() => navigation.navigate('Chat', { conversationId: item.id })}>
            <Text style={styles.name}>{item.title}</Text>
            <Text style={styles.preview} numberOfLines={2}>
              {item.lastMessage}
            </Text>
          </Card>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No conversations yet.</Text>}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 8, gap: 6 },
  title: { color: colors.text, fontSize: 22, fontWeight: '800' },
  subtitle: { color: colors.muted },
  name: { color: colors.text, fontSize: 16, fontWeight: '800' },
  preview: { color: colors.muted, marginTop: 6, lineHeight: 18 },
  empty: { color: colors.muted, marginTop: 16, lineHeight: 20 },
});

