<script lang="ts">
	import {
		personalInfo,
		resumes,
		skills,
		experience,
		education,
		projects,
		certifications,
		publications
	} from '$lib/data/portfolio';
	import { asset } from '$app/paths';

	const capabilities = [
		[
			'Modernization',
			'Move established applications forward in deliberate, low-risk increments while production stays reliable.'
		],
		[
			'Backend engineering',
			'Implement Laravel features, REST API integrations, and transactional data changes.'
		],
		[
			'Frontend architecture',
			'Build SvelteKit component systems that keep growing products coherent instead of page-specific.'
		],
		[
			'Reporting systems',
			'Turn complex operational data into dynamic reports that support better decisions.'
		],
		[
			'Security & access',
			'Design authentication and authorization flows that make the safe path the normal path.'
		],
		[
			'Production operations',
			'Configure SvelteKit SSR builds and Node.js under PM2, and troubleshoot AWS hosting and reverse proxies.'
		],
		[
			'Engineering workflow',
			'Improve documentation, developer tooling, reviews, and release practices so teams can move with confidence.'
		],
		[
			'Technical leadership',
			'Break ambiguous work into useful milestones, clarify decisions, and help teammates grow through collaboration.'
		]
	];

	const interests = [
		['01', 'Legacy systems', 'Planning incremental modernization while keeping production stable.'],
		['02', 'Architecture', 'Designing maintainable systems that accommodate new requirements.'],
		['03', 'Technical debt', 'Reducing complexity without sacrificing delivery speed.'],
		['04', 'Developer experience', 'Improving tooling, workflows, and documentation.'],
		['05', 'UI architecture', 'Building reusable component systems instead of page-specific code.'],
		['06', 'Business logic', 'Separating domain logic into maintainable services.'],
		[
			'07',
			'Shared engineering practice',
			'Clarifying implementation decisions through code review and documentation.'
		],
		['08', 'Performance', 'Finding bottlenecks before users notice them.']
	];

	const lifecycle = [
		['Discovery', 'Understand the operational problem before deciding on a solution.'],
		['Requirements', 'Make success criteria, constraints, and trade-offs explicit.'],
		['Architecture', 'Choose boundaries that make the next change less expensive.'],
		['Planning', 'Break delivery into milestones with useful feedback points.'],
		['Implementation', 'Build small, reviewable changes around clear responsibilities.'],
		['Testing', 'Verify behavior at the boundaries where failure has real impact.'],
		['Refactoring', 'Improve the codebase while context is fresh and risk is visible.'],
		['Deployment', 'Make releases repeatable, observable, and easy to recover.'],
		['Monitoring', 'Use production signals to guide continuous improvement.']
	];
</script>

<svelte:head>
	<title>{personalInfo.name} — {personalInfo.title}</title>
	<meta name="description" content={personalInfo.metaDescription} />
	<link rel="canonical" href={personalInfo.url} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={`${personalInfo.name} | Engineering Portfolio`} />
	<meta property="og:title" content={`${personalInfo.name} — ${personalInfo.title}`} />
	<meta property="og:description" content={personalInfo.metaDescription} />
	<meta property="og:url" content={personalInfo.url} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={`${personalInfo.name} — ${personalInfo.title}`} />
	<meta name="twitter:description" content={personalInfo.metaDescription} />
</svelte:head>

<main>
	<section class="hero" id="top">
		<div class="container hero-grid">
			<div class="hero-copy">
				<p class="eyebrow"><span></span> {personalInfo.name} · {personalInfo.title}</p>
				<h1>Software that holds up <em>after</em> it ships.</h1>
				<p class="lede">{personalInfo.summary}</p>
				<div class="actions">
					<a class="button primary" href="#case-studies">View projects</a>
					<a class="button" href={asset(`/${resumes[0].file}`)} download
						>Download Senior IC resume</a
					>
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- Absolute external URL from portfolio data. -->
					<a class="text-link" href={personalInfo.social.github} target="_blank" rel="noreferrer"
						>GitHub ↗</a
					>
				</div>
			</div>
			<div class="terminal" aria-label="Engineering principles">
				<div class="terminal-bar">
					<span></span><span></span><span></span><small>engineering-principles.ts</small>
				</div>
				<pre><code
						><i>const</i> approach = &#123;
  <b>ownership</b>: <s>'end to end'</s>,
  <b>quality</b>: <s>'a delivery concern'</s>,
  <b>architecture</b>: <s>'made to evolve'</s>,
  <b>default</b>: <s>'improve before rewrite'</s>
