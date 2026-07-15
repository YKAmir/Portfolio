/* ─── PROJECT DATA ─── */
const projects = {

  'rag-system': {
    label: 'RAG System · Vector Search · Multi-Source Ingestion · 4 Workflows',
    title: 'Production-Grade RAG Knowledge Base System',
    subtitle: 'A modular 4-workflow system that automatically ingests documents from Google Drive, Notion, and URLs — chunks, embeds, and stores them in a vector database — then exposes a conversational AI interface that answers questions from your own knowledge base with source citations and confidence scoring.',
    meta: [
      { lbl: 'Architecture', val: '4 Independent Workflows' },
      { lbl: 'Build Time', val: '2 weeks' },
      { lbl: 'Stack', val: 'n8n · Supabase pgvector · OpenAI · Notion · Google Drive' },
      { lbl: 'Status', val: '✓ Deployed on VPS' }
    ],
    problem: 'Businesses accumulate critical knowledge in disconnected silos — PDFs in Google Drive, documentation in Notion, web content bookmarked but never searchable. Generic AI tools like ChatGPT have no access to this institutional knowledge. Building a custom RAG (Retrieval-Augmented Generation) system from scratch typically requires engineering resources most businesses don\'t have. The result: employees answer the same questions repeatedly, onboarding is slow, and the organization\'s knowledge is effectively locked away.',
    solution: 'I designed and built a production-grade RAG system as four independent, modular n8n workflows that can be deployed and operated without engineering overhead. WF1 monitors a Google Drive folder and automatically processes new files the moment they\'re uploaded. WF2 syncs your entire Notion workspace on a schedule, with deduplication to prevent stale data. WF3 accepts on-demand ingestion via webhook — supporting both raw text and URLs with intelligent HTML stripping. All three ingestion workflows feed into the same Supabase pgvector knowledge base. WF4 is the chat interface: an agentic GPT-4o-mini orchestrator with persistent conversation memory that retrieves the top-5 most semantically relevant chunks per query, produces structured responses with explicit source citations and confidence scoring, and logs every query — including low-confidence gaps — so the knowledge base can be continuously improved.',
    architecture: [
      '── WF1: Google Drive Ingestion ──',
      'Google Drive Trigger polls folder for new files every minute',
      'Code node detects file type (PDF, TXT, MD, DOCX); unsupported formats logged and skipped',
      'Google Drive node downloads file as binary; Document Loader extracts text',
      'Text Splitter chunks content at 500 chars with 50-char overlap for optimal retrieval granularity',
      'OpenAI Embeddings (text-embedding-3-small, 1536 dims) converts chunks to vectors',
      'Supabase Vector Store upserts all chunks with metadata (source, file_name, file_id, ingested_at)',
      'Google Sheets logs every ingestion event with status and error notes',
      '── WF2: Notion Ingestion ──',
      'Schedule Trigger runs every 6 hours to keep Notion content current',
      'Notion API fetches all database pages; block content extracted and concatenated to plain text',
      'Pages with fewer than 10 words skipped to avoid low-value embeddings',
      'Deduplication: existing vectors for each page_id deleted before re-ingestion to prevent stale data',
      'Content chunked at 500 chars with 50-char overlap; each chunk embedded and upserted with page metadata',
      '── WF3: Manual URL & Text Ingestion ──',
      'Webhook accepts POST with type (url or text), content/url, title, category, and source_tag',
      'URL path: HTTP Request fetches page content; Code node strips HTML tags, scripts, and styles to plain text',
      'Smart Chunker splits at 600 chars with 80-char overlap, preserving chunk_index and total_chunks metadata',
      'All chunks embedded and upserted; webhook responds with ingestion confirmation',
      '── WF4: Agentic Query Engine ──',
      'Chat Trigger accepts natural language queries via n8n\'s built-in chat interface',
      'RAG Agent (GPT-4o-mini, temp 0.2) equipped with Knowledge Base Search Tool and 10-turn conversation memory',
      'Agent autonomously decides how many searches to run and which terms to use per query',
      'Structured response format: ANSWER + SOURCES + CONFIDENCE (HIGH/MEDIUM/LOW) + FOLLOW_UP suggestions',
      'High-confidence queries logged to Query_Log; low-confidence queries logged separately as KB gap signals'
    ],
    diagram: [
      { icon: '📁', label: 'Google Drive' },
      { icon: '📝', label: 'Notion Sync' },
      { icon: '🔗', label: 'URL / Text' },
      { icon: '✂️', label: 'Chunk & Embed' },
      { icon: '🗄️', label: 'Supabase Vector DB' },
      { icon: '🧠', label: 'RAG Agent' },
      { icon: '💬', label: 'Chat Interface' }
    ],
    stack: ['n8n (self-hosted VPS)', 'Supabase pgvector', 'OpenAI GPT-4o-mini', 'OpenAI Embeddings (text-embedding-3-small, 1536 dims)', 'Google Drive API', 'Notion API', 'Google Sheets API', 'Webhook', 'Conversation Memory (10 turns)'],
    impact: [
      { big: '4', cls: 'a', sm: 'Modular Production Workflows' },
      { big: '3', cls: 'g', sm: 'Auto-Ingestion Sources' },
      { big: 'Cited', cls: '', sm: 'Answers With Source Attribution' }
    ],
    challenges: 'The most critical design decision was deduplication in the Notion sync workflow. Without it, every 6-hour sync doubles the vector count for each page, degrading retrieval quality over time. I implemented a delete-before-upsert pattern keyed on page_id metadata, ensuring each Notion page is always represented by its current content only. The confidence scoring system in WF4 required careful prompt engineering — the agent needed to reliably output HIGH/MEDIUM/LOW based on actual semantic match quality, not just produce a response. Low-confidence queries are intentionally surfaced as a KB improvement signal rather than hidden, giving operators a clear view of knowledge gaps. The modular 4-workflow architecture means each ingestion source can be updated, paused, or replaced independently without touching the query engine.',
    future: 'Next iteration: add a re-ranking layer (Cohere Rerank or cross-encoder) between retrieval and generation to improve answer precision on complex queries. Also planning a Slack bot interface as an additional channel for WF4, and an admin dashboard in Google Sheets with charts showing query volume, confidence distribution, and KB coverage gaps by category.'
  },
  'whatsapp-agent': {
    label: 'WhatsApp AI Agent · Multimodal · CRM Integration',
    title: 'WhatsApp AI Agent + CRM',
    subtitle: 'A fully agentic WhatsApp assistant that handles text, voice messages, images, and documents — processes every message type through specialized AI pipelines, calls tools to look up customer history and answer from a knowledge base, and routes to humans only when confidence drops below threshold.',
    meta: [
      { lbl: 'Use Case', val: 'Sales & Customer Support' },
      { lbl: 'Build Time', val: '1.5 weeks' },
      { lbl: 'Stack', val: 'n8n · WhatsApp Business API · GPT-4o · Whisper · Supabase' },
      { lbl: 'Status', val: '✓ Deployed on VPS' }
    ],
    problem: 'WhatsApp is the default communication channel for hundreds of millions of customers worldwide — yet most businesses manage it manually. Messages arrive at all hours in every format: text questions, voice notes, product images, PDF documents. Support teams respond slowly, without access to customer history, repeating the same answers endlessly. Every unanswered message is a lost opportunity. Scaling WhatsApp support without an AI layer means hiring — and even then, consistency suffers.',
    solution: 'I built a production WhatsApp AI agent using the WhatsApp Business Cloud API webhook in n8n. The workflow begins with a media-type router that branches every incoming message into one of four specialized processing paths. Text messages pass through directly. Images are downloaded via the WhatsApp API and sent to GPT-4o Vision for description — converting visual context (receipts, product photos, screenshots) into text the agent can reason about. Audio messages are downloaded and transcribed using OpenAI Whisper, enabling full voice-note support. Documents are extracted from PDF using n8n\'s native extractor. All four paths merge into a single normalized message object containing the plain-text content and the sender\'s phone number. A GPT-4o agent with 12-turn per-customer conversation memory (keyed by phone number) then processes the message. The agent has four callable tools: CRM Lookup (retrieves customer history and contact data by phone), Knowledge Base Search (semantic RAG search over company documentation via Supabase pgvector), Appointment Booking (books calendar slots via REST API), and Order Status Check (retrieves order data by phone or reference). The agent outputs structured JSON: reply text, confidence score (0–1), needs_human boolean, and intent label. A confidence router sends high-confidence responses (≥0.6, needs_human=false) directly to the customer via WhatsApp. Low-confidence cases trigger a Slack alert to the team with the full context and a suggested reply, plus a holding message to the customer. Every interaction — regardless of path — updates the CRM with the latest intent and timestamp, and logs the full conversation to Supabase for analytics and audit.',
    architecture: [
      'WhatsApp Business Cloud API webhook receives all incoming messages',
      'Switch node detects message type: text, image, audio, or document',
      'Text path: Set node extracts message body and sender phone number directly',
      'Image path: HTTP Request downloads image binary via WhatsApp API → GPT-4o Vision analyzes and describes → Set node prepends "[Image received]" to description',
      'Audio path: HTTP Request downloads audio binary → OpenAI Whisper transcribes to text → Set node normalizes output',
      'Document path: HTTP Request downloads PDF → Extract From File node parses text → Set node prepends "[Document received]"',
      'Merge node (4 inputs, append mode) combines all paths into single normalized message',
      'GPT-4o agent (temp 0.3) receives normalized message with 12-turn per-customer memory buffer (session key = phone number)',
      'Agent autonomously calls tools as needed: CRM Lookup, Knowledge Base Search (RAG/Supabase), Appointment Booking, Order Status Check',
      'Agent outputs structured JSON: { reply, confidence, needs_human, intent }',
      'Code node parses JSON from agent output with fallback for malformed responses',
      'Confidence Router: confidence ≥ 0.6 AND needs_human = false → auto-reply path; otherwise → human handoff path',
      'Auto-reply: WhatsApp API sends reply directly to customer → CRM update → Supabase conversation log',
      'Handoff path: Slack notifies team with full context + suggested reply → WhatsApp sends holding message to customer → CRM update → Supabase log'
    ],
    diagram: [
      { icon: '💬', label: 'WhatsApp Webhook' },
      { icon: '🔀', label: 'Type Router' },
      { icon: '👁️', label: 'Vision / Whisper' },
      { icon: '🧠', label: 'GPT-4o Agent' },
      { icon: '🛠️', label: '4 Tools' },
      { icon: '📊', label: 'Confidence Router' },
      { icon: '📱', label: 'Reply / Handoff' }
    ],
    stack: ['n8n (self-hosted VPS)', 'WhatsApp Business Cloud API', 'OpenAI GPT-4o', 'OpenAI GPT-4o Vision', 'OpenAI Whisper (audio transcription)', 'Supabase (RAG vector search + conversation logs)', 'CRM REST API', 'Slack Webhooks', 'Conversation Memory (12 turns, per-customer session)'],
    impact: [
      { big: '4', cls: 'a', sm: 'Message Types: Text · Image · Audio · Doc' },
      { big: '4', cls: 'g', sm: 'AI Tools: CRM · RAG · Booking · Orders' },
      { big: 'Auto', cls: '', sm: 'CRM Sync & Supabase Logging' }
    ],
    challenges: 'The multimodal normalization layer was the core architectural challenge — four fundamentally different input types (text string, image binary, audio binary, PDF binary) needed to converge into a single consistent message format before reaching the agent. Each path required a different API call pattern and error handling approach. The per-customer conversation memory implementation required keying the memory buffer by phone number rather than session ID, ensuring context persists across separate webhook calls from the same customer. The structured JSON output format from the agent — enforced via the system prompt — was essential for reliable confidence routing; I built a fallback parser in the Code node that catches malformed outputs and defaults to needs_human=true rather than silently failing.',
    future: 'Next iteration: add a language detection layer before the agent so the system responds in the customer\'s language automatically. Also planning to add a proactive outreach workflow — the same agent architecture used in reverse to send appointment reminders, order updates, and re-engagement messages via WhatsApp at scheduled intervals.'
  },

  'invoice-processor': {
    label: 'Document AI · Finance Automation · GPT-4o Vision',
    title: 'AI Invoice & Document Processing System',
    subtitle: 'An end-to-end invoice processing pipeline that accepts documents via email or manual upload, extracts 20+ structured fields using GPT-4o Vision, validates against business rules, routes to the correct approval tier, notifies stakeholders, and logs everything — with zero manual data entry.',
    meta: [
      { lbl: 'Use Case', val: 'Finance / Accounts Payable' },
      { lbl: 'Build Time', val: '1.5 weeks' },
      { lbl: 'Stack', val: 'n8n · GPT-4o Vision · Gmail API · Google Sheets' },
      { lbl: 'Status', val: '✓ Deployed on VPS' }
    ],
    problem: 'Accounts payable teams at growing businesses process dozens to hundreds of invoices weekly. Every document requires someone to manually open it, key data into a spreadsheet or ERP, verify the math, check for duplicate invoice numbers, route to the correct approver based on amount, follow up with the vendor, and file it. A single missed due date triggers late payment fees. A keying error on a total amount creates reconciliation headaches. The entire process runs on human attention — which means it stops whenever that person is unavailable.',
    solution: 'I built a dual-trigger pipeline that accepts invoices from two entry points: a Gmail trigger that monitors an inbox for new emails with PDF attachments, and a manual webhook for direct uploads. Both paths normalize into an identical data structure with a unique Doc ID and timestamp. The document is then sent to GPT-4o Vision with a precisely engineered extraction prompt requesting a fully structured JSON object: document type, invoice number, dates, vendor details (name, address, email, phone, tax ID), bill-to information, all line items with quantities and unit prices, subtotal, tax amount and rate, discount, total, currency, payment terms, payment method, bank details, PO reference, notes, and a confidence score. A Validation Engine then applies a rule set: mandatory field checks (invoice number, date, total, vendor name), math verification (subtotal + tax must equal total within $0.10 tolerance), overdue detection, and amount-based tier assignment. Auto-approve triggers for invoices under $5,000 with AI confidence ≥85%; $5,000–$50,000 goes to manager review; above $50,000 requires executive sign-off; any document with critical validation errors is rejected. A notification builder assembles a full human-readable summary. The finance team receives a structured email per document. Vendors receive an automated acknowledgement with a reference ID. Every document is logged to an Invoice_Log sheet with 20+ fields, and non-auto-approved invoices are added to a Pending Review queue with reviewer action tracking.',
    architecture: [
      'Gmail Trigger polls inbox every minute for new unread emails with PDF attachments',
      'Manual Upload Webhook accepts POST with file_data (base64), sender info, and subject',
      'Normalize Input: Code node handles both sources into identical structure — doc_id (DOC-timestamp), source, sender_email, attachment_data, received_at',
      'Has PDF Attachment? If node validates attachment type; unsupported formats logged to Invoice_Log as Rejected',
      'GPT-4o Vision: HTTP Request sends document as base64 image with a 400-word structured extraction prompt requesting 20+ fields as JSON',
      'Parse Extraction Result: Code node parses GPT response with try/catch fallback; extraction failures routed to error status',
      'Validation Engine: Code node applies 5 business rules — mandatory fields, math check, overdue detection, duplicate flag placeholder, currency defaulting',
      'Approval Router: Switch node routes to 4 paths based on approval_tier: auto_approved / manager_review / executive_review / rejected',
      'Process nodes: Each tier builds final_status, approval_note, and processed_at timestamp',
      'Build Notification Content: Code node assembles full human-readable email body with all extracted fields and line items',
      'Send Finance Team Notification: Gmail sends structured summary to finance team with status in subject line',
      'Needs Human Review?: If node sends non-auto-approved invoices to Pending_Review sheet',
      'Send Vendor Acknowledgement: Gmail sends confirmation email to vendor with Doc ID and expected response window',
      'Log to Invoice_Log Sheet: Google Sheets appends 20+ fields per document for full audit trail',
      'Add to Pending Review Queue: Google Sheets tracks non-auto-approved items with Reviewer_Action column',
      'Respond to Manual Upload: Webhook returns structured JSON confirmation with status, vendor, and total'
    ],
    diagram: [
      { icon: '📧', label: 'Gmail / Webhook' },
      { icon: '👁️', label: 'GPT-4o Vision' },
      { icon: '✅', label: 'Validation Engine' },
      { icon: '🔀', label: '4-Tier Router' },
      { icon: '📬', label: 'Notify Finance' },
      { icon: '📊', label: 'Sheets Log' },
      { icon: '✉️', label: 'Vendor ACK' }
    ],
    stack: ['n8n (self-hosted VPS)', 'OpenAI GPT-4o Vision', 'Gmail API (trigger + send)', 'Google Sheets API', 'Webhook (manual upload)', 'Custom Validation Engine', '4-Tier Approval Router'],
    impact: [
      { big: '20+', cls: 'a', sm: 'Fields Extracted Per Document' },
      { big: '4 Tiers', cls: 'g', sm: 'Auto / Manager / Executive / Reject' },
      { big: '0', cls: '', sm: 'Manual Data Entry Required' }
    ],
    challenges: 'Engineering the GPT-4o Vision extraction prompt was the most iterative part of this build. The model needed to return a strict JSON structure — no markdown, no explanation — across wildly different invoice layouts (scanned PDFs, digital invoices, receipts, purchase orders). I tested across 15+ document formats before the prompt reliably produced parseable JSON. The math validation logic required careful floating-point handling: JavaScript\'s number precision causes false discrepancies on real invoice amounts, so I implemented a ±$0.10 tolerance threshold rather than strict equality. The dual-trigger normalization layer was also non-trivial — Gmail and webhook payloads have completely different shapes, and the normalize node needed to handle both gracefully without downstream nodes knowing which source triggered the run.',
    future: 'Next iteration: add a duplicate detection query against the Invoice_Log sheet — before processing, check if the same invoice_number + vendor combination already exists and flag it as a potential duplicate. Also planning to add a PO matching layer: for invoices with a PO reference, automatically fetch the corresponding purchase order and verify that the invoice total doesn\'t exceed the approved PO amount.'
  },

  'lead-qual': {
    label: 'Conversational AI · Appointment Booking',
    title: 'AI Booking Receptionist',
    subtitle: 'A 24/7 conversational AI agent that handles appointment booking, availability checks, and cancellations — with full conversation memory and zero staff involvement.',
    meta: [
      { lbl: 'Use Case', val: 'Clinic / Service Business' },
      { lbl: 'Build Time', val: '1 week' },
      { lbl: 'Stack', val: 'n8n · GPT-4o-mini · Google Sheets' },
      { lbl: 'Status', val: '✓ Deployed on VPS' }
    ],
    problem: 'Service businesses — clinics, salons, consultants — miss bookings outside office hours. Staff spend significant time on repetitive scheduling questions: "Is Tuesday available?" "Can I cancel my appointment?" "What times do you have?" None of this requires a human, but without automation, every unanswered message is a lost customer.',
    solution: 'I built a GPT-4o-mini powered conversational agent in n8n that handles the full booking lifecycle through chat. The agent understands natural language, checks real-time slot availability in Google Sheets, books or cancels appointments, and maintains conversation memory across multiple messages — so it can handle "actually, make it Thursday instead" without losing context.',
    architecture: [
      'Chat Trigger node receives incoming messages from any connected channel',
      'AI Agent node (GPT-4o-mini) processes message with system prompt defining clinic persona and rules',
      'Intent router branches based on detected intent: check availability, book slot, cancel booking, or general query',
      'Google Sheets API reads/writes availability data and booking records in real time',
      'Conversation memory persists across turns so context is never lost mid-conversation',
      'Error handling and fallback path catches unrecognized intents and responds gracefully',
      'Bookings_Log sheet records every transaction with timestamp, patient name, and slot'
    ],
    diagram: [
      { icon: '💬', label: 'Chat Trigger' },
      { icon: '🧠', label: 'AI Agent' },
      { icon: '🔀', label: 'Intent Router' },
      { icon: '📅', label: 'Check / Reserve' },
      { icon: '📊', label: 'Sheets Log' },
      { icon: '✉️', label: 'Response' }
    ],
    stack: ['n8n (self-hosted VPS)', 'OpenAI GPT-4o-mini', 'Google Sheets API', 'Webhook', 'Conversation Memory'],
    impact: [
      { big: '24/7', cls: 'a', sm: 'Booking Availability' },
      { big: '0', cls: 'g', sm: 'Staff Hours Required' },
      { big: '< 5s', cls: '', sm: 'Response Time' }
    ],
    challenges: 'Conversation memory was the core design challenge — the agent needed to handle multi-turn conversations naturally, including corrections and follow-up questions, without losing context. I also built a robust intent classification layer so the agent never acts on ambiguous input. The fallback path was carefully designed to recover gracefully when the AI is uncertain, rather than producing a confusing or wrong response.',
    future: 'Next iteration: connect to a real calendar API (Google Calendar or Cal.com) to replace the Google Sheets simulation. Also planning to add SMS channel support via Twilio so patients can book by text message.'
  },

  'crm-sync': {
    label: 'AI + Email Automation · Lead Qualification',
    title: 'AI Lead Qualification & Email Outreach Engine',
    subtitle: 'An end-to-end pipeline that scores every inbound lead with AI, sends personalized tiered emails, handles follow-ups automatically, and logs everything to a live CRM dashboard.',
    meta: [
      { lbl: 'Use Case', val: 'SaaS / B2B Sales' },
      { lbl: 'Build Time', val: '1 week' },
      { lbl: 'Stack', val: 'n8n · GPT-4o-mini · Google Sheets · SMTP' },
      { lbl: 'Status', val: '✓ Deployed on VPS' }
    ],
    problem: 'Sales teams waste hours manually reviewing leads that will never convert — while the best prospects wait too long for a response. Without a qualification system, every lead gets treated the same regardless of fit. Response time suffers, conversion suffers, and reps burn out on admin work instead of selling.',
    solution: 'I built a webhook-triggered n8n pipeline that activates the moment a lead submits a form. It cleans the data, runs it through a GPT-4o-mini scoring agent that outputs Hot / Warm / Cold with reasoning, sends a custom email per tier via SMTP, waits for the configured follow-up interval, checks for reply, and sends a follow-up if needed. Every lead, email, and interaction is logged to a structured Google Sheets CRM.',
    architecture: [
      'Webhook trigger fires on HTML form submission (custom-built form included)',
      'Data cleaning node normalizes and validates all lead fields',
      'GPT-4o-mini scoring node evaluates lead against ICP criteria and outputs tier + reasoning',
      'Conditional branch routes to Hot / Warm / Cold email templates',
      'SMTP node sends personalized outreach email per tier via Mailtrap',
      'Wait node holds execution for configured interval (demo: 3 minutes / production: 3 days)',
      'Follow-up check node evaluates if reply was received; sends follow-up if not',
      'Google Sheets log node writes lead data, score, email sent, and follow-up status'
    ],
    diagram: [
      { icon: '📥', label: 'Webhook / Form' },
      { icon: '🧹', label: 'Clean Data' },
      { icon: '🧠', label: 'AI Scoring' },
      { icon: '✉️', label: 'Tiered Email' },
      { icon: '⏱️', label: 'Wait + Follow-up' },
      { icon: '📊', label: 'CRM Log' }
    ],
    stack: ['n8n (self-hosted VPS)', 'OpenAI GPT-4o-mini', 'Mailtrap SMTP', 'Google Sheets API', 'Webhook', 'Custom HTML Form'],
    impact: [
      { big: 'Hot/Warm/Cold', cls: 'a', sm: 'AI Scoring Tiers' },
      { big: 'Auto', cls: 'g', sm: 'Follow-up Emails' },
      { big: '100%', cls: '', sm: 'Leads Logged to CRM' }
    ],
    challenges: 'Calibrating the AI scoring prompt to produce consistent, actionable tiers required significant iteration — the model needed to score based on business fit signals, not surface-level keywords. I also engineered the Wait + Follow-up logic to be configurable between demo mode (minutes) and production mode (days) without changing workflow structure. Email deliverability edge cases were handled by validating addresses before sending.',
    future: 'Production deployment would swap Mailtrap for a real SMTP provider (SendGrid or Resend) and integrate with a CRM API like HubSpot or Pipedrive for native contact creation. Adding a lead scoring dashboard in Google Sheets with charts would give sales teams visibility into pipeline health at a glance.'
  },

  'ai-support': {
    label: 'Multi-Agent System · Research & Reporting',
    title: 'Multi-Agent Research & Report Generator',
    subtitle: 'A chain of 4 specialized AI agents that each analyze one dimension of a business topic — then a synthesizer compiles a structured report directly into a Google Doc, in under 3 minutes.',
    meta: [
      { lbl: 'Use Case', val: 'Business Research / Consulting' },
      { lbl: 'Build Time', val: '1.5 weeks' },
      { lbl: 'Stack', val: 'n8n · GPT-4o-mini · Google Docs · Google Sheets' },
      { lbl: 'Status', val: '✓ Deployed on VPS' }
    ],
    problem: 'Business research — market overview, competitor analysis, market sizing, SWOT — takes hours to compile manually and is often inconsistent. Consultants and founders need fast, structured intelligence to make decisions, but the process of gathering and formatting it is entirely manual and non-scalable.',
    solution: 'I built a multi-agent pipeline where each of 4 specialized agents handles exactly one research dimension. The agents run in sequence, each passing its output as context to the next — ensuring the final report is coherent, not a collection of disconnected summaries. A Synthesizer agent then combines all outputs into a structured narrative. The system creates a real Google Doc, writes the full formatted report into it, and logs the run to Google Sheets.',
    architecture: [
      'Webhook trigger accepts research topic and company name as input',
      'Clean Input node normalizes and prepares the prompt context',
      'Overview Agent (GPT-4o-mini) generates executive summary and background',
      'Competitor Agent receives overview context, analyzes competitive landscape',
      'Market Agent receives competitor context, produces market sizing and trends',
      'SWOT Agent receives all prior context, generates comprehensive SWOT analysis',
      'Merge node combines all agent outputs into unified context',
      'Synthesizer Agent produces final structured narrative report from merged context',
      'Google Docs API creates new document and writes full formatted content',
      'Google Sheets API logs run metadata, doc link, and timestamp'
    ],
    diagram: [
      { icon: '🔗', label: 'Webhook' },
      { icon: '🧠', label: '4 AI Agents' },
      { icon: '🔀', label: 'Merge' },
      { icon: '✍️', label: 'Synthesizer' },
      { icon: '📄', label: 'Google Doc' },
      { icon: '📊', label: 'Sheets Log' }
    ],
    stack: ['n8n (self-hosted VPS)', 'OpenAI GPT-4o-mini', 'Google Docs API', 'Google Sheets API', 'OAuth 2.0', 'Webhook'],
    impact: [
      { big: '4', cls: 'g', sm: 'Specialized AI Agents' },
      { big: '< 3min', cls: 'a', sm: 'Full Report Generated' },
      { big: 'Auto', cls: '', sm: 'Google Doc Output' }
    ],
    challenges: 'Parallel agent execution does not work reliably in n8n test mode — I redesigned the architecture to run agents sequentially in a chain, with each agent receiving the prior agent\'s output as context. This actually improved report quality because later agents could build on earlier findings rather than working in isolation. The Google Docs integration required careful handling: the document must be created first, then content written in a separate update call using the document ID from the creation response.',
    future: 'Next iteration: add a web search tool to each agent so they can pull real-time market data instead of relying solely on model knowledge. Also planning to add a cover page, table of contents, and section headers to the Google Doc output for a more professional deliverable.'
  },

  'recruitment': {
    label: 'AI Agent · HR Automation · Recruitment',
    title: 'AI Recruitment Screening & Candidate Shortlisting Agent',
    subtitle: 'An end-to-end AI pipeline that reads every resume, scores it against the job description, routes candidates into three tiers, and handles all follow-up communication — with no human in the loop.',
    meta: [
      { lbl: 'Use Case', val: 'HR / Talent Acquisition' },
      { lbl: 'Build Time', val: '1 week' },
      { lbl: 'Stack', val: 'n8n · GPT-4o · Gmail · Slack · Google Sheets' },
      { lbl: 'Status', val: '✓ Deployed on VPS' }
    ],
    problem: 'Hiring teams manually read hundreds of resumes per role — most of which don\'t match the requirements at all. The process is slow, inconsistent, and entirely dependent on one person\'s availability. Strong candidates wait days for a response while weak ones consume hours of review time. Scaling hiring without scaling headcount is impossible without automation.',
    solution: 'I built a fully automated recruitment pipeline in n8n. When a candidate submits their application, the webhook fires, fetches the matching job description from Google Sheets, downloads the resume PDF, and extracts all text. A GPT-4o agent with a structured output parser then analyzes the candidate against the job requirements and outputs a match score (0–100), tier classification (Excellent / Review / Reject), matched skills, missing skills, years of experience, strengths, concerns, and score reasoning. The system then routes automatically: Excellent candidates receive an interview invite via Gmail and trigger a Slack alert to the hiring team; Review candidates trigger a Slack flag for human judgment; Rejected candidates receive a polite decline email. Every candidate is logged to a master Google Sheet with full scoring data and status updates.',
    architecture: [
      'Webhook trigger receives application payload (candidate name, email, job ID, resume URL)',
      'Google Sheets node fetches the matching job description by job_id',
      'HTTP Request node downloads the resume PDF file from the provided URL',
      'Extract From File node parses PDF and extracts raw text content',
      'Set node prepares structured data: candidate info + job requirements + resume text',
      'AI Resume Analyzer Agent (GPT-4o) scores candidate against 8 ICP criteria with structured output parser',
      'Code node parses and validates AI output, merges with candidate metadata',
      'Google Sheets appends full candidate record to Candidates_Master_Log',
      'Switch node routes by tier: Excellent → Review → Reject',
      'Excellent path: Gmail sends interview invite + Slack notifies HR + Sheets updates status',
      'Review path: Slack notifies HR team for manual evaluation',
      'Reject path: Gmail sends polite decline email + Sheets updates status to Rejected',
      'Respond to Webhook returns confirmation with candidate name and tier'
    ],
    diagram: [
      { icon: '📋', label: 'Resume Intake' },
      { icon: '📄', label: 'PDF Extract' },
      { icon: '🧠', label: 'AI Analyzer' },
      { icon: '📊', label: 'Score & Log' },
      { icon: '🔀', label: 'Route by Tier' },
      { icon: '✉️', label: 'Auto Email' },
      { icon: '💬', label: 'Slack Alert' }
    ],
    stack: ['n8n (self-hosted VPS)', 'OpenAI GPT-4o', 'Structured Output Parser', 'Google Sheets API', 'Gmail API', 'Slack API', 'PDF Text Extraction', 'Webhook'],
    impact: [
      { big: 'Auto', cls: 'a', sm: 'Full Resume Screening' },
      { big: '3 Tiers', cls: 'g', sm: 'Excellent / Review / Reject' },
      { big: '0', cls: '', sm: 'Manual Emails Required' }
    ],
    challenges: 'The core challenge was making the AI scoring consistent and actionable — not just a number. I engineered the GPT-4o system prompt to evaluate candidates across multiple dimensions (skills match, experience, education, red flags) and output structured JSON via a dedicated output parser node, preventing hallucinated or malformed responses. The code node includes a full fallback parser that catches any edge-case failures and flags them for manual review rather than silently failing. Routing logic was designed so that ambiguous cases default to Review rather than Reject, protecting against false negatives.',
    future: 'Next iteration: add a vector database (Pinecone or Supabase) to store all candidate embeddings, enabling semantic search across the entire candidate pool for future roles. Also planning to add a scoring dashboard in Google Sheets with charts showing tier distribution per role, and a candidate self-service link for status updates.'
  },

  'support-engine': {
    label: 'Agentic AI · Enterprise Support Automation',
    title: 'Agentic Support Engine',
    subtitle: 'A fully autonomous support pipeline that classifies intent, retrieves live context from three data sources, drafts personalized responses, auto-sends at high confidence, escalates edge cases, and feeds every resolution back into a self-improving vector knowledge base.',
    meta: [
      { lbl: 'Use Case', val: 'SaaS / Customer Operations' },
      { lbl: 'Build Time', val: '2 weeks' },
      { lbl: 'Stack', val: 'n8n · GPT-4.1 · Supabase · CRM API · Slack' },
      { lbl: 'Status', val: '✓ Deployed on VPS' }
    ],
    problem: 'Support teams operating at scale face a structural problem: every ticket is treated identically, regardless of complexity or urgency. Tier-1 questions consume the same queue space as high-value escalations. Agents respond without full customer context — no order history, no CRM data, no relevant KB results surfaced automatically. Response quality is inconsistent, knowledge is siloed, and the system never improves from past resolutions. Scaling support means hiring, not engineering.',
    solution: 'I built a multi-stage agentic pipeline that handles the entire support lifecycle autonomously. A webhook receives tickets from any channel and immediately returns 202 Accepted so the source system doesn\'t wait. In parallel, an Intent Classifier Agent (GPT-4.1-mini) categorizes the ticket as billing, technical, or general. Three tools then execute: a semantic vector search against the company knowledge base (Supabase pgvector), a CRM API lookup for full customer history, and — conditionally for billing intents — a live order database query. An Orchestrator Agent (GPT-4.1) receives all context and produces a structured response with a confidence score and escalation decision. Tickets above 85% confidence are auto-delivered to the customer. Below that threshold, they\'re placed in a Google Sheets human review queue with a pre-drafted response. Escalations trigger an immediate Slack alert. Every approved auto-response is embedded via OpenAI\'s embedding API and upserted into the vector knowledge base — so every ticket the system resolves makes future responses more accurate.',
    architecture: [
      'Webhook receives ticket payload (any channel: email, chat, form) and immediately responds 202 Accepted',
      'Code node normalizes ticket shape: ticket_id, channel, customer_email, message, created_at',
      'Intent Classifier Agent (GPT-4.1-mini) classifies intent as billing / technical / general with confidence score',
      'Three tools execute in parallel: Vector Search (Supabase pgvector, top-5 KB matches), CRM Lookup (full customer history by email), and conditional Billing DB Query (order history for billing intents)',
      'Merge nodes combine all tool outputs into a unified orchestrator context object',
      'Orchestrator Agent (GPT-4.1) synthesizes ticket + KB + CRM + billing data and produces: response_text, confidence (0-100), escalate (boolean), escalation_reason',
      'Escalation Required? branch: true → Slack alert to support team with ticket ID and reason',
      'Confidence >= 85%? branch: true → Auto-Send Response to customer via notification API; false → Human Review Queue (Google Sheets) with draft pre-filled',
      'Auto-sent responses trigger Feedback Loop: OpenAI Embeddings API generates vector for the response, then Supabase upsert adds it to the KB as a resolved ticket example',
      'All outcomes logged to Analytics Dashboard (Google Sheets): ticket_id, intent, confidence, escalated, resolution_path, timestamp'
    ],
    diagram: [
      { icon: '📨', label: 'Ticket Intake' },
      { icon: '🧠', label: 'Intent Classifier' },
      { icon: '🔍', label: 'Vector + CRM + Billing' },
      { icon: '⚙️', label: 'Orchestrator Agent' },
      { icon: '🔀', label: 'Escalate / Confidence?' },
      { icon: '✉️', label: 'Auto-Send / Queue' },
      { icon: '🔄', label: 'Feedback Loop' }
    ],
    stack: ['n8n (self-hosted VPS)', 'OpenAI GPT-4.1 & GPT-4.1-mini', 'OpenAI Embeddings (text-embedding-3-small)', 'Supabase pgvector', 'CRM REST API', 'Billing REST API', 'Slack Webhooks', 'Google Sheets API'],
    impact: [
      { big: '85%+', cls: 'a', sm: 'Confidence Threshold for Auto-Send' },
      { big: 'Self-Improving', cls: 'g', sm: 'Vector KB Feedback Loop' },
      { big: 'Auto', cls: '', sm: 'Escalation & Analytics Logging' }
    ],
    challenges: 'The most architecturally complex challenge was building a reliable parallel tool execution pattern in n8n — three data sources running simultaneously, then merging cleanly before the orchestrator runs. I implemented a conditional billing branch so non-billing tickets skip the order DB query entirely, preventing unnecessary API calls. The confidence threshold of 85% was a deliberate design decision: too high and the system escalates everything; too low and it auto-sends responses that need human judgment. The feedback loop required careful deduplication logic — each resolved ticket is upserted with a stable ID to prevent the KB from accumulating duplicate embeddings over time.',
    future: 'Next phase: replace the Google Sheets review queue with a dedicated internal dashboard that lets agents approve, edit, and send responses in one interface. Also planning to add a sentiment analysis layer before intent classification — tickets with high negative sentiment get escalated regardless of intent category, protecting against automated responses to frustrated customers.'
  },

  'content-factory': {
    label: 'Content Automation · Telegram Bot · Approval Workflow',
    title: 'AI Content Factory — Telegram Approval Handler',
    subtitle: 'Part 2 of an end-to-end AI content pipeline: a Telegram bot that lets editors approve or request edits on AI-generated content with one button tap — instantly creating a structured Google Doc and syncing the content calendar.',
    meta: [
      { lbl: 'Use Case', val: 'Marketing / Content Operations' },
      { lbl: 'Build Time', val: '1 week' },
      { lbl: 'Stack', val: 'n8n · Telegram Bot API · Google Docs · Google Sheets' },
      { lbl: 'Status', val: '✓ Deployed on VPS' }
    ],
    problem: 'AI-generated content at scale creates a new bottleneck: the approval workflow. Drafts sit in email threads. Edit requests are communicated verbally or in Slack messages that get lost. Content calendars fall out of sync the moment a status changes. Publishing is delayed not because the content isn\'t ready — but because the handoff process between generation and distribution is entirely manual and unstructured.',
    solution: 'This is Part 2 of a two-part AI Content Factory system. When the content generation pipeline (Part 1) produces a batch of AI-generated content — blog post, LinkedIn, Instagram, X/Twitter thread, and email newsletter — the editor receives a Telegram message with two inline buttons: Approve or Edit. A single tap triggers this workflow. For approvals, the system fetches the full content package from Google Sheets, assembles a professionally structured document, creates a new Google Doc with a timestamped title, writes all five content formats into it, updates the content calendar with the status "Approved" and the live doc URL, and sends a Telegram confirmation with the clickable link — all within seconds. For edit requests, the content is marked "Needs Revision" in the calendar and the editor receives a structured prompt guiding the regeneration flow.',
    architecture: [
      'Telegram Trigger listens for callback_query updates (inline button taps)',
      'Parse Callback node extracts action (approve/edit), content_id, chat_id, and message_id from the callback data',
      'If/Else branch routes on action: approve → fetch and publish; edit → mark revision and notify',
      'Approve path: Google Sheets reads full content row by Content_ID (blog, LinkedIn, Instagram, Twitter, email, brand, topic, quality score)',
      'Build Google Doc Content node assembles the complete structured document string with section headers and formatting',
      'Google Docs API creates a new document with the generated title',
      'Google Docs API writes the full content package into the document body',
      'Google Sheets updates Content_Pipeline row: Status → Approved, Doc_URL → live Google Doc link',
      'Telegram sends confirmation message to editor with clickable doc link and brand name',
      'Edit path: Google Sheets marks Status → Needs Revision; Telegram sends structured edit-request prompt with content_id and regeneration instructions'
    ],
    diagram: [
      { icon: '💬', label: 'Telegram Trigger' },
      { icon: '📋', label: 'Parse Callback' },
      { icon: '🔀', label: 'Approve or Edit?' },
      { icon: '📊', label: 'Fetch from Sheets' },
      { icon: '📄', label: 'Build & Create Doc' },
      { icon: '✅', label: 'Update Calendar' },
      { icon: '🔔', label: 'Notify Editor' }
    ],
    stack: ['n8n (self-hosted VPS)', 'Telegram Bot API', 'Google Sheets API', 'Google Docs API', 'Callback Query Handling', 'OAuth 2.0'],
    impact: [
      { big: '1-Tap', cls: 'a', sm: 'Approve → Live Google Doc' },
      { big: '5 Formats', cls: 'g', sm: 'Blog · LinkedIn · IG · X · Email' },
      { big: 'Auto', cls: '', sm: 'Content Calendar Sync' }
    ],
    challenges: 'Telegram callback_query handling requires responding to the callback within a tight window or the button stays in a loading state. I structured the workflow to parse and branch immediately, with all heavy operations (Sheets fetch, Doc creation) happening after the callback is acknowledged. The Google Docs write step required a two-call pattern: create the document first to get the ID, then update with content — a common gotcha that causes silent failures if the ID isn\'t passed correctly between nodes. The edit path was designed to be a clear re-entry point into Part 1 of the system, not a dead end.',
    future: 'Full integration with Part 1 (AI content generation pipeline) so the Telegram approval message is sent automatically at the end of each generation run. Also planning to add a revision history — each edit request and regeneration cycle is logged in Sheets, giving the content team a full audit trail per piece of content.'
  }

};

