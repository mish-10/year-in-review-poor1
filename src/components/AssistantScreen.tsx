import { ArrowUpRight, RotateCcw, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  SCRIPTED_PROMPTS,
  ScriptedPrompt,
  ScreenId,
} from '../data/sampleYearData';
import { DemoNoticeBar } from './DemoNoticeBar';

interface AssistantScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'demo-assistant';
  text: string;
  referencedScreen?: ScreenId;
  referencedLabel?: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome-1',
    sender: 'demo-assistant',
    text: 'Welcome to the scripted assistant demonstration. Choose one of the sample questions on the left or type a topic (such as "October", "meetings", "milestones", or "2026") to view a predefined mock response based on Clara Bennett’s 2025 sample data.',
    referencedScreen: 'overview',
    referencedLabel: 'View Dashboard Overview',
  },
];

function matchScriptedReply(input: string): ScriptedPrompt | null {
  const normalized = input.toLowerCase();
  let bestMatch: ScriptedPrompt | null = null;
  let bestScore = 0;

  for (const prompt of SCRIPTED_PROMPTS) {
    let score = 0;
    for (const kw of prompt.keywords) {
      if (normalized.includes(kw)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = prompt;
    }
  }

  return bestScore > 0 ? bestMatch : null;
}

export function AssistantScreen({ onNavigate }: AssistantScreenProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');

  const appendScriptedExchange = (questionText: string, matched?: ScriptedPrompt | null) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: questionText,
    };

    const replyText = matched
      ? matched.answer
      : 'This frontend demo uses fixed scripted replies rather than a live language model. Try asking about "most productive month", "meeting load", "top milestones", "focus dips", or "2026 recommendations", or click any sample prompt on the left.';

    const botMsg: ChatMessage = {
      id: `bot-${Date.now() + 1}`,
      sender: 'demo-assistant',
      text: replyText,
      referencedScreen: matched?.referencedScreen ?? 'productivity',
      referencedLabel: matched?.referencedLabel ?? 'Inspect Sample Dataset',
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
  };

  const handlePromptClick = (prompt: ScriptedPrompt) => {
    appendScriptedExchange(prompt.question, prompt);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    const matched = matchScriptedReply(trimmed);
    appendScriptedExchange(trimmed, matched);
    setInputValue('');
  };

  const handleReset = () => {
    setMessages(INITIAL_MESSAGES);
    setInputValue('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs text-slate-500">
            Scripted Interface Mockup
            <span className="mx-1.5 text-slate-300" aria-hidden="true">
              ·
            </span>
            Predefined Responses Only (No LLM Connected)
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900">
            Assistant Demo
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Simulates a conversational Q&A experience using predefined replies matched locally to
            sample questions.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          Reset Conversation
        </button>
      </div>

      <DemoNoticeBar
        title="Predefined Demo Responses"
        description="Every assistant reply below is pre-written in local sample data. No AI model, prompt API, or server endpoint is called."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Sample Prompts Sidebar */}
        <aside className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4">
          <h2 className="font-display text-sm font-semibold text-slate-900">
            Sample Questions
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Select a prompt to display its predefined response
          </p>

          <div className="mt-4 space-y-2">
            {SCRIPTED_PROMPTS.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                onClick={() => handlePromptClick(prompt)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-left text-xs font-medium leading-relaxed text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-slate-900"
              >
                {prompt.question}
              </button>
            ))}
          </div>
        </aside>

        {/* Transcript & Input Area */}
        <div className="flex min-h-[480px] flex-col justify-between rounded-xl border border-slate-200 bg-white lg:col-span-8">
          <div className="border-b border-slate-100 px-6 py-4">
            <h2 className="font-display text-sm font-semibold text-slate-900">
              Demo Transcript · Clara Bennett 2025 Sample
            </h2>
            <p className="text-xs text-slate-500">
              Keyword-matched locally to fixed demonstration answers
            </p>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                      isUser
                        ? 'bg-blue-700 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-800'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {!isUser && msg.referencedScreen && msg.referencedLabel && (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-2.5 text-xs">
                        <span className="text-slate-500">
                          Predefined demo response · Fixed sample data
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate(msg.referencedScreen!)}
                          className="inline-flex items-center gap-1 font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
                        >
                          {msg.referencedLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-200 bg-slate-50/70 p-4 rounded-b-xl"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about October, meetings, milestones, or 2026..."
              aria-label="Enter a sample question"
              className="flex-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              Send
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
