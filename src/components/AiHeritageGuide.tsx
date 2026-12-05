import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Compass,
  Maximize2,
  MessageSquareText,
  Minimize2,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import type { HeritageSite } from '../types/heritage';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  siteContextName: string;
  timestamp: string;
}

interface AiHeritageGuideProps {
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
  activeSite: HeritageSite;
  allSites: HeritageSite[];
  onSelectSite?: (siteId: string) => void;
}

export function resolveAiResponse(
  query: string,
  activeSite: HeritageSite,
  allSites: HeritageSite[]
): { reply: string; matchedSite: HeritageSite } {
  const q = query.toLowerCase().trim();

  const mentionedOtherSite = allSites.find((site) => {
    if (site.id === activeSite.id) return false;
    const tokens = [
      site.shortName.toLowerCase(),
      site.name.toLowerCase(),
      site.dynasty.toLowerCase(),
      ...(site.id === 'shantiniketan' ? ['tagore', 'upasana', 'kala bhavana', 'uttarayan'] : []),
      ...(site.id === 'fatehpur-sikri' ? ['akbar', 'panch mahal', 'buland darwaza', 'sikri'] : []),
      ...(site.id === 'chittorgarh' ? ['vijay stambha', 'mewar', 'kumbha', 'padmini'] : []),
      ...(site.id === 'mahabalipuram' ? ['ratha', 'shore temple', 'pallava', 'mamallapuram'] : []),
    ];
    return tokens.some((t) => t.length > 3 && q.includes(t));
  });

  const target = mentionedOtherSite ?? activeSite;

  for (const rule of target.aiKnowledge.specificTopics) {
    if (rule.keywords.some((kw) => q.includes(kw.toLowerCase()))) {
      return {
        matchedSite: target,
        reply: `${rule.answer}\n\n— *SmritiTech Archive · ${target.catalogId} (${target.shortName})*`,
      };
    }
  }

  if (
    /best time|when to visit|visit|weather|season|reach|airport|train|how to get|hours|tip/i.test(
      q
    )
  ) {
    return {
      matchedSite: target,
      reply: `**Planning a Visit to ${target.name}:**\n${target.aiKnowledge.visitorGuide}\n\n• **Nearest Hub:** ${target.visitorInfo.nearestHub}\n• **Curator Tip:** ${target.visitorInfo.heritageTip}`,
    };
  }

  if (
    /then|now|restor|conserv|archival|old|photo|1870|1880|1882|1885|1895|1917|unesco|damage|protect/i.test(
      q
    )
  ) {
    return {
      matchedSite: target,
      reply: `**Archival Record (${target.thenRecord.year}) vs. Present Preservation:**\n${target.aiKnowledge.conservation}\n\n• **Archival Source:** ${target.thenRecord.archiveSource} (${target.thenRecord.photographer})\n• **Heritage Status:** ${target.unescoStatus}`,
    };
  }

  if (
    /architect|build|built|carv|stone|brick|style|structure|material|plan|design|dome|temple|tower|palace|hall/i.test(
      q
    )
  ) {
    const highlights = target.architecturalHighlights
      .map((h) => `• **${h.title} (${h.tag}):** ${h.description}`)
      .join('\n');
    return {
      matchedSite: target,
      reply: `**Architectural Profile — ${target.architecturalStyle}:**\n${target.aiKnowledge.architecture}\n\n${highlights}`,
    };
  }

  if (
    /history|who|king|emperor|ruler|dynasty|century|era|why|story|origin|found|when/i.test(
      q
    )
  ) {
    return {
      matchedSite: target,
      reply: `**Historical Provenance (${target.eraLabel}):**\n${target.aiKnowledge.history}\n\n• **Patronage:** ${target.dynastyFull}\n• **Region:** ${target.region}`,
    };
  }

  return {
    matchedSite: target,
    reply: `**${target.name}** (${target.eraLabel} · ${target.dynastyFull}):\n${target.aiKnowledge.overview}\n\n**Key Highlights:**\n${target.architecturalHighlights
      .map((h) => `• **${h.title}:** ${h.description}`)
      .join('\n')}\n\nTry asking about its **architecture**, **19th-century archival restoration**, or **best time to visit**!`,
  };
}

