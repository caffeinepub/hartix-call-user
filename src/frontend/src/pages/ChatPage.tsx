import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  addContact,
  generateId,
  getContacts,
  getCurrentUser,
  getDaysRemaining,
  getMessages,
  getUsers,
  isTrialExpired,
  saveCurrentUser,
  saveMessage,
} from "@/lib/storage";
import type { HartixMessage, HartixUser } from "@/lib/storage";
import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, MessageCircle, Send, UserPlus, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function ChatPage() {
  const navigate = useNavigate();
  const [currentUser] = useState<HartixUser>(() => getCurrentUser()!);
  const [contacts, setContacts] = useState<HartixUser[]>([]);
  const [selectedContact, setSelectedContact] = useState<HartixUser | null>(
    null,
  );
  const [messages, setMessages] = useState<HartixMessage[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const [searchId, setSearchId] = useState("");
  const [foundUser, setFoundUser] = useState<HartixUser | null>(null);
  const [trialExpired, setTrialExpired] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTrialExpired(isTrialExpired(currentUser));
    const contactIds = getContacts(currentUser.id);
    const allUsers = getUsers();
    const contactUsers = contactIds
      .map((id) => allUsers.find((u) => u.id === id))
      .filter(Boolean) as HartixUser[];
    setContacts(contactUsers);
  }, [currentUser]);

  useEffect(() => {
    if (selectedContact) {
      const convId = [currentUser.id, selectedContact.id].sort().join("_");
      setMessages(getMessages(convId));
    }
  }, [selectedContact, currentUser.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  });

  const handleSearch = () => {
    if (!searchId.trim()) return;
    const allUsers = getUsers();
    const found = allUsers.find(
      (u) =>
        u.id === searchId.trim().toUpperCase() ||
        u.username === searchId.trim(),
    );
    if (!found) {
      toast.error("User not found. Try their exact User ID.");
      return;
    }
    if (found.id === currentUser.id) {
      toast.error("You can't add yourself.");
      return;
    }
    setFoundUser(found);
  };

  const handleAddContact = () => {
    if (!foundUser) return;
    addContact(currentUser.id, foundUser.id);
    setContacts((prev) =>
      prev.find((c) => c.id === foundUser.id) ? prev : [...prev, foundUser],
    );
    setFoundUser(null);
    setSearchId("");
    toast.success(`${foundUser.username} added to contacts!`);
  };

  const handleSend = () => {
    if (!messageInput.trim() || !selectedContact) return;
    const convId = [currentUser.id, selectedContact.id].sort().join("_");
    const msg: HartixMessage = {
      id: generateId(),
      senderId: currentUser.id,
      senderUsername: currentUser.username,
      text: messageInput.trim(),
      timestamp: Date.now(),
    };
    saveMessage(convId, msg);
    setMessages((prev) => [...prev, msg]);
    setMessageInput("");
  };

  const handleLogout = () => {
    saveCurrentUser(null);
    navigate({ to: "/" });
  };

  const daysLeft = getDaysRemaining(currentUser);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="bg-card border-b border-border px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal flex items-center justify-center">
            <MessageCircle className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-foreground">HARTIX</span>
        </div>
        <div className="flex items-center gap-3">
          <Badge
            className={
              daysLeft > 5
                ? "bg-green-100 text-green-700 border-green-200"
                : "bg-red-100 text-red-700 border-red-200"
            }
          >
            {trialExpired ? "Trial Expired" : `${daysLeft} days left`}
          </Badge>
          <span className="text-sm text-muted-foreground hidden sm:block">
            @{currentUser.username}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            data-ocid="chat.logout.button"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </header>

      <Dialog open={trialExpired}>
        <DialogContent className="sm:max-w-md" data-ocid="chat.trial.dialog">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              Trial Expired
            </DialogTitle>
          </DialogHeader>
          <div className="text-center py-4 space-y-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
              <MessageCircle className="w-8 h-8 text-red-500" />
            </div>
            <p className="text-muted-foreground">
              Your 30-day free trial has ended. Pay{" "}
              <strong>$1.00 (≈ ₹80)</strong> to continue messaging for another
              30 days.
            </p>
            <Link to="/payment">
              <Button
                className="w-full bg-teal text-white hover:bg-teal-dark"
                data-ocid="chat.pay.button"
              >
                Pay $1 to Continue
              </Button>
            </Link>
          </div>
        </DialogContent>
      </Dialog>

      <div className="flex flex-1 overflow-hidden">
        <aside
          className="w-64 bg-card border-r border-border flex flex-col"
          data-ocid="chat.sidebar.panel"
        >
          <div className="p-3 border-b border-border space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Find User
            </p>
            <div className="flex gap-1">
              <Input
                placeholder="Username or ID"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="text-xs h-8"
                data-ocid="chat.search.input"
              />
              <Button
                size="sm"
                variant="outline"
                onClick={handleSearch}
                className="h-8 px-2"
                data-ocid="chat.search.button"
              >
                <UserPlus className="w-3.5 h-3.5" />
              </Button>
            </div>
            {foundUser && (
              <div className="bg-teal/5 border border-teal/20 rounded-lg p-2 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{foundUser.username}</p>
                </div>
                <Button
                  size="sm"
                  className="h-7 text-xs bg-teal text-white hover:bg-teal-dark"
                  onClick={handleAddContact}
                  data-ocid="chat.add.contact.button"
                >
                  Add
                </Button>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 px-3 py-2 border-b border-border">
            <Users className="w-3.5 h-3.5 text-muted-foreground" />
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Contacts ({contacts.length})
            </p>
          </div>
          <ScrollArea className="flex-1">
            {contacts.length === 0 ? (
              <div
                className="p-4 text-center"
                data-ocid="chat.contacts.empty_state"
              >
                <p className="text-xs text-muted-foreground">
                  No contacts yet.
                  <br />
                  Search by username or ID above.
                </p>
              </div>
            ) : (
              <div className="p-2 space-y-1">
                {contacts.map((c, idx) => (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => setSelectedContact(c)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                      selectedContact?.id === c.id
                        ? "bg-teal/10 text-teal"
                        : "hover:bg-muted"
                    }`}
                    data-ocid={`chat.contact.item.${idx + 1}`}
                  >
                    <div className="w-8 h-8 rounded-full bg-teal/20 flex items-center justify-center text-teal text-sm font-semibold flex-shrink-0">
                      {c.username[0].toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">
                        {c.username}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </ScrollArea>
          <div className="p-3 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Your ID:{" "}
              <span className="font-mono font-semibold text-foreground">
                {currentUser.id}
              </span>
            </p>
          </div>
        </aside>

        <main className="flex-1 flex flex-col">
          {selectedContact ? (
            <>
              <div className="px-4 py-3 border-b border-border bg-card flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-teal/20 flex items-center justify-center text-teal font-semibold">
                  {selectedContact.username[0].toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-sm">
                    {selectedContact.username}
                  </p>
                </div>
              </div>
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-3">
                  {messages.length === 0 && (
                    <div
                      className="text-center py-12"
                      data-ocid="chat.messages.empty_state"
                    >
                      <p className="text-muted-foreground text-sm">
                        No messages yet. Say hello! 👋
                      </p>
                    </div>
                  )}
                  {messages.map((msg, idx) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.senderId === currentUser.id ? "justify-end" : "justify-start"}`}
                      data-ocid={`chat.message.item.${idx + 1}`}
                    >
                      <div
                        className={`max-w-xs px-4 py-2.5 rounded-2xl text-sm ${
                          msg.senderId === currentUser.id
                            ? "bg-teal text-white rounded-br-sm"
                            : "bg-card border border-border text-foreground rounded-bl-sm"
                        }`}
                      >
                        <p>{msg.text}</p>
                        <p
                          className={`text-[10px] mt-1 ${msg.senderId === currentUser.id ? "text-white/70" : "text-muted-foreground"}`}
                        >
                          {new Date(msg.timestamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>
              <div className="p-3 border-t border-border bg-card">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    disabled={trialExpired}
                    data-ocid="chat.message.input"
                  />
                  <Button
                    onClick={handleSend}
                    disabled={trialExpired || !messageInput.trim()}
                    className="bg-teal text-white hover:bg-teal-dark"
                    data-ocid="chat.send.button"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div
              className="flex-1 flex items-center justify-center"
              data-ocid="chat.empty_state"
            >
              <div className="text-center">
                <div className="w-20 h-20 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-10 h-10 text-teal" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-1">
                  Start a Conversation
                </h3>
                <p className="text-muted-foreground text-sm">
                  Select a contact or search for a user to chat with.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
