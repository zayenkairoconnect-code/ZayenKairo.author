
document.addEventListener("DOMContentLoaded", () => {

    const collections = {
        python: {
            title: "Python Bonus Pack",
            kicker: "PROGRAMMING",
            description: "Practical Python learning materials, interview preparation and portfolio resources.",
            files: [
                {
                    name: "CheatSheet",
                    path: "assets/resources/python/CheatSheet.pdf"
                },
                {
                    name: "Interview Prep",
                    path: "assets/resources/python/Interview%20Tips%20%26%20Tricks.pdf"
                },
                {
                    name: "Portfolio Project Workshop",
                    path: "assets/resources/python/Portfolio%20Project%20Workshop.docx"
                }
            ]
        },

        linux: {
            title: "Linux Survival Pack",
            kicker: "LINUX & SYSTEMS",
            description: "A practical collection of Linux commands, system administration references and interview materials.",
            files: [
                {
                    name: "Bonus Linux in Cloud",
                    path: "assets/resources/linux/Bonus%20Linux%20in%20Cloud.pdf"
                },
                {
                    name: "Linux Cheat Sheet",
                    path: "assets/resources/linux/CheetSheet.pdf"
                },
                {
                    name: "Linux Interview Tips & Tricks",
                    path: "assets/resources/linux/Interview%20Tips%20%26%20Tricks.pdf"
                }
            ]

            
},

    kali: {
    title: "Kali Linux Pack",
    kicker: "CYBERSECURITY",
    description: "Learning materials covering Kali Linux fundamentals, security tools and ethical hacking concepts.",
    files: [
        {
            name: "Kali Linux Bonus Chapter",
            path: "assets/resources/kali/Bonus%20Chapter.pdf"
        },
        {
            name: "Kali Linux Cheat Sheet",
            path: "assets/resources/kali/Cheetsheet.pdf"
        },
        {
            name: "Kali Linux Interview Preparation",
            path: "assets/resources/kali/Interview%20Prep.pdf"
        }
    ]
},

    "claude-ai": {
    title: "Claude AI: Beyond the Prompt",
    kicker: "ARTIFICIAL INTELLIGENCE",
    description: "Resources for structuring AI workflows and building repeatable productivity systems.",
    files: [
        {
            name: "Claude Prompts Cheat Sheet",
            path: "assets/resources/claude/Prompts%20CheatSheet.pdf"
        },
        {
            name: "The Claude Ignition Gift",
            path: "assets/resources/claude/The%20Claude%20Ignition%20Gift.pdf"
        },
        {
            name: "Interview Prep",
            path: "assets/resources/claude/Interview%20Prep.pdf"
        }
    ]
},

    "german-linux": {
    title: "Das Linux-Bonuspaket",
    kicker: "LINUX & SYSTEME",
    description: "Dein kostenloses Linux-Bonuspaket mit ergänzenden Lernmaterialien.",
    files: [
        {
            name: "German Linux Bonus Chapter",
            path: "assets/resources/linux-german/Bonus%20Chapter%20Gernan.pdf"
        },
        {
            name: "Linux Interview-Tipps & Tricks",
            path: "assets/resources/linux-german/Interview-Tipps%20%26%20Tricks.pdf"
        },
        {
            name: "Linux Cheat Sheet",
            path: "assets/resources/linux-german/Linux%20Cheat%20Sheet.pdf"
        }
    ]
},

    networking: {
    title: "Computer Networking Mastery",
    kicker: "NETWORKING",
    description: "Practical learning materials covering networking protocols, infrastructure and technical concepts.",
    files: [
        {
            name: "Networking Cheat Sheet",
            path: "assets/resources/networking/CheatSheet.pdf"
        },
        {
            name: "Real-World Networking Scenario Workbook",
            path: "assets/resources/networking/Engineers_Real_World_Scenario_Workbook.pdf"
        },
        {
            name: "Networking Interview Tips & Tricks",
            path: "assets/resources/networking/Interview%20Tips%20and%20Tricks.pdf"
        }
    ]
}
    };


// =========================================
// GET RESOURCE COLLECTION
// =========================================

const slug = new URLSearchParams(location.search).get("resource");
const c = collections[slug];

const title = document.getElementById("collection-title");
const kicker = document.getElementById("collection-kicker");
const desc = document.getElementById("collection-description");
const count = document.getElementById("collection-count");
const list = document.getElementById("resource-document-list");


// =========================================
// HANDLE INVALID COLLECTION
// =========================================

if (!c) {
    title.textContent = "Collection not found";
    kicker.textContent = "THE RESOURCE ROOM";
    desc.textContent = "This resource collection could not be found.";
    count.textContent = "0 FILES";

    list.innerHTML = `
            <p class="resource-empty">
                Return to the Free Library and choose a collection.
            </p>
        `;

    return;
}


// =========================================
// COLLECTION INFORMATION
// =========================================

document.title = c.title + " | Zayen Kairo";

title.textContent = c.title;
kicker.textContent = c.kicker;
desc.textContent = c.description;

count.textContent =
    String(c.files.length).padStart(2, "0") +
    " FILE" +
    (c.files.length === 1 ? "" : "S");


// =========================================
// EMPTY COLLECTION
// =========================================

if (!c.files.length) {

    list.innerHTML = `
            <div class="resource-empty-state">
                <span class="resource-empty-mark" aria-hidden="true">＋</span>

                <h3>Documents are being prepared.</h3>

                <p>
                    This collection page is ready.
                    Its individual files will appear here once they have been added.
                </p>
            </div>
        `;

    return;
}


// =========================================
// RENDER DOCUMENT LIST
// AUTOMATIC PDF / WORD ICON DETECTION
// =========================================

list.innerHTML = c.files.map((f, i) => {

    const name = f.name.replace(/[&<>"']/g, x => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[x]));

    // Detect document extension from the actual file path.
    const extension = f.path
        .split('?')[0]
        .split('.')
        .pop()
        .toLowerCase();

    const isWord = extension === "docx";

    const iconClass = isWord ? "file-word" : "file-pdf";
    const iconLabel = isWord ? "DOC" : "PDF";
    const documentType = isWord ? "WORD DOCUMENT" : "PDF DOCUMENT";


    return `
            <article
                class="resource-document-row"
                style="--row-index:${i}"
            >

                <div class="resource-document-main">

                    <span
                        class="resource-file-icon ${iconClass}"
                        aria-hidden="true"
                    >

                        <svg viewBox="0 0 32 36" fill="none">

                            <path
                                d="M5 1.5H20L29 10V32.5C29 33.6 28.1 34.5 27 34.5H5C3.9 34.5 3 33.6 3 32.5V3.5C3 2.4 3.9 1.5 5 1.5Z"
                                fill="currentColor"
                                opacity=".12"
                            />

                            <path
                                d="M20 1.5V10H29"
                                stroke="currentColor"
                                stroke-width="1.5"
                            />

                            <text
                                x="16"
                                y="21"
                                text-anchor="middle"
                                font-size="7"
                                font-weight="800"
                                fill="currentColor"
                            >
                                ${iconLabel}
                            </text>

                        </svg>

                    </span>


                    <div class="resource-document-name-wrap">

                        <h3 class="resource-document-name">
                            ${name}
                        </h3>

                        <span class="resource-document-type">
                            ${documentType}
                        </span>

                    </div>


                    <span class="resource-document-number">
                        ${String(i + 1).padStart(2, "0")}
                    </span>

                </div>


                <div class="resource-document-actions">

                    <a
                        class="resource-action resource-action-download"
                        href="${f.path}"
                        download
                        data-resource-action="download"
                        data-file-name="${name}"
                    >
                        <span aria-hidden="true">↓</span>
                        Download
                    </a>


                    <a
                        class="resource-action resource-action-view"
                        href="${f.path}"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-resource-action="view"
                        data-file-name="${name}"
                    >
                        <span aria-hidden="true">↗</span>
                        View
                    </a>

                </div>

            </article>
        `;

}).join("");


// =========================================
// GA4 RESOURCE TRACKING
// =========================================

list.addEventListener("click", e => {

    const a = e.target.closest("a[data-resource-action]");

    if (!a) return;

    const action = a.dataset.resourceAction;

    if (typeof window.gtag === "function") {

        window.gtag(
            "event",
            action === "download"
                ? "resource_download_click"
                : "resource_view_click",
            {
                resource_name: c.title,
                resource_category: c.kicker,
                file_name: a.dataset.fileName,
                link_url: a.href,
                transport_type: "beacon"
            }
        );

    }

});

});
