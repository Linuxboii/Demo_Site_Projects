# Making Phone Calls to Users' SIM Cards via n8n

## Overview
This is about **outbound calling** - making actual phone calls to someone's real mobile/landline number. The call appears on their phone just like a normal call.

---

## How It Works (The Flow)

```
Your Automation (n8n) 
    ↓
Calls Telecom API (Twilio/Exotel)
    ↓
API routes call through telecom network
    ↓
Call rings on user's ACTUAL phone (SIM card)
    ↓
User picks up → hears IVR/message OR connects to agent
```

**Cost:** You pay per minute of the call

---

## Option 1: Twilio (RECOMMENDED)

### How It Works

1. **Get a Virtual Number** (₹200-500/month)
   - Your business gets a phone number (e.g., +1-800-AVLOK-AI)
   - This shows as "From" number when you call customers

2. **Make API Call from n8n**
   - Send: "Call +919876543210 from +1-800-AVLOK-AI"
   - Twilio routes through telecom network
   - Phone rings on their number

3. **What Happens When They Answer**
   - Play pre-recorded message
   - Connect to live agent
   - Trigger IVR menu (press 1 for support, 2 for sales, etc.)

### Setup

**Step 1: Create Twilio Account**
```
1. Go to twilio.com
2. Sign up
3. Create account, verify phone number
4. Buy a virtual phone number (₹200-500/month)
5. Get Account SID and Auth Token (API credentials)
```

**Step 2: Set Up in n8n**
```
1. Create n8n workflow
2. Add HTTP Request node
3. Configure POST request to Twilio API
4. URL: https://api.twilio.com/2010-04-01/Accounts/YOUR_ACCOUNT_SID/Calls.json
5. Authentication: Basic Auth (Account SID : Auth Token)
6. Body:
   {
     "From": "+1800AVLOKAI",        // Your virtual number
     "To": "+919876543210",          // Customer's actual phone number
     "Url": "https://your-webhook.com/voicexml",  // What to do when call connects
     "Record": true                  // Record the call
   }
```

**Step 3: Handle When Call Connects**
```
Option A: Play pre-recorded message
  - Twilio calls the Url endpoint
  - You return TwiML (Twilio Markup Language) with <Play> tag
  - Message plays on customer's phone

Option B: Connect to live agent
  - Twilio calls the Url endpoint
  - You return TwiML with <Dial> tag
  - Dials agent's number or conference bridge
  - Customer talks to agent

Option C: Interactive IVR menu
  - Return TwiML with <Gather> tag
  - Customer presses numbers (1, 2, 3, etc.)
  - Route to different agents/messages
```

### Pricing

| Item | Cost |
|------|------|
| Virtual Phone Number | ₹200-500/month |
| Outbound Calls (India) | ₹1-2/minute |
| Inbound Calls (India) | ₹1-2/minute |
| Call Recording | ₹0.05/minute |
| Transcription | ₹0.10/minute |

**Example:** 1000 customer calls × 2 min average = 2000 minutes = ₹2000-4000/month

### Best For
✅ Professional calling
✅ Call recording needed
✅ IVR automation
✅ Reliable quality
✅ Easy n8n integration

---

## Option 2: Exotel (BEST FOR INDIA)

### Why Exotel is Better for India

- Built specifically for Indian telecom
- Cheaper pricing for India calls
- Better connectivity to Indian mobile networks
- Local support in IST timezone
- Simpler setup for Indian use cases

### Setup

**Step 1: Create Exotel Account**
```
1. Go to exotel.com
2. Sign up
3. Verify email
4. Buy virtual number (₹500-1000/month) OR use existing number
5. Get Account SID and Auth Token
```

**Step 2: Set Up in n8n**
```
1. Create HTTP Request node
2. URL: https://api.exotel.com/v1/Accounts/YOUR_ACCOUNT_SID/Calls/connect.json
3. Method: POST
4. Authentication: Basic Auth (Account SID : Auth Token)
5. Body:
   {
     "From": "919876543210",        // Your virtual/business number
     "To": "919123456789",           // Customer's number (Indian format)
     "CallerId": "919876543210",
     "TimeLimit": "600"              // Max call duration in seconds (10 min)
   }
```

