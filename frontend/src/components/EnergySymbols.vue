<template>
  <defs>
    <linearGradient id="sp-ice" x1=".2" y1=".1" x2=".8" y2="1">
      <stop stop-color="#f8ffff" /><stop
        offset=".52"
        stop-color="#d0e7f2"
      /><stop offset="1" stop-color="#8cb1c6" />
    </linearGradient>
    <linearGradient id="sp-shell" x1=".13" y1="0" x2=".7" y2="1">
      <stop stop-color="#fcffff" /><stop
        offset=".4"
        stop-color="#effaff"
      /><stop offset="1" stop-color="#c5e0e9" />
    </linearGradient>
    <linearGradient id="sp-wall" x1="0" y1=".43" x2="1" y2=".6">
      <stop stop-color="#7aabbc" /><stop offset="1" stop-color="#d3eef6" />
    </linearGradient>
    <linearGradient id="sp-roof" x1=".34" y1=".11" x2=".55" y2=".94">
      <stop stop-color="#55778f" /><stop
        offset=".46"
        stop-color="#34576e"
      /><stop offset="1" stop-color="#19374d" />
    </linearGradient>
    <linearGradient id="sp-pane" x1="0" y1="0" x2=".4" y2="1">
      <stop stop-color="#1b4259" /><stop
        offset=".48"
        stop-color="#29647b"
      /><stop offset=".51" stop-color="#498299" /><stop
        offset="1"
        stop-color="#b0e8e8"
      />
    </linearGradient>
    <linearGradient id="sp-tree" x1=".2" y1=".1" x2=".9" y2=".9">
      <stop stop-color="#8de5b9" /><stop
        offset=".44"
        stop-color="#35b69b"
      /><stop offset="1" stop-color="#107364" />
    </linearGradient>
    <linearGradient id="sp-steel" x1="0" x2="1" y1=".1" y2=".82">
      <stop stop-color="#5087ae" /><stop
        offset=".24"
        stop-color="#e4faff"
      /><stop offset=".46" stop-color="#80b3d2" /><stop
        offset=".76"
        stop-color="#5883a4"
      /><stop offset="1" stop-color="#385876" />
    </linearGradient>
    <radialGradient id="sp-shadow"
      ><stop stop-color="#143c4b" stop-opacity=".38" /><stop
        offset="1"
        stop-color="#143c4b"
        stop-opacity="0"
    /></radialGradient>
    <radialGradient id="sp-solar" cx=".28" cy=".2" r=".83"
      ><stop stop-color="#fffaaf" /><stop
        offset=".6"
        stop-color="#ffd169" /><stop offset="1" stop-color="#ed9318"
    /></radialGradient>
    <g id="sp-shrub">
      <ellipse rx="13" ry="5" cy="0" cx="4" fill="url(#sp-shadow)" />
      <path
        d="M0 -20V0"
        stroke="#528482"
        stroke-width="2.8"
        stroke-linecap="round"
      />
      <path
        d="M0 -41C-8 -41 -12 -24 -11 -17Q-10 -7 0 -7Q11 -7 11 -18C11 -26 7 -41 0 -41Z"
        fill="url(#sp-tree)"
      />
      <path
        d="M-1 -36Q-7 -30 -7 -21"
        stroke="#c6ffdd"
        fill="none"
        stroke-width="2.1"
        opacity=".53"
        stroke-linecap="round"
      />
    </g>
    <symbol id="sp-home" viewBox="0 0 160 148">
      <ellipse cx="80" cy="119" rx="80" ry="24" fill="url(#sp-shadow)" />
      <path
        d="M9 112L76 93 151 107V114Q151 117 147 118L86 139Q81 141 75 139L12 122Q9 121 9 118Z"
        fill="url(#sp-wall)"
        stroke="#82aebb"
        stroke-width=".8"
      />
      <path
        d="M12 112L69 94Q74 92 80 93L147 105Q156 108 146 112L86 134Q81 136 74 134L13 118Q4 115 12 112Z"
        fill="url(#sp-shell)"
        stroke="#fff"
        stroke-width="1.5"
      />
      <path d="M25 108L88 91 142 105 85 130Z" fill="#779fa9" opacity=".45" />
      <use href="#sp-shrub" transform="translate(22 106) scale(.93 1.14)" />
      <path
        d="M32 62L59 24 88 68V125L32 110Z"
        fill="url(#sp-shell)"
        stroke="#84aecc"
        stroke-width="1.1"
      />
      <path
        d="M88 68L136 52V107L88 125Z"
        fill="url(#sp-wall)"
        stroke="#7199aa"
        stroke-width="1.1"
      />
      <path d="M88 68L136 51V64L88 82Z" fill="#23495c" opacity=".24" />
      <path
        d="M30 69L59 31 88 81L90 66 59 23 30 55Z"
        fill="#48657c"
        opacity=".22"
      />
      <path d="M23 60L59 15 112 4 80 43Z" fill="url(#sp-ice)" />
      <path
        d="M59 15L112 4 145 54 94 72Z"
        fill="url(#sp-roof)"
        stroke="#668ca3"
        stroke-width="1.2"
        stroke-linejoin="round"
      />
      <path
        d="M70 13L104 69M80 11L114 65M91 9L125 61M102 7L135 57"
        fill="none"
        stroke="#bce6f6"
        stroke-width="1.2"
        opacity=".36"
      />
      <path d="M94 72L145 54V60L94 78Z" fill="#18374e" />
      <path
        d="M22 60L59 14 95 71V78L90 77 59 28 26 67 22 66Z"
        fill="url(#sp-ice)"
        stroke="#416077"
        stroke-linejoin="round"
        stroke-width="1.2"
      />
      <path
        d="M23 60L59 15 94 71 145 54M59 15L112 4"
        fill="none"
        stroke="#f1ffff"
        stroke-width="2.3"
        stroke-linejoin="round"
      />
      <g transform="matrix(1 .26 0 1 32 59)">
        <rect
          x="17"
          y="-13"
          width="18"
          height="17"
          rx="1.3"
          fill="url(#sp-pane)"
          stroke="#d4edf0"
          stroke-width="2"
        />
        <path d="M26 -12V4M17 -5H35" stroke="#caeef2" stroke-width="1.5" />
        <path d="M0 13H56V17H0Z" fill="#90b5c5" />
        <path d="M-2 12H56V15H-2Z" fill="#fff" />
        <rect
          x="7"
          y="21"
          width="16"
          height="23"
          rx=".8"
          fill="url(#sp-pane)"
          stroke="#e9f8fe"
          stroke-width="1"
        />
        <path d="M15 22V44" stroke="#dbf2ff" stroke-width="1.6" />
        <rect x="31" y="20" width="16" height="31.5" rx=".7" fill="#214358" />
        <rect x="34" y="22" width="10" height="18" rx=".7" fill="#ffe5a0" />
        <path
          d="M46 40V44"
          stroke="#effeff"
          stroke-width="1.6"
          stroke-linecap="round"
        />
        <path d="M27 51H49L45 54H23Z" fill="#99baca" />
      </g>
      <g transform="matrix(1 -.36 0 1 88 74)">
        <rect
          x="5"
          y="18"
          width="38"
          height="29"
          fill="url(#sp-pane)"
          stroke="#486c7d"
          stroke-width="1"
        />
        <path
          d="M5 29L15 18H26L5 39ZM25 47L43 29V36L32 47Z"
          fill="#fff"
          opacity=".22"
        />
        <path d="M17 18V47M30 18V47" stroke="#d6edf0" stroke-width="2.3" />
        <path d="M0 13H49V16H0Z" fill="#bcdce7" />
      </g>
      <use href="#sp-shrub" transform="translate(139 111) scale(.95 1.21)" />
      <use href="#sp-shrub" transform="translate(126 118) scale(.7 .57)" />
      <use href="#sp-shrub" transform="translate(29 115) scale(.7 .64)" />
    </symbol>
    <g id="sp-isolator" stroke-linecap="round" stroke-linejoin="round">
      <path d="M0 0V14" stroke="#153c54" stroke-width="2.5" />
      <path d="M-2 3H2M-2 7H2M-2 11H2" stroke="#2688b6" stroke-width="3.1" />
      <path d="M-2 2H1M-2 6H1M-2 10H1" stroke="#baeaff" stroke-width="1.2" />
    </g>
    <g id="sp-truss" fill="none" stroke-linejoin="round" stroke-linecap="round">
      <path
        d="M-31 0L-13 -6H13L31 0M-19 0L-9 -5M19 0L9 -5"
        stroke="#496884"
        stroke-width="2.7"
      />
      <path d="M-32 0H32" stroke="#335673" stroke-width="5" />
      <path d="M-32 -1H32" stroke="url(#sp-steel)" stroke-width="2.8" />
      <use href="#sp-isolator" x="-29" y="2" /><use
        href="#sp-isolator"
        x="29"
        y="2"
      />
    </g>
    <symbol id="sp-grid" viewBox="0 0 160 148">
      <ellipse cx="80" cy="126" rx="68" ry="20" fill="url(#sp-shadow)" />
      <path
        d="M27 120L74 109Q79 108 84 109L133 119V126Q133 128 129 129L86 141Q81 143 75 141L31 130Q27 129 27 126Z"
        fill="url(#sp-wall)"
        stroke="#87acc1"
        stroke-width="1"
      />
      <path
        d="M30 118L74 108Q79 107 84 108L130 117Q137 120 130 122L85 136Q80 138 75 136L30 124Q24 121 30 118Z"
        fill="url(#sp-shell)"
        stroke="#fff"
        stroke-width="1.6"
      />
      <path d="M51 125L76 114 110 120 91 131Z" fill="#83b9cc" opacity=".6" />
      <g
        stroke="#537a96"
        stroke-width="1.65"
        fill="none"
        stroke-linecap="round"
      >
        <path
          d="M5 33Q26 54 49 47M111 47Q134 48 155 32M5 67Q20 82 40 77M120 77Q139 80 155 66M5 54Q26 69 44 66M116 66Q133 68 155 51"
        />
      </g>
      <g fill="none" stroke-linejoin="round" stroke-linecap="round">
        <path
          d="M65 118L84 10 110 120M70 89L109 119M74 63L104 89M72 91L98 64M64 118L102 92"
          stroke="#7296ac"
          stroke-width="3"
        />
        <path
          d="M56 126L83 116 102 129M56 126L67 87 75 31 80 8 86 31 93 87 102 129M69 77H91M65 97H95"
          stroke="#33516b"
          stroke-width="5.25"
        />
        <path
          d="M56 126L67 87 75 31 80 8 86 31 93 87 102 129M69 77H91M65 97H95"
          stroke="url(#sp-steel)"
          stroke-width="3.4"
        />
        <path
          d="M57 124L95 97 69 76 89 53 75 32M101 127L65 97 91 76 72 53 85 32"
          stroke="#345470"
          stroke-width="3.8"
        />
        <path
          d="M57 123L95 96 69 75 89 52 75 31M101 126L65 96 91 75 72 52 85 31"
          stroke="#95c7e0"
          stroke-width="1.5"
        />
        <path
          d="M51 125L60 128M96 128L106 130M106 119L113 120"
          stroke="#3b637e"
          stroke-width="5.5"
        />
        <path
          d="M51 123L60 126M96 126L106 128M106 117L113 118"
          stroke="#91b9d1"
          stroke-width="2"
        />
      </g>
      <use href="#sp-truss" transform="translate(80 31) scale(1.05 1)" />
      <use href="#sp-truss" transform="translate(80 59) scale(1.38 1.1)" />
      <path
        d="M80 9V4"
        stroke="#374e6d"
        stroke-width="3"
        stroke-linecap="round"
      />
      <circle cx="80" cy="4" r="2.8" fill="#f0995b" />
    </symbol>
    <symbol id="sp-sun" viewBox="-25 -25 50 50">
      <g fill="none" stroke="#efa62e" stroke-width="3.5" stroke-linecap="round"
        ><path
          d="M0 -18V-22M0 18V22M18 0H22M-18 0H-22M12.7 12.7L15.6 15.6M-12.7 -12.7L-15.6 -15.6M-12.7 12.7L-15.6 15.6M12.7 -12.7L15.6 -15.6"
      /></g>
      <circle r="13" fill="url(#sp-solar)" stroke="#f5b445" />
    </symbol>
    <linearGradient id="sp-cells" x1="0" x2=".95" y1="0" y2=".86">
      <stop stop-color="#557cbb" /><stop
        offset=".36"
        stop-color="#245998"
      /><stop offset=".6" stop-color="#134273" /><stop
        offset="1"
        stop-color="#142d52"
      />
    </linearGradient>
    <linearGradient id="sp-plug" x1=".2" x2=".83" y1="0" y2="1">
      <stop stop-color="#536f89" /><stop
        offset=".42"
        stop-color="#172e4b"
      /><stop offset="1" stop-color="#0d1434" />
    </linearGradient>
    <linearGradient id="sp-radiance" x1="0" x2=".64" y1="0" y2="1">
      <stop stop-color="#edffff" stop-opacity=".85" /><stop
        offset=".35"
        stop-color="#c1e8ff"
        stop-opacity=".27"
      /><stop offset="1" stop-color="#94d5ff" stop-opacity=".01" />
    </linearGradient>
    <g id="sp-tile">
      <ellipse cx="80" cy="126" rx="72" ry="17" fill="url(#sp-shadow)" />
      <path
        d="M20 115L77 102 140 114V123Q140 126 136 127L87 142Q82 144 77 142L24 128Q20 127 20 124Z"
        fill="url(#sp-wall)"
        stroke="#82aabd"
      />
      <path
        d="M24 113L74 100Q79 99 84 100L136 111Q144 114 136 118L86 134Q82 136 76 134L24 120Q16 117 24 113Z"
        fill="url(#sp-shell)"
        stroke="#f4ffff"
        stroke-width="2"
      />
    </g>
    <symbol id="sp-pv" viewBox="0 0 160 148">
      <use href="#sp-tile" />
      <use href="#sp-sun" x="85" y="0" width="69" height="69" />
      <path d="M40 118L98 105 122 114 73 129Z" fill="#739eaf" opacity=".47" />
      <path
        d="M51 78V113L45 117 59 120 66 116V78M96 90V122L104 124 112 121V84"
        fill="url(#sp-steel)"
        stroke="#3b637a"
        stroke-width="1.5"
      />
      <path
        d="M11 92L41 28 150 51 149 57 118 121 11 99Z"
        fill="url(#sp-steel)"
        stroke="#385770"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      <g transform="matrix(1 .204 -.51 1 43 27)">
        <rect
          x="-2"
          y="-2"
          width="110"
          height="69"
          rx="3"
          fill="url(#sp-ice)"
          stroke="#f7ffff"
          stroke-width="2"
        />
        <rect
          x="1"
          y="1"
          width="104"
          height="63"
          rx="1.5"
          fill="url(#sp-cells)"
          stroke="#183452"
          stroke-width="1.6"
        />
        <path
          d="M14 1V64M40 1V64M66 1V64M92 1V64M1 11.5H105M1 32.5H105M1 53.5H105"
          fill="none"
          stroke="#90c2e9"
          stroke-width=".92"
        />
        <path
          d="M27 1V64M53 1V64M79 1V64M1 22H105M1 43H105"
          fill="none"
          stroke="#c7e5ff"
          stroke-width="1.7"
        />
        <path
          d="M1 1H70L35 64H1ZM78 1H89L55 64H44Z"
          fill="url(#sp-radiance)"
          opacity=".67"
        />
        <path d="M0 65H105" stroke="#fff" stroke-width="1.8" />
      </g>
    </symbol>
    <symbol id="sp-ev" viewBox="0 0 160 148">
      <use href="#sp-tile" />
      <ellipse cx="78" cy="117" rx="42" ry="8" fill="url(#sp-shadow)" />
      <path
        d="M53 87L84 91 93 86V114L82 121 53 116Z"
        fill="url(#sp-steel)"
        stroke="#517b94"
        stroke-width="1.6"
      />
      <path d="M84 91V120L93 114V86Z" fill="#47647e" />
      <path
        d="M38 18L60 8Q65 6 70 7L111 13Q121 15 121 26V79Q121 86 115 90L97 100Z"
        fill="url(#sp-wall)"
        stroke="#7193ac"
        stroke-width="1.8"
      />
      <path
        d="M41 18L62 8Q65 7 70 8L110 14Q115 14 118 18L96 30Z"
        fill="url(#sp-shell)"
        stroke="#f0fcff"
        stroke-width="1.8"
      />
      <g transform="matrix(1 .14 0 1 32 15)">
        <rect
          x="0"
          y="0"
          width="72"
          height="77"
          rx="13"
          fill="url(#sp-ice)"
          stroke="#577e9c"
          stroke-width="1.6"
        />
        <rect
          x="2"
          y="1"
          width="68"
          height="73"
          rx="12"
          fill="url(#sp-shell)"
          stroke="#fff"
          stroke-width="2"
        />
        <rect
          x="10"
          y="8"
          width="52"
          height="53"
          rx="10"
          fill="url(#sp-plug)"
          stroke="#5d849d"
          stroke-width="1.5"
        />
        <path
          d="M12 32V18Q12 10 20 10H54L39 26Z"
          fill="url(#sp-radiance)"
          opacity=".54"
        />
        <path
          d="M38 15L23 36H34L31 52 49 29H38Z"
          fill="#88f8df"
          stroke="#d7fff8"
          stroke-linejoin="round"
          stroke-width="1.6"
        />
        <rect x="24" y="65" width="24" height="3" rx="1.5" fill="#199a9d" />
      </g>
      <path
        d="M104 71C129 77 105 119 130 116C154 114 139 66 137 57"
        fill="none"
        stroke="#152c44"
        stroke-width="7.5"
        stroke-linecap="round"
      />
      <path
        d="M104 69C129 75 105 117 130 114C154 112 139 64 137 55"
        fill="none"
        stroke="#56809f"
        stroke-width="2.1"
        stroke-linecap="round"
      />
      <path
        d="M121 39L134 41Q140 42 141 49L143 62 133 65 127 54 121 55Z"
        fill="url(#sp-plug)"
        stroke="#0f243d"
        stroke-width="1"
      />
      <path
        d="M122 39L134 41Q140 42 140 47L140 52 132 53 129 47 122 47Z"
        fill="url(#sp-ice)"
        stroke="#fff"
        stroke-width="1.3"
      />
    </symbol>
  </defs>
</template>
