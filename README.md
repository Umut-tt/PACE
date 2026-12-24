# Pilotluk hazırlık

Havayolu aday pilot seçimine (PACE, matematik, fizik, İngilizce, mülakat) hazırlık uygulaması. Telefona yüklenebilir ve internetsiz çalışır.

**Adres:** https://umut-tt.github.io/PACE/

- iPhone: adresi Safari'de aç, Paylaş > Ana Ekrana Ekle.
- Android: adresi Chrome'da aç, menü > Uygulamayı yükle.

İlerleme yalnızca cihazda saklanır. Bugün > "Yedekle ya da taşı" ile başka cihaza aktarılır.

## Geliştirme

Derleme adımı yok. Klasörde `python3 -m http.server` çalıştırıp `http://localhost:8000` adresini aç. Yeni dosya eklersen `sw.js` içindeki listeye de ekle ve `CACHE` adını artır. İlerleme, okuma, dinleme ve sınav görevlerinde sıra numarasıyla saklanır: yeni içeriği listelerin sonuna ekle, sırayı değiştirme.

Alıştırmalar aday anlatımlarına göre hazırlandı, gerçek sınav soruları değildir. Uygulamanın hiçbir havayoluyla bağlantısı yoktur. Yazı tipleri (Overpass, B612 Mono) SIL Open Font License ile dağıtılır, bkz. `fonts/LICENSE.txt`.
