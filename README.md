# 🛰️ SUP Plugin Analyzer (Ultimate Edition)

**SUP CLI** ekosistemi için geliştirilmiş, yüksek performanslı ve gerçek zamanlı bir **Sistem Analiz ve Proje Denetim Paneli.**

---

## 💠 Genel Bakış

Bu eklenti, geliştirme ortamınızı ve donanım kaynaklarınızı tek bir ekrandan yönetmeniz için hibrit bir veri mimarisi sunar. Terminal üzerinden sisteminizin röntgenini çekmenize olanak tanırken, projenizin bağımlılık sağlığını da anlık olarak raporlar.

## 🚀 Öne Çıkan Özellikler

* **Derinlemesine Donanım Analizi:** İşlemci (CPU) çekirdek yükü, GPU modeli, Anakart bilgisi ve BIOS sürümü tespiti.
* **Canlı Performans Metriği:** RAM kullanımı ve disk (C:) doluluk oranlarını saniyelik güncellemelerle izleme.
* **Proje Bütünlük Denetimi:** `sup-lock.json` kontrolü ve aktif bağımlılıkların (dependencies) anlık takibi.
* **Sistem Bağlantı Katmanı:** Yerel IP, Hostname ve sistem çalışma süresi (Uptime) verileri.
* **Görsel Hiyerarşi:** Karmaşadan uzak, bloklar halinde gruplandırılmış profesyonel terminal arayüzü.

## 🛡️ Güvenlik ve Yetkilendirme

Bu modül, **@eozdemir23** tarafından imzalanmış "Resmi Eklenti" statüsündedir. SUP CLI'ın güvenlik katmanı ile tam entegre çalışır:

1.  **Resmi İmza:** `verify` protokolü sayesinde kod bütünlüğü ve yazar yetkisi sistem tarafından doğrulanır.
2.  **VIP Erişim:** Gelişmiş donanım verilerini çekmek için gereken düşük seviyeli sistem komutlarını (`wmic`, `exec`) güvenli protokollerle yürütür.
3.  **Güvenli Alan:** Resmi yazar doğrulaması sayesinde kod taramalarından muaf tutularak tam yetkiyle çalışır.

## ⚙️ Kurulum

**SUP CLI**'ın yerleşik paket yöneticisini kullanarak doğrudan GitHub üzerinden saniyeler içinde kurabilirsiniz:

```bash
sup install [https://github.com/eozdemir23/sup-plugin-analyzer](https://github.com/eozdemir23/sup-plugin-analyzer)

🖥️ Kullanım
Kurulum tamamlandıktan sonra, herhangi bir proje dizininde paneli başlatmak için:

Bash
sup analyzer

📋 Teknik Gereksinimler
SUP CLI: v1.4.0 veya üzeri.
İşletim Sistemi: Windows (Gelişmiş donanım sorguları için gereklidir).
Node.js: v24.0.0+

Geliştirici: Muhammed Emin Özdemir (@eozdemir23)
Bu proje SUP CLI ekosisteminin bir parçasıdır.
