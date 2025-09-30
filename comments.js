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
        status: "Under Review",
        feedbackCount: 42,
        policySections: [
            { id: 3, title: "Board Composition", excerpt: "Requirements for independent directors and board diversity...", feedbackCount: 42 },
            { id: 5, title: "Shareholder Rights", excerpt: "Provisions for electronic voting and proxy representation...", feedbackCount: 28 },
            { id: 7, title: "Compliance Procedures", excerpt: "Simplified compliance framework for small companies...", feedbackCount: 15 },
            { id: 9, title: "CSR Guidelines", excerpt: "Revised corporate social responsibility requirements...", feedbackCount: 36 }
        ]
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
        status: "Draft",
        feedbackCount: 28,
        policySections: [
            { id: 1, title: "Preliminary Definitions", excerpt: "Definitions of data fiduciary, data principal, and processing...", feedbackCount: 35 },
            { id: 2, title: "Data Fiduciary Obligations", excerpt: "Notice requirements and consent mechanisms...", feedbackCount: 42 },
            { id: 3, title: "Data Principal Rights", excerpt: "Right to information, correction, and erasure of data...", feedbackCount: 28 },
            { id: 4, title: "Cross-border Data Transfer", excerpt: "Conditions for transfer of personal data outside India...", feedbackCount: 19 }
        ]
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
        status: "Under Review",
        feedbackCount: 15,
        policySections: [
            { id: 1, title: "CSR Framework", excerpt: "Applicability and scope of CSR guidelines...", feedbackCount: 12 },
            { id: 2, title: "Eligible Activities", excerpt: "Expanded scope including skill development programs...", feedbackCount: 23 },
            { id: 3, title: "Impact Assessment", excerpt: "Mandatory impact assessment for large CSR projects...", feedbackCount: 18 },
            { id: 4, title: "CSR Committee", excerpt: "Enhanced role and responsibilities of CSR committee...", feedbackCount: 9 }
        ]
    }
];

// Law-specific comment data
const lawComments = {
    1: [
        {
            id: 1,
            userName: "Rajesh Kumar",
            date: "2023-10-20",
            content: "The requirement for 50% independent directors in large companies is excessive and will increase compliance costs significantly. Medium-sized enterprises will struggle with this requirement.",
            sentiment: "negative",
            aspects: [
                { aspect: "Board Composition", sentiment: "negative" },
                { aspect: "Compliance Cost", sentiment: "negative" }
            ],
            arguments: [
                "The 50% requirement for independent directors is too high for medium enterprises",
                "This will disproportionately increase compliance costs for growing businesses"
            ],
            policyReference: "Section 3: Board Composition",
            constructive: false
        },
        {
            id: 2,
            userName: "Priya Sharma",
            date: "2023-10-18",
            content: "I support the electronic voting provisions but suggest extending the deadline for implementation to 18 months instead of 12. This would give companies more time to upgrade their systems properly.",
            sentiment: "positive",
            aspects: [
                { aspect: "Shareholder Rights", sentiment: "positive" },
                { aspect: "Implementation Timeline", sentiment: "constructive" }
            ],
            arguments: [
                "Electronic voting is a positive step for shareholder participation",
                "Extending implementation timeline to 18 months would facilitate smoother transition"
            ],
            policyReference: "Section 5: Shareholder Rights",
            constructive: true
        }
    ],
    2: [
        {
            id: 1,
            userName: "Priya Singh",
            date: "2023-10-18",
            content: "The definition of 'Data Fiduciary' needs to be expanded to explicitly include social media intermediaries and ad-tech companies. This would prevent loopholes.",
            sentiment: "negative",
            aspects: [
                { aspect: "Definitions", sentiment: "negative" },
                { aspect: "Regulatory Scope", sentiment: "negative" }
            ],
            arguments: [
                "Current definition excludes important data processors",
                "Expanded definition would close regulatory loopholes"
            ],
            policyReference: "Section 1: Preliminary Definitions",
            constructive: true
        },
        {
            id: 2,
            userName: "Rohan Verma",
            date: "2023-10-15",
            content: "Chapter 2, Section 5 regarding 'Notice' is a bit vague. It should specify a standardized, machine-readable format for these notices to ensure true transparency.",
            sentiment: "constructive",
            aspects: [
                { aspect: "Data Fiduciary Obligations", sentiment: "constructive" },
                { aspect: "Transparency", sentiment: "constructive" }
            ],
            arguments: [
                "Standardized notice format would improve transparency",
                "Machine-readable format would enable better compliance monitoring"
            ],
            policyReference: "Section 2: Data Fiduciary Obligations",
            constructive: true
        }
    ],
    3: [
        {
            id: 1,
            userName: "Small Business Association",
            date: "2023-11-10",
            content: "The threshold for 'Small Companies' should be increased from ₹50 crore to ₹100 crore to cover more businesses that need relief from complex CSR reporting requirements.",
            sentiment: "constructive",
            aspects: [
                { aspect: "CSR Framework", sentiment: "constructive" },
                { aspect: "Business Threshold", sentiment: "constructive" }
            ],
            arguments: [
                "Current threshold excludes many small and medium businesses",
                "Increased threshold would provide relief to more companies"
            ],
            policyReference: "Section 1: CSR Framework",
            constructive: true
        }
    ]
};

