'use client';

import { useState } from 'react';
import ChatWindow from '@/components/ChatWindow';
import ChatInput from '@/components/ChatInput';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const quickQuestions = [
    'Admission Process',
    'Fee Structure',
    'Hostel Info',
    'Placements',
  ];

  const getTimestamp = () => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const sendMessage = async (text: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: getTimestamp(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: text }),
      });

      const data = await response.json();

      if (response.ok) {
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: data.reply,
          isUser: false,
          timestamp: getTimestamp(),
        };
        setMessages((prev) => [...prev, botMessage]);
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry, I couldn't process your request. Please try again.",
        isUser: false,
        timestamp: getTimestamp(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    const questionMap: { [key: string]: string } = {
      'Admission Process': 'What is the admission process?',
      'Fee Structure': 'What are the fees?',
      'Hostel Info': 'Is hostel available?',
      'Placements': 'What is the placement record?',
    };
    sendMessage(questionMap[question] || question);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-800 text-white p-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center space-x-3">
          <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center shadow-md">
            <span className="text-white text-xl font-bold">C</span>
          </div>
          <div>
            <h1 className="text-xl font-bold">College Query Chatbot</h1>
            <p className="text-sm text-blue-200">Ask me anything about our college</p>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col max-w-4xl w-full mx-auto bg-white shadow-2xl overflow-hidden">
        {/* Quick Questions */}
        {messages.length === 0 && (
          <div className="p-4 bg-gradient-to-r from-blue-50 to-amber-50 border-b border-gray-200">
            <p className="text-sm text-gray-600 mb-2 font-medium">Quick Questions:</p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((question) => (
                <button
                  key={question}
                  onClick={() => handleQuickQuestion(question)}
                  disabled={isLoading}
                  className="px-4 py-2 bg-white border-2 border-blue-600 text-blue-600 rounded-full text-sm font-medium hover:bg-blue-600 hover:text-white transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat Messages */}
        <ChatWindow messages={messages} isLoading={isLoading} />

        {/* Input Area */}
        <ChatInput onSendMessage={sendMessage} isLoading={isLoading} />
      </main>

      {/* Footer */}
      <footer className="text-center py-3 text-xs text-gray-500">
        Powered by Claude AI • College Query Chatbot
      </footer>
    </div>
  );
}
