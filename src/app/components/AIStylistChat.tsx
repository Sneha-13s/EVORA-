import { useState } from "react";
import { MessageCircle, Send, Bot, User, Sparkles } from "lucide-react";

type ChatMessage = {
  sender: "user" | "ai";
  text: string;
};

function getAIReply(question: string) {
  const q = question.toLowerCase();

  if (q.includes("hair") || q.includes("hairstyle") || q.includes("cut")) {
    return "Based on your query, I suggest choosing a hairstyle that matches your face shape and daily routine. Soft layers, clean bob, taper cut, or textured waves can work depending on your preference.";
  }

  if (q.includes("skin") || q.includes("facial") || q.includes("product")) {
    return "For skin prep, start with a gentle cleanser, moisturizer, and sunscreen. For salon service, a hydrating facial or glow facial can be a safe basic option.";
  }

  if (q.includes("makeup") || q.includes("party") || q.includes("wedding")) {
    return "For makeup, soft glam is a balanced choice. Go for a clean base, defined eyes, natural blush, and a lip shade that matches your outfit.";
  }

  if (q.includes("beard") || q.includes("grooming")) {
    return "For grooming, a light stubble, boxed beard, or clean shave can work well. Choose based on your face shape and how formal the occasion is.";
  }

  return "I suggest starting with your occasion, budget, skin comfort, and preferred style. Then Evora can recommend a look, salon, and price range that fits you.";
}

export function AIStylistChat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "ai",
      text: "Hi, I am Evora AI Stylist. Ask me about hairstyle, makeup, grooming, skin prep, or salon services.",
    },
  ]);

  const quickQuestions = [
    "Which hairstyle suits me?",
    "Suggest party makeup",
    "Best facial for glow",
    "Beard style for oval face",
  ];

  const sendMessage = (text?: string) => {
    const finalText = text ?? input;

    if (!finalText.trim()) return;

    const userMessage: ChatMessage = {
      sender: "user",
      text: finalText,
    };

    const aiMessage: ChatMessage = {
      sender: "ai",
      text: getAIReply(finalText),
    };

    setMessages((prev) => [...prev, userMessage, aiMessage]);
    setInput("");
  };

  return (
    <div className="w-full space-y-6">
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-evora-border">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-evora-violet/15 border border-evora-violet/25 flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-evora-lavender" />
          </div>

          <div>
            <p className="text-xs text-evora-lavender font-semibold uppercase tracking-wider">
              AI Stylist Chat
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-evora-text">
              Ask Evora for style advice
            </h2>
          </div>
        </div>

        <p className="text-evora-muted text-sm max-w-2xl">
          Chat with Evora AI for hairstyle, makeup, grooming, skincare, and salon
          recommendation ideas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="lg:col-span-3 glass-card rounded-3xl border border-evora-border overflow-hidden">
          <div className="h-[430px] overflow-y-auto p-5 space-y-4">
            {messages.map((message, index) => {
              const isUser = message.sender === "user";

              return (
                <div
                  key={index}
                  className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
                >
                  {!isUser && (
                    <div className="w-9 h-9 rounded-xl bg-evora-violet/15 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-evora-lavender" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                      isUser
                        ? "bg-evora-violet text-white"
                        : "bg-evora-surface border border-evora-border text-evora-text-dim"
                    }`}
                  >
                    {message.text}
                  </div>

                  {isUser && (
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-evora-text" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="border-t border-evora-border p-4">
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Ask about hairstyle, makeup, grooming..."
                className="flex-1 bg-evora-deep/50 text-evora-text placeholder-evora-muted text-sm rounded-xl px-4 py-3 border border-evora-border focus:border-evora-violet/50 focus:outline-none"
              />

              <button
                onClick={() => sendMessage()}
                className="btn-primary flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card rounded-3xl p-5 border border-evora-border">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-evora-lavender" />
              <h3 className="text-lg font-bold text-evora-text">
                Quick Questions
              </h3>
            </div>

            <div className="space-y-2">
              {quickQuestions.map((question) => (
                <button
                  key={question}
                  onClick={() => sendMessage(question)}
                  className="w-full text-left rounded-2xl p-3 border border-evora-border text-sm text-evora-muted hover:text-evora-text hover:border-evora-violet/40 transition-all"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-3xl p-5 border border-evora-violet/20 bg-evora-violet/5">
            <p className="text-sm text-evora-text-dim leading-relaxed">
              Tip: Ask specific questions like{" "}
              <span className="text-evora-lavender font-semibold">
                “party makeup under ₹1500”
              </span>{" "}
              or{" "}
              <span className="text-evora-lavender font-semibold">
                “haircut for round face”
              </span>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}