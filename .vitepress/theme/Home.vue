<script setup>
const features = [
  { symbol: '{ }', title: 'Expressive from route to response', description: 'Resource routes, model binding, form requests, and fluent validation. Keep your controllers focused on what the application does.', link: '/docs/routing', label: 'Explore routing' },
  { symbol: '[ ]', title: 'Models that speak your language', description: 'Eloquent-style models on EF Core, with relationships, fluent queries, factories, and hand-written migrations.', link: '/docs/models', label: 'Meet your models' },
  { symbol: '↯', title: 'Live interfaces, written in C#', description: 'Build interactive, server-driven components with Livewire-style actions and validation. Use Alpine.js for the little browser interactions.', link: '/docs/live', label: 'Discover live components' },
  { symbol: '</>', title: 'Your views. Your familiar syntax.', description: 'Choose Blade templates with C# expressions or Razor views. Style them with Tailwind CSS and compose reusable UI.', link: '/docs/views', label: 'Build your views' },
  { symbol: '⇢', title: 'The work behind the request', description: 'Queues, scheduled tasks, events, mail, and notifications. The everyday building blocks are already part of the framework.', link: '/docs/queues', label: 'Put jobs to work' },
  { symbol: '>_', title: 'A CLI that knows your application', description: 'Generate code, run migrations, and work in the Tinker console. Test your application with HTTP helpers and facade fakes.', link: '/docs/console', label: 'Open the toolbox' },
];
</script>

