export { slide1, slide2, slide3 }
import { Dimensions, Platform } from 'react-native';

const {height, width} = Dimensions.get('window');
const slide1 = `<!Doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <title>HomePage</title>
    <style>
          
      body {
        background-color: rgba(243, 242, 242, 1);
        margin: 0;
        padding: 0 0 0 0;
        overflow: hidden;
      }

      svg {
        /*width: ` + (Platform.OS == 'ios' ? ((height < 600) ? '100%' : '150%') : '100%') + `;*/
        width: 100%;
        left: -70
      }

      @keyframes drop {

        100% {

          opacity: 1;
            transform: translateY(150px)  rotateX(360deg);
        }
      }

      .glasses {

          opacity: 0;
          transform-origin: 50% 50%;
          -webkit-transform-origin: 50% 50%;
          -moz-transform-origin: 50% 40%;
        transform: translateY(-200px)  rotateX(0deg);
        animation: drop 1s 2s ease-out forwards;
      }

      @keyframes offset {

        100% {

          stroke-dashoffset: 0;
        }
      }

      .outer_line {

        stroke-dasharray: 2500;
        stroke-dashoffset: 2500;
        animation: offset .6s ease-out forwards;
      }

      @keyframes fade_in {

        100% {

          opacity: 1;
        }
      }

      .main {

        opacity: 0;
        animation: fade_in .6s ease-out forwards;
      }

      .bike path, .bike polygon, .bike line, .bike polyline, .bike circle, .bike rect {

          fill: transparent;
          stroke-dasharray: 1150;
          stroke-dashoffset: 1150;
          animation: offset .8s .6s linear forwards;
      }

      .bike_bg {

          opacity: 0;
          animation: fade_in .8s 1.4s ease-out forwards;
      }

      @keyframes pop_up {

        30% {

          transform: scale(1.1);
        }

        40% {

          transform: scale(.9);
        }

        50% {

          transform: scale(1.05);
        }

        60% {

          transform: scale(.95);
        }

        70% {

          transform: scale(1.025);
        }

        80% {

          transform: scale(.975);
        }

        90% {

          transform: scale(1.0125);
        }

        100% {

          transform: scale(1);
        }
      }

      .sub_one {

        transform-origin: 50% 50%;
        transform: scale(0);
        animation: pop_up .5s 1.45s ease-out forwards;
      }

      .sub_two {

        transform-origin: 50% 50%;
        transform: scale(0);
        animation: pop_up .5s 1.5s ease-out forwards;
      }

      .stars polygon:nth-of-type(1) {

          opacity: 0;
        animation: fade_in .5s 1.6s linear forwards;
      }

      .stars polygon:nth-of-type(2) {

          opacity: 0;
        animation: fade_in .5s 1.7s linear forwards;
      }

      .stars polygon:nth-of-type(3) {

          opacity: 0;
        animation: fade_in .5s 1.8s linear forwards;
      }

      .stars polygon:nth-of-type(4) {

          opacity: 0;
        animation: fade_in .5s 1.9s linear forwards;
      }

      .stars polygon:nth-of-type(5) {

          opacity: 0;
        animation: fade_in .5s 2s linear forwards;
      }

      .stars polygon:nth-of-type(6) {

          opacity: 0;
        animation: fade_in .5s 2.1s linear forwards;
      }

      .stars polygon:nth-of-type(7) {

          opacity: 0;
        animation: fade_in .5s 2.2s linear forwards;
      }

      .stars polygon:nth-of-type(8) {

          opacity: 0;
        animation: fade_in .5s 2.3s linear forwards;
      }

      .second,
      .first {

          opacity: 0;
        animation: fade_in .5s 2.5s linear forwards;
      }

    </style>
  </head>

  <body scroll='no'>
    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 1824 1228" enable-background="new 0 0 1824 1228" xml:space="preserve">
       <g xmlns="http://www.w3.org/2000/svg" id="initial_registration_page">
  <g display="inline" class="first">
    <path fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" d="M660.8,998.8c0,0-124.2-0.1-186.2-104.9    C474.6,893.8,510.4,1041.1,660.8,998.8z"/>
    <path fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" d="M807.2,951c0,0-265.9-0.3-398.6-224.6    C408.6,726.4,511.3,1002.4,807.2,951z"/>
    <path fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" d="M725.8,852.8c0,0-124.2-0.1-186.2-104.9    C539.7,747.8,575.5,895.1,725.8,852.8z"/>
  </g>
  <g display="inline" class="second">
    <path fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" d="M1333,635.5c0,0,140,6.6,194,121    C1527,756.5,1509,598.5,1333,635.5z"/>
    <path fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" d="M1156.1,659.6c0,0,299.8,14.2,415.4,259    C1571.5,918.6,1497.5,620.5,1156.1,659.6z"/>
    <path fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" d="M1415.4,589.4c0,0,85.8,1.8,120.7,70.8    C1536.1,660.2,1533.2,551,1415.4,589.4z"/>
  </g>
  <g display="inline">
    <defs>
      <ellipse id="SVGID_13_" cx="1012.9" cy="683.9" rx="392.7" ry="393"/>
    </defs>
    <g class="main">
    <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_13_" overflow="visible" fill="#F0F0EF"/> 
    <clipPath id="SVGID_19_">
      <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_13_" overflow="visible"/>
    </clipPath>
    <g clip-path="url(#SVGID_19_)">
      <path fill="#D4D6D7" d="M1405.3,506.6c0,0-94.9,18.6-175.5,8.6c-70.1-8.6-133.3,4.4-188,4.9c-31.6,0.3-53.5,0.3-53.5,0.3     s-84.6-11.5-173.9-3.1C733.7,524.8,638,523,638,523l-92.8,157.9l75.9,198.7c0,0,232.7,189.6,239.2,190.6s418,17.4,421,16.1     c3-1.2,185-214.1,185-214.1L1405.3,506.6z"/>
      <polygon fill="#F9FAFC" points="1400.4,862 1258.6,1077.3 942.9,1187.6 626.5,862 987.5,520.6 1041.1,520.6    "/>
      <path fill="#AFAEAE" d="M751.5,567L751.5,567c-9,0-16.3,7.3-16.3,16.3V613c0,1.3-1,2.3-2.3,2.3h0c-1.3,0-2.3-1-2.3-2.3v-75.3     c0-9-7.3-16.3-16.3-16.3l0,0c-9,0-16.3,7.3-16.3,16.3v39.9c0,1.6-1.3,3-3,3l0,0c-1.6,0-3-1.3-3-3v-13.3c0-8.5-6.2-15.9-14.7-16.7     c-9.7-0.9-17.9,6.7-17.9,16.2v26c0,9,7.3,16.3,16.3,16.3h22.2v47.3c0,9,7.3,16.3,16.3,16.3h0c9,0,16.3-7.3,16.3-16.3v-11.2h20.9     h0c9,0,16.3-7.3,16.3-16.3v-42.7C767.8,574.3,760.5,567,751.5,567z"/>
      <path fill="#AFAEAE" d="M1204,510.1L1204,510.1c4.9,0,8.9,4,8.9,8.9v16.2c0,0.7,0.6,1.3,1.3,1.3l0,0c0.7,0,1.3-0.6,1.3-1.3v-41.1     c0-4.9,4-8.9,8.9-8.9l0,0c4.9,0,8.9,4,8.9,8.9v21.8c0,0.9,0.7,1.6,1.6,1.6l0,0c0.9,0,1.6-0.7,1.6-1.6v-7.3c0-4.6,3.4-8.7,8-9.1     c5.3-0.5,9.8,3.7,9.8,8.8v14.2c0,4.9-4,8.9-8.9,8.9h-12.1v25.8c0,4.9-4,8.9-8.9,8.9h0c-4.9,0-8.9-4-8.9-8.9v-6.1H1204l0,0     c-4.9,0-8.9-4-8.9-8.9V519C1195.2,514.1,1199.2,510.1,1204,510.1z"/>
      <g>
        <path fill="#C0C0C0" d="M1368.7,709.4c0,0,34.1,4.9,48.7-23.8C1417.4,685.6,1386.7,686.2,1368.7,709.4z"/>
        <path fill="#C0C0C0" d="M1370.7,709.7c0,0,27.5-18.1,15.1-48.1C1385.8,661.6,1364.9,681.5,1370.7,709.7z"/>
        <path fill="#AFAEAE" d="M1371.8,709.7c0,0,4.8-30.6-27.4-44.3C1344.4,665.4,1345.6,693,1371.8,709.7z"/>
        <path fill="#C0C0C0" d="M1377.5,708.8c0,0-20.7-25.1-53.8-14.5C1323.7,694.3,1346.2,713.5,1377.5,708.8z"/>
      </g>
      <g>
        <path fill="#AFAEAE" d="M892.8,562c0,0-15.4,3-22.7-9.8C870.1,552.2,884.1,551.8,892.8,562z"/>
        <path fill="#AFAEAE" d="M891.8,562.2c0,0-12.9-7.7-7.9-21.6C883.9,540.6,893.9,549.2,891.8,562.2z"/>
        <path fill="#C0C0C0" d="M891.3,562.2c0,0-2.9-13.8,11.5-20.7C902.8,541.4,902.9,554,891.3,562.2z"/>
        <path fill="#AFAEAE" d="M888.7,561.9c0,0,8.9-11.9,24.2-7.8C912.9,554.1,903.1,563.3,888.7,561.9z"/>
      </g>

      <circle fill="#F9FAFC" cx="927.9" cy="407.2" r="28.6"/>
      <path fill="#C0C0C0" d="M1111.1,524.3c-5.6,0.8-12.6-2.4-14.4-10.5c-0.1-0.4,0.5-0.6,0.7-0.3c1.4,2.2,3.2,3.4,4.2,3.9     c0.3,0.1,0.6-0.1,0.5-0.4c-1.8-7.9-0.2-10.2,4.4-13.1c0.3-0.2,0.7,0.2,0.5,0.5c-0.6,0.9-1.1,2.2-0.9,3.4c0.1,0.2,0.3,0.3,0.5,0.2     c6.2-3.5,11.5-3.9,13.2-1.7c0.2,0.2,0,0.6-0.3,0.6c-0.8,0.1-2.4,0.3-4,1.1c-0.3,0.1-0.2,0.5,0,0.7c6.1,3.3,9.4,8.3,7.2,14.4     c-0.1,0.4-0.7,0.3-0.7-0.1c-0.1-1.7-0.7-4.2-2.9-5c-0.2-0.1-0.4,0.1-0.5,0.3c-1.2,5.1-6.2,10.5-12.9,9.8c-0.3,0-0.3-0.4,0-0.5     c1.4-0.4,3.8-1.2,5.6-2.7C1111.7,524.7,1111.5,524.2,1111.1,524.3z"/>
      <path fill="#999999" d="M714.2,669.7L714.2,669.7c-9,0-16.4-7.4-16.4-16.4v-116c0-9,7.4-16.4,16.4-16.4l0,0V669.7z"/>
    </g> 
  </g>
         <g class="bike">
    <path clip-path="url(#SVGID_19_)" fill="#FDE4A7" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M1083.8,673.1    c0.5,0.2,1,0.2,1.5,0c4.4-2.5,12.1-7.9,13.3-16.7c1.5-10.4,3.4-22.4-5.3-22l-9.8,0c-0.8,0-1.4,0.6-1.6,1.3l-5.3,32.7    c-0.1,0.7,0.2,1.4,0.9,1.7L1083.8,673.1z"/>
    <path clip-path="url(#SVGID_19_)" fill="#FDE4A7" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M943.4,672.6    c-0.4,0.2-1,0.1-1.4-0.1c-4.5-2.7-11.3-8-12.5-16.2c-1.5-10.7-3.5-23,5.9-22l8.6,0c0.8,0,1.4,0.5,1.6,1.3l5.9,32.6    c0.1,0.7-0.3,1.5-1,1.8L943.4,672.6z"/>
    <path clip-path="url(#SVGID_19_)" fill="#FDE4A7" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M1082.2,626.5    c-9.8,95.5-45.2,107.9-48.4,108.8c-0.1,0-0.3,0.1-0.4,0.1h-20.2h-20.2c-0.1,0-0.3,0-0.4-0.1c-3.1-0.9-38.3-13.4-48.1-108.9    c0,0-1.3-8.8-1.8-12.2c-0.4-3.2,50.1-23.3,54.6-25.1c0.2-0.1,0.4-0.1,0.7-0.1l50.9,3.2c0.1,0,0.2,0,0.3,0.1l28,8.2    c0.4,0.1,0.8,0.4,1,0.8l6.2,12.5c0.2,0.3,0.2,0.7,0.1,1l-2.2,11.6C1082.2,626.4,1082.2,626.4,1082.2,626.5z"/>
    <path clip-path="url(#SVGID_19_)" fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" d="M1013.2,672"/>
    <path clip-path="url(#SVGID_19_)" fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M1013.2,672"/>
    
      <path clip-path="url(#SVGID_19_)" fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M1005.8,704c0,0,7,4.4,14.3,0"/>
    
      <path clip-path="url(#SVGID_19_)" fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M1081,636.4c3.8-4.5,12.3-2.1,12.3-2.1c8.7-0.4,6.8,11.6,5.3,22c-1.3,9.3-9.9,14.9-14.1,17.1c0,0-6,1.4-7.8-4"/>
    
      <path clip-path="url(#SVGID_19_)" fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M943.6,636.9c-2.4-2.2-8.1-2.6-8.1-2.6c-9.4-1-7.4,11.3-5.9,22c1.2,8.7,8.7,14.1,13.1,16.6c0,0,5.1,2.6,7.8-3"/>
    
      <path clip-path="url(#SVGID_19_)" fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M943.5,620l1,6.4c10.3,100,48.4,108.9,48.4,108.9h20.4h20.4c0,0,38.3-9,48.6-108.9l1.5-7.6"/>
    
      <path clip-path="url(#SVGID_19_)" fill="#FDE4A7" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M1108.1,819.1c0,0,107.9-57.4,112.3-66.8c4.4-9.4-3.5-106.2-3.5-106.2s16.1-23.7,12-56.4c0,0-1.3-15.9-7-6.2l-3,19    c0,0,1.8-30.6-2.3-30.8c0,0-6.7-5.7-7.2,4.2c-0.4,10-0.5,21.5-0.5,21.5l-0.6-30.8c0,0-5.7-8-9-0.4c-3.3,7.7-2.7,31.5-2.7,31.5    l-1-28.1c0,0-9.3-6.9-9.8,4.7c-0.5,11.6,0.6,27.2,0.6,27.2s1.6,9.2-2.3,12.7c0,0-4.4,0.3-12.5-12.7c-0.8-1.2-2.5-1.4-3.4-0.3    c-2.5,2.9-5.1,9.7,5.6,22.9c0,0,2.2,10.7,13,19.2l1.9,5.1c0,0-17.6,35.4-14.2,71.2c0,0-43.4,5.6-70.6,30.7    C1103.8,750.3,1095.9,785.5,1108.1,819.1z"/>
    <polygon clip-path="url(#SVGID_19_)" fill="#4C372E" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" points="    943.9,1016.1 932.8,1207.5 914.8,1207.5 889.2,1207.5 873.3,1018.9 939,967   "/>
    <polygon clip-path="url(#SVGID_19_)" fill="#4C372E" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" points="    1157.1,1018.9 1144.3,1206.5 1097.4,1204.9 1083.2,1016.1 1086.4,968.1   "/>
    <g clip-path="url(#SVGID_19_)">
      
        <path fill="#36442D" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M1221.4,652.1c-0.2-3.2-37.1-2.6-38.2,0c-4.4,10.4-11.5,39.2-8.8,67.6c0,0-44.6-0.5-111.3,20.7c-17.1,3.6-32.5,4.8-32.5,4.8v-9.8     h-2.6h-14.6l0,75.4v55.6v113.7h105.7V889v-42l0.6-33c27.7-17.8,97-54.3,100.5-61.8C1224.1,744.3,1223,673.1,1221.4,652.1z"/>
      
        <path fill="#36442D" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M990.5,735.4v9.8c0,0-20.6-2.4-44.4,4.9h0c0,0-86.2,19.6-126.2,107c0,0-9.9,41.1,9.9,73.7l24.9-16.2c0,0,8.6-10.9,10.7-35.2     c0,0,22.2-19,36.5-32.3l13.3-14.4c-5.9,9-7.4,14.4-7.4,14.4v133.1h105.7V866.4V735.4h-20.5H990.5z"/>
    </g>
    <rect x="1017.9" y="739.8" clip-path="url(#SVGID_19_)" fill="#415137" width="8.8" height="125.1"/>
    <rect x="1001" y="739.4" clip-path="url(#SVGID_19_)" fill="#415137" width="8.7" height="125.4"/>
    <g clip-path="url(#SVGID_19_)">
      <path fill="#484943" d="M1069.4,935c50.8,50.8,13.5,97.7,13.5,97.7l-70.4,19.4l-74.4-20.8c-29.7-51.2,17.6-96.3,17.6-96.3H1069.4     z"/>
      <circle fill="#FFA522" cx="916" cy="962.1" r="18.1"/>
      <circle fill="#FFA522" cx="1110.2" cy="962.1" r="18.1"/>
      <g>
        <path fill="#191919" d="M898.6,897.7l-74.8,43.2c-5,2.9-6.8,9.4-3.9,14.5l4.8,8.2c2.9,5,9.4,6.8,14.5,3.9l74.8-43.2      c5-2.9,6.8-9.4,3.9-14.5l-4.8-8.2C910.2,896.5,903.7,894.8,898.6,897.7z"/>
      </g>
      <g>
        <path fill="#191919" d="M1129.1,897.9l74.8,43.2c5,2.9,6.8,9.4,3.9,14.5l-4.8,8.2c-2.9,5-9.4,6.8-14.5,3.9l-74.8-43.2      c-5-2.9-6.8-9.4-3.9-14.5l4.8-8.2C1117.5,896.8,1124,895,1129.1,897.9z"/>
      </g>
      <path fill="#484943" d="M1083.1,1179.8c0,0,38.1,2.1,47.1-17.3s-8.3-35.3-8.3-35.3s17.3-81.1-38.2-92.5l-139.3-1.6     c-55.5,11.4-38.2,92.5-38.2,92.5s-17.3,15.9-8.3,35.3c9,19.4,47.1,17.3,47.1,17.3L1083.1,1179.8z"/>
      <path fill="#383535" d="M1069.4,935c0,0-8.1,102.7-56.9,117.1l70.4-19.4C1082.9,1032.7,1117.9,989.4,1069.4,935z"/>
      <g>
        <g>
          <circle fill="#EDEBB9" cx="1012.6" cy="923.3" r="56.9"/>
          <circle fill="#FFFFFF" cx="1012.6" cy="923.3" r="23.8"/>
        </g>
        <path fill="#D6D8D8" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M1030.8,865.5c0,0-4.2-37.1,33.2-37.1      c27,0,33.3,34.7,33.3,34.7S1071.1,889.5,1030.8,865.5z"/>
        <path fill="#D6D8D8" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M994.3,865.5c0,0,4.2-37.1-33.2-37.1      c-27,0-33.3,34.7-33.3,34.7S954,889.5,994.3,865.5z"/>
      </g>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="955.7" y1="1036.3" x2="955.7" y2="1245.4"/>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1072.5" y1="1037.8" x2="1072.5" y2="1247"/>
      <path fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M1052.2,1370.2h-80c-1.5,0-2.8-1.2-2.8-2.8v-280.6c0-1.5,1.2-2.8,2.8-2.8h80c1.5,0,2.8,1.2,2.8,2.8v280.6     C1055,1368.9,1053.8,1370.2,1052.2,1370.2z"/>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="969.7" y1="1134.3" x2="995.4" y2="1157"/>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="975.9" y1="1245.4" x2="1001.7" y2="1268.1"/>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1023.4" y1="1199.5" x2="1049.2" y2="1222.2"/>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1022.1" y1="1301" x2="1047.9" y2="1323.7"/>
    </g> 
     <g clip-path="url(#SVGID_19_)">
      <g>
        <g>
          <circle fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" cx="1012.6" cy="923.3" r="56.9"/>
          <circle fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" cx="1012.6" cy="923.3" r="23.8"/>
        </g>
        
          <path fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="      M1030.8,865.5c0,0-4.2-37.1,33.2-37.1c27,0,33.3,34.7,33.3,34.7S1071.1,889.5,1030.8,865.5z"/>
        
          <path fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="      M994.3,865.5c0,0,4.2-37.1-33.2-37.1c-27,0-33.3,34.7-33.3,34.7S954,889.5,994.3,865.5z"/>
      </g>
      <path fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M955.7,935c0,0-47.2,45.1-17.6,96.3l74.4,20.8l70.4-19.4c0,0,37.3-46.9-13.5-97.7"/>
      <circle fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" cx="916" cy="962.1" r="18.1"/>
      <circle fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" cx="1110.2" cy="962.1" r="18.1"/>
      <g>
        <path fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M898.6,897.7l-74.8,43.2      c-5,2.9-6.8,9.4-3.9,14.5l4.8,8.2c2.9,5,9.4,6.8,14.5,3.9l74.8-43.2c5-2.9,6.8-9.4,3.9-14.5l-4.8-8.2      C910.2,896.5,903.7,894.8,898.6,897.7z"/>
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" x1="915.4" y1="905.6" x2="966" y2="890.8"/>
      </g>
      <g>
        <path fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M1129.1,897.9l74.8,43.2c5,2.9,6.8,9.4,3.9,14.5      l-4.8,8.2c-2.9,5-9.4,6.8-14.5,3.9l-74.8-43.2c-5-2.9-6.8-9.4-3.9-14.5l4.8-8.2C1117.5,896.8,1124,895,1129.1,897.9z"/>
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" x1="1112.3" y1="905.8" x2="1061.7" y2="891"/>
      </g>
      <path fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M945.1,1178.2c0,0-38.1,2.1-47.1-17.3c-9-19.4,8.3-35.3,8.3-35.3s-17.3-81.1,38.2-92.5"/>
      
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="955.7" y1="1036.3" x2="955.7" y2="1245.4"/>
      <path fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M1083.1,1179.8c0,0,38.1,2.1,47.1-17.3s-8.3-35.3-8.3-35.3s17.3-81.1-38.2-92.5"/>
      
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1072.5" y1="1037.8" x2="1072.5" y2="1247"/>
      <path fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M1052.2,1370.2h-80c-1.5,0-2.8-1.2-2.8-2.8v-280.6c0-1.5,1.2-2.8,2.8-2.8h80c1.5,0,2.8,1.2,2.8,2.8v280.6     C1055,1368.9,1053.8,1370.2,1052.2,1370.2z"/>
      
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="969.7" y1="1134.3" x2="995.4" y2="1157"/>
      
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="975.9" y1="1245.4" x2="1001.7" y2="1268.1"/>
      
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1023.4" y1="1199.5" x2="1049.2" y2="1222.2"/>
      
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1022.1" y1="1301" x2="1047.9" y2="1323.7"/>
    </g>
    <path clip-path="url(#SVGID_19_)" fill="#FDE4A7" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M881.5,945.4    c0,0-19.8-3.9-24.5-30.3l-7,0.1l-0.4,2.6l-4.7-0.7l-0.2,4.8l-6.8-1l0.5,3.8l-4.9,0.4l1.1,3.8l-6.8-1c0,0-2.1,13.3,2.5,19.7    l11.9,16.4l5.9,8.2l5.2,0.8l0.8-5.8l5.8,0.8l0.7-5l6.2,0.9l0.8-5.5l7.9,1.1l-1.3-5.6l8.9,1.3l0.7-5.2    C884,950.1,902.1,943.6,881.5,945.4z"/>
   <path display="inline" fill="#3F4C68" d="M617.9,452.5"/>
  
    <ellipse transform="matrix(0.656 -0.7547 0.7547 0.656 109.2508 1084.5221)" display="inline" cx="1244.5" cy="422.4" rx="4.1" ry="2.6"/>
  
    <ellipse transform="matrix(0.656 -0.7547 0.7547 0.656 113.7692 1069.267)" display="inline" cx="1230" cy="409.8" rx="4.1" ry="2.6"/>
    <path display="inline" fill="#AA3B04" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="   M1055.6,700.3c-2.4,2.1-6.3,0.6-6.5-2.5c-0.7-11.1-8.1-22.8-35.9-22.8h-0.1c-27.5,0-35.1,11.3-36,22.2c-0.3,3.5-4.7,5-7.4,2.6   c-5.8-5.2-10.3-10.2-12.8-13c-0.5-0.6-1.6-0.1-1.4,0.6c2.3,10.4,11.5,44.6,36.4,58.5c0.5,0.3,1.2,0,1.2-0.6l0.4-4.6   c0.1-0.7,1.1-1,1.5-0.4c3.1,4.7,11.2,15.9,17.7,17c0.1,0,0.2,0,0.3,0c6.5-1.1,14.6-12.3,17.7-17c0.4-0.6,1.4-0.4,1.5,0.4l0.4,4.6   c0,0.6,0.7,0.9,1.2,0.6c24.9-13.9,34.1-48.1,36.4-58.5c0.2-0.8-0.9-1.3-1.4-0.6C1066.3,689.8,1061.7,694.9,1055.6,700.3z    M1012.9,720.9c-10.5,0-17.3-2.4-26.2-8.4c-0.3-0.2-0.4-0.5-0.3-0.8c1.4-7.3,1.2-19.1,7.9-19.1c14.3,0,18.9-7.2,18.9-7.6h0.1   c0,0.4,4.5,7.6,18.9,7.6c7.5,0,6.5,11.7,7.7,18.9c0,0.3-0.1,0.6-0.3,0.7C1030.3,718.6,1023.7,720.9,1012.9,720.9z"/>
  
    <path display="inline" fill="#AA3B04" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="   M1003.9,598.9l22.3,19.3l4.4-13.5l17.6,11.6l1.2-14.1c0.1-1.2,0-2.4-0.4-3.5l-3.7-12l-54.6-7.7L1003.9,598.9z"/>
  
    <path display="inline" fill="#161616" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="   M1013,597.1c-37.7,0-67.5,7.3-67.5,22.2c0,47.3-20,25.5-20,25.5s-23.4-105.4,84.2-104.7c114.3,0.7,87.5,104.7,87.5,104.7   s-19.1,19.7-19.1-27.6C1078.2,602.2,1050.7,597.1,1013,597.1z"/>
  <path display="inline" fill="#750606" d="M946.5,566.8c0,0-2.6,21.4,11.8,33.4c0,0,47.6-15.3,108.1-1.6c0,0,13.2-10.8,13-29.5   c0,0-20.6-25.7-68.4-24.7S953.3,559.2,946.5,566.8z"/>

  <path display="inline" fill="#750606" d="M946.5,566.8c0,0-2.6,21.4,11.8,33.4c0,0,47.6-15.3,108.1-1.6c0,0,13.2-10.8,13-29.5   c0,0-20.6-25.7-68.4-24.7S953.3,559.2,946.5,566.8z"/>
  <g id="Drop-_Glasses" display="inline">
        <path display="inline" fill="none" stroke="#AA3B04" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="   M1031.5,627c0,0,15.4-6.3,30.9,2.1"/>
  
    <path display="inline" fill="none" stroke="#AA3B04" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="   M994.3,626.4c0,0-15.6-5.7-30.8,3.3"/>
      <g display="inline">
    <path fill="#231F20" d="M1049.4,645.7c0,3.9-2.1,7-6,7s-6-3.1-6-7s2.1-7,6-7S1049.4,641.9,1049.4,645.7z"/>
  </g>
  <g display="inline">
    <path fill="#231F20" d="M976.4,645.7c0,3.9,2.1,7,6,7c3.9,0,6-3.1,6-7s-2.1-7-6-7C978.5,638.7,976.4,641.9,976.4,645.7z"/>
  </g>
</g>
  </g>
           <g class="bike_bg">
    <path clip-path="url(#SVGID_19_)" fill="#FDE4A7" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M1083.8,673.1    c0.5,0.2,1,0.2,1.5,0c4.4-2.5,12.1-7.9,13.3-16.7c1.5-10.4,3.4-22.4-5.3-22l-9.8,0c-0.8,0-1.4,0.6-1.6,1.3l-5.3,32.7    c-0.1,0.7,0.2,1.4,0.9,1.7L1083.8,673.1z"/>
    <path clip-path="url(#SVGID_19_)" fill="#FDE4A7" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M943.4,672.6    c-0.4,0.2-1,0.1-1.4-0.1c-4.5-2.7-11.3-8-12.5-16.2c-1.5-10.7-3.5-23,5.9-22l8.6,0c0.8,0,1.4,0.5,1.6,1.3l5.9,32.6    c0.1,0.7-0.3,1.5-1,1.8L943.4,672.6z"/>
    <path clip-path="url(#SVGID_19_)" fill="#FDE4A7" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M1082.2,626.5    c-9.8,95.5-45.2,107.9-48.4,108.8c-0.1,0-0.3,0.1-0.4,0.1h-20.2h-20.2c-0.1,0-0.3,0-0.4-0.1c-3.1-0.9-38.3-13.4-48.1-108.9    c0,0-1.3-8.8-1.8-12.2c-0.4-3.2,50.1-23.3,54.6-25.1c0.2-0.1,0.4-0.1,0.7-0.1l50.9,3.2c0.1,0,0.2,0,0.3,0.1l28,8.2    c0.4,0.1,0.8,0.4,1,0.8l6.2,12.5c0.2,0.3,0.2,0.7,0.1,1l-2.2,11.6C1082.2,626.4,1082.2,626.4,1082.2,626.5z"/>
    <path clip-path="url(#SVGID_19_)" fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" d="M1013.2,672"/>
    <path clip-path="url(#SVGID_19_)" fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M1013.2,672"/>
    
      <path clip-path="url(#SVGID_19_)" fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M1005.8,704c0,0,7,4.4,14.3,0"/>
    
      <path clip-path="url(#SVGID_19_)" fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M1081,636.4c3.8-4.5,12.3-2.1,12.3-2.1c8.7-0.4,6.8,11.6,5.3,22c-1.3,9.3-9.9,14.9-14.1,17.1c0,0-6,1.4-7.8-4"/>
    
      <path clip-path="url(#SVGID_19_)" fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M943.6,636.9c-2.4-2.2-8.1-2.6-8.1-2.6c-9.4-1-7.4,11.3-5.9,22c1.2,8.7,8.7,14.1,13.1,16.6c0,0,5.1,2.6,7.8-3"/>
    
      <path clip-path="url(#SVGID_19_)" fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M943.5,620l1,6.4c10.3,100,48.4,108.9,48.4,108.9h20.4h20.4c0,0,38.3-9,48.6-108.9l1.5-7.6"/>
    
      <path clip-path="url(#SVGID_19_)" fill="#FDE4A7" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M1108.1,819.1c0,0,107.9-57.4,112.3-66.8c4.4-9.4-3.5-106.2-3.5-106.2s16.1-23.7,12-56.4c0,0-1.3-15.9-7-6.2l-3,19    c0,0,1.8-30.6-2.3-30.8c0,0-6.7-5.7-7.2,4.2c-0.4,10-0.5,21.5-0.5,21.5l-0.6-30.8c0,0-5.7-8-9-0.4c-3.3,7.7-2.7,31.5-2.7,31.5    l-1-28.1c0,0-9.3-6.9-9.8,4.7c-0.5,11.6,0.6,27.2,0.6,27.2s1.6,9.2-2.3,12.7c0,0-4.4,0.3-12.5-12.7c-0.8-1.2-2.5-1.4-3.4-0.3    c-2.5,2.9-5.1,9.7,5.6,22.9c0,0,2.2,10.7,13,19.2l1.9,5.1c0,0-17.6,35.4-14.2,71.2c0,0-43.4,5.6-70.6,30.7    C1103.8,750.3,1095.9,785.5,1108.1,819.1z"/>
    <polygon clip-path="url(#SVGID_19_)" fill="#4C372E" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" points="    943.9,1016.1 932.8,1207.5 914.8,1207.5 889.2,1207.5 873.3,1018.9 939,967   "/>
    <polygon clip-path="url(#SVGID_19_)" fill="#4C372E" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" points="    1157.1,1018.9 1144.3,1206.5 1097.4,1204.9 1083.2,1016.1 1086.4,968.1   "/>
    <g clip-path="url(#SVGID_19_)">
      
        <path fill="#36442D" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M1221.4,652.1c-0.2-3.2-37.1-2.6-38.2,0c-4.4,10.4-11.5,39.2-8.8,67.6c0,0-44.6-0.5-111.3,20.7c-17.1,3.6-32.5,4.8-32.5,4.8v-9.8     h-2.6h-14.6l0,75.4v55.6v113.7h105.7V889v-42l0.6-33c27.7-17.8,97-54.3,100.5-61.8C1224.1,744.3,1223,673.1,1221.4,652.1z"/>
      
        <path fill="#36442D" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M990.5,735.4v9.8c0,0-20.6-2.4-44.4,4.9h0c0,0-86.2,19.6-126.2,107c0,0-9.9,41.1,9.9,73.7l24.9-16.2c0,0,8.6-10.9,10.7-35.2     c0,0,22.2-19,36.5-32.3l13.3-14.4c-5.9,9-7.4,14.4-7.4,14.4v133.1h105.7V866.4V735.4h-20.5H990.5z"/>
    </g>
    <rect x="1017.9" y="739.8" clip-path="url(#SVGID_19_)" fill="#415137" width="8.8" height="125.1"/>
    <rect x="1001" y="739.4" clip-path="url(#SVGID_19_)" fill="#415137" width="8.7" height="125.4"/>
    <g clip-path="url(#SVGID_19_)">
      <path fill="#484943" d="M1069.4,935c50.8,50.8,13.5,97.7,13.5,97.7l-70.4,19.4l-74.4-20.8c-29.7-51.2,17.6-96.3,17.6-96.3H1069.4     z"/>
      <circle fill="#FFA522" cx="916" cy="962.1" r="18.1"/>
      <circle fill="#FFA522" cx="1110.2" cy="962.1" r="18.1"/>
      <g>
        <path fill="#191919" d="M898.6,897.7l-74.8,43.2c-5,2.9-6.8,9.4-3.9,14.5l4.8,8.2c2.9,5,9.4,6.8,14.5,3.9l74.8-43.2      c5-2.9,6.8-9.4,3.9-14.5l-4.8-8.2C910.2,896.5,903.7,894.8,898.6,897.7z"/>
      </g>
      <g>
        <path fill="#191919" d="M1129.1,897.9l74.8,43.2c5,2.9,6.8,9.4,3.9,14.5l-4.8,8.2c-2.9,5-9.4,6.8-14.5,3.9l-74.8-43.2      c-5-2.9-6.8-9.4-3.9-14.5l4.8-8.2C1117.5,896.8,1124,895,1129.1,897.9z"/>
      </g>
      <path fill="#484943" d="M1083.1,1179.8c0,0,38.1,2.1,47.1-17.3s-8.3-35.3-8.3-35.3s17.3-81.1-38.2-92.5l-139.3-1.6     c-55.5,11.4-38.2,92.5-38.2,92.5s-17.3,15.9-8.3,35.3c9,19.4,47.1,17.3,47.1,17.3L1083.1,1179.8z"/>
      <path fill="#383535" d="M1069.4,935c0,0-8.1,102.7-56.9,117.1l70.4-19.4C1082.9,1032.7,1117.9,989.4,1069.4,935z"/>
      <g>
        <g>
          <circle fill="#EDEBB9" cx="1012.6" cy="923.3" r="56.9"/>
          <circle fill="#FFFFFF" cx="1012.6" cy="923.3" r="23.8"/>
        </g>
        <path fill="#D6D8D8" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M1030.8,865.5c0,0-4.2-37.1,33.2-37.1      c27,0,33.3,34.7,33.3,34.7S1071.1,889.5,1030.8,865.5z"/>
        <path fill="#D6D8D8" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M994.3,865.5c0,0,4.2-37.1-33.2-37.1      c-27,0-33.3,34.7-33.3,34.7S954,889.5,994.3,865.5z"/>
      </g>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="955.7" y1="1036.3" x2="955.7" y2="1245.4"/>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1072.5" y1="1037.8" x2="1072.5" y2="1247"/>
      <path fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M1052.2,1370.2h-80c-1.5,0-2.8-1.2-2.8-2.8v-280.6c0-1.5,1.2-2.8,2.8-2.8h80c1.5,0,2.8,1.2,2.8,2.8v280.6     C1055,1368.9,1053.8,1370.2,1052.2,1370.2z"/>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="969.7" y1="1134.3" x2="995.4" y2="1157"/>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="975.9" y1="1245.4" x2="1001.7" y2="1268.1"/>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1023.4" y1="1199.5" x2="1049.2" y2="1222.2"/>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1022.1" y1="1301" x2="1047.9" y2="1323.7"/>
    </g> 
     <g clip-path="url(#SVGID_19_)">
      <g>
        <g>
          <circle fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" cx="1012.6" cy="923.3" r="56.9"/>
          <circle fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" cx="1012.6" cy="923.3" r="23.8"/>
        </g>
        
          <path fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="      M1030.8,865.5c0,0-4.2-37.1,33.2-37.1c27,0,33.3,34.7,33.3,34.7S1071.1,889.5,1030.8,865.5z"/>
        
          <path fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="      M994.3,865.5c0,0,4.2-37.1-33.2-37.1c-27,0-33.3,34.7-33.3,34.7S954,889.5,994.3,865.5z"/>
      </g>
      <path fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M955.7,935c0,0-47.2,45.1-17.6,96.3l74.4,20.8l70.4-19.4c0,0,37.3-46.9-13.5-97.7"/>
      <circle fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" cx="916" cy="962.1" r="18.1"/>
      <circle fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" cx="1110.2" cy="962.1" r="18.1"/>
      <g>
        <path fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M898.6,897.7l-74.8,43.2      c-5,2.9-6.8,9.4-3.9,14.5l4.8,8.2c2.9,5,9.4,6.8,14.5,3.9l74.8-43.2c5-2.9,6.8-9.4,3.9-14.5l-4.8-8.2      C910.2,896.5,903.7,894.8,898.6,897.7z"/>
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" x1="915.4" y1="905.6" x2="966" y2="890.8"/>
      </g>
      <g>
        <path fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M1129.1,897.9l74.8,43.2c5,2.9,6.8,9.4,3.9,14.5      l-4.8,8.2c-2.9,5-9.4,6.8-14.5,3.9l-74.8-43.2c-5-2.9-6.8-9.4-3.9-14.5l4.8-8.2C1117.5,896.8,1124,895,1129.1,897.9z"/>
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" x1="1112.3" y1="905.8" x2="1061.7" y2="891"/>
      </g>
      <path fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M945.1,1178.2c0,0-38.1,2.1-47.1-17.3c-9-19.4,8.3-35.3,8.3-35.3s-17.3-81.1,38.2-92.5"/>
      
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="955.7" y1="1036.3" x2="955.7" y2="1245.4"/>
      <path fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M1083.1,1179.8c0,0,38.1,2.1,47.1-17.3s-8.3-35.3-8.3-35.3s17.3-81.1-38.2-92.5"/>
      
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1072.5" y1="1037.8" x2="1072.5" y2="1247"/>
      <path fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M1052.2,1370.2h-80c-1.5,0-2.8-1.2-2.8-2.8v-280.6c0-1.5,1.2-2.8,2.8-2.8h80c1.5,0,2.8,1.2,2.8,2.8v280.6     C1055,1368.9,1053.8,1370.2,1052.2,1370.2z"/>
      
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="969.7" y1="1134.3" x2="995.4" y2="1157"/>
      
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="975.9" y1="1245.4" x2="1001.7" y2="1268.1"/>
      
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1023.4" y1="1199.5" x2="1049.2" y2="1222.2"/>
      
        <line fill="none" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1022.1" y1="1301" x2="1047.9" y2="1323.7"/>
    </g>
    <path clip-path="url(#SVGID_19_)" fill="#FDE4A7" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M881.5,945.4    c0,0-19.8-3.9-24.5-30.3l-7,0.1l-0.4,2.6l-4.7-0.7l-0.2,4.8l-6.8-1l0.5,3.8l-4.9,0.4l1.1,3.8l-6.8-1c0,0-2.1,13.3,2.5,19.7    l11.9,16.4l5.9,8.2l5.2,0.8l0.8-5.8l5.8,0.8l0.7-5l6.2,0.9l0.8-5.5l7.9,1.1l-1.3-5.6l8.9,1.3l0.7-5.2    C884,950.1,902.1,943.6,881.5,945.4z"/>
   <path display="inline" fill="#3F4C68" d="M617.9,452.5"/>
  
    <ellipse transform="matrix(0.656 -0.7547 0.7547 0.656 109.2508 1084.5221)" display="inline" cx="1244.5" cy="422.4" rx="4.1" ry="2.6"/>
  
    <ellipse transform="matrix(0.656 -0.7547 0.7547 0.656 113.7692 1069.267)" display="inline" cx="1230" cy="409.8" rx="4.1" ry="2.6"/>
    <path display="inline" fill="#AA3B04" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="   M1055.6,700.3c-2.4,2.1-6.3,0.6-6.5-2.5c-0.7-11.1-8.1-22.8-35.9-22.8h-0.1c-27.5,0-35.1,11.3-36,22.2c-0.3,3.5-4.7,5-7.4,2.6   c-5.8-5.2-10.3-10.2-12.8-13c-0.5-0.6-1.6-0.1-1.4,0.6c2.3,10.4,11.5,44.6,36.4,58.5c0.5,0.3,1.2,0,1.2-0.6l0.4-4.6   c0.1-0.7,1.1-1,1.5-0.4c3.1,4.7,11.2,15.9,17.7,17c0.1,0,0.2,0,0.3,0c6.5-1.1,14.6-12.3,17.7-17c0.4-0.6,1.4-0.4,1.5,0.4l0.4,4.6   c0,0.6,0.7,0.9,1.2,0.6c24.9-13.9,34.1-48.1,36.4-58.5c0.2-0.8-0.9-1.3-1.4-0.6C1066.3,689.8,1061.7,694.9,1055.6,700.3z    M1012.9,720.9c-10.5,0-17.3-2.4-26.2-8.4c-0.3-0.2-0.4-0.5-0.3-0.8c1.4-7.3,1.2-19.1,7.9-19.1c14.3,0,18.9-7.2,18.9-7.6h0.1   c0,0.4,4.5,7.6,18.9,7.6c7.5,0,6.5,11.7,7.7,18.9c0,0.3-0.1,0.6-0.3,0.7C1030.3,718.6,1023.7,720.9,1012.9,720.9z"/>
  
    <path display="inline" fill="#AA3B04" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="   M1003.9,598.9l22.3,19.3l4.4-13.5l17.6,11.6l1.2-14.1c0.1-1.2,0-2.4-0.4-3.5l-3.7-12l-54.6-7.7L1003.9,598.9z"/>
  
    <path display="inline" fill="#161616" stroke="#231F20" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="   M1013,597.1c-37.7,0-67.5,7.3-67.5,22.2c0,47.3-20,25.5-20,25.5s-23.4-105.4,84.2-104.7c114.3,0.7,87.5,104.7,87.5,104.7   s-19.1,19.7-19.1-27.6C1078.2,602.2,1050.7,597.1,1013,597.1z"/>
  <path display="inline" fill="#750606" d="M946.5,566.8c0,0-2.6,21.4,11.8,33.4c0,0,47.6-15.3,108.1-1.6c0,0,13.2-10.8,13-29.5   c0,0-20.6-25.7-68.4-24.7S953.3,559.2,946.5,566.8z"/>

  <path display="inline" fill="#750606" d="M946.5,566.8c0,0-2.6,21.4,11.8,33.4c0,0,47.6-15.3,108.1-1.6c0,0,13.2-10.8,13-29.5   c0,0-20.6-25.7-68.4-24.7S953.3,559.2,946.5,566.8z"/>
  <g id="Drop-_Glasses" display="inline">
        <path display="inline" fill="none" stroke="#AA3B04" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="   M1031.5,627c0,0,15.4-6.3,30.9,2.1"/>
  
    <path display="inline" fill="none" stroke="#AA3B04" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="   M994.3,626.4c0,0-15.6-5.7-30.8,3.3"/>
      <g display="inline">
    <path fill="#231F20" d="M1049.4,645.7c0,3.9-2.1,7-6,7s-6-3.1-6-7s2.1-7,6-7S1049.4,641.9,1049.4,645.7z"/>
  </g>
  <g display="inline">
    <path fill="#231F20" d="M976.4,645.7c0,3.9,2.1,7,6,7c3.9,0,6-3.1,6-7s-2.1-7-6-7C978.5,638.7,976.4,641.9,976.4,645.7z"/>
  </g>
</g>
  </g>
      <g id="glasses_1_" class="glasses">
      <line fill="none" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" x1="1005.8" y1="486.4" x2="1016.4" y2="486.4"/>
      <path fill="#333333" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M952,485.2c0,0,29.1-15,53.1-0.3l0.3,5.2     c0,0-0.2,23.8-25.1,25.3c-25,1.4-24.3-24.6-24.3-24.6l-3.7,0.2L952,485.2z"/>
      <path fill="#333333" stroke="#231F20" stroke-width="8" stroke-miterlimit="10" d="M1069.9,485.2c0,0-29.1-15-53.1-0.3l-0.3,5.2     c0,0,0.2,23.8,25.1,25.3c25,1.4,24.3-24.6,24.3-24.6l3.7,0.2L1069.9,485.2z"/>
      <path fill="#FFFFFF" d="M1044.2,485.4c2.1-0.3,7.7-0.7,13,1.9c0,0,1.2,6.9-7.3,6.5c-6.7-0.3-7-5.2-6.8-7.3     C1043.2,485.9,1043.7,485.5,1044.2,485.4z"/>
    </g>
    <use class="outer_line" xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_13_" overflow="visible" fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10"/>
  </g> 
  <g display="inline" class="stars" >
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="1409.9,195 1412.2,198.8 1416.2,197     1413.3,200.3 1416.3,203.6 1412.2,201.9 1410,205.7 1410.4,201.3 1406.1,200.4 1410.4,199.4   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="1334.9,128.3 1337.2,132.1 1341.2,130.3     1338.3,133.6 1341.3,136.9 1337.2,135.2 1335,139 1335.4,134.6 1331.1,133.7 1335.4,132.7   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="418.8,290.9 421.1,294.7 425.1,292.9     422.2,296.2 425.2,299.5 421.1,297.8 418.9,301.6 419.3,297.2 415,296.3 419.3,295.3   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="1500.7,404.9 1503,408.7 1507,406.9     1504.1,410.2 1507.1,413.5 1503,411.7 1500.8,415.6 1501.2,411.2 1496.9,410.3 1501.2,409.3   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="519.8,384.8 522,388.6 526.1,386.8     523.1,390.1 526.1,393.4 522,391.7 519.8,395.5 520.2,391.1 515.9,390.2 520.2,389.2   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="1198.9,156.3 1201.2,160.1 1205.2,158.3     1202.3,161.6 1205.3,164.9 1201.2,163.2 1199,167 1199.4,162.6 1195.1,161.7 1199.4,160.7   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="568.6,237.3 570.8,241.1 574.9,239.3     572,242.6 574.9,245.9 570.9,244.2 568.7,248 569.1,243.6 564.7,242.7 569,241.7   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="417.8,484.9 420.1,488.7 424.1,486.9     421.2,490.2 424.2,493.5 420.1,491.8 417.9,495.6 418.3,491.2 414,490.3 418.3,489.3   "/>
  </g>
  
    <path class="sub_one" display="inline" fill="#FFFFFF" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="   M1187.7,251.7c15.7,6.2,24.8,23.9,21.5,42.1c-2.8,15.7-13.6,27.5-24,38.8c-2.5,2.8-5.1,5.6-7.6,8.4l-17.4,20.3   c-2.4,2.8-5,5.6-7.7,8.5c-6.2,6.7-12.7,13.6-17,21.1c-1.6,2.8-2.7,5.8-3.1,8.7c-0.2,1.5-0.3,2.9-0.2,4.2c0.2,3.3,1.3,5.8,3.2,7.5   c1.6,1.3,3.8,2,6.4,2c2.5,0,5.3-0.7,8-1.9c5.8-2.7,9.8-7.3,13.9-12.1c0.6-0.7,1.2-1.4,1.8-2l15-17.2l34.8-39.8   c6.2-7,12.4-13.7,20.9-17.9c4.6-2.2,9.3-3.7,14-4.4c5.2-0.7,10.3-0.5,15,0.7c15.5,3.7,26.6,18.5,26.5,35.1   c-0.1,18.5-12.4,32-24.3,45c-1.1,1.2-2.2,2.4-3.3,3.6c0.7,0.6,1.3,1.3,1.7,2c4,6.7-1.9,17.6-13.2,24.3c-1.1,0.7-2.3,1.3-3.4,1.8   c-4.2,3.5-9,6.6-9.1,6.7c-2.2,1.9-3.9,2.9-6.4,4.1c-8.4,4.1-13.8,3.7-15.5,1.5c-0.7-0.9-3.6-3.4-4.6-4c-0.2-0.1-0.3-0.2-0.5-0.4   c-2.1-1.8-2.9-7-0.2-15.2c0.8-2.6,2-5.1,3.3-7.2c0.1-0.2,2.9-6.4,6-11.7c0.2-0.6,0.4-1.1,0.7-1.7c5.1-12.1,15.1-19.4,22.3-16.4   c0.8,0.4,1.6,0.8,2.3,1.5c1.3-1.4,2.6-2.8,3.9-4.2c6.6-7,13.4-14.2,15.8-22.7c1.2-4.1,1.5-10-1.1-14.3c-1.5-2.4-3.6-4-6.5-4.6   c-1.8-0.4-3.8-0.4-5.9-0.1c-2.1,0.3-4.5,1.1-6.7,2.2c-4.9,2.5-8.6,6.8-12.1,10.9l-1.1,1.2c-10.8,12.5-21.6,25-32.4,37.5   c-2.6,3-5.2,6.2-7.8,9.3c-6,7.3-12.3,14.9-19.2,21.3c-4.8,4.5-12.6,9.2-19.9,11.8c-10.5,3.8-22,2.3-31.5-4c-1.4-0.9-2.7-1.9-3.9-3   c-7.2-6.3-11.5-14.9-12-24.3c-0.2-3.1,0-6.3,0.6-9.5c1-5.9,3.1-11.6,6.2-17c1.5-2.5,3.1-5,5-7.3l1.4-1.6l39.1-44.4   c2.2-2.5,4.4-4.9,6.6-7.3c4.4-4.8,8.8-9.8,13-14.9c4.6-5.6,7.4-12.2,7.6-17.5c0.2-5-2-9.7-5.8-12.5c-3.6-2.7-8.2-3.3-12.6-1.8   c-8.6,3-15.4,10.4-21.9,17.5c-1.6,1.7-3.1,3.4-4.6,5c-8.8,9.1-18.2,18.8-28,28.1c-2.1,2-4.2,4.1-6.4,6.2   c-11.8,11.6-19.2,18.5-22.2,15.9c0,0-0.1-0.1-0.1-0.1c-2.8-2.8,0.1-6.5,2-9c0.4-0.5,0.8-1,1-1.4c1.3-2,4.3-6,7.5-10.3   c2.7-3.7,5.6-7.5,7.7-10.5c7.9-11.1,16.6-23,25.8-34.3C1142.4,262.3,1162.9,241.8,1187.7,251.7z"/>
  <g display="inline" class="sub_two">
    <ellipse fill="#FFFFFF" stroke="#000000" stroke-width="8" stroke-miterlimit="10" cx="666.6" cy="395.2" rx="98.8" ry="98.9"/>
      <g display="inline">
    <g>
      <path fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M666.9,413.4"/>
    </g>
    <path fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M661.8,437.1c0,0,5.1,3.2,10.4,0"/>
    <path fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M729.1,402c-1,6.8-7.2,10.9-10.3,12.5c0,0-4.4,1-5.7-2.9"/>
    <path fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M605.9,402c0.9,6.3,6.4,10.3,9.6,12.1c0,0,3.7,1.9,5.7-2.2"/>
    <path fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M707.1,427c2.6-6.8,4.9-15.1,6.8-25"/>
    <path fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M619.6,400.1c2,10.8,4.5,19.7,7.2,26.9"/>
    <g id="glasses_2_">
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="663.1" y1="386.3" x2="670.9" y2="386.3"/>
      <path fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M623.9,385.4c0,0,21.2-10.9,38.8-0.2l0.2,3.8c0,0-0.1,17.4-18.3,18.4c-18.2,1.1-17.7-17.9-17.7-17.9l-2.7,0.2L623.9,385.4z"/>
      <path fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M709.9,385.4c0,0-21.2-10.9-38.8-0.2l-0.2,3.8c0,0,0.1,17.4,18.3,18.4c18.2,1.1,17.7-17.9,17.7-17.9l2.7,0.2L709.9,385.4z"/>
    </g>
    <path fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M698.3,434c-1.8,1.5-4.6,0.5-4.8-1.8c-0.5-8.1-5.9-16.6-26.4-16.6H667c-20.2,0-25.8,8.2-26.5,16.2c-0.2,2.5-3.5,3.7-5.4,1.9    c-4.3-3.8-7.6-7.4-9.4-9.5c-0.4-0.5-1.2-0.1-1,0.5c1.7,7.6,8.5,32.5,26.8,42.7c0.4,0.2,0.9,0,0.9-0.4l0.3-3.3    c0-0.5,0.8-0.7,1.1-0.3c2.3,3.4,8.3,11.6,13,12.4c0.1,0,0.2,0,0.2,0c4.8-0.8,10.8-9,13-12.4c0.3-0.5,1.1-0.3,1.1,0.3l0.3,3.3    c0,0.4,0.5,0.7,0.9,0.4c18.3-10.1,25.1-35.1,26.8-42.7c0.1-0.6-0.7-0.9-1-0.5C706.2,426.4,702.7,430.1,698.3,434z M666.9,449.1    c-7.7,0-12.7-1.7-19.3-6.1c-0.2-0.1-0.3-0.3-0.2-0.6c1.1-5.3,0.9-13.9,5.8-13.9c10.6,0,13.9-5.3,13.9-5.5h0.1    c0,0.3,3.3,5.5,13.9,5.5c5.5,0,4.8,8.5,5.7,13.8c0,0.2-0.1,0.4-0.2,0.5C679.7,447.4,674.8,449.1,666.9,449.1z"/>
    
      <polyline fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" points="    668.4,367.1 676.6,372.4 684.2,367.8 692.5,372.1 695.8,369.3   "/>
    <path fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="    M666.7,358.8c-27.5,0-49.2,5.3-49.2,16.2c0,34.5-14.6,18.6-14.6,18.6s-17-76.8,61.4-76.3c83.3,0.5,66.1,75.7,66.1,75.7    s-14.3,16.3-14.3-18.2C716.2,363.9,694.2,358.8,666.7,358.8z"/>
  </g>
  </g>
  </g>
</g>
    </svg>
  </body>
</html>`

