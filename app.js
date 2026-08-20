/* ================= Kedai Tungkal — E-Wallet Prototype (UI/UX simulasi) ================= */

var KEY = "kt_wallet_state_v1";

function loadState(){
  var raw = localStorage.getItem(KEY);
  if(raw){
    try { return JSON.parse(raw); } catch(e){}
  }
  return {
    onboarded: false,
    phone: "",
    name: "",
    pin: "",
    balance: 250000,
    contacts: [
      {name:"Budi Santoso", phone:"81234567890"},
      {name:"Siti Aminah", phone:"85678901234"},
      {name:"Andi Wijaya", phone:"87890123456"},
      {name:"Rani Puspita", phone:"81345678901"}
    ],
    tx: [
      {id:"t1", type:"in", title:"Top Up via BCA", desc:"20 Agu 2026, 09:14", amount:200000, icon:"⬇️", color:"#e9fbf1", iconColor:"#1fb15c"},
      {id:"t2", type:"out", title:"Bayar Listrik PLN", desc:"19 Agu 2026, 18:02", amount:150000, icon:"⚡", color:"#fff9e0", iconColor:"#d1a300"},
      {id:"t3", type:"out", title:"Transfer ke Budi Santoso", desc:"18 Agu 2026, 14:30", amount:75000, icon:"↗️", color:"#ffe9ec", iconColor:"#ef4b6a"},
      {id:"t4", type:"out", title:"Beli Pulsa Telkomsel", desc:"17 Agu 2026, 11:05", amount:50000, icon:"📶", color:"#f3ecff", iconColor:"#8b5cf6"}
    ]
  };
}

var S = loadState();
var UI = { showBalance: true, screen: "splash", flow: {} };

function save(){ localStorage.setItem(KEY, JSON.stringify(S)); }

function rupiah(n){
  var s = Math.round(n).toString();
  var out = "";
  var c = 0;
  for(var i = s.length - 1; i >= 0; i--){
    out = s[i] + out;
    c++;
    if(c % 3 === 0 && i !== 0) out = "." + out;
  }
  return "Rp" + out;
}

