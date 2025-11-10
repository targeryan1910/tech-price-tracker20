const fs = require('fs');
const puppeteer = require('puppeteer');

const products = [
  { name: "MSI MAG Forge 100M Kasa", url: "https://www.n11.com/urun/msi-mag-forge-100m-temperli-cam-2x120mm-1x120mm-argb-fan-psu-yok-gaming-siyah-kasa-59165498", selector: ".newPrice" },
  { name: "Vento VG3400S Kasa", url: "https://www.n11.com/urun/vento-vg3400s-650w-80-psu-gaming-kasa-74763052", selector: ".newPrice" },
  { name: "Hiper Zoe Gaming Rainbow Kasa", url: "https://www.n11.com/urun/hiper-zoe-gaming-rainbow-mid-atx-750w-80-bronz-psu-kasa-57557871", selector: ".newPrice" },
  { name: "ATX PowerBoost VK-C12B Kasa", url: "https://www.n11.com/urun/atx-powerboost-vk-c12b-tempered-glass-rgb-fan-siyah-kasa-psu-yok-3052867", selector: ".newPrice" },
  { name: "Gigabyte Gaming A16", url: "https://www.n11.com/urun/gigabyte-gaming-a16-cth-24-i7-13620h-24-gb-512-gb-ssd-8-gb-rtx5050-16-free-dos-dizustu-bilgisayar-102657890", selector: ".newPrice" },
  { name: "Gigabyte A620M-H Anakart", url: "https://www.n11.com/urun/gigabyte-a620m-h-amd-a620-6400-mhz-oc-ddr5-soket-am5-matx-anakart-41504163", selector: ".newPrice" },
  { name: "MSI B650 Gaming Plus WiFi Anakart", url: "https://www.n11.com/urun/msi-b650-gaming-plus-wifi-amd-b650-7200-mhz-oc-ddr5-soket-am5-atx-anakart-42755182", selector: ".newPrice" },
  { name: "MSI A520M-A PRO Anakart", url: "https://www.n11.com/urun/msi-a520m-a-pro-amd-a520-4600-mhz-oc-ddr4-soket-am4-matx-anakart-1573495", selector: ".newPrice" },
  { name: "Patriot Viper Venom 16GB RAM", url: "https://www.n11.com/urun/patriot-pvv516g60c30-viper-venom-16-gb-1x16-gb-ddr5-6000-mhz-cl30-gaming-ram-65799260", selector: ".newPrice" },
  { name: "Corsair Vengeance 32GB RAM", url: "https://www.n11.com/urun/corsair-vengeance-cmk32gx5m2e6000z36-32gb-2x16-gb-ddr5-6000-mhz-cl36-amd-ram-47164280", selector: ".newPrice" },
  { name: "Corsair Vengeance RGB 32GB RAM", url: "https://www.n11.com/urun/corsair-vengeance-rgb-cmh32gx5m2b5600z36k-32-gb-2x16-5600-mhz-cl36-ram-29041775", selector: ".newPrice" },
  { name: "Asus TUF Gaming A16", url: "https://www.n11.com/urun/asus-tuf-gaming-a16-fa608pp-qt031-r9-8940hx-32-gb-1-tb-ssd-rtx-5070-16-dizustu-bilgisayar-84265551", selector: ".newPrice" },
  { name: "HP Victus Gaming 15", url: "https://www.n11.com/urun/hp-victus-gaming-15-fa2013nt-bv7w9ea-i7-240h-16-gb-1-tb-ssd-rtx5060-156-w11h-dizustu-bilgisayar-96592323", selector: ".newPrice" },
  { name: "Asus TUF Gaming F16", url: "https://www.n11.com/urun/asus-tuf-gaming-f16-fx607vj-rl057-core-5-210h-16-gb-512gb-ssd-rtx3050-free-dos-dizustu-bilgisayar-97868197", selector: ".newPrice" },
  { name: "Erazer Deputy P60", url: "https://www.n11.com/urun/erazer-deputy-p60-md62684-r32-i7-12650h-32-gb-1-tb-ssd-rtx4070-156-free-dos-dizustu-bilgisayar-93838257", selector: ".newPrice" }
];

async function scrape() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  const results = [];

  for (const p of products) {
    try {
      await page.goto(p.url, { waitUntil: 'networkidle2', timeout: 60000 });
      const priceText = await page.$eval(p.selector, el => el.innerText);
      results.push({
        name: p.name,
        link: p.url,
        price: priceText.trim(),
        updatedAt: new Date().toISOString()
      });
      console.log(`${p.name} → ${priceText}`);
    } catch (err) {
      console.log(`${p.name} fiyat çekilemedi:`, err.message);
    }
  }

  await browser.close();
  fs.writeFileSync('data.json', JSON.stringify(results, null, 2));
}

scrape();