<template>
  <div class="landing min-h-screen bg-canvas text-ink antialiased [color-scheme:dark]">
    <a class="absolute top-3 left-3 z-50 -translate-y-24 rounded bg-ink px-4 py-3 text-canvas focus:translate-y-0" href="#main">Skip to content</a>

    <header class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-5 sm:px-8 sm:py-7">
      <a class="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight" href="/" aria-label="DotBlaze home">
        <img src="/assets/logo-icon.svg" width="34" height="34" alt="">
        <span>Dot<span class="text-blaze">Blaze</span></span>
      </a>
      <nav class="flex w-full items-center justify-between gap-4 text-sm font-medium sm:w-auto sm:gap-7" aria-label="Main navigation">
        <a class="py-3 text-muted hover:text-ink" href="#features">Features</a>
        <a class="py-3 text-muted hover:text-ink" href="/docs/installation">Documentation</a>
        <a class="py-3 text-ink hover:text-blaze" href="/docs/installation">Get started <span aria-hidden="true">→</span></a>
      </nav>
    </header>

    <main id="main" tabindex="-1">
      <section class="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:py-28" aria-labelledby="hero-title">
        <div class="min-w-0">
          <p class="mb-5 flex items-center gap-2 text-[10px] font-semibold tracking-widest text-blaze uppercase sm:text-xs">
            <span class="size-1.5 rounded-full bg-blaze" aria-hidden="true"></span> A full-stack framework for .NET 10
          </p>
          <h1 id="hero-title" class="text-[clamp(2.15rem,5vw,3.75rem)] leading-[1.1] font-extrabold tracking-[-.055em]">
            The joy of Laravel.<br>
            <span class="bg-linear-to-r from-blaze to-ember bg-clip-text text-transparent forced-colors:bg-none forced-colors:text-current">The power of .NET.</span>
          </h1>
          <p class="mt-7 max-w-lg text-base leading-7 text-muted">Familiar conventions. Expressive C#. DotBlaze brings a Laravel-style developer experience to ASP.NET Core, so you can get on with building your application.</p>
          <div class="mt-7 flex flex-wrap gap-3">
            <a class="inline-flex min-h-12 items-center justify-center gap-5 rounded-md bg-ink px-5 py-3 text-sm font-semibold text-canvas hover:bg-pink-100" href="/docs/installation">Start building <span aria-hidden="true">→</span></a>
            <a class="inline-flex min-h-12 items-center justify-center gap-5 rounded-md border border-line px-5 py-3 text-sm font-semibold hover:border-muted" href="/docs/documentation">Read the docs <span aria-hidden="true">→</span></a>
          </div>
          <p class="mt-5 text-xs text-muted">ASP.NET Core underneath. DotBlaze at your fingertips.</p>
        </div>

        <div class="min-w-0 overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-fuchsia-950/20">
          <div class="flex min-h-12 items-center gap-3 border-b border-line px-5 font-mono text-xs text-muted">
            <span class="mr-auto flex gap-1.5" aria-hidden="true"><i class="size-2 rounded-full bg-rose-400/70"></i><i class="size-2 rounded-full bg-orange-300/70"></i><i class="size-2 rounded-full bg-slate-500"></i></span>
            <span>PostController.cs</span><span class="ml-auto text-purple-300">C#</span>
          </div>
          <pre v-pre class="m-0 overflow-x-auto p-4 text-xs leading-7 sm:p-6 sm:text-[13px]" tabindex="0" aria-label="C# controller example"><code><span class="text-purple-300">public async</span> <span class="text-teal-300">Task</span>&lt;<span class="text-teal-300">IActionResult</span>&gt; <span class="text-sky-300">Update</span>(
    <span class="text-teal-300">Post</span> post, <span class="text-teal-300">PostRequest</span> request)
{
    <span class="text-purple-300">await</span> <span class="text-sky-300">Authorize</span>(<span class="text-orange-200">"update"</span>, post);

    <span class="text-purple-300">await</span> post.<span class="text-sky-300">Update</span>(<span class="text-purple-300">new</span> {
        request.Title,
        request.Body
    });

    <span class="text-purple-300">return</span> <span class="text-sky-300">RedirectRoute</span>(<span class="text-orange-200">"posts.show"</span>,
        <span class="text-purple-300">new</span> { post = post.Id });
}</code></pre>
          <div class="flex gap-2 border-t border-line px-5 py-3 text-[11px] text-muted"><span class="text-green-300" aria-hidden="true">✓</span> Route binding. Validation. Authorization.</div>
        </div>
      </section>

      <div class="mx-auto flex max-w-7xl flex-col gap-4 border-y border-line px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <p class="text-xs text-muted">Built on tools you know</p>
        <ul class="flex list-none flex-wrap gap-x-8 gap-y-3 p-0 text-sm font-semibold" aria-label="Technology foundations">
          <li>ASP.NET Core</li><li>EF Core</li><li>Tailwind CSS</li><li>Alpine.js</li>
        </ul>
      </div>

      <section id="features" class="mx-auto max-w-7xl scroll-mt-8 px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="features-title">
        <div class="mb-10 max-w-xl">
          <p class="mb-5 text-xs font-semibold tracking-widest text-blaze uppercase">Familiar by design</p>
          <h2 id="features-title" class="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">Less wiring.<br>More creating.</h2>
          <p class="mt-5 leading-7 text-muted">The pieces of a full-stack application, brought together with consistent conventions and APIs that feel at home in C#.</p>
        </div>
        <div class="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          <article v-for="feature in features" :key="feature.link" class="flex flex-col items-start bg-canvas p-7">
            <span class="mb-6 grid size-10 place-items-center rounded-lg border border-blaze/15 bg-blaze/5 font-mono text-blaze" aria-hidden="true">{{ feature.symbol }}</span>
            <h3 class="text-lg leading-7 font-semibold tracking-tight">{{ feature.title }}</h3>
            <p class="mt-3 mb-5 text-sm leading-7 text-muted">{{ feature.description }}</p>
            <a class="mt-auto inline-flex min-h-8 items-center gap-2 text-xs font-semibold underline-offset-4 hover:text-blaze hover:underline" :href="feature.link">{{ feature.label }} <span aria-hidden="true">→</span></a>
          </article>
        </div>
      </section>

      <section class="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 sm:px-8 sm:pb-24 lg:grid-cols-2 lg:gap-20" aria-labelledby="conventions-title">
        <div>
          <p class="mb-5 text-xs font-semibold tracking-widest text-blaze uppercase">A little structure goes a long way</p>
          <h2 id="conventions-title" class="mb-6 text-4xl leading-tight font-bold tracking-tight sm:text-5xl">A familiar home<br>for your next idea.</h2>
          <p class="mb-5 leading-7 text-muted">Controllers in <code class="text-sm text-purple-200">app/Http</code>. Views in <code class="text-sm text-purple-200">resources/views</code>. Migrations in <code class="text-sm text-purple-200">database/migrations</code>. Spend less time deciding where things go.</p>
          <p class="mb-5 leading-7 text-muted">Underneath, ASP.NET Core handles routing, dependency injection, authentication, and more. Use DotBlaze facades or inject the same services through constructors.</p>
          <a class="inline-flex min-h-10 items-center gap-2 text-sm font-semibold hover:text-blaze" href="/docs/structure">Take a tour of the structure <span aria-hidden="true">→</span></a>
        </div>
        <div class="rounded-xl border border-line bg-surface p-6 font-mono text-sm sm:p-8" aria-label="Example application directory structure">
          <div class="mb-4 border-b border-line pb-4"><span class="mr-3 text-blaze" aria-hidden="true">⌁</span>your-next-idea/</div>
          <ul class="list-none space-y-5 p-0">
            <li>app/
              <ul class="mt-3 ml-1 list-none space-y-2 border-l border-line pl-5 text-muted">
                <li>Http/Controllers/</li><li>Models/</li><li>Live/</li>
              </ul>
            </li>
            <li>config/</li>
            <li>database/</li>
            <li>resources/views/</li>
            <li>routes/</li>
          </ul>
        </div>
      </section>

      <section id="get-started" class="mx-auto grid max-w-7xl items-center gap-10 border-t border-line px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-20" aria-labelledby="start-title">
        <div>
          <p class="mb-5 text-xs font-semibold tracking-widest text-blaze uppercase">From idea to application</p>
          <h2 id="start-title" class="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">Make something<br>with DotBlaze.</h2>
          <p class="my-6 leading-7 text-muted">Bring the .NET 10 SDK, Node.js, and an idea. The installation guide walks you through building the packages from source and setting up the template and CLI.</p>
          <a class="inline-flex min-h-12 items-center justify-center gap-4 rounded-md bg-ink px-5 py-3 text-sm font-semibold text-canvas hover:bg-pink-100" href="/docs/installation">Follow the installation guide <span aria-hidden="true">→</span></a>
          <p class="mt-6 max-w-sm text-xs leading-6 text-muted">Once the CLI and template are installed, create your first application with these commands.</p>
        </div>
        <div class="min-w-0 overflow-hidden rounded-xl border border-line bg-surface">
          <div class="flex min-h-12 items-center gap-3 border-b border-line px-5 font-mono text-xs text-muted"><span class="text-blaze" aria-hidden="true">&gt;_</span>Your first application</div>
          <pre class="m-0 overflow-x-auto p-5 text-xs leading-7 sm:p-6 sm:text-sm" tabindex="0" aria-label="Commands to create an application after installing the CLI and template"><code><span class="text-muted"># Create your application</span>
