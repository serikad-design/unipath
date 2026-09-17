import { useState, useRef, useEffect } from "react";
import "./styles.css";

const WM = "https://upload.wikimedia.org/wikipedia/commons";

const MEDIA = {
  MIT:        { logo:`${WM}/f/f6/MIT_logo_2003-2023.svg`,campus:`${WM}/thumb/c/c2/MIT_Campus_2009_retouched.jpg/800px-MIT_Campus_2009_retouched.jpg`,campusLic:"CC-BY-SA 3.0" },
  Stanford:   { logo:`${WM}/thumb/4/4b/Stanford_wordmark_%282012%29.svg/320px-Stanford_wordmark_%282012%29.svg.png`,campus:`${WM}/thumb/5/54/Stanford_Campus_Aerial_Photo.JPG/800px-Stanford_Campus_Aerial_Photo.JPG`,campusLic:"CC-BY 3.0" },
  Michigan:   { logo:`${WM}/thumb/9/93/University_of_Michigan_logo.svg/320px-University_of_Michigan_logo.svg.png`,campus:`${WM}/thumb/2/20/University_of_Michigan_Law_Quadrangle.jpg/800px-University_of_Michigan_Law_Quadrangle.jpg`,campusLic:"CC-BY-SA 3.0" },
  NYU:        { logo:`${WM}/thumb/3/35/NYU_logo.svg/320px-NYU_logo.svg.png`,campus:`${WM}/thumb/6/6e/NYU_Bobst_Library.jpg/800px-NYU_Bobst_Library.jpg`,campusLic:"CC-BY-SA 2.0" },
  Columbia:   { logo:`${WM}/thumb/f/f1/Columbia_University_Logo.svg/320px-Columbia_University_Logo.svg.png`,campus:`${WM}/thumb/0/0e/Columbia_University_in_New_York_City.jpg/800px-Columbia_University_in_New_York_City.jpg`,campusLic:"CC-BY-SA 3.0" },
  Georgetown: { logo:null,campus:`${WM}/thumb/6/6c/Georgetown_University%27s_Healy_Hall.jpg/800px-Georgetown_University%27s_Healy_Hall.jpg`,campusLic:"CC-BY-SA 3.0" },
  Princeton:  { logo:`${WM}/thumb/4/4c/Princeton_University_seal.svg/320px-Princeton_University_seal.svg.png`,campus:`${WM}/thumb/9/9a/Nassau_Hall_Princeton.jpg/800px-Nassau_Hall_Princeton.jpg`,campusLic:"CC-BY-SA 3.0" },
  Harvard:    { logo:`${WM}/thumb/2/25/Harvard_University_coat_of_arms.svg/320px-Harvard_University_coat_of_arms.svg.png`,campus:`${WM}/thumb/c/c7/Harvard_University_Widener_Library.JPG/800px-Harvard_University_Widener_Library.JPG`,campusLic:"CC-BY-SA 3.0" },
  Yale:       { logo:`${WM}/thumb/0/0f/Yale_University_Shield_1.svg/320px-Yale_University_Shield_1.svg.png`,campus:`${WM}/thumb/5/56/New_Haven%2C_Yale_University.jpg/800px-New_Haven%2C_Yale_University.jpg`,campusLic:"CC-BY-SA 3.0" },
  Chicago:    { logo:`${WM}/thumb/f/f5/University_of_Chicago_Coat_of_arms.svg/320px-University_of_Chicago_Coat_of_arms.svg.png`,campus:`${WM}/thumb/1/11/University_of_Chicago_Regenstein_Library.jpg/800px-University_of_Chicago_Regenstein_Library.jpg`,campusLic:"CC-BY-SA 3.0" },
  Minerva:    { logo:null,campus:`${WM}/thumb/8/8a/San_Francisco_from_Marin_Headlands_in_March_2019.jpg/800px-San_Francisco_from_Marin_Headlands_in_March_2019.jpg`,campusLic:"CC-BY-SA 4.0" },
  Toronto:    { logo:`${WM}/thumb/9/9b/University_of_Toronto_Logo.svg/320px-University_of_Toronto_Logo.svg.png`,campus:`${WM}/thumb/5/5a/University_of_Toronto-St._Michael%27s_College.jpg/800px-University_of_Toronto-St._Michael%27s_College.jpg`,campusLic:"CC-BY-SA 3.0" },
  UBC:        { logo:`${WM}/thumb/3/3a/UBC_logo.svg/320px-UBC_logo.svg.png`,campus:`${WM}/thumb/8/8b/UBC_Main_Mall.jpg/800px-UBC_Main_Mall.jpg`,campusLic:"CC-BY-SA 3.0" },
  UvA:        { logo:`${WM}/thumb/1/1c/Universiteit_van_Amsterdam_logo.svg/320px-Universiteit_van_Amsterdam_logo.svg.png`,campus:`${WM}/thumb/5/56/Universiteit_van_Amsterdam%2C_Oudemanhuispoort%2C_Amsterdam_%281%29.jpg/800px-Universiteit_van_Amsterdam%2C_Oudemanhuispoort%2C_Amsterdam_%281%29.jpg`,campusLic:"CC-BY-SA 3.0" },
  TUM:        { logo:`${WM}/thumb/c/c8/TU_Muenchen_Logo.svg/320px-TU_Muenchen_Logo.svg.png`,campus:`${WM}/thumb/2/22/Technische_Universit%C3%A4t_M%C3%BCnchen_-_Hauptgeb%C3%A4ude.jpg/800px-Technische_Universit%C3%A4t_M%C3%BCnchen_-_Hauptgeb%C3%A4ude.jpg`,campusLic:"CC-BY-SA 3.0" },
  Edinburgh:  { logo:`${WM}/thumb/6/6d/University_of_Edinburgh-Logo.svg/320px-University_of_Edinburgh-Logo.svg.png`,campus:`${WM}/thumb/6/6a/Quadrangle_-_University_of_Edinburgh.jpg/800px-Quadrangle_-_University_of_Edinburgh.jpg`,campusLic:"CC-BY-SA 3.0" },
  Politecnico:{ logo:`${WM}/thumb/9/9d/Logo_Politecnico_Milano.svg/320px-Logo_Politecnico_Milano.svg.png`,campus:`${WM}/thumb/4/46/Politecnico_di_Milano_-_Campus_Bovisa.jpg/800px-Politecnico_di_Milano_-_Campus_Bovisa.jpg`,campusLic:"CC-BY-SA 3.0" },
  Charles:    { logo:`${WM}/thumb/f/f6/Charles_University_Logo.svg/320px-Charles_University_Logo.svg.png`,campus:`${WM}/thumb/a/a7/Carolinum_Prague.jpg/800px-Carolinum_Prague.jpg`,campusLic:"CC-BY-SA 3.0" },
  KULeuven:   { logo:`${WM}/thumb/b/b2/KU_Leuven_logo.svg/320px-KU_Leuven_logo.svg.png`,campus:`${WM}/thumb/3/38/Leuven_-_KU_Leuven_University_Halls.jpg/800px-Leuven_-_KU_Leuven_University_Halls.jpg`,campusLic:"CC-BY-SA 3.0" },
  Aalto:      { logo:`${WM}/thumb/b/be/Aalto_University_logo.svg/320px-Aalto_University_logo.svg.png`,campus:`${WM}/thumb/d/da/Aalto_University_main_building.jpg/800px-Aalto_University_main_building.jpg`,campusLic:"CC-BY-SA 3.0" },
  Warsaw:     { logo:`${WM}/thumb/e/ef/University_of_Warsaw_logo.svg/320px-University_of_Warsaw_logo.svg.png`,campus:`${WM}/thumb/7/7c/Warsaw_University_-_Old_Library_Building.jpg/800px-Warsaw_University_-_Old_Library_Building.jpg`,campusLic:"CC-BY-SA 3.0" },
  Ghent:      { logo:`${WM}/thumb/5/5e/Ghent_University_logo.svg/320px-Ghent_University_logo.svg.png`,campus:`${WM}/thumb/3/3d/Ghent_University_-_Het_Pand.jpg/800px-Ghent_University_-_Het_Pand.jpg`,campusLic:"CC-BY-SA 3.0" },
  Tartu:      { logo:`${WM}/thumb/4/47/University_of_Tartu_Logo.svg/320px-University_of_Tartu_Logo.svg.png`,campus:`${WM}/thumb/3/31/Tartu_University_main_building_2014.jpg/800px-Tartu_University_main_building_2014.jpg`,campusLic:"CC-BY-SA 3.0" },
  LMU:        { logo:`${WM}/thumb/5/52/LMU_Muenchen_Logo.svg/320px-LMU_Muenchen_Logo.svg.png`,campus:`${WM}/thumb/3/3f/LMU_M%C3%BCnchen.jpg/800px-LMU_M%C3%BCnchen.jpg`,campusLic:"CC-BY-SA 3.0" },
  LSE:        { logo:`${WM}/thumb/7/7e/London_School_of_Economics_logo.svg/320px-London_School_of_Economics_logo.svg.png`,campus:`${WM}/thumb/d/d3/London_School_of_Economics_from_above.jpg/800px-London_School_of_Economics_from_above.jpg`,campusLic:"CC-BY-SA 3.0" },
  Oxford:     { logo:`${WM}/thumb/f/ff/Oxford-University-Circlet.svg/320px-Oxford-University-Circlet.svg.png`,campus:`${WM}/thumb/d/d3/Bodleian_Library_in_Oxford.jpg/800px-Bodleian_Library_in_Oxford.jpg`,campusLic:"CC-BY-SA 3.0" },
  Cambridge:  { logo:`${WM}/thumb/8/8d/University_of_Cambridge_coat_of_arms_official.svg/320px-University_of_Cambridge_coat_of_arms_official.svg.png`,campus:`${WM}/thumb/3/35/King%27s_College_Cambridge_from_the_Backs.jpg/800px-King%27s_College_Cambridge_from_the_Backs.jpg`,campusLic:"CC-BY-SA 3.0" },
  UCL:        { logo:`${WM}/thumb/b/b3/UCL_logo.svg/320px-UCL_logo.svg.png`,campus:`${WM}/thumb/4/4b/UCL_Wilkins_Building.jpg/800px-UCL_Wilkins_Building.jpg`,campusLic:"CC-BY-SA 3.0" },
  Sciences_Po:{ logo:null,campus:`${WM}/thumb/2/2c/Sciences_Po_Paris.jpg/800px-Sciences_Po_Paris.jpg`,campusLic:"CC-BY-SA 3.0" },
  Uppsala:    { logo:`${WM}/thumb/a/ae/Uppsala_University_seal.svg/320px-Uppsala_University_seal.svg.png`,campus:`${WM}/thumb/f/f4/Uppsala_University_Main_Building.jpg/800px-Uppsala_University_Main_Building.jpg`,campusLic:"CC-BY-SA 3.0" },
  TUDelft:    { logo:`${WM}/thumb/5/5a/TU_Delft_Logo.svg/320px-TU_Delft_Logo.svg.png`,campus:`${WM}/thumb/6/6c/TU_Delft_Aula.jpg/800px-TU_Delft_Aula.jpg`,campusLic:"CC-BY-SA 3.0" },
  Louvain:    { logo:null,campus:`${WM}/thumb/7/71/Salle_du_Senat_academique_UCLouvain.jpg/800px-Salle_du_Senat_academique_UCLouvain.jpg`,campusLic:"CC-BY-SA 3.0" },
  Peking:     { logo:`${WM}/thumb/7/72/Peking_University_seal.svg/320px-Peking_University_seal.svg.png`,campus:`${WM}/thumb/a/a2/Peking_University_Tower.jpg/800px-Peking_University_Tower.jpg`,campusLic:"CC-BY-SA 3.0" },
  Tsinghua:   { logo:`${WM}/thumb/e/ec/Tsinghua_University_Logo.svg/320px-Tsinghua_University_Logo.svg.png`,campus:`${WM}/thumb/8/81/Tsinghua_University_Library.jpg/800px-Tsinghua_University_Library.jpg`,campusLic:"CC-BY-SA 3.0" },
  Fudan:      { logo:`${WM}/thumb/6/62/Fudan_University_Logo.svg/320px-Fudan_University_Logo.svg.png`,campus:`${WM}/thumb/2/27/Fudan_University_Handan_Campus_Light_Square.jpg/800px-Fudan_University_Handan_Campus_Light_Square.jpg`,campusLic:"CC-BY-SA 3.0" },
  Tokyo:      { logo:`${WM}/thumb/f/f3/University_of_Tokyo_seal.svg/320px-University_of_Tokyo_seal.svg.png`,campus:`${WM}/thumb/4/44/Tokyo_University_Yasuda_Auditorium.jpg/800px-Tokyo_University_Yasuda_Auditorium.jpg`,campusLic:"CC-BY-SA 3.0" },
  Keio:       { logo:`${WM}/thumb/1/12/Keio_University_logo.svg/320px-Keio_University_logo.svg.png`,campus:`${WM}/thumb/c/c0/Keio_University_Hiyoshi_Campus.jpg/800px-Keio_University_Hiyoshi_Campus.jpg`,campusLic:"CC-BY-SA 3.0" },
  Osaka:      { logo:`${WM}/thumb/5/59/Osaka_University_logo.svg/320px-Osaka_University_logo.svg.png`,campus:`${WM}/thumb/e/e0/Osaka_University_Toyonaka_Campus.jpg/800px-Osaka_University_Toyonaka_Campus.jpg`,campusLic:"CC-BY-SA 3.0" },
  Waseda:     { logo:`${WM}/thumb/a/af/Waseda_University_logo.svg/320px-Waseda_University_logo.svg.png`,campus:`${WM}/thumb/7/76/Waseda_University_Okuma_Garden_House.jpg/800px-Waseda_University_Okuma_Garden_House.jpg`,campusLic:"CC-BY-SA 3.0" },
  SNU:        { logo:`${WM}/thumb/b/b4/Seoul_National_University_Logo.svg/320px-Seoul_National_University_Logo.svg.png`,campus:`${WM}/thumb/1/1a/Seoul_National_University_main_gate.jpg/800px-Seoul_National_University_main_gate.jpg`,campusLic:"CC-BY-SA 3.0" },
  KAIST:      { logo:`${WM}/thumb/b/b7/KAIST_logo.svg/320px-KAIST_logo.svg.png`,campus:`${WM}/thumb/1/14/KAIST_Main_Campus.jpg/800px-KAIST_Main_Campus.jpg`,campusLic:"CC-BY-SA 3.0" },
  Yonsei:     { logo:`${WM}/thumb/f/f4/Yonsei_University_Emblem.svg/320px-Yonsei_University_Emblem.svg.png`,campus:`${WM}/thumb/7/77/Yonsei_University_Underwood_Hall.jpg/800px-Yonsei_University_Underwood_Hall.jpg`,campusLic:"CC-BY-SA 3.0" },
  Korea_Univ: { logo:null,campus:`${WM}/thumb/1/14/Korea_University_campus.jpg/800px-Korea_University_campus.jpg`,campusLic:"CC-BY-SA 3.0" },
  NUS:        { logo:`${WM}/thumb/b/b9/NUS_coat_of_arms.svg/320px-NUS_coat_of_arms.svg.png`,campus:`${WM}/thumb/6/6b/NUS%2C_University_Cultural_Centre_3%2C_Nov_06.JPG/800px-NUS%2C_University_Cultural_Centre_3%2C_Nov_06.JPG`,campusLic:"Free use" },
  NTU:        { logo:`${WM}/thumb/1/1f/NTU_logo.svg/320px-NTU_logo.svg.png`,campus:`${WM}/thumb/4/45/Nanyang_Technological_University_Administration_Building.jpg/800px-Nanyang_Technological_University_Administration_Building.jpg`,campusLic:"CC-BY-SA 3.0" },
  UM:         { logo:`${WM}/thumb/0/00/Universiti_Malaya_Logo.svg/320px-Universiti_Malaya_Logo.svg.png`,campus:`${WM}/thumb/3/36/Universiti_Malaya_Main_Library.jpg/800px-Universiti_Malaya_Main_Library.jpg`,campusLic:"CC-BY-SA 3.0" },
  HKU:        { logo:`${WM}/thumb/a/ab/HKU_logo.svg/320px-HKU_logo.svg.png`,campus:`${WM}/thumb/8/8d/University_of_Hong_Kong_main_building.jpg/800px-University_of_Hong_Kong_main_building.jpg`,campusLic:"CC-BY-SA 3.0" },
  CUHK:       { logo:null,campus:`${WM}/thumb/f/fd/CUHK_University_Mall.jpg/800px-CUHK_University_Mall.jpg`,campusLic:"CC-BY-SA 3.0" },
  NU:         { logo:`${WM}/thumb/e/e5/Nazarbayev_University_Logo.svg/320px-Nazarbayev_University_Logo.svg.png`,campus:`${WM}/thumb/7/79/Nazarbayev_University.JPG/800px-Nazarbayev_University.JPG`,campusLic:"CC-BY-SA 3.0" },
  KIMEP:      { logo:null,campus:`${WM}/thumb/d/d6/Almaty_Kazakhstan_panorama.jpg/800px-Almaty_Kazakhstan_panorama.jpg`,campusLic:"CC-BY-SA 3.0" },
  Westminster:{ logo:null,campus:`${WM}/thumb/2/20/Tashkent_City_2023.jpg/800px-Tashkent_City_2023.jpg`,campusLic:"CC-BY-SA 4.0" },
  AUCA:       { logo:null,campus:`${WM}/thumb/8/8a/Bishkek_city_center.jpg/800px-Bishkek_city_center.jpg`,campusLic:"CC-BY-SA 3.0" },
  NYUad:      { logo:`${WM}/thumb/3/35/NYU_logo.svg/320px-NYU_logo.svg.png`,campus:`${WM}/thumb/a/a0/NYU_Abu_Dhabi_Campus.jpg/800px-NYU_Abu_Dhabi_Campus.jpg`,campusLic:"CC-BY-SA 3.0" },
  Khalifa:    { logo:`${WM}/thumb/8/87/Khalifa_University_of_Science_and_Technology_Logo.svg/320px-Khalifa_University_of_Science_and_Technology_Logo.svg.png`,campus:`${WM}/thumb/0/02/Khalifa_University_main_building.jpg/800px-Khalifa_University_main_building.jpg`,campusLic:"CC-BY-SA 3.0" },
  Sabanci:    { logo:`${WM}/thumb/b/be/Sabanci_University_logo.svg/320px-Sabanci_University_logo.svg.png`,campus:`${WM}/thumb/d/df/Sabanci_University_campus.jpg/800px-Sabanci_University_campus.jpg`,campusLic:"CC-BY-SA 3.0" },
  Bogazici:   { logo:null,campus:`${WM}/thumb/a/ae/Bogazici_University_South_Campus.jpg/800px-Bogazici_University_South_Campus.jpg`,campusLic:"CC-BY-SA 3.0" },
  AUB:        { logo:null,campus:`${WM}/thumb/5/52/American_University_of_Beirut.jpg/800px-American_University_of_Beirut.jpg`,campusLic:"CC-BY-SA 3.0" },
  KAUST:      { logo:null,campus:`${WM}/thumb/8/85/KAUST_campus.jpg/800px-KAUST_campus.jpg`,campusLic:"CC-BY-SA 3.0" },
  Melbourne:  { logo:`${WM}/thumb/8/83/University_of_Melbourne_logo.svg/320px-University_of_Melbourne_logo.svg.png`,campus:`${WM}/thumb/a/a4/University_of_Melbourne_-_Old_Arts_Building.jpg/800px-University_of_Melbourne_-_Old_Arts_Building.jpg`,campusLic:"CC-BY-SA 3.0" },
  ANU:        { logo:`${WM}/thumb/b/b4/Australian_National_University_coat_of_arms.svg/320px-Australian_National_University_coat_of_arms.svg.png`,campus:`${WM}/thumb/c/c5/ANU_Chifley_Library.jpg/800px-ANU_Chifley_Library.jpg`,campusLic:"CC-BY-SA 3.0" },
  Sorbonne:   { logo:null,campus:`${WM}/thumb/6/6c/Sorbonne_University_-_Courtyard.jpg/800px-Sorbonne_University_-_Courtyard.jpg`,campusLic:"CC-BY-SA 3.0" },
  Leiden:     { logo:`${WM}/thumb/8/87/Leiden_University_coat_of_arms.svg/320px-Leiden_University_coat_of_arms.svg.png`,campus:`${WM}/thumb/e/e9/Leiden_University_Academy_Building.jpg/800px-Leiden_University_Academy_Building.jpg`,campusLic:"CC-BY-SA 3.0" },
  Geneva:     { logo:null,campus:`${WM}/thumb/1/1e/University_of_Geneva_main_building.jpg/800px-University_of_Geneva_main_building.jpg`,campusLic:"CC-BY-SA 3.0" },
  ETH:        { logo:`${WM}/thumb/6/68/ETH_Z%C3%BCrich_Logo_black.svg/320px-ETH_Z%C3%BCrich_Logo_black.svg.png`,campus:`${WM}/thumb/1/15/ETH_Zurich_main_building.jpg/800px-ETH_Zurich_main_building.jpg`,campusLic:"CC-BY-SA 3.0" },
  Vienna:     { logo:`${WM}/thumb/6/65/University_of_Vienna.svg/320px-University_of_Vienna.svg.png`,campus:`${WM}/thumb/4/49/Wien_-_Universit%C3%A4t_1.JPG/800px-Wien_-_Universit%C3%A4t_1.JPG`,campusLic:"CC-BY-SA 3.0" },
  Bologna:    { logo:null,campus:`${WM}/thumb/7/74/Torre_degli_Asinelli_Bologna.jpg/800px-Torre_degli_Asinelli_Bologna.jpg`,campusLic:"CC-BY-SA 3.0" },
  McGill:     { logo:`${WM}/thumb/b/b8/McGill_University_CoA.svg/320px-McGill_University_CoA.svg.png`,campus:`${WM}/thumb/2/2c/McGill_University_campus.jpg/800px-McGill_University_campus.jpg`,campusLic:"CC-BY-SA 3.0" },
};

