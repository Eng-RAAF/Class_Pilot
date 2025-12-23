import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { colors } from '../../theme/colors';
import { getConversation, sendMessage } from '../../data/mockDb';

export default function ChatScreen({ route }) {
  const { conversationId } = route.params;
  const [draft, setDraft] = useState('');
  const [tick, setTick] = useState(0);

  const convo = useMemo(() => getConversation(conversationId), [conversationId, tick]);

  if (!convo) {
    return (
      <Screen>
        <Text style={styles.title}>Conversation not found.</Text>
      </Screen>
    );
  }

  function onSend() {
    if (!draft.trim()) return;
    sendMessage(conversationId, draft);
    setDraft('');
    setTick((t) => t + 1);
  }

  return (
    <Screen padded={false}>
      <FlatList
        data={convo.items}
        keyExtractor={(x) => x.id}
        contentContainerStyle={{ padding: 16, gap: 10, paddingBottom: 90 }}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.from === 'manager' ? styles.mine : styles.theirs]}>
            <Text style={styles.bubbleText}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.composer}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder="Write a message…"
          placeholderTextColor={colors.muted}
          style={styles.input}
        />
        <Pressable onPress={onSend} style={styles.send}>
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 20, fontWeight: '800' },
  bubble: {
    maxWidth: '85%',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  mine: { alignSelf: 'flex-end', backgroundColor: 'rgba(109,140,255,0.18)', borderColor: 'rgba(109,140,255,0.35)' },
  theirs: { alignSelf: 'flex-start', backgroundColor: colors.surface, borderColor: colors.border },
  bubbleText: { color: colors.text, lineHeight: 18 },
  composer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 12,
    flexDirection: 'row',
    gap: 10,
    backgroundColor: colors.bg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  input: {
    flex: 1,
    color: colors.text,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  send: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: colors.primary,
  },
  sendText: { color: colors.text, fontWeight: '900' },
});

