/* RHI UX Core 1.6.7 */
// RHI UX Core 1.6.7 — build-time presentation primitives only.
// No domain semantics or Home Assistant contract/entity knowledge belongs here.
const RHI_UX_CORE_VERSION = "1.6.7";
const RHI_UX_COMPANY_LOGO_SVG = "<svg viewBox=\"75 116 1624 688\" role=\"img\" aria-labelledby=\"title desc\">\n<title id=\"title\">Robotix.be</title>\n<desc id=\"desc\">DomotiX · Network · Security</desc>\n<path fill=\"#0B4C86\" fill-rule=\"evenodd\" d=\"M536,549 L516,554 L512,556 L501,558 L497,560 L497,609 L512,608 L513,607 L525,606 L537,603 L537,551ZM1698,698 L1696,696 L1692,695 L1678,695 L1677,694 L1658,694 L1657,693 L1638,693 L1637,692 L1618,692 L1617,691 L1573,690 L1572,689 L1552,689 L1551,688 L1524,688 L1523,687 L1494,687 L1493,686 L1447,685 L1446,684 L1441,684 L1440,683 L1441,682 L1440,679 L1440,636 L1419,633 L1418,632 L1397,630 L1396,629 L1381,628 L1380,627 L1364,625 L1362,623 L1362,542 L1360,539 L1334,531 L1327,530 L1313,525 L1310,525 L1293,519 L1262,511 L1255,508 L1245,506 L1211,495 L1201,493 L1175,484 L1172,484 L1148,476 L1145,476 L1122,468 L1115,467 L1092,459 L1085,458 L1076,454 L1059,450 L1049,446 L1036,443 L1033,441 L1030,441 L1013,435 L1006,434 L997,430 L987,428 L964,420 L957,419 L944,414 L941,414 L928,409 L925,409 L909,403 L906,403 L890,397 L887,397 L867,404 L857,406 L848,410 L832,414 L819,419 L809,421 L784,430 L781,430 L771,434 L761,436 L752,440 L749,440 L721,450 L714,451 L683,462 L680,462 L639,476 L623,480 L620,482 L614,483 L601,488 L598,488 L595,490 L583,493 L573,497 L563,496 L562,495 L554,495 L547,499 L538,508 L343,571 L342,572 L342,638 L338,640 L332,640 L321,643 L315,643 L314,644 L309,644 L301,646 L300,648 L300,683 L296,685 L252,686 L251,687 L231,687 L230,688 L210,688 L209,689 L191,689 L190,690 L170,690 L169,691 L152,691 L151,692 L135,692 L134,693 L82,695 L81,696 L77,696 L76,700 L78,701 L121,701 L122,702 L299,704 L300,705 L300,729 L302,732 L306,733 L315,733 L316,734 L334,735 L335,736 L360,738 L361,739 L371,739 L372,740 L380,740 L381,741 L400,742 L401,743 L408,743 L409,744 L417,744 L418,745 L427,745 L428,746 L436,746 L437,747 L453,748 L454,749 L472,750 L473,751 L489,752 L490,753 L514,755 L515,756 L522,756 L523,757 L558,760 L559,761 L591,764 L599,766 L607,766 L608,767 L625,768 L632,770 L657,772 L665,774 L691,776 L692,777 L698,777 L706,779 L713,779 L714,780 L721,780 L729,782 L752,784 L753,785 L765,786 L766,787 L781,788 L789,790 L812,792 L813,793 L819,793 L820,794 L826,794 L827,795 L833,795 L841,797 L848,797 L849,798 L855,798 L856,799 L862,799 L870,801 L884,802 L885,801 L906,799 L907,798 L913,798 L914,797 L920,797 L921,796 L927,796 L928,795 L934,795 L935,794 L941,794 L942,793 L948,793 L949,792 L955,792 L956,791 L962,791 L970,789 L985,788 L986,787 L992,787 L999,785 L1006,785 L1007,784 L1035,781 L1036,780 L1042,780 L1050,778 L1057,778 L1058,777 L1065,777 L1066,776 L1072,776 L1080,774 L1103,772 L1104,771 L1112,771 L1113,770 L1127,769 L1128,768 L1149,766 L1150,765 L1157,765 L1165,763 L1173,763 L1174,762 L1190,761 L1191,760 L1205,759 L1213,757 L1223,757 L1224,756 L1256,753 L1257,752 L1264,752 L1265,751 L1272,751 L1273,750 L1316,746 L1324,744 L1332,744 L1333,743 L1341,743 L1342,742 L1350,742 L1351,741 L1359,741 L1360,740 L1369,740 L1370,739 L1378,739 L1379,738 L1387,738 L1388,737 L1398,737 L1399,736 L1416,735 L1417,734 L1424,734 L1425,733 L1434,733 L1440,731 L1440,708 L1441,707 L1440,706 L1442,704 L1513,704 L1514,703 L1524,703 L1527,704 L1528,703 L1657,702 L1658,701 L1695,701ZM1408,720 L1404,722 L1400,721 L1400,652 L1399,651 L1384,649 L1383,648 L1377,648 L1376,647 L1369,647 L1368,646 L1349,644 L1349,726 L1348,727 L1341,727 L1340,728 L1333,728 L1332,729 L1314,730 L1313,729 L1313,640 L1307,638 L1278,635 L1277,634 L1271,634 L1263,632 L1224,628 L1224,738 L1222,740 L1189,743 L1188,744 L1180,744 L1179,745 L1171,745 L1170,746 L1163,746 L1162,747 L1139,749 L1138,750 L1131,750 L1130,751 L1122,751 L1121,752 L1114,752 L1113,753 L1096,754 L1095,753 L1095,611 L1071,608 L1070,607 L1048,605 L1047,604 L1040,604 L1039,603 L1033,603 L1032,602 L1026,602 L1025,601 L1019,601 L1011,599 L1003,599 L995,597 L972,595 L971,594 L959,593 L958,592 L954,592 L953,593 L953,772 L951,774 L937,775 L936,776 L908,779 L900,781 L893,781 L885,783 L877,783 L876,782 L862,781 L861,780 L855,780 L847,778 L840,778 L839,777 L817,775 L816,774 L807,774 L806,773 L800,773 L799,772 L793,772 L785,770 L778,770 L777,769 L770,769 L769,768 L762,768 L761,767 L739,765 L738,764 L730,764 L729,763 L729,606 L714,607 L706,609 L676,612 L675,613 L661,614 L660,615 L646,616 L645,617 L631,618 L630,619 L623,619 L622,620 L622,750 L621,751 L588,748 L587,747 L571,746 L570,745 L562,745 L561,744 L552,744 L551,743 L544,743 L537,741 L537,631 L536,630 L507,633 L506,634 L500,634 L499,635 L485,636 L484,637 L476,638 L476,735 L475,736 L466,736 L465,735 L465,644 L464,643 L464,639 L402,648 L402,729 L401,730 L364,727 L361,725 L361,661 L364,659 L370,659 L371,658 L377,658 L378,657 L394,655 L395,654 L395,650 L394,649 L362,653 L361,654 L355,654 L354,655 L340,656 L339,657 L327,658 L326,659 L318,659 L317,660 L313,660 L312,659 L312,655 L322,652 L342,650 L355,647 L393,643 L406,640 L413,640 L414,639 L420,639 L421,638 L434,637 L435,636 L441,636 L449,634 L456,634 L457,633 L463,633 L471,631 L479,631 L480,630 L492,629 L493,628 L509,627 L510,626 L530,624 L536,622 L552,621 L553,620 L576,618 L583,616 L607,614 L608,613 L615,613 L616,612 L624,612 L632,610 L640,610 L648,608 L671,606 L672,605 L701,602 L702,601 L709,601 L710,600 L716,600 L717,599 L723,599 L731,597 L739,597 L747,595 L755,595 L762,593 L770,593 L771,592 L792,590 L800,588 L832,585 L833,584 L861,581 L862,580 L879,579 L880,578 L887,578 L888,577 L898,577 L906,579 L915,579 L916,580 L923,580 L924,581 L956,584 L963,586 L979,587 L986,589 L1002,590 L1003,591 L1031,594 L1039,596 L1046,596 L1054,598 L1062,598 L1063,599 L1069,599 L1076,601 L1083,601 L1084,602 L1090,602 L1098,604 L1106,604 L1107,605 L1113,605 L1114,606 L1120,606 L1121,607 L1127,607 L1135,609 L1143,609 L1144,610 L1166,612 L1167,613 L1181,614 L1189,616 L1197,616 L1198,617 L1210,618 L1211,619 L1218,619 L1219,620 L1233,621 L1234,622 L1242,622 L1243,623 L1272,626 L1273,627 L1279,627 L1287,629 L1312,631 L1313,632 L1319,632 L1320,633 L1339,635 L1340,636 L1347,636 L1354,638 L1362,638 L1363,639 L1369,639 L1376,641 L1404,644 L1408,646ZM885,440 L886,441 L886,560 L883,562 L875,562 L869,564 L861,564 L853,566 L846,566 L845,567 L817,570 L816,569 L816,460 L819,458 L822,458 L826,456 L829,456 L833,454 L836,454 L840,452 L843,452 L847,450 L858,448 L875,442ZM1339,551 L1339,612 L1338,613 L1338,620 L1337,621 L1332,620 L1330,617 L1330,589 L1331,588 L1331,578 L1330,577 L1331,559 L1330,558 L1330,554 L1316,549 L1283,541 L1276,538 L1269,537 L1251,531 L1248,531 L1248,606 L1246,608 L1238,608 L1237,607 L1230,607 L1222,605 L1215,605 L1214,604 L1208,604 L1207,603 L1201,603 L1200,602 L1194,602 L1193,601 L1187,601 L1186,600 L1180,600 L1172,598 L1149,596 L1142,594 L1135,594 L1128,592 L1086,587 L1085,586 L1066,584 L1065,583 L1058,583 L1057,582 L1035,580 L1034,579 L1021,578 L1020,577 L1014,577 L1013,576 L1007,576 L999,574 L992,574 L991,573 L985,573 L977,571 L963,570 L959,568 L959,524 L958,523 L958,509 L959,508 L959,455 L958,454 L958,448 L955,448 L941,443 L920,438 L891,429 L885,429 L860,437 L843,441 L823,448 L820,448 L813,451 L799,454 L786,459 L779,460 L766,465 L749,469 L743,472 L743,579 L741,581 L709,585 L708,586 L702,586 L701,587 L695,587 L694,588 L688,588 L687,589 L666,591 L665,592 L657,592 L656,593 L650,593 L649,594 L643,594 L635,596 L620,597 L612,599 L604,599 L603,598 L603,583 L602,582 L602,578 L603,577 L603,546 L602,545 L603,543 L603,523 L602,522 L602,513 L600,513 L556,527 L553,527 L543,531 L526,535 L488,548 L485,548 L482,550 L482,564 L480,566 L444,575 L440,577 L429,579 L425,581 L421,581 L414,584 L411,584 L395,589 L395,625 L396,626 L404,624 L416,623 L417,622 L423,622 L424,621 L451,618 L458,616 L464,616 L470,614 L478,614 L479,613 L489,612 L490,611 L490,556 L493,554 L522,547 L543,540 L545,547 L545,599 L544,600 L545,607 L543,609 L525,611 L518,613 L504,614 L503,615 L497,615 L496,616 L477,618 L476,619 L464,620 L463,621 L456,621 L455,622 L429,625 L428,626 L422,626 L421,627 L389,631 L388,632 L376,633 L375,634 L369,634 L362,636 L358,635 L358,583 L360,581 L372,578 L391,571 L394,571 L429,559 L432,559 L435,557 L444,555 L466,547 L469,547 L491,539 L494,539 L506,534 L509,534 L542,523 L545,523 L551,520 L564,517 L577,512 L580,512 L587,509 L590,509 L597,506 L610,503 L616,500 L636,495 L665,485 L679,482 L689,478 L692,478 L728,466 L735,465 L778,451 L785,450 L798,445 L818,440 L828,436 L848,431 L861,426 L870,424 L873,422 L884,420 L887,418 L913,426 L916,426 L926,430 L933,431 L936,433 L957,438 L999,451 L1006,452 L1023,458 L1030,459 L1033,461 L1065,469 L1085,476 L1092,477 L1099,480 L1120,485 L1130,489 L1141,491 L1147,494 L1182,503 L1212,513 L1231,517 L1265,528 L1268,528 L1272,530 L1303,538 L1309,541 L1316,542 L1326,546 L1336,548ZM1248,241 L1248,281 L1249,282 L1295,282 L1296,281 L1296,241 L1295,240 L1249,240ZM1493,178 L1490,184 L1487,195 L1487,246 L1488,247 L1489,255 L1493,263 L1498,270 L1503,274 L1515,280 L1523,282 L1533,282 L1534,283 L1640,282 L1641,280 L1641,250 L1640,246 L1549,246 L1546,245 L1541,240 L1540,237 L1541,234 L1639,234 L1641,226 L1641,198 L1640,197 L1640,191 L1635,178 L1625,167 L1618,163 L1602,159 L1526,159 L1525,160 L1517,161 L1505,166ZM1540,201 L1548,193 L1581,193 L1584,194 L1589,199 L1590,206 L1589,207 L1582,207 L1581,208 L1545,208 L1540,206ZM998,159 L995,161 L995,281 L996,282 L1049,282 L1049,160 L1048,159ZM1059,159 L1059,162 L1114,221 L1105,232 L1062,276 L1059,280 L1059,282 L1126,282 L1150,257 L1160,266 L1174,282 L1241,282 L1241,280 L1190,226 L1187,221 L1243,163 L1244,161 L1243,159 L1178,159 L1151,187 L1125,159 L1119,159 L1118,158 L1117,159ZM865,177 L852,165 L842,161 L834,160 L833,159 L819,159 L818,158 L815,159 L749,159 L748,160 L740,161 L728,166 L715,179 L712,185 L709,196 L709,245 L713,258 L718,266 L725,273 L737,279 L749,282 L831,282 L832,281 L841,280 L853,275 L866,262 L870,254 L872,246 L873,203 L872,202 L871,190ZM765,202 L770,198 L775,196 L805,196 L806,197 L810,197 L816,202 L819,211 L819,231 L816,239 L813,242 L804,245 L777,245 L768,242 L763,236 L763,230 L762,229 L762,211ZM514,177 L508,170 L499,164 L482,159 L456,159 L455,158 L446,158 L445,159 L392,159 L375,164 L365,171 L359,178 L353,193 L353,199 L352,200 L352,240 L353,241 L354,252 L358,261 L372,275 L385,280 L395,281 L396,282 L476,282 L477,281 L483,281 L491,279 L505,272 L513,264 L517,257 L520,248 L520,242 L521,241 L521,197 L520,196 L519,188ZM408,204 L414,198 L420,196 L450,196 L457,198 L463,204 L465,209 L465,232 L463,237 L457,243 L449,245 L422,245 L414,243 L409,239 L406,231 L406,210ZM894,134 L894,158 L893,159 L877,159 L876,160 L876,196 L893,196 L894,197 L894,247 L895,248 L896,257 L901,268 L911,277 L924,282 L929,282 L930,283 L965,283 L966,282 L980,281 L982,279 L982,245 L981,244 L959,245 L954,243 L951,240 L949,234 L949,197 L950,196 L979,196 L979,160 L978,159 L950,159 L949,158 L949,122 L948,121 L924,127 L920,127 L912,130 L899,132ZM134,122 L134,281 L135,282 L191,282 L192,281 L192,230 L193,229 L223,229 L272,282 L345,282 L343,277 L338,273 L295,227 L312,223 L323,217 L333,206 L336,199 L338,191 L338,155 L336,147 L332,139 L324,130 L315,125 L306,122 L289,121 L288,120 L137,120ZM192,163 L193,162 L266,162 L271,164 L275,168 L277,173 L277,178 L275,183 L271,187 L266,189 L193,189 L192,188ZM1311,117 L1310,118 L1310,260 L1311,261 L1310,263 L1310,280 L1311,282 L1358,282 L1362,272 L1372,279 L1383,282 L1435,282 L1448,279 L1458,274 L1467,265 L1471,258 L1474,247 L1474,240 L1475,239 L1474,193 L1471,183 L1465,173 L1458,167 L1451,163 L1435,159 L1390,159 L1375,163 L1366,169 L1365,168 L1365,118 L1364,117ZM1366,200 L1373,196 L1407,196 L1413,198 L1418,203 L1420,209 L1420,232 L1419,233 L1419,237 L1415,242 L1407,245 L1373,245 L1368,243 L1365,239 L1365,202ZM995,118 L995,151 L1049,151 L1049,117 L996,117ZM533,118 L533,281 L534,282 L582,282 L583,276 L585,272 L591,277 L597,280 L605,281 L606,282 L658,282 L674,278 L684,272 L690,266 L697,251 L698,239 L699,238 L699,229 L698,228 L698,193 L697,192 L697,188 L692,177 L684,168 L673,162 L661,159 L613,159 L600,162 L589,169 L588,168 L588,118 L587,117 L534,117ZM593,197 L596,196 L630,196 L638,199 L643,206 L643,234 L641,239 L638,242 L629,245 L598,245 L591,243 L588,239 L588,203Z\"/>\n<path fill=\"#5B95C8\" fill-rule=\"evenodd\" d=\"M1143,328 L1137,334 L1136,337 L1137,342 L1140,346 L1144,348 L1150,348 L1156,343 L1157,340 L1156,333 L1150,328ZM594,328 L588,334 L588,341 L593,347 L601,348 L607,344 L609,338 L608,334 L602,328ZM1591,313 L1590,314 L1609,341 L1609,360 L1617,360 L1618,359 L1618,341 L1635,317 L1636,313 L1635,312 L1628,312 L1614,331 L1612,330 L1605,319 L1599,312 L1598,313ZM1539,312 L1537,314 L1538,321 L1551,321 L1552,322 L1552,358 L1553,360 L1561,360 L1562,359 L1562,322 L1563,321 L1576,321 L1577,320 L1577,313 L1576,312ZM1519,312 L1512,313 L1512,360 L1520,360 L1521,358 L1521,314ZM1453,312 L1452,313 L1452,360 L1460,360 L1461,359 L1461,343 L1462,342 L1469,342 L1483,360 L1492,360 L1493,359 L1481,343 L1482,341 L1487,339 L1490,336 L1492,331 L1492,324 L1489,318 L1484,314 L1477,312ZM1461,322 L1462,321 L1478,321 L1482,324 L1483,329 L1478,334 L1462,334 L1461,333ZM1391,313 L1391,347 L1394,354 L1398,358 L1405,361 L1418,361 L1424,359 L1428,356 L1432,348 L1432,313 L1431,312 L1425,312 L1423,314 L1423,346 L1419,351 L1414,353 L1408,353 L1402,349 L1400,344 L1400,313 L1399,312ZM1273,313 L1273,359 L1274,360 L1308,360 L1308,352 L1283,352 L1282,351 L1282,341 L1283,340 L1305,340 L1306,339 L1306,332 L1283,332 L1282,331 L1282,322 L1283,321 L1306,321 L1308,319 L1308,314 L1306,312 L1275,312ZM1040,313 L1040,359 L1041,360 L1048,360 L1049,359 L1049,345 L1054,341 L1071,360 L1082,360 L1081,357 L1061,335 L1081,313 L1079,312 L1071,312 L1051,331 L1049,330 L1049,313 L1048,312ZM982,312 L981,313 L981,325 L980,326 L980,345 L981,346 L981,356 L980,358 L981,360 L989,360 L990,343 L991,342 L992,343 L993,342 L998,343 L1012,360 L1021,360 L1020,356 L1010,343 L1011,341 L1017,338 L1020,333 L1021,326 L1019,320 L1013,314 L1006,312ZM989,325 L991,321 L1007,321 L1011,324 L1012,328 L1006,334 L991,334 L990,333ZM832,313 L834,322 L838,332 L838,335 L847,360 L854,360 L856,358 L865,330 L867,332 L876,359 L877,360 L884,360 L885,359 L899,315 L898,312 L891,312 L890,313 L885,327 L883,337 L880,343 L870,313 L863,312 L861,314 L854,337 L851,342 L848,336 L841,313 L839,312ZM781,312 L780,313 L780,320 L781,321 L794,321 L795,322 L795,358 L796,360 L804,360 L804,329 L805,328 L805,322 L806,321 L818,321 L820,319 L820,314 L818,312ZM731,312 L729,314 L729,355 L730,356 L730,360 L765,360 L765,353 L764,352 L740,352 L739,351 L739,341 L740,340 L762,340 L763,339 L763,333 L762,332 L740,332 L739,331 L739,322 L740,321 L763,321 L765,319 L764,313 L763,312ZM664,313 L664,359 L665,360 L672,360 L673,359 L673,330 L674,329 L698,360 L707,360 L707,313 L706,312 L698,313 L698,342 L697,343 L673,312 L666,312ZM493,312 L492,314 L508,336 L491,359 L492,360 L501,360 L510,348 L515,344 L527,360 L536,360 L537,358 L521,337 L521,334 L536,315 L536,313 L535,312 L527,312 L514,328 L501,312ZM466,312 L465,313 L465,359 L466,360 L474,360 L474,312ZM410,312 L409,313 L409,319 L413,321 L423,321 L424,322 L424,359 L425,360 L432,360 L433,359 L433,322 L435,320 L436,321 L448,320 L449,319 L449,314 L448,312ZM274,313 L274,323 L273,324 L273,358 L275,360 L282,360 L283,359 L283,336 L284,335 L288,341 L296,358 L302,358 L307,350 L311,340 L313,338 L313,336 L315,334 L316,335 L316,359 L317,360 L324,360 L325,359 L325,313 L324,312 L315,312 L303,338 L299,343 L283,312 L275,312ZM139,312 L138,313 L138,359 L139,360 L161,360 L162,359 L166,359 L172,356 L179,349 L182,343 L182,330 L179,322 L172,315 L164,312ZM148,320 L163,321 L170,326 L173,333 L173,338 L171,344 L165,350 L162,351 L148,351 L147,350 L147,321ZM1344,312 L1339,314 L1330,322 L1326,332 L1327,345 L1330,351 L1338,358 L1346,361 L1357,361 L1368,356 L1371,353 L1371,351 L1366,346 L1361,350 L1354,353 L1349,353 L1343,351 L1338,346 L1336,342 L1336,331 L1338,327 L1343,322 L1348,320 L1358,321 L1365,326 L1368,325 L1371,320 L1366,315 L1359,312 L1354,312 L1353,311ZM1237,311 L1224,313 L1220,315 L1215,322 L1215,330 L1221,337 L1230,340 L1239,341 L1244,345 L1244,348 L1240,352 L1237,353 L1230,353 L1223,350 L1220,347 L1218,347 L1214,352 L1214,354 L1227,361 L1243,360 L1247,358 L1251,354 L1253,350 L1253,341 L1247,335 L1243,333 L1227,330 L1224,327 L1224,324 L1229,320 L1237,320 L1244,323 L1246,325 L1249,323 L1251,318 L1249,316ZM929,312 L922,315 L913,325 L911,331 L911,342 L915,351 L920,356 L927,360 L931,361 L946,360 L952,357 L959,350 L962,344 L962,329 L961,326 L954,317 L947,313 L939,311ZM930,321 L933,320 L944,321 L950,326 L953,333 L952,343 L943,352 L939,353 L930,352 L923,346 L920,339 L921,330 L924,325ZM355,315 L350,320 L345,330 L346,345 L352,354 L360,359 L367,361 L379,360 L387,356 L393,350 L397,340 L397,332 L394,323 L385,314 L377,311 L364,311ZM361,322 L365,320 L376,320 L381,322 L385,326 L387,330 L387,341 L385,345 L380,350 L375,352 L366,352 L358,347 L355,342 L354,333 L357,326ZM215,313 L205,322 L202,329 L201,338 L204,348 L211,356 L219,360 L230,361 L242,357 L249,351 L253,342 L253,336 L254,335 L253,334 L253,328 L250,322 L243,315 L234,311 L221,311ZM218,322 L222,320 L233,320 L237,322 L242,327 L244,332 L244,339 L241,346 L237,350 L232,352 L223,352 L217,349 L213,345 L211,340 L211,332 L213,327Z\"/>\n</svg>";

function rhiUxEscape(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
}

function rhiUxDisplay(value, fallback = "—") {
  return value === undefined || value === null || value === "" ? fallback : String(value);
}

function rhiUxLocaleCandidates(locale = "en") {
  const normalized = String(locale || "en").trim().replace(/_/g, "-").toLowerCase();
  const base = normalized.split("-")[0] || "en";
  return [...new Set([normalized, base, "en"])];
}

function rhiUxTranslate(resources = {}, key = "", { locale = "en", params = {}, fallback = "" } = {}) {
  const wanted = String(key || "");
  let template = "";
  for (const candidate of rhiUxLocaleCandidates(locale)) {
    const row = resources?.[candidate];
    if (row && Object.prototype.hasOwnProperty.call(row, wanted)) {
      template = String(row[wanted] ?? "");
      break;
    }
  }
  if (!template) template = fallback || wanted;
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, name) => rhiUxEscape(rhiUxDisplay(params?.[name], "")));
}

function rhiUxFormatNumber(value, { locale = "en", maximumFractionDigits = 2, minimumFractionDigits = 0 } = {}) {
  if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value))) return "—";
  return new Intl.NumberFormat(locale, { maximumFractionDigits, minimumFractionDigits }).format(Number(value));
}

function rhiUxFormatCurrency(value, currency = "EUR", { locale = "en", maximumFractionDigits = 2 } = {}) {
  if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value))) return "—";
  return new Intl.NumberFormat(locale, { style:"currency", currency, maximumFractionDigits }).format(Number(value));
}

function rhiUxFormatPercent(value, { locale = "en", scale = 100, maximumFractionDigits = 1 } = {}) {
  if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value))) return "—";
  return new Intl.NumberFormat(locale, { style:"percent", maximumFractionDigits }).format(Number(value) / Number(scale || 100));
}

function rhiUxFormatDateTime(value, { locale = "en", dateStyle = "medium", timeStyle = "short" } = {}) {
  if (value === undefined || value === null || value === "") return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(locale, { dateStyle, timeStyle }).format(date);
}

function rhiUxStatusItem({ icon = "•", label = "", value = "—", detail = "" } = {}) {
  const iconMarkup = /^mdi:/.test(String(icon || "")) ? `<ha-icon icon="${rhiUxEscape(icon)}"></ha-icon>` : rhiUxEscape(icon);
  return `<div class="rhiUxStatusItem"><span class="rhiUxStatusIcon">${iconMarkup}</span><div class="rhiUxStatusCopy"><small>${rhiUxEscape(label)}</small><b>${rhiUxEscape(rhiUxDisplay(value))}</b>${detail ? `<em>${rhiUxEscape(detail)}</em>` : ""}</div></div>`;
}

function rhiUxStatusGrid(items = []) {
  return `<section class="rhiUxStatusGrid">${items.map(rhiUxStatusItem).join("")}</section>`;
}

function rhiUxPageHero({ eyebrow = "", title = "", description = "", image = "", imageAlt = "", imageFocal = null } = {}) {
  // The owning domain may provide the photographed scene's factual focal point;
  // Core alone owns the rendered crop, overlay and responsive Hero geometry.
  const point = imageFocal && Number.isFinite(imageFocal.x) && Number.isFinite(imageFocal.y)
    ? ` style="object-position:${Math.max(0, Math.min(100, imageFocal.x))}% ${Math.max(0, Math.min(100, imageFocal.y))}%"`
    : "";
  return `<section class="rhiUxPageHero"><div class="rhiUxPageHeroCopy">${eyebrow ? `<small>${rhiUxEscape(eyebrow)}</small>` : ""}<h2>${rhiUxEscape(title)}</h2>${description ? `<p>${rhiUxEscape(description)}</p>` : ""}</div>${image ? `<div class="rhiUxPageHeroArt"><img src="${rhiUxEscape(image)}" alt="${rhiUxEscape(imageAlt)}"${point}></div>` : ""}</section>`;
}

function rhiUxState({ state = "unavailable", title = "Unavailable", detail = "" } = {}) {
  return `<div class="rhiUxState" data-state="${rhiUxEscape(state)}"><b>${rhiUxEscape(title)}</b>${detail ? `<span>${rhiUxEscape(detail)}</span>` : ""}</div>`;
}

function rhiUxConclusion({ title = "", detail = "", label = "Conclusion" } = {}) {
  return `<section class="rhiUxConclusion"><div><small>${rhiUxEscape(label)}</small><h2>${rhiUxEscape(title)}</h2>${detail ? `<p>${rhiUxEscape(detail)}</p>` : ""}</div></section>`;
}

function rhiUxTechnicalFooter({ product = "", uxVersion = "", backendVersion = "", issue = "", severity = "" } = {}) {
  return `<footer class="rhiUxTechnicalFooter"><span>${rhiUxEscape(product)} UX ${rhiUxEscape(uxVersion)}</span><span>Backend ${rhiUxEscape(rhiUxDisplay(backendVersion,"Unknown"))}</span>${issue ? `<span data-severity="${rhiUxEscape(severity)}">${rhiUxEscape(issue)}</span>` : ""}</footer>`;
}

function rhiUxCompanyBrand({ ariaLabel = "Robotix.be — DomotiX · Network · Security" } = {}) {
  return `<span class="rhiUxCompanyLogo" role="img" aria-label="${rhiUxEscape(ariaLabel)}">${RHI_UX_COMPANY_LOGO_SVG}</span>`;
}

function rhiUxDomainShell({ product = "Home Intelligence", domain = "", modules = [], activeModule = "", activeItem = "", compact = false, brandHtml = rhiUxCompanyBrand() } = {}) {
  const selected = modules.find(row => String(row.id || "") === String(activeModule || "")) || modules[0] || { items:[] };
  const moduleButtons = modules.map(row => {
    const active = String(row.id || "") === String(selected.id || "");
    return `<button type="button" class="rhiUxModuleTab${active ? " active" : ""}" data-rhi-module="${rhiUxEscape(row.id || "")}"${row.target ? ` data-nav="${rhiUxEscape(row.target)}"` : ""}><span>${rhiUxEscape(row.label || row.id || "")}</span></button>`;
  }).join("");
  const itemButtons = (selected.items || []).map(row => {
    const active = String(row.id || "") === String(activeItem || "");
    return `<button type="button" class="rhiUxDomainTab${active ? " active" : ""}" data-rhi-item="${rhiUxEscape(row.id || "")}"${row.target ? ` data-nav="${rhiUxEscape(row.target)}"` : ""}><span>${rhiUxEscape(row.label || row.id || "")}</span></button>`;
  }).join("");
  if (compact) return `<header class="rhiUxCompactDomainShell"><div class="rhiUxCompactIdentity"><strong>${rhiUxEscape(domain)}</strong></div><nav class="rhiUxCompactDomainTabs" aria-label="${rhiUxEscape(domain)}">${itemButtons}</nav>${brandHtml ? `<div class="rhiUxCompanyBrand">${brandHtml}</div>` : ""}</header>`;
  return `<header class="rhiUxDomainShell"><div class="rhiUxProductArea"><div class="rhiUxDomainShellTop"><div class="rhiUxDomainIdentity"><span>${rhiUxEscape(product)}</span><strong>${rhiUxEscape(domain)}</strong></div><nav class="rhiUxModuleTabs" aria-label="Modules">${moduleButtons}</nav></div><div class="rhiUxDomainShellBottom"><nav class="rhiUxDomainTabs" aria-label="${rhiUxEscape(selected.label || domain || "Domain")} navigation">${itemButtons}</nav></div></div>${brandHtml ? `<div class="rhiUxCompanyBrand">${brandHtml}</div>` : ""}</header>`;
}


function rhiUxQuickActionBar({ label = "Quick actions", actions = [] } = {}) {
  const visibleActions = actions.filter(action => action?.visible !== false);
  if (!visibleActions.length) return "";
  return `<section class="rhiUxQuickActionBar" aria-label="${rhiUxEscape(label)}"><small>${rhiUxEscape(label)}</small><div class="rhiUxQuickActions">${visibleActions.map((action,index) => {
    const disabled = action.enabled === false || action.disabled === true;
    const reason = String(action.reason || "");
    return `<button type="button" class="rhiUxQuickAction${action.primary || index === 0 ? " primary" : ""}"${action.target ? ` data-nav="${rhiUxEscape(action.target)}"` : ""}${disabled ? " disabled" : ""}${reason ? ` title="${rhiUxEscape(reason)}"` : ""}>${action.icon ? `<ha-icon icon="${rhiUxEscape(action.icon)}"></ha-icon>` : ""}<span>${rhiUxEscape(action.label || "Open")}</span></button>`;
  }).join("")}</div></section>`;
}

function rhiUxContextBar({ label = "View", controls = [], controlsId = "" } = {}) {
  if (!Array.isArray(controls) || controls.length === 0) return "";
  const labelled = label ? `<small>${rhiUxEscape(label)}</small>` : "";
  const body = controls.filter(control => control?.visible !== false).map((control,index) => {
    const attrs = [];
    if (control.value !== undefined) attrs.push(`data-value="${rhiUxEscape(control.value)}"`);
    if (control.target) attrs.push(`data-nav="${rhiUxEscape(control.target)}"`);
    if (control.pressed !== undefined) attrs.push(`aria-pressed="${control.pressed ? "true" : "false"}"`);
    if (control.enabled === false || control.disabled) attrs.push("disabled");
    if (control.reason) attrs.push(`title="${rhiUxEscape(control.reason)}"`);
    const cls = `rhiUxContextControl${control.active || control.pressed ? " active" : ""}`;
    return `<button type="button" class="${cls}" ${attrs.join(" ")}>${rhiUxEscape(control.label || control.value || `Option ${index+1}`)}</button>`;
  }).join("");
  const idAttr = controlsId ? ` aria-controls="${rhiUxEscape(controlsId)}"` : "";
  return `<section class="rhiUxContextBar" aria-label="${rhiUxEscape(label || "View controls")}"${idAttr}>${labelled}<div class="rhiUxContextControls">${body}</div></section>`;
}


function rhiUxPageTemplate({ hero = "", status = "", actions = "", context = "", content = "", className = "" } = {}) {
  return `<main class="rhiUxPage rhiUxPageStack ${rhiUxEscape(className)}">${hero}${status}${actions}${context}<section class="rhiUxPageContent">${content}</section></main>`;
}


/* Shared presentation only. Domain adapters supply the factual values and safe actions. */
function rhiUxCompactAssetRow({
  name = "", visualHtml = "", context = "", power = "—", state = "",
  relationshipLabel = "", relationshipTarget = "", disclosureHtml = ""
} = {}) {
  const link = relationshipLabel && relationshipTarget
    ? `<button type="button" class="rhiUxAssetRelationshipLink" data-nav="${rhiUxEscape(relationshipTarget)}">${rhiUxEscape(relationshipLabel)}</button>`
    : (relationshipLabel ? `<span>${rhiUxEscape(relationshipLabel)}</span>` : "");
  return `<div class="rhiUxAssetRow">
    <div class="rhiUxAssetImage">${visualHtml}</div>
    <div class="rhiUxAssetRowIdentity"><strong class="rhiUxAssetName">${rhiUxEscape(name)}</strong>${context ? `<span class="rhiUxAssetContext">${rhiUxEscape(context)}</span>` : ""}${link ? `<div class="rhiUxAssetRowRelationship">${link}</div>` : ""}</div>
    <div class="rhiUxAssetLive"><strong class="rhiUxAssetPower">${rhiUxEscape(rhiUxDisplay(power))}</strong>${state ? `<span class="rhiUxAssetState">${rhiUxEscape(state)}</span>` : ""}</div>
    ${disclosureHtml ? `<div class="rhiUxAssetExpand">${disclosureHtml}</div>` : ""}
  </div>`;
}

function rhiUxAssetCardShell({ identity = "", facts = "", relationships = "", actions = "", details = "", feedback = "", className = "" } = {}) {
  const cls = ["rhiUxAssetCardShell", String(className || "").trim()].filter(Boolean).join(" ");
  const body = [
    identity ? `<div class="rhiUxAssetCardIdentity">${identity}</div>` : "",
    facts ? `<div class="rhiUxAssetCardFacts">${facts}</div>` : "",
    relationships ? `<div class="rhiUxAssetCardRelationships">${relationships}</div>` : "",
    actions ? `<div class="rhiUxAssetCardActions">${actions}</div>` : "",
    details ? `<div class="rhiUxAssetCardDetails">${details}</div>` : "",
    feedback ? `<div class="rhiUxAssetCardFeedback">${feedback}</div>` : ""
  ].join("");
  return `<article class="${rhiUxEscape(cls)}">${body}</article>`;
}

function rhiUxAssetIdentity({ eyebrow = "", title = "", subtitle = "", visual = "" } = {}) {
  return `<header class="rhiUxAssetIdentity">${visual ? `<div class="rhiUxAssetVisual">${visual}</div>` : ""}<div class="rhiUxAssetIdentityCopy">${eyebrow ? `<small>${rhiUxEscape(eyebrow)}</small>` : ""}<h2>${rhiUxEscape(title)}</h2>${subtitle ? `<p>${rhiUxEscape(subtitle)}</p>` : ""}</div></header>`;
}

function rhiUxAssetFactGrid(items = []) {
  return `<div class="rhiUxAssetFactGrid">${items.map(item => `<div class="rhiUxAssetFact"><small>${rhiUxEscape(item?.label || "")}</small><b>${rhiUxEscape(rhiUxDisplay(item?.value))}</b>${item?.detail ? `<span>${rhiUxEscape(item.detail)}</span>` : ""}</div>`).join("")}</div>`;
}

function rhiUxAssetRelationship({ label = "", value = "", detail = "", target = "" } = {}) {
  return `<div class="rhiUxAssetRelationship"><div><small>${rhiUxEscape(label)}</small><b>${rhiUxEscape(rhiUxDisplay(value))}</b>${detail ? `<span>${rhiUxEscape(detail)}</span>` : ""}</div>${target ? `<button type="button" data-nav="${rhiUxEscape(target)}">Open</button>` : ""}</div>`;
}

function rhiUxDomainIcon(domain = "") {
  return ({security:"mdi:shield-home-outline",comfort:"mdi:sofa-outline",climate:"mdi:thermometer",energy:"mdi:lightning-bolt-outline",mobility:"mdi:car-outline",wellness:"mdi:waves",multimedia:"mdi:television",appliances:"mdi:washing-machine",infrastructure:"mdi:lan",home:"mdi:home-outline"})[String(domain)] || "mdi:shape-outline";
}

function rhiUxAssetDisclosure({ title = "Details", summary = "", content = "", open = false, icon = "", subtitle = "", value = "", severity = "" } = {}) {
  if (icon) return `<details class="rhiUxAssetDisclosure rhiUxDomainDisclosure"${open ? " open" : ""}><summary><ha-icon icon="${rhiUxEscape(icon)}"></ha-icon><span class="rhiUxDomainDisclosureIdentity"><strong>${rhiUxEscape(title)}</strong>${subtitle ? `<small>${rhiUxEscape(subtitle)}</small>` : ""}</span>${value !== "" ? `<span class="rhiUxDomainDisclosureValue" data-severity="${rhiUxEscape(severity)}">${rhiUxEscape(value)}</span>` : ""}<ha-icon class="rhiUxDomainDisclosureChevron" icon="mdi:chevron-right"></ha-icon></summary><div>${content}</div></details>`;
  const detail = summary === undefined || summary === null || summary === "" ? "" : ` · ${rhiUxEscape(summary)}`;
  return `<details class="rhiUxAssetDisclosure"${open ? " open" : ""}><summary>${rhiUxEscape(title)}${detail}</summary><div>${content}</div></details>`;
}

function rhiUxWriteFeedback({ state = "idle", message = "" } = {}) {
  if (!message) return "";
  return `<div class="rhiUxWriteFeedback" data-state="${rhiUxEscape(state)}" role="status">${rhiUxEscape(message)}</div>`;
}




const RHI_UX_NAVIGATION_STORAGE_KEY = "rhi.navigation.registry.v1";

function rhiUxReadNavigationRegistry(storage = globalThis?.localStorage) {
  try {
    const raw = storage?.getItem?.(RHI_UX_NAVIGATION_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (_) {
    return {};
  }
}

function rhiUxRegisterDomainNavigation({ domain = "", assetDetailTemplate = "" } = {}, storage = globalThis?.localStorage) {
  const key = String(domain || "").trim();
  const template = String(assetDetailTemplate || "").trim();
  if (!/^[a-z0-9][a-z0-9_-]*$/.test(key)) return false;
  if (!template || !template.includes("{asset_id}")) return false;
  if (/^https?:\/\//i.test(template)) return false;
  try {
    const registry = rhiUxReadNavigationRegistry(storage);
    registry[key] = { asset_detail_template:template };
    storage?.setItem?.(RHI_UX_NAVIGATION_STORAGE_KEY, JSON.stringify(registry));
    return true;
  } catch (_) {
    return false;
  }
}

function rhiUxResolveDomainAssetNavigation(domain = "", assetId = "", storage = globalThis?.localStorage) {
  const key = String(domain || "").trim();
  const id = String(assetId || "").trim();
  if (!key || !id) return "";
  const row = rhiUxReadNavigationRegistry(storage)[key];
  const template = String(row?.asset_detail_template || "");
  if (!template.includes("{asset_id}")) return "";
  return template.replaceAll("{asset_id}", encodeURIComponent(id));
}


function rhiUxVisualPickerStyles() {
  return `
.rhiUxVisualPickerBackdrop{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.44);display:grid;place-items:center;padding:20px}
.rhiUxVisualPickerPanel{width:min(920px,94vw);max-height:min(82vh,760px);overflow:hidden;background:#fff;border:1px solid var(--rhi-color-line,#e5ebf3);border-radius:20px;box-shadow:0 30px 80px rgba(15,23,42,.24);padding:16px;box-sizing:border-box;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto auto;gap:10px}
.rhiUxVisualPickerHead{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;min-height:0}
.rhiUxVisualPickerHead small{font-size:var(--rhi-font-label);font-weight:800;letter-spacing:.12em;color:#64748b}.rhiUxVisualPickerHead h3{margin:2px 0 0;font-size:20px}.rhiUxVisualPickerHead p{margin:3px 0 0;font-size:11px;color:#64748b}
.rhiUxVisualPickerFilters{display:flex;gap:6px;flex-wrap:wrap;margin:0;min-height:0}
.rhiUxVisualPickerFilters button{border:1px solid #dbe3ee;background:#fff;border-radius:999px;padding:5px 10px;font-size:11px;font-weight:700;cursor:pointer}.rhiUxVisualPickerFilters button.selected{border-color:#93c5fd;background:#eff6ff;color:#1d4ed8}
.rhiUxVisualChoiceGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:142px;gap:8px;margin:0;overflow-y:auto;overscroll-behavior:contain;padding:2px 3px 4px 1px;align-content:start}
.rhiUxVisualChoice{height:142px;min-height:142px;max-height:142px;display:grid;grid-template-rows:86px minmax(0,1fr);gap:6px;align-items:stretch;text-align:left;border:1px solid #e2e8f0;background:#fff;border-radius:12px;padding:8px;cursor:pointer;overflow:hidden}.rhiUxVisualChoice:hover{border-color:#93c5fd;background:#f8fbff}.rhiUxVisualChoice.selected{border-color:#2563eb;box-shadow:0 0 0 2px rgba(37,99,235,.12);background:#f8fbff}
.rhiUxVisualChoiceImage{width:100%;height:86px;min-width:0;min-height:86px;max-width:none;max-height:86px;display:grid;place-items:center;overflow:hidden}.rhiUxVisualChoiceImage img{display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:100%;max-height:100%;object-fit:contain;object-position:center}
.rhiUxVisualChoiceCopy{min-width:0;align-self:end}.rhiUxVisualChoiceCopy small,.rhiUxVisualChoiceCopy b,.rhiUxVisualChoiceCopy em{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rhiUxVisualChoiceCopy small{font-size:var(--rhi-font-label);color:#64748b;text-transform:uppercase}.rhiUxVisualChoiceCopy b{font-size:12px;margin-top:1px}.rhiUxVisualChoiceCopy em{font-size:var(--rhi-font-small);color:#64748b;font-style:normal;margin-top:1px}
.rhiUxVisualPickerRefine{display:grid;grid-template-columns:repeat(4,minmax(120px,1fr));gap:8px;margin:0}.rhiUxVisualPickerRefine label span{display:block;font-size:var(--rhi-font-label);color:#64748b;margin-bottom:3px}.rhiUxVisualPickerRefine select{width:100%;height:34px;border:1px solid #dbe3ee;border-radius:8px;background:#fff;padding:0 8px}
.rhiUxVisualPickerFooter{display:flex;align-items:center;gap:8px;margin:0;padding-top:9px;border-top:1px solid #edf1f6}.rhiUxVisualPickerSpacer{flex:1}.rhiUxVisualPickerFooter button{height:34px;border:1px solid #dbe3ee;border-radius:9px;background:#fff;padding:0 12px;font-size:var(--rhi-font-small);font-weight:700}.rhiUxVisualPickerFooter button.primary{background:#0b65ea;color:#fff;border-color:#0b65ea}.rhiUxVisualPickerFooter button:disabled{opacity:.45}
@media(max-width:900px){.rhiUxVisualChoiceGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.rhiUxVisualPickerBackdrop{padding:8px}.rhiUxVisualPickerPanel{width:96vw;max-height:88vh;padding:12px}.rhiUxVisualChoiceGrid{grid-template-columns:1fr;grid-auto-rows:116px}.rhiUxVisualChoice{height:116px;min-height:116px;max-height:116px;grid-template-columns:94px minmax(0,1fr);grid-template-rows:1fr}.rhiUxVisualChoiceImage{width:94px;height:86px;min-width:94px;max-width:94px}.rhiUxVisualChoiceCopy{align-self:center}.rhiUxVisualPickerRefine{grid-template-columns:1fr 1fr}.rhiUxVisualPickerFooter{flex-wrap:wrap}}
`;
}

function rhiUxVisualPickerShell({
  eyebrow = "Appearance",
  title = "Choose appearance",
  description = "",
  filtersHtml = "",
  choicesHtml = "",
  refineHtml = "",
  selectedHtml = "",
  resetHtml = "",
  cancelHtml = "",
  saveHtml = "",
  modal = false,
  closeHtml = ""
} = {}) {
  const panel = `<section class="rhiUxVisualPickerPanel" role="${modal ? "dialog" : "region"}"${modal ? ' aria-modal="true"' : ""}>
    <header class="rhiUxVisualPickerHead"><div><small>${rhiUxEscape(eyebrow)}</small><h3>${rhiUxEscape(title)}</h3>${description ? `<p>${rhiUxEscape(description)}</p>` : ""}</div>${closeHtml}</header>
    ${filtersHtml ? `<div class="rhiUxVisualPickerFilters">${filtersHtml}</div>` : ""}
    <div class="rhiUxVisualChoiceGrid">${choicesHtml}</div>
    ${refineHtml ? `<div class="rhiUxVisualPickerRefine">${refineHtml}</div>` : ""}
    <footer class="rhiUxVisualPickerFooter">${resetHtml}<span class="rhiUxVisualPickerSpacer"></span>${selectedHtml}${cancelHtml}${saveHtml}</footer>
  </section>`;
  return modal ? `<div class="rhiUxVisualPickerBackdrop">${panel}</div>` : panel;
}


function rhiUxVisualFilterButtons({ values = [], active = "all", allLabel = "All", attribute = "data-rhi-visual-filter" } = {}) {
  const rows = [{ value:"all", label:allLabel }, ...values.map(value => typeof value === "object" ? value : { value, label:value })];
  return rows.map(row => { const value=String(row?.value ?? ""); const label=String(row?.label ?? value); const selected=value===String(active ?? "all"); return `<button type="button" class="${selected ? "selected" : ""}" ${rhiUxEscape(attribute)}="${rhiUxEscape(value)}" aria-pressed="${selected ? "true" : "false"}">${rhiUxEscape(label)}</button>`; }).join("");
}
function rhiUxVisualChoice({ id = "", image = "", imageAlt = "", eyebrow = "", label = "", detail = "", selected = false, imageStyle = "", attributes = {} } = {}) {
  const attrs=Object.entries(attributes || {}).filter(([key])=>/^data-[a-z0-9_-]+$/i.test(String(key))).map(([key,value])=>`${rhiUxEscape(key)}="${rhiUxEscape(value)}"`).join(" "); const style=imageStyle ? ` style="${rhiUxEscape(imageStyle)}"` : "";
  return `<button type="button" class="rhiUxVisualChoice${selected ? " selected" : ""}" data-rhi-visual-choice="${rhiUxEscape(id)}" ${attrs} aria-pressed="${selected ? "true" : "false"}><span class="rhiUxVisualChoiceImage">${image ? `<img src="${rhiUxEscape(image)}" alt="${rhiUxEscape(imageAlt)}"${style}>` : ""}</span><span class="rhiUxVisualChoiceCopy">${eyebrow ? `<small>${rhiUxEscape(eyebrow)}</small>` : ""}<b>${rhiUxEscape(label)}</b>${detail ? `<em>${rhiUxEscape(detail)}</em>` : ""}</span></button>`;
}
function rhiUxVisualSelect({ label = "", value = "", options = [], placeholder = "", disabled = false, attribute = "data-rhi-visual-select" } = {}) {
  const current=String(value ?? ""); const first=placeholder ? `<option value="" ${current ? "" : "selected"} disabled>${rhiUxEscape(placeholder)}</option>` : ""; const rows=options.map(row=>typeof row==="object" ? row : {value:row,label:row}).map(row=>`<option value="${rhiUxEscape(row.value)}" ${String(row.value)===current ? "selected" : ""}>${rhiUxEscape(row.label ?? row.value)}</option>`).join(""); return `<label><span>${rhiUxEscape(label)}</span><select ${rhiUxEscape(attribute)}="1" ${disabled ? "disabled" : ""}>${first}${rows}</select></label>`;
}

const RHI_BUNDLED_CORE_CSS="/* RHI UX Core 1.6.7 */\n:host,.rhi-ux-root{\n  --rhi-color-primary:#1467F5;\n  --rhi-color-primary-soft:#EAF3FF;\n  --rhi-color-text:#0F172A;\n  --rhi-color-muted:#64748B;\n  --rhi-color-muted-soft:#758399;\n  --rhi-color-line:#DCE5EF;\n  --rhi-color-line-soft:#EAF0F6;\n  --rhi-color-surface:#FFFFFF;\n  --rhi-color-surface-soft:#F8FAFC;\n  --rhi-color-ok:#22C55E;\n  --rhi-color-attention:#F59E0B;\n  --rhi-color-error:#B42318;\n  --rhi-color-unknown:#94A3B8;\n\n  --rhi-font-family:var(--ha-font-family-body,Roboto,Noto,sans-serif);\n  --rhi-font-family-mono:var(--ha-font-family-code,ui-monospace,SFMono-Regular,Menlo,Consolas,monospace);\n  --rhi-font-display:clamp(29px,2.55vw,42px);\n  --rhi-font-section:clamp(18px,1.4vw,22px);\n  --rhi-font-card:15px;\n  --rhi-font-body:12.5px;\n  --rhi-font-small:11px;\n  --rhi-font-label:10.5px;\n  --rhi-font-value:13px;\n  --rhi-font-diagnostic:10px;\n  --rhi-weight-regular:400;\n  --rhi-weight-medium:500;\n  --rhi-weight-strong:600;\n  --rhi-line-height-tight:1.15;\n  --rhi-line-height-body:1.42;\n\n  --rhi-space-1:4px;\n  --rhi-space-2:7px;\n  --rhi-space-3:10px;\n  --rhi-space-4:14px;\n  --rhi-space-5:18px;\n  --rhi-space-6:24px;\n  --rhi-radius-sm:9px;\n  --rhi-radius-md:12px;\n  --rhi-radius-lg:16px;\n  --rhi-radius-xl:20px;\n  --rhi-shadow-sm:0 4px 14px rgba(21,61,115,.025);\n  --rhi-shadow-md:0 7px 20px rgba(15,35,80,.035);\n  --rhi-page-max:1640px;\n  --rhi-page-pad-x:24px;\n  --rhi-page-pad-y:14px;\n  --rhi-control-h:38px;\n  --rhi-icon-action:18px;\n  --rhi-icon-status:24px;\n  --rhi-break-phone:430px;\n  --rhi-break-tablet:760px;\n  --rhi-break-desktop:1024px;\n  --rhi-domain-accent:var(--rhi-color-primary);\n\n  color:var(--rhi-color-text);\n  font-family:var(--rhi-font-family);\n  font-size:var(--rhi-font-body);\n  font-weight:var(--rhi-weight-regular);\n  line-height:var(--rhi-line-height-body);\n}\n\n.rhiUxDomainShell{\n  --rhi-nav-active-bg:var(--rhi-color-primary-soft);\n  --rhi-nav-active-border:#CFDEF1;\n  --rhi-nav-active-text:#0F4CA4;\n  position:relative;display:grid;grid-template-columns:minmax(0,1fr) clamp(190px,23%,280px);\n  width:100%;margin:0 0 12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-xl);\n  background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(249,251,254,.91));box-shadow:var(--rhi-shadow-md);overflow:hidden;\n}\n.rhiUxProductArea{min-width:0;overflow:hidden}\n.rhiUxDomainShellTop{min-height:68px;display:grid;grid-template-columns:minmax(168px,.52fr) minmax(0,1.48fr);align-items:center;gap:14px;padding:10px 22px 9px}\n.rhiUxDomainIdentity{display:grid;align-content:center;gap:2px;min-width:0;min-height:48px;padding:2px 0 0 4px}\n.rhiUxDomainIdentity span{font-size:13px;line-height:1.15;font-weight:var(--rhi-weight-regular);color:#58708F;white-space:nowrap}\n.rhiUxDomainIdentity strong{font-size:21px;line-height:1.03;letter-spacing:.045em;font-weight:var(--rhi-weight-strong);color:#0B467F;white-space:nowrap}\n.rhiUxModuleTabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;min-width:0}\n/* A one-module product has only perspective tabs; the extra module nav would duplicate it. */\n.rhiUxModuleTabs:has(>.rhiUxModuleTab:only-child){display:none}\n.rhiUxDomainShellTop:has(>.rhiUxModuleTabs>.rhiUxModuleTab:only-child){grid-template-columns:minmax(0,1fr)}\n.rhiUxModuleTab,.rhiUxDomainTab{appearance:none;border:0;background:transparent;font:inherit;color:#53647D;cursor:pointer;white-space:nowrap}\n.rhiUxModuleTab{min-height:40px;border-radius:12px;padding:8px;font-size:12px;font-weight:var(--rhi-weight-medium)}\n.rhiUxModuleTab.active{background:var(--rhi-nav-active-bg);color:var(--rhi-nav-active-text);box-shadow:inset 0 0 0 1px var(--rhi-nav-active-border),0 6px 16px rgba(15,23,42,.035)}\n.rhiUxDomainShellBottom{padding:5px 22px 7px;border-top:1px solid var(--rhi-color-line-soft);background:rgba(255,255,255,.52);min-height:46px;box-sizing:border-box}\n.rhiUxDomainTabs{display:flex;align-items:center;gap:10px;min-height:34px;overflow-x:auto;scrollbar-width:none}\n.rhiUxDomainTabs::-webkit-scrollbar{display:none}\n.rhiUxDomainTab{flex:0 0 auto;min-height:34px;border-radius:11px;padding:7px 12px;font-size:11.5px;font-weight:var(--rhi-weight-medium);color:#5F6D80}\n.rhiUxDomainTab.active{background:var(--rhi-nav-active-bg);color:var(--rhi-nav-active-text);box-shadow:inset 0 0 0 1px var(--rhi-nav-active-border)}\n.rhiUxCompanyBrand{min-width:0;border-left:1px solid var(--rhi-color-line-soft);display:grid;place-items:center;padding:10px 16px;background:linear-gradient(180deg,rgba(252,254,255,.78),rgba(247,250,253,.58))}\n.rhiUxCompanyLogo{display:block;width:min(100%,250px);max-height:116px;line-height:0;overflow:hidden}\n.rhiUxCompanyLogo svg{display:block;width:100%;height:auto;max-height:116px;object-fit:contain;object-position:center}\n\n/* Canonical page stack: visual order is invariant across domains. */\n.rhiUxPageStack{display:flex;flex-direction:column}\n.rhiUxPageStack>.rhiUxPageHero{order:1}\n.rhiUxPageStack>.rhiUxStatusGrid{order:2}\n.rhiUxPageStack>.rhiUxQuickActionBar{order:3}\n\n/* Canonical page hero: image is one background layer, never a split side panel. */\n.rhiUxPageHero{\n  position:relative;display:block;height:146px;min-height:146px;overflow:hidden;\n  border:0;border-radius:var(--rhi-radius-lg);background:#fff;box-shadow:none;margin:0;\n}\n.rhiUxPageHeroCopy{\n  position:relative;z-index:4;width:min(48%,650px);max-width:none;padding:20px 18px 18px 22px;box-sizing:border-box;\n}\n.rhiUxPageHeroCopy>small{display:none}\n.rhiUxPageHeroCopy h1,.rhiUxPageHeroCopy h2{\n  margin:4px 0 8px;font-size:var(--rhi-font-display);line-height:1.02;letter-spacing:-.038em;\n  color:#0B1739;font-weight:var(--rhi-weight-strong);\n}\n.rhiUxPageHeroCopy p{\n  margin:0;max-width:520px;font-size:clamp(12.5px,1.05vw,15px);line-height:var(--rhi-line-height-body);\n  color:#536781;font-weight:var(--rhi-weight-regular);\n}\n.rhiUxPageHeroArt{position:absolute;z-index:1;inset:0 0 0 28%;display:block;overflow:hidden;pointer-events:none}\n.rhiUxPageHeroArt:before{\n  content:\"\";display:block;position:absolute;z-index:2;inset:0;\n  background:linear-gradient(90deg,#fff 0%,rgba(255,255,255,.95) 8%,rgba(255,255,255,.62) 19%,rgba(255,255,255,.10) 38%,rgba(255,255,255,0) 57%);\n}\n.rhiUxPageHeroArt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 52%;transform:none}\n\n/* One canonical page status layer. */\n.rhiUxStatusGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:7px 0 0;padding:0;border:0;background:transparent;box-shadow:none}\n.rhiUxStatusItem{\n  min-width:0;min-height:68px;display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center;\n  padding:10px 12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:#fff;box-shadow:var(--rhi-shadow-md);\n}\n.rhiUxStatusIcon{width:36px;height:36px;border-radius:11px;display:flex;align-items:center;justify-content:center;background:#F0F5FC;color:#355D96;font-size:18px}\n.rhiUxStatusIcon ha-icon{--mdc-icon-size:var(--rhi-icon-status)}\n.rhiUxStatusCopy{min-width:0;display:block}\n.rhiUxStatusCopy small{display:block;margin:0 0 2px;color:#476487;font-size:var(--rhi-font-label);font-weight:var(--rhi-weight-medium);line-height:1.2}\n.rhiUxStatusCopy b{display:block;margin:0 0 2px;color:var(--rhi-color-text);font-size:clamp(14px,1.12vw,17px);font-weight:var(--rhi-weight-strong);line-height:1.12;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.rhiUxStatusCopy em{display:block;margin-top:2px;color:var(--rhi-color-muted);font-size:var(--rhi-font-small);font-style:normal;font-weight:var(--rhi-weight-regular);line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n\n/* Canonical page-level quick actions. */\n.rhiUxQuickActionBar,.rhiEnergyQuickActions,.rhi-top-actions{\n  min-height:48px;padding:5px 8px;margin:7px 0 0;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);\n  background:#fff;box-shadow:var(--rhi-shadow-sm);display:flex;align-items:center;gap:7px;flex-wrap:wrap;\n}\n.rhiUxQuickActionBar>small,.rhiEnergyQuickActions>small,.rhi-top-actions-title{\n  font-size:var(--rhi-font-label);letter-spacing:.10em;text-transform:uppercase;color:#476487;\n  font-weight:var(--rhi-weight-medium);margin-right:2px;white-space:nowrap;\n}\n.rhiUxQuickActions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0}\n.rhiUxQuickAction,.rhiUxQuickActionBar button,.rhiEnergyQuickActions .hiAction,.rhi-top-action{\n  height:36px;min-height:36px;border:1px solid #D6E0EB;border-radius:9px;background:#fff;color:#125DB7;\n  box-shadow:none;font:inherit;font-size:11.5px;font-weight:var(--rhi-weight-medium);padding:0 12px;\n  display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;white-space:nowrap;\n}\n.rhiUxQuickAction.primary,.rhiUxQuickActionBar button:first-of-type,.rhiEnergyQuickActions .hiAction:first-of-type,.rhi-top-action.primary{\n  background:var(--rhi-color-primary);border-color:var(--rhi-color-primary);color:#fff;\n}\n.rhiUxQuickAction:disabled,.rhiEnergyQuickActions .hiAction:disabled,.rhi-top-action:disabled{opacity:.46}\n\n/* Canonical body grammar. */\n.rhiUxDomainBody{font-family:var(--rhi-font-family);color:var(--rhi-color-text);font-size:var(--rhi-font-body);line-height:var(--rhi-line-height-body)}\n.rhiUxDomainBody button,.rhiUxDomainBody select,.rhiUxDomainBody input,.rhiUxDomainBody textarea{font-family:inherit}\n.rhiUxPanel,.rhiUxDomainBody .panel,.rhiUxDomainBody .info,.rhiUxDomainBody .summary,.rhiUxDomainBody .ov-panel{\n  border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-lg);background:var(--rhi-color-surface);box-shadow:var(--rhi-shadow-sm);\n}\n.rhiUxPanel{padding:14px 16px}\n.rhiUxDomainBody .panel h2,.rhiUxDomainBody .info h2,.rhiUxDomainBody .summary h2,.rhiUxDomainBody .ov-panel h2{\n  font-size:var(--rhi-font-section);font-weight:var(--rhi-weight-strong);line-height:var(--rhi-line-height-tight);letter-spacing:-.02em;color:var(--rhi-color-text);\n}\n.rhiUxDomainBody .panel h3,.rhiUxDomainBody .info h3,.rhiUxDomainBody .summary h3,.rhiUxDomainBody .ov-panel h3{\n  font-size:var(--rhi-font-card);font-weight:var(--rhi-weight-strong);line-height:1.2;color:var(--rhi-color-text);\n}\n.rhiUxDomainBody .panel p,.rhiUxDomainBody .info p,.rhiUxDomainBody .summary p,.rhiUxDomainBody .ov-panel p{\n  font-size:var(--rhi-font-body);font-weight:var(--rhi-weight-regular);line-height:var(--rhi-line-height-body);color:var(--rhi-color-muted);\n}\n.rhiUxDataList{display:grid;gap:6px}\n.rhiUxDataRow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;padding:9px 10px;border:1px solid var(--rhi-color-line-soft);border-radius:var(--rhi-radius-sm);background:var(--rhi-color-surface-soft)}\n.rhiUxState{display:grid;gap:4px;padding:14px 16px;border:1px dashed var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface-soft);color:var(--rhi-color-muted)}\n.rhiUxState b{color:var(--rhi-color-text);font-size:13px}\n.rhiUxState[data-state=\"attention\"]{border-color:#F6D48C;background:#FFFBEB}\n.rhiUxState[data-state=\"error\"]{border-color:#F1B8B4;background:#FFF7F7}\n.rhiUxConclusion{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px;margin:8px 0 0;padding:10px 12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:linear-gradient(135deg,rgba(255,255,255,.98),rgba(247,250,252,.96))}\n.rhiUxConclusion small{font-size:var(--rhi-font-label);letter-spacing:.1em;text-transform:uppercase;color:var(--rhi-color-muted)}\n.rhiUxConclusion h2{font-size:var(--rhi-font-card);line-height:1.2;margin:1px 0 2px}\n.rhiUxConclusion p{font-size:var(--rhi-font-small);line-height:1.3;margin:0;color:var(--rhi-color-muted)}\n.rhiUxTechnicalFooter{display:flex;justify-content:center;flex-wrap:wrap;gap:4px 9px;margin:6px 0 0;padding:3px 2px 0;border-top:1px solid rgba(148,163,184,.20);color:#94A3B8;font-size:9px;line-height:1.2}\n.rhiUxTechnicalFooter span+span:before{content:\"·\";margin-right:9px;color:#CBD5E1}\n.rhiUxTechnicalFooter [data-severity=\"warning\"]{color:#B7791F;font-weight:var(--rhi-weight-strong)}\n.rhiUxTechnicalFooter [data-severity=\"error\"]{color:var(--rhi-color-error);font-weight:var(--rhi-weight-strong)}\n\n@media(max-width:1180px){\n  :host,.rhi-ux-root{--rhi-page-pad-x:18px}\n  .rhiUxPageHero{height:140px;min-height:140px}\n  .rhiUxPageHeroCopy{width:51%;padding:18px 14px 16px 18px}\n  .rhiUxPageHeroArt{inset:0 0 0 30%}\n  .rhiUxStatusItem{grid-template-columns:40px minmax(0,1fr);padding:9px 10px;min-height:66px}\n  .rhiUxStatusIcon{width:37px;height:37px}\n}\n@media(max-width:760px){\n  :host,.rhi-ux-root{--rhi-page-pad-x:10px;--rhi-page-pad-y:9px;--rhi-font-body:12px;--rhi-font-small:10.75px}\n  .rhiUxDomainShell{grid-template-columns:1fr}.rhiUxCompanyBrand{display:none}.rhiUxDomainShellTop{grid-template-columns:1fr;padding:10px 12px}.rhiUxDomainIdentity{min-height:auto}.rhiUxDomainShellBottom{padding:7px 12px 9px}\n  .rhiUxPageHero{height:128px;min-height:128px;border-radius:14px}\n  .rhiUxPageHeroCopy{width:59%;padding:18px 9px 16px 13px}\n  .rhiUxPageHeroCopy h1,.rhiUxPageHeroCopy h2{font-size:27px;letter-spacing:-.032em}\n  .rhiUxPageHeroCopy p{font-size:11px;line-height:1.32;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n  .rhiUxPageHeroArt{inset:0 0 0 34%}\n  .rhiUxStatusGrid{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .rhiUxStatusItem{min-height:74px;grid-template-columns:34px minmax(0,1fr);gap:7px;padding:8px}\n  .rhiUxStatusIcon{width:32px;height:32px;border-radius:9px}.rhiUxStatusIcon ha-icon{--mdc-icon-size:20px}\n  .rhiUxQuickActionBar,.rhiEnergyQuickActions,.rhi-top-actions{overflow-x:auto;flex-wrap:nowrap}\n  .rhiUxQuickActionBar>small,.rhiEnergyQuickActions>small,.rhi-top-actions-title,.rhiUxQuickAction,.rhiUxQuickActionBar button,.rhiEnergyQuickActions .hiAction,.rhi-top-action{flex:0 0 auto}\n  .rhiUxConclusion{grid-template-columns:1fr}\n}\n@media(max-width:430px){\n  :host,.rhi-ux-root{--rhi-page-pad-x:8px;--rhi-page-pad-y:8px}\n  .rhiUxPageHero{height:118px;min-height:118px}\n  .rhiUxPageHeroCopy{width:64%;padding:16px 8px 14px 11px}\n  .rhiUxPageHeroCopy h1,.rhiUxPageHeroCopy h2{font-size:24px}\n  .rhiUxPageHeroCopy p{font-size:10.5px;-webkit-line-clamp:2}\n  .rhiUxPageHeroArt{inset:0 0 0 38%}\n  .rhiUxStatusGrid{grid-template-columns:1fr 1fr}\n}\n\n/* Optional body/section-scoped view and filter controls. */\n.rhiUxContextBar{\n  min-height:42px;padding:4px 7px;margin:0 0 8px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);\n  background:#fff;box-shadow:var(--rhi-shadow-sm);display:flex;align-items:center;gap:7px;flex-wrap:wrap;\n}\n.rhiUxContextBar>small{\n  font-size:var(--rhi-font-label);letter-spacing:.10em;text-transform:uppercase;color:#476487;font-weight:var(--rhi-weight-medium);white-space:nowrap;\n}\n.rhiUxContextControls{display:flex;align-items:center;gap:6px;flex-wrap:wrap}\n.rhiUxContextControl{\n  min-height:32px;border:1px solid #D6E0EB;border-radius:9px;background:#fff;color:#355D96;font:inherit;font-size:11.5px;font-weight:var(--rhi-weight-medium);padding:0 11px;cursor:pointer;white-space:nowrap;\n}\n.rhiUxContextControl.active,.rhiUxContextControl[aria-pressed=\"true\"]{background:var(--rhi-color-primary-soft);border-color:#CFDEF1;color:#0F4CA4}\n.rhiUxContextControl:disabled{opacity:.46}\n@media(max-width:760px){.rhiUxContextBar{overflow-x:auto;flex-wrap:nowrap}.rhiUxContextBar>small,.rhiUxContextControls,.rhiUxContextControl{flex:0 0 auto}}\n\n/* Canonical cross-domain appearance picker. Domains own catalogs and persistence. */\n.rhiUxVisualPickerBackdrop{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.44);display:grid;place-items:center;padding:20px}\n.rhiUxVisualPickerPanel{width:min(920px,94vw);max-height:min(82vh,760px);overflow:hidden;background:#fff;border:1px solid var(--rhi-color-line);border-radius:20px;box-shadow:0 30px 80px rgba(15,23,42,.24);padding:16px;box-sizing:border-box;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto auto;gap:10px}\n.rhiUxVisualPickerHead{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;min-height:0}\n.rhiUxVisualPickerHead small{font-size:var(--rhi-font-label);font-weight:800;letter-spacing:.12em;color:#64748b}.rhiUxVisualPickerHead h3{margin:2px 0 0;font-size:20px}.rhiUxVisualPickerHead p{margin:3px 0 0;font-size:11px;color:#64748b}\n.rhiUxVisualPickerFilters{display:flex;gap:6px;flex-wrap:wrap;margin:0;min-height:0}\n.rhiUxVisualPickerFilters button{border:1px solid #dbe3ee;background:#fff;border-radius:999px;padding:5px 10px;font-size:11px;font-weight:700;cursor:pointer}.rhiUxVisualPickerFilters button.selected{border-color:#93c5fd;background:#eff6ff;color:#1d4ed8}\n.rhiUxVisualChoiceGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:142px;gap:8px;margin:0;overflow-y:auto;overscroll-behavior:contain;padding:2px 3px 4px 1px;align-content:start}\n.rhiUxVisualChoice{height:142px;min-height:142px;max-height:142px;display:grid;grid-template-rows:86px minmax(0,1fr);gap:6px;align-items:stretch;text-align:left;border:1px solid #e2e8f0;background:#fff;border-radius:12px;padding:8px;cursor:pointer;overflow:hidden}.rhiUxVisualChoice:hover{border-color:#93c5fd;background:#f8fbff}.rhiUxVisualChoice.selected{border-color:#2563eb;box-shadow:0 0 0 2px rgba(37,99,235,.12);background:#f8fbff}\n.rhiUxVisualChoiceImage{width:100%;height:86px;min-width:0;min-height:86px;max-width:none;max-height:86px;display:grid;place-items:center;overflow:hidden}.rhiUxVisualChoiceImage img{display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:100%;max-height:100%;object-fit:contain;object-position:center}\n.rhiUxVisualChoiceCopy{min-width:0;align-self:end}.rhiUxVisualChoiceCopy small,.rhiUxVisualChoiceCopy b,.rhiUxVisualChoiceCopy em{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rhiUxVisualChoiceCopy small{font-size:var(--rhi-font-label);color:#64748b;text-transform:uppercase}.rhiUxVisualChoiceCopy b{font-size:12px;margin-top:1px}.rhiUxVisualChoiceCopy em{font-size:var(--rhi-font-small);color:#64748b;font-style:normal;margin-top:1px}\n.rhiUxVisualPickerRefine{display:grid;grid-template-columns:repeat(4,minmax(120px,1fr));gap:8px;margin:0}.rhiUxVisualPickerRefine label span{display:block;font-size:var(--rhi-font-label);color:#64748b;margin-bottom:3px}.rhiUxVisualPickerRefine select{width:100%;height:34px;border:1px solid #dbe3ee;border-radius:8px;background:#fff;padding:0 8px}\n.rhiUxVisualPickerFooter{display:flex;align-items:center;gap:8px;margin:0;padding-top:9px;border-top:1px solid #edf1f6}.rhiUxVisualPickerSpacer{flex:1}.rhiUxVisualPickerFooter button{height:34px;border:1px solid #dbe3ee;border-radius:9px;background:#fff;padding:0 12px;font-size:var(--rhi-font-small);font-weight:700}.rhiUxVisualPickerFooter button.primary{background:#0b65ea;color:#fff;border-color:#0b65ea}.rhiUxVisualPickerFooter button:disabled{opacity:.45}\n@media(max-width:900px){.rhiUxVisualChoiceGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:560px){.rhiUxVisualPickerBackdrop{padding:8px}.rhiUxVisualPickerPanel{width:96vw;max-height:88vh;padding:12px}.rhiUxVisualChoiceGrid{grid-template-columns:1fr;grid-auto-rows:116px}.rhiUxVisualChoice{height:116px;min-height:116px;max-height:116px;grid-template-columns:94px minmax(0,1fr);grid-template-rows:1fr}.rhiUxVisualChoiceImage{width:94px;height:86px;min-width:94px;max-width:94px}.rhiUxVisualChoiceCopy{align-self:center}.rhiUxVisualPickerRefine{grid-template-columns:1fr 1fr}.rhiUxVisualPickerFooter{flex-wrap:wrap}}\n\n\n/* Canonical page and asset composition primitives. */\n.rhiUxPage{display:block;width:100%;max-width:var(--rhi-page-max);margin:0 auto;padding:var(--rhi-page-pad-y) var(--rhi-page-pad-x);box-sizing:border-box}\n.rhiUxPageContent{display:grid;gap:var(--rhi-space-3);margin-top:var(--rhi-space-3)}\n.rhiUxAssetCardShell{display:grid;gap:var(--rhi-space-3);min-width:0;padding:12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-lg);background:var(--rhi-color-surface);box-shadow:var(--rhi-shadow-sm)}\n.rhiUxAssetCardIdentity,.rhiUxAssetCardFacts,.rhiUxAssetCardRelationships,.rhiUxAssetCardActions,.rhiUxAssetCardDetails,.rhiUxAssetCardFeedback{min-width:0}\n.rhiUxAssetCardRelationships{display:grid;gap:var(--rhi-space-2)}\n.rhiUxAssetCardActions{display:flex;align-items:center;gap:var(--rhi-space-2);flex-wrap:wrap}\n.rhiUxAssetCardDetails:empty,.rhiUxAssetCardFeedback:empty{display:none}\n.rhiUxAssetIdentity{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:center;min-width:0}\n.rhiUxAssetVisual{width:72px;height:58px;display:grid;place-items:center;overflow:hidden}\n.rhiUxAssetVisual img{display:block;width:100%;height:100%;object-fit:contain}\n.rhiUxAssetIdentityCopy{min-width:0}.rhiUxAssetIdentityCopy small{display:block;color:var(--rhi-color-muted);font-size:var(--rhi-font-label);text-transform:uppercase;letter-spacing:.08em}\n.rhiUxAssetIdentityCopy h2{margin:2px 0;font-size:var(--rhi-font-section);line-height:1.12}.rhiUxAssetIdentityCopy p{margin:0;color:var(--rhi-color-muted);font-size:var(--rhi-font-body)}\n.rhiUxAssetFactGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--rhi-space-2)}\n.rhiUxAssetFact{min-width:0;padding:9px 10px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface)}\n.rhiUxAssetFact small,.rhiUxAssetFact b,.rhiUxAssetFact span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.rhiUxAssetFact small{font-size:var(--rhi-font-label);color:var(--rhi-color-muted)}.rhiUxAssetFact b{margin-top:2px;font-size:13px}.rhiUxAssetFact span{margin-top:2px;font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}\n.rhiUxAssetRelationship{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 10px;border:1px solid var(--rhi-color-line-soft);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface-soft)}\n.rhiUxAssetRelationship small,.rhiUxAssetRelationship b,.rhiUxAssetRelationship span{display:block}.rhiUxAssetRelationship small,.rhiUxAssetRelationship span{color:var(--rhi-color-muted);font-size:var(--rhi-font-small)}\n.rhiUxAssetDisclosure{border-top:1px solid var(--rhi-color-line-soft);padding-top:8px}.rhiUxAssetDisclosure summary{cursor:pointer;font-weight:var(--rhi-weight-medium)}\n.rhiUxAssetDisclosure>div{padding-top:8px}\n.rhiUxWriteFeedback{margin-top:6px;font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}.rhiUxWriteFeedback[data-state=\"success\"]{color:#15803D}.rhiUxWriteFeedback[data-state=\"error\"]{color:var(--rhi-color-error)}\n@media(max-width:760px){.rhiUxAssetCardShell{padding:10px}.rhiUxAssetFactGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:430px){.rhiUxAssetCardShell{gap:var(--rhi-space-2);padding:9px}.rhiUxAssetFactGrid{grid-template-columns:1fr 1fr}}\n\n\n/* Compact asset grammar. Opt-in: existing page heroes, navigation and panels are unchanged.\n   Domains own asset facts and relationships; Core only lays out their presentation. */\n.rhiUxAssetRow{\n  display:grid;grid-template-columns:52px minmax(0,1fr) minmax(76px,max-content) auto;\n  align-items:center;gap:10px;min-width:0;padding:8px 10px;\n  border-bottom:1px solid var(--rhi-color-line-soft);\n}\n.rhiUxAssetRow:last-child{border-bottom:0}\n.rhiUxAssetImage{\n  display:flex;align-items:center;justify-content:center;width:52px;height:52px;\n  border-radius:var(--rhi-radius-sm);background:var(--rhi-color-surface-soft);overflow:hidden;\n}\n.rhiUxAssetImage img{display:block;width:100%;height:100%;object-fit:contain}\n.rhiUxAssetRowIdentity{display:grid;gap:3px;min-width:0}\n.rhiUxAssetName{font-weight:var(--rhi-weight-strong);overflow-wrap:anywhere}\n.rhiUxAssetContext,.rhiUxAssetRowRelationship{font-size:var(--rhi-font-small);color:var(--rhi-color-muted);line-height:1.25}\n.rhiUxAssetRowRelationship .rhiUxAssetRelationshipLink{color:var(--rhi-color-primary);text-decoration:underline;text-underline-offset:2px}\n.rhiUxAssetRowRelationship .rhiUxAssetRelationshipLink:focus-visible{outline:2px solid var(--rhi-color-primary);outline-offset:3px}\n.rhiUxAssetLive{display:grid;justify-items:end;gap:3px;text-align:right;min-width:76px}\n.rhiUxAssetPower{font-size:var(--rhi-font-card);font-weight:var(--rhi-weight-strong);font-variant-numeric:tabular-nums;white-space:nowrap}\n.rhiUxAssetState{font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}\n.rhiUxAssetExpand{display:flex;align-items:center;justify-content:center;min-width:32px;min-height:36px}\n@media(max-width:430px){\n  .rhiUxAssetRow{grid-template-columns:42px minmax(0,1fr) minmax(64px,max-content) auto;gap:7px;padding:7px 5px}\n  .rhiUxAssetImage{width:42px;height:42px}\n  .rhiUxAssetLive{min-width:64px}\n}\n\n/* Opt-in time-series presentation: preserve domain-owned data, periods and charts. */\n.rhiUxChartPanel{min-width:0;padding:12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-lg);background:var(--rhi-color-surface)}\n.rhiUxChartHeader{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px}\n.rhiUxChartLegend{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}\n.rhiUxChartViewport{width:100%;min-width:0;overflow-x:auto}\n.rhiUxChartViewport svg,.rhiUxChartViewport canvas{display:block;max-width:100%}\n.rhiUxChartEmpty{padding:20px 12px;text-align:center;color:var(--rhi-color-muted);font-size:var(--rhi-font-small)}\n@media(max-width:760px){.rhiUxChartPanel{padding:9px}.rhiUxChartHeader{align-items:flex-start}}\n\n/* Compact household perspective: opt-in, preserves existing Premium shell and asset disclosures. */\n.rhiUxCompactDomainShell{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 12px;border-bottom:1px solid var(--rhi-color-line);background:var(--rhi-color-surface)}\n.rhiUxCompactIdentity{flex:1;min-width:0;font-size:20px;font-weight:var(--rhi-weight-strong)}\n.rhiUxCompactDomainTabs{display:flex;flex-wrap:wrap;gap:4px;background:var(--rhi-color-surface-soft);border-radius:8px;padding:3px}\n.rhiUxCompactDomainTabs .rhiUxDomainTab{min-height:36px;padding:6px 11px;white-space:normal}\n.rhiUxCompactDomainShell .rhiUxCompanyBrand{width:76px;min-width:0;padding:0;border:0}\n.rhiUxDomainDisclosure{padding:0;border:1px solid var(--rhi-color-line);border-radius:8px;background:var(--rhi-color-surface);overflow:hidden}\n.rhiUxDomainDisclosure>summary{display:flex;align-items:center;gap:10px;list-style:none;min-height:60px;padding:10px 12px;box-sizing:border-box;color:var(--rhi-color-text)}\n.rhiUxDomainDisclosure>summary::-webkit-details-marker{display:none}\n.rhiUxDomainDisclosure>summary>ha-icon{color:var(--rhi-color-muted);flex:0 0 24px;--mdc-icon-size:24px}\n.rhiUxDomainDisclosureIdentity{display:flex;flex:1;min-width:0;flex-direction:column;gap:3px;overflow-wrap:anywhere}\n.rhiUxDomainDisclosureIdentity>strong{font-size:14px;font-weight:var(--rhi-weight-strong)}\n.rhiUxDomainDisclosureIdentity>small{font-size:12px;color:var(--rhi-color-muted);font-weight:normal}\n.rhiUxDomainDisclosureValue{text-align:right;max-width:34%;font-size:12px;font-weight:var(--rhi-weight-strong);overflow-wrap:anywhere}\n.rhiUxDomainDisclosureValue[data-severity=\"warning\"]{color:#986100}.rhiUxDomainDisclosureValue[data-severity=\"error\"]{color:var(--rhi-color-error)}\n.rhiUxDomainDisclosure[open]>summary{background:var(--rhi-color-primary-soft)}.rhiUxDomainDisclosure[open]>summary>.rhiUxDomainDisclosureChevron{transform:rotate(90deg)}\n.rhiUxDomainDisclosure>div{padding:12px;border-top:1px solid var(--rhi-color-line);background:var(--rhi-color-surface-soft)}\n@media(max-width:520px){.rhiUxCompactDomainShell{gap:6px;padding:8px}.rhiUxCompactDomainShell .rhiUxCompanyBrand{display:none}.rhiUxDomainDisclosure>summary{gap:7px;padding:9px}.rhiUxDomainDisclosure>div{padding:8px}}\n";
const FINANCE_MODULE_VERSION="0.1.23";
// Finance composition only. All money and inventory meaning comes from the ledger.
const FINANCE_COPY={
  "en": {
    "finance": "Finance",
    "overview": "Overview",
    "inventory": "Inventory",
    "history": "History",
    "settings": "Settings",
    "refresh": "Refresh",
    "loading": "Loading…",
    "unavailable": "Unavailable",
    "denied": "Administrator access required",
    "disabled": "Enable the optional Finance card",
    "setup": "Finance is not set up yet",
    "site": "Site name",
    "currency": "Currency",
    "save": "Save",
    "value": "Stock value",
    "metered": "Metered net cost",
    "purchases": "Purchases",
    "consumed": "Consumed cost",
    "adjustment": "Stock adjustments",
    "incomplete": "Household total not yet qualified",
    "from": "From",
    "to": "To (exclusive)",
    "period": "Apply period",
    "noStock": "No stock registered",
    "unnamed": "Unnamed stock",
    "quantity": "Quantity",
    "plannedStockUse": "Known planned use until period end",
    "conditionalReplenishment": "Possible addition to minimum (partial plan)",
    "remainingAfterPlans": "Remaining after known plans",
    "projectedCarryingValue": "Carrying value after known plans",
    "conditionalReplacementCost": "Possible replacement spend (quoted price only)",
    "partialPlan": "Incomplete plan evidence",
    "recordedReorder": "Reorder estimate (recorded usage)",
    "sourceQuantity": "Original quantity",
    "sourceUnit": "Original unit",
    "stockUnitsPerSourceUnit": "Stock units per original unit",
    "conversionHelp": "Leave stock quantity empty to enter original quantity, unit and conversion factor. Each conversion is saved in history.",
    "average": "Average unit cost",
    "opening": "Opening stock",
    "purchase": "Purchase",
    "consume": "Consumption",
    "stocktake": "Stocktake",
    "revalue": "Revaluation",
    "name": "Stock name",
    "carrier": "Resource",
    "unit": "Unit",
    "amount": "Total value",
    "reason": "Reason",
    "confirm": "Confirm",
    "cancel": "Cancel",
    "saved": "Saved and verified",
    "savedUnverified": "Save response received. Verification is pending; check again without repeating the action.",
    "verifyAgain": "Verify again",
    "failed": "Action not verified. Retry the same request or refresh before starting another.",
    "retry": "Retry",
    "selectStock": "Select stock",
    "noHistory": "No movements",
    "more": "More movements exist",
    "olderHistory": "Show older entries",
    "historyLoadFailed": "Older entries could not be loaded. Retry or refresh.",
    "date": "Date",
    "quality": "Quality",
    "confirmed": "Confirmed",
    "estimated": "Estimated",
    "unknown": "Unknown",
    "actions": "Actions",
    "change": "Stock change",
    "carrying": "Carrying value",
    "evidence": "Cost evidence",
    "noPeriod": "No reporting period selected",
    "tariffs": "Configured tariffs",
    "rate": "Price per unit",
    "role": "Valuation role",
    "supply": "Supply",
    "export": "Export",
    "allocation": "Allocation",
    "replenishment": "Replacement purchase price",
    "addTariff": "Add tariff period",
    "noTariffs": "No manual tariffs registered",
    "siteZone": "Site time zone",
    "tariffNote": "Periods cannot overlap. Existing valued history is not repriced.",
    "usage": "Direct consumption",
    "recordUsage": "Record consumption",
    "usageNote": "For items you do not manage in Inventory. Record what you used; Finance applies the qualified price for that date.",
    "noUsage": "No direct consumption registered",
    "noUsageRates": "No consumption items configured yet. You can record a new item before setting its price.",
    "newUsageItem": "Record a new item",
    "usageItem": "Item or resource",
    "unknownUsagePrice": "If no qualified price is available, the cost stays unknown. Add pricing in Settings.",
    "usageAllocationChoice": "Internal allocation",
    "usageCost": "Direct consumption cost",
    "minimum": "Minimum stock",
    "minimumNote": "Leave empty to disable the threshold. Uncertain stock is not reported as empty.",
    "lowStock": "Low stock",
    "quantityQuality": "Quantity quality",
    "meters": "Meter sources",
    "addMeter": "Register meter",
    "replaceMeter": "Replace meter",
    "newMeter": "New meter",
    "replaceMeterNote": "The old meter stops recording. Its history is kept. The new meter starts with a fresh reading; any unmeasured gap remains unknown.",
    "meter": "Native cumulative meter",
    "meterNote": "Select one physical measurement per source. Resets and downtime are recorded as gaps, not estimated consumption. Disabling preserves history.",
    "noMeters": "No registered meters",
    "noAvailableMeters": "No unregistered cumulative meters",
    "enableMeter": "Enable meter",
    "disableMeter": "Disable meter",
    "baseline": "Baseline available",
    "enabled": "Enabled",
    "disabledMeter": "Disabled",
    "recordedCost": "Known recorded net consumption",
    "supplyCost": "Metered supply cost",
    "exportRevenue": "Export revenue",
    "meteredAllocation": "Metered internal allocation",
    "usageAllocation": "Direct internal allocation",
    "valuationConflict": "Conflicting consumption sources",
    "unknownAmounts": "Unpriced records",
    "estimatedAmounts": "Estimated records",
    "excludedAmounts": "Excluded records",
    "periodNote": "Known recorded costs only. Purchases, stock adjustments and internal allocations are not added to net consumption.",
    "byDomain": "By domain",
    "byAsset": "By asset",
    "allocationUnknown": "Unpriced allocations",
    "allocationNote": "Allocations are part of consumption, not additional household charges.",
    "forecast": "Known projected net cost",
    "forecastNote": "Future source-backed quantities only, not a complete forecast or actual cost.",
    "forecastPriced": "Priced forecast intervals",
    "forecastAllocation": "Projected internal allocation",
    "forecastIncomplete": "Forecast evidence is incomplete",
    "scopeNote": "Recorded and projected amounts for this selection only. Coverage is not certified complete.",
    "backfill": "Import meter history",
    "backfillPreview": "Preview history",
    "backfillConfirm": "Import previewed hours",
    "backfillNote": "Only missing, adjacent hourly Recorder sums are imported (up to 31 days). Estimated evidence; existing amounts and live readings are preserved.",
    "backfillNew": "Hours available to import",
    "backfillExisting": "Already recorded",
    "backfillOverlap": "Overlapping history (preserved)",
    "backfillMissing": "Hours without usable evidence",
    "backfillUnpriced": "Hours without historical tariff",
    "backfillImported": "History imported",
    "backfillRecorder": "Native Recorder is not available.",
    "tariffProviders": "Tariff providers",
    "tariffProviderNote": "Select a qualified source per resource and direction. Existing dated prices remain separate; overlapping prices are not automatically resolved.",
    "selectProvider": "Use source",
    "deselectProvider": "Stop using source",
    "providerSelected": "Selected source",
    "providerNotSelected": "Not selected",
    "supplierCosts": "Supplier costs",
    "supplierNote": "Reported supplier amounts and forecasts are separate from recorded consumption. They are never added to the recorded total.",
    "supplier": "Supplier",
    "contract": "Contract",
    "supplierBasis": "Evidence",
    "provider_estimate": "Provider estimate",
    "supplier_reported": "Supplier reported",
    "supplier_final": "Final statement",
    "billedQuantity": "Billed quantity",
    "billedUnit": "Billed unit",
    "supplierEnergy": "Energy charge",
    "supplierNetwork": "Network charge",
    "supplierFixed": "Fixed charge",
    "supplierCapacity": "Capacity charge",
    "supplierTax": "Taxes",
    "supplierCredit": "Export credit (signed)",
    "supplierOther": "Other charge",
    "supplierComplete": "Complete breakdown",
    "matchedMeter": "Matched recorded cost",
    "difference": "Difference from matched recorded cost",
    "addSupplier": "Add supplier amount",
    "reviseSupplier": "Update provisional amount",
    "day": "Today",
    "week": "This week",
    "month": "This month",
    "year": "This year",
    "missingAssets": "Selected assets without evidence",
    "semanticOwner": "Domain (optional)",
    "semanticAsset": "Asset ID (optional)",
    "semanticNote": "Use the exact existing domain asset identity. Leave both empty for the native meter identity. The mapping is immutable.",
    "trend": "Period trend",
    "trendNote": "Recorded and projected amounts are separate. Missing or crossing intervals are not zero.",
    "trendExcluded": "Intervals crossing chart boundaries",
    "trendNoData": "No qualified trend evidence",
    "hour": "This hour",
    "elapsed": "Elapsed",
    "previous": "Previous period",
    "last_year": "Same period last year",
    "resourceEvidence": "Known resource evidence",
    "effectiveRate": "Effective signed rate",
    "coverageUnverified": "Coverage not certified",
    "nonfinancial": "Quantity only",
    "nextForecast": "Next full period forecast",
    "historicalReference": "Historical reference",
    "historicalReferenceNote": "Weighted three completed periods; not a plan, tariff or bill.",
    "validitySensor": "Validity sensor (optional)",
    "validityState": "Valid state",
    "none": "None",
    "activityCosts": "Activity costs",
    "currentActivity": "Current activity",
    "previousActivity": "Previous activity",
    "activityUnavailable": "No qualified activity",
    "allocationGroups": "Allocation groups",
    "groupName": "Name of group",
    "groupMeters": "Select disjoint allocation meters",
    "groupConfirm": "I confirm these meters do not overlap",
    "groupRegister": "Register group",
    "groupNote": "Qualified group subtotal; never added to household cost",
    "legacyReferences": "Historical provisional amounts",
    "legacyReferenceNote": "Reference only — not included in actual costs or forecasts",
    "provider_projection": "Provider projection",
    "nonstockPurchase": "Non-stock purchase",
    "expense": "One-off expense",
    "recordPurchase": "Record purchase",
    "recordExpense": "Record expense",
    "purchaseRate": "Use recorded purchase price",
    "expenseNote": "Purchase and expense evidence is separate from consumption costs.",
    "recurringCosts": "Recurring costs",
    "recurringForecast": "Planned recurring expenses",
    "recurringCharge": "Recurring charge",
    "monthly": "Monthly",
    "yearly": "Yearly",
    "addRecurring": "Add recurring charge",
    "editRecurring": "Edit recurring charge",
    "recurringNote": "Future scheduled charges only; not a paid expense or part of the consumption forecast.",
    "financeConditions": "Financial alerts",
    "conditionAdd": "Add alert condition",
    "conditionEdit": "Edit condition",
    "conditionType": "Condition",
    "actual_budget": "Recorded cost threshold",
    "forecast_budget": "Projected cost threshold",
    "missing_valuation": "Incomplete financial evidence",
    "contract_expiry": "Contract or tariff expiry",
    "stock_depletion": "Expected stock depletion",
    "tariff_change": "Tariff change",
    "stock_correction": "Material stock correction",
    "period_summary": "Financial period summary",
    "threshold": "Threshold",
    "leadDays": "Lead time (days)",
    "conditionScope": "Reporting scope",
    "household": "Household",
    "conditionActive": "Active",
    "conditionResolved": "Resolved",
    "conditionNormal": "Normal",
    "conditionPulse": "Observed",
    "conditionNote": "Finance evaluates the condition; Notifications manages recipients and delivery. Unknown evidence does not clear an alert.",
    "conditionSchedule": "Schedule the summary through an authorized native Home Assistant automation; the condition publishes no financial amounts.",
    "publishSummary": "Publish completed period",
    "actualGroup": "Actual meters",
    "forecastGroup": "Forecast sources",
    "qualifiedSources": "Qualified sources",
    "conditionNoSource": "No matching qualified source available.",
    "tariffOutputs": "Native price sensors",
    "publishRate": "Publish price sensor",
    "stopRate": "Stop publishing price",
    "outputNote": "Only enable when the rate may be visible to Home Assistant users. Missing or competing prices become unavailable.",
    "reviseTariff": "Change future rate",
    "reviseTariffNote": "Choose the future local cutover date. Existing valued history is never changed.",
    "billingUnit": "Billed unit (optional)",
    "billingFactor": "Billed units per measured unit (optional)",
    "householdSettings": "Household settings",
    "domainSettings": "Domain settings",
    "financialEvidence": "Financial evidence",
    "unassigned": "Unassigned",
    "versionMismatch": "Module/backend version mismatch",
    "actual": "Actual",
    "sourceDetails": "Source details",
    "customPeriod": "Custom period",
    "domainResources": "Domain resources",
    "manageSuppliers": "Manage suppliers",
    "netKpi": "Known net cost",
    "forecastKpi": "Forecast",
    "pricesContracts": "Prices & contracts",
    "sourceManagement": "Source management",
    "financeActivity": "Inventory, consumption & history",
    "supplierDetails": "Supplier evidence and reconciliation",
    "allocationScope": "Not added to household total",
    "stockBalance": "Stock balance",
    "groupEvidence": "Group evidence",
    "unnamedAsset": "Asset name unavailable",
    "assetIdentity": "Asset identity",
    "sourceIdentity": "Source identity",
    "stockDetails": "Stock details",
    "edit": "Edit",
    "allocationGroup": "Allocation group",
    "historicalOnly": "Historical evidence",
    "incompleteValuation": "Incomplete valuation",
    "periodDetails": "Other periods",
    "overviewTitle": "Household finances",
    "overviewIntro": "Costs, income and forecasts backed by qualified sources.",
    "configure": "Open Settings",
    "setupIntro": "Review your household setup in Settings to start seeing your financial overview.",
    "noFinancialEvidence": "No qualified financial data yet",
    "startWithSources": "Register a source and tariff, or add inventory in Settings. Missing data is not zero cost.",
    "coverage": "Coverage",
    "covered": "Qualified",
    "partial": "Partial",
    "versionRecovery": "The browser uses an older Finance module. Reload this tab; if the warning persists, clear cached site data and reopen Finance.",
    "reloadBrowser": "Reload page",
    "financialHistory": "Financial history",
    "stockHistory": "Stock movements",
    "heroInventoryIntro": "Track household stock, its recorded value and movements in one place.",
    "heroUsageIntro": "Record direct consumption, purchases and expenses separately from forecasts.",
    "heroHistoryIntro": "Compare recorded costs by period and inspect the underlying evidence.",
    "heroSettingsIntro": "Manage reporting scope, sources, tariffs and financial conditions.",
    "usageTab": "Usage",
    "activityIdentity": "Activity identity",
    "proposalTitle": "Your household",
    "proposalIntro": "Check your meters and suppliers.",
    "proposalConfirm": "Save sources",
    "proposalSkip": "Not now",
    "proposalChoose": "Choose a price source",
    "proposalConfigured": "Already set up",
    "proposalManual": "Your own price is retained",
    "proposalUnavailable": "Source temporarily unavailable",
    "proposalElectricity": "Electricity",
    "proposalGas": "Gas",
    "proposalWater": "Drinking water",
    "proposalImport": "Purchase",
    "proposalExport": "Feed-in",
    "proposalAllocation": "Cost allocation",
    "proposalReplacement": "Replacement price",
    "proposalNoSelection": "Choose a source or leave this step for later.",
    "proposalHousehold": "Set up your household costs",
    "proposalConfirmHousehold": "Confirm setup",
    "proposalNoSources": "No usable sources found yet. You can confirm your home and add sources later.",
    "proposalAdvanced": "Change household or currency",
    "proposalChanged": "The setup could not be confirmed. Review the refreshed proposal.",
    "proposalSupplierTitle": "Bills and cost estimates",
    "proposalSupplierIntro": "We can also keep the costs reported by your providers, separate from calculated consumption costs.",
    "proposalEstimate": "Provider cost estimate",
    "proposalForecast": "Provider forecast",
    "proposalReported": "Supplier-reported costs",
    "proposalFinal": "Settled supplier bill",
    "proposalProviderPrices": "Contract prices",
    "proposalSourceError": "This source needs attention. Existing costs are retained.",
    "proposalMetersTitle": "Your meters",
    "proposalRainwater": "Rainwater",
    "proposalMeter": "Meter",
    "proposalExistingMeter": "Existing meter or history retained",
    "proposalNoMeters": "No additional qualified meter found. Existing meters and history remain unchanged.",
    "proposalMeterIntro": "We use the meters already selected in your home. Check drinking water and rainwater if a choice is needed.",
    "proposalSuggested": "Suggested",
    "proposalAttention": "Needs a choice",
    "proposalDeferred": "Can be completed later",
    "proposalReady": "Already set up",
    "proposalNone": "No source selected",
    "proposalMeterMissing": "No suitable meter found",
    "proposalMeterChoice": "Choose a meter",
    "proposalPriceChoice": "Choose a price source",
    "proposalBillChoice": "Choose a cost report",
    "proposalDetails": "Source details",
    "proposalMeterImport": "Consumption",
    "proposalMeterExport": "Feed-in",
    "proposalQuantityOnly": "Quantity only — no water purchase tariff",
    "proposalUnclassifiedWater": "Unclassified water",
    "proposalAuthorityReview": "Meter mapping conflicts with source evidence. Disable and review the mapping.",
    "waterReviewAuthority": "Current source evidence",
    "waterReviewHistory": "Recorded intervals",
    "waterReviewPriced": "Intervals with recorded money",
    "waterReviewRecorded": "Original recorded amount (not corrected)",
    "waterReviewNoHistory": "No recorded intervals",
    "waterReviewHistoryNote": "Review historical evidence before correcting a registered source. Original amounts are retained.",
    "proposalClassifyWater": "Resource type",
    "proposalUnknownWater": "Unclassified water meter",
    "proposalPriceMissing": "Not connected",
    "proposalMeterSelected": "Meter",
    "proposalPriceSelected": "Costs",
    "proposalReviewNote": "You can finish the remaining choices later.",
    "supplierMeterSources": "Meters for reconciliation (optional)",
    "supplierMeterHint": "Select the physical supply/export meters covered by this statement. Existing statement mappings are retained.",
    "supplierMeterMismatch": "Select meters for the same resource as the statement.",
    "comparisonStatus": "Meter comparison",
    "comparison_not_selected": "No meters selected",
    "comparison_projection": "Projection — not an actual bill",
    "comparison_conflicting_sources": "Conflicting meter sources",
    "comparison_incomplete_coverage": "Incomplete measured coverage",
    "comparison_incomplete_valuation": "Incomplete price evidence",
    "comparison_matched": "Meter comparison available",
    "matchedQuantity": "Measured supply quantity",
    "quantityDifference": "Billed minus measured quantity",
    "componentCoverage": "Bill breakdown",
    "componentComplete": "Components reconcile",
    "componentPartial": "Incomplete components",
    "contractCharge": "Scheduled contract charge (optional)",
    "contractChargeHint": "Enter only an explicit scheduled amount. It is a separate forecast, not an extra charge on a supplier bill.",
    "genericCharge": "General household expense",
    "contractChargeScope": "Contract charge identity cannot change after saving.",
    "comparison_incomplete_statement_period": "Supplier report covers an unfinished billing period",
    "compareSupplier": "Compare with meters",
    "supplierReviewNote": "Read-only comparison of this report and the selected meters. No statement or source mapping is changed.",
    "supplierReviewResult": "Reviewed comparison (not saved)",
    "meterCutoff": "Provider meter cutoff",
    "supplierReviewFailed": "Comparison could not be verified. Refresh the report and select the meters again.",
    "consumptionOutlook": "Known consumption outlook",
    "consumptionOutlookNote": "Recorded + planned consumption only; not a complete bill or household cost.",
    "providerQuantity": "Provider-reported quantity",
    "providerQuantityDifference": "Reported minus measured quantity",
    "proposalPriceConnected": "Connected",
    "proposalQuantityWater": "Additional water meter (no cost)",
    "proposalWaterSupply": "Drinking water meter",
    "proposalRainMeter": "Rainwater meter",
    "refreshing": "Updating — previous results shown",
    "commodityOverride": "Override commodity",
    "addSupply": "Add supply",
    "newCommodity": "New commodity",
    "domainDefault": "Domain default",
    "nativeMissing": "Missed registrations"
  },
  "nl": {
    "finance": "Financiën",
    "overview": "Overzicht",
    "inventory": "Voorraad",
    "history": "Historiek",
    "settings": "Instellingen",
    "refresh": "Vernieuwen",
    "loading": "Laden…",
    "unavailable": "Niet beschikbaar",
    "denied": "Beheerderstoegang vereist",
    "disabled": "Schakel de optionele Finance-card in",
    "setup": "Finance is nog niet ingesteld",
    "site": "Locatienaam",
    "currency": "Valuta",
    "save": "Opslaan",
    "value": "Voorraadwaarde",
    "metered": "Netto gemeten kost",
    "purchases": "Aankopen",
    "consumed": "Verbruikskost",
    "adjustment": "Voorraadcorrecties",
    "incomplete": "Huishoudtotaal nog niet gekwalificeerd",
    "from": "Van",
    "to": "Tot (exclusief)",
    "period": "Periode toepassen",
    "noStock": "Geen voorraad geregistreerd",
    "unnamed": "Naamloze voorraad",
    "quantity": "Hoeveelheid",
    "plannedStockUse": "Bekend gepland verbruik tot periode-einde",
    "conditionalReplenishment": "Mogelijke aanvulling tot minimum (onvolledig plan)",
    "remainingAfterPlans": "Resterend na bekende planning",
    "projectedCarryingValue": "Voorraadwaarde na bekende planning",
    "conditionalReplacementCost": "Mogelijke aanvulkost (alleen gekende aankoopprijs)",
    "partialPlan": "Onvolledige plangegevens",
    "recordedReorder": "Bestelindicatie (geregistreerd verbruik)",
    "sourceQuantity": "Oorspronkelijke hoeveelheid",
    "sourceUnit": "Oorspronkelijke eenheid",
    "stockUnitsPerSourceUnit": "Voorraadeenheden per oorspronkelijke eenheid",
    "conversionHelp": "Laat de voorraadhoeveelheid leeg om oorspronkelijke hoeveelheid, eenheid en factor in te vullen. Elke omzetting blijft bewaard in de historiek.",
    "average": "Gemiddelde eenheidsprijs",
    "opening": "Beginvoorraad",
    "purchase": "Aankoop",
    "consume": "Verbruik",
    "stocktake": "Inventarisatie",
    "revalue": "Herwaardering",
    "name": "Voorraadnaam",
    "carrier": "Resource",
    "unit": "Eenheid",
    "amount": "Totale waarde",
    "reason": "Reden",
    "confirm": "Bevestigen",
    "cancel": "Annuleren",
    "saved": "Opgeslagen en geverifieerd",
    "savedUnverified": "Opslag bevestigd door de server. Verificatie is nog nodig; controleer opnieuw zonder de actie te herhalen.",
    "verifyAgain": "Opnieuw controleren",
    "failed": "Actie niet bevestigd. Probeer hetzelfde verzoek opnieuw of vernieuw vóór een nieuwe actie.",
    "retry": "Opnieuw proberen",
    "selectStock": "Selecteer voorraad",
    "noHistory": "Geen bewegingen",
    "more": "Meer bewegingen beschikbaar",
    "olderHistory": "Oudere registraties tonen",
    "historyLoadFailed": "Oudere registraties konden niet worden geladen. Probeer opnieuw of vernieuw.",
    "date": "Datum",
    "quality": "Kwaliteit",
    "confirmed": "Bevestigd",
    "estimated": "Geschat",
    "unknown": "Onbekend",
    "actions": "Acties",
    "change": "Voorraadwijziging",
    "carrying": "Boekwaarde",
    "evidence": "Kostenbewijs",
    "noPeriod": "Geen rapportageperiode geselecteerd",
    "tariffs": "Ingestelde tarieven",
    "rate": "Prijs per eenheid",
    "role": "Waarderingsrol",
    "supply": "Afname",
    "export": "Injectie",
    "allocation": "Toerekening",
    "replenishment": "Vervangingsaankoopprijs",
    "addTariff": "Tariefperiode toevoegen",
    "noTariffs": "Geen manuele tarieven geregistreerd",
    "siteZone": "Tijdzone locatie",
    "tariffNote": "Periodes mogen niet overlappen. Historische waarderingen worden niet herberekend.",
    "usage": "Rechtstreeks verbruik",
    "recordUsage": "Verbruik registreren",
    "usageNote": "Voor producten die je niet in Voorraad beheert. Registreer wat je verbruikt; Finance gebruikt de geldige prijs voor die datum.",
    "noUsage": "Geen rechtstreeks verbruik geregistreerd",
    "noUsageRates": "Nog geen verbruiksproducten ingesteld. Je kan een nieuw product registreren vóór je de prijs instelt.",
    "newUsageItem": "Nieuw product registreren",
    "usageItem": "Product of resource",
    "unknownUsagePrice": "Zonder geldige prijs blijven de kosten onbekend. Voeg een prijs toe in Instellingen.",
    "usageAllocationChoice": "Interne toerekening",
    "usageCost": "Rechtstreekse verbruikskost",
    "minimum": "Minimumvoorraad",
    "minimumNote": "Laat leeg om de grens uit te schakelen. Onzekere voorraad wordt niet als leeg gemeld.",
    "lowStock": "Lage voorraad",
    "quantityQuality": "Hoeveelheidskwaliteit",
    "meters": "Meterbronnen",
    "addMeter": "Meter registreren",
    "replaceMeter": "Meter vervangen",
    "newMeter": "Nieuwe meter",
    "replaceMeterNote": "De oude meter stopt met registreren. De historiek blijft behouden. De nieuwe meter begint met een nieuwe meting; een niet-gemeten periode blijft onbekend.",
    "meter": "Native cumulatieve meter",
    "meterNote": "Selecteer één fysieke meting per bron. Resets en onderbrekingen worden als meetgaten vastgelegd, niet als geschat verbruik. Uitschakelen bewaart historiek.",
    "noMeters": "Geen geregistreerde meters",
    "noAvailableMeters": "Geen ongeregistreerde cumulatieve meters",
    "enableMeter": "Meter inschakelen",
    "disableMeter": "Meter uitschakelen",
    "baseline": "Uitgangswaarde beschikbaar",
    "enabled": "Ingeschakeld",
    "disabledMeter": "Uitgeschakeld",
    "recordedCost": "Gekende geregistreerde netto verbruikskost",
    "supplyCost": "Gemeten afnamekost",
    "exportRevenue": "Injectieopbrengst",
    "meteredAllocation": "Gemeten interne toerekening",
    "usageAllocation": "Directe interne toerekening",
    "valuationConflict": "Conflicterende verbruiksbronnen",
    "unknownAmounts": "Niet-gewaardeerde registraties",
    "estimatedAmounts": "Geschatte registraties",
    "excludedAmounts": "Uitgesloten registraties",
    "periodNote": "Enkel gekende geregistreerde kosten. Aankopen, voorraadcorrecties en interne toerekeningen worden niet bij de netto verbruikskost opgeteld.",
    "byDomain": "Per domein",
    "byAsset": "Per asset",
    "allocationUnknown": "Niet-geprijsde allocaties",
    "allocationNote": "Allocaties zijn onderdeel van het verbruik, geen bijkomende huishoudkosten.",
    "forecast": "Bekende verwachte nettokost",
    "forecastNote": "Enkel toekomstige brongebaseerde hoeveelheden; geen volledige prognose of werkelijke kost.",
    "forecastPriced": "Geprijsde prognose-intervallen",
    "forecastAllocation": "Verwachte interne allocatie",
    "forecastIncomplete": "Prognosebewijs is onvolledig",
    "scopeNote": "Geregistreerde en verwachte bedragen uitsluitend voor deze selectie. De dekking is niet bewezen volledig.",
    "backfill": "Meterhistoriek importeren",
    "backfillPreview": "Historiek controleren",
    "backfillConfirm": "Gecontroleerde uren importeren",
    "backfillNote": "Alleen ontbrekende, aansluitende Recorder-uursommen worden geïmporteerd (maximaal 31 dagen). Geschatte gegevens; bestaande bedragen en live metingen blijven behouden.",
    "backfillNew": "Importeerbare uren",
    "backfillExisting": "Al geregistreerd",
    "backfillOverlap": "Overlappende historiek (behouden)",
    "backfillMissing": "Uren zonder bruikbare gegevens",
    "backfillUnpriced": "Uren zonder historisch tarief",
    "backfillImported": "Historiek geïmporteerd",
    "backfillRecorder": "Native Recorder is niet beschikbaar.",
    "tariffProviders": "Tariefbronnen",
    "tariffProviderNote": "Selecteer een gekwalificeerde bron per resource en richting. Bestaande gedateerde prijzen blijven apart; overlappende prijzen worden niet automatisch opgelost.",
    "selectProvider": "Bron gebruiken",
    "deselectProvider": "Bron niet meer gebruiken",
    "providerSelected": "Geselecteerde bron",
    "providerNotSelected": "Niet geselecteerd",
    "supplierCosts": "Leverancierskosten",
    "supplierNote": "Gerapporteerde leveranciersbedragen en ramingen staan los van geregistreerd verbruik. Ze worden nooit bij het geregistreerde totaal opgeteld.",
    "supplier": "Leverancier",
    "contract": "Contract",
    "supplierBasis": "Herkomst",
    "provider_estimate": "Leveranciersraming",
    "supplier_reported": "Gerapporteerd door leverancier",
    "supplier_final": "Definitieve afrekening",
    "billedQuantity": "Gefactureerde hoeveelheid",
    "billedUnit": "Gefactureerde eenheid",
    "supplierEnergy": "Energiekosten",
    "supplierNetwork": "Netwerkkosten",
    "supplierFixed": "Vaste kosten",
    "supplierCapacity": "Capaciteitstarief",
    "supplierTax": "Belastingen",
    "supplierCredit": "Injectievergoeding (met teken)",
    "supplierOther": "Andere kosten",
    "supplierComplete": "Volledige uitsplitsing",
    "matchedMeter": "Overeenkomende geregistreerde kosten",
    "difference": "Verschil met overeenkomende geregistreerde kosten",
    "addSupplier": "Leveranciersbedrag toevoegen",
    "reviseSupplier": "Voorlopig bedrag bijwerken",
    "day": "Vandaag",
    "week": "Deze week",
    "month": "Deze maand",
    "year": "Dit jaar",
    "missingAssets": "Geselecteerde assets zonder gegevens",
    "semanticOwner": "Domein (optioneel)",
    "semanticAsset": "Asset-ID (optioneel)",
    "semanticNote": "Gebruik de bestaande domein-assetidentiteit. Laat beide leeg voor de native meteridentiteit. De mapping is onveranderlijk.",
    "trend": "Periodeverloop",
    "trendNote": "Geregistreerde en verwachte bedragen blijven apart. Ontbrekende of grensoverschrijdende intervallen zijn geen nul.",
    "trendExcluded": "Intervallen over grafiekgrenzen",
    "trendNoData": "Geen gekwalificeerde trendgegevens",
    "hour": "Dit uur",
    "elapsed": "Verstreken",
    "previous": "Vorige periode",
    "last_year": "Zelfde periode vorig jaar",
    "resourceEvidence": "Gekende resourcegegevens",
    "effectiveRate": "Effectieve getekende prijs",
    "coverageUnverified": "Dekking niet bewezen",
    "nonfinancial": "Alleen hoeveelheid",
    "nextForecast": "Prognose volgende volledige periode",
    "historicalReference": "Historische referentie",
    "historicalReferenceNote": "Gewogen drie afgesloten perioden; geen plan, tarief of factuur.",
    "validitySensor": "Geldigheidssensor (optioneel)",
    "validityState": "Geldige toestand",
    "none": "Geen",
    "activityCosts": "Activiteitskosten",
    "currentActivity": "Huidige activiteit",
    "previousActivity": "Vorige activiteit",
    "activityUnavailable": "Geen gekwalificeerde activiteit",
    "allocationGroups": "Toerekeningsgroepen",
    "groupName": "Naam van groep",
    "groupMeters": "Selecteer niet-overlappende toerekeningsmeters",
    "groupConfirm": "Ik bevestig dat deze meters niet overlappen",
    "groupRegister": "Groep registreren",
    "groupNote": "Gekwalificeerd groepssubtotaal; nooit bij de woningkost opgeteld",
    "legacyReferences": "Historische voorlopige bedragen",
    "legacyReferenceNote": "Enkel referentie — niet inbegrepen in werkelijke kosten of prognoses",
    "provider_projection": "Leveranciersprognose",
    "nonstockPurchase": "Aankoop zonder voorraad",
    "expense": "Eenmalige uitgave",
    "recordPurchase": "Aankoop registreren",
    "recordExpense": "Uitgave registreren",
    "purchaseRate": "Gebruik geregistreerde aankoopprijs",
    "expenseNote": "Aankopen en uitgaven staan los van verbruikskosten.",
    "recurringCosts": "Terugkerende kosten",
    "recurringForecast": "Geplande terugkerende uitgaven",
    "recurringCharge": "Terugkerende kost",
    "monthly": "Maandelijks",
    "yearly": "Jaarlijks",
    "addRecurring": "Terugkerende kost toevoegen",
    "editRecurring": "Terugkerende kost aanpassen",
    "recurringNote": "Enkel toekomstige geplande kosten; geen betaalde uitgave of onderdeel van de verbruiksprognose.",
    "financeConditions": "Financiële meldingen",
    "conditionAdd": "Meldingsvoorwaarde toevoegen",
    "conditionEdit": "Voorwaarde aanpassen",
    "conditionType": "Voorwaarde",
    "actual_budget": "Drempel geregistreerde kosten",
    "forecast_budget": "Drempel verwachte kosten",
    "missing_valuation": "Onvolledige financiële gegevens",
    "contract_expiry": "Contract- of tariefeinde",
    "stock_depletion": "Verwachte voorraaduitputting",
    "tariff_change": "Tariefwijziging",
    "stock_correction": "Materiële voorraadcorrectie",
    "period_summary": "Financiële periodesamenvatting",
    "threshold": "Drempel",
    "leadDays": "Voorlooptijd (dagen)",
    "conditionScope": "Rapportagescope",
    "household": "Woning",
    "conditionActive": "Actief",
    "conditionResolved": "Opgelost",
    "conditionNormal": "Normaal",
    "conditionPulse": "Waargenomen",
    "conditionNote": "Finance evalueert de voorwaarde; Notifications beheert ontvangers en bezorging. Onbekende gegevens sluiten geen melding.",
    "conditionSchedule": "Plan de samenvatting via een geautoriseerde native Home Assistant-automatisering; de voorwaarde publiceert geen bedragen.",
    "publishSummary": "Afgesloten periode publiceren",
    "actualGroup": "Werkelijke meters",
    "forecastGroup": "Prognosebronnen",
    "qualifiedSources": "Gekwalificeerde bronnen",
    "conditionNoSource": "Geen passende gekwalificeerde bron beschikbaar.",
    "tariffOutputs": "Native prijssensoren",
    "publishRate": "Prijssensor publiceren",
    "stopRate": "Publicatie stoppen",
    "outputNote": "Activeer alleen als de prijs zichtbaar mag zijn voor Home Assistant-gebruikers. Ontbrekende of conflicterende prijzen zijn niet beschikbaar.",
    "reviseTariff": "Toekomstig tarief wijzigen",
    "reviseTariffNote": "Kies de toekomstige lokale ingangsdatum. Bestaande waarderingen wijzigen nooit.",
    "billingUnit": "Facturatie-eenheid (optioneel)",
    "billingFactor": "Facturatie-eenheden per gemeten eenheid (optioneel)",
    "householdSettings": "Woninginstellingen",
    "domainSettings": "Domeininstellingen",
    "financialEvidence": "Financieel bewijs",
    "unassigned": "Niet toegewezen",
    "versionMismatch": "Module/backendversie verschilt",
    "actual": "Werkelijk",
    "sourceDetails": "Brondetails",
    "customPeriod": "Aangepaste periode",
    "domainResources": "Domeinresources",
    "manageSuppliers": "Leveranciers beheren",
    "netKpi": "Gekende nettokosten",
    "forecastKpi": "Prognose",
    "pricesContracts": "Prijzen & contracten",
    "sourceManagement": "Bronbeheer",
    "financeActivity": "Voorraad, verbruik & historiek",
    "supplierDetails": "Leveranciersbewijs en afstemming",
    "allocationScope": "Niet bij het huishoudtotaal geteld",
    "stockBalance": "Voorraad",
    "groupEvidence": "Groepsbewijs",
    "unnamedAsset": "Assetnaam niet beschikbaar",
    "assetIdentity": "Assetidentiteit",
    "sourceIdentity": "Bronidentiteit",
    "stockDetails": "Voorraaddetails",
    "edit": "Bewerken",
    "allocationGroup": "Allocatiegroep",
    "historicalOnly": "Historische gegevens",
    "incompleteValuation": "Onvolledige waardering",
    "periodDetails": "Andere periodes",
    "overviewTitle": "Gezinsfinanciën",
    "overviewIntro": "Kosten, opbrengsten en prognoses uit gekwalificeerde bronnen.",
    "configure": "Naar Instellingen",
    "setupIntro": "Controleer je huishoudelijke configuratie in Instellingen om je financieel overzicht te bekijken.",
    "noFinancialEvidence": "Nog geen gekwalificeerde financiële gegevens",
    "startWithSources": "Registreer een bron en tarief, of voeg voorraad toe bij Instellingen. Ontbrekende gegevens zijn geen nulkosten.",
    "coverage": "Dekking",
    "covered": "Gekwalificeerd",
    "partial": "Gedeeltelijk",
    "versionRecovery": "De browser gebruikt een oudere Finance-module. Herlaad dit tabblad. Wis de cachegegevens van deze site en open Finance opnieuw als de melding blijft.",
    "reloadBrowser": "Pagina herladen",
    "financialHistory": "Financiële historiek",
    "stockHistory": "Voorraadbewegingen",
    "heroInventoryIntro": "Bekijk huisvoorraad, geregistreerde waarde en voorraadbewegingen op één plek.",
    "heroUsageIntro": "Registreer rechtstreeks verbruik, aankopen en uitgaven, los van prognoses.",
    "heroHistoryIntro": "Vergelijk geregistreerde kosten per periode en bekijk de onderliggende gegevens.",
    "heroSettingsIntro": "Beheer rapportagebereik, bronnen, tarieven en financiële voorwaarden.",
    "usageTab": "Verbruik",
    "activityIdentity": "Activiteitsidentiteit",
    "proposalTitle": "Je woning",
    "proposalIntro": "Controleer je meters en leveranciers.",
    "proposalConfirm": "Bronnen opslaan",
    "proposalSkip": "Niet nu",
    "proposalChoose": "Kies een prijsbron",
    "proposalConfigured": "Al ingesteld",
    "proposalManual": "Je eigen prijs blijft behouden",
    "proposalUnavailable": "Bron tijdelijk niet beschikbaar",
    "proposalElectricity": "Elektriciteit",
    "proposalGas": "Gas",
    "proposalWater": "Leidingwater",
    "proposalImport": "Aankoop",
    "proposalExport": "Injectie",
    "proposalAllocation": "Kostenverdeling",
    "proposalReplacement": "Vervangingsprijs",
    "proposalNoSelection": "Kies een bron of sla deze stap voorlopig over.",
    "proposalHousehold": "Stel je huishoudelijke kosten in",
    "proposalConfirmHousehold": "Configuratie bevestigen",
    "proposalNoSources": "Nog geen bruikbare bronnen gevonden. Je kunt je woning bevestigen en later bronnen toevoegen.",
    "proposalAdvanced": "Woning of valuta wijzigen",
    "proposalChanged": "De configuratie kon niet worden bevestigd. Controleer het vernieuwde voorstel.",
    "proposalSupplierTitle": "Facturen en geschatte kosten",
    "proposalSupplierIntro": "We kunnen ook de kosten van je leveranciers bijhouden, apart van de berekende verbruikskosten.",
    "proposalEstimate": "Berekende leverancierskosten",
    "proposalForecast": "Verwachte leverancierskosten",
    "proposalReported": "Gerapporteerde leverancierskosten",
    "proposalFinal": "Afgesloten leveranciersfactuur",
    "proposalProviderPrices": "Contractprijzen",
    "proposalSourceError": "Deze bron vraagt aandacht. Bestaande kosten blijven behouden.",
    "proposalMetersTitle": "Je meters",
    "proposalRainwater": "Regenwater",
    "proposalMeter": "Meter",
    "proposalExistingMeter": "Bestaande meter of historiek blijft behouden",
    "proposalNoMeters": "Geen aanvullende bruikbare meter gevonden. Bestaande meters en historiek blijven behouden.",
    "proposalMeterIntro": "We gebruiken de meters die al in je woning zijn ingesteld. Controleer drinkwater en regenwater als een keuze nodig is.",
    "proposalSuggested": "Voorgesteld",
    "proposalAttention": "Keuze nodig",
    "proposalDeferred": "Later aan te vullen",
    "proposalReady": "Al ingesteld",
    "proposalNone": "Geen bron gekozen",
    "proposalMeterMissing": "Geen geschikte meter gevonden",
    "proposalMeterChoice": "Kies een meter",
    "proposalPriceChoice": "Kies een prijsbron",
    "proposalBillChoice": "Kies een kostenoverzicht",
    "proposalDetails": "Brondetails",
    "proposalMeterImport": "Afname",
    "proposalMeterExport": "Injectie",
    "proposalQuantityOnly": "Geen drinkwatertarief",
    "proposalUnclassifiedWater": "Onbekende waterbron",
    "proposalAuthorityReview": "Meterkoppeling conflicteert met brongegevens. Schakel uit en controleer de koppeling.",
    "waterReviewAuthority": "Actuele brongegevens",
    "waterReviewHistory": "Geregistreerde intervallen",
    "waterReviewPriced": "Intervallen met geboekt bedrag",
    "waterReviewRecorded": "Oorspronkelijk geboekt bedrag (niet gecorrigeerd)",
    "waterReviewNoHistory": "Geen geregistreerde intervallen",
    "waterReviewHistoryNote": "Controleer historische gegevens vóór correctie van een geregistreerde bron. Oorspronkelijke bedragen blijven behouden.",
    "proposalClassifyWater": "Watertype",
    "proposalUnknownWater": "Onbekende watermeter",
    "proposalPriceMissing": "Niet gekoppeld",
    "proposalMeterSelected": "Meter",
    "proposalPriceSelected": "Kosten",
    "proposalReviewNote": "Je kunt de resterende keuzes later invullen.",
    "supplierMeterSources": "Meters voor reconciliatie (optioneel)",
    "supplierMeterHint": "Selecteer de fysieke afname- en injectiemeters waarop dit overzicht betrekking heeft. Bestaande koppelingen blijven behouden.",
    "supplierMeterMismatch": "Selecteer meters voor dezelfde bronsoort als het overzicht.",
    "comparisonStatus": "Metervergelijking",
    "comparison_not_selected": "Geen meters geselecteerd",
    "comparison_projection": "Prognose — geen werkelijke factuur",
    "comparison_conflicting_sources": "Conflicterende meterbronnen",
    "comparison_incomplete_coverage": "Onvolledige meetdekking",
    "comparison_incomplete_valuation": "Onvolledige prijsgegevens",
    "comparison_matched": "Metervergelijking beschikbaar",
    "matchedQuantity": "Gemeten afname",
    "quantityDifference": "Gefactureerd min gemeten",
    "componentCoverage": "Factuurdetails",
    "componentComplete": "Componenten sluiten aan",
    "componentPartial": "Onvolledige componenten",
    "contractCharge": "Geplande contractkost (optioneel)",
    "contractChargeHint": "Vul alleen een expliciet gepland bedrag in. Dit is een afzonderlijke prognose, geen extra kost boven op een leveranciersfactuur.",
    "genericCharge": "Algemene huishoudelijke kost",
    "contractChargeScope": "De contractkostidentiteit kan na opslaan niet wijzigen.",
    "comparison_incomplete_statement_period": "Leveranciersrapport betreft een onvoltooide facturatieperiode",
    "compareSupplier": "Vergelijk met meters",
    "supplierReviewNote": "Alleen-lezen vergelijking van dit rapport met de geselecteerde meters. Het rapport en de bronkoppelingen wijzigen niet.",
    "supplierReviewResult": "Gereviseerde vergelijking (niet opgeslagen)",
    "meterCutoff": "Meterafsluiting leverancier",
    "supplierReviewFailed": "Vergelijking niet geverifieerd. Vernieuw het rapport en selecteer de meters opnieuw.",
    "consumptionOutlook": "Gekende verbruiksprognose",
    "consumptionOutlookNote": "Alleen geregistreerd en gepland verbruik; geen volledige factuur of huishoudkost.",
    "providerQuantity": "Gerapporteerde hoeveelheid leverancier",
    "providerQuantityDifference": "Gerapporteerd min gemeten",
    "proposalPriceConnected": "Gekoppeld",
    "proposalQuantityWater": "Extra watermeter (geen kosten)",
    "proposalWaterSupply": "Leidingwatermeter",
    "proposalRainMeter": "Regenwatermeter",
    "refreshing": "Bezig met vernieuwen — vorige resultaten",
    "commodityOverride": "Commodity overschrijven",
    "addSupply": "Voorraad toevoegen",
    "newCommodity": "Nieuwe commodity",
    "domainDefault": "Domeinstandaard",
    "nativeMissing": "Gemiste registraties"
  },
  "fr": {
    "finance": "Finances",
    "overview": "Aperçu",
    "inventory": "Stock",
    "history": "Historique",
    "settings": "Paramètres",
    "refresh": "Actualiser",
    "loading": "Chargement…",
    "unavailable": "Indisponible",
    "denied": "Accès administrateur requis",
    "disabled": "Activez la carte Finance facultative",
    "setup": "Finance n’est pas encore configuré",
    "site": "Nom du site",
    "currency": "Devise",
    "save": "Enregistrer",
    "value": "Valeur du stock",
    "metered": "Coût net mesuré",
    "purchases": "Achats",
    "consumed": "Coût consommé",
    "adjustment": "Ajustements de stock",
    "incomplete": "Total du foyer non qualifié",
    "from": "Du",
    "to": "Au (exclusif)",
    "period": "Appliquer la période",
    "noStock": "Aucun stock enregistré",
    "unnamed": "Stock sans nom",
    "quantity": "Quantité",
    "plannedStockUse": "Usage planifié connu jusqu’à la fin de période",
    "conditionalReplenishment": "Complément possible jusqu’au minimum (plan partiel)",
    "remainingAfterPlans": "Restant après les plans connus",
    "projectedCarryingValue": "Valeur stock après les plans connus",
    "conditionalReplacementCost": "Coût d’achat éventuel (prix explicite seulement)",
    "partialPlan": "Données du plan incomplètes",
    "recordedReorder": "Estimation de réapprovisionnement (usage enregistré)",
    "sourceQuantity": "Quantité d’origine",
    "sourceUnit": "Unité d’origine",
    "stockUnitsPerSourceUnit": "Unités de stock par unité d’origine",
    "conversionHelp": "Laissez la quantité de stock vide pour saisir la quantité, l’unité et le facteur d’origine. Chaque conversion reste dans l’historique.",
    "average": "Coût unitaire moyen",
    "opening": "Stock initial",
    "purchase": "Achat",
    "consume": "Consommation",
    "stocktake": "Inventaire",
    "revalue": "Réévaluation",
    "name": "Nom du stock",
    "carrier": "Ressource",
    "unit": "Unité",
    "amount": "Valeur totale",
    "reason": "Motif",
    "confirm": "Confirmer",
    "cancel": "Annuler",
    "saved": "Enregistré et vérifié",
    "savedUnverified": "Enregistrement confirmé par le serveur. Vérification en attente ; vérifiez sans répéter l’action.",
    "verifyAgain": "Vérifier à nouveau",
    "failed": "Action non confirmée. Réessayez la même demande ou actualisez avant une autre action.",
    "retry": "Réessayer",
    "selectStock": "Sélectionner un stock",
    "noHistory": "Aucun mouvement",
    "more": "Autres mouvements disponibles",
    "olderHistory": "Afficher les enregistrements précédents",
    "historyLoadFailed": "Impossible de charger les enregistrements précédents. Réessayez ou actualisez.",
    "date": "Date",
    "quality": "Qualité",
    "confirmed": "Confirmé",
    "estimated": "Estimé",
    "unknown": "Inconnu",
    "actions": "Actions",
    "change": "Variation du stock",
    "carrying": "Valeur comptable",
    "evidence": "Coûts documentés",
    "noPeriod": "Aucune période sélectionnée",
    "tariffs": "Tarifs configurés",
    "rate": "Prix unitaire",
    "role": "Rôle de valorisation",
    "supply": "Fourniture",
    "export": "Injection",
    "allocation": "Allocation",
    "replenishment": "Prix d’achat de remplacement",
    "addTariff": "Ajouter une période tarifaire",
    "noTariffs": "Aucun tarif manuel enregistré",
    "siteZone": "Fuseau horaire du site",
    "tariffNote": "Les périodes ne peuvent pas se chevaucher. Les valeurs historiques ne sont pas recalculées.",
    "usage": "Consommation directe",
    "recordUsage": "Enregistrer la consommation",
    "usageNote": "Pour les articles non gérés en stock. Enregistrez la consommation ; Finance applique le prix valide à cette date.",
    "noUsage": "Aucune consommation directe enregistrée",
    "noUsageRates": "Aucun article de consommation configuré. Vous pouvez enregistrer un nouvel article avant de définir son prix.",
    "newUsageItem": "Enregistrer un nouvel article",
    "usageItem": "Article ou ressource",
    "unknownUsagePrice": "Sans prix valide, le coût reste inconnu. Ajoutez un prix dans les paramètres.",
    "usageAllocationChoice": "Allocation interne",
    "usageCost": "Coût de consommation directe",
    "minimum": "Stock minimum",
    "minimumNote": "Laissez vide pour désactiver le seuil. Un stock incertain n’est pas signalé comme vide.",
    "lowStock": "Stock faible",
    "quantityQuality": "Qualité de la quantité",
    "meters": "Sources de comptage",
    "addMeter": "Enregistrer le compteur",
    "replaceMeter": "Remplacer le compteur",
    "newMeter": "Nouveau compteur",
    "replaceMeterNote": "L'ancien compteur cesse d'enregistrer. Son historique est conservé. Le nouveau compteur commence avec un nouveau relevé ; toute période non mesurée reste inconnue.",
    "meter": "Compteur cumulatif natif",
    "meterNote": "Sélectionnez une mesure physique par source. Les remises à zéro et interruptions sont enregistrées comme lacunes, pas comme consommation estimée. Désactiver conserve l’historique.",
    "noMeters": "Aucun compteur enregistré",
    "noAvailableMeters": "Aucun compteur cumulatif non enregistré",
    "enableMeter": "Activer le compteur",
    "disableMeter": "Désactiver le compteur",
    "baseline": "Référence disponible",
    "enabled": "Activé",
    "disabledMeter": "Désactivé",
    "recordedCost": "Coût net de consommation enregistré connu",
    "supplyCost": "Coût de fourniture mesuré",
    "exportRevenue": "Recettes d’injection",
    "meteredAllocation": "Allocation interne mesurée",
    "usageAllocation": "Allocation interne directe",
    "valuationConflict": "Sources de consommation conflictuelles",
    "unknownAmounts": "Enregistrements sans prix",
    "estimatedAmounts": "Enregistrements estimés",
    "excludedAmounts": "Enregistrements exclus",
    "periodNote": "Uniquement les coûts enregistrés connus. Les achats, ajustements de stock et allocations internes ne sont pas ajoutés au coût net de consommation.",
    "byDomain": "Par domaine",
    "byAsset": "Par équipement",
    "allocationUnknown": "Allocations sans prix",
    "allocationNote": "Les allocations font partie de la consommation, pas des frais supplémentaires du foyer.",
    "forecast": "Coût net prévisionnel connu",
    "forecastNote": "Quantités futures issues des sources uniquement ; ni prévision complète ni coût réel.",
    "forecastPriced": "Intervalles prévisionnels valorisés",
    "forecastAllocation": "Allocation interne prévisionnelle",
    "forecastIncomplete": "Les données prévisionnelles sont incomplètes",
    "scopeNote": "Montants enregistrés et projetés pour cette sélection uniquement. La couverture complète n’est pas certifiée.",
    "backfill": "Importer l’historique du compteur",
    "backfillPreview": "Vérifier l’historique",
    "backfillConfirm": "Importer les heures vérifiées",
    "backfillNote": "Seuls les cumuls horaires consécutifs manquants de Recorder sont importés (31 jours maximum). Données estimées ; les montants et relevés existants sont conservés.",
    "backfillNew": "Heures à importer",
    "backfillExisting": "Déjà enregistrées",
    "backfillOverlap": "Historique chevauchant (conservé)",
    "backfillMissing": "Heures sans données utilisables",
    "backfillUnpriced": "Heures sans tarif historique",
    "backfillImported": "Historique importé",
    "backfillRecorder": "Recorder natif est indisponible.",
    "tariffProviders": "Sources tarifaires",
    "tariffProviderNote": "Sélectionnez une source qualifiée par ressource et direction. Les tarifs datés existants restent distincts ; les chevauchements ne sont pas résolus automatiquement.",
    "selectProvider": "Utiliser la source",
    "deselectProvider": "Ne plus utiliser la source",
    "providerSelected": "Source sélectionnée",
    "providerNotSelected": "Non sélectionnée",
    "supplierCosts": "Coûts fournisseurs",
    "supplierNote": "Les montants déclarés et estimés sont distincts de la consommation enregistrée. Ils ne sont jamais ajoutés au total enregistré.",
    "supplier": "Fournisseur",
    "contract": "Contrat",
    "supplierBasis": "Justificatif",
    "provider_estimate": "Estimation fournisseur",
    "supplier_reported": "Déclaré par le fournisseur",
    "supplier_final": "Décompte définitif",
    "billedQuantity": "Quantité facturée",
    "billedUnit": "Unité facturée",
    "supplierEnergy": "Coût énergie",
    "supplierNetwork": "Coût réseau",
    "supplierFixed": "Frais fixes",
    "supplierCapacity": "Frais de capacité",
    "supplierTax": "Taxes",
    "supplierCredit": "Crédit injection (signé)",
    "supplierOther": "Autres frais",
    "supplierComplete": "Détail complet",
    "matchedMeter": "Coût enregistré correspondant",
    "difference": "Écart avec le coût enregistré correspondant",
    "addSupplier": "Ajouter un montant fournisseur",
    "reviseSupplier": "Mettre à jour le montant provisoire",
    "day": "Aujourd’hui",
    "week": "Cette semaine",
    "month": "Ce mois",
    "year": "Cette année",
    "missingAssets": "Équipements sélectionnés sans données",
    "semanticOwner": "Domaine (facultatif)",
    "semanticAsset": "Identifiant équipement (facultatif)",
    "semanticNote": "Utilisez l’identité exacte du domaine existant. Laissez les deux champs vides pour l’identité native du compteur. Le mappage est immuable.",
    "trend": "Évolution de la période",
    "trendNote": "Les montants enregistrés et prévus restent distincts. Les intervalles manquants ou à cheval ne sont pas des zéros.",
    "trendExcluded": "Intervalles à cheval sur les limites du graphique",
    "trendNoData": "Aucune donnée d’évolution qualifiée",
    "hour": "Cette heure",
    "elapsed": "Écoulé",
    "previous": "Période précédente",
    "last_year": "Même période l’an dernier",
    "resourceEvidence": "Données de ressources connues",
    "effectiveRate": "Prix signé effectif",
    "coverageUnverified": "Couverture non certifiée",
    "nonfinancial": "Quantité uniquement",
    "nextForecast": "Prévision de la prochaine période complète",
    "historicalReference": "Référence historique",
    "historicalReferenceNote": "Trois périodes closes pondérées ; ni plan, ni tarif, ni facture.",
    "validitySensor": "Capteur de validité (facultatif)",
    "validityState": "État valide",
    "none": "Aucun",
    "activityCosts": "Coûts par activité",
    "currentActivity": "Activité actuelle",
    "previousActivity": "Activité précédente",
    "activityUnavailable": "Aucune activité qualifiée",
    "allocationGroups": "Groupes d’affectation",
    "groupName": "Nom du groupe",
    "groupMeters": "Sélectionner des compteurs distincts",
    "groupConfirm": "Je confirme que ces compteurs ne se recouvrent pas",
    "groupRegister": "Enregistrer le groupe",
    "groupNote": "Sous-total du groupe; jamais ajouté au coût du foyer",
    "legacyReferences": "Montants historiques provisoires",
    "legacyReferenceNote": "Référence uniquement — exclue des coûts réels et des prévisions",
    "provider_projection": "Projection fournisseur",
    "nonstockPurchase": "Achat hors stock",
    "expense": "Dépense ponctuelle",
    "recordPurchase": "Enregistrer un achat",
    "recordExpense": "Enregistrer une dépense",
    "purchaseRate": "Utiliser le prix d'achat enregistré",
    "expenseNote": "Achats et dépenses séparés des coûts de consommation.",
    "recurringCosts": "Coûts récurrents",
    "recurringForecast": "Dépenses récurrentes prévues",
    "recurringCharge": "Charge récurrente",
    "monthly": "Mensuel",
    "yearly": "Annuel",
    "addRecurring": "Ajouter une charge récurrente",
    "editRecurring": "Modifier la charge récurrente",
    "recurringNote": "Charges futures uniquement ; ni paiement ni prévision de consommation.",
    "financeConditions": "Alertes financières",
    "conditionAdd": "Ajouter une condition",
    "conditionEdit": "Modifier la condition",
    "conditionType": "Condition",
    "actual_budget": "Seuil de coût enregistré",
    "forecast_budget": "Seuil de coût prévisionnel",
    "missing_valuation": "Données financières incomplètes",
    "contract_expiry": "Expiration du contrat ou du tarif",
    "stock_depletion": "Épuisement prévu du stock",
    "tariff_change": "Changement de tarif",
    "stock_correction": "Correction significative du stock",
    "period_summary": "Résumé financier périodique",
    "threshold": "Seuil",
    "leadDays": "Délai (jours)",
    "conditionScope": "Périmètre",
    "household": "Foyer",
    "conditionActive": "Actif",
    "conditionResolved": "Résolu",
    "conditionNormal": "Normal",
    "conditionPulse": "Observé",
    "conditionNote": "Finance évalue la condition ; Notifications gère les destinataires et la livraison. Des données inconnues ne clôturent pas une alerte.",
    "conditionSchedule": "Planifier le résumé via une automatisation Home Assistant autorisée ; aucun montant n'est publié.",
    "publishSummary": "Publier la période terminée",
    "actualGroup": "Compteurs réels",
    "forecastGroup": "Sources de prévision",
    "qualifiedSources": "Sources qualifiées",
    "conditionNoSource": "Aucune source qualifiée correspondante.",
    "tariffOutputs": "Capteurs de prix natifs",
    "publishRate": "Publier le capteur de prix",
    "stopRate": "Arrêter la publication",
    "outputNote": "Activer uniquement si le prix peut être visible aux utilisateurs Home Assistant. Prix manquants ou concurrents indisponibles.",
    "reviseTariff": "Modifier le tarif futur",
    "reviseTariffNote": "Choisir la date locale future. Les valorisations existantes ne changent jamais.",
    "billingUnit": "Unité facturée (facultatif)",
    "billingFactor": "Unités facturées par unité mesurée (facultatif)",
    "householdSettings": "Paramètres du foyer",
    "domainSettings": "Paramètres par domaine",
    "financialEvidence": "Justificatifs financiers",
    "unassigned": "Non attribué",
    "versionMismatch": "Versions module/backend différentes",
    "actual": "Réel",
    "sourceDetails": "Détails des sources",
    "customPeriod": "Période personnalisée",
    "domainResources": "Ressources par domaine",
    "manageSuppliers": "Gérer les fournisseurs",
    "netKpi": "Coût net connu",
    "forecastKpi": "Prévision",
    "pricesContracts": "Prix et contrats",
    "sourceManagement": "Gestion des sources",
    "financeActivity": "Stock, consommation et historique",
    "supplierDetails": "Justificatifs et rapprochement fournisseur",
    "allocationScope": "Non ajouté au total du foyer",
    "stockBalance": "Stock",
    "groupEvidence": "Justificatifs du groupe",
    "unnamedAsset": "Nom de l’actif indisponible",
    "assetIdentity": "Identité de l’actif",
    "sourceIdentity": "Identité de la source",
    "stockDetails": "Détails du stock",
    "edit": "Modifier",
    "allocationGroup": "Groupe d’affectation",
    "historicalOnly": "Données historiques",
    "incompleteValuation": "Valorisation incomplète",
    "periodDetails": "Autres périodes",
    "overviewTitle": "Finances du foyer",
    "overviewIntro": "Coûts, revenus et prévisions issus de sources qualifiées.",
    "configure": "Ouvrir les paramètres",
    "setupIntro": "Vérifiez la configuration du foyer dans Paramètres pour afficher votre aperçu financier.",
    "noFinancialEvidence": "Aucune donnée financière qualifiée pour l’instant",
    "startWithSources": "Enregistrez une source et un tarif, ou ajoutez du stock dans Paramètres. Une donnée manquante ne vaut pas zéro.",
    "coverage": "Couverture",
    "covered": "Qualifiée",
    "partial": "Partielle",
    "versionRecovery": "Le navigateur utilise un ancien module Finance. Rechargez cet onglet. Si l’alerte persiste, effacez les données en cache du site et rouvrez Finance.",
    "reloadBrowser": "Recharger la page",
    "financialHistory": "Historique financier",
    "stockHistory": "Mouvements de stock",
    "heroInventoryIntro": "Suivez les stocks du foyer, leur valeur enregistrée et leurs mouvements.",
    "heroUsageIntro": "Enregistrez séparément les consommations directes, achats et dépenses.",
    "heroHistoryIntro": "Comparez les coûts enregistrés par période et consultez leurs justificatifs.",
    "heroSettingsIntro": "Gérez le périmètre des rapports, les sources, les tarifs et les conditions financières.",
    "usageTab": "Utilisation",
    "activityIdentity": "Identité de l’activité",
    "proposalTitle": "Votre foyer",
    "proposalIntro": "Vérifiez vos compteurs et fournisseurs.",
    "proposalConfirm": "Enregistrer les sources",
    "proposalSkip": "Pas maintenant",
    "proposalChoose": "Choisir une source de prix",
    "proposalConfigured": "Déjà configuré",
    "proposalManual": "Votre propre tarif est conservé",
    "proposalUnavailable": "Source temporairement indisponible",
    "proposalElectricity": "Électricité",
    "proposalGas": "Gaz",
    "proposalWater": "Eau de ville",
    "proposalImport": "Achat",
    "proposalExport": "Injection",
    "proposalAllocation": "Répartition des coûts",
    "proposalReplacement": "Prix de remplacement",
    "proposalNoSelection": "Choisissez une source ou reportez cette étape.",
    "proposalHousehold": "Configurer les coûts du foyer",
    "proposalConfirmHousehold": "Confirmer la configuration",
    "proposalNoSources": "Aucune source utilisable trouvée. Vous pouvez confirmer le foyer et ajouter des sources plus tard.",
    "proposalAdvanced": "Modifier le foyer ou la devise",
    "proposalChanged": "La configuration n’a pas pu être confirmée. Vérifiez la proposition actualisée.",
    "proposalSupplierTitle": "Factures et coûts estimés",
    "proposalSupplierIntro": "Nous pouvons aussi conserver les coûts de vos fournisseurs, séparément des coûts calculés de consommation.",
    "proposalEstimate": "Estimation du fournisseur",
    "proposalForecast": "Prévision du fournisseur",
    "proposalReported": "Coûts déclarés par le fournisseur",
    "proposalFinal": "Facture définitive",
    "proposalProviderPrices": "Prix du contrat",
    "proposalSourceError": "Cette source nécessite une vérification. Les coûts existants sont conservés.",
    "proposalMetersTitle": "Vos compteurs",
    "proposalRainwater": "Eau de pluie",
    "proposalMeter": "Compteur",
    "proposalExistingMeter": "Compteur ou historique existant conservé",
    "proposalNoMeters": "Aucun compteur supplémentaire utilisable trouvé. Les compteurs et l’historique existants sont conservés.",
    "proposalMeterIntro": "Nous utilisons les compteurs déjà sélectionnés dans votre domicile. Vérifiez l’eau potable et l’eau de pluie si un choix est nécessaire.",
    "proposalSuggested": "Proposé",
    "proposalAttention": "Choix nécessaire",
    "proposalDeferred": "À compléter plus tard",
    "proposalReady": "Déjà configuré",
    "proposalNone": "Aucune source choisie",
    "proposalMeterMissing": "Aucun compteur adapté trouvé",
    "proposalMeterChoice": "Choisir un compteur",
    "proposalPriceChoice": "Choisir une source de prix",
    "proposalBillChoice": "Choisir un relevé de coûts",
    "proposalDetails": "Détails des sources",
    "proposalMeterImport": "Consommation",
    "proposalMeterExport": "Injection",
    "proposalQuantityOnly": "Quantité uniquement — sans tarif d’eau potable",
    "proposalUnclassifiedWater": "Eau non classée",
    "proposalAuthorityReview": "Le compteur ne correspond pas à la source. Désactivez et vérifiez la configuration.",
    "waterReviewAuthority": "Source actuelle",
    "waterReviewHistory": "Intervalles enregistrés",
    "waterReviewPriced": "Intervalles avec montant enregistré",
    "waterReviewRecorded": "Montant original enregistré (non corrigé)",
    "waterReviewNoHistory": "Aucun intervalle enregistré",
    "waterReviewHistoryNote": "Vérifiez l’historique avant de corriger la source. Les montants originaux sont conservés.",
    "proposalClassifyWater": "Type d’eau",
    "proposalUnknownWater": "Compteur d’eau non classé",
    "proposalPriceMissing": "Non connecté",
    "proposalMeterSelected": "Compteur",
    "proposalPriceSelected": "Coûts",
    "proposalReviewNote": "Vous pourrez compléter les choix restants plus tard.",
    "supplierMeterSources": "Compteurs pour le rapprochement (facultatif)",
    "supplierMeterHint": "Sélectionnez les compteurs physiques de consommation et d'injection concernés. Les liens existants sont conservés.",
    "supplierMeterMismatch": "Sélectionnez les compteurs de la même ressource que le relevé.",
    "comparisonStatus": "Comparaison des compteurs",
    "comparison_not_selected": "Aucun compteur sélectionné",
    "comparison_projection": "Projection — pas une facture réelle",
    "comparison_conflicting_sources": "Sources de mesure en conflit",
    "comparison_incomplete_coverage": "Couverture des mesures incomplète",
    "comparison_incomplete_valuation": "Données tarifaires incomplètes",
    "comparison_matched": "Comparaison disponible",
    "matchedQuantity": "Quantité fournie mesurée",
    "quantityDifference": "Quantité facturée moins mesurée",
    "componentCoverage": "Détail de la facture",
    "componentComplete": "Composantes rapprochées",
    "componentPartial": "Composantes incomplètes",
    "contractCharge": "Charge contractuelle planifiée (facultatif)",
    "contractChargeHint": "Saisissez uniquement un montant planifié explicite. Il s'agit d'une projection distincte, pas d'un supplément à la facture.",
    "genericCharge": "Dépense générale du foyer",
    "contractChargeScope": "L'identité de la charge contractuelle ne peut plus être modifiée après enregistrement.",
    "comparison_incomplete_statement_period": "Le relevé concerne une période de facturation non terminée",
    "compareSupplier": "Comparer aux compteurs",
    "supplierReviewNote": "Comparaison en lecture seule de ce relevé avec les compteurs sélectionnés. Aucun relevé ni lien de source n'est modifié.",
    "supplierReviewResult": "Comparaison vérifiée (non enregistrée)",
    "meterCutoff": "Date de relevé du fournisseur",
    "supplierReviewFailed": "Comparaison non vérifiée. Actualisez le relevé et sélectionnez à nouveau les compteurs.",
    "consumptionOutlook": "Projection de consommation connue",
    "consumptionOutlookNote": "Consommation enregistrée et planifiée uniquement ; ni facture complète ni coût total du foyer.",
    "providerQuantity": "Quantité déclarée par le fournisseur",
    "providerQuantityDifference": "Quantité déclarée moins mesurée",
    "proposalPriceConnected": "Connecté",
    "proposalQuantityWater": "Compteur supplémentaire (sans coût)",
    "proposalWaterSupply": "Compteur d’eau de ville",
    "proposalRainMeter": "Compteur d’eau de pluie",
    "refreshing": "Actualisation — résultats précédents",
    "commodityOverride": "Tarif spécifique au domaine",
    "addSupply": "Ajouter un stock",
    "newCommodity": "Nouvelle ressource",
    "domainDefault": "Valeur par défaut du domaine",
    "nativeMissing": "Enregistrements manquants"
  }
};
const SUPPLIER_FIELDS={energy:"supplierEnergy",network:"supplierNetwork",fixed:"supplierFixed",capacity:"supplierCapacity",tax:"supplierTax",export_credit:"supplierCredit",other:"supplierOther"};
const FINANCE_URL=import.meta.url;
const FINANCE_CSS=":host{display:block;min-width:0;max-width:100%;box-sizing:border-box}.rhi-ux-root,.rhiUxPage{min-width:0;max-width:100%;box-sizing:border-box}.rhiUxPageContent{grid-template-columns:minmax(0,1fr);min-width:0}.rhiUxPageContent>*{min-width:0;max-width:100%;box-sizing:border-box}.finance-form label{min-width:0;overflow-wrap:anywhere}.finance-form input,.finance-form select{width:100%;box-sizing:border-box}.finance-form{display:grid;gap:var(--rhi-space-3);grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));padding:var(--rhi-space-3)}.finance-form label{display:grid;gap:var(--rhi-space-1)}.finance-form input,.finance-form select{min-width:0;font:inherit;min-height:var(--rhi-control-h);border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-sm);padding:var(--rhi-space-2);background:var(--rhi-color-surface);color:var(--rhi-color-text)}.finance-list{display:grid;gap:var(--rhi-space-3)}.finance-trend{display:grid;gap:var(--rhi-space-2);max-height:26rem;overflow:auto}.finance-trend-row{display:grid;grid-template-columns:minmax(5em,1fr) minmax(7em,1fr) minmax(7em,1fr);gap:var(--rhi-space-2);align-items:center}.finance-trend-track{display:flex;align-items:center;justify-content:center;position:relative;height:.45rem;background:var(--rhi-color-line);border-radius:var(--rhi-radius-sm)}.finance-trend-track span{position:absolute;height:100%;width:var(--trend-width);background:currentColor}.finance-trend-track .positive{left:50%}.finance-trend-track .negative{right:50%}.finance-trend-cell{display:grid;gap:var(--rhi-space-1);min-width:0;overflow-wrap:anywhere}.finance-trend-row small{font-size:.85em}.finance-standalone .rhiUxStatusItem{display:grid;grid-template-columns:24px minmax(0,1fr);align-items:center;gap:6px;padding:9px;min-height:74px}.finance-standalone .rhiUxStatusItem:has(.rhiUxStatusCopy b){min-width:0}@media(max-width:520px){.finance-standalone .rhiUxStatusItem{grid-template-columns:1fr;align-content:start;gap:3px}}.finance-standalone .rhiUxStatusIcon{width:24px;height:24px;background:transparent}.finance-standalone .rhiUxStatusCopy{width:100%}.finance-standalone .rhiUxStatusCopy small{font-size:11px;line-height:1.25;white-space:normal}.finance-standalone .rhiUxStatusCopy b{font-size:clamp(13px,2vw,19px);overflow:visible;white-space:normal;overflow-wrap:anywhere;line-height:1.25}.finance-standalone .finance-period .rhiUxContextBar{padding:0;border:0;background:transparent;box-shadow:none}.finance-standalone .finance-period .rhiUxContextControls{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));width:100%;gap:4px}.finance-standalone .finance-period .rhiUxContextControl{font-size:11px;padding:7px 3px;white-space:normal;min-width:0}.finance-standalone .finance-period .rhiUxContextControl.active{background:var(--rhi-color-primary);color:white}.finance-standalone .finance-list{gap:8px}.finance-standalone .finance-household{display:grid;gap:0;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface);overflow:hidden}.finance-standalone .finance-household>.rhiUxDomainDisclosure,.finance-standalone .finance-household>[data-finance-supplier-settings]>.rhiUxDomainDisclosure{border:0;border-radius:0;margin:0;box-shadow:none;border-bottom:1px solid var(--rhi-color-line)}.finance-standalone .rhiUxDomainDisclosure[open]>summary{background:var(--rhi-color-primary-soft)}.finance-standalone .finance-group-members{display:grid;gap:4px}.finance-standalone .finance-group-members>.rhiUxDomainDisclosure{margin:0}.finance-standalone .finance-setting-item h4{margin:8px 0}.finance-standalone .finance-setting-item .rhiUxAssetCardShell{box-shadow:none}.finance-standalone .finance-secondary{display:grid;gap:8px}.finance-standalone .rhiUxWriteFeedback[data-state=\"success\"]{margin:0;font-size:11px}.finance-standalone .rhiUxPageContent{gap:8px}.finance-standalone .finance-stock-setting{display:grid;gap:8px}.finance-standalone .finance-stock-setting .rhiUxAssetIdentity h2{font-size:14px;margin:0}.finance-standalone .finance-stock-minimum{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:8px;align-items:center;border-top:1px solid var(--rhi-color-line);padding:8px 0}.finance-standalone .finance-stock-minimum .rhiUxQuickActionBar{padding:0;margin:0;border:0;box-shadow:none;background:transparent}.finance-standalone .finance-stock-minimum .rhiUxQuickActionBar small{display:none}.finance-standalone .rhiUxAssetFactGrid b,.finance-standalone .rhiUxAssetFactGrid small{white-space:normal;overflow-wrap:anywhere}.finance-standalone .rhiUxDomainDisclosure>summary{min-height:52px;padding-block:8px}.finance-standalone .finance-group-members .rhiUxDomainDisclosure>div{padding:4px 8px;background:transparent}.finance-standalone .finance-group-members .rhiUxDomainDisclosure .rhiUxDomainDisclosure{border:0;border-bottom:1px solid var(--rhi-color-line);border-radius:0;background:transparent}.finance-standalone .finance-group-members .rhiUxDomainDisclosure .rhiUxDomainDisclosure>summary{min-height:40px;padding-block:5px}.finance-standalone .finance-group-members .rhiUxDomainDisclosure .rhiUxDomainDisclosure>summary>ha-icon{--mdc-icon-size:18px;flex-basis:18px}.finance-standalone .finance-stock-setting{padding:6px 8px}.finance-standalone .finance-stock-minimum{padding:4px 0}.finance-standalone .finance-stock-minimum .rhiUxQuickAction{min-height:32px}.finance-standalone .finance-setting-item{margin:0}.finance-standalone .finance-setting-item+.finance-setting-item{margin-top:6px}.finance-standalone .finance-secondary .rhiUxDomainDisclosure>summary{min-height:44px}.finance-standalone .rhiUxPageContent{margin-top:8px}.finance-standalone .finance-group-members .rhiUxDomainDisclosureIdentity small{font-size:11px}.finance-form.finance-proposal{grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));padding:0;max-width:1100px;gap:var(--rhi-space-3);align-items:start}.finance-proposal-footer{grid-column:1/-1}.finance-proposal-card{min-width:0;display:grid;gap:var(--rhi-space-2);padding:var(--rhi-space-3);background:var(--rhi-color-surface);border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md)}.finance-proposal-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap}.finance-proposal-head h4{font-size:1.05rem;margin:0;display:flex;align-items:center;gap:10px}.finance-resource-icon{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px;color:var(--resource-accent,var(--rhi-color-muted));background:color-mix(in srgb,var(--resource-accent,var(--rhi-color-muted)) 12%,transparent)}.finance-resource-icon ha-icon{--mdc-icon-size:22px}.finance-proposal-card[data-proposal-resource=electricity]{--resource-accent:#b7791f}.finance-proposal-card[data-proposal-resource=gas]{--resource-accent:#c05621}.finance-proposal-card[data-proposal-resource=water]{--resource-accent:#2673b8}.finance-proposal-card[data-proposal-resource=rainwater]{--resource-accent:#16836e}.finance-proposal-summary{display:grid;gap:4px;overflow-wrap:anywhere}.finance-proposal-summary p{margin:0}.finance-proposal-state{font-size:.85em;font-weight:600}.finance-proposal-exceptions,.finance-proposal-details{display:grid;gap:var(--rhi-space-2);min-width:0}.finance-proposal-card label{min-width:0}.finance-proposal-card select{width:100%;max-width:100%}.finance-proposal-card details{margin:0}.finance-proposal-card details summary{cursor:pointer;min-height:36px;align-content:center}.finance-proposal-card details>div{padding-block:8px}.finance-proposal-footer{display:grid;gap:8px;justify-items:start}.finance-proposal-footer p{margin:0}.finance-proposal-footer button{min-height:44px}@media(max-width:520px){.finance-proposal-footer button{width:100%}}";
const FINANCE_HERO_IMAGES=Object.freeze({overview:"overview",inventory:"inventory",usage:"usage",history:"history",settings:"settings"});
const fe=rhiUxEscape;
function financeField(name,label,value="",required=true,type="text"){return '<label>'+fe(label)+'<input name="'+fe(name)+'" type="'+type+'" value="'+fe(value)+'" '+(required?'required':'')+'></label>';}
class FinanceCard extends HTMLElement{
 static getStubConfig(){return {type:"custom:rhi-finance-card"};}
 constructor(){super();this.attachShadow({mode:"open"});this.page="overview";this.generation=0;this.started=false;this.data=null;this.pending=null;this.edit=null;this.busy=false;}
 contextual(){return this.config?.owner!==undefined||this.config?.asset_id!==undefined||this.config?.asset_ids!==undefined;}
 inventoryScope(){return this.contextual()&&this.config?.inventory===true&&typeof this.config.owner==="string"&&this.config.owner.trim()&&(typeof this.config.asset_id==="string"&&this.config.asset_id.trim()||Array.isArray(this.config.asset_ids)&&this.config.asset_ids.length)?{owner:this.config.owner,...(this.config.asset_id!==undefined?{asset_id:this.config.asset_id}:{asset_ids:this.config.asset_ids})}:null;}
 stockWritable(){return !this.contextual()||!!this.inventoryScope()&&this.config?.read_only!==true;}
 openingAllowed(){const scope=this.inventoryScope();return this.stockWritable()&&(!this.contextual()||!!scope&&(scope.asset_id!==undefined||scope.asset_ids?.length===1));}
 stockPages(){return this.contextual()?["overview",...(this.inventoryScope()?["inventory","history"]:[])]:["overview","inventory","usage","history","settings"];}
 setConfig(config){this.config=config||{};this.openSettingGroups=new Set();this.openDomains=new Set();this.openSupplierSettings=false;this.usageDisclosureKey=null;this.usageNewOpen=undefined;this.page="overview";this.data=null;this.loadedKey=null;this.refreshing=false;this.pending=null;this.edit=null;this.historyImport=null;this.selected=null;this.busy=false;this.feedback=null;this.inlineForm=null;this.started=false;this.generation++;this.start();}
 set hass(hass){const changed=this.h?.user?.id!==hass?.user?.id||this.h?.user?.is_admin!==hass?.user?.is_admin;this.h=hass;if(changed){this.openSettingGroups=new Set();this.generation++;this.started=false;this.data=null;this.loadedKey=null;this.refreshing=false;this.pending=null;this.edit=null;this.historyImport=null;this.busy=false;this.feedback=null;this.inlineForm=null;}this.start();}
 connectedCallback(){this.start();}
 disconnectedCallback(){this.generation++;this.started=false;this.data=null;this.loadedKey=null;this.refreshing=false;this.pending=null;this.historyImport=null;this.inlineForm=null;this.busy=false;}
 getCardSize(){return 6;}
 start(){if(this.isConnected&&this.config&&this.h&&!this.started){this.started=true;void this.refresh();}}
 locale(){return this.h?.locale?.language||"en";}
 t(key){return rhiUxTranslate(FINANCE_COPY,key,{locale:this.locale(),fallback:FINANCE_COPY.en[key]||FINANCE_COPY.en.unknown});}
 money(value){return rhiUxFormatCurrency(value,this.data?.settings?.currency||"EUR",{locale:this.locale()});}
 num(value){return rhiUxFormatNumber(value,{locale:this.locale(),maximumFractionDigits:6});}
 periodQuery(){return {...(this.range?{start_date:this.range.from,end_date:this.range.to}:{period:this.period||"month",include_comparisons:true,include_next_forecast:true}),include_trend:true,include_asset_breakdown:true};}
 activityView(rows){if(!Array.isArray(rows))return "";const t=k=>this.t(k);if(!rows.length)return rhiUxState({title:t("activityUnavailable"),state:"empty"});const date=value=>new Intl.DateTimeFormat(this.locale(),{dateStyle:"short",timeStyle:"short"}).format(new Date(value));return '<h3>'+fe(t("activityCosts"))+'</h3>'+rows.map(row=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:t(row.phase==="active"?"currentActivity":"previousActivity"),subtitle:this.assetLabel(row.owner??this.config?.owner,row.asset_id)+" · "+date(row.start_at)+" – "+date(row.end_at)}),facts:rhiUxAssetFactGrid([...(row.summary?.resources||[]).map(r=>({label:r.carrier+" · "+t(r.role),value:this.num(r.quantity)+" "+r.unit+" · "+this.money(r.amount)})),{label:t("quality"),value:row.coverage_complete?t("confirmed"):t("coverageUnverified")}]),details:this.assetIdentity(row.owner??this.config?.owner,row.asset_id,null,row.activity_id)})).join("");}
 historicalView(nextForecast){const rows=nextForecast?.historical_reference||[];if(!rows.length)return "";const t=k=>this.t(k);return '<h3>'+fe(t("historicalReference"))+'</h3><p>'+fe(t("historicalReferenceNote"))+'</p>'+rows.map(r=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:r.carrier+" · "+r.unit,subtitle:[r.owner?this.domainTitle(r.owner):"",r.asset_id?this.assetLabel(r.owner,r.asset_id):""].filter(Boolean).join(" · ")}),facts:rhiUxAssetFactGrid([{label:t("quantity"),value:this.num(r.quantity)+" "+r.unit},{label:t("effectiveRate"),value:this.money(r.reference_signed_rate)+" / "+r.unit},{label:t("amount"),value:this.money(r.amount)},{label:t("quality"),value:t(r.quality)}]),details:this.assetIdentity(r.owner,r.asset_id,r.source_id)})).join("");}
 periodControl(compact=false){const t=k=>this.t(k),calendar=this.data?.context?.calendar||this.data?.summary?.calendar,from=this.range?.from||calendar?.start_date||"",to=this.range?.to||calendar?.end_date||"";return (compact?'<div class="finance-period">':"")+rhiUxContextBar({label:compact?"":t("period"),controls:["hour","day","week","month","year"].map(id=>({label:t(id),target:"period:"+id,pressed:!this.range&&(this.period||"month")===id,enabled:!this.busy&&!this.pending}))})+rhiUxAssetDisclosure({title:t("customPeriod"),open:!!this.range,content:'<form class="finance-form" data-form="period">'+financeField("from",t("from"),from,true,"date")+financeField("to",t("to"),to,true,"date")+'<button class="rhiUxQuickAction primary" type="submit">'+fe(t("period"))+'</button></form>'})+(compact?'</div>':"");}
 resourceView(actual,forecast,comparisons,nextForecast){const t=k=>this.t(k);const rows=actual?.resources||[],projected=forecast?.resources||[],next=nextForecast?.forecast?.resources||[];const identity=r=>JSON.stringify([r.carrier,r.unit,r.role,r.owner,r.asset_id,r.source_id]);const periods=[["elapsed",comparisons?.elapsed?.resources||[]],["previous",comparisons?.previous?.resources||[]],["last_year",comparisons?.last_year?.resources||[]]];const keys=new Map([...rows,...projected,...next,...periods.flatMap(([,rs])=>rs)].map(r=>[identity(r),r]));if(!keys.size)return "";const cell=(rs,key)=>{const r=rs.find(x=>identity(x)===key);return r?(r.role==="expense"?"":this.num(r.quantity)+" "+r.unit)+(r.role==="nonfinancial"?"":" · "+this.money(r.amount)+(r.effective_signed_rate!=null?" · "+t("effectiveRate")+": "+this.money(r.effective_signed_rate)+"/"+r.unit:""))+(r.quantity_complete&&(r.role==="nonfinancial"||r.amount_complete)?"":" · "+t("coverageUnverified"))+(r.native_missing_before_count?" · "+t("nativeMissing")+": "+this.num(r.native_missing_before_count):""):t("unknown");};return '<h3>'+fe(t("resourceEvidence"))+'</h3><p>'+fe(t("coverageUnverified"))+'</p>'+[...keys].map(([key,r])=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:r.carrier+" · "+r.unit,subtitle:[t(r.role==="purchase"?"nonstockPurchase":r.role),r.owner?this.domainTitle(r.owner):"",r.asset_id?this.assetLabel(r.owner,r.asset_id):""].filter(Boolean).join(" · ")}),facts:rhiUxAssetFactGrid([{label:t(r.role==="nonfinancial"?"quantity":"recordedCost"),value:cell(rows,key)},{label:t("forecast"),value:cell(projected,key)},...(nextForecast?[{label:t("nextForecast"),value:cell(next,key)}]:[]),...(comparisons?periods.map(([id,rs])=>({label:t(id),value:cell(rs,key)})):[])]),details:this.assetIdentity(r.owner,r.asset_id,r.source_id)})).join("");}
 supplierView(rows,editable=false,comparisons=null){const t=k=>this.t(k),periods=["elapsed","previous","last_year"],history=periods.filter(p=>comparisons?.[p]?.supplier_statements?.length);if(!editable&&!rows?.length&&!history.length)return "";const cards=(items,canEdit)=>'<div class="finance-list">'+(items||[]).map((row,i)=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:row.supplier+" · "+row.carrier,subtitle:t(row.basis)+(row.review_preview?" · "+t("supplierReviewResult"):"")}),facts:rhiUxAssetFactGrid([{label:t("amount"),value:this.money(row.amount)},...Object.entries(row.components||{}).map(([k,v])=>({label:t(SUPPLIER_FIELDS[k]),value:this.money(v)})),{label:t(row.basis==="supplier_final"?"billedQuantity":"providerQuantity"),value:row.billed_quantity==null?t("unknown"):this.num(row.billed_quantity)+" "+row.billed_unit},{label:t("matchedMeter"),value:this.money(row.matched_meter_amount)},{label:t("difference"),value:this.money(row.difference)},...(row.comparison_status?[{label:t("comparisonStatus"),value:t("comparison_"+row.comparison_status)}]:[]),...(row.billed_quantity!=null?[{label:t("matchedQuantity"),value:row.matched_meter_quantity==null?t("unknown"):this.num(row.matched_meter_quantity)+" "+row.billed_unit},{label:t(row.basis==="supplier_final"?"quantityDifference":"providerQuantityDifference"),value:row.quantity_difference==null?t("unknown"):this.num(row.quantity_difference)+" "+row.billed_unit}]:[]),{label:t("componentCoverage"),value:t(row.components_complete?"componentComplete":"componentPartial")}]),actions:canEdit?((row.basis!=="supplier_final"&&row.source_id.startsWith("finance.manual_supplier:")?this.button("reviseSupplier","supplier:"+i):"")+(row.basis!=="provider_projection"&&!row.meter_source_ids?.length&&this.supplierMeterOptions(row).length?this.button("compareSupplier","supplier-review:"+i):"")):"",details:rhiUxAssetDisclosure({title:t("sourceDetails"),content:rhiUxAssetFactGrid([{label:t("contract"),value:row.contract_id},{label:t("sourceIdentity"),value:row.source_id},...(row.meter_cutoff_at?[{label:t("meterCutoff"),value:rhiUxFormatDateTime(row.meter_cutoff_at,{locale:this.locale()})}]:[])])})})).join("")+'</div>';return '<h3>'+fe(t("supplierCosts"))+'</h3><p>'+fe(t("supplierNote"))+'</p>'+(editable?this.button("addSupplier","supplier:new"):"")+cards(rows,editable)+history.map(p=>'<details><summary>'+fe(t(p))+'</summary>'+cards(comparisons[p].supplier_statements,false)+'</details>').join("");}
 assetComparisonView(actual,forecast,comparisons,nextForecast,owner=undefined){const t=k=>this.t(k),key=r=>JSON.stringify([r.owner,r.asset_id]),current=actual?.by_asset||[],projected=forecast?.by_asset||[],next=nextForecast?.forecast?.by_asset||[],periods=["elapsed","previous","last_year"],keys=new Map([...current,...projected,...next,...periods.flatMap(p=>comparisons?.[p]?.by_asset||[])].map(r=>[key(r),r]));const entries=[...keys].filter(([,r])=>owner===undefined||r.owner===owner);if(!entries.length)return "";const find=(rows,id)=>(rows||[]).find(r=>key(r)===id);return (owner===undefined?'<details><summary>'+fe(t("byAsset"))+'</summary>':"")+'<p>'+fe(t("allocationNote"))+'</p>'+entries.map(([id,r])=>{const a=find(current,id),f=find(projected,id),n=find(next,id),c=Object.fromEntries(periods.map(p=>[p,find(comparisons?.[p]?.by_asset,id)]));return '<details><summary>'+fe((a?.label||r.label||this.assetLabel(r.owner,r.asset_id))+(owner===undefined?" · "+this.domainTitle(r.owner):""))+'</summary>'+rhiUxAssetFactGrid([{label:t("recordedCost"),value:this.money(a?.known_recorded_net_consumption_cost)},{label:t("meteredAllocation"),value:this.money(a?.metered_allocation_cost)},{label:t("forecast"),value:this.money(f?.known_net_cost)},{label:t("forecastAllocation"),value:this.money(f?.allocation_cost)}])+this.resourceView(a,f,comparisons?c:null,nextForecast?{forecast:n}:null)+'</details>';}).join("")+(owner===undefined?'</details>':"");}
 scopedTariffView(rows){if(!rows?.length)return "";const t=k=>this.t(k);return '<details><summary>'+fe(t("tariffs"))+'</summary><p>'+fe(t("tariffNote"))+'</p>'+rows.map(q=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:q.carrier+" · "+t(q.role),subtitle:[q.start_date+" – "+q.end_date,q.owner?this.domainTitle(q.owner):"",q.asset_id?this.assetLabel(q.owner,q.asset_id):""].filter(Boolean).join(" · ")}),facts:rhiUxAssetFactGrid([{label:t("rate"),value:this.money(q.rate)+" / "+q.unit},{label:t("quality"),value:t(q.quality)}]),details:this.assetIdentity(q.owner,q.asset_id)})).join("")+'</details>';}
 legacyView(actual,comparisons){const t=k=>this.t(k);const sets=[[t("recordedCost"),actual?.legacy_references],[t("elapsed"),comparisons?.elapsed?.legacy_references],[t("previous"),comparisons?.previous?.legacy_references],[t("last_year"),comparisons?.last_year?.legacy_references]];if(!sets.some(([,rows])=>rows?.length)&&!actual?.reference_excluded_count)return "";return '<h3>'+fe(t("legacyReferences"))+'</h3><p>'+fe(t("legacyReferenceNote"))+'</p>'+sets.flatMap(([label,rows])=>(rows||[]).map(row=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:[row.carrier,row.asset_id?this.assetLabel(row.owner,row.asset_id):""].filter(Boolean).join(" · "),subtitle:[label,row.owner?this.domainTitle(row.owner):""].filter(Boolean).join(" · ")}),facts:rhiUxAssetFactGrid([{label:t("amount"),value:this.money(row.amount)},{label:t("quality"),value:t(row.quality)},{label:t("from"),value:rhiUxFormatDateTime(row.start_at,{locale:this.locale()})},{label:t("to"),value:rhiUxFormatDateTime(row.end_at,{locale:this.locale()})}]),details:this.assetIdentity(row.owner,row.asset_id,row.source_id,row.activity_id)}))).join("")+(actual?.reference_excluded_count?rhiUxState({title:t("coverageUnverified"),state:"attention"}):"");}
 groupView(actual,forecast,comparisons,owner=undefined){const t=k=>this.t(k),sets=[[t("recordedCost"),actual],[t("forecast"),forecast],[t("elapsed"),comparisons?.elapsed],[t("previous"),comparisons?.previous],[t("last_year"),comparisons?.last_year]],byGroup=new Map();for(const [label,period] of sets)for(const row of period?.allocation_groups||[]){if(owner!==undefined&&row.owner!==owner)continue;const key=JSON.stringify([row.owner,row.group_id||row.title,row.carrier]);if(!byGroup.has(key))byGroup.set(key,[]);byGroup.get(key).push({label,period,row});}if(!byGroup.size)return "";const facts=row=>rhiUxAssetFactGrid([{label:t("quantity"),value:this.num(row.quantity)+" "+row.unit},{label:t("amount"),value:this.money(row.amount)},{label:t("groupMeters"),value:row.present_source_count+" / "+row.expected_source_count},{label:t("quality"),value:t("coverageUnverified")}]);return '<div class="finance-group-members">'+[...byGroup.values()].map(entries=>{const {label,period,row}=entries[0],definition=(this.data?.settings?.allocation_groups||[]).find(g=>g.group_id===row.group_id&&g.owner===row.owner&&g.kind===(label===t("forecast")?"forecast":"actual"));const members=(definition?.members||[]).map(m=>{const asset=(period?.by_asset||[]).find(a=>a.owner===row.owner&&a.asset_id===m.asset_id),resource=(asset?.resources||[]).find(x=>x.role==="allocation"&&x.source_id===m.source_id&&x.carrier===row.carrier&&x.unit===row.unit);return rhiUxAssetDisclosure({title:asset?.label||this.assetLabel(row.owner,m.asset_id),icon:rhiUxDomainIcon(row.owner),subtitle:t("allocation"),value:this.money(resource?.amount),severity:resource?.amount==null?"warning":"",content:(resource?rhiUxAssetFactGrid([{label:t("quantity"),value:this.num(resource.quantity)+" "+resource.unit},{label:t("amount"),value:this.money(resource.amount)},{label:t("quality"),value:t(resource.amount_complete?"confirmed":"coverageUnverified")}]) :rhiUxState({title:t("unavailable"),state:"attention"}))+this.assetIdentity(row.owner,m.asset_id,m.source_id)});}).join("");return rhiUxAssetDisclosure({title:row.title,icon:"mdi:layers-outline",subtitle:t("allocation"),value:this.money(row.amount),open:owner!==undefined,content:members+rhiUxAssetDisclosure({title:t("groupEvidence"),content:'<p>'+fe(t("groupNote"))+'</p>'+facts(row)+entries.slice(1).map(e=>'<h4>'+fe(e.label)+'</h4>'+facts(e.row)).join("")})});}).join("")+'</div>';}
 consumptionOutlookView(report){const row=report?.consumption_outlook,t=k=>this.t(k);if(!row)return "";return rhiUxAssetDisclosure({title:t("consumptionOutlook"),icon:"mdi:chart-line",value:this.money(row.amount),subtitle:t("consumptionOutlookNote"),content:rhiUxAssetFactGrid([{label:t("recordedCost"),value:this.money(row.recorded)},{label:t("forecast"),value:this.money(row.planned)},{label:t("coverage"),value:t("partial")}])});}
 recurringView(report){const t=k=>this.t(k),rows=report?.recurring_expenses||[],next=report?.next_forecast?.recurring_expenses||[];if(!rows.length&&!next.length)return "";return '<h3>'+fe(t("recurringForecast"))+'</h3><p>'+fe(t("recurringNote"))+'</p>'+[[t("period"),rows],[t("nextForecast"),next]].flatMap(([label,list])=>list.map(r=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:r.title,subtitle:label}),facts:rhiUxAssetFactGrid([{label:t("amount"),value:this.money(r.amount)},{label:t("date"),value:r.due_dates.join(" · ")},{label:t("quality"),value:t("estimated")},...(r.component?[{label:t("contractCharge"),value:t(SUPPLIER_FIELDS[r.component])+" · "+r.carrier},{label:t("contract"),value:r.contract_id}]:[])])}))).join("");}
 reportingForm(){const t=k=>this.t(k),settings=this.data.settings;return '<form class="finance-form" data-form="settings">'+financeField("site",t("site"),settings.site||settings.suggested_scope?.site||"")+financeField("currency",t("currency"),settings.currency||settings.suggested_scope?.currency||"")+'<button type="submit" class="rhiUxQuickAction primary">'+fe(t("save"))+'</button></form>';}
 recurringSettings(){const t=k=>this.t(k),plans=this.data?.settings?.recurring_costs||[];const cards=this.settingsGroups("recurringCosts",plans,(r,i)=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:r.title,subtitle:t(r.frequency)}),facts:rhiUxAssetFactGrid([{label:t("amount"),value:this.money(r.amount)},{label:t("from"),value:r.start_date},{label:t("to"),value:r.end_date},{label:t("enabled"),value:t(r.enabled?"enabled":"disabledMeter")},...(r.component?[{label:t("contractCharge"),value:t(SUPPLIER_FIELDS[r.component])+" · "+r.carrier},{label:t("contract"),value:r.contract_id}]:[])]),actions:this.button("editRecurring","recurring:"+i)}));return cards+this.button("addRecurring","recurring:new");}
 recurringEditor(){const t=k=>this.t(k),item=this.edit?.item;return '<h3>'+fe(t(item?"editRecurring":"addRecurring"))+'</h3>'+'<form class="finance-form" data-form="recurring">'+financeField("title",t("name"),item?.title||"")+financeField("amount",t("amount"),item?.amount||"")+'<label>'+fe(t("recurringCharge"))+'<select name="frequency">'+["monthly","yearly"].map(k=>'<option value="'+k+'" '+(item?.frequency===k?"selected":"")+'>'+fe(t(k))+'</option>').join("")+'</select></label>'+financeField("start_date",t("from"),item?.start_date||"",true,"date")+financeField("end_date",t("to"),item?.end_date||"",true,"date")+(item?'<p>'+fe(item.component?t("contractChargeScope")+" "+t(SUPPLIER_FIELDS[item.component])+" · "+item.carrier+" · "+item.contract_id:t("genericCharge"))+'</p>':'<fieldset><legend>'+fe(t("contractCharge"))+'</legend><p>'+fe(t("contractChargeHint"))+'</p><label>'+fe(t("contractCharge"))+'<select name="component"><option value="">'+fe(t("genericCharge"))+'</option>'+["fixed","capacity","tax","other"].map(k=>'<option value="'+k+'">'+fe(t(SUPPLIER_FIELDS[k]))+'</option>').join("")+'</select></label>'+financeField("carrier",t("carrier"),"",false)+financeField("contract_id",t("contract"),"",false)+'</fieldset>')+'<label><input type="checkbox" name="enabled" '+(!item||item.enabled?"checked":"")+'> '+fe(t("enabled"))+'</label><button type="submit" class="rhiUxQuickAction primary">'+fe(t("save"))+'</button></form>'+this.button("cancel","cancel");}
 purchaseRateForm(){const t=k=>this.t(k),rows=(this.data?.usageHistory?.rows||[]).filter(r=>r.role==="purchase");if(!rows.length)return "";return '<h3>'+fe(t("purchaseRate"))+'</h3><form class="finance-form" data-form="purchase-rate"><label>'+fe(t("nonstockPurchase"))+'<select name="receipt" required>'+rows.map((r,i)=>'<option value="'+i+'">'+fe([r.carrier,r.quantity+" "+r.unit,this.money(r.amount),rhiUxFormatDateTime(r.occurred_at,{locale:this.locale()})].join(" · "))+'</option>').join("")+'</select></label>'+financeField("start_date",t("from"),"",true,"date")+financeField("end_date",t("to"),"",true,"date")+'<button class="rhiUxQuickAction primary" type="submit">'+fe(t("save"))+'</button></form>'+this.button("cancel","cancel");}
 moneyEntryForms(){const t=k=>this.t(k);return '<details><summary>'+fe(t("recordPurchase"))+'</summary><p>'+fe(t("expenseNote"))+'</p><form class="finance-form" data-form="purchase">'+financeField("carrier",t("carrier"))+financeField("unit",t("unit"))+financeField("quantity",t("quantity"))+financeField("reported_amount",t("amount"))+'<button type="submit" class="rhiUxQuickAction primary">'+fe(t("recordPurchase"))+'</button></form></details><details><summary>'+fe(t("recordExpense"))+'</summary><p>'+fe(t("expenseNote"))+'</p><form class="finance-form" data-form="expense">'+financeField("carrier",t("carrier"))+financeField("reported_amount",t("amount"))+'<button type="submit" class="rhiUxQuickAction primary">'+fe(t("recordExpense"))+'</button></form></details>';}
 forecastSources(){const report=this.data?.conditionSummary||{};return [...new Map([...(report.forecast_sources||[]),...(report.next_forecast?.forecast_sources||[])].map(r=>[JSON.stringify([r.owner,r.asset_id,r.source_id,r.carrier,r.unit,r.role]),r])).values()];}
 tariffOutputSettings(){const t=k=>this.t(k),rows=this.data?.tariffs?.outputs||[];if(!rows.length)return "";return '<h3>'+fe(t("tariffOutputs"))+'</h3><p>'+fe(t("outputNote"))+'</p>'+this.settingsGroups("tariffOutputs",rows,(r,i)=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:r.carrier+" · "+t(r.role),subtitle:[r.unit,r.owner?this.domainTitle(r.owner):"",r.asset_id?this.assetLabel(r.owner,r.asset_id):""].filter(Boolean).join(" · ")}),facts:rhiUxAssetFactGrid([{label:t("enabled"),value:t(r.enabled?"enabled":"disabledMeter")}]),actions:this.button(r.enabled?"stopRate":"publishRate","tariff-output:"+i),details:this.assetIdentity(r.owner,r.asset_id)}));}
 proposalGroups(rows){const groups=new Map();for(const [index,g] of (rows||[]).entries()){const key=JSON.stringify([g.carrier,g.site?g.role:g.role==="export"?"export":g.role==="replenishment"?"replenishment":g.basis||"contract",g.status,g.proposed_registry_id,g.options.map(o=>[o.registry_id,o.available,o.selected,!!o.rainwater_review,!!o.drinking_water_review]).sort()]);if(!groups.has(key))groups.set(key,{row:g,indices:[]});groups.get(key).indices.push(index);}return [...groups.values()];}
 tariffProposalView(){const p=this.data?.tariffs?.proposal,sp=this.data?.tariffs?.supplier_proposal,mp=this.data?.tariffs?.meter_proposal,t=k=>this.t(k),settings=this.data?.settings,initial=!settings?.site&&!settings?.currency&&settings?.suggested_scope;
 const all=[...this.proposalGroups(p?.groups).map(x=>({...x,prefix:"source"})),...this.proposalGroups(sp?.groups).map(x=>({...x,prefix:"supplier"})),...this.proposalGroups(mp?.groups).map(x=>({...x,prefix:"meter"}))];
 if(this.page!=="settings"||this.contextual()||!p||!initial&&!all.some(({row:g})=>["proposed","review"].includes(g.status)||g.options.some(o=>o.authority_review_required)))return "";
 const resource=k=>({electricity:t("proposalElectricity"),gas:t("proposalGas"),water:t("proposalWater"),rainwater:t("proposalRainwater"),unclassified_water:t("proposalUnclassifiedWater")})[k]||k;
 const role=g=>({export:t("proposalExport"),replenishment:t("proposalReplacement")})[g.role]||t("proposalProviderPrices");
 const basis=g=>({provider_estimate:t("proposalEstimate"),provider_projection:t("proposalForecast"),supplier_reported:t("proposalReported"),supplier_final:t("proposalFinal")})[g.basis]||g.basis;
 const meterRole=g=>g.carrier==="rainwater"?t("proposalRainMeter"):g.carrier==="water"?t(g.role==="nonfinancial"?"proposalUnknownWater":"proposalWaterSupply"):g.role==="nonfinancial"?t("nonfinancial"):g.role==="export"?t("proposalMeterExport"):t("proposalMeterImport");
 const resources=new Map();for(const item of all){const key=item.row.carrier==="water"&&item.row.role==="nonfinancial"?"unclassified_water":item.row.carrier==="city_water"?"water":item.row.carrier;if(!resources.has(key))resources.set(key,[]);resources.get(key).push(item);}
 const order=["electricity","gas","water","rainwater","unclassified_water"],rank=k=>order.includes(k)?order.indexOf(k):order.length;
 const cards=[...resources].sort(([a],[b])=>rank(a)-rank(b)||a.localeCompare(b)).map(([key,items])=>{
   const controls=items.map(({row:g,indices,prefix})=>{
     const label=prefix==="meter"?meterRole(g):prefix==="supplier"?basis(g):role(g),selected=g.options.find(o=>o.selected),editable=["proposed","review"].includes(g.status);
     const name=prefix+indices[0],choice=prefix==="meter"?"proposalMeterChoice":prefix==="supplier"?"proposalBillChoice":"proposalPriceChoice";
     const defaultOption=g.options.find(o=>o.registry_id===g.proposed_registry_id&&o.available);
     const classification=[['rainwater','proposalRainwater'],['drinking_water','proposalWater']].filter(([type])=>g.options.some(o=>o.available&&o[type+'_review']));
     if(!editable){const title=selected?.title||t(g.status==="manual"?(prefix==="meter"?"proposalExistingMeter":"proposalManual"):g.status==="configured"?"proposalConfigured":"proposalUnavailable");
       return {prefix,label,name,status:g.status,available:!!(selected?.available||g.status==="manual"),title,html:'<div><strong>'+fe(label)+'</strong><p>'+fe(title)+'</p>'+(selected?.authority_review_required?'<p>'+fe(t("proposalAuthorityReview"))+'</p>':"")+'</div>'};}
     return {prefix,label,name,status:g.status,available:!!defaultOption,title:defaultOption?.title||"",html:'<label>'+fe(label)+'<select name="'+name+'" data-proposal-choice="'+prefix+'" aria-label="'+fe(resource(key)+" · "+label)+'"><option value="">'+fe(t(g.status==="review"?choice:"proposalSkip"))+'</option>'+g.options.filter(o=>o.available).map(o=>'<option value="'+fe(o.registry_id)+'" '+(o.registry_id===g.proposed_registry_id?"selected":"")+' data-rainwater="'+!!o.rainwater_review+'" data-drinking-water="'+!!o.drinking_water_review+'">'+fe(o.title||t("unnamed"))+'</option>').join("")+'</select></label>'+(classification.length&&key==="unclassified_water" ? '<label>'+fe(t("proposalClassifyWater"))+'<select name="classify'+indices[0]+'" data-water-classification="'+name+'"><option value="">'+fe(t("proposalUnclassifiedWater"))+'</option>'+classification.map(([type,label])=>'<option value="'+type+'" disabled>'+fe(t(label))+'</option>').join("")+'</select></label>':"")};
   });
   const names=kind=>[...new Set(controls.filter(c=>(kind==="meter"?c.prefix==="meter":c.prefix!=="meter")&&c.available&&c.title).map(c=>c.title))].join(" · ");
   const needsMeter=["electricity","gas","water","rainwater","unclassified_water"].includes(key),needsPrice=!["rainwater","unclassified_water"].includes(key),missingMeter=needsMeter&&!controls.some(c=>c.prefix==="meter"),missingPrice=needsPrice&&!controls.some(c=>c.prefix!=="meter");
   const state=controls.some(c=>c.status==="review")?"proposalAttention":controls.some(c=>!c.available)||missingMeter||missingPrice?"proposalDeferred":controls.some(c=>c.status==="proposed")?"proposalSuggested":"proposalReady";
   const staticNames=kind=>[...new Set(controls.filter(c=>(kind==="meter"?c.prefix==="meter":c.prefix!=="meter")&&!["proposed","review"].includes(c.status)&&c.available&&c.title).map(c=>c.title))];
   const meterSummary=controls.filter(c=>c.prefix==="meter").map(c=>'<p><strong>'+fe(c.label)+': </strong><span data-proposal-meter="'+fe(c.name)+'">'+fe(c.title||t("proposalNone"))+'</span></p>').join("");
   const exceptions=controls.filter(c=>c.status==="review").map(c=>c.html).join(""),details=controls.filter(c=>c.status!=="review").map(c=>c.html).join("");
   return '<section class="finance-proposal-card" data-proposal-resource="'+fe(key)+'" data-proposal-cost-connected="'+(staticNames("price").length?"true":"false")+'" data-proposal-missing="'+(missingMeter||missingPrice?"true":"false")+'" data-proposal-unavailable="'+(controls.some(c=>!["proposed","review"].includes(c.status)&&!c.available)?"true":"false")+'"><div class="finance-proposal-head"><h4><span class="finance-resource-icon"><ha-icon aria-hidden="true" icon="'+fe(({electricity:"mdi:lightning-bolt",gas:"mdi:fire",water:"mdi:water",rainwater:"mdi:weather-rainy",unclassified_water:"mdi:water-question"})[key]||"mdi:gauge")+'"></ha-icon></span>'+fe(resource(key))+'</h4><span class="finance-proposal-state" data-proposal-state>'+fe(t(state))+'</span></div><div class="finance-proposal-summary">'+(needsPrice?'<p><strong>'+fe(t("proposalPriceSelected"))+': </strong><span data-proposal-cost-status>'+fe(t(names("price")?(controls.some(c=>c.prefix!=="meter"&&["proposed","review"].includes(c.status))?"proposalSuggested":"proposalPriceConnected"):"proposalPriceMissing"))+'</span></p>':'<p>'+fe(t("proposalQuantityOnly"))+'</p>')+(meterSummary||(needsMeter?'<p>'+fe(t("proposalMeterMissing"))+'</p>':""))+'</div>'+(exceptions?'<div class="finance-proposal-exceptions">'+exceptions+'</div>':"")+(details?rhiUxAssetDisclosure({title:t("proposalDetails"),content:'<div class="finance-proposal-details">'+details+'</div>'}):"")+'</section>';
 }).join("");
 return '<h3>'+fe(t(initial?"proposalHousehold":"proposalTitle"))+'</h3>'+(initial?'<p>'+fe(initial.label+" · "+initial.currency)+'</p>':"")+'<p>'+fe(t(all.length?"proposalIntro":"proposalNoSources"))+'</p><form class="finance-form finance-proposal" data-form="tariff-proposal">'+cards+'<div class="finance-proposal-footer"><p>'+fe(t("proposalReviewNote"))+'</p><button type="submit" class="rhiUxQuickAction primary" '+(this.busy||this.pending?"disabled":"")+'>'+fe(t(initial?"proposalConfirmHousehold":"proposalConfirm"))+'</button></div></form>';}
 syncProposalSummary(card){
 const selects=[...card.querySelectorAll("select[data-proposal-choice]")];
 for(const classification of card.querySelectorAll("select[data-water-classification]")){
   const selected=selects.find(s=>s.name===classification.dataset.waterClassification)?.selectedOptions[0];
   const allowed=value=>!value||selected?.dataset[value==="rainwater"?"rainwater":"drinkingWater"]==="true";
   for(const option of classification.options)option.disabled=!allowed(option.value)&&option.value!==classification.value;
   classification.setCustomValidity(allowed(classification.value)?"":this.t("proposalChanged"));
 }
 for(const span of card.querySelectorAll("[data-proposal-meter]")){
   const select=selects.find(s=>s.name===span.dataset.proposalMeter);
   if(select)span.textContent=select.value?select.selectedOptions[0]?.textContent||this.t("proposalNone"):this.t("proposalNone");
 }
 const cost=card.querySelector("[data-proposal-cost-status]");if(cost)cost.textContent=this.t(selects.some(s=>s.dataset.proposalChoice!=="meter"&&s.value)?"proposalSuggested":card.dataset.proposalCostConnected==="true"?"proposalPriceConnected":"proposalPriceMissing");
 const state=card.querySelector("[data-proposal-state]");if(state)state.textContent=this.t(selects.some(s=>!s.value&&s.closest(".finance-proposal-exceptions"))?"proposalAttention":selects.some(s=>!s.value)||card.dataset.proposalMissing==="true"||card.dataset.proposalUnavailable==="true"?"proposalDeferred":selects.length?"proposalSuggested":"proposalReady");}
 tariffRevisionForm(){const t=k=>this.t(k),q=this.edit?.action==="tariff-revision"?this.edit.item:null;if(!q)return "";return '<h3>'+fe(t("reviseTariff"))+' · '+fe(q.carrier+" · "+q.unit)+'</h3><p>'+fe(t("reviseTariffNote"))+'</p><form class="finance-form" data-form="tariff-revision">'+financeField("rate",t("rate"),q.conversion?.billing_rate??q.rate)+financeField("billing_unit",t("billingUnit"),q.conversion?.billing_unit||"",false)+financeField("billing_units_per_unit",t("billingFactor"),q.conversion?.billing_units_per_unit||"",false)+financeField("start_date",t("from"),"",true,"date")+financeField("end_date",t("to"),q.end_date,true,"date")+'<label>'+fe(t("quality"))+'<select name="quality"><option value="confirmed" '+(q.quality==="confirmed"?"selected":"")+'>'+fe(t("confirmed"))+'</option><option value="estimated" '+(q.quality==="estimated"?"selected":"")+'>'+fe(t("estimated"))+'</option></select></label><button class="rhiUxQuickAction primary" type="submit">'+fe(t("save"))+'</button></form>'+this.button("cancel","cancel");}
 groupSources(kind){return (kind==="forecast"?this.forecastSources():(this.data?.meters?.sources||[])).filter(r=>r.role==="allocation"&&r.source_id&&r.owner&&r.asset_id);}
 groupSettings(){const t=k=>this.t(k),groups=this.data?.settings?.allocation_groups||[];return '<h3>'+fe(t("allocationGroups"))+'</h3><p>'+fe(t("groupNote"))+'</p>'+this.settingsGroups("allocationGroups",groups,g=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:g.title,subtitle:[g.carrier,t(g.kind==="forecast"?"forecastGroup":"actualGroup")].join(" · ")}),facts:rhiUxAssetFactGrid([{label:t("qualifiedSources"),value:g.members.length},{label:t("from"),value:rhiUxFormatDateTime(g.start_at,{locale:this.locale()})},{label:t("to"),value:rhiUxFormatDateTime(g.end_at,{locale:this.locale()})}])}))+["actual","forecast"].filter(kind=>this.groupSources(kind).length>=2).map(kind=>this.button(kind==="forecast"?"forecastGroup":"actualGroup","allocation-new:"+kind)).join("");}
 groupEditor(kind){const t=k=>this.t(k);const sources=this.groupSources(kind);return sources.length>=2?'<h3>'+fe(t(kind==="forecast"?"forecastGroup":"actualGroup"))+'</h3><form class="finance-form" data-form="allocation-group"><input type="hidden" name="kind" value="'+kind+'">'+financeField("title",t("groupName"))+financeField("start_date",t("from"),"",true,"date")+financeField("end_date",t("to"),"",true,"date")+'<label>'+fe(t("qualifiedSources"))+'<select name="members" multiple required>'+sources.map((r,i)=>'<option value="'+i+'">'+fe([r.title||r.asset_id,r.owner,r.carrier,r.unit].join(" · "))+'</option>').join("")+'</select></label><label><input type="checkbox" name="confirm" required> '+fe(t("groupConfirm"))+'</label><button class="rhiUxQuickAction primary" type="submit">'+fe(t("groupRegister"))+'</button></form>'+this.button("cancel","cancel"):rhiUxState({state:"empty",title:t("unavailable")})+this.button("cancel","cancel");}
 conditionScopes(){const report=this.data?.conditionSummary||{},rows=[...(report.by_owner||[]),...(report.by_asset||[]),...(report.forecast?.by_owner||[]),...(report.forecast?.by_asset||[]),...(this.data?.meters?.sources||[]),...(this.data?.inventory?.items||[])];const scopes=[{label:this.t("household")}];for(const r of rows){if(!r.owner)continue;const scope={owner:r.owner,...(r.asset_id?{asset_id:r.asset_id}:{}),label:r.asset_id?[this.assetLabel(r.owner,r.asset_id),this.domainTitle(r.owner),r.asset_id].join(" · "):this.domainTitle(r.owner)};if(!scopes.some(s=>s.owner===scope.owner&&s.asset_id===scope.asset_id))scopes.push(scope);}return scopes;}
 conditionChoices(kind,item){const t=k=>this.t(k),data=this.data||{},stock=data.inventory?.items||[],quotes=data.tariffs?.quotes||[],plans=data.settings?.recurring_costs||[];if(kind==="contract_expiry"){const rows=[...quotes.map(r=>({reference_kind:"tariff",reference_id:r.tariff_id,...(r.owner?{owner:r.owner}:{}),...(r.asset_id?{asset_id:r.asset_id}:{}),label:[r.carrier,r.unit,t(r.role),r.end_date].join(" · ")})),...plans.map(r=>({reference_kind:"recurring",reference_id:r.plan_id,owner:r.owner,asset_id:r.asset_id,label:r.title+" · "+r.end_date}))];if(!item)return rows;const scoped=rows.filter(r=>r.owner===item.owner&&r.asset_id===item.asset_id);if(!scoped.some(r=>r.reference_kind===item.reference_kind&&r.reference_id===item.reference_id))scoped.unshift({reference_kind:item.reference_kind,reference_id:item.reference_id,...(item.owner?{owner:item.owner}:{}),...(item.asset_id?{asset_id:item.asset_id}:{}),label:t("unavailable")+" · "+item.reference_id});return scoped;}
 if(kind==="tariff_change"){const rows=[...quotes,...(data.tariffs?.providers||[])].map(r=>({carrier:r.carrier,unit:r.unit,role:r.role,...(r.owner?{owner:r.owner}:{}),...(r.asset_id?{asset_id:r.asset_id}:{}),label:[r.carrier,r.unit,t(r.role),r.owner,r.asset_id].filter(Boolean).join(" · ")}));return [...new Map(rows.map(r=>[JSON.stringify([r.carrier,r.unit,r.role,r.owner,r.asset_id]),r])).values()];}
 if(kind==="stock_correction")return stock.map(r=>({stock_id:r.stock_id,owner:r.owner,asset_id:r.asset_id,label:r.display_name||r.carrier}));
 if(kind==="stock_depletion")return stock.flatMap(s=>this.forecastSources().filter(r=>r.owner===s.owner&&r.asset_id===s.asset_id&&r.carrier===s.carrier&&r.unit===s.unit&&r.role==="nonfinancial").map(r=>({stock_id:s.stock_id,forecast_source_id:r.source_id,owner:s.owner,asset_id:s.asset_id,label:[s.display_name||s.carrier,r.source_id].join(" · ")})));
 return this.conditionScopes();}
 conditionSettings(){const t=k=>this.t(k),rows=this.data?.conditions?.conditions||[];const cards=this.settingsGroups("financeConditions",rows,(r,i)=>{const c=r.config,s=r.state||{},scope=this.conditionScopes().find(x=>x.owner===c.owner&&x.asset_id===c.asset_id);return rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:t(c.kind),subtitle:scope?.label||[c.owner?this.domainTitle(c.owner):"",c.asset_id?this.assetLabel(c.owner,c.asset_id):""].filter(Boolean).join(" · ")}),facts:rhiUxAssetFactGrid([{label:t("quality"),value:t(!c.enabled?"disabledMeter":!s.available?"unknown":s.phase==="active"?"conditionActive":s.phase==="resolved"?"conditionResolved":s.phase==="pulse"?"conditionPulse":"conditionNormal")},...(c.threshold!==undefined?[{label:t("threshold"),value:this.num(c.threshold)}]:[]),...(c.period?[{label:t("period"),value:t(c.period)}]:[]),...(c.lead_days!==undefined?[{label:t("leadDays"),value:c.lead_days}]:[])]),actions:this.button("conditionEdit","condition:"+i)+(c.kind==="period_summary"&&c.enabled?this.button("publishSummary","condition-publish:"+i):""),details:this.assetIdentity(c.owner,c.asset_id,c.reference_id)});},r=>r.config);return cards+this.button("conditionAdd","condition:new");}
 conditionEditor(){const t=k=>this.t(k),edit=this.edit,item=edit?.item?.config,kind=item?.kind||edit?.kind||"actual_budget",kinds=["actual_budget","forecast_budget","missing_valuation","contract_expiry","stock_depletion","tariff_change","stock_correction","period_summary"];const scope=item&&this.conditionScopes().find(x=>x.owner===item.owner&&x.asset_id===item.asset_id);const heading='<h3>'+fe(t(item?"conditionEdit":"conditionAdd"))+'</h3>'+(item?rhiUxAssetIdentity({title:t(kind),subtitle:[scope?.label||[item.owner?this.domainTitle(item.owner):t("household"),item.asset_id?this.assetLabel(item.owner,item.asset_id):""].filter(Boolean).join(" · "),item.period?t(item.period):"",item.carrier].filter(Boolean).join(" · ")}):"");
 const choices=this.conditionChoices(kind,item);let fields=item?'':'<label>'+fe(t("conditionType"))+'<select data-condition-kind>'+kinds.map(k=>'<option value="'+k+'" '+(k===kind?"selected":"")+'>'+fe(t(k))+'</option>').join("")+'</select></label>';const selectable=!item||kind==="contract_expiry";if(selectable){if(!choices.length)return heading+fields+rhiUxState({title:t("conditionNoSource"),state:"empty"})+this.button("cancel","cancel");const current=item&&choices.findIndex(r=>r.reference_kind===item.reference_kind&&r.reference_id===item.reference_id);fields+='<label>'+fe(t("conditionScope"))+'<select name="choice" required>'+choices.map((r,i)=>'<option value="'+i+'" '+(i===current?"selected":"")+'>'+fe(r.label)+'</option>').join("")+'</select></label>';}
 if(["actual_budget","forecast_budget","missing_valuation","period_summary"].includes(kind)&&!item){fields+='<label>'+fe(t("period"))+'<select name="period">'+["hour","day","week","month","year"].map(k=>'<option value="'+k+'" '+(k==="month"?"selected":"")+'>'+fe(t(k))+'</option>').join("")+'</select></label>';const carriers=[...new Set([...(this.data?.conditionSummary?.resources||[]),...(this.data?.conditionSummary?.forecast?.resources||[])].map(r=>r.carrier))];fields+='<label>'+fe(t("carrier"))+'<select name="carrier"><option value="">'+fe(t("none"))+'</option>'+carriers.map(c=>'<option value="'+fe(c)+'">'+fe(c)+'</option>').join("")+'</select></label>';}
 if(["actual_budget","forecast_budget","stock_depletion","tariff_change","stock_correction"].includes(kind))fields+=financeField("threshold",t("threshold"),item?.threshold||"");
 if(["stock_depletion","contract_expiry"].includes(kind))fields+=financeField("lead_days",t("leadDays"),item?.lead_days??"7",true,"number");
 fields+='<label><input type="checkbox" name="enabled" '+(!item||item.enabled?"checked":"")+'> '+fe(t("enabled"))+'</label>';
 return heading+'<form class="finance-form" data-form="condition">'+fields+(kind==="period_summary"?'<p>'+fe(t("conditionSchedule"))+'</p>':"")+'<button type="submit" class="rhiUxQuickAction primary">'+fe(t("save"))+'</button></form>'+this.button("cancel","cancel");}

 trendView(trend){if(!trend)return "";const t=k=>this.t(k),actual=trend.actual?.buckets,forecast=trend.forecast?.buckets;if(!Array.isArray(actual)||!Array.isArray(forecast)||actual.length!==forecast.length||actual.some((row,i)=>row.start_at!==forecast[i].start_at||row.end_at!==forecast[i].end_at))return rhiUxState({title:t("trendNoData"),state:"empty"});if(!actual.some((row,i)=>row.amount!=null||forecast[i].amount!=null))return rhiUxState({title:t("trendNoData"),state:"empty"});const values=[...actual,...forecast].filter(row=>row.amount!=null&&Number.isFinite(Number(row.amount))),max=Math.max(1,...values.map(row=>Math.abs(Number(row.amount))));const cell=row=>{const amount=row.amount;if(amount==null||!Number.isFinite(Number(amount)))return '<div class="finance-trend-cell">'+fe(t("unknown"))+'</div>';const n=Number(amount),width=Math.min(50,Math.abs(n)/max*50);return '<div class="finance-trend-cell"><span>'+fe(this.money(amount))+'</span><div class="finance-trend-track" aria-hidden="true"><span class="'+(n<0?"negative":"positive")+'" style="--trend-width:'+width+'%"></span></div></div>';};let formatter;try{formatter=new Intl.DateTimeFormat(this.locale(),{timeZone:trend.time_zone,month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",timeZoneName:"short"});}catch{return rhiUxState({title:t("trendNoData"),state:"empty"});}return '<h3>'+fe(t("trend"))+'</h3><p>'+fe(t("trendNote"))+'</p><div class="finance-trend"><div class="finance-trend-row"><small>'+fe(t("date"))+'</small><small>'+fe(t("recordedCost"))+'</small><small>'+fe(t("forecast"))+'</small></div>'+actual.map((row,i)=>'<div class="finance-trend-row"><small>'+fe(formatter.format(new Date(row.start_at)))+'</small>'+cell(row)+cell(forecast[i])+'</div>').join("")+'</div><p>'+fe(t("trendExcluded"))+' · '+fe(t("recordedCost"))+': '+fe(this.num(trend.actual.excluded_crossing_count))+' · '+fe(t("forecast"))+': '+fe(this.num(trend.forecast.excluded_crossing_count))+'</p>';}
 checkTransport(available){this.backendVersion=available.headers?.get?.("X-RHI-Version")||this.backendVersion||"";if(!available.ok)throw Error("disabled");if(this.backendVersion&&this.backendVersion!==FINANCE_MODULE_VERSION)throw Error("versionMismatch");}
 async api(service,data={}){return (await this.h.callWS({type:"call_service",domain:"rhi_finance",service,service_data:data,return_response:true})).response;}
 readDeadline(request,milliseconds=15000){
   // Bound reads only. Never infer that a timed-out financial write did not commit.
   let timer;
   return Promise.race([request,new Promise((_,reject)=>{
     timer=setTimeout(()=>reject(Object.assign(Error("Finance read timed out"),{code:"timeout"})),milliseconds);
   })]).finally(()=>clearTimeout(timer));
 }
 readApi(service,data={}){return this.readDeadline(this.api(service,data));}
 readTransport(){return this.readDeadline(fetch(FINANCE_URL,{method:"HEAD",cache:"no-store",credentials:"same-origin"}));}
 async read(seq,onProgress){const available=await this.readTransport();
 if(seq!==this.generation)return null;this.checkTransport(available);
 const settings=await this.readApi("get_reporting_settings");if(seq!==this.generation)return null;
 const data={settings};
 if(this.contextual())await this.readContext(data,onProgress);
 else await this.readStandalone(data,onProgress);
 return seq===this.generation?data:null;
 }
 async readContext(data,onProgress){
 const {settings}=data,config=this.config,page=this.page,selected=this.selected;
 if(typeof config.owner!=="string"||!config.owner.trim()||(config.asset_id!==undefined&&(typeof config.asset_id!=="string"||!config.asset_id.trim()))||(config.asset_ids!==undefined&&(config.asset_id!==undefined||!Array.isArray(config.asset_ids)||!config.asset_ids.length||config.asset_ids.some(a=>typeof a!=="string"||!a.trim())||new Set(config.asset_ids).size!==config.asset_ids.length)))throw Error("invalid context");
 const tasks=[];
 if(settings.site&&settings.currency){
   const query={site:settings.site,currency:settings.currency,...this.periodQuery(),owner:config.owner};
   if(config.asset_id!==undefined)query.asset_id=config.asset_id;
   if(config.asset_ids!==undefined)query.asset_ids=config.asset_ids;
   if(config.activities===true)query.include_activities=true;
   if(config.tariffs===true)query.include_tariffs=true;
   if(page==="overview"||page==="inventory")tasks.push({key:"summary",request:async()=>{data.context=(await this.readApi("get_period",{...query,basis:"summary"})).result;}});
   const scope=this.inventoryScope();
   if(scope){
     let inventory;
     const readInventory=()=>inventory??=this.readApi("get_inventory",{site:settings.site,currency:settings.currency,...scope});
     tasks.push({key:"inventory",request:async()=>{data.inventory=await readInventory();}});
     if(selected)tasks.push({key:"history",request:async()=>{const current=await readInventory();if(current.items.some(row=>row.stock_id===selected))data.history=await this.readApi("get_stock_history",{site:settings.site,stock:selected,limit:100,...scope});}});
   }
 }
 await this.readTasks(data,tasks,onProgress);
 }
 async readOptional(data,key,request){
   try{await request();}
   catch(error){
     if(!this.h?.user?.is_admin||!["unknown_error","timeout","network_error"].includes(error?.code)&&!(error instanceof TypeError))throw error;
     (data.unavailable??=[]).push(key);
   }
 }
 async readTasks(data,tasks,onProgress){
   data.loading=tasks.map(task=>task.key);
   onProgress?.(data);
   await Promise.all(tasks.map(async({key,request,optional=true})=>{
     if(optional)await this.readOptional(data,key,request);else await request();
     data.loading=data.loading.filter(value=>value!==key);
     onProgress?.(data);
   }));
   delete data.loading;
 }
 async readStandalone(data,onProgress){
 const {settings}=data;
 const tasks=[];
 const queue=(key,request,optional=true)=>tasks.push({key,request,optional});
 const run=()=>this.readTasks(data,tasks,onProgress);
 if(!settings.site||!settings.currency){const proposed=settings.suggested_scope;if(this.page==="settings"&&proposed?.site&&proposed.currency)queue("tariffs",async()=>{data.tariffs=await this.readApi("get_tariffs",{site:proposed.site,currency:proposed.currency});});await run();return;}
 if(settings.site&&settings.currency){
   const scope={site:settings.site,currency:settings.currency};
   const readInventory=()=>this.readApi("get_inventory",["inventory","usage"].includes(this.page)?{...scope,include_replenishment:true}:scope).then(value=>{data.inventory=value;});
   queue("inventory",readInventory);
   if(["overview","settings","inventory","history","usage"].includes(this.page)){
     const query={...scope,...this.periodQuery(),basis:"summary"};
     if(this.page==="history")query.include_domain_history=true;
     if(this.page==="inventory"){
       // Inventory needs current stock and planned use, not three comparative
       // household reports or chart buckets that this task never renders.
       delete query.include_comparisons;
       delete query.include_next_forecast;
       delete query.include_trend;
     }
     if(this.page==="settings"){
       delete query.include_trend;
       if(!this.openSupplierSettings)delete query.include_comparisons;
       query.include_forecast_sources=true;
     }
     const readPeriod=()=>this.readApi("get_period",query).then(value=>{data.summary=value.result;if(this.page==="settings"&&!this.range&&(this.period||"month")==="month")data.conditionSummary=value.result;});
     queue(this.page==="inventory"?"forecast":"summary",readPeriod);
   }
   if(this.selected&&(this.page==="history"||this.page==="inventory")){
     const readJournal=()=>this.readApi("get_stock_history",{site:settings.site,stock:this.selected,limit:100}).then(value=>{data.history=value;});
     queue("history",readJournal);
   }
   if(this.page==="settings"||this.page==="usage")queue("tariffs",()=>this.readApi("get_tariffs",scope).then(value=>{data.tariffs=value;}));
   if(this.page==="settings"){
     queue("meters",()=>this.readApi("get_counter_sources",scope).then(value=>{data.meters=value;}));
     queue("conditions",()=>this.readApi("get_finance_conditions",scope).then(value=>{data.conditions=value;}));
     if(this.range||(this.period||"month")!=="month")queue("conditionSummary",()=>
       this.readApi("get_period",{...scope,basis:"summary",period:"month",include_next_forecast:true,include_forecast_sources:true,include_asset_breakdown:true}).then(value=>{data.conditionSummary=value.result;}));
   }
   if(["usage","settings","history"].includes(this.page))queue("usageHistory",()=>this.readApi("get_usage_history",scope).then(value=>{data.usageHistory=value;}));
   await run();
   if(this.page==="settings"&&!this.range&&(this.period||"month")==="month")data.conditionSummary=data.summary;
 }
 }
 refreshKey(){return JSON.stringify([this.h?.user?.id,this.page,this.period||"month",this.range||null,this.selected||null,this.config]);}
 async refresh(){
   const seq=++this.generation,key=this.refreshKey();
   const retain=!!this.data&&this.loadedKey===key&&!this.data.loading?.length&&!!this.h?.user?.is_admin;
   this.edit=null;this.historyImport=null;this.interruptedRead=false;this.inlineForm=null;
   if(!this.h?.user?.is_admin){this.data=null;this.refreshing=false;this.render("denied");return;}
   if(!retain)this.data=null;
   this.refreshing=true;
   this.render(retain?undefined:"loading");
   try{
     const data=await this.read(seq,partial=>{
       if(seq!==this.generation||key!==this.refreshKey()||!this.refreshing||!this.h?.user?.is_admin||this.edit||this.pending||this.busy)return;
       // Keep the preceding view until current-scope evidence starts arriving.
       if(this.page!=="settings"&&this.page!=="usage"&&!partial.inventory&&!partial.summary&&!partial.context&&!partial.usageHistory)return;
       this.data={...partial,loading:[...(partial.loading||[])],unavailable:[...(partial.unavailable||[])]};
       this.loadedKey=key;this.render();
     });
     if(seq!==this.generation)return;
     this.refreshing=false;
     if(data){this.data=data;this.loadedKey=key;this.render();}
   }catch(e){
     if(seq===this.generation){++this.generation;this.refreshing=false;this.data=null;this.loadedKey=null;this.render(["disabled","versionMismatch"].includes(e.message)?e.message:"unavailable");}
   }
 }
 readState(key,label,empty){const state=this.data?.loading?.includes(key)?"loading":this.data?.unavailable?.includes(key)||this.data?.deferred?.includes(key)?"unavailable":"empty";return rhiUxState({title:this.t(state==="empty"?empty||label:label),detail:state==="empty"?undefined:this.t(state),state});}
 name(item){return item.display_name||this.t("unnamed");}
 button(label,target){return rhiUxQuickActionBar({label:this.t("actions"),actions:[{label:this.t(label),target,enabled:!this.busy&&!this.pending}]});}
 domainTitle(owner){return !owner||owner==="finance"?this.t("household"):owner==="ha_native"?this.t("unassigned"):String(owner).split(/[_\s-]+/).filter(Boolean).map(word=>word[0].toUpperCase()+word.slice(1)).join(" ");}
 assetLabel(owner,asset){const rows=[...(this.data?.context?.actual?.by_asset||[]),...(this.data?.context?.forecast?.by_asset||[]),...(this.data?.conditionSummary?.by_asset||[]),...(this.data?.summary?.by_asset||[]),...(this.data?.summary?.forecast?.by_asset||[]),...(this.data?.summary?.next_forecast?.forecast?.by_asset||[])];const row=rows.find(r=>r.owner===owner&&r.asset_id===asset&&r.label);const sources=(this.data?.meters?.sources||[]).filter(r=>r.owner===owner&&r.asset_id===asset);return row?.label||(sources.length===1?sources[0].title:null)||this.t("unnamedAsset");}
 assetIdentity(owner,asset,source,activity){const t=k=>this.t(k),identity=[owner,asset].filter(Boolean).join(" · "),facts=[...(identity?[{label:t("assetIdentity"),value:identity}]:[]),...(source?[{label:t("sourceIdentity"),value:source}]:[]),...(activity?[{label:t("activityIdentity"),value:activity}]:[])];return facts.length?rhiUxAssetDisclosure({title:t("sourceDetails"),content:rhiUxAssetFactGrid(facts)}):"";}
 waterAuthorityReview(row){
   const review=row.authority_review,history=review?.history,t=k=>this.t(k);
   if(!row.authority_review_required||!history)return "";
   const facts=[{label:t("waterReviewAuthority"),value:review.carrier+" · "+t(review.role)},
     {label:t("waterReviewHistory"),value:String(history.interval_count)},
     {label:t("waterReviewPriced"),value:String(history.priced_interval_count)},
     {label:t("waterReviewRecorded"),value:history.recorded_amount==null?t("unknown"):this.money(history.recorded_amount)}];
   if(history.start&&history.end)facts.push({label:t("period"),value:history.start.slice(0,10)+" – "+history.end.slice(0,10)});
   return '<div data-water-authority-review>'+rhiUxAssetFactGrid(facts)+'<p>'+fe(t(history.interval_count?"waterReviewHistoryNote":"waterReviewNoHistory"))+'</p></div>';
 }
 meterReplacementChoices(row){
   return (this.data?.meters?.available||[]).filter(candidate=>candidate.unit===row.unit&&
     candidate.registry_id!==row.registry_id&&
     (!candidate.suggested_owner||row.owner==="ha_native"||
       (candidate.suggested_owner===row.owner&&candidate.suggested_asset_id===row.asset_id)));
 }
 meterForm(){const t=k=>this.t(k),meters=this.data?.meters;if(!meters?.available?.length)return rhiUxState({state:"empty",title:t("noAvailableMeters")});return '<form class="finance-form" data-form="meter"><label>'+fe(t("meter"))+'<select name="source" required><option value="" disabled selected>'+fe(t("meter"))+'</option>'+meters.available.map((row,i)=>'<option value="'+i+'">'+fe(row.title+" · "+row.unit)+'</option>').join("")+'</select></label>'+financeField("carrier",t("carrier"))+financeField("owner",t("semanticOwner"),"",false)+financeField("asset_id",t("semanticAsset"),"",false)+'<label>'+fe(t("validitySensor"))+'<select name="validity_registry_id"><option value="">'+fe(t("none"))+'</option>'+(meters.validity_sources||[]).map(row=>'<option value="'+fe(row.registry_id)+'">'+fe(row.title)+'</option>').join("")+'</select></label><label>'+fe(t("validityState"))+'<select name="validity_state"><option value="on">ON</option><option value="off">OFF</option></select></label><p>'+fe(t("semanticNote"))+'</p>'+'<label>'+fe(t("role"))+'<select name="role">'+["supply","export","allocation","nonfinancial"].map(role=>'<option value="'+role+'">'+fe(t(role))+'</option>').join("")+'</select></label><button type="submit" class="rhiUxQuickAction primary">'+fe(t("addMeter"))+'</button></form>';}
 meterReplacementEditor(row){
   if(this.edit?.action!=="replace-meter"||this.edit.item?.registry_id!==row.registry_id||!row.enabled)return "";
   const t=k=>this.t(k),choices=this.meterReplacementChoices(row);
   return '<form class="finance-form" data-form="replace-meter"><h4>'+fe(t("replaceMeter")+
     " · "+(row.title||t("meter")))+'</h4><p>'+fe(t("replaceMeterNote"))+'</p><label>'+
     fe(t("newMeter"))+'<select name="source" required><option value="" disabled selected>'+
     fe(t("newMeter"))+'</option>'+choices.map(candidate=>'<option value="'+
       fe(candidate.registry_id)+'">'+fe(candidate.title+" · "+candidate.unit)+'</option>').join("")+
     '</select></label><button type="submit" class="rhiUxQuickAction primary">'+fe(t("replaceMeter"))+
     '</button></form>'+this.button("cancel","cancel");
 }
 settingsGroups(kind,rows,render,scope=row=>row){const t=k=>this.t(k),groups=new Map();rows.forEach((row,index)=>{const fact=scope(row),owner=fact.owner==="finance"?null:fact.owner||null,asset=fact.owner==="finance"?null:fact.asset_id||null;if(!groups.has(owner))groups.set(owner,[]);groups.get(owner).push({row,index,asset});});return [...groups].map(([owner,items])=>{const key=JSON.stringify([kind,owner]);if(this.settingsDomainSections&&owner){if(!this.settingsDomainSections.has(owner))this.settingsDomainSections.set(owner,[]);this.settingsDomainSections.get(owner).push(...items.map(({row,index,asset})=>({asset,kind,body:render(row,index)})));return "";}return '<div data-finance-setting-group="'+fe(key)+'">'+rhiUxAssetDisclosure({title:owner?this.domainTitle(owner):t("household"),summary:String(items.length)+" · "+t(kind),open:this.openSettingGroups?.has(key)===true,content:items.map(({row,index,asset})=>'<div class="finance-setting-item">'+(asset?'<p>'+fe(this.assetLabel(owner,asset))+'</p>':"")+render(row,index)+'</div>').join("")})+'</div>';}).join("");}

 supplierProviderRows(data=this.data){return (data?.tariffs?.supplier_proposal?.groups||[]).flatMap(g=>g.options.map(o=>({...o,site_id:g.site_id,currency:g.currency,carrier:g.carrier,basis:g.basis})));}
 supplierProviderSettings(){const t=k=>this.t(k),errors=this.data?.tariffs?.supplier_errors||{};return this.supplierProviderRows().map((r,i)=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:r.title||t("unavailable"),subtitle:r.carrier+" · "+t(r.basis)}),facts:rhiUxAssetFactGrid([{label:t("quality"),value:errors[r.registry_id]?t("proposalSourceError"):t(r.available?"confirmed":"unavailable")}]),actions:rhiUxQuickActionBar({title:t("actions"),actions:[{label:t(r.selected?"deselectProvider":"selectProvider"),target:"supplier-provider:"+i,enabled:!this.busy&&!this.pending&&(r.selected||r.available)}]})})).join("");}
 supplierSettings(){const summary=this.data?.summary;const t=k=>this.t(k);return '<div data-finance-supplier-settings>'+rhiUxAssetDisclosure({title:t("supplierCosts"),icon:"mdi:truck-outline",subtitle:t("supplierDetails"),open:this.openSupplierSettings===true||this.edit?.action==="supplier",content:(this.data?.tariffs?this.supplierProviderSettings():this.readState("tariffs","tariffProviders"))+this.periodControl()+(summary?this.supplierView(summary.supplier_statements,true,summary.comparisons):this.readState("summary","financialHistory"))})+'</div>';}
 supplierMeterOptions(statement=null){const summary=this.data?.summary;return (this.data?.meters?.sources||[]).filter(r=>r.source_id&&r.site===summary?.site&&r.currency===summary?.currency&&["supply","export"].includes(r.role)&&(!statement||r.carrier===statement.carrier&&(!statement.owner||r.owner===statement.owner&&r.asset_id===statement.asset_id)));}
 supplierMeterFields(sources){const t=k=>this.t(k);return '<fieldset><legend>'+fe(t("supplierMeterSources"))+'</legend>'+sources.map(r=>'<label><input type="checkbox" name="meter_source_ids" value="'+fe(r.source_id)+'">'+fe((r.title||t("unnamed"))+" · "+r.carrier+" · "+t(r.role))+'</label>').join("")+'</fieldset>';}
 supplierEditor(){if(this.edit?.action==="supplier-review"){const t=k=>this.t(k),item=this.edit.item;return '<h3>'+fe(t("compareSupplier"))+'</h3><p>'+fe(t("supplierReviewNote"))+'</p><form class="finance-form" data-form="supplier-review">'+this.supplierMeterFields(this.supplierMeterOptions(item))+'<button class="rhiUxQuickAction primary" type="submit">'+fe(t("compareSupplier"))+'</button></form>'+this.button("cancel","cancel")+(this.edit.error?'<p>'+fe(t("supplierReviewFailed"))+'</p>':"")+(this.edit.result?this.supplierView([this.edit.result],false):"");}if(this.edit?.action!=="supplier")return "";const t=k=>this.t(k),item=this.edit.item;let fields=financeField("supplier",t("supplier"),item?.supplier||"")+financeField("contract_id",t("contract"),item?.contract_id||"")+financeField("carrier",t("carrier"),item?.carrier||"")+financeField("amount",t("amount"),item?.amount??"")+'<label>'+fe(t("supplierBasis"))+'<select name="basis">'+["provider_estimate","provider_projection","supplier_reported","supplier_final"].map(k=>'<option value="'+k+'" '+((item?.basis||"supplier_reported")===k?"selected":"")+'>'+fe(t(k))+'</option>').join("")+'</select></label>'+financeField("billed_quantity",t("billedQuantity"),item?.billed_quantity??"",false)+financeField("billed_unit",t("billedUnit"),item?.billed_unit??"",false);for(const [key,label] of Object.entries(SUPPLIER_FIELDS))fields+=financeField(key,t(label),item?.components?.[key]??"",false);fields+='<label><input type="checkbox" name="components_complete" '+(item?.components_complete?"checked":"")+'>'+fe(t("supplierComplete"))+'</label>';const sources=this.supplierMeterOptions();if(!item&&sources.length)fields+='<p>'+fe(t("supplierMeterHint"))+'</p>'+this.supplierMeterFields(sources);else if(item?.meter_source_ids?.length)fields+='<p>'+fe(t("supplierMeterHint"))+' '+fe(item.meter_source_ids.map(id=>sources.find(r=>r.source_id===id)?.title||id).join(" · "))+'</p>';return '<h3>'+fe(t(item?"reviseSupplier":"addSupplier"))+'</h3><form class="finance-form" data-form="supplier">'+fields+'<button class="rhiUxQuickAction primary" type="submit">'+fe(t("save"))+'</button></form>'+this.button("cancel","cancel");}
 tariffForm(owner=null){
   const t=k=>this.t(k),scopes=this.stockOpeningScopes().filter(([,row])=>row.owner===owner);
   const fields=owner?'<input type="hidden" name="owner" value="'+fe(owner)+'"><label>'+fe(t("semanticAsset"))+'<select name="asset_id"><option value="">'+fe(t("domainDefault"))+'</option>'+scopes.map(([,row])=>'<option value="'+fe(row.asset_id)+'">'+fe(row.label)+'</option>').join("")+'</select></label>':'<details><summary>'+fe(t("proposalAdvanced"))+'</summary>'+financeField("owner",t("semanticOwner"),"",false)+financeField("asset_id",t("semanticAsset"),"",false)+'</details>';
   const commodities=[...new Set([...(this.data?.tariffs?.quotes||[]),...(this.data?.meters?.sources||[]),...(this.data?.inventory?.items||[])].map(row=>row.carrier).filter(Boolean))].sort();
   return '<form class="finance-form" data-form="tariff"><label>'+fe(t("carrier"))+'<input name="carrier" list="finance-commodities" required><datalist id="finance-commodities">'+commodities.map(carrier=>'<option value="'+fe(carrier)+'"></option>').join("")+'</datalist></label>'+financeField("unit",t("unit"))+financeField("rate",t("rate"))+fields+
      '<label>'+fe(t("role"))+'<select name="role">'+["supply","export","allocation","replenishment"].map(role=>'<option value="'+role+'">'+fe(t(role))+'</option>').join("")+'</select></label>'+
      financeField("start_date",t("from"),"",true,"date")+financeField("end_date",t("to"),"",true,"date")+'<label>'+fe(t("quality"))+'<select name="quality"><option value="estimated">'+fe(t("estimated"))+'</option><option value="confirmed">'+fe(t("confirmed"))+'</option></select></label><details><summary>'+fe(t("billingUnit"))+'</summary>'+financeField("billing_unit",t("billingUnit"),"",false)+financeField("billing_units_per_unit",t("billingFactor"),"",false)+'</details><button type="submit" class="rhiUxQuickAction primary">'+fe(t("save"))+'</button></form>';
 }
 settingsDomainRows(){const t=k=>this.t(k),groups=this.settingsDomainSections||new Map();for(const [,row] of this.stockOpeningScopes())if(!groups.has(row.owner))groups.set(row.owner,[]);for(const row of this.data?.summary?.by_owner||[])if(row.owner&&row.owner!=="finance"&&!groups.has(row.owner))groups.set(row.owner,[]);return [...groups].sort(([a],[b])=>this.compareDomains(a,b)).map(([owner,items])=>{const assets=new Map();for(const item of items){const id=item.asset||null;if(!assets.has(id))assets.set(id,[]);assets.get(id).push(item);}const content=[...assets].map(([asset,rows])=>{const byKind=new Map();for(const row of rows){if(!byKind.has(row.kind))byKind.set(row.kind,[]);byKind.get(row.kind).push(row);}const fold=(key,props)=>'<div data-finance-setting-group="'+fe(key)+'">'+rhiUxAssetDisclosure({...props,open:this.openSettingGroups?.has(key)===true})+'</div>';const body=[...byKind].sort(([a],[b])=>Number(b==="inventory")-Number(a==="inventory")).map(([kind,objects])=>{const content=objects.map(r=>'<div class="finance-setting-item">'+r.body+'</div>').join("");return kind==="inventory"?content:fold(JSON.stringify(["domain-kind",owner,asset,kind]),{title:t(kind),summary:String(objects.length),content});}).join("")+(asset?this.assetIdentity(owner,asset):"");return asset?fold(JSON.stringify(["domain-asset",owner,asset]),{title:this.assetLabel(owner,asset),icon:rhiUxDomainIcon(owner),subtitle:[...byKind].map(([kind,objects])=>t(kind)+": "+objects.length).join(" · "),content:body}):body;}).join("");const kinds=[...new Set(items.map(r=>r.kind))],canConfigure=!!this.data?.settings?.site&&!!this.data?.settings?.currency,actions=canConfigure?((this.data.tariffs?this.button("commodityOverride","tariff-add:"+encodeURIComponent(owner)):"")+(this.data.inventory?this.button("addSupply","stock-add:"+encodeURIComponent(owner)):"")):"";return '<div data-finance-domain="'+fe(owner)+'">'+rhiUxAssetDisclosure({title:this.domainTitle(owner),icon:rhiUxDomainIcon(owner),subtitle:[...kinds.map(k=>t(k)+": "+items.filter(i=>i.kind===k).length),...(this.data?.inventory?.items||[]).filter(i=>i.owner===owner&&i.minimum_quantity!=null).map(i=>this.name(i)+" · "+t("minimum")+": "+this.num(i.minimum_quantity)+" "+i.unit),...(this.data?.settings?.allocation_groups||[]).filter(g=>g.owner===owner).map(g=>g.title)].join(" · "),value:"",open:this.openDomains?.has(owner)===true,content:actions+content})+'</div>';}).join("");}
 minimumEditor(item){const t=k=>this.t(k);return '<form class="finance-form" data-form="movement">'+financeField("minimum",t("minimum"),item.minimum_quantity??"",false)+'<p>'+fe(t("minimumNote"))+'</p><button class="rhiUxQuickAction primary" type="submit">'+fe(t("confirm"))+'</button></form>'+this.button("cancel","cancel");}
 stockProjectionFacts(item){const t=k=>this.t(k),estimate=item.replenishment,recorded=estimate?[{label:t("recordedReorder"),value:estimate.status==="due"?t("lowStock"):estimate.status==="estimated"?new Date(estimate.at).toLocaleDateString(this.hass?.locale?.language||undefined):t("unknown")}]:[],row=(this.data?.summary?.forecast?.stock_projections||this.data?.context?.forecast?.stock_projections||[]).find(r=>r.stock_id===item.stock_id);if(!row)return recorded;return [...recorded,{label:t("plannedStockUse"),value:this.num(row.planned_quantity_until_end)+" "+row.unit},{label:t("remainingAfterPlans"),value:row.projected_remaining_quantity==null?t("unknown"):this.num(row.projected_remaining_quantity)+" "+row.unit},{label:t("projectedCarryingValue"),value:this.money(row.projected_carrying_value)},{label:t("conditionalReplacementCost"),value:this.money(row.conditional_replacement_cost)},...(row.minimum_quantity!=null?[{label:t("conditionalReplenishment"),value:row.conditional_replenishment_quantity==null?t("unknown"):this.num(row.conditional_replenishment_quantity)+" "+row.unit}]:[]),{label:t("quality"),value:t("partialPlan")}];}
 stockFacts(item){const t=k=>this.t(k);return rhiUxAssetFactGrid([{label:t("quantity"),value:this.num(item.balance_quantity)+" "+item.unit},{label:t("value"),value:this.money(item.balance_value)},{label:t("minimum"),value:item.minimum_quantity==null?"—":this.num(item.minimum_quantity)+" "+item.unit},{label:t("quality"),value:t(item.balance_quality)},...this.stockProjectionFacts(item)]);}
 stockDomainView(owner,view="overview"){const t=k=>this.t(k);return (this.data?.inventory?.items||[]).map((item,index)=>({item,index})).filter(({item})=>item.owner===owner).map(({item,index})=>rhiUxAssetDisclosure({title:this.name(item),icon:"mdi:cube-outline",subtitle:this.num(item.balance_quantity)+" "+item.unit+" · "+this.assetLabel(owner,item.asset_id)+(item.low_stock===true?" · "+t("lowStock"):""),value:this.money(item.balance_value),severity:item.low_stock===true?"warning":"",content:this.stockFacts(item)+(view==="overview"?this.button("purchase","purchase:"+index):"")+this.button("history","history:"+index)})).join("");}
 compareDomains(a,b){return this.domainTitle(a).localeCompare(this.domainTitle(b))||String(a||"").localeCompare(String(b||""));}
 domainCostRows(summary,view="overview"){const t=k=>this.t(k),actual=summary.by_owner||[],forecast=summary.forecast?.by_owner||[],next=summary.next_forecast?.forecast?.by_owner||[],periods=["elapsed","previous","last_year"];const owners=new Set([...actual,...forecast,...next,...periods.flatMap(p=>summary.comparisons?.[p]?.by_owner||[]),...(summary.by_asset||[]),...(summary.forecast?.by_asset||[]),...(summary.next_forecast?.forecast?.by_asset||[]),...periods.flatMap(p=>summary.comparisons?.[p]?.by_asset||[]),...(this.data?.inventory?.items||[]),...(view==="overview"?[]:this.data?.usageHistory?.rows||[])].map(row=>row.owner).filter(Boolean));return [...owners].sort((a,b)=>this.compareDomains(a,b)).map(owner=>{const row=actual.find(r=>r.owner===owner),f=forecast.find(r=>r.owner===owner),n=next.find(r=>r.owner===owner),c=Object.fromEntries(periods.map(p=>[p,summary.comparisons?.[p]?.by_owner?.find(r=>r.owner===owner)]));const resources=row?.resources||[],historicalOnly=!row&&!f&&!n&&!((this.data?.inventory?.items||[]).some(i=>i.owner===owner)),groups=(summary.allocation_groups||[]).filter(g=>g.owner===owner),stock=(this.data?.inventory?.items||[]).filter(i=>i.owner===owner),lowStock=(this.data?.inventory?.items||[]).some(item=>item.owner===owner&&item.low_stock===true),unknown=Boolean(row?.unknown_amount_count||row?.allocation_unknown_count||row?.native_missing_before_count||row?.valuation_conflicts?.length||lowStock),hasExternal=resources.some(r=>["supply","export","direct","stock_consumption","consumption"].includes(r.role)),group=groups.length===1&&groups[0].amount!=null?groups[0]:null,stockOnly=stock.length===1&&row?.known_recorded_net_consumption_cost==null&&row?.metered_supply_cost==null&&row?.export_revenue==null&&row?.direct_consumption_cost==null,allocationOnly=!hasExternal&&(row?.metered_allocation_cost!=null||row?.usage_allocation_cost!=null||group),amount=allocationOnly?(row?.metered_allocation_cost??row?.usage_allocation_cost??group?.amount):(stockOnly?stock[0].balance_value:row?.known_recorded_net_consumption_cost),subtitle=[...new Set([...resources,...(f?.resources||[]),...(this.data?.inventory?.items||[]).filter(item=>item.owner===owner)].map(r=>r.carrier)),...(allocationOnly?[group?group.title+" · "+t("allocationScope"):t("meteredAllocation")]:[]),...stock.map(i=>this.name(i)+" · "+this.num(i.balance_quantity)+" "+i.unit+" · "+t("value")+": "+this.money(i.balance_value)),...(row?.unknown_amount_count?[t("unknownAmounts")+": "+this.num(row.unknown_amount_count)]:[]),...(row?.native_missing_before_count?[t("nativeMissing")+": "+this.num(row.native_missing_before_count)]:[]),...(row?.allocation_unknown_count?[t("incompleteValuation")+" · "+t("allocationUnknown")+": "+this.num(row.allocation_unknown_count)]:[]),...(stockOnly?[t("value")]:row?.known_recorded_net_consumption_cost!=null&&!allocationOnly?[t("recordedCost")]:[]),...(!allocationOnly&&row?.metered_allocation_cost!=null?[t("meteredAllocation")+": "+this.money(row.metered_allocation_cost)]:[]),...(!allocationOnly&&row?.usage_allocation_cost!=null?[t("usageAllocation")+": "+this.money(row.usage_allocation_cost)]:[]),...(lowStock?[t("lowStock")]:[]),...(historicalOnly?[t("historicalOnly")]:[])].join(" · ")||t("domainResources");const content=this.groupView(summary,summary.forecast,summary.comparisons,owner)+this.stockDomainView(owner,view)+(view==="overview"?"":this.usageJournal(owner))+(view==="history"?this.domainHistory(row?.history,summary.trend?.time_zone):"")+rhiUxAssetDisclosure({title:t("financialEvidence"),content:rhiUxAssetFactGrid([{label:t("recordedCost"),value:this.money(row?.known_recorded_net_consumption_cost)},{label:t("meteredAllocation"),value:this.money(row?.metered_allocation_cost)},{label:t("usageAllocation"),value:this.money(row?.usage_allocation_cost)},{label:t("forecast"),value:this.money(f?.known_net_cost)},{label:t("forecastAllocation"),value:this.money(f?.allocation_cost)},...[["purchases","stock_purchase_cost"],["nonstockPurchase","nonstock_purchase_cost"],["adjustment","stock_adjustment_value"],["consumed","stock_consumed_cost"]].filter(([,key])=>row?.[key]!=null).map(([label,key])=>({label:t(label),value:this.money(row[key])}))])+this.resourceView(row,f,summary.comparisons?c:null,n?{forecast:n}:null)+this.assetComparisonView(summary,summary.forecast,summary.comparisons,summary.next_forecast,owner)});return '<div data-finance-domain="'+fe(owner)+'">'+rhiUxAssetDisclosure({title:this.domainTitle(owner),icon:rhiUxDomainIcon(owner),subtitle,value:this.money(amount),severity:unknown?"warning":"",open:this.openDomains?.has(owner)===true,content})+'</div>';}).join("");}

 renderOverview(summary,inventory){
   const t=k=>this.t(k);
   let status="",content="";
   status=rhiUxStatusGrid([{label:t("netKpi"),icon:"mdi:database-outline",value:this.money(summary?.known_recorded_net_consumption_cost)},{label:t("forecastKpi"),icon:"mdi:chart-line",value:this.money(summary?.forecast?.known_net_cost)},{label:t("value"),icon:"mdi:cube-outline",value:inventory?.items?.length?this.money(inventory.stock_value):"—"},{label:t("coverage"),icon:"mdi:shield-check-outline",value:summary?.household_complete===true?t("covered"):summary?.household_complete===false?t("partial"):t("unavailable")}]);content=this.periodControl(true);if(summary){const domains=this.domainCostRows(summary);content+=(domains?'<div class="finance-list">'+domains+'</div>':"");let evidence=this.resourceView(summary,summary.forecast,summary.comparisons,summary.next_forecast)+this.consumptionOutlookView(summary)+this.recurringView(summary)+this.legacyView(summary,summary.comparisons)+this.historicalView(summary.next_forecast)+this.trendView(summary.trend);evidence+='<p>'+fe(t("periodNote"))+'</p>'+rhiUxAssetFactGrid([{label:t("supplyCost"),value:this.money(summary.metered_supply_cost)},{label:t("exportRevenue"),value:this.money(summary.export_revenue)},{label:t("metered"),value:this.money(summary.metered_net_cost)},{label:t("usageCost"),value:this.money(summary.direct_consumption_cost)},{label:t("consumed"),value:this.money(summary.stock_consumed_cost)},{label:t("purchases"),value:this.money(summary.stock_purchase_cost)},{label:t("nonstockPurchase"),value:this.money(summary.nonstock_purchase_cost)},{label:t("expense"),value:this.money(summary.nonstock_expense_cost)},{label:t("adjustment"),value:this.money(summary.stock_adjustment_value)},{label:t("meteredAllocation"),value:this.money(summary.metered_allocation_cost)},{label:t("usageAllocation"),value:this.money(summary.usage_allocation_cost)},{label:t("unknownAmounts"),value:this.num(summary.unknown_amount_count)},{label:t("estimatedAmounts"),value:this.num(summary.estimated_amount_count)},{label:t("excludedAmounts"),value:this.num(summary.excluded_count)}]);content+=rhiUxAssetDisclosure({title:t("financialEvidence"),icon:"mdi:file-document-outline",subtitle:t("resourceEvidence"),content:evidence})+rhiUxAssetDisclosure({title:t("supplierCosts"),icon:"mdi:truck-outline",subtitle:t("supplierDetails"),value:summary.supplier_statements?.length===1?this.money(summary.supplier_statements[0].amount):"",content:this.supplierView(summary.supplier_statements,false,summary.comparisons)+this.button("manageSuppliers","supplier-settings")});if(summary.forecast){const forecast=summary.forecast;content+=rhiUxAssetDisclosure({title:t("forecastKpi"),icon:"mdi:chart-line",subtitle:forecast.supplied_intervals_complete?t("forecastNote"):t("forecastIncomplete"),value:this.money(forecast.known_net_cost),severity:forecast.supplied_intervals_complete?"":"warning",content:'<p>'+fe(t("forecastNote"))+'</p>'+rhiUxAssetFactGrid([{label:t("forecast"),value:this.money(forecast.known_net_cost)},{label:t("forecastAllocation"),value:this.money(forecast.allocation_cost)},{label:t("forecastPriced"),value:this.num(forecast.priced_count)+" / "+this.num(forecast.external_count)}])});}if(summary.known_recorded_net_consumption_cost==null&&summary.forecast?.known_net_cost==null&&!summary.resources?.length&&!summary.by_owner?.length&&!summary.supplier_statements?.length&&inventory&&!inventory.items.length)content+=rhiUxState({title:t("noFinancialEvidence"),detail:t("startWithSources"),state:"empty"})+this.button("configure","settings");if(summary.valuation_conflicts.length)content+=rhiUxState({title:t("valuationConflict"),state:"attention"});if(!summary.household_complete)content+=rhiUxState({title:t("incomplete"),state:"attention"});}else{const domains=this.domainCostRows({});content+=(domains?'<div class="finance-list">'+domains+'</div>':"")+this.readState("summary","financialHistory","noPeriod");}
   return {status,content};
 }
 renderInventory(inventory){
   if(!inventory)return {status:"",actions:"",content:this.readState("inventory","inventory")};
   const t=k=>this.t(k),writable=this.stockWritable(),items=inventory.items;
   const status=rhiUxStatusGrid([{label:t("value"),value:this.money(inventory.stock_value)},{label:t("inventory"),value:this.num(items.length)},{label:t("lowStock"),value:this.num(items.filter(item=>item.low_stock===true).length)}]);
   const actions=this.openingAllowed()?this.button("opening","opening"):"";
   const actionBar=(names,index)=>rhiUxQuickActionBar({label:t("actions"),
     actions:names.map(action=>({label:t(action),target:action+":"+index,enabled:!this.busy&&!this.pending}))});
   const card=(item,index)=>{
     const quantity=item.balance_quantity==null?t("unknown"):this.num(item.balance_quantity)+" "+item.unit;
     const details=rhiUxAssetFactGrid([
       {label:t("value"),value:this.money(item.balance_value)},
       {label:t("average"),value:this.money(item.average_unit_cost)},
       {label:t("quality"),value:t(item.balance_quality)},
       ...this.stockProjectionFacts(item)]);
     return rhiUxAssetCardShell({
       identity:rhiUxAssetIdentity({title:this.name(item)}),
       facts:rhiUxAssetFactGrid([
         {label:t("quantity"),value:quantity},
         {label:t("quantityQuality"),value:t(item.quantity_quality||item.balance_quality)},
         {label:t("minimum"),value:item.minimum_quantity==null?"—":this.num(item.minimum_quantity)+" "+item.unit},
         ...(item.low_stock===true?[{label:t("lowStock"),value:t("lowStock")}]:[])]),
       actions:actionBar([...(writable?["purchase","consume"]:[]),"history"],index),
       details:rhiUxAssetDisclosure({title:t("stockDetails"),content:details+
         (writable?actionBar(["stocktake","revalue","minimum"],index):"")})
     });
   };
   const domains=new Map();
   items.forEach((item,index)=>{const owner=item.owner||"finance";if(!domains.has(owner))domains.set(owner,[]);domains.get(owner).push({item,index});});
   const groups=[...domains].sort(([a],[b])=>this.compareDomains(a,b)).map(([owner,rows])=>{
     const low=rows.some(({item})=>item.low_stock===true);
     const subtitle=rows.map(({item})=>this.name(item)+" · "+(item.balance_quantity==null?t("unknown"):this.num(item.balance_quantity)+" "+item.unit)+(item.low_stock===true?" · "+t("lowStock"):"")).join(" · ");
     return '<div data-finance-domain="'+fe(owner)+'">'+rhiUxAssetDisclosure({title:this.domainTitle(owner),icon:rhiUxDomainIcon(owner),subtitle,severity:low?"warning":"",open:this.openDomains?.has(owner)===true,content:rows.map(({item,index})=>card(item,index)).join("")})+'</div>';
   }).join("");
   let content='<div class="finance-list">'+(items.length?(this.contextual()?items.map(card).join(""):groups):rhiUxState({title:t("noStock"),state:"empty"}))+'</div>';
   if(this.data.unavailable?.includes("forecast"))content+=rhiUxState({title:t("forecast"),detail:t("unavailable"),state:"unavailable"});
   return {status,actions,content};
 }
 stockOpeningScopes(){
   const report=this.data?.summary||this.data?.conditionSummary||{};
   const rows=[...(report.by_asset||[]),...(report.forecast?.by_asset||[]),...(this.data?.inventory?.items||[]),...(this.data?.meters?.sources||[]),...(this.data?.tariffs?.quotes||[])];
   const scopes=new Map();
   for(const row of rows){if(!row.owner||!row.asset_id||row.owner==="finance")continue;const key=JSON.stringify([row.owner,row.asset_id]);if(!scopes.has(key))scopes.set(key,{owner:row.owner,asset_id:row.asset_id,label:[this.domainTitle(row.owner),row.label||row.display_name||row.title||this.assetLabel(row.owner,row.asset_id)].join(" · ")});}
   return [...scopes].sort((a,b)=>a[1].label.localeCompare(b[1].label));
 }
 openingScopeFields(owner=null){
   const t=k=>this.t(k),scopes=this.stockOpeningScopes().filter(([,row])=>!owner||row.owner===owner);
   return '<label>'+fe(t("byDomain"))+'<select name="stock_scope" '+(owner?"required":"")+'>'+(owner?'<option value="" disabled '+(scopes.length>1?"selected":"")+'>'+fe(this.domainTitle(owner))+'</option>':'<option value="">'+fe(t("household"))+'</option>')+scopes.map(([key,row])=>'<option value="'+fe(key)+'" '+(owner&&scopes.length===1?"selected":"")+'>'+fe(row.label)+'</option>').join("")+'<option value="manual" '+(owner&&!scopes.length?"selected":"")+'>'+fe(t("proposalAdvanced"))+'</option></select></label><details '+(owner&&!scopes.length?"open":"")+'><summary>'+fe(t("proposalAdvanced"))+'</summary>'+(owner?'<input type="hidden" name="stock_owner" value="'+fe(owner)+'">':financeField("stock_owner",t("semanticOwner"),"",false))+financeField("stock_asset",t("semanticAsset"),"",false)+'</details>';
 }
 domainHistory(history,zone){
   if(!history||!Array.isArray(history.buckets))return "";
   const t=k=>this.t(k),date=value=>{try{return new Intl.DateTimeFormat(this.locale(),{timeZone:zone,dateStyle:"medium",timeStyle:"short"}).format(new Date(value));}catch{return rhiUxFormatDateTime(value,{locale:this.locale()});}};
   const rows=history.buckets.filter(row=>row.evidence_count>0);
   const detail=rows.map(row=>'<div class="finance-setting-item"><strong>'+fe(date(row.start_at)+" – "+date(row.end_at))+'</strong>'+rhiUxAssetFactGrid([{label:t("recordedCost"),value:this.money(row.amount)},...(row.resources||[]).map(r=>({label:r.carrier+" · "+t(r.role),value:this.num(r.quantity)+" "+r.unit+(r.role==="nonfinancial"?"":" · "+this.money(r.amount))+(r.quantity_complete&&(r.role==="nonfinancial"||r.amount_complete)?"":" · "+t("coverageUnverified"))}))])+'</div>').join("");
   return rhiUxAssetDisclosure({title:t("trend"),subtitle:t("actual"),content:(detail||rhiUxState({title:t("trendNoData"),state:"empty"}))+(history.excluded_crossing_count?'<p>'+fe(t("trendExcluded")+": "+this.num(history.excluded_crossing_count))+'</p>':"")});
 }
 usageJournal(owner){
   const t=k=>this.t(k),rows=(this.data?.usageHistory?.rows||[]).filter(row=>(row.owner||"finance")===owner);
   if(!rows.length)return "";
   return rhiUxAssetDisclosure({title:t("history"),subtitle:String(rows.length),content:rows.map(row=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:row.carrier,subtitle:rhiUxFormatDateTime(row.occurred_at,{locale:this.locale()})}),facts:rhiUxAssetFactGrid([{label:t("quantity"),value:row.quantity==null?t("unknown"):this.num(row.quantity)+" "+row.unit},{label:t(row.role==="purchase"?"nonstockPurchase":row.role==="expense"?"expense":"usageCost"),value:this.money(row.amount)},{label:t("quality"),value:t(row.valuation_quality)},...(row.native_missing_before?[{label:t("nativeMissing"),value:this.num(row.native_missing_before)}]:[])])})).join("")});
 }
 usageResources(){
   const tariffs=(this.data?.tariffs?.quotes||[]).filter(q=>
     ["supply","allocation"].includes(q.role)&&(!q.owner||q.owner==="finance"&&!q.asset_id));
   const manual=(this.data?.usageHistory?.rows||[]).filter(row=>
     ["supply","allocation"].includes(row.role)&&row.owner==="finance"&&
     row.source_id==="finance.manual_usage:"+JSON.stringify([row.carrier,row.unit,row.role]));
   return [...new Map([...manual,...tariffs].map(row=>
     [JSON.stringify([row.carrier,row.unit,row.role]),row])).values()];
 }
 renderUsage(){
   const t=k=>this.t(k),resources=this.usageResources(),history=this.data.usageHistory,summary=this.data.summary;
   const existing=resources.length?
     '<form class="finance-form" data-form="usage"><label>'+fe(t("usageItem"))+
     '<select name="resource" required><option value="" disabled selected>'+fe(t("usageItem"))+'</option>'+
     resources.map(q=>'<option value="'+fe(JSON.stringify([q.carrier,q.unit,q.role]))+'">'+
       fe(q.carrier+" · "+q.unit+(q.role==="allocation"?" · "+t("usageAllocationChoice"):""))+'</option>').join("")+
     '</select></label>'+financeField("quantity",t("quantity"))+
     '<button class="rhiUxQuickAction primary" type="submit">'+fe(t("recordUsage"))+'</button></form>':
     (this.data.loading?.includes("tariffs")||this.data.loading?.includes("usageHistory")?rhiUxState({title:t("loading"),state:"loading"}):rhiUxState({title:t("noUsageRates"),state:"empty"}));
   const newItem=rhiUxAssetDisclosure({title:t("newUsageItem"),open:this.inlineForm?.kind==="usage-new"|| (this.usageDisclosureKey===this.refreshKey()?this.usageNewOpen??resources.length===0:resources.length===0),
     content:'<form class="finance-form" data-form="usage-new">'+financeField("carrier",t("usageItem"))+
       financeField("unit",t("unit"))+financeField("quantity",t("quantity"))+
       '<button type="submit" class="rhiUxQuickAction primary">'+fe(t("recordUsage"))+'</button></form>'});
   const domains=this.domainCostRows(summary||{},"usage");
   const status=rhiUxStatusGrid([{label:t("recordedCost"),value:this.money(summary?.known_recorded_net_consumption_cost)},{label:t("consumed"),value:this.money(summary?.stock_consumed_cost)},{label:t("forecast"),value:this.money(summary?.forecast?.known_net_cost)}]);
   const journalMore=history?.more?(history.next_cursor?this.button("olderHistory","history-more"):'<p>'+fe(t("more"))+'</p>'):"";
   const entry=existing+newItem+this.moneyEntryForms()+rhiUxAssetDisclosure({title:t("proposalAdvanced"),content:'<p>'+fe(t("usageNote"))+'</p><p>'+fe(t("unknownUsagePrice"))+'</p>'+this.button("configure","settings")});
   const content=this.periodControl(true)+(domains?'<div class="finance-list">'+domains+'</div>':this.readState("summary","financialHistory","noUsage"))+journalMore+entry;
   return {status,content};
 }
 renderHistory(summary,inventory,history){
   const t=k=>this.t(k);
   let content="";
   const domains=this.contextual()?"":this.domainCostRows(summary||{},"history");
   content=(summary?'<h3>'+fe(t("financialHistory"))+'</h3>'+this.periodControl(true)+rhiUxStatusGrid([{label:t("recordedCost"),value:this.money(summary.known_recorded_net_consumption_cost)},{label:t("previous"),value:this.money(summary.comparisons?.previous?.known_recorded_net_consumption_cost)},{label:t("last_year"),value:this.money(summary.comparisons?.last_year?.known_recorded_net_consumption_cost)}])+this.trendView(summary.trend)+rhiUxAssetDisclosure({title:t("resourceEvidence"),content:this.resourceView(summary,summary.forecast,summary.comparisons,summary.next_forecast)}):this.readState("summary","financialHistory","noPeriod"))+(domains?'<div class="finance-list">'+domains+'</div>':"")+(this.data.usageHistory?.more&&this.data.usageHistory.next_cursor?this.button("olderHistory","usage-history-more"):"")+'<h3>'+fe(t("stockHistory"))+'</h3>'+'<form class="finance-form"><label>'+fe(t("selectStock"))+'<select data-stock><option value="">'+fe(t("selectStock"))+'</option>'+(inventory?.items||[]).map(item=>'<option value="'+fe(item.stock_id)+'" '+(item.stock_id===this.selected?"selected":"")+'>'+fe(this.name(item))+'</option>').join("")+'</select></label></form><div class="finance-list">'+(history?.rows?.length?history.rows.map(row=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:t(row.provenance==="manual:revalue"?"revalue":row.provenance==="manual:opening"?"opening":row.movement),subtitle:rhiUxFormatDateTime(row.occurred_at,{locale:this.locale()})}),facts:rhiUxAssetFactGrid([{label:t("quantity"),value:this.num(row.quantity)+" "+row.unit},{label:t("stockBalance"),value:this.num(row.balance_quantity)+" "+row.unit},{label:t("carrying"),value:this.money(row.balance_value)},...(row.purchase_cost!=null?[{label:t("purchases"),value:this.money(row.purchase_cost)}]:[]),...(row.consumed_cost!=null?[{label:t("consumed"),value:this.money(row.consumed_cost)}]:[]),{label:t("change"),value:this.money(row.stock_adjustment_value)},...(row.native_missing_before?[{label:t("nativeMissing"),value:this.num(row.native_missing_before)}]:[])]),details:(row.source_unit?'<p>'+fe(t("sourceQuantity"))+': '+fe(this.num(row.source_quantity)+" "+row.source_unit+" → "+this.num(row.quantity)+" "+row.unit)+" · "+fe(t("stockUnitsPerSourceUnit"))+": "+fe(this.num(row.stock_units_per_source_unit))+'</p>':"")+(row.reason?'<p>'+fe(row.reason)+'</p>':"")})).join(""):this.readState("history","stockHistory","noHistory"))+(history?.more?(history.next_cursor?this.button("olderHistory","history-more"):'<p>'+fe(t("more"))+'</p>'):"")+'</div>';
   return {content};
 }
 inlineKind(kind){return ["period","settings","tariff-proposal","purchase","expense","usage","usage-new"].includes(kind);}
 partialFormReady(kind){
   if(!this.h?.user?.is_admin||this.busy||this.pending||this.loadedKey!==this.refreshKey()||!this.data?.settings)return false;
   if(!this.refreshing)return true;
   const d=this.data;if(!d.loading)return false;
   if(kind==="period")return true;
   if(this.contextual())return false;
   if(kind==="settings")return this.page==="settings";
   if(kind==="tariff-proposal")return this.page==="settings"&&!!d.tariffs?.proposal;
   if(this.page!=="usage"||!d.settings.site||!d.settings.currency)return false;
   if(kind==="usage")return this.usageResources().length>0;
   return ["usage-new","purchase","expense"].includes(kind);
 }
 beginInlineForm(kind){
   if(!this.inlineKind(kind)||!this.partialFormReady(kind)||this.inlineForm&&this.inlineForm.kind!==kind)return false;
   if(this.refreshing)this.freezePartialRead();
   this.inlineForm??={kind,key:this.refreshKey(),fields:null};
   this.syncInlineControls();
   return true;
 }
 syncInlineControls(){const draft=this.inlineForm;if(!draft)return;
   for(const form of this.shadowRoot.querySelectorAll("form[data-form]")){const active=form.dataset.form===draft.kind;for(const control of Array.prototype.slice.call(form.elements||[])){if(!active)control.disabled=true;}const cancel=form.querySelector?.("[data-inline-cancel]");if(active&&cancel){cancel.removeAttribute("hidden");cancel.disabled=!!this.pending||this.busy;}}
   for(const el of this.shadowRoot.querySelectorAll("[data-nav],[data-stock],[data-condition-kind]")){if(["retry","cancel"].includes(el.dataset?.nav))continue;el.disabled=true;el.setAttribute?.("aria-disabled","true");}
 }
 captureInline(){const draft=this.inlineForm;if(!draft||draft.key!==this.refreshKey())return;
   const form=this.shadowRoot.querySelector?.('form[data-form="'+draft.kind+'"]');if(!form?.elements||typeof FormData==="undefined")return;
   const values=new FormData(form);draft.fields=Object.fromEntries(values);for(const name of new Set([...values.keys()]))if(values.getAll(name).length>1)draft.fields[name]=values.getAll(name);
 }
 restoreInline(form){const draft=this.inlineForm;if(draft?.kind!==form.dataset.form||draft.key!==this.refreshKey()||!draft.fields)return;
   for(const el of Array.prototype.slice.call(form.elements)){if(!el.name)continue;const value=draft.fields[el.name];if(el.type==="checkbox"||el.type==="radio")el.checked=(Array.isArray(value)?value:[value]).includes(el.value);else if(el.multiple){for(const option of Array.prototype.slice.call(el.options))option.selected=(Array.isArray(value)?value:[value]).includes(option.value);}else if(value!==undefined)el.value=value;}
 }
 render(message){this.captureInline();const usageKey=this.page==="usage"?this.refreshKey():null;if(usageKey!==this.usageDisclosureKey){this.usageDisclosureKey=usageKey;this.usageNewOpen=undefined;}else if(usageKey){const disclosure=this.shadowRoot.querySelector?.('form[data-form="usage-new"]')?.closest("details");if(disclosure)this.usageNewOpen=disclosure.open;}const supplierFold=this.shadowRoot.querySelector?.("[data-finance-supplier-settings] > details");if(supplierFold&&this.page==="settings")this.openSupplierSettings=supplierFold.open||this.edit?.action==="supplier";const domainFolds=[...this.shadowRoot.querySelectorAll("[data-finance-domain]")];if(domainFolds.length){const open=new Set(this.openDomains||[]);for(const el of domainFolds){if(el.querySelector("details")?.open)open.add(el.dataset.financeDomain);else open.delete(el.dataset.financeDomain);}this.openDomains=open;}this.settingsDomainSections=this.page==="settings"&&!this.contextual()?new Map():null;if(this.page==="settings"){const folds=[...this.shadowRoot.querySelectorAll("[data-finance-setting-group]")];if(folds.length)this.openSettingGroups=new Set(folds.filter(el=>el.querySelector("details")?.open).map(el=>el.dataset.financeSettingGroup));}const t=k=>this.t(k);const pages=this.stockPages();const shell=rhiUxDomainShell({product:"Home Intelligence",domain:t("finance"),modules:[{id:"finance",label:t("finance"),items:pages.map(id=>({id,label:id==="usage"?t("usageTab"):t(id),target:id}))}],activeModule:"finance",activeItem:this.page});const perspective=this.contextual()&&this.page!=="settings"?rhiUxContextBar({label:"",controls:pages.filter(id=>id!=="settings").map(id=>({label:t(id==="overview"?"actual":id),target:id,pressed:this.page===id}))}):"";const heroCopy={overview:["overviewTitle","overviewIntro"],inventory:["inventory","heroInventoryIntro"],usage:["usage","heroUsageIntro"],history:["history","heroHistoryIntro"],settings:["settings","heroSettingsIntro"]};const [heroTitle,heroIntro]=heroCopy[this.page]||heroCopy.overview;const hero=!this.contextual()&&this.config?.embedded!==true&&(!message||["loading","unavailable"].includes(message))?rhiUxPageHero({title:t(heroTitle),description:t(heroIntro),image:"/rhi_finance/frontend/finance-"+FINANCE_HERO_IMAGES[this.page]+".webp?v="+FINANCE_MODULE_VERSION,imageAlt:""}):"";let content="",status="",actions="",sourceSetup="",priceSetup="";
 if(message)content=message==="versionMismatch"?rhiUxState({title:t("versionMismatch"),detail:t("versionRecovery"),state:"attention"}):rhiUxState({title:t(message),state:message==="loading"?"loading":"unavailable"});
 else if(this.data&&this.contextual()&&(this.page==="overview"||!this.data.settings.site||!this.data.settings.currency)){const {settings,context}=this.data;
 if(!settings.site||!settings.currency)content=rhiUxState({title:t("unavailable"),state:"attention"});
 else{const actual=context?.actual,forecast=context?.forecast;status=rhiUxStatusGrid([{label:t("recordedCost"),value:this.money(actual?.known_recorded_net_consumption_cost)},{label:t("forecast"),value:this.money(forecast?.known_net_cost)},...(actual?.metered_allocation_cost!=null?[{label:t("meteredAllocation"),value:this.money(actual.metered_allocation_cost)}]:[]),...(actual?.usage_allocation_cost!=null?[{label:t("usageAllocation"),value:this.money(actual.usage_allocation_cost)}]:[]),...(forecast?.allocation_cost!=null?[{label:t("forecastAllocation"),value:this.money(forecast.allocation_cost)}]:[])]);content=this.periodControl();if(context){content+=this.resourceView(actual,forecast,context.comparisons,context.next_forecast)+this.assetComparisonView(actual,forecast,context.comparisons,context.next_forecast)+this.scopedTariffView(context.configured_tariffs)+this.consumptionOutlookView(context)+this.recurringView(context)+this.supplierView(context.supplier_statements,false,context.comparisons)+this.groupView(actual,forecast,context.comparisons)+this.legacyView(actual,context.comparisons)+this.activityView(context.activities)+this.historicalView(context.next_forecast)+this.trendView(context.trend);content+='<p>'+fe(t("scopeNote"))+'</p>'+rhiUxAssetFactGrid([...[["supplyCost","metered_supply_cost"],["exportRevenue","export_revenue"],["usageCost","direct_consumption_cost"],["consumed","stock_consumed_cost"],["purchases","stock_purchase_cost"],["nonstockPurchase","nonstock_purchase_cost"],["expense","nonstock_expense_cost"],["adjustment","stock_adjustment_value"]].filter(([,key])=>actual?.[key]!=null).map(([label,key])=>({label:t(label),value:this.money(actual[key])})),{label:t("estimatedAmounts"),value:this.num(actual?.estimated_amount_count)},{label:t("meteredAllocation"),value:this.money(actual?.metered_allocation_cost)},{label:t("usageAllocation"),value:this.money(actual?.usage_allocation_cost)},{label:t("forecastAllocation"),value:this.money(forecast?.allocation_cost)},{label:t("unknownAmounts"),value:this.num(actual?.unknown_amount_count)},{label:t("allocationUnknown"),value:this.num(actual?.allocation_unknown_count)}]);if(actual?.missing_asset_ids?.length||forecast?.missing_asset_ids?.length)content+=rhiUxState({title:t("missingAssets"),state:"attention"});if(!actual&&!forecast&&!context.supplier_statements?.length&&!Object.values(context.comparisons||{}).some(p=>p?.supplier_statements?.length)&&!context.configured_tariffs?.length&&!context.recurring_expenses?.length)content+=rhiUxState({title:t("unavailable"),state:"empty"});if(actual?.valuation_conflicts?.length)content+=rhiUxState({title:t("valuationConflict"),state:"attention"});}else content+=this.readState("summary","financialHistory","noPeriod");}}
 else if(this.data){const {settings,inventory,summary,history}=this.data;const objectEditor=this.page==="settings"&&!this.contextual()&&settings.site&&settings.currency&&(!!this.historyImport||["recurring","condition","tariff-add","tariff-revision","tariff-new","supplier","supplier-review","meter-new","replace-meter","minimum","opening","reporting","allocation-new","purchase-rate"].includes(this.edit?.action));
 if(this.page==="settings"&&!settings.site&&!settings.currency&&settings.suggested_scope&&this.data.tariffs?.proposal){const scope=settings.suggested_scope;content=this.tariffProposalView()+rhiUxAssetDisclosure({title:t("proposalAdvanced"),content:'<form class="finance-form" data-form="settings">'+financeField("site",t("site"),scope.site)+financeField("currency",t("currency"),scope.currency)+'<button type="submit" class="rhiUxQuickAction primary">'+fe(t("save"))+'</button></form>'});}
 else if(objectEditor){const {action,item,owner,kind}=this.edit||{};
 switch(action){
 case "reporting":content=this.reportingForm()+this.button("cancel","cancel");break;
 case "allocation-new":content=this.groupEditor(kind);break;
 case "purchase-rate":content=this.purchaseRateForm();break;
 case "recurring":content=this.recurringEditor();break;
 case "condition":content=this.conditionEditor();break;
 case "tariff-add":case "tariff-new":content='<h3>'+fe(t(owner?"commodityOverride":"addTariff"))+'</h3>'+this.tariffForm(owner||null)+this.button("cancel","cancel");break;
 case "tariff-revision":content=this.tariffRevisionForm();break;
 case "supplier":case "supplier-review":content=this.supplierEditor();break;
 case "meter-new":content='<h3>'+fe(t("addMeter"))+'</h3>'+this.meterForm()+this.button("cancel","cancel");break;
 case "replace-meter":content=this.meterReplacementEditor(item);break;
 case "minimum":content='<h3>'+fe(this.name(item))+'</h3>'+this.minimumEditor(item);break;
 // Opening uses the existing movement editor below, including scoped asset selection.
 }} 
 else if(this.page==="settings"){sourceSetup=settings.site&&settings.currency?rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:t("site"),subtitle:settings.site+" · "+settings.currency}),actions:this.button("edit","reporting")}):this.reportingForm();content="";if(this.data.tariffs){const tariffs=this.data.tariffs;content+='<h3>'+fe(t("tariffProviders"))+'</h3><p>'+fe(t("tariffProviderNote"))+'</p><div class="finance-list">'+((tariffs.providers||[]).length?tariffs.providers.map((row,i)=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:row.title||t("unavailable"),subtitle:row.carrier+" · "+row.unit+" · "+t(row.role)}),facts:rhiUxAssetFactGrid([{label:t("quality"),value:t(row.available?"confirmed":"unavailable")},{label:t("tariffProviders"),value:t(row.selected?"providerSelected":"providerNotSelected")}]),actions:rhiUxQuickActionBar({label:t("actions"),actions:[{label:t(row.selected?"deselectProvider":"selectProvider"),target:"tariff-provider:"+i,enabled:!this.busy&&!this.pending&&(row.selected||row.available)}]})})).join(""):rhiUxState({state:"empty",title:t("unavailable")}))+'</div>';content+='<h3>'+fe(t("tariffs"))+'</h3><p>'+fe(t("siteZone")+": "+tariffs.time_zone)+'</p><p>'+fe(t("tariffNote"))+'</p><div class="finance-list">'+(tariffs.quotes.length?this.settingsGroups("tariffs",tariffs.quotes,(q,i)=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:q.carrier+" · "+t(q.role),subtitle:[q.start_date+" – "+q.end_date,q.owner?this.domainTitle(q.owner):"",q.asset_id?this.assetLabel(q.owner,q.asset_id):""].filter(Boolean).join(" · ")}),facts:rhiUxAssetFactGrid([{label:t("rate"),value:this.money(q.rate)+" / "+q.unit},{label:t("quality"),value:t(q.quality)}]),actions:this.button("reviseTariff","tariff-revision:"+i),details:this.assetIdentity(q.owner,q.asset_id)})):rhiUxState({state:"empty",title:t("noTariffs")}))+'</div>'+(settings.site&&settings.currency?this.button("addTariff","tariff-new"):rhiUxAssetDisclosure({title:t("addTariff"),content:this.tariffForm()}));}priceSetup=content;content="";if(this.data.meters){const meters=this.data.meters;content+='<h3>'+fe(t("meters"))+'</h3><p>'+fe(t("meterNote"))+'</p><div class="finance-list">'+(meters.sources.length?this.settingsGroups("meters",meters.sources,(row,i)=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:row.title||t("unavailable"),subtitle:row.carrier+" · "+row.unit+" · "+t(row.role)}),facts:rhiUxAssetFactGrid([{label:t("semanticOwner"),value:this.domainTitle(row.owner||"ha_native")},{label:t("semanticAsset"),value:row.asset_id?this.assetLabel(row.owner||"ha_native",row.asset_id):t("unavailable")},{label:t("meter"),value:t(row.enabled?"enabled":"disabledMeter")},{label:t("quality"),value:row.authority_review_required?t("proposalAuthorityReview"):row.available?t("confirmed"):t("unavailable")},{label:t("baseline"),value:row.baseline_available?t("confirmed"):t("unknown")}]),actions:rhiUxQuickActionBar({label:t("actions"),actions:[{label:t(row.enabled?"disableMeter":"enableMeter"),target:"meter:"+i,enabled:!this.busy&&!this.pending&&(row.enabled||row.available)},...(row.enabled&&this.meterReplacementChoices(row).length?[{label:t("replaceMeter"),target:"replace-meter:"+i,enabled:!this.busy&&!this.pending}]:[]),{label:t("backfill"),target:"backfill:"+i,enabled:!this.busy&&!this.pending&&row.available&&!row.validity_registry_id&&meters.recorder_available===true}]}),details:this.assetIdentity(row.owner||"ha_native",row.asset_id,row.registry_id)+this.waterAuthorityReview(row)}),row=>({...row,owner:row.owner||"ha_native"})):rhiUxState({state:"empty",title:t("noMeters")}))+'</div>'+(meters.available.length?(settings.site&&settings.currency?this.button("addMeter","meter-new"):rhiUxAssetDisclosure({title:t("addMeter"),content:this.meterForm()})):rhiUxState({state:"empty",title:t("noAvailableMeters")}));}if(!settings.site||!settings.currency)content=sourceSetup+priceSetup+content;}
 else if(!settings.site||!settings.currency){content=rhiUxState({title:t("setup"),detail:t("setupIntro"),state:"attention"})+this.button("configure","settings");}
 else if(this.page==="overview"){({status,content}=this.renderOverview(summary,inventory));}
 else if(this.page==="inventory"){({status,actions,content}=this.renderInventory(inventory));}
 else if(this.page==="usage"){({status,content}=this.renderUsage());}
 else if(this.page==="history"){({content}=this.renderHistory(summary,inventory,history));}
 if(this.page==="settings"&&!this.contextual()&&settings.site&&settings.currency&&!objectEditor){const advanced=this.tariffOutputSettings()+this.groupSettings()+(this.data.tariffs&&(this.data.usageHistory?.rows||[]).some(row=>row.role==="purchase")?this.button("purchaseRate","purchase-rate"):""),recurring=this.recurringSettings(),conditions=this.data.conditions?this.conditionSettings():this.readState("conditions","financeConditions");const householdStock=this.settingsGroups("inventory",this.data.inventory?.items||[],(item,index)=>'<div class="finance-stock-setting">'+rhiUxAssetIdentity({title:this.name(item),subtitle:this.num(item.balance_quantity)+" "+item.unit+" · "+this.money(item.balance_value)})+'<div class="finance-stock-minimum"><span>'+fe(t("minimum"))+'</span><strong>'+fe(item.minimum_quantity==null?"—":this.num(item.minimum_quantity)+" "+item.unit)+'</strong>'+this.button("edit","minimum:"+index)+'</div>'+rhiUxAssetDisclosure({title:t("stockDetails"),content:this.stockFacts(item)})+'</div>');const rows=this.settingsDomainRows();content=this.tariffProposalView()+'<h3>'+fe(t("householdSettings"))+'</h3><div class="finance-household">'+'<div data-finance-setting-group="tariff-collection">'+rhiUxAssetDisclosure({title:t("pricesContracts"),icon:"mdi:tag-outline",subtitle:t("tariffs")+" · "+t("tariffProviders"),open:this.openSettingGroups?.has("tariff-collection")===true,content:priceSetup||this.readState("tariffs","tariffs")})+'</div>'+'<div data-finance-setting-group="recurring-collection">'+rhiUxAssetDisclosure({title:t("recurringCosts"),icon:"mdi:calendar-month-outline",subtitle:t("recurringCharge"),open:this.openSettingGroups?.has("recurring-collection")===true,content:recurring})+'</div>'+this.supplierSettings()+'<div data-finance-setting-group="condition-collection">'+rhiUxAssetDisclosure({title:t("financeConditions"),icon:"mdi:bell-outline",subtitle:t("minimum")+" · "+t("quality"),open:this.openSettingGroups?.has("condition-collection")===true,content:conditions})+'</div>'+'<div data-finance-setting-group="source-collection">'+rhiUxAssetDisclosure({title:t("sourceManagement"),icon:"mdi:layers-outline",subtitle:t("meters")+" · "+t("site"),open:this.openSettingGroups?.has("source-collection")===true,content:sourceSetup+(content||this.readState("meters","meters"))+advanced+householdStock})+'</div>'+'</div>'+(rows?'<h3>'+fe(t("domainSettings"))+'</h3><div class="finance-list">'+rows+'</div>':"");}
 if(this.historyImport&&this.page==="settings"){const imp=this.historyImport,p=imp.preview;let panel='<h3>'+fe(t("backfill")+" · "+imp.title)+'</h3><p>'+fe(t("backfillNote"))+'</p><form class="finance-form" data-form="backfill-preview">'+financeField("start_date",t("from"),imp.start_date||"",true,"date")+financeField("end_date",t("to"),imp.end_date||"",true,"date")+'<button class="rhiUxQuickAction primary" type="submit" '+(this.busy?"disabled":"")+'>'+fe(t("backfillPreview"))+'</button></form>';if(p){panel+=rhiUxAssetFactGrid([{label:t("backfillNew"),value:this.num(p.insertable_count)},{label:t("backfillExisting"),value:this.num(p.already_recorded_count)},{label:t("backfillOverlap"),value:this.num(p.overlap_count)},{label:t("backfillMissing"),value:this.num(p.missing_count)},{label:t("backfillUnpriced"),value:this.num(p.unpriced_count)}]);if(p.insertable_count>0)panel+=this.button("backfillConfirm","backfill-confirm");}content=panel+this.button("cancel","cancel-backfill")+content;}
 if(this.edit&&["opening","purchase","consume","stocktake","revalue","minimum"].includes(this.edit.action)&&!(this.page==="settings"&&this.edit.action==="minimum"&&settings.site&&settings.currency)){const {action,item}=this.edit;let fields="";if(action==="minimum")fields+=financeField("minimum",t("minimum"),item.minimum_quantity??"",false)+'<p>'+fe(t("minimumNote"))+'</p>';if(action==="opening")fields+=(this.contextual()?"":this.openingScopeFields(this.edit.owner||null))+financeField("display_name",t("name"))+financeField("carrier",t("carrier"))+financeField("unit",t("unit"));if(action!=="revalue"&&action!=="minimum")fields+=financeField("quantity",t("quantity"),action==="stocktake"?item.balance_quantity:"",!["purchase","consume"].includes(action));if(["purchase","consume"].includes(action))fields+='<details><summary>'+fe(t("sourceQuantity"))+' · '+fe(t("sourceUnit"))+'</summary><p>'+fe(t("conversionHelp"))+'</p>'+financeField("source_quantity",t("sourceQuantity"),"",false)+financeField("source_unit",t("sourceUnit"),item.last_conversion?.source_unit||"",false)+financeField("stock_units_per_source_unit",t("stockUnitsPerSourceUnit"),item.last_conversion?.stock_units_per_source_unit||"",false)+'</details>';if(action==="opening"||action==="purchase"||action==="revalue"||action==="stocktake")fields+=financeField("amount",t("amount"),action==="revalue"?item.balance_value:"",action!=="stocktake");if(action==="stocktake"||action==="revalue")fields+=financeField("reason",t("reason"));content='<form class="finance-form" data-form="movement"><h3>'+fe(t(action))+'</h3>'+fields+'<button class="rhiUxQuickAction primary" type="submit">'+fe(t("confirm"))+'</button></form>'+this.button("cancel","cancel")+content;}
 for(const [key,label] of [["tariffs","tariffs"],["meters","meters"],["conditions","financeConditions"],["inventory","inventory"]])if(this.data.unavailable?.includes(key))content+=rhiUxState({title:t(label),detail:t("unavailable"),state:"unavailable"});
 if(this.data.unavailable?.includes("usageHistory"))content+=rhiUxState({title:t("history"),detail:t("unavailable"),state:"unavailable"});
 if(this.data.unavailable?.includes("summary")||this.data.unavailable?.includes("conditionSummary"))content+=rhiUxState({title:t("financialHistory"),detail:t("unavailable"),state:"unavailable"});
 if(!objectEditor)for(const [key,label] of [["inventory","inventory"],["summary","financialHistory"],["forecast","forecast"],["tariffs","tariffs"],["meters","meters"],["conditions","financeConditions"],["history","stockHistory"],["usageHistory","history"],["conditionSummary","financeConditions"]])if(this.data.loading?.includes(key))content+=rhiUxState({title:t(label),detail:t("loading"),state:"loading"});
 if(this.pending)content=rhiUxQuickActionBar({label:t("actions"),actions:[{label:t(Object.hasOwn(this.pending,"receipt")?"verifyAgain":"retry"),target:"retry",enabled:!this.busy}]})+content;
 }
 const refreshStatus=this.refreshing&&!message?'<p role="status">'+fe(t("refreshing"))+'</p>':"";
 const inlineCancel='<button type="button" class="rhiUxQuickAction" data-inline-cancel hidden>'+fe(t("cancel"))+'</button>';const withCancel=html=>html.replace(/(<form\b[^>]*data-form="([^"]+)"[^>]*>[\s\S]*?)(<\/form>)/g,(all,start,kind,end)=>this.inlineKind(kind)?start+inlineCancel+end:all);content=withCancel(content);const feedback=this.feedback?rhiUxWriteFeedback({state:this.feedback==="saved"?"success":"error",message:t(this.feedback)}):"";
 this.shadowRoot.innerHTML='<style>'+RHI_BUNDLED_CORE_CSS +FINANCE_CSS+'</style><div class="rhi-ux-root '+(!this.contextual()?"finance-standalone":"")+'">'+(this.contextual()||this.config?.embedded===true?"":shell)+rhiUxPageTemplate({hero,context:"",status,actions:(message==="versionMismatch"?this.button("reloadBrowser","reload-module"):message?rhiUxQuickActionBar({label:t("actions"),actions:[{label:t("refresh"),target:"refresh",enabled:!this.busy}]}):"")+actions,content:perspective+refreshStatus+feedback+content+(message?"":rhiUxAssetDisclosure({title:t("refresh"),content:this.button("refresh","refresh")}))})+rhiUxTechnicalFooter({product:t("finance"),uxVersion:FINANCE_MODULE_VERSION,backendVersion:this.backendVersion||"",issue:this.backendVersion&&this.backendVersion!==FINANCE_MODULE_VERSION?t("versionMismatch"):"",severity:"warning"})+'</div>';
 this.shadowRoot.querySelectorAll("[data-nav]").forEach(el=>{const target=el.dataset.nav;if(this.refreshing&&!this.stockPages().includes(target)&&target!=="refresh"&&!target.startsWith("period:")&&!this.partialActionReady(target)){el.disabled=true;el.setAttribute("aria-disabled","true");}el.addEventListener("click",()=>void this.navigate(target));});
 const supplierDetails=this.shadowRoot.querySelector("[data-finance-supplier-settings] > details");
 supplierDetails?.addEventListener("toggle",()=>{
   if(this.page!=="settings"||!supplierDetails.open||this.refreshing||this.busy||this.edit||this.inlineForm||this.range||this.data?.summary?.comparisons)return;
   this.openSupplierSettings=true;
   void this.refresh();
 });
 this.shadowRoot.querySelectorAll("[data-condition-kind]").forEach(select=>select.addEventListener("change",()=>{this.edit={action:"condition",kind:select.value};this.render();}));
 this.shadowRoot.querySelectorAll(".finance-proposal-card select[data-proposal-choice], .finance-proposal-card select[data-water-classification]").forEach(select=>select.addEventListener("change",()=>this.syncProposalSummary(select.closest(".finance-proposal-card"))));
 this.shadowRoot.querySelectorAll("form[data-form]").forEach(form=>{const kind=form.dataset.form,inline=this.inlineKind(kind);if(this.refreshing&&!this.partialFormReady(kind))for(const control of Array.prototype.slice.call(form.elements))control.disabled=true;if(inline){this.restoreInline(form);const edited=()=>{if(this.beginInlineForm(kind))this.captureInline();};form.addEventListener("input",edited);form.addEventListener("change",edited);const cancel=form.querySelector?.("[data-inline-cancel]");if(cancel){if(this.inlineForm?.kind===kind)cancel.removeAttribute("hidden");cancel.addEventListener("click",()=>void this.navigate("cancel-inline"));}}form.addEventListener("submit",e=>{e.preventDefault();const values=new FormData(form),fields=Object.fromEntries(values);if(this.inlineForm&&this.inlineForm.kind!==kind||inline&&!this.beginInlineForm(kind))return;if(form.dataset.form==="allocation-group")fields.members=values.getAll("members");if(["supplier","supplier-review"].includes(form.dataset.form))fields.meter_source_ids=values.getAll("meter_source_ids");void this.submit(form.dataset.form,fields);});});
 this.syncInlineControls();
 this.shadowRoot.querySelector('form[data-form="tariff"] input[name="carrier"]')?.addEventListener("change",e=>{const form=e.target.form,carrier=e.target.value,rows=[...(this.data?.tariffs?.quotes||[]),...(this.data?.meters?.sources||[])].filter(r=>r.carrier===carrier);const units=[...new Set(rows.map(r=>r.unit).filter(Boolean))],roles=[...new Set(rows.map(r=>r.role).filter(r=>["supply","export","allocation","replenishment"].includes(r)))];if(units.length===1&&!form.elements.unit.value)form.elements.unit.value=units[0];if(roles.length===1)form.elements.role.value=roles[0];});
 this.shadowRoot.querySelector('form[data-form="meter"] select[name="source"]')?.addEventListener("change",e=>{const row=this.data?.meters?.available?.[Number(e.target.value)],form=e.target.form;if(row&&form){form.elements.owner.value=row.suggested_owner||"";form.elements.asset_id.value=row.suggested_asset_id||"";}});
 this.shadowRoot.querySelector("[data-stock]")?.addEventListener("change",e=>{this.selected=e.target.value||null;void this.refresh();});
 }
 async loadMoreHistory(usageRequested=false){
   if(this.pending||this.busy||this.refreshing||!this.h?.user?.is_admin||this.edit)return;
   const usage=!this.contextual()&&(this.page==="usage"||this.page==="history"&&usageRequested),stock=!usage&&this.page==="history"&&
     !!this.selected&&(!this.contextual()||!!this.inventoryScope());
   if(!usage&&!stock)return;
   const key=usage?"usageHistory":"history",data=this.data,current=data?.[key],settings=data?.settings;
   if(!settings?.site||!settings.currency||!current?.more||!current.next_cursor)return;
   const seq=++this.generation,view=this.refreshKey(),before=current.next_cursor;
   this.busy=true;this.feedback=null;this.render();
   try{
     const available=await this.readTransport();
     if(seq!==this.generation||view!==this.refreshKey())return;
     this.checkTransport(available);
     const page=await this.readApi(usage?"get_usage_history":"get_stock_history",usage?
       {site:settings.site,currency:settings.currency,limit:100,before}:
       {site:settings.site,stock:this.selected,limit:100,before,...(this.inventoryScope()||{})});
     if(seq!==this.generation||view!==this.refreshKey()||data!==this.data)return;
     if(!Array.isArray(page?.rows)||typeof page.more!=="boolean"||page.more&&!page.next_cursor)
       throw Error("invalid history page");
     const identity=row=>JSON.stringify([row.source_id,row.occurrence_id]);
     const seen=new Set(current.rows.map(identity));
     for(const row of page.rows){
       if(!row.source_id||!row.occurrence_id||seen.has(identity(row)))throw Error("invalid history page");
       seen.add(identity(row));
     }
     if(page.more&&(!page.rows.length||identity(page.next_cursor)!==identity(page.rows.at(-1))))
       throw Error("invalid history continuation");
     data[key]={...page,rows:[...current.rows,...page.rows]};
   }catch(error){
     if(seq!==this.generation)return;
     if(["disabled","versionMismatch"].includes(error.message)||error?.code==="unauthorized"||!this.h?.user?.is_admin){
       this.data=null;this.busy=false;this.render(error.message==="versionMismatch"?"versionMismatch":"unavailable");return;
     }
     this.feedback="historyLoadFailed";
   }finally{
     if(seq===this.generation){this.busy=false;if(this.data)this.render();}
   }
 }
 partialActionReady(target){
   if(!this.refreshing)return true;
   if(!this.h?.user?.is_admin||this.loadedKey!==this.refreshKey()||!this.data?.loading?.length||this.pending||this.busy)return false;
   const d=this.data,[action,index]=target.split(":"),i=Number(index),at=rows=>Number.isInteger(i)&&i>=0&&!!rows?.[i],settled=(...keys)=>keys.every(key=>!d.loading.includes(key));
   if(this.page==="inventory"&&["purchase","consume","stocktake","revalue","minimum","history"].includes(action))return !!d.inventory&&at(d.inventory.items)&&(action==="history"||this.stockWritable());
   if(this.page==="inventory"&&target==="opening")return !!d.inventory&&this.openingAllowed()&&(this.contextual()||settled("forecast"));
   if(this.page!=="settings"||this.contextual())return false;
   if(target==="reporting")return !!d.settings;
   if(action==="recurring")return !!d.settings&&(index==="new"||at(d.settings.recurring_costs));
   if(action==="meter")return at(d.meters?.sources);
   if(action==="replace-meter")return at(d.meters?.sources)&&d.meters.sources[i].enabled&&this.meterReplacementChoices(d.meters.sources[i]).length>0;
   if(action==="backfill")return at(d.meters?.sources)&&d.meters.sources[i].available&&d.meters.recorder_available===true;
   if(target==="meter-new")return !!d.meters?.available?.length;
   if(action==="tariff-revision")return at(d.tariffs?.quotes);
   if(action==="tariff-provider")return at(d.tariffs?.providers)&&(d.tariffs.providers[i].selected||d.tariffs.providers[i].available);
   if(action==="supplier-provider"){const rows=this.supplierProviderRows();return at(rows)&&(rows[i].selected||rows[i].available);}
   if(action==="tariff-output")return at(d.tariffs?.outputs);
   if(target==="tariff-new"||action==="tariff-add")return !!d.tariffs&&settled("inventory","meters","summary")&&(action!=="tariff-add"||this.settingsDomainSections?.has(decodeURIComponent(index)));
   if(action==="stock-add")return !!d.inventory&&settled("meters","summary")&&this.settingsDomainSections?.has(decodeURIComponent(index));
   if(action==="minimum")return at(d.inventory?.items);
   if(action==="condition-publish")return at(d.conditions?.conditions)&&d.conditions.conditions[i].config.kind==="period_summary"&&d.conditions.conditions[i].config.enabled;
   if(action==="condition")return !!d.conditions&&settled("tariffs","inventory","meters","summary","conditionSummary")&&(index==="new"||at(d.conditions.conditions));
   if(action==="allocation-new")return ["actual","forecast"].includes(index)&&this.groupSources(index).length>=2;
   if(action==="purchase-rate")return !!d.tariffs&&!!d.usageHistory?.rows?.some(row=>row.role==="purchase");
   if(action==="supplier"||action==="supplier-review")return !!d.summary&&settled("meters")&&(index==="new"&&action==="supplier"||at(d.summary.supplier_statements)&&(action==="supplier"?d.summary.supplier_statements[i].source_id?.startsWith("finance.manual_supplier:")&&d.summary.supplier_statements[i].basis!=="supplier_final":d.summary.supplier_statements[i].basis!=="provider_projection"&&!d.summary.supplier_statements[i].meter_source_ids?.length&&this.supplierMeterOptions(d.summary.supplier_statements[i]).length>0));
   return false;
 }
 freezePartialRead(){++this.generation;this.refreshing=false;this.interruptedRead=true;if(this.data?.loading){this.data={...this.data,deferred:[...this.data.loading]};delete this.data.loading;}}
 async navigate(target){if(target==="reload-module"){if(typeof window!=="undefined")window.location.reload();return;}if(this.busy||(this.backendVersion&&this.backendVersion!==FINANCE_MODULE_VERSION))return;
 if(target==="cancel-inline"){if(this.pending)return;this.inlineForm=null;this.feedback=null;await this.refresh();return;}
 if(this.inlineForm&&target!=="retry"&&target!=="cancel")return;
 if(this.refreshing&&!(this.stockPages().includes(target)||target==="refresh"||target.startsWith("period:"))){
   if(!this.partialActionReady(target))return;
   this.freezePartialRead();
 }if(target.startsWith("period:")){const period=target.slice(7);if(this.pending||!["hour","day","week","month","year"].includes(period)||!this.h?.user?.is_admin)return;this.range=null;this.period=period;await this.refresh();return;}if(target==="history-more"||target==="usage-history-more"){await this.loadMoreHistory(target==="usage-history-more");return;}if(this.contextual()&&target!=="refresh"){const [action,index]=target.split(":");const known=this.stockPages();const item=Number.isInteger(Number(index))&&this.data?.inventory?.items?.[Number(index)];if(!this.inventoryScope()||!(known.includes(target)||target==="cancel"||target==="retry"&&this.stockWritable()||target==="opening"&&this.openingAllowed()||action==="history"&&item||this.stockWritable()&&["purchase","consume","stocktake","revalue","minimum"].includes(action)&&item))return;}if(target==="retry"){if(this.pending)await this.commit();return;}if(target==="refresh"){this.pending=null;this.feedback=null;await this.refresh();return;}if(this.pending)return;
 if(target==="cancel-backfill"){this.historyImport=null;if(this.interruptedRead){this.interruptedRead=false;await this.refresh();}else this.render();return;}
 if(target==="backfill-confirm"){const imp=this.historyImport;if(!imp?.preview?.fingerprint||!imp.preview.insertable_count)return;this.pending={service:"backfill_counter_history",data:{registry_id:imp.registry_id,start_date:imp.start_date,end_date:imp.end_date,expected_fingerprint:imp.preview.fingerprint},expected_count:imp.preview.insertable_count,prior_count:imp.preview.already_recorded_count};await this.commit();return;}
 if(this.stockPages().includes(target)){
   this.page=target;
   await this.refresh();
   return;
 }if(target==="supplier-settings"&&!this.contextual()){this.openSupplierSettings=true;this.page="settings";await this.refresh();return;}if(target==="cancel"){this.edit=null;this.inlineForm=null;if(this.interruptedRead){this.interruptedRead=false;await this.refresh();}else this.render();return;}if(!this.contextual()&&this.page==="settings"&&["reporting","purchase-rate","allocation-new:actual","allocation-new:forecast"].includes(target)){const [action,kind]=target.split(":");if(action==="purchase-rate"&&(!this.data?.tariffs||!(this.data.usageHistory?.rows||[]).some(r=>r.role==="purchase"))||action==="allocation-new"&&this.groupSources(kind).length<2)return;this.edit={action,kind};this.render();return;}if(!this.contextual()&&this.page==="settings"&&["tariff-new","meter-new"].includes(target)){if(target==="tariff-new"&&!this.data?.tariffs||target==="meter-new"&&!this.data?.meters?.available?.length)return;this.edit={action:target};this.render();return;}if(!this.contextual()&&this.page==="settings"&&(target.startsWith("tariff-add:")||target.startsWith("stock-add:"))){const split=target.indexOf(":");let owner;try{owner=decodeURIComponent(target.slice(split+1));}catch{return;}if(!this.settingsDomainSections?.has(owner))return;const action=target.startsWith("tariff-add:")?"tariff-add":"opening";if(action==="tariff-add"&&!this.data?.tariffs||action==="opening"&&!this.data?.inventory)return;(this.openDomains??=new Set()).add(owner);this.edit={action,owner};this.render();return;}const [action,index]=target.split(":");if(action==="tariff-revision"&&this.page==="settings"){const item=this.data?.tariffs?.quotes?.[Number(index)];if(item){this.edit={action,item};this.render();}return;}if(action==="tariff-output"&&this.page==="settings"){const item=this.data?.tariffs?.outputs?.[Number(index)];if(item){this.pending={service:"set_tariff_output",data:{...item,enabled:!item.enabled,expected_revision:this.data.tariffs.output_revision||0}};await this.commit();}return;}if(action==="condition"&&this.page==="settings"){const item=index==="new"?null:this.data?.conditions?.conditions?.[Number(index)];if(index==="new"||item){this.edit={action,item,kind:item?.config?.kind||"actual_budget"};this.render();}return;}if(action==="condition-publish"&&this.page==="settings"){const item=this.data?.conditions?.conditions?.[Number(index)];if(item?.config?.kind==="period_summary"&&item.config.enabled){this.pending={service:"publish_period_summary",data:{condition_id:item.config.condition_id}};await this.commit();}return;}if(action==="recurring"&&this.page==="settings"){const item=index==="new"?null:this.data?.settings?.recurring_costs?.[Number(index)];if(index==="new"||item){this.edit={action,item};this.render();}return;}if(action==="supplier"){const item=index==="new"?null:this.data?.summary?.supplier_statements?.[Number(index)];if(this.page==="settings"&&this.data?.summary&&(index==="new"||item?.source_id?.startsWith("finance.manual_supplier:")&&item.basis!=="supplier_final")){this.openSupplierSettings=true;this.edit={action,item};this.render();}return;}if(action==="supplier-review"){const item=this.data?.summary?.supplier_statements?.[Number(index)];if(this.page==="settings"&&item&&item.basis!=="provider_projection"&&!item.meter_source_ids?.length&&this.supplierMeterOptions(item).length){this.openSupplierSettings=true;this.edit={action,item};this.render();}return;}if(action==="supplier-provider"){const row=this.supplierProviderRows()[Number(index)];if(row){const {registry_id,site_id,currency,carrier,basis}=row;this.pending={service:"set_supplier_provider",data:{registry_id,site_id,currency,carrier,basis,selected:!row.selected,expected_revision:this.data.tariffs.provider_revision}};await this.commit();}return;}if(action==="tariff-provider"){const row=this.data?.tariffs?.providers?.[Number(index)];if(row){const {registry_id,site_id,currency,carrier,unit,role}=row;this.pending={service:"set_tariff_provider",data:{registry_id,site_id,currency,carrier,unit,role,selected:!row.selected,expected_revision:this.data.tariffs.provider_revision}};await this.commit();}return;}if(action==="backfill"){const row=this.data?.meters?.sources?.[Number(index)];if(row?.available&&this.data.meters.recorder_available===true){this.historyImport={registry_id:row.registry_id,title:row.title||this.t("unnamed"),preview:null};this.render();}return;}if(action==="replace-meter"&&this.page==="settings"&&!this.contextual()){const row=this.data?.meters?.sources?.[Number(index)];if(row?.enabled&&this.meterReplacementChoices(row).length){this.edit={action,item:row};this.render();}return;}if(action==="meter"){const row=this.data?.meters?.sources?.[Number(index)];if(row){const {registry_id,site,currency,carrier,unit,role}=row;this.pending={service:"set_counter_source",data:{registry_id,site,currency,carrier,unit,role,enabled:!row.enabled,expected_revision:this.data.meters.revision}};await this.commit();}return;}const item=this.data?.inventory?.items?.[Number(index)];if(action==="history"&&item){this.selected=item.stock_id;this.page="history";await this.refresh();return;}if(action==="opening"&&this.openingAllowed()||item&&this.stockWritable()){this.edit={action,item};this.render();}}
 async submit(kind,fields){if((this.backendVersion&&this.backendVersion!==FINANCE_MODULE_VERSION)||this.busy||this.pending||!this.h?.user?.is_admin||(this.contextual()&&kind!=="period"&&!(kind==="movement"&&this.stockWritable()&&this.page==="inventory")))return;if(this.inlineForm&&this.inlineForm.kind!==kind)return;if(this.refreshing&&!this.beginInlineForm(kind))return;if(this.inlineForm?.kind===kind)this.inlineForm.fields={...fields};if(kind==="period"){if(!fields.from||!fields.to||fields.from>=fields.to)return;this.range={from:fields.from,to:fields.to};await this.refresh();return;}if(kind==="supplier-review"&&this.page==="settings"&&this.edit?.action==="supplier-review"){const edit=this.edit,summary=this.data.summary,ids=fields.meter_source_ids||[],seq=++this.generation;this.busy=true;edit.error=false;edit.result=null;this.render();try{if(!ids.length||ids.some(id=>!this.supplierMeterOptions(edit.item).some(r=>r.source_id===id)))throw Error("unverified");const {source_id,statement_id,revision}=edit.item;const response=await this.api("get_period",{site:summary.site,currency:summary.currency,basis:"summary",start_at:summary.start_at,end_at:summary.end_at,supplier_review:{source_id,statement_id,revision,meter_source_ids:ids}});if(seq!==this.generation)return;const row=response.result?.supplier_statements?.[0];if(!row?.review_preview||row.source_id!==source_id||row.statement_id!==statement_id||row.revision!==revision||JSON.stringify([...row.meter_source_ids].sort())!==JSON.stringify([...ids].sort()))throw Error("unverified");edit.result=row;}catch(e){if(seq===this.generation)edit.error=true;}finally{if(seq===this.generation){this.busy=false;this.render();}}return;}
 if(kind==="backfill-preview"){if(!this.historyImport||!fields.start_date||!fields.end_date||fields.start_date>=fields.end_date)return;await this.previewHistory(fields);return;}
 if(kind==="tariff-proposal"&&this.data?.tariffs?.proposal){const {settings,tariffs}=this.data,initial=!settings.site&&!settings.currency&&settings.suggested_scope,p=tariffs.proposal,sp=tariffs.supplier_proposal,mp=tariffs.meter_proposal;if(this.page!=="settings")return;const scope=initial||settings;
 const meterGroups=mp?.groups||[];
 if(this.proposalGroups(meterGroups).some(({indices})=>{const type=fields["classify"+indices[0]],value=fields["meter"+indices[0]];return !!type&&(!["rainwater","drinking_water"].includes(type)||!value||indices.some(i=>!meterGroups[i].options.some(o=>o.registry_id===value&&o.available&&!o.selected&&o[type+"_review"])));})) {this.feedback="proposalChanged";this.render();return;}
 const collect=(groups,prefix,keys)=>this.proposalGroups(groups).flatMap(({row:g,indices})=>{const value=fields[prefix+indices[0]],type=prefix==="meter"?fields["classify"+indices[0]]:null;if(!value||!["proposed","review"].includes(g.status))return [];return indices.map(i=>({...Object.fromEntries(keys.map(k=>[k,groups[i][k]])),registry_id:value,...(type?{classified_as:type}:{})}));});
 const selections=collect(p.groups,"source",["site_id","currency","carrier","unit","role"]),supplier_selections=collect(sp?.groups||[],"supplier",["site_id","currency","carrier","basis"]),meter_selections=collect(mp?.groups||[],"meter",["site","currency","carrier","role"]);
 if(!selections.length&&!supplier_selections.length&&!meter_selections.length&&!initial){this.feedback="proposalNoSelection";this.render();return;}if(initial)this.page="settings";this.pending={service:"confirm_tariff_proposal",data:{site:scope.site,currency:scope.currency,expected_fingerprint:p.fingerprint,selections,...(sp?{supplier_fingerprint:sp.fingerprint,supplier_selections}:{}),...(mp?{meter_fingerprint:mp.fingerprint,meter_selections}:{}),...(initial?{configure_reporting:true}:{})},expected_revision:p.provider_revision};}
 else if(kind==="settings"){if(this.page!=="settings")return;this.pending={service:"set_reporting_settings",data:fields};}
 else if(kind==="replace-meter"&&this.page==="settings"&&this.edit?.action==="replace-meter"){
   const old=this.data?.meters?.sources?.find(row=>row.registry_id===this.edit.item.registry_id&&row.enabled);
   const candidate=old&&this.meterReplacementChoices(old).find(row=>row.registry_id===fields.source);
   if(!candidate)return;
   const {site,currency,carrier,unit,role,owner,asset_id,validity_registry_id,validity_state}=old;
   this.pending={service:"set_counter_source",data:{registry_id:candidate.registry_id,site,currency,carrier,unit,role,
     enabled:true,expected_revision:this.data.meters.revision,replaces_registry_id:old.registry_id,
     ...(owner&&owner!=="ha_native"?{owner,asset_id}:{}),
     ...(validity_registry_id?{validity_registry_id,validity_state}:{})}};
 }
 else if(kind==="meter"&&this.data?.meters&&fields.source!==""){const row=this.data.meters.available[Number(fields.source)];if(!row)return;const {site,currency}=this.data.settings,owner=fields.owner?.trim(),asset_id=fields.asset_id?.trim();if(Boolean(owner)!==Boolean(asset_id))return;this.pending={service:"set_counter_source",data:{registry_id:row.registry_id,site,currency,carrier:fields.carrier,unit:row.unit,role:fields.role,enabled:true,expected_revision:this.data.meters.revision,...(owner?{owner,asset_id}:{}),...(fields.validity_registry_id?{validity_registry_id:fields.validity_registry_id,validity_state:fields.validity_state}:{})}};}
 else if(kind==="allocation-group"&&this.page==="settings"&&this.edit?.action==="allocation-new"&&fields.kind===this.edit.kind&&this.data?.meters&&fields.confirm==="on"){const {settings}=this.data,groupKind=fields.kind==="forecast"?"forecast":"actual",available=this.groupSources(groupKind),selected=(fields.members||[]).map(i=>available[Number(i)]),first=selected[0];if(selected.length<2||!first||selected.some(r=>!r||r.owner!==first.owner||r.carrier!==first.carrier||r.unit!==first.unit))return;this.pending={service:"register_allocation_group",data:{expected_revision:settings.allocation_revision||0,group:{group_id:crypto.randomUUID(),title:fields.title,site_id:settings.site,currency:settings.currency,owner:first.owner,carrier:first.carrier,unit:first.unit,kind:groupKind,start_date:fields.start_date,end_date:fields.end_date,confirmed_disjoint:true,members:selected.map(r=>({asset_id:r.asset_id,source_id:r.source_id}))}}};}
 else if(kind==="condition"&&this.page==="settings"&&this.edit?.action==="condition"){const {settings}=this.data,item=this.edit.item,prior=item?.config,conditionKind=prior?.kind||this.edit.kind;let config=prior?{...prior}:{condition_id:crypto.randomUUID(),site:settings.site,currency:settings.currency,kind:conditionKind};if(!prior||conditionKind==="contract_expiry"){const choice=this.conditionChoices(conditionKind,prior)[Number(fields.choice)];if(!choice)return;const {label,...identity}=choice;config={...config,...identity};}if(!prior&&fields.period)config.period=fields.period;if(!prior&&fields.carrier)config.carrier=fields.carrier;if(fields.threshold!==undefined)config.threshold=fields.threshold;if(fields.lead_days!==undefined)config.lead_days=Number(fields.lead_days);config.enabled=fields.enabled==="on";this.pending={service:"set_finance_condition",data:{config,expected_revision:item?.revision||0}};}
 else if(kind==="recurring"&&this.page==="settings"){const {settings}=this.data,item=this.edit?.action==="recurring"?this.edit.item:null,id=item?.plan_id||crypto.randomUUID();this.pending={service:"set_recurring_cost",data:{expected_revision:settings.recurring_revision||0,plan:{plan_id:id,site:settings.site,currency:settings.currency,owner:item?.owner||"finance",asset_id:item?.asset_id||id,title:fields.title,amount:fields.amount,frequency:fields.frequency,start_date:fields.start_date,end_date:fields.end_date,enabled:fields.enabled==="on",...(item?.component?{carrier:item.carrier,contract_id:item.contract_id,component:item.component}:!item&&(fields.component||fields.carrier||fields.contract_id)?{carrier:(fields.carrier||"").trim(),contract_id:(fields.contract_id||"").trim(),component:fields.component||""}:{})}}};}
 else if(kind==="purchase-rate"&&this.page==="settings"&&this.edit?.action==="purchase-rate"&&this.data?.tariffs){const row=(this.data.usageHistory?.rows||[]).filter(r=>r.role==="purchase")[Number(fields.receipt)];if(!row)return;const {settings,tariffs}=this.data;this.pending={service:"register_tariff",data:{site:settings.site,currency:settings.currency,carrier:row.carrier,unit:row.unit,role:"supply",rate:"",quality:"confirmed",start_date:fields.start_date,end_date:fields.end_date,tariff_id:crypto.randomUUID(),expected_revision:tariffs.revision,purchase:{source_id:row.source_id,occurrence_id:row.occurrence_id},owner:row.owner}};}
 else if(kind==="tariff-revision"&&this.edit?.action==="tariff-revision"&&this.data?.tariffs){const q=this.edit.item,{settings,tariffs}=this.data;const {billing_unit,billing_units_per_unit,...values}=fields;this.pending={service:"register_tariff",data:{...values,...(billing_unit||billing_units_per_unit?{billing_unit,billing_units_per_unit}:{}),site:settings.site,currency:settings.currency,carrier:q.carrier,unit:q.unit,role:q.role,...(q.owner?{owner:q.owner}:{}),...(q.asset_id?{asset_id:q.asset_id}:{}),replace_tariff_id:q.tariff_id,tariff_id:crypto.randomUUID(),expected_revision:tariffs.revision}};}
 else if(kind==="tariff"&&this.data?.tariffs){const {settings,tariffs}=this.data;const owner=fields.owner?.trim(),asset_id=fields.asset_id?.trim();if(asset_id&&!owner)return;if(this.edit?.action==="tariff-add"&&(owner!==this.edit.owner||asset_id&&!this.stockOpeningScopes().some(([,row])=>row.owner===owner&&row.asset_id===asset_id)))return;const {owner:_owner,asset_id:_asset,billing_unit,billing_units_per_unit,...values}=fields;this.pending={service:"register_tariff",data:{...values,...(billing_unit||billing_units_per_unit?{billing_unit,billing_units_per_unit}:{}),...(owner?{owner}:{}),...(asset_id?{asset_id}:{}),site:settings.site,currency:settings.currency,tariff_id:crypto.randomUUID(),expected_revision:tariffs.revision}};}
 else if(kind==="supplier"&&this.page==="settings"&&this.edit?.action==="supplier"&&this.data?.summary){const item=this.edit.item,s=this.data.summary;const meterIds=item?.meter_source_ids||fields.meter_source_ids||[];if(!item&&meterIds.some(id=>!(this.data?.meters?.sources||[]).some(r=>r.source_id===id&&r.site===s.site&&r.currency===s.currency&&r.carrier===fields.carrier.trim()&&["supply","export"].includes(r.role))))throw Error(this.t("supplierMeterMismatch"));const components=Object.fromEntries(Object.keys(SUPPLIER_FIELDS).filter(k=>fields[k]!==undefined&&fields[k]!=="").map(k=>[k,fields[k]]));const statement={schema_major:1,site_id:s.site,currency:s.currency,source_id:item?.source_id||"finance.manual_supplier:"+fields.supplier.trim(),statement_id:item?.statement_id||crypto.randomUUID(),revision:(item?.revision||0)+1,supplier:fields.supplier.trim(),contract_id:fields.contract_id.trim(),carrier:fields.carrier.trim(),basis:fields.basis,provenance:"manual:supplier_statement",start_at:s.start_at,end_at:s.end_at,observed_at:new Date().toISOString(),amount:fields.amount,components,components_complete:fields.components_complete==="on",billed_quantity:fields.billed_quantity||null,billed_unit:fields.billed_unit||null,meter_source_ids:meterIds,...(item?.owner?{owner:item.owner,asset_id:item.asset_id}:{})};this.pending={service:"record_supplier_statement",data:{statement}};}
 else if((kind==="purchase"||kind==="expense")&&this.page==="usage"){const {site,currency}=this.data.settings;this.pending={service:"record_manual_usage",data:{site,currency,carrier:fields.carrier,unit:kind==="expense"?currency:fields.unit,role:kind,reported_amount:fields.reported_amount,...(kind==="purchase"?{quantity:fields.quantity}:{}),occurrence:crypto.randomUUID(),occurred_at:new Date().toISOString()}};}
 else if(["usage","usage-new"].includes(kind)&&this.page==="usage"){
   const selected=kind==="usage"?this.usageResources().find(row=>
     JSON.stringify([row.carrier,row.unit,row.role])===fields.resource):
     {carrier:fields.carrier?.trim(),unit:fields.unit?.trim(),role:"supply"};
   if(!selected?.carrier||!selected.unit||typeof fields.quantity!=="string"||!fields.quantity.trim())return;
   const {carrier,unit,role}=selected,{site,currency}=this.data.settings;
   this.pending={service:"record_manual_usage",data:{site,currency,carrier,unit,role,
     quantity:fields.quantity,occurrence:crypto.randomUUID(),occurred_at:new Date().toISOString()}};
 }
 else if(kind==="movement"&&this.edit&&["opening","purchase","consume","stocktake","revalue","minimum"].includes(this.edit.action)){const {action,item}=this.edit;const settings=this.data.settings;let scope=this.inventoryScope()||{};if(action==="opening"&&!this.openingAllowed())return;if(action==="opening"&&!this.contextual()){const selected=fields.stock_scope||"";if(selected==="manual"){if(!fields.stock_owner?.trim()||!fields.stock_asset?.trim()){this.feedback="failed";this.render();return;}scope={owner:fields.stock_owner.trim(),asset_id:fields.stock_asset.trim()};}else if(selected){const choice=this.stockOpeningScopes().find(([key])=>key===selected)?.[1];if(!choice){this.feedback="failed";this.render();return;}scope={owner:choice.owner,asset_id:choice.asset_id};}if(this.edit.owner&&scope.owner!==this.edit.owner){this.feedback="failed";this.render();return;}}if(action==="minimum"){this.pending={service:"set_stock_minimum",data:{site:settings.site,stock:item.stock_id,minimum:fields.minimum,expected_minimum:item.minimum_quantity??"",...scope}};await this.commit();return;}const values=Object.fromEntries(Object.entries(fields).filter(([k,v])=>v!==""&&!["stock_scope","stock_owner","stock_asset"].includes(k)));if(["purchase","consume"].includes(action)){if(values.source_quantity){if(values.quantity||!values.source_unit||!values.stock_units_per_source_unit){this.feedback="failed";this.render();return;}}else{delete values.source_unit;delete values.stock_units_per_source_unit;if(!values.quantity){this.feedback="failed";this.render();return;}}}const id=action==="opening"?crypto.randomUUID():item.stock_id;const data={...values,site:settings.site,stock:id,action,occurrence:crypto.randomUUID(),occurred_at:new Date().toISOString(),...scope};if(action==="opening")data.currency=settings.currency;if(action==="stocktake"||action==="revalue")data.expected_balance={balance_quantity:item.balance_quantity,balance_value:item.balance_value};this.pending={service:"inventory_action",data};}
 if(this.pending)await this.commit();}
 async previewHistory(fields){if(this.contextual()||this.busy||!this.historyImport)return;const seq=++this.generation,imp=this.historyImport;this.busy=true;this.feedback=null;this.historyImport={...imp,...fields,preview:null};this.render();try{const available=await this.readTransport();if(seq!==this.generation)return;this.checkTransport(available);const preview=await this.api("backfill_counter_history",{registry_id:imp.registry_id,start_date:fields.start_date,end_date:fields.end_date});if(seq!==this.generation)return;this.historyImport={...this.historyImport,preview};}catch{if(seq===this.generation)this.feedback="failed";}finally{if(seq===this.generation){this.busy=false;this.render(this.backendVersion&&this.backendVersion!==FINANCE_MODULE_VERSION?"versionMismatch":undefined);}}}
 async commit(){const pending=this.pending;if(!pending||!this.h?.user?.is_admin)return;if(this.contextual()&&(!this.stockWritable()||!["inventory_action","set_stock_minimum"].includes(pending.service)||JSON.stringify(Object.fromEntries(Object.entries(pending.data).filter(([k])=>["owner","asset_id","asset_ids"].includes(k))))!==JSON.stringify(this.inventoryScope())))return;const seq=++this.generation;this.busy=true;this.feedback=null;this.render();try{const available=await this.readTransport();if(seq!==this.generation)return;this.checkTransport(available);if(!Object.hasOwn(pending,"receipt")){
   const receipt=await this.api(pending.service,pending.data);
   if(seq!==this.generation)return;
   pending.receipt=receipt;
 }
 const receipt=pending.receipt;
 if(pending.service==="inventory_action"){this.selected=pending.data.stock;if(!this.contextual()&&!["inventory","history"].includes(this.page))this.page="inventory";}else if(pending.service==="set_reporting_settings"){this.selected=null;this.range=null;}const data=await this.read(seq);if(!data)return;
 await this.verifyWrite(pending,receipt,data,seq);
 if(seq!==this.generation)return;
 this.data=data;this.loadedKey=this.refreshKey();this.pending=null;this.edit=null;this.inlineForm=null;this.interruptedRead=false;this.feedback="saved";
 if(pending.service==="confirm_tariff_proposal"&&pending.data.configure_reporting){
   this.page="overview";this.busy=false;await this.refresh();
 }
 }catch{
   if(seq===this.generation){
     if(Object.hasOwn(pending,"receipt"))this.feedback="savedUnverified";
     else{
       this.feedback="failed";
       if(pending.service==="backfill_counter_history"){this.pending=null;if(this.historyImport)this.historyImport.preview=null;}
       if(pending.service==="confirm_tariff_proposal"){this.pending=null;this.feedback="proposalChanged";this.busy=false;await this.refresh();}
     }
   }
 }finally{if(seq===this.generation){this.busy=false;this.render(this.backendVersion&&this.backendVersion!==FINANCE_MODULE_VERSION?"versionMismatch":undefined);}}
 }
 async verifyWrite(pending,receipt,data,seq){
 if(pending.service==="backfill_counter_history"){const {expected_fingerprint,...scope}=pending.data;const fresh=await this.api("backfill_counter_history",scope);if(seq!==this.generation)return;if(receipt.inserted_count!==pending.expected_count||fresh.already_recorded_count<pending.prior_count+pending.expected_count||fresh.insertable_count!==0)throw Error("unverified");this.historyImport={...this.historyImport,preview:fresh};}
 if(pending.service==="inventory_action"&&!data.history?.rows?.some(row=>row.occurrence_id===pending.data.occurrence&&row.stock_id===pending.data.stock))throw Error("unverified");
 if(pending.service==="set_reporting_settings"&&(data.settings.site!==pending.data.site.trim()||data.settings.currency!==pending.data.currency.trim().toUpperCase()))throw Error("unverified");
 if(pending.service==="set_counter_source"&&!data.meters?.sources?.some(row=>row.registry_id===pending.data.registry_id&&row.enabled===pending.data.enabled&&(pending.data.owner===undefined||row.owner===pending.data.owner&&row.asset_id===pending.data.asset_id)&&(pending.data.validity_registry_id===undefined||row.validity_registry_id===pending.data.validity_registry_id&&row.validity_state===pending.data.validity_state)))throw Error("unverified");
 if(pending.service==="set_counter_source"&&pending.data.replaces_registry_id){
   const d=pending.data,rows=data.meters?.sources||[],old=rows.find(r=>r.registry_id===d.replaces_registry_id);
   const replacement=rows.find(r=>r.registry_id===d.registry_id);
   if(!old||old.enabled!==false||!replacement||replacement.enabled!==true||
      ["site","currency","carrier","unit","role"].some(k=>old[k]!==d[k]||replacement[k]!==d[k])||
      (replacement.validity_registry_id||null)!==(old.validity_registry_id||null)||
      (replacement.validity_state||null)!==(old.validity_state||null)||
      data.meters.revision!==d.expected_revision+2||receipt.revision!==data.meters.revision)
     throw Error("unverified");
 }
 if(pending.service==="set_stock_minimum"){const item=data.inventory?.items?.find(row=>row.stock_id===pending.data.stock);if(!item||((item.minimum_quantity==null)!==(pending.data.minimum===""))||(pending.data.minimum!==""&&Number(item.minimum_quantity)!==Number(pending.data.minimum)))throw Error("unverified");}
 if(pending.service==="record_supplier_statement"){const row=data.summary?.supplier_statements?.find(r=>r.source_id===pending.data.statement.source_id&&r.statement_id===pending.data.statement.statement_id);if(!row||row.revision!==pending.data.statement.revision||row.amount!==receipt.result.amount||row.basis!==pending.data.statement.basis||JSON.stringify([...(row.meter_source_ids||[])].sort())!==JSON.stringify([...(pending.data.statement.meter_source_ids||[])].sort()))throw Error("unverified");}
 if(pending.service==="record_manual_usage"&&!data.usageHistory?.rows?.some(row=>row.occurrence_id===pending.data.occurrence))throw Error("unverified");
 if(pending.service==="set_supplier_provider"){const d=pending.data,row=this.supplierProviderRows(data).find(r=>["registry_id","site_id","currency","carrier","basis"].every(k=>r[k]===d[k]));if(data.tariffs?.provider_revision!==d.expected_revision+1||(d.selected?row?.selected!==true:row?.selected===true))throw Error("unverified");}
 if(pending.service==="set_tariff_provider"&&(data.tariffs?.provider_revision!==pending.data.expected_revision+1||!data.tariffs?.providers?.some(row=>row.registry_id===pending.data.registry_id&&["site_id","currency","carrier","unit","role"].every(k=>row[k]===pending.data[k])&&row.selected===pending.data.selected)&&!(pending.data.selected===false&&!data.tariffs?.providers?.some(row=>row.registry_id===pending.data.registry_id&&["site_id","currency","carrier","unit","role"].every(k=>row[k]===pending.data[k])))))throw Error("unverified");
 if(pending.service==="confirm_tariff_proposal"&&(data.tariffs?.provider_revision!==pending.expected_revision+Number(pending.data.selections.length>0||(pending.data.supplier_selections||[]).length>0||(pending.data.meter_selections||[]).length>0)||pending.data.configure_reporting&&(data.settings.site!==pending.data.site||data.settings.currency!==pending.data.currency)||!pending.data.selections.every(s=>data.tariffs?.providers?.some(row=>row.selected&&["site_id","currency","carrier","unit","role","registry_id"].every(k=>row[k]===s[k])))||!(pending.data.supplier_selections||[]).every(s=>data.tariffs?.supplier_proposal?.groups?.some(g=>["site_id","currency","carrier","basis"].every(k=>g[k]===s[k])&&g.options.some(o=>o.selected&&o.registry_id===s.registry_id)))))throw Error("unverified");
 if(pending.service==="confirm_tariff_proposal"&&!(pending.data.meter_selections||[]).every(s=>data.meters?.sources?.some(row=>row.enabled&&["site","currency","carrier","role","registry_id"].every(k=>row[k]===(s.classified_as==="drinking_water"&&k==="role"?"supply":s.classified_as==="rainwater"&&k==="carrier"?"rainwater":s[k])))))throw Error("unverified");
 if(pending.service==="set_tariff_output"&&!data.tariffs?.outputs?.some(r=>["site_id","currency","carrier","unit","role","owner","asset_id","enabled"].every(k=>r[k]===pending.data[k])))throw Error("unverified");
 if(pending.service==="set_finance_condition"&&!data.conditions?.conditions?.some(r=>r.revision===receipt.revision&&Object.keys(r.config).length===Object.keys(receipt.config).length&&Object.entries(receipt.config).every(([k,v])=>r.config[k]===v)))throw Error("unverified");
 if(pending.service==="publish_period_summary"&&(receipt.status!=="observed"||!data.conditions?.conditions?.some(r=>r.config.condition_id===pending.data.condition_id&&r.state?.occurrence_id===receipt.occurrence_id)))throw Error("unverified");
 if(pending.service==="set_recurring_cost"&&!data.settings?.recurring_costs?.some(r=>r.plan_id===pending.data.plan.plan_id&&r.title===pending.data.plan.title&&r.amount===receipt.plan.amount&&r.enabled===pending.data.plan.enabled&&r.frequency===pending.data.plan.frequency&&r.start_date===pending.data.plan.start_date&&r.end_date===pending.data.plan.end_date&&["carrier","contract_id","component"].every(k=>r[k]===pending.data.plan[k])))throw Error("unverified");
 if(pending.service==="register_allocation_group"&&!data.settings?.allocation_groups?.some(g=>g.group_id===pending.data.group.group_id&&g.members.length===pending.data.group.members.length&&pending.data.group.members.every(m=>g.members.some(r=>r.asset_id===m.asset_id&&r.source_id===m.source_id))))throw Error("unverified");
 if(pending.service==="register_tariff"&&!data.tariffs?.quotes?.some(q=>q.tariff_id===pending.data.tariff_id&&q.owner===pending.data.owner&&q.asset_id===pending.data.asset_id&&q.replaces_tariff_id===pending.data.replace_tariff_id))throw Error("unverified");
 }
}
if(!customElements.get("rhi-finance-card"))customElements.define("rhi-finance-card",FinanceCard);

if(typeof window!=="undefined"){
 window.customCards=window.customCards||[];
 if(!window.customCards.some(card=>card.type==="rhi-finance-card"))window.customCards.push({type:"rhi-finance-card",name:"Robotix Finance",description:"RHI Finance dashboard",preview:false});
}
