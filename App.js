import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, Feather } from "@expo/vector-icons"; // Icons

export default function App() {
  const [messages, setMessages] = useState([
    { id: "1", text: "Good Morning Love!", sender: "me" },
    { id: "2", text: "Good Morning Love, I love youuu 🩷 ", sender: "other" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim() === "") return;
    setMessages([...messages, { id: Date.now().toString(), text: input, sender: "me" }]);
    setInput("");
  };

  const renderMessage = ({ item }) => {
    const isMe = item.sender === "me";
    return (
      <View
        style={{
          flexDirection: isMe ? "row-reverse" : "row",
          alignItems: "flex-end",
          marginVertical: 6,
        }}
      >
        <Image
          source={
            isMe
              ? require("./assets/jelren.jpg")
              : require("./assets/pailad.jpg")
          }
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            marginHorizontal: 8,
          }}
        />

        {isMe ? (
          <LinearGradient
            colors={["#833AB4", "#FD1D1D", "#FCB045"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              padding: 10,
              borderRadius: 16,
              maxWidth: "70%",
              borderTopLeftRadius: 16,
              borderTopRightRadius: 4,
            }}
          >
            <Text style={{ color: "white", fontSize: 16 }}>{item.text}</Text>
          </LinearGradient>
        ) : (
          <View
            style={{
              backgroundColor: "#2a2a2a",
              padding: 10,
              borderRadius: 16,
              maxWidth: "70%",
              borderTopLeftRadius: 4,
              borderTopRightRadius: 16,
            }}
          >
            <Text style={{ color: "white", fontSize: 16 }}>{item.text}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#000" }}
      behavior={Platform.OS === "android" ? "padding" : "height"}
      keyboardVerticalOffset={0} // Adjusts how high it floats
    >
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#121212",
          paddingVertical: 30,
          paddingHorizontal: 15,
          borderBottomWidth: 1,
          borderBottomColor: "#222",
        }}
      >
        <TouchableOpacity>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>

        <Image
          source={require("./assets/pailad.jpg")}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            marginHorizontal: 10,
          }}
        />

        <View style={{ flex: 1 }}>
          <Text style={{ color: "white", fontSize: 20, fontWeight: "bold" }}>
            Bae Suzy
          </Text>
          <Text style={{ color: "#aaa", fontSize: 12 }}>Active now</Text>
        </View>

        {/* Icons on the right */}
        <TouchableOpacity style={{ marginHorizontal: 10 }}>
          <Feather name="phone" size={22} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={{ marginHorizontal: 10 }}>
          <Ionicons name="videocam-outline" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={{ marginHorizontal: 5 }}>
          <Feather name="more-vertical" size={22} color="white" />
        </TouchableOpacity>
      </View>

      {/* Chat List */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        style={{ flex: 1, padding: 10 }}
        inverted
        contentContainerStyle={{ flexDirection: "column-reverse" }}
      />

      {/* Input Box */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#1a1a1a",
          padding: 10,
          borderRadius: 25,
          margin: 10,
          borderWidth: 1,
          borderColor: "#333",
        }}
      >
        <TextInput
          style={{
            flex: 1,
            paddingHorizontal: 15,
            fontSize: 16,
            color: "white",
          }}
          placeholder="Type a message..."
          placeholderTextColor="#888"
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity onPress={sendMessage}>
          <Text style={{ color: "#FD1D1D", fontWeight: "bold", fontSize: 16 }}>
            Send
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}