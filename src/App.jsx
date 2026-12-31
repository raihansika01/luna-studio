
import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { supabase } from "./supabase";
import MusicStudio from "./MusicStudio";

const AESTHETICS = [
  { name: "Coquette", emoji: "🎀", desc: "Bows, blush & romance", tone: "pink" },
  { name: "Clean Girl", emoji: "🤍", desc: "Fresh, simple & effortless", tone: "cream" },
  { name: "Dark Academia", emoji: "📖", desc: "Vintage, poetic & moody", tone: "brown" },
  { name: "Y2K", emoji: "💿", desc: "Playful, bold & nostalgic", tone: "blue" },
  { name: "Minimal Luxury", emoji: "✦", desc: "Quiet luxury, always", tone: "gold" },
  { name: "Dreamy Pastel", emoji: "☁️", desc: "Soft colours & daydreams", tone: "lavender" },
  { name: "Cottagecore", emoji: "🌷", desc: "Flowers & little moments", tone: "green" },
  { name: "Gothic", emoji: "🖤", desc: "Dark, dramatic & romantic", tone: "plum" },
  { name: "Scrapbook", emoji: "✂️", desc: "Messy, personal & cute", tone: "peach" },
  { name: "Retro", emoji: "🍒", desc: "A little old-school charm", tone: "red" },
];

const CATEGORIES = [
  "All", "Birthday", "Friendship", "Love", "Anniversary", "Thank You",
  "Invitation", "Graduation", "Memories", "Just Because", "Celebration"
];

const GIFT_TYPES = [
  { name: "Digital card", emoji: "💌", desc: "A beautiful card with your words" },
  { name: "Open-me surprise", emoji: "🎁", desc: "A little reveal before the message" },
  { name: "Photo memories", emoji: "📸", desc: "A mini collection of moments" },
  { name: "Love letter", emoji: "✍️", desc: "A personal letter, made special" },
  { name: "Party invitation", emoji: "🥂", desc: "Invite them in your own style" },
  { name: "Question game", emoji: "❔", desc: "A playful little quiz experience" },
];

const PALETTES = [
  { name: "Blush", background: "#f2dce4", accent: "#a75e79", text: "#29241f" },
  { name: "Champagne", background: "#e8e1d4", accent: "#98794d", text: "#29241f" },
  { name: "Lavender", background: "#e6def1", accent: "#806b9e", text: "#29241f" },
  { name: "Sage", background: "#dfe9df", accent: "#627d65", text: "#29241f" },
  { name: "Midnight", background: "#282321", accent: "#e6b9c8", text: "#fffaf3" },
  { name: "Powder Blue", background: "#dfe3f4", accent: "#697cae", text: "#29241f" },
  { name: "Peach", background: "#f1dfd0", accent: "#bd7655", text: "#29241f" },
  { name: "Rose", background: "#eee0eb", accent: "#a66b91", text: "#29241f" },
];

const TEMPLATES = [
  { id: "birthday-bloom", title: "Birthday Bloom", category: "Birthday", aesthetic: "Coquette", type: "Digital card", emoji: "🌸", tag: "Bestseller", description: "A sweet little birthday moment.", bg: "#f2dce4" },
  { id: "bestie-energy", title: "Bestie Energy", category: "Friendship", aesthetic: "Y2K", type: "Open-me surprise", emoji: "💿", tag: "Gen Z favourite", description: "For your favourite person, obviously.", bg: "#dfe3f4" },
  { id: "soft-love", title: "Soft Love Note", category: "Love", aesthetic: "Dreamy Pastel", type: "Love letter", emoji: "♡", tag: "Loved", description: "Say the things that matter.", bg: "#eee0eb" },
  { id: "quiet-thanks", title: "A Note of Thanks", category: "Thank You", aesthetic: "Minimal Luxury", type: "Digital card", emoji: "✦", tag: "Elegant", description: "Thoughtful, simple and sincere.", bg: "#e8e1d4" },
  { id: "the-invite", title: "The Little Invite", category: "Invitation", aesthetic: "Clean Girl", type: "Party invitation", emoji: "🥂", tag: "Chic", description: "A reason to get everyone together.", bg: "#e8e8df" },
  { id: "memory-lane", title: "Memory Lane", category: "Memories", aesthetic: "Scrapbook", type: "Photo memories", emoji: "📷", tag: "Personal", description: "Keep your favourite moments close.", bg: "#f1dfd0" },
  { id: "main-character", title: "Main Character Day", category: "Birthday", aesthetic: "Y2K", type: "Open-me surprise", emoji: "⭐", tag: "Trending", description: "Today is your day. Act accordingly.", bg: "#e6def1" },
  { id: "old-soul", title: "For an Old Soul", category: "Just Because", aesthetic: "Dark Academia", type: "Love letter", emoji: "📜", tag: "Editorial", description: "A note worth keeping.", bg: "#ded1bd" },
  { id: "forever-us", title: "Forever, Us", category: "Anniversary", aesthetic: "Gothic", type: "Digital card", emoji: "🖤", tag: "Different", description: "For a story that's yours.", bg: "#ded2d8" },
  { id: "you-did-it", title: "You Did It!", category: "Graduation", aesthetic: "Minimal Luxury", type: "Digital card", emoji: "🎓", tag: "Celebrate", description: "A new chapter deserves a moment.", bg: "#e7dfce" },
  { id: "tiny-joys", title: "Tiny Joys", category: "Friendship", aesthetic: "Cottagecore", type: "Photo memories", emoji: "🌼", tag: "Sweet", description: "Little things, big feelings.", bg: "#e4e8d9" },
  { id: "just-because", title: "Just Because", category: "Just Because", aesthetic: "Coquette", type: "Open-me surprise", emoji: "🎀", tag: "No reason needed", description: "You don't need an occasion.", bg: "#f0dce5" },
  { id: "party-time", title: "It's a Celebration", category: "Celebration", aesthetic: "Retro", type: "Party invitation", emoji: "🍒", tag: "Fun", description: "Good people. Good plans. Great memories.", bg: "#f0d9d0" },
  { id: "little-quiz", title: "How Well Do You Know Me?", category: "Friendship", aesthetic: "Y2K", type: "Question game", emoji: "❔", tag: "Interactive", description: "A fun little friendship test.", bg: "#dce5ef" },
  { id: "flower-post", title: "Flowers for You", category: "Love", aesthetic: "Cottagecore", type: "Digital card", emoji: "🌷", tag: "Soft", description: "A digital bunch, just for you.", bg: "#e5e9d9" },
  { id: "midnight-letter", title: "Midnight Thoughts", category: "Love", aesthetic: "Dark Academia", type: "Love letter", emoji: "🌙", tag: "New", description: "A letter for the quiet moments.", bg: "#ded1bd" },
  { id: "pink-paradise", title: "Pink Paradise", category: "Birthday", aesthetic: "Coquette", type: "Open-me surprise", emoji: "🎀", tag: "New", description: "A little pink celebration.", bg: "#f2dce4" },
  { id: "golden-hour", title: "Golden Hour", category: "Memories", aesthetic: "Minimal Luxury", type: "Photo memories", emoji: "☀️", tag: "New", description: "Your favourite memories in one place.", bg: "#e8e1d4" },
  { id: "little-sunshine", title: "Little Sunshine", category: "Friendship", aesthetic: "Cottagecore", type: "Digital card", emoji: "🌻", tag: "New", description: "For someone who brightens your days.", bg: "#e4e8d9" },
  { id: "sweet-invitation", title: "A Sweet Invitation", category: "Celebration", aesthetic: "Dreamy Pastel", type: "Party invitation", emoji: "🦢", tag: "New", description: "Make the next get-together memorable.", bg: "#e6def1" },
];