/* ─── PROJECT PAGE ─── */
function openProject(id) {
  const p = projects[id];
  if (!p) return;

  const diagramHTML = p.diagram.map((n, i) => `
    <div class="wf-node">
      <div class="wf-box${i === 2 ? ' active' : ''}">${n.icon}</div>
      <div class="wf-label">${n.label}</div>
    </div>
    ${i < p.diagram.length - 1 ? '<div class="wf-arrow">→</div>' : ''}
  `).join('');

  const metaHTML = p.meta.map(m => `
    <div class="project-meta-item">
      <div class="lbl">${m.lbl}</div>
      <div class="val">${m.val}</div>
    </div>
  `).join('');

  const impactHTML = p.impact.map(item => `
    <div class="impact-card">
      <div class="big ${item.cls}">${item.big}</div>
      <div class="sm">${item.sm}</div>
    </div>
  `).join('');

  const stackHTML = p.stack.map(s => `<span class="stack-tag">${s}</span>`).join('');

  const archHTML = p.architecture.map(s => `<li>${s}</li>`).join('');

  document.getElementById('project-label').textContent = p.label;
  document.getElementById('project-content').innerHTML = `
    <span class="project-hero-label">${p.label}</span>
    <h1 class="project-hero-title">${p.title}</h1>
    <p class="project-hero-desc">${p.subtitle}</p>

    <div class="project-meta-bar">${metaHTML}</div>

    <div class="project-section">
      <h3>The Business Problem</h3>
      <p>${p.problem}</p>
    </div>

    <hr class="divider" />

    <div class="project-section">
      <h3>The Solution</h3>
      <p>${p.solution}</p>
    </div>

    <hr class="divider" />

    <div class="project-section">
      <h3>Workflow Architecture</h3>
      <div class="project-diagram">${diagramHTML}</div>
    </div>

    <div class="project-section">
      <h3>Technical Architecture</h3>
      <ul>${archHTML}</ul>
    </div>

    <hr class="divider" />

    <div class="project-section">
      <h3>Technical Stack</h3>
      <div class="stack-tags">${stackHTML}</div>
    </div>

    <hr class="divider" />

    <div class="project-section">
      <h3>Business Impact</h3>
      <div class="impact-grid">${impactHTML}</div>
    </div>

    <hr class="divider" />

    <div class="project-section">
      <h3>Challenges & How I Solved Them</h3>
      <p>${p.challenges}</p>
    </div>

    <div class="project-section">
      <h3>Future Improvements</h3>
      <p>${p.future}</p>
    </div>
  `;

  const overlay = document.getElementById('project-page');
  overlay.style.display = 'block';
  overlay.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}