function toast(msg){
  var t = document.getElementById("toast");
  if(!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(function(){ t.classList.remove("show"); }, 2200);
}

function go(screen, flow){
  UI.screen = screen;
  UI.flow = flow || {};
  render();
  var appEl = document.getElementById("app");
  if(appEl) appEl.scrollTop = 0;
}

function back(){
  go(UI.flow.backTo || "home");
}

/* ============ RENDER ROOT ============ */
function render(){
  var root = document.getElementById("app");
  var html = "";
  switch(UI.screen){
    case "splash": html = screenSplash(); break;
    case "phoneLogin": html = screenPhoneLogin(); break;
    case "otp": html = screenOtp(); break;
    case "registerName": html = screenRegisterName(); break;
    case "setPin": html = screenSetPin(); break;
    case "confirmPin": html = screenConfirmPin(); break;
    case "unlockPin": html = screenUnlockPin(); break;
    case "home": html = screenHome(); break;
    case "topupMethod": html = screenTopupMethod(); break;
    case "topupAmount": html = screenTopupAmount(); break;
    case "transferPick": html = screenTransferPick(); break;
    case "transferAmount": html = screenTransferAmount(); break;
    case "billsHub": html = screenBillsHub(); break;
    case "billsProvider": html = screenBillsProvider(); break;
    case "billsInput": html = screenBillsInput(); break;
    case "billsConfirm": html = screenBillsConfirm(); break;
    case "pinVerify": html = screenPinVerify(); break;
    case "success": html = screenSuccess(); break;
    case "history": html = screenHistory(); break;
    case "profile": html = screenProfile(); break;
    case "scan": html = screenScan(); break;
    default: html = screenHome();
  }
  root.innerHTML = html + (needsBottomNav() ? bottomNav() : "");
  afterRender();
}

function needsBottomNav(){
  return ["home","history","profile","billsHub"].indexOf(UI.screen) !== -1;
}

/* ============ SPLASH ============ */
function screenSplash(){
  return (
    '<div class="auth-wrap" style="justify-content:center;align-items:center;text-align:center;">' +
      '<div class="brand-logo" style="margin:0 auto 20px;">💳</div>' +
      '<h1 style="text-align:center;">Kedai Tungkal</h1>' +
      '<p class="sub" style="text-align:center;">Bayar apa aja, di mana aja.</p>' +
    '</div>'
  );
}

/* ============ AUTH: PHONE LOGIN ============ */
function screenPhoneLogin(){
  return (
    '<div class="auth-wrap">' +
      '<div class="brand-logo">💳</div>' +
      '<h1>Kedai Tungkal</h1>' +
      '<p class="sub">Dompet digital buat bayar listrik, air, pulsa, cicilan, sampai transfer sesama. Semua dalam satu aplikasi.</p>' +
      '<div class="auth-card">' +
        '<h2>Masuk / Daftar</h2>' +
        '<p class="hint">Masukkan nomor HP kamu, kami kirim kode OTP</p>' +
        '<div class="field">' +
          '<label>Nomor HP</label>' +
          '<div class="phone-input">' +
            '<span class="prefix">🇮🇩 +62</span>' +
            '<input type="tel" id="phoneInput" placeholder="812xxxxxxx" maxlength="13" inputmode="numeric">' +
          '</div>' +
        '</div>' +
        '<button class="btn" id="btnSendOtp">Kirim Kode OTP</button>' +
        '<p style="text-align:center;font-size:11.5px;color:var(--text-mute);margin-top:14px;">Dengan melanjutkan, kamu setuju Syarat & Ketentuan Kedai Tungkal</p>' +
      '</div>' +
    '</div>'
  );
}

/* ============ AUTH: OTP ============ */
function screenOtp(){
  var phone = UI.flow.phone || "";
  return (
    '<div class="topbar plain"><button class="back-btn" onclick="go(\'phoneLogin\')">←</button><h1>Verifikasi</h1></div>' +
    '<div style="padding:10px 24px 24px;">' +
      '<h2 style="font-size:19px;font-weight:800;margin-bottom:6px;">Masukkan Kode OTP</h2>' +
      '<p style="color:var(--text-mute);font-size:13.5px;margin-bottom:26px;">Kode 4 digit telah dikirim ke <strong>+62' + phone + '</strong> (demo: pakai kode apa saja)</p>' +
      '<div class="otp-boxes">' +
        '<input maxlength="1" inputmode="numeric" class="otpBox">' +
        '<input maxlength="1" inputmode="numeric" class="otpBox">' +
        '<input maxlength="1" inputmode="numeric" class="otpBox">' +
        '<input maxlength="1" inputmode="numeric" class="otpBox">' +
      '</div>' +
      '<p style="font-size:12.5px;color:var(--text-mute);margin-bottom:24px;">Tidak menerima kode? <a href="#" style="color:var(--primary);font-weight:700;">Kirim ulang</a></p>' +
      '<button class="btn" id="btnVerifyOtp">Verifikasi</button>' +
    '</div>'
  );
}

/* ============ AUTH: REGISTER NAME ============ */
function screenRegisterName(){
  return (
    '<div class="topbar plain"><button class="back-btn" onclick="go(\'phoneLogin\')">←</button><h1>Lengkapi Profil</h1></div>' +
    '<div style="padding:10px 24px 24px;">' +
      '<h2 style="font-size:19px;font-weight:800;margin-bottom:6px;">Nomor kamu baru nih 👋</h2>' +
      '<p style="color:var(--text-mute);font-size:13.5px;margin-bottom:22px;">Isi nama lengkap untuk membuat akun Kedai Tungkal</p>' +
      '<div class="field">' +
        '<label>Nama Lengkap</label>' +
        '<input class="std" id="nameInput" placeholder="Masukkan nama lengkap">' +
      '</div>' +
      '<button class="btn" id="btnSaveName">Lanjutkan</button>' +
    '</div>'
  );
}

/* ============ AUTH: SET PIN ============ */
function screenSetPin(){
  return pinScreen("Buat PIN Keamanan", "PIN 6 digit ini dipakai untuk konfirmasi setiap transaksi", "pinSet1");
}
function screenConfirmPin(){
  return pinScreen("Konfirmasi PIN", "Masukkan ulang PIN yang tadi kamu buat", "pinSet2");
}
function screenUnlockPin(){
  return pinScreen("Masukkan PIN", "Halo " + (S.name || "") + ", masukkan PIN untuk masuk", "pinUnlock");
}
function screenPinVerify(){
  var titles = {
    topup: "Konfirmasi Top Up",
    transfer: "Konfirmasi Transfer",
    bills: "Konfirmasi Pembayaran"
  };
  return pinScreen(titles[UI.flow.purpose] || "Masukkan PIN", "Masukkan PIN untuk melanjutkan transaksi", "pinVerify");
}

function pinScreen(title, sub, mode){
  return (
    '<div class="topbar plain">' + (mode === "pinUnlock" ? "" : '<button class="back-btn" onclick="back()">←</button>') + '<h1>' + title + '</h1></div>' +
    '<div style="padding:20px 24px;text-align:center;">' +
      '<p style="color:var(--text-mute);font-size:13.5px;margin-bottom:8px;">' + sub + '</p>' +
      '<div class="pin-dots" id="pinDots"></div>' +
      '<div class="keypad" id="pinKeypad" data-mode="' + mode + '"></div>' +
    '</div>'
  );
}

/* ============ HOME ============ */
function screenHome(){
  var balDisplay = UI.showBalance ? rupiah(S.balance) : "••••••••";
  var initials = (S.name || "K T").split(" ").map(function(w){return w[0]||"";}).join("").slice(0,2).toUpperCase();
  var menuItems = [
    {ic:"↗️", label:"Transfer", action:"transferPick"},
    {ic:"⚡", label:"Listrik", action:"billsProvider", cat:"listrik"},
    {ic:"💧", label:"Air / PDAM", action:"billsProvider", cat:"air"},
    {ic:"📶", label:"Pulsa/Data", action:"billsProvider", cat:"pulsa"},
    {ic:"🏍️", label:"Cicilan", action:"billsProvider", cat:"cicilan"},
    {ic:"🛡️", label:"BPJS", action:"billsProvider", cat:"bpjs"},
    {ic:"📺", label:"TV Kabel", action:"billsProvider", cat:"tv"},
    {ic:"⋯", label:"Lainnya", action:"billsHub"}
  ];
  var menuHtml = menuItems.map(function(m){
    var clickJs = m.cat
      ? "openBillsCategory('" + m.cat + "')"
      : "go('" + m.action + "')";
    return '<div class="menu-item" onclick="' + clickJs + '"><div class="ic">' + m.ic + '</div><span>' + m.label + '</span></div>';
  }).join("");

  var txHtml = S.tx.length ? S.tx.slice(0,4).map(txRowHtml).join("") : emptyTxHtml();

  return (
    '<div class="home-header">' +
      '<div class="greet-row">' +
        '<div class="who">' +
          '<div class="avatar">' + initials + '</div>' +
          '<div><div class="name">Halo, ' + (S.name || "Pengguna") + '</div><div class="greet-sub">' + phoneDisplay() + '</div></div>' +
        '</div>' +
        '<div class="icon-btn" onclick="toast(\'Belum ada notifikasi baru\')">🔔<span class="badge"></span></div>' +
      '</div>' +
      '<div class="balance-card">' +
        '<div class="lbl">💰 Saldo Kedai Tungkal <span class="eye-toggle" onclick="toggleBalance()">' + (UI.showBalance ? "🙈" : "👁️") + '</span></div>' +
        '<div class="amount">' + balDisplay + '</div>' +
        '<div class="balance-actions">' +
          '<button onclick="go(\'topupMethod\',{backTo:\'home\'})"><span class="ic">⬆️</span>Top Up</button>' +
          '<button onclick="go(\'transferPick\',{backTo:\'home\'})"><span class="ic">↗️</span>Transfer</button>' +
          '<button onclick="go(\'scan\',{backTo:\'home\'})"><span class="ic">🔳</span>Scan QR</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="section">' +
      '<div class="menu-card">' + menuHtml + '</div>' +
    '</div>' +
    '<div class="promo-banner">' +
      '<div class="txt"><strong>Cashback 10% Bayar Listrik</strong><span>Berlaku sampai akhir bulan ini</span></div>' +
      '<div class="ic">⚡</div>' +
    '</div>' +
    '<div class="list-title"><h3>Transaksi Terakhir</h3><a onclick="go(\'history\')">Lihat Semua</a></div>' +
    txHtml
  );
}

function phoneDisplay(){
  return S.phone ? "+62 " + S.phone : "";
}

function toggleBalance(){
  UI.showBalance = !UI.showBalance;
  render();
}

function txRowHtml(t){
  var sign = t.type === "in" ? "+" : "-";
  var cls = t.type === "in" ? "in" : "out";
  return (
    '<div class="tx-row" onclick="toast(\'Detail transaksi: ' + t.title.replace(/'/g,"") + '\')">' +
      '<div class="ic" style="background:' + t.color + ';color:' + t.iconColor + ';">' + t.icon + '</div>' +
      '<div class="info"><div class="t">' + t.title + '</div><div class="d">' + t.desc + '</div></div>' +
      '<div class="amt ' + cls + '">' + sign + rupiah(t.amount) + '</div>' +
    '</div>'
  );
}

function emptyTxHtml(){
  return '<div class="empty-state"><div class="ic">🧾</div><p>Belum ada transaksi</p></div>';
}

/* ============ TOP UP ============ */
function screenTopupMethod(){
  var methods = [
    {ic:"🏦", label:"Transfer Bank", sub:"BCA / Mandiri / BRI / BNI"},
    {ic:"🏧", label:"ATM / Virtual Account", sub:"Semua bank"},
    {ic:"🏪", label:"Minimarket", sub:"Alfamart / Indomaret"},
    {ic:"💳", label:"Kartu Debit", sub:"Visa / Mastercard"}
  ];
  var html = methods.map(function(m,i){
    return (
      '<div class="pick-card" style="text-align:left;display:flex;align-items:center;gap:14px;padding:16px;" onclick="selectTopupMethod(' + i + ')">' +
        '<div class="ic" style="margin:0;">' + m.ic + '</div>' +
        '<div><div class="lbl">' + m.label + '</div><div class="sub">' + m.sub + '</div></div>' +
      '</div>'
    );
  }).join("");
  return (
    '<div class="topbar on-primary"><button class="back-btn" onclick="go(\'home\')">←</button><h1>Top Up Saldo</h1></div>' +
    '<div class="page-pad">' +
      '<p style="color:var(--text-mute);font-size:13px;margin-bottom:14px;">Pilih metode top up</p>' +
      html +
    '</div>'
  );
}
function selectTopupMethod(i){
  var methods = ["Transfer Bank", "ATM / Virtual Account", "Minimarket", "Kartu Debit"];
  go("topupAmount", {backTo:"topupMethod", method: methods[i]});
}

function screenTopupAmount(){
  var nominals = [50000, 100000, 200000, 500000, 1000000, 2000000];
  var chips = nominals.map(function(n){
    return '<div class="pick-card" onclick="pickTopupNominal(' + n + ')"><div class="lbl">' + rupiah(n) + '</div></div>';
  }).join("");
  return (
    '<div class="topbar on-primary"><button class="back-btn" onclick="back()">←</button><h1>Nominal Top Up</h1></div>' +
    '<div class="page-pad">' +
      '<p style="color:var(--text-mute);font-size:13px;margin-bottom:6px;">Metode: <strong>' + (UI.flow.method||"") + '</strong></p>' +
      '<div class="field" style="margin-top:14px;">' +
        '<label>Atau masukkan nominal</label>' +
        '<input class="std" id="topupCustom" type="number" placeholder="Contoh: 150000">' +
      '</div>' +
      '<p style="font-size:12.5px;color:var(--text-mute);margin:14px 0 10px;">Pilihan cepat</p>' +
      '<div class="grid-3">' + chips + '</div>' +
      '<button class="btn" style="margin-top:24px;" id="btnTopupNext">Lanjutkan</button>' +
    '</div>'
  );
}
function pickTopupNominal(n){
  document.getElementById("topupCustom").value = n;
}

/* ============ TRANSFER ============ */
function screenTransferPick(){
  var rows = S.contacts.map(function(c,i){
    var initials = c.name.split(" ").map(function(w){return w[0]||"";}).join("").slice(0,2).toUpperCase();
    return (
      '<div class="profile-row" onclick="pickContact(' + i + ')">' +
        '<div class="avatar-lg" style="width:40px;height:40px;font-size:14px;margin:0;">' + initials + '</div>' +
        '<span>' + c.name + '<br><small style="color:var(--text-mute);font-weight:400;">+62' + c.phone + '</small></span>' +
        '<div class="chev">›</div>' +
      '</div>'
    );
  }).join("");
  return (
    '<div class="topbar on-primary"><button class="back-btn" onclick="go(\'home\')">←</button><h1>Transfer</h1></div>' +
    '<div class="page-pad">' +
      '<div class="field">' +
        '<label>Nomor HP Tujuan</label>' +
        '<div class="phone-input"><span class="prefix">+62</span><input class="std" style="border:none;padding:0;" id="transferPhone" placeholder="Masukkan nomor HP" inputmode="numeric"></div>' +
      '</div>' +
      '<button class="btn" style="margin-bottom:20px;" onclick="transferToNewNumber()">Transfer ke Nomor Ini</button>' +
      '<p style="font-size:12.5px;font-weight:700;color:var(--text-mute);margin-bottom:8px;">KONTAK TERSIMPAN</p>' +
      rows +
    '</div>'
  );
}
function pickContact(i){
  var c = S.contacts[i];
  go("transferAmount", {backTo:"transferPick", targetName: c.name, targetPhone: c.phone});
}
function transferToNewNumber(){
  var v = document.getElementById("transferPhone").value.trim();
  if(!v){ toast("Masukkan nomor HP tujuan"); return; }
  go("transferAmount", {backTo:"transferPick", targetName: "+62" + v, targetPhone: v});
}

function screenTransferAmount(){
  return (
    '<div class="topbar on-primary"><button class="back-btn" onclick="back()">←</button><h1>Nominal Transfer</h1></div>' +
    '<div class="page-pad">' +
      '<div class="summary-card" style="text-align:center;">' +
        '<div class="avatar-lg">' + (UI.flow.targetName||"?").slice(0,2).toUpperCase() + '</div>' +
        '<div style="font-weight:700;font-size:15px;">' + UI.flow.targetName + '</div>' +
        '<div style="color:var(--text-mute);font-size:12.5px;">+62' + UI.flow.targetPhone + '</div>' +
      '</div>' +
      '<div class="field">' +
        '<label>Jumlah Transfer</label>' +
        '<input class="std" id="transferAmountInput" type="number" placeholder="0">' +
      '</div>' +
      '<div class="field">' +
        '<label>Catatan (opsional)</label>' +
        '<input class="std" id="transferNote" placeholder="Tulis catatan...">' +
      '</div>' +
      '<button class="btn" id="btnTransferNext">Lanjutkan</button>' +
    '</div>'
  );
}

/* ============ BILLS / PPOB ============ */
var BILL_CATEGORIES = {
  listrik: {label:"Listrik PLN", ic:"⚡", providers:[
    {name:"PLN Prabayar (Token)", bg:"#f8d227", fg:"#0b3d91", initials:"PLN"},
    {name:"PLN Pascabayar", bg:"#f8d227", fg:"#0b3d91", initials:"PLN"}
  ], inputLabel:"ID Pelanggan / No. Meter", fee:2500},
  air: {label:"Air / PDAM", ic:"💧", providers:[
    {name:"PDAM Tirta Tungkal", bg:"#0d7bf7", fg:"#ffffff", initials:"PDAM"},
    {name:"PDAM Kota Jambi", bg:"#0d7bf7", fg:"#ffffff", initials:"PDAM"}
  ], inputLabel:"Nomor Pelanggan PDAM", fee:2000},
  pulsa: {label:"Pulsa & Data", ic:"📶", providers:[
    {name:"Telkomsel", bg:"#e5252a", fg:"#ffffff", initials:"TSEL"},
    {name:"Indosat Ooredoo", bg:"#ffe000", fg:"#e5252a", initials:"ISAT"},
    {name:"XL Axiata", bg:"#0072bc", fg:"#ffffff", initials:"XL"},
    {name:"Tri (3)", bg:"#6f2c91", fg:"#ffffff", initials:"3"},
    {name:"Smartfren", bg:"#ee2f7d", fg:"#ffffff", initials:"SF"}
  ], inputLabel:"Nomor HP", fee:1000},
  cicilan: {label:"Cicilan / Kredit", ic:"🏍️", providers:[
    {name:"Adira Finance", bg:"#00954c", fg:"#ffffff", initials:"ADR"},
    {name:"FIF Group", bg:"#f7941e", fg:"#ffffff", initials:"FIF"},
    {name:"Mandiri Tunas Finance", bg:"#003d79", fg:"#ffffff", initials:"MTF"},
    {name:"BAF (Bussan Auto Finance)", bg:"#e30613", fg:"#ffffff", initials:"BAF"}
  ], inputLabel:"Nomor Kontrak / Perjanjian", fee:3000},
  bpjs: {label:"BPJS Kesehatan", ic:"🛡️", providers:[
    {name:"BPJS Kesehatan Keluarga", bg:"#00954c", fg:"#ffffff", initials:"BPJS"}
  ], inputLabel:"Nomor Kartu BPJS", fee:2500},
  tv: {label:"TV Kabel & Internet", ic:"📺", providers:[
    {name:"Indihome", bg:"#e2001a", fg:"#ffffff", initials:"IH"},
    {name:"MNC Play", bg:"#003399", fg:"#ffffff", initials:"MNC"},
    {name:"First Media", bg:"#00a651", fg:"#ffffff", initials:"FM"},
    {name:"Transvision", bg:"#f7941e", fg:"#ffffff", initials:"TV"}
  ], inputLabel:"Nomor Pelanggan", fee:2500}
};

function openBillsCategory(cat){
  go("billsProvider", {backTo:"home", cat: cat});
}

function screenBillsHub(){
  var rows = Object.keys(BILL_CATEGORIES).map(function(key){
    var c = BILL_CATEGORIES[key];
    return (
      '<div class="category-row" onclick="openBillsCategory(\'' + key + '\')">' +
        '<div class="ic" style="background:var(--primary-light);color:var(--primary);">' + c.ic + '</div>' +
        '<div class="info"><strong>' + c.label + '</strong><span>' + c.providers.length + ' penyedia tersedia</span></div>' +
        '<div class="chev">›</div>' +
      '</div>'
    );
  }).join("");
  return (
    '<div class="topbar on-primary"><button class="back-btn" onclick="go(\'home\')">←</button><h1>Bayar & Beli</h1></div>' +
    '<div class="page-pad">' + rows + '</div>'
  );
}

function screenBillsProvider(){
  var cat = BILL_CATEGORIES[UI.flow.cat];
  if(!cat) return screenBillsHub();
  var rows = cat.providers.map(function(p){
    return '<div class="category-row" onclick="pickBillProvider(\'' + p.name.replace(/'/g,"\\'") + '\')"><div class="ic" style="background:' + p.bg + ';color:' + p.fg + ';font-size:11.5px;font-weight:800;letter-spacing:.02em;">' + p.initials + '</div><div class="info"><strong>' + p.name + '</strong></div><div class="chev">›</div></div>';
  }).join("");
  return (
    '<div class="topbar on-primary"><button class="back-btn" onclick="go(\'billsHub\')">←</button><h1>' + cat.label + '</h1></div>' +
    '<div class="page-pad">' +
      '<p style="color:var(--text-mute);font-size:13px;margin-bottom:14px;">Pilih penyedia layanan</p>' +
      rows +
    '</div>'
  );
}
function pickBillProvider(provider){
  go("billsInput", {backTo:"billsProvider", cat: UI.flow.cat, provider: provider});
}

function screenBillsInput(){
  var cat = BILL_CATEGORIES[UI.flow.cat];
  return (
    '<div class="topbar on-primary"><button class="back-btn" onclick="back()">←</button><h1>' + UI.flow.provider + '</h1></div>' +
    '<div class="page-pad">' +
      '<div class="field">' +
        '<label>' + cat.inputLabel + '</label>' +
        '<input class="std" id="billCustomerInput" placeholder="Masukkan ' + cat.inputLabel.toLowerCase() + '" inputmode="numeric">' +
      '</div>' +
      (UI.flow.cat === "pulsa" ? pulsaAmountPicker() : "") +
      '<button class="btn" id="btnBillCheck">' + (UI.flow.cat === "pulsa" ? "Lanjutkan" : "Cek Tagihan") + '</button>' +
    '</div>'
  );
}
function pulsaAmountPicker(){
  var noms = [10000, 20000, 25000, 50000, 100000, 150000];
  var chips = noms.map(function(n){
    return '<div class="pick-card" onclick="document.getElementById(\'billCustomerInput\').dataset.amount=' + n + '; markSelected(this)"><div class="lbl">' + rupiah(n) + '</div></div>';
  }).join("");
  return '<p style="font-size:12.5px;color:var(--text-mute);margin:10px 0;">Pilih nominal pulsa</p><div class="grid-3">' + chips + '</div>';
}
function markSelected(el){
  var parent = el.parentElement;
  Array.prototype.forEach.call(parent.children, function(c){ c.classList.remove("selected"); });
  el.classList.add("selected");
}

function screenBillsConfirm(){
  var cat = BILL_CATEGORIES[UI.flow.cat];
  var amount = UI.flow.amount || 0;
  var fee = cat.fee;
  var total = amount + fee;
  var isPulsa = UI.flow.cat === "pulsa";
  return (
    '<div class="topbar on-primary"><button class="back-btn" onclick="back()">←</button><h1>Konfirmasi</h1></div>' +
    '<div class="page-pad">' +
      '<div class="summary-card">' +
        '<div class="summary-row"><span class="k">Layanan</span><span class="v">' + UI.flow.provider + '</span></div>' +
        '<div class="summary-row"><span class="k">' + cat.inputLabel + '</span><span class="v">' + UI.flow.customer + '</span></div>' +
        (isPulsa ? '' : '<div class="summary-row"><span class="k">Nama Pelanggan</span><span class="v">' + UI.flow.customerName + '</span></div>') +
        '<div class="summary-row"><span class="k">' + (isPulsa ? "Nominal Pulsa" : "Tagihan") + '</span><span class="v">' + rupiah(amount) + '</span></div>' +
        '<div class="summary-row"><span class="k">Biaya Admin</span><span class="v">' + rupiah(fee) + '</span></div>' +
        '<div class="summary-row total"><span class="k">Total Bayar</span><span class="v">' + rupiah(total) + '</span></div>' +
      '</div>' +
      '<button class="btn" onclick="go(\'pinVerify\',Object.assign({},UI.flow,{purpose:\'bills\',total:' + total + '}))">Bayar Sekarang</button>' +
    '</div>'
  );
}

/* ============ SCAN QR (mock) ============ */
function screenScan(){
  return (
    '<div class="topbar" style="background:#0b1220;"><button class="back-btn" onclick="go(\'home\')">←</button><h1 style="color:#fff;">Scan QR</h1></div>' +
    '<div style="height:60vh;background:#0b1220;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;">' +
      '<div style="width:220px;height:220px;border:3px dashed rgba(255,255,255,.4);border-radius:24px;display:flex;align-items:center;justify-content:center;font-size:60px;margin-bottom:20px;">🔳</div>' +
      '<p style="opacity:.8;font-size:13px;">Arahkan kamera ke kode QR</p>' +
      '<button class="btn outline" style="width:auto;padding:10px 24px;margin-top:24px;background:transparent;color:#fff;border-color:rgba(255,255,255,.4);" onclick="mockScanResult()">Simulasikan Scan</button>' +
    '</div>'
  );
}
function mockScanResult(){
  go("transferAmount", {backTo:"home", targetName:"Toko Sinar Jaya", targetPhone:"81299988877"});
}

/* ============ SUCCESS ============ */
function screenSuccess(){
  var f = UI.flow;
  return (
    '<div class="success-wrap">' +
      '<div class="success-icon">✓</div>' +
      '<h2>' + (f.title || "Transaksi Berhasil") + '</h2>' +
      '<p>' + (f.desc || "Transaksi kamu telah diproses") + '</p>' +
      '<div class="success-amount">' + rupiah(f.amount || 0) + '</div>' +
      '<button class="btn" style="max-width:280px;" onclick="go(\'home\')">Kembali ke Beranda</button>' +
      '<button class="btn ghost" style="max-width:280px;" onclick="go(\'history\')">Lihat Riwayat</button>' +
    '</div>'
  );
}

/* ============ HISTORY ============ */
function screenHistory(){
  var rows = S.tx.length ? S.tx.map(txRowHtml).join("") : emptyTxHtml();
  return (
    '<div class="topbar on-primary"><button class="back-btn" onclick="go(\'home\')">←</button><h1>Riwayat Transaksi</h1></div>' +
    '<div style="padding-top:14px;">' + rows + '</div>'
  );
}

/* ============ PROFILE ============ */
function screenProfile(){
  var initials = (S.name || "K T").split(" ").map(function(w){return w[0]||"";}).join("").slice(0,2).toUpperCase();
  var items = [
    {ic:"👤", label:"Edit Profil"},
    {ic:"🔒", label:"Ubah PIN"},
    {ic:"🏦", label:"Rekening & Kartu Tersimpan"},
    {ic:"🔔", label:"Notifikasi"},
    {ic:"❓", label:"Pusat Bantuan"},
    {ic:"📄", label:"Syarat & Ketentuan"}
  ];
  var rows = items.map(function(it){
    return '<div class="profile-row" onclick="toast(\'Fitur ' + it.label + ' — segera hadir\')"><div class="ic">' + it.ic + '</div><span>' + it.label + '</span><div class="chev">›</div></div>';
  }).join("");
  return (
    '<div class="topbar on-primary"><button class="back-btn" onclick="go(\'home\')">←</button><h1>Akun Saya</h1></div>' +
    '<div class="page-pad">' +
      '<div style="text-align:center;padding:14px 0 24px;">' +
        '<div class="avatar-lg">' + initials + '</div>' +
        '<div style="font-weight:800;font-size:17px;">' + (S.name||"Pengguna") + '</div>' +
        '<div style="color:var(--text-mute);font-size:13px;">' + phoneDisplay() + '</div>' +
      '</div>' +
      rows +
      '<button class="btn danger" style="margin-top:20px;" onclick="doLogout()">Keluar</button>' +
    '</div>'
  );
}
function doLogout(){
  if(confirm("Yakin mau keluar dari akun?")){
    go("unlockPin");
  }
}

/* ============ BOTTOM NAV ============ */
function bottomNav(){
  var items = [
    {ic:"🏠", label:"Beranda", key:"home"},
    {ic:"🧾", label:"Riwayat", key:"history"},
    {ic:"🧮", label:"Bayar", key:"billsHub"},
    {ic:"👤", label:"Akun", key:"profile"}
  ];
  var html = items.map(function(it){
    var active = UI.screen === it.key ? " active" : "";
    return '<div class="nav-item' + active + '" onclick="go(\'' + it.key + '\')"><div class="ic">' + it.ic + '</div><span>' + it.label + '</span></div>';
  }).join("");
  return '<div class="bottomnav">' + html + '</div>';
}

/* ============ AFTER RENDER: bind dynamic listeners ============ */
function afterRender(){
  if(UI.screen === "phoneLogin"){
    var input = document.getElementById("phoneInput");
    if(input) input.focus();
    var btn = document.getElementById("btnSendOtp");
    if(btn) btn.onclick = function(){
      var v = input.value.trim().replace(/\D/g,"");
      if(v.length < 8){ toast("Masukkan nomor HP yang valid"); return; }
      go("otp", {phone: v});
    };
  }

  if(UI.screen === "otp"){
    var boxes = document.querySelectorAll(".otpBox");
    boxes.forEach(function(b, i){
      b.oninput = function(){
        b.value = b.value.replace(/\D/g,"").slice(0,1);
        if(b.value && boxes[i+1]) boxes[i+1].focus();
      };
      b.onkeydown = function(e){
        if(e.key === "Backspace" && !b.value && boxes[i-1]) boxes[i-1].focus();
      };
    });
    if(boxes[0]) boxes[0].focus();
    var btn = document.getElementById("btnVerifyOtp");
    if(btn) btn.onclick = function(){
      var allFilled = Array.prototype.every.call(boxes, function(b){ return b.value; });
      if(!allFilled){ toast("Masukkan 4 digit kode OTP"); return; }
      var phone = UI.flow.phone;
      var isExisting = S.onboarded && S.phone === phone;
      if(isExisting){
        S.phone = phone; save();
        go("unlockPin");
      } else {
        go("registerName", {phone: phone});
      }
    };
  }

  if(UI.screen === "registerName"){
    var nameInput = document.getElementById("nameInput");
    if(nameInput) nameInput.focus();
    var btn = document.getElementById("btnSaveName");
    if(btn) btn.onclick = function(){
      var v = nameInput.value.trim();
      if(!v){ toast("Masukkan nama lengkap"); return; }
      go("setPin", {phone: UI.flow.phone, name: v});
    };
  }

  if(["setPin","confirmPin","unlockPin","pinVerify"].indexOf(UI.screen) !== -1){
    bindPinKeypad();
  }

  if(UI.screen === "topupAmount"){
    var btn = document.getElementById("btnTopupNext");
    if(btn) btn.onclick = function(){
      var v = parseInt(document.getElementById("topupCustom").value, 10);
      if(!v || v < 10000){ toast("Masukkan nominal minimal Rp10.000"); return; }
      go("pinVerify", {purpose:"topup", backTo:"topupAmount", method: UI.flow.method, amount: v});
    };
  }

  if(UI.screen === "transferAmount"){
    var btn = document.getElementById("btnTransferNext");
    if(btn) btn.onclick = function(){
      var v = parseInt(document.getElementById("transferAmountInput").value, 10);
      if(!v || v < 1000){ toast("Masukkan nominal minimal Rp1.000"); return; }
      if(v > S.balance){ toast("Saldo tidak cukup"); return; }
      var note = document.getElementById("transferNote").value.trim();
      go("pinVerify", {purpose:"transfer", backTo:"transferAmount", targetName: UI.flow.targetName, targetPhone: UI.flow.targetPhone, amount: v, note: note});
    };
  }

  if(UI.screen === "billsInput"){
    var btn = document.getElementById("btnBillCheck");
    if(btn) btn.onclick = function(){
      var inputEl = document.getElementById("billCustomerInput");
      var v = inputEl.value.trim();
      if(!v){ toast("Isi data pelanggan dulu ya"); return; }
      var cat = UI.flow.cat;
      var amount;
      if(cat === "pulsa"){
        amount = parseInt(inputEl.dataset.amount || "0", 10);
        if(!amount){ toast("Pilih nominal pulsa dulu"); return; }
        go("billsConfirm", Object.assign({}, UI.flow, {customer: v, amount: amount}));
      } else {
        // simulate bill lookup
        var simulated = {
          listrik: 175000, air: 85000, cicilan: 950000, bpjs: 150000, tv: 375000
        };
        amount = simulated[cat] || 100000;
        go("billsConfirm", Object.assign({}, UI.flow, {customer: v, customerName: "Pelanggan " + v.slice(-4), amount: amount}));
      }
    };
  }
}

/* ============ PIN KEYPAD LOGIC ============ */
var pinBuffer = "";
function bindPinKeypad(){
  pinBuffer = "";
  renderPinDots();
  var pad = document.getElementById("pinKeypad");
  if(!pad) return;
  var keys = ["1","2","3","4","5","6","7","8","9","","0","del"];
  pad.innerHTML = keys.map(function(k){
    if(k === "") return '<button class="empty"></button>';
    if(k === "del") return '<button class="del" onclick="pinPress(\'del\')">⌫</button>';
    return '<button onclick="pinPress(\'' + k + '\')">' + k + '</button>';
  }).join("");
}
function renderPinDots(){
  var dotsEl = document.getElementById("pinDots");
  if(!dotsEl) return;
  var html = "";
  for(var i = 0; i < 6; i++){
    html += '<div class="dot' + (i < pinBuffer.length ? " filled" : "") + '"></div>';
  }
  dotsEl.innerHTML = html;
}
function pinPress(k){
  if(k === "del"){
    pinBuffer = pinBuffer.slice(0, -1);
  } else if(pinBuffer.length < 6){
    pinBuffer += k;
  }
  renderPinDots();
  if(pinBuffer.length === 6){
    setTimeout(handlePinComplete, 150);
  }
}
function handlePinComplete(){
  var mode = UI.screen;
  if(mode === "setPin"){
    go("confirmPin", Object.assign({}, UI.flow, {pinFirst: pinBuffer}));
    return;
  }
  if(mode === "confirmPin"){
    if(pinBuffer !== UI.flow.pinFirst){
      toast("PIN tidak cocok, coba lagi");
      go("setPin", {phone: UI.flow.phone, name: UI.flow.name});
      return;
    }
    S.phone = UI.flow.phone;
    S.name = UI.flow.name;
    S.pin = pinBuffer;
    S.onboarded = true;
    save();
    toast("Akun berhasil dibuat 🎉");
    go("home");
    return;
  }
  if(mode === "unlockPin"){
    if(pinBuffer !== S.pin){
      toast("PIN salah, coba lagi");
      bindPinKeypad();
      return;
    }
    go("home");
    return;
  }
  if(mode === "pinVerify"){
    if(pinBuffer !== S.pin){
      toast("PIN salah, coba lagi");
      bindPinKeypad();
      return;
    }
    processTransaction();
    return;
  }
}

function processTransaction(){
  var f = UI.flow;
  if(f.purpose === "topup"){
    S.balance += f.amount;
    S.tx.unshift({id:"t"+Date.now(), type:"in", title:"Top Up via " + f.method, desc: nowStr(), amount: f.amount, icon:"⬇️", color:"#e9fbf1", iconColor:"#1fb15c"});
    save();
    go("success", {title:"Top Up Berhasil", desc:"Saldo kamu sudah bertambah", amount: f.amount});
    return;
  }
  if(f.purpose === "transfer"){
    S.balance -= f.amount;
    S.tx.unshift({id:"t"+Date.now(), type:"out", title:"Transfer ke " + f.targetName, desc: nowStr(), amount: f.amount, icon:"↗️", color:"#ffe9ec", iconColor:"#ef4b6a"});
    save();
    go("success", {title:"Transfer Berhasil", desc:"Uang telah dikirim ke " + f.targetName, amount: f.amount});
    return;
  }
  if(f.purpose === "bills"){
    var cat = BILL_CATEGORIES[f.cat];
    S.balance -= f.total;
    S.tx.unshift({id:"t"+Date.now(), type:"out", title:"Bayar " + f.provider, desc: nowStr(), amount: f.total, icon: cat.ic, color:"#fff9e0", iconColor:"#d1a300"});
    save();
    go("success", {title:"Pembayaran Berhasil", desc: f.provider + " sudah berhasil dibayar", amount: f.total});
    return;
  }
}

function nowStr(){
  var d = new Date();
  var bulan = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
  var jam = ("0"+d.getHours()).slice(-2);
  var menit = ("0"+d.getMinutes()).slice(-2);
  return d.getDate() + " " + bulan[d.getMonth()] + " " + d.getFullYear() + ", " + jam + ":" + menit;
}

/* ============ INIT ============ */
window.addEventListener("DOMContentLoaded", function(){
  setTimeout(function(){
    if(S.onboarded){
      go("unlockPin");
    } else {
      go("phoneLogin");
    }
  }, 1200);
  render(); // show splash immediately
});
