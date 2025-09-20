import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";

export default function App() {
  const [messages, setMessages] = useState([
    { id: "1", text: "Hello! Jelren ", sender: "other" },
    { id: "2", text: "Mo Reply ka? or mo Reply ka!!!", sender: "me" },
  ]);
  const [comments, setComments] = useState([]);
  const [input, setInput] = useState("");
  const [commentInput, setCommentInput] = useState("");

  const sendMessage = () => {
    if (input.trim() === "") return;

    const newMessage = {
      id: Date.now().toString(),
      text: input,
      sender: "me",
    };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");

    // Auto reply
    setTimeout(() => {
      const botReply = {
        id: (Date.now() + 1).toString(),
        text: "Hello",
        sender: "other",
      };
      setMessages((prev) => [...prev, botReply]);
    }, 1000);
  };

  const addComment = () => {
    if (commentInput.trim() === "") return;

    const newComment = {
      id: Date.now().toString(),
      text: commentInput,
    };
    setComments((prev) => [...prev, newComment]);
    setCommentInput("");
  };

  const renderMessage = ({ item }) => (
    <View
      style={{
        alignSelf: item.sender === "me" ? "flex-end" : "flex-start",
        backgroundColor: item.sender === "me" ? "orange" : "white",
        borderRadius: 20,
        margin: 5,
        padding: 10,
        maxWidth: "70%",
      }}
    >
      <Text style={{ color: item.sender === "me" ? "black" : "#000" }}>
        {item.text}
      </Text>
    </View>
  );

  const renderComment = ({ item }) => (
    <View
      style={{
        backgroundColor: "white",
        borderRadius: 10,
        padding: 10,
        marginVertical: 4,
      }}
    >
      <Text style={{ color: "#333" }}> {item.text}</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "black" }}>
      {/* CHAT BOX */}
      
      <Text style={{ fontSize: 30, fontWeight: "bold", margin: 10,color:"white", }}>
        Chat <span>Box</span>
      </Text>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        contentContainerStyle={{ padding: 10 }}
      />

      {/* Chat Input */}
      <View
        style={{
          flexDirection: "row",
          padding: 10,
          borderTopWidth: 1,
          borderColor: "#ccc",
          backgroundColor: "black",
          color:"white",
        }}
      >
        <TextInput
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: "white",
            borderRadius: 20,
            paddingHorizontal: 15,
            marginRight: 10,
            color:"white",
          }}
          placeholder="Type a message..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity
          onPress={sendMessage}
          style={{
            backgroundColor: "orange",
            borderRadius: 20,
            paddingVertical: 10,
            paddingHorizontal: 20,
            justifyContent: "center",
          }}
        >
          <Text style={{ color: "black", fontWeight: "bold", fontSize:  30,}}>Send</Text>
        </TouchableOpacity>
      </View>

      {/* COMMENT SECTION */}
      <Text style={{ fontSize: 30,color:"white", fontWeight: "bold",backgroundColor:"black", margin: 10 }}>
        Comments Section
      </Text>
      <FlatList
        data={comments}
        keyExtractor={(item) => item.id}
        renderItem={renderComment}
        contentContainerStyle={{ padding: 10 }}
      />

      {/* Comment Input */}
      <View
        style={{
          flexDirection: "row",
          padding: 10,
          borderTopWidth: 1,
          borderColor: "black",
          backgroundColor: "black",
        }}
      >
        <TextInput
          style={{
            flex: 1,
            borderWidth: 1,
            backgroundColor:"orange",
            color:"red",
            borderColor: "black",
            borderRadius: 20,
            paddingHorizontal: 15,
            marginRight: 10,
          }}
          placeholder="Write a comment.."
          value={commentInput}
          onChangeText={setCommentInput}
        />
        <TouchableOpacity
          onPress={addComment}
          style={{
            backgroundColor: "orange",
            borderRadius: 20,
            paddingVertical: 10,
            paddingHorizontal: 20,
            justifyContent: "center",
          
          }}
        >
          <Text style={{ color: "black",backgroundColor:"orange", fontWeight: "bold", fontSize:  20, }}>Comment</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}