// ── 15 FIELDS OF STUDY ───────────────────────────────────────────────────────
const FIELDS = [
  "Engineering","Computer Science","Economics & Business","Medicine & Health",
  "Law","Natural Sciences","Social Sciences","International Relations",
  "Philosophy","Neuroscience","Architecture & Design","Environmental Science",
  "Arts & Humanities","Mathematics","Psychology"
];

const REGIONS = ["Europe","USA & Canada","East Asia","Central Asia","Middle East & Africa","Australia & Oceania"];

// Field colors & icons
const FC = {
  "Engineering":            { color:"#4a88c0", bg:"#e8f2fa", icon:"⚙️" },
  "Computer Science":       { color:"#7a62b8", bg:"#f0ecf9", icon:"💻" },
  "Economics & Business":   { color:"#3d9e90", bg:"#e4f5f3", icon:"📈" },
  "Medicine & Health":      { color:"#e07c7c", bg:"#fdeaea", icon:"🏥" },
  "Law":                    { color:"#b07840", bg:"#f5ecdf", icon:"⚖️" },
  "Natural Sciences":       { color:"#5a9e6f", bg:"#e8f5ec", icon:"🔬" },
  "Social Sciences":        { color:"#b8a9d9", bg:"#f0ecf9", icon:"🌐" },
  "International Relations":{ color:"#4472a8", bg:"#deeaf5", icon:"🤝" },
  "Philosophy":             { color:"#8b6b8b", bg:"#f0e8f0", icon:"🧠" },
  "Neuroscience":           { color:"#c45c8a", bg:"#fae8f1", icon:"🧬" },
  "Architecture & Design":  { color:"#d4871a", bg:"#faf0e0", icon:"🏛️" },
  "Environmental Science":  { color:"#4a8a50", bg:"#e5f5e8", icon:"🌱" },
  "Arts & Humanities":      { color:"#c47850", bg:"#faf0e8", icon:"🎨" },
  "Mathematics":            { color:"#5577aa", bg:"#e8eef8", icon:"∑" },
  "Psychology":             { color:"#a06090", bg:"#f5e8f2", icon:"🔮" },
};

// ── UNIVERSITY DATABASE (70+) ─────────────────────────────────────────────────
const UNIVERSITIES = [
  // ── USA & CANADA ──────────────────────────────────────────────────────────
  { id:1,  name:"MIT",                        country:"USA",         flag:"🇺🇸", region:"USA & Canada",  fields:["Engineering","Computer Science","Natural Sciences","Mathematics"], tuition:57590, ranking:1,   deadline:"Jan 1",  lang:"English", gpaMin:4.8, satMin:1570, mediaKey:"MIT",        desc:"World #1 for engineering and technology. Cutting-edge research across all STEM disciplines." },
  { id:2,  name:"Stanford University",        country:"USA",         flag:"🇺🇸", region:"USA & Canada",  fields:["Computer Science","Engineering","Medicine & Health","Psychology"], tuition:56169, ranking:3,   deadline:"Jan 2",  lang:"English", gpaMin:4.7, satMin:1550, mediaKey:"Stanford",   desc:"Silicon Valley's flagship university. Unmatched in tech, entrepreneurship and interdisciplinary research." },
  { id:3,  name:"Harvard University",         country:"USA",         flag:"🇺🇸", region:"USA & Canada",  fields:["Law","Medicine & Health","Economics & Business","International Relations","Philosophy"], tuition:54269, ranking:4, deadline:"Jan 1", lang:"English", gpaMin:4.8, satMin:1560, mediaKey:"Harvard", desc:"One of the world's most prestigious universities, renowned for law, medicine, government and business." },
  { id:4,  name:"Yale University",            country:"USA",         flag:"🇺🇸", region:"USA & Canada",  fields:["Law","International Relations","Arts & Humanities","Philosophy"], tuition:57700, ranking:9,   deadline:"Jan 2",  lang:"English", gpaMin:4.7, satMin:1540, mediaKey:"Yale",       desc:"Historic Ivy League university with exceptional programs in law, humanities and international affairs." },
  { id:5,  name:"Columbia University",        country:"USA",         flag:"🇺🇸", region:"USA & Canada",  fields:["International Relations","Law","Journalism","Social Sciences"], tuition:63530, ranking:12,  deadline:"Jan 1",  lang:"English", gpaMin:4.7, satMin:1530, mediaKey:"Columbia",   desc:"New York's Ivy League university — home to the School of International and Public Affairs (SIPA)." },
  { id:6,  name:"Princeton University",       country:"USA",         flag:"🇺🇸", region:"USA & Canada",  fields:["Mathematics","Natural Sciences","International Relations","Philosophy","Economics & Business"], tuition:57410, ranking:7, deadline:"Jan 1", lang:"English", gpaMin:4.8, satMin:1560, mediaKey:"Princeton", desc:"Ivy League institution known for exceptional mathematics, physics, philosophy and public policy programs." },
  { id:7,  name:"University of Chicago",      country:"USA",         flag:"🇺🇸", region:"USA & Canada",  fields:["Economics & Business","Philosophy","Law","Social Sciences","Mathematics"], tuition:60552, ranking:10, deadline:"Jan 2", lang:"English", gpaMin:4.6, satMin:1520, mediaKey:"Chicago",  desc:"World-renowned for rigorous academic culture and the Chicago School of Economics." },
  { id:8,  name:"Georgetown University",      country:"USA",         flag:"🇺🇸", region:"USA & Canada",  fields:["International Relations","Law","Social Sciences","Medicine & Health"], tuition:59632, ranking:23, deadline:"Jan 10", lang:"English", gpaMin:4.3, satMin:1450, mediaKey:"Georgetown", desc:"The top US university for international relations and diplomacy. Located in Washington D.C." },
  { id:9,  name:"NYU New York",               country:"USA",         flag:"🇺🇸", region:"USA & Canada",  fields:["Law","Arts & Humanities","Social Sciences","Economics & Business"], tuition:58168, ranking:38, deadline:"Jan 1",  lang:"English", gpaMin:4.0, satMin:1350, mediaKey:"NYU",        desc:"Urban global research university in Manhattan, part of a worldwide campus network.", multiCampus:true, campuses:["New York 🇺🇸","Abu Dhabi 🇦🇪","Shanghai 🇨🇳"] },
  { id:10, name:"University of Michigan",     country:"USA",         flag:"🇺🇸", region:"USA & Canada",  fields:["Engineering","Economics & Business","Law","Medicine & Health","Psychology"], tuition:52266, ranking:23, deadline:"Feb 1", lang:"English", gpaMin:4.0, satMin:1360, mediaKey:"Michigan", desc:"Top public research university. Strong in all disciplines including psychology and social sciences." },
  { id:11, name:"Minerva University",         country:"USA",         flag:"🇺🇸", region:"USA & Canada",  fields:["Social Sciences","Computer Science","Natural Sciences","International Relations"], tuition:14350, ranking:0, deadline:"Nov 1", lang:"English", gpaMin:4.3, satMin:0, mediaKey:"Minerva",   desc:"4 years, 7 global cities. Project-based learning focused on critical thinking.", multiCampus:true, campuses:["SF 🇺🇸","Berlin 🇩🇪","Buenos Aires 🇦🇷","Seoul 🇰🇷","Hyderabad 🇮🇳","Taipei 🇹🇼","London 🇬🇧"] },
  { id:12, name:"University of Toronto",      country:"Canada",      flag:"🇨🇦", region:"USA & Canada",  fields:["Medicine & Health","Computer Science","Philosophy","Psychology","Neuroscience"], tuition:45000, ranking:18, deadline:"Jan 15", lang:"English", gpaMin:4.1, satMin:1300, mediaKey:"Toronto",   desc:"Canada's top university with outstanding programs across all disciplines including neuroscience." },
  { id:13, name:"McGill University",          country:"Canada",      flag:"🇨🇦", region:"USA & Canada",  fields:["Medicine & Health","Natural Sciences","Law","International Relations","Architecture & Design"], tuition:22000, ranking:30, deadline:"Jan 15", lang:"English", gpaMin:4.0, satMin:1300, mediaKey:"McGill",   desc:"Canada's leading research university, renowned for medicine, law and international studies." },
  { id:14, name:"UBC Vancouver",              country:"Canada",      flag:"🇨🇦", region:"USA & Canada",  fields:["Environmental Science","Natural Sciences","Computer Science","Psychology"], tuition:38000, ranking:34, deadline:"Jan 15", lang:"English", gpaMin:3.9, satMin:1280, mediaKey:"UBC",       desc:"British Columbia's flagship university, a global leader in environmental science and sustainability." },
  // ── EUROPE ────────────────────────────────────────────────────────────────
  { id:15, name:"University of Oxford",       country:"UK",          flag:"🇬🇧", region:"Europe",        fields:["Philosophy","Medicine & Health","Law","International Relations","Natural Sciences","Economics & Business"], tuition:28370, ranking:2, deadline:"Oct 15", lang:"English", gpaMin:4.7, satMin:1500, mediaKey:"Oxford",    desc:"One of the world's oldest universities. Globally pre-eminent in philosophy, humanities, law and sciences." },
  { id:16, name:"University of Cambridge",    country:"UK",          flag:"🇬🇧", region:"Europe",        fields:["Natural Sciences","Mathematics","Medicine & Health","Computer Science","Philosophy"], tuition:28500, ranking:5, deadline:"Oct 15", lang:"English", gpaMin:4.7, satMin:1500, mediaKey:"Cambridge", desc:"Science and mathematics powerhouse. Newton, Darwin and Turing all studied here." },
  { id:17, name:"UCL (Univ. College London)", country:"UK",          flag:"🇬🇧", region:"Europe",        fields:["Neuroscience","Architecture & Design","Medicine & Health","International Relations","Social Sciences"], tuition:26000, ranking:8, deadline:"Jan 25", lang:"English", gpaMin:4.2, satMin:1400, mediaKey:"UCL",      desc:"London's multidisciplinary research university. Ranked #1 globally for neuroscience research." },
  { id:18, name:"LSE",                        country:"UK",          flag:"🇬🇧", region:"Europe",        fields:["Economics & Business","International Relations","Social Sciences","Law","Political Science"], tuition:24000, ranking:45, deadline:"Jan 26", lang:"English", gpaMin:4.3, satMin:1400, mediaKey:"LSE",      desc:"The world's top university for social sciences, economics and international affairs." },
  { id:19, name:"University of Edinburgh",    country:"UK",          flag:"🇬🇧", region:"Europe",        fields:["Medicine & Health","Natural Sciences","Philosophy","Architecture & Design","Arts & Humanities"], tuition:25000, ranking:22, deadline:"Jan 25", lang:"English", gpaMin:4.2, satMin:1400, mediaKey:"Edinburgh", desc:"Historic Scottish university with excellence across medicine, philosophy and the arts." },
  { id:20, name:"ETH Zürich",                 country:"Switzerland", flag:"🇨🇭", region:"Europe",        fields:["Engineering","Computer Science","Environmental Science","Mathematics","Natural Sciences"], tuition:1580,  ranking:7,  deadline:"Dec 15", lang:"EN/DE",   gpaMin:4.5, satMin:0,    mediaKey:"ETH",      desc:"Europe's top technical university. Outstanding for engineering, physics and environmental sciences." },
  { id:21, name:"Sciences Po Paris",          country:"France",      flag:"🇫🇷", region:"Europe",        fields:["International Relations","Social Sciences","Law","Economics & Business","Political Science"], tuition:14000, ranking:244, deadline:"Jan 8", lang:"EN/FR",  gpaMin:3.8, satMin:0,    mediaKey:"Sciences_Po", desc:"The world's top school for political science and international affairs. Alumni include Macron, Hollande." },
  { id:22, name:"Sorbonne University",        country:"France",      flag:"🇫🇷", region:"Europe",        fields:["Arts & Humanities","Philosophy","Natural Sciences","Medicine & Health","Mathematics"], tuition:4000,  ranking:83,  deadline:"May 15", lang:"FR/EN",  gpaMin:3.5, satMin:0,    mediaKey:"Sorbonne",  desc:"Paris's legendary university, one of Europe's oldest. Excellence in humanities, philosophy and sciences." },
  { id:23, name:"TU Munich",                  country:"Germany",     flag:"🇩🇪", region:"Europe",        fields:["Engineering","Computer Science","Natural Sciences","Architecture & Design","Mathematics"], tuition:0, ranking:37, deadline:"May 31", lang:"EN/DE",  gpaMin:3.8, satMin:0, mediaKey:"TUM",       desc:"Germany's #1 technical university. Fully tuition-free. Strong in engineering, AI and robotics." },
  { id:24, name:"LMU Munich",                 country:"Germany",     flag:"🇩🇪", region:"Europe",        fields:["Philosophy","Medicine & Health","Natural Sciences","Social Sciences","Psychology"], tuition:0, ranking:59, deadline:"Jul 15", lang:"EN/DE", gpaMin:3.6, satMin:0, mediaKey:"LMU",       desc:"Germany's top broad-spectrum university. Renowned for philosophy, medicine and neuroscience." },
  { id:25, name:"University of Vienna",       country:"Austria",     flag:"🇦🇹", region:"Europe",        fields:["Philosophy","Law","Social Sciences","Arts & Humanities","Psychology"], tuition:1500, ranking:154, deadline:"Aug 31", lang:"EN/DE", gpaMin:3.3, satMin:0, mediaKey:"Vienna",    desc:"Central Europe's oldest university. A home for philosophy, law, and the social sciences." },
  { id:26, name:"University of Bologna",      country:"Italy",       flag:"🇮🇹", region:"Europe",        fields:["Law","Arts & Humanities","Social Sciences","Architecture & Design","Economics & Business"], tuition:3000, ranking:167, deadline:"Jul 31", lang:"EN/IT", gpaMin:3.3, satMin:0, mediaKey:"Bologna",   desc:"The world's oldest university (1088). Excellent law, humanities and architecture programs." },
  { id:27, name:"Politecnico di Milano",      country:"Italy",       flag:"🇮🇹", region:"Europe",        fields:["Architecture & Design","Engineering","Computer Science"], tuition:4000, ranking:142, deadline:"Apr 30", lang:"EN/IT", gpaMin:3.4, satMin:0, mediaKey:"Politecnico", desc:"Italy's #1 technical university. Famous worldwide for architecture, design and engineering." },
  { id:28, name:"KU Leuven",                  country:"Belgium",     flag:"🇧🇪", region:"Europe",        fields:["Natural Sciences","Medicine & Health","Neuroscience","Philosophy","Engineering"], tuition:8000, ranking:45, deadline:"Feb 1", lang:"EN/NL", gpaMin:3.9, satMin:0, mediaKey:"KULeuven",  desc:"Belgium's top university. World-class in natural sciences, medicine, philosophy and neuroscience." },
  { id:29, name:"UCLouvain",                  country:"Belgium",     flag:"🇧🇪", region:"Europe",        fields:["International Relations","Philosophy","Social Sciences","Law","Psychology"], tuition:7500, ranking:152, deadline:"Feb 28", lang:"FR/EN", gpaMin:3.4, satMin:0, mediaKey:"Louvain",   desc:"French-speaking Belgian university, strong in international law, philosophy and social sciences." },
  { id:30, name:"University of Amsterdam",    country:"Netherlands", flag:"🇳🇱", region:"Europe",        fields:["Economics & Business","Social Sciences","Psychology","Arts & Humanities","International Relations"], tuition:12000, ranking:55, deadline:"Jan 15", lang:"English", gpaMin:3.5, satMin:1200, mediaKey:"UvA",    desc:"One of Europe's top research universities with outstanding social sciences and psychology programs." },
  { id:31, name:"Leiden University",          country:"Netherlands", flag:"🇳🇱", region:"Europe",        fields:["International Relations","Law","Archaeology","Arts & Humanities","Social Sciences"], tuition:10000, ranking:121, deadline:"Apr 1", lang:"EN/NL", gpaMin:3.4, satMin:0, mediaKey:"Leiden",    desc:"Netherlands' oldest university. Top in international relations, law and humanities." },
  { id:32, name:"TU Delft",                   country:"Netherlands", flag:"🇳🇱", region:"Europe",        fields:["Architecture & Design","Engineering","Environmental Science","Computer Science"], tuition:11000, ranking:47, deadline:"Apr 15", lang:"EN/NL", gpaMin:3.7, satMin:0, mediaKey:"TUDelft",   desc:"Europe's best architecture and civil engineering school. Cutting-edge research in sustainability." },
  { id:33, name:"Ghent University",           country:"Belgium",     flag:"🇧🇪", region:"Europe",        fields:["Engineering","Natural Sciences","Environmental Science","Veterinary"], tuition:9000, ranking:71, deadline:"Mar 1", lang:"EN/NL", gpaMin:3.6, satMin:0, mediaKey:"Ghent",     desc:"Top Belgian research university. Strong in engineering, biosciences and sustainability." },
  { id:34, name:"Uppsala University",         country:"Sweden",      flag:"🇸🇪", region:"Europe",        fields:["Philosophy","Natural Sciences","Medicine & Health","Social Sciences","International Relations"], tuition:16000, ranking:109, deadline:"Jan 16", lang:"EN/SV", gpaMin:3.6, satMin:0, mediaKey:"Uppsala",  desc:"Scandinavia's oldest university. Strong tradition in philosophy, theology and natural sciences." },
  { id:35, name:"Aalto University",           country:"Finland",     flag:"🇫🇮", region:"Europe",        fields:["Architecture & Design","Computer Science","Engineering","Economics & Business"], tuition:15000, ranking:115, deadline:"Jan 20", lang:"English", gpaMin:3.7, satMin:0, mediaKey:"Aalto",    desc:"Nordic innovation hub — the perfect blend of technology, business and design." },
  { id:36, name:"University of Geneva",       country:"Switzerland", flag:"🇨🇭", region:"Europe",        fields:["International Relations","Natural Sciences","Medicine & Health","Law","Philosophy"], tuition:800,   ranking:117, deadline:"Apr 30", lang:"FR/EN", gpaMin:3.5, satMin:0, mediaKey:"Geneva",    desc:"Host city of the UN and WHO. Excellent for international law, global health and diplomacy." },
  { id:37, name:"Charles University",         country:"Czech Rep.",  flag:"🇨🇿", region:"Europe",        fields:["Medicine & Health","Law","Natural Sciences","Social Sciences"], tuition:15000, ranking:321, deadline:"Mar 28", lang:"EN/CZ", gpaMin:3.6, satMin:0, mediaKey:"Charles",   desc:"Central Europe's oldest and most prestigious university, a top destination for medical studies." },
  { id:38, name:"University of Warsaw",       country:"Poland",      flag:"🇵🇱", region:"Europe",        fields:["International Relations","Economics & Business","Social Sciences","Mathematics","Philosophy"], tuition:3000, ranking:411, deadline:"Jun 30", lang:"EN/PL", gpaMin:3.0, satMin:0, mediaKey:"Warsaw",    desc:"Poland's largest university. Very affordable EU option with strong IR and social sciences." },
  { id:39, name:"University of Tartu",        country:"Estonia",     flag:"🇪🇪", region:"Europe",        fields:["Computer Science","Natural Sciences","Social Sciences","Medicine & Health"], tuition:5500, ranking:351, deadline:"Apr 1", lang:"EN/ET", gpaMin:3.1, satMin:0, mediaKey:"Tartu",     desc:"Estonia's leading university. Known for digital innovation and e-governance research." },
  // ── EAST ASIA ─────────────────────────────────────────────────────────────
  { id:40, name:"Peking University",          country:"China",       flag:"🇨🇳", region:"East Asia",     fields:["International Relations","Economics & Business","Philosophy","Natural Sciences","Law"], tuition:4200, ranking:14, deadline:"Mar 15", lang:"EN/ZH", gpaMin:4.4, satMin:0, mediaKey:"Peking",    desc:"China's most prestigious university. Outstanding in international relations, law and humanities." },
  { id:41, name:"Tsinghua University",        country:"China",       flag:"🇨🇳", region:"East Asia",     fields:["Engineering","Computer Science","Architecture & Design","Economics & Business","Natural Sciences"], tuition:4200, ranking:16, deadline:"Mar 15", lang:"EN/ZH", gpaMin:4.5, satMin:0, mediaKey:"Tsinghua",  desc:"China's MIT. Top global ranking for engineering, CS and architecture." },
  { id:42, name:"Fudan University",           country:"China",       flag:"🇨🇳", region:"East Asia",     fields:["Medicine & Health","International Relations","Economics & Business","Social Sciences"], tuition:5500, ranking:64, deadline:"Mar 31", lang:"EN/ZH", gpaMin:4.1, satMin:0, mediaKey:"Fudan",     desc:"One of China's C9 League universities. Strong in medicine, IR, and social sciences." },
  { id:43, name:"University of Tokyo",        country:"Japan",       flag:"🇯🇵", region:"East Asia",     fields:["Natural Sciences","Engineering","Medicine & Health","Mathematics","Social Sciences"], tuition:5400, ranking:28, deadline:"Dec 1", lang:"EN/JA", gpaMin:4.3, satMin:0, mediaKey:"Tokyo",     desc:"Japan's most prestigious university. World-class across sciences, medicine and engineering." },
  { id:44, name:"Waseda University",          country:"Japan",       flag:"🇯🇵", region:"East Asia",     fields:["International Relations","Arts & Humanities","Economics & Business","Social Sciences","Law"], tuition:11000, ranking:208, deadline:"Nov 30", lang:"EN/JA", gpaMin:3.7, satMin:0, mediaKey:"Waseda",   desc:"Japan's premier private university for social sciences, international studies and the arts." },
  { id:45, name:"Keio University",            country:"Japan",       flag:"🇯🇵", region:"East Asia",     fields:["Economics & Business","Medicine & Health","Law","Social Sciences"], tuition:9000, ranking:189, deadline:"Nov 30", lang:"EN/JA", gpaMin:3.8, satMin:0, mediaKey:"Keio",      desc:"Japan's oldest private university. Strong in business, law and interdisciplinary studies." },
  { id:46, name:"Osaka University",           country:"Japan",       flag:"🇯🇵", region:"East Asia",     fields:["Medicine & Health","Natural Sciences","Engineering","Neuroscience"], tuition:5400, ranking:68, deadline:"Nov 1", lang:"EN/JA", gpaMin:4.1, satMin:0, mediaKey:"Osaka",     desc:"Japan's third-ranked university. Renowned for medicine, neuroscience and engineering." },
  { id:47, name:"Seoul National University",  country:"S. Korea",    flag:"🇰🇷", region:"East Asia",     fields:["Medicine & Health","Engineering","Economics & Business","Law","Natural Sciences"], tuition:5500, ranking:31, deadline:"Sep 30", lang:"EN/KO", gpaMin:4.3, satMin:0, mediaKey:"SNU",      desc:"South Korea's most prestigious university. Top 35 globally in multiple disciplines." },
  { id:48, name:"KAIST",                      country:"S. Korea",    flag:"🇰🇷", region:"East Asia",     fields:["Computer Science","Engineering","Mathematics","Natural Sciences","Neuroscience"], tuition:6000, ranking:65, deadline:"Sep 15", lang:"EN/KO", gpaMin:4.2, satMin:0, mediaKey:"KAIST",    desc:"Korea's premier STEM institute. Outstanding for AI, robotics and quantum computing research." },
  { id:49, name:"Yonsei University",          country:"S. Korea",    flag:"🇰🇷", region:"East Asia",     fields:["Economics & Business","International Relations","Medicine & Health","Social Sciences","Arts & Humanities"], tuition:12000, ranking:151, deadline:"Oct 31", lang:"EN/KO", gpaMin:3.8, satMin:0, mediaKey:"Yonsei", desc:"One of Korea's SKY universities. Strong in business, international studies and medicine." },
  { id:50, name:"Korea University",           country:"S. Korea",    flag:"🇰🇷", region:"East Asia",     fields:["Law","International Relations","Economics & Business","Computer Science"], tuition:11000, ranking:163, deadline:"Oct 31", lang:"EN/KO", gpaMin:3.8, satMin:0, mediaKey:"Korea_Univ", desc:"Part of Korea's prestigious SKY trio. Known for law, IR and business." },
  { id:51, name:"NUS Singapore",              country:"Singapore",   flag:"🇸🇬", region:"East Asia",     fields:["Engineering","Computer Science","Medicine & Health","Environmental Science","Economics & Business"], tuition:18600, ranking:8, deadline:"Dec 1", lang:"English", gpaMin:4.4, satMin:1400, mediaKey:"NUS",    desc:"Asia's #1 university. World-class in engineering, computing, medicine and environmental sciences." },
  { id:52, name:"Nanyang Tech. (NTU)",        country:"Singapore",   flag:"🇸🇬", region:"East Asia",     fields:["Engineering","Computer Science","Architecture & Design","Natural Sciences","Neuroscience"], tuition:17550, ranking:15, deadline:"Dec 31", lang:"English", gpaMin:4.2, satMin:1350, mediaKey:"NTU",   desc:"Singapore's second major university, consistently top 20 globally. Strong in AI and architecture." },
  { id:53, name:"HKU (Hong Kong)",            country:"Hong Kong",   flag:"🇭🇰", region:"East Asia",     fields:["Law","Medicine & Health","Architecture & Design","Social Sciences","Economics & Business"], tuition:21000, ranking:26, deadline:"Dec 15", lang:"English", gpaMin:4.1, satMin:1350, mediaKey:"HKU",    desc:"Asia's leading university in law, medicine and architecture." },
  { id:54, name:"CUHK",                       country:"Hong Kong",   flag:"🇭🇰", region:"East Asia",     fields:["Medicine & Health","Social Sciences","Arts & Humanities","International Relations","Economics & Business"], tuition:19000, ranking:47, deadline:"Dec 1", lang:"English", gpaMin:4.0, satMin:1300, mediaKey:"CUHK",   desc:"Chinese University of Hong Kong. Excellence in Chinese studies, medicine and business." },
  { id:55, name:"Universiti Malaya (UM)",     country:"Malaysia",    flag:"🇲🇾", region:"East Asia",     fields:["Medicine & Health","Engineering","Natural Sciences","Social Sciences"], tuition:8000, ranking:70, deadline:"Feb 28", lang:"EN/MY", gpaMin:3.5, satMin:0, mediaKey:"UM",       desc:"Malaysia's flagship university. Top in Southeast Asia for medicine and engineering." },
  // ── CENTRAL ASIA ──────────────────────────────────────────────────────────
  { id:56, name:"Nazarbayev University",      country:"Kazakhstan",  flag:"🇰🇿", region:"Central Asia",  fields:["Engineering","Computer Science","Economics & Business","Natural Sciences","Social Sciences"], tuition:0, ranking:0, deadline:"Mar 1", lang:"English", gpaMin:3.5, satMin:0, mediaKey:"NU",       desc:"Kazakhstan's flagship research university. Fully funded for Kazakh citizens. Partners: Duke, UCL, U of Pittsburgh.", special:"Fully Funded 🎁" },
  { id:57, name:"KIMEP University",           country:"Kazakhstan",  flag:"🇰🇿", region:"Central Asia",  fields:["Economics & Business","Law","International Relations","Social Sciences"], tuition:6000, ranking:0, deadline:"May 1", lang:"English", gpaMin:3.0, satMin:0, mediaKey:"KIMEP",    desc:"Kazakhstan's leading business and law school. 100% English instruction." },
  { id:58, name:"Westminster Tashkent",       country:"Uzbekistan",  flag:"🇺🇿", region:"Central Asia",  fields:["Economics & Business","Computer Science","International Relations","Social Sciences"], tuition:7500, ranking:0, deadline:"Apr 30", lang:"English", gpaMin:3.2, satMin:0, mediaKey:"Westminster", desc:"UK-franchise university in Tashkent. British-standard degrees in the heart of Central Asia." },
  { id:59, name:"AUCA Bishkek",               country:"Kyrgyzstan",  flag:"🇰🇬", region:"Central Asia",  fields:["International Relations","Social Sciences","Law","Arts & Humanities","Psychology"], tuition:5000, ranking:0, deadline:"May 15", lang:"English", gpaMin:3.0, satMin:0, mediaKey:"AUCA",     desc:"American University of Central Asia. Liberal arts education with a global perspective." },
  // ── MIDDLE EAST & AFRICA ──────────────────────────────────────────────────
  { id:60, name:"NYU Abu Dhabi",              country:"UAE",         flag:"🇦🇪", region:"Middle East & Africa", fields:["Natural Sciences","International Relations","Arts & Humanities","Social Sciences","Computer Science"], tuition:0, ranking:38, deadline:"Jan 1", lang:"English", gpaMin:4.2, satMin:1400, mediaKey:"NYUad",    desc:"NYU's fully-funded global campus in the UAE. Free tuition for all admitted students.", special:"Fully Funded 🎁", multiCampus:true, campuses:["New York 🇺🇸","Abu Dhabi 🇦🇪","Shanghai 🇨🇳"] },
  { id:61, name:"Khalifa University",         country:"UAE",         flag:"🇦🇪", region:"Middle East & Africa", fields:["Engineering","Computer Science","Environmental Science","Natural Sciences"], tuition:0, ranking:212, deadline:"Mar 31", lang:"English", gpaMin:3.8, satMin:0, mediaKey:"Khalifa",  desc:"UAE's top STEM university. Fully funded for all students. Cutting-edge research in AI and energy.", special:"Fully Funded 🎁" },
  { id:62, name:"KAUST",                      country:"Saudi Arabia",flag:"🇸🇦", region:"Middle East & Africa", fields:["Environmental Science","Engineering","Computer Science","Natural Sciences","Neuroscience"], tuition:0, ranking:0, deadline:"Jan 15", lang:"English", gpaMin:4.0, satMin:0, mediaKey:"KAUST",    desc:"King Abdullah University of Science & Technology. Fully funded graduate programs in STEM.", special:"Fully Funded 🎁" },
  { id:63, name:"American Univ. of Beirut",   country:"Lebanon",     flag:"🇱🇧", region:"Middle East & Africa", fields:["Medicine & Health","International Relations","Social Sciences","Architecture & Design","Economics & Business"], tuition:25000, ranking:302, deadline:"Apr 1", lang:"English", gpaMin:3.5, satMin:1100, mediaKey:"AUB",     desc:"The Middle East's leading liberal arts university. Strong in medicine, social sciences and architecture." },
  { id:64, name:"Sabancı University",         country:"Turkey",      flag:"🇹🇷", region:"Middle East & Africa", fields:["Engineering","Computer Science","Economics & Business","Arts & Humanities"], tuition:12000, ranking:411, deadline:"Jun 30", lang:"EN/TR", gpaMin:3.4, satMin:0, mediaKey:"Sabanci",  desc:"Turkey's leading private university. Strong in engineering and interdisciplinary research." },
  { id:65, name:"Boğaziçi University",        country:"Turkey",      flag:"🇹🇷", region:"Middle East & Africa", fields:["Computer Science","Engineering","Social Sciences","International Relations","Economics & Business"], tuition:1500, ranking:0, deadline:"Jun 30", lang:"English", gpaMin:3.6, satMin:0, mediaKey:"Bogazici",  desc:"Turkey's most prestigious English-medium university. Situated on the Bosphorus in Istanbul." },
  // ── AUSTRALIA & OCEANIA ───────────────────────────────────────────────────
  { id:66, name:"University of Melbourne",    country:"Australia",   flag:"🇦🇺", region:"Australia & Oceania", fields:["Medicine & Health","Architecture & Design","Arts & Humanities","Law","Neuroscience"], tuition:35000, ranking:13, deadline:"Oct 31", lang:"English", gpaMin:4.0, satMin:1300, mediaKey:"Melbourne", desc:"Australia's top university. World-class in medicine, architecture, neuroscience and humanities." },
  { id:67, name:"ANU",                        country:"Australia",   flag:"🇦🇺", region:"Australia & Oceania", fields:["International Relations","Natural Sciences","Social Sciences","Arts & Humanities","Environmental Science"], tuition:32000, ranking:30, deadline:"Oct 31", lang:"English", gpaMin:3.9, satMin:1280, mediaKey:"ANU",       desc:"Australian National University. Globally ranked in international relations and political science." },
];

