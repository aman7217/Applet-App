'use client';

import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';

interface Message {
  id: string;
  content: string;
  sender_id: string;
  receiver_id: string;
  is_read: boolean;
  created_at: string;
  profiles?: {
    username: string;
    avatar_url?: string;
  };
}

interface Conversation {
  userId: string;
  username: string;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount: number;
}

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    const init = async () => {
      const { data: user } = await supabase.auth.getUser();
      setCurrentUser(user.user);
      await fetchConversations(user.user?.id);
    };

    init();
  }, []);

  const fetchConversations = async (userId?: string) => {
    if (!userId) return;

    // Get unique conversations
    const { data } = await supabase
      .from('messages')
      .select('sender_id, receiver_id')
      .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
      .order('created_at', { ascending: false });

    if (data) {
      const uniqueUsers = new Set<string>();
      data.forEach((msg: any) => {
        const otherUserId = msg.sender_id === userId ? msg.receiver_id : msg.sender_id;
        uniqueUsers.add(otherUserId);
      });

      const convs: Conversation[] = Array.from(uniqueUsers).map((id) => ({
        userId: id,
        username: `user_${id.substring(0, 8)}`,
        unreadCount: 0,
      }));

      setConversations(convs);
    }

    setLoading(false);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUserId || !currentUser) return;

    const { error } = await supabase.from('messages').insert({
      sender_id: currentUser.id,
      receiver_id: selectedUserId,
      content: newMessage,
    });

    if (!error) {
      setNewMessage('');
      await fetchMessages(selectedUserId);
    }
  };

  const fetchMessages = async (userId: string) => {
    if (!currentUser) return;

    const { data } = await supabase
      .from('messages')
      .select('*')
      .or(
        `and(sender_id.eq.${currentUser.id},receiver_id.eq.${userId}),and(sender_id.eq.${userId},receiver_id.eq.${currentUser.id})`
      )
      .order('created_at', { ascending: true });

    if (data) {
      setMessages(data as Message[]);

      // Mark as read
      await supabase
        .from('messages')
        .update({ is_read: true })
        .eq('receiver_id', currentUser.id)
        .eq('sender_id', userId);
    }
  };

  const handleSelectConversation = (userId: string) => {
    setSelectedUserId(userId);
    fetchMessages(userId);
  };

  return (
    <div className="py-8 h-[calc(100vh-120px)]">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Conversations List */}
        <div className="lg:col-span-1 bg-card rounded-2xl border border-border overflow-hidden flex flex-col">
          <div className="p-6 border-b border-border">
            <h2 className="text-xl font-bold text-foreground">Messages</h2>
          </div>

          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="p-6 text-center">
                <div className="inline-block w-6 h-6 border-3 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : conversations.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground">
                <p>No conversations yet</p>
              </div>
            ) : (
              conversations.map((conv) => (
                <button
                  key={conv.userId}
                  onClick={() => handleSelectConversation(conv.userId)}
                  className={`w-full p-4 border-b border-border text-left hover:bg-muted transition ${
                    selectedUserId === conv.userId ? 'bg-muted' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-cyan-500"></div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-foreground">{conv.username}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {conv.lastMessage || 'No messages'}
                      </p>
                    </div>
                    {conv.unreadCount > 0 && (
                      <span className="px-2 py-1 bg-primary text-primary-foreground rounded-full text-xs font-semibold">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border overflow-hidden flex flex-col">
          {selectedUserId ? (
            <>
              {/* Chat Header */}
              <div className="p-6 border-b border-border flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-500 to-pink-500"></div>
                <div>
                  <p className="font-semibold text-foreground">
                    user_{selectedUserId.substring(0, 8)}
                  </p>
                  <p className="text-xs text-muted-foreground">Active now</p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.sender_id === currentUser?.id ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-2xl ${
                        msg.sender_id === currentUser?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      <p>{msg.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {new Date(msg.created_at).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <form
                onSubmit={handleSendMessage}
                className="p-6 border-t border-border flex gap-3"
              >
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-muted text-foreground rounded-full px-4 py-2 border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition disabled:opacity-50"
                >
                  Send
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <p className="text-lg mb-2">Select a conversation</p>
                <p className="text-sm">Choose someone to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
