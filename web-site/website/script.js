const ICONS = {
    link: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" /></svg>',
    github: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>',
    article: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>',
    pdf: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>',
    survey: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15a2.25 2.25 0 012.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" /></svg>',
    arrow: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>'
};

const make = (tag, className = '', text = '') => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = text;
    return node;
};
const safeUrl = url => {
    try {
        const { protocol } = new URL(url, location.href);
        return protocol === 'http:' || protocol === 'https:' ? url : '#';
    } catch {
        return '#';
    }
};

fetch('event_config.json')
    .then(r => r.json())
    .then(config => {
        const { event, speakers, resources } = config;

        // Meta
        document.getElementById('meta-description').setAttribute('content',
            `${event.name} - ${event.date} | ${event.location}. ${event.description}`);
        document.getElementById('page-title').textContent = event.name;

        // Hero
        document.getElementById('event-name').textContent = event.name;
        document.getElementById('event-date').textContent = event.date;
        document.getElementById('event-location').textContent = event.location;
        document.getElementById('event-description').textContent = event.description;

        // Tags
        const tagsContainer = document.getElementById('event-tags');
        if (event.tags) {
            event.tags.forEach(tag => tagsContainer.appendChild(make('span', 'tag', tag)));
        }

        // Speakers
        const speakersContainer = document.getElementById('speakers-container');
        speakers.forEach((speaker, i) => {
            const card = make('div', 'speaker-card animate-in');
            card.style.animationDelay = `${i * 0.1}s`;

            const photo = make('img', 'speaker-image');
            photo.src = safeUrl(speaker.image);
            photo.alt = speaker.name;
            photo.loading = 'lazy';

            const info = make('div', 'speaker-info');
            const social = make('div', 'social-links');
            info.append(make('h3', '', speaker.name), make('p', 'speaker-title', speaker.title), social);

            (speaker.social_links || []).forEach(link => {
                const a = make('a');
                a.href = safeUrl(link.url);
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                a.title = link.name;
                const icon = make('img');
                icon.src = safeUrl(link.icon);
                icon.alt = link.name;
                icon.loading = 'lazy';
                a.appendChild(icon);
                social.appendChild(a);
            });

            card.append(photo, info);
            speakersContainer.appendChild(card);
        });

        // Resources
        const resourcesContainer = document.getElementById('resources-container');
        resources.forEach((resource, i) => {
            const type = resource.type || 'link';
            const isSurvey = type === 'survey';

            const card = make('a');
            card.href = safeUrl(resource.url);
            if (type === 'pdf') {
                card.setAttribute('download', '');
            }
            card.target = resource.url.startsWith('http') ? '_blank' : '_self';
            card.rel = 'noopener noreferrer';
            card.className = `resource-card${isSurvey ? ' survey' : ''}${resource.highlight ? ' highlight' : ''} animate-in`;
            card.style.animationDelay = `${(speakers.length * 0.1) + (i * 0.08)}s`;

            if (isSurvey) {
                card.appendChild(make('span', 'survey-badge', 'Feedback'));
            }
            const icon = make('div', `resource-icon ${type}`);
            icon.innerHTML = ICONS[type] || ICONS.link;
            const content = make('div', 'resource-content');
            content.append(make('h3', '', resource.title), make('p', '', resource.description));
            const arrow = make('div', 'resource-arrow');
            arrow.innerHTML = ICONS.arrow;

            card.append(icon, content, arrow);
            resourcesContainer.appendChild(card);
        });
    })
    .catch(err => {
        document.getElementById('event-description').textContent =
            `Could not load event_config.json: ${err.message}`;
    });