dotblaze new Blog
cd Blog

<span class="text-muted"># Add authentication and prepare the database</span>
dotblaze make:auth
dotblaze migrate

<span class="text-muted"># Build the frontend and start the server</span>
npm install
npm run build
dotblaze serve</code></pre>
        </div>
      </section>
    </main>

    <footer class="mx-auto flex max-w-7xl flex-col gap-6 border-t border-line px-5 py-9 sm:px-8 md:flex-row md:items-center md:justify-between">
      <div>
        <a class="inline-flex items-center gap-2 text-lg font-bold tracking-tight" href="/" aria-label="DotBlaze home">
          <img src="/assets/logo-icon.svg" width="28" height="28" alt="" loading="lazy">
          <span>Dot<span class="text-blaze">Blaze</span></span>
        </a>
        <p class="mt-3 text-xs text-muted">Built on ASP.NET Core. Inspired by Laravel.</p>
        <p class="mt-2 text-xs text-muted">Created by <a class="text-ink underline underline-offset-4 hover:text-blaze" href="https://github.com/mohali-id">Moh Ali</a>.</p>
      </div>
      <nav class="flex flex-wrap gap-6 text-xs text-muted" aria-label="Footer navigation">
        <a class="py-3 hover:text-ink" href="/docs/installation">Documentation</a>
        <a class="py-3 hover:text-ink" href="/docs/contributions">Contribute</a>
        <a class="py-3 hover:text-ink" href="/docs/compare-with-laravel">Compare with Laravel</a>
      </nav>
    </footer>
  </div>
</template>
