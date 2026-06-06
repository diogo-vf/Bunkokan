<script lang="ts">
  import { page } from '$app/state';
  import type { PageData } from './$types';

  const pageData = $derived(page.data as PageData);
  const seo = $derived(pageData.seo);
</script>

<svelte:head>
  <title>{seo.title}</title>
  <meta name="description" content={seo.description} />
  <meta name="robots" content="index,follow" />
  <link rel="canonical" href={seo.canonical} />
  <!-- FIXME {@html seo.alternates} -->

  <!-- Open Graph -->
  <meta property="twitter:image" content={seo.image} />
  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:title" content={seo.title} />
  <meta property="twitter:description" content={seo.description} />
  <meta property="og:image" content={seo.image} />
  <meta property="og:title" content={seo.title} />
  <meta property="og:description" content={seo.description} />
  <meta property="og:url" content={`${seo.canonical}`} />

  <!-- Structured Data -->
  {@html `
      \u003Cscript type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "${seo.title}",
        "image": "${seo.image}",
        "description": "${seo.description}",
        "url": "${seo.canonical}"
      }
      \u003C/script>
    `}
</svelte:head>

<div class="flex min-h-screen flex-col">
  <main class="flex-1">Hello World !</main>
</div>
