# T-DASH iframe 標準動作検証デモ

T-DASHなどのWebテスト自動化ツールで、`iframe` 内の標準動作を検証するための静的サイトです。GitHub Pagesにそのまま公開できます。

## 目的

`t-dash` の Webアプリ標準動作には、iframe/frame内の要素操作に使う「フレームを選択する」「フレームの選択を解除する」があります。また、マウス操作には「要素をクリックする」「ダブルクリックする」「マウスオーバーする」「ドラッグする」「ドロップする」「要素が見つかるまでスクロールする」などがあります。

このデモでは、親ページの中に `iframe#tdash-test-frame` を置き、その中に各操作対象を配置しています。

## ファイル構成

```text
.
├── index.html      # 親ページ。iframeを配置
├── frame.html      # iframe内の検証ページ
├── frame.js        # iframe内イベント処理
├── styles.css      # 共通スタイル
└── tests/
    ├── playwright.spec.ts
    └── selenium_sample.py
```

## GitHub Pagesで公開する手順

1. このフォルダの中身をGitHubリポジトリにpushします。
2. GitHubの `Settings > Pages` を開きます。
3. `Build and deployment` で `Deploy from a branch` を選びます。
4. Branchを `main`、folderを `/root` にします。
5. 表示されたURLにアクセスします。

## 主な検証対象

親ページ側:

- `#tdash-test-frame` iframe
- `#parent-click` 親ページのクリック確認用ボタン

iframe内:

- `#btn-click` 通常クリック
- `#btn-show-hidden` 非表示要素を表示
- `#btn-hidden-click` 表示後クリック
- `#btn-force` 覆われたボタン
- `#dblclick-cell` ダブルクリックで編集モード化
- `#cell-editor` ダブルクリック後に出現する入力欄
- `#hover-box` マウスオーバー
- `#text-name` テキスト入力
- `#textarea-note` テキストエリア入力
- `#check-a`, `#check-b` チェックボックス
- `#radio-basic`, `#radio-pro` ラジオボタン
- `#select-single` 単一選択
- `#select-multi` 複数選択
- `#drag-source`, `#drop-target` ドラッグ&ドロップ
- `#btn-alert` アラート
- `#btn-confirm` 確認ダイアログ
- `#scroll-target` iframe内スクロール後にクリック
- `#state-dump` 操作結果のJSON表示

## T-DASHでの使い方イメージ

1. URLへアクセスする
2. フレームを選択する  
   - 対象: `iframe#tdash-test-frame` など
3. iframe内の要素に対して標準動作を実行する
   - 例: `#dblclick-cell` に「ダブルクリックする」
4. 結果要素を検証する
   - 例: `#dblclick-result` のテキストが `dblclick: 編集モードに入りました`
   - 例: `#cell-editor` が表示される
5. フレームの選択を解除する
6. 親ページ側の要素を操作する

## Playwright例

```ts
import { test, expect } from '@playwright/test';

test('iframe内でダブルクリックできる', async ({ page }) => {
  await page.goto('http://localhost:8000');
  const frame = page.frameLocator('#tdash-test-frame');

  await frame.locator('#dblclick-cell').dblclick();
  await expect(frame.locator('#cell-editor')).toBeVisible();
  await expect(frame.locator('#dblclick-result')).toHaveText('dblclick: 編集モードに入りました');
});
```

## Selenium Python例

```python
from selenium.webdriver.common.by import By
from selenium.webdriver.common.action_chains import ActionChains
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

wait = WebDriverWait(driver, 10)
driver.get('http://localhost:8000')

iframe = wait.until(EC.presence_of_element_located((By.CSS_SELECTOR, '#tdash-test-frame')))
driver.switch_to.frame(iframe)

target = wait.until(EC.element_to_be_clickable((By.CSS_SELECTOR, '#dblclick-cell')))
ActionChains(driver).double_click(target).perform()

assert wait.until(EC.visibility_of_element_located((By.CSS_SELECTOR, '#cell-editor')))
assert driver.find_element(By.CSS_SELECTOR, '#dblclick-result').text == 'dblclick: 編集モードに入りました'

driver.switch_to.default_content()
```

## ローカル確認

```bash
python3 -m http.server 8000
```

その後、`http://localhost:8000` を開いてください。

## 追加したiframe内検証項目

今回、既存の iframe 標準動作検証サイトに以下を追加しています。

### タブを選択する / 最新のタブに切り替える

iframe内の以下の要素から新しいブラウザタブを開けます。

- `#btn-open-tab-a` タブAを開く
- `#btn-open-tab-b` タブBを開く。最新タブ切り替えの確認用
- `#link-open-tab` リンククリックで新しいタブを開く

新しく開くページは `popup.html` です。新規タブ側では以下を確認できます。

- `#opened-tab-status`
- `#popup-confirm-button`
- `#popup-result`

### 送信ボタンをクリックする

iframe内のフォーム送信を確認できます。

- `#submit-name` 送信用テキスト入力
- `#btn-submit` 送信ボタン
- `#submit-result` 送信結果

フォームは実際にページ遷移せず、submitイベントを受けて `state-dump` に状態を残します。

### リンクをクリックする

iframe内のページ内リンクを確認できます。

- `#normal-link` ページ内リンク
- `#link-clicked-area` 到達先
- `#link-result` 結果表示

### 要素が非表示になるまで待機する

iframe内で、クリック後に対象要素が3秒後に非表示になります。

- `#btn-hide-message` 非表示処理を開始するボタン
- `#vanishing-message` 非表示待機対象
- `#wait-hidden-result` 結果表示

### ファイルを添付する

iframe内のファイル添付操作を確認できます。

- `#file-upload` ファイル入力
- `#file-result` 添付結果

ファイル名は `state-dump` の `attachedFileName` にも反映されます。

## T-DASHでの追加確認イメージ

1. 親ページを開く
2. `iframe#tdash-test-frame` を対象に「フレームを選択する」
3. iframe内で対象動作を実行する
4. iframe内の `#state-dump` または各 `*-result` 要素で結果を確認する
5. 新規タブを開いた場合は「最新のタブに切り替える」または「タブを選択する」で `popup.html` に切り替える
6. 必要に応じて「フレームの選択を解除する」で親ページへ戻る
