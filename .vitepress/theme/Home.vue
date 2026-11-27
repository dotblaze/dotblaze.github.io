<script setup>
const features = [
  { symbol: '{ }', title: 'Beautiful routes. Clear intent.', description: 'Resource routes, model binding, form requests, and fluent validation. Keep your controllers focused on what your application does.', link: '/docs/routing', label: 'Explore routing' },
  { symbol: '[ ]', title: 'Meet your new favorite models.', description: 'Eloquent-style models on EF Core. Relationships, fluent queries, factories, and hand-written migrations that feel right at home.', link: '/docs/models', label: 'Explore models' },
  { symbol: '↯', title: 'Bring your interfaces to life.', description: 'Interactive, server-driven components with Livewire-style actions and validation. A little Alpine.js for the finishing touches.', link: '/docs/live', label: 'Discover live components' },
  { symbol: '</>', title: 'Your views. Your familiar syntax.', description: 'Blade templates with C# expressions or Razor views. Add Tailwind CSS and compose something uniquely yours.', link: '/docs/views', label: 'Build your views' },
  { symbol: '⇢', title: 'Behind the scenes. Built in.', description: 'Queues, scheduled tasks, events, mail, and notifications. All the everyday building blocks, working together.', link: '/docs/queues', label: 'Put jobs to work' },
  { symbol: '>_', title: 'A little command-line magic.', description: 'Generate code, run migrations, and explore with Tinker. Test with HTTP helpers and facade fakes. Stay in your flow.', link: '/docs/console', label: 'Meet the CLI' },
];
</script>

