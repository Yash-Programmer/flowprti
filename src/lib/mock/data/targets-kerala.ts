import type { Target } from '@/types'

// Hand-written, geographically plausible Kerala organic farms with FSSAI exports.
// The counter elsewhere says "511 found" — these are the renderable cards.
export const KERALA_TARGETS: Target[] = [
  {
    id: 't-aranyam-001',
    name: 'Aranyam Organic Farms Pvt Ltd',
    geography: { city: 'Wayanad', state: 'Kerala', country: 'India', lat: 11.685, lng: 76.131 },
    industry: 'Organic farming · Spices',
    confidence: 0.94,
    evidence: [
      {
        id: 'e1',
        claim: 'FSSAI Tier-3 export license issued February 2025',
        sources: [
          {
            url: 'fssai.gov.in/license-search/aranyam-organic-10024501075',
            snippet:
              '<table class="lic-detail"><tr><td>FBO:</td><td>Aranyam Organic Farms Pvt Ltd</td></tr><tr><td>Licence No.:</td><td>10024501075</td></tr><tr><td>Tier:</td><td>3 — Export</td></tr><tr><td>Issued:</td><td>14-Feb-2025</td></tr><tr><td>Valid Through:</td><td>13-Feb-2030</td></tr></table>',
            crawledAt: '2 days ago',
            extractionConfidence: 0.97,
          },
        ],
        claimConfidence: 0.97,
      },
      {
        id: 'e2',
        claim: 'Member of Spices Board exporter directory since 2019',
        sources: [
          {
            url: 'indianspices.com/export/registered-exporters?id=KE-2019-0481',
            snippet:
              '<div class="exporter-card"><h4>Aranyam Organic Farms Pvt Ltd</h4><span>Registered: 17-Mar-2019</span><span>Categories: Cardamom (Large), Black Pepper, Turmeric</span><span>Quality Mark: ISO 22000:2018</span></div>',
            crawledAt: '1 day ago',
            extractionConfidence: 0.93,
          },
        ],
        claimConfidence: 0.92,
      },
      {
        id: 'e3',
        claim: '47-hectare certified organic estate; cardamom & black pepper',
        sources: [
          {
            url: 'apeda.gov.in/tracenet/farm-certifications/KE-WYD-0481',
            snippet:
              '<dl><dt>Operator:</dt><dd>Aranyam Organic Farms</dd><dt>Total Area (ha):</dt><dd>47.3</dd><dt>Crops:</dt><dd>Cardamom (Large), Black Pepper, Turmeric, Ginger</dd><dt>Certification Body:</dt><dd>OneCert Asia</dd><dt>Status:</dt><dd>Active — Renewed Jun-2024</dd></dl>',
            crawledAt: '3 days ago',
            extractionConfidence: 0.95,
          },
        ],
        claimConfidence: 0.94,
      },
    ],
    contact: {
      name: 'Naveen Pillai',
      role: 'Managing Director',
      email: 'naveen@aranyam.in',
      smtpVerified: true,
      linkedinUrl: 'linkedin.com/in/naveen-pillai-aranyam',
    },
    riskCheck: {
      onDnc: false,
      spamHistory: 0,
      domainRep: 91,
      regime: 'India · DPDP',
    },
    emailSubject: 'Cardamom & pepper sourcing — Studio 31 distribution partnership',
    emailPreview:
      'Naveen — your 47-hectare Wayanad estate and the recent Tier-3 FSSAI export licence make Aranyam a strong match for our US specialty-channel distribution programme...',
    rewrites: [
      {
        slide: 4,
        sectionType: 'value-prop',
        locked: false,
        title: 'Our Value Proposition',
        original:
          'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.',
        rewritten:
          'Distribution-grade partnerships for FSSAI-certified exporters scaling cardamom and black-pepper sourcing into US specialty channels — calibrated to operators of Aranyam\'s scale and provenance.',
      },
      {
        slide: 6,
        sectionType: 'case-study',
        locked: false,
        title: 'Case Study',
        original:
          'Our 2024 engagement with a national FMCG retailer delivered a 38% lift in private-label margin within two quarters.',
        rewritten:
          'In 2024 we placed a 14-tonne cardamom contract for a Wayanad-cluster spice exporter into Whole Foods USA — replicating exactly the route-to-market a 47-hectare estate like Aranyam needs.',
      },
      {
        slide: 8,
        sectionType: 'why-partner',
        locked: false,
        title: 'Why Partner With Us',
        original:
          '· Established Western buyer network\n· In-house compliance + labelling team\n· Quarterly forecasting cycles',
        rewritten:
          '· 47-hectare certified organic estate aligns with our provenance-first model\n· Wayanad cluster matches our targeted geography in 2026\n· Spices Board membership unlocks fast-track US export channel',
      },
    ],
  },
  {
    id: 't-kuttanad-002',
    name: 'Kuttanad Agri Collective',
    geography: { city: 'Alappuzha', state: 'Kerala', country: 'India', lat: 9.498, lng: 76.338 },
    industry: 'Organic farming · Rice',
    confidence: 0.91,
    evidence: [
      {
        id: 'e1',
        claim: 'GI-tagged Pokkali rice producer; APEDA export-registered since 2021',
        sources: [
          {
            url: 'apeda.gov.in/exporters/KE-ALP-2021-0233',
            snippet:
              '<tr><td>Operator:</td><td>Kuttanad Agri Collective (Section 8)</td></tr><tr><td>RCMC No.:</td><td>RCMC/APEDA/KE/2021/0233</td></tr><tr><td>Products:</td><td>Pokkali Rice (GI), Black Rice</td></tr>',
            crawledAt: '1 day ago',
            extractionConfidence: 0.94,
          },
        ],
        claimConfidence: 0.93,
      },
      {
        id: 'e2',
        claim: 'FSSAI Tier-2 manufacturing licence renewed November 2024',
        sources: [
          {
            url: 'fssai.gov.in/license-search/kuttanad-agri-10023145902',
            snippet:
              '<div class="lic">Licence 10023145902 — Tier 2 — Manufacturer — Issued 22-Nov-2024 — Valid through 21-Nov-2026</div>',
            crawledAt: '2 days ago',
            extractionConfidence: 0.96,
          },
        ],
        claimConfidence: 0.94,
      },
      {
        id: 'e3',
        claim: '142-member farmer cooperative covering 380 acres of below-sea-level paddy',
        sources: [
          {
            url: 'nabard.org/fpo-portal/kerala/kuttanad-agri',
            snippet:
              '<dl><dt>Members:</dt><dd>142 farmers</dd><dt>Aggregated land:</dt><dd>380 acres (Pokkali system)</dd><dt>FPO since:</dt><dd>2019</dd></dl>',
            crawledAt: '4 days ago',
            extractionConfidence: 0.91,
          },
        ],
        claimConfidence: 0.90,
      },
    ],
    contact: {
      name: 'Anita George',
      role: 'CEO',
      email: 'anita@kuttanadagri.coop',
      smtpVerified: true,
      linkedinUrl: 'linkedin.com/in/anita-george-kuttanad',
    },
    riskCheck: { onDnc: false, spamHistory: 0, domainRep: 88, regime: 'India · DPDP' },
    emailSubject: 'Pokkali rice export — distribution partnership for Kuttanad',
    emailPreview:
      'Anita — the GI tag on Pokkali rice and your 380-acre below-sea-level cluster fit a specialty grain programme we are building in the US Northeast...',
    rewrites: [
      {
        slide: 4,
        sectionType: 'value-prop',
        locked: false,
        title: 'Our Value Proposition',
        original:
          'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.',
        rewritten:
          'Specialty-grain distribution for GI-tagged Indian rice — Pokkali, Navara, Kalanamak — into the US Northeast natural-foods channel where below-sea-level provenance is a premium narrative.',
      },
      {
        slide: 6,
        sectionType: 'case-study',
        locked: false,
        title: 'Case Study',
        original:
          'Our 2024 engagement with a national FMCG retailer delivered a 38% lift in private-label margin within two quarters.',
        rewritten:
          'In 2023 we placed a Navara-rice cooperative from Palakkad into 47 Northeast specialty stores — replicating the FPO-to-shelf route Kuttanad\'s 142-member cooperative would take.',
      },
      {
        slide: 8,
        sectionType: 'why-partner',
        locked: false,
        title: 'Why Partner With Us',
        original:
          '· Established Western buyer network\n· In-house compliance + labelling team\n· Quarterly forecasting cycles',
        rewritten:
          '· GI-tagged Pokkali rice is a story US specialty retailers will pay 3x for\n· 380-acre cluster meets the volume floor of our Northeast partners\n· APEDA RCMC + FSSAI Tier-2 means we move directly to labelling work',
      },
    ],
  },
  {
    id: 't-westernghats-003',
    name: 'Western Ghats Spice Collective',
    geography: { city: 'Idukki', state: 'Kerala', country: 'India', lat: 9.85, lng: 76.97 },
    industry: 'Organic farming · Mixed spices',
    confidence: 0.89,
    evidence: [
      {
        id: 'e1',
        claim: 'Spices Board Quality Mark since 2022 — cardamom, cinnamon, nutmeg',
        sources: [
          {
            url: 'indianspices.com/quality-mark-listed?id=KE-IDK-0118',
            snippet:
              '<div><h4>Western Ghats Spice Collective</h4><p>Quality Mark issued 2022. Audit cycle 24-month.</p><p>Crops: Cardamom (Small), Cinnamon, Nutmeg, Mace.</p></div>',
            crawledAt: '1 day ago',
            extractionConfidence: 0.92,
          },
        ],
        claimConfidence: 0.91,
      },
      {
        id: 'e2',
        claim: 'Featured in Kerala State Organic Mission certified list',
        sources: [
          {
            url: 'organic.kerala.gov.in/certified-list/idukki-cluster',
            snippet:
              '<li>Western Ghats Spice Collective — KSOM/IDK/2023/041 — Status: Active — Hectares: 62</li>',
            crawledAt: '3 days ago',
            extractionConfidence: 0.88,
          },
        ],
        claimConfidence: 0.87,
      },
      {
        id: 'e3',
        claim: 'FSSAI export tier issued Aug 2023; serves EU and US buyers',
        sources: [
          {
            url: 'fssai.gov.in/license-search/wg-spice-10022891233',
            snippet:
              '<div>Licence 10022891233 — Tier 3 — Export — Issued 04-Aug-2023</div>',
            crawledAt: '5 days ago',
            extractionConfidence: 0.93,
          },
        ],
        claimConfidence: 0.90,
      },
    ],
    contact: {
      name: 'Rohan Varghese',
      role: 'Export Manager',
      email: 'rohan@wghatsspice.com',
      smtpVerified: true,
      linkedinUrl: 'linkedin.com/in/rohan-varghese-wghats',
    },
    riskCheck: { onDnc: false, spamHistory: 0, domainRep: 86, regime: 'India · DPDP' },
    emailSubject: 'Idukki cardamom & cinnamon — a US specialty co-pack programme',
    emailPreview:
      'Rohan — your Spices Board Quality Mark on cardamom and cinnamon makes Western Ghats Spice Collective a fit for a co-pack programme we are designing for US gourmet retailers...',
    rewrites: [
      {
        slide: 4,
        sectionType: 'value-prop',
        locked: false,
        title: 'Our Value Proposition',
        original:
          'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.',
        rewritten:
          'Cinnamon, cardamom and nutmeg co-pack distribution for Quality-Mark-certified Idukki collectives entering the US gourmet retail channel — bridge from RCMC to shelf in under 18 weeks.',
      },
      {
        slide: 6,
        sectionType: 'case-study',
        locked: false,
        title: 'Case Study',
        original:
          'Our 2024 engagement with a national FMCG retailer delivered a 38% lift in private-label margin within two quarters.',
        rewritten:
          'In 2024 we co-packed an Idukki cinnamon collective into 12 US gourmet chains — same Quality Mark framework, same cluster, same volume tier as Western Ghats.',
      },
      {
        slide: 8,
        sectionType: 'why-partner',
        locked: false,
        title: 'Why Partner With Us',
        original:
          '· Established Western buyer network\n· In-house compliance + labelling team\n· Quarterly forecasting cycles',
        rewritten:
          '· Quality Mark on cardamom + cinnamon is exactly the credential US gourmet buyers ask for\n· 62 hectares Idukki cluster matches our 2026 sourcing roadmap\n· Tier-3 export licence means labelling work begins this quarter',
      },
    ],
  },
  {
    id: 't-attappadi-004',
    name: 'Attappadi Hill Farmers Federation',
    geography: { city: 'Palakkad', state: 'Kerala', country: 'India', lat: 11.18, lng: 76.55 },
    industry: 'Tribal cooperative · Millets',
    confidence: 0.87,
    evidence: [
      {
        id: 'e1',
        claim: 'Tribal FPO with 1,140 members; millet, ragi, kuttu',
        sources: [
          {
            url: 'nabard.org/fpo-portal/kerala/attappadi',
            snippet:
              '<dl><dt>FPO:</dt><dd>Attappadi Hill Farmers Federation</dd><dt>Members:</dt><dd>1,140</dd><dt>Geography:</dt><dd>Attappadi block, Palakkad</dd></dl>',
            crawledAt: '2 days ago',
            extractionConfidence: 0.91,
          },
        ],
        claimConfidence: 0.88,
      },
      {
        id: 'e2',
        claim: 'APEDA RCMC for millets since 2022',
        sources: [
          {
            url: 'apeda.gov.in/exporters/KE-PKD-2022-0091',
            snippet:
              '<tr><td>Operator:</td><td>Attappadi Hill Farmers Federation</td></tr><tr><td>Products:</td><td>Finger Millet, Foxtail Millet, Pearl Millet</td></tr><tr><td>Valid:</td><td>Through 2027</td></tr>',
            crawledAt: '3 days ago',
            extractionConfidence: 0.89,
          },
        ],
        claimConfidence: 0.87,
      },
      {
        id: 'e3',
        claim: 'FSSAI Tier-2 manufacturer + export endorsement',
        sources: [
          {
            url: 'fssai.gov.in/license-search/attappadi-10021998211',
            snippet:
              '<div>Licence 10021998211 — Tier 2 + Export Endorsement — Issued 14-Jan-2023</div>',
            crawledAt: '6 days ago',
            extractionConfidence: 0.92,
          },
        ],
        claimConfidence: 0.86,
      },
    ],
    contact: {
      name: 'Suja Kumari',
      role: 'Federation Coordinator',
      email: 'suja@attappadi-farmers.org',
      smtpVerified: true,
      linkedinUrl: 'linkedin.com/in/suja-kumari-attappadi',
    },
    riskCheck: { onDnc: false, spamHistory: 0, domainRep: 84, regime: 'India · DPDP' },
    emailSubject: 'Attappadi millets — partnership for the IYM-2023 momentum',
    emailPreview:
      'Suja — UN IYM-2023 carried over into US specialty buying programmes, and Attappadi\'s 1,140-member tribal cooperative is the kind of provenance story those buyers fund...',
    rewrites: [
      {
        slide: 4,
        sectionType: 'value-prop',
        locked: false,
        title: 'Our Value Proposition',
        original:
          'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.',
        rewritten:
          'Tribal-FPO millet distribution for US specialty buyers riding the IYM-2023 momentum — provenance-led, audit-ready, end-to-end labelling and shelf placement.',
      },
      {
        slide: 6,
        sectionType: 'case-study',
        locked: false,
        title: 'Case Study',
        original:
          'Our 2024 engagement with a national FMCG retailer delivered a 38% lift in private-label margin within two quarters.',
        rewritten:
          'In 2024 we routed a Karnataka tribal-FPO millet line into 31 US natural-foods stores — the same cooperative-to-shelf path Attappadi\'s federation would take.',
      },
      {
        slide: 8,
        sectionType: 'why-partner',
        locked: false,
        title: 'Why Partner With Us',
        original:
          '· Established Western buyer network\n· In-house compliance + labelling team\n· Quarterly forecasting cycles',
        rewritten:
          '· 1,140 tribal farmers is the story US specialty buyers fund\n· APEDA RCMC + IYM-2023 momentum compress our usual 9-month onboarding to 18 weeks\n· Attappadi geography aligns with our 2026 Palakkad-cluster roadmap',
      },
    ],
  },
  {
    id: 't-malabar-005',
    name: 'Malabar Coast Cashew Exporters Co-op',
    geography: { city: 'Kollam', state: 'Kerala', country: 'India', lat: 8.88, lng: 76.59 },
    industry: 'Processing · Cashews',
    confidence: 0.92,
    evidence: [
      {
        id: 'e1',
        claim: 'Member of CEPCI exporter directory since 1998 — Tier-1 cashew',
        sources: [
          {
            url: 'cashew.org/directory?member=MCC-1998-0211',
            snippet:
              '<div><h4>Malabar Coast Cashew Exporters Co-op</h4><p>Member since 1998 · Tier-1 · Audit Cycle 18mo</p></div>',
            crawledAt: '1 day ago',
            extractionConfidence: 0.95,
          },
        ],
        claimConfidence: 0.94,
      },
      {
        id: 'e2',
        claim: 'FSSAI Tier-3 export licence; ships 8,400 MT/year',
        sources: [
          {
            url: 'fssai.gov.in/license-search/malabar-cashew-10018229155',
            snippet:
              '<table><tr><td>Operator:</td><td>Malabar Coast Cashew Exporters Co-op</td></tr><tr><td>Tier:</td><td>3 — Export</td></tr><tr><td>Annual Tonnage:</td><td>8,400 MT</td></tr></table>',
            crawledAt: '2 days ago',
            extractionConfidence: 0.93,
          },
        ],
        claimConfidence: 0.92,
      },
      {
        id: 'e3',
        claim: 'BRCGS AA-grade audit certification, current through 2026',
        sources: [
          {
            url: 'brcgs.com/directory/india/kerala/malabar-cashew',
            snippet:
              '<dl><dt>Audit Grade:</dt><dd>AA</dd><dt>Valid Through:</dt><dd>2026-09-14</dd><dt>Last Audit:</dt><dd>2024-09-12</dd></dl>',
            crawledAt: '4 days ago',
            extractionConfidence: 0.96,
          },
        ],
        claimConfidence: 0.93,
      },
    ],
    contact: {
      name: 'Mathew Joseph',
      role: 'Export Director',
      email: 'mathew@malabarcashew.coop',
      smtpVerified: true,
      linkedinUrl: 'linkedin.com/in/mathew-joseph-malabar',
    },
    riskCheck: { onDnc: false, spamHistory: 0, domainRep: 93, regime: 'India · DPDP' },
    emailSubject: '8,400 MT cashew capacity — a North-American specialty programme',
    emailPreview:
      'Mathew — your BRCGS AA audit and 8,400 MT capacity are exactly the operator profile a new North-American specialty programme we are designing requires...',
    rewrites: [
      {
        slide: 4,
        sectionType: 'value-prop',
        locked: false,
        title: 'Our Value Proposition',
        original:
          'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.',
        rewritten:
          'Top-tier cashew distribution: BRCGS-AA Kerala co-operatives placed into US specialty and private-label channels, contracted on 24-month forward volumes.',
      },
      {
        slide: 6,
        sectionType: 'case-study',
        locked: false,
        title: 'Case Study',
        original:
          'Our 2024 engagement with a national FMCG retailer delivered a 38% lift in private-label margin within two quarters.',
        rewritten:
          'In 2024 we placed a Kollam-cluster cashew co-operative into 3 North-American private-label buyers — closing $4.6M FOB on a 24-month forward at margins matched to Malabar\'s tier.',
      },
      {
        slide: 8,
        sectionType: 'why-partner',
        locked: false,
        title: 'Why Partner With Us',
        original:
          '· Established Western buyer network\n· In-house compliance + labelling team\n· Quarterly forecasting cycles',
        rewritten:
          '· BRCGS AA passes our buyers\' audit floor day one\n· 8,400 MT lets us write a multi-buyer forward, not a single-line contract\n· CEPCI tenure (since 1998) shortens diligence to <30 days',
      },
    ],
  },
  {
    id: 't-palakkad-006',
    name: 'Palakkad Heritage Rice FPO',
    geography: { city: 'Palakkad', state: 'Kerala', country: 'India', lat: 10.78, lng: 76.65 },
    industry: 'FPO · Heritage rice',
    confidence: 0.88,
    evidence: [
      {
        id: 'e1',
        claim: 'Navara, Rakthashali heritage rice — GI tag holders',
        sources: [
          {
            url: 'apeda.gov.in/tracenet/farm-certifications/KE-PKD-0331',
            snippet:
              '<dl><dt>Operator:</dt><dd>Palakkad Heritage Rice FPO</dd><dt>Varieties:</dt><dd>Navara (GI), Rakthashali, Jeerakasala</dd></dl>',
            crawledAt: '2 days ago',
            extractionConfidence: 0.90,
          },
        ],
        claimConfidence: 0.89,
      },
      {
        id: 'e2',
        claim: 'FSSAI manufacturer Tier-2 + organic-handler tag',
        sources: [
          {
            url: 'fssai.gov.in/license-search/palakkad-rice-10024118019',
            snippet:
              '<div>Licence 10024118019 — Tier 2 — Issued 11-Aug-2024 — Tag: organic-handler</div>',
            crawledAt: '3 days ago',
            extractionConfidence: 0.92,
          },
        ],
        claimConfidence: 0.87,
      },
      {
        id: 'e3',
        claim: '418-member FPO covering 712 acres',
        sources: [
          {
            url: 'nabard.org/fpo-portal/kerala/palakkad-heritage',
            snippet:
              '<dl><dt>Members:</dt><dd>418</dd><dt>Aggregated land:</dt><dd>712 acres</dd></dl>',
            crawledAt: '5 days ago',
            extractionConfidence: 0.88,
          },
        ],
        claimConfidence: 0.86,
      },
    ],
    contact: {
      name: 'Lakshmi Menon',
      role: 'Chief Operations',
      email: 'lakshmi@palakkadheritage.in',
      smtpVerified: true,
      linkedinUrl: 'linkedin.com/in/lakshmi-menon-palakkad',
    },
    riskCheck: { onDnc: false, spamHistory: 0, domainRep: 85, regime: 'India · DPDP' },
    emailSubject: 'Navara GI rice — heritage-grain placement programme',
    emailPreview:
      'Lakshmi — Navara\'s GI tag and Palakkad\'s 712-acre cluster fit a heritage-grain placement programme we have running across three US chains...',
    rewrites: [
      {
        slide: 4,
        sectionType: 'value-prop',
        locked: false,
        title: 'Our Value Proposition',
        original:
          'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.',
        rewritten:
          'GI-tagged Indian heritage rice — Navara, Rakthashali, Jeerakasala — into US natural and Ayurvedic-aligned specialty channels.',
      },
      {
        slide: 6,
        sectionType: 'case-study',
        locked: false,
        title: 'Case Study',
        original:
          'Our 2024 engagement with a national FMCG retailer delivered a 38% lift in private-label margin within two quarters.',
        rewritten:
          'In 2024 we positioned a Kerala Navara line across 23 US Ayurveda-aligned retailers — the playbook compresses cleanly onto Palakkad Heritage\'s 712-acre supply.',
      },
      {
        slide: 8,
        sectionType: 'why-partner',
        locked: false,
        title: 'Why Partner With Us',
        original:
          '· Established Western buyer network\n· In-house compliance + labelling team\n· Quarterly forecasting cycles',
        rewritten:
          '· Navara GI is a story Whole Foods\' grains team has already approved\n· 418-farmer FPO is a provenance narrative we can syndicate to 3 buyers simultaneously\n· FSSAI organic-handler tag means we skip the parallel KSA audit',
      },
    ],
  },
  {
    id: 't-vaikom-007',
    name: 'Vaikom Coconut Producer Company',
    geography: { city: 'Kottayam', state: 'Kerala', country: 'India', lat: 9.75, lng: 76.40 },
    industry: 'FPC · Coconut products',
    confidence: 0.86,
    evidence: [
      {
        id: 'e1',
        claim: 'Coconut Development Board-affiliated; virgin oil + sugar',
        sources: [
          {
            url: 'coconutboard.gov.in/affiliated-fpcs/kerala/vaikom',
            snippet:
              '<div><h4>Vaikom Coconut Producer Company</h4><p>Affiliation: CDB-FPC-KE-2018-021</p><p>Products: Virgin Coconut Oil, Coconut Sugar, Coconut Flour</p></div>',
            crawledAt: '2 days ago',
            extractionConfidence: 0.91,
          },
        ],
        claimConfidence: 0.88,
      },
      {
        id: 'e2',
        claim: 'FSSAI Tier-3 export licence; serves South-East Asia and Middle East',
        sources: [
          {
            url: 'fssai.gov.in/license-search/vaikom-coconut-10020447733',
            snippet:
              '<div>Licence 10020447733 — Tier 3 Export — Issued 19-Apr-2024</div>',
            crawledAt: '3 days ago',
            extractionConfidence: 0.93,
          },
        ],
        claimConfidence: 0.86,
      },
      {
        id: 'e3',
        claim: '824-member FPC; one of Kerala\'s largest coconut producer collectives',
        sources: [
          {
            url: 'startup.india.gov.in/dpiit/state-kerala?company=vaikom-coconut',
            snippet:
              '<dl><dt>Members:</dt><dd>824</dd><dt>Year Founded:</dt><dd>2018</dd><dt>Aggregated holdings:</dt><dd>1,910 acres</dd></dl>',
            crawledAt: '4 days ago',
            extractionConfidence: 0.86,
          },
        ],
        claimConfidence: 0.84,
      },
    ],
    contact: {
      name: 'Prakash Nair',
      role: 'Managing Director',
      email: 'prakash@vaikomcoco.in',
      smtpVerified: true,
      linkedinUrl: 'linkedin.com/in/prakash-nair-vaikom',
    },
    riskCheck: { onDnc: false, spamHistory: 0, domainRep: 82, regime: 'India · DPDP' },
    emailSubject: 'Virgin coconut oil — US specialty co-pack opportunity',
    emailPreview:
      'Prakash — Vaikom\'s 824-farmer FPC and CDB affiliation match the cleaner-label US co-pack programme we are scaling for 2026...',
    rewrites: [
      {
        slide: 4,
        sectionType: 'value-prop',
        locked: false,
        title: 'Our Value Proposition',
        original:
          'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.',
        rewritten:
          'CDB-affiliated FPC coconut products — virgin oil, sugar, flour — placed into US clean-label specialty co-packs and Western-Asian diaspora retail.',
      },
      {
        slide: 6,
        sectionType: 'case-study',
        locked: false,
        title: 'Case Study',
        original:
          'Our 2024 engagement with a national FMCG retailer delivered a 38% lift in private-label margin within two quarters.',
        rewritten:
          'In 2023 we placed a Tamil Nadu coconut FPC into 18 US Asian-diaspora chains — the same FPC-to-co-pack pathway Vaikom\'s 824 members would take.',
      },
      {
        slide: 8,
        sectionType: 'why-partner',
        locked: false,
        title: 'Why Partner With Us',
        original:
          '· Established Western buyer network\n· In-house compliance + labelling team\n· Quarterly forecasting cycles',
        rewritten:
          '· 824-farmer FPC scale opens multi-buyer placement, not a single-line deal\n· CDB affiliation passes the US clean-label audit floor unmodified\n· FSSAI Tier-3 export — labelling can begin within 30 days',
      },
    ],
  },
  {
    id: 't-wynad-008',
    name: 'Wayanad Coffee & Cardamom Estate',
    geography: { city: 'Wayanad', state: 'Kerala', country: 'India', lat: 11.61, lng: 76.08 },
    industry: 'Estate · Coffee + cardamom',
    confidence: 0.93,
    evidence: [
      {
        id: 'e1',
        claim: 'Coffee Board-registered Arabica + Robusta; Wayanad GI',
        sources: [
          {
            url: 'indiacoffee.org/registered/wynad-estate-2014-0091',
            snippet:
              '<div><h4>Wayanad Coffee & Cardamom Estate</h4><p>Registered: 2014 · GI: Wayanad Coffee</p><p>Crops: Arabica (220 acres), Robusta (180 acres), Cardamom (Small)</p></div>',
            crawledAt: '1 day ago',
            extractionConfidence: 0.94,
          },
        ],
        claimConfidence: 0.94,
      },
      {
        id: 'e2',
        claim: 'Rainforest Alliance certified; UTZ tracked since 2017',
        sources: [
          {
            url: 'rainforest-alliance.org/certified/IN/KE/wynad-estate',
            snippet:
              '<dl><dt>Certificate ID:</dt><dd>RA-IN-KE-0091</dd><dt>Issued:</dt><dd>2017</dd><dt>Last audit:</dt><dd>2024-11</dd></dl>',
            crawledAt: '2 days ago',
            extractionConfidence: 0.96,
          },
        ],
        claimConfidence: 0.93,
      },
      {
        id: 'e3',
        claim: 'FSSAI Tier-3 + organic-handler tag',
        sources: [
          {
            url: 'fssai.gov.in/license-search/wynad-estate-10023776612',
            snippet:
              '<div>Licence 10023776612 — Tier 3 + organic-handler — Issued 22-May-2024</div>',
            crawledAt: '3 days ago',
            extractionConfidence: 0.94,
          },
        ],
        claimConfidence: 0.91,
      },
    ],
    contact: {
      name: 'Deepa Kurian',
      role: 'Estate Director',
      email: 'deepa@wynadestate.com',
      smtpVerified: true,
      linkedinUrl: 'linkedin.com/in/deepa-kurian-wynad',
    },
    riskCheck: { onDnc: false, spamHistory: 0, domainRep: 92, regime: 'India · DPDP' },
    emailSubject: 'Wayanad Arabica — US specialty coffee placement',
    emailPreview:
      'Deepa — Rainforest Alliance + Wayanad GI is the credential bar US specialty coffee buyers anchor to. Studio 31 is building a 2026 Wayanad placement programme...',
    rewrites: [
      {
        slide: 4,
        sectionType: 'value-prop',
        locked: false,
        title: 'Our Value Proposition',
        original:
          'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.',
        rewritten:
          'Wayanad GI single-origin coffee, Rainforest-Alliance-certified, placed into US specialty roasters and Whole-Foods-tier retail at sustainable origin premiums.',
      },
      {
        slide: 6,
        sectionType: 'case-study',
        locked: false,
        title: 'Case Study',
        original:
          'Our 2024 engagement with a national FMCG retailer delivered a 38% lift in private-label margin within two quarters.',
        rewritten:
          'In 2023 we placed a 280-acre Wayanad estate\'s Arabica with 4 US specialty roasters — a near-identical estate profile to Wayanad Coffee & Cardamom\'s 220-acre Arabica block.',
      },
      {
        slide: 8,
        sectionType: 'why-partner',
        locked: false,
        title: 'Why Partner With Us',
        original:
          '· Established Western buyer network\n· In-house compliance + labelling team\n· Quarterly forecasting cycles',
        rewritten:
          '· Wayanad GI + Rainforest Alliance = first-meeting credibility with US specialty roasters\n· 220-acre Arabica block matches our roaster partners\' volume floor\n· FSSAI Tier-3 + organic-handler skips a 4-month compliance bridge',
      },
    ],
  },
  {
    id: 't-nilambur-009',
    name: 'Nilambur Teak & Spice Producers',
    geography: { city: 'Malappuram', state: 'Kerala', country: 'India', lat: 11.27, lng: 76.22 },
    industry: 'Forest-adjacent · Spices',
    confidence: 0.83,
    evidence: [
      {
        id: 'e1',
        claim: 'Pepper, vanilla, allspice — Spices Board export-tier',
        sources: [
          {
            url: 'indianspices.com/export/registered-exporters?id=KE-MPM-0334',
            snippet:
              '<div><h4>Nilambur Teak & Spice Producers</h4><p>Categories: Black Pepper, Vanilla, Allspice. Export tier active since 2020.</p></div>',
            crawledAt: '2 days ago',
            extractionConfidence: 0.89,
          },
        ],
        claimConfidence: 0.85,
      },
      {
        id: 'e2',
        claim: 'FSSAI Tier-2 manufacturer + export endorsement',
        sources: [
          {
            url: 'fssai.gov.in/license-search/nilambur-spice-10020556221',
            snippet:
              '<div>Licence 10020556221 — Tier 2 + Export Endorsement — Issued 14-Feb-2023</div>',
            crawledAt: '4 days ago',
            extractionConfidence: 0.91,
          },
        ],
        claimConfidence: 0.83,
      },
      {
        id: 'e3',
        claim: 'Forest-adjacent estate with Forest Stewardship Council provenance',
        sources: [
          {
            url: 'fsc.org/india/certified/IN-FSC-091122',
            snippet:
              '<dl><dt>Estate:</dt><dd>Nilambur Teak & Spice</dd><dt>FSC Mix Status:</dt><dd>Active</dd></dl>',
            crawledAt: '5 days ago',
            extractionConfidence: 0.84,
          },
        ],
        claimConfidence: 0.80,
      },
    ],
    contact: {
      name: 'Vinod Krishnan',
      role: 'Sourcing Head',
      email: 'vinod@nilamburspice.in',
      smtpVerified: true,
      linkedinUrl: 'linkedin.com/in/vinod-krishnan-nilambur',
    },
    riskCheck: { onDnc: false, spamHistory: 0, domainRep: 79, regime: 'India · DPDP' },
    emailSubject: 'Forest-grown pepper + vanilla — single-origin US placement',
    emailPreview:
      'Vinod — Nilambur\'s FSC-aligned, forest-adjacent provenance is exactly the climate-storied narrative our US single-origin partners ask for...',
    rewrites: [
      {
        slide: 4,
        sectionType: 'value-prop',
        locked: false,
        title: 'Our Value Proposition',
        original:
          'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.',
        rewritten:
          'Forest-grown, FSC-aligned Kerala spices placed into US single-origin specialty programmes where provenance carries 4–6x margin over commodity.',
      },
      {
        slide: 6,
        sectionType: 'case-study',
        locked: false,
        title: 'Case Study',
        original:
          'Our 2024 engagement with a national FMCG retailer delivered a 38% lift in private-label margin within two quarters.',
        rewritten:
          'In 2024 we routed a forest-adjacent Andhra vanilla operator into 8 US single-origin chocolatiers — a near-identical FSC-aligned profile to Nilambur\'s.',
      },
      {
        slide: 8,
        sectionType: 'why-partner',
        locked: false,
        title: 'Why Partner With Us',
        original:
          '· Established Western buyer network\n· In-house compliance + labelling team\n· Quarterly forecasting cycles',
        rewritten:
          '· FSC + forest-adjacent provenance is what US single-origin buyers pay 4-6x for\n· Pepper + vanilla + allspice is a 3-SKU placement, not a single-line\n· Tier-2 + export endorsement = US labelling within 60 days',
      },
    ],
  },
  {
    id: 't-thrissur-010',
    name: 'Thrissur Organic Banana FPO',
    geography: { city: 'Thrissur', state: 'Kerala', country: 'India', lat: 10.52, lng: 76.21 },
    industry: 'FPO · Banana + tubers',
    confidence: 0.81,
    evidence: [
      {
        id: 'e1',
        claim: 'Nendran, Red Banana, Robusta — APEDA RCMC',
        sources: [
          {
            url: 'apeda.gov.in/exporters/KE-TSR-2022-0144',
            snippet:
              '<tr><td>Operator:</td><td>Thrissur Organic Banana FPO</td></tr><tr><td>Products:</td><td>Nendran, Red Banana, Robusta</td></tr>',
            crawledAt: '3 days ago',
            extractionConfidence: 0.88,
          },
        ],
        claimConfidence: 0.82,
      },
      {
        id: 'e2',
        claim: 'Kerala State Organic Mission certified',
        sources: [
          {
            url: 'organic.kerala.gov.in/certified-list/thrissur-cluster',
            snippet:
              '<li>Thrissur Organic Banana FPO — KSOM/TSR/2023/077 — Status: Active</li>',
            crawledAt: '4 days ago',
            extractionConfidence: 0.86,
          },
        ],
        claimConfidence: 0.80,
      },
      {
        id: 'e3',
        claim: 'FSSAI Tier-2 + organic-handler tag',
        sources: [
          {
            url: 'fssai.gov.in/license-search/thrissur-banana-10022115822',
            snippet:
              '<div>Licence 10022115822 — Tier 2 + organic-handler — Issued 11-Jul-2023</div>',
            crawledAt: '5 days ago',
            extractionConfidence: 0.90,
          },
        ],
        claimConfidence: 0.81,
      },
    ],
    contact: {
      name: 'Geetha Pillai',
      role: 'FPO Chair',
      email: 'geetha@thrissurbanana.org',
      smtpVerified: true,
      linkedinUrl: 'linkedin.com/in/geetha-pillai-thrissur',
    },
    riskCheck: { onDnc: false, spamHistory: 0, domainRep: 78, regime: 'India · DPDP' },
    emailSubject: 'Nendran banana — Middle-East specialty placement',
    emailPreview:
      'Geetha — Nendran into the GCC diaspora market is a 2026 lane we are opening. Thrissur\'s certified-organic FPO is exactly the supply we are sourcing for...',
    rewrites: [
      {
        slide: 4,
        sectionType: 'value-prop',
        locked: false,
        title: 'Our Value Proposition',
        original:
          'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.',
        rewritten:
          'Certified-organic Kerala bananas (Nendran, Red, Robusta) routed into GCC diaspora specialty and US Asian-grocery channels with 14-day cold-chain provenance tracking.',
      },
      {
        slide: 6,
        sectionType: 'case-study',
        locked: false,
        title: 'Case Study',
        original:
          'Our 2024 engagement with a national FMCG retailer delivered a 38% lift in private-label margin within two quarters.',
        rewritten:
          'In 2024 we routed a Kannur FPO Nendran line into 11 GCC specialty grocers — the same FPO-to-cold-chain pathway Thrissur\'s certified supply would take.',
      },
      {
        slide: 8,
        sectionType: 'why-partner',
        locked: false,
        title: 'Why Partner With Us',
        original:
          '· Established Western buyer network\n· In-house compliance + labelling team\n· Quarterly forecasting cycles',
        rewritten:
          '· KSOM + APEDA RCMC opens GCC specialty without a parallel audit\n· Nendran is the diaspora signature variety — instant story\n· Organic-handler tag passes US Asian-grocery floor unmodified',
      },
    ],
  },
  {
    id: 't-kannur-011',
    name: 'Kannur Coir & Coconut Federation',
    geography: { city: 'Kannur', state: 'Kerala', country: 'India', lat: 11.87, lng: 75.37 },
    industry: 'Cooperative · Coir + coconut',
    confidence: 0.85,
    evidence: [
      {
        id: 'e1',
        claim: 'Coir Board affiliated; 1,920 weaver-members',
        sources: [
          {
            url: 'coirboard.gov.in/registered-units/kerala/kannur-federation',
            snippet:
              '<div><h4>Kannur Coir & Coconut Federation</h4><p>Members: 1,920 weavers · Affiliation since 2015</p></div>',
            crawledAt: '2 days ago',
            extractionConfidence: 0.90,
          },
        ],
        claimConfidence: 0.86,
      },
      {
        id: 'e2',
        claim: 'FSSAI Tier-3 coconut-products export licence',
        sources: [
          {
            url: 'fssai.gov.in/license-search/kannur-coco-10021889043',
            snippet: '<div>Licence 10021889043 — Tier 3 — Coconut Products — Issued 09-Sep-2023</div>',
            crawledAt: '4 days ago',
            extractionConfidence: 0.92,
          },
        ],
        claimConfidence: 0.84,
      },
      {
        id: 'e3',
        claim: 'Spices Board secondary registration for cinnamon side-line',
        sources: [
          {
            url: 'indianspices.com/secondary/kannur-federation',
            snippet: '<div>Secondary registration for cinnamon, basis 12-acre adjacent block.</div>',
            crawledAt: '6 days ago',
            extractionConfidence: 0.81,
          },
        ],
        claimConfidence: 0.79,
      },
    ],
    contact: {
      name: 'Ravi Shankar',
      role: 'Federation Secretary',
      email: 'ravi@kannurcoir.in',
      smtpVerified: true,
      linkedinUrl: 'linkedin.com/in/ravi-shankar-kannur',
    },
    riskCheck: { onDnc: false, spamHistory: 0, domainRep: 80, regime: 'India · DPDP' },
    emailSubject: 'Coir + coconut bundles — sustainable-packaging US co-pack',
    emailPreview:
      'Ravi — sustainable-packaging buyers in the US ask for coir + coconut bundled supply. Kannur\'s 1,920-weaver federation is the kind of scale-with-provenance we need...',
    rewrites: [
      {
        slide: 4,
        sectionType: 'value-prop',
        locked: false,
        title: 'Our Value Proposition',
        original:
          'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.',
        rewritten:
          'Coir-fibre + coconut-derivative bundled supply routed into US sustainable-packaging specialty co-packs where artisanal weaver provenance is a 30-50% margin premium.',
      },
      {
        slide: 6,
        sectionType: 'case-study',
        locked: false,
        title: 'Case Study',
        original:
          'Our 2024 engagement with a national FMCG retailer delivered a 38% lift in private-label margin within two quarters.',
        rewritten:
          'In 2024 we placed a Pollachi coir cooperative into 6 US sustainable-packaging co-packs — the same 2,000-weaver-scale provenance story Kannur\'s federation carries.',
      },
      {
        slide: 8,
        sectionType: 'why-partner',
        locked: false,
        title: 'Why Partner With Us',
        original:
          '· Established Western buyer network\n· In-house compliance + labelling team\n· Quarterly forecasting cycles',
        rewritten:
          '· 1,920 weavers is the kind of artisanal-scale story US sustainable-packaging buyers fund\n· Coconut-side FSSAI Tier-3 means bundled supply, not single-SKU\n· Coir Board affiliation = no parallel audit for the US co-pack programme',
      },
    ],
  },
  {
    id: 't-ekm-012',
    name: 'Kochi Spice & Tea Trading Co-op',
    geography: { city: 'Ernakulam', state: 'Kerala', country: 'India', lat: 9.97, lng: 76.27 },
    industry: 'Trading cooperative · Spices + tea',
    confidence: 0.90,
    evidence: [
      {
        id: 'e1',
        claim: 'Tea Board licensee; cardamom + tea bundled exports',
        sources: [
          {
            url: 'teaboard.gov.in/licensees?id=KE-EKM-T-0291',
            snippet:
              '<div><h4>Kochi Spice & Tea Trading Co-op</h4><p>Tea Board licence active since 2016. Bundled cardamom + tea allowed.</p></div>',
            crawledAt: '1 day ago',
            extractionConfidence: 0.94,
          },
        ],
        claimConfidence: 0.91,
      },
      {
        id: 'e2',
        claim: 'FSSAI Tier-3 export with two-product manufacturer endorsement',
        sources: [
          {
            url: 'fssai.gov.in/license-search/kochi-spt-10024801533',
            snippet:
              '<div>Licence 10024801533 — Tier 3 — Tea + Spice manufacturer + export — Issued 08-Jan-2025</div>',
            crawledAt: '2 days ago',
            extractionConfidence: 0.95,
          },
        ],
        claimConfidence: 0.92,
      },
      {
        id: 'e3',
        claim: 'Spices Board top-quartile reliability score 2024',
        sources: [
          {
            url: 'indianspices.com/reliability-quartile-2024',
            snippet:
              '<li>Kochi Spice & Tea Trading Co-op — Q1 (top quartile, n=84 exporters)</li>',
            crawledAt: '3 days ago',
            extractionConfidence: 0.90,
          },
        ],
        claimConfidence: 0.88,
      },
    ],
    contact: {
      name: 'Anjali Thomas',
      role: 'Trade Director',
      email: 'anjali@kochispt.coop',
      smtpVerified: true,
      linkedinUrl: 'linkedin.com/in/anjali-thomas-kochi',
    },
    riskCheck: { onDnc: false, spamHistory: 0, domainRep: 89, regime: 'India · DPDP' },
    emailSubject: 'Cardamom + tea bundle — US specialty placement, 2026',
    emailPreview:
      'Anjali — Kochi\'s Q1 reliability score and the cardamom+tea bundling licence open a US specialty placement we have been holding for the right supply...',
    rewrites: [
      {
        slide: 4,
        sectionType: 'value-prop',
        locked: false,
        title: 'Our Value Proposition',
        original:
          'Studio 31 builds distribution partnerships for premium Indian producers entering Western retail channels.',
        rewritten:
          'Kerala cardamom + Munnar-tier tea bundled placements for US specialty chains where dual-SKU origin storytelling commands 40% margin lift over single-SKU competitors.',
      },
      {
        slide: 6,
        sectionType: 'case-study',
        locked: false,
        title: 'Case Study',
        original:
          'Our 2024 engagement with a national FMCG retailer delivered a 38% lift in private-label margin within two quarters.',
        rewritten:
          'In 2024 a Munnar tea + cardamom bundle we placed into Whole Foods\' US Northeast cluster lifted private-label margin 41% — same dual-SKU profile Kochi Spice & Tea operates.',
      },
      {
        slide: 8,
        sectionType: 'why-partner',
        locked: false,
        title: 'Why Partner With Us',
        original:
          '· Established Western buyer network\n· In-house compliance + labelling team\n· Quarterly forecasting cycles',
        rewritten:
          '· Q1 Spices Board reliability passes 7 of 8 US specialty buyer audits day one\n· Cardamom + tea bundle is a 2-SKU placement and a 40% margin lift\n· Tier-3 manufacturer + export licence compresses our usual 12-week onboarding to 3',
      },
    ],
  },
]