&#125;;</code
					></pre>
				<div class="terminal-foot">Architecture · implementation · production support</div>
			</div>
		</div>
		<div class="hero-rule container">
			<span>Scroll to explore</span>
			<div></div>
			<span>01 — 07</span>
		</div>
	</section>

	<section class="section about" id="about">
		<div class="container split">
			<p class="section-label">01 / Approach</p>
			<div>
				<h2>Build for the change<br />that has not arrived yet.</h2>
				<p>
					At People Dynamics, I progressed from Web Developer to Senior Full Stack Web Developer. My
					work spans two stages of assessment application modernization: reorganizing PHP
					controllers and JavaScript/AJAX communication, then co-leading a SvelteKit and Laravel
					rebuild as one of two core developers.
				</p>
				<p>
					I established the frontend architecture and continue to work across backend features,
					authentication, reporting, and production support. I favor reusable patterns and explicit
					access rules that make complex behavior easier to maintain. Technical direction, code
					review, and collaboration with QA and the project manager remain part of my hands-on
					engineering work.
				</p>
				<p>
					I’m interested in senior, principal, specialist, and architectural individual contributor
					roles where I can own complex technical initiatives and contribute through implementation
					and technical direction.
				</p>
			</div>
		</div>
	</section>

	<section class="section tinted" id="expertise">
		<div class="container">
			<div class="heading">
				<p class="section-label">02 / Engineering expertise</p>
				<h2>Capabilities with a<br />practical outcome.</h2>
			</div>
			<div class="capability-grid">
				{#each capabilities as [title, description], i (title)}
					<article class="capability">
						<span>0{i + 1}</span>
						<h3>{title}</h3>
						<p>{description}</p>
						<div class="corner">↗</div>
					</article>
				{/each}
			</div>
			<div class="skill-grid" aria-label="Technical skills">
				{#each skills as skill (skill.category)}
					<article>
						<h3>{skill.category}</h3>
						<ul>
							{#each skill.items as item (item)}<li>{item}</li>{/each}
						</ul>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<section class="section" id="interests">
		<div class="container">
			<div class="heading wide">
				<p class="section-label">03 / Things I enjoy solving</p>
				<h2>The engineering work<br />behind the interface.</h2>
				<p>
					Technologies are tools. The interesting work is in the constraints, decisions, and systems
					they support.
				</p>
			</div>
			<div class="interest-list">
				{#each interests as [number, title, description] (number)}<article>
						<span>{number}</span>
						<h3>{title}</h3>
						<p>{description}</p>
						<b>↗</b>
					</article>{/each}
			</div>
		</div>
	</section>

	<section class="section highlights" id="highlights">
		<div class="container">
			<p class="section-label">04 / Engineering highlights</p>
			<div class="highlight-grid">
				<article class="feature primary-feature">
					<span>Platform evolution</span>
					<h2>Modernizing enterprise software without losing momentum.</h2>
					<p>
						Co-led a two-developer assessment platform rebuild over roughly eight months. I
						established the SvelteKit frontend foundation and delivered Laravel features while
						preserving assessment and reporting behavior.
					</p>
					<div class="architecture">
						<span>Legacy platform</span><i>→</i><span>Service layer</span><i>→</i><span
							>Composable UI</span
						>
					</div>
				</article>
				<div class="feature-stack">
					<article class="feature">
						<span>Reporting</span>
						<h3>Designed dynamic reporting systems</h3>
						<p>
							Combined DISC/EI narrative rules, localization, custom D3 charts, and reusable report
							components across multiple report products.
						</p>
					</article>
					<article class="feature">
						<span>Delivery</span>
						<h3>Improved release confidence</h3>
						<p>
							Established regression coverage for access and assessment flows, assessed staging
							compatibility, and coordinated monthly release readiness with QA and the project
							manager.
						</p>
					</article>
				</div>
			</div>
		</div>
	</section>

	<section class="section tinted" id="case-studies">
		<div class="container">
			<div class="heading">
				<p class="section-label">05 / Case studies</p>
				<h2>Complex work,<br />explained clearly.</h2>
			</div>
			<div class="case-grid">
				{#each projects as project, i (project.title)}
					<article class="case">
						<div class="case-top">
							<span>{String(i + 1).padStart(2, '0')} — {project.title}</span><b>{project.scope}</b>
						</div>
						<h3>{project.headline}</h3>
						<div class="case-columns">
							{#each project.sections as [title, description] (title)}<div>
									<h4>{title}</h4>
									<p>{description}</p>
								</div>{/each}
						</div>
						<div class="diagram" aria-label="Technologies and engineering approach">
							{#each project.technologies as technology, index (technology)}{#if index > 0}<i
										aria-hidden="true">→</i
									>{/if}<span>{technology}</span>{/each}
						</div>
						<footer>
							Proprietary work is described at an architectural level; source code and application
							screenshots are not shared.
						</footer>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<section class="section" id="leadership">
		<div class="container split">
			<p class="section-label">06 / Technical leadership</p>
			<div>
				<h2>Raise the engineering bar<br />without slowing people down.</h2>
				<p>
					My Team Lead designation dates from late 2025. I continue to implement features and
					resolve complex issues while providing technical direction across development, QA, and
					release coordination.
				</p>
				<div class="leadership-grid">
					<p>
						<b>Technical planning</b>Clarify client requirements, break down work, and guide
						architectural and implementation decisions.
					</p>
					<p>
						<b>Code review</b>Review changes and guide developers through architecture and debugging
						walkthroughs.
					</p>
					<p>
						<b>Documentation</b>Document local and Docker setup, branching conventions, and release
						procedures.
					</p>
					<p>
						<b>Release readiness</b>Check staging compatibility, backport fixes to development, and
						coordinate monthly releases with QA and the project manager.
					</p>
				</div>
			</div>
		</div>
	</section>

	<section class="section tinted" id="experience">
		<div class="container split">
			<p class="section-label">07 / Experience &amp; credentials</p>
			<div>
				<h2>Engineering through<br />each stage of the product.</h2>
				<div class="experience-list">
					{#each experience as role (role.title)}<article>
							<p class="role-period">{role.period}</p>
							<h3>{role.title}</h3>
							<p class="role-company">{role.company}</p>
							{#if role.designation}<p>{role.designation}</p>{/if}
							<p>{role.description}</p>
							{#if role.achievements.length}<ul>
									{#each role.achievements as achievement (achievement)}<li>
											{achievement}
										</li>{/each}
								</ul>{/if}
						</article>{/each}
				</div>
				<div class="credentials">
					{#each education as item (item.degree)}<article>
							<h3>{item.degree}</h3>
							<p>{item.school} · {item.period}</p>
						</article>{/each}
					{#each certifications as credential (credential.name)}<article>
							<h3>{credential.name}</h3>
							<p>{credential.issuer} · Earned {credential.earned} · Expires {credential.expires}</p>
						</article>{/each}
					{#each publications as publication (publication.title)}<article>
							<h3>{publication.venue}</h3>
							<p>Co-authored a {publication.title.toLowerCase()} ({publication.year}).</p>
						</article>{/each}
				</div>
				<div class="resume-options">
					<h3>Choose a resume</h3>
					{#each resumes as resume (resume.file)}<article>
							<a class="button" href={asset(`/${resume.file}`)} download>Download {resume.label}</a>
							<p>{resume.description}</p>
						</article>{/each}
				</div>
			</div>
		</div>
	</section>

	<section class="section lifecycle" id="process">
		<div class="container">
			<div class="heading">
				<p class="section-label">How I build software</p>
				<h2>A lifecycle designed for<br />continuous improvement.</h2>
			</div>
			<ol>
				{#each lifecycle as [title, description], i (title)}<li>
						<span>{String(i + 1).padStart(2, '0')}</span>
						<div>
							<h3>{title}</h3>
							<p>{description}</p>
						</div>
						{#if i < lifecycle.length - 1}<i>↓</i>{/if}
					</li>{/each}
			</ol>
		</div>
	</section>

	<section class="contact" id="contact">
		<div class="container">
			<p class="section-label">Start a conversation</p>
			<h2>Have a complicated<br />problem worth solving?</h2>
			<a href="mailto:{personalInfo.email}">Let’s talk <span>↗</span></a>
			<div class="contact-meta">
				<span>{personalInfo.location}</span>
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- Absolute external URL from portfolio data. -->
				<a href={personalInfo.social.github} target="_blank" rel="noreferrer">GitHub</a>
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- Absolute external URL from portfolio data. -->
				<a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
			</div>
		</div>
	</section>
</main>
