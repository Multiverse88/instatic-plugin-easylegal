// EasyLegal Integration - Editor Plugin
// Runs unsandboxed in admin window - has full access to editor APIs

export function activate(api) {
  console.log('EasyLegal editor plugin activated');

  // Register commands
  registerCommands(api);

  // Register toolbar button
  registerToolbar(api);

  // Register palette provider
  registerPalette(api);
}

export function deactivate(api) {
  console.log('EasyLegal editor plugin deactivated');
}

function registerCommands(api) {
  // Command: Export current page to EasyLegal
  api.editor.commands.register({
    id: 'easylegal.export-page',
    label: 'Export to EasyLegal',
    iconName: 'upload',
    run: async () => {
      try {
        // Get current page data from editor store
        const pageData = await api.editor.store.read();

        if (!pageData) {
          alert('No page data found. Please save your page first.');
          return;
        }

        // Prompt for slug and title
        const slug = prompt('Enter landing page slug (e.g., "pendirian-pt"):');
        if (!slug) return;

        const title = prompt('Enter landing page title:');
        if (!title) return;

        // Fetch available domains
        const domainsRes = await fetch('/admin/api/cms/plugins/easylegal.integration/runtime/domains');
        const domainsData = await domainsRes.json();
        const domains = domainsData.data || [];

        // Show domain selection
        let domainId = null;
        if (domains.length > 0) {
          const domainList = domains.map((d, i) => `${i + 1}. ${d.name} (${d.hostname})`).join('\n');
          const choice = prompt(`Select domain:\n${domainList}\n\nEnter number (or leave empty for no domain):`);
          if (choice) {
            const idx = parseInt(choice) - 1;
            if (domains[idx]) domainId = domains[idx].domainId;
          }
        }

        // Convert page sections to EasyLegal format
        const sections = convertPageToSections(pageData);

        // Export to EasyLegal
        const res = await fetch('/admin/api/cms/plugins/easylegal.integration/runtime/export', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            slug,
            title,
            description: title,
            sections,
            domainId,
            status: 'draft'
          })
        });

        const result = await res.json();

        if (result.success) {
          const url = domainId
            ? `https://${domains.find(d => d.domainId === domainId)?.hostname}/${slug}`
            : `https://easylegal.my.id/${slug}`;

          alert(`Landing page exported successfully!\n\nURL: ${url}\n\nNote: Page is in draft status. Publish from EasyLegal admin to make it live.`);
        } else {
          alert(`Export failed: ${result.error}`);
        }
      } catch (error) {
        console.error('Export error:', error);
        alert(`Export failed: ${error.message}`);
      }
    }
  });



  // Command: Get EasyLegal page URL
  api.editor.commands.register({
    id: 'easylegal.get-url',
    label: 'Get EasyLegal URL',
    iconName: 'link',
    run: async () => {
      const slug = prompt('Enter page slug:');
      if (!slug) return;

      const domain = prompt('Enter domain (e.g., easylegal.my.id):') || 'easylegal.my.id';
      const url = `https://${domain}/${slug}`;

      // Copy to clipboard
      await navigator.clipboard.writeText(url);
      alert(`URL copied to clipboard:\n${url}`);
    }
  });
}

function registerToolbar(api) {
  // Add EasyLegal button to toolbar
  api.editor.toolbar.addButton({
    id: 'easylegal.export',
    label: 'Export to EasyLegal',
    command: 'easylegal.export-page'
  });
}

function registerPalette(api) {

  // Register command for palette
  api.editor.palette.registerCommand({
    id: 'easylegal.export-palette',
    label: 'Export page to EasyLegal…',
    subtitle: 'Export current landing page to EasyLegal CMS',
    iconName: 'upload',
    destructive: false,
    workspaces: ['any'],
    args: [
      { id: 'slug', label: 'Slug', type: 'text', placeholder: 'my-landing-page' },
      { id: 'title', label: 'Title', type: 'text', placeholder: 'My Landing Page' },
      { id: 'domain', label: 'Domain', type: 'select', options: [
        { value: 'easylegal.my.id', label: 'easylegal.my.id' },
        { value: 'easylegal.biz.id', label: 'easylegal.biz.id' }
      ]}
    ],
    run: async (args) => {
      // Trigger export with args
      api.editor.commands.run('easylegal.export-page');
    }
  });
}

// Helper: Convert page data to EasyLegal sections format
function convertPageToSections(pageData) {
  const sections = [];

  // Basic conversion - adjust based on your Instatic page structure
  if (pageData && pageData.tree) {
    const processNode = (node, depth = 0) => {
      if (!node) return;

      // Map module types to section types
      const section = mapNodeToSection(node);
      if (section) sections.push(section);

      // Process children
      if (node.children) {
        for (const child of node.children) {
          processNode(child, depth + 1);
        }
      }
    };

    processNode(pageData.tree.root);
  }

  return sections;
}

