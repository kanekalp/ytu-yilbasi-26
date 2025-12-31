## Yıldız'da Yılbaşı Başkadır

2026 yılına girmeden önce Yıldız Teknik Üniversitesi çapında yapılması planlanan ancak iptal edilen yeni yıl etkinliği için hazırlanmış konsept web sitesidir. Etkinlik gerçekleştirilemediği için site prototip halinde kalmıştır. Next.js / React ile geliştirildi.

---

## Simülasyon Fazları

Aşağıdaki URL parametreleri ile sitenin farklı aşamalar (arayüz senaryoları) test edilebilir:

| Parametre | Açıklama |
| :--- | :--- |
| `?phase=registration` | Kayıt ve giriş aşaması |
| `?phase=waiting1` | Birinci bekleme aşaması |
| `?phase=drawing` | Aktif tuval & çizim aşaması |
| `?phase=waiting2` | İkinci bekleme aşaması |
| `?phase=new_year` | Yeni yıl kutlama aşaması |
| `questions?test_submitted=true` | Soru sayfası form gönderim onay durumu |

---

## Kurulum ve Çalıştırma

```bash
npm install
npm run dev
