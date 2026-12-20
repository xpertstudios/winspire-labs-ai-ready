import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCheck,
  Gamepad2,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";

const experiences = [
  {
    id: "app",
    label: "An app",
    icon: Smartphone,
    title: "A little less life admin.",
    description: "Choose a service. Pick a time. See a booking take shape.",
    project: "Explore Fixora",
    href: "/work/fixora",
    number: "01",
  },
  {
    id: "assistant",
    label: "An AI assistant",
    icon: MessageSquare,
    title: "A missed call. A new connection.",
    description: "Step through a sample conversation, from first reply to appointment.",
    project: "Explore AI Receptionist",
    href: "/work/ai-receptionist",
    number: "02",
  },
  {
    id: "automation",
    label: "An automation",
    icon: Workflow,
    title: "One idea. A connected workflow.",
    description: "Run a simulated production pipeline and follow each handoff.",
    project: "Explore Video Automation",
    href: "/work/ai-video-automation",
    number: "03",
  },
  {
    id: "game",
    label: "A game",
    icon: Gamepad2,
    title: "Your next move starts here.",
    description: "Try an opening move, then explore the full medieval chess experience.",
    project: "Explore King's Gambit",
    href: "/work/medieval-3d-chess",
    number: "04",
  },
] as const;

function AppDemo() {
  const [service, setService] = useState("Cleaning");
  const [time, setTime] = useState("10:30");
  const [booked, setBooked] = useState(false);
  return (
    <div className="living-app-scene">
      <div className="living-note living-note-top">
        <span className="living-note-dot" /> A simpler everyday.
      </div>
      <div className="living-phone">
        <div className="living-phone-island" aria-hidden />
        <div className="living-phone-top">
          <span>
            fixora<span className="text-primary">.</span>
          </span>
          <Sparkles size={18} aria-hidden />
        </div>
        <p className="living-micro">YOUR HOME, SORTED</p>
        <h3>
          Make room
          <br />
          for your day.
        </h3>
        <div className="living-service-grid" role="group" aria-label="Choose a demo service">
          {["Cleaning", "Plumbing", "Repairs"].map((item, i) => (
            <button
              key={item}
              type="button"
              aria-pressed={service === item}
              onClick={() => {
                setService(item);
                setBooked(false);
              }}
            >
              <span aria-hidden>{["✧", "◉", "⌘"][i]}</span>
              {item}
            </button>
          ))}
        </div>
        <p className="living-phone-label">Tomorrow works?</p>
        <div className="living-time-grid" role="group" aria-label="Choose a demo appointment time">
          {["09:00", "10:30", "14:00"].map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={time === item}
              onClick={() => {
                setTime(item);
                setBooked(false);
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <button type="button" className="living-action" onClick={() => setBooked(!booked)}>
          {booked ? (
            <>
              <RotateCcw size={14} aria-hidden /> Try another booking
            </>
          ) : (
            <>
              Preview booking <ArrowRight size={15} aria-hidden />
            </>
          )}
        </button>
        <p className="living-booking-status" role="status">
          {booked
            ? `${service} · Tomorrow at ${time}. Demo confirmed!`
            : "Sample appointment · no real booking"}
        </p>
      </div>
      <div className="living-note living-note-bottom">
        <CheckCheck size={16} aria-hidden />
        <span>
          From tap
          <br />
          <strong>to taken care of.</strong>
        </span>
      </div>
    </div>
  );
}

const messages = [
  { sender: "assistant", text: "Sorry we missed your call. What can we help you with?" },
  { sender: "customer", text: "Could I book a boiler repair tomorrow?" },
  { sender: "assistant", text: "Of course. Would 10:30 AM work for you?" },
  { sender: "customer", text: "That's perfect, thank you." },
  { sender: "assistant", text: "All set — your demo appointment is confirmed for 10:30 AM." },
];
function AssistantDemo() {
  const [step, setStep] = useState(1);
  return (
    <div className="living-conversation">
      <div className="living-conversation-head">
        <span className="living-assistant-avatar">
          <Sparkles size={20} aria-hidden />
        </span>
        <span>
          <strong>Studio assistant</strong>
          <small>Scripted SMS demonstration</small>
        </span>
        <span className="living-online" />
      </div>
      <div className="living-messages" aria-live="polite" aria-relevant="additions">
        {messages.slice(0, step).map((message, index) => (
          <div key={index} className={`living-message living-message-${message.sender}`}>
            <span className="sr-only">{message.sender}: </span>
            {message.text}
          </div>
        ))}
      </div>
      <div className="living-conversation-bottom">
        <span>
          {step === messages.length
            ? "Appointment confirmed · demo"
            : `Conversation ${step} / ${messages.length}`}
        </span>
        <button
          className="living-action"
          type="button"
          onClick={() => setStep(step === messages.length ? 1 : step + 1)}
        >
          {step === messages.length ? "Replay demo" : "Next message"}
          <ArrowRight size={14} aria-hidden />
        </button>
      </div>
    </div>
  );
}

const flow = ["Story", "Scenes", "Assembly", "Tracking", "Publish"];
function AutomationDemo() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running || step >= flow.length) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === flow.length) setRunning(false);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [running, step]);
  return (
    <div className="living-workflow">
      <div className="living-workflow-heading">
        <span className="living-micro">CONTENT PIPELINE</span>
        <h3>
          Ideas in.
          <br />
          <span>Possibilities out.</span>
        </h3>
      </div>
      <ol className="living-flow">
        {flow.map((stage, index) => (
          <li key={stage} data-complete={step > index} data-active={running && step === index}>
            <span>{step > index ? <Check size={17} aria-hidden /> : `0${index + 1}`}</span>
            <strong>{stage}</strong>
          </li>
        ))}
      </ol>
      <div className="living-workflow-log" role="status">
        {step === flow.length
          ? "Demo complete. Your sample video is ready."
          : running
            ? `Processing sample ${flow[step]?.toLowerCase()}…`
            : step
              ? "Paused. Resume whenever you're ready."
              : "Ready for your first run."}
      </div>
      <button
        type="button"
        className="living-action"
        onClick={() => {
          if (step === flow.length) setStep(0);
          setRunning(!running);
        }}
      >
        {running ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
        {running
          ? "Pause workflow"
          : step === flow.length
            ? "Run again"
            : step
              ? "Resume workflow"
              : "Run workflow"}
      </button>
      <p className="living-disclaimer">Simulated run · no content is generated or published</p>
    </div>
  );
}