function mapNodeToSection(node) {
  // Map Instatic module IDs to EasyLegal section types
  const mapping = {
    // Standard Instatic Modules (Fallback)
    'base.text': { type: 'richtext', extract: (n) => ({ text: n.props?.text || '' }) },
    'base.heading': { type: 'richtext', extract: (n) => ({ text: n.props?.text || '' }) },
    'base.image': { type: 'banner', extract: (n) => ({ imageUrl: n.props?.src || '' }) },
    'base.button': { type: 'cta', extract: (n) => ({ ctaText: n.props?.label || '', ctaUrl: n.props?.href || '' }) },
    'base.form': { type: 'leadform', extract: () => ({}) },
    'base.container': { type: 'richtext', extract: () => ({}) },
    
    // EasyLegal Custom Modules
    'easylegal.hero': { 
      type: 'hero', 
      extract: (n) => ({ 
        headline: n.props?.headline || '',
        subheadline: n.props?.subheadline || '',
        ctaText: n.props?.ctaText || '',
        ctaLink: n.props?.ctaLink || '',
        badge: n.props?.badge || ''
      }) 
    },
    'easylegal.features': {
      type: 'features',
      extract: (n) => ({
        title: n.props?.title || '',
        items: [
          { title: n.props?.f1_title || '', desc: n.props?.f1_desc || '' },
          { title: n.props?.f2_title || '', desc: n.props?.f2_desc || '' },
          { title: n.props?.f3_title || '', desc: n.props?.f3_desc || '' }
        ].filter(item => item.title || item.desc)
      })
    },
    'easylegal.cta': {
      type: 'cta',
      extract: (n) => ({
        headline: n.props?.headline || '',
        subheadline: n.props?.subheadline || '',
        ctaText: n.props?.ctaText || '',
        ctaUrl: n.props?.ctaLink || ''
      })
    },
    'easylegal.leadform': {
      type: 'leadform',
      extract: (n) => ({
        title: n.props?.title || '',
        description: n.props?.description || '',
        buttonText: n.props?.buttonText || ''
      })
    },
    'easylegal.banner': {
      type: 'banner',
      extract: (n) => ({
        image: { url: n.props?.imageUrl || '' },
        link: n.props?.link || ''
      })
    },
    'easylegal.testimonials': {
      type: 'testimonials',
      extract: (n) => ({
        title: n.props?.title || '',
        items: [
          { name: n.props?.t1_name || '', quote: n.props?.t1_quote || '', photo: { url: n.props?.t1_photo || '' } },
          { name: n.props?.t2_name || '', quote: n.props?.t2_quote || '', photo: { url: n.props?.t2_photo || '' } }
        ].filter(item => item.name || item.quote)
      })
    },
    'easylegal.richtext': {
      type: 'richText',
      extract: (n) => ({
        html: n.props?.content || ''
      })
    },
    'easylegal.faq': {
      type: 'faq',
      extract: (n) => ({
        title: n.props?.title || '',
        items: [
          { question: n.props?.q1 || '', answer: n.props?.a1 || '' },
          { question: n.props?.q2 || '', answer: n.props?.a2 || '' }
        ].filter(item => item.question || item.answer)
      })
    },
    'easylegal.pricing': {
      type: 'pricing',
      extract: (n) => ({
        title: n.props?.title || '',
        packages: [
          { name: n.props?.p1_name || '', price: n.props?.p1_price || '', features: (n.props?.p1_features || '').split(',') },
          { name: n.props?.p2_name || '', price: n.props?.p2_price || '', features: (n.props?.p2_features || '').split(','), isPopular: true }
        ].filter(pkg => pkg.name || pkg.price)
      })
    },
    'easylegal.promocards': {
      type: 'promoCards',
      extract: (n) => ({
        title: n.props?.title || '',
        cards: [
          { title: n.props?.c1_title || '', description: n.props?.c1_desc || '', image: { url: n.props?.c1_img || '' } },
          { title: n.props?.c2_title || '', description: n.props?.c2_desc || '', image: { url: n.props?.c2_img || '' } }
        ].filter(card => card.title || card.description)
      })
    },
    'easylegal.bottompromo': {
      type: 'bottomPromo',
      extract: (n) => ({
        title: n.props?.title || '',
        subtitle: n.props?.subtitle || '',
        buttonText: n.props?.btnText || ''
      })
    },
    'easylegal.marketplacetrust': {
      type: 'marketplaceTrust',
      extract: (n) => ({
        title: n.props?.title || '',
        stats: [
          { label: n.props?.l1 || '', value: n.props?.v1 || '' },
          { label: n.props?.l2 || '', value: n.props?.v2 || '' },
          { label: n.props?.l3 || '', value: n.props?.v3 || '' }
        ].filter(stat => stat.label || stat.value)
      })
    }
  };

  const config = mapping[node.moduleId];
  if (!config) return null;

  return {
    id: node.id,
    type: config.type,
    content: config.extract(node)
  };
}
