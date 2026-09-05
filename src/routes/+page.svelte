<script lang="ts">
	import { personalInfo } from '$lib/data/portfolio';
	import { base } from '$app/paths';

	const capabilities = [
		['Modernization', 'Move established applications forward in deliberate, low-risk increments while production stays reliable.'],
		['Service design', 'Shape Laravel services and APIs around clear domain boundaries that are easier to change and test.'],
		['Frontend architecture', 'Build SvelteKit component systems that keep growing products coherent instead of page-specific.'],
		['Reporting systems', 'Turn complex operational data into dynamic reports that support better decisions.'],
		['Security & access', 'Design authentication and authorization flows that make the safe path the normal path.'],
		['Production operations', 'Deploy and debug AWS/Linux applications with an eye on predictability, performance, and recovery.'],
		['Engineering workflow', 'Improve documentation, developer tooling, reviews, and release practices so teams can move with confidence.'],
		['Technical leadership', 'Break ambiguous work into useful milestones, clarify decisions, and help teammates grow through collaboration.']
	];

	const interests = [
		['01', 'Legacy systems', 'Planning incremental modernization while keeping production stable.'],
		['02', 'Architecture', 'Designing maintainable systems that accommodate new requirements.'],
		['03', 'Technical debt', 'Reducing complexity without sacrificing delivery speed.'],
		['04', 'Developer experience', 'Improving tooling, workflows, and documentation.'],
		['05', 'UI architecture', 'Building reusable component systems instead of page-specific code.'],
		['06', 'Business logic', 'Separating domain logic into maintainable services.'],
		['07', 'Team growth', 'Helping developers improve through code reviews and mentoring.'],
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
	<title>{personalInfo.name} — Senior Full Stack Developer</title>
	<meta name="description" content="Engineering portfolio of Monique Dejarlo, Senior Full Stack Developer and Technical Lead." />
</svelte:head>

<main>
	<section class="hero" id="top">
		<div class="container hero-grid">
			<div class="hero-copy">
				<p class="eyebrow"><span></span> Monique Dejarlo · Senior Full Stack Web Developer</p>
				<h1>Software that holds up <em>after</em> it ships.</h1>
				<p class="lede">I’m Monique, a full stack developer with 7+ years of experience. I build assessment platforms with SvelteKit, Laravel, and TypeScript, with technical lead responsibilities spanning architecture, client requirements, code reviews, and delivery.</p>
				<div class="actions">
					<a class="button primary" href="#case-studies">View projects <span>↗</span></a>
					<a class="button" href={`${base}/Monique_Dejarlo_Resume.pdf`} download>Download CV</a>
					<a class="text-link" href={personalInfo.social.github} target="_blank" rel="noreferrer">GitHub ↗</a>
				</div>
			</div>
			<div class="terminal" aria-label="Engineering principles">
				<div class="terminal-bar"><span></span><span></span><span></span><small>engineering-principles.ts</small></div>
				<pre><code><i>const</i> approach = &#123;
  <b>ownership</b>: <s>'end to end'</s>,
  <b>quality</b>: <s>'a delivery concern'</s>,
  <b>architecture</b>: <s>'made to evolve'</s>,
  <b>default</b>: <s>'improve before rewrite'</s>
&#125;;</code></pre>
				<div class="terminal-foot">● System design in progress</div>
			</div>
		</div>
		<div class="hero-rule container"><span>Scroll to explore</span><div></div><span>01 — 06</span></div>
	</section>

	<section class="section about" id="about">
		<div class="container split">
			<p class="section-label">01 / Approach</p>
			<div>
				<h2>Build for the change<br />that has not arrived yet.</h2>
				<p>At People Dynamics, I progressed from Web Developer to Senior Full Stack Web Developer. My work on a business-critical assessment platform spans two stages: restructuring the original PHP application, then rebuilding it with SvelteKit and Laravel.</p>
				<p>As one of two core developers in the rebuild, I established much of the frontend architecture and implemented features across both application layers. I remained the project’s technical point person as the team expanded, translating international client requirements, reviewing code, and guiding developers through implementation decisions.</p>
			</div>
		</div>
	</section>

	<section class="section tinted" id="expertise">
		<div class="container">
			<div class="heading"><p class="section-label">02 / Engineering expertise</p><h2>Capabilities with a<br />practical outcome.</h2></div>
			<div class="capability-grid">
				{#each capabilities as [title, description], i}
					<article class="capability"><span>0{i + 1}</span><h3>{title}</h3><p>{description}</p><div class="corner">↗</div></article>
				{/each}
			</div>
		</div>
	</section>

	<section class="section" id="interests">
		<div class="container"><div class="heading wide"><p class="section-label">03 / Things I enjoy solving</p><h2>The engineering work<br />behind the interface.</h2><p>Technologies are tools. The interesting work is in the constraints, decisions, and systems they support.</p></div>
			<div class="interest-list">{#each interests as [number, title, description]}<article><span>{number}</span><h3>{title}</h3><p>{description}</p><b>↗</b></article>{/each}</div>
		</div>
	</section>

	<section class="section highlights" id="highlights"><div class="container"><p class="section-label">04 / Engineering highlights</p><div class="highlight-grid"><article class="feature primary-feature"><span>Platform evolution</span><h2>Modernizing enterprise software without losing momentum.</h2><p>One of two core developers in a roughly 7–8 month assessment platform rebuild, with ownership spanning SvelteKit architecture, full-stack features, and technical direction.</p><div class="architecture"><span>Legacy platform</span><i>→</i><span>Service layer</span><i>→</i><span>Composable UI</span></div></article><div class="feature-stack"><article class="feature"><span>Reporting</span><h3>Designed dynamic reporting systems</h3><p>Combined DISC/EI narrative rules, localization, custom D3 charts, and reusable report components across multiple report products.</p></article><article class="feature"><span>Delivery</span><h3>Improved release confidence</h3><p>Translated client requirements, coordinated monthly releases, reviewed code, and supported developers as the team expanded.</p></article></div></div></div></section>

	<section class="section tinted" id="case-studies"><div class="container"><div class="heading"><p class="section-label">05 / Case studies</p><h2>Complex work,<br />explained clearly.</h2></div><div class="case-grid">
		<article class="case"><div class="case-top"><span>01 — Assessment platform modernization</span><b>Two stages of evolution</b></div><h3>Replacing architecture while preserving business behavior.</h3><div class="case-columns"><div><h4>Context</h4><p>A behavioral assessment platform supports candidates, administrators, and international clients. Mature business rules span scoring, reporting, access management, localization, and client-specific workflows.</p></div><div><h4>My ownership</h4><p>One of two core developers working with a project manager, I established much of the SvelteKit application structure, routing, and SvelteKit/Laravel session handling. I delivered frontend and backend features during the roughly 7–8 month rebuild.</p></div><div><h4>Decision &amp; trade-off</h4><p>We first reorganized the PHP application using controllers and AJAX, then rebuilt with SvelteKit and Laravel. Reusable architecture had to preserve established scoring and client behavior, even where a cleaner redesign was tempting.</p></div><div><h4>Workflow complexity</h4><p>Approximately 130 assessment questions are served in batches of five. Answers must persist correctly as the application determines and retrieves subsequent sets through completion.</p></div><div><h4>Technical direction</h4><p>I translated client requirements, reviewed code, guided developers, and coordinated monthly releases. Production work included AWS environments, HTTPS, reverse proxies, and automated deployment workflows.</p></div><div><h4>Outcome</h4><p>Clearer application boundaries and reusable authentication, forms, APIs, and reporting structures replaced tightly coupled patterns. The client continued using the product and requesting new capabilities as the team expanded.</p></div></div><div class="diagram"><span>SvelteKit / TypeScript</span><i>→</i><span>Session handling + REST APIs</span><i>→</i><span>Laravel / PHP</span><i>→</i><span>SQL persistence</span></div><footer>Due to confidentiality agreements, source code and application screenshots cannot be shared.</footer></article>
		<article class="case"><div class="case-top"><span>02 — Assessment reporting &amp; narratives</span><b>Multiple report products</b></div><h3>Reusable reporting for complex combinations of results.</h3><div class="case-columns"><div><h4>Context</h4><p>Report products combine DISC styles, Emotional Intelligence results, conditional narratives, language, and candidate metadata. Narrative selection can depend on several score dimensions together.</p></div><div><h4>My ownership</h4><p>I worked across backend narrative retrieval and frontend presentation: TypeScript structures, safe access to optional narrative fields, reusable components, conditional sections, and translated-content administration.</p></div><div><h4>Architectural decision</h4><p>Explicit report capabilities identify the narrative families each product needs. Shared selection logic and typed helpers reduce repeated conditionals and assumptions about dynamic content.</p></div><div><h4>Custom D3 visualization</h4><p>I built a domain-specific polar chart with eight DISC regions, custom geometry, positioned labels, and plotted scores. The added implementation complexity gave us precise control over the assessment visualization.</p></div><div><h4>Localization &amp; PDF</h4><p>I developed interfaces for managing source and translated narratives as structured data. I evaluated frontend and backend PDF approaches for preserving HTML/CSS layouts with dynamic narratives, charts, and A4 pagination.</p></div><div><h4>Outcome</h4><p>Reusable components, clearer capabilities, and safer retrieval reduced special-case report logic. New variants can share a reporting foundation rather than becoming independent implementations.</p></div></div><div class="diagram"><span>Scores + report capabilities</span><i>→</i><span>Localized narratives</span><i>→</i><span>Typed components + D3</span><i>→</i><span>A4 report output</span></div><footer>Due to confidentiality agreements, source code and application screenshots cannot be shared.</footer></article>
	</div></div></section>

	<section class="section" id="leadership"><div class="container split"><p class="section-label">06 / Technical leadership</p><div><h2>Raise the engineering bar<br />without slowing people down.</h2><div class="leadership-grid"><p><b>Technical planning</b>Turn ambiguous work into milestones that reveal risk early.</p><p><b>Code review</b>Use reviews to improve shared understanding, not just merge code.</p><p><b>Documentation</b>Capture context and decisions so knowledge survives the sprint.</p><p><b>Collaboration</b>Work closely with QA and product to make quality visible before release.</p></div></div></div></section>

	<section class="section lifecycle" id="process"><div class="container"><div class="heading"><p class="section-label">How I build software</p><h2>A lifecycle designed for<br />continuous improvement.</h2></div><ol>{#each lifecycle as [title, description], i}<li><span>{String(i + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{description}</p></div>{#if i < lifecycle.length - 1}<i>↓</i>{/if}</li>{/each}</ol></div></section>

	<section class="contact" id="contact"><div class="container"><p class="section-label">Start a conversation</p><h2>Have a complicated<br />problem worth solving?</h2><a href="mailto:{personalInfo.email}">Let’s talk <span>↗</span></a><div class="contact-meta"><span>{personalInfo.location}</span><a href={personalInfo.social.github} target="_blank" rel="noreferrer">GitHub</a><a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></div></section>
</main>
