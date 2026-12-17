/* Bộ hình minh hoạ dùng chung (SVG).
   Đây là hình vẽ tạm thay cho ảnh chụp thật của Ngọt.
   Khi có ảnh, thay <svg><use href="#..."></svg> bằng <img src="...">. */
(function () {
  var sprite = `
<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">

<!-- ===== Logo Ngọt (nét vẽ gương mặt) ===== -->
<symbol id="logo-mark" viewBox="0 0 64 64">
  <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 10c8-5 19-3 23 5 4 8 1 15-2 21-2 4-1 7 1 10 2 3 1 7-3 8-6 2-14 2-20-1"/>
    <path d="M20 10c-5 4-7 11-6 18 1 6 4 10 3 16-1 4-4 7-8 8"/>
    <path d="M27 28c1.6 0 3 1.1 3 2.6"/>
    <path d="M38 27c1.6 0 3 1.1 3 2.6"/>
    <path d="M31 38c2.4 1.6 5.4 1.4 7.6-.5"/>
  </g>
  <circle cx="41" cy="34" r="3.1" fill="#E29AA3"/>
  <circle cx="24" cy="35" r="2.6" fill="#F0BFC3"/>
</symbol>

<!-- ===== Bánh ===== -->
<symbol id="c-strawberry" viewBox="0 0 120 120">
  <ellipse cx="60" cy="100" rx="44" ry="8" fill="#F3DCD6"/>
  <path d="M18 56h84v36a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8z" fill="#FFF6EE"/>
  <path d="M18 74h84v6H18z" fill="#F6E3D7"/>
  <ellipse cx="60" cy="56" rx="42" ry="12" fill="#FFFBF6"/>
  <g fill="#E2707F">
    <path d="M44 48c3-5 9-5 11 0 2 4-2 8-5 8s-8-4-6-8z"/>
    <path d="M62 44c3-5 9-5 11 0 2 4-2 8-5 8s-8-4-6-8z"/>
    <path d="M78 50c2.6-4 7.6-4 9.4 0 1.7 3.4-1.7 6.8-4.3 6.8S76.3 53.4 78 50z"/>
  </g>
  <g fill="#8FAE63"><path d="M48 44l4-4 4 4z"/><path d="M66 40l4-4 4 4z"/></g>
  <g fill="#FFFFFF"><circle cx="34" cy="52" r="5"/><circle cx="94" cy="54" r="4"/></g>
  <g fill="#F2C65B"><circle cx="34" cy="52" r="1.8"/><circle cx="94" cy="54" r="1.5"/></g>
  <path d="M18 56c6 4 14 6 22 2" fill="none" stroke="#F3DCD6" stroke-width="2"/>
</symbol>

<symbol id="c-pink" viewBox="0 0 120 120">
  <ellipse cx="60" cy="100" rx="44" ry="8" fill="#F3DCD6"/>
  <path d="M20 54h80v38a8 8 0 0 1-8 8H28a8 8 0 0 1-8-8z" fill="#F9CFD5"/>
  <ellipse cx="60" cy="54" rx="40" ry="11" fill="#FCE3E6"/>
  <g fill="#F2AEB9"><circle cx="40" cy="50" r="7"/><circle cx="60" cy="47" r="7"/><circle cx="80" cy="50" r="7"/></g>
  <g fill="#FFF" opacity=".75"><circle cx="38" cy="48" r="2.4"/><circle cx="58" cy="45" r="2.4"/><circle cx="78" cy="48" r="2.4"/></g>
  <path d="M20 72h80" stroke="#F2AEB9" stroke-width="3" fill="none"/>
</symbol>

<symbol id="c-blueberry" viewBox="0 0 120 120">
  <ellipse cx="60" cy="100" rx="44" ry="8" fill="#F3DCD6"/>
  <path d="M20 54h80v38a8 8 0 0 1-8 8H28a8 8 0 0 1-8-8z" fill="#FFF6EE"/>
  <ellipse cx="60" cy="54" rx="40" ry="11" fill="#FFFBF6"/>
  <g fill="#4C4574"><circle cx="46" cy="50" r="5"/><circle cx="60" cy="47" r="5"/><circle cx="74" cy="50" r="5"/><circle cx="53" cy="55" r="4"/><circle cx="67" cy="55" r="4"/></g>
  <g fill="#FFF"><circle cx="34" cy="52" r="4.6"/><circle cx="88" cy="53" r="4"/></g>
  <g fill="#F2C65B"><circle cx="34" cy="52" r="1.7"/><circle cx="88" cy="53" r="1.5"/></g>
  <path d="M20 74h80" stroke="#F3E2D4" stroke-width="4" fill="none"/>
</symbol>

<symbol id="c-choco" viewBox="0 0 120 120">
  <ellipse cx="60" cy="100" rx="44" ry="8" fill="#F3DCD6"/>
  <path d="M20 54h80v38a8 8 0 0 1-8 8H28a8 8 0 0 1-8-8z" fill="#E8C9A8"/>
  <path d="M20 54h80v12c-6 0-6 8-12 8s-6-8-12-8-6 10-12 10-6-10-12-10-6 8-12 8-6-8-8-8z" fill="#7A4A32"/>
  <ellipse cx="60" cy="54" rx="40" ry="10" fill="#8B5639"/>
  <g fill="#5E3625"><circle cx="46" cy="50" r="5"/><circle cx="60" cy="47" r="5.4"/><circle cx="75" cy="50" r="5"/></g>
  <g fill="#FFF" opacity=".55"><circle cx="44" cy="48" r="1.6"/><circle cx="58" cy="45" r="1.7"/><circle cx="73" cy="48" r="1.6"/></g>
</symbol>

<symbol id="c-tiramisu" viewBox="0 0 120 120">
  <ellipse cx="60" cy="102" rx="40" ry="7" fill="#F3DCD6"/>
  <path d="M26 46h68v50H26z" fill="#FBF0E2"/>
  <path d="M26 58h68v10H26z" fill="#C79A6E"/>
  <path d="M26 78h68v10H26z" fill="#C79A6E"/>
  <path d="M26 46h68v10H26z" fill="#6B4630"/>
  <path d="M26 46h68v4H26z" fill="#543624"/>
  <g fill="#8FAE63"><path d="M58 40c4-2 8 0 9 4-4 2-8 1-9-4z"/></g>
  <circle cx="54" cy="42" r="3" fill="#FFF"/>
</symbol>

<symbol id="c-cheese" viewBox="0 0 120 120">
  <ellipse cx="60" cy="102" rx="40" ry="7" fill="#F3DCD6"/>
  <path d="M24 92L60 40l36 52z" fill="#FDF3E2"/>
  <path d="M24 92h72v8H24z" fill="#D9A86F"/>
  <path d="M46 62h28l6 8H40z" fill="#F7E6CE"/>
  <g fill="#4C4574"><circle cx="60" cy="48" r="5"/><circle cx="52" cy="58" r="4.2"/><circle cx="69" cy="58" r="4.2"/></g>
  <path d="M60 40l3-6" stroke="#8FAE63" stroke-width="2.4" fill="none" stroke-linecap="round"/>
</symbol>

<symbol id="c-puff" viewBox="0 0 120 120">
  <ellipse cx="60" cy="100" rx="38" ry="7" fill="#F3DCD6"/>
  <path d="M30 72h60c0 14-12 22-30 22s-30-8-30-22z" fill="#D59A5C"/>
  <path d="M28 72c2-5 8-7 12-4 3-5 10-6 14-2 4-4 11-3 14 1 4-3 10-1 12 5-6 3-16 4-26 4s-20-1-26-4z" fill="#FFF6E8"/>
  <path d="M32 66c-6-10 0-22 10-24 2-8 14-11 20-5 10-3 18 6 16 15-1 6-5 11-10 13-10 3-28 4-36 1z" fill="#E8B577"/>
  <circle cx="48" cy="46" r="4.2" fill="#F3CE9E"/>
  <circle cx="68" cy="42" r="3" fill="#F3CE9E"/>
</symbol>

<symbol id="c-tart" viewBox="0 0 120 120">
  <ellipse cx="60" cy="100" rx="40" ry="7" fill="#F3DCD6"/>
  <path d="M24 60h72v22a10 10 0 0 1-10 10H34a10 10 0 0 1-10-10z" fill="#DFAF72"/>
  <g fill="#C8945A"><rect x="30" y="62" width="5" height="28" rx="2"/><rect x="44" y="62" width="5" height="28" rx="2"/><rect x="58" y="62" width="5" height="28" rx="2"/><rect x="72" y="62" width="5" height="28" rx="2"/><rect x="86" y="62" width="5" height="28" rx="2"/></g>
  <ellipse cx="60" cy="60" rx="36" ry="10" fill="#FBF2E0"/>
  <circle cx="60" cy="56" r="13" fill="#F0A64B"/>
  <circle cx="60" cy="56" r="9" fill="#F7C476"/>
  <g stroke="#F0A64B" stroke-width="1.4"><path d="M60 47v18M51 56h18M53 49l14 14M67 49L53 63"/></g>
  <path d="M44 52c4-4 8-2 8-2" stroke="#8FAE63" stroke-width="2.4" fill="none" stroke-linecap="round"/>
</symbol>

<symbol id="c-bread" viewBox="0 0 120 120">
  <ellipse cx="60" cy="100" rx="40" ry="7" fill="#F3DCD6"/>
  <path d="M22 72c0-20 17-32 38-32s38 12 38 32c0 12-10 20-38 20s-38-8-38-20z" fill="#D99A58"/>
  <path d="M22 72c0-20 17-32 38-32s38 12 38 32" fill="#E5AE70"/>
  <g stroke="#B87C3E" stroke-width="2.6" fill="none" stroke-linecap="round">
    <path d="M60 42v46"/><path d="M38 50c8 10 8 24 4 34"/><path d="M82 50c-8 10-8 24-4 34"/>
  </g>
  <circle cx="60" cy="48" r="4" fill="#F6D9A8"/>
</symbol>

<symbol id="c-heartcake" viewBox="0 0 120 120">
  <ellipse cx="60" cy="100" rx="42" ry="8" fill="#F3DCD6"/>
  <path d="M22 56h76v36a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8z" fill="#FBE0E4"/>
  <ellipse cx="60" cy="56" rx="38" ry="11" fill="#FEF0F1"/>
  <path d="M60 60c-10-10-18-6-18 1 0 7 10 12 18 17 8-5 18-10 18-17 0-7-8-11-18-1z" fill="#E2707F"/>
  <g fill="#F2AEB9"><circle cx="30" cy="54" r="4"/><circle cx="90" cy="55" r="3.4"/></g>
</symbol>

<symbol id="c-minimal" viewBox="0 0 120 120">
  <ellipse cx="60" cy="100" rx="40" ry="7" fill="#F3DCD6"/>
  <path d="M26 50h68v42a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8z" fill="#FFFBF7"/>
  <ellipse cx="60" cy="50" rx="34" ry="9" fill="#FFFFFF"/>
  <path d="M26 50v42" stroke="#EFE2D6" stroke-width="2" fill="none"/>
  <circle cx="60" cy="48" r="6" fill="#E9D7C4"/>
  <path d="M60 42V30" stroke="#C9A98A" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M54 30h12" stroke="#C9A98A" stroke-width="2" fill="none" stroke-linecap="round"/>
</symbol>

<symbol id="c-rainbow" viewBox="0 0 120 120">
  <ellipse cx="60" cy="100" rx="42" ry="8" fill="#F3DCD6"/>
  <path d="M22 56h76v36a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8z" fill="#FFF6EE"/>
  <path d="M22 70h76v8H22z" fill="#F7C9A0"/>
  <ellipse cx="60" cy="56" rx="38" ry="11" fill="#FFFDFA"/>
  <g><rect x="34" y="34" width="5" height="20" rx="2.5" fill="#E2707F" transform="rotate(-12 36 44)"/>
     <rect x="57" y="30" width="5" height="22" rx="2.5" fill="#6FA8C8"/>
     <rect x="78" y="34" width="5" height="20" rx="2.5" fill="#8FAE63" transform="rotate(12 80 44)"/></g>
  <g fill="#F2C65B"><circle cx="47" cy="52" r="3"/><circle cx="70" cy="52" r="3"/><circle cx="60" cy="56" r="3"/></g>
</symbol>

<symbol id="c-box" viewBox="0 0 120 120">
  <ellipse cx="60" cy="102" rx="40" ry="7" fill="#F3DCD6"/>
  <path d="M26 54h68v40a6 6 0 0 1-6 6H32a6 6 0 0 1-6-6z" fill="#F6CFD4"/>
  <path d="M22 42h76v14H22z" fill="#EFB9C1"/>
  <path d="M54 42h12v58H54z" fill="#FFF3F4"/>
  <path d="M54 42h12v14H54z" fill="#FDE4E7"/>
  <path d="M60 42c-8 0-14-4-14-9s8-6 10-1c1 3 2 7 4 10 2-3 3-7 4-10 2-5 10-4 10 1s-6 9-14 9z" fill="#E29AA3"/>
</symbol>

<symbol id="c-advent" viewBox="0 0 120 120">
  <rect x="18" y="26" width="84" height="74" rx="8" fill="#F6CFD4"/>
  <rect x="24" y="32" width="72" height="62" rx="5" fill="#FFF6F3"/>
  <g fill="#FBE0E4">
    <rect x="29" y="37" width="18" height="16" rx="3"/><rect x="51" y="37" width="18" height="16" rx="3"/><rect x="73" y="37" width="18" height="16" rx="3"/>
    <rect x="29" y="57" width="18" height="16" rx="3"/><rect x="51" y="57" width="18" height="16" rx="3"/><rect x="73" y="57" width="18" height="16" rx="3"/>
    <rect x="29" y="77" width="18" height="12" rx="3"/><rect x="51" y="77" width="18" height="12" rx="3"/><rect x="73" y="77" width="18" height="12" rx="3"/>
  </g>
  <g fill="#C98D95" font-family="serif" font-size="9" text-anchor="middle">
    <text x="38" y="49">1</text><text x="60" y="49">2</text><text x="82" y="49">3</text>
    <text x="38" y="69">4</text><text x="82" y="69">6</text>
  </g>
  <path d="M51 57h18v16H51z" fill="#E29AA3"/>
  <circle cx="60" cy="65" r="4.6" fill="#FFF3F4"/>
</symbol>

<symbol id="c-workshop" viewBox="0 0 120 120">
  <ellipse cx="60" cy="102" rx="40" ry="7" fill="#F3DCD6"/>
  <path d="M32 66h56v28a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6z" fill="#FFF6EE"/>
  <ellipse cx="60" cy="66" rx="28" ry="8" fill="#FDF0E6"/>
  <path d="M46 64c5-6 10-6 14 0 4-6 9-6 14 0" stroke="#F2AEB9" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M74 20l18 14-28 26-10-8z" fill="#F6CFD4"/>
  <path d="M74 20l18 14-6 5-16-13z" fill="#E29AA3"/>
  <path d="M54 52l10 8-4 6-8-6z" fill="#FBE0E4"/>
  <circle cx="57" cy="60" r="2.6" fill="#E29AA3"/>
</symbol>

<symbol id="c-camera" viewBox="0 0 120 120">
  <rect x="20" y="42" width="80" height="54" rx="10" fill="#F6CFD4"/>
  <rect x="26" y="48" width="68" height="42" rx="7" fill="#FFF6F3"/>
  <circle cx="60" cy="69" r="17" fill="#FBE0E4"/>
  <circle cx="60" cy="69" r="10" fill="#E29AA3"/>
  <circle cx="56" cy="65" r="3.4" fill="#FFF"/>
  <rect x="44" y="32" width="32" height="12" rx="5" fill="#EFB9C1"/>
  <circle cx="86" cy="55" r="3" fill="#E29AA3"/>
</symbol>

<symbol id="c-mic" viewBox="0 0 120 120">
  <rect x="46" y="22" width="28" height="48" rx="14" fill="#F6CFD4"/>
  <path d="M34 60a26 26 0 0 0 52 0" stroke="#E29AA3" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M60 86v14" stroke="#E29AA3" stroke-width="5" stroke-linecap="round"/>
  <path d="M44 100h32" stroke="#E29AA3" stroke-width="5" stroke-linecap="round"/>
  <g stroke="#FFF" stroke-width="2.6" stroke-linecap="round"><path d="M52 36h16M52 46h16M52 56h16"/></g>
</symbol>

<symbol id="c-hands" viewBox="0 0 120 120">
  <path d="M60 90c-16-10-28-20-28-34 0-10 8-16 16-13 5 2 9 7 12 12 3-5 7-10 12-12 8-3 16 3 16 13 0 14-12 24-28 34z" fill="#F2AEB9"/>
  <path d="M26 92c6-8 14-10 20-8" stroke="#E29AA3" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M94 92c-6-8-14-10-20-8" stroke="#E29AA3" stroke-width="5" fill="none" stroke-linecap="round"/>
</symbol>

<!-- ===== Biểu tượng nét ===== -->
<symbol id="i-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M16.2 16.2 21 21"/></symbol>
<symbol id="i-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h13l-1.4 9.3a2 2 0 0 1-2 1.7H9.4a2 2 0 0 1-2-1.7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></symbol>
<symbol id="i-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3.5 7.5 8.5 6 8.5-6"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></symbol>
<symbol id="i-pin-solid" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22s7.5-6.6 7.5-11.6A7.5 7.5 0 1 0 4.5 10.4C4.5 15.4 12 22 12 22z"/><circle cx="12" cy="10.2" r="2.8" fill="#fff"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></symbol>
<symbol id="i-heart-hand" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
  <path d="M24 21c-4-4.5-8-2.6-8 1.2 0 3.6 5 6.4 8 8.8 3-2.4 8-5.2 8-8.8 0-3.8-4-5.7-8-1.2z"/>
  <path d="M8 30c3-2.5 7-2.5 10-.5l5 3.4h6c2 0 3 2.4 1.2 3.4l-9 5a6 6 0 0 1-5.2.2L8 38"/>
  <path d="M36 14l1.2 3.4L40.6 18l-3.4 1.2L36 22.6 34.8 19.2 31.4 18l3.4-1.2z"/>
</symbol>
<symbol id="i-wand" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
  <path d="M10 38 30 18"/><path d="M27 15l6 6"/><path d="M33 10l1.6 4.4L39 16l-4.4 1.6L33 22l-1.6-4.4L27 16l4.4-1.6z"/>
  <path d="M15 12l.9 2.5 2.5.9-2.5.9L15 19l-.9-2.7-2.5-.9 2.5-.9z"/><path d="M39 28l.8 2.2 2.2.8-2.2.8L39 34l-.8-2.2-2.2-.8 2.2-.8z"/>
</symbol>
<symbol id="i-gift" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
  <rect x="8" y="19" width="32" height="21" rx="3"/><path d="M6 19h36v7H6z"/><path d="M24 19v21"/>
  <path d="M24 19c-5 0-9-2-9-5.5S21 9 22.4 13c.8 2.2 1.1 4.3 1.6 6 .5-1.7.8-3.8 1.6-6C27 9 33 10 33 13.5S29 19 24 19z"/>
</symbol>
<symbol id="i-people" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="18" cy="17" r="6"/><circle cx="32" cy="19" r="5"/>
  <path d="M8 38c0-6 4.5-10 10-10s10 4 10 10"/><path d="M30 29c5 0 9 3.6 9 9"/>
  <path d="M24 8l.9 2.4 2.4.9-2.4.9L24 15l-.9-2.8-2.4-.9 2.4-.9z"/>
</symbol>
<symbol id="i-sparkle" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.9 6.3L20 10l-6.1 1.7L12 18l-1.9-6.3L4 10l6.1-1.7z"/></symbol>
<symbol id="i-heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20c-5-3.2-8-6-8-9.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 3.4c0 3.6-3 6.4-8 9.6z"/></symbol>
<symbol id="i-fb" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5H16l.5-3h-3V8.7c0-.9.3-1.5 1.6-1.5H17V4.6A20 20 0 0 0 14.7 4.5C12.3 4.5 10.6 6 10.6 8.4v2.1H8v3h2.6V21z"/></symbol>
<symbol id="i-ig" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.3" r="1.1" fill="currentColor" stroke="none"/></symbol>
<symbol id="i-tt" viewBox="0 0 24 24" fill="currentColor"><path d="M14 3h2.4a5.6 5.6 0 0 0 4.1 4.3v2.5a8 8 0 0 1-4.1-1.3v5.9A5.9 5.9 0 1 1 10.5 8.5v2.6a3.4 3.4 0 1 0 2.4 3.3z"/></symbol>
<symbol id="i-yt" viewBox="0 0 24 24" fill="currentColor"><path d="M21.3 8.2a2.5 2.5 0 0 0-1.7-1.8C18 6 12 6 12 6s-6 0-7.6.4A2.5 2.5 0 0 0 2.7 8.2 25 25 0 0 0 2.3 12a25 25 0 0 0 .4 3.8 2.5 2.5 0 0 0 1.7 1.8C6 18 12 18 12 18s6 0 7.6-.4a2.5 2.5 0 0 0 1.7-1.8 25 25 0 0 0 .4-3.8 25 25 0 0 0-.4-3.8zM10.2 14.6V9.4L14.7 12z"/></symbol>

<symbol id="i-cal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5.5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4"/></symbol>
<symbol id="i-coin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M14.4 9.2c-.6-.8-1.5-1.2-2.5-1.2-1.4 0-2.3.8-2.3 1.9 0 2.6 4.9 1.3 4.9 4 0 1.2-1 2.1-2.6 2.1-1.1 0-2-.4-2.6-1.2M12 6.6v10.8"/></symbol>
<symbol id="i-th" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16.6 7.4C15.7 5.5 14 4.5 11.9 4.5 8.1 4.5 5.7 7.3 5.7 12s2.4 7.5 6.2 7.5c3 0 5-1.7 5-3.9 0-2-1.6-3.3-4.1-3.3-1.7 0-2.9.8-2.9 2 0 1 .8 1.7 1.9 1.7 1.8 0 2.9-1.6 2.9-4.1 0-2-.9-3.3-2.4-3.5"/></symbol>

<!-- ===== Hình minh hoạ nhóm bánh (trang sản phẩm) ===== -->
<symbol id="art-kem" viewBox="0 0 100 90">
  <g stroke="#5E2420" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M22 72h58V44H31z" fill="#FBF1E4"/>
    <path d="M31 44 22 72" fill="none"/>
    <path d="M26.5 60h53.5v-7H28.8z" fill="#F4C3CB" stroke="none"/>
    <path d="M23.4 69.5H80v-6H25z" fill="#F4C3CB" stroke="none"/>
    <path d="M22 72h58V44H31z" fill="none"/>
    <path d="M31 44.5c0-6 5.5-9.5 10-6.5 1.5-6 9-7 12-1.5 2-6 9.5-6.5 12.5-1 2.5-5.5 9.5-4.5 11.5 2.5l3 6.5z" fill="#FFF8F0"/>
    <path d="M41 37.5c-1-6 2.5-10.5 6.5-10.5s7.5 4.5 6.5 10.5c-3.5 2.5-9.5 2.5-13 0z" fill="#E05A5A"/>
    <path d="M62 36c-1-5.5 2-9.5 5.5-9.5S73 30.5 72 36c-3 2-7 2-10 0z" fill="#E05A5A"/>
    <path d="M44.5 27.5c-.5-3 1-5 3.5-5s4 2 3.5 5z" fill="#74A066"/>
    <path d="M64.5 26.5c-.5-2.5 1-4 3-4s3.5 1.5 3 4z" fill="#74A066"/>
  </g>
</symbol>
<symbol id="art-lanh" viewBox="0 0 100 90">
  <g stroke="#5E2420" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M33 30h34l-4 44H37z" fill="#FBF1E4"/>
    <path d="M35.2 52.5h29.6l-1.1 12H36.3z" fill="#F7E3C8" stroke="none"/>
    <path d="M34 40h32l-.9 10H34.9z" fill="#8B5A3C" stroke="none"/>
    <path d="M33.4 34h33.2l-.5 6H33.9z" fill="#F7E3C8" stroke="none"/>
    <path d="M33 30h34l-4 44H37z" fill="none"/>
    <path d="M33 30h34" fill="none"/>
    <path d="M50 30c-1-5-5-8-10-7 1 5 5 8 10 7z" fill="#74A066"/>
    <path d="M50 30c1-5 5-8 10-7-1 5-5 8-10 7z" fill="#8FBC7C"/>
    <path d="M50 30v-6" fill="none"/>
  </g>
</symbol>
<symbol id="art-ngot" viewBox="0 0 100 90">
  <g stroke="#5E2420" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
    <circle cx="36" cy="58" r="16" fill="#EBBE84"/>
    <circle cx="60" cy="45" r="21" fill="#F2CE9A"/>
    <g fill="#5E2420" stroke="none">
      <circle cx="54" cy="37" r="3.1"/><circle cx="67" cy="41" r="3.1"/>
      <circle cx="57" cy="52" r="3.1"/><circle cx="69" cy="54" r="2.7"/>
      <circle cx="31" cy="56" r="2.6"/><circle cx="40" cy="64" r="2.6"/>
    </g>
  </g>
</symbol>
<symbol id="art-mi" viewBox="0 0 100 90">
  <g stroke="#5E2420" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M19 58c-2-8 4-15 13-17l34-9c9-2.4 17 1.6 19 9.6s-4 15-13 17.4l-34 9c-9 2.4-17-1.6-19-10z" fill="#E8B477"/>
    <path d="M30 49c2.5 1 4.6 3.4 5.6 6.6" fill="none"/>
    <path d="M42 45.7c2.5 1 4.6 3.4 5.6 6.6" fill="none"/>
    <path d="M54 42.4c2.5 1 4.6 3.4 5.6 6.6" fill="none"/>
    <path d="M66 39.1c2.5 1 4.6 3.4 5.6 6.6" fill="none"/>
  </g>
</symbol>

<!-- biểu tượng danh mục sản phẩm -->
<symbol id="i-cat-kem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z"/><path d="M4 11c0-2.2 3.6-4 8-4s8 1.8 8 4"/><path d="M8 8.6c1-2 2.4-2 3.2-.6M14 7.4c.8-1.6 2-1.4 2.6-.2"/></symbol>
<symbol id="i-cat-lanh" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20V12h10v8z"/><path d="M7 12c0-3.3 2.2-5.5 5-5.5s5 2.2 5 5.5"/><path d="M12 6.5V3"/><path d="M9.6 4.4 12 3l2.4 1.4"/></symbol>
<symbol id="i-cat-ngot" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 14h14v4.5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18.5z"/><path d="M5 14c0-3.9 3.1-7 7-7s7 3.1 7 7"/><circle cx="12" cy="4.6" r="1.4"/></symbol>
<symbol id="i-cat-mi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13c0-4 4-7 9-7s9 3 9 7c0 2.8-2.6 5-9 5s-9-2.2-9-5z"/><path d="M12 7v10M8 8.6c1.6 2.6 1.6 6 .8 8.2M16 8.6c-1.6 2.6-1.6 6-.8 8.2"/></symbol>

<symbol id="i-image" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="M3.5 16.5 8 12.5l3.5 3 3-2.5 6 5"/></symbol>
<symbol id="i-video" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5.5" width="14" height="13" rx="3"/><path d="m16.5 10.5 5-3v9l-5-3z"/></symbol>
<symbol id="i-play" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></symbol>
<symbol id="i-audio" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 13v-2M7 16V8M11 19V5M15 16V8M19 13v-2"/></symbol>

<!-- cánh hoa trang trí -->
<symbol id="d-petal" viewBox="0 0 200 120"><path d="M2 70c30-44 86-70 142-66 24 2 44 12 56 28-34-6-70 2-100 20-28 16-62 28-98 18z" fill="currentColor"/></symbol>
</svg>`;
  var holder = document.createElement('div');
  holder.innerHTML = sprite;
  holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  document.body.insertBefore(holder, document.body.firstChild);
})();