// DOM elements
const commentsList = document.getElementById('commentsList');
const filterButtons = document.querySelectorAll('.filter-btn');
const backBtn = document.getElementById('back-btn');

// Initialize the application
function init() {
    const urlParams = new URLSearchParams(window.location.search);
    const lawId = parseInt(urlParams.get('lawId')) || 1; // Default to first law if no ID

    const currentLaw = laws.find(law => law.id === lawId) || laws[0];
    const currentComments = lawComments[lawId] || [];

    // Update back button to go to specific law
    backBtn.href = `statements.html?id=${lawId}`;

    // Load law content and comments
    loadLawContent(currentLaw);
    renderPolicySections(currentLaw.policySections);
    renderSentimentOverview(currentComments);
    renderComments(currentComments);
    setupEventListeners(currentComments);
}

// Load law content
function loadLawContent(law) {
    document.getElementById('law-title').textContent = law.title;
    document.getElementById('law-meta').innerHTML = `
                <span>Category: ${law.category}</span>
                <span>Published: ${formatDate(law.date)}</span>
                <span>Status: ${law.status}</span>
            `;
    document.getElementById('law-description').textContent = law.description;
    document.getElementById('total-comments').textContent = `Total: ${law.feedbackCount} Comments`;
}

// Render policy sections for hotspot map
function renderPolicySections(sections) {
    const hotspotMap = document.getElementById('hotspot-map');
    hotspotMap.innerHTML = '';

    sections.forEach(section => {
        let feedbackClass = 'low-feedback';
        if (section.feedbackCount > 30) feedbackClass = 'high-feedback';
        else if (section.feedbackCount > 15) feedbackClass = 'medium-feedback';

        const sectionEl = document.createElement('div');
        sectionEl.className = `policy-section ${feedbackClass}`;
        sectionEl.dataset.section = section.id;
        sectionEl.innerHTML = `
                    <div class="policy-header">
                        <div class="policy-title">Section ${section.id}: ${section.title}</div>
                        <div class="feedback-count">${section.feedbackCount} comments</div>
                    </div>
                    <div class="policy-excerpt">${section.excerpt}</div>
                `;
        hotspotMap.appendChild(sectionEl);
    });
}

