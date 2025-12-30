import React, { useState, useRef, useEffect } from "react";

export default function VenoraAiBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [conversationStep, setConversationStep] = useState(null);
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);

  /* DATA */
  const venoraEvents = [
    "Wedding Event",
    "Birthday Celebration",
    "Baby Shower",
    "Anniversary Party",
    "Surprise Party",
    "House Warming",
    "Naming Ceremony",
    "Gender Reveal",
    "Candle Light Proposal",
  ];

  const venoraServices = [
    "Photography",
    "Catering",
    "Decoration",
    "Makeup",
    "Music & Entertainment",
  ];

  const budgetRanges = [
    "₹10,000 - ₹30,000",
    "₹30,001 - ₹50,000",
    "₹50,001 - ₹70,000",
    "₹70,001 - ₹1,00,000",
    "₹1,00,001 - ₹2,00,000",
  ];

  /* AUTO SCROLL */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* RESET CHAT */
  const startFreshChat = () => {
    setMessages([
      {
        type: "bot",
        text: "Hi 👋 I’m Venora Assistant. How can I help you with your event today?",
        options: ["Plan an Event", "View Services", "Talk to Support"],
      },
    ]);
    setConversationStep(null);
    setInput("");
  };

  /* OPEN / CLOSE */
  const openBot = () => {
    setOpen(true);
    startFreshChat();
  };

  const closeBot = () => {
    setOpen(false);
    startFreshChat();
  };

  /* PROCESS INPUT */
  const processInput = (text) => {
    const option = text.trim();

    if (/go back|restart|reset/i.test(option)) {
      startFreshChat();
      return;
    }

    setMessages((prev) => [...prev, { type: "user", text: option }]);

    if (/plan/i.test(option)) {
      setMessages((prev) => [
        ...prev,
        { type: "bot", text: "Please choose an event:", options: venoraEvents },
      ]);
      setConversationStep("event");
      return;
    }

    if (/service/i.test(option)) {
      setMessages((prev) => [
        ...prev,
        { type: "bot", text: "Please choose a service:", options: venoraServices },
      ]);
      setConversationStep("service");
      return;
    }

    if (/support|help/i.test(option)) {
      setMessages((prev) => [
        ...prev,
        { type: "bot", text: "Sure 😊 May I know your name?" },
      ]);
      setConversationStep("supportName");
      return;
    }

    if (conversationStep === "event" || conversationStep === "service") {
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text: "Choose your budget range:",
          options: budgetRanges,
        },
      ]);
      setConversationStep("budget");
      return;
    }

    if (conversationStep === "budget") {
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text:
            "Thank you for choosing Venora 🙏\nOur team will contact you soon.",
          options: ["Go Back"],
        },
      ]);
      setConversationStep(null);
      return;
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    processInput(input);
    setInput("");
  };

  return (
    <>
      {!open && (
        <button
          onClick={openBot}
          className="fixed bottom-6 right-6 bg-white border border-gray-300 text-black p-4 rounded-full shadow-md z-50"
        >
          🤖
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 z-50">
          <div
            className="w-96 rounded-xl shadow-lg flex flex-col relative overflow-hidden"
            style={{
              backgroundImage:
                "url('https://png.pngtree.com/background/20250106/original/pngtree-nice-and-beautiful-love-background-picture-image_15376199.jpg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* 🔥 VERY LIGHT OVERLAY (keeps BG bright) */}
            <div className="absolute inset-0 bg-white/20" />

            {/* CONTENT */}
            <div className="relative z-10 flex flex-col h-full">

              {/* HEADER */}
              <div className="border-b px-4 py-2 font-semibold flex justify-between bg-white/95">
                <span>Venora Assistant</span>
                <button onClick={closeBot}>✖</button>
              </div>

              {/* CHAT BODY */}
              <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-[420px]">
                {messages.map((msg, i) => (
                  <div key={i} className="max-w-[85%]">
                    <div
                      className={`p-3 rounded-lg border backdrop-blur-sm ${
                        msg.type === "bot"
                          ? "bg-white/90 text-black"
                          : "bg-white/80 text-black"
                      }`}
                    >
                      {msg.text}
                    </div>

                    {msg.options && (
                      <div className="mt-2 space-y-2">
                        {msg.options.map((opt) => (
                          <button
                            key={opt}
                            onClick={() => processInput(opt)}
                            className="block w-full border rounded-lg px-3 py-2 bg-white/90 hover:bg-white text-left backdrop-blur-sm"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {/* INPUT */}
              <div className="flex border-t p-2 gap-2 bg-white/95">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 border rounded px-2 py-1"
                  placeholder="Type your message..."
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <button
                  onClick={handleSend}
                  className="border rounded px-4 bg-white hover:bg-gray-50"
                >
                  Send
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}