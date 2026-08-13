// EasyLegal Integration - Server Plugin
// Runs in QuickJS sandbox with network access to api.easylegal.my.id

let apiBaseUrl = '';
let apiKey = '';

export async function activate(api) {
  api.plugin.log('EasyLegal plugin activated');

  // Load settings
  apiBaseUrl = api.cms.settings.get('apiBaseUrl') || 'https://api.easylegal.my.id';
  apiKey = api.cms.settings.get('apiKey') || '';

  // Register routes
  registerRoutes(api);

  // Listen for publish events to sync data
  api.cms.hooks.on('publish.after', async (event) => {
    api.plugin.log('Page published:', event?.entryId);
  });
}

export async function deactivate(api) {
  api.plugin.log('EasyLegal plugin deactivated');
}

function registerRoutes(api) {
  // GET /domains - Fetch domains from EasyLegal API
  api.cms.routes.get('/domains', 'plugins.read', async ({ req, body, user }) => {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

      const res = await fetch(`${apiBaseUrl}/api/v1/domains`, { headers });

      if (!res.ok) {
        return { error: 'Failed to fetch domains', status: res.status };
      }

      const data = await res.json();
      return { data: data.data || data };
    } catch (error) {
      api.plugin.log('Error fetching domains:', error.message);
      return { error: error.message };
    }
  });

  // POST /export - Export landing page to EasyLegal
  api.cms.routes.post('/export', 'plugins.configure', async ({ req, body, user }) => {
    try {
      const { slug, title, description, sections, domainId, status } = body;

      if (!slug || !title || !sections) {
        return { error: 'slug, title, and sections are required' };
      }

      const headers = { 'Content-Type': 'application/json' };
      if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;

      const payload = {
        slug,
        title,
        description: description || '',
        sections: typeof sections === 'string' ? sections : JSON.stringify(sections),
        domainId: domainId || null,
        status: status || 'draft',
        createdBy: 'instatic-plugin'
      };

      const res = await fetch(`${apiBaseUrl}/api/v1/landing-pages`, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        return { error: errorData.error || 'Failed to export landing page', status: res.status };
      }

      const data = await res.json();
      api.plugin.log('Landing page exported:', data.data?.id);
      return { success: true, data: data.data };
    } catch (error) {
      api.plugin.log('Error exporting landing page:', error.message);
      return { error: error.message };
    }
  });

  // POST /leads - Submit lead to EasyLegal
  api.cms.routes.post('/leads', 'plugins.read', async ({ req, body, user }) => {
    try {
      const { landingPageId, name, phone, email, company, utmParams } = body;

      if (!landingPageId || !name || !phone) {
        return { error: 'landingPageId, name, and phone are required' };
      }

      const headers = { 'Content-Type': 'application/json' };

      const res = await fetch(`${apiBaseUrl}/api/v1/landing-pages/leads`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ landingPageId, name, phone, email, company, utmParams })
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        return { error: errorData.error || 'Failed to submit lead', status: res.status };
      }

      const data = await res.json();
      return { success: true, data };
    } catch (error) {
      api.plugin.log('Error submitting lead:', error.message);
      return { error: error.message };
    }
  });

  // GET /status - Health check
  api.cms.routes.get('/status', 'plugins.read', async () => {
    return {
      plugin: 'easylegal.integration',
      status: 'active',
      apiBaseUrl,
      hasApiKey: !!apiKey
    };
  });
}