function closeProject() {
  document.getElementById('project-page').style.display = 'none';
  document.body.style.overflow = '';
}

/* ─── COUNTERS ─── */
function animateCounter(el, target, suffix, duration) {
  const start = Date.now();
  const tick = () => {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

let countersStarted = false;
function startCounters() {
  if (countersStarted) return;
  countersStarted = true;

  animateCounter(document.getElementById('hours-counter'), 220, '', 1800);
  animateCounter(document.getElementById('workflows-counter'), 20, '', 1200);
  animateCounter(document.getElementById('tasks-counter'), 1400, '', 2000);
  animateCounter(document.getElementById('stat-hours'), 20, '', 1200);
  animateCounter(document.getElementById('stat-projects'), 14, '', 1200);
  animateCounter(document.getElementById('stat-workflows'), 220, '', 1800);
}

/* ─── INTERSECTION OBSERVER ─── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      if (entry.target.closest('#trust') || entry.target.id === 'trust') {
        startCounters();
      }
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

const trustEl = document.getElementById('trust');
const trustObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) startCounters();
}, { threshold: 0.2 });
trustObserver.observe(trustEl);

/* ─── FAQ ─── */
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

/* ─── MOBILE MENU ─── */
function toggleMobileMenu(btn) {
  const isOpen = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', !isOpen);

  const navLinks = document.querySelector('.nav-links');
  const navCta = document.querySelector('.nav-cta');

  if (navLinks) navLinks.classList.toggle('mobile-open', !isOpen);
  if (navCta) navCta.classList.toggle('mobile-open', !isOpen);
}

/* Close mobile menu after tapping a link */
document.addEventListener('click', e => {
  if (e.target.closest('.nav-links a')) {
    const navLinks = document.querySelector('.nav-links');
    const navCta = document.querySelector('.nav-cta');
    const toggleBtn = document.querySelector('.nav-mobile-toggle');
    if (navLinks && navLinks.classList.contains('mobile-open')) {
      navLinks.classList.remove('mobile-open');
      if (navCta) navCta.classList.remove('mobile-open');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    }
  }
});

/* ─── SCROLL TO SECTION ─── */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

/* ─── ESC to close project page ─── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeProject();
});

/* ─── CONTACT FORM ─── */
function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  btn.textContent = 'Sending…';
  btn.disabled = true;

  const data = new FormData(form);

  fetch('https://formspree.io/f/xnjenazj', {
    method: 'POST',
    body: data,
    headers: { 'Accept': 'application/json' }
  })
    .then((response) => {
      if (response.ok) {
        form.style.display = 'none';
        document.getElementById('form-success').style.display = 'block';
      } else {
        btn.textContent = originalText;
        btn.disabled = false;
        alert('Something went wrong. Please try again or email me directly.');
      }
    })
    .catch(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      alert('Something went wrong. Please try again or email me directly.');
    });
}