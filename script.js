// 1. 資料陣列 (用 let 方便之後操作)

let restaurants = [
  {
    name: "亞大快餐",
    rating: "4.2 (182 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipP6EkCkRSAqXrEAQDU4RHuZRH2KJYd8M3-rF-s=s1600",
    address: "台中市霧峰區柳豐六街 26 號",
    type: "快餐",
  },
  {
    name: "瀧澤屋料理食堂",
    rating: "4.0 (346 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipNZVYSsGXbMD8wQfhCeP6wS0W4vQ2WKWVjvZIp4=s1600",
    address: "台中市霧峰區柳豐二街 47 號",
    type: "日式",
  },
  {
    name: "淡大老張牛肉麵",
    rating: "3.9 (231 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipNXN3YVqFhVzJJmDEANMSqMqLIx6FX2LJpVHJ4=s1600",
    address: "台中市霧峰區柳豐路 462 號",
    type: "麵食",
  },
  {
    name: "尚品蒸餃",
    rating: "4.2 (117 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipMbCxQ0JAfFN7V-nKH4bYa-_Pq30EM-PnFc89k=s1600",
    address: "台中市霧峰區柳豐路 480 號",
    type: "蒸餃/麵食",
  },
  {
    name: "米谷食堂",
    rating: "4.6 (50 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipOLs2KM8LhNrS0Pb5p5hKJkqG1J8jD4MNq3kFH4=s1600",
    address: "台中市霧峰區柳豐路 398 號",
    type: "家常",
  },
  {
    name: "米雅屋",
    rating: "4.5 (152 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipOolqSRKuPSOfX6K3EV0kRLJH4P-NJWrJEW_IH0=s1600",
    address: "台中市霧峰區柳豐路 342 號",
    type: "小吃",
  },
  {
    name: "清心好素館福新店",
    rating: "4.5 (258 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipNQkZ_YuTxB_VNXZdZvTd7QS0PZW6y-n4pVe-I=s1600",
    address: "台中市霧峰區福新路 280 號",
    type: "素食",
  },
  {
    name: "金丰饌平價鐵板燒",
    rating: "4.0 (322 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipNNlW2KkY8dEpLTBP9l5F_cVPjjSCXzXx5aMlM=s1600",
    address: "台中市霧峰區中正路 1269 號",
    type: "鐵板燒",
  },
  {
    name: "鍋裡．鍋物",
    rating: "3.7 (148 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipMqkjZjL-4nj2yXHEY3TkW1pWh6WM4tS6c5ZYs=s1600",
    address: "台中市霧峰區育群路 15 號",
    type: "火鍋",
  },
  {
    name: "麵屋黑心",
    rating: "4.1 (474 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipP9G1p5X01bHHhwwXLT7hCdLlBsrDz7GCJxaWY=s1600",
    address: "台中市霧峰區育群路 264 號",
    type: "拉麵",
  },
  {
    name: "森釧鍋物",
    rating: "4.3 (256 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipNZL_GQ9BNPe-9TTYJ4IECa-P9j_Dw-3HkBaL8=s1600",
    address: "台中市霧峰區振德街 16 號",
    type: "火鍋",
  },
  {
    name: "糧-私房手作廚房",
    rating: "4.4 (602 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipP_c9ZHeSGQW-BYdQlPsaqNVVN8MEHlQf7PH-5A=s1600",
    address: "台中市霧峰區民主街 69 號 1 樓",
    type: "手作料理",
  },
  {
    name: "峰之饌複合式餐廳",
    rating: "4.6 (3,061 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipNifbZBtX_7J9G5qREF0kfNLf0c9LW9R_hQumU=s1600",
    address: "台中市霧峰區草湖路 2 號",
    type: "複合式",
  },
  {
    name: "光復新村市場牛肉麵",
    rating: "4.0 (748 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipMn7U5vNhpKm4cHc3Yl1ZzQwBZ7C8_l6xXYRxI=s1600",
    address: "台中市霧峰區新生路 77 號",
    type: "麵食",
  },
  {
    name: "祥鶴日本料理店",
    rating: "3.9 (1,379 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipMY6QQI2JC-Qu4iOh6GYfKy1PrSJZp_fTMqxew=s1600",
    address: "台中市霧峰區林森路 784 號",
    type: "日式",
  },
  {
    name: "Butter 巴特手作晨食",
    rating: "4.8 (1,408 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipPaF9FiE0mHLJGb7PEEtX6eLv5aRzAMsInJBaQ=s1600",
    address: "台中市霧峰區中正路 1096 號",
    type: "早午餐",
  },
  {
    name: "敘 MODERN",
    rating: "4.1 (271 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipMu7R4qExhUPfJAqJxN6CRzBx0Lq-E_1IHp2Y=s1600",
    address: "亞大現代美術館 1 樓",
    type: "義式/西式",
  },
  {
    name: "亞蒂菲姊妹廚房",
    rating: "4.2 (校內)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipOKwIlXoSvZOuXCq-Tz2fJTKfkqHgcTm72-dek=s1600",
    address: "亞大資電大樓 1 樓",
    type: "校內家常",
  },
  {
    name: "秉峯鍋燒店",
    rating: "2.9 (243 則)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipNxv4Hk_8sP0fkSWa7ym2mTEkJN7zyqXt9o6o=s1600",
    address: "台中市霧峰區柳豐三街 11 號",
    type: "鍋燒",
  },
  {
    name: "熊轉家餐酒館",
    rating: "4.0 (餐酒館)",
    image:
      "https://lh3.googleusercontent.com/p/AF1QipOJPqBY3N-G1R7QRQF-9OA6O3_b7VrWbBmgC4=s1600",
    address: "台中市霧峰區樹仁路 276 號",
    type: "餐酒館",
  },
];

