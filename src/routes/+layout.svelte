<script lang="ts">
	import './layout.css';
	let { children } = $props();
</script>

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
</svelte:head>

<nav class="navbar"><div class="nav-container"><a href="#top" class="nav-logo">MD<span>.</span></a><div class="nav-links"><a href="#expertise">Expertise</a><a href="#case-studies">Work</a><a href="#process">Process</a></div><a class="nav-contact" href="#contact">Contact <span>↗</span></a></div></nav>
{@render children()}
