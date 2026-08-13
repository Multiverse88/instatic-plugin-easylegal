import { theme } from './theme.js';

export default [
    {
      id: 'easylegal.hero',
      label: 'EL - Hero Section',
      iconName: 'layout-header',
      category: 'EasyLegal',
      params: {
        headline: { type: 'text', label: 'Headline', default: 'Urus Legalitas Bisnis Jadi Mudah' },
        subheadline: { type: 'text', label: 'Subheadline', default: 'Proses cepat, transparan, dan terpercaya.' },
        ctaText: { type: 'text', label: 'CTA Text', default: 'Konsultasi Gratis' },
        ctaLink: { type: 'url', label: 'CTA Link', default: 'https://wa.me/6281234567890' },
        badge: { type: 'text', label: 'Badge Text', default: 'PROMO TERBATAS' }
      },
      render: (ctx) => {
        return {
          html: `
            <div style="background-color: ${theme.colors.white}; padding: 6rem 2rem; text-align: center; font-family: ${theme.font};">
              <span style="background: ${theme.colors.primaryLight}; color: ${theme.colors.primary}; padding: 4px 12px; border-radius: 99px; font-size: 12px; font-weight: bold;">${ctx.params.badge || ''}</span>
              <h1 style="font-size: 3rem; font-weight: 800; color: ${theme.colors.dark}; margin: 1rem 0;">${ctx.params.headline}</h1>
              <p style="font-size: 1.25rem; color: ${theme.colors.muted}; margin-bottom: 2rem;">${ctx.params.subheadline}</p>
              <a href="${ctx.params.ctaLink}" style="background-color: ${theme.colors.primary}; color: ${theme.colors.white}; padding: 1rem 2rem; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">${ctx.params.ctaText}</a>
            </div>
          `
        }
      }
    },
    {
      id: 'easylegal.features',
      label: 'EL - Features',
      iconName: 'layout-grid',
      category: 'EasyLegal',
      params: {
        title: { type: 'text', label: 'Section Title', default: 'Mengapa Memilih Kami?' },
        f1_title: { type: 'text', label: 'Feature 1 Title', default: 'Proses Cepat' },
        f1_desc: { type: 'text', label: 'Feature 1 Desc', default: 'Selesai dalam 3 hari kerja.' },
        f2_title: { type: 'text', label: 'Feature 2 Title', default: 'Biaya Transparan' },
        f2_desc: { type: 'text', label: 'Feature 2 Desc', default: 'Tidak ada biaya tersembunyi.' },
        f3_title: { type: 'text', label: 'Feature 3 Title', default: 'Layanan Lengkap' },
        f3_desc: { type: 'text', label: 'Feature 3 Desc', default: 'Semua dokumen diurus tuntas.' }
      },
      render: (ctx) => {
        return {
          html: `
            <div style="background-color: ${theme.colors.bgLight}; padding: 4rem 2rem; font-family: ${theme.font};">
              <h2 style="font-size: 2.25rem; font-weight: 800; text-align: center; margin-bottom: 3rem; color: ${theme.colors.dark};">${ctx.params.title}</h2>
              <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem;">
                <div style="background: ${theme.colors.white}; padding: 1.5rem; border-radius: 1rem; text-align: center; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                  <h3 style="font-weight: bold; margin-bottom: 0.5rem; color: ${theme.colors.dark};">${ctx.params.f1_title}</h3>
                  <p style="color: ${theme.colors.muted}; font-size: 0.875rem;">${ctx.params.f1_desc}</p>
                </div>
                <div style="background: ${theme.colors.white}; padding: 1.5rem; border-radius: 1rem; text-align: center; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                  <h3 style="font-weight: bold; margin-bottom: 0.5rem; color: ${theme.colors.dark};">${ctx.params.f2_title}</h3>
                  <p style="color: ${theme.colors.muted}; font-size: 0.875rem;">${ctx.params.f2_desc}</p>
                </div>
                <div style="background: ${theme.colors.white}; padding: 1.5rem; border-radius: 1rem; text-align: center; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                  <h3 style="font-weight: bold; margin-bottom: 0.5rem; color: ${theme.colors.dark};">${ctx.params.f3_title}</h3>
                  <p style="color: ${theme.colors.muted}; font-size: 0.875rem;">${ctx.params.f3_desc}</p>
                </div>
              </div>
            </div>
          `
        }
      }
    },
    {
      id: 'easylegal.cta',
      label: 'EL - Call To Action',
      iconName: 'layout-footer',
      category: 'EasyLegal',
      params: {
        headline: { type: 'text', label: 'Headline', default: 'Siap Memulai Bisnis Anda?' },
        subheadline: { type: 'text', label: 'Subheadline', default: 'Konsultasikan kebutuhan legalitas Anda secara gratis.' },
        ctaText: { type: 'text', label: 'Button Text', default: 'Hubungi Kami via WhatsApp' },
        ctaLink: { type: 'url', label: 'Button Link', default: 'https://wa.me/6281234567890' }
      },
      render: (ctx) => {
        return {
          html: `
            <div style="background-color: ${theme.colors.primary}; color: ${theme.colors.white}; padding: 4rem 2rem; text-align: center; font-family: ${theme.font};">
              <h2 style="font-size: 2.25rem; font-weight: 800; margin-bottom: 1rem;">${ctx.params.headline}</h2>
              <p style="font-size: 1.25rem; margin-bottom: 2rem; opacity: 0.9;">${ctx.params.subheadline}</p>
              <a href="${ctx.params.ctaLink}" style="background-color: ${theme.colors.white}; color: ${theme.colors.primary}; padding: 1rem 2rem; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">${ctx.params.ctaText}</a>
            </div>
          `
        }
      }
    },
    {
      id: 'easylegal.leadform',
      label: 'EL - Lead Form',
      iconName: 'file-text',
      category: 'EasyLegal',
      params: {
        title: { type: 'text', label: 'Form Title', default: 'Dapatkan Penawaran Khusus' },
        description: { type: 'text', label: 'Form Description', default: 'Isi form di bawah ini dan tim kami akan segera menghubungi Anda.' },
        buttonText: { type: 'text', label: 'Submit Button', default: 'Kirim Sekarang' }
      },
      render: (ctx) => {
        return {
          html: `
            <div style="background-color: ${theme.colors.white}; padding: 4rem 2rem; max-width: 600px; margin: 0 auto; font-family: ${theme.font}; border: 1px solid ${theme.colors.border}; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
              <h2 style="font-size: 2rem; font-weight: bold; text-align: center; margin-bottom: 1rem; color: ${theme.colors.dark};">${ctx.params.title}</h2>
              <p style="text-align: center; color: ${theme.colors.muted}; margin-bottom: 2rem;">${ctx.params.description}</p>
              <div style="display: flex; flex-direction: column; gap: 1rem;">
                <input type="text" placeholder="Nama Lengkap" style="padding: 0.75rem; border: 1px solid ${theme.colors.border}; border-radius: 6px; width: 100%;">
                <input type="text" placeholder="No WhatsApp" style="padding: 0.75rem; border: 1px solid ${theme.colors.border}; border-radius: 6px; width: 100%;">
                <button style="background-color: ${theme.colors.primary}; color: ${theme.colors.white}; padding: 1rem; border: none; border-radius: 6px; font-weight: bold; cursor: pointer;">${ctx.params.buttonText}</button>
              </div>
            </div>
          `
        }
      }
    },
    {
      id: 'easylegal.banner',
      label: 'EL - Banner',
      iconName: 'image',
      category: 'EasyLegal',
      params: {
        imageUrl: { type: 'url', label: 'Image URL', default: 'https://via.placeholder.com/1200x400?text=Banner+Image' },
        link: { type: 'url', label: 'Banner Link', default: '#' }
      },
      render: (ctx) => {
        return {
          html: `
            <div style="padding: 2rem; text-align: center;">
              <a href="${ctx.params.link}">
                <img src="${ctx.params.imageUrl}" alt="Banner" style="width: 100%; max-width: 1200px; border-radius: 12px; object-fit: cover;" />
              </a>
            </div>
          `
        }
      }
    },
    {
      id: 'easylegal.testimonials',
      label: 'EL - Testimonials',
      iconName: 'users',
      category: 'EasyLegal',
      params: {
        title: { type: 'text', label: 'Section Title', default: 'Apa Kata Klien Kami' },
        t1_name: { type: 'text', label: 'T1 Name', default: 'Budi Santoso' },
        t1_quote: { type: 'text', label: 'T1 Quote', default: 'Pelayanan sangat cepat dan memuaskan!' },
        t1_photo: { type: 'url', label: 'T1 Photo', default: 'https://via.placeholder.com/64' },
        t2_name: { type: 'text', label: 'T2 Name', default: 'Siti Aminah' },
        t2_quote: { type: 'text', label: 'T2 Quote', default: 'Harga transparan dan proses mudah.' },
        t2_photo: { type: 'url', label: 'T2 Photo', default: 'https://via.placeholder.com/64' }
      },
      render: (ctx) => {
        return {
          html: `
            <div style="background-color: ${theme.colors.bgLight}; padding: 4rem 2rem; font-family: ${theme.font}; text-align: center;">
              <h2 style="font-size: 2.25rem; font-weight: 800; margin-bottom: 3rem; color: ${theme.colors.dark};">${ctx.params.title}</h2>
              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; max-width: 1000px; margin: 0 auto;">
                <div style="background: ${theme.colors.white}; padding: 2rem; border-radius: 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                  <p style="color: ${theme.colors.muted}; font-size: 1rem; margin-bottom: 1.5rem; font-style: italic;">"${ctx.params.t1_quote}"</p>
                  <div style="display: flex; align-items: center; justify-content: center; gap: 1rem;">
                    <img src="${ctx.params.t1_photo}" style="width: 48px; height: 48px; border-radius: 9999px; object-fit: cover;" />
                    <strong style="color: ${theme.colors.dark};">${ctx.params.t1_name}</strong>
                  </div>
                </div>
                <div style="background: ${theme.colors.white}; padding: 2rem; border-radius: 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
                  <p style="color: ${theme.colors.muted}; font-size: 1rem; margin-bottom: 1.5rem; font-style: italic;">"${ctx.params.t2_quote}"</p>
                  <div style="display: flex; align-items: center; justify-content: center; gap: 1rem;">
                    <img src="${ctx.params.t2_photo}" style="width: 48px; height: 48px; border-radius: 9999px; object-fit: cover;" />
                    <strong style="color: ${theme.colors.dark};">${ctx.params.t2_name}</strong>
                  </div>
                </div>
              </div>
            </div>
          `
        }
      }
    },
    {
      id: 'easylegal.richtext',
      label: 'EL - Rich Text',
      iconName: 'type',
      category: 'EasyLegal',
      params: {
        content: { type: 'text', label: 'HTML Content', default: '<h2 style="font-size: 2rem; font-weight: bold; margin-bottom: 1rem;">Judul Konten</h2><p style="margin-bottom: 1rem;">Ini adalah contoh teks panjang untuk artikel atau penjelasan produk.</p>' }
      },
      render: (ctx) => {
        return {
          html: `
            <div style="padding: 4rem 2rem; max-width: 800px; margin: 0 auto; font-family: ${theme.font}; color: ${theme.colors.dark}; line-height: 1.6;">
              ${ctx.params.content}
            </div>
          `
        }
      }
    },
    {
      id: 'easylegal.faq',
      label: 'EL - FAQ',
      iconName: 'help-circle',
      category: 'EasyLegal',
      params: {
        title: { type: 'text', label: 'Title', default: 'Pertanyaan Umum' },
        q1: { type: 'text', label: 'Question 1', default: 'Berapa lama prosesnya?' },
        a1: { type: 'text', label: 'Answer 1', default: 'Proses memakan waktu sekitar 3-5 hari kerja.' },
        q2: { type: 'text', label: 'Question 2', default: 'Apa saja syaratnya?' },
        a2: { type: 'text', label: 'Answer 2', default: 'KTP, NPWP, dan beberapa dokumen pendukung lainnya.' }
      },
      render: (ctx) => {
        return {
          html: `
            <div style="padding: 4rem 2rem; max-width: 800px; margin: 0 auto; font-family: ${theme.font};">
              <h2 style="font-size: 2.25rem; font-weight: 800; text-align: center; margin-bottom: 3rem; color: ${theme.colors.dark};">${ctx.params.title}</h2>
              <div style="border: 1px solid ${theme.colors.border}; border-radius: 8px; margin-bottom: 1rem; padding: 1.5rem;">
                <h3 style="font-weight: bold; margin-bottom: 0.5rem; color: ${theme.colors.dark};">${ctx.params.q1}</h3>
                <p style="color: ${theme.colors.muted};">${ctx.params.a1}</p>
              </div>
              <div style="border: 1px solid ${theme.colors.border}; border-radius: 8px; padding: 1.5rem;">
                <h3 style="font-weight: bold; margin-bottom: 0.5rem; color: ${theme.colors.dark};">${ctx.params.q2}</h3>
                <p style="color: ${theme.colors.muted};">${ctx.params.a2}</p>
              </div>
            </div>
          `
        }
      }
    },
    {
      id: 'easylegal.pricing',
      label: 'EL - Pricing',
      iconName: 'dollar-sign',
      category: 'EasyLegal',
      params: {
        title: { type: 'text', label: 'Title', default: 'Pilihan Paket' },
        p1_name: { type: 'text', label: 'Paket 1 Name', default: 'Basic' },
        p1_price: { type: 'text', label: 'Paket 1 Price', default: 'Rp 2.999.000' },
        p1_features: { type: 'text', label: 'Paket 1 Features (comma separated)', default: 'Akta Notaris,SK Kemenkumham,NPWP Perusahaan' },
        p2_name: { type: 'text', label: 'Paket 2 Name', default: 'Pro (Populer)' },
        p2_price: { type: 'text', label: 'Paket 2 Price', default: 'Rp 4.999.000' },
        p2_features: { type: 'text', label: 'Paket 2 Features', default: 'Akta Notaris,SK Kemenkumham,NPWP Perusahaan,NIB,Izin Usaha' }
      },
      render: (ctx) => {
        const f1 = (ctx.params.p1_features || '').split(',').map(f => `<li style="margin-bottom: 0.5rem;">✓ ${f.trim()}</li>`).join('');
        const f2 = (ctx.params.p2_features || '').split(',').map(f => `<li style="margin-bottom: 0.5rem;">✓ ${f.trim()}</li>`).join('');
        return {
          html: `
            <div style="background-color: ${theme.colors.bgLight}; padding: 4rem 2rem; font-family: ${theme.font};">
              <h2 style="font-size: 2.25rem; font-weight: 800; text-align: center; margin-bottom: 3rem; color: ${theme.colors.dark};">${ctx.params.title}</h2>
              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; max-width: 900px; margin: 0 auto;">
                <div style="background: ${theme.colors.white}; padding: 2.5rem; border-radius: 1rem; border: 1px solid ${theme.colors.border}; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                  <h3 style="font-size: 1.5rem; font-weight: bold; color: ${theme.colors.dark};">${ctx.params.p1_name}</h3>
                  <div style="font-size: 2rem; font-weight: 800; color: ${theme.colors.primary}; margin: 1rem 0;">${ctx.params.p1_price}</div>
                  <ul style="list-style: none; padding: 0; color: ${theme.colors.muted}; margin-bottom: 2rem;">
                    ${f1}
                  </ul>
                  <button style="width: 100%; background-color: ${theme.colors.primaryLight}; color: ${theme.colors.primary}; padding: 1rem; border: none; border-radius: 6px; font-weight: bold;">Pilih Paket</button>
                </div>
                <div style="background: ${theme.colors.white}; padding: 2.5rem; border-radius: 1rem; border: 2px solid ${theme.colors.primary}; box-shadow: 0 4px 6px rgba(0,0,0,0.1); position: relative;">
                  <span style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: ${theme.colors.primary}; color: white; padding: 4px 12px; border-radius: 99px; font-size: 12px; font-weight: bold;">TERPOPULER</span>
                  <h3 style="font-size: 1.5rem; font-weight: bold; color: ${theme.colors.dark};">${ctx.params.p2_name}</h3>
                  <div style="font-size: 2rem; font-weight: 800; color: ${theme.colors.primary}; margin: 1rem 0;">${ctx.params.p2_price}</div>
                  <ul style="list-style: none; padding: 0; color: ${theme.colors.muted}; margin-bottom: 2rem;">
                    ${f2}
                  </ul>
                  <button style="width: 100%; background-color: ${theme.colors.primary}; color: ${theme.colors.white}; padding: 1rem; border: none; border-radius: 6px; font-weight: bold;">Pilih Paket</button>
                </div>
              </div>
            </div>
          `
        }
      }
    },
    {
      id: 'easylegal.promocards',
      label: 'EL - Promo Cards',
      iconName: 'credit-card',
      category: 'EasyLegal',
      params: {
        title: { type: 'text', label: 'Section Title', default: 'Promo Spesial Bulan Ini' },
        c1_title: { type: 'text', label: 'Card 1 Title', default: 'Diskon 20% Pendirian PT' },
        c1_desc: { type: 'text', label: 'Card 1 Desc', default: 'Berlaku s/d akhir bulan.' },
        c1_img: { type: 'url', label: 'Card 1 Image', default: 'https://via.placeholder.com/400x200' },
        c2_title: { type: 'text', label: 'Card 2 Title', default: 'Gratis Konsultasi Pajak' },
        c2_desc: { type: 'text', label: 'Card 2 Desc', default: 'Untuk 100 klien pertama.' },
        c2_img: { type: 'url', label: 'Card 2 Image', default: 'https://via.placeholder.com/400x200' }
      },
      render: (ctx) => {
        return {
          html: `
            <div style="padding: 4rem 2rem; font-family: ${theme.font};">
              <h2 style="font-size: 2.25rem; font-weight: 800; text-align: center; margin-bottom: 3rem; color: ${theme.colors.dark};">${ctx.params.title}</h2>
              <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; max-width: 1000px; margin: 0 auto;">
                <div style="background: ${theme.colors.white}; border-radius: 12px; overflow: hidden; border: 1px solid ${theme.colors.border};">
                  <img src="${ctx.params.c1_img}" style="width: 100%; height: 200px; object-fit: cover;" />
                  <div style="padding: 1.5rem;">
                    <h3 style="font-weight: bold; font-size: 1.25rem; margin-bottom: 0.5rem; color: ${theme.colors.dark};">${ctx.params.c1_title}</h3>
                    <p style="color: ${theme.colors.muted}; margin-bottom: 1rem;">${ctx.params.c1_desc}</p>
                    <a href="#" style="color: ${theme.colors.primary}; font-weight: bold; text-decoration: none;">Lihat Promo →</a>
                  </div>
                </div>
                <div style="background: ${theme.colors.white}; border-radius: 12px; overflow: hidden; border: 1px solid ${theme.colors.border};">
                  <img src="${ctx.params.c2_img}" style="width: 100%; height: 200px; object-fit: cover;" />
                  <div style="padding: 1.5rem;">
                    <h3 style="font-weight: bold; font-size: 1.25rem; margin-bottom: 0.5rem; color: ${theme.colors.dark};">${ctx.params.c2_title}</h3>
                    <p style="color: ${theme.colors.muted}; margin-bottom: 1rem;">${ctx.params.c2_desc}</p>
                    <a href="#" style="color: ${theme.colors.primary}; font-weight: bold; text-decoration: none;">Lihat Promo →</a>
                  </div>
                </div>
              </div>
            </div>
          `
        }
      }
    },
    {
      id: 'easylegal.bottompromo',
      label: 'EL - Bottom Promo',
      iconName: 'arrow-down-circle',
      category: 'EasyLegal',
      params: {
        title: { type: 'text', label: 'Promo Title', default: 'Dapatkan Diskon Tambahan via WhatsApp' },
        subtitle: { type: 'text', label: 'Promo Subtitle', default: 'Terbatas hanya hari ini.' },
        btnText: { type: 'text', label: 'Button Text', default: 'Klaim Sekarang' }
      },
      render: (ctx) => {
        return {
          html: `
            <div style="background-color: ${theme.colors.whatsapp}; color: ${theme.colors.white}; padding: 3rem 2rem; text-align: center; font-family: ${theme.font}; margin: 2rem; border-radius: 12px;">
              <h2 style="font-size: 2rem; font-weight: 800; margin-bottom: 0.5rem;">${ctx.params.title}</h2>
              <p style="font-size: 1.125rem; margin-bottom: 2rem; opacity: 0.9;">${ctx.params.subtitle}</p>
              <a href="#" style="background-color: ${theme.colors.white}; color: ${theme.colors.whatsapp}; padding: 1rem 2rem; border-radius: 99px; text-decoration: none; font-weight: bold; display: inline-block; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">${ctx.params.btnText}</a>
            </div>
          `
        }
      }
    },
    {
      id: 'easylegal.marketplacetrust',
      label: 'EL - Trust Stats',
      iconName: 'shield',
      category: 'EasyLegal',
      params: {
        title: { type: 'text', label: 'Section Title', default: 'Dipercaya oleh Ribuan UMKM' },
        l1: { type: 'text', label: 'Label 1', default: 'Klien Puas' },
        v1: { type: 'text', label: 'Value 1', default: '5000+' },
        l2: { type: 'text', label: 'Label 2', default: 'Dokumen Selesai' },
        v2: { type: 'text', label: 'Value 2', default: '15.000+' },
        l3: { type: 'text', label: 'Label 3', default: 'Tahun Pengalaman' },
        v3: { type: 'text', label: 'Value 3', default: '5+' }
      },
      render: (ctx) => {
        return {
          html: `
            <div style="padding: 4rem 2rem; border-top: 1px solid ${theme.colors.border}; border-bottom: 1px solid ${theme.colors.border}; background: ${theme.colors.white}; text-align: center; font-family: ${theme.font};">
              <h2 style="font-size: 1.5rem; font-weight: bold; color: ${theme.colors.muted}; margin-bottom: 3rem;">${ctx.params.title}</h2>
              <div style="display: flex; justify-content: center; gap: 4rem; max-width: 800px; margin: 0 auto;">
                <div>
                  <div style="font-size: 3rem; font-weight: 900; color: ${theme.colors.primary}; line-height: 1;">${ctx.params.v1}</div>
                  <div style="font-size: 1rem; color: ${theme.colors.muted}; font-weight: bold; margin-top: 0.5rem;">${ctx.params.l1}</div>
                </div>
                <div>
                  <div style="font-size: 3rem; font-weight: 900; color: ${theme.colors.primary}; line-height: 1;">${ctx.params.v2}</div>
                  <div style="font-size: 1rem; color: ${theme.colors.muted}; font-weight: bold; margin-top: 0.5rem;">${ctx.params.l2}</div>
                </div>
                <div>
                  <div style="font-size: 3rem; font-weight: 900; color: ${theme.colors.primary}; line-height: 1;">${ctx.params.v3}</div>
                  <div style="font-size: 1rem; color: ${theme.colors.muted}; font-weight: bold; margin-top: 0.5rem;">${ctx.params.l3}</div>
                </div>
              </div>
            </div>
          `
        }
      }
    }
]