**Step 3: What Happens**
- Exotel initiates call to customer's number
- Can play message via IVR
- Can connect to agent/webhook
- Logs all call details

### Pricing

| Item | Cost |
|------|------|
| Virtual Number | ₹500-1000/month |
| Outbound Calls | ₹0.75-1.5/minute |
| Inbound Calls | ₹0.75-1.5/minute |
| Call Recording | ₹0.05/minute |

**More affordable than Twilio for India**

### Best For
✅ India-focused businesses
✅ Cost-conscious
✅ Indian customer base
✅ Local support needed

---

## Option 3: AWS Connect

### How It Works

- AWS's call center solution
- Can make outbound calls
- Very scalable

### Pricing

| Item | Cost |
|------|------|
| Setup | Free |
| Per Call Minute | ₹1-3 |
| Phone Number | ₹1-3/month each |
| IVR | Free (included) |

### Best For
✅ High volume (1000+ calls/day)
✅ Enterprise scale
✅ AWS ecosystem users

---

## Option 4: Infobip

### Similar to Twilio/Exotel
- ₹1000-5000/month base
- ₹0.5-2/minute per call
- Good for voice + SMS combo

---

## Complete Example: Send Appointment Reminder Call

### Automation Goal
Every morning at 9 AM, auto-call all customers with appointments today to remind them.

### Setup in n8n

```
WORKFLOW: Daily Appointment Reminder Calls

Trigger: Every day at 9:00 AM

Step 1: Get all appointments for today
  - Query database/Google Sheet
  - Get: customer_name, customer_phone, appointment_time, service

Step 2: Loop through each customer
  - For each customer, do:

Step 3: Call customer via Twilio/Exotel
  - POST to Twilio API
  - From: +1-800-AVLOK-AI
  - To: customer's phone number
  - Url: https://your-server.com/reminder-message

Step 4: Return IVR message (when they answer)
  - Play: "Hi {{customer_name}}, reminder that you have an appointment at {{appointment_time}} for {{service}}"
  - Prompt: "Press 1 to confirm, 2 to reschedule, 3 to cancel"

Step 5: Log the result
  - If they pressed 1: Update database (confirmed)
  - If they pressed 2: Send reschedule link
  - If they pressed 3: Mark as cancelled

Step 6: Send email/SMS confirmation
  - "Thanks for confirming your {{service}} appointment at {{time}}"
```

**Cost per day (100 customers):**
- 100 calls × 2 min = 200 min = ₹200-400
- **Monthly: ₹6000-12000 for reminder calls alone**
- **ROI: Reduces no-shows by 30-50% = saves ₹50,000+/month**

---

## Example: Sales Call Campaign (Cold Calling Automation)

### Automation Goal
Sales team wants to call 500 leads today. Automate the dialing process.

### Setup

```
WORKFLOW: Sales Outbound Dialing

Trigger: Manual (Sales team clicks "Start Campaign")

Step 1: Load lead list
  - Get all leads from CRM (e.g., 500 leads)
  - Prioritize by lead score

Step 2: Preview dialer
  - Show first 10 leads with their info
  - Sales agent can start

Step 3: When agent clicks "Next Lead"
  - n8n triggers Twilio/Exotel to call that lead
  - Call rings on their phone
  - Agent hears ring tone in browser via Twilio.js

Step 4: When lead answers
  - Agent starts talking (via browser phone)
  - Call recorded automatically
  - CRM automatically opens lead's profile

Step 5: After call ends
  - Log call outcome (interested/not interested/callback)
  - Update lead status in CRM
  - Add notes
  - Auto-send follow-up email

Step 6: Move to next lead
  - Repeat
```

**Cost per campaign (500 calls):**
- 500 calls × 5 min average = 2500 min = ₹2500-5000
- **Plus:** ₹200-500/month virtual number
- **Total:** ₹2700-5500 per campaign
- **ROI:** If 2% close rate on ₹1L deals = ₹10L revenue = 20-40x ROI

---

## Example: Emergency Alert System

### Automation Goal
Clinic needs to send urgent alerts to patients (e.g., test results ready, emergency notice).

### Setup

