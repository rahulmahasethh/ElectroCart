import { useRef, useState } from "react";
import Button from "../ui/Button";
import Card from "../ui/Card";

const QUICK_PROMPTS = [
  "Where is my order?",
  "Compare laptops for coding",
  "What is the warranty policy?",
];

function getSupportReply(message) {
  const text = message.toLowerCase();
  if (text.includes("order")) {
    return "You can view live Confirmed, Shipped, and Delivered progress inside the Orders & Tracking tab.";
  }
  if (text.includes("compare") || text.includes("laptop")) {
    return "Use the Compare tab to check CPU, RAM, storage, and ratings side by side—our Apex UltraBook Pro 16 is currently top rated at 4.9 stars.";
  }
  if (text.includes("warranty") || text.includes("return")) {
    return "All ElectroCart devices include a 2-year hardware warranty and 30-day hassle-free returns.";
  }
  return "Thanks for contacting ElectroCart Technical Support! A specialist has logged your query and will assist shortly.";
}

export default function SupportChatPanel({ userName }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "support",
      text: `Hi ${userName || "there"}! Welcome to ElectroCart Technical Concierge. Ask about product specs, comparisons, or your orders.`,
      time: "Online now",
    },
  ]);
  const [draft, setDraft] = useState("");
  const nextIdRef = useRef(2);

  function sendMessage(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userId = nextIdRef.current++;
    const replyId = nextIdRef.current++;

    const userMsg = {
      id: userId,
      sender: "user",
      text: trimmed,
      time: now,
    };

    const replyMsg = {
      id: replyId,
      sender: "support",
      text: getSupportReply(trimmed),
      time: now,
    };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setDraft("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(draft);
  }

  return (
    <Card>
      <div className="flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-navy-900">
            Live Chat &amp; Customer Support
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            ElectroCart Technical Concierge &bull; Direct assistance for
            hardware &amp; orders
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Support Online
        </span>
      </div>

      <div className="mt-4 flex max-h-80 flex-col gap-3 overflow-y-auto rounded-2xl bg-slate-50 p-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
              msg.sender === "user"
                ? "self-end bg-brand-600 text-white"
                : "self-start border border-slate-200 bg-white text-navy-900"
            }`}
          >
            <p>{msg.text}</p>
            <p
              className={`mt-1 text-[11px] ${
                msg.sender === "user" ? "text-brand-100" : "text-slate-400"
              }`}
            >
              {msg.time}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => sendMessage(prompt)}
            className="cursor-pointer rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-brand-300 hover:text-brand-700"
          >
            {prompt}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type your question about products or orders..."
          className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none"
        />
        <Button type="submit">Send</Button>
      </form>
    </Card>
  );
}
