export interface PublishingStep {
  stepNumber: number;
  title: string;
  cost: string;
  summary: string;
  checklist: string[];
}

export const AMAZON_KDP_PUBLISHING_GUIDE = {
  title: 'Zero-Cost Publishing & Upload Guide — How to Publish This Book Globally for Free ($0 Upfront)',
  subtitle:
    'A separate companion publishing manual for authors Mr. Antosh Madappa Dyade¹* (Assistant Professor, SVERI’s College of Engineering, Pandharpur), Mrs. Maheshwari Antosh Dyade² (Assistant Professor, SVERI’s College of Engineering, Pandharpur), and Mr. Krishan Antosh Dyade³ (Student, Karnataka Public School, Aurad(B)). Note: This guide is kept strictly outside the book manuscript and exported as its own separate .docx file.',
  overview: `You do **not** need to pay vanity publishers, literary agents, or printing houses thousands of dollars to publish a 300+ page technical textbook and sell it worldwide on Amazon.com, Amazon.in, Amazon.co.uk, and Amazon.de. Using **Amazon Kindle Direct Publishing (KDP)**, publishing both a physical **Print-on-Demand Paperback** and a **Kindle eBook** costs **exactly $0 / ₹0 upfront**. Amazon prints each physical book *only when a customer orders one*, deducts the base printing cost from the customer’s payment, and deposits your royalty straight into your bank account.`,
  whyZeroCostTable: [
    { item: 'KDP Account Registration & Global Listing', cost: '$0 (Free)', notes: 'Available worldwide using your Amazon account + bank details.' },
    { item: 'Free Amazon ISBN-13 for Paperback', cost: '$0 (Free)', notes: 'KDP assigns a free official 13-digit ISBN automatically at step 2.' },
    { item: 'Print-on-Demand Manufacturing', cost: '$0 upfront', notes: 'Zero inventory, zero warehouse storage, zero minimum copies.' },
    { item: 'Kindle eBook Publishing & Distribution', cost: '$0 (Free)', notes: 'Upload the ready-made .epub (or eBook .docx) for instant global Kindle availability.' },
    { item: 'Online Previewer & Automated Print Check', cost: '$0 (Free)', notes: 'Verifies 6" × 9" margins, 300 DPI images, and font embedding.' },
  ],
  steps: [
    {
      stepNumber: 1,
      title: 'Download Your Submission-Ready .DOCX & .EPUB Book Files (From the Code Section)',
      cost: '$0',
      summary:
        'Amazon KDP expects a properly formatted Word (.docx) or PDF interior for Paperback and an EPUB (.epub) or Word (.docx) with a recognized Title and clickable Table of Contents for Kindle eBooks. Both your Print Paperback (.docx), eBook (.docx), and ready-to-upload EPUB (.epub) exclude all upload instructions and have full justification enabled.',
      checklist: [
        'In the Code Section (or top bar), download Guardians_of_the_Ledger_Complete_2026.docx (Paperback 6" × 9") and Guardians_of_the_Ledger_Complete_2026.epub (ready-to-upload eBook with NCX + EPUB 3 Nav TOC).',
        'Both files automatically format the book Title style, clickable custom Word TOC (with "toc" bookmark), 6" × 9" mirror margins with 0.95" inside gutter, Roman (i, ii…) and Arabic (1, 2…) numbering, 300-DPI figures, and native Equation Editor math.',
        'For Paperback, upload the .docx directly (or save as PDF from Word with fonts embedded); for Kindle eBook, upload the generated .epub (recommended) or eBook .docx directly.',
      ],
    },
    {
      stepNumber: 2,
      title: 'Create Your Free Amazon KDP Account & Complete Tax/Bank Setup',
      cost: '$0',
      summary:
        'Visit kdp.amazon.com and sign in with your regular Amazon account. Complete the short Author Identity, Bank Payout (supports Indian INR, USD, EUR, GBP bank accounts via direct deposit), and Tax Interview forms.',
      checklist: [
        'Go to https://kdp.amazon.com and click "Sign in" or "Join KDP".',
        'Under "My Account", add your bank account (IFSC/SWIFT/Routing details) so Amazon pays monthly royalties directly with zero upfront fees.',
        'Complete the online Tax Information Interview (takes ~5 minutes; Indian/international authors enter their PAN or TIN to qualify for reduced treaty withholding rates).',
      ],
    },
    {
      stepNumber: 3,
      title: 'Create a New Paperback Title & Enter Book Metadata',
      cost: '$0',
      summary:
        'From your KDP Bookshelf, click "+ Create" → "Create Paperback". Enter the exact title, subtitle, all three authors, description, and beginner-friendly search keywords.',
      checklist: [
        'Book Title: Guardians of the Ledger',
        'Subtitle: A Beginner’s Guide to Anomalous Transaction Detection in Blockchain Systems',
        'Primary Author (Corresponding): Mr. Antosh Madappa Dyade (Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur) · Co-Authors: Mrs. Maheshwari Antosh Dyade (Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur), Mr. Krishan Antosh Dyade (Student, Karnataka Public School, Aurad(B))',
        'Categories: Choose "Computers & Technology → Security & Encryption" and "Computers & Technology → Machine Learning / Blockchain".',
        'Keywords (7 slots): blockchain anomaly detection, cryptocurrency fraud AI, machine learning for beginners, graph neural networks bitcoin, isolation forest python, web3 security forensics, ethereum scam detection.',
      ],
    },
    {
      stepNumber: 4,
      title: 'Claim Your Free ISBN, Set 6" × 9" Print Options & Upload Manuscript + Cover',
      cost: '$0',
      summary:
        'Select "Assign me a free KDP ISBN" (costs $0), choose Black & White Interior with White Paper (lowest printing cost for textbooks so students can afford it—or Standard Color if you want colored figures in print), and upload your cover + interior.',
      checklist: [
        'ISBN: Click "Assign me a free KDP ISBN" (zero cost).',
        'Print Options: Trim Size = 6" × 9" (15.24 × 22.86 cm), Bleed Settings = "No Bleed", Interior = "Black & white interior with white paper" (or Standard Color).',
        'Manuscript: Upload your exported PDF/.docx (300+ pages).',
        'Cover: Use KDP’s free built-in Cover Creator tool! Upload the Cover Artwork included with this edition onto the front cover and type your back-cover blurb—KDP automatically sizes the 300+ page spine width and barcode for $0!',
        'Click "Launch Previewer" and check every chapter page in the visual book preview before clicking "Approve".',
      ],
    },
    {
      stepNumber: 5,
      title: 'Set Pricing, Maximize Royalties & Publish Live Worldwide',
      cost: '$0',
      summary:
        'On the Rights & Pricing page, select "All territories (worldwide rights)". KDP calculates the exact minimum printing cost (~$4.60–$5.20 for a ~320-page black-and-white 6"×9" paperback) and shows your 60% royalty per copy sold.',
      checklist: [
        'For example, at a $19.99 list price on a ~320-page B&W 6"×9" paperback, Amazon printing cost is ~$4.85 → 60% of $19.99 ($11.99) minus $4.85 printing = ~$7.14 pure profit per copy sold, with $0 spent upfront!',
        'Also click "Create Kindle eBook" from the same dashboard and upload the exact same .docx file—price the eBook between $2.99 and $9.99 to earn the maximum 70% royalty!',
        'Optional: Enroll the eBook in "KDP Select" (still $0) for the first 90 days so students with Kindle Unlimited can read it for free while Amazon pays you per page read!',
        'Click "Publish Your Paperback Book". Amazon reviews and lists your book live across US, UK, India (Amazon.in), Europe, Japan, and Australia within 24–72 hours.',
      ],
    },
  ] as PublishingStep[],
  additionalFreeChannels: [
    {
      platform: 'Google Play Books Partner Center',
      cost: '$0 (Free)',
      benefit: 'Reach Android readers globally with 70% revenue share in India, US, EU, and 75+ countries.',
    },
    {
      platform: 'Draft2Digital (Distributes to Apple Books, Barnes & Noble, Kobo, Libraries)',
      cost: '$0 upfront (takes ~10% of net sales only when sold)',
      benefit: 'One single .docx upload pushes your eBook and print edition to Apple Books, Kobo, and global university library catalogs.',
    },
    {
      platform: 'Notion Press / Pothi (India Domestic Print Option)',
      cost: '$0 self-publish tier',
      benefit: 'Allows lower domestic INR paperback pricing for Indian college students alongside Amazon.in.',
    },
  ],
  kdpPrintSpecs: [
    { spec: 'Recommended Trim Size (G200645680)', value: '6" × 9" (15.24 × 22.86 cm), No Bleed — Standard Academic Textbook' },
    { spec: 'Page Count Range', value: '300–350 Printed Pages (Pre-configured in .docx Export)' },
    { spec: 'Top / Bottom / Outer Margin', value: '0.75 in top & bottom, 0.625 in outer (Exceeds 0.25" G200645680 minimum)' },
    { spec: 'Mirror Margins & Inside Gutter', value: '0.95 in total inside clearance (0.75" left + 0.20" gutter; exceeds 0.625" KDP rule for 301–500 pp)' },
    { spec: 'Section Numbering & Headers', value: 'Sec 1 unnumbered (Title/Copyright/Declaration/Dedication) → Sec 2 Roman (i, ii…) → Sec 3 Arabic (1, 2…) with odd/even headers' },
    { spec: 'Paper & Ink Cost Option', value: 'White Paper, Black & White Interior (~$4.85 print fee deducted per sale, $0 upfront)' },
    { spec: 'Approx. 320-Page Spine Width', value: '0.72 inches (320 × 0.002252") — Auto-calculated by KDP Cover Creator!' },
  ],
  amazonListingBlurb: `Have you ever wondered how investigators track stolen cryptocurrency across public ledgers—or how Artificial Intelligence spots phishing hubs, ransomware peel chains, and flash-loan exploits hiding among millions of normal transfers?

Written in clear, everyday English for complete beginners with ZERO prior background in blockchain or machine learning, Guardians of the Ledger takes you step by step from Bitcoin basics all the way to cutting-edge Graph Neural Networks and real-time mempool defense.

Inside this comprehensive 300+ page First Edition by Mr. Antosh Madappa Dyade (Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur), Mrs. Maheshwari Antosh Dyade (Assistant Professor, Shri Vithal Education & Research Institute, College of Engineering, Pandharpur), and Mr. Krishan Antosh Dyade (Student, Karnataka Public School, Aurad(B)), you will discover:
- Plain-English analogies before every technical topic (village ledgers, corkboard graphs, fruit-stand AMMs, and car odometers)
- Complete 10-chapter curriculum covering Bitcoin UTXO vs. Ethereum Accounts, DeFi Flash Loans, Elliptic/BitcoinHeist datasets, Isolation Forests, XGBoost, Autoencoders, Graph Neural Networks, and Topological Data Analysis
- Worked hand calculations, self-study Review Questions & Answer Keys in every chapter
- Master Compendium of 54 peer-reviewed IEEE, ACM, Springer & NeurIPS research papers
- Step-by-step Python Anomaly Detection Lab runnable for free in Google Colab with zero setup`,
};
