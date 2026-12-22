 /* guide-articles-1.jsx
   Overview + Fundamentals + My Dashboard
*/

window.GUIDE_ARTICLES_1 = [
  // ─────────────────────────────────────────────────────────
  {
    id: "welcome",
    category: "overview",
    title: "Welcome to OneDash",
    desc: "Your clinical automation platform — identify care gaps, act on them, and track outcomes, all in one place.",
    updated: "Jan 7, 2026",
    sections: [
      {
        id: "intro",
        title: "What OneDash does",
        body: (
          <>
            <p><strong>OneDash is the solution that allows you to identify your care gaps, act on those gaps, and track your outcomes, all in one place</strong> — powered by Dash AI.</p>
            <DocImage
              src={(window.UG_ASSET_BASE || "") + "overview-1.png"}
              alt="OneDash architecture — Self Service, Automation & AI, Analytics & ML, and a unified bidirectional data layer connected to Pharmacy Claims, Medical Claims, SDOH, FHIR/HL7, Inpatient Usage, EHR, and Custom Documents."
              caption="OneDash sits on a unified bidirectional data layer, fed by claims, clinical, and SDOH sources — surfaced through self-service tooling, Dash AI, and ready-made analytics."
            />
            <p>OneDash is built around three verbs: <strong>Identify, Act, Monitor.</strong> Everything in the platform maps to one of those phases.</p>
          </>
        ),
      },
      {
        id: "how-it-works",
        title: "How it works",
        body: (
          <>
            <p>As a clinical automation platform, we take the following five steps to provide you with real-time updates, actions, and insights that actively close care gaps in your population:</p>
            <PipelineSteps />
            <Hint type="success" title="One platform, one source of truth">
              <p>Every step happens inside OneDash — no exports, no spreadsheets, no separate vendor portals to reconcile.</p>
            </Hint>
          </>
        ),
      },
      {
        id: "next",
        title: "Where to next",
        body: (
          <>
            <Cards>
              <Card title="OneDash Features">A tour of every focus area — Identify, Act, Monitor.</Card>
              <Card title="OneDash Definitions">Plain-English glossary of rules, gaps, tags, and measures.</Card>
              <Card title="New User Account">Get logged in and set up MFA in five minutes.</Card>
            </Cards>
          </>
        ),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "features",
    category: "overview",
    title: "OneDash Features",
    desc: "A guided tour of every focus area in the platform.",
    updated: "Apr 14, 2026",
    sections: [
      {
        id: "tour",
        title: "Three focus areas",
        body: (
          <>
            <p>OneDash organizes everything around the same three verbs the rest of the platform uses. Use the tabs below to drill into each area.</p>
            <DocImage
              src={(window.UG_ASSET_BASE || "") + "features-1.png"}
              alt="A matrix mapping Identify, Act, and Monitor across Care Coordination, Finance, and Clinical Tools."
              caption="Each focus area touches all three product tracks: Care Coordination, Finance, and Clinical Tools."
            />
            <Tabs tabs={[
              {
                title: "Identify",
                body: <>
                  <h3>My Population / Individual Patient Pages</h3>
                  <ul>
                    <li>Follow specific patients for easy access to their unique health profiles.</li>
                    <li>Place a group of patients into a tag.</li>
                  </ul>
                  <h3>Population Browser</h3>
                  <ul>
                    <li>Create a patient cohort based on demographics, medications, quality measures, prescription details, cost, medical information, and social determinants of health.</li>
                  </ul>
                  <h3>Rules</h3>
                  <ul>
                    <li>Create rules to automatically scan a selected population for a set of parameters. Rules result in auto-generated care gaps that tell the user what the member may need to improve their health.</li>
                    <li>Rules can search for gaps or benchmarks around any data — pharmacy claims, spend, medical claims, lab values, SDOH.</li>
                  </ul>
                  <Hint type="success" title="Bidirectional EHR Connection">
                    <p>OneDash can connect to any EHR in a Health System or Retail Pharmacy with a bidirectional data layer, giving you real-time access to:</p>
                    <ul>
                      <li>Listen for appointments being scheduled with outpatient providers.</li>
                      <li>Listen for any kind of inpatient usage.</li>
                      <li>Query EHR systems for medical conditions, allergies, encounter notes, diagnostic reports, immunizations.</li>
                      <li>Connect to retail pharmacy databases for claims data on out-of-pocket or coupon payments.</li>
                    </ul>
                    <p>That data flows directly into rules — so you can <strong>automatically identify hospital discharges or missed medical appointments</strong> as they happen.</p>
                  </Hint>
                </>,
              },
              {
                title: "Act",
                body: <>
                  <h3>Communication solutions</h3>
                  <p>OneDash automates care gap identification, then gives you the tools to act on each gap directly from the platform.</p>
                  <Cards>
                    <Card title="Send EHR messages">Push notifications directly into a patient's profile in connected EHRs for a provider to address the care gap.</Card>
                    <Card title="AI Calling &amp; AI Texting">AI agents built for specific use cases (statin therapy, adherence) that operate inside the guardrails you set.</Card>
                    <Card title="Faxing">Customized fax templates with patient data pulled in. Bulk and automated faxing supported.</Card>
                  </Cards>

                  <h3>Automations</h3>
                  <p>If you're outnumbered by the care gaps in your queue, automate. Many gaps can be closed without a human ever touching them.</p>
                  <AutomationFunnelMock />
                  <p>Only members whose care gaps don't close through automation end up in a clinical user's manual queue — keeping your team focused on the patients who truly need the highest-touch outreach.</p>

                  <h3>Clinical solutions</h3>
                  <ul>
                    <li><strong>Vendor data pipeline.</strong> Identify care gaps in OneDash and send them seamlessly to your existing vendor solution.</li>
                    <li><strong>Telehealth appointments.</strong> Connect members to same-day telehealth so care and medications get prescribed and delivered in one motion.</li>
                  </ul>
                </>,
              },
              {
                title: "Monitor",
                body: <>
                  <ul>
                    <li><strong>Financial Outcomes.</strong> Track ROI on any worked population — pharmacy spend, medical spend, or total.</li>
                    <li><strong>Clinical Outcomes.</strong> Adherence and inpatient utilization changes for any cohort.</li>
                    <li><strong>Quality Outcomes.</strong> Real-time daily calculations on HEDIS and Stars progress, plus the impact of your OneDash interventions.</li>
                    <li><strong>Intervention Statistics.</strong> Individual and team effort reports for every clinical program.</li>
                    <li><strong>Custom Reports.</strong> Request any report you need — we'll build it and add it to your Reports page.</li>
                  </ul>
                  <Hint type="success" title="Real-time vendor ROI">
                    <p>Unique to OneDash, you can track a population being acted on by another vendor and see real-time impact on spend and clinical outcomes — even if the work isn't happening in OneDash.</p>
                  </Hint>
                </>,
              },
            ]} />
          </>
        ),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "definitions",
    category: "overview",
    title: "OneDash Definitions",
    desc: "A glossary of platform and clinical terms you'll see throughout OneDash.",
    updated: "Jan 23, 2026",
    sections: [
      {
        id: "onedash-terms",
        title: "OneDash terms",
        body: (
          <DataTable
            headers={["Term", "Definition"]}
            rows={[
              ["Category", "A collection of rules."],
              ["Care Gap", "Generated from a rule — a recommended action to take on an individual member."],
              ["Owner", "The user or team assigned to all activities related to a rule, automation, care gap, or action."],
              ["Parameter", "A defined string of filters with applied logic."],
              ["Population", "A cohort of members you'd like to apply a parameter to."],
              ["Rule", "A parameter applied to a specific population, run at a specified frequency to generate care gaps."],
              ["Run Frequency", "How often a rule is automatically re-run."],
              ["Tag", "A way to name and save a specific population of interest."],
            ]}
          />
        ),
      },
      {
        id: "general-clinical",
        title: "General clinical terms",
        body: (
          <DataTable
            headers={["Term", "Definition"]}
            rows={[
              [<code>PDC</code>, "Proportion of Days Covered — a CMS-adopted adherence measure; the percentage of days a patient has medication on hand."],
              ["Days Covered", "The number of days covered by a given medication or medication class."],
              ["Best End-of-Year PDC", "The highest possible PDC achievable by year-end, assuming every remaining day is covered by a medication in the measure's class."],
              ["Worst End-of-Year PDC", "The lowest possible PDC achievable by year-end, assuming no remaining days are covered."],
            ]}
          />
        ),
      },
      {
        id: "stars",
        title: "Star measures",
        body: (
          <>
            <p style={{ color: "var(--g-fg-3)", fontSize: 13.5 }}>Definitions from Acumen.</p>
            <DataTable
              headers={["Measure", "Definition"]}
              rows={[
                [<code>ADH-Diabetes</code>, "% of continuously enrolled Medicare Part D beneficiaries 18+ adherent across diabetes med classes: BG, SFU, TZD, DPP-4, GIP/GLP-1, MEG, and SGLT2 inhibitors."],
                [<code>ADH-RAS</code>, "% of CE Medicare Part D beneficiaries 18+ adherent to RAS antagonists (ACE inhibitors, ARBs, direct renin inhibitors)."],
                [<code>ADH-Statin</code>, "% of CE Medicare Part D beneficiaries 18+ adherent to statins."],
                [<code>SUPD</code>, "% of CE Medicare Part D beneficiaries ages 40–75 dispensed diabetes medications who received a statin during the measurement period."],
                [<code>COB</code>, "% of CE Medicare Part D beneficiaries 18+ with concurrent use of prescription opioids and benzodiazepines during the measurement period."],
                [<code>Poly-ACH</code>, "% of CE Medicare Part D beneficiaries 65+ with concurrent use of two or more unique anticholinergic medications."],
              ]}
            />
          </>
        ),
      },
      {
        id: "hedis",
        title: "HEDIS measures",
        body: (
          <>
            <p style={{ color: "var(--g-fg-3)", fontSize: 13.5 }}>Definitions from HEDIS technical specs.</p>
            <DataTable
              headers={["Measure", "Definition"]}
              rows={[
                [<code>AMR</code>, "Asthma Medication Ratio — % of members 5–64 with persistent asthma whose ratio of controller medications to total asthma meds is 0.50 or greater during the measurement year."],
                [<code>COU</code>, <>Risk of Continued Opioid Use — two rates: (1) members with ≥15 days of opioids in a 30-day period, (2) members with ≥31 days in a 62-day period. <em>Lower rate is better.</em></>],
                [<code>HDO</code>, <>Use of Opioids at High Dosage — % of members 18+ on ≥90 MME for ≥15 days during the measurement year. <em>Lower rate is better.</em></>],
                [<code>PBH</code>, "Persistence of Beta-Blocker Treatment After a Heart Attack — % of members 18+ hospitalized with AMI who received persistent beta-blocker treatment for 180 days post-discharge."],
                [<code>PCE</code>, "Pharmacotherapy Management of COPD Exacerbation — two rates: systemic corticosteroid dispensed within 14 days, and bronchodilator within 30 days, of the qualifying event."],
                [<code>SAA</code>, "Adherence to Antipsychotic Medications for Individuals with Schizophrenia — % 18+ with schizophrenia who remained on an antipsychotic for ≥80% of the treatment period."],
                [<code>SPC</code>, "Statin Therapy for Patients with CVD — males 21–75 and females 40–75 with ASCVD: (1) received high/moderate-intensity statin, (2) ≥80% adherence."],
                [<code>SPD</code>, "Statin Therapy for Patients with Diabetes — members 40–75 with diabetes without ASCVD: (1) received any-intensity statin, (2) ≥80% adherence."],
                [<code>UOP</code>, <>Use of Opioids From Multiple Providers — three rates covering ≥4 prescribers, ≥4 pharmacies, and both. <em>Lower rate is better on all three.</em></>],
              ]}
            />
          </>
        ),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "release-updates",
    category: "overview",
    title: "Release Updates",
    desc: "What's new, what changed, and what's been fixed across OneDash releases.",
    updated: "Dec 22, 2026",
    sections: [
      {
        id: "latest",
        title: "Latest releases",
        body: (
          <>
           <Release ver="1.24.1" date="December 22, 2026" defaultOpen>
  <h4>New features</h4>
  <ul>
    <li><strong>Automations v2.</strong> A full rewrite of automation creation in the Data Admin portal, adding next best actions, automatic retry, and multiple contact pathways.</li>
  </ul>
</Release>
           <Release ver="1.24.0" date="December 22, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>MD Appointments Summary dashboard.</strong> A new dashboard for MD appointment activity.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>More patient data can now be passed into AI calling prompts.</li>
  </ul>
  <h4>Bug fixes</h4>
  <ul>
    <li>Fixes to AI call statistics.</li>
  </ul>
</Release>
           <Release ver="1.23" date="December 15, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>Work queue enhancements.</strong> The work queue now carries team referrals, and picking up a member claims them so no one else overlaps on your work. See <a href="#/article/work-queue">Work Queue</a>.</li>
    <li><strong>Suppression.</strong> A set of prioritizations and settings across text templates and AI calls that holds back every message to a patient except the most important one. Where a member with four separate gaps would have received four AI calls or four texts, only the highest-priority message goes out.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>New fax template: <strong>Medicare TRC</strong>.</li>
    <li>Standing order providers are now blocked from receiving faxes and EHR messages.</li>
  </ul>
</Release>
           <Release ver="1.22" date="December 6, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>AI Call Stats dashboard.</strong> A dashboard for AI call telephony: call results and statistics, how AI calls map to inbound calling, how many calls resulted in a scheduled appointment, and the related KPIs.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>New manual action type: <strong>Health fair attended</strong>.</li>
  </ul>
  <h4>Bug fixes</h4>
  <ul>
    <li>Fixed an issue with manual actions.</li>
  </ul>
</Release>
           <Release ver="1.21" date="November 24, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>Skip days for actions.</strong> Actions can now skip specific days, set in Data Admin.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>Recorded actions are now tied into call records.</li>
  </ul>
  <h4>Bug fixes</h4>
  <ul>
    <li>SMS Conversations now shows the correct patient phone number being texted when a patient has more than one number on their account.</li>
  </ul>
</Release>
           <Release ver="1.20" date="November 16, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>Provider AI call agent.</strong> An AI agent that navigates provider IVR systems and calls doctors' offices to confirm whether a patient was seen for an appointment. Enter the provider phone number and the appointment to be checked, then send the call.</li>
  </ul>
  <h4>Bug fixes</h4>
  <ul>
    <li>Fixed assignment issues on the Care Gap Statistics page.</li>
    <li>Fixed PDP members not appearing in their line of business.</li>
  </ul>
</Release>
           <Release ver="1.19" date="November 6, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>SMS common response templates.</strong> Department admins can now define common response templates on the SMS Conversations page. Each department can then pick from its own predefined templates when replying.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>The Reports page has been redesigned for easier navigation, and reports can now be marked as favorites per user.</li>
    <li>Auto-logout extended to 30 minutes.</li>
    <li>Additional GSD data added to the Medicare Medical Quality Compliance Summary on the Patient Insights tab.</li>
    <li>Automations can now be built against a selected NPI.</li>
  </ul>
  <h4>Bug fixes</h4>
  <ul>
    <li>Rule runs now process in the background, so the site stays usable instead of being held by the popup.</li>
    <li>Fixed the common UI error showing timeout messages.</li>
    <li>Texts and AI calls scheduled via automation now show the time they will send that day.</li>
  </ul>
</Release>
           <Release ver="1.18" date="October 28, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>Quality Outcomes revamp.</strong> A full redesign of the Quality Outcomes page.</li>
    <li><strong>SMS opt-outs.</strong> Opt-out handling for both texting and AI calls.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>Patients who have opted out are now excluded from SMS sends.</li>
  </ul>
  <h4>Bug fixes</h4>
  <ul>
    <li>Fixed the actioning modal on the dashboard's urgent care gaps widget.</li>
    <li>The care gaps page now retains its sort order.</li>
    <li>Gaps placed into an automation turn blue again.</li>
    <li>Urgent gaps now show in red.</li>
    <li>Placeholder 1970 dates now display as N/A.</li>
  </ul>
</Release>
           <Release ver="1.17" date="October 19, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>AI Calls data admin page.</strong> A new admin page for AI call data, including team excluded days.</li>
    <li><strong>Adherence risk models in the User Guide.</strong> The three machine-learning adherence risk models — statin, RAS, and diabetes medication — are now documented under Models, covering what each one looks at, how accurate it is, and how far to trust a score.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>The patient details tab now shows the full SMS history.</li>
    <li>New care gap status: User Verified Complete.</li>
    <li>Retry logic added for RingCentral login.</li>
  </ul>
</Release>
           <Release ver="1.16" date="October 7, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>LOB on-call schedule.</strong> On-call schedules can now be set per line of business.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>Calls can now be rescheduled.</li>
  </ul>
</Release>
           <Release ver="1.15" date="October 1, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>Dash AI insights.</strong> Toggling Dash AI in the top right enables AI-generated insights across the Population Browser, Patient Profile, and Care Gaps table — surfacing key information from a patient's previous health records.</li>
    <li><strong>Medical Quality Care Gap Stats Dashboard.</strong> A new analytics dashboard providing care gap performance visibility across measures.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>SMS and AI call statuses now display failure reasons across all modals.</li>
    <li>SMS opt-in page enhancements including updates to terms and privacy policy.</li>
  </ul>
  <h4>Bug fixes</h4>
  <ul>
    <li>Fixed care gap table filter issues.</li>
  </ul>
</Release>
           <Release ver="1.14" date="September 21, 2026">
  <h4>Enhancements</h4>
  <ul>
    <li>CMR data now feeds into AI MTMs for more complete and accurate documentation.</li>
  </ul>
</Release>
           <Release ver="1.13.3" date="September 15, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>LOB dashboard.</strong> A new analytics dashboard provides performance visibility broken down by line of business.</li>
    <li><strong>SMS admin view.</strong> Admins can now view all text threads and manage user assignments across conversations.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>AI MTMs now incorporate open care gaps for more comprehensive documentation.</li>
    <li>Retry logic added for fax jobs to improve delivery reliability.</li>
    <li>Pediatric wellness visits now appear in the patient insights tab.</li>
    <li>Manual care gap generation is now disabled for termed patients.</li>
    <li>Improved error logging for jobs with recurring failures.</li>
  </ul>
  <h4>Bug fixes</h4>
  <ul>
    <li>Resolved AI MTM timeout issues.</li>
    <li>Fixed AI MTM saving before allowing the user to edit.</li>
    <li>Fixed MD Appointment display in the patient profile actions tab.</li>
  </ul>
</Release>
<Release ver="1.12" date="September 8, 2026">
  <h4>Enhancements</h4>
  <ul>
    <li>AI MTM improvements — age calculation fixes, consolidated references into a single tab, and general quality improvements.</li>
    <li>Dashboard search now returns up to 50 results and supports search by date of birth, member ID, and phone number.</li>
    <li>Redox job fixes.</li>
  </ul>
  <h4>Bug fixes</h4>
  <ul>
    <li>Fixed table spacing in bidirectional chat threads.</li>
    <li>Fixed table spacing in the actions table.</li>
  </ul>
</Release>
           <Release ver="1.11.1" date="August 31, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>AI MTM V2.</strong> A refined AI medication therapy review engine producing more accurate, better-reasoned recommendations.</li>
    <li><strong>Multi-gap attribution.</strong> A single action can now be attributed across multiple care gaps for the same patient, so one call or message no longer has to be tracked separately against each gap.</li>
    <li><strong>SDOH in Patient Insights.</strong> An SDOH table has been added to the Patient Insights tab.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>Two new MD appointment types for manual action tracking: At Home Visit and At Home Visit (COLO).</li>
    <li>Providers can now be entered manually in the bulk faxing modal.</li>
    <li>Three new patient status filters in the Population Browser: Patient Outreach Status, Work Status, and Primary Caseworker.</li>
  </ul>
</Release>
           <Release ver="1.10.2" date="August 24, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>Patient Insights tab.</strong> A new tab on the patient profile showing Medicare/Medicaid Quality compliance data and CAHPS survey results, where available.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>Two new filters on the Tags page: priority level and plan date.</li>
    <li>Tag status colors now include yellow &mdash; yellow marks important, red marks urgent.</li>
  </ul>
</Release>
           <Release ver="1.10" date="August 17, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>Home Visit action type.</strong> Home Visit is now available as a manual action type for tracking and logging in the care gap modal.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>AI call jobs that fall outside of allowed hours will now automatically reschedule for the next valid time, eliminating duplicate actions.</li>
    <li>New filters added to the care gap page.</li>
  </ul>
</Release>
           <Release ver="1.9" date="August 13, 2026">
    <h4>New features</h4>
    <ul>
      <li><strong>Bidirectional texting.</strong> Two-way SMS communication is now supported. See the user guide for full details.</li>
      <li><strong>Automation FCC compliance guardrails.</strong> Automated outreach now enforces FCC-compliant communication windows and restrictions.</li>
    </ul>
    <h4>Enhancements</h4>
    <ul>
      <li>Backend optimizations for improved performance and stability.</li>
    </ul>
  </Release>
           <Release ver="1.8" date="July 31, 2026">
  <h4>New features</h4>
  <ul>
    <li><strong>Editable provider contact details.</strong> Provider profiles now support editing phone, fax, email, and address information. Up to 3 entries per contact type can be added, with a preferred selection for each. Fax actions will automatically route to the preferred fax number.</li>
    <li><strong>SupD AI call agent.</strong> A new AI call agent is now available for SupD outreach.</li>
  </ul>
  <h4>Enhancements</h4>
  <ul>
    <li>New MD Appointment types added for manual action tracking in the care gap modal.</li>
    <li>Tags page now defaults to sorting by priority, last name, first name.</li>
    <li>Call notes on outbound call, inbound call, and CM Rounds Rec actions can now be posted directly to the patient notes tab via a toggle.</li>
    <li>MD Appointments now automatically post to the patient appointments tab and their status can be updated from either the Actions table or the appointments tab.</li>
    <li>Line of business on the patient page now displays sub-plans.</li>
    <li>Care gap filters are now additive and include new non-compliant options per measure.</li>
  </ul>
</Release>
           <Release ver="1.7" date="July 20, 2026">
     <h4>Enhancements</h4>
     <ul>
       <li>Fax template updates.</li>
       <li>Care gap filter improvements.</li>
       <li>Efficiency improvements to creating care gaps from rules.</li>
     </ul>
     </Release>
           <Release ver="1.6" date="July 13, 2026">
     <h4>New features</h4>
     <ul>
       <li><strong>Editable AI MTMs.</strong> AI-generated MTMs can now be edited directly, giving users greater control over documentation before finalizing.</li>
       <li><strong>MD appointment action type.</strong> MD Appointment is now available as a manual action type for tracking and logging physician visit coordination.</li>
       <li><strong>New fax template variables.</strong> Two new variables are now available for use in fax templates, expanding customization options for outbound faxes.</li>
     </ul>
     <h4>Enhancements</h4>
     <ul>
       <li>Rule run jobs have been restructured for improved efficiency — individual jobs are now split and scheduled per rule to reduce processing bottlenecks.</li>
       <li>Urgent tags are now color-coded red for faster visual identification.</li>
     </ul>
     <h4>Bug fixes</h4>
     <ul>
       <li>Fixed date picker issues and a missing dropdown option in the MD Appointment action type.</li>
     </ul>
   </Release>
         <Release ver="1.5" date="July 1, 2026">
         <h4>New features</h4>
         <ul>
         <li><strong>Outreach & work status tracking.</strong> Users can now track where a patient is in the outreach journey — including which outreaches have been attempted — as well as their current work status, such as pending a claim or pending an appointment.</li>
         </ul>
        <h4>Enhancements</h4>
        <ul>
       <li>Clair Copilot has been renamed to Dash AI.</li>
       <li>Medical claims table in the patient profile now displays the full ICD description.</li>
        </ul>
        <h4>Bug fixes</h4>
        <ul>
          <li>Fixed Quality Outcomes table filters not applying correctly.</li>
           </ul>
            </Release>
             <Release ver="1.4" date="June 15, 2026" >
              <h4>New features</h4>
              <ul>
                <li><strong>Mail Action Type.</strong> Mail is now available as a manual action type and can be saved directly from the care gap modal.</li>
              </ul>
              <h4>Enhancements</h4>
              <ul>
                <li>Automation page now displays a loading indicator while content is loading.</li>
                <li>Additional patient address input now includes format guidance and validates that the entry contains the required structure before saving.</li>
              </ul>
            </Release>
             <Release ver="1.3" date="June 8, 2026">
              <h4>New features</h4>
              <ul>
                <li><strong>AI call team assignment.</strong> AI calls can now be assigned to a specific team, and any appointments scheduled by the call are automatically added to that team's calendar.</li>
              </ul>
              <h4>Enhancements</h4>
              <ul>
                <li>Scheduled calls page now filters by team.</li>
                <li>SMS templates updated with improved language.</li>
              </ul>
              <h4>Bug fixes</h4>
              <ul>
                <li>Fixed inability to remove a reminder date from a care gap.</li>
                <li>FFixed bulk operations ownership dropdown showing a different list of users than the filter owner dropdown.</li>
               <li>Fixed floating "Assign to" box not appearing correctly when selecting the actions menu (⋮) in the work queue.</li>                                                                                                                 
              </ul>
            </Release>
            <Release ver="1.2" date="June 1, 2026">
              <h4>New features</h4>
              <ul>
                <li><strong>Primary caseworker designation.</strong> Caseworkers can now be designated directly in the patient profile for clear ownership and accountability.</li>
                <li><strong>Work queue auto-assignment.</strong> Users set as a patient's primary caseworker are now automatically assigned to the corresponding work queue items.</li>
              </ul>
              <h4>Enhancements</h4>
              <ul>
                <li>MTM guidelines refinements.</li>
                <li>Updated user guide.</li>
                <li>Spacing and UI fixes.</li>
              </ul>
              <h4>Bug fixes</h4>
              <ul>
                <li>Fixed provider notes spinning endlessly without loading.</li>
                <li>Fixed quality outcome report downloads generating blank files.</li>
              </ul>
            </Release>
            <Release ver="0.9" date="March 13, 2026">
              <h4>New features</h4>
              <ul>
                <li><strong>Configurable communication schedules.</strong> Pick the exact days of the week your automated AI calls and texts go out. Messages triggered on an "off" day are queued and sent on the next approved day.</li>
                <li><strong>Smart Delivery.</strong> No duplicate sends within a day, configurable per-member daily caps, and priority ranking so the most urgent message always lands first when a cap is reached.</li>
              </ul>
              <h4>Enhancements</h4>
              <ul>
                <li>Expanded FCC communication windows to all forms of patient communication.</li>
                <li>Taxonomy selection and order UIs now show in sequential order.</li>
                <li>Enhanced large-scale Patient ID filtering in Population Browser with a limiter to prevent overly long load times.</li>
                <li>Yearly filters added to Care Gaps and Actions tabs in the patient profile.</li>
                <li>Automatic batch faxing enhancements.</li>
              </ul>
              <h4>Bug fixes</h4>
              <ul>
                <li>Fixed AI appointment scheduler creating minor overlaps — now ensures clean gaps between bookings.</li>
                <li>Reinforced fix for AI calls to ensure they never execute before allowable FCC/regulatory call times.</li>
                <li>Corrected scaling on Work Tablet Mode.</li>
                <li>Fixed date-selector bugs and duplicate-row/whitespace glitches in CMR and Care Gap Statistics tables.</li>
                <li>Manually created gaps no longer auto-renamed to "manual" — retain their designated titles.</li>
              </ul>
            </Release>
            <Release ver="0.8" date="January 29, 2026">
              <h4>New features</h4>
              <ul>
                <li><strong>4 new specialized fax templates</strong> for high-cost and non-formulary medication requests.</li>
                <li>CPD posts to Care Gap notes: when a gap enters a CPD, a note is auto-posted to that care gap.</li>
                <li><strong>Automated FCC Compliance Guardrails.</strong> All scheduled communications now adhere to FCC regulations automatically; out-of-hours triggers are smart-queued.</li>
              </ul>
              <h4>Enhancements</h4>
              <ul>
                <li>New Medication Reversal AI Agent — identifies reversal agents and dosage guidelines for high-pressure scenarios.</li>
                <li>Two new comprehensive non-formulary / trade review reports.</li>
              </ul>
            </Release>
            <Release ver="0.7" date="December 22, 2025">
              <h4>New features</h4>
              <ul>
                <li>Simplified Work Queue in the Care Gaps page.</li>
                <li>Re-designed call logging with smarter outcome capture.</li>
                <li>Batch faxing available — checkbox at schedule time consolidates per-provider/pharmacy.</li>
              </ul>
              <h4>Enhancements</h4>
              <ul>
                <li>OneDash design refresh.</li>
                <li>Member-level medical claims spend graphs added — adapts to active filters.</li>
                <li>Secondary ICD codes now visible in the member-level medical claims tab.</li>
                <li>Population Browser filter refactor with search bar and improved organization.</li>
                <li>New dashboard widget: failed communications.</li>
              </ul>
            </Release>
            <Release ver="0.6" date="October 9, 2025">
              <h4>New features</h4>
              <ul>
                <li>Pharmacy faxing available — separate templates for refill requests directly to pharmacies.</li>
              </ul>
              <h4>Enhancements</h4>
              <ul>
                <li>Patient demographics: up to 4 phone numbers, emails, addresses per patient. First two fields are permanent records; last two are user-editable.</li>
                <li>Tag-to-Plan dates settable per-member from inside the tag page.</li>
                <li>Fax template previews can now show multiple pages.</li>
                <li>Care Gap statistics download restored (10K-line cap).</li>
              </ul>
            </Release>
            <Release ver="0.5" date="August 22, 2025">
              <h4>New features</h4>
              <ul>
                <li>Automation details overlay — see every patient in an automation, which step they're on, and whether their gap closed.</li>
                <li>Care gap action history overlay — view past and future scheduled actions; manual edits supported.</li>
              </ul>
            </Release>
            <Release ver="0.4" date="March 13, 2025">
              <h4>New features</h4>
              <ul>
                <li><strong>OneDash Dark Mode</strong> — toggle in the upper right.</li>
              </ul>
              <h4>Enhancements</h4>
              <ul>
                <li>Manual interventions reorganized per-member for a more holistic view.</li>
                <li>New OneDash logo and favicon.</li>
                <li>Pages are responsive down to 768×881 for tablet use.</li>
              </ul>
            </Release>
            <Release ver="0.3" date="December 17, 2024">
              <h4>New features</h4>
              <ul>
                <li><strong>Automate</strong> section in the left nav: build workflows (repeating action on a cadence) and funnels (stepped escalation).</li>
                <li><strong>Teams.</strong> Admins can create teams; members of a team can see manual interventions assigned to it.</li>
                <li><strong>Departments.</strong> Users and rule categories can be assigned to departments.</li>
              </ul>
              <h4>Enhancements</h4>
              <ul>
                <li>OneDash UI re-design.</li>
                <li>Bulk fax resend on failed faxes.</li>
                <li>Reports reorganized into three categories including custom-input reports.</li>
              </ul>
            </Release>
            <Release ver="0.2" date="November 7, 2024">
              <h4>New features</h4>
              <ul>
                <li>Release update banner shown on login.</li>
                <li>New-user tutorial mode walks new users through the left-nav tools.</li>
              </ul>
            </Release>
          </>
        ),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "new-user-account",
    category: "fundamentals",
    title: "New User Account",
    desc: "Getting set up on OneDash for the first time.",
    updated: "Aug 22, 2025",
    sections: [
      {
        id: "getting-started",
        title: "To get started",
        body: (
          <>
            <Steps>
              <Step title="Welcome email">
                <p>As a new user, you'll receive an introduction email welcoming you to OneDash.</p>
              </Step>
              <Step title="Password email">
                <p>Shortly after the welcome email, you'll get a second email to set your password. Follow the prompts. Once set, head to <code>app.onedashengine.com</code> to sign in.</p>
              </Step>
              <Step title="Log in">
                <p>Your username is your email address; your password is what you just set. From the landing page, click <strong>Sign in</strong>.</p>
              </Step>
            </Steps>
            <Hint type="info" title="MFA is required">
              <p>OneDash requires multi-factor authentication. On your first login, you'll be asked for a phone number to receive an MFA code. After that first login, you can switch your MFA method to email if you prefer — it'll use your account email.</p>
            </Hint>
            <p>Log in and let's get started!</p>
          </>
        ),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "password-reset",
    category: "fundamentals",
    title: "Password Reset",
    desc: "Everyone forgets their password at some point.",
    updated: "Jan 13, 2026",
    sections: [
      {
        id: "reset",
        title: "Reset your password",
        body: (
          <Steps>
            <Step title="Request a reset">
              <p>Click <strong>Sign in</strong> on the main landing page. From the sign-in screen, follow the <strong>Forgot Password</strong> link and enter the email address you use to log in.</p>
            </Step>
            <Step title="Check your email">
              <p>You'll receive a reset link. Follow the prompts.</p>
            </Step>
            <Step title="Set a new password">
              <p>Pick a new password (and save it somewhere). On success, you'll see a confirmation notice.</p>
            </Step>
            <Step title="Log back in">
              <p>Head back to <code>app.onedashengine.com</code> and do amazing things.</p>
            </Step>
          </Steps>
        ),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "support",
    category: "fundamentals",
    title: "Support",
    desc: "Need help? Here's how to reach us.",
    updated: "Feb 13, 2024",
    sections: [
      {
        id: "contact",
        title: "Contact",
        body: (
          <>
            <div style={{ padding: 28, background: "var(--g-card-bg)", border: "1px solid var(--g-border)", borderRadius: 12, display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: "var(--g-accent-bg)", color: "var(--g-accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                <i className="fa-solid fa-envelope"></i>
              </div>
              <div>
                <div style={{ fontSize: 11, letterSpacing: ".18em", textTransform: "uppercase", fontWeight: 700, color: "var(--g-fg-3)" }}>Email</div>
                <a href="mailto:support@onedashengine.com" style={{ fontSize: 22, fontWeight: 700, color: "var(--g-fg-1)" }}>support@onedashengine.com</a>
              </div>
            </div>
            <p style={{ marginTop: 18 }}>The OneDash team monitors this inbox during business hours. For platform questions, custom report requests, new tags, or anything else, send a ticket and we'll get back to you.</p>
          </>
        ),
      },
    ],
  },

  // ─────────────────────────────────────────────────────────
  {
    id: "my-dashboard",
    category: "product-guide",
    title: "My Dashboard",
    desc: "Your 1,000-foot customizable view of OneDash.",
    updated: "Jul 30, 2026",
    sections: [
      {
        id: "welcome",
        title: "Welcome to your Dashboard",
        body: (
          <>
            <p><strong>The Dashboard is your customizable view of the most important information you want to monitor.</strong></p>
            <DocImage
              src={(window.UG_ASSET_BASE || "") + "my-dashboard-1.png"}
              alt="OneDash Dashboard showing Paused Care Gaps, Patients View, and Urgent Care Gaps widgets, plus the Profile Search field in the top right."
              caption="A Dashboard with three widgets and the always-on Profile Search in the top right."
            />
          </>
        ),
      },
      {
        id: "use",
        title: "Customize the layout",
        body: (
          <Steps>
            <Step title="Open the customizer">
              <p>Click <strong>Customize</strong> in the top-right of your dashboard, then click <strong>+ Add new</strong> to open the widget gallery.</p>
            </Step>
            <Step title="Pick a widget">
              <p>Select the widget you want from the gallery.</p>
            </Step>
            <Step title="Place and resize">
              <p>Drag and drop the new widget where you'd like it. Resize it however you want.</p>
            </Step>
            <Step title="Save your layout">
              <p>When you're happy with the layout, click <strong>Close</strong> to save and exit the customizer.</p>
            </Step>
          </Steps>
        ),
      },
      {
        id: "profile-search",
        title: "Searching for patients and providers",
        body: (
          <>
            <p><strong>Search for Patients and Providers</strong> sits in the top-right corner of your Dashboard. It's the only permanent widget — it's always there, on every Dashboard layout — and it's the fastest way to jump straight to anyone in OneDash.</p>
            <DocImage
              src={(window.UG_ASSET_BASE || "") + "dashboard-search-1.png"}
              alt="The Search for Patients and Providers field in the top right of the Dashboard, with placeholder text reading Enter Member Number, NPI, Name, Phone, or DOB."
              caption="The search field lives in the top-right of your Dashboard and accepts several kinds of input."
            />
            <h3>What you can search by</h3>
            <ul>
              <li><strong>Member Number</strong> — a patient's ID number.</li>
              <li><strong>NPI</strong> — a provider's National Provider Identifier.</li>
              <li><strong>Name</strong> — first or last name, for either patients or providers.</li>
              <li><strong>Phone</strong> — a phone number on file.</li>
              <li><strong>DOB</strong> — a patient's date of birth.</li>
            </ul>
            <h3>Reading your results</h3>
            <p>Results appear as you type — no need to press Enter. Patients and providers are returned together in one list, so a single search covers both.</p>
            <DocImage
              src={(window.UG_ASSET_BASE || "") + "dashboard-search-2.png"}
              alt="Search results for the term chris, showing a mixed list of Patient and Provider results. Each row has a blue Patient or Provider label, the person's name, their ID or NPI in brackets, an amber tag showing which field matched, and a phone number underneath."
              caption="Typing a partial name returns both patients and providers. Each result shows its type, ID, the field that matched, and a phone number."
            />
            <p>Each result row tells you four things:</p>
            <ul>
              <li><strong>Type</strong> — a blue <strong>Patient</strong> or <strong>Provider</strong> label, so you always know which kind of profile you're about to open.</li>
              <li><strong>Name and number</strong> — the person's name followed by their Member Number (patients) or NPI (providers) in brackets.</li>
              <li><strong>Why it matched</strong> — an amber tag naming the field your text was found in, such as <strong>First Name</strong>.</li>
              <li><strong>Phone number</strong> — the number on file, shown beneath the name.</li>
            </ul>
            <p>Click any result to open that patient's or provider's profile page. Click the <code>×</code> at the right of the field to clear your search and start over.</p>
            <Hint type="info" title="Tip">
              <p>You don't need a full or exact value. Partial text works — searching <code>chris</code> returns Chris, Christine, Christina, and Christopher across both patients and providers.</p>
            </Hint>
          </>
        ),
      },
    ],
  },
];