// ── TRANSLATIONS ──────────────────────────────────────────────────────────────
const T = {
  en: {
    tagline:"Your gateway to global universities",
    searchPlaceholder:"Search universities, countries, programs…",
    recommendTitle:"AI Matcher", recommendSub:"Tell us your profile — our algorithm finds your best universities.",
    gpa:"GPA (out of 5.0)", satScore:"SAT / IELTS", budget:"Annual Budget (USD)",
    preferred:"Preferred Region", field:"Primary Field", getMatches:"Find My Universities",
    admissionTitle:"Admission Guide", admissionSub:"Step-by-step for students from Kazakhstan & CIS",
    step1:"Research & Shortlist", step1d:"Identify universities matching your profile, budget and academic interests.",
    step2:"Prepare Documents",    step2d:"Diploma, transcripts, language cert (IELTS/TOEFL), CV, motivation letter.",
    step3:"Submit Applications",  step3d:"Apply via university portal, Common App, UCAS, or regional systems.",
    step4:"Scholarships",         step4d:"Apply for Bolashak, Erasmus+, Chevening, DAAD and university grants.",
    step5:"Visa & Arrival",       step5d:"Obtain student visa, arrange housing, prepare for orientation.",
    universities:"Universities", showing:"Showing", results:"results",
    deadline:"Deadline", tuition:"Tuition", ranking:"Ranking", language:"Language", fields:"Fields",
    topMatch:"Top Match", allRegions:"All Regions", allFields:"All Fields",
    nav_home:"Home", nav_universities:"Universities", nav_guide:"Guide", nav_recommend:"AI Matcher",
    nav_chat:"AI Chat", nav_schol:"Scholarships", nav_refs:"References",
    hero_cta:"Explore Universities", hero_cta2:"Chat with AI Advisor",
    stat1:"Universities", stat2:"Countries", stat3:"Fields of Study",
    your:"Your", matches:"Matches", any:"Any", free:"Free",
    bolashakTitle:"Bolashak Scholarship",
    bolashakDesc:"Kazakhstan's state scholarship covers full tuition, living expenses, travel and health insurance at top international universities. Requirements: citizenship, strong GPA, and commitment to return.",
    refsTitle:"Image References (APA)", refsSub:"All images from Wikimedia Commons under CC or Public Domain licences.",
    chatTitle:"AI Admissions Consultant", chatSub:"Ask anything about universities, scholarships, visas, applications.",
    chatPlaceholder:"Ask about admissions, scholarships, universities…", chatSend:"Send",
    chatWelcome:"👋 Hello! I'm your UniPath AI admissions consultant.\n\nI specialise in helping students from Kazakhstan and CIS get into top universities worldwide — across all fields from Engineering and Medicine to Philosophy, Neuroscience, International Relations and Architecture.\n\nAsk me anything: admission requirements, which field to choose, scholarships, visas, motivation letters, or comparing universities. How can I help you today?",
    chatThinking:"Thinking…", chatClear:"Clear chat", suggestTitle:"Try asking:",
    suggest1:"Which universities are best for International Relations?",
    suggest2:"Compare Philosophy at Oxford vs. University of Chicago",
    suggest3:"How to apply for Bolashak scholarship?",
    suggest4:"Best universities for Neuroscience with low tuition",
  },
  ru: {
    tagline:"Ваш путь в университеты мира",
    searchPlaceholder:"Поиск университетов, стран, направлений…",
    recommendTitle:"AI Подбор", recommendSub:"Расскажите о себе — алгоритм подберёт лучшие университеты.",
    gpa:"Средний балл (из 5.0)", satScore:"SAT / IELTS", budget:"Годовой бюджет (USD)",
    preferred:"Предпочитаемый регион", field:"Направление", getMatches:"Найти университеты",
    admissionTitle:"Руководство по поступлению", admissionSub:"Пошаговый процесс для студентов из Казахстана и СНГ",
    step1:"Исследование и шорт-лист", step1d:"Определите университеты по GPA, бюджету и интересам.",
    step2:"Подготовка документов",    step2d:"Диплом, транскрипты, языковой сертификат, CV, мотивационное письмо.",
    step3:"Подача заявлений",         step3d:"Подайте заявку через портал, Common App или UCAS.",
    step4:"Стипендии",                step4d:"Подайте на «Болашак», Erasmus+, Chevening, DAAD и университетские гранты.",
    step5:"Виза и приезд",            step5d:"Оформите студенческую визу, договоритесь о жилье.",
    universities:"Университеты", showing:"Показано", results:"результатов",
    deadline:"Дедлайн", tuition:"Стоимость", ranking:"Рейтинг", language:"Язык", fields:"Направления",
    topMatch:"Лучший выбор", allRegions:"Все регионы", allFields:"Все направления",
    nav_home:"Главная", nav_universities:"Университеты", nav_guide:"Руководство", nav_recommend:"AI Подбор",
    nav_chat:"AI Чат", nav_schol:"Стипендии", nav_refs:"Источники",
    hero_cta:"Смотреть университеты", hero_cta2:"Чат с AI Консультантом",
    stat1:"Университетов", stat2:"Стран", stat3:"Направлений",
    your:"Ваши", matches:"Совпадения", any:"Любой", free:"Бесплатно",
    bolashakTitle:"Стипендия «Болашак»",
    bolashakDesc:"Государственная стипендия Казахстана покрывает обучение, проживание, транспорт и страховку в ведущих зарубежных вузах.",
    refsTitle:"Источники изображений (АПА)", refsSub:"Все изображения из Wikimedia Commons по лицензиям CC или Public Domain.",
    chatTitle:"AI Консультант по поступлению", chatSub:"Задайте любой вопрос об университетах, стипендиях, визах, документах.",
    chatPlaceholder:"Спросите о поступлении, стипендиях, вузах…", chatSend:"Отправить",
    chatWelcome:"👋 Здравствуйте! Я ваш AI-консультант UniPath.\n\nСпециализируюсь на помощи студентам из Казахстана и СНГ — по всем направлениям: от инженерии и медицины до философии, нейронаук, международных отношений и архитектуры.\n\nЗадайте любой вопрос: требования к поступлению, какое направление выбрать, стипендии, визы, мотивационные письма или сравнение университетов. Чем могу помочь?",
    chatThinking:"Думаю…", chatClear:"Очистить чат", suggestTitle:"Попробуйте спросить:",
    suggest1:"Какие университеты лучшие по международным отношениям?",
    suggest2:"Сравните философию в Оксфорде и Университете Чикаго",
    suggest3:"Как подать заявку на стипендию «Болашак»?",
    suggest4:"Лучшие университеты по нейронаукам с низкой стоимостью",
  },
  kz: {
    tagline:"Әлем университеттеріне жолыңыз",
    searchPlaceholder:"Университеттер, елдер, мамандықтар…",
    recommendTitle:"AI Іріктеу", recommendSub:"Өзіңіз туралы айтыңыз — алгоритм үздік университеттерді ұсынады.",
    gpa:"Орташа балыңыз (5.0-ден)", satScore:"SAT / IELTS", budget:"Жылдық бюджет (USD)",
    preferred:"Қалаулы аймақ", field:"Мамандық", getMatches:"Университеттерді табу",
    admissionTitle:"Қабылдау нұсқаулығы", admissionSub:"Қазақстан мен ТМД студенттеріне арналған нұсқаулық",
    step1:"Зерттеу", step1d:"GPA, бюджет және мамандыққа сай университеттерді анықтаңыз.",
    step2:"Құжаттар", step2d:"Диплом, транскрипт, тіл сертификаты, CV, мотивациялық хат.",
    step3:"Өтінімдер", step3d:"Университет порталы, Common App немесе UCAS арқылы өтінім беріңіз.",
    step4:"Стипендиялар", step4d:"«Болашақ», Erasmus+, Chevening, DAAD гранттарына өтінім жіберіңіз.",
    step5:"Виза", step5d:"Студенттік виза алыңыз, тұрғын үй дайындаңыз.",
    universities:"Университеттер", showing:"Көрсетілуде", results:"нәтиже",
    deadline:"Мерзімі", tuition:"Құны", ranking:"Рейтинг", language:"Тіл", fields:"Мамандықтар",
    topMatch:"Үздік таңдау", allRegions:"Барлық аймақтар", allFields:"Барлық мамандықтар",
    nav_home:"Басты бет", nav_universities:"Университеттер", nav_guide:"Нұсқаулық", nav_recommend:"AI Іріктеу",
    nav_chat:"AI Чат", nav_schol:"Стипендиялар", nav_refs:"Дереккөздер",
    hero_cta:"Университеттерді қарау", hero_cta2:"AI Кеңесшімен сөйлесу",
    stat1:"Университет", stat2:"Ел", stat3:"Мамандық",
    your:"Сіздің", matches:"Сәйкестіктер", any:"Кез келген", free:"Тегін",
    bolashakTitle:"«Болашақ» стипендиясы",
    bolashakDesc:"Қазақстанның мемлекеттік стипендиясы оқу, тұрғын үй, көлік және сақтандыруды жабады.",
    refsTitle:"Сурет дереккөздері (APA)", refsSub:"Барлық суреттер CC немесе PD лицензиясы бойынша Wikimedia Commons-тан алынған.",
    chatTitle:"AI Қабылдау Кеңесшісі", chatSub:"Университеттер, стипендиялар, визалар туралы кез келген сұрақ қойыңыз.",
    chatPlaceholder:"Қабылдау, стипендиялар, университеттер туралы сұраңыз…", chatSend:"Жіберу",
    chatWelcome:"👋 Сәлем! Мен сіздің UniPath AI кеңесшіңізмін.\n\nТехника мен медицинадан бастап философия, нейроғылым, халықаралық қатынастар мен сәулет өнеріне дейін — барлық мамандықтар бойынша Қазақстан мен ТМД студенттеріне көмектесемін.\n\nКез келген сұрақ қойыңыз. Қалай көмектесе аламын?",
    chatThinking:"Ойланып жатырмын…", chatClear:"Чатты тазалау", suggestTitle:"Сұрап көріңіз:",
    suggest1:"Халықаралық қатынастар бойынша үздік университеттер қайсылар?",
    suggest2:"Оксфорд пен Чикаго университетіндегі философияны салыстырыңыз",
    suggest3:"«Болашақ» стипендиясына қалай өтінім беруге болады?",
    suggest4:"Арзан нейроғылым бағдарламалары бар үздік университеттер",
  },
};