const DEFAULT_GIFT = {
  title: "A little something for you",
  recipient: "",
  sender: "",
  message: "Some people make ordinary days feel special. You're one of those people. ♡",
  surpriseMessage: "One more little reminder: you are appreciated more than you know. ♡",
  category: "Just Because",
  aesthetic: "Coquette",
  type: "Open-me surprise",
  background: "#f2dce4",
  accent: "#a75e79",
  palette: "Blush",
  font: "serif",
  soundscape: "none",
  music: null,
  photos: [],
  question: "What's one memory of us you'll never forget?",
  answer: "",
};

function readSharedGiftId() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  const id = params.get("gift");
  return id && /^[0-9a-f-]{36}$/i.test(id) ? id : null;
}

function safeRead(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function getReadableTextColor(hex) {
  const value = (hex || "").replace("#", "");

  if (!/^[0-9a-fA-F]{6}$/.test(value)) return "#29241f";

  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  const brightness = 0.299 * r + 0.587 * g + 0.114 * b;

  return brightness < 135 ? "#fffaf3" : "#29241f";
}

async function copyTextToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (error) {
    console.warn("Clipboard error:", error);
  }

  try {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.top = "0";
    textArea.style.left = "-9999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textArea);
    return copied;
  } catch (error) {
    console.warn("Fallback clipboard error:", error);
    return false;
  }
}

/* Original ambient sound generated locally. */
function createAmbientSound(kind = "soft") {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    throw new Error("Ambient audio is not supported by this browser.");
  }

  const context = new AudioContextClass();
  const master = context.createGain();

  master.gain.value = 0.035;
  master.connect(context.destination);

  const frequencies =
    kind === "dreamy"
      ? [261.63, 329.63, 392]
      : kind === "warm"
        ? [220, 277.18, 329.63]
        : [196, 246.94, 293.66];

  const oscillators = frequencies.map((frequency, index) => {
    const oscillator = context.createOscillator();
    const volume = context.createGain();

    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    volume.gain.value = index === 0 ? 0.55 : 0.25;

    oscillator.connect(volume);
    volume.connect(master);
    oscillator.start();

    return oscillator;
  });

  return {
    stop() {
      try {
        master.gain.setTargetAtTime(0, context.currentTime, 0.15);

        window.setTimeout(() => {
          oscillators.forEach((oscillator) => {
            try {
              oscillator.stop();
            } catch {}
          });

          context.close().catch(() => {});
        }, 700);
      } catch {
        context.close().catch(() => {});
      }
    },
  };
}

