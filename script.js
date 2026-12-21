
/* ========================================
   天天小開心｜完整 script.js
======================================== */


/* ========================================
   1. 小確幸清單
   請保留原本順序與文字
======================================== */

const happinessList = [
    "煩人的同事或主管即將請長假",
    "收到一筆意外橫財",
    "天氣剛剛好",
    "收到一則讓你開心的訊息",
    "買東西剛好不用排隊",
    "隨機輪播到一首最近很喜歡的歌",
    "回家的路上風很舒服",
    "比昨天早一點睡",
    "突然發現口袋裡還有零錢",
    "有人記得你說過的小事",
    "剛好趕上要搭的車",
    "到月台捷運剛好進站",
    "看到很漂亮的天空",
    "專輯都抽到本命",
    "剛好買到最後一個想要的東西",
    "討厭的人被爆一個大料",
    "回家的路上撿到皮克敏蘑菇最後一個位子",
    "要過馬路剛好遇到行人綠燈",
    "路過麵包店剛好遇上剛出爐的麵包",
    "討厭的主管被調走",
    "有人偷偷關心你被你發現",
    "睡醒發現還有時間可以賴床",
    "吃到了想吃很久的東西",
    "剛好遇到喜歡的人",
    "風把煩惱吹走了一點",
    "走在路上看到一隻很可愛的小動物",
    "一時興起去吃喜歡的餐廳，發現他即將放長假",
    "打麻將贏好多好多錢",
    "搶到很難搶的表演門票，而且是第一排",
    "完成了一件拖很久的事情",
    "有人對你說了一句溫柔的話",
    "客戶什麼都一次就過",
    "剛好吃到最後一口喜歡的食物",
    "拉開窗簾，太陽輕輕的、溫暖的灑在房間",
    "回頭發現今天其實過得不錯",
    "天氣跟濕度都很剛剛好",
    "突然收到一個驚喜",
    "發現一朵路邊可愛的花",
    "遇到貓咪蹭蹭",
    "去健身房運動人很少",
    "晚上抬頭看到很美的月亮",
    "以為會沒位子的咖啡廳有可以入座的位置",
    "買到脆上說很好吃的食物",
    "收到朋友的花式吹捧",
    "上班途中只有綠燈一路暢通",
    "滑到戳中笑點的 Reels ",
    "喜歡的藝人加了臺灣場演出",
    "買的發票會中獎",
    "雨天發現昨天忘記在店門口的傘還在",
    "發現昨天的自己幫了今天的自己大忙",
    "下班的時候看到漂亮的天空和太陽",
    "家人買好了想吃的甜點在家等你",
    "可以自己一個人沖咖啡享受咖啡香",
    "吃到自己煮的好吃便當",
    "在城市中也感受到關心",
    "咖啡廳對面坐很帥的帥哥",
    "出門時天氣乾爽涼快沒有濕黏悶熱",
    "想吃的餐點剛好在打折",
    "搶到買一送一",
    "晚上躺在床上就直接睡著了",
    "討厭的同事被老闆罵",
    "換匯剛好有優惠匯率",
    "買的股票一片紅",
    "皮克敏集滿四顆心要回家了",
    "捷運停著等你換車",
    "遇到人很好又很有禮貌的司機",
    "看到鏡子裡的自己覺得很漂亮",
    "摸到自己的皮膚覺得很好摸",
    "有人稱讚你的香水很好聞",
    "買到超便宜的機票",
    "早上排便順暢",
    "因為幫助別人感到開心",
    "終於學了想學的東西",
    "終於看了一本想看很久的書",
    "躺在片單很久的片看完後發現很好看",
    "搶到限量免運券",
    "等紅綠燈時有樹蔭乘涼",
    "上班吃到同事送的小東西",
    "發自內心的喜歡自己，覺得自己很棒",
    "爸媽突然轉錢想要餵養你",
];


/* ========================================
   2. 取得 HTML 元素
======================================== */

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");

const nextButton = document.getElementById("nextButton");
const stopButton = document.getElementById("stopButton");
const againButton = document.getElementById("againButton");

const slotText = document.getElementById("slotText");

const month = document.getElementById("month");
const day = document.getElementById("day");
const happyContent = document.getElementById("happyContent");

const sticker = document.getElementById("themeSticker");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");


/* ========================================
   3. 遊戲狀態
======================================== */

let spinTimer = null;
let slowTimer = null;
let replayButtonTimer = null;

let gameStarted = false;
let gameStopped = false;

let selectedHappiness = "";


/* ========================================
   4. 主題分類
======================================== */

// 01 晴日自然系
const theme01 = [
    "天氣剛剛好",
    "回家的路上風很舒服",
    "看到很漂亮的天空",
    "風把煩惱吹走了一點",
    "走在路上看到一隻很可愛的小動物",
    "拉開窗簾，太陽輕輕的、溫暖的灑在房間",
    "天氣跟濕度都很剛剛好",
    "發現一朵路邊可愛的花",
    "遇到貓咪蹭蹭",
    "晚上抬頭看到很美的月亮",
    "下班的時候看到漂亮的天空和太陽",
    "出門時天氣乾爽涼快沒有濕黏悶熱",
    "等紅綠燈時有樹蔭乘涼",
];

