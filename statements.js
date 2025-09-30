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
        feedbackCount: 42,
        feedback: [
            {
                id: 1,
                user: "Rohan Verma",
                time: "2 hours ago",
                text: "The requirement for 50% independent directors in large companies is excessive and will increase compliance costs significantly.",
                upvotes: 12,
                downvotes: 1
            },
            {
                id: 2,
                user: "Corporate Governance Institute",
                time: "1 day ago",
                text: "We recommend clearer guidelines on independent director evaluation process and term limits to ensure true independence.",
                upvotes: 8,
                downvotes: 0
            }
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
        feedbackCount: 28,
        feedback: [
            {
                id: 1,
                user: "Priya Singh",
                time: "1 day ago",
                text: "The definition of 'Data Fiduciary' needs to be expanded to explicitly include social media intermediaries and ad-tech companies. This would prevent loopholes.",
                upvotes: 45,
                downvotes: 3
            },
            {
                id: 2,
                user: "Rohan Verma",
                time: "2 hours ago",
                text: "Chapter 2, Section 5 regarding 'Notice' is a bit vague. It should specify a standardized, machine-readable format for these notices.",
                upvotes: 12,
                downvotes: 1
            }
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
        feedbackCount: 15,
        feedback: [
            {
                id: 1,
                user: "Small Business Association",
                time: "3 days ago",
                text: "The threshold for 'Small Companies' should be increased from ₹50 crore to ₹100 crore to cover more businesses that need relief from complex CSR reporting.",
                upvotes: 23,
                downvotes: 2
            }
        ]
    }
];

document.addEventListener('DOMContentLoaded', function () {
    const urlParams = new URLSearchParams(window.location.search);
    const lawId = parseInt(urlParams.get('id')) || 1; // Default to first law if no ID

    const currentLaw = laws.find(law => law.id === lawId) || laws[0];

    // Update page content based on the law ID
    loadLawContent(currentLaw);

    const feedbackForm = document.getElementById('feedback-form');
    const feedbackList = document.getElementById('feedback-list');

    // Load law-specific feedback
    renderFeedback(currentLaw.feedback);

    // Handle form submission
    feedbackForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const textarea = this.querySelector('textarea');
        const text = textarea.value.trim();

        if (text) {
            addNewFeedback(text, currentLaw.id);
            textarea.value = '';
        }
    });

    function loadLawContent(law) {
        // Update breadcrumb
        document.getElementById('breadcrumb-law-title').textContent = law.title;

        // Update page header
        document.getElementById('page-title').textContent = `Consultation on ${law.title}`;
        document.getElementById('page-subtitle').textContent = law.description;

        // Update law content section
        document.getElementById('law-title').textContent = law.title;
        document.getElementById('law-meta').innerHTML = `Posted by: <strong>${law.ministry}</strong>`;
        document.getElementById('deadline-date').textContent = formatDate(law.deadline);
        document.getElementById('law-content').innerHTML = law.fullContent;

        // Update analysis button to include law ID
        const analysisBtn = document.getElementById('analysis-btn');
        analysisBtn.href = `comments.html?lawId=${law.id}`;
    }

    function renderFeedback(feedbackArray) {
        feedbackList.innerHTML = '';
        if (feedbackArray && feedbackArray.length > 0) {
            feedbackArray.forEach(feedback => {
                const feedbackEl = createFeedbackElement(feedback);
                feedbackList.appendChild(feedbackEl);
            });
        } else {
            feedbackList.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">No feedback yet. Be the first to comment!</p>';
        }
    }

    function addNewFeedback(text, lawId) {
        const newFeedback = {
            id: Date.now(),
            user: "You",
            time: "Just now",
            text: text,
            upvotes: 0,
            downvotes: 0
        };

        // In a real app, this would save to a database
        // For demo, we'll just add it to the current display
        const feedbackEl = createFeedbackElement(newFeedback);
        feedbackList.insertBefore(feedbackEl, feedbackList.firstChild);

        // Show message if it was empty before
        if (feedbackList.children.length === 1) {
            const emptyMessage = feedbackList.querySelector('p');
            if (emptyMessage) emptyMessage.remove();
        }
    }

    function createFeedbackElement(feedback) {
        const div = document.createElement('div');
        div.className = 'feedback-item';
        div.innerHTML = `
                    <div class="feedback-header">
                        <div class="feedback-user">${feedback.user}</div>
                        <div class="feedback-time">${feedback.time}</div>
                    </div>
                    <div class="feedback-text">${feedback.text}</div>
                    <div class="feedback-actions">
                        <button class="vote-btn upvote-btn">
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                                <path fill-rule="evenodd" d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                                <path fill-rule="evenodd" d="M8 12a.5.5 0 0 0 .5-.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 .5.5z"/>
                            </svg>
                            Upvote (${feedback.upvotes})
                        </button>
                        <button class="vote-btn downvote-btn">
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                                <path fill-rule="evenodd" d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
                                <path fill-rule="evenodd" d="M8 4a.5.5 0 0 1 .5.5v5.793l2.146-2.147a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 1 1 .708-.708L7.5 10.293V4.5A.5.5 0 0 1 8 4z"/>
                            </svg>
                            Downvote (${feedback.downvotes})
                        </button>
                    </div>
                `;
        return div;
    }

    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }
});