function GameDemo() {
  const [moved, setMoved] = useState(false);
  const position: Record<number, string> = {
    0: "♜",
    1: "♞",
    2: "♝",
    3: "♛",
    4: "♚",
    5: "♝",
    6: "♞",
    7: "♜",
    56: "♖",
    57: "♘",
    58: "♗",
    59: "♕",
    60: "♔",
    61: "♗",
    62: "♘",
    63: "♖",
  };
  return (
    <div className="living-game">
      <div className="living-micro">KING'S GAMBIT / OPENING STUDY</div>
      <div
        className="living-chessboard"
        role="img"
        aria-label={
          moved ? "Chessboard after white plays e2 to e4" : "Chessboard in the starting position"
        }
      >
        {Array.from({ length: 64 }, (_, index) => (
          <span
            key={index}
            className={`${(Math.floor(index / 8) + (index % 8)) % 2 ? "living-square-dark" : "living-square-light"} ${moved && (index === 36 || index === 52) ? "living-square-move" : ""}`}
            aria-hidden
          >
            {position[index] ||
              (index >= 8 && index <= 15
                ? "♟"
                : index >= 48 && index <= 55 && !(moved && index === 52)
                  ? "♙"
                  : moved && index === 36
                    ? "♙"
                    : "")}
          </span>
        ))}
      </div>
      <div className="living-game-caption" role="status">
        {moved ? "1. e4 — open the centre." : "Every great game starts with a move."}
      </div>
      <button type="button" className="living-action" onClick={() => setMoved(!moved)}>
        {moved ? <RotateCcw size={14} aria-hidden /> : <Gamepad2 size={16} aria-hidden />}
        {moved ? "Reset board" : "Play e2 → e4"}
      </button>
      <p className="living-disclaimer">Opening demo · explore the project for the 3D game</p>
    </div>
  );
}

export function LivingStudio() {
  const [active, setActive] = useState<(typeof experiences)[number]["id"]>("app");
  const current = experiences.find((item) => item.id === active)!;
  return (
    <div className="living-studio">
      <div className="living-studio-top">
        <span>
          <span className="living-online" /> WINSPIRE LABS / INTERACTIVE STUDIO
        </span>
        <span>IDEAS × BUILD × IMPACT</span>
      </div>
      <p className="living-question">What do you want to build?</p>
      <div className="living-tabs" role="group" aria-label="Choose an interactive experience">
        {experiences.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active === item.id}
              aria-controls="living-experience"
              onClick={() => setActive(item.id)}
            >
              <Icon size={15} aria-hidden />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
      <div
        id="living-experience"
        className="living-stage"
        role="region"
        aria-label={`${current.label} demonstration`}
      >
        <div className="living-stage-grid" aria-hidden />
        <span className="living-stage-number" aria-hidden>
          {current.number}
        </span>
        <div key={active} className="living-scene">
          {active === "app" ? (
            <AppDemo />
          ) : active === "assistant" ? (
            <AssistantDemo />
          ) : active === "automation" ? (
            <AutomationDemo />
          ) : (
            <GameDemo />
          )}
        </div>
        <span className="living-stage-label">INTERACTIVE CONCEPT / LOCAL DEMO</span>
      </div>
      <div className="living-caption">
        <h2>{current.title}</h2>
        <p>{current.description}</p>
        <a href={current.href}>
          {current.project}
          <ArrowUpRight size={15} aria-hidden />
        </a>
      </div>
    </div>
  );
}
