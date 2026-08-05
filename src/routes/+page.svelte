<script lang="ts">
	import { personalInfo } from '$lib/data/portfolio';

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
	<meta name="description" content="Engineering portfolio of Jessawin Dejarlo, Senior Full Stack Developer and Technical Lead." />
</svelte:head>

<main>
	<section class="hero" id="top">
		<div class="container hero-grid">
			<div class="hero-copy">
				<p class="eyebrow"><span></span> Senior Full Stack Developer / Technical Lead</p>
				<h1>Software that holds up <em>after</em> it ships.</h1>
				<p class="lede">I design maintainable web applications, modernize the systems teams already depend on, and turn complex business problems into software built for the long term.</p>
				<div class="actions">
					<a class="button primary" href="#case-studies">View projects <span>↗</span></a>
					<a class="button" href="#about">About me</a>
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
				<p>I prefer systems with understandable boundaries, honest trade-offs, and enough structure to stay useful as requirements shift. Good engineering is not a dramatic rewrite—it is steady improvement while the business keeps moving.</p>
				<p>My work balances delivery with code quality: documenting decisions, reviewing thoughtfully, and helping teammates make the next change with more confidence than the last.</p>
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

	<section class="section highlights" id="highlights"><div class="container"><p class="section-label">04 / Engineering highlights</p><div class="highlight-grid"><article class="feature primary-feature"><span>Platform evolution</span><h2>Modernizing enterprise software without losing momentum.</h2><p>Led practical modernization work across a legacy platform—improving structure, maintainability, and the team’s ability to deliver larger features.</p><div class="architecture"><span>Legacy platform</span><i>→</i><span>Service layer</span><i>→</i><span>Composable UI</span></div></article><div class="feature-stack"><article class="feature"><span>Reporting</span><h3>Designed dynamic reporting systems</h3><p>Made complex data easier to use for operational teams.</p></article><article class="feature"><span>Delivery</span><h3>Improved release confidence</h3><p>Collaborated with QA to make quality a shared engineering practice.</p></article></div></div></div></section>

	<section class="section tinted" id="case-studies"><div class="container"><div class="heading"><p class="section-label">05 / Case studies</p><h2>Complex work,<br />explained clearly.</h2></div><div class="case-grid">
		<article class="case"><div class="case-top"><span>01 — Enterprise modernization</span><b>2023 — present</b></div><h3>Making a legacy platform easier to extend.</h3><div class="case-columns"><div><h4>Problem</h4><p>A business-critical application needed new capability without the risk and downtime of a full replacement.</p></div><div><h4>Ownership</h4><p>Planned incremental work, designed frontend patterns, refactored business logic, and worked across development and QA.</p></div><div><h4>Architecture</h4><p>Clear services, reusable UI patterns, and APIs that allow modules to evolve independently.</p></div></div><div class="diagram"><span>Users</span><i>→</i><span>Composable UI</span><i>→</i><span>Domain services</span><i>→</i><span>Existing data</span></div><footer>Due to confidentiality agreements, source code and application screenshots cannot be shared.</footer></article>
		<article class="case"><div class="case-top"><span>02 — Reporting systems</span><b>Product delivery</b></div><h3>Turning operational data into useful decisions.</h3><div class="case-columns"><div><h4>Problem</h4><p>Reporting needs spanned changing filters, complex business rules, and stakeholders with different operational questions.</p></div><div><h4>Challenges</h4><p>Keep the interface understandable while separating report logic from presentation and protecting performance.</p></div><div><h4>Outcome</h4><p>A more maintainable reporting foundation that can accommodate new views without rebuilding the workflow.</p></div></div><div class="diagram"><span>Inputs</span><i>→</i><span>Query services</span><i>→</i><span>Report model</span><i>→</i><span>Decisions</span></div><footer>Due to confidentiality agreements, source code and application screenshots cannot be shared.</footer></article>
	</div></div></section>

	<section class="section" id="leadership"><div class="container split"><p class="section-label">06 / Technical leadership</p><div><h2>Raise the engineering bar<br />without slowing people down.</h2><div class="leadership-grid"><p><b>Technical planning</b>Turn ambiguous work into milestones that reveal risk early.</p><p><b>Code review</b>Use reviews to improve shared understanding, not just merge code.</p><p><b>Documentation</b>Capture context and decisions so knowledge survives the sprint.</p><p><b>Collaboration</b>Work closely with QA and product to make quality visible before release.</p></div></div></div></section>

	<section class="section lifecycle" id="process"><div class="container"><div class="heading"><p class="section-label">How I build software</p><h2>A lifecycle designed for<br />continuous improvement.</h2></div><ol>{#each lifecycle as [title, description], i}<li><span>{String(i + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{description}</p></div>{#if i < lifecycle.length - 1}<i>↓</i>{/if}</li>{/each}</ol></div></section>

	<section class="contact" id="contact"><div class="container"><p class="section-label">Start a conversation</p><h2>Have a complicated<br />problem worth solving?</h2><a href="mailto:{personalInfo.email}">Let’s talk <span>↗</span></a><div class="contact-meta"><span>{personalInfo.location}</span><a href={personalInfo.social.github} target="_blank" rel="noreferrer">GitHub</a><a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div></div></section>
</main>