const slide2 = `<!Doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <title>HomePage</title>
  
    <style>
          
      body {
        background-color: rgba(243, 242, 242, 1);
        margin: 0;
        padding: 0 0 0 0;
        overflow: hidden;
      }

      svg {
        /*width: ` + (Platform.OS == 'ios' ? ((height < 600) ? '100%' : '150%') : '100%') + `;*/
        width: 100%;
        left: -70
      }

      @keyframes offset {

        100% {

          stroke-dashoffset: 0;
        }
      }

      .outer_line {

        stroke-dasharray: 2500;
        stroke-dashoffset: 2500;
        animation: offset .6s ease-out forwards;
      }

      @keyframes fade_in {

        100% {

          opacity: 1;
        }
      }

      .main {

        opacity: 0;
        animation: fade_in .6s ease-out forwards;
      }

      .bike path, .bike polygon, .bike line, .bike polyline, .bike circle, .bike rect {

          fill: transparent;
          stroke-dasharray: 1400;
          stroke-dashoffset: 1400;
          animation: offset .8s .6s linear forwards;
      }

      .bike_bg {

          opacity: 0;
          animation: fade_in .8s 1.4s ease-out forwards;
      }

      @keyframes pop_up {

        30% {

          transform: scale(1.1);
        }

        40% {

          transform: scale(.9);
        }

        50% {

          transform: scale(1.05);
        }

        60% {

          transform: scale(.95);
        }

        70% {

          transform: scale(1.025);
        }

        80% {

          transform: scale(.975);
        }

        90% {

          transform: scale(1.0125);
        }

        100% {

          transform: scale(1);
        }
      }

      .sub_one {

        transform-origin: 50% 50%;
        transform: scale(0);
        animation: pop_up .5s 1.45s ease-out forwards;
      }

      .sub_two {

        transform-origin: 50% 50%;
        transform: scale(0);
        animation: pop_up .5s 1.5s ease-out forwards;
      }

      .stars polygon:nth-of-type(1) {

          opacity: 0;
        animation: fade_in .5s 1.6s linear forwards;
      }

      .stars polygon:nth-of-type(2) {

          opacity: 0;
        animation: fade_in .5s 1.7s linear forwards;
      }

      .stars polygon:nth-of-type(3) {

          opacity: 0;
        animation: fade_in .5s 1.8s linear forwards;
      }

      .stars polygon:nth-of-type(4) {

          opacity: 0;
        animation: fade_in .5s 1.9s linear forwards;
      }

      .stars polygon:nth-of-type(5) {

          opacity: 0;
        animation: fade_in .5s 2s linear forwards;
      }

      .stars polygon:nth-of-type(6) {

          opacity: 0;
        animation: fade_in .5s 2.1s linear forwards;
      }

      .stars polygon:nth-of-type(7) {

          opacity: 0;
        animation: fade_in .5s 2.2s linear forwards;
      }

      .stars polygon:nth-of-type(8) {

          opacity: 0;
        animation: fade_in .5s 2.3s linear forwards;
      }

      .first {

          opacity: 0;
        animation: fade_in .5s 2.5s linear forwards;
      }
    </style>
  </head>

  <body scroll='no'>
    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 1824 1228" enable-background="new 0 0 1824 1228" xml:space="preserve">
       <g xmlns="http://www.w3.org/2000/svg" id="dealership_information">
        <g class="first">
            <g display="inline">
    <path fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" d="M1398.7,672.8c51.5,0.8,93.9-40.3,94.7-91.8    s-40.3-93.9-91.8-94.7c-51.5-0.8-93.9,40.3-94.7,91.8S1347.2,672,1398.7,672.8z M1401.2,508c39.5,0.6,71,33.1,70.4,72.6    c-0.6,39.5-33.1,71-72.6,70.4c-39.5-0.6-71-33.1-70.4-72.6C1329.3,538.9,1361.8,507.4,1401.2,508z"/>
    <path fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" d="M1424.8,765.3c59.6,0.9,108.7-46.7,109.6-106.3    s-46.7-108.7-106.3-109.6c-59.6-0.9-108.7,46.7-109.6,106.3C1317.6,715.2,1365.2,764.3,1424.8,765.3z M1427.8,569.7    c48.4,0.8,87,40.6,86.3,89c-0.8,48.4-40.6,87-89,86.3s-87-40.6-86.3-89C1339.6,607.5,1379.5,568.9,1427.8,569.7z"/>
  </g>
    <g display="inline">
    <path fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" d="M570.2,829.2c-36.7,44.9-30.1,111.2,14.9,147.9    c21.5,17.6,47.9,25.2,73.6,23.5 M647.5,976.1c-16.6-0.8-33.1-6.8-47-18.1c-34.4-28.2-39.5-78.9-11.4-113.3"/>
    <path fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" d="M746.9,684.8c-52-42.5-128.7-34.8-171.2,17.2    c-42.5,52-34.8,128.7,17.2,171.2c52,42.5,128.7,34.8,171.2-17.2C806.6,803.9,798.9,727.3,746.9,684.8z M607.4,855.4    c-42.2-34.5-48.5-96.7-14-138.9c34.5-42.2,96.7-48.5,138.9-14c42.2,34.5,48.5,96.7,14,138.9S649.7,889.9,607.4,855.4z"/>
    <path fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" d="M906.8,875.3c-42.2-70-133.3-92.6-203.3-50.3    c-70,42.2-92.6,133.3-50.3,203.3c42.2,70,133.3,92.6,203.3,50.3C926.5,1036.4,949,945.4,906.8,875.3z M676.8,1014    c-34.3-56.9-16-130.9,40.9-165.3c56.9-34.3,130.9-16,165.3,40.9c34.3,56.9,16,130.9-40.9,165.3S711.2,1070.9,676.8,1014z"/>
  </g>
 </g>
  <g id="Circle_8_" display="inline" class="main">
    <defs>
      <ellipse id="SVGID_14_" cx="1010.5" cy="681.7" rx="392.7" ry="393"/>
    </defs>
    <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_14_" overflow="visible" fill="#F0F0EF"/>
    <clipPath id="SVGID_68_">
      <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_14_" overflow="visible"/>
    </clipPath>
    <g display="none" clip-path="url(#SVGID_68_)">
      <path display="inline" fill="#D4D6D7" d="M957.4,458.2l228.8,128c0,0,138.6-232.7,196.6-232.7l50.8,433.6L1306,1084L686.1,789.8     L957.4,458.2z"/>
      <path display="inline" fill="#AFAEAE" d="M1019.1,227.1l-14.5,47.4l-17.8,18.9v27.5c0,0-11.2,45-11.2,46.4     c0,1.4-6.7,27.8-6.7,27.8V439l15.6,43.8l-22.3,27.6l-27.9,20.5l12.3,29.7l64.7,5.8l63.5,9.7l23.4,27.5l70.8,8.3l-5.6,46.9     l51.2,23.1l0,48.2l45.3,39.4l-8.8,70.9l-22.7,65.6l102.5,60.6l-240.9,134.7l-425.2-43.5l-133-539.7l82.5-257.6L1019.1,227.1z"/>
      <path display="inline" fill="#F9FAFC" d="M951.6,770.7c-7.9,0-250.3-98.3-100.9-138.7c126.6-34.2,126.6-68.6,126.6-68.6     l-30.7-2.8c0,0-22.7,35.1-181.8,35.1s-207.4,61.3-207.4,61.3L798,1154l618.3-158.9L951.6,770.7z"/>
      <path display="inline" fill="#F9FAFC" d="M1177.3,506.6c-1.2,0-2.3-0.5-3.1-1.4c-11.8-13.3-25.5-4-27-2.9     c-1.9,1.4-4.5,0.9-5.9-0.9c-1.4-1.9-1-4.5,0.9-5.9c6.6-4.9,21.6-10.3,34.6,0.5c2.7-3.1,7.1-7.1,13.2-8.8     c6.2-1.7,12.8-0.7,19.4,3.1c2,1.2,2.7,3.7,1.6,5.7c-1.2,2-3.7,2.7-5.7,1.6c-4.6-2.6-8.9-3.4-12.9-2.3c-7,1.9-11.2,9-11.2,9.1     c-0.7,1.2-1.9,2-3.2,2.1C1177.6,506.6,1177.5,506.6,1177.3,506.6z"/>
      <polygon display="inline" fill="#C0C0C0" points="966.6,335.6 930.2,407.9 871.8,435.1 825,520.9 840.2,429.2 847.7,398.9      919.7,378.1    "/>
      <polygon display="inline" fill="#C0C0C0" points="968.6,655 998.7,646.5 1008.6,628.4 1022.1,649.7 1027.5,738 1008.6,675.7         "/>
      <polygon display="inline" fill="#C0C0C0" points="884,668.2 931.3,655.7 947,673 947,720.9 926.8,678.8    "/>
      <path display="inline" fill="#C0C0C0" d="M796.9,422.1L732.1,469v95.7l22.2-86.7L778,463c0.3-0.4,0.7-0.7,0.9-1.2L796.9,422.1z"/>
      <path display="inline" fill="#F9FAFC" d="M1249,545.4c-0.7,0-1.4-0.4-1.9-1.2c-7.3-11.6-15.7-3.5-16.6-2.5     c-1.2,1.2-2.8,0.8-3.6-0.8c-0.8-1.6-0.6-3.9,0.6-5.1c4.1-4.2,13.3-9,21.3,0.5c1.7-2.7,4.4-6.2,8.1-7.7c3.8-1.5,7.8-0.6,11.9,2.7     c1.2,1,1.7,3.3,1,5c-0.7,1.8-2.3,2.4-3.5,1.4c-2.8-2.3-5.5-3-8-2c-4.3,1.7-6.9,7.9-6.9,8c-0.4,1-1.1,1.7-2,1.9     C1249.2,545.4,1249.1,545.4,1249,545.4z"/>
    </g>
    <polygon clip-path="url(#SVGID_68_)" fill="#D8D8D8" points="1405.7,952.1 1195.2,741.6 824,741.6 615.1,950.6 793.7,1129.3     1142.4,1129.3   "/>
    <g clip-path="url(#SVGID_68_)">
      <rect x="798.9" y="398.6" fill="#F9FAFC" width="207.4" height="141.1"/>
      <g id="shelf_1_3_">
        <g>
          <path fill="#D4D6D7" d="M1285.9,622.4c0,0,56.4-5,84.1,41.3l-77.5,5.4l-25.8,44.6l22.6,79.1c0,0-30-3.3-48.2-17.9       c0,0-60.5-51.6-14.7-118.5C1226.3,656.6,1249.6,623.8,1285.9,622.4z"/>
          <g>
            <defs>
              <path id="SVGID_69_" d="M1321.5,596.2c-65.3,0-118.3,49.5-118.3,110.6s53,110.6,118.3,110.6s118.3-49.5,118.3-110.6         S1386.9,596.2,1321.5,596.2z M1318,757.5c0,0-36.2,0-33.5-36.4c0,0,3.2-32.5,33.7-34.5c0,0,33.1-3,33.1,35.4         C1351.2,722.1,1351.2,756.1,1318,757.5z"/>
            </defs>
            <clipPath id="SVGID_70_">
              <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_69_" overflow="visible"/>
            </clipPath>
            <path clip-path="url(#SVGID_70_)" fill="#C0C0C0" d="M1315.4,642.7c0,0,72.2-6.7,72.2,77.3c0,0,0,74.2-72.6,77.3        c0,0-79,0.1-73.2-79.5C1241.9,718,1248.9,647,1315.4,642.7z"/>
          </g>
        </g>
        <g>
          <path fill="#D4D6D7" d="M1340.2,673.5c0,0,56.4-5,84.1,41.3l-77.5,5.4l-25.8,44.6l22.6,79.1c0,0-30-3.3-48.2-17.9       c0,0-60.5-51.6-14.7-118.5C1280.7,707.6,1304,674.8,1340.2,673.5z"/>
          <g>
            <defs>
              <path id="SVGID_71_" d="M1375.9,647.2c-65.3,0-118.3,49.5-118.3,110.6s53,110.6,118.3,110.6c65.3,0,118.3-49.5,118.3-110.6         S1441.2,647.2,1375.9,647.2z M1372.3,808.5c0,0-36.2,0-33.5-36.4c0,0,3.2-32.5,33.7-34.5c0,0,33.1-3,33.1,35.4         C1405.6,773.1,1405.6,807.1,1372.3,808.5z"/>
            </defs>
            <clipPath id="SVGID_72_">
              <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_71_" overflow="visible"/>
            </clipPath>
            <path clip-path="url(#SVGID_72_)" fill="#C0C0C0" d="M1369.8,693.8c0,0,72.2-6.7,72.2,77.3c0,0,0,74.2-72.6,77.3        c0,0-79,0.1-73.2-79.5C1296.2,769,1303.3,698.1,1369.8,693.8z"/>
          </g>
        </g>
        <g>
          <path fill="#D4D6D7" d="M1408.1,727c0,0,56.4-5,84.1,41.3l-77.5,5.4l-25.8,44.6l22.6,79.1c0,0-30-3.3-48.2-17.9       c0,0-60.5-51.6-14.7-118.5C1348.6,761.2,1371.9,728.4,1408.1,727z"/>
          <g>
            <defs>
              <path id="SVGID_73_" d="M1443.8,700.8c-65.3,0-118.3,49.5-118.3,110.6s53,110.6,118.3,110.6c65.3,0,118.3-49.5,118.3-110.6         S1509.1,700.8,1443.8,700.8z M1440.2,862.1c0,0-36.2,0-33.5-36.4c0,0,3.2-32.5,33.7-34.5c0,0,33.1-3,33.1,35.4         C1473.5,826.7,1473.5,860.6,1440.2,862.1z"/>
            </defs>
            <clipPath id="SVGID_74_">
              <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_73_" overflow="visible"/>
            </clipPath>
            <path clip-path="url(#SVGID_74_)" fill="#C0C0C0" d="M1437.7,747.3c0,0,72.2-6.7,72.2,77.3c0,0,0,74.2-72.6,77.3        c0,0-79,0.1-73.2-79.5C1364.1,822.6,1371.2,751.6,1437.7,747.3z"/>
          </g>
        </g>
        
          <polygon fill="#AFAEAE" stroke="#AFAEAE" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" points="      1195.2,609.2 1403.2,711.3 1549.5,693.2 1314,605     "/>
        <g>
          <path fill="#D4D6D7" d="M1287.9,457.9c0,0,56.4-5,84.1,41.3l-77.5,5.4l-25.8,44.6l22.6,79.1c0,0-30-3.3-48.2-17.9       c0,0-60.5-51.6-14.7-118.5C1228.3,492,1251.6,459.2,1287.9,457.9z"/>
          <g>
            <defs>
              <path id="SVGID_75_" d="M1323.5,431.6c-65.3,0-118.3,49.5-118.3,110.6s53,110.6,118.3,110.6s118.3-49.5,118.3-110.6         S1388.9,431.6,1323.5,431.6z M1320,592.9c0,0-36.2,0-33.5-36.4c0,0,3.2-32.5,33.7-34.5c0,0,33.1-3,33.1,35.4         C1353.2,557.5,1353.2,591.5,1320,592.9z"/>
            </defs>
            <clipPath id="SVGID_76_">
              <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_75_" overflow="visible"/>
            </clipPath>
            <path clip-path="url(#SVGID_76_)" fill="#C0C0C0" d="M1317.4,478.2c0,0,72.2-6.7,72.2,77.3c0,0,0,74.2-72.6,77.3        c0,0-79,0.1-73.2-79.5C1243.9,553.4,1250.9,482.5,1317.4,478.2z"/>
          </g>
        </g>
        
          <polygon fill="none" stroke="#AFAEAE" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" points="      1195.2,741.6 1195.2,457.3 1316.6,449.9 1549.5,511.5 1405.7,526.5 1405.7,952.1     "/>
        <polyline fill="none" stroke="#AFAEAE" stroke-width="13" stroke-miterlimit="10" points="1405.7,952.1 1549.5,923.1       1549.5,511.5     "/>
        <line fill="none" stroke="#AFAEAE" stroke-width="13" stroke-miterlimit="10" x1="1195.2" y1="457.3" x2="1405.7" y2="526.5"/>
      </g>
      <g id="shelf_1_2_">
        <g>
          <path fill="#D4D6D7" d="M734.4,622.4c0,0-56.4-5-84.1,41.3l77.5,5.4l25.8,44.6L731,792.9c0,0,30-3.3,48.2-17.9       c0,0,60.5-51.6,14.7-118.5C793.9,656.6,770.7,623.8,734.4,622.4z"/>
          <g>
            <defs>
              <path id="SVGID_77_" d="M580.5,706.8c0,61.1,53,110.6,118.3,110.6S817,767.9,817,706.8s-53-110.6-118.3-110.6         S580.5,645.7,580.5,706.8z M669.1,722.1c0-38.5,33.1-35.4,33.1-35.4c30.5,2,33.7,34.5,33.7,34.5         c2.7,36.4-33.5,36.4-33.5,36.4C669.1,756.1,669.1,722.1,669.1,722.1z"/>
            </defs>
            <clipPath id="SVGID_78_">
              <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_77_" overflow="visible"/>
            </clipPath>
            <path clip-path="url(#SVGID_78_)" fill="#C0C0C0" d="M704.8,642.7c0,0-72.2-6.7-72.2,77.3c0,0,0,74.2,72.6,77.3        c0,0,79,0.1,73.2-79.5C778.4,718,771.4,647,704.8,642.7z"/>
          </g>
        </g>
        <g>
          <path fill="#D4D6D7" d="M680,673.5c0,0-56.4-5-84.1,41.3l77.5,5.4l25.8,44.6l-22.6,79.1c0,0,30-3.3,48.2-17.9       c0,0,60.5-51.6,14.7-118.5C739.5,707.6,716.3,674.8,680,673.5z"/>
          <g>
            <defs>
              <path id="SVGID_79_" d="M526.1,757.8c0,61.1,53,110.6,118.3,110.6s118.3-49.5,118.3-110.6s-53-110.6-118.3-110.6         S526.1,696.8,526.1,757.8z M614.7,773.1c0-38.5,33.1-35.4,33.1-35.4c30.5,2,33.7,34.5,33.7,34.5         c2.7,36.4-33.5,36.4-33.5,36.4C614.7,807.1,614.7,773.1,614.7,773.1z"/>
            </defs>
            <clipPath id="SVGID_80_">
              <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_79_" overflow="visible"/>
            </clipPath>
            <path clip-path="url(#SVGID_80_)" fill="#C0C0C0" d="M650.5,693.8c0,0-72.2-6.7-72.2,77.3c0,0,0,74.2,72.6,77.3        c0,0,79,0.1,73.2-79.5C724,769,717,698.1,650.5,693.8z"/>
          </g>
        </g>
        <g>
          <path fill="#D4D6D7" d="M612.1,727c0,0-56.4-5-84.1,41.3l77.5,5.4l25.8,44.6l-22.6,79.1c0,0,30-3.3,48.2-17.9       c0,0,60.5-51.6,14.7-118.5C671.7,761.2,648.4,728.4,612.1,727z"/>
          <g>
            <defs>
              <path id="SVGID_81_" d="M458.2,811.4c0,61.1,53,110.6,118.3,110.6c65.3,0,118.3-49.5,118.3-110.6s-53-110.6-118.3-110.6         C511.1,700.8,458.2,750.3,458.2,811.4z M546.8,826.7c0-38.5,33.1-35.4,33.1-35.4c30.5,2,33.7,34.5,33.7,34.5         c2.7,36.4-33.5,36.4-33.5,36.4C546.8,860.6,546.8,826.7,546.8,826.7z"/>
            </defs>
            <clipPath id="SVGID_82_">
              <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_81_" overflow="visible"/>
            </clipPath>
            <path clip-path="url(#SVGID_82_)" fill="#C0C0C0" d="M582.6,747.3c0,0-72.2-6.7-72.2,77.3c0,0,0,74.2,72.6,77.3        c0,0,79,0.1,73.2-79.5C656.1,822.6,649.1,751.6,582.6,747.3z"/>
          </g>
        </g>
        
          <polygon fill="#AFAEAE" stroke="#AFAEAE" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" points="      825.1,609.2 617.1,711.3 470.8,693.2 706.2,605     "/>
        <g>
          <path fill="#D4D6D7" d="M732.4,457.9c0,0-56.4-5-84.1,41.3l77.5,5.4l25.8,44.6L729,628.3c0,0,30-3.3,48.2-17.9       c0,0,60.5-51.6,14.7-118.5C791.9,492,768.7,459.2,732.4,457.9z"/>
          <g>
            <defs>
              <path id="SVGID_83_" d="M578.5,542.2c0,61.1,53,110.6,118.3,110.6S815,603.3,815,542.2s-53-110.6-118.3-110.6         S578.5,481.2,578.5,542.2z M667.1,557.5c0-38.5,33.1-35.4,33.1-35.4c30.5,2,33.7,34.5,33.7,34.5         c2.7,36.4-33.5,36.4-33.5,36.4C667.1,591.5,667.1,557.5,667.1,557.5z"/>
            </defs>
            <clipPath id="SVGID_84_">
              <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_83_" overflow="visible"/>
            </clipPath>
            <path clip-path="url(#SVGID_84_)" fill="#C0C0C0" d="M702.8,478.2c0,0-72.2-6.7-72.2,77.3c0,0,0,74.2,72.6,77.3        c0,0,79,0.1,73.2-79.5C776.4,553.4,769.4,482.5,702.8,478.2z"/>
          </g>
        </g>
        
          <polygon fill="none" stroke="#AFAEAE" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" points="      825.1,741.6 825.1,457.3 703.7,449.9 470.8,511.5 614.6,526.5 614.6,952.1     "/>
        <polyline fill="none" stroke="#AFAEAE" stroke-width="13" stroke-miterlimit="10" points="614.6,952.1 470.8,923.1 470.8,511.5           "/>
        <line fill="none" stroke="#AFAEAE" stroke-width="13" stroke-miterlimit="10" x1="825.1" y1="457.3" x2="614.6" y2="526.5"/>
      </g>
    </g>
  </g>
  <g>
    <use class="outer_line" xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_14_" overflow="visible" fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10"/>
  </g>
  <g id="Stars_8_" display="inline" class="stars">
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="1409.9,195 1412.2,198.8 1416.2,197     1413.3,200.3 1416.3,203.6 1412.2,201.9 1410,205.7 1410.4,201.3 1406.1,200.4 1410.4,199.4   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="1334.9,128.3 1337.2,132.1 1341.2,130.3     1338.3,133.6 1341.3,136.9 1337.2,135.2 1335,139 1335.4,134.6 1331.1,133.7 1335.4,132.7   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="418.8,290.9 421.1,294.7 425.1,292.9     422.2,296.2 425.2,299.5 421.1,297.8 418.9,301.6 419.3,297.2 415,296.3 419.3,295.3   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="1500.7,404.9 1503,408.7 1507,406.9     1504.1,410.2 1507.1,413.5 1503,411.7 1500.8,415.6 1501.2,411.2 1496.9,410.3 1501.2,409.3   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="519.8,384.8 522,388.6 526.1,386.8     523.1,390.1 526.1,393.4 522,391.7 519.8,395.5 520.2,391.1 515.9,390.2 520.2,389.2   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="1198.9,156.3 1201.2,160.1 1205.2,158.3     1202.3,161.6 1205.3,164.9 1201.2,163.2 1199,167 1199.4,162.6 1195.1,161.7 1199.4,160.7   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="568.6,237.3 570.8,241.1 574.9,239.3     572,242.6 574.9,245.9 570.9,244.2 568.7,248 569.1,243.6 564.7,242.7 569,241.7   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="417.8,484.9 420.1,488.7 424.1,486.9     421.2,490.2 424.2,493.5 420.1,491.8 417.9,495.6 418.3,491.2 414,490.3 418.3,489.3   "/>
  </g>
  <g display="inline" class="sub_two">
     <g id="Icon_Circle_8_" display="inline">
    <ellipse fill="#FFFFFF" stroke="#000000" stroke-width="8" stroke-miterlimit="10" cx="666.5" cy="395.1" rx="98.8" ry="98.9"/>
  </g>
    <g>
      <g>
        
          <path fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="      M731.3,335.3v13.5c0,8.8-7.2,16-16,16c-8.8,0-16-7.2-16-16c0,8.8-7.2,16-16,16c-8.8,0-16-7.2-16-16c0,8.8-7.2,16-16,16      s-16-7.2-16-16c0,8.8-7.2,16-16,16c-8.8,0-16-7.2-16-16v-13.5"/>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="635.1" y1="348.8" x2="635.1" y2="341.7"/>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="667.2" y1="348.8" x2="667.2" y2="341.7"/>
      </g>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="699.2" y1="348.8" x2="699.2" y2="341.7"/>
    </g>
    <rect x="637.5" y="405.3" fill="none" width="115.3" height="103"/>
    <text transform="matrix(1 0 0 1 687.769 449.8818)" font-family="'Baskerville-SemiBold'" font-size="62.7759">i</text>
    <circle fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" cx="695.1" cy="428.7" r="33.8"/>
    <g>
      <defs>
        <path id="SVGID_85_" d="M596.5,329.1v141.2h141.2V329.1H596.5z M695.1,462.5c-18.7,0-33.8-15.1-33.8-33.8      c0-18.7,15.1-33.8,33.8-33.8c18.7,0,33.8,15.1,33.8,33.8C728.9,447.4,713.8,462.5,695.1,462.5z"/>
      </defs>
      <clipPath id="SVGID_86_">
        <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_85_" overflow="visible"/>
      </clipPath>
      <g clip-path="url(#SVGID_86_)">
        
          <circle fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" cx="648" cy="419.8" r="44.3"/>
        
          <circle fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" cx="648" cy="419.8" r="23"/>
        <g>
          
            <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="681.4" y1="391.1" x2="668.4" y2="391"/>
          
            <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="627.1" y1="448.5" x2="614.1" y2="448.4"/>
        </g>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="692" y1="423.3" x2="682.9" y2="414.1"/>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="613.1" y1="425.5" x2="604" y2="416.3"/>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="676.6" y1="453.4" x2="676.7" y2="440.4"/>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="619.3" y1="399.1" x2="619.4" y2="386.1"/>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="644.4" y1="463.8" x2="653.7" y2="454.7"/>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="642.2" y1="384.9" x2="651.5" y2="375.7"/>
      </g>
    </g>
  </g>
  <g class="bike">
  <g id="postcard_2_" display="inline">
    <path fill="#537EAD" d="M1141.1,1036.9H889.6c-9,0-16.3-7.3-16.3-16.3V712c0-9,7.3-16.3,16.3-16.3h251.5c9,0,16.3,7.3,16.3,16.3    v308.5C1157.4,1029.6,1150.1,1036.9,1141.1,1036.9z"/>
    <rect x="890" y="711.2" fill="#FFFFFF" stroke="#000000" stroke-width="8" width="247.7" height="307.6"/>
    <g>
      
        <line fill="none" stroke="#383838" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1059.5" y1="760.8" x2="1012.2" y2="760.8"/>
      
        <line fill="none" stroke="#9D9DA0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="778.3" x2="1109.4" y2="778.3"/>
      
        <line fill="none" stroke="#9D9DA0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="796.5" x2="1109.4" y2="796.5"/>
      
        <line fill="none" stroke="#383838" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="835.4" x2="1076.9" y2="835.4"/>
      
        <line fill="none" stroke="#9D9DA0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="852.5" x2="1109.4" y2="852.5"/>
      
        <line fill="none" stroke="#383838" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="890.4" x2="1050.3" y2="890.4"/>
      
        <line fill="none" stroke="#9D9DA0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="907.8" x2="1109.4" y2="907.8"/>
      
        <line fill="none" stroke="#383838" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="944.9" x2="1091.1" y2="944.9"/>
      
        <line fill="none" stroke="#9D9DA0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="963.1" x2="1109.4" y2="963.1"/>
      
        <line fill="none" stroke="#9D9DA0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="980.5" x2="1109.4" y2="980.5"/>
    </g>
    <rect x="893.7" y="715.4" fill="#E5E5E5" width="9.8" height="299.4"/>
    <rect x="893.7" y="715.4" fill="#E5E5E5" width="9.8" height="299.4"/>
  </g>
  <g display="inline">
    <polygon fill="#35AA65" points="947.3,802.5 934.1,784.1 940,779.8 948.2,791.3 975,764.4 980.2,769.6   "/>
  </g>
  <g display="inline">
    <polygon fill="#35AA65" points="947.3,872.3 934.1,853.9 940,849.6 948.2,861 975,834.2 980.2,839.4   "/>
  </g>
  <g display="inline">
    <polygon fill="#35AA65" points="947.3,926.8 934.1,908.4 940,904.1 948.2,915.5 975,888.7 980.2,893.9   "/>
  </g>
  <g display="inline">
    <polygon fill="#35AA65" points="947.3,981.3 934.1,962.9 940,958.6 948.2,970 975,943.2 980.2,948.4   "/>
  </g>
  <path display="inline" fill="#FCD060" stroke="#000000" stroke-width="8" d="M1031.2,687.2c-0.3-9.4-7.9-16.9-17.3-16.9   c-9.4,0-17.1,7.5-17.3,16.9h-51.1v43.3h136.8v-43.3H1031.2z M1013.9,691.3c-2.5,0-4.6-2-4.6-4.6c0-2.5,2-4.6,4.6-4.6s4.6,2,4.6,4.6   C1018.5,689.2,1016.4,691.3,1013.9,691.3z"/>
</g>
  <g class="bike_bg">
  <g id="postcard_2_" display="inline">
    <path fill="#537EAD" d="M1141.1,1036.9H889.6c-9,0-16.3-7.3-16.3-16.3V712c0-9,7.3-16.3,16.3-16.3h251.5c9,0,16.3,7.3,16.3,16.3    v308.5C1157.4,1029.6,1150.1,1036.9,1141.1,1036.9z"/>
    <rect x="890" y="711.2" fill="#FFFFFF" stroke="#000000" stroke-width="8" width="247.7" height="307.6"/>
    <g>
      
        <line fill="none" stroke="#383838" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1059.5" y1="760.8" x2="1012.2" y2="760.8"/>
      
        <line fill="none" stroke="#9D9DA0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="778.3" x2="1109.4" y2="778.3"/>
      
        <line fill="none" stroke="#9D9DA0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="796.5" x2="1109.4" y2="796.5"/>
      
        <line fill="none" stroke="#383838" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="835.4" x2="1076.9" y2="835.4"/>
      
        <line fill="none" stroke="#9D9DA0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="852.5" x2="1109.4" y2="852.5"/>
      
        <line fill="none" stroke="#383838" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="890.4" x2="1050.3" y2="890.4"/>
      
        <line fill="none" stroke="#9D9DA0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="907.8" x2="1109.4" y2="907.8"/>
      
        <line fill="none" stroke="#383838" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="944.9" x2="1091.1" y2="944.9"/>
      
        <line fill="none" stroke="#9D9DA0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="963.1" x2="1109.4" y2="963.1"/>
      
        <line fill="none" stroke="#9D9DA0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" x1="1012.2" y1="980.5" x2="1109.4" y2="980.5"/>
    </g>
    <rect x="893.7" y="715.4" fill="#E5E5E5" width="9.8" height="299.4"/>
    <rect x="893.7" y="715.4" fill="#E5E5E5" width="9.8" height="299.4"/>
  </g>
  <g display="inline">
    <polygon fill="#35AA65" points="947.3,802.5 934.1,784.1 940,779.8 948.2,791.3 975,764.4 980.2,769.6   "/>
  </g>
  <g display="inline">
    <polygon fill="#35AA65" points="947.3,872.3 934.1,853.9 940,849.6 948.2,861 975,834.2 980.2,839.4   "/>
  </g>
  <g display="inline">
    <polygon fill="#35AA65" points="947.3,926.8 934.1,908.4 940,904.1 948.2,915.5 975,888.7 980.2,893.9   "/>
  </g>
  <g display="inline">
    <polygon fill="#35AA65" points="947.3,981.3 934.1,962.9 940,958.6 948.2,970 975,943.2 980.2,948.4   "/>
  </g>
  <path display="inline" fill="#FCD060" stroke="#000000" stroke-width="8" d="M1031.2,687.2c-0.3-9.4-7.9-16.9-17.3-16.9   c-9.4,0-17.1,7.5-17.3,16.9h-51.1v43.3h136.8v-43.3H1031.2z M1013.9,691.3c-2.5,0-4.6-2-4.6-4.6c0-2.5,2-4.6,4.6-4.6s4.6,2,4.6,4.6   C1018.5,689.2,1016.4,691.3,1013.9,691.3z"/>
</g>
  <g class="sub_two">
    <rect x="1216.2" y="256.6" display="inline" fill-rule="evenodd" clip-rule="evenodd" fill="#FFFFFF" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" width="111.6" height="127.2"/>
  <g display="inline">
    
      <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1240" y1="287.6" x2="1304" y2="287.6"/>
    
      <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1291.8" y1="326.2" x2="1252.2" y2="326.2"/>
    
      <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1240" y1="305.7" x2="1304" y2="305.7"/>
    
      <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1291.8" y1="343.3" x2="1252.2" y2="343.3"/>
  </g>
</g>
  <g display="inline" class="sub_one">
    
      <rect x="1139.2" y="300.7" fill-rule="evenodd" clip-rule="evenodd" fill="#FFFFFF" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" width="111.6" height="127.2"/>
    <g>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1195.1" y1="300.7" x2="1195.1" y2="364.3"/>
      <g>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1195.1" y1="311.4" x2="1205.5" y2="311.4"/>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1184.6" y1="320.8" x2="1195.1" y2="320.8"/>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1195.1" y1="330.4" x2="1205.5" y2="330.4"/>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1184.6" y1="339.4" x2="1195.1" y2="339.4"/>
      </g>
      <g>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1195.1" y1="347.8" x2="1205.5" y2="347.8"/>
        
          <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1184.6" y1="357.2" x2="1195.1" y2="357.2"/>
      </g>
      
        <path fill-rule="evenodd" clip-rule="evenodd" fill="#FFFFFF" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M1196.4,388.4h-2.8c-3.4,0-6.1-2.8-6.1-6.1v-8.7c0-3.4,2.8-6.1,6.1-6.1h2.8c3.4,0,6.1,2.8,6.1,6.1v8.7     C1202.6,385.6,1199.8,388.4,1196.4,388.4z"/>
    </g>
  </g>
</g>
    </svg>
  </body>
</html>`

