export const ChatFlow = [
  {
    id: 1,
    text: "Hi! How can I help you today?",
    options: [
      { text: "Find my lost item", nextId: 2 },
      { text: "Contact reporter", nextId: 3 },
      { text: "Report lost/found item", nextId: 4 },
    ],
  },
  {
    id: 2,
    text: "What type of item did you lose?",
    options: [
      { text: "Electronics", nextId: 5 },
      { text: "Wallet/Keys", nextId: 5 },
      { text: "Clothes", nextId: 5 },
      { text: "Other", nextId: 5 },
    ],
  },
  {
    id: 3,
    text: "Which item do you want to contact the reporter for?",
    options: [],
  },
  {
    id: 4,
    text: "Is this a lost or found item?",
    options: [
      { text: "Lost", nextId: 6 },
      { text: "Found", nextId: 6 },
    ],
  },
  {
    id: 5,
    text: "Where did you lose it? (type your location)",
    options: [],
  },
  {
    id: 6,
    text: "Please provide item details (name, description, optional image)",
    options: [],
  },
];
