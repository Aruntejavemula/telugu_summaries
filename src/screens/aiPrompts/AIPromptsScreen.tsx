import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Colors, Gradients } from '../../constants/colors';
import { LoadingView } from '../../components/common/LoadingView';
import { AIPrompt } from '../../models/types';
import { USE_MOCK_DATA } from '../../config';
import { MOCK_AI_PROMPTS } from '../../mocks/mockData';

type AIPromptsScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, object>>;
  route: RouteProp<{ AIPrompts: { summaryId: string } }, 'AIPrompts'>;
};

export function AIPromptsScreen({ navigation, route }: AIPromptsScreenProps) {
  const { summaryId } = route.params;
  const [prompts, setPrompts] = useState<AIPrompt[]>([]);
  const [loading, setLoading] = useState(true);
  const [customPrompt, setCustomPrompt] = useState('');
  const [selectedPrompt, setSelectedPrompt] = useState<AIPrompt | null>(null);
  const [response, setResponse] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        if (USE_MOCK_DATA) {
          setPrompts(MOCK_AI_PROMPTS);
        } else {
          const { getAIPrompts } = await import('../../services/aiPromptsRepository');
          const result = await getAIPrompts();
          setPrompts(result);
        }
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handlePromptSelect = (prompt: AIPrompt) => {
    setSelectedPrompt(prompt);
    setResponse(`AI response for "${prompt.title}" will appear here.\n\nThis feature requires a backend AI integration to generate responses based on the book summary content.`);
  };

  if (loading) return <LoadingView />;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={Colors.navy} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Ask Tanga AI</Text>
        <View style={{ width: 24 }} />
      </View>

      {response ? (
        <View style={styles.responseContainer}>
          <View style={styles.promptBubble}>
            <Text style={styles.promptBubbleText}>
              {selectedPrompt?.title ?? customPrompt}
            </Text>
          </View>
          <View style={styles.responseBubble}>
            <MaterialIcons
              name="auto-awesome"
              size={20}
              color={Colors.yaleBlue}
              style={styles.responseIcon}
            />
            <Text style={styles.responseText}>{response}</Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              setResponse(null);
              setSelectedPrompt(null);
            }}
            style={styles.newQuestionButton}
          >
            <Text style={styles.newQuestionText}>Ask another question</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <Text style={styles.sectionTitle}>Suggested prompts</Text>
          <FlatList
            data={prompts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.promptCard}
                onPress={() => handlePromptSelect(item)}
                activeOpacity={0.7}
              >
                <Text style={styles.promptTitle}>{item.title}</Text>
                <Text style={styles.promptDescription} numberOfLines={2}>
                  {item.description}
                </Text>
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.promptList}
          />

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Or ask your own question..."
              placeholderTextColor={Colors.silverFoil}
              value={customPrompt}
              onChangeText={setCustomPrompt}
              multiline
            />
            <TouchableOpacity
              onPress={() => {
                if (customPrompt.trim()) {
                  setResponse(
                    `AI response for your question will appear here.\n\nThis feature requires backend AI integration.`,
                  );
                }
              }}
              disabled={!customPrompt.trim()}
            >
              <LinearGradient
                colors={Gradients.primary}
                style={styles.sendButton}
              >
                <MaterialIcons name="send" size={20} color={Colors.white} />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cultured,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.navy,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.auroMetalSaurus,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  promptList: {
    padding: 16,
    gap: 10,
  },
  promptCard: {
    backgroundColor: Colors.cultured,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.azureishWhite,
  },
  promptTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.navy,
    marginBottom: 4,
  },
  promptDescription: {
    fontSize: 13,
    color: Colors.auroMetalSaurus,
    lineHeight: 18,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.cultured,
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.cultured,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    maxHeight: 100,
    color: Colors.navy,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  responseContainer: {
    flex: 1,
    padding: 16,
  },
  promptBubble: {
    alignSelf: 'flex-end',
    backgroundColor: Colors.yaleBlue,
    borderRadius: 16,
    borderBottomRightRadius: 4,
    padding: 12,
    maxWidth: '80%',
    marginBottom: 16,
  },
  promptBubbleText: {
    color: Colors.white,
    fontSize: 14,
  },
  responseBubble: {
    flexDirection: 'row',
    backgroundColor: Colors.cultured,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    padding: 16,
    maxWidth: '85%',
    alignItems: 'flex-start',
  },
  responseIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  responseText: {
    flex: 1,
    fontSize: 14,
    color: Colors.tangaGray,
    lineHeight: 22,
  },
  newQuestionButton: {
    alignSelf: 'center',
    marginTop: 24,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.azureishWhite,
  },
  newQuestionText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.yaleBlue,
  },
});
