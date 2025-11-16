import axios from "axios";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const ChatScreen = () => {
  const chatId = 1;
  const [messages, setMessages] = useState<any>();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation(); // Initialize useTranslation hook for language

  useEffect(() => {
    axios
      .get(`http://192.168.1.105:3000/messages?chatId=${chatId}`)
      .then((response) => {
        setMessages(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [chatId]);

  const sendMessage = () => {
    if (message) {
      axios
        .post("http://192.168.1.105:3000/messages", {
          chatId,
          senderId: 1, // Replace with the sender's user ID
          content: message,
          timestamp: new Date().toISOString(),
        })
        .then((response) => {
          setMessages((prevMessages: any) => [...prevMessages, response?.data]);
          setMessage("");
        })
        .catch((error) => console.error(error));
    }
  };

  const renderMessage = ({ item }: any) => (
    <View
      style={[
        styles.messageContainer,
        item.senderId === 1 ? styles.sentMessage : styles.receivedMessage,
      ]}
    >
      <Text
        style={[
          styles.messageText,
          item.senderId === 1 ? styles.sentText : styles.receivedText,
        ]}
      >
        {item?.sender?.name}: {item.content}
      </Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#007bff" />
        </View>
      ) : (
        <FlatList
          data={messages}
          keyExtractor={(item: any) => item.id.toString()}
          renderItem={renderMessage}
          contentContainerStyle={styles.chatContainer}
          inverted // To show the latest messages at the bottom
        />
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={message}
          onChangeText={setMessage}
          placeholder={t("type_message")}
          placeholderTextColor="#777"
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  chatContainer: {
    paddingBottom: 20,
    paddingHorizontal: 15,
  },
  messageContainer: {
    marginVertical: 10,
    maxWidth: "75%",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: "#e1e1e1",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
  },
  sentMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#4CAF50", // Green for sent messages
  },
  receivedMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#B0BEC5", // Gray for received messages
  },
  messageText: {
    fontSize: 16,
    color: "#fff",
    paddingVertical: 5,
  },
  sentText: {
    textAlign: "right",
  },
  receivedText: {
    textAlign: "left",
  },
  inputContainer: {
    flexDirection: "row",
    padding: 10,
    backgroundColor: "#fff",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  input: {
    flex: 1,
    height: 40,
    backgroundColor: "#f1f1f1",
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: 16,
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: "#007bff",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  sendButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default ChatScreen;