// 02 美食療癒系
const theme02 = [
    "路過麵包店剛好遇上剛出爐的麵包",
    "吃到了想吃很久的東西",
    "一時興起去吃喜歡的餐廳，發現他即將放長假",
    "剛好吃到最後一口喜歡的食物",
    "以為會沒位子的咖啡廳有可以入座的位置",
    "買到脆上說很好吃的食物",
    "家人買好了想吃的甜點在家等你",
    "可以自己一個人沖咖啡享受咖啡香",
    "吃到自己煮的好吃便當",
    "想吃的餐點剛好在打折",
    "搶到買一送一",
];

// 03 意外好運系
const theme03 = [
    "煩人的同事或主管即將請長假",
    "收到一筆意外橫財",
    "買東西剛好不用排隊",
    "突然發現口袋裡還有零錢",
    "專輯都抽到本命",
    "剛好買到最後一個想要的東西",
    "討厭的人被爆一個大料",
    "回家的路上撿到皮克敏蘑菇最後一個位子",
    "討厭的主管被調走",
    "打麻將贏好多好多錢",
    "搶到很難搶的表演門票，而且是第一排",
    "突然收到一個驚喜",
    "喜歡的藝人加了臺灣場演出",
    "買的發票會中獎",
    "雨天發現昨天忘記在店門口的傘還在",
    "討厭的同事被老闆罵",
    "換匯剛好有優惠匯率",
    "買的股票一片紅",
    "搶到限量免運券",
    "爸媽突然轉錢想要餵養你",
];

// 04 人情溫度系
const theme04 = [
    "收到一則讓你開心的訊息",
    "有人記得你說過的小事",
    "有人偷偷關心你被你發現",
    "剛好遇到喜歡的人",
    "有人對你說了一句溫柔的話",
    "收到朋友的花式吹捧",
    "家人買好了想吃的甜點在家等你",
    "在城市中也感受到關心",
    "咖啡廳對面坐很帥的帥哥",
    "遇到人很好又很有禮貌的司機",
    "有人稱讚你的香水很好聞",
    "因為幫助別人感到開心",
    "上班吃到同事送的小東西",
];

// 05 一路順風系
const theme05 = [
    "剛好趕上要搭的車",
    "到月台捷運剛好進站",
    "要過馬路剛好遇到行人綠燈",
    "上班途中只有綠燈一路暢通",
    "捷運停著等你換車",
    "買到超便宜的機票",
];

// 06 自我充電系
const theme06 = [
    "隨機輪播到一首最近很喜歡的歌",
    "比昨天早一點睡",
    "睡醒發現還有時間可以賴床",
    "完成了一件拖很久的事情",
    "客戶什麼都一次就過",
    "回頭發現今天其實過得不錯",
    "去健身房運動人很少",
    "滑到戳中笑點的 Reels ",
    "晚上躺在床上就直接睡著了",
    "皮克敏集滿四顆心要回家了",
    "看到鏡子裡的自己覺得很漂亮",
    "摸到自己的皮膚覺得很好摸",
    "早上排便順暢",
    "終於學了想學的東西",
    "終於看了一本想看很久的書",
    "躺在片單很久的片看完後發現很好看",
    "發現昨天的自己幫了今天的自己大忙",
];


/* ========================================
   5. 建立主題對照表
======================================== */

const happinessThemeMap = new Map();

theme01.forEach(item => happinessThemeMap.set(item, "theme01.png"));
theme02.forEach(item => happinessThemeMap.set(item, "theme02.png"));
theme03.forEach(item => happinessThemeMap.set(item, "theme03.png"));
theme04.forEach(item => happinessThemeMap.set(item, "theme04.png"));
theme05.forEach(item => happinessThemeMap.set(item, "theme03.png"));
theme06.forEach(item => happinessThemeMap.set(item, "theme05.png"));


/* ========================================
   6. 特殊項目：不顯示貼紙
======================================== */

const specialHappiness = [
    "發自內心的喜歡自己，覺得自己很棒",
];


/* ========================================
   7. 抽取機制
======================================== */

// 顯示下一個隨機小確幸
function showNextHappiness() {
    const randomIndex = Math.floor(
        Math.random() * happinessList.length
    );

    if (slotText) {
        slotText.textContent = happinessList[randomIndex];
    }
}


// 開始輪播
function startSlot() {
    if (gameStarted) {
        return;
    }

    gameStarted = true;
    gameStopped = false;

    clearInterval(spinTimer);
    clearInterval(slowTimer);

    spinTimer = setInterval(function () {
        showNextHappiness();
    }, 100);
}


/* ========================================
   8. 第三頁日期與內容更新
======================================== */