<template>
  <div class="landing bg-canvas text-ink antialiased">
    <main>
      <div class="site-frame">
        <section class="hero-section relative grid items-center gap-14 px-6 py-16 sm:px-10 sm:py-24 lg:min-h-[660px] lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:px-12 lg:py-16" aria-labelledby="hero-title">
          <div class="relative min-w-0">
            <p class="eyebrow mb-7"><span class="mr-2 inline-block size-1.5 bg-blaze" aria-hidden="true"></span> THE FULL-STACK FRAMEWORK FOR .NET 10</p>
            <h1 id="hero-title" class="text-[clamp(2.75rem,4.8vw,4.25rem)] leading-[1.08] font-medium tracking-[-.065em]">
              The joy of Laravel.<br>
              <span class="text-blaze">The power of .NET.</span>
            </h1>
            <p class="mt-7 max-w-md text-lg leading-8 text-muted">Familiar conventions. Expressive C#. Everything you need to turn your next big idea into an application you'll love building.</p>
            <div class="mt-9 flex flex-wrap gap-3">
              <a class="button-primary" href="/docs/installation">Start building <span aria-hidden="true">↗</span></a>
              <a class="button-secondary" href="/docs/documentation">Explore the docs <span aria-hidden="true">→</span></a>
            </div>
            <p class="mt-6 font-mono text-[11px] leading-6 text-muted">ASP.NET Core underneath. DotBlaze at your fingertips.</p>
          </div>

          <div class="relative min-w-0 lg:pl-3">
            <div class="mb-4 flex items-center justify-between font-mono text-[10px] tracking-widest text-muted">
              <span>LESS CEREMONY. MORE C#.</span><span aria-hidden="true">01 / DOTBLAZE</span>
            </div>
            <div class="code-window min-w-0 border border-line bg-canvas">
              <div class="flex min-h-12 items-center gap-3 border-b border-line px-5 font-mono text-xs">
                <span class="text-accent" aria-hidden="true">{ }</span>
                <span>PostController.cs</span><span class="ml-auto text-muted">C#</span>
              </div>
              <pre v-pre class="m-0 overflow-x-auto bg-surface px-5 py-7 text-xs leading-7 sm:text-[13px]" tabindex="0" aria-label="C# controller example"><code><span class="syntax-keyword">public async</span> <span class="syntax-type">Task</span>&lt;<span class="syntax-type">IActionResult</span>&gt; <span class="syntax-call">Update</span>(
    <span class="syntax-type">Post</span> post, <span class="syntax-type">PostRequest</span> request)
{
    <span class="syntax-keyword">await</span> <span class="syntax-call">Authorize</span>(<span class="syntax-string">"update"</span>, post);

    <span class="syntax-keyword">await</span> post.<span class="syntax-call">Update</span>(<span class="syntax-keyword">new</span> {
        request.Title,
        request.Body
    });

    <span class="syntax-keyword">return</span> <span class="syntax-call">RedirectRoute</span>(<span class="syntax-string">"posts.show"</span>,
        <span class="syntax-keyword">new</span> { post = post.Id });
}</code></pre>
              <div class="flex items-center gap-2 border-t border-line px-5 py-4 text-[11px] text-muted"><span class="text-accent" aria-hidden="true">✓</span> Route binding. Validation. Authorization.</div>
            </div>
          </div>
        </section>

        <div class="foundation-strip border-y border-line">
          <p class="px-6 py-6 font-mono text-[11px] leading-5 tracking-wide text-muted sm:px-10">A FAMILIAR<br>FOUNDATION</p>
          <ul class="grid list-none grid-cols-2 p-0 sm:grid-cols-4" aria-label="Technology foundations">
            <li><span class="foundation-symbol" aria-hidden="true">.NET</span>ASP.NET Core</li>
            <li><span class="foundation-symbol" aria-hidden="true">[ ]</span>EF Core</li>
            <li><span class="foundation-symbol" aria-hidden="true">≈</span>Tailwind CSS</li>
            <li><span class="foundation-symbol" aria-hidden="true">/&gt;</span>Alpine.js</li>
          </ul>
        </div>
      </div>

      <section id="features" class="site-frame scroll-mt-20 px-6 py-20 sm:px-10 sm:py-28 lg:px-12" aria-labelledby="features-title">
        <p class="eyebrow mb-5">FAMILIAR BY DESIGN</p>
        <div class="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="features-title" class="section-title">Less wiring.<br>More creating.</h2>
          <p class="max-w-md leading-8 text-muted">Great ideas deserve a great starting point. The pieces of a full-stack application, brought together with conventions and APIs that feel at home in C#.</p>
        </div>
        <div class="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="(feature, index) in features" :key="feature.link" class="feature-card flex flex-col items-start bg-canvas p-7 lg:p-8">
            <div class="mb-8 flex w-full items-center justify-between">
              <span class="font-mono text-2xl text-accent" aria-hidden="true">{{ feature.symbol }}</span>
              <span class="font-mono text-[10px] text-muted" aria-hidden="true">0{{ index + 1 }}</span>
            </div>
            <h3 class="max-w-[240px] text-xl leading-7 font-medium tracking-tight">{{ feature.title }}</h3>
            <p class="mt-4 mb-6 text-sm leading-7 text-muted">{{ feature.description }}</p>
            <a class="mt-auto inline-flex min-h-10 items-center gap-3 text-sm font-medium text-accent underline-offset-4 hover:underline" :href="feature.link">{{ feature.label }} <span aria-hidden="true">→</span></a>
          </article>
        </div>
      </section>

      <section class="site-frame grid items-center gap-12 border-y border-line bg-surface px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-2 lg:gap-20 lg:px-12" aria-labelledby="conventions-title">
        <div>
          <p class="eyebrow mb-5">A PLACE FOR EVERYTHING</p>
          <h2 id="conventions-title" class="section-title mb-7">Feels like home.<br>Works like .NET.</h2>
          <p class="mb-5 leading-8 text-muted">Controllers in <code class="text-sm text-ink">app/Http</code>. Views in <code class="text-sm text-ink">resources/views</code>. Migrations in <code class="text-sm text-ink">database/migrations</code>. Spend less time deciding where things go.</p>
          <p class="mb-6 leading-8 text-muted">ASP.NET Core handles the heavy lifting. Use DotBlaze facades or inject the same services through constructors. Familiar on the surface. .NET at the core.</p>
          <a class="inline-flex min-h-11 items-center gap-3 text-sm font-medium text-accent hover:underline" href="/docs/structure">Take a tour of the structure <span aria-hidden="true">→</span></a>
        </div>
        <div class="min-w-0 border border-line bg-canvas font-mono text-[13px]" aria-label="Example application directory structure">
          <div class="flex items-center gap-3 border-b border-line p-5"><img src="/assets/logo-icon.svg" width="24" height="24" alt="" loading="lazy">your-next-idea/<span class="ml-auto text-[10px] text-muted">EXPLORER</span></div>
          <ul class="list-none space-y-5 p-6 sm:p-8">
            <li><span class="text-accent" aria-hidden="true">▾ </span>app/
              <ul class="mt-4 ml-2 list-none space-y-3 border-l border-line pl-6 text-muted">
                <li>Http/Controllers/</li><li>Models/</li><li class="text-accent">Live/</li>
              </ul>
            </li>
            <li><span class="text-muted" aria-hidden="true">▸ </span>config/</li>
            <li><span class="text-muted" aria-hidden="true">▸ </span>database/</li>
            <li><span class="text-muted" aria-hidden="true">▸ </span>resources/views/</li>
            <li><span class="text-muted" aria-hidden="true">▸ </span>routes/</li>
          </ul>
          <p class="border-t border-line px-6 py-4 text-[11px] text-muted">Good conventions. A little less guesswork.</p>
        </div>
      </section>

      <section id="get-started" class="site-frame grid scroll-mt-20 items-center gap-12 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-2 lg:gap-20 lg:px-12" aria-labelledby="start-title">
        <div>
          <p class="eyebrow mb-5">FROM IDEA TO APPLICATION</p>
          <h2 id="start-title" class="section-title">Your next idea<br><span class="text-blaze">starts here.</span></h2>
          <p class="my-7 max-w-md leading-8 text-muted">Bring the .NET 10 SDK, Node.js, and an idea. We'll walk you through building the packages from source and setting up your template and CLI.</p>
          <a class="button-primary" href="/docs/installation">Let's build something <span aria-hidden="true">↗</span></a>
          <p class="mt-6 max-w-sm text-xs leading-6 text-muted">Already installed the CLI and template? You're just a few commands away.</p>
        </div>
        <div class="terminal min-w-0 overflow-hidden border border-[#343438] bg-[#18181b] text-[#f4f4f5]">
          <div class="flex min-h-12 items-center gap-3 border-b border-[#343438] px-6 font-mono text-xs text-[#a1a1aa]"><span class="text-[#ff7166]" aria-hidden="true">&gt;_</span>Your first application<span class="ml-auto text-[10px]">TERMINAL</span></div>
          <pre class="m-0 overflow-x-auto p-6 text-xs leading-7 sm:p-8 sm:text-sm" tabindex="0" aria-label="Commands to create an application after installing the CLI and template"><code><span class="text-[#a1a1aa]"># Create something great</span>
