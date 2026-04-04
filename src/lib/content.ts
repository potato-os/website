export const HERO_BADGES = [
  "Raspberry Pi 5 \u2022 Local network \u2022 MVP",
  "OpenAI-style API",
] as const;

export const FEATURE_CARDS = [
  {
    title: "Flashable OS image",
    icon: "\uD83D\uDCBE",
    description:
      "A single SD-card image for Raspberry Pi 5. Flash it, boot it, and you're on the network.",
  },
  {
    title: "Headless Wi\u2011Fi setup",
    icon: "\uD83D\uDCF6",
    description:
      "Configure SSID/password up front \u2014 no monitor, no keyboard, no ethernet.",
  },
  {
    title: "Model auto-download",
    icon: "\u2B07\uFE0F",
    description:
      "Once online, Potato OS can pull a default model automatically from a preset link.",
  },
  {
    title: "Web portal + chat",
    icon: "\uD83E\uDDED",
    description:
      "A tiny local website: status, model progress, and a minimal chat UI.",
  },
  {
    title: "OpenAI-style API",
    icon: "\uD83D\uDD0C",
    description:
      "Point existing clients at your Pi using familiar endpoints. Great for tools, agents, and integrations.",
  },
  {
    title: "SSH for tinkering",
    icon: "\uD83D\uDEE0\uFE0F",
    description:
      "Developer-friendly by default. SSH in, inspect logs, tweak configs, iterate.",
  },
] as const;

export const HOW_STEPS = [
  {
    step: 1,
    timing: "~3 minutes",
    title: "Flash + configure",
    description:
      "Write the image to an SD card. Provide Wi\u2011Fi and a device name. Optionally set SSH credentials.",
    code: `# macOS / Linux (example)
# Replace /dev/rdiskN with your SD card device
sudo dd if=potato-os.img of=/dev/rdiskN bs=4m conv=sync`,
  },
  {
    step: 2,
    timing: "first boot",
    title: "Power on",
    description:
      "Potato OS connects to Wi\u2011Fi and becomes reachable on your LAN. SSH is enabled for tinkering.",
    code: `# Find it on your network (example)
ssh potato@potato.local`,
  },
  {
    step: 3,
    timing: "ready",
    title: "Open the portal",
    description:
      "Visit the local web portal to check status, model download progress, and chat.",
    code: `# Open in your browser
http://potato.local`,
  },
] as const;

export const API_CODE = `# Example: curl chat completion
curl http://potato.local/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "local",
    "messages": [{"role": "user", "content": "Hello from Potato OS"}]
  }'`;

export const SSH_CODE = `ssh potato@potato.local
potatoctl doctor
potatoctl logs api`;

export const AGENT_CODE = `make dev
make image
potatoctl doctor
potatoctl logs api|llm|model`;

export const API_BADGES = [
  "/v1/chat/completions",
  "/v1/models",
  "Streaming",
  "Local only (MVP)",
] as const;

export const DEV_LOOP = [
  "Flash an image",
  "Confirm portal/API online",
  "Iterate via SSH",
  "Rebuild image when ready",
] as const;

export const REQUIREMENTS = [
  "Raspberry Pi 5",
  "microSD card",
  "Power supply",
  "Your Wi\u2011Fi name + password",
] as const;

export const FAQ_ITEMS = [
  {
    q: "Is this secure enough to expose to the internet?",
    a: "No. The MVP is designed for trusted local networks only. If you want remote access, put it behind a VPN or add real auth + TLS + firewalling first.",
  },
  {
    q: "Can I use my own model?",
    a: "Yes. The default experience auto-downloads a preset model, but you can swap models and configs once SSH\u2019d in.",
  },
  {
    q: "Do I need a monitor/keyboard?",
    a: "No. The intention is headless setup: prefill Wi\u2011Fi during flashing, then use the web portal and SSH.",
  },
  {
    q: "What\u2019s the web UI like?",
    a: "Minimal by design: status (online/ready), model download progress, and a basic chat interface.",
  },
  {
    q: 'What does "OpenAI-compatible" mean here?',
    a: "It means the API shape matches common OpenAI-style endpoints so existing client tooling can talk to Potato OS with minimal changes.",
  },
  {
    q: 'Why "Potato"?',
    a: "Because it\u2019s humble hardware doing surprisingly useful things \u2014 and it\u2019s fun.",
  },
] as const;
