<template>
  <div class="container content-width">
    <section class="form-panel about-layout">
      <div>
        <span class="badge text-bg-success mb-3">Members area</span>
        <h1 class="page-heading">About Our Library</h1>
        <p class="lead">
          Welcome to our digital library. We provide books, learning resources and community
          services for registered members.
        </p>
        <p class="text-secondary mb-0">
          This page is protected by a Vue Router navigation guard and can only be opened after a
          successful login.
        </p>
      </div>

      <dl class="library-details mb-0">
        <div>
          <dt>Collection</dt>
          <dd>Books, journals and digital resources</dd>
        </div>
        <div>
          <dt>Member access</dt>
          <dd>Available after authentication</dd>
        </div>
        <div>
          <dt>Routing status</dt>
          <dd>Access granted</dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<style scoped>
.about-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(240px, 0.8fr);
  gap: 2rem;
}

.library-details > div {
  border-bottom: 1px solid #e2e8f0;
  padding: 0.75rem 0;
}

.library-details dt {
  color: #172b4d;
}

.library-details dd {
  color: #64748b;
  margin: 0.2rem 0 0;
}

@media (max-width: 767.98px) {
  .about-layout {
    grid-template-columns: 1fr;
  }
}
</style>
