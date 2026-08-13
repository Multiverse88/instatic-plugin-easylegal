# EasyLegal Integration Plugin for Instatic

Plugin untuk mengintegrasikan Instatic CMS dengan EasyLegal API.

## Fitur

- **EasyLegal Templates**: Custom canvas modules (Hero, Features, CTA, LeadForm) yang 100% kompatibel dengan komponen EasyLegal
- **Export Landing Pages**: Export desain dari Instatic ke EasyLegal LP system
- **Sync Services**: Fetch data services dari EasyLegal untuk context
- **Multi-Domain**: Pilih domain tujuan saat export
- **Lead Capture**: Submit leads ke EasyLegal dari Instatic forms

## Installation

### 1. Package the Plugin

```bash
cd instatic-plugin-easylegal
zip -r ../easylegal-instatic-plugin.zip .
```

### 2. Upload to Instatic

1. Buka `https://instatic.easylegal.my.id`
2. Go to **Plugins** menu
3. Click **Install Plugin**
4. Upload `easylegal-instatic-plugin.zip`
5. Grant permissions when prompted

### 3. Configure Settings

1. Go to plugin settings
2. Set **EasyLegal API URL**: `https://api.easylegal.my.id`
3. (Optional) Set **API Key** if you have one

## Usage

### Export Landing Page

1. Design your landing page in Instatic editor
2. Click the **Export to EasyLegal** button in toolbar
3. Enter slug and title
4. Select domain (optional)
5. Page will be exported as draft to EasyLegal

### Sync Services

1. Open Command Palette (⌘K)
2. Search for "Sync Services from EasyLegal"
3. Run the command
4. Services will be synced to plugin storage

### Get Page URL

1. Open Command Palette (⌘K)
2. Search for "Get EasyLegal URL"
3. Enter slug and domain
4. URL will be copied to clipboard

## API Endpoints

The plugin exposes these routes:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/services` | Fetch services from EasyLegal |
| GET | `/domains` | Fetch domains from EasyLegal |
| POST | `/export` | Export landing page to EasyLegal |
| POST | `/leads` | Submit lead to EasyLegal |
| GET | `/status` | Health check |

Routes are accessible at:
```
/admin/api/cms/plugins/easylegal.integration/runtime/{endpoint}
```

## Permissions Required

- `cms.routes` - For API routes
- `cms.routes.public` - For public lead submission
- `cms.storage` - For storing services/domains
- `editor.code` - For editor UI
- `editor.commands` - For commands
- `editor.toolbar` - For toolbar button
- `network.outbound` - For API calls

## Development

### Local Testing

1. Run Instatic in dev mode
2. Install plugin via zip upload
3. Check logs in browser console

### Building

No build step needed - plugin uses plain JavaScript.

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Plugin not loading | Check permissions are granted |
| API calls failing | Verify API URL in settings |
| Export fails | Check browser console for errors |
| Services not syncing | Verify network access to api.easylegal.my.id |
