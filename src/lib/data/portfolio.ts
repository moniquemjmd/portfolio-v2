// Public content aligned with the finalized November 2026 resumes.

export const personalInfo = {
	name: 'Monique Dejarlo',
	title: 'Senior Full Stack Engineer',
	email: 'monique.dejarlo@gmail.com',
	location: 'Bacoor, Cavite, Philippines',
	url: 'https://moniquemjmd.github.io/portfolio-v2/',
	summary:
		'I’m Monique, a senior full stack engineer with 8+ years of experience and a specialization in frontend engineering. I own SvelteKit application architecture and build Laravel backend features, connecting assessment and reporting workflows through secure APIs. My work spans implementation, regression testing, production support, and hands-on technical direction.',
	metaDescription:
		'Monique Dejarlo, senior full stack engineer specializing in frontend architecture, SvelteKit, Laravel, application modernization, and hands-on technical leadership.',
	social: {
		github: 'https://github.com/moniquemjmd',
		linkedin: 'https://linkedin.com/in/monique-dejarlo'
	}
};

export const resumes = [
	{
		label: 'Senior IC resume',
		file: 'Monique_Dejarlo_Senior_IC.pdf',
		description:
			'Primary resume: frontend architecture, full-stack implementation, and engineering ownership.'
	},
	{
		label: 'Hands-On Technical Team Lead resume',
		file: 'Monique_Dejarlo_Hands_On_Team_Lead.pdf',
		description:
			'Alternative resume: technical direction, code review, QA collaboration, and release readiness alongside implementation.'
	}
] as const;

export const skills = [
	{
		category: 'Frontend Engineering',
		items: [
			'Svelte',
			'SvelteKit SSR',
			'JavaScript',
			'TypeScript',
			'Tailwind CSS',
			'HTML/CSS',
			'D3',
			'Responsive interfaces'
		]
	},
	{
		category: 'Backend Engineering',
		items: [
			'PHP',
			'Laravel',
			'REST APIs',
			'API integration',
			'Laravel Sanctum',
			'Authentication & sessions',
			'Server-side authorization'
		]
	},
	{
		category: 'Databases & Quality',
		items: [
			'MySQL',
			'MariaDB',
			'Database transactions',
			'Playwright',
			'PHPUnit',
			'Puppeteer',
			'Regression & concurrency testing'
		]
	},
	{
		category: 'Cloud & Infrastructure',
		items: [
			'AWS EC2',
			'AWS ALB',
			'CloudFront',
			'Route 53',
			'CloudWatch',
			'Node.js runtime',
			'PM2',
			'Apache',
			'Nginx',
			'Docker',
			'Deployment troubleshooting'
		]
	},
	{
		category: 'Architecture & Practices',
		items: [
			'Application architecture',
			'Legacy modernization',
			'Reusable components',
			'Shared business rules',
			'Git',
			'Debugging',
			'Technical documentation'
		]
	},
	{
		category: 'Technical Leadership',
		items: [
			'Technical direction',
			'Work breakdown',
			'Code review',
			'Integration risk assessment',
			'Release readiness',
			'Developer onboarding',
			'QA collaboration'
		]
	}
];

export const experience = [
	{
		title: 'Senior Full Stack Web Developer',
		company: 'People Dynamics, Inc.',
		period: 'May 2023 – Present',
		designation: 'Team Lead designation since late 2025; hands-on technical delivery.',
		description:
			'Co-led a two-developer assessment platform rebuild over roughly eight months. I established the SvelteKit frontend foundation and delivered Laravel features while the team preserved established assessment and reporting behavior.',
		achievements: [
			'Built configurable assessment campaigns with multilingual question imports, multiple question formats, eligibility rules, and randomized answers that preserve assigned questions and canonical answers.',
			'Established Playwright and backend regression coverage for administrator permissions, invitations, candidate assessments, and report access, and tested concurrent operations against MariaDB.',
			'Implemented transactional partner hierarchy conversion with client-list reconciliation and rollback. Access isolation was validated locally across reports, analytics, scheduling, and existing sessions; production cutover is pending.',
			'Created the SvelteKit SSR build process and Node.js runtime configuration under PM2. Supported separate frontend and backend AWS hosts and investigated escalated application and reverse-proxy issues with developers and infrastructure support. A colleague later added deployment automation.'
		]
	},
	{
		title: 'Web Developer',
		company: 'People Dynamics, Inc.',
		period: 'May 2021 – May 2023',
		designation: '',
		description:
			'Modernized the existing PHP and JavaScript assessment application before the later SvelteKit/Laravel rebuild. Reorganized controllers and AJAX requests to separate interface and application responsibilities while preserving assessment logic.',
		achievements: [
			'Built multilingual features and translated Figma designs into production interfaces using PHP, JavaScript, AJAX, and SQL.'
		]
	},
	{
		title: 'Junior Software Developer',
		company: 'Moanima, Inc.',
		period: 'October 2018 – May 2021',
		designation: '',
		description:
			'Built and maintained frontend and backend features for an international employee engagement and rewards platform.',
		achievements: ['Supported release testing, bug fixes, and technical documentation.']
	},
	{
		title: 'UI / Front-End Developer Intern',
		company: 'Aguora IT Solutions',
		period: 'April 2018 – June 2018',
		designation: '',
		description: 'Built responsive interfaces using Angular, HTML, CSS, and Git.',
		achievements: []
	}
];