const btn = document.getElementById("pickBtn");
const resultDisplay = document.getElementById("result");
let currentIndex = -1;

// 更新顯示函數
// 更新顯示函數
// 更新顯示函數
function pickDinner() {
  if (restaurants.length === 0) {
    resultDisplay.innerHTML = "<h2>全部都被妳剔除啦！沒東西吃囉 QAQ</h2>";
    return;
  }

  currentIndex = Math.floor(Math.random() * restaurants.length);
  const shop = restaurants[currentIndex];
  const backupImageUrl = "https://placehold.co/400x300?text=圖片載入中...";

  // 💡 產生 Google 地圖導航連結
  // encodeURIComponent 會幫我們把地址裡的中文轉換成網址能讀取的編碼
  const mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(shop.address)}`;

  resultDisplay.innerHTML = `
    <div class="shop-card">
        <img src="${shop.image}" 
             alt="${shop.name}" 
             onerror="this.onerror=null; this.src='${backupImageUrl}';" 
             style="width: 100%; height: 200px; object-fit: cover; border-radius: 12px; margin-bottom: 15px;">
        
        <h2 style="color: #e91e63; margin-top: 10px;">${shop.name}</h2>
        <p><strong>🍴 類型：</strong>${shop.type}</p>
        <p><strong>⭐ 評分：</strong>${shop.rating}</p>
        <p><strong>📍 地址：</strong>${shop.address}</p>
        
        <div style="margin-top: 20px; display: flex; gap: 10px; justify-content: center;">
            <a href="${mapUrl}" target="_blank" style="text-decoration: none;">
                <button style="background-color: #4285F4; color: white; border: none; font-size: 0.9rem; padding: 10px 20px; border-radius: 5px; cursor: pointer; font-weight: bold;">📍 帶我去吃</button>
            </a>

            <button onclick="removeCurrent()" style="background-color: #666; color: white; border: none; font-size: 0.9rem; padding: 10px 15px; border-radius: 5px; cursor: pointer;">這家先不要</button>
        </div>
    </div>
  `;
}

// 刪除邏輯
function removeCurrent() {
  if (currentIndex !== -1) {
    const removedName = restaurants[currentIndex].name;
    restaurants.splice(currentIndex, 1);

    // 優化：不需要按確定，直接幫她抽下一家！
    console.log(`已排除：${removedName}`);
    pickDinner();
  }
}

btn.addEventListener("click", pickDinner);