function updatePage3() {
    const today = new Date();

    // 英文月份
    if (month) {
        month.textContent = today.toLocaleDateString(
            "en",
            { month: "long" }
        );
    }

    // 大日期數字
    if (day) {
        day.textContent = String(today.getDate()).padStart(2, "0");
    }

   

    // 小確幸文字：測量實際文字寬度，超出就自動縮小
    if (happyContent) {
        happyContent.textContent = selectedHappiness;

        const baseSize = 20;
        const minSize = 8;

        happyContent.style.whiteSpace = "nowrap";
        happyContent.style.fontSize = baseSize + "px";

        requestAnimationFrame(function () {
            let currentSize = baseSize;

            // 建立文字測量工具
            const range = document.createRange();
            range.selectNodeContents(happyContent);

            // 取得文字實際寬度
            let textWidth = range.getBoundingClientRect().width;
            const availableWidth = happyContent.clientWidth;

            // 超出容器就逐步縮小
            while (
                textWidth > availableWidth &&
                currentSize > minSize
            ) {
                currentSize -= 0.5;
                happyContent.style.fontSize = currentSize + "px";

                textWidth = range.getBoundingClientRect().width;
            }

            console.log(
                "文字寬度：", textWidth,
                "可用寬度：", availableWidth,
                "最後字體大小：", currentSize
            );
        });
    }


    // 主題貼紙
    if (sticker) {
        if (specialHappiness.includes(selectedHappiness)) {
            sticker.hidden = true;
            sticker.removeAttribute("src");
        } else {
            const stickerFile = happinessThemeMap.get(selectedHappiness);

            if (stickerFile) {
                sticker.src = "images/" + stickerFile;
                sticker.hidden = false;
            } else {
                sticker.hidden = true;
                sticker.removeAttribute("src");
            }
        }
    }
}

/* ========================================
   9. 第一頁 NEXT 按鈕
======================================== */

if (nextButton && page1 && page2) {
    nextButton.addEventListener("click", function () {
        page1.classList.remove("active");
        page2.classList.add("active");

        startSlot();
    });
}


/* ========================================
   10. 第二頁 STOP 按鈕
======================================== */

if (stopButton && page2 && page3) {
    stopButton.addEventListener("click", function () {
        // 避免重複按 STOP
        if (gameStopped || !gameStarted) {
            return;
        }

        gameStopped = true;
        gameStarted = false;

        clearInterval(spinTimer);
        clearInterval(slowTimer);

        // 隨機抽取最後的小確幸
        const randomIndex = Math.floor(
            Math.random() * happinessList.length
        );

        selectedHappiness = happinessList[randomIndex];

        // 減速效果
        let slowCount = 0;
        const slowTotal = 6;

        slowTimer = setInterval(function () {
            showNextHappiness();

            slowCount++;

            if (slowCount >= slowTotal) {
                clearInterval(slowTimer);
                slowTimer = null;

                setTimeout(function () {
                    // 顯示最後抽中的小確幸
                    if (slotText) {
                        slotText.textContent = selectedHappiness;
                    }

                    // 更新第三頁
                    updatePage3();

                    // 切換至第三頁
                    setTimeout(function () {
                        page2.classList.remove("active");
                        page3.classList.add("active");

                        // 先隱藏再抽一次按鈕
                        if (againButton) {
                            againButton.classList.remove("is-visible");

                            clearTimeout(replayButtonTimer);

                            // 三秒後顯示再抽一次
                            replayButtonTimer = setTimeout(function () {
                                againButton.classList.add("is-visible");
                            }, 3000);
                        }
                    }, 700);
                }, 150);
            }
        }, 180);
    });
}


/* ========================================
   11. 第三頁 AGAIN 按鈕
======================================== */

if (againButton && page2 && page3) {
    againButton.addEventListener("click", function () {
        // 清除所有計時器
        clearInterval(spinTimer);
        clearInterval(slowTimer);
        clearTimeout(replayButtonTimer);

        // 隱藏再抽一次按鈕
        againButton.classList.remove("is-visible");

        // 重設遊戲狀態
        gameStarted = false;
        gameStopped = false;
        selectedHappiness = "";

        // 回到第二頁
        page3.classList.remove("active");
        page2.classList.add("active");

        // 重新開始輪播
        startSlot();
    });
}


/* ========================================
   12. 背景音樂播放／暫停
======================================== */

if (musicToggle && backgroundMusic) {
    musicToggle.addEventListener("click", async function () {
        if (backgroundMusic.paused) {
            try {
                await backgroundMusic.play();

                musicToggle.classList.add("is-playing");
                musicToggle.setAttribute("aria-label", "暫停背景音樂");
                musicToggle.setAttribute("aria-pressed", "true");
            } catch (error) {
                console.error("背景音樂播放失敗：", error);
            }
        } else {
            backgroundMusic.pause();

            musicToggle.classList.remove("is-playing");
            musicToggle.setAttribute("aria-label", "播放背景音樂");
            musicToggle.setAttribute("aria-pressed", "false");
        }
    });
}


/* ========================================
   13. 初始化
======================================== */

// 頁面載入時先更新日期
(function initializePage() {
    const today = new Date();

    if (month) {
        month.textContent = today.toLocaleDateString(
            "en",
            { month: "long" }
        );
    }

    if (day) {
        day.textContent = String(today.getDate()).padStart(2, "0");
    }
})();