// ── SCHOLARSHIPS DATABASE (30 real scholarships for CIS students) ─────────────
const SCHOLARSHIPS = [
  // ── KAZAKHSTAN GOVERNMENT ──────────────────────────────────────────────────
  {
    id:"bolashak",
    name:"Болашак / Bolashak",
    org:"Government of Kazakhstan",
    flag:"🇰🇿",
    country:"Kazakhstan → World",
    type:"Fully Funded",
    typeColor:"#3d9e90", typeBg:"#e4f5f3",
    levels:["Master's","PhD","Internship"],
    fields:["All fields — priority: engineering, IT, medicine, economics"],
    eligibility:["Kazakh citizen","Strong GPA","Age ≤35 (Master's), ≤40 (PhD)","IELTS 6.5+ or equivalent","Work experience (some programs)","Commitment to return to KZ"],
    amount:"Full tuition + $2,000–3,000/month living + flights + insurance",
    deadline:"Feb–Apr (annual, check bolashak.gov.kz)",
    duration:"Full degree (1–4 years)",
    link:"https://bolashak.gov.kz/en/applicants",
    desc:"Kazakhstan's most prestigious state scholarship. Funded over 11,000 Kazakhstanis at 200+ top universities in 33 countries. Covers everything — tuition, housing, flights, insurance.",
    tips:"Apply very early. Need strong motivation essay and work experience. Commitment to return to Kazakhstan for equal time as scholarship.",
    stars:5,
    cis:["KZ"],
    icon:"🏔️"
  },
  {
    id:"kz_foreign",
    name:"KZ Government Scholarship for Foreigners",
    org:"Ministry of Science & Higher Education, Kazakhstan",
    flag:"🇰🇿",
    country:"→ Kazakhstan",
    type:"Fully Funded",
    typeColor:"#3d9e90", typeBg:"#e4f5f3",
    levels:["Bachelor's","Master's","PhD"],
    fields:["All fields available at Kazakh universities"],
    eligibility:["Non-KZ citizenship OR ethnic Kazakh without KZ passport","Good academic record","Age limits apply","Language: Kazakh, Russian or English possible"],
    amount:"Full tuition + monthly stipend + dormitory",
    deadline:"Mar–May annually (studyin.kz)",
    duration:"Full degree",
    link:"https://studyin.kz",
    desc:"550 scholarships per year for international students to study in Kazakhstan's top universities (Nazarbayev University, ENU, KazNU and 37 others). Open to all CIS countries.",
    tips:"13,723 applicants from 57 countries in 2025 competed for 550 spots. Strong competition — prepare well.",
    stars:4,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🎓"
  },
  // ── UK ──────────────────────────────────────────────────────────────────────
  {
    id:"chevening",
    name:"Chevening Scholarship",
    org:"UK Foreign, Commonwealth & Development Office",
    flag:"🇬🇧",
    country:"→ United Kingdom",
    type:"Fully Funded",
    typeColor:"#7a3f9e", typeBg:"#f0ecf9",
    levels:["Master's"],
    fields:["All fields — priority: leadership, policy, international affairs"],
    eligibility:["Citizen of eligible country (all CIS eligible)","2+ years work experience","Bachelor's degree","IELTS 6.5+ (or equivalent)","Leadership potential","Plan to return home after study"],
    amount:"Full tuition + £1,200/month living + flights + visa",
    deadline:"November (for following year entry)",
    duration:"1 year Master's",
    link:"https://www.chevening.org",
    desc:"The UK government's flagship scholarship. Open to all CIS countries including Kazakhstan, Uzbekistan, Kyrgyzstan, Tajikistan. Produces future global leaders. Fully funded at any UK university.",
    tips:"Focus on leadership narrative. The 4 short essays are crucial. Network matters — mention your plans to shape your home country.",
    stars:5,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🎩"
  },
  // ── GERMANY ─────────────────────────────────────────────────────────────────
  {
    id:"daad",
    name:"DAAD Scholarship",
    org:"Deutscher Akademischer Austauschdienst",
    flag:"🇩🇪",
    country:"→ Germany",
    type:"Fully Funded",
    typeColor:"#c0392b", typeBg:"#fdeaea",
    levels:["Master's","PhD","Research"],
    fields:["All fields — STEM, humanities, social sciences, arts"],
    eligibility:["All CIS countries eligible","Bachelor's degree + strong GPA","German OR English (depends on program)","Usually 2 years since graduation","DAAD Central Asia office in Almaty, Bishkek"],
    amount:"€934/month + tuition + health insurance + travel allowance",
    deadline:"Varies by program (Aug–Nov typical)",
    duration:"1–2 years (Master's) / up to 4 years (PhD)",
    link:"https://www.daad.de",
    desc:"Germany's main scholarship organisation. Tuition is already free at German public universities — DAAD adds living costs. Strong programs for Central Asian students through DAAD Central Asia office.",
    tips:"DAAD has a dedicated Central Asia office. Programs specifically for KZ, UZ, KG students. German language opens more programs.",
    stars:5,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🦅"
  },
  // ── USA ──────────────────────────────────────────────────────────────────────
  {
    id:"fulbright",
    name:"Fulbright Foreign Student Program",
    org:"U.S. Department of State",
    flag:"🇺🇸",
    country:"→ United States",
    type:"Fully Funded",
    typeColor:"#1a3a6b", typeBg:"#deeaf5",
    levels:["Master's","PhD","Non-degree research"],
    fields:["All fields"],
    eligibility:["Citizen of eligible country (KZ, UZ, KG, TJ, AZ eligible)","Strong academic record","English proficiency (TOEFL/IELTS)","Leadership & civic engagement","Apply through home country's Fulbright commission"],
    amount:"Full tuition + $1,500–2,500/month living + flights + health insurance",
    deadline:"Feb–Oct (varies by country — check home Fulbright commission)",
    duration:"1–2 years",
    link:"https://foreign.fulbrightonline.org",
    desc:"The most prestigious US government scholarship. Alumni include heads of state, Nobel laureates, and global leaders. Fully funded at US universities. KZ, UZ, KG all have active Fulbright commissions.",
    tips:"The statement of purpose must connect your goals to your country's development. Civic engagement and leadership are key.",
    stars:5,
    cis:["KZ","UZ","KG","TJ","AZ","AM","BY","UA","GE"],
    icon:"🗽"
  },
  {
    id:"muskie",
    name:"Edmund S. Muskie Fellowship",
    org:"U.S. Department of State / IREX",
    flag:"🇺🇸",
    country:"→ United States",
    type:"Fully Funded",
    typeColor:"#1a3a6b", typeBg:"#deeaf5",
    levels:["Master's"],
    fields:["Public administration","Business","Economics","Environmental management","Law","Journalism","Public health","Education"],
    eligibility:["Citizen of: KZ, KG, TJ, TM, UZ, AZ, AM, BY, UA, GE, MD, RU","Bachelor's degree","3+ years work experience","TOEFL 79+ or IELTS 6.5+"],
    amount:"Full tuition + living stipend + flights + health insurance",
    deadline:"December–January",
    duration:"1–2 year Master's",
    link:"https://www.irex.org/project/muskie-graduate-fellowship-program",
    desc:"Specifically designed for citizens of post-Soviet states. Covers 8 fields at top US universities. One of the most targeted scholarships for CIS students.",
    tips:"Directly targets CIS countries. Focus on public service goals and how US degree will contribute to your country.",
    stars:5,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","GE","MD","RU"],
    icon:"🏛️"
  },
  // ── JAPAN ────────────────────────────────────────────────────────────────────
  {
    id:"mext",
    name:"MEXT Scholarship",
    org:"Japanese Ministry of Education (文部科学省)",
    flag:"🇯🇵",
    country:"→ Japan",
    type:"Fully Funded",
    typeColor:"#c0392b", typeBg:"#fdeaea",
    levels:["Bachelor's","Master's","PhD","Research"],
    fields:["All fields — STEM, humanities, social sciences"],
    eligibility:["All CIS countries eligible","Strong GPA","Age: under 25 (Bachelor's), under 35 (Master's/PhD)","Japanese OR English depending on program","Health certificate required"],
    amount:"Full tuition + ¥117,000–145,000/month (~$800–1,000) + flights",
    deadline:"Embassy: May–June; University: varies",
    duration:"Bachelor's: 4–5 years; Master's: 2 years; PhD: 3 years",
    link:"https://www.mext.go.jp/en/policy/education/highered/title02/detail02/sdetail02/1373897.htm",
    desc:"Japan's government scholarship covering all levels of study. Two tracks: Embassy (apply in your country) and University (apply directly). No IELTS required for Japanese-language programs.",
    tips:"Embassy track is more competitive. University track gives more control. Japanese language skills increase chances significantly.",
    stars:4,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🌸"
  },
  // ── SOUTH KOREA ──────────────────────────────────────────────────────────────
  {
    id:"kgsp",
    name:"Korean Government Scholarship (KGSP/GKS)",
    org:"National Institute for International Education (NIIED), South Korea",
    flag:"🇰🇷",
    country:"→ South Korea",
    type:"Fully Funded",
    typeColor:"#003478", typeBg:"#dceaf8",
    levels:["Bachelor's","Master's","PhD"],
    fields:["All fields at Korean universities"],
    eligibility:["All CIS countries eligible","Under 25 (Bachelor's) / Under 40 (Master's/PhD)","Minimum 80% GPA","Not currently studying in Korea","Korean language training included"],
    amount:"Full tuition + ₩900,000/month (~$680) + flights + settling allowance + Korean language course",
    deadline:"Embassy track: Feb–Mar; University track: Sep–Nov",
    duration:"Bachelor's: 4 years (+1 year Korean); Master's: 2 years (+1 Korean); PhD: 3 years (+1 Korean)",
    link:"https://www.studyinkorea.go.kr/en/sub/gks/allnone/doGksAll.do",
    desc:"One of the most comprehensive government scholarships. Includes a full year of free Korean language training before your degree. Open to all CIS countries. 2026 intake now open.",
    tips:"Very competitive for Embassy track. University track is slightly easier. Learn basic Korean before applying — it impresses.",
    stars:5,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🎋"
  },
  // ── CHINA ────────────────────────────────────────────────────────────────────
  {
    id:"csc",
    name:"Chinese Government Scholarship (CSC)",
    org:"China Scholarship Council",
    flag:"🇨🇳",
    country:"→ China",
    type:"Fully Funded",
    typeColor:"#8b0000", typeBg:"#fdeaea",
    levels:["Bachelor's","Master's","PhD"],
    fields:["All fields — STEM, medicine, economics, humanities"],
    eligibility:["All CIS countries eligible","Non-Chinese nationality","Age: under 25 (Bachelor's) / under 35 (Master's) / under 40 (PhD)","Good health","Chinese OR English program options"],
    amount:"Full tuition + ¥2,500–3,500 RMB/month (~$350–500) + accommodation",
    deadline:"Apply through Chinese Embassy: Feb–April",
    duration:"Bachelor's: 4 years; Master's: 3 years; PhD: 3–4 years",
    link:"https://www.campuschina.org",
    desc:"China's main government scholarship. Massive number of places — thousands of scholarships annually. Strong options for medicine, engineering, economics. CIS students have historic ties with China.",
    tips:"Apply via Chinese embassy AND directly to universities simultaneously. Major Chinese cities have large CIS student communities.",
    stars:4,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🐉"
  },
  {
    id:"schwarzman",
    name:"Schwarzman Scholars",
    org:"Schwarzman College, Tsinghua University",
    flag:"🇨🇳",
    country:"→ China (Beijing)",
    type:"Fully Funded",
    typeColor:"#8b0000", typeBg:"#fdeaea",
    levels:["Master's"],
    fields:["Public policy","Business","International studies","STEM leadership"],
    eligibility:["Open to all nationalities","Under 29 years old","Bachelor's degree","Strong leadership record","English proficiency","Very competitive (~200 places from ~5,000 applicants)"],
    amount:"Full tuition + accommodation + stipend + travel + health insurance",
    deadline:"September",
    duration:"1 year",
    link:"https://www.schwarzmanscholars.org",
    desc:"Elite 1-year Master's at Tsinghua University in Beijing. 200 spots globally. Modeled on Rhodes Scholarship. Exceptional networking with future global leaders.",
    tips:"Extremely competitive. Leadership experience and clear vision essential. Interview in New York or Beijing.",
    stars:5,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"⭐"
  },
  // ── EUROPE / ERASMUS ────────────────────────────────────────────────────────
  {
    id:"erasmus_mundus",
    name:"Erasmus Mundus Joint Master",
    org:"European Commission",
    flag:"🇪🇺",
    country:"→ Europe (2–3 countries)",
    type:"Fully Funded",
    typeColor:"#003399", typeBg:"#dceaf8",
    levels:["Master's"],
    fields:["Varies by program — 200+ joint programs across all fields"],
    eligibility:["All CIS countries eligible","Bachelor's degree","English (mostly), French or Spanish for some","Strong academic record","Motivation letter crucial"],
    amount:"€1,400/month living + full tuition + travel between countries",
    deadline:"Jan–Feb (most programs)",
    duration:"1–2 years (study in 2–3 EU countries)",
    link:"https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-joint-masters-grants_en",
    desc:"Study in 2-3 European countries with a single joint degree. 200+ programs across all disciplines. €1,400/month is one of the highest monthly allowances globally. CIS students are 'third country nationals' — eligible for full scholarships.",
    tips:"Apply to multiple programs simultaneously. 'Third country nationals' (non-EU, including all CIS) get full funding. Joint degrees recognized across Europe.",
    stars:5,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"⭐"
  },
  {
    id:"swiss_excellence",
    name:"Swiss Government Excellence Scholarship",
    org:"Swiss Confederation",
    flag:"🇨🇭",
    country:"→ Switzerland",
    type:"Fully Funded",
    typeColor:"#c0392b", typeBg:"#fdeaea",
    levels:["Master's","PhD","Research/Postdoc"],
    fields:["All fields — ETH Zürich, EPFL, Swiss federal universities"],
    eligibility:["All CIS countries eligible","Excellent academic record","Bachelor's/Master's degree","English or French/German","Age under 35 (research), under 30 (PhD)"],
    amount:"CHF 1,920/month + tuition + health insurance",
    deadline:"Apply via Swiss Embassy: November–December",
    duration:"1–3 years",
    link:"https://www.sbfi.admin.ch/sbfi/en/home/education/scholarships-and-grants/swiss-government-excellence-scholarships.html",
    desc:"Swiss federal scholarship to study at ETH Zürich, EPFL, University of Geneva and other Swiss institutions. Excellent for STEM, environmental science, international relations (Geneva is home to UN, WHO, WTO).",
    tips:"Apply through Swiss Embassy in your home country. Research placement with a specific professor strengthens application.",
    stars:4,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🏔️"
  },
  // ── AUSTRALIA ───────────────────────────────────────────────────────────────
  {
    id:"australia_awards",
    name:"Australia Awards Scholarship",
    org:"Australian Government (DFAT)",
    flag:"🇦🇺",
    country:"→ Australia",
    type:"Fully Funded",
    typeColor:"#4a8a50", typeBg:"#e5f5e8",
    levels:["Bachelor's","Master's","PhD"],
    fields:["Development-related fields: governance, agriculture, health, education, infrastructure"],
    eligibility:["Citizen of eligible country (KZ, KG, TJ, UZ eligible)","Not currently in Australia","Age 18+","English proficiency","Commitment to return home"],
    amount:"Full tuition + living allowance + flights + health insurance + pre-course English",
    deadline:"April–June",
    duration:"Full degree",
    link:"https://www.australiaawards.gov.au",
    desc:"Australia's flagship international scholarship targeting developing countries. Excellent for students interested in agriculture, health, governance and education. Includes English preparation course.",
    tips:"Central Asian countries (KZ, KG, TJ, UZ) are specifically eligible. Link your study plans to development goals in your home country.",
    stars:4,
    cis:["KZ","UZ","KG","TJ"],
    icon:"🦘"
  },
  // ── TURKEY ──────────────────────────────────────────────────────────────────
  {
    id:"turkiye_burslari",
    name:"Türkiye Burslari (Turkey Scholarships)",
    org:"Presidency for Turks Abroad and Related Communities",
    flag:"🇹🇷",
    country:"→ Turkey",
    type:"Fully Funded",
    typeColor:"#c0392b", typeBg:"#fdeaea",
    levels:["Bachelor's","Master's","PhD"],
    fields:["All fields — medicine, engineering, social sciences, arts"],
    eligibility:["All CIS countries eligible (especially Turkic-speaking: KZ, KG, UZ, TM, AZ)","Age: under 21 (Bachelor's) / under 30 (Master's) / under 35 (PhD)","Good GPA","Turkish language OR English programs available"],
    amount:"Full tuition + ₺1,000–1,600/month + accommodation + flights + language course",
    deadline:"February (tbys.gov.tr)",
    duration:"Bachelor's: 4–6 years; Master's: 2 years; PhD: 4 years",
    link:"https://www.turkiyeburslari.gov.tr",
    desc:"Turkey's generous government scholarship. Especially welcoming to Turkic-speaking countries (Kazakhstan, Kyrgyzstan, Uzbekistan, Turkmenistan, Azerbaijan). Includes free Turkish language course. 180,000+ applications from 170+ countries.",
    tips:"Turkic-speaking CIS students have a significant cultural advantage. Turkey's universities have risen in global rankings significantly.",
    stars:4,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🌙"
  },
  // ── HUNGARY ──────────────────────────────────────────────────────────────────
  {
    id:"stipendium_hungaricum",
    name:"Stipendium Hungaricum",
    org:"Hungarian Government",
    flag:"🇭🇺",
    country:"→ Hungary",
    type:"Fully Funded",
    typeColor:"#006400", typeBg:"#e8f5e8",
    levels:["Bachelor's","Master's","PhD","Short-term study"],
    fields:["All fields at Hungarian universities"],
    eligibility:["Citizens of partner countries (KZ, KG, UZ, TJ eligible)","Good academic record","Age: under 23 (Bachelor's) / under 40 (Master's) / under 45 (PhD)","English or Hungarian"],
    amount:"Full tuition + HUF 130,000/month (~$350) + dormitory + health insurance",
    deadline:"January–February",
    duration:"Bachelor's: 4 years; Master's: 1.5–2 years; PhD: 4 years",
    link:"https://stipendiumhungaricum.hu",
    desc:"One of Europe's most accessible fully funded scholarships. Hungary has bilateral agreements with Kazakhstan, Kyrgyzstan, Uzbekistan and Tajikistan. EU-recognized degrees from Hungarian universities.",
    tips:"Very accessible for CIS students due to bilateral agreements. Hungarian universities are rising in rankings and offer EU-recognized degrees.",
    stars:4,
    cis:["KZ","UZ","KG","TJ"],
    icon:"🏰"
  },
  // ── UAE ──────────────────────────────────────────────────────────────────────
  {
    id:"nyuad_financial_aid",
    name:"NYU Abu Dhabi Financial Aid",
    org:"NYU Abu Dhabi",
    flag:"🇦🇪",
    country:"→ UAE (Abu Dhabi)",
    type:"Need-based (up to 100%)",
    typeColor:"#b07840", typeBg:"#f5ecdf",
    levels:["Bachelor's"],
    fields:["Liberal arts — sciences, social sciences, humanities, engineering, arts"],
    eligibility:["Open to all nationalities","SAT/ACT or IB/A-Level results","Strong GPA","English proficiency","Need-based — most students receive significant aid"],
    amount:"Up to $70,000/year (tuition + room + board) — 87% of students receive aid",
    deadline:"January 1",
    duration:"4 years",
    link:"https://nyuad.nyu.edu/en/admissions/financial-aid.html",
    desc:"NYU Abu Dhabi offers some of the most generous financial aid in the world. 87% of students receive aid. The average aid package covers most costs. Students from developing countries often receive full coverage.",
    tips:"Apply for financial aid simultaneously with admission. CIS students often qualify for significant need-based aid.",
    stars:4,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🌴"
  },
  // ── SINGAPORE ────────────────────────────────────────────────────────────────
  {
    id:"singapore_govt",
    name:"Singapore Government Scholarship",
    org:"Singapore Government (various ministries)",
    flag:"🇸🇬",
    country:"→ Singapore",
    type:"Fully Funded",
    typeColor:"#c0392b", typeBg:"#fdeaea",
    levels:["Bachelor's","Master's"],
    fields:["Engineering","Computer Science","Business","Science","Public Policy"],
    eligibility:["Open to international students","Excellent academics (top 5–10% of cohort)","Leadership record","English proficiency","Commitment to work in Singapore (3–6 years bond)"],
    amount:"Full tuition at NUS/NTU + SGD 1,500/month + flights + settling allowance",
    deadline:"Varies by scholarship type",
    duration:"Full degree",
    link:"https://www.moe.gov.sg/financial-matters/awards-scholarships",
    desc:"Singapore government scholarships to study at world-top-10 NUS or NTU. Comes with a bond to work in Singapore after graduation. Excellent career prospects in Asia's financial hub.",
    tips:"Bond requirement means working in Singapore after graduation — excellent for career in Asia.",
    stars:4,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🦁"
  },
  // ── RUSSIA ─────────────────────────────────────────────────────────────────
  {
    id:"russia_govt",
    name:"Russian Government Scholarship (Россотрудничество)",
    org:"Ministry of Education, Russian Federation",
    flag:"🇷🇺",
    country:"→ Russia",
    type:"Fully Funded",
    typeColor:"#8b0000", typeBg:"#fdeaea",
    levels:["Bachelor's","Specialist","Master's","PhD","Preparatory"],
    fields:["All fields at Russian universities"],
    eligibility:["All CIS countries eligible","Age: under 30","Good GPA","Russian language (or preparatory course included)","Apply via Rossotrudnichestvo offices"],
    amount:"Full tuition + 1,484–2,530 RUB/month (~$15–25, recently increased) + dormitory",
    deadline:"December–February",
    duration:"Full degree",
    link:"https://education-in-russia.com",
    desc:"Large-scale scholarship program. 15,000+ scholarships annually for CIS and other countries. Russian language preparation course included. Extensive university choices across Russia.",
    tips:"Living stipend is modest — students often supplement with part-time work. Moscow/St. Petersburg universities are the most competitive.",
    stars:3,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","MD","GE"],
    icon:"🏛️"
  },
  // ── SPECIAL / FOUNDATION ────────────────────────────────────────────────────
  {
    id:"aga_khan",
    name:"Aga Khan Foundation Scholarship",
    org:"Aga Khan Foundation",
    flag:"🌍",
    country:"→ Various top universities",
    type:"50% Grant / 50% Loan",
    typeColor:"#7a3f9e", typeBg:"#f0ecf9",
    levels:["Master's"],
    fields:["Development, environment, health, education, architecture, economics"],
    eligibility:["Citizens of: KZ, KG, TJ, UZ (and others)","Demonstrated financial need","Outstanding academic record","2+ years work experience","Commitment to return and contribute"],
    amount:"50% grant + 50% interest-free loan for full costs (tuition + living + travel)",
    deadline:"March–April",
    duration:"1–2 years",
    link:"https://www.akdn.org/our-agencies/aga-khan-foundation/scholarships",
    desc:"Highly prestigious foundation scholarship with a strong focus on Central Asia. KZ, KG, TJ and UZ students are primary target group. Focuses on development-related fields.",
    tips:"The 50/50 model means half is a loan, but interest-free. Focus application on development impact in your home community.",
    stars:4,
    cis:["KZ","UZ","KG","TJ"],
    icon:"💎"
  },
  {
    id:"open_society",
    name:"Open Society University Network (OSUN)",
    org:"Open Society Foundations / Soros Foundation",
    flag:"🌍",
    country:"→ Various universities",
    type:"Fully Funded",
    typeColor:"#1a3a6b", typeBg:"#dceaf8",
    levels:["Bachelor's","Master's"],
    fields:["Social sciences","Law","International relations","Journalism","Human rights","Policy"],
    eligibility:["Citizens of former Soviet states","Academic excellence","English proficiency","Commitment to open society values"],
    amount:"Full tuition + living costs + travel",
    deadline:"Varies by program",
    duration:"Full degree",
    link:"https://opensocietyuniversitynetwork.org",
    desc:"Foundation established by George Soros specifically for post-Soviet students. Strong focus on civil society, democracy, journalism and law. Partners with CEU, Bard College, and others.",
    tips:"Particularly strong for law, journalism, and civil society fields. Active Soros Foundation offices in KZ, KG, TJ, UZ.",
    stars:4,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🌐"
  },
  // ── UNIVERSITY-SPECIFIC ──────────────────────────────────────────────────────
  {
    id:"nu_scholarship",
    name:"Nazarbayev University Merit Scholarship",
    org:"Nazarbayev University",
    flag:"🇰🇿",
    country:"Kazakhstan (Astana)",
    type:"Fully Funded",
    typeColor:"#003478", typeBg:"#dceaf8",
    levels:["Bachelor's","Master's","PhD"],
    fields:["Engineering, CS, Medicine, Economics, Social Sciences — at NU"],
    eligibility:["Kazakh citizens (priority) and international students","Strong UNT/SAT/IB scores","English (all programs in English)","Interview"],
    amount:"Full tuition + monthly stipend + dormitory (for selected scholars)",
    deadline:"March–April",
    duration:"Full degree",
    link:"https://nu.edu.kz/admissions/scholarships",
    desc:"Nazarbayev University's own scholarship program. NU is Kazakhstan's flagship research university, partnered with Duke, UCL, and University of Pittsburgh. Fully English-medium.",
    tips:"Best option for Kazakh students wanting world-class education without leaving Kazakhstan. NU degree recognized internationally.",
    stars:4,
    cis:["KZ"],
    icon:"🌟"
  },
  {
    id:"clarendon_oxford",
    name:"Clarendon Fund (Oxford)",
    org:"University of Oxford",
    flag:"🇬🇧",
    country:"→ UK (Oxford)",
    type:"Fully Funded",
    typeColor:"#003478", typeBg:"#dceaf8",
    levels:["Master's","PhD"],
    fields:["All fields at Oxford"],
    eligibility:["Any nationality — apply alongside Oxford admission","Top academic profile","Research potential","No separate application — automatic consideration"],
    amount:"Full Oxford tuition + £18,000/year living costs",
    deadline:"Same as Oxford application (Oct–Jan depending on program)",
    duration:"1 year (Master's) / 3–4 years (PhD)",
    link:"https://www.ox.ac.uk/clarendon",
    desc:"Oxford's most prestigious scholarship — no separate application needed. You are automatically considered when you apply to Oxford. Awarded to top applicants regardless of nationality.",
    tips:"No separate application — just apply to Oxford. The scholarship is automatically considered. Strengthen your research proposal.",
    stars:5,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"📚"
  },
  {
    id:"gates_cambridge",
    name:"Gates Cambridge Scholarship",
    org:"Bill & Melinda Gates Foundation / Cambridge",
    flag:"🇬🇧",
    country:"→ UK (Cambridge)",
    type:"Fully Funded",
    typeColor:"#1a3a6b", typeBg:"#dceaf8",
    levels:["Master's","PhD"],
    fields:["All fields at Cambridge — preference for social impact research"],
    eligibility:["Any nationality (except UK)","Apply alongside Cambridge admission","Outstanding academics","Leadership and commitment to improving lives"],
    amount:"Full Cambridge tuition + £18,744/year living + flights + family allowance",
    deadline:"October (Cambridge application deadline)",
    duration:"1 year (Master's) / 3–4 years (PhD)",
    link:"https://www.gatescambridge.org",
    desc:"One of the most prestigious scholarships globally. Funded by Bill Gates. Studies at the University of Cambridge. Focus on outstanding academics AND social impact vision.",
    tips:"Need to be shortlisted by Cambridge first. Essay on 'commitment to improving the lives of others' is crucial. Very competitive — ~90 awards from ~5,000 applications.",
    stars:5,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🔬"
  },
  {
    id:"daad_helmut_schmidt",
    name:"DAAD Helmut-Schmidt Programme",
    org:"DAAD / German Bundestag",
    flag:"🇩🇪",
    country:"→ Germany",
    type:"Fully Funded",
    typeColor:"#c0392b", typeBg:"#fdeaea",
    levels:["Master's"],
    fields:["Public policy","Political science","International relations","Economics","Law","Social sciences"],
    eligibility:["Citizens of developing countries (all CIS eligible)","Work experience in public/NGO sector","Bachelor's degree","English or German","Under 36 years old"],
    amount:"€934/month + tuition (German public unis are free) + travel + insurance",
    deadline:"October–November",
    duration:"1–2 years",
    link:"https://www.daad.de/en/study-and-research-in-germany/scholarships/helmut-schmidt-programme/",
    desc:"Specifically for future leaders in public service from developing countries. Strong focus on international relations, policy and governance. Named after the German Chancellor.",
    tips:"Perfect for students interested in diplomacy, public service, or international organizations. Work experience in public sector is essential.",
    stars:4,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🏛️"
  },
  {
    id:"eiffel_france",
    name:"Eiffel Excellence Scholarship (France)",
    org:"Campus France / French Ministry of Foreign Affairs",
    flag:"🇫🇷",
    country:"→ France",
    type:"Partial (covers living + insurance)",
    typeColor:"#003399", typeBg:"#dceaf8",
    levels:["Master's","PhD"],
    fields:["Law, economics, management, political science, engineering, natural sciences"],
    eligibility:["All CIS countries eligible","Under 30 (Master's) / under 35 (PhD)","Strong academic record","Nominated by a French institution","French or English depending on program"],
    amount:"€1,181/month + health insurance + cultural activities (tuition at French public unis is ~€250–3,000)","deadline":"January",
    duration:"1–3 years",
    link:"https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence",
    desc:"France's main scholarship for international Master's and PhD students. Sciences Po, Sorbonne, and Grandes Écoles are eligible hosts. French public university tuition is very affordable.",
    tips:"Must be nominated by the French university you're applying to. Apply to the French university first, then ask them to nominate you.",
    stars:4,
    cis:["KZ","UZ","KG","TJ","TM","AZ","AM","BY","UA","RU","MD","GE"],
    icon:"🗼"
  },
  {
    id:"vlir_uos",
    name:"VLIR-UOS Scholarship (Belgium)",
    org:"Flemish Interuniversity Council",
    flag:"🇧🇪",
    country:"→ Belgium",
    type:"Fully Funded",
    typeColor:"#003399", typeBg:"#dceaf8",
    levels:["Master's"],
    fields:["Development-related fields: agriculture, environment, health, ICT, urban development"],
    eligibility:["Citizens of 31 developing countries — KZ, KG, TJ, UZ eligible","Under 35","Bachelor's + work experience","English","Commitment to return"],
    amount:"Full tuition + €1,100/month + flights + health insurance",
    deadline:"February",
    duration:"1–2 years",
    link:"https://www.vliruos.be/en/scholarships",
    desc:"Belgian scholarship for students from developing countries at Ghent University, KU Leuven, VUB and other Flemish universities. Strong focus on applied development fields.",
    tips:"KZ, KG, TJ and UZ are all in the eligible country list. Strong program in environmental sciences and agriculture.",
    stars:4,
    cis:["KZ","UZ","KG","TJ"],
    icon:"🌷"
  },
];