const slide3 = `<!Doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <title>HomePage</title>
    <style>
          
      body {
        background-color: rgba(243, 242, 242, 1);
        margin: 0;
        padding: 0 0 0 0;
        overflow: hidden;
      }

      svg {
        /*width: ` + (Platform.OS == 'ios' ? ((height < 600) ? '100%' : '150%') : '100%') + `;*/
        width: 100%;
        left: -70
      }

      @keyframes offset {

        100% {

          stroke-dashoffset: 0;
        }
      }

      .outer_line {

        stroke-dasharray: 2500;
        stroke-dashoffset: 2500;
        animation: offset .6s ease-out forwards;
      }

      @keyframes fade_in {

        100% {

          opacity: 1;
        }
      }

      .main {

        opacity: 0;
        animation: fade_in .6s ease-out forwards;
      }

      .bike path, .bike polygon, .bike line, .bike polyline, .bike circle, .bike rect {

          fill: transparent;
          stroke-dasharray: 1400;
          stroke-dashoffset: 1400;
          animation: offset .8s .6s linear forwards;
      }

      .bike_bg {

          opacity: 0;
          animation: fade_in .8s 1.4s ease-out forwards;
      }

      @keyframes pop_up {

        30% {

          transform: scale(1.1);
        }

        40% {

          transform: scale(.9);
        }

        50% {

          transform: scale(1.05);
        }

        60% {

          transform: scale(.95);
        }

        70% {

          transform: scale(1.025);
        }

        80% {

          transform: scale(.975);
        }

        90% {

          transform: scale(1.0125);
        }

        100% {

          transform: scale(1);
        }
      }

      .sub_one {

        transform-origin: 50% 50%;
        transform: scale(0);
        animation: pop_up .5s 1.45s ease-out forwards;
      }

      .sub_two {

        transform-origin: 50% 50%;
        transform: scale(0);
        animation: pop_up .5s 1.5s ease-out forwards;
      }

      .stars polygon:nth-of-type(1) {

          opacity: 0;
        animation: fade_in .5s 1.6s linear forwards;
      }

      .stars polygon:nth-of-type(2) {

          opacity: 0;
        animation: fade_in .5s 1.7s linear forwards;
      }

      .stars polygon:nth-of-type(3) {

          opacity: 0;
        animation: fade_in .5s 1.8s linear forwards;
      }

      .stars polygon:nth-of-type(4) {

          opacity: 0;
        animation: fade_in .5s 1.9s linear forwards;
      }

      .stars polygon:nth-of-type(5) {

          opacity: 0;
        animation: fade_in .5s 2s linear forwards;
      }

      .stars polygon:nth-of-type(6) {

          opacity: 0;
        animation: fade_in .5s 2.1s linear forwards;
      }

      .stars polygon:nth-of-type(7) {

          opacity: 0;
        animation: fade_in .5s 2.2s linear forwards;
      }

      .stars polygon:nth-of-type(8) {

          opacity: 0;
        animation: fade_in .5s 2.3s linear forwards;
      }

      .first {

          opacity: 0;
        animation: fade_in .5s 2.5s linear forwards;
      }
    </style>
  </head>

  <body scroll='no'>
    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 1824 1228" enable-background="new 0 0 1824 1228" xml:space="preserve">
       <g xmlns="http://www.w3.org/2000/svg" id="Reward_Points_1_">
        <g class="first">
  <g display="inline">
    <polygon fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" points="597.7,997.1 1048.3,997.1     1008.4,1022.8 557.8,1022.8   "/>
    <polygon fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" points="454,993.4 545.7,993.4 505.8,1019.2     414.1,1019.2   "/>
    <polygon fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" points="421.5,931.3 872.1,931.3 832.2,957     381.6,957   "/>
    <polygon fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" points="619.4,877.2 776.2,877.2 736.3,903     579.5,903   "/>
    <polygon fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" points="327.1,877.2 572.3,877.2 532.4,903     287.2,903   "/>
  </g>
  <g display="inline">
    <polygon fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" points="1607.4,688.6 1752.5,688.6     1712.7,714.3 1567.5,714.3   "/>
    <polygon fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" points="1245.1,634.3 1695.7,634.3     1655.8,660.1 1205.3,660.1   "/>
    <polygon fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" points="1511.9,587.6 1668.7,587.6     1628.8,613.3 1472,613.3   "/>
    <polygon fill="#F7FCFC" stroke="#EBECEE" stroke-width="8" stroke-miterlimit="10" points="1359.6,688.6 1567.5,688.6     1527.7,714.3 1319.8,714.3   "/>
  </g>
</g>
  <g id="Circle_2_" display="inline" class="main">
    <defs>
      <ellipse id="SVGID_5_" cx="1010.5" cy="681.7" rx="392.7" ry="393"/>
    </defs>
    <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_5_" overflow="visible" fill="#F0F0EF"/>
    <clipPath id="SVGID_41_">
      <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_5_" overflow="visible"/>
    </clipPath>
    <polygon clip-path="url(#SVGID_41_)" fill="#AFAEAE" points="617.4,870.4 800.9,741.5 1223,741.5 1406.7,915.3 1145.7,1094.4     833.7,1086.5   "/>
    <path clip-path="url(#SVGID_41_)" fill="#D4D6D7" d="M800.9,741.5V613.2c0-6.6,5.4-12,12-12h116.7c6.6,0,12,5.4,12,12v128.3H800.9    z"/>
    <path clip-path="url(#SVGID_41_)" fill="#D4D6D7" d="M1082.7,741.5v-98.2c0-6.6,5.4-12,12-12H1211c6.6,0,12,5.4,12,12v98.2H1082.7    z"/>
    <path clip-path="url(#SVGID_41_)" fill="#CECECE" d="M948.1,740.4V563.5c0-6.6,5.4-12,12-12h103.8c6.6,0,12,5.4,12,12v176.8H948.1    z"/>
    <g clip-path="url(#SVGID_41_)">
      <rect x="939.8" y="590.6" fill="none" width="140.7" height="207.5"/>
      <text transform="matrix(1 0 0 1 993.46 633.2665)" fill="#AFAEAE" font-family="'MyriadPro-Bold'" font-size="60.0905">1</text>
    </g>
    <g clip-path="url(#SVGID_41_)">
      <rect x="800" y="637.1" fill="none" width="140.7" height="187.5"/>
      <text transform="matrix(1 0 0 1 853.6729 679.7479)" fill="#AFAEAE" font-family="'MyriadPro-Bold'" font-size="60.0905">2</text>
    </g>
    <g clip-path="url(#SVGID_41_)">
      <rect x="1082.7" y="661.7" fill="none" width="140.7" height="152.2"/>
      <text transform="matrix(1 0 0 1 1136.3379 704.3651)" fill="#AFAEAE" font-family="'MyriadPro-Bold'" font-size="60.0905">3</text>
    </g>
    <polygon clip-path="url(#SVGID_41_)" fill="#EBEDF1" points="708.5,859 762.7,859 762.7,405.9 931.8,315.5 1103,315.5 1210.4,385     1259.2,421.7 1259.2,850.8 1377.5,860.6 1443.9,477.5 1200.2,281.8 959.6,218 646.2,291.8 588.3,568.9   "/>
    <polygon clip-path="url(#SVGID_41_)" fill="#F9FAFC" points="651.2,909.1 716.2,909.1 716.2,364.7 918.9,256.1 1124.2,256.1     1253,339.7 1311.6,383.7 1311.6,899.3 1453.5,911 1533,450.8 1240.8,215.6 952.3,139 576.5,227.6 507,560.6   "/>
    <g clip-path="url(#SVGID_41_)">
      <g>
        <g>
          <path fill="#F9FAFC" d="M1388.6,349.6V414c0,42.3-41.5,76.6-92.7,76.6c-51.2,0-92.7-34.3-92.7-76.6c0,42.3-41.5,76.6-92.7,76.6       s-92.7-34.3-92.7-76.6c0,42.3-41.5,76.6-92.7,76.6c-51.2,0-92.7-34.3-92.7-76.6c0,42.3-41.5,76.6-92.7,76.6       c-51.2,0-92.7-34.3-92.7-76.6v-64.4l167.9-194l199.9-42.9l185.2,53.6L1388.6,349.6z"/>
        </g>
      </g>
    </g>
    <use class="outer_line" xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#SVGID_5_" overflow="visible" fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10"/>
  </g>
  <g id="Stars_2_" display="inline" class="stars">
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="1409.9,195 1412.2,198.8 1416.2,197     1413.3,200.3 1416.3,203.6 1412.2,201.9 1410,205.7 1410.4,201.3 1406.1,200.4 1410.4,199.4   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="1334.9,128.3 1337.2,132.1 1341.2,130.3     1338.3,133.6 1341.3,136.9 1337.2,135.2 1335,139 1335.4,134.6 1331.1,133.7 1335.4,132.7   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="418.8,290.9 421.1,294.7 425.1,292.9     422.2,296.2 425.2,299.5 421.1,297.8 418.9,301.6 419.3,297.2 415,296.3 419.3,295.3   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="1500.7,404.9 1503,408.7 1507,406.9     1504.1,410.2 1507.1,413.5 1503,411.7 1500.8,415.6 1501.2,411.2 1496.9,410.3 1501.2,409.3   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="519.8,384.8 522,388.6 526.1,386.8     523.1,390.1 526.1,393.4 522,391.7 519.8,395.5 520.2,391.1 515.9,390.2 520.2,389.2   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="1198.9,156.3 1201.2,160.1 1205.2,158.3     1202.3,161.6 1205.3,164.9 1201.2,163.2 1199,167 1199.4,162.6 1195.1,161.7 1199.4,160.7   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="568.6,237.3 570.8,241.1 574.9,239.3     572,242.6 574.9,245.9 570.9,244.2 568.7,248 569.1,243.6 564.7,242.7 569,241.7   "/>
    <polygon fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" points="417.8,484.9 420.1,488.7 424.1,486.9     421.2,490.2 424.2,493.5 420.1,491.8 417.9,495.6 418.3,491.2 414,490.3 418.3,489.3   "/>
  </g>
  <g display="inline" class="bike">
    <rect x="911" y="870.4" fill="#E2EDF7" width="203.7" height="96.8"/>
    <polygon fill="#CFDBE2" points="1114.7,870.4 1081,967.3 1114.7,967.3   "/>
    
      <line fill="none" stroke="#CFDBE2" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="948.4" y1="902.9" x2="1074.3" y2="902.9"/>
    
      <line fill="none" stroke="#CFDBE2" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="966.5" y1="934.6" x2="1057.4" y2="934.6"/>
    <rect x="869.5" y="967.3" fill="#EDF4F7" width="284" height="46.9"/>
    
      <rect x="911" y="870.4" fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" width="203.7" height="96.8"/>
    <polygon fill="#DDE5E8" points="1153.5,967.3 1120.7,1014.1 1153.5,1014.1   "/>
    
      <rect x="869.5" y="967.3" fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" width="284" height="46.9"/>
    <g id="Logo_1_">
      <path fill-rule="evenodd" clip-rule="evenodd" fill="#FFFFFF" d="M1061,733.4c0,34.3-28.5,62.2-63.7,62.2     c-35.2,0-63.7-27.9-63.7-62.2c0-34.4,28.5-62.2,63.7-62.2C1032.5,671.2,1061,699.1,1061,733.4"/>
      
        <path fill-rule="evenodd" clip-rule="evenodd" fill="#000008" stroke="#000008" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M1134.4,731.7l-208-120.8l63.4,56.2c-0.8,0-1.7,0-2.5,0c-36,0-65.1,29.2-65.1,65.3c0,36.1,29.2,65.3,65.1,65.3     c2.3,0,4.5-0.1,6.7-0.4l-65.7,59.4L1134.4,731.7z M938.9,732.4c0-33.6,27.1-60.8,60.6-60.8c33.5,0,60.6,27.2,60.6,60.8     c0,33.6-27.2,60.8-60.6,60.8C966.1,793.2,938.9,766,938.9,732.4"/>
      <path fill-rule="evenodd" clip-rule="evenodd" fill="#000008" d="M1020.7,707.6h-56.4l-4.4,14.8h10.4l-6.8,22.1h-6.7l-5.1,14.8     h63.3c15.1,0,33.2-4.3,37.1-23.6C1054.8,722.1,1050.3,707.6,1020.7,707.6 M1019.8,736.2c-1.8,4.2-8.6,8.2-15,8.2h-10.6l7.2-22.1     h13.2C1020.1,722.8,1022.4,729,1019.8,736.2"/>
    </g>
    
      <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1010.1" y1="869.1" x2="1010.1" y2="801.9"/>
    <polygon fill="#FFE000" points="905.8,853.8 914.1,868.9 929.2,877.2 914.1,885.5 905.8,900.7 897.5,885.5 882.3,877.2     897.5,868.9   "/>
    <polygon fill="#FFE000" points="878.4,806.3 881.7,816.5 890,823.3 879.8,826.6 873,834.8 869.7,824.7 861.5,817.9 871.6,814.6       "/>
    <path opacity="0.17" fill="#FFFFFF" d="M926.5,609.9l194.1,121.8h14.2c0.5,0,0.6-0.6,0.2-0.9L926.5,609.9z"/>
  </g>
  <g display="inline" class="bike_bg">
    <rect x="911" y="870.4" fill="#E2EDF7" width="203.7" height="96.8"/>
    <polygon fill="#CFDBE2" points="1114.7,870.4 1081,967.3 1114.7,967.3   "/>
    
      <line fill="none" stroke="#CFDBE2" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="948.4" y1="902.9" x2="1074.3" y2="902.9"/>
    
      <line fill="none" stroke="#CFDBE2" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="966.5" y1="934.6" x2="1057.4" y2="934.6"/>
    <rect x="869.5" y="967.3" fill="#EDF4F7" width="284" height="46.9"/>
    
      <rect x="911" y="870.4" fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" width="203.7" height="96.8"/>
    <polygon fill="#DDE5E8" points="1153.5,967.3 1120.7,1014.1 1153.5,1014.1   "/>
    
      <rect x="869.5" y="967.3" fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" width="284" height="46.9"/>
    <g id="Logo_1_">
      <path fill-rule="evenodd" clip-rule="evenodd" fill="#FFFFFF" d="M1061,733.4c0,34.3-28.5,62.2-63.7,62.2     c-35.2,0-63.7-27.9-63.7-62.2c0-34.4,28.5-62.2,63.7-62.2C1032.5,671.2,1061,699.1,1061,733.4"/>
      
        <path fill-rule="evenodd" clip-rule="evenodd" fill="#000008" stroke="#000008" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M1134.4,731.7l-208-120.8l63.4,56.2c-0.8,0-1.7,0-2.5,0c-36,0-65.1,29.2-65.1,65.3c0,36.1,29.2,65.3,65.1,65.3     c2.3,0,4.5-0.1,6.7-0.4l-65.7,59.4L1134.4,731.7z M938.9,732.4c0-33.6,27.1-60.8,60.6-60.8c33.5,0,60.6,27.2,60.6,60.8     c0,33.6-27.2,60.8-60.6,60.8C966.1,793.2,938.9,766,938.9,732.4"/>
      <path fill-rule="evenodd" clip-rule="evenodd" fill="#000008" d="M1020.7,707.6h-56.4l-4.4,14.8h10.4l-6.8,22.1h-6.7l-5.1,14.8     h63.3c15.1,0,33.2-4.3,37.1-23.6C1054.8,722.1,1050.3,707.6,1020.7,707.6 M1019.8,736.2c-1.8,4.2-8.6,8.2-15,8.2h-10.6l7.2-22.1     h13.2C1020.1,722.8,1022.4,729,1019.8,736.2"/>
    </g>
    
      <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1010.1" y1="869.1" x2="1010.1" y2="801.9"/>
    <polygon fill="#FFE000" points="905.8,853.8 914.1,868.9 929.2,877.2 914.1,885.5 905.8,900.7 897.5,885.5 882.3,877.2     897.5,868.9   "/>
    <polygon fill="#FFE000" points="878.4,806.3 881.7,816.5 890,823.3 879.8,826.6 873,834.8 869.7,824.7 861.5,817.9 871.6,814.6       "/>
    <path opacity="0.17" fill="#FFFFFF" d="M926.5,609.9l194.1,121.8h14.2c0.5,0,0.6-0.6,0.2-0.9L926.5,609.9z"/>
  </g>
  <g display="inline" class="sub_two">
     <g id="Icon_Circle_2_" display="inline">
    <ellipse fill="#FFFFFF" stroke="#000000" stroke-width="8" stroke-miterlimit="10" cx="666.5" cy="395.1" rx="98.8" ry="98.9"/>
  </g>
    <g>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="644.2" y1="418.7" x2="690.2" y2="418.7"/>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="650.8" y1="430.3" x2="684" y2="430.3"/>
      <g>
        
          <rect x="630.6" y="406.9" fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" width="74.3" height="35.3"/>
        
          <rect x="615.4" y="442.2" fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" width="103.7" height="17.1"/>
      </g>
    </g>
    <line fill="none" stroke="#000000" stroke-width="8" stroke-miterlimit="10" x1="666.7" y1="408.2" x2="666.7" y2="379.9"/>
    <g id="Logo_2_">
      <path fill-rule="evenodd" clip-rule="evenodd" fill="#FFFFFF" d="M684.6,355.2c0,12.5-10.3,22.6-23.1,22.6     c-12.8,0-23.1-10.1-23.1-22.6c0-12.5,10.3-22.6,23.1-22.6C674.2,332.6,684.6,342.7,684.6,355.2"/>
      
        <path fill-rule="evenodd" clip-rule="evenodd" fill="#000008" stroke="#000000" stroke-linecap="round" stroke-linejoin="round" d="     M711.2,354.6l-75.4-43.8l23,20.4c-0.3,0-0.6,0-0.9,0c-13,0-23.6,10.6-23.6,23.7c0,13.1,10.6,23.7,23.6,23.7c0.8,0,1.6,0,2.4-0.1     l-23.8,21.5L711.2,354.6z M640.3,354.8c0-12.2,9.8-22.1,22-22.1c12.1,0,22,9.9,22,22.1c0,12.2-9.9,22-22,22     C650.1,376.9,640.3,367,640.3,354.8"/>
      <path fill-rule="evenodd" clip-rule="evenodd" fill="#000008" d="M669.9,345.8h-20.5l-1.6,5.4h3.8l-2.5,8h-2.4l-1.9,5.4h23     c5.5,0,12-1.6,13.5-8.6C682.3,351.1,680.7,345.8,669.9,345.8 M669.6,356.2c-0.6,1.5-3.1,3-5.4,3h-3.8l2.6-8h4.8     C669.7,351.3,670.6,353.6,669.6,356.2"/>
    </g>
  </g>
  <g display="inline" class="sub_one">
    <g>
      
        <path fill="#FFFFFF" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="     M1359.6,414h-112.2c-6.6,0-12-5.4-12-12v-62.3c0-6.6,5.4-12,12-12h112.2c6.6,0,12,5.4,12,12V402     C1371.6,408.6,1366.2,414,1359.6,414z"/>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1258.2" y1="357.2" x2="1348.8" y2="357.2"/>
      
        <line fill="none" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" x1="1278.4" y1="376.9" x2="1328.6" y2="376.9"/>
    </g>
    <g>
      <g>
        
          <path fill="#FFFFFF" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="      M1283.5,455.7l-24.9-12.7c-1.1-0.6-2.3-0.3-3.1,0.6l-18.1,21.3c-1.8,2.2-5,0.3-5.3-3.1l-8.7-133.2c-0.1-1.9,0.8-3.5,2.3-3.8      l14.8-3c1.4-0.3,3,0.8,3.6,2.6l43.2,126.3C1288.3,454,1286,457,1283.5,455.7z"/>
        
          <path fill="#FFFFFF" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="      M1163.8,455.7l24.9-12.7c1.1-0.6,2.3-0.3,3.1,0.6l18.1,21.3c1.8,2.2,5,0.3,5.3-3.1l8.7-133.2c0.1-1.9-0.8-3.5-2.3-3.8l-14.8-3      c-1.4-0.3-3,0.8-3.6,2.6l-43.2,126.3C1159,454,1161.3,457,1163.8,455.7z"/>
        
          <path fill="#FFFFFF" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" d="      M1274.2,356.8L1274.2,356.8c-15.1-1.1-27.9,11.1-27.5,26.3v0c0.1,3-3.6,4.4-5.5,2.1v0c-9.9-11.5-27.6-11.9-38-0.9v0      c-2,2.2-5.7,0.6-5.4-2.4v0c1.1-15.1-11.1-27.9-26.3-27.5h0c-3,0.1-4.4-3.6-2.1-5.5l0,0c11.5-9.9,11.9-27.6,0.9-38v0      c-2.2-2-0.6-5.7,2.4-5.4l0,0c15.1,1.1,27.9-11.1,27.5-26.3v0c-0.1-3,3.6-4.4,5.5-2.1v0c9.9,11.5,27.6,11.9,38,0.9l0,0      c2-2.2,5.7-0.6,5.4,2.4v0c-1.1,15.1,11.1,27.9,26.3,27.5l0,0c3-0.1,4.4,3.6,2.1,5.5l0,0c-11.5,9.9-11.9,27.6-0.9,38v0      C1278.7,353.4,1277.1,357,1274.2,356.8z"/>
      </g>
      
        <circle fill="#FFFFFF" stroke="#000000" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" cx="1223.4" cy="331" r="26.2"/>
    </g>
  </g>
</g>
    </svg>
  </body>
</html>`