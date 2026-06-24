const state = {
  clicked: false,
  hiddenClicked: false,
  forcedClicked: false,
  dblclicked: false,
  hovered: false,
  name: '',
  note: '',
  checks: [],
  radio: '',
  singleSelect: '',
  multiSelect: [],
  dragDropped: false,
  alertOpened: false,
  confirmResult: null,
  scrolledButtonClicked: false,
  openedTabs: [],
  submitted: false,
  submittedValue: '',
  linkClicked: false,
  hiddenWaitStarted: false,
  vanishingHidden: false,
  attachedFileName: '',
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function dump() {
  $('#state-dump').textContent = JSON.stringify(state, null, 2);
}

function setText(selector, text) {
  $(selector).textContent = text;
  dump();
}

$('#btn-click').addEventListener('click', () => {
  state.clicked = true;
  setText('#click-result', 'click: 通常クリック済み');
});

$('#btn-show-hidden').addEventListener('click', () => {
  $('#btn-hidden-click').classList.add('visible');
  setText('#click-result', 'click: 隠しボタンを表示済み');
});

$('#btn-hidden-click').addEventListener('click', () => {
  state.hiddenClicked = true;
  setText('#click-result', 'click: 表示後ボタンをクリック済み');
});

$('#btn-force').addEventListener('click', () => {
  state.forcedClicked = true;
  setText('#click-result', 'click: 覆われたボタンのclickイベント発火');
});

$('#dblclick-cell').addEventListener('dblclick', () => {
  state.dblclicked = true;
  const cell = $('#dblclick-cell');
  cell.classList.add('editing');
  cell.innerHTML = '<input id="cell-editor" aria-label="セル編集入力" value="編集モード" />';
  setText('#dblclick-result', 'dblclick: 編集モードに入りました');
  $('#cell-editor').focus();
});

$('#hover-box').addEventListener('mouseenter', () => {
  state.hovered = true;
  $('#hover-box').classList.add('hovered');
  setText('#hover-result', 'hover: マウスオーバー済み');
});

$('#text-name').addEventListener('input', (e) => {
  state.name = e.target.value;
  setText('#input-result', `input: 名前=${state.name}`);
});

$('#textarea-note').addEventListener('input', (e) => {
  state.note = e.target.value;
  setText('#input-result', `input: メモ=${state.note}`);
});

function updateChoices() {
  state.checks = $$('#check-a, #check-b').filter(el => el.checked).map(el => el.value);
  const selectedRadio = document.querySelector('input[name="radio-plan"]:checked');
  state.radio = selectedRadio ? selectedRadio.value : '';
  setText('#choice-result', `choice: checks=${state.checks.join(',') || '-'} radio=${state.radio || '-'}`);
}

$$('#check-a, #check-b, #radio-basic, #radio-pro').forEach(el => el.addEventListener('change', updateChoices));

function updateSelects() {
  state.singleSelect = $('#select-single').value;
  state.multiSelect = Array.from($('#select-multi').selectedOptions).map(opt => opt.value);
  setText('#select-result', `select: single=${state.singleSelect || '-'} multi=${state.multiSelect.join(',') || '-'}`);
}

$('#select-single').addEventListener('change', updateSelects);
$('#select-multi').addEventListener('change', updateSelects);

$('#drag-source').addEventListener('dragstart', (event) => {
  event.dataTransfer.setData('text/plain', 'tdash-drag-source');
});

$('#drop-target').addEventListener('dragover', (event) => event.preventDefault());
$('#drop-target').addEventListener('drop', (event) => {
  event.preventDefault();
  const data = event.dataTransfer.getData('text/plain');
  if (data === 'tdash-drag-source') {
    state.dragDropped = true;
    $('#drop-target').classList.add('dropped');
    setText('#drag-result', 'dragdrop: ドロップ済み');
  }
});

$('#btn-alert').addEventListener('click', () => {
  state.alertOpened = true;
  dump();
  alert('T-DASH iframe alert');
  setText('#dialog-result', 'dialog: アラート表示済み');
});

$('#btn-confirm').addEventListener('click', () => {
  state.confirmResult = confirm('T-DASH iframe confirm');
  setText('#dialog-result', `dialog: confirm=${state.confirmResult}`);
});

$('#scroll-target').addEventListener('click', () => {
  state.scrolledButtonClicked = true;
  setText('#scroll-result', 'scroll: スクロール先ボタンをクリック済み');
});


function openNamedTab(name) {
  const url = `popup.html?tab=${encodeURIComponent(name)}&ts=${Date.now()}`;
  window.open(url, '_blank', 'noopener');
  state.openedTabs.push(name);
  setText('#tab-result', `tab: ${name} を開きました`);
}

$('#btn-open-tab-a').addEventListener('click', () => openNamedTab('tab-a'));
$('#btn-open-tab-b').addEventListener('click', () => openNamedTab('tab-b-latest'));

$('#link-open-tab').addEventListener('click', () => {
  state.openedTabs.push('link-open-tab');
  setText('#tab-result', 'tab: リンクから新しいタブを開きました');
});

$('#submit-form').addEventListener('submit', (event) => {
  event.preventDefault();
  state.submitted = true;
  state.submittedValue = $('#submit-name').value;
  setText('#submit-result', `submit: 送信済み value=${state.submittedValue || '-'}`);
});

$('#normal-link').addEventListener('click', () => {
  state.linkClicked = true;
  setText('#link-result', 'link: ページ内リンクをクリック済み');
  setTimeout(() => $('#link-clicked-area').focus(), 0);
});

$('#btn-hide-message').addEventListener('click', () => {
  state.hiddenWaitStarted = true;
  state.vanishingHidden = false;
  const message = $('#vanishing-message');
  message.classList.remove('is-hidden');
  setText('#wait-hidden-result', 'wait hidden: 非表示待機を開始');
  setTimeout(() => {
    message.classList.add('is-hidden');
    state.vanishingHidden = true;
    setText('#wait-hidden-result', 'wait hidden: 対象要素が非表示になりました');
  }, 3000);
});

$('#file-upload').addEventListener('change', (event) => {
  const file = event.target.files && event.target.files[0];
  state.attachedFileName = file ? file.name : '';
  setText('#file-result', `file: ${state.attachedFileName || '未添付'}`);
});

$('#btn-reset').addEventListener('click', () => {
  location.reload();
});

dump();