dotblaze new Blog
cd Blog

<span class="text-[#a1a1aa]"># Make it yours</span>
dotblaze make:auth
dotblaze migrate

<span class="text-[#a1a1aa]"># Bring it to life</span>
npm install
npm run build
<span class="text-[#ff7166]">dotblaze serve</span></code></pre>
        </div>
      </section>
    </main>

    <footer class="site-frame flex flex-col gap-8 border-t border-line px-6 py-10 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-12">
      <div>
        <a class="inline-flex items-center gap-2.5 text-xl font-semibold tracking-tight" href="/" aria-label="DotBlaze home">
          <img src="/assets/logo-icon.svg" width="30" height="30" alt="" loading="lazy">
          <span>DotBlaze</span>
        </a>
        <p class="mt-4 text-xs leading-6 text-muted">Built on ASP.NET Core. Inspired by Laravel.<br>Created by <a class="underline underline-offset-4 hover:text-accent" href="https://github.com/mohali-id">Moh Ali</a>.</p>
      </div>
      <nav class="flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted" aria-label="Footer navigation">
        <a class="py-3 hover:text-accent" href="/docs/installation">Documentation ↗</a>
        <a class="py-3 hover:text-accent" href="/docs/contributions">Contribute ↗</a>
        <a class="py-3 hover:text-accent" href="/docs/compare-with-laravel">Compare with Laravel ↗</a>
      </nav>
    </footer>
  </div>
</template>
