import React, { useState, useEffect, useRef } from "react";
import { supabase } from "./supabase";
import {
  Calendar,
  MapPin,
  Shirt,
  Sparkles,
  ExternalLink,
  Check,
  Shuffle,
  Search,
  Settings,
  X,
  Download,
  Camera,
  Crown,
  Disc3,
  Copy,
  CheckCheck,
  Plus,
  Trash2
} from "lucide-react";



const STORAGE_KEYS = {
  EVENT: "ewa20_editorial_event_v11",
  GRATITUDE: "ewa20_editorial_gratitude_v16",
  MEMORY: "ewa20_editorial_memory_v6",
  TOPICS: "ewa20_editorial_topics_v7",
  RSVPS: "ewa20_editorial_rsvps_v7",
  CHECKLIST: "ewa20_editorial_checklist_v6",
  ASSETS: "ewa20_editorial_assets_v11",
  ONE_WORDS: "ewa20_editorial_onewords_v6",
  BIO_FACTS: "ewa20_editorial_biofacts_v6"
};

const DEFAULT_EVENT = {
  hostName: "Ewa",
  fullName: "Ewaoluwa",
  age: 20,
  dateDisplay: "Saturday, January 16, 2027",
  timeDisplay: "4:00PM — Late",
  isoStart: "20270116T160000",
  isoEnd: "20270117T000000",
  venue: "Tecumseh, ON",
  venueNote: "Suite details sent after RSVP",
  theme: "Princess Diaries",
  dressCode: "Cocktail / Party Glam. Come dressed to impress and looking your absolute best! Feel free to wear any color you love, just please reserve white, cream, and ivory for the birthday girl.",
  wishlistUrl: "https://giftful.com/wishlists/X8B0Pef59VeFcAUK8Z8i",
  inviteCode: "",
  mysteryHint: ""
};


const DEFAULT_GRATITUDE_LIST = [
  { id: "g01", num: "01", title: "The love and intentionality of God", note: "Grateful for how gently, faithfully, and deliberately He orders my steps.", img: "/images/grat01.jpg", assetKey: "grat01" },
  { id: "g02", num: "02", title: "Salvation through Jesus", note: "The greatest gift I’ll ever receive, grace that doesn’t have to be earned.", img: "/images/grat02.jpg", assetKey: "grat02", isSnippet: true },
  { id: "g03", num: "03", title: "The woman I'm becoming", note: "Stepping into my twenties more grounded, intentional, and excited for what’s ahead.", img: "/images/grat03.jpg",assetKey: "grat03" },
  { id: "g04", num: "04", title: "My parents & sisters", note: "Every sacrifice, prayer, and cheer along the way.", img: "/images/grat04.jpg", assetKey: "grat04" },
  { id: "g05", num: "05", title: "Friends who show up", note: "For the people who make ordinary days feel lighter and stand by me through every season.", img: "/images/grat05.jpg", assetKey: "grat05" },
  { id: "g06", num: "06", title: "Christlike love", note: "Grateful for patient, selfless, Christlike love through His WILL in my life.", img: "/images/grat06.jpg", assetKey: "grat06" },
  { id: "g07", num: "07", title: "Growth in my career", note: "Stepping into the IT & Data Coordinator role at ALSO and being trusted with real work.", img: "/images/grat07.jpg", assetKey: "grat07" },
  { id: "g08", num: "08", title: "Unanswered prayers", note: "Trusting that every closed door was protecting me and pointing me somewhere better.", img: "/images/grat08.jpg", assetKey: "grat08" },
  { id: "g09", num: "09", title: "Good food made with love", note: "Smoky jollof, efo riro, fresh baked treats, and other cuisines i've learnt to make to fuel my body well.", img: "/images/grat09.jpg", assetKey: "grat09" },
  { id: "g10", num: "10", title: "Answered prayers", note: "Looking back and seeing how things worked out right on time.", img: "/images/grat10.jpg", assetKey: "grat10" },
  { id: "g11", num: "11", title: "My own independence", note: "Getting my G2, navigating Canada and Windsor on my own terms, and making my space feel like home.", img: "/images/grat11.jpg", assetKey: "grat11" },
  { id: "g12", num: "12", title: "Community in Christ", note: "For friends and fellowship that sharpen my faith, pray with me, and point me back to Jesus.", img: "/images/grat12.jpg", assetKey: "grat12" },
  { id: "g13", num: "13", title: "Building BSCS from scratch", note: "Co-founding Black Students in Computer Science and watching it become a real community.", img: "/images/grat13.jpg", assetKey: "grat13" },
  { id: "g14", num: "14", title: "My cybersecurity journey", note: "Earning my ISC2 CC, competing in CyberSci, and building out my home lab.", img: "/images/grat14.jpg", assetKey: "grat14" },
  { id: "g15", num: "15", title: "Staying consistent-ish in the gym", note: "Showing up for myself week after week, even on the StairMaster days.", img: "/images/grat15.jpg", assetKey: "grat15" },
  { id: "g16", num: "16", title: "My academic growth", note: "Five semesters in, staying on the Dean’s List, and seeing how much sharper and more confident I’ve become along the way.", img: "/images/grat17.jpg", assetKey: "grat16" },
  { id: "g17", num: "17", title: "My creativity", note: "For ideas that keep me excited, from doing my own Gel-X sets and designing flyers to building this whole site from scratch.", img: "/images/grat17.jpg", assetKey: "grat17" },
  { id: "g18", num: "18", title: "People who see my potential", note: "Mentors, professors, and managers who trust me, speak my name in rooms I’m not in, and push me to grow.", img: "/images/grat18.jpg", assetKey: "grat18" },
  { id: "g19", num: "19", title: "Learning to love who I am", note: "Stepping into 20 with clarity and confidence.",img: "/images/grat19.jpg", assetKey: "grat19" },
  { id: "g20", num: "20", title: "20 years of life", note: "Grateful for health, breath, every lesson that brought me here, and the privilege of stepping into a brand new decade.", img: "/images/grat20.jpg", assetKey: "grat20" }
];

const DEFAULT_BIO_FACTS = [
  { id: "b1", label: "Current Era", value: "Stepping into 20 — anchored in faith, community & big dreams" },
  { id: "b2", label: "Campus & Club", value: "BSCS — late-night planning, building & showing up for my people" },
  { id: "b3", label: "Core Values", value: "Jesus, Christlike love, genuine friendships & loyalty" },
  { id: "b4", label: "Signature Soundtrack", value: "2000s R&B, throwbacks & songs on repeat all week" },
  { id: "b5", label: "Fun Fact", value: "Will turn a 2-minute voice note into a 30-minute podcast" }
];

const DEFAULT_ONE_WORDS = [
  { id: "w1", word: "Radiant", from: "Mia" },
  { id: "w2", word: "Intentional", from: "Lilly" },
  { id: "w3", word: "Iconic", from: "BSCS" },
  { id: "w4", word: "Grounded", from: "Fam" }
];

const DEFAULT_MEMORY_PHOTOS = [
  { id: "m1", year: "2007", assetKey: "childhood1", caption: "Chapter 01 — Freshly arrived" },
  { id: "m2", year: "2012", assetKey: "childhood2", caption: "Peak elementary school era" },
  { id: "m3", year: "2018", assetKey: "childhood3", caption: "Middle school throwbacks" },
  { id: "m4", year: "2026", assetKey: "childhood4", caption: "Right before turning twenty" }
];

const DEFAULT_TOPICS = [
  "Ewa's Unspoken Rules",
  "Ewa's Green Flags vs. Red Flags",
  "Ewa's Biggest Plot Twists",
  "Ewa's Catchphrases, Decoded",
  "Ewa: Ambition & Chaos",
  "What It Means to Be Ewa's Friend",
  "Ewa's Interesting Hobbies",
  "Ewa as a Chef",
  "Ewa's Top 3 Strengths (and One Flaw)",
  "What Ewa Teaches You Without Trying",
  "A Love Letter to Ewa's Chaos",
  "Things I'd Trust Ewa With",
  "A Day I'll Never Forget With Ewa",
  "The Funniest Thing Ewa's Done"
];