```
WORKFLOW: Emergency Alert Calls

Trigger: When clinic uploads emergency alert list

Step 1: Load patient list + message

Step 2: For each patient:
  - Call their phone number
  - Play pre-recorded message
  - Message options:
    a) Just inform them
    b) Ask them to call back (press 1)
    c) Schedule appointment (press 2)

Step 3: Log responses
  - Who answered
  - Who didn't answer (retry in 1 hour)
  - Who pressed 1 (immediate call back)
  - Who pressed 2 (add to appointment list)

Step 4: Send follow-up SMS
  - "We tried to reach you about your test results..."
```

**Cost:**
- 1000 patient alerts × 1 min = 1000 min = ₹1000-2000
- **Emergency effectiveness:** 80-90% of patients reached vs 20-30% via SMS alone

---

## Step-by-Step: Implementing in n8n

### Simple Setup (No IVR)

**What it does:** Call customer, play message, hang up

```json
{
  "name": "Call Customer with Message",
  "nodes": [
    {
      "name": "Trigger",
      "type": "manual"
    },
    {
      "name": "HTTP Request - Twilio Call",
      "type": "http",
      "method": "POST",
      "url": "https://api.twilio.com/2010-04-01/Accounts/AC1234567890abcdef/Calls.json",
      "authentication": "basic",
      "headers": {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      "body": {
        "From": "+18005555555",
        "To": "{{ $node['Input'].json.customer_phone }}",
        "Url": "https://your-webhook.com/play-message",
        "Record": "true"
      }
    },
    {
      "name": "Log Call",
      "type": "googleSheets",
      "sheet": "Call Logs",
      "append": {
        "Customer": "{{ $node['Input'].json.customer_name }}",
        "Phone": "{{ $node['Input'].json.customer_phone }}",
        "Call SID": "{{ $node['HTTP Request'].json.sid }}",
        "Status": "{{ $node['HTTP Request'].json.status }}",
        "Time": "{{ now() }}"
      }
    }
  ]
}
```

### Intermediate Setup (With Simple IVR)

**What it does:** Call, play message, let customer press buttons

```
You need a webhook server that returns TwiML:

Example TwiML response:
<?xml version="1.0" encoding="UTF-8"?>
<Response>
    <Say>Hello {{ customer_name }}, this is a reminder call.</Say>
    <Gather numDigits="1" action="/handle-input">
        <Say>Press 1 to confirm, 2 to cancel, 3 to speak to agent.</Say>
    </Gather>
</Response>

When customer presses button, Twilio calls your /handle-input endpoint
Then you decide what to do based on their input
```

---

## Cost Comparison: India Call Automation Services

| Service | Setup | Per Min | Virtual # | Recording | IVR | Best For |
|---------|-------|---------|-----------|-----------|-----|----------|
| **Twilio** | ₹0 | ₹1-2 | ₹300/mo | ✅ | ✅ | Professional, global |
| **Exotel** | ₹0 | ₹0.75-1.5 | ₹500/mo | ✅ | ✅ | India-first, cost |
| **AWS Connect** | ₹0 | ₹1-3 | ₹50/mo | ✅ | ✅ | High volume |
| **Infobip** | ₹0 | ₹0.5-2 | ₹500/mo | ✅ | ✅ | Voice + SMS |

---

## Real-World Pricing Examples

### Example 1: Small Business (Appointment Reminders)
- 200 calls/month × 1 min = 200 min
- Twilio: ₹200 (calls) + ₹300 (number) = **₹500/month**
- Exotel: ₹150 (calls) + ₹500 (number) = **₹650/month**

### Example 2: Sales Team (500 calls/week)
- 500 calls × 5 min × 4 weeks = 10,000 min/month
- Twilio: ₹10,000 (calls) + ₹300 (number) = **₹10,300/month**
- Exotel: ₹7,500 (calls) + ₹500 (number) = **₹8,000/month** (Exotel cheaper!)

### Example 3: Call Center (5000 calls/month)
- 5000 calls × 3 min avg = 15,000 min/month
- Twilio: ₹15,000-30,000
- Exotel: ₹11,250-22,500
- AWS: ₹15,000-45,000
- **Better to use Asterisk DIY (₹2000 fixed)** if volume is this high

