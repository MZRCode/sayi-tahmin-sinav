# Rastgele Sayı Oyunu
Bu projeyi React Native ve Expo kullanarak hazırladığım bir sayı tahmin oyunudur. Uygulama 0 ile 19 arasında rastgele bir sayı tutar ve oyuncuya bu sayıyı bulması için 3 hak verir.

## Nasıl Çalışır?
Uygulama açıldığında önce bir giriş ekranı gösterilir. Kullanıcı 'Oyuna Başla' butonuna bastığında oyun ekranı açılır.

Oyun mantığı kısaca şu şekilde:
- Uygulama arka planda '0-19' arasında rastgele bir sayı üretir.
- Kullanıcı tahminini girip 'Tahmin Et' butonuna basar.
- Tahmin yanlışsa uygulama 'daha büyük' veya 'daha küçük' bir sayı tahmin et diye bir ipucu verir.
- Kullanıcı toplam 3 kez tahmin yapabilir.
- Doğru tahminde oyun kazanılır ve konfeti efekti gösterilir.
- Haklar biterse doğru sayı ekranda gösterilir.
- 'Yeniden Başlat' butonu ile yeni bir oyun başlatılabilir.

## Kullanim
Projeyi çalıştırmak için:

1. olarak Terminal'i açın ve 'npm install' yazın.
2. olarak ise indirme işlemi tamamlandığında 'npm start' yazın.
3. Telefonunuza Expo Go uygulamasını indirin ve 'npm start' yazdığınızda çıkan QR'ı Uygulamada ki 'Scan QR code" seçeneğine basıp okutun bu kadar.

NOT: Linux kullandığım için Expo Go kullanıyorum, Android SDK indirmek uzun sürüyor Linuxda bu yüzden. Eğer ki Android SDK kuruluysa 'npm run android' yazarak APK alabilirsiniz.

## Dosya Yapısı
- `App.js`: Tüm ekranlar, oyun mantığı, can sistemi ve animasyonlar bu dosya içindedir.
- `app.json`: Expo proje ayarları bulunur.
- `package.json`: Projede kullanılan paketler ve çalıştırma komutları bulunur.

## Özet Mantık
Bu uygulama temel olarak 'state' mantığı ile çalışır:
- `secretNumber`: Uygulamanın tuttuğu gizli sayı
- `attemptsLeft`: Kalan tahmin hakkı
- `guess`: Kullanıcının girdiği tahmin
- `message`: Ekranda gösterilen durum mesajı
- `gameOver`: Oyunun bitip bitmediği bilgisi

Tahmin doğruysa oyun biter. Tahmin yanlışsa hak azalır. Hak '0' olursa oyun kaybedilir.