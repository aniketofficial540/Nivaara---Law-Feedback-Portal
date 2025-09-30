const laws = [
    {
        id: 1,
        title: "Companies (Amendment) Act, 2023",
        category: "Corporate Law",
        date: "2023-10-15",
        deadline: "2023-12-15",
        ministry: "Ministry of Corporate Affairs",
        excerpt: "This amendment proposes changes to corporate governance norms, focusing on enhancing transparency in board operations and strengthening shareholder rights.",
        description: "This amendment proposes changes to corporate governance norms, focusing on enhancing transparency in board operations and strengthening shareholder rights. Key provisions include mandatory disclosure of related party transactions, enhanced role of independent directors, and simplified compliance procedures for small companies.",
        fullContent: `
                    <h4>Preamble</h4>
                    <p>An Act further to amend the Companies Act, 2013 to enhance corporate governance standards, strengthen shareholder rights, and simplify compliance procedures for certain categories of companies.</p>

                    <h4>Chapter 1: Board Composition and Governance</h4>
                    <p><strong>Section 3: Independent Directors</strong> - (1) Every listed public company shall have at least one-third of the total number of directors as independent directors. (2) The tenure of independent directors shall not exceed two consecutive terms of five years each...</p>

                    <h4>Chapter 2: Shareholder Rights</h4>
                    <p><strong>Section 5: Electronic Voting</strong> - (1) All companies having more than one thousand shareholders shall provide electronic voting facilities for all shareholder meetings. (2) The provisions of this section shall come into effect from April 1, 2024...</p>

                    <h4>Chapter 3: Compliance Framework</h4>
                    <p><strong>Section 7: Simplified Compliance</strong> - (1) Companies classified as 'Small Companies' under section 2(85) shall be eligible for simplified filing requirements and extended deadlines for statutory compliances...</p>
                `,
        status: "Under Review",
        feedbackCount: 42
    },
    {
        id: 2,
        title: "Digital Personal Data Protection Act, 2025",
        category: "Data Protection",
        date: "2023-09-28",
        deadline: "2025-10-31",
        ministry: "Ministry of Electronics and Information Technology",
        excerpt: "This framework establishes comprehensive data protection standards for digital personal data processing, balancing individual privacy rights with legitimate business needs.",
        description: "This framework establishes comprehensive data protection standards for digital personal data processing, balancing individual privacy rights with legitimate business needs. It introduces data fiduciary obligations, individual rights, and a regulatory framework for enforcement.",
        fullContent: `
                    <h4>Preamble</h4>
                    <p>An Act to provide for the processing of digital personal data in a manner that recognizes both the right of individuals to protect their personal data and the need to process personal data for lawful purposes, and for matters connected therewith or incidental thereto.</p>

                    <h4>Chapter 1: Preliminary</h4>
                    <p><strong>1. Short title and commencement.</strong>—(1) This Act may be called the Digital Personal Data Protection Act, 2025. (2) It shall come into force on such date as the Central Government may, by notification in the Official Gazette, appoint...</p>

                    <h4>Chapter 2: Obligations of Data Fiduciary</h4>
                    <p><strong>4. Grounds for processing digital personal data.</strong>—A person may process the personal data of a Data Principal only in accordance with the provisions of this Act and for a lawful purpose,— (a) for which the Data Principal has given her consent; or (b) for certain legitimate uses...</p>
                    <p><strong>5. Notice.</strong>—(1) Every request for consent under section 6 shall be preceded or accompanied by a notice given by the Data Fiduciary to the Data Principal, informing her about— (a) the personal data and the purpose for which the same is proposed to be processed...</p>

                    <h4>Chapter 3: Rights of Data Principals</h4>
                    <p><strong>8. Right to information about personal data.</strong>—(1) The Data Principal shall have the right to obtain from the Data Fiduciary— (a) a summary of the personal data being processed and the processing activities undertaken...</p>
                `,
        status: "Draft",
        feedbackCount: 28
    },
    {
        id: 3,
        title: "Corporate Social Responsibility Guidelines Revision",
        category: "Corporate Law",
        date: "2023-11-05",
        deadline: "2024-01-31",
        ministry: "Ministry of Corporate Affairs",
        excerpt: "Revised guidelines for CSR activities focusing on impact measurement, mandatory disclosure of CSR spending, and alignment with national development priorities.",
        description: "Revised guidelines for CSR activities focusing on impact measurement, mandatory disclosure of CSR spending, and alignment with national development priorities. The revision also proposes expanding the scope of eligible CSR activities to include skill development and environmental sustainability projects.",
        fullContent: `
                    <h4>Preamble</h4>
                    <p>Revised guidelines for Corporate Social Responsibility under Section 135 of the Companies Act, 2013 to enhance transparency, impact measurement, and alignment with national priorities.</p>

                    <h4>Chapter 1: CSR Framework and Applicability</h4>
                    <p><strong>Section 1: Applicability</strong> - (1) These guidelines shall apply to every company meeting the criteria specified under section 135(1) of the Companies Act, 2013. (2) The provisions shall be effective from the financial year 2024-25...</p>

                    <h4>Chapter 2: Eligible CSR Activities</h4>
                    <p><strong>Section 3: Expanded Scope</strong> - In addition to activities specified in Schedule VII of the Companies Act, 2013, the following shall be eligible as CSR activities: (a) Skill development programs aligned with National Skill Qualification Framework...</p>

                    <h4>Chapter 3: Impact Assessment and Reporting</h4>
                    <p><strong>Section 5: Mandatory Impact Assessment</strong> - (1) Companies with average CSR obligation of ₹10 crore or more in the preceding three years shall conduct independent impact assessment of their CSR projects...</p>

                    <h4>Chapter 4: CSR Committee and Policy</h4>
                    <p><strong>Section 7: Enhanced Role of CSR Committee</strong> - (1) The CSR Committee shall monitor the implementation of CSR policy and ensure alignment with Sustainable Development Goals...</p>
                `,
        status: "Under Review",
        feedbackCount: 15
    }
];

// DOM elements
const lawItemsContainer = document.getElementById('lawItems');

// Initialize the application
function init() {
    renderLawCards();
    setupEventListeners();
}

// Render the law cards
function renderLawCards() {
    lawItemsContainer.innerHTML = '';

    laws.forEach(law => {
        const lawCard = document.createElement('a');
        lawCard.className = 'law-card';
        lawCard.href = `statements.html?id=${law.id}`;
        lawCard.dataset.id = law.id;

        // Determine status class
        let statusClass = '';
        if (law.status === 'Draft') statusClass = 'status-draft';
        else if (law.status === 'Under Review') statusClass = 'status-review';
        else if (law.status === 'Final Draft') statusClass = 'status-final';

        lawCard.innerHTML = `
                    <div class="law-title">${law.title}</div>
                    <div class="law-excerpt">${law.excerpt}</div>
                    <div class="law-meta">
                        <span>${law.category}</span>
                        <span>${formatDate(law.date)}</span>
                    </div>
                    <div class="law-status ${statusClass}">${law.status}</div>
                    <div class="law-footer">
                        <div class="feedback-count">${law.feedbackCount} feedback submissions</div>
                        <span class="view-details">View Details & Provide Feedback</span>
                    </div>
                `;

        lawItemsContainer.appendChild(lawCard);
    });
}

// Set up event listeners
function setupEventListeners() {
    // Filter button click event
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
}

// Format date for display
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);