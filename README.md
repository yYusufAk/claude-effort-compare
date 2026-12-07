# Claude 5.5: effort seviyesine göre zekâ, maliyet ve hız

**Türkçe** · [English](README.en.md)

Claude Opus 5.5, Sonnet 5.5 ve Haiku 5.5'in beş effort seviyesinde (low, medium, high, xhigh, max) ne kadar zeki, ne kadar pahalı ve ne kadar hızlı olduğunu yan yana gösteren küçük bir sayfa. Amaç, "hangi işte hangi model, hangi effort" sorusuna rakamla cevap vermek.

**Canlı sayfa:** https://yyusufak.github.io/claude-effort-compare/ (fareyle grafiklerin üstüne gelince değerler görünür; sağ üstten dil değişir)

Veri: [Artificial Analysis](https://artificialanalysis.ai) Intelligence Index v5, ücretsiz Data API, 7 Aralık 2026.

## Kısa sonuç

- **En zeki:** Opus 5.5 Max, 59 puan. Görev başı $10,04, cevabın başlaması ~5 dakika.
- **En mantıklı üst seviye:** Opus 5.5 XHigh. 58 puan, görev başı $6,05, cevap ~1 dakikada başlıyor.
- **Sonnet 5.5 Max'ı seçme:** Opus 5.5 XHigh ondan hem daha ucuz hem daha zeki.
- **Haiku 5.5 çok ucuz:** Max'ta bile görev başı $0,41. Puanı 37'de kalıyor.
- **Effort yazma hızını değiştirmiyor, bekleme süresini değiştiriyor:** Low'da cevap birkaç saniyede başlıyor, Max'ta 3–5 dakika sürüyor.

## Ne zaman hangisi?

![Ne zaman hangisi](docs/img/tr/ne-zaman.png)

## Grafikler

### Zekâ puanı

![Zekâ puanı](docs/img/tr/zeka.png)

### Görev başı maliyet

![Görev başı maliyet](docs/img/tr/maliyet.png)

### Hız: cevabın başlaması için bekleme

![Hız](docs/img/tr/hiz.png)

### Zekâ–maliyet haritası

Sol üst en iyisi. Kesikli çizgi verimli sınır: dolu noktalardan daha ucuz ve en az onlar kadar zeki başka seçenek yok.

![Zekâ–maliyet haritası](docs/img/tr/harita.png)

### Puan başına maliyet

![Puan başına maliyet](docs/img/tr/oran.png)

### Mantıklı seçenekler

![Mantıklı seçenekler](docs/img/tr/mantikli.png)

## Rakamlar ne anlama geliyor?

| Ölçü | Anlamı |
|---|---|
| Zekâ puanı | Artificial Analysis Intelligence Index: akıl yürütme, kod, bilgi ve ajan görevlerinden oluşan testlerin birleşik puanı. |
| Görev başı maliyet | Artificial Analysis'in testi çalıştırırken ödediği tutarın görev başına ortalaması. Giriş, çıkış ve düşünme tokenları dahil, liste fiyatıyla. |
| İlk cevap | İstek gönderildikten sonra cevabın ilk tokenı gelene kadar geçen ortalama süre. Düşünme süresi buna dahil. |
| Token/sn | Cevap başladıktan sonraki yazma hızı. |
| Effort | API'de `output_config.effort` ile seçilir. Varsayılan: Opus 5.5 ve Haiku 5.5'te medium, Sonnet 5.5'te high. |

**Sınırlar:** Bunlar Artificial Analysis'in test görevleri. Senin işinde tutar ve süre farklı çıkar: prompt uzunluğu, önbellek (cache) ve indirimler sonucu değiştirir. Sıralama ise genelde aynı kalır.

## Kendin çalıştır

Sayfa tek bir statik HTML dosyası, kurulum istemez. `index.html`'yi tarayıcıda açman yeter.

Veriyi yenilemek için:

1. [artificialanalysis.ai](https://artificialanalysis.ai) üzerinden ücretsiz API anahtarı al (günde 100 istek).
2. Repo köküne `.env` dosyası koy: `AA_API_KEY=anahtarın` (bu dosya `.gitignore`'da, GitHub'a gitmez).
3. Çalıştır:

```bash
node scripts/fetch-aa.mjs          # data/claude55.json ve data/claude55.js dosyalarını yazar
python scripts/screenshots.py      # README görüntülerini yeniden çizer (pip install playwright gerekir)
```

**Otomatik güncelleme:** `.github/workflows/veri-guncelle.yml` her pazartesi veriyi çeker. Rakamlar değiştiyse grafikleri yeniden çizip commit eder. Çalışması için repo ayarlarında `AA_API_KEY` adında bir secret ekle (Settings → Secrets and variables → Actions).

## Dosyalar

```
index.html, style.css, app.js   sayfa (d3.js, Türkçe/İngilizce)
data/claude55.json              veri (data/claude55.js aynı verinin sayfa için hali)
scripts/fetch-aa.mjs            veriyi Artificial Analysis API'sinden çeker
scripts/screenshots.py          README görüntülerini üretir
docs/img/tr, docs/img/en        grafik görüntüleri
```

## Benzer çalışmalar

- [Joeysoda/model-compass](https://github.com/Joeysoda/model-compass): modelleri zekâ ve maliyete göre karşılaştıran araç.
- [terryds/bestvaluemodel](https://github.com/terryds/bestvaluemodel): tüm modeller için zekâ–fiyat karşılaştırması.
- [LLM Pareto frontier](https://paraplouis.github.io/llm-pareto-frontier/): modeller arası verimli sınır grafiği.

Bu repo daha dar bir soruya bakıyor: aynı ailede effort seviyesi değişince ne oluyor?

## Kaynak ve lisans

- Veri [Artificial Analysis](https://artificialanalysis.ai)'e aittir ve kaynak gösterilerek kullanılmıştır.
- Bu proje Anthropic ya da Artificial Analysis ile bağlantılı değildir.
- Kod [MIT](LICENSE) lisanslıdır.