const DEFAULT_CASUAL_TOPICS = [
  "Ewa's Alternative Career Paths",
  "Songs That Remind Me of Ewa",
  "Ewa's Fictional Twin",
  "My First Impression of Ewa vs. Now",
  "Starter Pack: What Ewa Needs to Survive Her 20s",
  "Predicting Ewa’s 2027 Era (Totally Scientific)",
  "Rating Ewa’s Vibe in 5 Completely Unrelated Photos",
  "Award Show: Giving Ewa a Superlative She Deserves"
];



const DEFAULT_ASSETS = {
  photo1: "images/bday.jpg",
  photo2: "images/fireee.jpg",
  photo3: "images/boots.jpg",
  grat01: "/images/grat01.jpg",
  grat02: "/images/grat02.jpg",
  grat03: "/images/grat03.jpg",
  grat04: "/images/grat04.jpg",
  grat05: "/images/grat05.jpg",
  grat06: "/images/grat06.jpg",
  grat07: "/images/grat07.jpg",
  grat08: "/images/grat08.jpg",
  grat09: "/images/grat09.jpg",
  grat10: "/images/grat10.jpg",
  grat11: "/images/grat11.jpg",
  grat12: "/images/grat12.jpg",
  grat13: "/images/grat13.jpg",
  grat14: "/images/grat14.jpg",
  grat15: "/images/grat15.jpg",
  grat16: "/images/grat16.jpg",
  grat17: "/images/grat17.jpg",
  grat18: "/images/grat18.jpg",
  grat19: "/images/grat19.jpg",
  grat20: "/images/grat20.jpg"
};

function EditorialAssetSlot({
  src,
  alt,
  aspectClass = "aspect-[4/3]",
  isSnippet = false,
  objectPosition = "object-center",
  naturalSize = false
}) {
  const [imgReady, setImgReady] = useState(false);

  useEffect(() => {
    if (!src || src.trim() === "") {
      setImgReady(false);
      return;
    }
    let cancelled = false;
    const probe = new Image();
    probe.onload = () => {
      if (!cancelled) setImgReady(true);
    };
    probe.onerror = () => {
      if (!cancelled) setImgReady(false);
    };
    probe.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <div
      className={`relative w-full rounded-xl overflow-hidden bg-[#F6EAEF]/60 border border-[#E5D7DC] flex items-center justify-center ${
        naturalSize && imgReady ? "" : aspectClass
      }`}
    >
      {imgReady ? (
        <img
          src={src}
          alt={alt}
          className={`${
            naturalSize ? "w-full h-auto block" : `w-full h-full object-cover ${objectPosition}`
          } ${isSnippet ? "scale-110 sepia-[.08] contrast-[1.03]" : ""}`}
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-1 text-[#8C6D78]">
          <Crown className="w-4 h-4 text-[#C89D6C]" />
          <span
            className="text-[10px] font-bold uppercase tracking-[0.2em]"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            E · 20
          </span>
        </div>
      )}
    </div>
  );
}




export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isUnsealing, setIsUnsealing] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState(false);

  const [eventData, setEventData] = useState(DEFAULT_EVENT);

  const [gratitudeList, setGratitudeList] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.GRATITUDE);
      return saved ? JSON.parse(saved) : DEFAULT_GRATITUDE_LIST;
    } catch {
      return DEFAULT_GRATITUDE_LIST;
    }
  });

  const [memoryPhotos, setMemoryPhotos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.MEMORY);
      return saved ? JSON.parse(saved) : DEFAULT_MEMORY_PHOTOS;
    } catch {
      return DEFAULT_MEMORY_PHOTOS;
    }
  });

  const [topics, setTopics] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TOPICS);
      return saved ? JSON.parse(saved) : DEFAULT_TOPICS;
    } catch {
      return DEFAULT_TOPICS;
    }
  });

  const [rsvps, setRsvps] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.RSVPS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [checkedSteps, setCheckedSteps] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CHECKLIST);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

 const [assets, setAssets] = useState(() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.ASSETS);
    if (!saved) return DEFAULT_ASSETS;
    const parsed = JSON.parse(saved);
    const merged = { ...DEFAULT_ASSETS };
    Object.keys(parsed).forEach((key) => {
      if (parsed[key] && parsed[key].trim() !== "") {
        merged[key] = parsed[key];
      }
    });
    return merged;
  } catch {
    return DEFAULT_ASSETS;
  }
});

  const [bioFacts, setBioFacts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BIO_FACTS);
      return saved ? JSON.parse(saved) : DEFAULT_BIO_FACTS;
    } catch {
      return DEFAULT_BIO_FACTS;
    }
  });

  const [oneWords, setOneWords] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ONE_WORDS);
      return saved ? JSON.parse(saved) : DEFAULT_ONE_WORDS;
    } catch {
      return DEFAULT_ONE_WORDS;
    }
  });

  const [newOneWord, setNewOneWord] = useState("");
  const [newOneWordAuthor, setNewOneWordAuthor] = useState("");
  const [entryName, setEntryName] = useState("");
const [currentGuest, setCurrentGuest] = useState(
  () => localStorage.getItem("ewa20_current_guest") || ""
);

const [currentGuestRecord, setCurrentGuestRecord] = useState(null);
const [guestChecklist, setGuestChecklist] = useState({});

useEffect(() => {
  const restoreGuest = async () => {
    const savedName = localStorage.getItem("ewa20_current_guest");
    if (!savedName) return;

    const { data: guest, error } = await supabase.rpc("get_or_create_guest", {
      guest_name: savedName
    });

    if (error || !guest) {
      console.error("Failed to restore guest:", error);
      return;
    }

    setCurrentGuestRecord(guest);
    setCurrentGuest(guest.name);
    setGuestName(guest.name);
    setAttending(guest.attending || "yes");
    setDietary(guest.dietary || "");
    setDeclineReason(guest.decline_reason || "");
    setGuestChecklist(guest.checklist || {});
    if (guest.attending) setAssignedResult(guest);
  };

  restoreGuest();
}, []);