function App() {
  const [gift, setGift] = useState(DEFAULT_GIFT);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [aesthetic, setAesthetic] = useState("All");
  const [giftType, setGiftType] = useState("All");
  const [activeTab, setActiveTab] = useState("Discover");

  const [favourites, setFavourites] = useState(() =>
    safeRead("luna-favourites", [])
  );

  const [drafts, setDrafts] = useState(() =>
    safeRead("luna-drafts", [])
  );

  const [showEditor, setShowEditor] = useState(false);
  const [recipientMode, setRecipientMode] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [surpriseRevealed, setSurpriseRevealed] = useState(false);
  const [notice, setNotice] = useState("");

  const [previewStage, setPreviewStage] = useState("cover");

  const [quizAnswer, setQuizAnswer] = useState("");
  const [quizSubmitting, setQuizSubmitting] = useState(false);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizNotice, setQuizNotice] = useState("");

  const [mobileMenu, setMobileMenu] = useState(false);

  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authMode, setAuthMode] = useState("login");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [authNotice, setAuthNotice] = useState("");
  const [showAuth, setShowAuth] = useState(false);

  const [myGifts, setMyGifts] = useState([]);
  const [giftsLoading, setGiftsLoading] = useState(false);
  const [dashboardNotice, setDashboardNotice] = useState("");

  const [giftResponses, setGiftResponses] = useState({});
  const [openResponseGiftId, setOpenResponseGiftId] = useState(null);
  const [responsesLoading, setResponsesLoading] = useState(false);

  const [editingGiftId, setEditingGiftId] = useState(null);

  const [audioEngine, setAudioEngine] = useState(null);
  const [audioNotice, setAudioNotice] = useState("");

  // Controls when the recipient's YouTube player is displayed.
  const [musicPlayerOpen, setMusicPlayerOpen] = useState(false);

  useEffect(() => {
    return () => {
      audioEngine?.stop();
    };
  }, [audioEngine]);

  useEffect(() => {
    let mounted = true;

    async function restoreSession() {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) console.error("Session error:", error);

      setSession(data?.session || null);
      setAuthLoading(false);
    }

    restoreSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setAuthLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    async function loadSharedGift() {
      const giftId = readSharedGiftId();
      if (!giftId) return;

      setNotice("Opening your special gift...");

      try {
        const { data, error } = await supabase.rpc("get_gift", {
          gift_id: giftId,
        });

        if (error || !data) {
          console.error("Gift loading error:", error);
          setNotice("This gift could not be found.");
          return;
        }

        setGift({ ...DEFAULT_GIFT, ...data });
        setRecipientMode(true);
        setRevealed(false);
        setSurpriseRevealed(false);
        setMusicPlayerOpen(false);
        setQuizAnswer("");
        setQuizSubmitted(false);
        setQuizNotice("");
        setNotice("");
      } catch (error) {
        console.error("Gift loading error:", error);
        setNotice("Something went wrong while opening this gift.");
      }
    }

    loadSharedGift();
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadMyGifts() {
      if (!session?.user?.id) {
        setMyGifts([]);
        return;
      }

      setGiftsLoading(true);
      setDashboardNotice("");

      const { data, error } = await supabase
        .from("gifts")
        .select("id, gift_data, created_at")
        .eq("owner_id", session.user.id)
        .order("created_at", { ascending: false });

      if (cancelled) return;

      if (error) {
        console.error("Dashboard loading error:", error);
        setDashboardNotice("Couldn't load your gifts. Please refresh and try again.");
        setMyGifts([]);
      } else {
        setMyGifts(data || []);
      }

      setGiftsLoading(false);
    }

    loadMyGifts();

    return () => {
      cancelled = true;
    };
  }, [session?.user?.id]);

  useEffect(() => {
    localStorage.setItem("luna-favourites", JSON.stringify(favourites));
  }, [favourites]);

  useEffect(() => {
    localStorage.setItem("luna-drafts", JSON.stringify(drafts));
  }, [drafts]);

  const visibleTemplates = useMemo(() => {
    const term = search.trim().toLowerCase();

    return TEMPLATES.filter((item) => {
      const matchesSearch =
        !term ||
        [
          item.title,
          item.category,
          item.aesthetic,
          item.type,
          item.description,
          item.tag,
        ].join(" ").toLowerCase().includes(term);

      const matchesCategory = category === "All" || item.category === category;
      const matchesAesthetic = aesthetic === "All" || item.aesthetic === aesthetic;
      const matchesType = giftType === "All" || item.type === giftType;
      const matchesFavourites =
        activeTab !== "Favourites" || favourites.includes(item.id);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesAesthetic &&
        matchesType &&
        matchesFavourites
      );
    });
  }, [search, category, aesthetic, giftType, activeTab, favourites]);

  function updateGift(field, value) {
    setGift((current) => ({ ...current, [field]: value }));
  }

  function choosePalette(palette) {
    setGift((current) => ({
      ...current,
      palette: palette.name,
      background: palette.background,
      accent: palette.accent,
    }));
  }

  function chooseTemplate(item) {
    setEditingGiftId(null);

    const matchingPalette =
      PALETTES.find((palette) => palette.background === item.bg) ||
      PALETTES[0];

    setGift((current) => ({
      ...DEFAULT_GIFT,
      ...current,
      title: item.title,
      category: item.category,
      aesthetic: item.aesthetic,
      type: item.type,
      background: item.bg,
      accent: matchingPalette.accent,
      palette: matchingPalette.name,
    }));

    setPreviewStage("cover");
    setShowEditor(true);
    setNotice("");
    document.getElementById("create")?.scrollIntoView({ behavior: "smooth" });
  }

  function toggleFavourite(id) {
    setFavourites((current) =>
      current.includes(id)
        ? current.filter((x) => x !== id)
        : [...current, id]
    );
  }

  function saveDraft() {
    const draft = {
      ...gift,
      savedAt: new Date().toISOString(),
      id: Date.now(),
    };

    setDrafts((current) =>
      [
        draft,
        ...current.filter(
          (item) =>
            item.title !== gift.title || item.recipient !== gift.recipient
        ),
      ].slice(0, 30)
    );

    setNotice("Draft saved on this device ♡");
  }

  function loadDraft(draft) {
    setEditingGiftId(null);
    setGift({ ...DEFAULT_GIFT, ...draft });
    setPreviewStage("cover");
    setShowEditor(true);
    setActiveTab("Discover");
    setNotice("Draft loaded.");
    document.getElementById("create")?.scrollIntoView({ behavior: "smooth" });
  }

  async function submitQuizAnswer() {
    const giftId = readSharedGiftId();
    const answer = quizAnswer.trim();

    if (!giftId) {
      setQuizNotice("This gift link is invalid.");
      return;
    }

    if (!answer) {
      setQuizNotice("Please write your answer first.");
      return;
    }

    if (answer.length > 2000) {
      setQuizNotice("Your answer is too long.");
      return;
    }

    setQuizSubmitting(true);
    setQuizNotice("");

    try {
      const { error } = await supabase
        .from("gift_responses")
        .insert({ gift_id: giftId, answer });

      if (error) {
        console.error("Quiz submission error:", error);
        setQuizNotice("Couldn't send your answer. Please try again.");
      } else {
        setQuizSubmitted(true);
        setQuizNotice("Your answer has been sent. ♡");
      }
    } catch (error) {
      console.error("Quiz submission error:", error);
      setQuizNotice("Something went wrong. Please try again.");
    } finally {
      setQuizSubmitting(false);
    }
  }

  async function loadGiftResponses(giftId) {
    setResponsesLoading(true);

    const { data, error } = await supabase
      .from("gift_responses")
      .select("id, answer, created_at")
      .eq("gift_id", giftId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Could not load responses:", error);
      setDashboardNotice("Couldn't load responses. Please try again.");
    } else {
      setGiftResponses((current) => ({
        ...current,
        [giftId]: data || [],
      }));
      setDashboardNotice("");
    }

    setResponsesLoading(false);
  }

  async function toggleGiftResponses(giftId) {
    if (openResponseGiftId === giftId) {
      setOpenResponseGiftId(null);
      return;
    }

    setOpenResponseGiftId(giftId);
    await loadGiftResponses(giftId);
  }

  function openAuth(mode = "login") {
    setAuthMode(mode);
    setAuthNotice("");
    setAuthPassword("");
    setShowAuth(true);
  }

  async function handleAuthSubmit(event) {
    event.preventDefault();

    if (!authEmail.trim() || !authPassword) {
      setAuthNotice("Please enter your email and password.");
      return;
    }

    if (authPassword.length < 8) {
      setAuthNotice("Your password must contain at least 8 characters.");
      return;
    }

    setAuthBusy(true);
    setAuthNotice("");

    try {
      if (authMode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: authEmail.trim(),
          password: authPassword,
          options: {
            emailRedirectTo: `${window.location.origin}${window.location.pathname}`,
          },
        });

        if (error) throw error;

        if (data.session) {
          setShowAuth(false);
          setAuthNotice("");
        } else {
          setAuthNotice(
            "Account created! Check your inbox for the confirmation email, then return here to log in."
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: authEmail.trim(),
          password: authPassword,
        });

        if (error) throw error;

        setShowAuth(false);
        setAuthPassword("");
        setAuthNotice("");
      }
    } catch (error) {
      console.error("Authentication error:", error);
      setAuthNotice(error.message || "Authentication failed. Please try again.");
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error);
      setDashboardNotice("Couldn't log out. Please try again.");
      return;
    }

    setMyGifts([]);
    setGiftResponses({});
    setOpenResponseGiftId(null);
    setDashboardNotice("");
    setShowAuth(false);
    setActiveTab("Discover");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleAmbientSound() {
    if (audioEngine) {
      audioEngine.stop();
      setAudioEngine(null);
      setAudioNotice("Ambient sound stopped.");
      return;
    }

    if (gift.soundscape === "none") {
      setAudioNotice("Choose a sound style first.");
      return;
    }

    try {
      const engine = createAmbientSound(gift.soundscape);
      setAudioEngine(engine);
      setAudioNotice("Ambient sound is playing.");
    } catch (error) {
      console.error("Audio error:", error);
      setAudioNotice("Your browser doesn't support this sound feature.");
    }
  }

  async function createShareLink() {
    if (!gift.recipient.trim() || !gift.message.trim()) {
      setNotice("Add the recipient's name and a message first.");
      return;
    }

    if (editingGiftId && !session?.user?.id) {
      setNotice("Please log in again to update this gift.");
      return;
    }

    try {
      setNotice(
        editingGiftId
          ? "Updating your gift..."
          : "Creating your special gift..."
      );

      let giftId = editingGiftId;

      if (editingGiftId) {
        const { data, error } = await supabase
          .from("gifts")
          .update({ gift_data: gift })
          .eq("id", editingGiftId)
          .eq("owner_id", session.user.id)
          .select("id, gift_data, created_at")
          .single();

        if (error) {
          console.error("Supabase gift update error:", error);
          setNotice("Could not update your gift. Check the Supabase update policy and try again.");
          return;
        }

        if (!data) {
          setNotice("The gift could not be updated. Please refresh and try again.");
          return;
        }

        giftId = data.id;

        setMyGifts((current) =>
          current.map((item) =>
            item.id === giftId
              ? { ...item, gift_data: data.gift_data }
              : item
          )
        );
      } else {
        const { data, error } = await supabase.rpc("create_gift", {
          payload: gift,
        });

        if (error) {
          console.error("Supabase gift creation error:", error);
          setNotice("Could not save your gift. Please try again.");
          return;
        }

        if (!data) {
          setNotice("No gift ID was returned. Please try again.");
          return;
        }

        giftId = data;
      }

      const link =
        `${window.location.origin}${window.location.pathname}#gift=${giftId}`;

      const wasEditing = Boolean(editingGiftId);
      setEditingGiftId(null);

      const copied = await copyTextToClipboard(link);

      if (copied) {
        setNotice(
          wasEditing
            ? "Your gift has been updated! Your original share link is copied. ✨"
            : session
              ? "Your gift is saved to your account and the link is copied! ✨"
              : "Your unique gift link has been copied! ✨"
        );
      } else {
        window.prompt("Copy your gift link:", link);
        setNotice(
          wasEditing
            ? "Your gift has been updated. Copy the link from the box."
            : "Your gift is saved. Copy the link from the box."
        );
      }
    } catch (error) {
      console.error("Share link error:", error);
      setNotice("Something went wrong. Please try again.");
    }
  }

  function startNewGift() {
    if (audioEngine) {
      audioEngine.stop();
      setAudioEngine(null);
    }

    setEditingGiftId(null);
    setGift({ ...DEFAULT_GIFT, photos: [] });
    setShowEditor(true);
    setPreviewStage("cover");
    setNotice("");
    setRecipientMode(false);
    setRevealed(false);
    setSurpriseRevealed(false);
    setMusicPlayerOpen(false);
    setQuizAnswer("");
    setQuizSubmitted(false);
    setQuizNotice("");
    window.history.replaceState(null, "", window.location.pathname);
    document.getElementById("create")?.scrollIntoView({ behavior: "smooth" });
  }

  function addPhotos(files) {
    const selected = Array.from(files || [])
      .filter((file) => file.type.startsWith("image/"))
      .slice(0, Math.max(0, 6 - (gift.photos || []).length));

    if (!selected.length) {
      setNotice("You can add up to 6 photos.");
      return;
    }

    Promise.all(
      selected.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve({ name: file.name, data: reader.result });
            reader.onerror = () => resolve(null);
            reader.readAsDataURL(file);
          })
      )
    ).then((results) => {
      const photos = results.filter(Boolean);

      setGift((current) => ({
        ...current,
        photos: [...(current.photos || []), ...photos].slice(0, 6),
      }));

      setNotice("Photos added to your preview. Large photos may exceed the current upload limit.");
    });
  }

  async function copyExistingGiftLink(id) {
    const link =
      `${window.location.origin}${window.location.pathname}#gift=${id}`;

    const copied = await copyTextToClipboard(link);

    if (copied) {
      setDashboardNotice("Gift link copied! ✨");
    } else {
      window.prompt("Copy your gift link:", link);
    }
  }

  function editExistingGift(item) {
    setGift({ ...DEFAULT_GIFT, ...(item.gift_data || {}) });
    setEditingGiftId(item.id);
    setShowEditor(true);
    setPreviewStage("cover");
    setRecipientMode(false);
    setRevealed(false);
    setSurpriseRevealed(false);
    setMusicPlayerOpen(false);
    setActiveTab("Discover");
    setNotice("You're editing this gift. Save your changes to update the original share link.");

    document.getElementById("create")?.scrollIntoView({ behavior: "smooth" });
  }

  async function deleteExistingGift(id) {
    const confirmed = window.confirm(
      "Delete this gift permanently? Anyone using its link will no longer be able to open it."
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("gifts")
      .delete()
      .eq("id", id)
      .eq("owner_id", session.user.id);

    if (error) {
      console.error("Gift deletion error:", error);
      setDashboardNotice("Couldn't delete this gift. Please try again.");
      return;
    }

    setMyGifts((current) => current.filter((item) => item.id !== id));

    if (editingGiftId === id) {
      setEditingGiftId(null);
      setGift({ ...DEFAULT_GIFT, photos: [] });
    }

    if (openResponseGiftId === id) {
      setOpenResponseGiftId(null);
    }

    setGiftResponses((current) => {
      const updated = { ...current };
      delete updated[id];
      return updated;
    });

    setDashboardNotice("Gift deleted.");
  }

  const currentPalette =
    PALETTES.find((palette) => palette.name === gift.palette) ||
    PALETTES[0];

  const giftTextColor = getReadableTextColor(gift.background);

  /* Recipient view */
  if (recipientMode) {
    return (
      <main
        className="recipient-screen"
        style={{
          "--gift-bg": gift.background,
          "--gift-text": giftTextColor,
          "--gift-accent": gift.accent || currentPalette.accent,
        }}
      >
        <div className="recipient-logo">
          LUNA<span>STUDIO</span>
        </div>

        <div
          className={`recipient-gift ${gift.font || "serif"}`}
          style={{ color: "var(--gift-text)" }}
        >
          <div className="recipient-overline">A LITTLE SOMETHING FOR YOU</div>

          {!revealed ? (
            <div className="recipient-opening-stage">
              <div className="envelope-stage">
                <div className="recipient-envelope animated-envelope" aria-hidden="true">
                  💌
                </div>
                <span className="envelope-caption">SEALED WITH LOVE</span>
              </div>

              <p className="recipient-small">Someone made something special</p>
              <h1>You have a surprise.</h1>

              <button
                className="button button-dark"
                onClick={() => setRevealed(true)}
              >
                Open your gift <span>↗</span>
              </button>
            </div>
          ) : (
            <div className="recipient-reveal-stage">
              <div className="recipient-spark">✳</div>

              <p className="recipient-small">
                A NOTE FOR {(gift.recipient || "YOU").toUpperCase()}
              </p>

              <h1>{gift.title}</h1>
              <p className="recipient-message">{gift.message}</p>

              {gift.photos?.length > 0 && (
                <div className="recipient-photos">
                  {gift.photos.map((photo, i) => (
                    <img
                      key={i}
                      src={photo.data}
                      alt={photo.name || "Gift memory"}
                    />
                  ))}
                </div>
              )}

              {/* Luna Studio — Compact recipient music card */}
              {gift.music?.videoId && (
                <div className="recipient-music">
                  <div className="recipient-music-heading">
                    <span className="recipient-music-icon">♫</span>

                    <div className="recipient-music-info">
                      <p className="recipient-music-label">
                        A SONG FOR YOU
                      </p>

                      <h3>
                        {gift.music.title || "Your special soundtrack"}
                      </h3>

                      <span className="recipient-music-channel">
                        {gift.music.channelTitle || "Selected with love ♡"}
                      </span>
                    </div>
                  </div>

                  {!musicPlayerOpen ? (
                    <button
                      type="button"
                      className="recipient-music-compact"
                      onClick={() => setMusicPlayerOpen(true)}
                      aria-label="Open song player"
                    >
                      <img
                        src={`https://img.youtube.com/vi/${encodeURIComponent(
                          gift.music.videoId
                        )}/hqdefault.jpg`}
                        alt=""
                      />

                      <span className="recipient-music-play">▶</span>

                      <span className="recipient-music-play-text">
                        PLAY YOUR SONG
                      </span>
                    </button>
                  ) : (
                    <div className="recipient-music-player">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(
                          gift.music.videoId
                        )}?playsinline=1&rel=0`}
                        title={gift.music.title || "Gift soundtrack"}
                        width="100%"
                        height="200"
                        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                  )}

                  <p className="recipient-music-footer">
                    A little melody, chosen just for you ♡
                  </p>
                </div>
              )}

              {gift.type === "Question game" && (
                <div className="recipient-quiz">
                  <strong>{gift.question}</strong>

                  <textarea
                    value={quizAnswer}
                    onChange={(e) => setQuizAnswer(e.target.value)}
                    placeholder="Write your answer..."
                    disabled={quizSubmitted || quizSubmitting}
                    maxLength={2000}
                  />

                  <button
                    type="button"
                    className="button button-dark"
                    onClick={submitQuizAnswer}
                    disabled={quizSubmitting || quizSubmitted}
                  >
                    {quizSubmitting
                      ? "Sending..."
                      : quizSubmitted
                        ? "Answer sent ♡"
                        : "Send answer"}
                  </button>

                  {quizNotice && <p role="status">{quizNotice}</p>}
                </div>
              )}

              {gift.soundscape && gift.soundscape !== "none" && (
                <div className="recipient-sound">
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={toggleAmbientSound}
                  >
                    {audioEngine ? "Pause ambient sound" : "Play ambient sound ♫"}
                  </button>
                  {audioNotice && <p role="status">{audioNotice}</p>}
                </div>
              )}

              <div className="final-surprise">
                {!surpriseRevealed ? (
                  <button
                    type="button"
                    className="surprise-reveal-button"
                    onClick={() => setSurpriseRevealed(true)}
                  >
                    <span className="surprise-icon">🎀</span>
                    <span>There's one more thing...</span>
                    <span>Reveal your surprise ↗</span>
                  </button>
                ) : (
                  <div className="surprise-message-card">
                    <span className="surprise-sparkle">✧ ✳ ✧</span>
                    <p className="surprise-heading">JUST ONE MORE THING...</p>
                    <h2>{gift.surpriseMessage || "You are truly special. ♡"}</h2>
                    <span className="surprise-heart">♡</span>
                  </div>
                )}
              </div>

              <p className="recipient-signoff">
                With love, {gift.sender || "Someone special"} ♡
              </p>

              <div className="recipient-foot">
                MADE WITH LOVE AT LUNA STUDIO
              </div>
            </div>
          )}
        </div>

        <button className="recipient-create" onClick={startNewGift}>
          Make a gift of your own ↗
        </button>
      </main>
    );
  }

  return (
    <div className="site">
      {showAuth && (
        <div
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setShowAuth(false);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(25, 20, 22, 0.58)",
            display: "grid",
            placeItems: "center",
            padding: "20px",
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-title"
            style={{
              width: "min(100%, 440px)",
              background: "#fffdf9",
              color: "#302824",
              padding: "34px",
              borderRadius: "8px",
              boxShadow: "0 25px 80px rgba(0,0,0,.2)",
              position: "relative",
            }}
          >
            <button
              onClick={() => setShowAuth(false)}
              aria-label="Close"
              style={{
                position: "absolute",
                top: "15px",
                right: "17px",
                border: 0,
                background: "transparent",
                fontSize: "24px",
                cursor: "pointer",
              }}
            >
              ×
            </button>

            <div className="eyebrow">WELCOME TO LUNA STUDIO</div>

            <h2
              id="auth-title"
              style={{ margin: "14px 0 8px", fontFamily: "Georgia, serif" }}
            >
              {authMode === "signup" ? "Create your account." : "Welcome back."}
            </h2>

            <p style={{ color: "#776e68", lineHeight: 1.6, marginBottom: "24px" }}>
              {authMode === "signup"
                ? "Create an account to keep your gifts together."
                : "Sign in to access your personal creative space."}
            </p>

            <form onSubmit={handleAuthSubmit}>
              <label htmlFor="auth-email" style={{ display: "block", marginBottom: "7px", fontSize: "11px", letterSpacing: "1px" }}>
                EMAIL ADDRESS
              </label>

              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                required
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "13px",
                  marginBottom: "18px",
                  border: "1px solid #ded6ce",
                  background: "white",
                  color: "#302824",
                }}
              />

              <label htmlFor="auth-password" style={{ display: "block", marginBottom: "7px", fontSize: "11px", letterSpacing: "1px" }}>
                PASSWORD
              </label>

              <input
                id="auth-password"
                type="password"
                autoComplete={authMode === "signup" ? "new-password" : "current-password"}
                required
                minLength={8}
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                placeholder="At least 8 characters"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "13px",
                  marginBottom: "18px",
                  border: "1px solid #ded6ce",
                  background: "white",
                  color: "#302824",
                }}
              />

              <button
                className="button button-dark"
                type="submit"
                disabled={authBusy}
                style={{ width: "100%", justifyContent: "center" }}
              >
                {authBusy
                  ? "Please wait..."
                  : authMode === "signup"
                    ? "Create account ↗"
                    : "Log in ↗"}
              </button>
            </form>

            {authNotice && (
              <p
                role="status"
                style={{
                  marginTop: "17px",
                  padding: "12px",
                  background: "#f5eee9",
                  color: "#55443c",
                  lineHeight: 1.5,
                  fontSize: "13px",
                  overflowWrap: "anywhere",
                }}
              >
                {authNotice}
              </p>
            )}

            <p style={{ marginTop: "22px", textAlign: "center", fontSize: "13px", color: "#776e68" }}>
              {authMode === "signup" ? "Already have an account?" : "New to Luna Studio?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === "signup" ? "login" : "signup");
                  setAuthNotice("");
                }}
                style={{
                  border: 0,
                  background: "transparent",
                  textDecoration: "underline",
                  cursor: "pointer",
                  color: "#302824",
                }}
              >
                {authMode === "signup" ? "Log in" : "Create an account"}
              </button>
            </p>
          </div>
        </div>
      )}

      <header className="topbar">
        <a className="wordmark" href="#top" onClick={() => setActiveTab("Discover")}>
          LUNA<span>STUDIO</span><sup>®</sup>
        </a>

        <nav className={mobileMenu ? "main-nav nav-open" : "main-nav"}>
          <button
            className={activeTab === "Discover" ? "nav-current" : ""}
            onClick={() => {
              setActiveTab("Discover");
              setMobileMenu(false);
              document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Discover
          </button>

          <button
            onClick={() => {
              setActiveTab("Discover");
              setMobileMenu(false);
              document.getElementById("aesthetics")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Aesthetics
          </button>

          <button
            onClick={() => {
              setActiveTab("Discover");
              setMobileMenu(false);
              document.getElementById("gift-types")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Gift types
          </button>

          <button
            onClick={() => {
              setActiveTab("Discover");
              setMobileMenu(false);
              document.getElementById("music-studio")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            Music Studio ♫
          </button>

          <button
            className={activeTab === "Favourites" ? "nav-current" : ""}
            onClick={() => {
              setActiveTab("Favourites");
              setMobileMenu(false);
              document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Favourites ♡
          </button>

          <button
            onClick={() => {
              setActiveTab("My creations");
              setMobileMenu(false);
              document.getElementById("my-creations")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            My creations
          </button>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {authLoading ? (
            <span style={{ fontSize: "12px" }}>Loading...</span>
          ) : session ? (
            <button
              className="top-cta"
              onClick={() => {
                document.getElementById("account-dashboard")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              My account <span>↗</span>
            </button>
          ) : (
            <button className="top-cta" onClick={() => openAuth("login")}>
              Log in <span>↗</span>
            </button>
          )}

          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMobileMenu((v) => !v)}>
            ☰
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span>✳</span> THE ART OF MAKING SOMEONE'S DAY
            </div>

            <h1>Little things.<br /><em>Big feelings.</em></h1>

            <p>
              Discover your vibe, create a digital gift and make an ordinary
              moment feel a little more unforgettable.
            </p>

            <div className="hero-buttons">
              <button
                className="button button-dark"
                onClick={() => document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore the collection <span>↗</span>
              </button>

              <button className="button button-outline" onClick={startNewGift}>
                Make something personal
              </button>
            </div>

            <div className="hero-footnote">
              <span>✦</span> For every person. Every mood. Every little occasion.
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-orbit orbit-a" />
            <div className="hero-orbit orbit-b" />
            <div className="floating-note note-one">JUST BECAUSE ♡</div>

            <div className="hero-paper">
              <span className="paper-top">A LITTLE NOTE FOR YOU</span>
              <span className="paper-flower">✿</span>
              <span className="paper-title">You make<br />life lovely.</span>
              <span className="paper-bottom">WITH LOVE, ALWAYS</span>
            </div>

            <div className="floating-note note-two">MADE WITH ♡</div>
            <span className="hero-star star-a">✳</span>
            <span className="hero-star star-b">✧</span>
          </div>

          <div className="hero-side-label">01 — A MORE PERSONAL KIND OF GIFTING</div>
        </section>

        <div className="ticker">
          <span>FIND YOUR VIBE</span><b>✳</b>
          <span>MAKE IT PERSONAL</span><b>✳</b>
          <span>SHARE A LITTLE JOY</span><b>✳</b>
          <span>JUST BECAUSE</span>
        </div>

        <section className="section aesthetic-section" id="aesthetics">
          <div className="section-head">
            <div>
              <div className="eyebrow">01 / YOUR VIBE, YOUR RULES</div>
              <h2>Explore by <em>aesthetic.</em></h2>
              <p>Find a look that feels like you. There's more than one way to be you.</p>
            </div>

            <button
              className="subtle-link"
              onClick={() => {
                setAesthetic("All");
                setCategory("All");
                document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              See everything ↗
            </button>
          </div>

          <div className="aesthetic-grid">
            {AESTHETICS.map((item, index) => (
              <button
                key={item.name}
                className={`aesthetic-tile tone-${item.tone} ${aesthetic === item.name ? "tile-selected" : ""}`}
                onClick={() => {
                  setAesthetic(aesthetic === item.name ? "All" : item.name);
                  setCategory("All");
                  setActiveTab("Discover");
                  document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span className="tile-index">0{index + 1}</span>
                <span className="tile-emoji">{item.emoji}</span>
                <strong>{item.name}</strong>
                <small>{item.desc}</small>
                <span className="tile-arrow">↗</span>
              </button>
            ))}
          </div>
        </section>

        <section className="section type-section" id="gift-types">
          <div className="section-head">
            <div>
              <div className="eyebrow">02 / WHAT ARE WE MAKING?</div>
              <h2>Choose your <em>kind of gift.</em></h2>
              <p>Not everything has to be a card. Pick the experience.</p>
            </div>
          </div>

          <div className="type-grid">
            {GIFT_TYPES.map((item) => (
              <button
                className={`type-card ${giftType === item.name ? "type-selected" : ""}`}
                key={item.name}
                onClick={() => {
                  setGiftType(giftType === item.name ? "All" : item.name);
                  setActiveTab("Discover");
                  document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>{item.emoji}</span>
                <strong>{item.name}</strong>
                <small>{item.desc}</small>
                <i>↗</i>
              </button>
            ))}
          </div>
        </section>

        <section className="section discovery-section" id="discover">
          <div className="section-head">
            <div>
              <div className="eyebrow">03 / THE DISCOVERY SPACE</div>
              <h2>
                {activeTab === "Favourites"
                  ? <>Your saved <em>favourites.</em></>
                  : <>Find your <em>something.</em></>}
              </h2>
              <p>Explore the collection, filter your mood and find a design to make yours.</p>
            </div>

            <span className="result-count">{visibleTemplates.length} DESIGNS</span>
          </div>

          <div className="search-row">
            <div className="search-field">
              <span>⌕</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search gifts, aesthetics, occasions..."
              />
              <button onClick={() => setSearch("")} aria-label="Clear search">
                {search ? "×" : ""}
              </button>
            </div>

            <select aria-label="Filter by aesthetic" value={aesthetic} onChange={(e) => setAesthetic(e.target.value)}>
              <option value="All">All aesthetics</option>
              {AESTHETICS.map((a) => <option key={a.name}>{a.name}</option>)}
            </select>

            <select aria-label="Filter by gift type" value={giftType} onChange={(e) => setGiftType(e.target.value)}>
              <option value="All">All gift types</option>
              {GIFT_TYPES.map((t) => <option key={t.name}>{t.name}</option>)}
            </select>
          </div>

          <div className="category-scroll">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                className={category === item ? "category-on" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="collection-meta">
            <span>
              {activeTab === "Favourites"
                ? "YOUR PERSONAL COLLECTION"
                : aesthetic !== "All"
                  ? `${aesthetic.toUpperCase()} EDIT`
                  : "CURATED FOR YOUR MOMENTS"}
            </span>
            <span>{visibleTemplates.length} RESULTS</span>
          </div>

          {visibleTemplates.length ? (
            <div className="product-grid">
              {visibleTemplates.map((item) => (
                <article className="product-card" key={item.id}>
                  <div className="product-art" style={{ "--art-bg": item.bg }}>
                    <button
                      className={`favourite-button ${favourites.includes(item.id) ? "is-favourite" : ""}`}
                      onClick={() => toggleFavourite(item.id)}
                      aria-label="Toggle favourite"
                    >
                      {favourites.includes(item.id) ? "♥" : "♡"}
                    </button>

                    <span className="product-tag">{item.tag}</span>

                    <button className="art-open" onClick={() => chooseTemplate(item)}>
                      <span className="product-emoji">{item.emoji}</span>
                      <strong>{item.title}</strong>
                      <small>A LITTLE SOMETHING FOR YOU</small>
                      <span className="art-cta">MAKE THIS YOURS ↗</span>
                    </button>
                  </div>

                  <div className="product-details">
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.category} · {item.aesthetic}</p>
                    </div>
                    <button onClick={() => chooseTemplate(item)} aria-label={`Choose ${item.title}`}>↗</button>
                  </div>

                  <p className="product-description">{item.description}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span>✧</span>
              <h3>Nothing here yet.</h3>
              <p>Try another search or clear your filters.</p>
              <button
                className="button button-outline"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setAesthetic("All");
                  setGiftType("All");
                  setActiveTab("Discover");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        {/* YouTube Music Studio */}
        <MusicStudio
          session={session}
          selectedSong={gift.music || null}
          onSelectSong={(song) => {
            updateGift("music", song);
            setShowEditor(true);
            setNotice(
              song ? "Song added to your gift ♡" : "Gift soundtrack removed."
            );
          }}
          onRequestLogin={() => openAuth("login")}
        />

        <section className="creator-section" id="create">
          <div className="creator-copy">
            <div className="eyebrow">04 / YOUR CREATIVE SPACE</div>
            <h2>Make it yours.<br /><em>Make it mean more.</em></h2>
            <p>Choose your details, add your photos and create a little experience they'll remember.</p>
            <div className="creator-checks">
              <span><b>01</b> Choose a design</span>
              <span><b>02</b> Add your personal touch</span>
              <span><b>03</b> Preview and share</span>
            </div>
          </div>

          <div className="creator-box">
            <div className="editor">
              <div className="editor-heading">
                <div>
                  <div className="eyebrow">THE GIFT EDITOR · 2.0</div>
                  <h3>
                    {editingGiftId
                      ? "Edit your existing gift."
                      : showEditor
                        ? "Your creative space."
                        : "Start with a little idea."}
                  </h3>
                </div>
                <span>✳</span>
              </div>

              {!showEditor && (
                <div className="editor-welcome">
                  <span>✦</span>
                  <p>Pick any design from the collection to start creating, or begin with a blank gift.</p>
                  <button className="button button-dark" onClick={startNewGift}>Start from scratch ↗</button>
                </div>
              )}

              {showEditor && (
                <>
                  {editingGiftId && (
                    <p className="editor-notice">
                      You're editing an existing gift. Saving will update its original share link.
                    </p>
                  )}

                  <label htmlFor="gift-title">GIFT TITLE</label>
                  <input
                    id="gift-title"
                    value={gift.title}
                    onChange={(e) => updateGift("title", e.target.value)}
                    maxLength={100}
                  />

                  <div className="two-fields">
                    <div>
                      <label htmlFor="gift-to">MADE FOR</label>
                      <input
                        id="gift-to"
                        placeholder="Their name"
                        value={gift.recipient}
                        onChange={(e) => updateGift("recipient", e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="gift-from">FROM</label>
                      <input
                        id="gift-from"
                        placeholder="Your name"
                        value={gift.sender}
                        onChange={(e) => updateGift("sender", e.target.value)}
                      />
                    </div>
                  </div>

                  <label htmlFor="gift-message">YOUR MESSAGE</label>
                  <textarea
                    id="gift-message"
                    rows="5"
                    value={gift.message}
                    onChange={(e) => updateGift("message", e.target.value)}
                  />

                  <label htmlFor="gift-surprise">YOUR FINAL SURPRISE MESSAGE</label>
                  <textarea
                    id="gift-surprise"
                    rows="3"
                    value={gift.surpriseMessage || ""}
                    onChange={(e) => updateGift("surpriseMessage", e.target.value)}
                    placeholder="Write one last special message..."
                  />

                  <label>GIFT EXPERIENCE</label>
                  <select value={gift.type} onChange={(e) => updateGift("type", e.target.value)}>
                    {GIFT_TYPES.map((t) => <option key={t.name}>{t.name}</option>)}
                  </select>

                  <label>YOUR COLOUR PALETTE</label>
                  <div className="studio-palette-grid">
                    {PALETTES.map((palette) => (
                      <button
                        key={palette.name}
                        type="button"
                        className={`studio-palette ${gift.palette === palette.name ? "studio-palette-active" : ""}`}
                        onClick={() => choosePalette(palette)}
                        aria-label={`Choose ${palette.name} palette`}
                        title={palette.name}
                      >
                        <span
                          className="studio-palette-colour"
                          style={{ background: palette.background }}
                        />
                        <span
                          className="studio-palette-accent"
                          style={{ background: palette.accent }}
                        />
                        <small>{palette.name}</small>
                      </button>
                    ))}
                  </div>

                  <label>BACKGROUND COLOUR</label>
                  <div className="swatches">
                    {[
                      "#f2dce4",
                      "#e8e1d4",
                      "#dfe3f4",
                      "#dfe9df",
                      "#ded1bd",
                      "#e6def1",
                      "#282321",
                      "#f1dfd0",
                    ].map((c) => (
                      <button
                        key={c}
                        type="button"
                        style={{ background: c }}
                        className={gift.background === c ? "swatch-active" : ""}
                        onClick={() => {
                          const matching = PALETTES.find((p) => p.background === c);
                          updateGift("background", c);
                          if (matching) {
                            updateGift("accent", matching.accent);
                            updateGift("palette", matching.name);
                          } else {
                            updateGift("palette", "Custom");
                          }
                        }}
                        aria-label={`Choose background ${c}`}
                      />
                    ))}
                  </div>

                  <label>FONT STYLE</label>
                  <select value={gift.font || "serif"} onChange={(e) => updateGift("font", e.target.value)}>
                    <option value="serif">Editorial serif</option>
                    <option value="sans">Modern sans</option>
                    <option value="script">Soft script</option>
                  </select>

                  <label>BACKGROUND SOUND</label>
                  <select
                    value={gift.soundscape || "none"}
                    onChange={(e) => {
                      if (audioEngine) {
                        audioEngine.stop();
                        setAudioEngine(null);
                      }
                      updateGift("soundscape", e.target.value);
                      setAudioNotice("");
                    }}
                  >
                    <option value="none">No background sound</option>
                    <option value="soft">Soft ambient</option>
                    <option value="dreamy">Dreamy atmosphere</option>
                    <option value="warm">Warm and mellow</option>
                  </select>

                  <div className="studio-audio-control">
                    <button
                      type="button"
                      className="button button-outline"
                      onClick={toggleAmbientSound}
                      disabled={!gift.soundscape || gift.soundscape === "none"}
                    >
                      {audioEngine ? "Stop sound" : "Preview sound ♫"}
                    </button>
                    <span>{audioNotice || "Sound starts only when you press play."}</span>
                  </div>

                  <label htmlFor="photo-upload">ADD PHOTOS (UP TO 6)</label>
                  <input
                    className="file-input"
                    id="photo-upload"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => {
                      addPhotos(e.target.files);
                      e.target.value = "";
                    }}
                  />

                  {gift.photos?.length > 0 && (
                    <div className="photo-thumbs">
                      {gift.photos.map((p, i) => (
                        <div key={`${p.name}-${i}`}>
                          <img src={p.data} alt={p.name} />
                          <button
                            type="button"
                            aria-label={`Remove ${p.name}`}
                            onClick={() =>
                              updateGift(
                                "photos",
                                gift.photos.filter((_, index) => index !== i)
                              )
                            }
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {gift.type === "Question game" && (
                    <>
                      <label htmlFor="quiz-question">QUESTION FOR THEM</label>
                      <input
                        id="quiz-question"
                        value={gift.question}
                        onChange={(e) => updateGift("question", e.target.value)}
                      />
                    </>
                  )}

                  <div className="editor-actions">
                    <button className="button button-outline" onClick={saveDraft}>
                      Save draft ♡
                    </button>
                    <button className="button button-dark" onClick={createShareLink}>
                      {editingGiftId ? "Update existing gift ↗" : "Create share link ↗"}
                    </button>
                  </div>

                  {notice && <p className="editor-notice" role="status">{notice}</p>}

                  <p className="editor-hint">
                    Drafts and favourites are saved on this device.
                    Published gifts are stored in Luna Studio's cloud database.
                    {session && " Gifts you create while logged in are listed in My Gifts."}
                  </p>
                </>
              )}
            </div>

            <div className="preview">
              <div className="preview-label">
                <span>LIVE PREVIEW</span>
                <span>YOUR DESIGN ↗</span>
              </div>

              <div className="studio-preview-tabs">
                {[
                  { id: "cover", label: "Cover" },
                  { id: "letter", label: "Letter" },
                  { id: "surprise", label: "Surprise" },
                ].map((stage) => (
                  <button
                    type="button"
                    key={stage.id}
                    className={previewStage === stage.id ? "studio-preview-tab-active" : ""}
                    onClick={() => setPreviewStage(stage.id)}
                  >
                    {stage.label}
                  </button>
                ))}
              </div>

              <div
                className={`preview-card ${gift.font || "serif"} studio-preview-${previewStage}`}
                style={{
                  "--preview-bg": gift.background,
                  "--preview-text": giftTextColor,
                  "--gift-accent": gift.accent || currentPalette.accent,
                  color: giftTextColor,
                }}
              >
                {previewStage === "cover" && (
                  <div className="studio-preview-content" key="cover">
                    <span className="preview-star">✳</span>
                    <small>A LITTLE SOMETHING FOR</small>
                    <span className="preview-flower">
                      {gift.type === "Party invitation"
                        ? "🥂"
                        : gift.type === "Photo memories"
                          ? "📸"
                          : gift.type === "Question game"
                            ? "❔"
                            : "✿"}
                    </span>
                    <h3>{gift.title || "Your gift title"}</h3>
                    <p className="preview-to">{gift.recipient || "Someone special"}</p>
                    <div className="preview-rule" />
                    <p className="preview-from">
                      WITH LOVE, {gift.sender || "YOU"} ♡
                    </p>
                    <small className="preview-brand">LUNA STUDIO · MADE WITH LOVE</small>
                  </div>
                )}

                {previewStage === "letter" && (
                  <div className="studio-preview-content" key="letter">
                    <span className="preview-star">✧</span>
                    <small>A PERSONAL NOTE</small>
                    <h3>{gift.title || "Your little letter"}</h3>
                    <p className="preview-copy">
                      {gift.message || "Your message will appear here..."}
                    </p>

                    {gift.photos?.length > 0 && (
                      <div className="preview-photos">
                        {gift.photos.slice(0, 3).map((p, i) => (
                          <img src={p.data} alt={p.name} key={i} />
                        ))}
                      </div>
                    )}

                    <p className="preview-from">
                      WITH LOVE, {gift.sender || "YOU"} ♡
                    </p>
                  </div>
                )}

                {previewStage === "surprise" && (
                  <div className="studio-preview-content" key="surprise">
                    <span className="preview-star">✳</span>
                    <small>JUST ONE MORE THING...</small>
                    <span className="preview-flower">🎀</span>
                    <h3>{gift.surpriseMessage || "Your final surprise..."}</h3>
                    <p className="preview-copy">
                      A little extra message, just for {gift.recipient || "someone special"}.
                    </p>
                    <p className="preview-from">A LITTLE REMINDER ♡</p>
                  </div>
                )}
              </div>

              <p className="preview-caption">
                {previewStage === "cover"
                  ? "Your gift's first impression."
                  : previewStage === "letter"
                    ? "The message they'll open."
                    : "The final little surprise."}
              </p>
            </div>
          </div>
        </section>

        <section className="section drafts-section" id="account-dashboard">
          <div className="section-head">
            <div>
              <div className="eyebrow">05 / YOUR PRIVATE CREATIVE SPACE</div>
              <h2>Creator <em>dashboard.</em></h2>
              <p>Manage your account and the gifts you've created.</p>
            </div>
          </div>

          {authLoading ? (
            <div className="draft-empty">
              <p>Loading your account...</p>
            </div>
          ) : session ? (
            <>
              <div
                style={{
                  padding: "22px",
                  background: "#f3eee8",
                  marginBottom: "25px",
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "15px",
                }}
              >
                <div>
                  <div className="eyebrow">SIGNED IN AS</div>
                  <strong style={{ overflowWrap: "anywhere" }}>{session.user.email}</strong>
                  <p style={{ marginBottom: 0, fontSize: "13px", color: "#776e68" }}>
                    Your Luna Studio creator account
                  </p>
                </div>

                <button className="button button-outline" onClick={handleLogout}>
                  Log out ↗
                </button>
              </div>

              <div className="section-head">
                <div>
                  <div className="eyebrow">YOUR CLOUD COLLECTION</div>
                  <h2>My <em>gifts.</em></h2>
                  <p>Gifts created while signed in will appear here.</p>
                </div>
                <span className="result-count">{myGifts.length} GIFTS</span>
              </div>

              {dashboardNotice && (
                <p role="status" className="editor-notice">{dashboardNotice}</p>
              )}

              {giftsLoading ? (
                <div className="draft-empty">
                  <p>Loading your gifts...</p>
                </div>
              ) : myGifts.length ? (
                <div className="draft-grid">
                  {myGifts.map((item) => {
                    const data = item.gift_data || {};

                    return (
                      <article
                        className="draft-card"
                        key={item.id}
                        style={{
                          background: data.background || "#f2dce4",
                          color: getReadableTextColor(data.background || "#f2dce4"),
                        }}
                      >
                        <span>✉</span>
                        <strong>{data.title || "Untitled gift"}</strong>
                        <small>For {data.recipient || "someone special"}</small>
                        <small>
                          {item.created_at
                            ? new Date(item.created_at).toLocaleDateString()
                            : ""}
                        </small>

                        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "12px" }}>
                          <button className="button button-dark" onClick={() => copyExistingGiftLink(item.id)}>
                            Copy link ↗
                          </button>
                          <button className="button button-outline" onClick={() => editExistingGift(item)}>
                            Edit
                          </button>
                          <button className="button button-outline" onClick={() => deleteExistingGift(item.id)}>
                            Delete
                          </button>

                          {data.type === "Question game" && (
                            <button className="button button-dark" onClick={() => toggleGiftResponses(item.id)}>
                              {openResponseGiftId === item.id ? "Hide responses" : "View responses"}
                            </button>
                          )}
                        </div>

                        {openResponseGiftId === item.id && (
                          <div className="gift-responses-panel">
                            <h4>Recipient answers ♡</h4>

                            {responsesLoading ? (
                              <p>Loading answers...</p>
                            ) : !giftResponses[item.id]?.length ? (
                              <p>No answers yet. Share your gift to receive responses.</p>
                            ) : (
                              <>
                                <p className="response-count">
                                  {giftResponses[item.id].length} response(s)
                                </p>

                                {giftResponses[item.id].map((response) => (
                                  <div key={response.id} className="gift-response-item">
                                    <p>{response.answer}</p>
                                    <small>{new Date(response.created_at).toLocaleString()}</small>
                                  </div>
                                ))}
                              </>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="draft-empty">
                  <span>♡</span>
                  <p>You haven't created any account-linked gifts yet.</p>
                  <button className="button button-outline" onClick={startNewGift}>
                    Create your first gift
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="draft-empty">
              <span>♡</span>
              <h3>Your creative space awaits.</h3>
              <p>Sign in or create an account to access your personal gift dashboard.</p>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px" }}>
                <button className="button button-dark" onClick={() => openAuth("signup")}>
                  Create account ↗
                </button>
                <button className="button button-outline" onClick={() => openAuth("login")}>
                  Log in
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="section drafts-section" id="my-creations">
          <div className="section-head">
            <div>
              <div className="eyebrow">06 / YOUR LITTLE CORNER</div>
              <h2>My <em>drafts.</em></h2>
              <p>Your saved drafts stay on this device, ready when inspiration strikes.</p>
            </div>
            <button className="subtle-link" onClick={startNewGift}>Create a new one ↗</button>
          </div>

          {drafts.length ? (
            <div className="draft-grid">
              {drafts.map((draft) => (
                <button className="draft-card" key={draft.id} onClick={() => loadDraft(draft)}>
                  <span>✉</span>
                  <strong>{draft.title}</strong>
                  <small>For {draft.recipient || "someone special"}</small>
                  <i>OPEN DRAFT ↗</i>
                </button>
              ))}
            </div>
          ) : (
            <div className="draft-empty">
              <span>♡</span>
              <p>Your next favourite thing will show up here.</p>
              <button className="button button-outline" onClick={startNewGift}>Create your first gift</button>
            </div>
          )}
        </section>

        <section className="closing">
          <span>✳</span>
          <div className="eyebrow">A LITTLE MORE PERSONAL</div>
          <h2>Thoughtful looks<br /><em>good on everyone.</em></h2>
          <p>For the big days, the tiny moments and everything in between.</p>
          <button
            className="button button-light"
            onClick={() => document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" })}
          >
            Find your design ↗
          </button>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <div>
            <div className="footer-logo">LUNA<span>STUDIO</span></div>
            <p>Make it personal. Make it unforgettable.</p>
          </div>

          <div className="footer-nav">
            <button onClick={() => document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" })}>Discover</button>
            <button onClick={() => document.getElementById("aesthetics")?.scrollIntoView({ behavior: "smooth" })}>Aesthetics</button>
            <button onClick={startNewGift}>Create</button>
            <button onClick={() => document.getElementById("account-dashboard")?.scrollIntoView({ behavior: "smooth" })}>My account</button>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 LUNA STUDIO</span>
          <span>CREATED FOR EVERY KIND OF YOU ♡</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