const CIS_COUNTRIES = [
  {code:"KZ",name:"Kazakhstan 🇰🇿"},
  {code:"UZ",name:"Uzbekistan 🇺🇿"},
  {code:"KG",name:"Kyrgyzstan 🇰🇬"},
  {code:"TJ",name:"Tajikistan 🇹🇯"},
  {code:"TM",name:"Turkmenistan 🇹🇲"},
  {code:"AZ",name:"Azerbaijan 🇦🇿"},
  {code:"AM",name:"Armenia 🇦🇲"},
  {code:"BY",name:"Belarus 🇧🇾"},
  {code:"UA",name:"Ukraine 🇺🇦"},
  {code:"RU",name:"Russia 🇷🇺"},
  {code:"MD",name:"Moldova 🇲🇩"},
  {code:"GE",name:"Georgia 🇬🇪"},
];

const SCHOL_LEVELS = ["Bachelor's","Master's","PhD","Research/Internship"];

function scoreScholarship(s, { country, level, field, funded }) {
  let score = 0;
  if (country && country !== "Any") {
    if (s.cis.includes(country)) score += 40;
    else return 0;
  } else score += 20;
  if (level && level !== "Any") {
    if (s.levels.some(l => l.toLowerCase().includes(level.toLowerCase()))) score += 30;
    else score += 5;
  } else score += 15;
  if (funded === "fully" && s.type === "Fully Funded") score += 20;
  else if (funded === "any") score += 10;
  if (field && field !== "Any") {
    if (s.fields.some(f => f.toLowerCase().includes(field.toLowerCase()))) score += 10;
  }
  return Math.min(score, 100);
}

