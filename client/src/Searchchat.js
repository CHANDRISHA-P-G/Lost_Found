import React, { useState } from "react";
import { Stack, Button, TextField, Box, Typography, MenuItem, Select } from "@mui/material";
import axios from "axios";

const SearchChat = ({ open, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("name"); // "name" or "match"
  const [matchType, setMatchType] = useState("Lost"); // used for match mode

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { from: "user", text: input }]);

    try {
      const payload =
        mode === "name"
          ? { query: input, mode: "name" }
          : { query: input, mode: "match", type: matchType };

      const response = await axios.post("http://localhost:5000/api/chat/search", payload);
      const items = response.data.items || [];

      if (items.length > 0) {
        const newMessages = items.map((item) => ({
          from: "bot",
          type: item.type,
          text: `${item.type === "Lost" ? "🟥 Lost" : "🟩 Found"}: ${item.name}\n📍 ${item.location}\n📞 ${item.number}`,
        }));
        setMessages((prev) => [...prev, ...newMessages]);
      } else {
        setMessages((prev) => [...prev, { from: "bot", text: "No items found." }]);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [...prev, { from: "bot", text: "⚠️ Error searching items." }]);
    }

    setInput("");
  };

  // Style messages based on type
  const getMessageStyle = (msg) => {
    if (msg.from === "user") return { bgcolor: "#357ABD", color: "white", textAlign: "right" };
    if (msg.type === "Lost") return { bgcolor: "#ffe6e6", borderLeft: "4px solid #ff4d4d" };
    if (msg.type === "Found") return { bgcolor: "#e6ffe6", borderLeft: "4px solid #33cc33" };
    return { bgcolor: "#f2f2f2" };
  };

  return (
    <Box
      sx={{
        position: "fixed",
        right: open ? 0 : "-420px",
        bottom: 0,
        width: 420,
        height: 500,
        bgcolor: "white",
        borderLeft: "2px solid #357ABD",
        transition: "right 0.3s",
        boxShadow: 3,
        display: "flex",
        flexDirection: "column",
        zIndex: 9999,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 2,
          bgcolor: "#357ABD",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h6">Help Bot</Typography>
        <Button onClick={onClose} sx={{ color: "white" }}>
          ✖
        </Button>
      </Box>

      {/* Messages */}
      <Box sx={{ flex: 1, p: 2, overflowY: "auto", bgcolor: "#fafafa" }}>
        {messages.map((msg, idx) => (
          <Typography
            key={idx}
            sx={{ mb: 1, p: 1, borderRadius: 1, whiteSpace: "pre-line", ...getMessageStyle(msg) }}
          >
            {msg.text}
          </Typography>
        ))}
      </Box>

      {/* Input + Options */}
      <Stack direction="row" sx={{ p: 1, gap: 1 }}>
        <TextField
          fullWidth
          size="small"
          placeholder={mode === "name" ? "Search by name..." : "Enter keyword for match..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && sendMessage()}
        />

        {/* Mode Selector */}
        <Select size="small" value={mode} onChange={(e) => setMode(e.target.value)}>
          <MenuItem value="name">Search by Name</MenuItem>
          <MenuItem value="match">Find Match</MenuItem>
        </Select>

        {/* Match type selector (only visible for match mode) */}
        {mode === "match" && (
          <Select size="small" value={matchType} onChange={(e) => setMatchType(e.target.value)}>
            <MenuItem value="Lost">Lost → Find Found</MenuItem>
            <MenuItem value="Found">Found → Find Lost</MenuItem>
          </Select>
        )}

        <Button variant="contained" onClick={sendMessage}>
          Send
        </Button>
      </Stack>
    </Box>
  );
};

export default SearchChat;