export const education = [
	{
		degree: 'Bachelor of Science in Information Technology',
		school: 'National University',
		period: '2014 – 2018'
	}
];

export const projects = [
	{
		title: 'Assessment platform modernization',
		scope: 'Two stages of evolution',
		headline: 'Modernizing architecture while preserving business behavior.',
		sections: [
			[
				'Context',
				'An international assessment application needed to evolve while preserving established assessment, reporting, and access behavior. Earlier controller and AJAX restructuring provided clearer separation before the team rebuilt with SvelteKit and Laravel.'
			],
			[
				'My role',
				'As one of two core developers, I co-led the roughly eight-month rebuild and established frontend routing, reusable components, and shared request and error handling. I also contributed Laravel backend features and REST API integrations.'
			],
			[
				'Authentication & authorization',
				'I owned SvelteKit session and API integration with Laravel Sanctum using server-side cookies. In Laravel, I implemented multi-administrator permission checks, invitations, access revocation, and audit trails that preserve each administrator’s identity.'
			],
			[
				'Runtime & deployment',
				'I created the SvelteKit SSR build process and Node.js runtime setup under PM2 for separate frontend and backend AWS hosts. I supported hosting troubleshooting; a colleague later added deployment automation.'
			],
			[
				'Integration & verification',
				'I assessed changes against the staging baseline, backported fixes to development, and coordinated release readiness with QA and the project manager. Regression coverage addressed permissions, invitations, candidate assessments, and report access.'
			],
			[
				'Outcome',
				'Shared frontend patterns support ongoing feature development, while server-side permission checks and identity-preserving audit trails support multi-administrator accounts. This was a collaborative rebuild with individual ownership of the frontend foundation and specific backend capabilities.'
			]
		],
		technologies: [
			'SvelteKit SSR / TypeScript',
			'Laravel Sanctum + REST APIs',
			'Laravel / MariaDB',
			'AWS / Node.js / PM2'
		]
	},
	{
		title: 'Assessment reporting & narratives',
		scope: 'Shared reporting foundation',
		headline: 'One set of business rules across complex reports.',
		sections: [
			[
				'Context',
				'DISC and Emotional Intelligence reports combine score-dependent narratives, language fallback, entitlements, and visualizations. These rules need to stay consistent across report variants.'
			],
			[
				'My role & approach',
				'I centralized report entitlements, capabilities, language fallback, and narrative rules in one catalog. I built reusable report components and an eight-region D3 polar chart, connecting backend data with frontend presentation.'
			],
			[
				'PDF generation',
				'I implemented Puppeteer output for dynamic A4 reports containing charts and translated text. Separate browser contexts isolate concurrent print jobs, with error recovery and a browser print fallback.'
			],
			[
				'Self-service reporting',
				'I delivered reporting for client organizations and corrected hierarchy scoping, duplicate counts, and date and folder filters. Verification returned zero mismatches across 2,126 local data comparisons.'
			],
			[
				'Build optimization',
				'By optimizing icon imports, I reduced median local production build time by 22% (184.6 to 144.6 seconds) and processed client modules by 36% (8,939 to 5,710). Each configuration was measured across three macOS builds.'
			],
			[
				'Outcome',
				'Report variants share a catalog and reusable presentation components. Local data comparisons verified the corrected reporting results, and repeatable macOS build measurements documented the effect of the icon import changes.'
			]
		],
		technologies: [
			'Shared catalog + Laravel',
			'Svelte / TypeScript / D3',
			'Puppeteer / A4 output',
			'Local data + build validation'
		]
	}
];

export const certifications = [
	{
		name: 'AWS Certified Cloud Practitioner',
		issuer: 'Amazon Web Services',
		earned: '2023',
		expires: 'December 2026'
	}
];

export const publications = [
	{
		title: 'Conference paper on knowledge acquisition and automated reporting',
		venue: 'WCSE 2018',
		year: '2018'
	}
];