function FormattedMessage({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-xs leading-relaxed sm:text-[13px]">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1" />;
        const segments = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
        return (
          <p key={i}>
            {segments.map((seg, idx) => {
              if (seg.startsWith('**') && seg.endsWith('**')) {
                return (
                  <strong key={idx} className="font-bold">
                    {seg.slice(2, -2)}
                  </strong>
                );
              }
              if (seg.startsWith('*') && seg.endsWith('*')) {
                return (
                  <em key={idx} className="italic opacity-90">
                    {seg.slice(1, -1)}
                  </em>
                );
              }
              return <React.Fragment key={idx}>{seg}</React.Fragment>;
            })}
          </p>
        );
      })}
    </div>
  );
}

export const AiHeritageGuide: React.FC<AiHeritageGuideProps> = ({
  isOpen,
  onToggleOpen,
  activeSite,
  allSites,
  onSelectSite,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome-msg',
      role: 'assistant',
      text: `Namaste! I am **SmritiTech**, your archival cultural guide. I am currently tuned to **${activeSite.name}** (${activeSite.eraLabel}). Select a question below or ask me anything about India’s 7 archived monuments.`,
      siteContextName: activeSite.shortName,
      timestamp: 'Archival Guide Ready',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const prevSiteId = useRef<string>(activeSite.id);

  useEffect(() => {
    if (prevSiteId.current !== activeSite.id) {
      prevSiteId.current = activeSite.id;
      setMessages((prev) => [
        ...prev,
        {
          id: `ctx-${activeSite.id}-${Date.now()}`,
          role: 'assistant',
          text: `Context shifted to **${activeSite.name}** (*${activeSite.dynastyFull}*, ${activeSite.region}). Ask me about its architecture, archival plates (${activeSite.thenRecord.year}), or travel notes!`,
          siteContextName: activeSite.shortName,
          timestamp: 'Context Updated',
        },
      ]);
    }
  }, [activeSite]);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      siteContextName: activeSite.shortName,
      timestamp: 'You',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const { reply, matchedSite } = resolveAiResponse(trimmed, activeSite, allSites);
      if (matchedSite.id !== activeSite.id && onSelectSite) {
        onSelectSite(matchedSite.id);
      }
      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        text: reply,
        siteContextName: matchedSite.shortName,
        timestamp: `Curator · ${matchedSite.shortName}`,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 320);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end sm:bottom-6 sm:right-6">
      {/* Collapsible Chat Drawer */}
      {isOpen && (
        <aside
          aria-label="SmritiTech AI Heritage Guide"
          className={`mb-3 flex flex-col overflow-hidden rounded-3xl border border-[#B8864B]/70 bg-[#3F5145] text-[#F5EFE5] shadow-2xl transition-all duration-200 ${
            expanded
              ? 'h-[calc(100dvh-6.5rem)] w-[calc(100vw-2rem)] sm:h-[80vh] sm:w-[460px]'
              : 'h-[min(560px,calc(100dvh-6.5rem))] w-[calc(100vw-2rem)] sm:w-[395px]'
          }`}
        >
          {/* Drawer Header */}
          <div className="border-b border-[#E8DCC8]/25 bg-[#6B3E26]/45 px-4 py-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#B8864B]/70 bg-[#6B3E26] text-[#F5EFE5]">
                  <Sparkles className="h-4 w-4 text-[#E8DCC8]" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-[#F5EFE5]">
                    Ask SmritiTech
                  </h3>
                  <p className="text-[11px] text-[#E8DCC8]">
                    AI Heritage Guide · Context-Aware
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setExpanded((e) => !e)}
                  aria-label={expanded ? 'Compact AI Guide' : 'Expand AI Guide'}
                  className="hidden rounded-lg p-1.5 text-[#E8DCC8] transition-colors hover:bg-[#6B3E26] hover:text-[#F5EFE5] sm:inline-flex"
                >
                  {expanded ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleOpen(false)}
                  aria-label="Minimize AI Heritage Guide"
                  className="rounded-lg p-1.5 text-[#E8DCC8] transition-colors hover:bg-[#6B3E26] hover:text-[#F5EFE5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Active Site Context Pill */}
            <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-[#E8DCC8]/30 bg-[#3F5145]/90 px-3 py-1.5 text-[11px]">
              <span className="flex items-center gap-1.5 truncate text-[#F5EFE5]">
                <Compass className="h-3.5 w-3.5 shrink-0 text-[#B8864B]" />
                <span className="truncate">
                  Exploring: <strong>{activeSite.shortName}</strong> ({activeSite.dynasty})
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-[#E8DCC8]/20 px-2 py-0.5 text-[10px] font-semibold text-[#E8DCC8]">
                {activeSite.catalogId}
              </span>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 archival-scroll">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                      isUser
                        ? 'border-[#B8864B] bg-[#6B3E26] text-[#F5EFE5]'
                        : 'border-[#B8864B]/60 bg-[#E8DCC8] text-[#3F5145]'
                    }`}
                  >
                    {isUser ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                  </div>

                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 shadow-sm ${
                      isUser
                        ? 'rounded-tr-sm border border-[#B8864B]/60 bg-[#F5EFE5] text-[#6B3E26]'
                        : 'rounded-tl-sm border border-[#B8864B]/50 bg-[#E8DCC8] text-[#3F5145]'
                    }`}
                  >
                    <p
                      className={`mb-1 text-[10px] font-bold uppercase tracking-wider ${
                        isUser ? 'text-[#B8864B]' : 'text-[#6B3E26]'
                      }`}
                    >
                      {msg.timestamp}
                    </p>
                    <FormattedMessage text={msg.text} />
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-full border border-[#B8864B]/60 bg-[#E8DCC8] text-[#3F5145]">
                  <Bot className="h-3.5 w-3.5" />
                </div>
                <div className="rounded-2xl rounded-tl-sm bg-[#E8DCC8] px-4 py-2.5 text-xs font-medium text-[#3F5145]">
                  Consulting archival records...
                </div>
              </div>
            )}
            <div ref={scrollEndRef} />
          </div>

          {/* Context-Aware Starter Questions */}
          <div className="border-t border-[#E8DCC8]/25 bg-[#6B3E26]/35 px-4 py-2.5">
            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#E8DCC8]">
              Suggested for {activeSite.shortName}
            </p>
            <div className="flex flex-col gap-1.5">
              {activeSite.starterQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => sendQuestion(question)}
                  className="rounded-xl border border-[#B8864B]/55 bg-[#3F5145]/90 px-3 py-1.5 text-left text-[11px] font-medium leading-snug text-[#F5EFE5] transition-colors hover:border-[#E8DCC8] hover:bg-[#6B3E26]"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Message Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#E8DCC8]/25 bg-[#6B3E26]/55 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask about ${activeSite.shortName}...`}
              aria-label={`Ask SmritiTech a question about ${activeSite.shortName}`}
              className="flex-1 rounded-full border border-[#B8864B]/50 bg-[#F5EFE5] px-4 py-2 text-xs text-[#3F5145] placeholder:text-[#6B3E26]/70 focus:border-[#E8DCC8] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message to SmritiTech AI Guide"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E8DCC8] text-[#6B3E26] transition-all hover:bg-[#F5EFE5] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </aside>
      )}

      {/* Floating Launcher Pill Button */}
      <button
        type="button"
        onClick={() => onToggleOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close SmritiTech AI Guide' : 'Open SmritiTech AI Guide'}
        className="group flex items-center gap-3 rounded-full border border-[#B8864B] bg-[#3F5145] px-4 py-3 text-[#F5EFE5] shadow-2xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#6B3E26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8DCC8]"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#B8864B]/60 bg-[#6B3E26] text-[#E8DCC8]">
          {isOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <MessageSquareText className="h-4 w-4" />
          )}
        </div>
        <div className="text-left">
          <p className="text-xs font-bold tracking-wide text-[#F5EFE5]">
            {isOpen ? 'Close Guide' : 'Ask SmritiTech'}
          </p>
          {!isOpen && (
            <p className="text-[10px] text-[#E8DCC8]">
              Guide: {activeSite.shortName}
            </p>
          )}
        </div>
      </button>
    </div>
  );
};
