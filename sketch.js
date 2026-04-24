let fontSizeSlider;
let textInput;
let jumpButton;
let siteSelector;
let effectRadio;
let colorPicker;
let currentEffect = '一般性';
let isJumping = false;

function setup() {
  // 初始化全螢幕畫布
  createCanvas(windowWidth, windowHeight);

  // 建立滑桿：範圍 15-80，預設值 32
  fontSizeSlider = createSlider(15, 80, 32);
  fontSizeSlider.position(20, 20);
  fontSizeSlider.style('width', '200px');

  // 建立輸入方框：預設文字 'Hello p5.js'
  textInput = createInput('Hello p5.js');
  textInput.position(20, 60);
  textInput.style('width', '200px');
  textInput.style('padding', '5px');

  // 建立按鈕：文字 '切換跳動'
  jumpButton = createButton('切換跳動');
  jumpButton.position(20, 100);
  jumpButton.style('width', '200px');
  
  // 綁定按鈕點擊事件，切換 isJumping 狀態
  jumpButton.mousePressed(() => {
    isJumping = !isJumping;
  });

  // 建立下拉式選單
  siteSelector = createSelect();
  // 設定選單位置在跳動按鈕的右邊
  siteSelector.position(jumpButton.x + jumpButton.width + 10, jumpButton.y);
  siteSelector.style('width', '150px');
  // 加入選項
  siteSelector.option('淡江大學', 'https://www.tku.edu.tw');
  siteSelector.option('p5.js 官網', 'https://p5js.org');
  siteSelector.option('Google', 'https://www.google.com');
  siteSelector.changed(changeWebsite); // 綁定事件

  // 建立選鈕
  effectRadio = createRadio();
  effectRadio.position(siteSelector.x + siteSelector.width + 10, siteSelector.y);
  effectRadio.option('一般性');
  effectRadio.option('旋轉');
  effectRadio.option('大小');
  effectRadio.selected('一般性');
  effectRadio.changed(changeEffect);

  // 建立顏色選擇器：預設黑色
  colorPicker = createColorPicker('#000000');
  colorPicker.position(20, 140);
  
}

function draw() {
  background(240);

  // 取得滑桿與輸入框的即時數值
  let currentSize = fontSizeSlider.value();
  let content = textInput.value();

  // 若輸入框為空則不繪製
  if (content.length === 0) return;

  // 設定文字樣式
  textSize(currentSize);
  textAlign(LEFT, TOP);
  fill(colorPicker.value()); // 使用顏色選擇器的值

  // 計算排版間距
  let spacingX = textWidth(content) + 20; // 水平間距
  let spacingY = currentSize + 50; // 垂直間距
  
  if (spacingX < 20) spacingX = 20; // 防呆

  let row = 0;
  // 使用巢狀迴圈繪製文字，從 y=200 開始以避開介面元件
  for (let y = 200; y < height; y += spacingY) {
    let col = 0;
    for (let x = 0; x < width; x += spacingX) {
      let yOffset = 0;
      if (isJumping) {
        let phaseShift = col * 0.5;
        let direction = (row % 2 === 0) ? 1 : -1; // 偶數行與奇數行方向相反
        yOffset = sin(frameCount * 0.1 + phaseShift) * 10 * direction;
      }

      // 根據效果變數，修改文字的顯示方式
      push();
      translate(x, y); // 先移動到基礎位置
      switch (currentEffect) {
        case '旋轉':
          // 文字以左邊為基準，做-90度轉到90度
          let angle = sin(frameCount * 0.05 + col * 0.3 + row * 0.2) * HALF_PI;
          rotate(angle);
          text(content, 0, yOffset); // yOffset 加在這裡
          break;
        case '大小':
          // 文字從現有的文字大小變大30%，然後又恢復原本大小
          let scaleFactor = map(sin(frameCount * 0.1 + col * 0.4 + row * 0.2), -1, 1, 1, 1.3);
          scale(scaleFactor);
          text(content, 0, yOffset); // yOffset 加在這裡
          break;
        default: // '一般性'
          text(content, 0, yOffset); // yOffset 加在這裡
          break;
      }
      pop();
      col++;
    }
    row++;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// 改變 iframe 網站內容的函式
function changeWebsite() {
  const siteUrl = siteSelector.value();
  const iframe = select('#website-frame'); // 透過 id 選取 iframe
  if (iframe) {
    iframe.attribute('src', siteUrl);
  }
}

// 獲取選鈕的值，並設定 effect 變數
function changeEffect() {
  currentEffect = effectRadio.value();
}