function scoreUni(u, { gpa, sat, budget, region, field }) {
  let s = 0;
  const g = parseFloat(gpa)||0, v = parseInt(sat)||0, b = parseInt(budget)||99999;
  if (g >= u.gpaMin) s+=30; else if (g >= u.gpaMin-.3) s+=12;
  if (u.tuition <= b) s+=25; else if (u.tuition <= b*1.2) s+=10;
  if (u.satMin === 0 || v >= u.satMin) s+=20; else if (v >= u.satMin-100) s+=8;
  if (region === "Any" || region === u.region) s+=15;
  if (field === "Any" || u.fields.includes(field)) s+=10;
  return Math.min(s, 100);
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
:root{--mint:#f97316;--mint-l:#fff3e8;--mint-m:#fed7aa;--lav:#2563eb;--lav-l:#eff6ff;--lav-m:#bfdbfe;--blue:#1e3a8a;--blue-l:#eff6ff;--beige:#f8fafc;--grey-l:#f1f5f9;--white:#ffffff;--text:#102a63;--ts:#475569;--tm:#94a3b8;}
[data-theme="dark"]{--mint:#fb923c;--mint-l:#33200f;--mint-m:#7c3d12;--lav:#60a5fa;--lav-l:#172554;--lav-m:#1d4ed8;--blue:#dbeafe;--blue-l:#172554;--beige:#0b1220;--grey-l:#162033;--white:#111b2e;--text:#f8fafc;--ts:#cbd5e1;--tm:#94a3b8;}
*{box-sizing:border-box;margin:0;padding:0;}
body{background:var(--beige);} [style*="Cormorant Garamond"]{font-family:'Plus Jakarta Sans',sans-serif!important;} [style*="Nunito"]{font-family:'Manrope',sans-serif!important;}
::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-track{background:var(--beige);}::-webkit-scrollbar-thumb{background:var(--mint);border-radius:4px;}
.nl{cursor:pointer;font-family:'Manrope';font-size:11px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--ts);transition:color .2s;padding:7px 0;white-space:nowrap;}
.nl:hover{color:var(--mint);}.nl.a{color:var(--blue);border-bottom:2.5px solid var(--mint);}
.bm{background:var(--mint);color:var(--white);border:none;border-radius:12px;padding:12px 25px;font-family:'Manrope';font-weight:800;font-size:13px;cursor:pointer;transition:all .22s;box-shadow:0 8px 20px rgba(249,115,22,.24);}
.bm:hover{background:#ea580c;transform:translateY(-2px);box-shadow:0 12px 26px rgba(249,115,22,.30);}.bm:disabled{opacity:.55;cursor:not-allowed;transform:none;}
.bo{background:var(--white);color:var(--blue);border:1.5px solid #cbd5e1;border-radius:12px;padding:11px 24px;font-family:'Manrope';font-weight:700;font-size:13px;cursor:pointer;transition:all .2s;}
.bo:hover{border-color:var(--mint);color:var(--mint);background:var(--mint-l);}
.card{background:var(--white);border-radius:18px;overflow:hidden;transition:all .28s;border:1px solid color-mix(in srgb,var(--text) 10%,transparent);box-shadow:0 2px 7px rgba(15,23,42,.025);}
.card:hover{transform:translateY(-5px);box-shadow:0 18px 36px rgba(30,58,138,.12);border-color:#bfdbfe;}
.save-uni{width:100%;margin-top:11px;border:1px solid #fed7aa;background:#fff7ed;color:#c2410c;border-radius:10px;padding:8px 10px;font-family:'Manrope';font-size:11px;font-weight:800;cursor:pointer;transition:all .2s}.save-uni:hover{background:var(--mint);color:#fff;border-color:var(--mint)}
.workspace-card{background:var(--white);border:1px solid color-mix(in srgb,var(--text) 10%,transparent);border-radius:18px;padding:20px;box-shadow:0 4px 14px rgba(30,58,138,.05)}
.status-select{border:1px solid #cbd5e1;border-radius:8px;background:#fff;padding:6px 8px;font-family:'Manrope';font-size:11px;color:var(--blue);font-weight:700;outline:none}
.campus-img{width:100%;height:148px;object-fit:cover;display:block;background:var(--grey-l);}
.logo-wrap{width:48px;height:48px;border-radius:10px;background:var(--white);border:1px solid rgba(45,49,66,.08);display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;}
.logo-wrap img{width:100%;height:100%;object-fit:contain;padding:5px;}
.logo-mono{width:48px;height:48px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-family:'Cormorant Garamond';font-size:18px;font-weight:700;color:var(--white);flex-shrink:0;}
.sf{background:var(--white);border:1.5px solid rgba(45,49,66,.12);color:var(--text);border-radius:12px;padding:9px 13px;font-family:'Nunito';font-size:13px;cursor:pointer;appearance:none;}
.sf:focus{outline:none;border-color:var(--mint);}
.inf{background:var(--white);border:1.5px solid rgba(45,49,66,.12);color:var(--text);border-radius:12px;padding:10px 15px;font-family:'Nunito';font-size:14px;width:100%;outline:none;transition:border .2s;}
.inf:focus{border-color:var(--mint);box-shadow:0 0 0 3px rgba(126,207,192,.15);}
.inf::placeholder{color:var(--tm);}
.lb{background:transparent;border:1.5px solid rgba(45,49,66,.15);color:var(--ts);border-radius:8px;padding:5px 10px;font-family:'Nunito';font-size:12px;font-weight:700;cursor:pointer;transition:all .18s;}
.lb.a,.lb:hover{background:var(--mint);color:var(--white);border-color:var(--mint);}
.tag{display:inline-block;font-family:'Nunito';font-size:10px;font-weight:700;border-radius:20px;padding:2px 8px;}
.fb{display:flex;flex-wrap:wrap;gap:10px;align-items:center;background:var(--white);border-radius:16px;padding:14px 18px;margin-bottom:20px;border:1px solid rgba(45,49,66,.07);box-shadow:0 2px 10px rgba(45,49,66,.05);}
.g3{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:16px;}
.sl{display:flex;align-items:center;gap:14px;margin-bottom:24px;}
.sl::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,rgba(45,49,66,.12),transparent);}
.mb-bg{height:6px;background:var(--grey-l);border-radius:4px;overflow:hidden;}
.mb-f{height:100%;border-radius:4px;background:linear-gradient(90deg,var(--mint),var(--lav));transition:width .9s ease;}
.sc{background:var(--white);border-radius:14px;padding:18px 20px;margin-bottom:12px;display:flex;gap:16px;align-items:flex-start;transition:all .2s;border:1px solid rgba(45,49,66,.06);}
.sc:hover{box-shadow:0 8px 24px rgba(45,49,66,.08);transform:translateX(4px);}
.apa-ref{font-family:'Nunito';font-size:11px;color:var(--ts);padding:8px 12px;border-left:3px solid var(--mint);background:var(--mint-l);border-radius:0 8px 8px 0;margin-bottom:7px;line-height:1.6;word-break:break-word;}
.chip{background:var(--white);border:1.5px solid rgba(45,49,66,.1);border-radius:20px;padding:6px 12px;font-family:'Nunito';font-size:12px;font-weight:600;color:var(--ts);cursor:pointer;transition:all .18s;}
.chip:hover{background:var(--mint-l);border-color:var(--mint);color:var(--mint);}
.fchip{border-radius:20px;padding:4px 10px;font-family:'Nunito';font-size:11px;font-weight:700;cursor:pointer;border:1.5px solid transparent;transition:all .18s;white-space:nowrap;}
.fchip.on{border-color:currentColor;}
.chat-wrap{display:flex;flex-direction:column;height:calc(100vh - 230px);max-height:740px;background:var(--white);border-radius:18px;border:1px solid #dbeafe;overflow:hidden;box-shadow:0 12px 36px rgba(30,58,138,.09);}
.chat-header{padding:15px 18px;border-bottom:1px solid #dbeafe;display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#eff6ff,#fff7ed);}
.chat-msgs{flex:1;overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:12px;}
.chat-msgs::-webkit-scrollbar{width:4px;}.chat-msgs::-webkit-scrollbar-thumb{background:var(--mint-m);border-radius:4px;}
.msg-u{align-self:flex-end;background:linear-gradient(135deg,var(--mint),#5dbfaf);color:white;border-radius:18px 18px 4px 18px;padding:10px 14px;max-width:72%;font-family:'Nunito';font-size:14px;line-height:1.6;word-break:break-word;}
.msg-a{align-self:flex-start;background:var(--grey-l);color:var(--text);border-radius:4px 18px 18px 18px;padding:11px 14px;max-width:80%;font-family:'Nunito';font-size:14px;line-height:1.7;word-break:break-word;white-space:pre-wrap;}
.dot{width:7px;height:7px;background:var(--mint);border-radius:50%;animation:boun .9s infinite;}
.dot:nth-child(2){animation-delay:.15s;}.dot:nth-child(3){animation-delay:.3s;}
@keyframes boun{0%,60%,100%{transform:translateY(0);}30%{transform:translateY(-7px);}}
.chat-inp{padding:11px 13px;border-top:1px solid rgba(45,49,66,.07);display:flex;gap:9px;align-items:flex-end;}
.chat-ta{flex:1;border:1.5px solid rgba(45,49,66,.12);border-radius:13px;padding:9px 12px;font-family:'Nunito';font-size:14px;color:var(--text);resize:none;outline:none;max-height:90px;line-height:1.5;transition:border .2s;background:var(--beige);}
.chat-ta:focus{border-color:var(--mint);}.chat-ta::placeholder{color:var(--tm);}
.hero-shell{padding:76px 32px 62px;text-align:center;position:relative;overflow:hidden;border-radius:0 0 32px 32px;background:radial-gradient(circle at 80% 10%,rgba(249,115,22,.18),transparent 29%),radial-gradient(circle at 20% 80%,rgba(37,99,235,.17),transparent 28%),linear-gradient(135deg,#eff6ff 0%,#f8fafc 52%,#fff7ed 100%)}
[data-theme="dark"] .hero-shell{background:radial-gradient(circle at 80% 10%,rgba(249,115,22,.20),transparent 29%),radial-gradient(circle at 20% 80%,rgba(37,99,235,.2),transparent 28%),#0b1220}
.theme-btn{width:34px;height:34px;border-radius:10px;border:1px solid color-mix(in srgb,var(--text) 15%,transparent);background:var(--white);color:var(--text);cursor:pointer;font-size:15px;transition:transform .2s}.theme-btn:hover{transform:translateY(-2px)}
.metric{background:var(--grey-l);border-radius:9px;padding:6px 8px}.metric-label{font-family:'Manrope';font-size:9px;color:var(--tm);text-transform:uppercase;letter-spacing:.06em}.metric-value{font-family:'Manrope';font-size:11px;font-weight:800;color:var(--text);margin-top:2px}
@media(max-width:640px){.g3{grid-template-columns:1fr;}.fb{flex-direction:column;}.msg-u,.msg-a{max-width:90%;}}
`;

const RS = {
  "Europe":              { bg:"var(--blue-l)", tag:"#4a88c0", ico:"🇪🇺", mono:"#4a88c0" },
  "USA & Canada":        { bg:"var(--mint-l)", tag:"#3d9e90", ico:"🌎",  mono:"#3d9e90" },
  "East Asia":           { bg:"var(--lav-l)",  tag:"#7a62b8", ico:"🌏",  mono:"#7a62b8" },
  "Central Asia":        { bg:"var(--grey-l)", tag:"#8a9099", ico:"🏔️", mono:"#8a9099" },
  "Middle East & Africa":{ bg:"#fff8f0",       tag:"#c07040", ico:"🌙",  mono:"#c07040" },
  "Australia & Oceania": { bg:"#f0fff4",       tag:"#4a8a50", ico:"🦘",  mono:"#4a8a50" },
};

export default function UniPath() {
  const [lang,   setLang]  = useState("en");
  const [nav,    setNav]   = useState("home");
  const [search, setSrch]  = useState("");
  const [fR,     setFR]    = useState("All");
  const [fField, setFField]= useState("All");
  const [fT,     setFT]    = useState(60000);
  const [fCountry,setFCountry] = useState("All");
  const [fIelts, setFIelts] = useState("Any");
  const [fGpa,   setFGpa]   = useState("Any");
  const [fSat,   setFSat]   = useState("Any");
  const [fFields,setFFields]= useState([]); // multi-field filter
  const [rec,    setRec]   = useState({gpa:"",sat:"",budget:"",region:"Any",field:"Any"});
  const [recRes, setRecRes]= useState(null);
  const [scholFilter, setScholFilter] = useState({country:"Any",level:"Any",field:"Any",funded:"any"});
  const [scholRes,    setScholRes]    = useState(null);
  const [imgErr, setImgErr]= useState({});
  const [msgs,   setMsgs]  = useState([]);
  const [input,  setInput] = useState("");
  const [loading,setLoading]=useState(false);
  const [savedIds, setSavedIds] = useState(()=>{try{return JSON.parse(localStorage.getItem("unipath-saved")||"[]")}catch{return[]}});
  const [uniStatus, setUniStatus] = useState(()=>{try{return JSON.parse(localStorage.getItem("unipath-status")||"{}")}catch{return{}}});
  const [profile, setProfile] = useState(()=>{try{return JSON.parse(localStorage.getItem("unipath-profile")||'{"name":"","grade":"","country":"Kazakhstan","gpa":""}')}catch{return {name:"",grade:"",country:"Kazakhstan",gpa:""}}});
  const [darkMode,setDarkMode] = useState(()=>localStorage.getItem("unipath-theme")==="dark");
  const endRef = useRef(null);
  const t = T[lang];

  useEffect(()=>{ setMsgs([{r:"a",c:T[lang].chatWelcome}]); },[lang]);
  useEffect(()=>{ endRef.current?.scrollIntoView({behavior:"smooth"}); },[msgs,loading]);
  useEffect(()=>{localStorage.setItem("unipath-saved",JSON.stringify(savedIds));},[savedIds]);
  useEffect(()=>{localStorage.setItem("unipath-status",JSON.stringify(uniStatus));},[uniStatus]);
  useEffect(()=>{localStorage.setItem("unipath-profile",JSON.stringify(profile));},[profile]);
  useEffect(()=>{localStorage.setItem("unipath-theme",darkMode?"dark":"light");},[darkMode]);

  const imgFail = k => setImgErr(e=>({...e,[k]:true}));

  const sendMsg = async(text)=>{
    if(!text.trim()||loading) return;
    const next=[...msgs,{r:"u",c:text.trim()}];
    setMsgs(next); setInput(""); setLoading(true);
    try{
      const res = await fetch("/api/chat",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({messages:next.map(m=>({role:m.r==="u"?"user":"assistant",content:m.c}))})
      });
      const data = await res.json();
      if(!res.ok) throw new Error(data.error||"Unable to reach UniPath AI");
      const reply = data.reply||"Sorry, no response.";
      setMsgs(p=>[...p,{r:"a",c:reply}]);
    }catch(err){
      setMsgs(p=>[...p,{r:"a",c:`⚠️ ${err.message}`}]);
    }finally{ setLoading(false); }
  };

  const Logo = ({u}) => {
    const m = MEDIA[u.mediaKey];
    if (m?.logo && !imgErr[`l${u.id}`]) return <div className="logo-wrap"><img src={m.logo} alt={u.name} onError={()=>imgFail(`l${u.id}`)}/></div>;
    const rs = RS[u.region];
    const init = u.name.split(" ").slice(0,2).map(w=>w[0]).join("");
    return <div className="logo-mono" style={{background:rs?.mono||"#999"}}>{init}</div>;
  };

  const CampusImg = ({u}) => {
    const m = MEDIA[u.mediaKey];
    if (m?.campus && !imgErr[`c${u.id}`]) return <img className="campus-img" src={m.campus} alt={u.name} onError={()=>imgFail(`c${u.id}`)}/>;
    const rs = RS[u.region];
    return <div className="campus-img" style={{background:`linear-gradient(135deg,${rs?.mono}22,${rs?.mono}55)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:40}}>{rs?.ico}</div>;
  };

  const toggleSaved = id => setSavedIds(current=>current.includes(id)?current.filter(x=>x!==id):[...current,id]);
  const UniCard = ({u}) => {
    const ielts = u.ielts ?? (u.lang === "English" ? 6.5 : 6.0);
    const acceptance = u.acceptance ?? (u.ranking && u.ranking <= 10 ? 5 : u.ranking && u.ranking <= 40 ? 18 : 43);
    return (
    <div className="card">
      <CampusImg u={u}/>
      <div style={{fontFamily:"'Nunito'",fontSize:10,color:"var(--tm)",padding:"2px 11px 0",textAlign:"right"}}>
        📷 Wikimedia Commons · {MEDIA[u.mediaKey]?.campusLic||"CC"}
      </div>
      <div style={{padding:"11px 13px 15px"}}>
        <div style={{display:"flex",gap:9,alignItems:"flex-start",marginBottom:9}}>
          <Logo u={u}/>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:15,color:"var(--text)",lineHeight:1.3}}>{u.name}</div>
            <div style={{fontFamily:"'Nunito'",fontSize:11,color:"var(--ts)",marginTop:2,display:"flex",alignItems:"center",gap:4,flexWrap:"wrap"}}>
              {u.flag} {u.country}
              <span style={{background:RS[u.region]?.bg,color:RS[u.region]?.tag,borderRadius:20,padding:"1px 7px",fontSize:10,fontWeight:700}}>{u.region}</span>
            </div>
          </div>
          <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:3,flexShrink:0}}>
            {u.ranking>0&&<span style={{background:"var(--mint-l)",color:"#3d9e90",borderRadius:20,padding:"2px 7px",fontSize:10,fontWeight:700}}>#{u.ranking}</span>}
            {u.special&&<span style={{background:"var(--lav-l)",color:"#7a62b8",borderRadius:20,padding:"2px 7px",fontSize:10,fontWeight:700}}>{u.special}</span>}
          </div>
        </div>
        {/* Field tags */}
        <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:9}}>
          {u.fields.slice(0,3).map(f=>{const fc=FC[f];return(
            <span key={f} style={{background:fc?.bg,color:fc?.color,borderRadius:20,padding:"2px 8px",fontSize:10,fontWeight:700,fontFamily:"'Nunito'"}}>
              {fc?.icon} {f}
            </span>
          );})}
          {u.fields.length>3&&<span style={{background:"var(--grey-l)",color:"var(--tm)",borderRadius:20,padding:"2px 8px",fontSize:10,fontWeight:700,fontFamily:"'Nunito'"}}>+{u.fields.length-3}</span>}
        </div>
        {u.campuses&&<div style={{fontFamily:"'Nunito'",fontSize:10,color:"var(--ts)",marginBottom:8,background:"var(--blue-l)",borderRadius:6,padding:"4px 8px",lineHeight:1.6}}>📍 {u.campuses.join(" · ")}</div>}
        <div style={{fontFamily:"'Nunito'",fontSize:12,color:"var(--ts)",marginBottom:11,lineHeight:1.65}}>{u.desc}</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5}}>
          {[["QS ranking",u.ranking>0?`#${u.ranking}`:"—"],["IELTS",`${ielts}+`],["Acceptance",`${acceptance}%`],["Deadline",u.deadline]].map(([k,v])=>(
            <div key={k} className="metric">
              <div className="metric-label">{k}</div>
              <div className="metric-value">{v}</div>
            </div>
          ))}
        </div>
        <button className="save-uni" onClick={()=>toggleSaved(u.id)}>{savedIds.includes(u.id)?"✓ Saved to my path":"＋ Save to my path"}</button>
      </div>
    </div>
  );};

  // Filter logic — multi-field aware
  const filtered = UNIVERSITIES.filter(u => {
    const matchSearch = !search || [u.name,u.country,...u.fields].some(x=>x.toLowerCase().includes(search.toLowerCase()));
    const matchRegion = fR==="All" || u.region===fR;
    const matchCountry = fCountry==="All" || u.country===fCountry;
    const matchField  = fField==="All" || u.fields.includes(fField);
    const matchPrice  = u.tuition <= fT;
    const matchIelts = fIelts==="Any" || (u.ielts ?? (u.lang === "English" ? 6.5 : 6.0)) <= Number(fIelts);
    const matchGpa = fGpa==="Any" || u.gpaMin <= Number(fGpa);
    const matchSat = fSat==="Any" || u.satMin === 0 || u.satMin <= Number(fSat);
    return matchSearch && matchRegion && matchCountry && matchField && matchPrice && matchIelts && matchGpa && matchSat;
  });

  const steps = [
    {icon:"🔍",title:t.step1,desc:t.step1d},{icon:"📋",title:t.step2,desc:t.step2d},
    {icon:"📤",title:t.step3,desc:t.step3d},{icon:"🎓",title:t.step4,desc:t.step4d},
    {icon:"✈️",title:t.step5,desc:t.step5d},
  ];

  const navItems = ["home","universities","schol","guide","recommend","chat","organizer","profile","refs"];

  return (
    <div data-theme={darkMode?"dark":"light"} style={{fontFamily:"'Manrope',sans-serif",background:"var(--beige)",color:"var(--text)",minHeight:"100vh",transition:"background .25s,color .25s"}}>
      <style>{CSS}</style>

      {/* NAV */}
      <nav style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 24px",borderBottom:"1px solid color-mix(in srgb,var(--text) 10%,transparent)",position:"sticky",top:0,background:"color-mix(in srgb,var(--white) 94%,transparent)",backdropFilter:"blur(16px)",zIndex:50,gap:8,flexWrap:"wrap"}}>
        <div style={{display:"flex",alignItems:"center",gap:7}}>
          <div style={{width:30,height:30,background:"linear-gradient(135deg,var(--blue),#2563eb)",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15}}>🎓</div>
          <span style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:20,color:"var(--text)"}}>UniPath</span>
        </div>
        <div style={{display:"flex",gap:16,flexWrap:"wrap"}}>
          {navItems.map(n=>(
            <span key={n} className={`nl${nav===n?" a":""}`} onClick={()=>setNav(n)}>
              {n==="chat"?"✦ "+t[`nav_${n}`]:n==="schol"?"🎓 "+t[`nav_${n}`]:n==="organizer"?(lang==="ru"?"Мой путь":lang==="kz"?"Менің жолым":"My path"):n==="profile"?(lang==="ru"?"Профиль":lang==="kz"?"Профиль":"Profile"):t[`nav_${n}`]}
            </span>
          ))}
        </div>
        <div style={{display:"flex",gap:5,alignItems:"center"}}>
          <button className="theme-btn" onClick={()=>setDarkMode(v=>!v)} aria-label="Toggle dark mode">{darkMode?"☀︎":"◐"}</button>
          {["en","ru","kz"].map(l=>(<button key={l} className={`lb${lang===l?" a":""}`} onClick={()=>setLang(l)}>{l.toUpperCase()}</button>))}
        </div>
      </nav>

      <main style={{maxWidth:1200,margin:"0 auto",padding:"0 20px"}}>

        {/* ── HOME ──────────────────────────────────────────────────────────── */}
        {nav==="home"&&(
          <div>
            <div className="hero-shell">
              <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"var(--mint-l)",border:"1px solid var(--mint-m)",borderRadius:50,padding:"5px 14px",marginBottom:18}}>
                <span>🇰🇿</span>
                <span style={{fontFamily:"'Nunito'",fontSize:12,fontWeight:700,color:"#3d9e90",letterSpacing:".07em"}}>Kazakhstan & CIS → World Universities</span>
              </div>
              <h1 style={{fontFamily:"'Cormorant Garamond'",fontSize:"clamp(34px,6.5vw,66px)",fontWeight:700,lineHeight:1.08,marginBottom:16,letterSpacing:"-.02em"}}>
                Find Your Perfect<br/>
                <span style={{background:"linear-gradient(135deg,var(--mint),var(--lav))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Global University</span>
              </h1>
              <p style={{fontFamily:"'Nunito'",fontSize:16,color:"var(--ts)",maxWidth:460,margin:"0 auto 28px",lineHeight:1.7}}>{t.tagline}</p>
              <div style={{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}}>
                <button className="bm" onClick={()=>setNav("universities")}>{t.hero_cta}</button>
                <button className="bo" onClick={()=>setNav("chat")}>{t.hero_cta2}</button>
              </div>
            </div>

            {/* Stats */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:42}}>
              {[["67+",t.stat1,"var(--mint)"],["30+",t.stat2,"var(--lav)"],["15",t.stat3,"var(--blue)"]].map(([num,label,clr])=>(
                <div key={label} style={{background:"var(--white)",borderRadius:16,padding:"18px",textAlign:"center",border:"1px solid rgba(45,49,66,.07)"}}>
                  <div style={{fontFamily:"'Cormorant Garamond'",fontSize:38,fontWeight:700,color:clr,lineHeight:1}}>{num}</div>
                  <div style={{fontFamily:"'Nunito'",fontSize:12,color:"var(--ts)",marginTop:3,fontWeight:600}}>{label}</div>
                </div>
              ))}
            </div>

            {/* Scholarships promo */}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:38}}>
              <div onClick={()=>setNav("chat")} style={{background:"linear-gradient(135deg,var(--mint),var(--lav))",borderRadius:18,padding:"18px 22px",cursor:"pointer",display:"flex",alignItems:"center",gap:14,transition:"transform .2s"}}
                onMouseEnter={e=>e.currentTarget.style.transform="scale(1.02)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
                <div style={{fontSize:32}}>🤖</div>
                <div>
                  <div style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:18,color:"white",marginBottom:2}}>{t.chatTitle}</div>
                  <div style={{fontFamily:"'Nunito'",fontSize:12,color:"rgba(255,255,255,.85)"}}>{t.chatSub}</div>
                </div>
              </div>
              <div onClick={()=>setNav("schol")} style={{background:"linear-gradient(135deg,#fbbf24,#f97316)",borderRadius:18,padding:"18px 22px",cursor:"pointer",display:"flex",alignItems:"center",gap:14,transition:"transform .2s"}}
                onMouseEnter={e=>e.currentTarget.style.transform="scale(1.02)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
                <div style={{fontSize:32}}>🎓</div>
                <div>
                  <div style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:18,color:"white",marginBottom:2}}>
                    {lang==="en"?"30+ Scholarships for CIS":lang==="ru"?"30+ Стипендий для СНГ":"ТМД-ға 30+ стипендия"}
                  </div>
                  <div style={{fontFamily:"'Nunito'",fontSize:12,color:"rgba(255,255,255,.85)"}}>
                    {lang==="en"?"Bolashak, Chevening, DAAD, Erasmus & more":lang==="ru"?"Болашак, Chevening, DAAD, Erasmus и другие":"Болашақ, Chevening, DAAD, Erasmus және т.б."}
                  </div>
                </div>
              </div>
            </div>
            <div style={{marginBottom:42}}>
              <div className="sl"><h2 style={{fontFamily:"'Cormorant Garamond'",fontSize:26,fontWeight:700,whiteSpace:"nowrap"}}>Fields of Study</h2></div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(148px,1fr))",gap:10}}>
                {FIELDS.map(f=>{const fc=FC[f];return(
                  <div key={f} onClick={()=>{setFField(f);setNav("universities");}}
                    style={{background:fc.bg,borderRadius:13,padding:"13px 12px",cursor:"pointer",transition:"all .2s",textAlign:"center",border:`1px solid ${fc.color}22`}}
                    onMouseEnter={e=>e.currentTarget.style.transform="scale(1.05)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
                    <div style={{fontSize:22,marginBottom:5}}>{fc.icon}</div>
                    <div style={{fontFamily:"'Nunito'",fontSize:12,fontWeight:700,color:fc.color,lineHeight:1.3}}>{f}</div>
                    <div style={{fontFamily:"'Nunito'",fontSize:10,color:"var(--tm)",marginTop:3}}>
                      {UNIVERSITIES.filter(u=>u.fields.includes(f)).length} unis
                    </div>
                  </div>
                );})}
              </div>
            </div>

            {/* Regions */}
            <div style={{marginBottom:42}}>
              <div className="sl"><h2 style={{fontFamily:"'Cormorant Garamond'",fontSize:26,fontWeight:700,whiteSpace:"nowrap"}}>Explore by Region</h2></div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(155px,1fr))",gap:10}}>
                {REGIONS.map(r=>{const rs=RS[r];const count=UNIVERSITIES.filter(u=>u.region===r).length;return(
                  <div key={r} onClick={()=>{setFR(r);setNav("universities");}}
                    style={{background:rs.bg,borderRadius:13,padding:"15px 12px",cursor:"pointer",transition:"all .2s",textAlign:"center",border:"1px solid rgba(45,49,66,.06)"}}
                    onMouseEnter={e=>e.currentTarget.style.transform="scale(1.04)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
                    <div style={{fontSize:23,marginBottom:6}}>{rs.ico}</div>
                    <div style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:13,color:"var(--text)"}}>{r}</div>
                    <div style={{fontFamily:"'Nunito'",fontSize:11,color:"var(--tm)",marginTop:2}}>{count} universities</div>
                  </div>
                );})}
              </div>
            </div>

            {/* Featured */}
            <div style={{marginBottom:50}}>
              <div className="sl"><h2 style={{fontFamily:"'Cormorant Garamond'",fontSize:26,fontWeight:700,whiteSpace:"nowrap"}}>Featured Universities</h2></div>
              <div className="g3">
                {UNIVERSITIES.filter(u=>[1,15,21,40,51,56].includes(u.id)).map(u=><UniCard key={u.id} u={u}/>)}
              </div>
              <div style={{textAlign:"center",marginTop:20}}>
                <button className="bo" onClick={()=>setNav("universities")}>View All {UNIVERSITIES.length} Universities →</button>
              </div>
            </div>
          </div>
        )}

        {/* ── UNIVERSITIES ──────────────────────────────────────────────────── */}
        {nav==="universities"&&(
          <div style={{padding:"30px 0"}}>
            <div className="sl"><h2 style={{fontFamily:"'Cormorant Garamond'",fontSize:28,fontWeight:700,whiteSpace:"nowrap"}}>{t.universities}</h2></div>
            <div style={{position:"relative",marginBottom:12}}>
              <span style={{position:"absolute",left:14,top:"50%",transform:"translateY(-50%)"}}>🔍</span>
              <input className="inf" style={{paddingLeft:38,fontSize:15}} placeholder={t.searchPlaceholder} value={search} onChange={e=>setSrch(e.target.value)}/>
            </div>
            <div className="fb">
              <span style={{fontFamily:"'Nunito'",fontSize:11,color:"var(--tm)",textTransform:"uppercase",letterSpacing:".1em",fontWeight:700}}>Filter:</span>
              <select className="sf" value={fR} onChange={e=>setFR(e.target.value)}>
                <option value="All">{t.allRegions}</option>
                {REGIONS.map(r=><option key={r}>{r}</option>)}
              </select>
              <select className="sf" value={fCountry} onChange={e=>setFCountry(e.target.value)}>
                <option value="All">All countries</option>
                {[...new Set(UNIVERSITIES.map(u=>u.country))].sort().map(c=><option key={c}>{c}</option>)}
              </select>
              <select className="sf" value={fField} onChange={e=>setFField(e.target.value)}>
                <option value="All">{t.allFields}</option>
                {FIELDS.map(f=><option key={f}>{f}</option>)}
              </select>
              <select className="sf" value={fIelts} onChange={e=>setFIelts(e.target.value)}><option value="Any">IELTS: any</option><option value="6">IELTS ≤ 6.0</option><option value="6.5">IELTS ≤ 6.5</option><option value="7">IELTS ≤ 7.0</option></select>
              <select className="sf" value={fGpa} onChange={e=>setFGpa(e.target.value)}><option value="Any">GPA: any</option><option value="3.5">GPA ≥ 3.5</option><option value="4">GPA ≥ 4.0</option><option value="4.5">GPA ≥ 4.5</option></select>
              <select className="sf" value={fSat} onChange={e=>setFSat(e.target.value)}><option value="Any">SAT: any</option><option value="1200">SAT ≤ 1200</option><option value="1400">SAT ≤ 1400</option><option value="1500">SAT ≤ 1500</option></select>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontFamily:"'Nunito'",fontSize:12,color:"var(--ts)",whiteSpace:"nowrap"}}>Max tuition:</span>
                <input type="range" min={0} max={60000} step={1000} value={fT} onChange={e=>setFT(+e.target.value)} style={{accentColor:"var(--mint)",width:90}}/>
                <span style={{fontFamily:"'Nunito'",fontWeight:700,color:"var(--mint)",fontSize:12,minWidth:62}}>{fT===0?t.free:`$${fT.toLocaleString()}`}</span>
              </div>
              {(fR!=="All"||fCountry!=="All"||fField!=="All"||fIelts!=="Any"||fGpa!=="Any"||fSat!=="Any"||fT<60000)&&(
                <button onClick={()=>{setFR("All");setFCountry("All");setFField("All");setFIelts("Any");setFGpa("Any");setFSat("Any");setFT(60000);setSrch("");}}
                  style={{background:"var(--lav-l)",border:"none",borderRadius:20,padding:"4px 12px",fontFamily:"'Nunito'",fontSize:12,fontWeight:700,color:"#7a62b8",cursor:"pointer"}}>
                  ✕ Clear
                </button>
              )}
            </div>
            <div style={{fontFamily:"'Nunito'",fontSize:13,color:"var(--tm)",marginBottom:16}}>
              {t.showing} <span style={{color:"var(--mint)",fontWeight:700}}>{filtered.length}</span> {t.results}
            </div>
            <div className="g3">{filtered.map(u=><UniCard key={u.id} u={u}/>)}</div>
          </div>
        )}

        {/* ── GUIDE ─────────────────────────────────────────────────────────── */}
        {nav==="guide"&&(
          <div style={{padding:"30px 0",maxWidth:680}}>
            <div className="sl"><h2 style={{fontFamily:"'Cormorant Garamond'",fontSize:28,fontWeight:700,whiteSpace:"nowrap"}}>{t.admissionTitle}</h2></div>
            <p style={{fontFamily:"'Nunito'",color:"var(--ts)",marginBottom:22,fontSize:14,lineHeight:1.7}}>{t.admissionSub}</p>
            {steps.map((s,i)=>{
              const bgs=["var(--mint-l)","var(--lav-l)","var(--blue-l)","var(--mint-l)","var(--lav-l)"];
              return(<div key={i} className="sc">
                <div style={{minWidth:42,height:42,background:bgs[i],borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",fontSize:19,flexShrink:0}}>{s.icon}</div>
                <div><div style={{fontFamily:"'Nunito'",fontSize:10,color:"var(--mint)",fontWeight:700,textTransform:"uppercase",letterSpacing:".1em",marginBottom:3}}>Step {i+1}</div>
                  <div style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:17,marginBottom:4,color:"var(--text)"}}>{s.title}</div>
                  <div style={{fontFamily:"'Nunito'",fontSize:13,color:"var(--ts)",lineHeight:1.65}}>{s.desc}</div></div>
              </div>);
            })}
            <div style={{marginTop:22,background:"linear-gradient(135deg,var(--mint-l),var(--lav-l))",border:"1.5px solid var(--mint-m)",borderRadius:16,padding:22}}>
              <div style={{fontSize:24,marginBottom:7}}>🏔️</div>
              <h3 style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:20,marginBottom:7,color:"var(--text)"}}>{t.bolashakTitle}</h3>
              <p style={{fontFamily:"'Nunito'",fontSize:13,color:"var(--ts)",lineHeight:1.7}}>{t.bolashakDesc}</p>
            </div>
          </div>
        )}

        {/* ── AI MATCHER ────────────────────────────────────────────────────── */}
        {nav==="recommend"&&(
          <div style={{padding:"30px 0",maxWidth:580}}>
            <div className="sl"><h2 style={{fontFamily:"'Cormorant Garamond'",fontSize:28,fontWeight:700,whiteSpace:"nowrap"}}>{t.recommendTitle}</h2></div>
            <p style={{fontFamily:"'Nunito'",color:"var(--ts)",marginBottom:20,fontSize:14,lineHeight:1.7}}>{t.recommendSub}</p>
            <div style={{background:"var(--white)",borderRadius:16,padding:20,border:"1px solid rgba(45,49,66,.08)",marginBottom:12}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
                {[[t.gpa,"gpa","e.g. 3.8"],[t.satScore,"sat","e.g. 1350 / 7.0"]].map(([lbl,k,ph])=>(
                  <div key={k}><label style={{fontFamily:"'Nunito'",fontSize:12,color:"var(--ts)",fontWeight:600,display:"block",marginBottom:5}}>{lbl}</label>
                    <input className="inf" placeholder={ph} value={rec[k]} onChange={e=>setRec(f=>({...f,[k]:e.target.value}))}/></div>
                ))}
              </div>
              <div style={{marginBottom:12}}><label style={{fontFamily:"'Nunito'",fontSize:12,color:"var(--ts)",fontWeight:600,display:"block",marginBottom:5}}>{t.budget}</label>
                <input className="inf" placeholder="e.g. 20000" value={rec.budget} onChange={e=>setRec(f=>({...f,budget:e.target.value}))}/></div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                {[[t.preferred,"region",REGIONS],[t.field,"field",FIELDS]].map(([lbl,k,opts])=>(
                  <div key={k}><label style={{fontFamily:"'Nunito'",fontSize:12,color:"var(--ts)",fontWeight:600,display:"block",marginBottom:5}}>{lbl}</label>
                    <select className="sf" style={{width:"100%"}} value={rec[k]} onChange={e=>setRec(f=>({...f,[k]:e.target.value}))}>
                      <option value="Any">{t.any}</option>{opts.map(o=><option key={o}>{o}</option>)}</select></div>
                ))}
              </div>
            </div>
            <button className="bm" style={{width:"100%",padding:12,fontSize:15}}
              onClick={()=>setRecRes(UNIVERSITIES.map(u=>({...u,score:scoreUni(u,rec)})).filter(u=>u.score>25).sort((a,b)=>b.score-a.score).slice(0,8))}>
              {t.getMatches}
            </button>
            {recRes&&(<div style={{marginTop:24}}>
              <h3 style={{fontFamily:"'Cormorant Garamond'",fontSize:21,fontWeight:700,marginBottom:14,color:"var(--text)"}}>{t.your} {t.matches}</h3>
              {recRes.length===0
                ?<div style={{fontFamily:"'Nunito'",color:"var(--tm)",textAlign:"center",padding:32}}>No matches — try adjusting criteria.</div>
                :recRes.map((u,i)=>(
                  <div key={u.id} style={{background:"var(--white)",borderRadius:12,overflow:"hidden",marginBottom:9,border:"1px solid rgba(45,49,66,.07)"}}>
                    <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px"}}>
                      <Logo u={u}/>
                      <div style={{flex:1}}>
                        <div style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:15,color:"var(--text)"}}>{u.name}</div>
                        <div style={{fontFamily:"'Nunito'",fontSize:11,color:"var(--ts)"}}>{u.flag} {u.country}</div>
                        <div style={{display:"flex",gap:3,flexWrap:"wrap",marginTop:3}}>
                          {u.fields.slice(0,2).map(f=>{const fc=FC[f];return(<span key={f} style={{background:fc.bg,color:fc.color,borderRadius:20,padding:"1px 6px",fontSize:9,fontWeight:700,fontFamily:"'Nunito'"}}>{fc.icon} {f}</span>);})}
                        </div>
                      </div>
                      {i===0&&<span style={{background:"var(--mint-l)",color:"#3d9e90",borderRadius:20,padding:"3px 9px",fontSize:11,fontWeight:700,fontFamily:"'Nunito'",flexShrink:0}}>⭐ {t.topMatch}</span>}
                    </div>
                    <div style={{padding:"0 12px 10px"}}>
                      <div style={{display:"flex",alignItems:"center",gap:9}}>
                        <div className="mb-bg" style={{flex:1}}><div className="mb-f" style={{width:`${u.score}%`}}/></div>
                        <span style={{fontFamily:"'Nunito'",fontWeight:700,fontSize:13,color:"var(--mint)",minWidth:34}}>{u.score}%</span></div>
                      <div style={{fontFamily:"'Nunito'",fontSize:11,color:"var(--tm)",marginTop:6,display:"flex",gap:12,flexWrap:"wrap"}}>
                        <span>{t.tuition}: {u.tuition===0?t.free:`$${u.tuition.toLocaleString()}`}</span>
                        <span>{t.deadline}: {u.deadline}</span>
                        {u.ranking>0&&<span>#{u.ranking} QS</span>}
                      </div>
                    </div>
                  </div>
                ))}
            </div>)}
          </div>
        )}

        {/* ── AI CHAT ───────────────────────────────────────────────────────── */}
        {nav==="chat"&&(
          <div style={{padding:"24px 0"}}>
            <div className="sl"><h2 style={{fontFamily:"'Cormorant Garamond'",fontSize:28,fontWeight:700,whiteSpace:"nowrap"}}>{t.chatTitle}</h2></div>
            <div style={{marginBottom:12}}>
              <div style={{fontFamily:"'Nunito'",fontSize:11,color:"var(--tm)",fontWeight:600,textTransform:"uppercase",letterSpacing:".08em",marginBottom:7}}>{t.suggestTitle}</div>
              <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                {[t.suggest1,t.suggest2,t.suggest3,t.suggest4].map((q,i)=>(
                  <button key={i} className="chip" onClick={()=>sendMsg(q)} disabled={loading}>{q}</button>
                ))}
              </div>
            </div>
            <div className="chat-wrap">
              <div className="chat-header">
                <div style={{width:40,height:40,background:"linear-gradient(135deg,var(--mint),var(--lav))",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>🤖</div>
                <div>
                  <div style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:17,color:"var(--text)"}}>{t.chatTitle}</div>
                  <div style={{fontFamily:"'Nunito'",fontSize:11,color:"var(--ts)",display:"flex",alignItems:"center",gap:5}}>
                    <span style={{width:6,height:6,background:"#4ade80",borderRadius:"50%",display:"inline-block"}}></span>
                    UniPath AI · OpenAI · 67 universities · 15 fields
                  </div>
                </div>
                <button onClick={()=>setMsgs([{r:"a",c:t.chatWelcome}])} style={{marginLeft:"auto",background:"transparent",border:"1px solid rgba(45,49,66,.14)",borderRadius:20,padding:"4px 11px",fontFamily:"'Nunito'",fontSize:11,color:"var(--ts)",cursor:"pointer"}}>
                  🗑 {t.chatClear}
                </button>
              </div>
              <div className="chat-msgs">
                {msgs.map((m,i)=>(<div key={i} className={m.r==="u"?"msg-u":"msg-a"}>{m.c}</div>))}
                {loading&&(<div className="msg-a" style={{display:"flex",alignItems:"center",gap:5}}>
                  <div className="dot"/><div className="dot"/><div className="dot"/>
                  <span style={{fontFamily:"'Nunito'",fontSize:12,color:"var(--tm)",marginLeft:4}}>{t.chatThinking}</span>
                </div>)}
                <div ref={endRef}/>
              </div>
              <div className="chat-inp">
                <textarea className="chat-ta" placeholder={t.chatPlaceholder} value={input}
                  onChange={e=>setInput(e.target.value)}
                  onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMsg(input);}}}
                  rows={1} disabled={loading}/>
                <button className="bm" style={{padding:"9px 16px",fontSize:13,flexShrink:0}} onClick={()=>sendMsg(input)} disabled={loading||!input.trim()}>{t.chatSend} ↑</button>
              </div>
            </div>
            <div style={{fontFamily:"'Nunito'",fontSize:10,color:"var(--tm)",textAlign:"center",marginTop:7}}>Enter — send · Shift+Enter — new line</div>
          </div>
        )}

        {/* ── MY PATH / APPLICATION ORGANIZER ─────────────────────────────── */}
        {nav==="organizer"&&(
          <div style={{padding:"30px 0",maxWidth:980}}>
            <div style={{display:"flex",justifyContent:"space-between",gap:16,alignItems:"end",marginBottom:22,flexWrap:"wrap"}}>
              <div>
                <div style={{fontFamily:"'Manrope'",fontSize:11,fontWeight:800,color:"var(--mint)",letterSpacing:".12em",textTransform:"uppercase",marginBottom:8}}>Application organizer</div>
                <h2 style={{fontFamily:"'Plus Jakarta Sans'",fontSize:30,fontWeight:800,color:"var(--blue)"}}>{lang==="ru"?"Мой путь поступления":lang==="kz"?"Менің қабылдау жолым":"My admissions path"}</h2>
                <p style={{fontFamily:"'Manrope'",fontSize:13,color:"var(--ts)",marginTop:7}}>{lang==="ru"?"Сохраняйте вузы и отмечайте прогресс по каждой заявке.":lang==="kz"?"Университеттерді сақтап, әр өтінімнің барысын бақылаңыз.":"Save universities and follow each application from shortlist to offer."}</p>
              </div>
              <button className="bm" onClick={()=>setNav("universities")}>{lang==="ru"?"Найти вузы":"Explore universities"}</button>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(140px,1fr))",gap:12,marginBottom:22}}>
              {[[savedIds.length,"Saved"],[savedIds.filter(id=>uniStatus[id]==="Applied").length,"Applied"],[savedIds.filter(id=>uniStatus[id]==="Offer").length,"Offers"]].map(([value,label])=><div className="workspace-card" key={label}><div style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:28,color:"var(--blue)"}}>{value}</div><div style={{fontFamily:"'Manrope'",fontSize:11,color:"var(--tm)",fontWeight:700,textTransform:"uppercase",letterSpacing:".08em"}}>{label}</div></div>)}
            </div>
            {!savedIds.length ? <div className="workspace-card" style={{textAlign:"center",padding:"48px 24px"}}><div style={{fontSize:38,marginBottom:12}}>🧭</div><div style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:19,color:"var(--blue)",marginBottom:8}}>{lang==="ru"?"Ваш список пока пуст":"Your shortlist is waiting"}</div><p style={{fontFamily:"'Manrope'",fontSize:13,color:"var(--ts)",marginBottom:18}}>{lang==="ru"?"Откройте каталог и сохраните первые подходящие вузы.":"Open the university catalogue and save the options you want to compare."}</p><button className="bm" onClick={()=>setNav("universities")}>Explore universities</button></div> :
              <div style={{display:"grid",gap:12}}>{UNIVERSITIES.filter(u=>savedIds.includes(u.id)).map(u=><div className="workspace-card" key={u.id} style={{display:"flex",alignItems:"center",gap:14,flexWrap:"wrap"}}><Logo u={u}/><div style={{flex:"1 1 220px"}}><div style={{fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:15,color:"var(--blue)"}}>{u.name}</div><div style={{fontFamily:"'Manrope'",fontSize:12,color:"var(--ts)",marginTop:3}}>{u.flag} {u.country} · {u.deadline} deadline · {u.tuition===0?"Free":`$${u.tuition.toLocaleString()}`}</div></div><select className="status-select" value={uniStatus[u.id]||"Shortlisted"} onChange={e=>setUniStatus(s=>({...s,[u.id]:e.target.value}))}><option>Shortlisted</option><option>Researching</option><option>Preparing</option><option>Applied</option><option>Interview</option><option>Offer</option></select><button className="bo" style={{padding:"7px 11px",fontSize:11}} onClick={()=>toggleSaved(u.id)}>Remove</button></div>)}</div>}
          </div>
        )}

        {/* ── PROFILE ─────────────────────────────────────────────────────── */}
        {nav==="profile"&&(
          <div style={{padding:"30px 0",maxWidth:780}}>
            <div style={{fontFamily:"'Manrope'",fontSize:11,fontWeight:800,color:"var(--mint)",letterSpacing:".12em",textTransform:"uppercase",marginBottom:8}}>Student space</div>
            <h2 style={{fontFamily:"'Plus Jakarta Sans'",fontSize:30,fontWeight:800,color:"var(--blue)",marginBottom:20}}>{lang==="ru"?"Ваш профиль":lang==="kz"?"Сіздің профиліңіз":"Your profile"}</h2>
            <div className="workspace-card" style={{display:"grid",gridTemplateColumns:"120px 1fr",gap:24,alignItems:"start"}}>
              <div style={{width:88,height:88,borderRadius:24,background:"linear-gradient(135deg,var(--blue),#2563eb)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Plus Jakarta Sans'",fontWeight:800,fontSize:30,color:"white"}}>{(profile.name||"U").slice(0,1).toUpperCase()}</div>
              <div><div style={{fontFamily:"'Plus Jakarta Sans'",fontSize:18,fontWeight:800,color:"var(--blue)",marginBottom:4}}>{profile.name||"Future global student"}</div><div style={{fontFamily:"'Manrope'",fontSize:12,color:"var(--ts)",marginBottom:18}}>{profile.country||"Kazakhstan"} · {savedIds.length} saved universities</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:12}}>
                  {[["name",lang==="ru"?"Имя":"Name","e.g. Amina"],["country",lang==="ru"?"Страна":"Country","Kazakhstan"],["grade",lang==="ru"?"Класс / уровень":"Grade / level","Grade 11"],["gpa","GPA","4.6"]].map(([key,label,placeholder])=><label key={key} style={{fontFamily:"'Manrope'",fontSize:11,fontWeight:800,color:"var(--ts)"}}>{label}<input className="inf" style={{marginTop:5}} value={profile[key]||""} placeholder={placeholder} onChange={e=>setProfile(p=>({...p,[key]:e.target.value}))}/></label>)}
                </div>
                <div style={{marginTop:17,padding:"11px 13px",borderRadius:10,background:"var(--lav-l)",fontFamily:"'Manrope'",fontSize:11,color:"var(--ts)",lineHeight:1.6}}>✓ {lang==="ru"?"Профиль и список сохраняются в этом браузере. Аккаунт с входом и синхронизацией можно подключить следующим этапом через Supabase или Firebase.":"Your profile and shortlist are saved in this browser. A sign-in account with cloud sync can be connected next using Supabase or Firebase."}</div>
              </div>
            </div>
          </div>
        )}

        {/* ── SCHOLARSHIPS ──────────────────────────────────────────────────── */}
        {nav==="schol"&&(
          <div style={{padding:"30px 0"}}>
            <div className="sl">
              <h2 style={{fontFamily:"'Cormorant Garamond'",fontSize:28,fontWeight:700,whiteSpace:"nowrap"}}>
                {lang==="en"?"Scholarships for CIS Students":lang==="ru"?"Стипендии для студентов СНГ":"ТМД студенттеріне арналған стипендиялар"}
              </h2>
            </div>

            {/* Hero info banner */}
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:12,marginBottom:28}}>
              {[
                ["30+",lang==="en"?"Scholarships listed":lang==="ru"?"Стипендий в базе":"Стипендия тізімде","var(--mint)","🎓"],
                ["12",lang==="en"?"CIS countries covered":lang==="ru"?"Стран СНГ охвачено":"ТМД елдері қамтылды","var(--lav)","🌍"],
                ["80%",lang==="en"?"Fully funded programs":lang==="ru"?"Полностью оплачиваемых":"Толық қаржыландырылған","var(--blue)","💰"],
                ["Annual",lang==="en"?"Deadlines Feb–Nov":lang==="ru"?"Дедлайны фев–ноя":"Мерзімі ақп–қар","#e0a87c","📅"],
              ].map(([num,label,clr,ico])=>(
                <div key={label} style={{background:"var(--white)",borderRadius:14,padding:"16px",textAlign:"center",border:"1px solid rgba(45,49,66,.07)"}}>
                  <div style={{fontSize:22,marginBottom:4}}>{ico}</div>
                  <div style={{fontFamily:"'Cormorant Garamond'",fontSize:32,fontWeight:700,color:clr,lineHeight:1}}>{num}</div>
                  <div style={{fontFamily:"'Nunito'",fontSize:12,color:"var(--ts)",marginTop:2,fontWeight:600}}>{label}</div>
                </div>
              ))}
            </div>

            {/* ── SCHOLARSHIP MATCHER ─────────────────────────────────────────── */}
            <div style={{background:"linear-gradient(135deg,var(--mint-l),var(--lav-l))",borderRadius:18,padding:"22px 24px",marginBottom:28,border:"1px solid var(--mint-m)"}}>
              <div style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:22,color:"var(--text)",marginBottom:4}}>
                🎯 {lang==="en"?"Find Your Scholarship":lang==="ru"?"Найти стипендию":"Стипендияңызды табыңыз"}
              </div>
              <div style={{fontFamily:"'Nunito'",fontSize:13,color:"var(--ts)",marginBottom:18,lineHeight:1.6}}>
                {lang==="en"?"Tell us where you're from and what you need — we'll match you with the best scholarships."
                :lang==="ru"?"Укажите вашу страну и требования — подберём лучшие стипендии."
                :"Еліңіз бен талаптарыңызды көрсетіңіз — үздік стипендиялар ұсынамыз."}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:12,marginBottom:16}}>
                {[
                  [lang==="en"?"Your Country":lang==="ru"?"Ваша страна":"Еліңіз","country",
                    [["Any",lang==="en"?"Any CIS country":lang==="ru"?"Любая страна СНГ":"Кез келген ел"],...CIS_COUNTRIES.map(c=>[c.code,c.name])]],
                  [lang==="en"?"Study Level":lang==="ru"?"Уровень":"Деңгей","level",
                    [["Any",lang==="en"?"Any level":lang==="ru"?"Любой":"Кез келген"],["Bachelor's","Bachelor's"],["Master's","Master's"],["PhD","PhD"],["Research/Internship",lang==="en"?"Research/Intern":lang==="ru"?"Исследование":"Зерттеу"]]],
                  [lang==="en"?"Funding Type":lang==="ru"?"Тип финансирования":"Қаржыландыру","funded",
                    [["any",lang==="en"?"All types":lang==="ru"?"Все типы":"Барлық"],["fully",lang==="en"?"Fully funded only":lang==="ru"?"Только полные":"Толық ғана"]]],
                ].map(([lbl,k,opts])=>(
                  <div key={k}>
                    <label style={{fontFamily:"'Nunito'",fontSize:12,color:"var(--ts)",fontWeight:600,display:"block",marginBottom:5}}>{lbl}</label>
                    <select className="sf" style={{width:"100%"}} value={scholFilter[k]} onChange={e=>setScholFilter(f=>({...f,[k]:e.target.value}))}>
                      {opts.map(([val,label])=><option key={val} value={val}>{label}</option>)}
                    </select>
                  </div>
                ))}
              </div>
              <button className="bm" style={{width:"100%",padding:12,fontSize:14}}
                onClick={()=>{
                  const results = SCHOLARSHIPS
                    .map(s=>({...s,score:scoreScholarship(s,scholFilter)}))
                    .filter(s=>s.score>0)
                    .sort((a,b)=>b.score-a.score);
                  setScholRes(results);
                }}>
                🎯 {lang==="en"?"Match Me to Scholarships":lang==="ru"?"Подобрать стипендии":"Стипендиялар табу"}
              </button>

              {/* Matcher results */}
              {scholRes&&(
                <div style={{marginTop:20}}>
                  <div style={{fontFamily:"'Nunito'",fontSize:13,color:"var(--ts)",marginBottom:12,fontWeight:600}}>
                    {scholRes.length} {lang==="en"?"scholarships match your profile":lang==="ru"?"стипендий подходят вашему профилю":"стипендия профиліңізге сәйкес келеді"}:
                  </div>
                  {scholRes.map((s,i)=>(
                    <div key={s.id} style={{background:"var(--white)",borderRadius:12,padding:"14px 16px",marginBottom:10,border:"1px solid rgba(45,49,66,.07)",boxShadow:"0 2px 8px rgba(45,49,66,.05)"}}>
                      <div style={{display:"flex",alignItems:"flex-start",gap:12,marginBottom:8}}>
                        <div style={{fontSize:26,flexShrink:0}}>{s.icon}</div>
                        <div style={{flex:1}}>
                          <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:3}}>
                            <span style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:16,color:"var(--text)"}}>{s.name}</span>
                            <span style={{background:s.typeBg,color:s.typeColor,borderRadius:20,padding:"2px 8px",fontSize:10,fontWeight:700,fontFamily:"'Nunito'"}}>{s.type}</span>
                            {i===0&&<span style={{background:"var(--mint-l)",color:"#3d9e90",borderRadius:20,padding:"2px 8px",fontSize:10,fontWeight:700,fontFamily:"'Nunito'"}}>⭐ Best Match</span>}
                          </div>
                          <div style={{fontFamily:"'Nunito'",fontSize:12,color:"var(--ts)"}}>{s.flag} {s.org} · {s.country}</div>
                        </div>
                        <div style={{flexShrink:0,textAlign:"right"}}>
                          <div style={{fontFamily:"'Nunito'",fontWeight:700,fontSize:16,color:"var(--mint)"}}>{s.score}%</div>
                          <div style={{display:"flex",gap:2}}>{Array.from({length:5}).map((_,j)=><span key={j} style={{color:j<s.stars?"#fbbf24":"var(--tm)",fontSize:11}}>★</span>)}</div>
                        </div>
                      </div>
                      <div style={{fontFamily:"'Nunito'",fontSize:12,color:"var(--ts)",lineHeight:1.65,marginBottom:8}}>{s.desc}</div>
                      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:8}}>
                        {s.levels.map(l=><span key={l} style={{background:"var(--blue-l)",color:"#4a88c0",borderRadius:20,padding:"2px 8px",fontSize:10,fontWeight:700,fontFamily:"'Nunito'"}}>{l}</span>)}
                      </div>
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:8}}>
                        {[
                          ["💰",lang==="en"?"Amount":lang==="ru"?"Размер":"Мөлшері",s.amount],
                          ["📅",lang==="en"?"Deadline":lang==="ru"?"Дедлайн":"Мерзімі",s.deadline],
                        ].map(([ico,k,v])=>(
                          <div key={k} style={{background:"var(--grey-l)",borderRadius:8,padding:"6px 9px"}}>
                            <div style={{fontFamily:"'Nunito'",fontSize:10,color:"var(--tm)"}}>{ico} {k}</div>
                            <div style={{fontFamily:"'Nunito'",fontSize:11,fontWeight:600,color:"var(--text)",marginTop:1}}>{v}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{background:"#fffbf0",borderRadius:8,padding:"7px 10px",marginBottom:8,borderLeft:"3px solid #fbbf24"}}>
                        <span style={{fontFamily:"'Nunito'",fontSize:11,color:"#92620a",fontWeight:700}}>💡 Tip: </span>
                        <span style={{fontFamily:"'Nunito'",fontSize:11,color:"var(--ts)"}}>{s.tips}</span>
                      </div>
                      <a href={s.link} target="_blank" rel="noopener noreferrer"
                        style={{display:"inline-block",background:"var(--mint)",color:"white",borderRadius:20,padding:"6px 14px",fontFamily:"'Nunito'",fontSize:12,fontWeight:700,textDecoration:"none"}}>
                        {lang==="en"?"Apply / Official Website →":lang==="ru"?"Подать заявку →":"Өтінім беру →"}
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ── ALL SCHOLARSHIPS CATALOG ──────────────────────────────────── */}
            <div className="sl">
              <h3 style={{fontFamily:"'Cormorant Garamond'",fontSize:22,fontWeight:700,whiteSpace:"nowrap"}}>
                {lang==="en"?"All Scholarships":lang==="ru"?"Все стипендии":"Барлық стипендиялар"}
              </h3>
            </div>

            {/* Group by type */}
            {[
              ["Fully Funded","💰",lang==="en"?"Fully Funded — covers everything":lang==="ru"?"Полностью оплачиваемые":"Толық қаржыландырылған"],
              ["50% Grant / 50% Loan","🤝",lang==="en"?"Partial / Loan-grant mix":lang==="ru"?"Частичные / Гранты+займы":"Ішінара"],
              ["Need-based (up to 100%)","🏫",lang==="en"?"Need-based University Aid":lang==="ru"?"Адресная университетская помощь":"Университет гранттары"],
              ["Partial (covers living + insurance)","📋",lang==="en"?"Partial (living costs covered)":lang==="ru"?"Частичные (покрывают проживание)":"Ішінара (тұрмыс шығыны)"],
            ].map(([typeKey,ico,label])=>{
              const group = SCHOLARSHIPS.filter(s=>s.type===typeKey);
              if(!group.length) return null;
              return(
                <div key={typeKey} style={{marginBottom:32}}>
                  <div style={{fontFamily:"'Nunito'",fontSize:12,fontWeight:700,color:"var(--tm)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:14}}>
                    {ico} {label} ({group.length})
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(340px,1fr))",gap:16}}>
                    {group.map(s=>(
                      <div key={s.id} style={{background:"var(--white)",borderRadius:16,padding:"18px",border:"1px solid rgba(45,49,66,.07)",transition:"all .2s",cursor:"default"}}
                        onMouseEnter={e=>e.currentTarget.style.boxShadow="0 8px 28px rgba(45,49,66,.1)"}
                        onMouseLeave={e=>e.currentTarget.style.boxShadow="none"}>
                        {/* Header */}
                        <div style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:10}}>
                          <div style={{fontSize:28,flexShrink:0,lineHeight:1}}>{s.icon}</div>
                          <div style={{flex:1}}>
                            <div style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:17,color:"var(--text)",lineHeight:1.3,marginBottom:3}}>{s.name}</div>
                            <div style={{fontFamily:"'Nunito'",fontSize:12,color:"var(--ts)"}}>{s.flag} {s.org}</div>
                            <div style={{fontFamily:"'Nunito'",fontSize:11,color:"var(--tm)",marginTop:1}}>{s.country}</div>
                          </div>
                          <div style={{flexShrink:0,textAlign:"right"}}>
                            <span style={{background:s.typeBg,color:s.typeColor,borderRadius:20,padding:"2px 9px",fontSize:10,fontWeight:700,fontFamily:"'Nunito'",display:"block",marginBottom:4}}>{s.type}</span>
                            <div style={{display:"flex",gap:1,justifyContent:"flex-end"}}>{Array.from({length:5}).map((_,j)=><span key={j} style={{color:j<s.stars?"#fbbf24":"var(--tm)",fontSize:11}}>★</span>)}</div>
                          </div>
                        </div>

                        {/* Study levels */}
                        <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:10}}>
                          {s.levels.map(l=><span key={l} style={{background:"var(--blue-l)",color:"#4a88c0",borderRadius:20,padding:"2px 8px",fontSize:10,fontWeight:700,fontFamily:"'Nunito'"}}>{l}</span>)}
                          <span style={{background:"var(--grey-l)",color:"var(--ts)",borderRadius:20,padding:"2px 8px",fontSize:10,fontFamily:"'Nunito'"}}>
                            {s.cis.length>=12?"All CIS":s.cis.join(", ")}
                          </span>
                        </div>

                        {/* Description */}
                        <div style={{fontFamily:"'Nunito'",fontSize:12,color:"var(--ts)",lineHeight:1.65,marginBottom:12}}>{s.desc}</div>

                        {/* Key facts grid */}
                        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:10}}>
                          {[["💰",lang==="en"?"Amount":lang==="ru"?"Размер":"Мөлшер",s.amount],
                            ["📅",lang==="en"?"Deadline":lang==="ru"?"Дедлайн":"Мерзім",s.deadline],
                            ["⏱",lang==="en"?"Duration":lang==="ru"?"Длительность":"Ұзақтық",s.duration],
                          ].map(([ico2,k,v])=>(
                            <div key={k} style={{background:"var(--grey-l)",borderRadius:8,padding:"6px 9px"}}>
                              <div style={{fontFamily:"'Nunito'",fontSize:10,color:"var(--tm)"}}>{ico2} {k}</div>
                              <div style={{fontFamily:"'Nunito'",fontSize:11,fontWeight:600,color:"var(--text)",marginTop:1,lineHeight:1.4}}>{v}</div>
                            </div>
                          ))}
                          {/* Eligibility preview */}
                          <div style={{background:"var(--grey-l)",borderRadius:8,padding:"6px 9px"}}>
                            <div style={{fontFamily:"'Nunito'",fontSize:10,color:"var(--tm)"}}>✅ {lang==="en"?"Key req.":lang==="ru"?"Гл. требов.":"Негізгі"}</div>
                            <div style={{fontFamily:"'Nunito'",fontSize:10,color:"var(--text)",marginTop:1,lineHeight:1.4}}>{s.eligibility[0]}</div>
                          </div>
                        </div>

                        {/* Pro tip */}
                        <div style={{background:"#fffbf0",borderRadius:8,padding:"7px 10px",marginBottom:12,borderLeft:"3px solid #fbbf24"}}>
                          <span style={{fontFamily:"'Nunito'",fontSize:11,color:"#92620a",fontWeight:700}}>💡 </span>
                          <span style={{fontFamily:"'Nunito'",fontSize:11,color:"var(--ts)"}}>{s.tips}</span>
                        </div>

                        {/* Full eligibility */}
                        <details style={{marginBottom:12}}>
                          <summary style={{fontFamily:"'Nunito'",fontSize:12,fontWeight:600,color:"var(--mint)",cursor:"pointer",marginBottom:6}}>
                            {lang==="en"?"Full eligibility requirements":lang==="ru"?"Полные требования":"Толық талаптар"}
                          </summary>
                          <ul style={{paddingLeft:16,marginTop:6}}>
                            {s.eligibility.map((req,i)=>(
                              <li key={i} style={{fontFamily:"'Nunito'",fontSize:11,color:"var(--ts)",lineHeight:1.7}}>{req}</li>
                            ))}
                          </ul>
                        </details>

                        <a href={s.link} target="_blank" rel="noopener noreferrer"
                          style={{display:"inline-flex",alignItems:"center",gap:6,background:"var(--mint)",color:"white",borderRadius:20,padding:"7px 16px",fontFamily:"'Nunito'",fontSize:12,fontWeight:700,textDecoration:"none",transition:"background .2s"}}
                          onMouseEnter={e=>e.currentTarget.style.background="#68bfb0"}
                          onMouseLeave={e=>e.currentTarget.style.background="var(--mint)"}>
                          🌐 {lang==="en"?"Official Website →":lang==="ru"?"Официальный сайт →":"Ресми сайт →"}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Bottom tip box */}
            <div style={{background:"linear-gradient(135deg,var(--lav-l),var(--blue-l))",borderRadius:16,padding:"20px 22px",marginTop:16,border:"1px solid var(--lav-m)"}}>
              <div style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:19,color:"var(--text)",marginBottom:10}}>
                📋 {lang==="en"?"Application Strategy Tips":lang==="ru"?"Советы по стратегии подачи":"Өтінім стратегиясы"}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:10}}>
                {[
                  ["1️⃣",lang==="en"?"Apply to 5–7 scholarships":lang==="ru"?"Подавайтесь на 5–7 стипендий":"5–7 стипендияға өтінім беріңіз",lang==="en"?"Don't put all eggs in one basket":lang==="ru"?"Не ставьте на одну карту":"Бір себетке бәрін салмаңыз"],
                  ["2️⃣",lang==="en"?"Start 12 months early":lang==="ru"?"Начинайте за 12 месяцев":"12 ай бұрын бастаңыз",lang==="en"?"IELTS, references, transcripts take time":lang==="ru"?"IELTS, рекомендации, транскрипты требуют времени":"IELTS, ұсыным хаттар, транскрипттер уақыт алады"],
                  ["3️⃣",lang==="en"?"Tailor each essay":lang==="ru"?"Адаптируйте каждое эссе":"Әр эссені бейімдеңіз",lang==="en"?"Generic essays fail. Be specific about your goals":lang==="ru"?"Шаблонные эссе не работают. Будьте конкретны":"Жалпы эсселер өтпейді. Нақты болыңыз"],
                  ["4️⃣",lang==="en"?"Get strong references":lang==="ru"?"Получите сильные рекомендации":"Күшті ұсыным хаттар алыңыз",lang==="en"?"Professors who know you well beat famous names":lang==="ru"?"Профессора, знающие вас, важнее знаменитых имён":"Сізді жақсы білетін профессорлар маңыздырақ"],
                ].map(([num,title,sub])=>(
                  <div key={num} style={{background:"rgba(255,255,255,.7)",borderRadius:10,padding:"12px 14px"}}>
                    <div style={{fontSize:18,marginBottom:4}}>{num}</div>
                    <div style={{fontFamily:"'Nunito'",fontSize:13,fontWeight:700,color:"var(--text)",marginBottom:2}}>{title}</div>
                    <div style={{fontFamily:"'Nunito'",fontSize:11,color:"var(--ts)",lineHeight:1.5}}>{sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── REFERENCES ────────────────────────────────────────────────────── */}
        {nav==="refs"&&(
          <div style={{padding:"30px 0",maxWidth:820}}>
            <div className="sl"><h2 style={{fontFamily:"'Cormorant Garamond'",fontSize:28,fontWeight:700,whiteSpace:"nowrap"}}>{t.refsTitle}</h2></div>
            <div style={{background:"var(--mint-l)",border:"1px solid var(--mint-m)",borderRadius:12,padding:"12px 16px",marginBottom:20}}>
              <p style={{fontFamily:"'Nunito'",fontSize:13,color:"var(--ts)",lineHeight:1.7}}>{t.refsSub}</p>
            </div>
            {[...new Set(UNIVERSITIES.map(u=>u.mediaKey))].map(k=>{
              const m=MEDIA[k]; const u=UNIVERSITIES.find(x=>x.mediaKey===k);
              if(!m||!u) return null;
              return(<div key={k} style={{marginBottom:14}}>
                <div style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,fontSize:14,color:"var(--text)",marginBottom:4,display:"flex",alignItems:"center",gap:7}}><Logo u={u}/>{u.name}</div>
                {m.campusLic&&<div className="apa-ref"><strong>Campus photo:</strong> {u.name} campus [Photograph]. Wikimedia Commons. Licence: {m.campusLic}</div>}
              </div>);
            })}
            <div style={{marginTop:24,padding:"14px 16px",background:"var(--lav-l)",borderRadius:12,border:"1px solid var(--lav-m)"}}>
              <p style={{fontFamily:"'Nunito'",fontSize:13,color:"var(--ts)",lineHeight:1.7}}>
                <strong>General reference:</strong><br/>
                Wikimedia Foundation. (2024). <em>Wikimedia Commons.</em> https://commons.wikimedia.org
              </p>
            </div>
          </div>
        )}
      </main>

      <footer style={{marginTop:50,borderTop:"1px solid rgba(45,49,66,.08)",padding:"18px 24px",textAlign:"center",fontFamily:"'Nunito'",fontSize:12,color:"var(--tm)"}}>
        <span style={{fontFamily:"'Cormorant Garamond'",fontWeight:700,color:"var(--text)",fontSize:14}}>UniPath</span>
        <span style={{margin:"0 7px"}}>·</span>
        {lang==="en"?"Empowering students from Kazakhstan & CIS to access world-class education across 15 fields"
          :lang==="ru"?"Помогаем студентам из Казахстана и СНГ поступить в лучшие университеты по 15 направлениям"
          :"Қазақстан мен ТМД студенттеріне 15 мамандық бойынша үздік білімге қол жеткізуде көмектесеміз"}
        <span style={{margin:"0 7px"}}>·</span>
        <span style={{cursor:"pointer",color:"var(--mint)"}} onClick={()=>setNav("refs")}>Image References</span>
      </footer>
    </div>
  );
}
