import React, { useState } from "react";
import { Stack, Button, TextField, Box, Typography, InputAdornment } from "@mui/material";
import axios from "axios";

const Chatbox = ({ open, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("name"); // "name" or "match"
  const [matchType, setMatchType] = useState("Lost"); // used in match mode

  const sendMessage = async () => {
    if (!input.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { from: "user", text: input }]);

    try {
      const payload =
        mode === "name"
          ? { query: input, mode: "name" }
          : {
              query: {
                name: input,
                description: input,
                location: input,
              },
              mode: "match",
              type: matchType,
            };

      const response = await axios.post(
        "http://localhost:5000/api/chat/search",
        payload
      );
      const items = response.data.items || [];

      if (items.length > 0) {
        const newMessages = items.map((item) => ({
          from: "bot",
          type: item.type,
          text: `${item.type}: ${item.name}\n📍 ${item.location}\n📞 ${item.number}`,
        }));
        setMessages((prev) => [...prev, ...newMessages]);
      } else {
        setMessages((prev) => [
          ...prev,
          { from: "bot", text: "No items found." },
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "⚠️ Error searching items." },
      ]);
    }

    setInput("");
  };

  const getMessageStyle = (msg) => {
    if (msg.from === "user") return { bgcolor: "#357ABD", color: "white", textAlign: "right" };
    if (msg.type === "Lost") return { bgcolor: "#ffe6e6", borderLeft: "4px solid #ff4d4d" };
    if (msg.type === "Found") return { bgcolor: "#e6ffe6", borderLeft: "4px solid #33cc33" };
    return { bgcolor: "#f2f2f2" };
  };

  const getModeLabel = () => {
    if (mode === "name") return "Search by Name";
    if (mode === "match" && matchType === "Lost") return "Lost → Find Found";
    if (mode === "match" && matchType === "Found") return "Found → Find Lost";
  };

  return (
    <Box
      sx={{
        position: "fixed",
        right: open ? 0 : "-400px",
        bottom: 0,
        width: 400,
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
      <Box sx={{ p: 2, bgcolor: "#357ABD", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h6">Help Bot</Typography>
        <Button onClick={onClose} sx={{ color: "white" }}>✖</Button>
      </Box>

      {/* Messages */}
      <Box sx={{ flex: 1, p: 2, overflowY: "auto" }}>
        {messages.map((msg, idx) => (
          <Typography key={idx} sx={{ mb: 1, p: 1, borderRadius: 1, whiteSpace: "pre-line", ...getMessageStyle(msg) }}>
            {msg.text}
          </Typography>
        ))}
      </Box>

      {/* Input + mode buttons */}
      <Box sx={{ p: 1 }}>
        {/* Input with mode label inside */}
        <TextField
          fullWidth
          size="small"
          placeholder={mode === "name" ? "Search by name..." : "Enter keyword for match..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && sendMessage()}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Typography variant="caption" sx={{ color: "#555", mr: 1 }}>
                  {getModeLabel()}
                </Typography>
              </InputAdornment>
            ),
          }}
        />

        {/* Mode buttons */}
        <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
          <Button
            variant={mode === "name" ? "contained" : "outlined"}
            color="primary"
            onClick={() => setMode("name")}
          >
            Search by Name
          </Button>

          <Button
            variant={mode === "match" && matchType === "Lost" ? "contained" : "outlined"}
            color="success"
            onClick={() => {
              setMode("match");
              setMatchType("Lost");
            }}
          >
            Lost → Find Found
          </Button>

          <Button
            variant={mode === "match" && matchType === "Found" ? "contained" : "outlined"}
            color="error"
            onClick={() => {
              setMode("match");
              setMatchType("Found");
            }}
          >
            Found → Find Lost
          </Button>
        </Stack>

        <Button fullWidth variant="contained" sx={{ mt: 1 }} onClick={sendMessage}>
          Send
        </Button>
      </Box>
    </Box>
  );
};

export default Chatbox;