const [isEntering, setIsEntering] = useState(false);

  const [guestName, setGuestName] = useState("");
  const [attending, setAttending] = useState("yes");
  const [closeness, setCloseness] = useState("innerCircle"); // "innerCircle" | "casual"
  const [declineReason, setDeclineReason] = useState("");
  const [dietary, setDietary] = useState("");
  const [assignedResult, setAssignedResult] = useState(null);
  const [lookupQuery, setLookupQuery] = useState("");
  const [showHostModal, setShowHostModal] = useState(false);
  const [topicsDraft, setTopicsDraft] = useState("");
  const [copiedMagicLink, setCopiedMagicLink] = useState(false);
  const fileInputRef = useRef(null);
  const [activeAssetKey, setActiveAssetKey] = useState(null);


  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.GRATITUDE, JSON.stringify(gratitudeList)); } catch {}
  }, [gratitudeList]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.MEMORY, JSON.stringify(memoryPhotos)); } catch {}
  }, [memoryPhotos]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.TOPICS, JSON.stringify(topics)); } catch {}
  }, [topics]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.RSVPS, JSON.stringify(rsvps)); } catch {}
  }, [rsvps]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.CHECKLIST, JSON.stringify(checkedSteps)); } catch {}
  }, [checkedSteps]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.ASSETS, JSON.stringify(assets)); } catch {}
  }, [assets]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.BIO_FACTS, JSON.stringify(bioFacts)); } catch {}
  }, [bioFacts]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.ONE_WORDS, JSON.stringify(oneWords)); } catch {}
  }, [oneWords]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlCode = params.get("code");
    if (urlCode) {
      const normalizedUrlCode = urlCode.trim().toUpperCase();
      if (!eventData.inviteCode || normalizedUrlCode === eventData.inviteCode.trim().toUpperCase()) {
        setIsOpened(true);
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }
  }, [eventData.inviteCode]);

  const unsealInvite = () => {
    setIsUnsealing(true);
    setTimeout(() => {
      setIsOpened(true);
      setIsUnsealing(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 450);
  };

  const handleEnvelopeClick = () => {
    if (!eventData.inviteCode) unsealInvite();
  };

  const handleCodeSubmit = async (e) => {
  e.preventDefault();
  const cleanName = entryName.trim();
  if (!cleanName) return;

  if (
    eventData.inviteCode &&
    codeInput.trim().toUpperCase() !== eventData.inviteCode.trim().toUpperCase()
  ) {
    setCodeError(true);
    return;
  }

  setCodeError(false);
  setIsEntering(true);

  const { data: guest, error } = await supabase.rpc("get_or_create_guest", {
    guest_name: cleanName
  });

  if (error || !guest) {
    console.error("Error loading guest:", error);
    setIsEntering(false);
    return;
  }

  setCurrentGuestRecord(guest);
  setCurrentGuest(guest.name);
  setGuestName(guest.name);
  setAttending(guest.attending || "yes");
  setDietary(guest.dietary || "");
  setDeclineReason(guest.decline_reason || "");
  setGuestChecklist(guest.checklist || {});
  setAssignedResult(guest.attending ? guest : null);

  localStorage.setItem("ewa20_current_guest", guest.name);
  setIsEntering(false);
  unsealInvite();
};


  const toggleStep = (id) => {
    setCheckedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleRsvpSubmit = async (e) => {
  e.preventDefault();
  const cleanName = guestName.trim();
  if (!cleanName || !currentGuestRecord) return;

  // Assign a random topic if they are presenting and don't have one yet
  let topic = currentGuestRecord.topic || null;
 if (attending === "yes" && !topic) {
  const basePool = closeness === "casual" ? DEFAULT_CASUAL_TOPICS : topics;

  const { data: takenRows } = await supabase
    .from("guests") // <-- change if your table has a different name
    .select("topic")
    .not("topic", "is", null);

  const takenSet = new Set((takenRows || []).map((r) => r.topic));
  const availablePool = basePool.filter((t) => !takenSet.has(t));

  if (availablePool.length > 0) {
    topic = availablePool[Math.floor(Math.random() * availablePool.length)];
  } else {
    topic = "Wildcard: Host's Choice!";
  }
}


  const { data: updated, error } = await supabase.rpc("save_guest_rsvp", {
    guest_id: currentGuestRecord.id,
    p_attending: attending,
    p_dietary: attending === "no" ? "" : dietary.trim(),
    p_decline_reason: attending === "watch" ? declineReason.trim() : "",
    p_topic: topic
  });

  if (error || !updated) {
    console.error("Error saving RSVP:", error);
    return;
  }

  setCurrentGuestRecord(updated);
  setAssignedResult(updated);
  setCurrentGuest(updated.name);
  localStorage.setItem("ewa20_current_guest", updated.name);
};

const handleToggleChecklist = async (itemKey) => {
  const updatedChecklist = {
    ...guestChecklist,
    [itemKey]: !guestChecklist[itemKey]
  };

  // Update UI immediately
  setGuestChecklist(updatedChecklist);

  if (!currentGuestRecord) return;

  const { data: updated, error } = await supabase.rpc("update_guest_checklist", {
    guest_id: currentGuestRecord.id,
    p_checklist: updatedChecklist
  });

  if (error) {
    console.error("Checklist sync error:", error);
    return;
  }

  if (updated) {
    setCurrentGuestRecord(updated);
  }
};



    const handleDownloadICS = () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Ewa20//Editorial Invite//EN",
      "BEGIN:VEVENT",
      `SUMMARY:${eventData.fullName}'s ${eventData.age}th Birthday`,
      `DTSTART:${eventData.isoStart}`,
      `DTEND:${eventData.isoEnd}`,
      `LOCATION:${eventData.venue} (${eventData.venueNote})`,
      `DESCRIPTION:Dinner, drinks, throwback music & PowerPoint night all about ${eventData.hostName}. Dress code: ${eventData.dressCode}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${eventData.hostName}-20th-Birthday.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };


  const triggerPhotoUpload = (assetKey) => {
    setActiveAssetKey(assetKey);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  };

  const handleFileSelected = (e) => {
    const file = e.target.files?.[0];
    if (!file || !activeAssetKey) return;
    const reader = new FileReader();
    reader.onload = () => {
      setAssets((prev) => ({ ...prev, [activeAssetKey]: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const getMagicLinkUrl = () => {
    const base = `${window.location.origin}${window.location.pathname}`;
    return eventData.inviteCode
      ? `${base}?code=${encodeURIComponent(eventData.inviteCode.trim())}`
      : base;
  };

  const handleCopyMagicLink = () => {
    navigator.clipboard?.writeText(getMagicLinkUrl());
    setCopiedMagicLink(true);
    setTimeout(() => setCopiedMagicLink(false), 2000);
  };

  const matchedLookup = lookupQuery.trim()
    ? rsvps.find((r) => r.name.toLowerCase().includes(lookupQuery.trim().toLowerCase()))
    : null;

  const handleMemoryCaptionChange = (id, newCaption) => {
    setMemoryPhotos((prev) =>
      prev.map((m) => (m.id === id ? { ...m, caption: newCaption } : m))
    );
  };

  const handleMemoryYearChange = (id, newYear) => {
    setMemoryPhotos((prev) =>
      prev.map((m) => (m.id === id ? { ...m, year: newYear } : m))
    );
  };

  const handleAddMemoryPhoto = () => {
    const nextNum = memoryPhotos.length + 1;
    const newId = `m${Date.now()}`;
    const newAssetKey = `mem_${newId}`;
    setMemoryPhotos((prev) => [
      ...prev,
      {
        id: newId,
        year: "2026",
        assetKey: newAssetKey,
        caption: `Memory #${String(nextNum).padStart(2, "0")}`
      }
    ]);
  };

  const handleDeleteMemoryPhoto = (id) => {
    if (memoryPhotos.length <= 1) return;
    setMemoryPhotos((prev) => prev.filter((m) => m.id !== id));
  };

  const handleGratitudeChange = (id, field, value) => {
    setGratitudeList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleOneWordSubmit = (e) => {
    e.preventDefault();
    const cleanedWord = newOneWord.trim().split(/\s+/)[0];
    if (!cleanedWord) return;
    const formattedWord = cleanedWord.charAt(0).toUpperCase() + cleanedWord.slice(1);
    setOneWords((prev) => [
      { id: Date.now().toString(), word: formattedWord, from: newOneWordAuthor.trim() || "Guest" },
      ...prev
    ]);
    setNewOneWord("");
    setNewOneWordAuthor("");
  };

  const handleBioFactChange = (id, field, value) => {
    setBioFacts((prev) =>
      prev.map((fact) => (fact.id === id ? { ...fact, [field]: value } : fact))
    );
  };

  if (!isOpened) {
    return (
      <div className="min-h-screen bg-[#FAF7F4] text-[#1F1B1D] flex items-center justify-center p-4 sm:p-8 selection:bg-[#F6EAEF]">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Plus+Jakarta+Sans:wght@500;600;700&family=Syne:wght@700;800&display=swap');
        `}</style>

        <div className="w-full max-w-md">
         <div
            className={`relative bg-[#F6EAEF] border border-[#E5D7DC] rounded-[28px] p-8 sm:p-11 text-center transition-all duration-500 shadow-[0_24px_60px_rgba(31,27,29,0.07)] ${
              isUnsealing ? "scale-95 opacity-0" : "scale-100 opacity-100"
            }`}
          >

            <div
              className="absolute inset-x-0 top-0 h-28 bg-[#EFE0E6] border-b border-[#E5D7DC] rounded-t-[28px]"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            />

            <div className="relative z-10 mt-10 mb-6 mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-[#DFBE93] via-[#C89D6C] to-[#A67C4E] p-1 shadow-lg flex items-center justify-center">
              <div className="w-full h-full rounded-full border border-[#FAF7F4]/50 flex flex-col items-center justify-center text-[#FAF7F4]">
                <span className="text-sm font-extrabold tracking-widest" style={{ fontFamily: "'Syne', sans-serif" }}>
                  E · 20
                </span>
                <span className="text-[8px] uppercase tracking-[0.2em] opacity-90">
                  Genovia
                </span>
              </div>
            </div>

            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8C6D78] mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Personal Invitation
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#1F1B1D]" style={{ fontFamily: "'Syne', sans-serif" }}>
              {eventData.fullName}’s {eventData.age}th
            </h1>
            <p className="text-xs text-[#5E4D53] mt-2">
              {eventData.inviteCode ? "Enter your private invite code to unseal" : "Me 20? Shut Up! "}
            </p>

            <form
  onSubmit={handleCodeSubmit}
  onClick={(e) => e.stopPropagation()}
  className="mt-5 space-y-2.5"
>
  <input
    type="text"
    required
    value={entryName}
    onChange={(e) => setEntryName(e.target.value)}
    placeholder="Enter your first name..."
    className="w-full bg-white/90 border border-[#E5D7DC] rounded-xl px-3.5 py-2.5 text-center text-xs font-semibold focus:outline-none focus:border-[#C89D6C]"
  />

  {eventData.inviteCode && (
    <>
      <input
        type="text"
        value={codeInput}
        onChange={(e) => {
          setCodeInput(e.target.value);
          setCodeError(false);
        }}
        placeholder="Enter invite code..."
        className="w-full bg-white/90 border border-[#E5D7DC] rounded-xl px-3.5 py-2.5 text-center text-xs font-semibold uppercase tracking-widest focus:outline-none focus:border-[#C89D6C]"
      />
      {codeError && (
        <p className="text-[11px] font-medium text-rose-700">
          That code doesn’t match — check your invite link!
        </p>
      )}
    </>
  )}

  <button
    type="submit"
    disabled={isEntering}
    className="w-full bg-[#1F1B1D] text-[#FAF7F4] py-2.5 rounded-xl text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#352F32] transition disabled:opacity-60"
    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
  >
    {isEntering ? "Opening..." : "Unseal Invitation"}
  </button>
</form>

          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F4] text-[#1F1B1D] selection:bg-[#F6EAEF]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Plus+Jakarta+Sans:wght@500;600;700&family=Syne:wght@700;800&display=swap');
        body { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelected} className="hidden" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-6">
        <header className="sticky top-3 z-30 bg-white/85 backdrop-blur-md border border-[#E5D7DC] rounded-full px-4 sm:px-5 py-2.5 flex items-center justify-between gap-2 shadow-[0_8px_24px_rgba(31,27,29,0.04)]">
          <button
            type="button"
            onClick={() => {
              setActiveTab("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 shrink-0 text-left"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#C89D6C]" />
            <span className="text-xs font-extrabold uppercase tracking-[0.18em]" style={{ fontFamily: "'Syne', sans-serif" }}>
              {eventData.hostName} · {eventData.age}
            </span>
          </button>

          

  <nav className="flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#5E4D53] overflow-x-auto">
    {[
      { id: "home", label: "Home" },
      { id: "grateful", label: "20 Grateful" },
      { id: "prep", label: "Checklist" }
    ].map((tab) => (
      <button
        key={tab.id}
        type="button"
        onClick={() => {
          setActiveTab(tab.id);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className={`px-2.5 sm:px-3 py-1.5 rounded-full transition whitespace-nowrap ${
          activeTab === tab.id
            ? "bg-[#F6EAEF] text-[#1F1B1D] border border-[#E5D7DC]"
            : "hover:text-[#1F1B1D]"
        }`}
      >
        {tab.label}
      </button>
    ))}
    <button
      type="button"
      onClick={() => {
        if (activeTab !== "home") {
          setActiveTab("home");
          setTimeout(() => document.getElementById("rsvp")?.scrollIntoView({ behavior: "smooth" }), 80);
        } else {
          document.getElementById("rsvp")?.scrollIntoView({ behavior: "smooth" });
        }
      }}
      className="px-2.5 sm:px-3 py-1.5 rounded-full hover:text-[#1F1B1D] transition whitespace-nowrap"
    >
      RSVP
    </button>
  </nav>
</header>


        {activeTab === "about" ? (
          <section className="bg-white/85 border border-[#E5D7DC] rounded-[28px] p-6 sm:p-9 space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8C6D78] mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  The Birthday Girl · Chapter {eventData.age}
                </p>
                <h1 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#1F1B1D]" style={{ fontFamily: "'Syne', sans-serif" }}>
                  About {eventData.hostName}
                </h1>
                <p className="text-xs sm:text-sm text-[#5E4D53] mt-1.5 max-w-lg leading-relaxed">
                  A few quick notes on who I am at {eventData.age} — plus a spot for you to drop <strong>one word</strong> that describes me (and bring that word with you on January 19!).
                </p>
              </div>
              <button
                type="button"
                onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="self-start sm:self-auto text-[11px] font-semibold uppercase tracking-wider text-[#7D5564] hover:text-[#1F1B1D] underline underline-offset-4"
              >
                ← Back Home
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {bioFacts.map((fact, idx) => (
                <div
                  key={fact.id}
                  className={`bg-[#FAF7F4] border border-[#E5D7DC] rounded-2xl p-4 ${
                    idx === bioFacts.length - 1 && bioFacts.length % 2 !== 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#C89D6C]" style={{ fontFamily: "'Syne', sans-serif" }}>
                    {fact.label}
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#1F1B1D] mt-1 leading-relaxed">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-[#F6EAEF]/65 border border-[#E5D7DC] rounded-2xl p-5 sm:p-6 space-y-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7D5564]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Guest Prompt
                </p>
                <h2 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight text-[#1F1B1D] mt-0.5" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Describe {eventData.hostName} in One Word
                </h2>
                <p className="text-xs text-[#5E4D53] mt-1">
                  Add your one-word stamp below — we’ll also go around at the party and share ours live!
                </p>
              </div>

              <form
  onSubmit={handleCodeSubmit}
  onClick={(e) => e.stopPropagation()}
  className="mt-5 space-y-2.5"
>
  <input
    type="text"
    required
    value={entryName}
    onChange={(e) => setEntryName(e.target.value)}
    placeholder="Enter your first name..."
    className="w-full bg-white/90 border border-[#E5D7DC] rounded-xl px-3.5 py-2.5 text-center text-xs font-semibold focus:outline-none focus:border-[#C89D6C]"
  />

  {eventData.inviteCode && (
    <>
      <input
        type="text"
        value={codeInput}
        onChange={(e) => {
          setCodeInput(e.target.value);
          setCodeError(false);
        }}
        placeholder="Enter invite code..."
        className="w-full bg-white/90 border border-[#E5D7DC] rounded-xl px-3.5 py-2.5 text-center text-xs font-semibold uppercase tracking-widest focus:outline-none focus:border-[#C89D6C]"
      />
      {codeError && (
        <p className="text-[11px] font-medium text-rose-700">
          That code doesn’t match — check your invite link!
        </p>
      )}
    </>
  )}

  <button
    type="submit"
    disabled={isEntering}
    className="w-full bg-[#1F1B1D] text-[#FAF7F4] py-2.5 rounded-xl text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#352F32] transition disabled:opacity-60"
    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
  >
    {isEntering ? "Opening..." : "Unseal Invitation"}
  </button>
</form>


              <div className="flex flex-wrap gap-2.5 pt-1">
                {oneWords.map((entry, idx) => (
                  <div
                    key={entry.id}
                    className={`bg-white border border-[#E5D7DC] rounded-full px-4 py-2 inline-flex items-baseline gap-2 shadow-2xs ${
                      idx % 2 === 0 ? "-rotate-1" : "rotate-1"
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-extrabold text-[#1F1B1D]" style={{ fontFamily: "'Syne', sans-serif" }}>
                      {entry.word}
                    </span>
                    <span className="text-[10px] font-medium text-[#8C6D78]">— {entry.from}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-[#E5D7DC]">
              <button
                type="button"
                onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="text-xs font-semibold uppercase tracking-wider text-[#5E4D53] hover:text-[#1F1B1D]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                ← Back to Invitation
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("home");
                  setTimeout(() => document.getElementById("rsvp")?.scrollIntoView({ behavior: "smooth" }), 80);
                }}
                className="text-xs font-semibold uppercase tracking-wider text-[#7D5564] hover:text-[#1F1B1D]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                RSVP & Draw Topic →
              </button>
            </div>
          </section>
        ) : activeTab === "memory-lane" ? (
          <section className="bg-white/85 border border-[#E5D7DC] rounded-[28px] p-6 sm:p-9 space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8C6D78] mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Growing Up · 2007 — 2027
                </p>
                <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#1F1B1D]" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Memory Lane
                </h1>
                <p className="text-xs sm:text-sm text-[#5E4D53] mt-1.5 max-w-lg leading-relaxed">
                  A look back at growing up before turning {eventData.age}. Look closely at the snapshots and captions — you never know what might come up on January 19.
                </p>
              </div>

              <button
                type="button"
                onClick={handleAddMemoryPhoto}
                className="self-start sm:self-auto bg-[#FAF7F4] hover:bg-[#F6EAEF] border border-[#E5D7DC] text-[#1F1B1D] text-[11px] font-semibold uppercase tracking-wider px-3.5 py-2 rounded-full inline-flex items-center gap-1.5 transition"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                <Plus className="w-3.5 h-3.5 text-[#C89D6C]" />
                <span>Add Photo Slot</span>
              </button>
            </div>

            {eventData.mysteryHint && eventData.mysteryHint.trim() !== "" && (
              <div className="bg-[#F6EAEF] border border-[#C89D6C] rounded-2xl p-4 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-[#C89D6C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7D5564]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    A Little Clue
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#1F1B1D] mt-0.5">
                    {eventData.mysteryHint}
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {memoryPhotos.map((mem, index) => {
                const tiltClass = index % 2 === 0 ? "-rotate-1 hover:rotate-0" : "rotate-1 hover:rotate-0";
                return (
                  <div key={mem.id} className={`bg-[#FAF7F4] border border-[#E5D7DC] p-3.5 rounded-2xl transition-transform ${tiltClass}`}>
                    <div className="flex items-center justify-between mb-2 px-0.5">
                      <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C89D6C]" style={{ fontFamily: "'Syne', sans-serif" }}>
                        {mem.year}
                      </span>
                      <span className="text-[10px] font-semibold text-[#8C6D78]">
                        Archive {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <EditorialAssetSlot
                      src={assets[mem.assetKey]}
                      alt={`${mem.year} — ${mem.caption}`}
                      onUploadClick={() => triggerPhotoUpload(mem.assetKey)}
                      placeholderTitle={`Add ${mem.year} Photo`}
                      placeholderSub="Tap to upload growing-up snapshot"
                      aspectClass="aspect-[4/5]"
                    />

                    <p className="text-xs sm:text-sm font-medium text-[#1F1B1D] mt-3 px-0.5 leading-snug">
                      {mem.caption}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-[#E5D7DC]">
              <button
                type="button"
                onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="text-xs font-semibold uppercase tracking-wider text-[#5E4D53] hover:text-[#1F1B1D]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                ← Back to Invitation
              </button>
              <button
                type="button"
                onClick={() => { setTopicsDraft(topics.join("\n")); setShowHostModal(true); }}
                className="text-xs font-semibold text-[#8C6D78] hover:text-[#1F1B1D] underline underline-offset-4"
              >
                Edit Captions & Years
              </button>
            </div>
          </section>
        ) : activeTab === "grateful" ? (
          <section className="bg-white/85 border border-[#E5D7DC] rounded-[28px] p-6 sm:p-9 space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8C6D78] mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Turning {eventData.age} · Reflections
                </p>
                <h1 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#1F1B1D]" style={{ fontFamily: "'Syne', sans-serif" }}>
                  20 Things I’m Grateful For
                </h1>
                <p className="text-xs sm:text-sm text-[#5E4D53] mt-1.5 max-w-lg leading-relaxed">
                  Twenty notes of gratitude before the next chapter begins.
                </p>
              </div>
              <button
                type="button"
                onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="self-start sm:self-auto text-[11px] font-semibold uppercase tracking-wider text-[#7D5564] hover:text-[#1F1B1D] underline underline-offset-4"
              >
                ← Back Home
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 items-start">
              {gratitudeList.map((item) => {
                const isSnippet = Boolean(item.isSnippet);
                return (
                  <div key={item.id} className="bg-[#FAF7F4] border border-[#E5D7DC] rounded-2xl p-4 space-y-3 hover:border-[#C89D6C]/60 transition">
                    <EditorialAssetSlot
  src={assets[item.assetKey]}
  alt={`${item.num} - ${item.title}`}
  onUploadClick={() => triggerPhotoUpload(item.assetKey)}
  placeholderTitle={isSnippet ? `#${item.num} · ${item.title}` : item.title}
  placeholderSub={isSnippet ? "Tap to add your hand" : ""}
  aspectClass={isSnippet ? "aspect-[4/3]" : "aspect-[4/3]"}
  isSnippet={isSnippet}
  naturalSize={true}
/>

                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs font-extrabold tracking-widest text-[#C89D6C] shrink-0" style={{ fontFamily: "'Syne', sans-serif" }}>
                        {item.num}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-[#1F1B1D] leading-snug">{item.title}</h3>
                        <p className="text-xs text-[#5E4D53] mt-0.5 leading-relaxed">{item.note}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-[#E5D7DC]">
              <button
                type="button"
                onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="text-xs font-semibold uppercase tracking-wider text-[#5E4D53] hover:text-[#1F1B1D]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                ← Back to Invitation
              </button>
              <button
                type="button"
                onClick={() => { setActiveTab("prep"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="text-xs font-semibold uppercase tracking-wider text-[#7D5564] hover:text-[#1F1B1D]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Next: Guest Checklist →
              </button>
            </div>
          </section>
        ) : activeTab === "prep" ? (
          <section className="bg-white/85 border border-[#E5D7DC] rounded-[28px] p-6 sm:p-9 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8C6D78] mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Guest Prep
                </p>
                <h1 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#1F1B1D]" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Before January 19
                </h1>
              </div>
              <button
                type="button"
                onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="self-start sm:self-auto text-[11px] font-semibold uppercase tracking-wider text-[#7D5564] hover:text-[#1F1B1D] underline underline-offset-4"
              >
                ← Back Home
              </button>
            </div>

            <div className="divide-y divide-[#E5D7DC] border border-[#E5D7DC] rounded-2xl bg-[#FAF7F4]/70 overflow-hidden">
              {[
                {
                  id: "rsvp",
                  title: "Submit your RSVP on the Home page",
                  desc: "Confirm if you’re coming and automatically draw your presentation topic."
                },
                {
                  id: "deck",
                  title: "Build a 3–5 minute deck about Ewa",
                  desc: "Keep it funny, dramatic, or nostalgic. Send it to  name@gmail.com before January 16."
                },
                {
                  id: "fit",
                  title: "Plan your outfit",
                  desc: "Cocktail attire / party glam for the birthday celebration."
                },
                {
                  id: "gift",
                  title: "Peek at my wishlist and get Ewa a gift",
                  desc: "Your presence is genuinely enough, but if you’re asking what I’d love, my list is linked below."
                }
              ].map((step) => {
                const done = !!checkedSteps[step.id];
                return (
                  <div
                    key={step.id}
                    onClick={() => toggleStep(step.id)}
                    role="checkbox"
                    aria-checked={done}
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && toggleStep(step.id)}
                    className="p-4 flex items-start gap-3.5 cursor-pointer hover:bg-white/70 transition"
                  >
                    <div
                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition ${
                        done ? "bg-[#1F1B1D] border-[#1F1B1D] text-[#FAF7F4]" : "bg-white border-[#D6C3CA]"
                      }`}
                    >
                      {done && <Check className="w-3.5 h-3.5" />}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-bold transition ${done ? "line-through text-[#8C6D78]" : "text-[#1F1B1D]"}`}>
                        {step.title}
                      </p>
                      <p className="text-xs text-[#5E4D53] mt-0.5 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {eventData.wishlistUrl && (
              <div className="bg-[#F6EAEF]/75 border border-[#E5D7DC] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7D5564]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    Birthday Wishlist
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#1F1B1D] mt-0.5">
                    Curated gift ideas for turning {eventData.age}.
                  </p>
                </div>
                <a
                  href={eventData.wishlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#1F1B1D] hover:bg-[#352F32] text-[#FAF7F4] text-xs font-semibold uppercase tracking-[0.16em] px-4 py-2.5 rounded-xl shrink-0 transition"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  <span>Open Wishlist</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#DFBE93]" />
                </a>
              </div>
            )}

            <div className="pt-2 flex items-center justify-between border-t border-[#E5D7DC]">
              <button
                type="button"
                onClick={() => { setActiveTab("home"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="text-xs font-semibold uppercase tracking-wider text-[#5E4D53] hover:text-[#1F1B1D]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                ← Back to Invitation
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("home");
                  setTimeout(() => document.getElementById("rsvp")?.scrollIntoView({ behavior: "smooth" }), 80);
                }}
                className="text-xs font-semibold uppercase tracking-wider text-[#7D5564] hover:text-[#1F1B1D]"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Go to RSVP & Topic Draw →
              </button>
            </div>
          </section>
        ) : (
          <>
            <section className="bg-white/85 border border-[#E5D7DC] rounded-[28px] p-6 sm:p-9 relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7D5564] bg-[#F6EAEF] px-3 py-1 rounded-full" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  <Disc3 className="w-3 h-3 text-[#C89D6C]" />
                  <span>Y2K x Princess Diaries</span>
                </span>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6D78] border border-[#E5D7DC] px-2.5 py-1 rounded-full" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    <Sparkles className="w-2.5 h-2.5 text-[#C89D6C]" />
                    <span>2007—2027</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6D78] border border-[#E5D7DC] px-2.5 py-1 rounded-full" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    <Crown className="w-2.5 h-2.5 text-[#C89D6C]" />
                    <span>Genovia</span>
                  </span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[1.03] text-[#1F1B1D]" style={{ fontFamily: "'Syne', sans-serif" }}>
                {eventData.fullName}’s
                <span className="block text-[#C89D6C] mt-0.5">{eventData.age}th Birthday</span>
              </h1>

              <p className="text-sm sm:text-base text-[#5E4D53] mt-3 max-w-lg leading-relaxed">
                There’s no milestone I’d rather celebrate than turning 20, and no one I’d rather celebrate it with than you. Thank you for being part of the memories that got me here. Come step into this new decade with me for good food, 2000s throwbacks, a touch of royal treatment, and a PowerPoint night all about the birthday girl.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mt-7 items-start">
                <div className="md:col-span-6 bg-[#FAF7F4] border border-[#E5D7DC] rounded-2xl p-3 space-y-2.5">
                  <EditorialAssetSlot
                    src={assets.photo1}
                    alt="Ewa main birthday portrait"
                    onUploadClick={() => triggerPhotoUpload("photo1")}
                    placeholderTitle="Main Birthday Portrait"
                    placeholderSub="Tap to upload photo 01"
                    aspectClass="aspect-[4/3]"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <EditorialAssetSlot
                      src={assets.photo2}
                      alt="Ewa portrait 2"
                      onUploadClick={() => triggerPhotoUpload("photo2")}
                      placeholderTitle="Snapshot 02"
                      placeholderSub="Tap to upload"
                      aspectClass="aspect-square"
                    />
                    <EditorialAssetSlot
                      src={assets.photo3}
                      alt="Ewa portrait 3"
                      onUploadClick={() => triggerPhotoUpload("photo3")}
                      placeholderTitle="Snapshot 03"
                      placeholderSub="Tap to upload"
                      aspectClass="aspect-[4/5]"
                    />
                  </div>
                </div>

                <div className="md:col-span-6 space-y-3">
                  <div className="bg-[#FAF7F4] border border-[#E5D7DC] rounded-2xl p-4 flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-[#E5D7DC] flex items-center justify-center shrink-0">
                      <Calendar className="w-4 h-4 text-[#C89D6C]" />
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6D78]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        When
                      </p>
                      <p className="text-sm font-bold text-[#1F1B1D] mt-0.5">{eventData.dateDisplay}</p>
                      <p className="text-xs text-[#5E4D53]">{eventData.timeDisplay}</p>
                    </div>
                  </div>

                  <div className="bg-[#FAF7F4] border border-[#E5D7DC] rounded-2xl p-4 flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-[#E5D7DC] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#C89D6C]" />
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6D78]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        Where
                      </p>
                      <p className="text-sm font-bold text-[#1F1B1D] mt-0.5">{eventData.venue}</p>
                      <p className="text-xs text-[#5E4D53]">{eventData.venueNote}</p>
                    </div>
                  </div>

                  <div className="bg-[#FAF7F4] border border-[#E5D7DC] rounded-2xl p-4 flex items-start gap-3">
  <div className="w-9 h-9 rounded-xl bg-white border border-[#E5D7DC] flex items-center justify-center shrink-0">
    <Crown className="w-4 h-4 text-[#C89D6C]" />
  </div>
  <div>
    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6D78]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      The Theme
    </p>
    <p className="text-xs font-medium text-[#1F1B1D] mt-0.5 leading-relaxed">
      Princess Diaries
    </p>
  </div>
</div>


                  <div className="bg-[#FAF7F4] border border-[#E5D7DC] rounded-2xl p-4 flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-[#E5D7DC] flex items-center justify-center shrink-0">
                      <Shirt className="w-4 h-4 text-[#C89D6C]" />
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6D78]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        Dress Code
                      </p>
                      <p className="text-xs font-medium text-[#1F1B1D] mt-0.5 leading-relaxed">{eventData.dressCode}</p>
                    </div>
                  </div>

                  <button
                    onClick={handleDownloadICS}
                    className="w-full py-3 px-4 bg-[#F6EAEF] hover:bg-[#EFE0E6] border border-[#E5D7DC] rounded-2xl text-xs font-semibold uppercase tracking-[0.18em] text-[#1F1B1D] transition flex items-center justify-center gap-2"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    <Download className="w-3.5 h-3.5 text-[#C89D6C]" />
                    <span>Save to Calendar (.ics)</span>
                  </button>
                </div>
              </div>
            </section>

            <section className="bg-white/85 border border-[#E5D7DC] rounded-[28px] p-6 sm:p-8 space-y-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8C6D78] mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Explore the Invite
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[#1F1B1D]" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Inside Chapter {eventData.age}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    num: "01 · Reflections",
                    title: "20 Things I’m Grateful For",
                    desc: `Twenty snapshots & moments I’m carrying into turning ${eventData.age}.`,
                    cta: "Open Gallery →",
                    tab: "grateful"
                  },
                  {
                    num: "02 · Guest Prep",
                    title: "Before January 16 & Wishlist",
                    desc: "PowerPoint deck guidelines, outfit notes & my birthday wishlist link.",
                    cta: "View Checklist →",
                    tab: "prep"
                  },
                  
                ].map((card) => (
                  <button
                    key={card.tab}
                    type="button"
                    onClick={() => { setActiveTab(card.tab); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className="text-left bg-[#FAF7F4] hover:bg-[#F6EAEF]/75 border border-[#E5D7DC] hover:border-[#C89D6C] rounded-2xl p-4 flex flex-col justify-between transition group"
                  >
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#C89D6C]" style={{ fontFamily: "'Syne', sans-serif" }}>
                        {card.num}
                      </span>
                      <h3 className="text-sm font-bold text-[#1F1B1D] mt-1">{card.title}</h3>
                      <p className="text-xs text-[#5E4D53] mt-1 leading-relaxed">{card.desc}</p>
                    </div>
                    <span className="mt-4 text-[11px] font-semibold text-[#7D5564] group-hover:text-[#1F1B1D]">
                      {card.cta}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section id="rsvp" className="bg-white/85 border border-[#E5D7DC] rounded-[28px] p-6 sm:p-9 space-y-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8C6D78] mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Confirm & Draw Your Slide Topic
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#1F1B1D]" style={{ fontFamily: "'Syne', sans-serif" }}>
                  RSVP & Presentation Draw
                </h2>
                <p className="text-xs sm:text-sm text-[#5E4D53] mt-1">
                  Enter your name below to RSVP. If you’re attending and want to do a presentation, the site randomly assigns your unique PowerPoint topic about {eventData.hostName} (and keeps it secret from her until Jan 16!).
                </p>
              </div>
                
                            <form onSubmit={handleRsvpSubmit} className="space-y-4">
                              <fieldset
  disabled={currentGuestRecord?.attending === "no"}
  className="space-y-4 disabled:opacity-50 disabled:cursor-not-allowed"
>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6D78] mb-1.5"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Your First Name
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Mia Thermopolis"
                      className="w-full bg-[#FAF7F4] border border-[#E5D7DC] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C89D6C] transition"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guest-dietary"
                      className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6D78] mb-1.5"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Dietary Notes / Drink Choice
                    </label>
                    <input
                      id="guest-dietary"
                      type="text"
                      value={dietary}
                      onChange={(e) => setDietary(e.target.value)}
                      placeholder="e.g. Vegetarian, sparkling water"
                      className="w-full bg-[#FAF7F4] border border-[#E5D7DC] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C89D6C] transition"
                    />
                  </div>
                </div>

                {/* 3-option RSVP row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAttending("yes")}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition ${
                      attending === "yes"
                        ? "bg-[#F6EAEF] border-[#C89D6C] text-[#1F1B1D]"
                        : "bg-white/70 border-[#E5D7DC] text-[#5E4D53] hover:text-[#1F1B1D]"
                    }`}
                  >
                    Attending & Presenting
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("watch")}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition ${
                      attending === "watch"
                        ? "bg-[#F6EAEF] border-[#C89D6C] text-[#1F1B1D]"
                        : "bg-white/70 border-[#E5D7DC] text-[#5E4D53] hover:text-[#1F1B1D]"
                    }`}
                  >
                    Audience Only (Not Presenting)
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttending("no")}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition ${
                      attending === "no"
                        ? "bg-[#F6EAEF] border-[#C89D6C] text-[#1F1B1D]"
                        : "bg-white/70 border-[#E5D7DC] text-[#5E4D53] hover:text-[#1F1B1D]"
                    }`}
                  >
                    Can't Make It
                  </button>
                </div>

                {/* Shows only when Attending & Presenting is selected */}
                {attending === "yes" && (
                  <div className="space-y-1.5">
                    <p
                      className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6D78]"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      How well do you know Ewa?
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setCloseness("innerCircle")}
                        className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition ${
                          closeness === "innerCircle"
                            ? "bg-[#F6EAEF] border-[#C89D6C] text-[#1F1B1D]"
                            : "bg-white/70 border-[#E5D7DC] text-[#5E4D53] hover:text-[#1F1B1D]"
                        }`}
                      >
                        Day One / Inner Circle
                      </button>
                      <button
                        type="button"
                        onClick={() => setCloseness("casual")}
                        className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition ${
                          closeness === "casual"
                            ? "bg-[#F6EAEF] border-[#C89D6C] text-[#1F1B1D]"
                            : "bg-white/70 border-[#E5D7DC] text-[#5E4D53] hover:text-[#1F1B1D]"
                        }`}
                      >
                        Newer Friend / Casual
                      </button>
                    </div>
                  </div>
                )}

                                {/* Not Presenting ("watch") */}
                {attending === "watch" && (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="watch-excuse"
                      className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6D78]"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Why aren't you presenting?
                    </label>
                    <input
                      id="watch-excuse"
                      type="text"
                      required
                      value={declineReason}
                      onChange={(e) => setDeclineReason(e.target.value)}
                      placeholder="Drop your excuse (no stage fright allowed!)"
                      className="w-full bg-[#FAF7F4] border border-[#E5D7DC] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C89D6C] transition"
                    />
                  </div>
                )}

                {/* Not Attending ("no") */}
                {attending === "no" && (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="decline-reason"
                      className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6D78]"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      Why can't you make it?
                    </label>
                    <input
                      id="decline-reason"
                      type="text"
                      required
                      value={declineReason}
                      onChange={(e) => setDeclineReason(e.target.value)}
                      placeholder="Drop your excuse (we'll miss you!)"
                      className="w-full bg-[#FAF7F4] border border-[#E5D7DC] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C89D6C] transition"
                    />
                  </div>
                )}


                <button
                  type="submit"
                  className="w-full bg-[#1F1B1D] hover:bg-[#352F32] text-[#FAF7F4] py-3 rounded-xl text-xs font-semibold uppercase tracking-[0.18em] flex items-center justify-center gap-2 transition"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  {attending === "yes"
                    ? "Confirm RSVP & Draw My Topic"
                    : "Confirm RSVP"}
                </button>
                </fieldset>

              </form>


              {assignedResult && (
  <div className="bg-[#F6EAEF] border border-[#E5D7DC] rounded-2xl p-5 space-y-2">
    <p
      className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7D5564]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {assignedResult.attending === "yes"
        ? `Official Assignment for ${assignedResult.name}`
        : `RSVP Saved for ${assignedResult.name}`}
    </p>
    {assignedResult.attending === "yes" && assignedResult.topic ? (
      <>
        <p
          className="text-base sm:text-lg font-extrabold text-[#1F1B1D] leading-snug"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          “{assignedResult.topic}”
        </p>
        <p className="text-xs text-[#5E4D53]">
          Screenshot or save this topic! It is hidden from {eventData.hostName}’s view so your slides stay a complete surprise on January 16.
        </p>
      </>
    ) : assignedResult.attending === "watch" ? (
      <p className="text-xs text-[#5E4D53]">
        See you there! No presentation required, just bring good vibes.
      </p>
    ) : (
      <p className="text-xs text-[#5E4D53]">
        Thank you for letting {eventData.hostName} know — you’ll be missed!
        {assignedResult.decline_reason && ` (Note: "${assignedResult.decline_reason}")`}
      </p>
    )}
  </div>
)}

              
            </section>
          </>
        )}

        <footer className="pt-2 pb-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#8C6D78]">
          <span>{eventData.fullName} · {eventData.dateDisplay} · Windsor, ON</span>
          <div className="flex items-center gap-4">
            {eventData.wishlistUrl && (
              <a href={eventData.wishlistUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#1F1B1D] underline underline-offset-4">
                Wishlist
              </a>
            )}
            <button
              onClick={() => { setTopicsDraft(topics.join("\n")); setShowHostModal(true); }}
              className="inline-flex items-center gap-1 hover:text-[#1F1B1D] transition"
            >
              <Settings className="w-3 h-3" />
              <span>Host Settings</span>
            </button>
          </div>
        </footer>
      </div>

      {showHostModal && (
        <div className="fixed inset-0 z-50 bg-[#1F1B1D]/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF7F4] border border-[#E5D7DC] rounded-[28px] max-w-xl w-full max-h-[88vh] overflow-y-auto p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5D7DC] pb-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6D78]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Host Controls
                </p>
                <h3 className="text-lg font-extrabold uppercase" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Edit Details, Memories & Magic Link
                </h3>
              </div>
              <button onClick={() => setShowHostModal(false)} className="p-2 rounded-full hover:bg-[#F6EAEF]">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6D78]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Venue, Wishlist Link & Invite Gate
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input type="text" value={eventData.venue} onChange={(e) => setEventData({ ...eventData, venue: e.target.value })} placeholder="Venue Name" className="bg-white border border-[#E5D7DC] rounded-xl px-3 py-2 text-xs" />
                <input type="text" value={eventData.venueNote} onChange={(e) => setEventData({ ...eventData, venueNote: e.target.value })} placeholder="Suite / Buzzer Note" className="bg-white border border-[#E5D7DC] rounded-xl px-3 py-2 text-xs" />
                <input type="text" value={eventData.timeDisplay} onChange={(e) => setEventData({ ...eventData, timeDisplay: e.target.value })} placeholder="Time Display" className="bg-white border border-[#E5D7DC] rounded-xl px-3 py-2 text-xs" />
                <input type="text" value={eventData.dressCode} onChange={(e) => setEventData({ ...eventData, dressCode: e.target.value })} placeholder="Dress Code Note" className="bg-white border border-[#E5D7DC] rounded-xl px-3 py-2 text-xs" />
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C6D78] mb-1">
                  External Wishlist URL (Amazon, Giftful, Notion, etc.)
                </label>
                <input type="url" value={eventData.wishlistUrl} onChange={(e) => setEventData({ ...eventData, wishlistUrl: e.target.value })} placeholder="https://..." className="w-full bg-white border border-[#E5D7DC] rounded-xl px-3 py-2 text-xs" />
              </div>

              <div className="bg-white border border-[#E5D7DC] rounded-xl p-3 space-y-2">
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C6D78]">
                  Private Invite Code (Optional Magic Link Gate)
                </label>
                <div className="flex gap-2">
                  <input type="text" value={eventData.inviteCode} onChange={(e) => setEventData({ ...eventData, inviteCode: e.target.value })} placeholder="e.g. GENOVIA20 (blank = open)" className="flex-1 bg-[#FAF7F4] border border-[#E5D7DC] rounded-lg px-3 py-1.5 text-xs uppercase tracking-wider" />
                  <button type="button" onClick={handleCopyMagicLink} className="bg-[#1F1B1D] text-[#FAF7F4] px-3 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5">
                    {copiedMagicLink ? <><CheckCheck className="w-3.5 h-3.5 text-[#DFBE93]" /><span>Copied!</span></> : <><Copy className="w-3.5 h-3.5" /><span>Copy Magic Link</span></>}
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6D78]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Memory Lane (Growing Up Photos)
                </p>
                <button type="button" onClick={handleAddMemoryPhoto} className="text-[10px] font-semibold uppercase tracking-wider bg-white border border-[#E5D7DC] px-2.5 py-1 rounded-lg hover:bg-[#F6EAEF] inline-flex items-center gap-1">
                  <Plus className="w-3 h-3 text-[#C89D6C]" /><span>Add Slot</span>
                </button>
              </div>

              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C6D78] mb-1">
                  Optional Mystery Clue Banner (Leave blank until ready)
                </label>
                <input type="text" value={eventData.mysteryHint} onChange={(e) => setEventData({ ...eventData, mysteryHint: e.target.value })} placeholder="e.g. Look closely at the first letter of each caption..." className="w-full bg-white border border-[#E5D7DC] rounded-xl px-3 py-2 text-xs" />
              </div>

              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {memoryPhotos.map((mem) => (
                  <div key={mem.id} className="bg-white border border-[#E5D7DC] rounded-xl p-2.5 flex items-center gap-2">
                    <input type="text" value={mem.year} onChange={(e) => handleMemoryYearChange(mem.id, e.target.value)} className="w-16 bg-[#FAF7F4] border border-[#E5D7DC] rounded-lg px-2 py-1 text-xs font-bold text-[#C89D6C]" />
                    <input type="text" value={mem.caption} onChange={(e) => handleMemoryCaptionChange(mem.id, e.target.value)} className="flex-1 bg-[#FAF7F4] border border-[#E5D7DC] rounded-lg px-2.5 py-1 text-xs" />
                    <button type="button" onClick={() => triggerPhotoUpload(mem.assetKey)} className="bg-[#F6EAEF] hover:bg-[#EFE0E6] border border-[#E5D7DC] text-[#1F1B1D] text-[10px] font-semibold px-2.5 py-1 rounded-lg inline-flex items-center gap-1 shrink-0">
                      <Camera className="w-3 h-3 text-[#C89D6C]" /><span>{assets[mem.assetKey] ? "Swap" : "Photo"}</span>
                    </button>
                    {memoryPhotos.length > 1 && (
                      <button type="button" onClick={() => handleDeleteMemoryPhoto(mem.id)} className="p-1 text-[#8C6D78] hover:text-rose-700" title="Remove slot">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6D78]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                About {eventData.hostName} (5 Quick Facts)
              </p>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {bioFacts.map((fact) => (
                  <div key={fact.id} className="bg-white border border-[#E5D7DC] rounded-xl p-2.5 flex flex-col sm:flex-row gap-2">
                    <input type="text" value={fact.label} onChange={(e) => handleBioFactChange(fact.id, "label", e.target.value)} className="sm:w-36 bg-[#FAF7F4] border border-[#E5D7DC] rounded-lg px-2.5 py-1 text-xs font-bold text-[#C89D6C]" />
                    <input type="text" value={fact.value} onChange={(e) => handleBioFactChange(fact.id, "value", e.target.value)} className="flex-1 bg-[#FAF7F4] border border-[#E5D7DC] rounded-lg px-2.5 py-1 text-xs" />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6D78]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                20 Things I’m Grateful For (Tap to Customize Text & Photo)
              </p>
              <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
                {gratitudeList.map((item) => (
                  <div key={item.id} className="bg-white border border-[#E5D7DC] rounded-xl p-2.5 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold text-[#C89D6C] w-5 shrink-0">{item.num}</span>
                      <input type="text" value={item.title} onChange={(e) => handleGratitudeChange(item.id, "title", e.target.value)} className="flex-1 bg-[#FAF7F4] border border-[#E5D7DC] rounded-lg px-2.5 py-1 text-xs font-semibold" />
                      <button type="button" onClick={() => triggerPhotoUpload(item.assetKey)} className="shrink-0 bg-[#F6EAEF] hover:bg-[#EFE0E6] border border-[#E5D7DC] text-[#1F1B1D] text-[10px] font-semibold px-2.5 py-1 rounded-lg inline-flex items-center gap-1">
                        <Camera className="w-3 h-3 text-[#C89D6C]" /><span>{assets[item.assetKey] ? "Swap Photo" : "Photo"}</span>
                      </button>
                    </div>
                    <input type="text" value={item.note} onChange={(e) => handleGratitudeChange(item.id, "note", e.target.value)} className="w-full bg-[#FAF7F4] border border-[#E5D7DC] rounded-lg px-2.5 py-1 text-[11px] text-[#5E4D53]" />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C6D78]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Presentation Topics Pool (One per line)
              </p>
              <textarea rows={4} value={topicsDraft} onChange={(e) => setTopicsDraft(e.target.value)} className="w-full bg-white border border-[#E5D7DC] rounded-xl p-3 text-xs leading-relaxed" />
              <button
                type="button"
                onClick={() => {
                  const parsed = topicsDraft.split("\n").map((t) => t.trim()).filter(Boolean);
                  if (parsed.length > 0) setTopics(parsed);
                  setShowHostModal(false);
                }}
                className="w-full py-2.5 bg-[#1F1B1D] text-[#FAF7F4] rounded-xl text-xs font-semibold uppercase tracking-widest"
              >
                Save All Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}