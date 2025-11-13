Arsitektur CiLik — Next.js + Tailwind + EmailJS (ready-to-deploy)

Cara pakai lokal:
1. unzip Arsitektur-CiLik.zip
2. cd Arsitektur-CiLik
3. npm install
4. npm run dev
5. buka http://localhost:3000

Catatan:
- EmailJS credentials already embedded in the client code:
  SERVICE_ID = service_fvkfbbe
  TEMPLATE_ID = template_8qeaba8
  PUBLIC_KEY = 4V1oxsoxCVY-unCEd

- WhatsApp redirect uses: +62882020068545

Deploy ke Vercel:
1. Buat repo GitHub dari folder ini atau upload zip ke Vercel import.
2. Import project di Vercel dan deploy (Next.js otomatis terdeteksi).

Keamanan:
- Saat siap produksi, pertimbangkan untuk memindahkan logika pengiriman email ke server (API route) supaya PUBLIC_KEY tidak terekspos di client."# arsitektur-ciilik" 
