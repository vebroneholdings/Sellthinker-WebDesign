/* global window */
/* ============================================================
   SellThinker — feature content map
   Single-tier core set. Folds (June 2026):
   · Repeat Buyer Intel  → lead-scoring ("Repeat patterns" lens)
   · Catalog Hygiene     → product-catalog (second act)
   · Weekly Conv. Report → recovery-alerts (tally) + crm-sync (Monday summary)
   · SLA awareness       → daily-priority-list (ranking input, whisper only)
   ============================================================ */
const FEATURE_CONTENT = {
  "unified-inbox": {
    eyebrow: "Core feature",
    title: "One inbox. Instagram and WhatsApp, side by side.",
    lede: "Stop tab-switching mid-sale. Every DM, story reply, and WhatsApp thread shows up in one ranked view — with the channel marked, not separated.",
    pillars: [
      { title: "Channel-aware, not channel-split", desc: "Reply from whichever channel the buyer is on. We keep the thread, you keep the context." },
      { title: "Quiet by default", desc: "Story-reply emoji noise gets folded down. Real buying conversations float up." },
      { title: "Built for one operator", desc: "No shared inboxes, no Slack-style threading. Designed for the founder still doing the chats." },
    ],
    steps: [
      { title: "Connect both channels", desc: "Instagram via Meta Business, WhatsApp Cloud API or QR — whichever you already use." },
      { title: "Watch them merge", desc: "Existing chats import. New ones land in seconds with state + score attached." },
      { title: "Reply in place", desc: "Hit reply, pick channel if it matters, send. We sync back to the source app." },
    ],
    outcomes: [
      "Zero context-switching during a busy drop hour.",
      "No more 'I missed that DM' because it was on the other app.",
      "Faster first-reply time across both channels — measurable.",
    ],
    tieIns: ["conversation-stage-analysis", "daily-priority-list", "product-catalog"],
    faq: [
      { q: "Will this replace Instagram and WhatsApp on my phone?", a: "No. SellThinker sits on top — you can still use the native apps. Replies sync both ways." },
      { q: "What about story replies and reactions?", a: "Surfaced when they carry intent (a question, a product mention). Muted when they're a 🔥 emoji." },
      { q: "Do I need a WhatsApp Business API account?", a: "Optional. The Cloud API is free for low volume; we walk you through it. Personal WhatsApp via QR also works." },
    ],
  },
  "conversation-stage-analysis": {
    eyebrow: "The backbone",
    title: "Stop re-reading chats to figure out what needs you. The stage tells you.",
    lede: "Every other SellThinker feature — the priority list, lead scoring, recovery alerts, the Monday tally — runs on top of conversation stages. They are the substrate. Five live stages get assigned automatically and re-evaluated on every reply.",
    tieInsLabel: "What it powers",
    pillars: [
      { title: "Re-evaluated on every reply", desc: "A cold chat that drops 'sending UPI' is Ready to Close the second it arrives. Most inbox tools assign a label once and forget." },
      { title: "Tells you why, lets you override", desc: "Hover any stage to see the exact cues that triggered it. One-click override trains the model for your store specifically." },
      { title: "Stage transitions are events", desc: "The priority list, lead scoring and recovery alerts all subscribe to the same event stream. One source of truth." },
    ],
    steps: [
      { title: "Detect", desc: "Each new message runs through intent + lifecycle classifiers in under 400ms." },
      { title: "Assign", desc: "Conversation gets the highest-confidence stage. Confidence and triggering cues are visible on hover." },
      { title: "Override and learn", desc: "Wrong call? Click to correct. Your overrides retrain the classifier against your store's voice." },
    ],
    outcomes: [
      "Decision confidence in the moment — you know what this chat needs without scrolling up.",
      "You always know which chat needs you next.",
      "No more 're-reading 30 threads at 9 PM'.",
    ],
    tieIns: ["daily-priority-list", "recovery-alerts", "lead-scoring"],
    faq: [
      { q: "What if it gets a stage wrong?", a: "Click to override. Your overrides train the model for your store specifically." },
      { q: "Does it work in Hinglish?", a: "Yes. Most of our test data is Hinglish — it's the default voice of D2C IG chat." },
      { q: "Can I add custom stages?", a: "Not in v1. We're keeping the framework tight so downstream features stay reliable." },
    ],
  },
  "daily-priority-list": {
    eyebrow: "Core feature",
    title: "Open this conversation first. Then this one.",
    lede: "Before the day even starts, SellThinker hands you a ranked list of the chats that actually matter today. No scrolling. No guessing. No 87-unread anxiety.",
    pillars: [
      { title: "Ranked by who's closest to buying", desc: "We weigh recent activity, what they've said, how long they've been waiting on you, and the patterns you usually close on. A hot lead that's been sitting in 'Action Needed' for three hours climbs — before waiting starts costing." },
      { title: "Capped at what you can handle", desc: "Default 15. You'll never see 'the 87 chats you have' — only the ones worth opening today." },
      { title: "Refreshes intelligently", desc: "Drops chats you've replied to, surfaces new hot leads, never re-shuffles for the sake of motion." },
    ],
    steps: [
      { title: "We rank overnight", desc: "Every chat with activity in the last 72h gets re-scored early, before you open the app." },
      { title: "You get a morning brief", desc: "A short brief lands in your inbox and in the app — the top five, plus a one-line reason for each." },
      { title: "You work the list", desc: "Open SellThinker, hit through it. By chat 10 you've covered most of the day's revenue." },
    ],
    outcomes: [
      "30 minutes saved every morning deciding what to do.",
      "Hot leads stop slipping past 6 PM 'I'll get to it later'.",
      "Your day has a finish line.",
    ],
    tieIns: ["lead-scoring", "conversation-stage-analysis", "recovery-alerts"],
    faq: [
      { q: "Can I change the time?", a: "Yes — set any time in your timezone. Some operators prefer a pre-dinner refresh too." },
      { q: "What if I want to see everything?", a: "All chats are still in the inbox. The priority list is the lens, not the limit." },
      { q: "Does it learn?", a: "Yes. Chats you skip get down-weighted, the patterns you close get up-weighted." },
      { q: "Does waiting time nag me at night?", a: "No. The clock pauses outside your business hours — it stops when you do, and the morning list picks it back up." },
    ],
  },
  "lead-scoring": {
    eyebrow: "Core feature",
    title: "Know this buyer, not just this chat.",
    lede: "A profile built from every conversation, every order, every signal. See who they are as a buyer — their archetype, their history, and the patterns they repeat: how fast they close, when they shop, what they come back for.",
    pillars: [
      { title: "Person-level, not chat-level", desc: "The score reflects the whole buyer — three orders, two closes, catalogue browsing — not just what they said this morning." },
      { title: "Explained, not magic", desc: "Six weighted signals build every score. See exactly why Emma is 82 and what would move it." },
      { title: "Regulars get treated like regulars", desc: "Returning buyers earn a pattern panel on the same profile — close velocity, best time to message, average basket, preferred tone. Learned from history, never entered by hand." },
      { title: "Feeds everything downstream", desc: "Score drives priority rank and recovery timing. The patterns shape what you send. One profile, used everywhere." },
    ],
    steps: [
      { title: "Build the profile", desc: "Every conversation, order, and catalogue interaction is compiled into one persistent profile — per person, not per chat." },
      { title: "Score and explain", desc: "A 0–100 composite score with six visible signals — no black box, no 'AI says so'." },
      { title: "Act on it", desc: "Persona, repeat patterns, and a drafted message surface on the profile — ready to send, in her preferred tone." },
    ],
    outcomes: [
      "You know who a buyer is before you open the chat.",
      "Hot leads surface with the context to close them, not just a number.",
      "Loyal buyers feel remembered, because you reply like you remember.",
      "Repeat-buyer LTV becomes a number you can watch.",
    ],
    tieIns: ["daily-priority-list", "recovery-alerts", "crm-sync"],
    faq: [
      { q: "Is this per-chat or per-person?", a: "Per person. The score reflects their full history with your store — not just today's message." },
      { q: "What signals feed the score?", a: "Purchase history, stage history, catalogue engagement, response depth, story engagement, and recency — all weighted." },
      { q: "Does score decay?", a: "Yes. A hot lead with no recent activity drops over time — and triggers a recovery alert at the right moment." },
      { q: "What if a buyer uses two handles?", a: "Merge in one click — we suggest merges when phone or email matches. The profile and its patterns follow." },
      { q: "Can a buyer ask for their data to go?", a: "Yes. Buyer-requested deletion removes the profile and everything chat-derived within 24 hours. DPDP and GDPR compliant." },
    ],
  },
  "recovery-alerts": {
    eyebrow: "Core feature",
    title: "Recover leads before they're cold.",
    lede: "A hot lead goes silent on day 3. By day 5, she's bought somewhere else. SellThinker watches how your buyers actually decide — and tells you exactly when to reach back, while she's still thinking about you.",
    tieInsLabel: "Works with",
    pillars: [
      { title: "Knows your store's rhythm, not the rule book", desc: "We learn when your buyers actually go cold — it might be 3 days, might be 7. We watch your own numbers to get the timing right." },
      { title: "Picks the right moment + the right words", desc: "A lead who's waiting on stock needs a different message than one who's comparing prices. We pair smart timing with a reason to reply that actually fits." },
      { title: "Respects your time", desc: "Alerts come to you during your hours, bundled into your morning brief. No midnight panics unless it's truly urgent." },
      { title: "The loop closes every Monday", desc: "Recovered, leaked, and what each was worth — a weekly tally of outcomes, not events. You see whether the timing worked, and next week's windows get sharper." },
    ],
    steps: [
      { title: "Learn", desc: "We watch your closed chats to understand when leads actually convert — and when they drift away." },
      { title: "Watch", desc: "When a promising chat goes quiet, we track how much time has passed and what they last asked about." },
      { title: "Alert you at the right moment", desc: "Right before the window closes, we surface them with a message that reminds them why they were interested." },
    ],
    outcomes: [
      "Save 5–9 sales per week by catching people before they move on.",
      "Stop losing track of leads and having to send awkward 'just checking in' messages.",
      "Your buyers feel remembered, not abandoned.",
      "You know what recovery is actually worth, week over week.",
    ],
    tieIns: ["lead-scoring", "conversation-stage-analysis", "crm-sync"],
    faq: [
      { q: "Will I be bothering my buyers with too many reminders?", a: "No. One alert per lead at the right moment. After that, we stop and let them be — unless they come back with new intent." },
      { q: "Can I write my own message instead of using the suggested one?", a: "Of course. Toggle off the suggestion and write in your own voice. Some operators prefer it that way." },
      { q: "What if they've already bought from someone else?", a: "When a chat mentions a competitor or a 'found it elsewhere' message, we flag it and stop alerting on that lead." },
      { q: "Can I see the tally more often than weekly?", a: "Yes — switch it to daily in settings. Most operators keep it weekly so the signal stays loud." },
    ],
  },
  "product-catalog": {
    eyebrow: "Core feature",
    title: "Your SKUs, plus the words buyers actually use.",
    lede: "'The ivory one'. 'The chiffon set'. 'That blush dress from the reel'. SellThinker maps buyer language to your catalog — and audits the mapping every week, so the words stay fresh and the gaps become decisions instead of lost sales.",
    pillars: [
      { title: "Aliases learned from real chats", desc: "Every time a buyer names a product, we log the phrase against the SKU. Within a week, your catalog speaks buyer." },
      { title: "Stock-aware", desc: "Low stock surfaces in chat actions — never quote 'available' on a 2-left piece without flagging." },
      { title: "One source of truth", desc: "Catalog syncs with your Shopify/Instamojo/manual sheet. No double maintenance." },
      { title: "Audited weekly, ranked by revenue", desc: "Where catalog and chats drift apart — mismatched aliases, stockouts still being asked about — surfaces every week, biggest leak first. Aliases decay without it; scoring degrades. This is what keeps the catalog honest." },
      { title: "Demand you don't stock yet", desc: "'No SKU, but 9 chats asked for sage green' becomes a buying decision instead of lost revenue. Clustered only when it's a pattern, never a one-off." },
    ],
    steps: [
      { title: "Import", desc: "CSV, Shopify, or paste-in. We accept whatever you have." },
      { title: "Listen", desc: "SellThinker tags product mentions in chats automatically and asks you to confirm new aliases." },
      { title: "Reuse", desc: "Aliases power search, stock answers, and recovery openings that name the exact piece she asked about." },
      { title: "Audit", desc: "A weekly job compares chat language against your catalog and ranks every finding by revenue impact." },
      { title: "Act", desc: "One click to add an alias, rename a product, or mark a SKU restocking. Always suggestions — nothing changes without you." },
    ],
    outcomes: [
      "Midnight-you finds the right SKU in 2 seconds.",
      "Recovery openings reference the exact piece buyers asked about.",
      "Stockout chats get a real answer instead of a generic 'sorry'.",
      "Your buying and production decisions start being informed by chat demand.",
    ],
    tieIns: ["unified-inbox", "recovery-alerts", "crm-sync"],
    faq: [
      { q: "Do I need a Shopify?", a: "No. A 20-row Google Sheet is fine. We grow with you." },
      { q: "What about variants and colours?", a: "Full variant support. Aliases can map to a parent or a specific variant." },
      { q: "Who confirms new aliases?", a: "You — in a 30-second weekly review. Auto-confirm for high-confidence matches." },
      { q: "How often does the audit run?", a: "Weekly by default, on-demand whenever you want. Findings wait for you — nothing pings you mid-drop." },
      { q: "Will it auto-rename my products?", a: "Never. All changes are suggestions you approve." },
    ],
  },
  "crm-sync": {
    eyebrow: "Core feature",
    title: "Sync to the system you already trust. Read it back every Monday.",
    lede: "SellThinker isn't trying to replace your sheet. Hot leads, closed deals, and recovery outcomes push live into Google Sheets or Airtable — and every Monday morning, the week comes back to you as one summary worth opening.",
    pillars: [
      { title: "Bring your own system", desc: "Google Sheets, Airtable, Notion (beta). The tools you already pay nothing for." },
      { title: "Bi-directional where it matters", desc: "Mark 'closed' in your sheet, SellThinker reflects it. No reconciliation games." },
      { title: "Field-mapped, not dumped", desc: "Pick which columns get which SellThinker data. No 47-column firehose." },
      { title: "Diagnoses, not just numbers", desc: "'Wednesday lost 11 warm chats to slow reply time.' The Monday summary tells you what moved and why — actually actionable." },
      { title: "Built for the operator, not the investor", desc: "Closes, leaks, recoveries, revenue. Designed to change next week's behaviour, not to look good on a slide." },
    ],
    steps: [
      { title: "Connect", desc: "Auth your Sheet or Airtable base in one click." },
      { title: "Map", desc: "Drag SellThinker fields onto your columns. Save the template." },
      { title: "Live sync", desc: "New leads, score changes, state transitions stream into your sheet within seconds." },
      { title: "Read Monday's summary", desc: "Sunday night the week gets bucketed and analysed. Monday 7 AM it lands — email + in-app, with three things to try this week." },
    ],
    outcomes: [
      "Your existing reporting + accountant workflow keeps working.",
      "No 'enterprise CRM migration' weekend you don't have.",
      "You actually know how the business moved, week over week.",
      "Decisions get tested against next Monday's numbers, not gut feel.",
    ],
    tieIns: ["lead-scoring", "recovery-alerts", "product-catalog"],
    faq: [
      { q: "Will it overwrite my formulas?", a: "No — we write to designated columns only. Your formulas, formatting, and tabs are untouched." },
      { q: "How fast is 'live'?", a: "Median 4 seconds from chat event to sheet update." },
      { q: "Can I get the summary daily?", a: "Yes — toggle in settings. Most operators stick with weekly to avoid noise." },
      { q: "Can I forward it to my accountant?", a: "Yes. Plain-text-friendly and share-safe. Revenue estimates are included only if you sync basket data." },
      { q: "Salesforce / HubSpot?", a: "On the roadmap. We're starting where founders actually are." },
    ],
  },
};
window.FEATURE_CONTENT = FEATURE_CONTENT;