---

## How to Get Started (5 Steps)

### Step 1: Choose Provider
- **Recommendation:** Exotel (best for India) or Twilio (most reliable)

### Step 2: Create Account
```
Exotel: exotel.com → Sign up → Verify
Twilio: twilio.com → Sign up → Get trial credits
```

### Step 3: Buy Virtual Number
- Exotel: ₹500-1000/month
- Twilio: ₹200-500/month

### Step 4: Get API Keys
- Account SID
- Auth Token
- Save in n8n

### Step 5: Create First Workflow
- Copy JSON template from above
- Test with your own phone number
- Launch!

---

## Regulations & Compliance (Important!)

### India DND (Do Not Disturb) Rules

⚠️ **Before making call automation, know these rules:**

1. **Do Not Call Registry**
   - Cannot call numbers on DND registry
   - Always check before calling
   - Violation: ₹500-1000 fine per call

2. **Time Restrictions**
   - Can only call 8 AM - 9 PM
   - Not on Sundays or national holidays
   - For transactional (appointment reminders): Always OK
   - For promotional: Limited hours only

3. **Prior Consent**
   - Must have explicit consent before calling
   - Appointment reminders: No consent needed (transactional)
   - Sales calls: Need written consent from customer

4. **Caller ID Display**
   - Must show legitimate business number
   - Cannot spoof/hide number
   - Must identify as your company

### Compliance Steps

```
Before launching call automation:
1. Get DND compliance list from providers
2. Filter out DND numbers
3. Only call during allowed times
4. Log all calls (required by law)
5. Have consent records for marketing calls
```

**Providers like Exotel/Twilio help with this automatically!**

---

## Pros & Cons

### Pros of Outbound Calling Automation ✅
- **Very high reach:** 80-95% of calls answered (vs 20% SMS open rate)
- **Immediate:** Call rings right now
- **Personal:** Sounds like human is calling
- **Trackable:** Know exactly who answered, for how long
- **Flexible:** Can play messages or connect to humans
- **Compliance:** Easier to track consent than other channels

### Cons ❌
- **Cost:** Most expensive per interaction (₹1-2/min)
- **Intrusive:** People might not like getting auto-calls
- **Regulation:** Strict DND rules in India
- **Setup:** Needs more technical knowledge than email
- **Image:** Bad reputation if overused

---

## Use Cases for Outbound Calling

### ✅ GOOD Use Cases (High ROI)
1. **Appointment Reminders** - Reduces no-shows 30-50%
2. **Emergency Alerts** - Critical info reaches customers
3. **Payment Reminders** - Increases collection rate 20-40%
4. **Sales Callback** - Catches hot leads immediately
5. **Delivery Tracking** - Proactive delivery updates

### ❌ BAD Use Cases (Poor ROI)
1. **Cold sales calls** - High hang-up rate, annoying
2. **Promotional only** - People hate getting auto-calls
3. **Wrong numbers** - Wasted money, bad brand
4. **Offline hours** - Violates DND rules

---

## My Recommendation for AvlokAI

### For Startup Tier (₹300-999/mo clients)
- Add Exotel calling as paid add-on (₹800/mo extra)
- Offer appointment reminders (high ROI for salons/clinics)
- Keep usage within 100-200 calls/month

### For Premium Tier (₹10,000-20,000/mo clients)
- Include calling in base package
- Offer unlimited appointment reminders
- Build sales call campaign automation
- Charge extra for custom IVR

### For Enterprise Tier (₹50,000+/mo clients)
- Consider Asterisk DIY (no per-minute cost)
- Full call center with inbound + outbound
- Custom IVR with multiple languages
- Call recording + transcription + AI analysis

---

## Next Steps

1. **Test Exotel** (cheaper for India)
   - Sign up, get ₹500 trial credits
   - Buy number (₹500-1000)
   - Make test call to your phone
   - Cost: ~₹500 to test

2. **Create First Workflow**
   - Simple appointment reminder
   - For a salon/clinic client

3. **Measure ROI**
   - Compare no-show rate before/after
   - Calculate savings
   - Use in sales pitch

---

**Ready to implement? Let me know which provider you want to start with!**