// Render sentiment overview
function renderSentimentOverview(comments) {
    const sentimentOverview = document.getElementById('sentiment-overview');

    const positiveCount = comments.filter(c => c.sentiment === 'positive').length;
    const negativeCount = comments.filter(c => c.sentiment === 'negative').length;
    const constructiveCount = comments.filter(c => c.constructive).length;
    const total = comments.length;

    const positivePercent = total > 0 ? Math.round((positiveCount / total) * 100) : 0;
    const negativePercent = total > 0 ? Math.round((negativeCount / total) * 100) : 0;
    const neutralPercent = total > 0 ? 100 - positivePercent - negativePercent : 0;

    sentimentOverview.innerHTML = `
                <div class="sentiment-card sentiment-negative">
                    <div class="sentiment-value">${negativePercent}%</div>
                    <div class="sentiment-label">Critical Feedback</div>
                </div>
                <div class="sentiment-card sentiment-positive">
                    <div class="sentiment-value">${positivePercent}%</div>
                    <div class="sentiment-label">Supportive Feedback</div>
                </div>
                <div class="sentiment-card sentiment-neutral">
                    <div class="sentiment-value">${neutralPercent}%</div>
                    <div class="sentiment-label">Neutral/Questions</div>
                </div>
                <div class="sentiment-card sentiment-constructive">
                    <div class="sentiment-value">${constructiveCount}</div>
                    <div class="sentiment-label">Constructive Suggestions</div>
                </div>
            `;
}

// Render comments with analysis
function renderComments(commentsToRender) {
    commentsList.innerHTML = '';

    if (commentsToRender.length === 0) {
        commentsList.innerHTML = '<p style="padding: 2rem; text-align: center; color: #666;">No comments match the selected filters.</p>';
        return;
    }

    commentsToRender.forEach(comment => {
        const commentItem = document.createElement('div');
        commentItem.className = 'comment-item';
        commentItem.dataset.id = comment.id;

        // Create aspect tags HTML
        let aspectTagsHTML = '';
        comment.aspects.forEach(aspect => {
            aspectTagsHTML += `<span class="aspect-tag ${aspect.sentiment}">${aspect.aspect}</span>`;
        });

        // Create arguments HTML
        let argumentsHTML = '';
        comment.arguments.forEach(argument => {
            argumentsHTML += `
                        <div class="argument-extraction">
                            <div class="argument-title">Argument Extracted:</div>
                            <div class="argument-content">${argument}</div>
                        </div>
                    `;
        });

        // Determine if constructive suggestion
        const constructiveBadge = comment.constructive ?
            '<span class="aspect-tag constructive">Constructive Suggestion</span>' : '';

        commentItem.innerHTML = `
                    <div class="comment-header">
                        <div class="comment-user">${comment.userName}</div>
                        <div class="comment-date">${formatDate(comment.date)}</div>
                    </div>
                    <div class="comment-content">${comment.content}</div>
                    <div class="aspect-tags">
                        ${constructiveBadge}
                        ${aspectTagsHTML}
                    </div>
                    ${argumentsHTML}
                    <div class="policy-reference">
                        <span>📋</span> Referenced: ${comment.policyReference}
                    </div>
                `;

        commentsList.appendChild(commentItem);
    });
}

// Set up event listeners
function setupEventListeners(comments) {
    // Filter button click event
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Get filter type
            const filterType = this.dataset.filter;

            // Filter comments based on selection
            let filteredComments = [];

            if (filterType === 'all') {
                filteredComments = comments;
            } else if (filterType === 'negative') {
                filteredComments = comments.filter(c => c.sentiment === 'negative');
            } else if (filterType === 'positive') {
                filteredComments = comments.filter(c => c.sentiment === 'positive');
            } else if (filterType === 'constructive') {
                filteredComments = comments.filter(c => c.constructive);
            } else if (filterType === 'section3') {
                filteredComments = comments.filter(c => c.policyReference.includes('Section 3'));
            } else if (filterType === 'section5') {
                filteredComments = comments.filter(c => c.policyReference.includes('Section 5'));
            }

            renderComments(filteredComments);
        });
    });

    // Policy section click event
    document.addEventListener('click', function (e) {
        const policySection = e.target.closest('.policy-section');
        if (policySection) {
            const sectionId = policySection.dataset.section;

            // Filter comments for this section
            const filteredComments = comments.filter(c =>
                c.policyReference.includes(`Section ${sectionId}`)
            );

            // Update filter button
            filterButtons.forEach(b => b.classList.remove('active'));
            const sectionBtn = document.querySelector(`.filter-btn[data-filter="section${sectionId}"]`);
            if (sectionBtn) {
                sectionBtn.classList.add('active');
            }

            renderComments(filteredComments);
        }
    });
}

// Format date for display
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);