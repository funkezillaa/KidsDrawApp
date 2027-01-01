(function () {
  'use strict';

  const outline = 'stroke="#3D405B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"';
  const motifs = [
    {
      id: 'hund',
      name: 'Hund',
      category: 'Tiere',
      svg: `
        <rect width="800" height="600" fill="#FFFFFF" pointer-events="none"/>
        <ellipse cx="410" cy="530" rx="340" ry="42" fill="#E8F5E9" pointer-events="none"/>
        <path class="region" data-region="schwanz" data-label="Schwanz" d="M535 390C625 385 700 315 660 230C625 285 595 305 525 310Z" fill="#A96B45" ${outline}/>
        <rect class="region" data-region="hinterbein" data-label="Hinterbein" x="485" y="405" width="72" height="125" rx="32" fill="#C98B5E" ${outline}/>
        <rect class="region" data-region="vorderbein" data-label="Vorderbein" x="275" y="410" width="72" height="120" rx="32" fill="#C98B5E" ${outline}/>
        <ellipse class="region" data-region="koerper" data-label="Körper" cx="425" cy="375" rx="190" ry="132" fill="#D99A6C" ${outline}/>
        <path class="region" data-region="koerperfleck" data-label="Körperfleck" d="M420 275C475 245 550 280 555 335C510 360 450 345 425 315C405 305 405 285 420 275Z" fill="#A96B45" ${outline}/>
        <ellipse class="region" data-region="hinterpfote" data-label="Hinterpfote" cx="520" cy="520" rx="55" ry="25" fill="#F7D6B5" ${outline}/>
        <ellipse class="region" data-region="vorderpfote" data-label="Vorderpfote" cx="310" cy="520" rx="55" ry="25" fill="#F7D6B5" ${outline}/>
        <path class="region" data-region="halsband" data-label="Halsband" d="M170 340Q275 400 380 345L365 395Q275 445 185 390Z" fill="#FF5A5F" ${outline}/>
        <circle class="region" data-region="anhanger" data-label="Anhänger" cx="280" cy="405" r="28" fill="#FFD93D" ${outline}/>
        <path class="region" data-region="rechtes_ohr" data-label="Rechtes Ohr" d="M345 165C410 120 440 245 375 300C350 255 340 205 345 165Z" fill="#8B5E3C" ${outline}/>
        <path class="region" data-region="linkes_ohr" data-label="Linkes Ohr" d="M195 170C125 125 100 250 165 305C195 265 205 210 195 170Z" fill="#8B5E3C" ${outline}/>
        <circle class="region" data-region="kopf" data-label="Kopf" cx="275" cy="245" r="118" fill="#D99A6C" ${outline}/>
        <path class="region" data-region="kopffleck" data-label="Kopffleck" d="M275 130C325 135 350 180 335 220C300 210 275 185 275 130Z" fill="#A96B45" ${outline}/>
        <ellipse class="region" data-region="maul" data-label="Maul" cx="275" cy="295" rx="76" ry="55" fill="#F7D6B5" ${outline}/>
        <circle class="region" data-region="nase" data-label="Nase" cx="275" cy="267" r="20" fill="#3D405B" ${outline}/>
        <g fill="#3D405B" pointer-events="none">
          <circle cx="230" cy="225" r="12"/>
          <circle cx="320" cy="225" r="12"/>
          <circle cx="234" cy="220" r="4" fill="#FFFFFF"/>
          <circle cx="324" cy="220" r="4" fill="#FFFFFF"/>
        </g>
        <g fill="none" stroke="#3D405B" stroke-width="6" stroke-linecap="round" pointer-events="none">
          <path d="M275 287v18m0 0c-15 18-35 15-42 2m42-2c15 18 35 15 42 2"/>
          <path d="M295 525v12m35-12v12M505 525v12m35-12v12" stroke-width="4"/>
        </g>
      `
    },
    {
      id: 'katze',
      name: 'Katze',
      category: 'Tiere',
      svg: `
        <rect width="800" height="600" fill="#FFFFFF" pointer-events="none"/>
        <ellipse cx="410" cy="530" rx="340" ry="42" fill="#FFF0F5" pointer-events="none"/>
        <path class="region" data-region="schwanz" data-label="Schwanz" d="M540 405C660 430 720 340 665 265C650 335 600 340 530 320Z" fill="#F4A261" ${outline}/>
        <rect class="region" data-region="hinterbein" data-label="Hinterbein" x="480" y="410" width="68" height="118" rx="30" fill="#F4A261" ${outline}/>
        <rect class="region" data-region="vorderbein" data-label="Vorderbein" x="290" y="410" width="68" height="118" rx="30" fill="#F4A261" ${outline}/>
        <ellipse class="region" data-region="koerper" data-label="Körper" cx="425" cy="380" rx="175" ry="125" fill="#F4A261" ${outline}/>
        <ellipse class="region" data-region="bauch" data-label="Bauch" cx="420" cy="405" rx="95" ry="82" fill="#FFE0B2" ${outline}/>
        <ellipse class="region" data-region="hinterpfote" data-label="Hinterpfote" cx="515" cy="520" rx="52" ry="24" fill="#FFE0B2" ${outline}/>
        <ellipse class="region" data-region="vorderpfote" data-label="Vorderpfote" cx="325" cy="520" rx="52" ry="24" fill="#FFE0B2" ${outline}/>
        <path class="region" data-region="rechtes_ohr" data-label="Rechtes Ohr" d="M335 175 390 75 405 205Z" fill="#F4A261" ${outline}/>
        <path class="region" data-region="linkes_ohr" data-label="Linkes Ohr" d="M185 205 195 75 265 165Z" fill="#F4A261" ${outline}/>
        <path class="region" data-region="rechtes_innerohr" data-label="Rechtes Innenohr" d="M355 165 385 110 390 180Z" fill="#FFAFCC" ${outline}/>
        <path class="region" data-region="linkes_innerohr" data-label="Linkes Innenohr" d="M205 180 210 115 245 160Z" fill="#FFAFCC" ${outline}/>
        <circle class="region" data-region="kopf" data-label="Kopf" cx="295" cy="245" r="120" fill="#F4A261" ${outline}/>
        <path class="region" data-region="stirnstreifen" data-label="Stirnstreifen" d="M270 135 285 195 310 195 325 135 295 155Z" fill="#D97745" ${outline}/>
        <ellipse class="region" data-region="maul" data-label="Maul" cx="295" cy="295" rx="65" ry="48" fill="#FFE0B2" ${outline}/>
        <path class="region" data-region="nase" data-label="Nase" d="M275 270Q295 255 315 270Q310 292 295 292Q280 292 275 270Z" fill="#F472A0" ${outline}/>
        <g fill="#3D405B" pointer-events="none">
          <ellipse cx="245" cy="230" rx="12" ry="16"/>
          <ellipse cx="345" cy="230" rx="12" ry="16"/>
          <circle cx="249" cy="224" r="4" fill="#FFFFFF"/>
          <circle cx="349" cy="224" r="4" fill="#FFFFFF"/>
        </g>
        <g fill="none" stroke="#3D405B" stroke-width="5" stroke-linecap="round" pointer-events="none">
          <path d="M295 292v12m0 0c-12 15-28 12-34 2m34-2c12 15 28 12 34 2"/>
          <path d="M235 285 135 265m100 40-105 5m170-25 100-20m-100 40 105 5"/>
          <path d="M510 300v45m45-70v55m-150-70-25 35" stroke="#D97745" stroke-width="12"/>
        </g>
      `
    },
    {
      id: 'dino',
      name: 'Dino',
      category: 'Dinos',
      svg: `
        <rect width="800" height="600" fill="#FFFFFF" pointer-events="none"/>
        <ellipse cx="400" cy="535" rx="350" ry="38" fill="#E8F5E9" pointer-events="none"/>
        <path class="region" data-region="schwanz" data-label="Schwanz" d="M275 365C170 355 95 285 65 195C165 245 240 255 325 305Z" fill="#4CC96B" ${outline}/>
        <path class="region" data-region="rueckenstacheln" data-label="Rückenstacheln" d="M275 285 255 205 330 250 345 165 405 240 450 170 480 265Z" fill="#FF9F1C" ${outline}/>
        <rect class="region" data-region="hinterbein" data-label="Hinterbein" x="455" y="415" width="78" height="120" rx="34" fill="#4CC96B" ${outline}/>
        <rect class="region" data-region="vorderbein" data-label="Vorderbein" x="285" y="415" width="78" height="120" rx="34" fill="#4CC96B" ${outline}/>
        <path class="region" data-region="hals" data-label="Hals" d="M465 365C495 295 495 220 520 155C545 105 625 115 645 170C595 195 585 265 575 350Z" fill="#4CC96B" ${outline}/>
        <ellipse class="region" data-region="koerper" data-label="Körper" cx="395" cy="370" rx="185" ry="128" fill="#4CC96B" ${outline}/>
        <ellipse class="region" data-region="bauch" data-label="Bauch" cx="410" cy="400" rx="110" ry="82" fill="#B7E4C7" ${outline}/>
        <circle class="region" data-region="fleck_eins" data-label="Erster Fleck" cx="320" cy="320" r="28" fill="#2EC4B6" ${outline}/>
        <circle class="region" data-region="fleck_zwei" data-label="Zweiter Fleck" cx="395" cy="285" r="23" fill="#2EC4B6" ${outline}/>
        <path class="region" data-region="arm" data-label="Arm" d="M500 345Q565 355 550 415Q515 400 480 375Z" fill="#4CC96B" ${outline}/>
        <ellipse class="region" data-region="kopf" data-label="Kopf" cx="575" cy="160" rx="108" ry="78" fill="#4CC96B" ${outline}/>
        <ellipse class="region" data-region="schnauze" data-label="Schnauze" cx="645" cy="190" rx="80" ry="48" fill="#95D5B2" ${outline}/>
        <ellipse class="region" data-region="fuss_vorn" data-label="Vorderer Fuß" cx="325" cy="525" rx="62" ry="25" fill="#95D5B2" ${outline}/>
        <ellipse class="region" data-region="fuss_hinten" data-label="Hinterer Fuß" cx="495" cy="525" rx="62" ry="25" fill="#95D5B2" ${outline}/>
        <g pointer-events="none">
          <circle cx="600" cy="140" r="14" fill="#3D405B"/>
          <circle cx="605" cy="135" r="5" fill="#FFFFFF"/>
          <circle cx="680" cy="178" r="6" fill="#3D405B"/>
          <path d="M625 205q35 25 65-5" fill="none" stroke="#3D405B" stroke-width="6" stroke-linecap="round"/>
          <path d="M290 525v12m35-12v12m135-12v12m35-12v12" fill="none" stroke="#3D405B" stroke-width="4" stroke-linecap="round"/>
        </g>
      `
    },
    {
      id: 'auto',
      name: 'Auto',
      category: 'Fahrzeuge',
      svg: `
        <rect width="800" height="600" fill="#FFFFFF" pointer-events="none"/>
        <circle class="region" data-region="sonne" data-label="Sonne" cx="665" cy="105" r="58" fill="#FFD93D" ${outline}/>
        <g fill="none" stroke="#FF9F1C" stroke-width="8" stroke-linecap="round" pointer-events="none">
          <path d="M665 25V10m0 190v-15m80-80h15m-190 0h15m145-57 11-11m-112 112-11 11m112 0 11 11m-112-112-11-11"/>
        </g>
        <path class="region" data-region="wolke" data-label="Wolke" d="M105 145C75 145 65 105 90 90C95 55 145 45 165 75C195 55 235 80 225 115C250 135 225 165 195 155Z" fill="#BDE0FE" ${outline}/>
        <path class="region" data-region="strasse" data-label="Straße" d="M35 510H765V600H35Z" fill="#D7CCC8" ${outline}/>
        <path class="region" data-region="karosserie" data-label="Karosserie" d="M110 370 170 350 235 245Q255 215 300 215H485Q530 215 565 255L630 345 685 365Q715 375 715 410V455H85V410Q85 380 110 370Z" fill="#FF5A5F" ${outline}/>
        <path class="region" data-region="fenster_hinten" data-label="Hinteres Fenster" d="M255 260Q270 240 300 240H385V335H195Z" fill="#BDE0FE" ${outline}/>
        <path class="region" data-region="fenster_vorn" data-label="Vorderes Fenster" d="M415 240H480Q505 240 530 270L585 335H415Z" fill="#BDE0FE" ${outline}/>
        <circle class="region" data-region="rad_hinten" data-label="Hinterrad" cx="220" cy="455" r="70" fill="#3D405B" ${outline}/>
        <circle class="region" data-region="rad_vorn" data-label="Vorderrad" cx="590" cy="455" r="70" fill="#3D405B" ${outline}/>
        <circle class="region" data-region="felge_hinten" data-label="Hintere Felge" cx="220" cy="455" r="34" fill="#E9ECEF" ${outline}/>
        <circle class="region" data-region="felge_vorn" data-label="Vordere Felge" cx="590" cy="455" r="34" fill="#E9ECEF" ${outline}/>
        <circle class="region" data-region="scheinwerfer" data-label="Scheinwerfer" cx="670" cy="390" r="24" fill="#FFD93D" ${outline}/>
        <rect class="region" data-region="rücklicht" data-label="Rücklicht" x="95" y="375" width="35" height="45" rx="12" fill="#FFD93D" ${outline}/>
        <g fill="none" stroke="#3D405B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" pointer-events="none">
          <path d="M400 345v85m-175-55h75m305 0h-65M85 455h270m240 0h120"/>
          <path d="M350 365h35m130 0h35" stroke-width="8"/>
          <path d="M120 555h120m80 0h120m80 0h120" stroke="#FFFFFF" stroke-width="10" stroke-dasharray="70 45"/>
        </g>
      `
    }
  ];

  window.KIDS_DRAW_MOTIFS = motifs;
})();
