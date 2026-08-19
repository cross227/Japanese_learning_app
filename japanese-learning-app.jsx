import React, { useState, useMemo, useEffect, useRef } from "react";

/* =========================================================================
   DATA
   ========================================================================= */

// Vocabulary bank sourced from the public JLPT N5/N4/N3 word lists
// (elzup/jlpt-word-list, MIT licensed), romanized with a Hepburn converter.
// Vocabulary bank sourced from the public JLPT N5/N4/N3 word lists
// (elzup/jlpt-word-list, MIT licensed), romanized with a Hepburn converter.
const VOCAB = [
  ["ああ","Aa","Ah!, Oh!","N5"],
  ["会う","Au","to meet, to see","N5"],
  ["青","Ao","blue","N5"],
  ["青い","Aoi","blue","N5"],
  ["赤","Aka","red","N5"],
  ["赤い","Akai","red","N5"],
  ["明るい","Akarui","bright (in reference to personality or weather); cheerful","N5"],
  ["秋","Aki","fall (season)","N5"],
  ["開く","Aku","to open, to become open","N5"],
  ["開ける","Akeru","to open (v.t.)","N5"],
  ["上げる","Ageru","to raise, to lift","N5"],
  ["朝","Asa","morning","N5"],
  ["朝御飯","Asagohan","breakfast","N5"],
  ["明後日","Asatte","day after tomorrow","N5"],
  ["足","Ashi","foot; leg","N5"],
  ["明日","Ashita","tomorrow","N5"],
  ["あそこ","Asoko","there, over there, that place","N5"],
  ["遊ぶ","Asobu","to play; to spend time pleasantly; to hang out","N5"],
  ["暖かい","Atatakai","warm","N5"],
  ["頭","Atama","head","N5"],
  ["新しい","Atarashii","new","N5"],
  ["あちら","Achira","this way (polite)","N5"],
  ["暑い","Atsui","hot (in reference to weather), warm","N5"],
  ["熱い","Atsui","hot (objects)","N5"],
  ["厚い","Atsui","kind, warm(hearted), thick, deep","N5"],
  ["あっち","Atchi","over there","N5"],
  ["後","Ato","afterwards (later); in the future; the rest; since then","N5"],
  ["あなた","Anata","you","N5"],
  ["兄","Ani","(my) older brother (humble)","N5"],
  ["姉","Ane","(my) older sister (humble)","N5"],
  ["アパート","Apaato","apartment (abbr.)","N5"],
  ["あの","Ano","that over there; like that, that way; um...","N5"],
  ["浴びる","Abiru","to bathe, to shower","N5"],
  ["危ない","Abunai","dangerous, critical","N5"],
  ["甘い","Amai","generous, sweet","N5"],
  ["余り","Amari","not very; surplus","N5"],
  ["雨","Ame","rain","N5"],
  ["飴","Ame","(hard) candy","N5"],
  ["洗う","Arau","to wash","N5"],
  ["在る","Aru","to be, to have","N5"],
  ["有る","Aru","to be, to have","N5"],
  ["歩く","Aruku","to walk","N5"],
  ["あれ","Are","that one (over there)","N5"],
  ["いい","Ii; yoi","good","N5"],
  ["いいえ","Iie","no, not at all","N5"],
  ["言う","Iu","to say","N5"],
  ["家","Ie","house, home","N5"],
  ["いかが","Ikaga","how, in what way","N5"],
  ["行く","Iku; yuku","to go","N5"],
  ["いくつ","Ikutsu","how many, how old","N5"],
  ["いくら","Ikura","how much, how many","N5"],
  ["池","Ike","pond","N5"],
  ["医者","Isha","doctor; physician","N5"],
  ["椅子","Isu","chair","N5"],
  ["忙しい","Isogashii","busy (people, days)","N5"],
  ["痛い","Itai","hurt; painful; sore","N5"],
  ["一","Ichi","one","N5"],
  ["一日","Ichinichi","one day (duration)","N5"],
  ["一番","Ichiban","best (most), first, number one","N5"],
  ["いつ","Itsu","when","N5"],
  ["五日","Itsuka","five days; fifth day of the month","N5"],
  ["一緒","Issho","together","N5"],
  ["五つ","Itsutsu","five things","N5"],
  ["いつも","Itsumo","always, usually, every time, never (with neg. verb)","N5"],
  ["犬","Inu","dog","N5"],
  ["今","Ima","now","N5"],
  ["意味","Imi","meaning, significance","N5"],
  ["妹","Imouto","younger sister (humble)","N5"],
  ["嫌","Iya","disagreeable, detestable, unpleasant","N5"],
  ["入口","Iriguchi","entrance","N5"],
  ["居る","Iru","(humble) to be (animate), to exist","N5"],
  ["要る","Iru","to need","N5"],
  ["入れる","Ireru","to put in","N5"],
  ["色","Iro","color","N5"],
  ["色々","Iroiro","various","N5"],
  ["上","Ue","above (up, top, etc.), over, on top of","N5"],
  ["後ろ","Ushiro","back, behind, rear","N5"],
  ["薄い","Usui","thin, weak","N5"],
  ["歌","Uta","a song","N5"],
  ["歌う","Utau","to sing","N5"],
  ["うち","Uchi","home; house; my place","N5"],
  ["生まれる","Umareru","to be born","N5"],
  ["海","Umi","sea, beach","N5"],
  ["売る","Uru","to sell (v.t.)","N5"],
  ["うるさい","Urusai","noisy; annoying","N5"],
  ["上着","Uwagi","coat, jacket","N5"],
  ["絵","E","a painting; a picture; a drawing","N5"],
  ["映画","Eiga","movie, film","N5"],
  ["映画館","Eigakan","movie theater, cinema","N5"],
  ["英語","Eigo","English (language)","N5"],
  ["ええ","Ee","yes","N5"],
  ["駅","Eki","station","N5"],
  ["エレベーター","Erebeetaa","elevator","N5"],
  ["～円","～en","Yen","N5"],
  ["鉛筆","Empitsu","pencil","N5"],
  ["お～","O～","honorable ~ (honorific)","N5"],
  ["美味しい","Oishii","delicious, tasty","N5"],
  ["多い","Ooi","many; there are a lot","N5"],
  ["大きい","Ookii","big, large","N5"],
  ["大きな","Ookina","big","N5"],
  ["大勢","Oozei","great number of people","N5"],
  ["お母さん","Okaasan","mother (formal)","N5"],
  ["お菓子","Okashi","confections, sweets, snack","N5"],
  ["お金","Okane","money","N5"],
  ["起きる","Okiru","to get up (e.g., from sleeping); to happen","N5"],
  ["置く","Oku","to put; to lay; to place","N5"],
  ["奥さん","Okusan","(someone else's) wife (hon.)","N5"],
  ["お酒","Osake","sake; alcohol","N5"],
  ["お皿","Osara","plate, dish","N5"],
  ["伯父","Ojisan","uncle, middle-aged man","N5"],
  ["おじいさん","Ojiisan","grandfather, male senior citizen","N5"],
  ["教える","Oshieru","to teach, to inform, to instruct","N5"],
  ["押す","Osu","to push, to press, to stamp (e.g., a passport)","N5"],
  ["遅い","Osoi","slow; (to be) late","N5"],
  ["お茶","Ocha","(green) tea","N5"],
  ["お手洗い","Otearai","toilet, restroom, bathroom (lit., a place to wash one's hands)","N5"],
  ["お父さん","Otousan","father (formal)","N5"],
  ["弟","Otouto","younger brother","N5"],
  ["男","Otoko","man, male","N5"],
  ["男の子","Otokonoko","boy","N5"],
  ["一昨日","Ototoi","the day before yesterday","N5"],
  ["おととし","Ototoshi","year before last","N5"],
  ["大人","Otona","adult","N5"],
  ["お腹","Onaka","stomach","N5"],
  ["同じ","Onaji","same, identical","N5"],
  ["お兄さん","Oniisan","(someone else's) older brother (formal)","N5"],
  ["お姉さん","Oneesan","older sister (formal)","N5"],
  ["伯母さん","Obasan","aunt","N5"],
  ["おばあさん","Obaasan","grandmother, female senior-citizen","N5"],
  ["お風呂","Ofuro","a bath","N5"],
  ["お弁当","Obentou","a boxed lunch","N5"],
  ["覚える","Oboeru","to learn, to commit to memory, to remember, to memorize","N5"],
  ["おまわりさん","Omawarisan","policeman (friendly term)","N5"],
  ["重い","Omoi","heavy; serious","N5"],
  ["面白い","Omoshiroi","interesting, amusing","N5"],
  ["泳ぐ","Oyogu","to swim","N5"],
  ["降りる","Oriru","to get off","N5"],
  ["終る","Owaru","to finish, to close","N5"],
  ["音楽","Ongaku","Music","N5"],
  ["女","Onna","woman, female","N5"],
  ["女の子","Onnanoko","girl","N5"],
  ["～回","～kai","counter for occurrences (~ times)","N5"],
  ["～階","～kai","counter for stories (floors) of a building","N5"],
  ["外国","Gaikoku","foreign country; abroad","N5"],
  ["外国人","Gaikokujin","foreigner","N5"],
  ["会社","Kaisha","company, corporation","N5"],
  ["階段","Kaidan","stairs","N5"],
  ["買い物","Kaimono","shopping","N5"],
  ["買う","Kau","to buy","N5"],
  ["返す","Kaesu","to return something","N5"],
  ["帰る","Kaeru","to go back, to go home, to return","N5"],
  ["顔","Kao","face (body part)","N5"],
  ["かかる","Kakaru","it takes (amount of time, money) (v.i.)","N5"],
  ["鍵","Kagi","a lock; a key","N5"],
  ["書く","Kaku","to write","N5"],
  ["学生","Gakusei","student","N5"],
  ["～か月","～kagetsu","(number of) months","N5"],
  ["掛ける","Kakeru","to put on (e.g., glasses); to hang (e.g., on a wall)","N5"],
  ["かける","Kakeru","to dial/call (e.g., phone); to sit down","N5"],
  ["傘","Kasa","umbrella, parasol","N5"],
  ["貸す","Kasu","to lend","N5"],
  ["風","Kaze","wind, breeze","N5"],
  ["風邪","Kaze","cold, flu","N5"],
  ["方","Kata","-- honorific form for 人 (ひと) --; way of doing","N5"],
  ["家族","Kazoku","family, members of a family","N5"],
  ["片仮名","Katakana","katakana","N5"],
  ["～月","～gatsu","month of year","N5"],
  ["学校","Gakkou","a school","N5"],
  ["カップ","Kappu","cup","N5"],
  ["家庭","Katei","home; family","N5"],
  ["角","Kado","corner (e.g., desk, pavement)","N5"],
  ["かばん","Kaban","bag, basket","N5"],
  ["花瓶","Kabin","(flower) vase","N5"],
  ["かぶる","Kaburu","to wear, to put on (e.g., a hat on the head)","N5"],
  ["紙","Kami","paper","N5"],
  ["カメラ","Kamera","camera","N5"],
  ["火曜日","Kayoubi","Tuesday","N5"],
  ["辛い","Karai","hot and spicy; salty","N5"],
  ["体","Karada","body; health","N5"],
  ["借りる","Kariru","to borrow, to owe","N5"],
  ["～がる","～garu","feel","N5"],
  ["軽い","Karui","light, non-serious, minor","N5"],
  ["カレー","Karee","curry (abbr. for curry and rice)","N5"],
  ["カレンダー","Karendaa","calendar","N5"],
  ["川","Kawa","river","N5"],
  ["～側","～gawa","~ side","N5"],
  ["可愛い","Kawaii","cute, adorable","N5"],
  ["漢字","Kanji","kanji; Chinese character","N5"],
  ["木","Ki","tree, wood, timber","N5"],
  ["黄色","Kiiro","yellow","N5"],
  ["黄色い","Kiiroi","yellow","N5"],
  ["消える","Kieru","to vanish, to disappear","N5"],
  ["聞く","Kiku","to hear, to listen, to ask","N5"],
  ["北","Kita","north","N5"],
  ["ギター","Gitaa","guitar","N5"],
  ["汚い","Kitanai","dirty, unclean, filthy","N5"],
  ["喫茶店","Kissaten","café","N5"],
  ["切手","Kitte","postal (postage) stamps","N5"],
  ["切符","Kippu","a ticket","N5"],
  ["昨日","Kinou","yesterday","N5"],
  ["九","Kyuu","nine","N5"],
  ["牛肉","Gyuuniku","beef","N5"],
  ["牛乳","Gyuunyuu","milk","N5"],
  ["今日","Kyou","today, this day","N5"],
  ["教室","Kyoushitsu","classroom","N5"],
  ["兄弟","Kyoudai","siblings (humble), brothers and sisters","N5"],
  ["去年","Kyonen","last year","N5"],
  ["嫌い","Kirai","dislike","N5"],
  ["切る","Kiru","to cut; to hang up (a phone)","N5"],
  ["着る","Kiru","to put on (clothes above your waist); to wear","N5"],
  ["綺麗","Kirei","pretty, clean, tidy","N5"],
  ["キロ","Kiro; kiroguramu","(abbr.) kilo (kilogram)","N5"],
  ["キロ","Kiro; kiromeetoru","(abbr.) kilo (kilometer)","N5"],
  ["銀行","Ginkou","bank","N5"],
  ["金曜日","Kinyoubi","Friday","N5"],
  ["九","Ku","nine","N5"],
  ["薬","Kusuri","medicine","N5"],
  ["下さい","Kudasai","(with te-form verb) please do for me","N5"],
  ["果物","Kudamono","fruit","N5"],
  ["口","Kuchi","job opening; mouth","N5"],
  ["靴","Kutsu","shoes, footwear","N5"],
  ["靴下","Kutsushita","socks","N5"],
  ["国","Kuni","country; place of origin","N5"],
  ["曇り","Kumori","cloudiness, cloudy weather","N5"],
  ["曇る","Kumoru","to become cloudy, to become dim","N5"],
  ["暗い","Kurai","dark, gloomy","N5"],
  ["～くらい","～kurai; gurai","approximate (quantity)","N5"],
  ["クラス","Kurasu","a class","N5"],
  ["グラム","Guramu","gram","N5"],
  ["来る","Kuru","to come","N5"],
  ["車","Kuruma","car, vehicle","N5"],
  ["黒","Kuro","black","N5"],
  ["黒い","Kuroi","black; dark","N5"],
  ["警官","Keikan","police officer","N5"],
  ["今朝","Kesa","this morning","N5"],
  ["消す","Kesu","to erase, to delete, to turn off power","N5"],
  ["結構","Kekkou","splendid; enough, tolerably","N5"],
  ["結婚","Kekkon (suru)","marriage (get married)","N5"],
  ["月曜日","Getsuyoubi","Monday","N5"],
  ["玄関","Genkan","entrance (to a house or a building)","N5"],
  ["元気","Genki","health(y), energetic","N5"],
  ["～個","～ko","counter for small items (e.g., fruits, cups)","N5"],
  ["五","Go","five","N5"],
  ["～語","～go","word, language","N5"],
  ["公園","Kouen","a park","N5"],
  ["交差点","Kousaten","intersection","N5"],
  ["紅茶","Koucha","black tea","N5"],
  ["交番","Kouban","police box","N5"],
  ["声","Koe","voice","N5"],
  ["コート","Kooto","coat; court (e.g., tennis)","N5"],
  ["コーヒー","Koohii","coffee","N5"],
  ["ここ","Koko","here, this place","N5"],
  ["午後","Gogo","afternoon, P.M.","N5"],
  ["九日","Kokonoka","nine days; ninth day of the month","N5"],
  ["九つ","Kokonotsu","nine things","N5"],
  ["午前","Gozen","morning, A.M.","N5"],
  ["答える","Kotaeru","to answer, to reply","N5"],
  ["こちら","Kochira","this person (polite); this way (polite)","N5"],
  ["こっち","Kotchi","this person; this direction; this side","N5"],
  ["コップ","Koppu","a tumbler; a glass","N5"],
  ["今年","Kotoshi","this year","N5"],
  ["言葉","Kotoba","language; word(s); expression(s)","N5"],
  ["子供","Kodomo","child(ren)","N5"],
  ["この","Kono","this","N5"],
  ["御飯","Gohan","rice (cooked); meal","N5"],
  ["コピーする","Kopiisuru","to copy","N5"],
  ["困る","Komaru","to be bothered, to have difficulty","N5"],
  ["これ","Kore","this one","N5"],
  ["～ころ","～koro; ～goro","about, toward, approximately (time)","N5"],
  ["今月","Kongetsu","this month","N5"],
  ["今週","Konshuu","this week","N5"],
  ["こんな","Konna","such, like this","N5"],
  ["今晩","Komban","tonight, this evening","N5"],
  ["さあ","Saa","come now, well","N5"],
  ["～歳","～sai","~ years old","N5"],
  ["財布","Saifu","wallet","N5"],
  ["魚","Sakana","fish","N5"],
  ["先","Saki","future; recent, previous","N5"],
  ["咲く","Saku","to bloom","N5"],
  ["作文","Sakubun","essay; composition","N5"],
  ["差す","Sasu","to raise (stretch out) hands, to raise (e.g., umbrella)","N5"],
  ["～冊","～satsu","counter for books","N5"],
  ["雑誌","Zasshi","magazine, journal","N5"],
  ["砂糖","Satou","sugar","N5"],
  ["寒い","Samui","cold (in reference to weather)","N5"],
  ["さ来年","Sarainen","year after next","N5"],
  ["～さん","～san","Mr. ~, Ms. ~","N5"],
  ["三","San","three","N5"],
  ["散歩","Sampo (suru)","walk, stroll","N5"],
  ["四","Shi","four","N5"],
  ["～時","～ji","~ o'clock (time)","N5"],
  ["塩","Shio","salt","N5"],
  ["しかし","Shikashi","however; but","N5"],
  ["時間","Jikan","time","N5"],
  ["～時間","～jikan","~ hours","N5"],
  ["仕事","Shigoto","work, job, occupation, employment","N5"],
  ["辞書","Jisho","dictionary","N5"],
  ["静か","Shizuka","quiet, calm","N5"],
  ["下","Shita","under, below, beneath","N5"],
  ["七","Shichi","seven","N5"],
  ["質問","Shitsumon","question, inquiry","N5"],
  ["自転車","Jitensha","bicycle","N5"],
  ["自動車","Jidousha","automobile","N5"],
  ["死ぬ","Shinu","to die","N5"],
  ["字引","Jibiki","dictionary","N5"],
  ["自分","Jibun","myself, oneself","N5"],
  ["閉まる","Shimaru","to close, to be closed","N5"],
  ["閉める","Shimeru","to close, to shut","N5"],
  ["締める","Shimeru","to tie, to fasten, to tighten","N5"],
  ["じゃ","Ja; jaa","well, well then","N5"],
  ["写真","Shashin","a picture; a photograph","N5"],
  ["シャツ","Shatsu","shirt","N5"],
  ["シャワー","Shawaa","shower","N5"],
  ["十","Juu","ten","N5"],
  ["～中","～juu","during, while","N5"],
  ["～週間","～shuukan","~ weeks","N5"],
  ["授業","Jugyou","a class (of school)","N5"],
  ["宿題","Shukudai","homework","N5"],
  ["上手","Jouzu","be good at, skillful","N5"],
  ["丈夫","Joubu","strong, solid, durable","N5"],
  ["醤油","Shouyu","soy sauce","N5"],
  ["食堂","Shokudou","cafeteria, dining hall","N5"],
  ["知る","Shiru","to know, to understand","N5"],
  ["白","Shiro","white","N5"],
  ["白い","Shiroi","white","N5"],
  ["～人","～jin","counter for people","N5"],
  ["新聞","Shimbun","newspaper","N5"],
  ["水曜日","Suiyoubi","Wednesday","N5"],
  ["吸う","Suu","to breathe in, to suck","N5"],
  ["スカート","Sukaato","skirt","N5"],
  ["好き","Suki","liking, fondness, love","N5"],
  ["～すぎ","～sugi","past; to exceed, ~ too much","N5"],
  ["少ない","Sukunai","a little; a few","N5"],
  ["すぐに","Suguni","immediately, soon","N5"],
  ["少し","Sukoshi","little, few","N5"],
  ["涼しい","Suzushii","cool, refreshing (in reference to weather)","N5"],
  ["～ずつ","～zutsu","at a time","N5"],
  ["ストーブ","Sutoobu","heater (lit: stove)","N5"],
  ["スプーン","Supuun","spoon","N5"],
  ["スポーツ","Supootsu","sport(s)","N5"],
  ["ズボン","Zubon","trousers","N5"],
  ["住む","Sumu","to reside, to live in","N5"],
  ["する","Suru","to do, to try; to wear small items (e.g., necktie, watch, etc.)","N5"],
  ["座る","Suwaru","to sit","N5"],
  ["背","Sei","(one's) height, stature","N5"],
  ["生徒","Seito","student; pupil","N5"],
  ["セーター","Seetaa","sweater","N5"],
  ["石鹸","Sekken","soap","N5"],
  ["背広","Sebiro","men's suit","N5"],
  ["狭い","Semai","narrow; not spacious","N5"],
  ["ゼロ","Zero","zero","N5"],
  ["千","Sen","thousand","N5"],
  ["先月","Sengetsu","last month","N5"],
  ["先週","Senshuu","last week","N5"],
  ["先生","Sensei","teacher, professor; master; doctor","N5"],
  ["洗濯","Sentaku","washing, laundry","N5"],
  ["全部","Zembu","all, entire, whole","N5"],
  ["そう","Sou; soudesu","yes; appears, to be the case","N5"],
  ["掃除","Souji (suru)","cleaning, sweeping","N5"],
  ["そうして","Soushite; soshite","and, like that","N5"],
  ["そこ","Soko","that place, there; bottom, sole","N5"],
  ["そちら","Sochira","over there","N5"],
  ["そっち","Sotchi","over there","N5"],
  ["外","Soto","outside, exterior","N5"],
  ["その","Sono","that","N5"],
  ["そば","Soba","near, close, beside; Japanese traditional buckwheat noodle","N5"],
  ["空","Sora","sky","N5"],
  ["それ","Sore","that one","N5"],
  ["それから","Sorekara","and then, after that","N5"],
  ["それでは","Soredeha","in that situation, well then...","N5"],
  ["～台","～dai","counter for vehicles; machines","N5"],
  ["大学","Daigaku","college; university","N5"],
  ["大使館","Taishikan","embassy","N5"],
  ["大丈夫","Daijoubu","It's ok (all right); No need to worry; Everything is under control","N5"],
  ["大好き","Daisuki","very like-able, like very much","N5"],
  ["大切","Taisetsu","important","N5"],
  ["台所","Daidokoro","kitchen","N5"],
  ["大変","Taihen","very; difficult, hard","N5"],
  ["高い","Takai","tall, high; expensive","N5"],
  ["～だけ","～dake","only ~, just ~, as ~","N5"],
  ["沢山","Takusan","many, much","N5"],
  ["タクシー","Takushii","taxi","N5"],
  ["出す","Dasu","to take (something) out; to hand in (something)","N5"],
  ["～たち","～tachi","plural suffix","N5"],
  ["立つ","Tatsu","to stand up","N5"],
  ["たて","Tate","length, height","N5"],
  ["建物","Tatemono","building","N5"],
  ["楽しい","Tanoshii","enjoyable, fun","N5"],
  ["頼む","Tanomu","to request, to ask (a favor)","N5"],
  ["たばこ","Tabako","tobacco, cigarettes","N5"],
  ["多分","Tabun","perhaps, probably, maybe","N5"],
  ["食べ物","Tabemono","food","N5"],
  ["食べる","Taberu","to eat","N5"],
  ["卵","Tamago","egg","N5"],
  ["誰","Dare","who","N5"],
  ["誰か","Dareka","someone","N5"],
  ["誕生日","Tanjoubi","birthday","N5"],
  ["段々","Dandan","gradually, by degrees","N5"],
  ["小さい","Chiisai","small, little","N5"],
  ["小さな","Chiisana","small, little","N5"],
  ["近い","Chikai","near, close by, short","N5"],
  ["違う","Chigau","to be different; to differ; wrong","N5"],
  ["近く","Chikaku","nearby; in the neighborhood","N5"],
  ["地下鉄","Chikatetsu","underground train, subway","N5"],
  ["地図","Chizu","a map","N5"],
  ["父","Chichi","(my) father","N5"],
  ["茶色","Chairo","brown","N5"],
  ["茶碗","Chawan","rice bowl","N5"],
  ["～中","～chuu","during, while ~ing","N5"],
  ["丁度","Choudo","just, right, exactly","N5"],
  ["ちょっと","Chotto","a little, somewhat; just a little, somewhat","N5"],
  ["一日","Tsuitachi","one day; first day of the month","N5"],
  ["使う","Tsukau","to use","N5"],
  ["疲れる","Tsukareru","to get (become) tired; to become fatigued","N5"],
  ["次","Tsugi","next","N5"],
  ["着く","Tsuku","to arrive at, to reach","N5"],
  ["机","Tsukue","desk","N5"],
  ["作る","Tsukuru","to make, to create","N5"],
  ["つける","Tsukeru","to turn on (e.g., a light); to take","N5"],
  ["勤める","Tsutomeru","to work (for)","N5"],
  ["つまらない","Tsumaranai","boring, dull; insignificant","N5"],
  ["冷たい","Tsumetai","cold (things, people)","N5"],
  ["強い","Tsuyoi","strong, powerful","N5"],
  ["手","Te","hand","N5"],
  ["テープ","Teepu","tape","N5"],
  ["テープレコーダー","Teepurekoodaa","tape recorder","N5"],
  ["テーブル","Teeburu","table","N5"],
  ["出かける","Dekakeru","to go out; to depart","N5"],
  ["手紙","Tegami","letter","N5"],
  ["できる","Dekiru","to be able to (to accomplish)","N5"],
  ["出口","Deguchi","an exit","N5"],
  ["テスト","Tesuto","test","N5"],
  ["では","Deha","then, well, so","N5"],
  ["デパート","Depaato","(abbr.) department store","N5"],
  ["でも","Demo","but, however","N5"],
  ["出る","Deru","to appear, to leave","N5"],
  ["テレビ","Terebi","television, TV","N5"],
  ["天気","Tenki","weather","N5"],
  ["電気","Denki","electricity, (electric) light","N5"],
  ["電車","Densha","electric train","N5"],
  ["電話","Denwa","a telephone","N5"],
  ["戸","To","door (Japanese style)","N5"],
  ["～度","～do","counter for occurrences; ~ degree; ~ point","N5"],
  ["ドア","Doa","door (Western style)","N5"],
  ["トイレ","Toire","bathroom; toilet","N5"],
  ["どう","Dou","how, in what way","N5"],
  ["どうして","Doushite","why, for what reason","N5"],
  ["どうぞ","Douzo","please, kindly, by all means","N5"],
  ["動物","Doubutsu","animal","N5"],
  ["どうも","Doumo","Thank you; somehow; no matter how hard one may try","N5"],
  ["十","(〜o) too","ten (~)","N5"],
  ["遠い","Tooi","far (away), distant","N5"],
  ["十日","Tooka","ten days; tenth day of the month","N5"],
  ["～時","～toki","at the time of ~","N5"],
  ["時々","Tokidoki","sometimes","N5"],
  ["時計","Tokei","a watch; a clock","N5"],
  ["どこ","Doko","where, what place","N5"],
  ["所","Tokoro","place","N5"],
  ["年","Toshi","year, age","N5"],
  ["図書館","Toshokan","library","N5"],
  ["どちら","Dochira","which (one) (way); where (polite)","N5"],
  ["どっち","Dotchi","which one, which way","N5"],
  ["とても","Totemo","very (much), greatly, exceedingly","N5"],
  ["どなた","Donata","who","N5"],
  ["隣","Tonari","next to, next door to","N5"],
  ["どの","Dono","which","N5"],
  ["飛ぶ","Tobu","to fly, to hop","N5"],
  ["止まる","Tomaru","to come to a halt","N5"],
  ["友達","Tomodachi","friend","N5"],
  ["土曜日","Doyoubi","Saturday","N5"],
  ["鳥","Tori","chicken (lit., bird)","N5"],
  ["鶏肉","Toriniku","chicken meat","N5"],
  ["取る","Toru","to take (a class); to get (a grade)","N5"],
  ["撮る","Toru","to take (a photo), to make (a film)","N5"],
  ["どれ","Dore","which one","N5"],
  ["どんな","Donna","what, what kind of","N5"],
  ["ない","Nai","there isn't, doesn't have","N5"],
  ["ナイフ","Naifu","knife","N5"],
  ["中","Naka","inside, middle, among","N5"],
  ["長い","Nagai","long, lengthy","N5"],
  ["鳴く","Naku","to make sound (animal)","N5"],
  ["無くす","Nakusu","to lose something","N5"],
  ["なぜ","Naze","why (same as どうして)","N5"],
  ["夏","Natsu","summer","N5"],
  ["夏休み","Natsuyasumi","summer vacation","N5"],
  ["～など","～nado","et cetera","N5"],
  ["七つ","Nanatsu","seven things","N5"],
  ["何","Nan; nani","what","N5"],
  ["七日","Nanoka","seven days; seventh day (of the month)","N5"],
  ["名前","Namae","name","N5"],
  ["習う","Narau","to learn","N5"],
  ["並ぶ","Narabu","to line up, to stand in a line (v.i.)","N5"],
  ["並べる","Naraberu","to put (things) side by side; to line up","N5"],
  ["なる","Naru","to become","N5"],
  ["何～","Nan～","what sort of ~","N5"],
  ["二","Ni","two","N5"],
  ["にぎやか","Nigiyaka","bustling, busy","N5"],
  ["肉","Niku","meat","N5"],
  ["西","Nishi","west","N5"],
  ["～日","～nichi","~ day of the month, for ~ days","N5"],
  ["日曜日","Nichiyoubi","Sunday","N5"],
  ["荷物","Nimotsu","luggage; baggage","N5"],
  ["ニュース","Nyuusu","news","N5"],
  ["庭","Niwa","garden","N5"],
  ["～人","～nin","counter for people","N5"],
  ["脱ぐ","Nugu","to take off (clothes)","N5"],
  ["温い","Nurui","lukewarm","N5"],
  ["ネクタイ","Nekutai","tie, necktie","N5"],
  ["猫","Neko","cat","N5"],
  ["寝る","Neru","to sleep; to go to sleep; to go to bed","N5"],
  ["～年","～nen","~ years","N5"],
  ["ノート","Nooto","notebook","N5"],
  ["登る","Noboru","to climb","N5"],
  ["飲み物","Nomimono","drink, beverage","N5"],
  ["飲む","Nomu","to drink","N5"],
  ["乗る","Noru","to get on, to ride in, to board","N5"],
  ["歯","Ha","tooth","N5"],
  ["パーティー","Paatii","a party","N5"],
  ["はい","Hai","yes","N5"],
  ["～杯","～hai","counter for cupfuls","N5"],
  ["灰皿","Haizara","ashtray","N5"],
  ["入る","Hairu","to enter, to contain, to hold","N5"],
  ["葉書","Hagaki","postcard","N5"],
  ["はく","Haku","to put on (items below your waist)","N5"],
  ["箱","Hako","box","N5"],
  ["橋","Hashi","bridge","N5"],
  ["箸","Hashi","chopsticks","N5"],
  ["始まる","Hajimaru","(something) begins","N5"],
  ["初め","Hajime","beginning, start","N5"],
  ["初めて","Hajimete","for the first time","N5"],
  ["走る","Hashiru","to run","N5"],
  ["バス","Basu","bus; bath; bass","N5"],
  ["バター","Bataa","butter","N5"],
  ["二十歳","Hatachi","20 years old","N5"],
  ["働く","Hataraku","to work","N5"],
  ["八","Hachi","eight","N5"],
  ["二十日","Hatsuka","twenty days, twentieth (day of the month)","N5"],
  ["花","Hana","flower","N5"],
  ["鼻","Hana","nose","N5"],
  ["話","Hanashi","talk (chat), story","N5"],
  ["話す","Hanasu","to speak","N5"],
  ["母","Haha","(my) mother","N5"],
  ["早い","Hayai","early","N5"],
  ["速い","Hayai","fast, quick","N5"],
  ["春","Haru","spring","N5"],
  ["貼る","Haru","to post; to paste; to attach","N5"],
  ["晴れ","Hare","clear (sunny) weather","N5"],
  ["晴れる","Hareru","to be sunny","N5"],
  ["半","Han","half (e.g., にじはん | half-past two)","N5"],
  ["晩","Ban","evening","N5"],
  ["～番","～ban","~st; ~th best","N5"],
  ["パン","Pan","bread","N5"],
  ["ハンカチ","Hankachi","handkerchief","N5"],
  ["番号","Bangou","number, series of digits","N5"],
  ["晩御飯","Bangohan","dinner, evening meal","N5"],
  ["半分","Hambun","half","N5"],
  ["東","Higashi","east","N5"],
  ["～匹","～hiki","counter for small animals","N5"],
  ["引く","Hiku","to pull, to draw; subtract","N5"],
  ["弾く","Hiku","to play (a string instrument or piano)","N5"],
  ["低い","Hikui","short, low","N5"],
  ["飛行機","Hikouki","airplane","N5"],
  ["左","Hidari","left hand side","N5"],
  ["人","Hito","man, person","N5"],
  ["一つ","Hitotsu","one thing","N5"],
  ["一月","Hitotsuki","one month","N5"],
  ["一人","Hitori","one person","N5"],
  ["暇","Hima","free time, leisure","N5"],
  ["百","Hyaku","hundred","N5"],
  ["病院","Byouin","hospital","N5"],
  ["病気","Byouki","illness; sickness","N5"],
  ["平仮名","Hiragana","hiragana","N5"],
  ["昼","Hiru","noon, daytime","N5"],
  ["昼御飯","Hirugohan","lunch, midday meal","N5"],
  ["広い","Hiroi","spacious; wide; broad","N5"],
  ["フィルム","Firumu","film (roll of)","N5"],
  ["封筒","Fuutou","envelope","N5"],
  ["プール","Puuru","swimming pool","N5"],
  ["フォーク","Fooku","fork","N5"],
  ["吹く","Fuku","to blow (wind, etc.)","N5"],
  ["服","Fuku","clothes","N5"],
  ["二つ","Futatsu","two things","N5"],
  ["豚肉","Butaniku","pork","N5"],
  ["二人","Futari","two people","N5"],
  ["二日","Futsuka","two days; second day of the month","N5"],
  ["太い","Futoi","fat, thick","N5"],
  ["冬","Fuyu","winter","N5"],
  ["降る","Furu","to precipitate, to fall (e.g., rain, snow, etc.)","N5"],
  ["古い","Furui","old (in reference to objects, not people), aged, ancient","N5"],
  ["～分","～fun","~ minutes","N5"],
  ["文章","Bunshou","sentence, text","N5"],
  ["ページ","Peeji","a page","N5"],
  ["下手","Heta","unskillful, poor","N5"],
  ["ベッド","Beddo","bed","N5"],
  ["ペット","Petto","pet","N5"],
  ["部屋","Heya","a room","N5"],
  ["辺","Hen","area, vicinity","N5"],
  ["ペン","Pen","pen","N5"],
  ["勉強","Benkyou (suru)","study","N5"],
  ["便利","Benri","convenient, handy","N5"],
  ["帽子","Boushi","hat; cap","N5"],
  ["ボールペン","Boorupen","ball-point pen","N5"],
  ["外","Hoka","other, the rest","N5"],
  ["ポケット","Poketto","pocket","N5"],
  ["欲しい","Hoshii","to want, in need of","N5"],
  ["ポスト","Posuto","mailbox; post, position","N5"],
  ["細い","Hosoi","thin, slender, fine","N5"],
  ["ボタン","Botan","button","N5"],
  ["ホテル","Hoteru","hotel","N5"],
  ["本","Hon","book","N5"],
  ["～本","～hon","counter for long cylindrical things","N5"],
  ["本棚","Hondana","bookshelf","N5"],
  ["本当","Hontou","real, true","N5"],
  ["～枚","～mai","counter for flat things","N5"],
  ["毎朝","Maiasa","every morning","N5"],
  ["毎月","Maigetsu; maitsuki","every month, monthly","N5"],
  ["毎週","Maishuu","every week","N5"],
  ["毎日","Mainichi","every day","N5"],
  ["毎年","Mainen; maitoshi","every year, yearly, annually","N5"],
  ["毎晩","Maiban","every night","N5"],
  ["前","Mae","before, in front","N5"],
  ["～前","～mae","in front of ~","N5"],
  ["曲る","Magaru","to turn, to bend","N5"],
  ["まずい","Mazui","terrible (in reference to food), unappetizing, unpleasant (taste)","N5"],
  ["また","Mata","and; furthermore","N5"],
  ["まだ","Mada","yet, still, besides","N5"],
  ["町","Machi","town; city","N5"],
  ["待つ","Matsu","to wait","N5"],
  ["まっすぐ","Massugu","straight (ahead), direct","N5"],
  ["マッチ","Matchi","match","N5"],
  ["窓","Mado","window","N5"],
  ["丸い","Marui","round, circular","N5"],
  ["万","Man","ten thousand","N5"],
  ["万年筆","Mannenhitsu","fountain pen","N5"],
  ["磨く","Migaku","to brush (teeth); to polish","N5"],
  ["右","Migi","right hand side","N5"],
  ["短い","Mijikai","short (length)","N5"],
  ["水","Mizu","water","N5"],
  ["店","Mise","store, shop","N5"],
  ["見せる","Miseru","to show, to display","N5"],
  ["道","Michi","road, street; way, directions","N5"],
  ["三日","Mikka","three days, third day of the month","N5"],
  ["三つ","Mittsu","three things","N5"],
  ["緑","Midori","green","N5"],
  ["皆さん","Minasan","all of you, everyone","N5"],
  ["南","Minami","South","N5"],
  ["耳","Mimi","ear","N5"],
  ["見る","Miru","to see, to look","N5"],
  ["みんな","Minna","all, everyone, everybody","N5"],
  ["六日","Muika","six days; sixth day of month","N5"],
  ["向こう","Mukou","beyond, over there","N5"],
  ["難しい","Muzukashii","difficult","N5"],
  ["六つ","Muttsu","six things","N5"],
  ["村","Mura","village","N5"],
  ["目","Me","eye(s)","N5"],
  ["メートル","Meetoru","meter","N5"],
  ["眼鏡","Megane","eye glasses","N5"],
  ["もう","Mou","already; again; more","N5"],
  ["木曜日","Mokuyoubi","Thursday","N5"],
  ["もしもし","Moshimoshi","Hello? (used on the phone)","N5"],
  ["持つ","Motsu","to hold, to carry; to possess","N5"],
  ["もっと","Motto","more","N5"],
  ["物","Mono","thing (concrete object)","N5"],
  ["門","Mon","gate","N5"],
  ["問題","Mondai","a problem","N5"],
  ["～屋","～ya","~ shop","N5"],
  ["八百屋","Yaoya","greengrocer","N5"],
  ["野菜","Yasai","vegetable","N5"],
  ["易しい","Yasashii","easy, plain, simple","N5"],
  ["安い","Yasui","inexpensive; cheap (things)","N5"],
  ["休み","Yasumi","holiday; day off; absence","N5"],
  ["休む","Yasumu","to rest, to have a break, to get time off","N5"],
  ["八つ","Yattsu","eight things","N5"],
  ["山","Yama","mountain","N5"],
  ["やる","Yaru","to do; to give (to pets, parents, siblings, etc.)","N5"],
  ["夕方","Yuugata","late afternoon (typically just before dinner time), evening","N5"],
  ["夕飯","Yuuhan","dinner, supper, evening meal","N5"],
  ["郵便局","Yuubinkyoku","post office","N5"],
  ["昨夜","Yuube","last night","N5"],
  ["有名","Yuumei","famous","N5"],
  ["雪","Yuki","snow","N5"],
  ["ゆっくりと","Yukkurito","slowly, at ease","N5"],
  ["八日","Youka","eight days; eighth day of the month","N5"],
  ["洋服","Youfuku","Western-style clothes","N5"],
  ["よく","Yoku","frequently, often (much); well, skillfully","N5"],
  ["横","Yoko","beside; side; width","N5"],
  ["四日","Yokka","four days; fourth day of the month","N5"],
  ["四つ","Yottsu","four things","N5"],
  ["呼ぶ","Yobu","to call (one's name); to invite","N5"],
  ["読む","Yomu","to read","N5"],
  ["夜","Yoru","evening, night","N5"],
  ["弱い","Yowai","weak","N5"],
  ["来月","Raigetsu","next month","N5"],
  ["来週","Raishuu","next week","N5"],
  ["来年","Rainen","next year","N5"],
  ["ラジオ","Rajio","radio","N5"],
  ["ラジオカセ","Rajiokase","radio cassette player","N5"],
  ["りっぱ","Rippa","splendid, fine","N5"],
  ["留学生","Ryuugakusei","international student","N5"],
  ["両親","Ryoushin","parents (lit., both parents)","N5"],
  ["料理","Ryouri","cooking; cuisine","N5"],
  ["旅行","Ryokou","travel, trip","N5"],
  ["零","Rei","zero, nought","N5"],
  ["冷蔵庫","Reizouko","refrigerator","N5"],
  ["レコード","Rekoodo","record","N5"],
  ["レストラン","Resutoran","restaurant","N5"],
  ["練習","Renshuu (suru)","(to) practice","N5"],
  ["廊下","Rouka","corridor","N5"],
  ["六","Roku","six","N5"],
  ["ワイシャツ","Waishatsu","shirt (lit: white shirt), business shirt","N5"],
  ["若い","Wakai","young","N5"],
  ["分かる","Wakaru","to understand","N5"],
  ["忘れる","Wasureru","to forget","N5"],
  ["私","Watashi","I, myself","N5"],
  ["私","Watakushi","I (formal), myself, private affairs","N5"],
  ["渡す","Watasu","to hand (something) over (v.t.); to get across","N5"],
  ["渡る","Wataru","to cross over, to go across","N5"],
  ["悪い","Warui","bad, sinful; inferior","N5"],
  ["踏む","Fumu","to step on, to tread on","N4"],
  ["～区","～ku","~ district, ~ ward, ~ borough","N4"],
  ["すっと","Sutto","straight, quickly","N4"],
  ["盗む","Nusumu","to steal; to rob","N4"],
  ["大抵","Taitei","generally, usually","N4"],
  ["とうとう","Toutou","finally, at last","N4"],
  ["ガソリン","Gasorin","gasoline, petrol","N4"],
  ["鳴る","Naru","to sound, to ring (v.i.)","N4"],
  ["しっかり","Shikkari","firmly, steady","N4"],
  ["生きる","Ikiru","to live","N4"],
  ["苦い","Nigai","bitter","N4"],
  ["沸く","Waku","to boil, to grow hot","N4"],
  ["意見","Iken","opinion, view, idea","N4"],
  ["やはり","Yahari; yappari","as I thought, absolutely","N4"],
  ["漫画","Manga","comic (book), cartoon","N4"],
  ["ステレオ","Sutereo","stereo","N4"],
  ["医学","Igaku","medical science","N4"],
  ["テキスト","Tekisuto","text; text book","N4"],
  ["～月","～tsuki","month","N4"],
  ["折る","Oru","to snap, to break; to bend","N4"],
  ["～会","～kai","~ meeting","N4"],
  ["うかがう","Ukagau","to ask","N4"],
  ["聞こえる","Kikoeru","to be heard, to be audible","N4"],
  ["僕","Boku","I (used by men towards those of equal or lower status)","N4"],
  ["必ず","Kanarazu","surely, certainly","N4"],
  ["壊す","Kowasu","to break, to break down","N4"],
  ["怒る","Okoru","to get angry; to scold angrily","N4"],
  ["床屋","Tokoya","barber's (shop)","N4"],
  ["オートバイ","Ootobai","motorcycle (lit: auto-bi(ke))","N4"],
  ["運動","Undousuru","exercise","N4"],
  ["止む","Yamu","to cease, to stop","N4"],
  ["もし","Moshi","if","N4"],
  ["表","Omote","surface; front; outside","N4"],
  ["大学生","Daigakusei","college student, university student","N4"],
  ["運転手","Untenshu","driver (by occupation)","N4"],
  ["予習","Yoshuu","preparation of lessons (for class)","N4"],
  ["心配","Shimpaisuru","worry, concern","N4"],
  ["別","Betsu","distinction, different","N4"],
  ["非常に","Hijouni","extremely; very","N4"],
  ["お宅","Otaku","(someone else's) house; home -- polite word for 家 (いえ) --","N4"],
  ["柔らかい","Yawarakai","soft (in reference to texture), tender","N4"],
  ["拾う","Hirou","to pick up (something), to find","N4"],
  ["～ございます","～gozaimasu","to be (polite), to exist","N4"],
  ["気","Ki","spirit, mood","N4"],
  ["比べる","Kuraberu","to compare","N4"],
  ["ほとんど","Hotondo","mostly, almost","N4"],
  ["つもり","Tsumori","intention, plan","N4"],
  ["郊外","Kougai","suburb, outskirts","N4"],
  ["だめ","Dame","useless, no good, hopeless","N4"],
  ["売り場","Uriba","place where things are sold","N4"],
  ["正月","Shougatsu","New Year, New Year's Day","N4"],
  ["規則","Kisoku","rule, regulation","N4"],
  ["うん","Un","yes (informal), all right (ok)","N4"],
  ["発音","Hatsuon","pronunciation","N4"],
  ["焼く","Yaku","to bake, to grill","N4"],
  ["屋上","Okujou","rooftop","N4"],
  ["失礼","Shitsurei","discourtesy, impoliteness; Excuse me","N4"],
  ["ごみ","Gomi","trash, garbage","N4"],
  ["アフリカ","Afurika","Africa","N4"],
  ["点","Ten","mark, score, grade; point, dot","N4"],
  ["一生懸命","Isshoukemmei","very hard (as in to work hard), with utmost effort","N4"],
  ["今度","Kondo","now, this time, near future, one of these days, next time","N4"],
  ["機会","Kikai","chance, opportunity","N4"],
  ["建てる","Tateru","to build","N4"],
  ["複雑","Fukuzatsu","complexity, complication","N4"],
  ["彼","Kare","he, boyfriend","N4"],
  ["いらっしゃる","Irassharu","-- honorific expression for いく, くる, and いる --","N4"],
  ["布団","Futon","futon","N4"],
  ["大事","Daiji","important, valuable, serious matter","N4"],
  ["贈り物","Okurimono","a gift; a present","N4"],
  ["泥棒","Dorobou","thief; burglar","N4"],
  ["～製","～sei","made in ~","N4"],
  ["注意","Chuui","caution, attention","N4"],
  ["台風","Taifuu","typhoon","N4"],
  ["日","Hi","sun, sunshine, day","N4"],
  ["～軒","～ken","counter for houses","N4"],
  ["そう","Sou","really, (is that) so; yes, right","N4"],
  ["通る","Tooru","to pass (by), to go through","N4"],
  ["過ぎる","Sugiru","to exceed, to go beyond","N4"],
  ["レポート","Repooto; ripooto","report","N4"],
  ["葉","Ha","leaf","N4"],
  ["必要","Hitsuyou","necessary","N4"],
  ["課長","Kachou","section manager","N4"],
  ["地震","Jishin","earthquake","N4"],
  ["すると","Suruto","and, then","N4"],
  ["止める","Yameru","to end, to stop","N4"],
  ["ガラス","Garasu","glass, pane","N4"],
  ["～学部","～gakubu","department of a university","N4"],
  ["厳しい","Kibishii","hard; rigorous; strict","N4"],
  ["エスカレーター","Esukareetaa","escalator","N4"],
  ["人口","Jinkou","population","N4"],
  ["月","Tsuki","moon","N4"],
  ["絹","Kinu","silk","N4"],
  ["ちっとも","Chittomo","not at all (neg. verb)","N4"],
  ["深い","Fukai","deep, profound","N4"],
  ["壊れる","Kowareru","to be broken, to break","N4"],
  ["揺れる","Yureru","to shake, to sway","N4"],
  ["落る","Ochiru","to fall, to drop","N4"],
  ["できるだけ","Dekirudake","if at all possible, as much as possible","N4"],
  ["悲しい","Kanashii","sad, sorrowful","N4"],
  ["中学校","Chuugakkou","junior high school pupil","N4"],
  ["ガス","Gasu","gas","N4"],
  ["祈る","Inoru","to pray; to wish","N4"],
  ["盛ん","Sakan","prosperous, active, thriving","N4"],
  ["アルバイト","Arubaito","part-time job","N4"],
  ["起こす","Okosu","to wake (someone) up","N4"],
  ["致す","Itasu","-- extra-modest expression for する --","N4"],
  ["噛む","Kamu","to bite, to chew","N4"],
  ["赤ちゃん","Akachan","baby, infant","N4"],
  ["浅い","Asai","shallow, superficial","N4"],
  ["うそ","嘘","lie","N4"],
  ["小説","Shousetsu","novel","N4"],
  ["親","Oya","a parent","N4"],
  ["それに","Soreni","moreover; besides","N4"],
  ["西洋","Seiyou","the West, Western countries","N4"],
  ["思う","Omou","to think, to feel","N4"],
  ["パート (タイム)","Paato (taimu)","part time (esp. female part time employees)","N4"],
  ["時代","Jidai","age, period, epoch, era","N4"],
  ["申し上げる","Moushiageru","(humble)to say, to tell","N4"],
  ["～式","～shiki","~ ceremony; ~ style","N4"],
  ["出席","Shussekisuru","attendance","N4"],
  ["～家","～ka","person who is specialized in ~","N4"],
  ["迎える","Mukaeru","to welcome; to meet; to greet","N4"],
  ["触る","Sawaru","to touch, to feel","N4"],
  ["建て","～date","~ storied, separate housing","N4"],
  ["社長","Shachou","president of a company","N4"],
  ["動物園","Doubutsuen","zoo","N4"],
  ["捕まえる","Tsukamaeru","to catch, to arrest","N4"],
  ["季節","Kisetsu","season (in reference to weather)","N4"],
  ["寄る","Yoru","to stop by","N4"],
  ["決まる","Kimaru","to be set; fixed (v.i.)","N4"],
  ["開く","Hiraku","to open; to hold (an event)","N4"],
  ["逃げる","Nigeru","to escape, to run away","N4"],
  ["だから","Dakara","so; therefore","N4"],
  ["残念","Zannen","regret; regrettable","N4"],
  ["畳","Tatami","tatami mat (Japanese straw mat)","N4"],
  ["丁寧","Teinei","polite, courteous, careful","N4"],
  ["地理","Chiri","geography","N4"],
  ["さっき","Sakki","a little while ago","N4"],
  ["怖い","Kowai","scary, frightening","N4"],
  ["包む","Tsutsumu","to wrap, to cover","N4"],
  ["なるべく","Narubeku","if possible, as much as possible","N4"],
  ["無理","Muri","unreasonable, impossible","N4"],
  ["サンドイッチ","Sandoitchi","sandwich","N4"],
  ["会議室","Kaigishitsu","conference room","N4"],
  ["品物","Shinamono","goods","N4"],
  ["人形","Ningyou","doll, figure","N4"],
  ["利用","Riyou","use, utilization","N4"],
  ["飾る","Kazaru","to decorate, to adorn","N4"],
  ["止める","Tomeru","to stop (something)","N4"],
  ["恥ずかしい","Hazukashii","ashamed, embarrassed","N4"],
  ["いくら～ても","Ikura～temo","however much one may ~","N4"],
  ["用事","Youji","business to take care of; tasks; errands","N4"],
  ["ビル","Biru","(abbr.) building","N4"],
  ["けんかする","Kenkasuru","quarrel","N4"],
  ["頑張る","Gambaru","to try one's best, to try hard, to persist","N4"],
  ["投げる","Nageru","to pitch, to cast away","N4"],
  ["故障","Koshousuru","breakdown","N4"],
  ["力","Chikara","strength, power","N4"],
  ["受ける","Ukeru","to take (an examination, interview, etc.); to receive","N4"],
  ["気分","Kibun","feeling, mood","N4"],
  ["間違える","Machigaeru","to make a mistake","N4"],
  ["そんな","Sonna","such, like that, that sort of","N4"],
  ["星","Hoshi","star","N4"],
  ["場合","Baai","case, situation","N4"],
  ["やっと","Yatto","at last, finally","N4"],
  ["足りる","Tariru","to be sufficient; to be enough","N4"],
  ["行う","Okonau","to carry out; to conduct (typically used in written language)","N4"],
  ["ぶどう","Budou","grapes","N4"],
  ["無くなる","Nakunaru","to disappear, to get lost","N4"],
  ["準備","Jumbisuru","prepare","N4"],
  ["世界","Sekai","world","N4"],
  ["住所","Juusho","address; place of residence","N4"],
  ["再来月","Saraigetsu","the month after next","N4"],
  ["林","Hayashi","woods, forest","N4"],
  ["倍","Bai","double","N4"],
  ["痩せる","Yaseru","to lose weight","N4"],
  ["線","Sen","line, wire","N4"],
  ["戦争","Sensou","war","N4"],
  ["決める","Kimeru","to decide (v.t.)","N4"],
  ["調べる","Shiraberu","to check; to look up; to inquire; to search","N4"],
  ["寝坊","Nebou","sleeping in late","N4"],
  ["パパ","Papa","papa, daddy","N4"],
  ["光る","Hikaru","to shine, to glitter","N4"],
  ["夫","Otto","husband","N4"],
  ["雲","Kumo","cloud","N4"],
  ["坂","Saka","slope, hill","N4"],
  ["～(て) しまう","～(te) shimau","to end up ~","N4"],
  ["飛行場","Hikoujou","airport","N4"],
  ["柔道","Juudou","judo","N4"],
  ["決して","Kesshite","never","N4"],
  ["事務所","Jimusho","office","N4"],
  ["連絡","Renraku","communication, contact, connection","N4"],
  ["小学校","Shougakkou","elementary school","N4"],
  ["客","Kyaku","guest, customer","N4"],
  ["昔","Mukashi","old days; past","N4"],
  ["美しい","Utsukushii","beautiful, lovely","N4"],
  ["捨てる","Suteru","throw away (trash), dump, discard","N4"],
  ["なさる","Nasaru","-- honorific expression for する --","N4"],
  ["事","Koto","thing(s), matter(s), fact","N4"],
  ["どんどん","Dondon","quickly and steadily; at a rapid pace","N4"],
  ["試合","Shiai","match, game, competition","N4"],
  ["適当","Tekitou","fitness, suitability","N4"],
  ["素晴らしい","Subarashii","wonderful; terrific","N4"],
  ["美術館","Bijutsukan","art gallery, art museum","N4"],
  ["文法","Bumpou","grammar","N4"],
  ["終わり","Owari","end","N4"],
  ["壁","Kabe","wall","N4"],
  ["一度","Ichido","once, one time","N4"],
  ["お礼","Orei","expression of gratitude; thanking; gift of appreciation; bow","N4"],
  ["親切","Shinsetsu","kindness","N4"],
  ["知らせる","Shiraseru","to notify","N4"],
  ["歯医者","Haisha","dentist","N4"],
  ["熱心","Nesshin","enthusiasm","N4"],
  ["始める","Hajimeru","to start, to begin","N4"],
  ["もらう","Morau","to receive","N4"],
  ["泣く","Naku","to cry","N4"],
  ["治る","Naoru","to get better; to recover from illness (v.i.)","N4"],
  ["熱","Netsu","fever, temperature","N4"],
  ["お祭り","Omatsuri","festival","N4"],
  ["水道","Suidou","water service, water line","N4"],
  ["匂い","Nioi","odor, smell","N4"],
  ["ベル","Beru","bell","N4"],
  ["赤ん坊","Akambou","baby","N4"],
  ["おかしい","Okashii","strange; odd; funny","N4"],
  ["事故","Jiko","accident","N4"],
  ["変","Hen","strange, odd","N4"],
  ["辞典","Jiten","encyclopedia, reference book","N4"],
  ["残る","Nokoru","to remain (v.i.), to be left","N4"],
  ["立てる","Tateru","to stand (something) up, to erect (something)","N4"],
  ["くれる","Kureru","to give, to do for","N4"],
  ["～員","～in","member of ~","N4"],
  ["原因","Genin","cause, origin, source","N4"],
  ["驚く","Odoroku","to be surprised, to be astonished","N4"],
  ["いただく","頂ku","-- extra-modest expression for たべる and のむ; humble expression for もらう -","N4"],
  ["祖母","Sobo","grandmother","N4"],
  ["場所","Basho","place, location","N4"],
  ["答","Kotae","answer, response","N4"],
  ["もちろん","Mochiron","certainly, of course","N4"],
  ["漬ける","Tsukeru","to soak, to moisten, to pickle","N4"],
  ["受付","Uketsuke","reception(ist) desk","N4"],
  ["内","Uchi","within, inside","N4"],
  ["スクリーン","Sukuriin","screen","N4"],
  ["増える","Fueru","to increase, to multiply","N4"],
  ["または","Mataha","or, otherwise","N4"],
  ["けがする","Kegasuru","injury (to animate object), hurt","N4"],
  ["以下","Ika","less than, below","N4"],
  ["選ぶ","Erabu","to choose; to select","N4"],
  ["～ばかり","～bakari","just did ~, only","N4"],
  ["心","Kokoro","heart, mind","N4"],
  ["～だす","～dasu","to start doing ~","N4"],
  ["サラダ","Sarada","salad","N4"],
  ["届ける","Todokeru","to deliver (v.t.)","N4"],
  ["あいさつする","挨拶","greet(ing)","N4"],
  ["景色","Keshiki","scenery, landscape","N4"],
  ["確か","Tashika","if I remember correctly; certain, definite","N4"],
  ["ステーキ","Suteeki","steak","N4"],
  ["食料品","Shokuryouhin","foodstuff, groceries","N4"],
  ["森","Mori","forest","N4"],
  ["以内","Inai","within, less (no more) than","N4"],
  ["予定","Yotei","plans, arrangement, schedule","N4"],
  ["オーバー","Oobaa","overcoat; over, exceeding, exaggeration","N4"],
  ["乾く","Kawaku","to get dry","N4"],
  ["石","Ishi","stone","N4"],
  ["思い出す","Omoidasu","to recall, to remember","N4"],
  ["踊る","Odoru","to dance","N4"],
  ["細かい","Komakai","small; fine, minute","N4"],
  ["塗る","Nuru","to paint, to plaster","N4"],
  ["ご主人","Goshujin","(your, her) husband","N4"],
  ["珍しい","Mezurashii","unusual, rare","N4"],
  ["用","You","errand, task, business (to take care of)","N4"],
  ["公務員","Koumuin","government worker, public servant","N4"],
  ["お嬢さん","Ojousan","(someone's) daughter (polite)","N4"],
  ["用意","Youi","preparation","N4"],
  ["探す","Sagasu","to search, to seek, to look for","N4"],
  ["形","Katachi","shape","N4"],
  ["運転","Untensuru","driving","N4"],
  ["すっかり","Sukkari","all, completely","N4"],
  ["アナウンサー","Anaunsaa","announcer","N4"],
  ["お土産","Omiyage","souvenir","N4"],
  ["消しゴム","Keshigomu","eraser","N4"],
  ["旅館","Ryokan","a Japanese inn","N4"],
  ["海岸","Kaigan","coast, seashore","N4"],
  ["寂しい","Sabishii","lonely, lonesome","N4"],
  ["火","Hi","fire","N4"],
  ["育てる","Sodateru","to raise (v.t.); to bring up","N4"],
  ["味噌","Miso","miso, bean paste","N4"],
  ["お祝い","Oiwai","congratulation, celebration","N4"],
  ["乗り物","Norimono","vehicle","N4"],
  ["案内","Annaisuru","information, guidance","N4"],
  ["通う","Kayou","to go back and forth; to commute","N4"],
  ["連れる","Tsureru","to lead, to take (a person)","N4"],
  ["技術","Gijutsu","technique, technology, skill","N4"],
  ["小鳥","Kotori","small bird","N4"],
  ["下宿","Geshuku","lodging, boarding house","N4"],
  ["ジャム","Jamu","jam","N4"],
  ["招待","Shoutaisuru","invitation","N4"],
  ["鏡","Kagami","mirror","N4"],
  ["はず","Hazu","it should be so","N4"],
  ["法律","Houritsu","law","N4"],
  ["進む","Susumu","to advance, to proceed","N4"],
  ["楽む","Tanoshimu","to enjoy","N4"],
  ["貿易","Boueki","trade","N4"],
  ["反対","Hantai","oppose, opposition, resistance","N4"],
  ["おる","Oru","-- extra-modest expression for いる --","N4"],
  ["申す","Mousu","-- extra-modest (humble) expression for 言う (いう) --","N4"],
  ["試験","Shiken","an exam","N4"],
  ["真面目","Majime","diligent, serious","N4"],
  ["店員","Tenin","clerk; shop-employee","N4"],
  ["泊まる","Tomaru","to stay (over night) (v.i.)","N4"],
  ["よろしい","Yoroshii","(hon.) good, OK, all right","N4"],
  ["今夜","Konya","this evening, tonight","N4"],
  ["おつり","Otsuri","change; balance of money returned to the purchaser","N4"],
  ["チェックする","Chekkusuru","check","N4"],
  ["会話","Kaiwa","conversation","N4"],
  ["空気","Kuuki","air, atmosphere","N4"],
  ["交通","Koutsuu","traffic, transportation","N4"],
  ["ワープロ","Waapuro","word processor","N4"],
  ["喜ぶ","Yorokobu","to rejoice, to be delighted, to be glad","N4"],
  ["急行","Kyuukou","express train or bus","N4"],
  ["皆","Mina","everyone","N4"],
  ["味","Aji","flavor, taste","N4"],
  ["空港","Kuukou","airport","N4"],
  ["手袋","Tebukuro","glove(s)","N4"],
  ["校長","Kouchou","principal, headmaster","N4"],
  ["ごちそう","Gochisou","feast, treating (someone)","N4"],
  ["踊り","Odori","dance","N4"],
  ["興味","Kyoumi","interest (in something)","N4"],
  ["引っ越す","Hikkosu","to move to a new place of residence","N4"],
  ["冷房","Reibou","cooling, air conditioning","N4"],
  ["都合","Tsugou","circumstances, convenience","N4"],
  ["遠慮","Enryosuru","restraint, reserve, hesitate","N4"],
  ["亡くなる","Nakunaru","to pass away","N4"],
  ["科学","Kagaku","science","N4"],
  ["はっきり","Hakkiri","clearly, distinctly","N4"],
  ["差し上げる","Sashiageru","-- humble expression for あげる --","N4"],
  ["気持ち","Kimochi","feeling, sensation, mood","N4"],
  ["祖父","Sofu","grandfather","N4"],
  ["港","Minato","harbor, port","N4"],
  ["予約","Yoyaku","reservation","N4"],
  ["凄い","Sugoi","terrific, great","N4"],
  ["入学","Nyuugakusuru","entry to school or university","N4"],
  ["片付ける","Katazukeru","to (clean) tidy up (v.t.), to put away","N4"],
  ["写す","Utsusu","to copy (v.t.); to photograph","N4"],
  ["パソコン","Pasokon","(personal) computer","N4"],
  ["部長","Buchou","department (division) manager","N4"],
  ["火事","Kaji","fire","N4"],
  ["足す","Tasu","to add (numbers)","N4"],
  ["教会","Kyoukai","church","N4"],
  ["彼ら","Karera","they (usually male)","N4"],
  ["いっぱい","一杯","full, to the utmost","N4"],
  ["アメリカ","Amerika","America, U.S.A.","N4"],
  ["男性","Dansei","man; male","N4"],
  ["理由","Riyuu","reason","N4"],
  ["生産","Seisansuru","production; to produce","N4"],
  ["着物","Kimono","kimono; Japanese traditional dress","N4"],
  ["おもちゃ","Omocha","a toy","N4"],
  ["暮れる","Kureru","to get dark, to come to an end","N4"],
  ["釣る","Tsuru","to fish","N4"],
  ["～ちゃん","～chan","suffix for familiar (female) person","N4"],
  ["打つ","Utsu","to hit, to strike","N4"],
  ["あんな","Anna","such, like that","N4"],
  ["謝る","Ayamaru","to apologize","N4"],
  ["昼間","Hiruma","daytime, during the day","N4"],
  ["教育","Kyouiku","education","N4"],
  ["女性","Josei","woman","N4"],
  ["米","Kome","uncooked rice","N4"],
  ["邪魔","Jama","hindrance, intrusion","N4"],
  ["国際","Kokusai","international","N4"],
  ["隅","Sumi","corner","N4"],
  ["伺う","Ukagau","humble form of 行く (いく), 聞く (きく) and 来る (くる)","N4"],
  ["再来週","Saraishuu","the week after next","N4"],
  ["夢","Yume","a dream","N4"],
  ["喉","Nodo","throat","N4"],
  ["最近","Saikin","recently, nowadays, in recent years, most recent, latest","N4"],
  ["周り","Mawari","surroundings","N4"],
  ["歴史","Rekishi","history","N4"],
  ["不便","Fuben","inconvenience","N4"],
  ["血","Chi","blood","N4"],
  ["～続ける","～tsuzukeru","to continue doing ~","N4"],
  ["毛","Ke","hair, fur","N4"],
  ["ひどい","Hidoi","terrible, awful, unfair, cruel","N4"],
  ["例えば","Tatoeba","for example, e.g.","N4"],
  ["中々","Nakanaka","very, considerably, quite","N4"],
  ["随分","Zuibun","extremely","N4"],
  ["～やすい","～yasui","easy to do ~","N4"],
  ["押し入れ","Oshiire","closet","N4"],
  ["電灯","Dentou","electric light","N4"],
  ["叱る","Shikaru","to scold","N4"],
  ["サンダル","Sandaru","sandal","N4"],
  ["びっくりする","Bikkurisuru","to be surprised","N4"],
  ["うまい","Umai","delicious; skillful; fortunate","N4"],
  ["変える","Kaeru","to change, to alter, to vary","N4"],
  ["講堂","Koudou","auditorium","N4"],
  ["子","Ko","child","N4"],
  ["沸かす","Wakasu","to boil","N4"],
  ["レジ","Reji","register","N4"],
  ["しばらく","Shibaraku","little while","N4"],
  ["特に","Tokuni","particularly","N4"],
  ["空く","Aku","to open, to become empty (vacant)","N4"],
  ["計画","Keikakusuru","plan, project, schedule","N4"],
  ["通り","Toori","~ Street, ~ Avenue","N4"],
  ["下着","Shitagi","underwear","N4"],
  ["経済","Keizai","economics, finance, economy","N4"],
  ["こう","Kou","like this, this way","N4"],
  ["是非","Zehi","certainly, by all means; without fail","N4"],
  ["裏","Ura","reverse side, back","N4"],
  ["為","Tame","good, advantage, in order to","N4"],
  ["おいでになる","Oideninaru","(hon.) to be","N4"],
  ["変わる","Kawaru","to change (v.i.), to be transformed, to vary","N4"],
  ["以外","Igai","other than, with the exception of, excepting","N4"],
  ["済む","Sumu","to finish, to end","N4"],
  ["ハンバーグ","Hambaagu","hamburger steak","N4"],
  ["市","Shi","city","N4"],
  ["引き出し","Hikidashi","drawer","N4"],
  ["遊び","Asobi","play","N4"],
  ["支度","Shitakusuru","preparation","N4"],
  ["～始める","～hajimeru","to start doing ~","N4"],
  ["見える","Mieru","to be visible; -- polite verb meaning 来る (くる) --","N4"],
  ["十分","Juubun","enough","N4"],
  ["音","Oto","sound, note","N4"],
  ["きっと","Kitto","surely, definitely, undoubtedly, certainly","N4"],
  ["まず","Mazu","first (of all), to start with","N4"],
  ["遠く","Tooku","far away, distant","N4"],
  ["大体","Daitai","approximately; in most cases; in general; to begin with (same as もともと)","N4"],
  ["折れる","Oreru","to break, to be folded, to give in; to turn (a corner)","N4"],
  ["正しい","Tadashii","correct","N4"],
  ["輸入","Yunyuu","import","N4"],
  ["返事","Henji","reply, answer","N4"],
  ["都","To","metropolitan","N4"],
  ["産業","Sangyou","industry","N4"],
  ["伝える","Tsutaeru","to convey (a message); to tell, to report","N4"],
  ["お金持ち","Kanemochi; okanemochi","rich person","N4"],
  ["説明","Setsumei","explanation","N4"],
  ["島","Shima","island","N4"],
  ["道具","Dougu","tool","N4"],
  ["滑る","Suberu","to slide, to slip","N4"],
  ["それほど","Sorehodo","to that degree; extent","N4"],
  ["以上","Ijou","more than; this is all","N4"],
  ["～まま","～mama","as it is","N4"],
  ["特急","Tokkyuu","limited express (train faster than an express)","N4"],
  ["プレゼント","Purezento","present, gift","N4"],
  ["～(に) よると","～(ni) yoruto","according to ~","N4"],
  ["妻","Tsuma","wife (humble)","N4"],
  ["帰り","Kaeri","return, coming back","N4"],
  ["具合","Guai","condition, state, health","N4"],
  ["堅","Katai","solid, hard, firm","N4"],
  ["駐車場","Chuushajou","parking lot","N4"],
  ["スーツ","Suutsu","suit","N4"],
  ["危険","Kiken","danger, risk, hazard","N4"],
  ["髪","Kami","hair","N4"],
  ["天気予報","Tenkiyohou","weather forecast","N4"],
  ["彼女","Kanojo","girlfriend; she","N4"],
  ["間","Aida","space, interval","N4"],
  ["卒業","Sotsugyou","graduation","N4"],
  ["それで","Sorede","and (conj.), thereupon, because of that","N4"],
  ["枝","Eda","branch, twig","N4"],
  ["専門","Semmon","major; speciality","N4"],
  ["そろそろ","Sorosoro","gradually, soon","N4"],
  ["送る","Okuru","to send, to dispatch","N4"],
  ["あげる","Ageru","to give","N4"],
  ["騒ぐ","Sawagu","to make noise, to clamor","N4"],
  ["尋ねる","Tazuneru","to inquire (same as 質問する)","N4"],
  ["放送","Housousuru","broadcasting","N4"],
  ["政治","Seiji","politics","N4"],
  ["市民","Shimin","citizen","N4"],
  ["ファックス","Fakkusu","fax","N4"],
  ["負ける","Makeru","to lose (a game) (v.i.), to be defeated","N4"],
  ["指輪","Yubiwa","(finger) ring","N4"],
  ["田舎","Inaka","rural, countryside","N4"],
  ["見つける","Mitsukeru","to discover, to find (v.t.)","N4"],
  ["高校生","Koukousei","high school student","N4"],
  ["講義","Kougi","a lecture","N4"],
  ["そんなに","Sonnani","so much, like that","N4"],
  ["昼休み","Hiruyasumi","lunch break, noon recess","N4"],
  ["忘れ物","Wasuremono","lost article, something forgotten","N4"],
  ["下りる","Oriru","to get down, to go; come down","N4"],
  ["腕","Ude","arm (in reference to body)","N4"],
  ["訳","Wake","reason; explanation","N4"],
  ["承知","Shouchisuru","consent, acceptance","N4"],
  ["日記","Nikki","diary, journal","N4"],
  ["高校","Koukou; koutougakkou","high school; senior high school","N4"],
  ["似る","Niru","to resemble, to be similar","N4"],
  ["～おわる","～owaru","to finish doing ~","N4"],
  ["暖房","Dambou","heating","N4"],
  ["留守","Rusu","absence; not at home","N4"],
  ["割合","Wariai","rate, ratio, percentage","N4"],
  ["寺","Tera","Buddhist temple","N4"],
  ["慣れる","Nareru","to grow accustomed to","N4"],
  ["普通","Futsuu","common; usual","N4"],
  ["手伝う","Tetsudau","to help","N4"],
  ["なるほど","Naruhodo","I see; I now understand","N4"],
  ["くださる","Kudasaru","(hon.) to give, to confer","N4"],
  ["息子","Musuko","(humble) son","N4"],
  ["お子さん","Okosan","(someone else's) child (polite)","N4"],
  ["会場","Kaijou","venue, meeting place","N4"],
  ["笑う","Warau","to laugh, to smile","N4"],
  ["運ぶ","Hakobu","to transport, to carry","N4"],
  ["文学","Bungaku","literature","N4"],
  ["光","Hikari","light","N4"],
  ["お見舞い","Omimai","calling on someone who is ill, visit","N4"],
  ["席","Seki","a seat","N4"],
  ["～様","～sama","Mr., Mrs., Ms.","N4"],
  ["ご存じ","Gozonji","knowing, acquaintance","N4"],
  ["下る","Sagaru","to descend, to drop, to fall","N4"],
  ["字","Ji","letter; character","N4"],
  ["アジア","Ajia","Asia","N4"],
  ["褒める","Homeru","to praise; to say nice things","N4"],
  ["空く","Suku","to be empty (in reference to people), to be less crowded","N4"],
  ["あ","A","Ah","N4"],
  ["最も","Mottomo","most","N4"],
  ["合う","Au","to fit, to match","N4"],
  ["～代","～dai","~ age; period","N4"],
  ["最後","Saigo","last, end","N4"],
  ["値段","Nedan","price","N4"],
  ["退院","Taiinsuru","leaving hospital","N4"],
  ["展覧会","Tenrankai","exhibition","N4"],
  ["久しぶり","Hisashiburi","it has been a long time; for the first time in a long time","N4"],
  ["カーテン","Kaaten","curtain","N4"],
  ["汽車","Kisha","train (steam)","N4"],
  ["遅れる","Okureru","to (be) become late","N4"],
  ["見つかる","Mitsukaru","to be found (v.i.), to be discovered","N4"],
  ["召し上がる","Meshiagaru","-- honorific form of 食べる (たべる) and 飲む (のむ) --","N4"],
  ["太る","Futoru","to gain weight","N4"],
  ["注射","Chuusha","injection","N4"],
  ["様","You","way, manner, kind","N4"],
  ["～おき","～oki","after every ~","N4"],
  ["最初","Saisho","beginning, first","N4"],
  ["御～","Go～","honorable ~","N4"],
  ["安心","Anshin","peace of mind, relief","N4"],
  ["直る","Naoru","to be fixed","N4"],
  ["集める","Atsumeru","to collect, to gather (v.t.), to assemble","N4"],
  ["直す","Naosu","to correct (v.t.); to fix","N4"],
  ["続く","Tsuzuku","to be continued","N4"],
  ["先輩","Sempai","senior members of a group","N4"],
  ["約束","Yakusoku","arrangement, appointment, promise","N4"],
  ["世話","Sewasuru","looking after; to look after","N4"],
  ["近所","Kinjo","neighborhood","N4"],
  ["将来","Shourai","(in the) future; prospects","N4"],
  ["億","Oku","hundred million","N4"],
  ["数学","Suugaku","mathematics","N4"],
  ["文化","Bunka","culture","N4"],
  ["払う","Harau","to pay","N4"],
  ["習慣","Shuukan","custom (in reference to culture)","N4"],
  ["焼ける","Yakeru","to burn, to be roasted","N4"],
  ["君","Kimi","you (informal for men)","N4"],
  ["冷える","Hieru","to grow cold, to cool down","N4"],
  ["点く","Tsuku","to be started, to be switched on","N4"],
  ["この間","Konoaida","the other day, recently","N4"],
  ["かっこう","格好","appearance, manner, shape, form, posture","N4"],
  ["続ける","Tsuzukeru","to continue, to keep up","N4"],
  ["落す","Otosu","to drop, to lose","N4"],
  ["明日","Asu","tomorrow","N4"],
  ["出発","Shuppatsusuru","departure","N4"],
  ["拝見","Haikensuru","(humble) (polite) seeing, look at","N4"],
  ["割れる","Wareru","to break","N4"],
  ["背中","Senaka","back (of body)","N4"],
  ["新聞社","Shimbunsha","newspaper company","N4"],
  ["いじめる","Ijimeru","to bully, to torment","N4"],
  ["回る、回す","Mawaru、mawasu","to go around, to revolve","N4"],
  ["～君","～kun","Mr. (junior) ~, master ~","N4"],
  ["おっしゃる","Ossharu","-- honorific expression for いう --","N4"],
  ["眠い","Nemui","sleepy, drowsy","N4"],
  ["濡れる","Nureru","to get wet","N4"],
  ["倒れる","Taoreru","to collapse, to break down","N4"],
  ["スーパー (マーケット)","Suupaa (maaketto)","supermarket","N4"],
  ["アクセサリー","Akusesarii","accessory","N4"],
  ["考える","Kangaeru","to think (about); to consider","N4"],
  ["向かう","Mukau","to face, to go towards","N4"],
  ["自由","Jiyuu","freedom","N4"],
  ["仕方","Shikata","way (of doing something)","N4"],
  ["首","Kubi","neck","N4"],
  ["程","Hodo","degree, extent","N4"],
  ["代わり","Kawari","substitute, replacement","N4"],
  ["失敗","Shippai","failure, mistake","N4"],
  ["工業","Kougyou","(manufacturing) industry","N4"],
  ["移る","Utsuru","to move (from a house); to transfer (from a department); to shift","N4"],
  ["スーツケース","Suutsukeesu","suitcase","N4"],
  ["ひげ","Hige","beard","N4"],
  ["研究室","Kenkyuushitsu","the professor's office; laboratory","N4"],
  ["工場","Koujou","factory","N4"],
  ["紹介","Shoukai","an introduction","N4"],
  ["けれど","Keredo; keredomo","but, although","N4"],
  ["舟","Fune","ship, boat","N4"],
  ["動く","Ugoku","to move","N4"],
  ["～(に) ついて","～(ni) tsuite","about, concerning","N4"],
  ["コンサート","Konsaato","concert","N4"],
  ["虫","Mushi","insect","N4"],
  ["優しい","Yasashii","kind (person), gentle (person), easy (problem)","N4"],
  ["コンピュータ","Kompyuuta; kompyuutaa","computer","N4"],
  ["植える","Ueru","to plant","N4"],
  ["両方","Ryouhou","both sides, both parties","N4"],
  ["汚れる","Yogoreru","to become dirty","N4"],
  ["水泳","Suiei","swimming","N4"],
  ["経験","Keikensuru","experience","N4"],
  ["勝つ","Katsu","to win","N4"],
  ["砂","Suna","sand","N4"],
  ["警察","Keisatsu","police; police station","N4"],
  ["取り替える","Torikaeru","to exchange, to replace","N4"],
  ["急ぐ","Isogu","to hurry, to be in a hurry, to rush","N4"],
  ["簡単","Kantan","simple","N4"],
  ["参る","Mairu","humble expression for 行く and 来る","N4"],
  ["全然","Zenzen","not at all; wholly, entirely","N4"],
  ["特別","Tokubetsu","special","N4"],
  ["復習","Fukushuu","review (of lessons), revision","N4"],
  ["間に合う","Maniau","to be in time for","N4"],
  ["役に立つ","Yakunitatsu","to be helpful, to be useful","N4"],
  ["もうすぐ","Mousugu","very soon; in a few moments; days","N4"],
  ["真中","Mannaka","middle, center","N4"],
  ["戻る","Modoru","to return (v.i.); to come back","N4"],
  ["研究","Kenkyuu","study, research, investigation","N4"],
  ["ケーキ","Keeki","cake","N4"],
  ["草","Kusa","grass","N4"],
  ["込む","Komu","to be crowded","N4"],
  ["この頃","Konogoro","these days, nowadays","N4"],
  ["訪ねる","Tazuneru","to visit","N4"],
  ["下げる","Sageru","to lower (v.t.); to hang","N4"],
  ["花見","Hanami","cherry-blossom viewing","N4"],
  ["途中","Tochuu","on the way, midway","N4"],
  ["入院","Nyuuinsuru","hospitalization","N4"],
  ["乗り換える","Norikaeru","to transfer (trains), to change (bus, train, etc.)","N4"],
  ["別れる","Wakareru","to part from, to separate","N4"],
  ["～町","～chou","the town of ~","N4"],
  ["安全","Anzen","safety, security","N4"],
  ["看護婦","Kangofu","(female) nurse","N4"],
  ["見物","Kembutsu","sightseeing","N4"],
  ["相談","Soudansuru","consultation","N4"],
  ["ガソリンスタンド","Gasorinsutando","gas station, service station","N4"],
  ["テニス","Tenisu","tennis","N4"],
  ["眠る","Nemuru","to sleep","N4"],
  ["上がる","Agaru","to rise, to go up","N4"],
  ["翻訳","Honyaku","translation","N4"],
  ["食事","Shokujisuru","meal","N4"],
  ["おかげ","O陰","thanks or owing to","N4"],
  ["娘","Musume","daughter (humble)","N4"],
  ["湯","Yu","hot water","N4"],
  ["競争","Kyousou","competition, contest","N4"],
  ["会議","Kaigi","business meeting; conference","N4"],
  ["湖","Mizuumi","lake","N4"],
  ["集まる","Atsumaru","to gather (v.i.), to collect","N4"],
  ["～にくい","～nikui","difficult to do ~","N4"],
  ["生活","Seikatsusuru","living, life; to live","N4"],
  ["糸","Ito","thread","N4"],
  ["関係","Kankei","relation(ship), connection","N4"],
  ["ピアノ","Piano","piano","N4"],
  ["～目","～me","number ~ sequence, ~nd; ~th","N4"],
  ["番組","Bangumi","broadcast program","N4"],
  ["急","Kyuu","urgent, sudden; steep","N4"],
  ["棚","Tana","shelves, rack","N4"],
  ["木綿","Momen","cotton","N4"],
  ["輸出","Yushutsusuru","export","N4"],
  ["タイプ","Taipu","type, style","N4"],
  ["すり","Suri","pickpocket","N4"],
  ["うれしい","嬉shii","to be happy; to be glad","N4"],
  ["アルコール","Arukooru","alcohol","N4"],
  ["ソフト","Sofuto","soft; soft hat; software","N4"],
  ["神社","Jinja","Shinto shrine","N4"],
  ["大分","Daibu","fairly well, to a large extent, considerably, pretty much","N4"],
  ["楽しみ","Tanoshimi","pleasure, joy","N4"],
  ["趣味","Shumi","hobby; pastime","N4"],
  ["電報","Dempou","telegram","N4"],
  ["家内","Kanai","(one's own) wife","N4"],
  ["指","Yubi","finger","N4"],
  ["これから","Korekara","from now on, after this","N4"],
  ["たまに","Tamani","occasionally","N4"],
  ["社会","Shakai","society","N4"],
  ["作法","Sahou","manners, etiquette, propriety","N3"],
  ["様々","Samazama","varied, various","N3"],
  ["冷ます","Samasu","to cool, to let cool","N3"],
  ["覚ます","Samasu","to awaken","N3"],
  ["冷める","Sameru","to become cool, to wear off","N3"],
  ["覚める","Sameru","to wake, to wake up","N3"],
  ["左右","Sayuu","left and right; influence","N3"],
  ["皿","Sara","plate, dish","N3"],
  ["更に","Sarani","furthermore, moreover","N3"],
  ["去る","Saru","to leave, to go away","N3"],
  ["猿","Saru","monkey","N3"],
  ["騒ぎ","Sawagi","uproar, disturbance","N3"],
  ["参加","Sanka","participation","N3"],
  ["参考","Sankou","reference, consultation","N3"],
  ["賛成","Sansei","approval, agreement","N3"],
  ["酸性","Sansei","acidity","N3"],
  ["酸素","Sanso","oxygen","N3"],
  ["氏","Shi","family name, lineage","N3"],
  ["詩","Shi","poem; poetry","N3"],
  ["幸せ","Shiawase","happiness, blessing","N3"],
  ["ジーンズ","Jiinzu","jeans","N3"],
  ["ジェット機","Jettoki","jet plane","N3"],
  ["四角","Shikaku","square","N3"],
  ["直に","Jikani","immediately, readily, directly","N3"],
  ["しかも","Shikamo","moreover, furthermore, besides, plus","N3"],
  ["四季","Shiki","four seasons","N3"],
  ["直","Jiki","immediately, soon, shortly","N3"],
  ["時期","Jiki","time, season, period","N3"],
  ["支給","Shikyuu","payment, allowance","N3"],
  ["至急","Shikyuu","urgent, pressing","N3"],
  ["しきりに","Shikirini","frequently, repeatedly, eagerly","N3"],
  ["刺激","Shigeki","stimulus, impetus, incentive","N3"],
  ["資源","Shigen","resources","N3"],
  ["事件","Jiken","event, affair, incident","N3"],
  ["時刻","Jikoku","time, hour","N3"],
  ["自殺","Jisatsu","suicide","N3"],
  ["事実","Jijitsu","fact, truth, reality","N3"],
  ["支出","Shishutsu","expenditure, expenses","N3"],
  ["事情","Jijou","circumstances, situation, reasons","N3"],
  ["詩人","Shijin","poet","N3"],
  ["自身","Jishin","oneself","N3"],
  ["沈む","Shizumu","to sink; to feel depressed","N3"],
  ["自然","Shizen","nature, spontaneous","N3"],
  ["思想","Shisou","thought, idea","N3"],
  ["舌","Shita","tongue","N3"],
  ["次第","Shidai","order; circumstances; immediate(ly)","N3"],
  ["従う","Shitagau","to abide (by the rules), to obey","N3"],
  ["したがって","Shitagatte","therefore, consequently","N3"],
  ["親しい","Shitashii","intimate, close (e.g., friend)","N3"],
  ["質","Shitsu","quality, nature (of person)","N3"],
  ["失業","Shitsugyou","unemployment","N3"],
  ["湿気","Shikke","moisture, humidity, dampness","N3"],
  ["実験","Jikken","lab work; experiment","N3"],
  ["実現","Jitsugen","implementation, materialization, realization","N3"],
  ["実行","Jikkou","practice, execution (e.g., program), realization","N3"],
  ["実際","Jissai","in fact; in actuality","N3"],
  ["実施","Jisshi","enforcement, carry out, operation","N3"],
  ["湿度","Shitsudo","humidity","N3"],
  ["じっと","Jitto","patiently, quietly","N3"],
  ["実に","Jitsuni","indeed, truly, surely","N3"],
  ["実は","Jitsuha","actually; in fact","N3"],
  ["失望","Shitsubou","disappointment, despair","N3"],
  ["実力","Jitsuryoku","ability; force","N3"],
  ["支店","Shiten","branch store (office)","N3"],
  ["指導","Shidou","leadership, guidance, coaching","N3"],
  ["自動","Jidou","automatic, self-motion","N3"],
  ["児童","Jidou","children, juvenile","N3"],
  ["品","Shina","thing, article, goods","N3"],
  ["支配","Shihai","rule, control, direction","N3"],
  ["芝居","Shibai","play, drama","N3"],
  ["しばしば","Shibashiba","often, again and again, frequently","N3"],
  ["芝生","Shibafu","lawn","N3"],
  ["支払","Shiharai","payment","N3"],
  ["支払う","Shiharau","to pay","N3"],
  ["死亡","Shibou","death","N3"],
  ["資本","Shihon","funds, capital","N3"],
  ["姉妹","Shimai","sisters","N3"],
  ["しまった (かん)","Shimatta (kan)","Damn it!","N3"],
  ["自慢","Jiman","pride, boast","N3"],
  ["地味","Jimi","quiet, plain, conservative","N3"],
  ["示す","Shimesu","to show, to indicate","N3"],
  ["占める","Shimeru","to take up; to account for","N3"],
  ["湿る","Shimeru","to be wet, to be damp","N3"],
  ["下","Shimo","under, below, beneath","N3"],
  ["霜","Shimo","frost","N3"],
  ["借金","Shakkin","debt, loan, liabilities","N3"],
  ["しゃべる","Shaberu","to talk, to chat, to chatter (same as 話す (はなす))","N3"],
  ["週","Shuu","week","N3"],
  ["州","Shuu","state, province","N3"],
  ["銃","Juu","gun","N3"],
  ["周囲","Shuui","surroundings, circumference, environs","N3"],
  ["収穫","Shuukaku","harvest, crop, ingathering","N3"],
  ["宗教","Shuukyou","religion","N3"],
  ["重視","Juushi","importance, stress","N3"],
  ["就職","Shuushoku","finding employment","N3"],
  ["ジュース","Juusu","juice, soft drink; deuce","N3"],
  ["修正","Shuusei","amendment, correction","N3"],
  ["重体","Juutai","seriously ill, critical state","N3"],
  ["渋滞","Juutai","congestion (e.g., traffic), delay","N3"],
  ["重大","Juudai","serious, important","N3"],
  ["住宅","Juutaku","resident, housing","N3"],
  ["集団","Shuudan","group, mass","N3"],
  ["集中","Shuuchuu","concentration, focusing the mind","N3"],
  ["収入","Shuunyuu","income, revenue","N3"],
  ["住民","Juumin","inhabitants, residents","N3"],
  ["重要","Juuyou","important, essential","N3"],
  ["修理","Shuuri","repairing, mending","N3"],
  ["主義","Shugi","doctrine, cause, principle","N3"],
  ["宿泊","Shukuhaku","lodging","N3"],
  ["手術","Shujutsu","surgical operation","N3"],
  ["首相","Shushou","Prime Minister","N3"],
  ["手段","Shudan","means, way, measure","N3"],
  ["主張","Shuchou","claim, insistence, assertion","N3"],
  ["出場","Shutsujou","participation","N3"],
  ["出身","Shusshin","come from","N3"],
  ["出版","Shuppan","publication","N3"],
  ["首都","Shuto","capital city","N3"],
  ["主婦","Shufu","housewife","N3"],
  ["主要","Shuyou","chief, main","N3"],
  ["需要","Juyou","demand","N3"],
  ["種類","Shurui","variety, kind","N3"],
  ["順","Jun","order, turn","N3"],
  ["瞬間","Shunkan","moment, second","N3"],
  ["順調","Junchou","doing well","N3"],
  ["順番","Jumban","turn (in line), order of things","N3"],
  ["使用","Shiyou","use (same as 使うこと (つかうこと)), application, employment, utilization","N3"],
  ["小","Shou","small","N3"],
  ["章","Shou","chapter, section; medal","N3"],
  ["賞","Shou","prize, award","N3"],
  ["上","Jou","first volume; superior quality; governmental","N3"],
  ["障害","Shougai","obstacle, impediment","N3"],
  ["奨学金","Shougakukin","scholarship","N3"],
  ["乗客","Joukyaku","passenger","N3"],
  ["上京","Joukyou","proceeding to the capital (Tokyo)","N3"],
  ["状況","Joukyou","state of affairs, situation","N3"],
  ["条件","Jouken","conditions, terms","N3"],
  ["正午","Shougo","noon, mid-day","N3"],
  ["正直","Shoujiki","honesty, integrity, frankness","N3"],
  ["常識","Joushiki","common sense","N3"],
  ["少女","Shoujo","young girl","N3"],
  ["少々","Shoushou","a little; short (time) (formal for 少し (すこし))","N3"],
  ["症状","Shoujou","symptoms, condition","N3"],
  ["生じる","Shoujiru","to occur, to arise, to be generated","N3"],
  ["状態","Joutai","condition, situation","N3"],
  ["上達","Joutatsu","improvement, advance","N3"],
  ["冗談","Joudan","a joke","N3"],
  ["上等","Joutou","first class, very good","N3"],
  ["衝突","Shoutotsu","collision, conflict","N3"],
  ["商人","Shounin","trader, shopkeeper, merchant","N3"],
  ["承認","Shounin","recognition, approval","N3"],
  ["少年","Shounen","boys, juveniles","N3"],
  ["商売","Shoubai","trade, business, commerce","N3"],
  ["消費","Shouhi","consumption, expenditure","N3"],
  ["商品","Shouhin","commodity, merchandise","N3"],
  ["賞品","Shouhin","prize, trophy","N3"],
  ["消防","Shoubou","fire fighting, fire department","N3"],
  ["情報","Jouhou","information, (military) intelligence","N3"],
  ["証明","Shoumei","proof, verification","N3"],
  ["省略","Shouryaku","omission, abbreviation, abridgment","N3"],
  ["女王","Joou","queen","N3"],
  ["職","Shoku","employment","N3"],
  ["職業","Shokugyou","occupation, business","N3"],
  ["食卓","Shokutaku","dining table","N3"],
  ["食品","Shokuhin","foodstuff","N3"],
  ["植物","Shokubutsu","plant, vegetation","N3"],
  ["食物","Shokumotsu","food, foodstuff","N3"],
  ["食欲","Shokuyoku","appetite (for food)","N3"],
  ["食料","Shokuryou","food","N3"],
  ["食糧","Shokuryou","provisions, rations","N3"],
  ["書斎","Shosai","study, den","N3"],
  ["女子","Joshi","woman, girl","N3"],
  ["助手","Joshu","helper, assistant","N3"],
  ["徐々に","Jojoni","slowly, little by little","N3"],
  ["署名","Shomei","signature","N3"],
  ["書物","Shomotsu","books","N3"],
  ["女優","Joyuu","actress","N3"],
  ["処理","Shori","processing, treatment, disposition","N3"],
  ["書類","Shorui","documents, official papers","N3"],
  ["知らせ","Shirase","notice","N3"],
  ["尻","Shiri","buttocks, bottom","N3"],
  ["知合い","Shiriai","acquaintance","N3"],
  ["印","Shirushi","mark; symbol; evidence","N3"],
  ["城","Shiro","castle","N3"],
  ["進学","Shingaku","going on to university","N3"],
  ["神経","Shinkei","nerve, sensitivity","N3"],
  ["真剣","Shinken","seriousness, earnestness","N3"],
  ["信仰","Shinkou","(religious) faith, belief","N3"],
  ["信号","Shingou","traffic lights, signal, semaphore","N3"],
  ["人工","Jinkou","artificial, man made, human work,","N3"],
  ["深刻","Shinkoku","serious","N3"],
  ["診察","Shinsatsu","medical examination (of a patient)","N3"],
  ["人種","Jinshu","race (of people)","N3"],
  ["信じる","Shinjiru","to believe","N3"],
  ["人生","Jinsei","(human) life (e.g., conception to death)","N3"],
  ["親戚","Shinseki","relative(s)","N3"],
  ["新鮮","Shinsen","fresh","N3"],
  ["心臓","Shinzou","heart","N3"],
  ["身体","Shintai","the body","N3"],
  ["身長","Shinchou","height (of body), stature","N3"],
  ["慎重","Shinchou","careful, prudent, cautious","N3"],
  ["審判","Shimpan","umpire, referee, judgment","N3"],
  ["人物","Jimbutsu","character, personality, talented man","N3"],
  ["進歩","Shimpo","improvement, progress, development","N3"],
  ["親友","Shinyuu","close friend, buddy","N3"],
  ["信用","Shinyou","confidence, dependence","N3"],
  ["信頼","Shinrai","reliance, trust, confidence","N3"],
  ["心理","Shinri","mentality","N3"],
  ["人類","Jinrui","mankind, humanity","N3"],
  ["巣","Su","nest, breeding place","N3"],
  ["酢","Su","vinegar","N3"],
  ["図","Zu","figure, drawing, illustration","N3"],
  ["水準","Suijun","level, standard","N3"],
  ["推薦","Suisen","recommendation","N3"],
  ["スイッチ","Suitchi","switch","N3"],
  ["睡眠","Suimin","sleep","N3"],
  ["数","Suu","number, figure","N3"],
  ["数字","Suuji","numeral, figure","N3"],
  ["スープ","Suupu","(Western) soup","N3"],
  ["末","Sue","the end of, powder","N3"],
  ["姿","Sugata","figure, shape, appearance","N3"],
  ["スキー","Sukii","ski","N3"],
  ["救う","Sukuu","to rescue from, to help out of","N3"],
  ["すくなくとも","Sukunakutomo","at least","N3"],
  ["優れる","Sugureru","to surpass, to outstrip, to excel","N3"],
  ["スケート","Sukeeto","skate(s), skating","N3"],
  ["スケジュール","Sukejuuru","schedule","N3"],
  ["少しも","Sukoshimo","anything of, not one bit","N3"],
  ["過ごす","Sugosu","to pass, to spend (time)","N3"],
  ["筋","Suji","muscle, string, line","N3"],
  ["進める","Susumeru","to advance, to promote, to hasten","N3"],
  ["勧める","Susumeru","to urge (someone) to do (something), to recommend","N3"],
  ["スター","Sutaa","star","N3"],
  ["スタイル","Sutairu","style","N3"],
  ["スタンド","Sutando","stand","N3"],
  ["頭痛","Zutsuu","headache","N3"],
  ["ずっと","Zutto","for a long time; all the time; consecutively","N3"],
  ["すっぱい","Suppai","sour, acid","N3"],
  ["すてき","Suteki","lovely, great","N3"],
  ["既に","Sudeni","already (same as もう)","N3"],
  ["すなわち","Sunawachi","that is, namely, e.g.","N3"],
  ["スピーチ","Supiichi","speech","N3"],
  ["全て","Subete","all, the whole, entirely","N3"],
  ["済ませる","Sumaseru","to be finished","N3"],
  ["角","Sumi","corner","N3"],
  ["墨","Sumi","ink","N3"],
  ["すみません (かん)","Sumimasen (kan)","sorry, excuse me","N3"],
  ["澄む","Sumu","to clear (e.g., weather), to become transparent","N3"],
  ["清む","Sumu","to clear (e.g., weather), to become transparent","N3"],
  ["刷る","Suru","to print","N3"],
  ["為る","Suru","to do, to attempt","N3"],
  ["鋭い","Surudoi","pointed, sharp","N3"],
  ["すれ違う","Surechigau","to pass by one another","N3"],
  ["ずれる","Zureru","move, off the point","N3"],
  ["正","Sei","(logical) true, regular","N3"],
  ["生","Sei","birth","N3"],
  ["性","Sei","sex, gender","N3"],
  ["姓","Sei","surname, family name","N3"],
  ["所為","Sei","cause, reason, fault","N3"],
  ["税","Zei","tax","N3"],
  ["性格","Seikaku","character, personality","N3"],
  ["正確","Seikaku","accurate, punctuality, exact","N3"],
  ["世紀","Seiki","century","N3"],
  ["請求","Seikyuu","claim, demand, request","N3"],
  ["税金","Zeikin","tax, duty","N3"],
  ["清潔","Seiketsu","clean","N3"],
  ["制限","Seigen","restriction, restraint, limitation","N3"],
  ["成功","Seikou","success, hit","N3"],
  ["正式","Seishiki","official, formal","N3"],
  ["性質","Seishitsu","nature, property, disposition","N3"],
  ["精神","Seishin","mind, soul, spirit","N3"],
  ["成人","Seijin","adult","N3"],
  ["精々","Seizei","at the most, at best","N3"],
  ["成績","Seiseki","grade (i.e., on a test), academic record","N3"],
  ["製造","Seizou","manufacture, production","N3"],
  ["贅沢","Zeitaku","luxury, extravagance","N3"],
  ["成長","Seichou","growth","N3"],
  ["生長","Seichou","growth","N3"],
  ["制度","Seido","system, institution","N3"],
  ["青年","Seinen","youth, young man","N3"],
  ["生年月日","Seinengappi","birth date","N3"],
  ["製品","Seihin","manufactured goods, finished goods","N3"],
  ["政府","Seifu","government, administration","N3"],
  ["生物","Seibutsu","living thing, organism","N3"],
  ["生命","Seimei","life","N3"],
  ["整理","Seiri","sorting, arrangement","N3"],
  ["咳","Seki","cough","N3"],
  ["石炭","Sekitan","coal","N3"],
  ["責任","Sekinin","duty, responsibility","N3"],
  ["石油","Sekiyu","oil, petroleum, kerosene","N3"],
  ["世間","Seken","world, society","N3"],
  ["説","Setsu","theory","N3"],
  ["積極的","Sekkyokuteki","positive, active, proactive","N3"],
  ["設計","Sekkei","plan, design","N3"],
  ["絶対","Zettai","definitely, without fail, absoluteness","N3"],
  ["セット","Setto","set","N3"],
  ["愛","Ai","love","N3"],
  ["相変わらず","Aikawarazu","as ever, as usual","N3"],
  ["愛情","Aijou","love, affection","N3"],
  ["合図","Aizu","sign, signal","N3"],
  ["アイスクリーム","Aisukuriimu","ice cream","N3"],
  ["愛する","Aisuru","to love","N3"],
  ["相手","Aite","partner; addressee; the person you are talking to","N3"],
  ["あいにく","Ainiku","unfortunately","N3"],
  ["遭う","Au","to meet, to encounter (undesirable nuance)","N3"],
  ["アウト","Auto","out","N3"],
  ["明かり","Akari","lamplight, light (in general)","N3"],
  ["空き","Aki","vacancy, opening, space","N3"],
  ["明らか","Akiraka","obvious, clear","N3"],
  ["諦める","Akirameru","to give up, to abandon","N3"],
  ["飽きる","Akiru","to get tired of, to lose interest in","N3"],
  ["握手","Akushu","handshake","N3"],
  ["悪魔","Akuma","devil, demon, evil spirit","N3"],
  ["明ける","Akeru","to dawn, to become daylight","N3"],
  ["揚げる","Ageru","to lift, to fry","N3"],
  ["挙げる","Ageru","to raise; to list, to cite","N3"],
  ["預かる","Azukaru","to keep (something) for (someone)","N3"],
  ["預ける","Azukeru","to give into custody, to deposit","N3"],
  ["汗","Ase","sweat, perspiration","N3"],
  ["与える","Ataeru","to give","N3"],
  ["温かい","Atatakai","warm","N3"],
  ["暖まる","Atatamaru","to warm up","N3"],
  ["温まる","Atatamaru","to warm oneself, to get warm","N3"],
  ["暖める","Atatameru","to warm (up to someone/something), to heat (up to someone/something)","N3"],
  ["温める","Atatameru","to warm, to heat","N3"],
  ["辺り","Atari","vicinity, nearby","N3"],
  ["当たり前","Atarimae","usual, common, obvious","N3"],
  ["当たる","Ataru","to be hit, to be successful","N3"],
  ["あちこち","Achikochi","here and there","N3"],
  ["扱う","Atsukau","to treat, to handle, to deal with","N3"],
  ["集まり","Atsumari","gathering, meeting, collection","N3"],
  ["当てる","Ateru","to hit; to apply to","N3"],
  ["跡","Ato","trace; remains; scar","N3"],
  ["穴","Ana","hole","N3"],
  ["油","Abura","oil","N3"],
  ["脂","Abura","fat","N3"],
  ["誤り","Ayamari","error","N3"],
  ["粗","Ara","defect, flaw, fault","N3"],
  ["嵐","Arashi","storm","N3"],
  ["争う","Arasou","to dispute, to argue, to fight","N3"],
  ["新た","Arata","new, fresh","N3"],
  ["あらゆる","Arayuru","all, every","N3"],
  ["表す","Arawasu","to express, to show","N3"],
  ["現す","Arawasu","to show, to appear, to reveal","N3"],
  ["著す","Arawasu","to write, to publish","N3"],
  ["現れ","Araware","expression, indication, sign","N3"],
  ["現れる","Arawareru","to appear (v.i.), to become visible; to express","N3"],
  ["ありがとう","Arigatou","Thank you","N3"],
  ["或","Aru","a certain..., some...","N3"],
  ["あるいは","Aruiha","or, perhaps","N3"],
  ["アルバム","Arubamu","album","N3"],
  ["泡","Awa","bubble, foam","N3"],
  ["合わせる","Awaseru","to combine","N3"],
  ["慌てる","Awateru","to become confused、to panic","N3"],
  ["哀れ","Aware","helpless, pity, pathetic","N3"],
  ["案","An","plan, scheme, proposal","N3"],
  ["案外","Angai","unexpectedly","N3"],
  ["暗記","Anki","memorization, learning by heart","N3"],
  ["安定","Antei","stability, equilibrium","N3"],
  ["あんなに","Annani","to that extent, to that degree","N3"],
  ["あんまり","Ammari","not very, not much","N3"],
  ["胃","I","stomach","N3"],
  ["委員","Iin","committee member","N3"],
  ["意外","Igai","unexpected, surprising","N3"],
  ["行き","Iki","going","N3"],
  ["行き","Yuki","going","N3"],
  ["息","Iki","breath","N3"],
  ["勢い","Ikioi","force, vigor, momentum","N3"],
  ["生き物","Ikimono","living thing, creature","N3"],
  ["いけない","Ikenai","must not do, bad, wrong","N3"],
  ["医師","Ishi","doctor, physician","N3"],
  ["意思","Ishi","intention, purpose","N3"],
  ["意志","Ishi","will, volition","N3"],
  ["維持","Iji","maintenance, preservation","N3"],
  ["意識","Ishiki","consciousness, senses","N3"],
  ["異常","Ijou","strangeness, abnormality, disorder","N3"],
  ["意地悪","Ijiwaru","malicious, mean, unkind","N3"],
  ["泉","Izumi","spring, fountain","N3"],
  ["いずれ","Izure","where, which, who","N3"],
  ["以前","Izen","in the past; before","N3"],
  ["板","Ita","board, plank","N3"],
  ["偉大","Idai","greatness","N3"],
  ["抱く","Idaku","to hold (v.t.) (written expression), to embrace, to harbor","N3"],
  ["いたずら","Itazura","trick, practical joke","N3"],
  ["いただきます","Itadakimasu","expression of gratitude before meals","N3"],
  ["痛み","Itami","pain, ache, sore","N3"],
  ["至る","Itaru","to come, to arrive","N3"],
  ["市","Ichi","market, fair","N3"],
  ["位置","Ichi","place, position","N3"],
  ["一時","Ichiji","for a time, temporarily","N3"],
  ["一度に","Ichidoni","all at once","N3"],
  ["市場","Ichiba","market, bazaar","N3"],
  ["いつか","Itsuka","sometime, one day","N3"],
  ["一家","Ikka","family, clan","N3"],
  ["一種","Isshu","a species, a kind, a variety","N3"],
  ["一瞬","Isshun","a moment, an instant","N3"],
  ["一生","Isshou","throughout (one's) life","N3"],
  ["一層","Issou","much more, still more","N3"],
  ["一体","Ittai","one object; body; what on earth?; generally","N3"],
  ["一致","Itchi","agreement; conformity","N3"],
  ["いつでも","Itsudemo","(at) any time, always","N3"],
  ["いつのまにか","Itsunomanika","before one knows","N3"],
  ["一般","Ippan","general, average","N3"],
  ["一方","Ippou","on the other hand; meanwhile","N3"],
  ["いつまでも","Itsumademo","forever, for good, eternally","N3"],
  ["移動","Idou","migration, movement","N3"],
  ["従兄弟","Itoko","cousin (male)","N3"],
  ["従姉妹","Itoko","cousin (female)","N3"],
  ["稲","Ine","rice-plant","N3"],
  ["居眠り","Inemuri","dozing, nodding off","N3"],
  ["命","Inochi","life","N3"],
  ["違反","Ihan","violation (of law), infringement","N3"],
  ["衣服","Ifuku","clothes","N3"],
  ["居間","Ima","living room","N3"],
  ["今に","Imani","before long, soon","N3"],
  ["今にも","Imanimo","at any time, soon","N3"],
  ["イメージ","Imeeji","one's image","N3"],
  ["否","Iya","no, the noes","N3"],
  ["以来","Irai","since, henceforth","N3"],
  ["依頼","Irai","request; dependence","N3"],
  ["いらいら","Iraira","getting nervous, irritation","N3"],
  ["いらっしゃい","Irasshai","welcome","N3"],
  ["医療","Iryou","medical care, medical treatment","N3"],
  ["岩","Iwa","rock","N3"],
  ["祝い","Iwai","celebration, festival","N3"],
  ["祝う","Iwau","to congratulate, to celebrate","N3"],
  ["言わば","Iwaba","so to speak","N3"],
  ["いわゆる","Iwayuru","the so-called, so-to-speak","N3"],
  ["インク","Inku","ink","N3"],
  ["印刷","Insatsu","printing","N3"],
  ["印象","Inshou","impression","N3"],
  ["引退","Intai","retirement","N3"],
  ["インタビュー","Intabyuu","interview","N3"],
  ["引用","Inyou","quotation, citation","N3"],
  ["ウイスキー","Uisukii","whiskey","N3"],
  ["上","Uwa","upper, outer, surface","N3"],
  ["魚","Uo","fish","N3"],
  ["うがい","Ugai","gargling","N3"],
  ["受け取る","Uketoru","to receive, to get, to accept","N3"],
  ["動かす","Ugokasu","to move, to shift","N3"],
  ["兎","Usagi","rabbit, hare","N3"],
  ["牛","Ushi","cattle, cow","N3"],
  ["失う","Ushinau","to lose, to part with","N3"],
  ["疑う","Utagau","to doubt, to distrust","N3"],
  ["宇宙","Uchuu","universe, cosmos, space","N3"],
  ["討つ","Utsu","to attack, to avenge","N3"],
  ["撃つ","Utsu","to attack, to shoot","N3"],
  ["うっかり","Ukkari","carelessly; inadvertently","N3"],
  ["映す","Utsusu","to project, to reflect, to cast (shadow)","N3"],
  ["訴える","Uttaeru","to complain, to appeal, to sue (a person)","N3"],
  ["写る","Utsuru","to be photographed, to be projected","N3"],
  ["映る","Utsuru","to be reflected, to come out (photo)","N3"],
  ["うなる","Unaru","to groan, to moan","N3"],
  ["奪う","Ubau","to rob, to deprive","N3"],
  ["馬","Uma","horse; promoted bishop (in Japanese chess known as shogi)","N3"],
  ["生まれ","Umare","birth, birth-place","N3"],
  ["有無","Umu","yes or no, presence or absence","N3"],
  ["梅","Ume","plum, lowest (of a three-tier ranking system)","N3"],
  ["埋める","Umeru","to bury, to fill up, to fill (a seat, a vacant position)","N3"],
  ["裏切る","Uragiru","to betray, to turn traitor","N3"],
  ["羨ましい","Urayamashii","envious, enviable","N3"],
  ["売れる","Ureru","to be sold","N3"],
  ["噂","Uwasa","rumor, gossip","N3"],
  ["運","Un","fortune, luck","N3"],
  ["運転","Unten","operation, driving","N3"],
  ["柄","E","handle (of a sword, dagger, etc.), grip","N3"],
  ["永遠","Eien","eternity, perpetuity, immortality","N3"],
  ["永久","Eikyuu","eternity, perpetuity, immortality","N3"],
  ["影響","Eikyou","influence, effect","N3"],
  ["営業","Eigyou","business, trade, management","N3"],
  ["衛星","Eisei","satellite","N3"],
  ["栄養","Eiyou","nutrition, nourishment","N3"],
  ["笑顔","Egao","smile (on one's face)","N3"],
  ["描く","Egaku","to draw, to depict, to describe","N3"],
  ["餌","Esa","feed, bait","N3"],
  ["エネルギー","Enerugii","energy (GER: energie)","N3"],
  ["得る","Eru","to get, to gain, to win, to learn","N3"],
  ["得る","Uru","to get, to gain, to win","N3"],
  ["円","En","circle, yen","N3"],
  ["延期","Enki","postponement, adjournment","N3"],
  ["演技","Engi","acting, performance","N3"],
  ["援助","Enjo","assistance, aid, support","N3"],
  ["エンジン","Enjin","engine","N3"],
  ["演説","Enzetsu","speech, address","N3"],
  ["演奏","Ensou","musical performance","N3"],
  ["老い","Oi","old age, the aged","N3"],
  ["追い付く","Oitsuku","to overtake, to catch up (with)","N3"],
  ["王","Ou","king","N3"],
  ["追う","Ou","to chase, to run after","N3"],
  ["応援","Ouen","aid, assistance, help","N3"],
  ["王様","Ousama","king","N3"],
  ["王子","Ouji","prince","N3"],
  ["応じる","Oujiru","to adapt, to respond, to comply with","N3"],
  ["横断","Oudan","crossing","N3"],
  ["終える","Oeru","to finish","N3"],
  ["大いに","Ooini","much, considerably (same as 大変 (たいへん)), greatly","N3"],
  ["覆う","Oou","to cover, to hide, to conceal","N3"],
  ["大家","Ooya","landlord","N3"],
  ["丘","Oka","hill, height","N3"],
  ["沖","Oki","open sea","N3"],
  ["奥","Oku","interior, inner part","N3"],
  ["贈る","Okuru","to present, to give to, to award to","N3"],
  ["起こる","Okoru","to occur, to happen","N3"],
  ["押える","Osaeru","to stop, to restrain, to press down","N3"],
  ["幼い","Osanai","very young, childish","N3"],
  ["収める","Osameru","to store to pay, to supply","N3"],
  ["納める","Osameru","to store to pay, to supply","N3"],
  ["治める","Osameru","to govern, to manage; to subdue","N3"],
  ["お辞儀","Ojigi","bow","N3"],
  ["お洒落","Oshare","smartly dressed, fashion-conscious","N3"],
  ["お喋り","Oshaberi","chattering, talk","N3"],
  ["汚染","Osen","pollution, contamination","N3"],
  ["恐らく","Osoraku","perhaps","N3"],
  ["恐れる","Osoreru","to fear, to be afraid of","N3"],
  ["恐ろしい","Osoroshii","terrible, dreadful","N3"],
  ["教わる","Osowaru","to be taught","N3"],
  ["お互い","Otagai","mutual, reciprocal, each other","N3"],
  ["穏やか","Odayaka","calm, gentle, quiet","N3"],
  ["男の人","Otokonohito","man","N3"],
  ["大人しい","Otonashii","obedient, docile, quiet","N3"],
  ["劣る","Otoru","to fall behind, to be inferior to","N3"],
  ["鬼","Oni","ogre, demon, 'it' (e.g.,in a game of tag)","N3"],
  ["帯","Obi","band, sash","N3"],
  ["お昼","Ohiru","lunch, noon","N3"],
  ["オフィス","Ofisu","office","N3"],
  ["溺れる","Oboreru","to be drowned, to indulge in","N3"],
  ["お前","Omae","you (sing), presence (of a high personage)","N3"],
  ["おめでとう","Omedetou","Congratulations!, an auspicious occasion!","N3"],
  ["お目に掛かる","Omenikakaru","meet ~, see ~","N3"],
  ["思い付く","Omoitsuku","to think of, to hit upon","N3"],
  ["思い出","Omoide","memories, recollections, reminiscence","N3"],
  ["主に","Omoni","mainly, primarily","N3"],
  ["思わず","Omowazu","unintentional, spontaneous","N3"],
  ["泳ぎ","Oyogi","swimming","N3"],
  ["およそ","Oyoso","about, roughly, approximately","N3"],
  ["及ぼす","Oyobosu","to exert, to cause, to exercise","N3"],
  ["下す","Orosu","to lower, to let go down","N3"],
  ["降ろす","Orosu","to take down, to launch, to drop","N3"],
  ["卸す","Orosu","to sell wholesale, grated (vegetables)","N3"],
  ["音","On","sound, note","N3"],
  ["恩","On","favor, obligation, debt of gratitude","N3"],
  ["温暖","Ondan","warmth","N3"],
  ["温度","Ondo","temperature","N3"],
  ["可","Ka","passable","N3"],
  ["蚊","Ka","mosquito","N3"],
  ["課","Ka","department, division","N3"],
  ["カー","Kaa","car","N3"],
  ["カード","Kaado","card, curd","N3"],
  ["貝","Kai","shell, shellfish","N3"],
  ["害","Gai","harm, damage","N3"],
  ["会員","Kaiin","member, the membership","N3"],
  ["絵画","Kaiga","picture, painting","N3"],
  ["海外","Kaigai","foreign, abroad, overseas","N3"],
  ["会計","Kaikei","account, finance","N3"],
  ["解決","Kaiketsu","settlement, solution, resolution","N3"],
  ["会合","Kaigou","meeting, assembly","N3"],
  ["外交","Gaikou","diplomacy","N3"],
  ["開始","Kaishi","start, commencement, beginning","N3"],
  ["解釈","Kaishaku","explanation, interpretation","N3"],
  ["外出","Gaishutsu","outing, going out","N3"],
  ["改善","Kaizen","betterment, improvement","N3"],
  ["快適","Kaiteki","pleasant, agreeable","N3"],
  ["回復","Kaifuku","recovery (from illness), rehabilitation, restoration","N3"],
  ["飼う","Kau","to keep; to own (a pet); to raise; to feed","N3"],
  ["帰す","Kaesu","to send back","N3"],
  ["代える","Kaeru","to exchange, to interchange, to substitute","N3"],
  ["替える","Kaeru","to exchange, to interchange, to substitute","N3"],
  ["換える","Kaeru","to exchange, to interchange, to substitute","N3"],
  ["反る","Kaeru","to warp, to be warped, to curve","N3"],
  ["香り","Kaori","aroma, fragrance","N3"],
  ["画家","Gaka","painter","N3"],
  ["抱える","Kakaeru","to hold or carry under or in the arms","N3"],
  ["価格","Kakaku","price, value","N3"],
  ["化学","Kagaku","chemistry","N3"],
  ["輝く","Kagayaku","to shine, to glitter, to sparkle","N3"],
  ["係","Kakari","person in charge","N3"],
  ["罹る","Kakaru","to suffer from","N3"],
  ["限る","Kagiru","to restrict, to limit, to confine","N3"],
  ["掻く","Kaku","to scratch","N3"],
  ["描く","Kaku","to draw, to depict, to describe","N3"],
  ["嗅ぐ","Kagu","to sniff, to smell","N3"],
  ["家具","Kagu","furniture","N3"],
  ["学","Gaku","learning, knowledge","N3"],
  ["額","Gaku","amount; frame","N3"],
  ["覚悟","Kakugo","resolution, resignation, readiness","N3"],
  ["確実","Kakujitsu","certainty, reliability, soundness","N3"],
  ["学者","Gakusha","scholar","N3"],
  ["学習","Gakushuu","study, learning","N3"],
  ["隠す","Kakusu","to hide, to conceal","N3"],
  ["拡大","Kakudai","magnification, enlargement","N3"],
  ["確認","Kakunin","affirmation, confirmation","N3"],
  ["学問","Gakumon","scholarship, study, learning","N3"],
  ["隠れる","Kakureru","to hide, to be hidden","N3"],
  ["影","Kage","shade, shadow, other side","N3"],
  ["陰","Kage","shade, shadow, other side","N3"],
  ["欠ける","Kakeru","to be lacking","N3"],
  ["加減","Kagen","adjustment; addition and subtraction","N3"],
  ["過去","Kako","past","N3"],
  ["籠","Kago","basket, cage","N3"],
  ["囲む","Kakomu","to surround, to encircle","N3"],
  ["火災","Kasai","conflagration, fire","N3"],
  ["重なる","Kasanaru","to be piled up, lie on top of one another","N3"],
  ["重ねる","Kasaneru","to pile up, to put something on another, to heap up","N3"],
  ["飾り","Kazari","decoration","N3"],
  ["貸し","Kashi","loan, lending","N3"],
  ["菓子","Kashi","confectionery, sweet","N3"],
  ["家事","Kaji","household matters; housework (same as 家の仕事 (いえのしごと))","N3"],
  ["賢い","Kashikoi","wise, clever, smart","N3"],
  ["歌手","Kashu","singer","N3"],
  ["数","Kazu","number, figure, amount","N3"],
  ["稼ぐ","Kasegu","to earn income, to labor","N3"],
  ["数える","Kazoeru","to count","N3"],
  ["型","Kata","mold, model, style","N3"],
  ["肩","Kata","shoulder","N3"],
  ["堅い","Katai","hard, firm, solid","N3"],
  ["硬い","Katai","hard, firm, solid","N3"],
  ["方々","Katagata","persons","N3"],
  ["片付く","Katazuku","to put in order, to solve","N3"],
  ["刀","Katana","sword, saber","N3"],
  ["語る","Kataru","to talk, to tell, to recite","N3"],
  ["勝ち","Kachi","win, victory","N3"],
  ["価値","Kachi","value, worth, merit","N3"],
  ["がっかり","Gakkari","feel disappointed, be dejected, lose heart","N3"],
  ["活気","Kakki","vigor; liveliness; vitality; energy","N3"],
  ["楽器","Gakki","musical instrument","N3"],
  ["学期","Gakki","term (school)","N3"],
  ["活動","Katsudou","action, activity","N3"],
  ["活躍","Katsuyaku","activity","N3"],
  ["活用","Katsuyou","conjugation; practical use","N3"],
  ["仮定","Katei","assumption, supposition, hypothesis","N3"],
  ["過程","Katei","process","N3"],
  ["課程","Katei","course, curriculum","N3"],
  ["悲しむ","Kanashimu","to be sad, to mourn for, to regret","N3"],
  ["必ずしも","Kanarazushimo","(not) always, (not) necessarily","N3"],
  ["かなり","Kanari","considerably, fairly, quite","N3"],
  ["金","Kane","gold, metal; money","N3"],
  ["鐘","Kane","bell, chime","N3"],
  ["可能","Kanou","possible, practicable, feasible","N3"],
  ["株","Kabu","stock; stump (of tree)","N3"],
  ["被る","Kaburu","to wear; to be covered with","N3"],
  ["我慢","Gaman","patience, endurance, perseverance","N3"],
  ["上","Kami","first volume; superior quality; governmental","N3"],
  ["神","Kami","god","N3"],
  ["雷","Kaminari","thunder","N3"],
  ["髪の毛","Kaminoke","hair (head)","N3"],
  ["科目","Kamoku","(school) subject, curriculum, course","N3"],
  ["かもしれない","Kamoshirenai","maybe, perhaps","N3"],
  ["かゆい","Kayui","itchy, itching","N3"],
  ["歌謡","Kayou","song, ballad","N3"],
  ["空","Kara","empty","N3"],
  ["殻","Kara","shell, husk, hull","N3"],
  ["柄","Gara","pattern; build; character","N3"],
  ["刈る","Karu","to cut (hair), to mow (grass), to harvest","N3"],
  ["河","Kawa","river, stream","N3"],
  ["皮","Kawa","skin, hide, leather","N3"],
  ["革","Kawa","leather","N3"],
  ["可愛そう","Kawaisou","poor, pitiable, pathetic","N3"],
  ["可愛らしい","Kawairashii","lovely, sweet","N3"],
  ["乾かす","Kawakasu","to dry","N3"],
  ["渇く","Kawaku","to be thirsty","N3"],
  ["代る","Kawaru","to take the place of, to relieve, to be substituted for","N3"],
  ["缶","Kan","can, tin","N3"],
  ["勘","Kan","perception, intuition, the sixth sense","N3"],
  ["考え","Kangae","thinking, thought, ideas","N3"],
  ["感覚","Kankaku","sense, sensation","N3"],
  ["間隔","Kankaku","space, interval, SPC","N3"],
  ["観客","Kankyaku","audience, spectator(s)","N3"],
  ["環境","Kankyou","environment, circumstance","N3"],
  ["歓迎","Kangei","welcome, reception","N3"],
  ["観光","Kankou","sightseeing","N3"],
  ["観察","Kansatsu","observation, survey","N3"],
  ["感じ","Kanji","feeling, sense, impression","N3"],
  ["感謝","Kansha","thanks, gratitude","N3"],
  ["患者","Kanja","patient","N3"],
  ["勘定","Kanjou","calculation, counting, consideration","N3"],
  ["感情","Kanjou","emotion(s), feeling(s), sentiment","N3"],
  ["感じる","Kanjiru","to feel, to sense","N3"],
  ["感心","Kanshin","admiration","N3"],
  ["関心","Kanshin","concern, interest","N3"],
  ["関する","Kansuru","to concern, to be related","N3"],
  ["完成","Kansei","complete, completion; perfection","N3"],
  ["完全","Kanzen","perfection, completeness","N3"],
  ["乾燥","Kansou","dry, arid, dehydrated","N3"],
  ["感想","Kansou","(one's) impressions, (one's) thoughts","N3"],
  ["感動","Kandou","being deeply moved, excitement","N3"],
  ["監督","Kantoku","supervision, control, (movie) director","N3"],
  ["管理","Kanri","control, management (e.g., of a business)","N3"],
  ["完了","Kanryou","completion, conclusion","N3"],
  ["関連","Kanren","relation, connection, relevance","N3"],
  ["議員","Giin","member of the Diet, congress, or parliament","N3"],
  ["記憶","Kioku","memory, recollection, remembrance","N3"],
  ["気温","Kion","temperature (weather - not used for things)","N3"],
  ["機械","Kikai","machine, machinery","N3"],
  ["器械","Kikai","instrument","N3"],
  ["議会","Gikai","Diet, congress, parliament","N3"],
  ["期間","Kikan","period, term","N3"],
  ["機関","Kikan","engine; institution, organization","N3"],
  ["企業","Kigyou","industry, business, undertaking","N3"],
  ["効く","Kiku","to be effective","N3"],
  ["期限","Kigen","deadline, term","N3"],
  ["機嫌","Kigen","humor, temper, mood","N3"],
  ["気候","Kikou","climate","N3"],
  ["岸","Kishi","bank, coast, shore","N3"],
  ["生地","Kiji","fabric; dough","N3"],
  ["記事","Kiji","article, news story","N3"],
  ["技師","Gishi","engineer, technician","N3"],
  ["記者","Kisha","reporter","N3"],
  ["傷","Kizu","wound, injury, hurt","N3"],
  ["期待","Kitai","expectation, anticipation, hope","N3"],
  ["気体","Kitai","vapor, gas","N3"],
  ["帰宅","Kitaku","returning home","N3"],
  ["貴重","Kichou","precious, valuable","N3"],
  ["議長","Gichou","chairman","N3"],
  ["きちんと","Kichinto","precisely, accurately","N3"],
  ["きつい","Kitsui","tight, close, intense","N3"],
  ["気付く","Kizuku","to notice, to recognize, to become aware of","N3"],
  ["気に入る","Kiniiru","to like, to be please","N3"],
  ["記入","Kinyuu","entry, filling in of forms","N3"],
  ["記念","Kinen","commemoration, memory","N3"],
  ["機能","Kinou","function, faculty","N3"],
  ["気の毒","Kinodoku","pitiful, a pity","N3"],
  ["寄付","Kifu","contribution, donation","N3"],
  ["希望","Kibou","hope, wish, aspiration","N3"],
  ["基本","Kihon","basic, basis","N3"],
  ["決まり","Kimari","settlement, conclusion, rule","N3"],
  ["気味","Kimi","-like, -looking, -looked","N3"],
  ["奇妙","Kimyou","strange, queer, curious","N3"],
  ["義務","Gimu","duty, obligation, responsibility","N3"],
  ["疑問","Gimon","question, problem, doubt","N3"],
  ["逆","Gyaku","reverse, opposite","N3"],
  ["キャプテン","Kyaputen","captain","N3"],
  ["キャンプ","Kyampu","camp","N3"],
  ["旧","Kyuu","ex-","N3"],
  ["級","Kyuu","class, grade, rank","N3"],
  ["球","Kyuu","globe, sphere, ball","N3"],
  ["休暇","Kyuuka","vacation, holiday, day off","N3"],
  ["休憩","Kyuukei","rest, break, intermission","N3"],
  ["急激","Kyuugeki","sudden, precipitous, radical","N3"],
  ["吸収","Kyuushuu","absorption, suction","N3"],
  ["救助","Kyuujo","relief, aid, rescue","N3"],
  ["急速","Kyuusoku","rapid (e.g., progress)","N3"],
  ["休息","Kyuusoku","rest, relief, relaxation","N3"],
  ["急に","Kyuuni","suddenly","N3"],
  ["給料","Kyuuryou","salary, wages","N3"],
  ["器用","Kiyou","skillful, handy","N3"],
  ["教科書","Kyoukasho","textbook","N3"],
  ["競技","Kyougi","game, match, contest","N3"],
  ["行儀","Gyougi","manners","N3"],
  ["供給","Kyoukyuu","supply, provision","N3"],
  ["教授","Kyouju","teaching, instruction; professor","N3"],
  ["強調","Kyouchou","emphasis, stress, stressed point","N3"],
  ["共通","Kyoutsuu","commonness, mutual","N3"],
  ["共同","Kyoudou","cooperation, association, collaboration","N3"],
  ["恐怖","Kyoufu","fear, terror","N3"],
  ["協力","Kyouryoku","cooperation, collaboration","N3"],
  ["強力","Kyouryoku","powerful, strong","N3"],
  ["許可","Kyoka","permission, approval","N3"],
  ["局","Kyoku","office, bureau, station(TV, radio)","N3"],
  ["巨大","Kyodai","huge, gigantic, enormous","N3"],
  ["嫌う","Kirau","to hate, to dislike, to loathe","N3"],
  ["霧","Kiri","fog, mist","N3"],
  ["切れ","Kire","cloth, piece, cut","N3"],
  ["切れる","Kireru","to cut well, to be sharp; to break (off)","N3"],
  ["記録","Kiroku","record, minutes, document","N3"],
  ["議論","Giron","argument, discussion, dispute","N3"],
  ["金","Kin","gold, metal; money","N3"],
  ["銀","Gin","silver","N3"],
  ["禁煙","Kinen","No Smoking","N3"],
  ["金額","Kingaku","amount of money","N3"],
  ["金庫","Kinko","safe, vault","N3"],
  ["禁止","Kinshi","prohibition, ban","N3"],
  ["金銭","Kinsen","money, cash","N3"],
  ["金属","Kinzoku","metal","N3"],
  ["近代","Kindai","modern times","N3"],
  ["緊張","Kinchou","tension, mental strain, nervousness","N3"],
  ["筋肉","Kinniku","muscle, sinews","N3"],
  ["金融","Kinyuu","finance, money and banking","N3"],
  ["句","Ku","phrase","N3"],
  ["食う","Kuu","(male) (vulg.) to eat","N3"],
  ["偶然","Guuzen","(by) chance, unexpectedly","N3"],
  ["臭い","Kusai","stinky, smelly, bad-smelling","N3"],
  ["鎖","Kusari","chain","N3"],
  ["腐る","Kusaru","to rot, to go bad","N3"],
  ["癖","Kuse","a habit (often a bad habit), peculiarity","N3"],
  ["管","Kuda","pipe, tube","N3"],
  ["具体","Gutai","concrete, tangible, material","N3"],
  ["下り","Kudari","down-train (going away from Tokyo)","N3"],
  ["下る","Kudaru","to get down, to descend","N3"],
  ["苦痛","Kutsuu","pain, agony","N3"],
  ["ぐっすり","Gussuri","sound asleep, fast asleep","N3"],
  ["区別","Kubetsu","distinction, differentiation, classification","N3"],
  ["組","Kumi","class, team, set","N3"],
  ["組合","Kumiai","association, union","N3"],
  ["組む","Kumu","to put together","N3"],
  ["汲む","Kumu","to draw, to scoop, to pump","N3"],
  ["酌む","Kumu","to serve sake","N3"],
  ["悔しい","Kuyashii","regrettable, mortifying, vexing","N3"],
  ["位","Kurai","grade, rank, about","N3"],
  ["暮らし","Kurashi","living; life style","N3"],
  ["クラシック","Kurashikku","classic(s)","N3"],
  ["暮らす","Kurasu","to live, to get along","N3"],
  ["グラス","Gurasu","glass; grass","N3"],
  ["グランド","Gurando","gland, grand, (electrical) ground","N3"],
  ["クリーム","Kuriimu","cream","N3"],
  ["繰り返す","Kurikaesu","to repeat, to do something over again","N3"],
  ["クリスマス","Kurisumasu","Christmas","N3"],
  ["狂う","Kuruu","to go mad, to get out of order","N3"],
  ["グループ","Guruupu","group","N3"],
  ["苦しい","Kurushii","tough; physically strenuous","N3"],
  ["苦しむ","Kurushimu","to suffer, to groan, to be worried","N3"],
  ["暮れ","Kure","year end,","N3"],
  ["苦労","Kurou","hardship; suffering","N3"],
  ["加える","Kuwaeru","to append, to sum up, to add (up)","N3"],
  ["咥える","Kuwaeru","to hold something in the mouth","N3"],
  ["詳しい","Kuwashii","detailed; full; accurate","N3"],
  ["加わる","Kuwawaru","to join in, to accede to","N3"],
  ["訓","Kun","native Japanese reading of a Chinese character","N3"],
  ["軍","Gun","army, force, troops","N3"],
  ["郡","Gun","country, district","N3"],
  ["軍隊","Guntai","army, troops","N3"],
  ["訓練","Kunren","practice, training","N3"],
  ["下","Ge","under, below, beneath","N3"],
  ["計","Kei","plan; sum, total","N3"],
  ["敬意","Keii","respect, honor","N3"],
  ["経営","Keiei","management, administration","N3"],
  ["景気","Keiki","condition, state, business (condition)","N3"],
  ["傾向","Keikou","tendency, trend, inclination","N3"],
  ["警告","Keikoku","warning","N3"],
  ["計算","Keisan","calculation, reckoning","N3"],
  ["掲示","Keiji","notice, bulletin","N3"],
  ["刑事","Keiji","criminal case, (police) detective","N3"],
  ["芸術","Geijutsu","(fine) art, the arts","N3"],
  ["契約","Keiyaku","contract, compact, agreement","N3"],
  ["経由","Keiyu","go by the way, via","N3"],
  ["ケース","Keesu","case","N3"],
  ["ゲーム","Geemu","game","N3"],
  ["劇","Geki","drama, play","N3"],
  ["劇場","Gekijou","theater, playhouse","N3"],
  ["化粧","Keshou","make-up (cosmetic)","N3"],
  ["けち","Kechi","stinginess, miser","N3"],
  ["血液","Ketsueki","blood","N3"],
  ["結果","Kekka","result, consequence","N3"],
  ["欠陥","Kekkan","defect, fault, deficiency","N3"],
  ["結局","Kekkyoku","after all, eventually","N3"],
  ["決心","Kesshin","determination, resolution","N3"],
  ["欠席","Kesseki","absence, non-attendance","N3"],
  ["決定","Kettei","decision, determination","N3"],
  ["欠点","Ketten","faults, defect, weakness","N3"],
  ["結論","Ketsuron","conclusion","N3"],
  ["煙","Kemuri","smoke, fumes","N3"],
  ["蹴る","Keru","to kick","N3"],
  ["券","Ken","ticket, certificate","N3"],
  ["県","Ken","prefecture","N3"],
  ["見解","Kenkai","opinion, point of view","N3"],
  ["限界","Genkai","limit, bound","N3"],
  ["現金","Genkin","cash","N3"],
  ["言語","Gengo","language","N3"],
  ["健康","Kenkou","health(y)","N3"],
  ["検査","Kensa","inspection, examination","N3"],
  ["現在","Genzai","now (same as 今 (いま)), present, current","N3"],
  ["現実","Genjitsu","reality","N3"],
  ["現象","Genshou","phenomenon","N3"],
  ["現状","Genjou","present condition, status quo","N3"],
  ["建設","Kensetsu","construction, foundation","N3"],
  ["現代","Gendai","today, present-day","N3"],
  ["建築","Kenchiku","construction, architecture","N3"],
  ["見当","Kentou","estimate, guess","N3"],
  ["検討","Kentou","consideration, examination, investigation","N3"],
  ["現場","Gemba","actual spot, scene, field","N3"],
  ["憲法","Kempou","constitution","N3"],
  ["権利","Kenri","right, privilege","N3"],
  ["後","Go","afterwards, since then","N3"],
  ["碁","Go","Go (board game of capturing territory)","N3"],
  ["恋","Koi","love, tender passion","N3"],
  ["濃い","Koi","thick (as of color, liquid), dense, strong","N3"],
  ["恋人","Koibito","lover; sweetheart; girlfriend","N3"],
  ["幸運","Kouun","good luck, fortune","N3"],
  ["講演","Kouen","lecture, talk","N3"],
  ["効果","Kouka","effect, result","N3"],
  ["硬貨","Kouka","coin","N3"],
  ["高価","Kouka","high price","N3"],
  ["豪華","Gouka","luxurious, gorgeous, extravagance","N3"],
  ["合格","Goukaku","success, passing (e.g., exam)","N3"],
  ["交換","Koukan","exchange, swap","N3"],
  ["航空","Koukuu","aviation, flying","N3"],
  ["光景","Koukei","scene, spectacle","N3"],
  ["合計","Goukei","sum total, total amount","N3"],
  ["攻撃","Kougeki","attack, strike, offensive","N3"],
  ["貢献","Kouken","contribution, services","N3"],
  ["広告","Koukoku","advertisement","N3"],
  ["交際","Kousai","friendship, association, acquaintance","N3"],
  ["校舎","Kousha","school building","N3"],
  ["後者","Kousha","the latter","N3"],
  ["工場","Kouba","factory, plant","N3"],
  ["公正","Kousei","justice, fairness, impartiality","N3"],
  ["構成","Kousei","organization, composition","N3"],
  ["高速","Kousoku","high speed, high gear","N3"],
  ["行動","Koudou","action, conduct, behavior","N3"],
  ["強盗","Goutou","robbery, burglary","N3"],
  ["後輩","Kouhai","junior members of a group","N3"],
  ["幸福","Koufuku","happiness, blessedness","N3"],
  ["公平","Kouhei","fairness, impartial, justice","N3"],
  ["候補","Kouho","candidacy","N3"],
  ["考慮","Kouryo","consideration, taking into account","N3"],
  ["越える","Koeru","to exceed, to cross over, to cross","N3"],
  ["超える","Koeru","to exceed, to cross over, to cross","N3"],
  ["コーチ","Koochi","coach","N3"],
  ["コード","Koodo","code; cord; chord","N3"],
  ["氷","Koori","ice, hail","N3"],
  ["凍る","Kooru","to freeze, to be frozen over, to congeal","N3"],
  ["ゴール","Gooru","goal","N3"],
  ["誤解","Gokai","misunderstanding","N3"],
  ["語学","Gogaku","language study","N3"],
  ["呼吸","Kokyuu","breath, respiration","N3"],
  ["故郷","Kokyou","hometown","N3"],
  ["極","Goku","quite, very","N3"],
  ["国語","Kokugo","national language","N3"],
  ["国籍","Kokuseki","nationality","N3"],
  ["黒板","Kokuban","blackboard","N3"],
  ["克服","Kokufuku","conquest, overcome","N3"],
  ["国民","Kokumin","national, people, citizen","N3"],
  ["穀物","Kokumotsu","grain, cereal, corn","N3"],
  ["腰","Koshi","hip, waist","N3"],
  ["胡椒","Koshou","pepper","N3"],
  ["個人","Kojin","individual, private person","N3"],
  ["越す","Kosu","to go over (e.g., with audience)","N3"],
  ["超す","Kosu","to cross, to pass, to tide over","N3"],
  ["国家","Kokka","state, country, nation","N3"],
  ["国会","Kokkai","National Diet, parliament, congress","N3"],
  ["国境","Kokkyou","national or state border","N3"],
  ["骨折","Kossetsu","bone fracture","N3"],
  ["小包","Kozutsumi","parcel, package","N3"],
  ["琴","Koto","Japanese harp","N3"],
  ["異なる","Kotonaru","to differ, to vary","N3"],
  ["諺","Kotowaza","proverb, saying","N3"],
  ["断る","Kotowaru","to refuse, to decline, to dismiss","N3"],
  ["粉","Kona","flour, powder","N3"],
  ["好み","Konomi","liking, taste, choice","N3"],
  ["好む","Konomu","to like, to prefer","N3"],
  ["こぼす","Kobosu","to spill","N3"],
  ["こぼれる","Koboreru","to overflow, to spill","N3"],
  ["塵","Gomi","garbage, litter","N3"],
  ["小麦","Komugi","wheat","N3"],
  ["ごめんなさい","Gomennasai","I beg your pardon, excuse me, I'm sorry","N3"],
  ["小屋","Koya","hut, cabin, shed","N3"],
  ["これら","Korera","these","N3"],
  ["殺す","Korosu","to kill","N3"],
  ["転ぶ","Korobu","to fall down, to fall over","N3"],
  ["今回","Konkai","now, this time, lately","N3"],
  ["今後","Kongo","from now on, hereafter","N3"],
  ["混雑","Konzatsu","confusion, congestion","N3"],
  ["こんなに","Konnani","so, like this, in this way","N3"],
  ["困難","Konnan","difficulty, distress","N3"],
  ["今日","Konnichi","today, this day","N3"],
  ["こんにちは","Konnichiha","hello, good day (daytime greeting)","N3"],
  ["婚約","Konyaku","engagement, betrothal","N3"],
  ["混乱","Konran","chaos, confusion, mayhem","N3"],
  ["差","Sa","difference, variation","N3"],
  ["サービス","Saabisu","service, support system; goods or services without charge","N3"],
  ["際","Sai","on the occasion of, circumstances","N3"],
  ["最高","Saikou","highest, supreme, the most","N3"],
  ["財産","Zaisan","property, fortune, assets","N3"],
  ["最終","Saishuu","last, closing","N3"],
  ["最中","Saichuu","in the middle of","N3"],
  ["最低","Saitei","least, lowest, worst","N3"],
  ["才能","Sainou","talent, ability","N3"],
  ["裁判","Saiban","trial, judgment","N3"],
  ["材料","Zairyou","ingredients, material","N3"],
  ["幸い","Saiwai","fortunately; luckily","N3"],
  ["サイン","Sain","autograph; sign; sine","N3"],
  ["境","Sakai","border, boundary, mental state","N3"],
  ["逆らう","Sakarau","to go against, to oppose, to disobey","N3"],
  ["盛り","Sakari","helping, serving","N3"],
  ["作業","Sagyou","work, operation, manufacturing","N3"],
  ["裂く","Saku","to tear, to split","N3"],
  ["昨","Saku","last (year), yesterday","N3"],
  ["作品","Sakuhin","work, opus, production","N3"],
  ["作物","Sakumotsu","produce (e.g., agricultural), crops","N3"],
  ["桜","Sakura","cherry blossom, cherry tree","N3"],
  ["酒","Sake","alcohol, sake","N3"],
  ["叫ぶ","Sakebu","to shout, to cry","N3"],
  ["避ける","Sakeru","to avoid (physical contact); to ward off, to avert","N3"],
  ["支える","Sasaeru","support, hold, sustain","N3"],
  ["刺さる","Sasaru","to stick, to be stuck","N3"],
  ["刺す","Sasu","to sting, to bite (e.g., bug), to prick, to stab","N3"],
  ["指す","Sasu","to point,","N3"],
  ["挿す","Sasu","to insert, to put in, to graft","N3"],
  ["注す","Sasu","to pour (drink), to serve (drinks)","N3"],
  ["射す","Sasu","to shine, to strike","N3"],
  ["座席","Zaseki","seat","N3"],
  ["誘う","Sasou","to invite (someone to do something with you); to tempt, to lure","N3"],
  ["札","Satsu","bill, note","N3"],
  ["作家","Sakka","author, writer, novelist","N3"],
  ["作曲","Sakkyoku","composition (of music)","N3"],
  ["ざっと","Zatto","roughly, in round numbers","N3"],
  ["さっぱり","Sappari","feeling refreshed, neat","N3"],
  ["さて","Sate","well; now","N3"],
  ["砂漠","Sabaku","desert","N3"],
  ["差別","Sabetsu","discrimination, differentiation","N3"],
  ["ママ","Mama","Mama","N3"],
  ["豆","Mame","beans, peas","N3"],
  ["守る","Mamoru","to protect; to abide (by the rules)","N3"],
  ["迷う","Mayou","to be puzzled, to be perplexed, to lose one's way","N3"],
  ["丸","Maru","circle, full (month)","N3"],
  ["円","Maru","circle","N3"],
  ["まるで","Marude","just like","N3"],
  ["万一","Manichi","by some chance, if by any chance","N3"],
  ["満足","Manzoku","satisfaction","N3"],
  ["身","Mi","body, main part","N3"],
  ["実","Mi","fruit, seed, good result","N3"],
  ["見送り","Miokuri","seeing one off","N3"],
  ["味方","Mikata","ally, supporter","N3"],
  ["見事","Migoto","splendid, magnificent","N3"],
  ["ミス","Misu","miss (mistake, error, failure), Miss","N3"],
  ["満ちる","Michiru","to be full, to mature","N3"],
  ["密","Mitsu","thick, close","N3"],
  ["認める","Mitomeru","to recognize, to notice; to approve","N3"],
  ["見舞い","Mimai","expression of sympathy, expression of concern","N3"],
  ["土産","Miyage","souvenir","N3"],
  ["都","Miyako","city; capital","N3"],
  ["妙","Myou","strange, unusual","N3"],
  ["明後日","Myougonichi","day after tomorrow","N3"],
  ["未来","Mirai","future (life tense)","N3"],
  ["魅力","Miryoku","charm, fascination, appeal","N3"],
  ["診る","Miru","to examine (a patient)","N3"],
  ["ミルク","Miruku","milk","N3"],
  ["無","Mu","nothing, naught, zero","N3"],
  ["向かい","Mukai","facing, opposite, across","N3"],
  ["迎え","Mukae","meeting, person sent to pick up an arrival","N3"],
  ["向く","Muku","to face","N3"],
  ["剥く","Muku","to peel, to skin","N3"],
  ["向ける","Mukeru","to turn towards, to point","N3"],
  ["無視","Mushi","disregard, ignore","N3"],
  ["蒸し暑い","Mushiatsui","humid, sultry","N3"],
  ["虫歯","Mushiba","cavity, tooth decay","N3"],
  ["寧ろ","Mushiro","rather, better, instead","N3"],
  ["蒸す","Musu","to steam, to poultice, to be sultry","N3"],
  ["結ぶ","Musubu","to tie, to bind, to link","N3"],
  ["無駄","Muda","futility, uselessness","N3"],
  ["夢中","Muchuu","crush, crazy, be hooked on","N3"],
  ["胸","Mune","breast, chest","N3"],
  ["無料","Muryou","free, no charge","N3"],
  ["芽","Me","sprout","N3"],
  ["明確","Meikaku","clear, definite","N3"],
  ["名刺","Meishi","(name) card; business card","N3"],
  ["名詞","Meishi","noun","N3"],
  ["命じる","Meijiru","to order, to command, to appoint","N3"],
  ["名人","Meijin","master, expert","N3"],
  ["命令","Meirei","order, command, decree","N3"],
  ["迷惑","Meiwaku","trouble, bother, annoyance","N3"],
  ["目上","Meue","person of higher status; one's senior","N3"],
  ["飯","Meshi","meals, food","N3"],
  ["滅多に","Mettani","rarely (with neg. verb), seldom","N3"],
  ["メモ","Memo","memorandum, note","N3"],
  ["面","Men","face, mug, surface, side or facet, corner, page","N3"],
  ["綿","Men","cotton","N3"],
  ["免許","Menkyo","license, permit, certificate","N3"],
  ["面接","Mensetsu","interview","N3"],
  ["面倒","Mendou","trouble, attention","N3"],
  ["メンバー","Membaa","member","N3"],
  ["申し込む","Moushikomu","to apply for, to make an application","N3"],
  ["申し訳","Moushiwake","apology, excuse","N3"],
  ["毛布","Moufu","blanket","N3"],
  ["燃える","Moeru","to burn","N3"],
  ["目的","Mokuteki","purpose, goal, aim","N3"],
  ["目標","Mokuhyou","mark, objective, target","N3"],
  ["文字","Moji","letter (of alphabet), character","N3"],
  ["文字","Monji","letter (of alphabet), character","N3"],
  ["もしかすると","Moshikasuruto","perhaps, maybe, by some chance","N3"],
  ["もしも","Moshimo","if","N3"],
  ["持ち上げる","Mochiageru","to raise, to lift up, to flatter","N3"],
  ["用いる","Mochiiru","to use, to make use of","N3"],
  ["もったいない","Mottainai","wasteful; more than one deserves, unworthy of","N3"],
  ["尤も","Mottomo","quite right, plausible, natural","N3"],
  ["元","Moto","origin, original; former","N3"],
  ["基","Moto","basis","N3"],
  ["素","Moto","prime","N3"],
  ["戻す","Modosu","to restore, to put back, to return","N3"],
  ["基づく","Motozuku","to be grounded on, to be based on","N3"],
  ["求める","Motomeru","to request, to ask for; to seek, to search for","N3"],
  ["者","Mono","person (same as 人 (ひと))","N3"],
  ["物音","Monooto","sounds","N3"],
  ["物語","Monogatari","tale, story, legend","N3"],
  ["物事","Monogoto","things, everything","N3"],
  ["燃やす","Moyasu","to burn","N3"],
  ["模様","Moyou","pattern, figure, design","N3"],
  ["文句","Monku","a complaint","N3"],
  ["やがて","Yagate","before long, soon, at length","N3"],
  ["役","Yaku","role, position","N3"],
  ["約","Yaku","approximately, about, some","N3"],
  ["訳","Yaku","translation","N3"],
  ["訳す","Yakusu","to translate","N3"],
  ["役割","Yakuwari","assigning (allotment of) parts, role, duties","N3"],
  ["家賃","Yachin","rent","N3"],
  ["厄介","Yakkai","trouble, burden, care","N3"],
  ["宿","Yado","inn, lodging","N3"],
  ["雇う","Yatou","to employ, to hire","N3"],
  ["屋根","Yane","roof","N3"],
  ["破る","Yaburu","to tear; to violate; to defeat","N3"],
  ["破れる","Yabureru","to get torn, to wear out","N3"],
  ["辞める","Yameru","to retire","N3"],
  ["やや","Yaya","a little, partially, somewhat","N3"],
  ["唯一","Yuiitsu","only, sole, unique","N3"],
  ["勇気","Yuuki","courage, bravery, boldness","N3"],
  ["友好","Yuukou","friendship","N3"],
  ["有効","Yuukou","valid, effectual","N3"],
  ["優秀","Yuushuu","superiority, excellence","N3"],
  ["優勝","Yuushou","overall victory, championship","N3"],
  ["友情","Yuujou","friendship, fellowship","N3"],
  ["友人","Yuujin","friend (formal)","N3"],
  ["有能","Yuunou","able, capable, efficient","N3"],
  ["郵便","Yuubin","mail, postal service","N3"],
  ["ユーモア","Yuumoa","humor","N3"],
  ["有利","Yuuri","advantageous, better","N3"],
  ["床","Yuka","floor","N3"],
  ["愉快","Yukai","pleasant, happy","N3"],
  ["譲る","Yuzuru","to turn over, to assign, to hand over","N3"],
  ["豊か","Yutaka","abundant, wealthy, plentiful, rich","N3"],
  ["茹でる","Yuderu","to boil","N3"],
  ["許す","Yurusu","to permit, to allow, to approve","N3"],
  ["夜","Yo","evening, night","N3"],
  ["夜明け","Yoake","dawn, daybreak","N3"],
  ["酔う","You","to get drunk","N3"],
  ["容易","Youi","easy, simple, plain","N3"],
  ["容器","Youki","container, vessel","N3"],
  ["陽気","Youki","season, weather, cheerfulness","N3"],
  ["要求","Youkyuu","request, demand","N3"],
  ["用心","Youjin","care, precaution, caution","N3"],
  ["様子","Yousu","aspect, state, appearance","N3"],
  ["要するに","Yousuruni","in a word, after all, in short …","N3"],
  ["要素","Youso","element","N3"],
  ["要点","Youten","gist, main point","N3"],
  ["曜日","Youbi","day of the week","N3"],
  ["ヨーロッパ","Yooroppa","Europe","N3"],
  ["予期","Yoki","expectation, forecast","N3"],
  ["横切る","Yokogiru","to cross (e.g., arms), to traverse","N3"],
  ["汚す","Yogosu","to pollute, to make dirty","N3"],
  ["予算","Yosan","estimate, budget","N3"],
  ["止す","Yosu","to cease, to give up","N3"],
  ["寄せる","Yoseru","to collect, to gather, to put aside","N3"],
  ["予測","Yosoku","prediction, estimation","N3"],
  ["ヨット","Yotto","yacht","N3"],
  ["夜中","Yonaka","midnight, dead of night","N3"],
  ["世の中","Yononaka","society, the world","N3"],
  ["余分","Yobun","extra, excess, surplus","N3"],
  ["予報","Yohou","forecast, prediction","N3"],
  ["予防","Yobou","prevention, protection against","N3"],
  ["読み","Yomi","reading","N3"],
  ["嫁","Yome","bride, daughter-in-law","N3"],
  ["余裕","Yoyuu","excess; surplus","N3"],
  ["より","Yori","twist, ply","N3"],
  ["因る","Yoru","to come from","N3"],
  ["喜び","Yorokobi","joy, pleasure, rejoicing","N3"],
  ["よろしく (かん)","Yoroshiku (kan)","best regards, please remember me","N3"],
  ["四","Yon","four","N3"],
  ["来","Rai～","next ~","N3"],
  ["ライター","Raitaa","lighter; writer","N3"],
  ["楽","Raku","comfort, ease","N3"],
  ["ラケット","Raketto","racket","N3"],
  ["利益","Rieki","profits, gains","N3"],
  ["理解","Rikai","understanding, comprehension","N3"],
  ["陸","Riku","land, shore","N3"],
  ["利口","Rikou","clever, shrewd, bright","N3"],
  ["離婚","Rikon","divorce","N3"],
  ["理想","Risou","ideal","N3"],
  ["率","Ritsu","rate, ratio, percentage","N3"],
  ["留学","Ryuugaku","studying abroad","N3"],
  ["流行","Ryuukou","fashionable, fad, prevailing","N3"],
  ["量","Ryou","quantity, amount","N3"],
  ["寮","Ryou","hostel, dormitory","N3"],
  ["両替","Ryougae","change, money exchange","N3"],
  ["料金","Ryoukin","fee, charge, fare","N3"],
  ["例","Rei","instance, example, case","N3"],
  ["礼","Rei","expression of gratitude; bow","N3"],
  ["例外","Reigai","exception","N3"],
  ["礼儀","Reigi","manners, courtesy, etiquette","N3"],
  ["冷静","Reisei","calm, coolness","N3"],
  ["列","Retsu","queue, line, row","N3"],
  ["列車","Ressha","train (ordinary)","N3"],
  ["レベル","Reberu","level","N3"],
  ["連想","Rensou","association (of ideas), suggestion","N3"],
  ["連続","Renzoku","consecutive, continuity, continuing","N3"],
  ["老人","Roujin","the aged, old person","N3"],
  ["労働","Roudou","labor, work","N3"],
  ["ロケット","Roketto","locket, rocket","N3"],
  ["論じる","Ronjiru","to argue, to discuss","N3"],
  ["論争","Ronsou","controversy, dispute","N3"],
  ["論文","Rombun","thesis, paper","N3"],
  ["輪","Wa","ring, hoop, circle","N3"],
  ["ワイン","Wain","wine","N3"],
  ["わがまま","Wagamama","selfishness, egoism, willfulness","N3"],
  ["別れ","Wakare","parting, separation, farewell","N3"],
  ["分かれる","Wakareru","to branch off, to diverge from","N3"],
  ["脇","Waki","side","N3"],
  ["湧く","Waku","to boil, to grow hot","N3"],
  ["分ける","Wakeru","to divide, to separate","N3"],
  ["わざと","Wazato","on purpose","N3"],
  ["僅か","Wazuka","only, merely, a little","N3"],
  ["綿","Wata","cotton","N3"],
  ["話題","Wadai","topic, subject","N3"],
  ["笑い","Warai","laugh, laughter, smile","N3"],
  ["割る","Waru","to divide, to break","N3"],
  ["悪口","Warukuchi","abuse, insult","N3"],
  ["我々","Wareware","we","N3"],
  ["湾","Wan","bay, gulf, inlet","N3"],
  ["椀","Wan","bowl","N3"],
  ["碗","Wan","bowl","N3"],
  ["悪","Aku","evil, vice","N3"],
  ["当り","Atari","hit, success, reaching the mark","N3"],
  ["アップ","Appu","up","N3"],
  ["宛てる","Ateru","to address, to put","N3"],
  ["アンケート","Ankeeto","questionnaire (FRE: enquete), survey","N3"],
  ["異","I","objection","N3"],
  ["意","I","will","N3"],
  ["医院","Iin","doctor's office (surgery), clinic","N3"],
  ["怒り","Ikari","anger","N3"],
  ["粋","Iki","chic, style, purity","N3"],
  ["意地","Iji","disposition, spirit, obstinacy, appetite","N3"],
  ["依然","Izen","still, as yet","N3"],
  ["傷める","Itameru","to damage, to impair, to spoil","N3"],
  ["炒める","Itameru","to stir-fry","N3"],
  ["一帯","Ittai","a region, the whole place","N3"],
  ["異動","Idou","a change, transfer","N3"],
  ["衣料","Iryou","clothing","N3"],
  ["渦","Uzu","swirl","N3"],
  ["埋まる","Umaru","to be buried, to be filled","N3"],
  ["産む","Umu","to give birth (v.t.), to deliver, to produce","N3"],
  ["縁","En","chance, tie, relationship","N3"],
  ["尾","O","tail, ridge","N3"],
  ["負う","Ou","to bear, to owe","N3"],
  ["遅れ","Okure","delay, lag","N3"],
  ["教え","Oshie","teachings, doctrine","N3"],
  ["驚き","Odoroki","surprise, astonishment, wonder","N3"],
  ["織る","Oru","to weave","N3"],
  ["欠く","Kaku","to lack, to crack","N3"],
  ["角","Kaku","angle","N3"],
  ["核","Kaku","nucleus, kernel","N3"],
  ["格","Kaku","status, character, case","N3"],
  ["学歴","Gakureki","academic background","N3"],
  ["駆ける","Kakeru","to run","N3"],
  ["賭ける","Kakeru","to bet, to risk, to gamble","N3"],
  ["課題","Kadai","subject, theme, task","N3"],
  ["片付け","Katazuke","tidying up, finishing","N3"],
  ["加味","Kami","seasoning, flavoring","N3"],
  ["借り","Kari","borrowing, debt, loan","N3"],
  ["狩り","Kari","hunting","N3"],
  ["管","Kan","pipe, tube","N3"],
  ["～観","Kan","feeling, view","N3"],
  ["癌","Gan","cancer","N3"],
  ["刊行","Kankou","publication, issue","N3"],
  ["慣行","Kankou","customary practice, habit, traditional event","N3"],
  ["歓声","Kansei","cheer, shout of joy","N3"],
  ["官僚","Kanryou","bureaucrat, bureaucracy","N3"],
  ["器官","Kikan","organ (of body, instrument)","N3"],
  ["季刊","Kikan","quarterly (e.g., magazine)","N3"],
  ["起源","Kigen","origin, beginning, rise","N3"],
  ["機構","Kikou","mechanism, organization","N3"],
  ["築く","Kizuku","to build, to establish","N3"],
  ["規制","Kisei","regulation","N3"],
  ["丘陵","Kyuuryou","hill","N3"],
  ["協議","Kyougi","conference, discussion, negotiation","N3"],
  ["享受","Kyouju","enjoyment, being given","N3"],
  ["協調","Kyouchou","co-operation, conciliation, harmony","N3"],
  ["切り","Kiri","limits, place to leave off","N3"],
  ["菌","Kin","germ, bacterium","N3"],
  ["近視","Kinshi","nearsightedness","N3"],
  ["苦","Ku","trouble, worry, difficulty","N3"],
  ["群","Gun","group","N3"],
  ["刑","Kei","penalty, sentence, punishment","N3"],
  ["経緯","Keii","sequence of events, course","N3"],
  ["計器","Keiki","meter, gauge","N3"],
  ["契機","Keiki","opportunity, chance","N3"],
  ["携帯","Keitai","carrying something; mobile telephone","N3"],
  ["形態","Keitai","form, shape, figure","N3"],
  ["血管","Kekkan","blood vessel","N3"],
  ["決行","Kekkou","doing (with resolve), carrying out (e.g., a plan)","N3"],
  ["件","Ken","matter, case, item","N3"],
  ["減少","Genshou","decrease, reduction, decline","N3"],
  ["公演","Kouen","public performance","N3"],
  ["後悔","Koukai","regret, repentance","N3"],
  ["航海","Koukai","sail, voyage","N3"],
  ["拘束","Kousoku","restriction, restraint","N3"],
  ["荒廃","Kouhai","ruin","N3"],
  ["降伏","Koufuku","capitulation, surrender, submission","N3"],
  ["興奮","Koufun","excitement, stimulation","N3"],
  ["語句","Goku","words, phrases","N3"],
  ["個々","Koko","individual, one by one","N3"],
  ["故人","Kojin","the deceased","N3"],
  ["小銭","Kozeni","coins, small change","N3"],
  ["ことによると","Kotoniyoruto","(depending on the circumstances)","N3"],
  ["コンテスト","Kontesuto","contest","N3"],
  ["採集","Saishuu","collecting, gathering","N3"],
  ["作","Saku","a work, a harvest","N3"],
  ["策","Saku","plan, policy","N3"],
  ["設備","Setsubi","equipment, device, facilities","N3"],
  ["絶滅","Zetsumetsu","destruction, extinction","N3"],
  ["節約","Setsuyaku","economizing, saving","N3"],
  ["攻める","Semeru","to attack, to assault","N3"],
  ["責める","Semeru","to condemn, to blame, to criticize","N3"],
  ["善","Zen","good, virtue","N3"],
  ["全","Zen","all, whole, entire","N3"],
  ["全員","Zenin","all members","N3"],
  ["専攻","Senkou","major subject, special study","N3"],
  ["全国","Zenkoku","the entire nation, country-wide, nation-wide","N3"],
  ["洗剤","Senzai","detergent","N3"],
  ["先日","Senjitsu","the other day, a few days ago","N3"],
  ["前者","Zensha","the former","N3"],
  ["選手","Senshu","player selected for a team (usually athletic)","N3"],
  ["全身","Zenshin","the whole body, full-length (portrait)","N3"],
  ["前進","Zenshin","advance, drive, progress","N3"],
  ["センター","Sentaa","center","N3"],
  ["全体","Zentai","whole, entirety, whatever (is the matter)","N3"],
  ["選択","Sentaku","selection, choice","N3"],
  ["宣伝","Senden","advertisement, publicity","N3"],
  ["象","Zou","elephant","N3"],
  ["騒音","Souon","noise","N3"],
  ["増加","Zouka","increase, addition","N3"],
  ["操作","Sousa","operation, management, processing","N3"],
  ["想像","Souzou","imagination, guess","N3"],
  ["相続","Souzoku","succession, inheritance","N3"],
  ["装置","Souchi","equipment, installation, apparatus","N3"],
  ["相当","Soutou","considerably, fairly; worth ~","N3"],
  ["速度","Sokudo","speed, velocity, rate","N3"],
  ["底","Soko","bottom, sole","N3"],
  ["そこで","Sokode","so (conj.), accordingly","N3"],
  ["組織","Soshiki","organization; structure; tissue","N3"],
  ["そして","Soshite","and then","N3"],
  ["注ぐ","Sosogu","to pour (into)","N3"],
  ["育つ","Sodatsu","to be brought up, to grow (up)","N3"],
  ["そっくり","Sokkuri","the splitting image of; entirely","N3"],
  ["そっと","Sotto","softly, gently","N3"],
  ["袖","Sode","sleeve","N3"],
  ["備える","Sonaeru","to prepare, to furnish, to store","N3"],
  ["具える","Sonaeru","to be furnished with","N3"],
  ["そのうえ","Sonoue","in addition, furthermore","N3"],
  ["そのうち","Sonouchi","before long, eventually, sooner or later","N3"],
  ["そのまま","Sonomama","without change, as it is (e.g., now)","N3"],
  ["蕎麦","Soba","soba (buckwheat noodles)","N3"],
  ["ソファー","Sofaa","sofa, couch","N3"],
  ["粗末","Somatsu","humble, miserable, crude","N3"],
  ["それぞれ","Sorezore","each, every, respectively","N3"],
  ["それでも","Soredemo","but (still), and yet, nevertheless","N3"],
  ["それと","Soreto","and","N3"],
  ["それとも","Soretomo","or, or else","N3"],
  ["揃う","Sorou","to become complete, to be equal","N3"],
  ["揃える","Soroeru","to put things in order, to arrange","N3"],
  ["損","Son","loss, disadvantage","N3"],
  ["損害","Songai","damage, loss","N3"],
  ["尊敬","Sonkei","respect, reverence, honor","N3"],
  ["存在","Sonzai","existence, being","N3"],
  ["尊重","Sonchou","respect, esteem, regard","N3"],
  ["田","Ta","rice field","N3"],
  ["他","Ta","other (esp. places and things)","N3"],
  ["対","Tai","pair, couple, set","N3"],
  ["大","Dai","big, great","N3"],
  ["題","Dai","title, subject, theme","N3"],
  ["体育","Taiiku","physical education, gymnastics, athletics","N3"],
  ["体温","Taion","temperature (body)","N3"],
  ["大会","Taikai","convention, (big) tournament, mass meeting","N3"],
  ["大気","Taiki","atmosphere","N3"],
  ["代金","Daikin","price, cost","N3"],
  ["退屈","Taikutsu","tedium, boring","N3"],
  ["滞在","Taizai","stay, sojourn","N3"],
  ["大使","Taishi","ambassador","N3"],
  ["大した","Taishita","significant, great, considerable","N3"],
  ["体重","Taijuu","(body) weight","N3"],
  ["対象","Taishou","target; object (of worship, study, etc.); subject (i.e., of taxation)","N3"],
  ["対照","Taishou","contrast, antithesis, comparison","N3"],
  ["大臣","Daijin","cabinet minister","N3"],
  ["対する","Taisuru","to face, to confront, to oppose","N3"],
  ["大戦","Taisen","great war, great battle","N3"],
  ["態度","Taido","attitude, manner","N3"],
  ["大統領","Daitouryou","president","N3"],
  ["大半","Taihan","most of, majority, mostly","N3"],
  ["代表","Daihyou","representative, delegation","N3"],
  ["大部分","Daibubun","most part, majority","N3"],
  ["タイプライター","Taipuraitaa","typewriter","N3"],
  ["逮捕","Taiho","arrest, apprehension, capture","N3"],
  ["題名","Daimei","title","N3"],
  ["ダイヤ","Daiya","(railway) schedule; diamond","N3"],
  ["太陽","Taiyou","sun","N3"],
  ["平ら","Taira","flatness, level, smooth","N3"],
  ["代理","Dairi","representation, proxy, deputy","N3"],
  ["大陸","Tairiku","continent","N3"],
  ["倒す","Taosu","to throw down, to beat","N3"],
  ["タオル","Taoru","(hand) towel","N3"],
  ["だが","Daga","but, however","N3"],
  ["互い","Tagai","mutual, each other","N3"],
  ["高める","Takameru","to raise, to lift, to boost","N3"],
  ["宝","Takara","treasure","N3"],
  ["宅","Taku","house, home","N3"],
  ["炊く","Taku","to boil, to cook","N3"],
  ["焚く","Taku","to burn, to kindle, to build a fire","N3"],
  ["抱く","Daku","to embrace, to hug","N3"],
  ["だけど","Dakedo","however","N3"],
  ["たしか","Tashika","certain, sure, if I remember correctly","N3"],
  ["確かめる","Tashikameru","to ascertain, to make sure","N3"],
  ["多少","Tashou","a little (same as 少し (すこし))","N3"],
  ["助かる","Tasukaru","to be saved; (something) helps (v.i.)","N3"],
  ["助ける","Tasukeru","to help (v.t.), to save, to rescue","N3"],
  ["ただ","Tada","free of charge; just (~); only (~)","N3"],
  ["只","Tada","free of charge, mere, only","N3"],
  ["唯","Tada","mere, sole, plain","N3"],
  ["戦い","Tatakai","battle, fight","N3"],
  ["戦う","Tatakau","to fight, to compete, to battle","N3"],
  ["叩く","Tataku","to strike, to beat","N3"],
  ["直ちに","Tadachini","at once, immediately","N3"],
  ["畳む","Tatamu","to fold (clothes)","N3"],
  ["立ち上がる","Tachiagaru","to stand up","N3"],
  ["立場","Tachiba","standpoint, position, situation","N3"],
  ["建つ","Tatsu","to stand; to be built (v.i.), to erect, to be erected","N3"],
  ["経つ","Tatsu","(time) passes","N3"],
  ["達する","Tassuru","to reach, to get to","N3"],
  ["唯","Tatta","only, just","N3"],
  ["だって","Datte","but, because, even","N3"],
  ["たっぷり","Tappuri","full, in plenty, ample","N3"],
  ["たとえ","Tatoe","even if, no matter, though","N3"],
  ["谷","Tani","valley","N3"],
  ["他人","Tanin","unrelated person, stranger","N3"],
  ["種","Tane","seed; material; cause","N3"],
  ["束","Taba","bunch, bundle","N3"],
  ["足袋","Tabi","Japanese socks (with split toe)","N3"],
  ["度","Tabi","counter for occurrences","N3"],
  ["旅","Tabi","travel, trip, journey","N3"],
  ["たびたび","Tabitabi","often, repeatedly, frequently","N3"],
  ["玉","Tama","ball, sphere, coin","N3"],
  ["球","Tama","globe, sphere, ball","N3"],
  ["弾","Tama","bullet, shot","N3"],
  ["偶","Tama","even number, couple, friend","N3"],
  ["騙す","Damasu","to trick, to cheat, to deceive","N3"],
  ["偶々","Tamatama","unexpectedly, accidentally, by chance","N3"],
  ["たまらない","Tamaranai","intolerable, unbearable, unendurable","N3"],
  ["溜まる","Tamaru","to collect, to gather, to accumulate","N3"],
  ["黙る","Damaru","to be silent","N3"],
  ["試し","Tameshi","trial, test","N3"],
  ["試す","Tamesu","to attempt, to test","N3"],
  ["溜める","Tameru","to accumulate, to collect","N3"],
  ["便り","Tayori","news, correspondence, letter","N3"],
  ["頼る","Tayoru","to rely on, to have recourse to, to depend on","N3"],
  ["段","Dan","step, stair, grade","N3"],
  ["単位","Tani","credit (for a course in school); unit, denomination","N3"],
  ["単語","Tango","word; vocabulary","N3"],
  ["男子","Danshi","young man","N3"],
  ["単純","Tanjun","simplicity","N3"],
  ["誕生","Tanjou","birth","N3"],
  ["ダンス","Dansu","dance","N3"],
  ["団体","Dantai","organization, association","N3"],
  ["担当","Tantou","(in) charge","N3"],
  ["単なる","Tannaru","mere, simple, sheer","N3"],
  ["単に","Tanni","simply, merely","N3"],
  ["地","Chi","earth","N3"],
  ["地位","Chii","(social) position, status","N3"],
  ["地域","Chiiki","area, region","N3"],
  ["チーズ","Chiizu","cheese","N3"],
  ["チーム","Chiimu","team","N3"],
  ["知恵","Chie","wisdom, wit, intelligence","N3"],
  ["地下","Chika","basement, underground","N3"],
  ["違い","Chigai","difference, discrepancy","N3"],
  ["違いない","Chigainai","(phrase) sure, no mistaking it, for certain","N3"],
  ["近頃","Chikagoro","lately, recently, nowadays","N3"],
  ["地球","Chikyuu","the earth","N3"],
  ["地区","Chiku","district, section","N3"],
  ["遅刻","Chikoku","lateness, late coming","N3"],
  ["知事","Chiji","prefectural governor","N3"],
  ["知識","Chishiki","knowledge, information","N3"],
  ["父親","Chichioya","father","N3"],
  ["知能","Chinou","intelligence, brains","N3"],
  ["地平線","Chiheisen","horizon","N3"],
  ["地方","Chihou","area, locality, region","N3"],
  ["茶","Cha","tea","N3"],
  ["チャンス","Chansu","chance, opportunity","N3"],
  ["ちゃんと","Chanto","perfectly, properly, exactly","N3"],
  ["中","Chuu","inside, middle, among","N3"],
  ["注","Chuu","annotation, explanatory note","N3"],
  ["中央","Chuuou","central, center, middle","N3"],
  ["中学","Chuugaku","middle school, junior high school","N3"],
  ["中古","Chuuko","used, second-hand","N3"],
  ["中止","Chuushi","suspension, stoppage, discontinuance","N3"],
  ["駐車","Chuusha","parking (e.g., car)","N3"],
  ["昼食","Chuushoku","lunch (same as 昼ご飯 (ひるごはん))","N3"],
  ["中心","Chuushin","center, core","N3"],
  ["注目","Chuumoku","notice, attention, observation","N3"],
  ["注文","Chuumon","order, request","N3"],
  ["長期","Chouki","long time period","N3"],
  ["調査","Chousa","survey; investigation","N3"],
  ["調子","Choushi","condition, state, tune, tone","N3"],
  ["頂上","Choujou","top, summit, peak","N3"],
  ["ちょうだい","Choudai","-- colloquial form of ください; typically used by children or women --","N3"],
  ["貯金","Chokin","(bank) savings","N3"],
  ["直接","Chokusetsu","direct, immediate, firsthand","N3"],
  ["著者","Chosha","author, writer","N3"],
  ["散らす","Chirasu","to scatter, to disperse, to distribute","N3"],
  ["散る","Chiru","to fall, to scatter (e.g., blossoms)","N3"],
  ["遂に","Tsuini","finally, at last","N3"],
  ["通過","Tsuuka","passage through, passing","N3"],
  ["通貨","Tsuuka","currency","N3"],
  ["通学","Tsuugaku","commuting to school","N3"],
  ["通勤","Tsuukin","commuting to work","N3"],
  ["通行","Tsuukou","passage, passing","N3"],
  ["通じる","Tsuujiru","to run to, to lead to, to communicate","N3"],
  ["通信","Tsuushin","correspondence, communications","N3"],
  ["通訳","Tsuuyaku","interpretation; interpreter","N3"],
  ["捕まる","Tsukamaru","to be arrested; to be caught","N3"],
  ["掴む","Tsukamu","to seize, to catch, to grasp","N3"],
  ["疲れ","Tsukare","tiredness, fatigue","N3"],
  ["付き合い","Tsukiai","socialization; friendship; association","N3"],
  ["付合う","Tsukiau","to associate with, to keep company with, to get on with","N3"],
  ["次々","Tsugitsugi","in succession, one by one","N3"],
  ["付く","Tsuku","to adjoin, to be attached, to adhere","N3"],
  ["就く","Tsuku","to settle in (place), to take (seat position)","N3"],
  ["突く","Tsuku","to thrust, to strike; to poke","N3"],
  ["次ぐ","Tsugu","to rank next to, to come after","N3"],
  ["注ぐ","Tsugu","to pour (into)","N3"],
  ["付ける","Tsukeru","to attach, to join, to add","N3"],
  ["着ける","Tsukeru","to put on, to wear; to draw up","N3"],
  ["伝わる","Tsutawaru","to be handed down, to be transmitted","N3"],
  ["土","Tsuchi","earth, soil","N3"],
  ["続き","Tsuzuki","sequel, continuation","N3"],
  ["包み","Tsutsumi","bundle, package","N3"],
  ["勤め","Tsutome","work, employment","N3"],
  ["務め","Tsutome","duty","N3"],
  ["繋がる","Tsunagaru","to be connected to, to be related to","N3"],
  ["繋ぐ","Tsunagu","to tie, to fasten, to connect","N3"],
  ["繋げる","Tsunageru","to connect","N3"],
  ["常に","Tsuneni","always (same as いつも) (written expression)","N3"],
  ["翼","Tsubasa","wings","N3"],
  ["つまり","Tsumari","namely; in other words; in short","N3"],
  ["罪","Tsumi","crime, fault, indiscretion","N3"],
  ["積む","Tsumu","to pile up, to stack","N3"],
  ["詰める","Tsumeru","to pack, to shorten, to work out (details)","N3"],
  ["積もる","Tsumoru","to pile up","N3"],
  ["梅雨","Tsuyu","rainy season","N3"],
  ["辛い","Tsurai","painful, heart-breaking","N3"],
  ["釣","Tsuri","fishing","N3"],
  ["連れ","Tsure","companion, company","N3"],
  ["出","De","outflow, coming (going) out, graduate (of)","N3"],
  ["出会い","Deai","meeting, rendezvous, encounter","N3"],
  ["出合い","Deai","an encounter","N3"],
  ["出会う","Deau","to meet by chance, to come across, to happen to encounter","N3"],
  ["提案","Teian","proposal, proposition, suggestion","N3"],
  ["定期","Teiki","fixed term","N3"],
  ["抵抗","Teikou","resistance, opposition","N3"],
  ["提出","Teishutsu","presentation, submission, filing","N3"],
  ["停電","Teiden","failure of electricity","N3"],
  ["程度","Teido","degree, amount, level","N3"],
  ["停留所","Teiryuujo","bus or tram stop","N3"],
  ["デート","Deeto","date (in the sense of 'social engagement' only)","N3"],
  ["敵","Teki","enemy, rival","N3"],
  ["出来事","Dekigoto","incident happening, event","N3"],
  ["適する","Tekisuru","to fit, to suit","N3"],
  ["適切","Tekisetsu","appropriate, adequate, relevance","N3"],
  ["適度","Tekido","moderate","N3"],
  ["適用","Tekiyou","applying","N3"],
  ["できれば","Dekireba","if possible…","N3"],
  ["手品","Tejina","conjuring trick, magic","N3"],
  ["ですから","Desukara","therefore","N3"],
  ["鉄","Tetsu","iron","N3"],
  ["哲学","Tetsugaku","philosophy","N3"],
  ["手伝い","Tetsudai","help, helper, assistant","N3"],
  ["徹底","Tettei","thoroughness, completeness","N3"],
  ["鉄道","Tetsudou","railway; railroad","N3"],
  ["徹夜","Tetsuya","staying up all night, sleepless night","N3"],
  ["手間","Tema","time, labor","N3"],
  ["デモ","Demo","demo, demonstration","N3"],
  ["典型","Tenkei","type, pattern, archetypal","N3"],
  ["天候","Tenkou","weather","N3"],
  ["電子","Denshi","electron; electronic","N3"],
  ["テント","Tento","tent","N3"],
  ["伝統","Dentou","tradition, convention","N3"],
  ["天然","Tennen","nature, spontaneity","N3"],
  ["問い","Toi","question, query","N3"],
  ["党","Tou","party (political)","N3"],
  ["塔","Tou","tower, pagoda","N3"],
  ["答案","Touan","examination paper, examination script","N3"],
  ["同一","Douitsu","identity, sameness, similarity","N3"],
  ["銅貨","Douka","copper coin","N3"],
  ["当時","Touji","at that time, in those days (same as そのころ)","N3"],
  ["動詞","Doushi","verb","N3"],
  ["同時","Douji","simultaneous(ly), same time","N3"],
  ["どうしても","Doushitemo","at any cost, no matter what, no matter how hard one tries","N3"],
  ["どうぞよろしく","Douzoyoroshiku","pleased to meet you","N3"],
  ["到着","Touchaku","arrival","N3"],
  ["道徳","Doutoku","morals","N3"],
  ["投票","Touhyou","voting, poll","N3"],
  ["東洋","Touyou","Orient","N3"],
  ["同様","Douyou","identical, same (kind), like","N3"],
  ["童謡","Douyou","children's song, nursery rhyme","N3"],
  ["同僚","Douryou","colleague; co-worker","N3"],
  ["道路","Douro","road","N3"],
  ["通す","Toosu","to let pass, to overlook, to continue","N3"],
  ["通り過ぎる","Toorisugiru","to pass, to pass through","N3"],
  ["都会","Tokai","city","N3"],
  ["溶く","Toku","to dissolve (paint)","N3"],
  ["解く","Toku","to unfasten; answer, solve","N3"],
  ["退く","Doku","to retreat, to recede, to withdraw","N3"],
  ["毒","Doku","poison, toxicant","N3"],
  ["得意","Tokui","pride, triumph, prosperity","N3"],
  ["読書","Dokusho","reading","N3"],
  ["独身","Dokushin","single, unmarried","N3"],
  ["特徴","Tokuchou","characteristic(s); feature(s); trait(s)","N3"],
  ["特長","Tokuchou","forte, merit","N3"],
  ["独特","Dokutoku","peculiarity, uniqueness, characteristic","N3"],
  ["独立","Dokuritsu","independence (e.g., Ind. Day), self-support","N3"],
  ["溶ける","Tokeru","to melt, to thaw, to dissolve","N3"],
  ["解ける","Tokeru","to come untied, to come apart","N3"],
  ["どこか","Dokoka","somewhere, anywhere","N3"],
  ["ところが","Tokoroga","however, while, even if","N3"],
  ["ところで","Tokorode","by the way; even if","N3"],
  ["登山","Tozan","mountain-climbing","N3"],
  ["都市","Toshi","town, city, urban","N3"],
  ["年月","Toshitsuki","months and years","N3"],
  ["図書","Tosho","books","N3"],
  ["年寄","Toshiyori","old people, the aged","N3"],
  ["閉じる","Tojiru","to close (e.g., book, eyes), to shut","N3"],
  ["途端","Totan","just (now, at the moment, etc.)","N3"],
  ["土地","Tochi","plot of land, lot, soil","N3"],
  ["突然","Totsuzen","abruptly, suddenly, unexpectedly","N3"],
  ["トップ","Toppu","top","N3"],
  ["届く","Todoku","to reach","N3"],
  ["とにかく","Tonikaku","anyhow, at any rate, anyway","N3"],
  ["飛ばす","Tobasu","to skip over, to omit","N3"],
  ["飛び出す","Tobidasu","to jump out, to rush out, to fly out","N3"],
  ["留める","Tomeru","to fasten, to turn off, to detain","N3"],
  ["泊める","Tomeru","to have someone stay (over night) (v.t.)","N3"],
  ["友","Tomo","friend, companion, pal","N3"],
  ["共に","Tomoni","sharing with, participate in","N3"],
  ["虎","Tora","tiger","N3"],
  ["ドライブ","Doraibu","drive, driving","N3"],
  ["トラック","Torakku","truck; (running) track","N3"],
  ["ドラマ","Dorama","drama","N3"],
  ["トランプ","Torampu","playing cards (lit: trump)","N3"],
  ["取り上げる","Toriageru","to take up, to pick up; to confiscate","N3"],
  ["努力","Doryoku","great effort, exertion, endeavor","N3"],
  ["トレーニング","Toreeningu","training","N3"],
  ["ドレス","Doresu","dress","N3"],
  ["取れる","Toreru","to come off, to be taken off","N3"],
  ["泥","Doro","mud","N3"],
  ["トン","Ton","ton (1000 lbs.)","N3"],
  ["とんでもない","Tondemonai","outrageous, No way!","N3"],
  ["どんなに","Donnani","how, how much","N3"],
  ["トンネル","Tonneru","tunnel","N3"],
  ["名","Na","name, reputation","N3"],
  ["内容","Naiyou","subject, contents, detail","N3"],
  ["なお","Nao","still, yet","N3"],
  ["仲","Naka","relation, relationship","N3"],
  ["流す","Nagasu","to drain, to float, to shed (e.g., blood, tears)","N3"],
  ["半ば","Nakaba","middle, halfway","N3"],
  ["仲間","Nakama","company, fellow, colleague, associate","N3"],
  ["中身","Nakami","content(s); substance","N3"],
  ["中味","Nakami","contents, interior, filling","N3"],
  ["眺め","Nagame","scene; view; prospect; outlook","N3"],
  ["眺める","Nagameru","to view, to gaze at","N3"],
  ["流れ","Nagare","stream, current","N3"],
  ["流れる","Nagareru","to flow, to be washed away","N3"],
  ["亡くす","Nakusu","to lose someone","N3"],
  ["殴る","Naguru","to strike; to hit; to punch","N3"],
  ["無し","Nashi","without","N3"],
  ["なぜなら","Nazenara","because","N3"],
  ["謎","Nazo","riddle, puzzle, enigma","N3"],
  ["納得","Nattoku","consent, assent, understanding","N3"],
  ["何か","Nanika","something","N3"],
  ["なにも","Nanimo","nothing","N3"],
  ["鍋","Nabe","saucepan, pot","N3"],
  ["生","Nama","raw, unprocessed","N3"],
  ["怠ける","Namakeru","to be idle, to neglect","N3"],
  ["波","Nami","wave","N3"],
  ["涙","Namida","tear","N3"],
  ["悩む","Nayamu","to agonize, to be troubled","N3"],
  ["鳴らす","Narasu","to ring, to sound","N3"],
  ["為る","Naru","to change, to be of use, to reach to","N3"],
  ["生る","Naru","to bear fruit","N3"],
  ["馴れる","Nareru","to become domesticated, to become tame","N3"],
  ["縄","Nawa","rope","N3"],
  ["何で","Nande","Why, What for","N3"],
  ["何でも","Nandemo","by all means, everything","N3"],
  ["何とか","Nantoka","somehow, anyhow, one way or another","N3"],
  ["似合う","Niau","to suit (a person), to match (clothing), (something) becomes (someone)","N3"],
  ["煮える","Nieru","to boil, to cook, to be cooked","N3"],
  ["苦手","Nigate","poor (at), weak (in), dislike (of)","N3"],
  ["握る","Nigiru","to grasp, to seize, to mold sushi","N3"],
  ["日","Nichi","day","N3"],
  ["日常","Nichijou","ordinary, regular, everyday","N3"],
  ["日光","Nikkou","sunlight","N3"],
  ["日中","Nitchuu","daytime, broad daylight","N3"],
  ["にっこり","Nikkori","smile sweetly, smile, grin","N3"],
  ["日本","Nippon","Japan","N3"],
  ["日本","Nihon","Japan","N3"],
  ["入場","Nyuujou","entrance, admission, entering","N3"],
  ["煮る","Niru","to boil, to cook","N3"],
  ["人気","Ninki","popularity","N3"],
  ["人間","Ningen","human being, person","N3"],
  ["抜く","Nuku","to extract, to omit, to unplug","N3"],
  ["抜ける","Nukeru","to come out, to fall out, to be omitted","N3"],
  ["布","Nuno","cloth","N3"],
  ["濡らす","Nurasu","to wet, to soak","N3"],
  ["根","Ne","root","N3"],
  ["値","Ne","value, price, cost","N3"],
  ["願い","Negai","desire, wish, request","N3"],
  ["願う","Negau","to desire, to wish, to request","N3"],
  ["鼠","Nezumi","mouse, rat","N3"],
  ["熱帯","Nettai","tropics","N3"],
  ["熱中","Netchuu","enthusiasm, zeal, mania","N3"],
  ["年間","Nenkan","year","N3"],
  ["年月","Nengetsu","months and years","N3"],
  ["年中","Nenjuu","whole year, always, everyday","N3"],
  ["年代","Nendai","age, era, period","N3"],
  ["年齢","Nenrei","age, years","N3"],
  ["野","No","field","N3"],
  ["能","Nou","being skilled in, nicely, properly","N3"],
  ["農家","Nouka","farmer, farm family","N3"],
  ["農業","Nougyou","agriculture","N3"],
  ["農民","Noumin","farmers, peasants","N3"],
  ["能力","Nouryoku","ability, faculty","N3"],
  ["ノー","Noo","no","N3"],
  ["軒","Noki","eaves","N3"],
  ["残す","Nokosu","to leave (behind, over), to save, to reserve","N3"],
  ["残り","Nokori","remaining, left-over","N3"],
  ["乗せる","Noseru","to place on (something), to take on board","N3"],
  ["載せる","Noseru","to place on (something); to publish","N3"],
  ["覗く","Nozoku","to peek in, to look in","N3"],
  ["除く","Nozoku","to remove, to exclude, to except","N3"],
  ["望み","Nozomi","wish, desire, (a) hope","N3"],
  ["望む","Nozomu","to desire, to wish for; to view","N3"],
  ["後","Nochi","afterwards, since then","N3"],
  ["ノック","Nokku","knock; fungo (baseball)","N3"],
  ["伸ばす","Nobasu","to extend, to stretch, to reach out","N3"],
  ["延ばす","Nobasu","to extend, to stretch, to reach out","N3"],
  ["伸びる","Nobiru","to extend, to make progress, to grow","N3"],
  ["延びる","Nobiru","to be prolonged","N3"],
  ["述べる","Noberu","to state, to express, to mention","N3"],
  ["上る","Noboru","to ascend, to go up, to climb","N3"],
  ["昇る","Noboru","to arise, to ascend, to go up","N3"],
  ["載る","Noru","to appear (in print), to be recorded","N3"],
  ["のんびり","Nombiri","carefree, at leisure","N3"],
  ["場","Ba","place, field (physics)","N3"],
  ["はあ (かん)","Haa (kan)","(sigh)","N3"],
  ["パーセント","Paasento","percent","N3"],
  ["灰","Hai","ash","N3"],
  ["梅雨","Baiu","rainy season","N3"],
  ["バイオリン","Baiorin","violin","N3"],
  ["ハイキング","Haikingu","hiking","N3"],
  ["配達","Haitatsu","delivery, distribution","N3"],
  ["パイプ","Paipu","pipe; channels official or otherwise","N3"],
  ["俳優","Haiyuu","actor, actress, performer","N3"],
  ["パイロット","Pairotto","pilot","N3"],
  ["生える","Haeru","to grow, to spring up; to cut (teeth)","N3"],
  ["墓","Haka","grave, tomb","N3"],
  ["馬鹿","Baka","fool, idiot","N3"],
  ["博士","Hakase","doctorate, PhD., doctor","N3"],
  ["計る","Hakaru","to measure, to weigh, to survey","N3"],
  ["量る","Hakaru","to measure, to weigh, to survey","N3"],
  ["測る","Hakaru","to measure, to weigh, to survey","N3"],
  ["掃く","Haku","to sweep, to brush, to gather up","N3"],
  ["吐く","Haku","to throw up, to vomit","N3"],
  ["拍手","Hakushu","clapping hands, applause","N3"],
  ["莫大","Bakudai","enormous, vast","N3"],
  ["爆発","Bakuhatsu","explosion, detonation, eruption","N3"],
  ["博物館","Hakubutsukan","museum","N3"],
  ["激しい","Hageshii","violent, vehement, intense","N3"],
  ["はさみ","Hasami","scissors","N3"],
  ["破産","Hasan","(personal) bankruptcy","N3"],
  ["端","Hashi","end (e.g., of street), edge, margin","N3"],
  ["始まり","Hajimari","origin, beginning","N3"],
  ["パス","Pasu","path, pass (in games)","N3"],
  ["外す","Hazusu","to unfasten, to remove","N3"],
  ["パスポート","Pasupooto","passport","N3"],
  ["外れる","Hazureru","to be disconnected, to be out (e.g., of gear)","N3"],
  ["旗","Hata","flag","N3"],
  ["肌","Hada","skin","N3"],
  ["裸","Hadaka","naked, nude","N3"],
  ["畑","Hatake","field, patch","N3"],
  ["働き","Hataraki","work, labor","N3"],
  ["バッグ","Baggu","bag","N3"],
  ["発見","Hakken","discovery, detection, finding","N3"],
  ["発行","Hakkou","issue (publications)","N3"],
  ["発車","Hassha","departure of a vehicle","N3"],
  ["発射","Hassha","firing, shooting, discharge","N3"],
  ["罰する","Bassuru","to punish, to penalize","N3"],
  ["発達","Hattatsu","development, growth","N3"],
  ["ばったり","Battari","(to meet) by chance","N3"],
  ["発展","Hatten","development, growth, progress","N3"],
  ["発表","Happyou","announcement; publication; presentation","N3"],
  ["発明","Hatsumei","invention","N3"],
  ["派手","Hade","showy, flashy, gaudy","N3"],
  ["話し合う","Hanashiau","to discuss, to talk together","N3"],
  ["離す","Hanasu","to part, to separate","N3"],
  ["放す","Hanasu","to separate, to set free","N3"],
  ["離れる","Hanareru","(something, someone) separates; parts from; to be apart","N3"],
  ["放れる","Hanareru","to leave, to get free, to cut oneself off","N3"],
  ["羽","Hane","wing","N3"],
  ["羽根","Hane","feather","N3"],
  ["幅","Haba","width, breadth","N3"],
  ["母親","Hahaoya","mother","N3"],
  ["省く","Habuku","to omit, to eliminate","N3"],
  ["場面","Bamen","scene, setting (e.g., of novel)","N3"],
  ["流行る","Hayaru","to be popular, to come into fashion","N3"],
  ["腹","Hara","abdomen, belly, stomach","N3"],
  ["原","Hara","field, plain","N3"],
  ["バランス","Baransu","balance","N3"],
  ["針","Hari","needle, hand (e.g., clock)","N3"],
  ["範囲","Hani","extent, scope, range","N3"],
  ["反抗","Hankou","opposition, resistance","N3"],
  ["犯罪","Hanzai","crime","N3"],
  ["ハンサム","Hansamu","handsome","N3"],
  ["反省","Hansei","reflection, reconsideration, regret","N3"],
  ["判断","Handan","judgment, decision","N3"],
  ["犯人","Hannin","offender, criminal","N3"],
  ["販売","Hambai","sale, selling, marketing","N3"],
  ["灯","Hi","light","N3"],
  ["ビール","Biiru","beer","N3"],
  ["被害","Higai","damage","N3"],
  ["比較","Hikaku","comparison","N3"],
  ["ピクニック","Pikunikku","picnic","N3"],
  ["悲劇","Higeki","tragedy","N3"],
  ["飛行","Hikou","aviation, flight","N3"],
  ["膝","Hiza","knee, lap","N3"],
  ["非常","Hijou","emergency, extraordinary, unusual","N3"],
  ["美人","Bijin","beautiful person (woman)","N3"],
  ["額","Hitai","forehead, brow","N3"],
  ["日付","Hizuke","date, dating","N3"],
  ["引越し","Hikkoshi","moving, changing residence","N3"],
  ["必死","Hisshi","desperation, frantic, inevitable result","N3"],
  ["ぴったり","Pittari","exactly, neatly, sharp","N3"],
  ["引っ張る","Hipparu","to pull, to stretch, to drag","N3"],
  ["否定","Hitei","negation, denial","N3"],
  ["ビデオ","Bideo","video tape; VCR","N3"],
  ["一言","Hitokoto","one word","N3"],
  ["人込み","Hitogomi","crowd of people","N3"],
  ["等しい","Hitoshii","equal","N3"],
  ["独り","Hitori","alone, unmarried","N3"],
  ["一人一人","Hitorihitori","one by one, each","N3"],
  ["批判","Hihan","criticism","N3"],
  ["批評","Hihyou","criticism, review, commentary","N3"],
  ["秘密","Himitsu","secret, secrecy","N3"],
  ["微妙","Bimyou","delicate, subtle","N3"],
  ["紐","Himo","string, cord","N3"],
  ["冷やす","Hiyasu","to cool, to refrigerate","N3"],
  ["費用","Hiyou","cost, expense","N3"],
  ["表","Hyou","table (e.g., Tab 1), chart, list","N3"],
  ["秒","Byou","second (60th min)","N3"],
  ["評価","Hyouka","assessment, evaluation","N3"],
  ["表現","Hyougen","expression, presentation","N3"],
  ["表情","Hyoujou","facial expression","N3"],
  ["平等","Byoudou","equality, impartiality, evenness","N3"],
  ["評判","Hyouban","fame, reputation","N3"],
  ["表面","Hyoumen","surface, outside, face","N3"],
  ["広がる","Hirogaru","to spread (out), to extend, to stretch, to reach to, to get around","N3"],
  ["広げる","Hirogeru","to spread, to extend, to expand, to enlarge","N3"],
  ["広める","Hiromeru","to broaden, to propagate","N3"],
  ["品","Hin","goods; taste, elegance","N3"],
  ["瓶","Bin","bottle","N3"],
  ["便","Bin","way, means; flight","N3"],
  ["ピン","Pin","pin","N3"],
  ["不","Fu","un(~), non(~), negative prefix","N3"],
  ["不","Bu","un(~), non(~), negative prefix","N3"],
  ["無","Bu","nothing, naught, nil, zero","N3"],
  ["分","Bu","dividing, part","N3"],
  ["不安","Fuan","anxiety, uneasiness","N3"],
  ["風景","Fuukei","scenery","N3"],
  ["夫婦","Fuufu","married couple, husband and wife","N3"],
  ["笛","Fue","flute, whistle","N3"],
  ["不可","Fuka","wrong, bad, impossible","N3"],
  ["深まる","Fukamaru","to deepen","N3"],
  ["武器","Buki","weapon, arms","N3"],
  ["拭く","Fuku","to wipe, to dry","N3"],
  ["服装","Fukusou","clothes, attire","N3"],
  ["含む","Fukumu","to contain, to include","N3"],
  ["含める","Fukumeru","to include","N3"],
  ["袋","Fukuro","bag, sack","N3"],
  ["不幸","Fukou","unhappiness, sorrow, misfortune","N3"],
  ["節","Fushi","tune, tone, knob","N3"],
  ["無事","Buji","safety, peace","N3"],
  ["不思議","Fushigi","mystery, curiosity","N3"],
  ["不自由","Fujiyuu","discomfort, disability, inconvenience","N3"],
  ["夫人","Fujin","wife, Mrs, madam","N3"],
  ["婦人","Fujin","woman (same as 女性 (じょせい)、女の人 (おんなのひと))","N3"],
  ["不正","Fusei","injustice, unfairness","N3"],
  ["防ぐ","Fusegu","to defend (against), to protect, to prevent","N3"],
  ["不足","Fusoku","insufficiency, shortage","N3"],
  ["舞台","Butai","stage (theater)","N3"],
  ["双子","Futago","twins, a twin","N3"],
  ["再び","Futatabi","again, once more, a second time","N3"],
  ["普段","Fudan","in everyday situations, usually, ordinarily","N3"],
  ["縁","Fuchi","edge, rim","N3"],
  ["打つ","Butsu","to hit, to strike","N3"],
  ["不通","Futsuu","blockade, interruption, stoppage","N3"],
  ["物価","Bukka","(commodity/consumer) prices","N3"],
  ["ぶつかる","Butsukaru","to strike, to collide with","N3"],
  ["ぶつける","Butsukeru","to knock, to strike hard, to hit and attack","N3"],
  ["物質","Busshitsu","material, substance","N3"],
  ["物理","Butsuri","physics","N3"],
  ["筆","Fude","writing brush","N3"],
  ["ふと","Futo","suddenly, accidentally, incidentally","N3"],
  ["部分","Bubun","portion, section, part","N3"],
  ["不平","Fuhei","complaint, discontent, dissatisfaction","N3"],
  ["不満","Fuman","dissatisfaction, discontent, complaints","N3"],
  ["増やす","Fuyasu","to increase (v.t.), to add to","N3"],
  ["殖やす","Fuyasu","to increase, to add to","N3"],
  ["プラス","Purasu","plus","N3"],
  ["プラスチック","Purasuchikku","plastic","N3"],
  ["プラン","Puran","plan","N3"],
  ["不利","Furi","disadvantage, drawback","N3"],
  ["振る","Furu","to wave, to shake; to sprinkle; to cast (actor)","N3"],
  ["震える","Furueru","to shiver, to shake, to quake","N3"],
  ["ブレーキ","Bureeki","a brake","N3"],
  ["触れる","Fureru","to touch, to feel, to violate","N3"],
  ["プロ","Puro","professional","N3"],
  ["分","Bun","dividing, part, segment","N3"],
  ["文","Bun","sentence","N3"],
  ["雰囲気","Funiki","atmosphere (e.g., musical), mood, ambiance","N3"],
  ["分析","Bunseki","analysis","N3"],
  ["文明","Bummei","civilization","N3"],
  ["分野","Bunya","field, sphere","N3"],
  ["塀","Hei","wall, fence","N3"],
  ["平均","Heikin","equilibrium, balance, average","N3"],
  ["平和","Heiwa","peace","N3"],
  ["別に","Betsuni","(not) particularly, nothing","N3"],
  ["減らす","Herasu","to decrease, to diminish","N3"],
  ["減る","Heru","to decrease (in size or number), to diminish","N3"],
  ["ベルト","Beruto","Belt for western clothes","N3"],
  ["変化","Henka","change, variation, shift","N3"],
  ["ペンキ","Penki","paint","N3"],
  ["変更","Henkou","change, modification, alteration","N3"],
  ["ベンチ","Benchi","bench","N3"],
  ["弁当","Bentou","box lunch","N3"],
  ["方","Hou","side","N3"],
  ["法","Hou","Act (law: the X Act)","N3"],
  ["棒","Bou","pole, rod, stick","N3"],
  ["冒険","Bouken","risk, venture, adventure","N3"],
  ["方向","Houkou","direction, course, way","N3"],
  ["報告","Houkoku","report, information","N3"],
  ["宝石","Houseki","gem, jewel","N3"],
  ["包装","Housou","packing, wrapping","N3"],
  ["豊富","Houfu","abundance, plenty","N3"],
  ["方法","Houhou","method, means, technique","N3"],
  ["方々","Houbou","here and there, everywhere","N3"],
  ["訪問","Houmon","call, visit","N3"],
  ["吠える","Hoeru","to bark, to howl","N3"],
  ["ボーイ","Booi","porter; boy","N3"],
  ["ボート","Booto","rowing boat","N3"],
  ["ホーム","Hoomu","platform; home","N3"],
  ["ボール","Booru","ball; bowl","N3"],
  ["他","Hoka","other (esp. places and things)","N3"],
  ["誇り","Hokori","pride","N3"],
  ["埃","Hokori","dust","N3"],
  ["保証","Hoshou","guarantee, assurance, warranty","N3"],
  ["保存","Hozon","preservation, conservation","N3"],
  ["歩道","Hodou","walkway","N3"],
  ["仏","Hotoke","Buddha","N3"],
  ["骨","Hone","bone","N3"],
  ["炎","Honoo","flame","N3"],
  ["頬","Hoho","cheek (of face)","N3"],
  ["頬","Hoo","cheek (of face)","N3"],
  ["ほぼ","Hobo","almost, roughly","N3"],
  ["微笑む","Hohoemu","to smile","N3"],
  ["堀","Hori","moat, canal","N3"],
  ["濠","Hori","moat","N3"],
  ["本当","Honto","truth, reality","N3"],
  ["本人","Honnin","the person himself","N3"],
  ["本物","Hommono","genuine article","N3"],
  ["ぼんやり","Bonyari","dim, faint, vague","N3"],
  ["間","Ma","space, room, pause","N3"],
  ["まあ","Maa","well (used when making a modest or hesitant statement)","N3"],
  ["マーケット","Maaketto","market","N3"],
  ["マイク","Maiku","mic","N3"],
  ["迷子","Maigo","lost (stray) child","N3"],
  ["マイナス","Mainasu","minus","N3"],
  ["任せる","Makaseru","to entrust to another, to leave to","N3"],
  ["巻く","Maku","to wind, to coil, to roll","N3"],
  ["蒔く","Maku","to sow (seeds)","N3"],
  ["撒く","Maku","to scatter, to sprinkle, to sow","N3"],
  ["幕","Maku","curtain, act (in play)","N3"],
  ["負け","Make","defeat, loss","N3"],
  ["孫","Mago","grandchild","N3"],
  ["まさか","Masaka","by no means","N3"],
  ["まさに","Masani","correctly, surely","N3"],
  ["混ざる","Mazaru","to be mixed, to mingle with","N3"],
  ["交ざる","Mazaru","to be mixed, to mingle with","N3"],
  ["混じる","Majiru","to be mixed, to mingle with","N3"],
  ["交じる","Majiru","to be mixed, to mingle with","N3"],
  ["増す","Masu","to increase, to gain","N3"],
  ["貧しい","Mazushii","poor, needy","N3"],
  ["マスター","Masutaa","bar owner, master (e.g., arts, science)","N3"],
  ["ますます","Masumasu","increasingly (same as もっと), more and more","N3"],
  ["混ぜる","Mazeru","to mix, to stir","N3"],
  ["交ぜる","Mazeru","to be mixed, to be blended with","N3"],
  ["街","Machi","town; street, road","N3"],
  ["間違い","Machigai","mistake","N3"],
  ["松","Matsu","pine tree","N3"],
  ["真っ赤","Makka","deep red, flushed (of face)","N3"],
  ["全く","Mattaku","really, completely","N3"],
  ["祭","Matsuri","festival, feast","N3"],
  ["まとまる","Matomaru","to be collected, to be settled, to be in order","N3"],
  ["まとめる","Matomeru","to put in order, to collect, to bring to a conclusion","N3"],
  ["学ぶ","Manabu","to learn; to study","N3"],
  ["真似","Mane","mimicry, imitation, behavior","N3"],
  ["招く","Maneku","to invite","N3"],
  ["まぶしい","Mabushii","dazzling, radiant","N3"],
  ["柵","Saku","fence, paling","N3"],
  ["裂ける","Sakeru","to split, to tear, to burst","N3"],
  ["裁く","Sabaku","to judge","N3"],
  ["酸化","Sanka","oxidation","N3"],
  ["死","Shi","death, decease","N3"],
  ["資格","Shikaku","qualifications, requirements, capabilities","N3"],
  ["視覚","Shikaku","sense of sight, vision","N3"],
  ["指揮","Shiki","command, direction","N3"],
  ["磁気","Jiki","magnetism","N3"],
  ["磁器","Jiki","porcelain, china","N3"],
  ["自己","Jiko","self, oneself","N3"],
  ["字体","Jitai","font, lettering","N3"],
  ["辞退","Jitai","refusal","N3"],
  ["視点","Shiten","opinion, point of view, visual point","N3"],
  ["脂肪","Shibou","fat, grease","N3"],
  ["志望","Shibou","wish, desire, ambition","N3"],
  ["衆","Shuu","masses, people","N3"],
  ["住","Juu","dwelling, living","N3"],
  ["修飾","Shuushoku","ornamentation; modification (gram)","N3"],
  ["私用","Shiyou","personal use, private business","N3"],
  ["仕様","Shiyou","way, method, specification","N3"],
  ["情","Jou","feelings, emotion, passion","N3"],
  ["生涯","Shougai","one's lifetime","N3"],
  ["上司","Joushi","one's superior","N3"],
  ["正体","Shoutai","natural shape, one's true colors, true character","N3"],
  ["照明","Shoumei","illumination","N3"],
  ["女史","Joshi","Ms.","N3"],
  ["助詞","Joshi","(gram) particle(s), postposition","N3"],
  ["ショック","Shokku","shock","N3"],
  ["進行","Shinkou","advance","N3"],
  ["新興","Shinkou","rising, developing, emergent","N3"],
  ["振興","Shinkou","promotion, encouragement","N3"],
  ["申告","Shinkoku","report, statement","N3"],
  ["真理","Shinri","truth","N3"],
  ["水洗","Suisen","flushing","N3"],
  ["ストレス","Sutoresu","stress","N3"],
  ["擦る","Suru","to rub, to chafe","N3"],
  ["正規","Seiki","regular, legitimate","N3"],
  ["精巧","Seikou","elaborate, delicate, exquisite","N3"],
  ["精算","Seisan","exact calculation, adjustment","N3"],
  ["成年","Seinen","majority, adult age","N3"],
  ["声明","Seimei","declaration, statement, proclamation","N3"],
  ["姓名","Seimei","full name","N3"],
  ["生理","Seiri","physiology, menses","N3"],
  ["節","Setsu","when, if; section; clause","N3"],
  ["膳","Zen","(small) table, tray, meal","N3"],
  ["禅","Zen","Zen (Buddhism)","N3"],
  ["選挙","Senkyo","election","N3"],
  ["先行","Senkou","preceding, going first","N3"],
  ["選考","Senkou","selection, screening","N3"],
  ["相","Sou","aspect, phase, countenance","N3"],
  ["沿う","Sou","to run along, to follow","N3"],
  ["添う","Sou","to accompany, to comply with","N3"],
  ["僧","Sou","monk, priest","N3"],
  ["像","Zou","statue, image","N3"],
  ["捜査","Sousa","search (esp. in criminal investigations, investigation)","N3"],
  ["操縦","Soujuu","management, control, manipulation","N3"],
  ["創造","Souzou","creation","N3"],
  ["隊","Tai","party, troops","N3"],
  ["退学","Taigaku","dropping out of school","N3"],
  ["タイトル","Taitoru","title","N3"],
  ["ダウン","Daun","down","N3"],
  ["高まる","Takamaru","to rise; to grow; to mount (v.i.)","N3"],
  ["断つ","Tatsu","to sever, to cut off","N3"],
  ["盾","Tate","shield","N3"],
  ["例え","Tatoe","example; even though","N3"],
  ["チャイム","Chaimu","chime","N3"],
  ["挑戦","Chousen","challenge, defiance","N3"],
  ["治療","Chiryou","medical treatment","N3"],
  ["対","Tsui","pair, couple, set","N3"],
  ["接ぐ","Tsugu","to join; to piece together; to set (bones); to graft (trees)","N3"],
  ["継ぐ","Tsugu","to succeed (someone in a business or inheritance)","N3"],
  ["摘む","Tsumu","to pluck, to pick, to trim","N3"],
  ["露","Tsuyu","dew","N3"],
  ["強まる","Tsuyomaru","to get strong, to gain strength","N3"],
  ["強める","Tsuyomeru","to strengthen, to emphasize","N3"],
  ["データ","Deeta","data","N3"],
  ["デザイン","Dezain","design","N3"],
  ["デザート","Dezaato","dessert","N3"],
  ["転校","Tenkou","change schools","N3"],
  ["伝言","Dengon","verbal message","N3"],
  ["と","To","and","N3"],
  ["問う","Tou","to ask, to question","N3"],
  ["棟","Tou","ridge (of a roof)","N3"],
  ["倒産","Tousan","(corporate) bankruptcy, insolvency","N3"],
  ["同士","Doushi","one another, companion, comrade","N3"],
  ["同志","Doushi","same mind, comrade, kindred soul","N3"],
  ["当然","Touzen","obvious; natural","N3"],
  ["動揺","Douyou","disturbance, flutter shock","N3"],
  ["説く","Toku","to explain, to advocate","N3"],
  ["綴じる","Tojiru","to bind, to file","N3"],
  ["供","Tomo","accompanying, attendant, companion, retinue","N3"],
  ["並","Nami","medium (e.g., food serving size, quality, price, etc.), ordinary","N3"],
  ["慣らす","Narasu","to accustom","N3"],
  ["馴らす","Narasu","to domesticate, to tame","N3"],
  ["難","Nan","difficulty, hardships, defect","N3"],
  ["音","Ne","sound, note","N3"],
  ["年鑑","Nenkan","yearbook","N3"],
  ["脳","Nou","brain, memory","N3"],
  ["臨む","Nozomu","to look out on, to face, to attend (function)","N3"],
  ["肺","Hai","lung","N3"],
  ["～敗","Hai","counter for loss, defeat","N3"],
  ["映える","Haeru","to shine, to look attractive, to look pretty","N3"],
  ["諮る","Hakaru","to consult with, to confer","N3"],
  ["図る","Hakaru","to plot, to attempt, to devise, to design, to refer A to B","N3"],
  ["生やす","Hayasu","to grow, to cultivate, to wear beard","N3"],
  ["班","Han","group, party, section (mil)","N3"],
  ["判","Han","size (of paper or books)","N3"],
  ["版","Han","edition","N3"],
  ["碑","Hi","stone monument bearing an inscription","N3"],
  ["非行","Hikou","delinquency, misconduct","N3"],
  ["票","Hyou","label, ballot, sign","N3"],
  ["広まる","Hiromaru","to spread, to be propagated","N3"],
  ["深める","Fukameru","to deepen, to heighten, to intensify","N3"],
  ["福","Fuku","good fortune","N3"],
  ["振り","Furi","style, manner","N3"],
  ["経る","Heru","to pass, to elapse, to experience","N3"],
  ["保護","Hogo","care, protection, shelter","N3"],
  ["保障","Hoshou","guarantee, security, warranty","N3"],
  ["補償","Hoshou","compensation, reparation","N3"],
  ["ほっと","Hotto","feel relieved","N3"],
  ["前もって","Maemotte","in advance, beforehand, previously","N3"],
  ["膜","Maku","membrane, film","N3"],
  ["マスコミ","Masukomi","mass communication","N3"],
  ["股","Mata","thigh, crotch","N3"],
  ["末","Matsu","the end of","N3"],
  ["マッサージ","Massaaji","massage","N3"],
  ["見掛ける","Mikakeru","to (happen to see), to notice, to catch sight of","N3"],
  ["捲る","Mekuru","to turn over, to turn pages of a book","N3"],
  ["メッセージ","Messeeji","message","N3"],
  ["野党","Yatou","opposition party","N3"],
  ["優","Yuu","superiority, high grade","N3"],
  ["有機","Yuuki","organic","N3"],
  ["世","Yo","world, society, generation","N3"],
  ["良い","Yoi","good, nice","N3"],
  ["予想","Yosou","expectation, anticipation, prediction","N3"],
  ["弱まる","Yowamaru","to weaken, to be emaciated, to be dejected","N3"],
  ["弱める","Yowameru","to weaken","N3"],
  ["ラベル","Raberu","label","N3"],
  ["ルール","Ruuru","rule","N3"],
  ["枠","Waku","frame, slide","N3"],
];

const WORDS = VOCAB.map(([kana, romaji, meaning, level], i) => ({
  id: i, kana, romaji, meaning, level,
}));

// Sentence-structure lessons covering major Japanese tenses/forms
const TENSES = [
  {
    id: "present-aff",
    title: "Present / Future Affirmative",
    explain: "The dictionary form (plain) or ます-form (polite) describes habitual actions or the future.",
    example: "私は毎日勉強します。 (I study every day.)",
    exampleRomaji: "Watashi wa mainichi benkyou shimasu.",
    quiz: [
      { prompt: "食べる → ___ (to eat — present affirmative)", promptRomaji: "Taberu → ___", choices: ["食べました", "食べています", "食べます", "食べたら"], choicesRomaji: ["Tabemashita", "Tabete imasu", "Tabemasu", "Tabetara"], answer: 2 },
      { prompt: "飲む → ___ (to drink — present affirmative)", promptRomaji: "Nomu → ___", choices: ["飲みましょう", "飲みます", "飲みませんでした", "飲んだら"], choicesRomaji: ["Nomimashou", "Nomimasu", "Nomimasendeshita", "Nondara"], answer: 1 },
      { prompt: "見る → ___ (to see/watch — present affirmative)", promptRomaji: "Miru → ___", choices: ["見ています", "見ます", "見ませんでした", "見ましょう"], choicesRomaji: ["Mite imasu", "Mimasu", "Mimasendeshita", "Mimashou"], answer: 1 },
      { prompt: "聞く → ___ (to listen/ask — present affirmative)", promptRomaji: "Kiku → ___", choices: ["聞かせます", "聞いています", "聞かれます", "聞きます"], choicesRomaji: ["Kikasemasu", "Kiite imasu", "Kikaremasu", "Kikimasu"], answer: 3 },
      { prompt: "話す → ___ (to speak — present affirmative)", promptRomaji: "Hanasu → ___", choices: ["話しました", "話します", "話しません", "話されます"], choicesRomaji: ["Hanashimashita", "Hanashimasu", "Hanashimasen", "Hanasaremasu"], answer: 1 },
      { prompt: "読む → ___ (to read — present affirmative)", promptRomaji: "Yomu → ___", choices: ["読みません", "読みます", "読ませます", "読みましょう"], choicesRomaji: ["Yomimasen", "Yomimasu", "Yomasemasu", "Yomimashou"], answer: 1 },
      { prompt: "書く → ___ (to write — present affirmative)", promptRomaji: "Kaku → ___", choices: ["書けます", "書きましょう", "書きません", "書きます"], choicesRomaji: ["Kakemasu", "Kakimashou", "Kakimasen", "Kakimasu"], answer: 3 },
      { prompt: "行く → ___ (to go — present affirmative)", promptRomaji: "Iku → ___", choices: ["行きませんでした", "行ったら", "行きました", "行きます"], choicesRomaji: ["Ikimasendeshita", "Ittara", "Ikimashita", "Ikimasu"], answer: 3 },
      { prompt: "来る → ___ (to come — present affirmative)", promptRomaji: "Kuru → ___", choices: ["来ました", "来ます", "来たら", "来られます"], choicesRomaji: ["Kimashita", "Kimasu", "Kitara", "Koraremasu"], answer: 1 },
      { prompt: "帰る → ___ (to return home — present affirmative)", promptRomaji: "Kaeru → ___", choices: ["帰ったら", "帰りましょう", "帰ります", "帰れ"], choicesRomaji: ["Kaettara", "Kaerimashou", "Kaerimasu", "Kaere"], answer: 2 },
      { prompt: "寝る → ___ (to sleep — present affirmative)", promptRomaji: "Neru → ___", choices: ["寝ます", "寝ません", "寝ましょう", "寝たら"], choicesRomaji: ["Nemasu", "Nemasen", "Nemashou", "Netara"], answer: 0 },
      { prompt: "起きる → ___ (to wake up — present affirmative)", promptRomaji: "Okiru → ___", choices: ["起きます", "起きろ", "起きません", "起きたら"], choicesRomaji: ["Okimasu", "Okiro", "Okimasen", "Okitara"], answer: 0 },
      { prompt: "買う → ___ (to buy — present affirmative)", promptRomaji: "Kau → ___", choices: ["買います", "買いました", "買っています", "買え"], choicesRomaji: ["Kaimasu", "Kaimashita", "Katte imasu", "Kae"], answer: 0 },
      { prompt: "作る → ___ (to make — present affirmative)", promptRomaji: "Tsukuru → ___", choices: ["作りませんでした", "作ります", "作れます", "作りました"], choicesRomaji: ["Tsukurimasendeshita", "Tsukurimasu", "Tsukuremasu", "Tsukurimashita"], answer: 1 },
      { prompt: "働く → ___ (to work — present affirmative)", promptRomaji: "Hataraku → ___", choices: ["働いています", "働きます", "働きませんでした", "働いたら"], choicesRomaji: ["Hataraite imasu", "Hatarakimasu", "Hatarakimasendeshita", "Hataraitara"], answer: 1 },
      { prompt: "休む → ___ (to rest — present affirmative)", promptRomaji: "Yasumu → ___", choices: ["休みません", "休ませます", "休みます", "休んだら"], choicesRomaji: ["Yasumimasen", "Yasumasemasu", "Yasumimasu", "Yasundara"], answer: 2 },
      { prompt: "待つ → ___ (to wait — present affirmative)", promptRomaji: "Matsu → ___", choices: ["待てます", "待ちます", "待ちましょう", "待たれます"], choicesRomaji: ["Matemasu", "Machimasu", "Machimashou", "Mataremasu"], answer: 1 },
      { prompt: "歩く → ___ (to walk — present affirmative)", promptRomaji: "Aruku → ___", choices: ["歩きましょう", "歩かせます", "歩かれます", "歩きます"], choicesRomaji: ["Arukimashou", "Arukasemasu", "Arukaremasu", "Arukimasu"], answer: 3 },
      { prompt: "泳ぐ → ___ (to swim — present affirmative)", promptRomaji: "Oyogu → ___", choices: ["泳ぎません", "泳いでいます", "泳ぎます", "泳げ"], choicesRomaji: ["Oyogimasen", "Oyoide imasu", "Oyogimasu", "Oyoge"], answer: 2 },
      { prompt: "使う → ___ (to use — present affirmative)", promptRomaji: "Tsukau → ___", choices: ["使いました", "使ったら", "使います", "使われます"], choicesRomaji: ["Tsukaimashita", "Tsukattara", "Tsukaimasu", "Tsukawaremasu"], answer: 2 },
      { prompt: "会う → ___ (to meet — present affirmative)", promptRomaji: "Au → ___", choices: ["会っています", "会いませんでした", "会います", "会えます"], choicesRomaji: ["Atte imasu", "Aimasendeshita", "Aimasu", "Aemasu"], answer: 2 },
      { prompt: "知る → ___ (to know — present affirmative)", promptRomaji: "Shiru → ___", choices: ["知っています", "知られます", "知ります", "知りました"], choicesRomaji: ["Shitte imasu", "Shiraremasu", "Shirimasu", "Shirimashita"], answer: 2 },
      { prompt: "遊ぶ → ___ (to play — present affirmative)", promptRomaji: "Asobu → ___", choices: ["遊びませんでした", "遊べ", "遊べます", "遊びます"], choicesRomaji: ["Asobimasendeshita", "Asobe", "Asobemasu", "Asobimasu"], answer: 3 },
      { prompt: "走る → ___ (to run — present affirmative)", promptRomaji: "Hashiru → ___", choices: ["走っています", "走りません", "走れ", "走ります"], choicesRomaji: ["Hashitte imasu", "Hashirimasen", "Hashire", "Hashirimasu"], answer: 3 },
      { prompt: "洗う → ___ (to wash — present affirmative)", promptRomaji: "Arau → ___", choices: ["洗います", "洗わせます", "洗えます", "洗え"], choicesRomaji: ["Araimasu", "Arawasemasu", "Araemasu", "Arae"], answer: 0 },
    ],
  },
  {
    id: "present-neg",
    title: "Present / Future Negative",
    explain: "Polite negative: verb stem + ません. Plain negative: い-adjective style ending in ない.",
    example: "私は肉を食べません。 (I don't eat meat.)",
    exampleRomaji: "Watashi wa niku o tabemasen.",
    quiz: [
      { prompt: "食べる → ___ (to eat — present negative)", promptRomaji: "Taberu → ___", choices: ["食べろ", "食べません", "食べたら", "食べました"], choicesRomaji: ["Tabero", "Tabemasen", "Tabetara", "Tabemashita"], answer: 1 },
      { prompt: "飲む → ___ (to drink — present negative)", promptRomaji: "Nomu → ___", choices: ["飲んでいます", "飲め", "飲んだら", "飲みません"], choicesRomaji: ["Nonde imasu", "Nome", "Nondara", "Nomimasen"], answer: 3 },
      { prompt: "見る → ___ (to see/watch — present negative)", promptRomaji: "Miru → ___", choices: ["見ましょう", "見られます", "見ています", "見ません"], choicesRomaji: ["Mimashou", "Miraremasu", "Mite imasu", "Mimasen"], answer: 3 },
      { prompt: "聞く → ___ (to listen/ask — present negative)", promptRomaji: "Kiku → ___", choices: ["聞きました", "聞きません", "聞かれます", "聞きます"], choicesRomaji: ["Kikimashita", "Kikimasen", "Kikaremasu", "Kikimasu"], answer: 1 },
      { prompt: "話す → ___ (to speak — present negative)", promptRomaji: "Hanasu → ___", choices: ["話しました", "話せます", "話しません", "話せ"], choicesRomaji: ["Hanashimashita", "Hanasemasu", "Hanashimasen", "Hanase"], answer: 2 },
      { prompt: "読む → ___ (to read — present negative)", promptRomaji: "Yomu → ___", choices: ["読め", "読みます", "読みません", "読んでいます"], choicesRomaji: ["Yome", "Yomimasu", "Yomimasen", "Yonde imasu"], answer: 2 },
      { prompt: "書く → ___ (to write — present negative)", promptRomaji: "Kaku → ___", choices: ["書いたら", "書きません", "書きます", "書けます"], choicesRomaji: ["Kaitara", "Kakimasen", "Kakimasu", "Kakemasu"], answer: 1 },
      { prompt: "行く → ___ (to go — present negative)", promptRomaji: "Iku → ___", choices: ["行けます", "行きません", "行かせます", "行っています"], choicesRomaji: ["Ikemasu", "Ikimasen", "Ikasemasu", "Itte imasu"], answer: 1 },
      { prompt: "来る → ___ (to come — present negative)", promptRomaji: "Kuru → ___", choices: ["来い", "来ません", "来ています", "来ませんでした"], choicesRomaji: ["Koi", "Kimasen", "Kite imasu", "Kimasendeshita"], answer: 1 },
      { prompt: "帰る → ___ (to return home — present negative)", promptRomaji: "Kaeru → ___", choices: ["帰ります", "帰ったら", "帰りません", "帰りました"], choicesRomaji: ["Kaerimasu", "Kaettara", "Kaerimasen", "Kaerimashita"], answer: 2 },
      { prompt: "寝る → ___ (to sleep — present negative)", promptRomaji: "Neru → ___", choices: ["寝ています", "寝ました", "寝ません", "寝ましょう"], choicesRomaji: ["Nete imasu", "Nemashita", "Nemasen", "Nemashou"], answer: 2 },
      { prompt: "起きる → ___ (to wake up — present negative)", promptRomaji: "Okiru → ___", choices: ["起きろ", "起きましょう", "起きたら", "起きません"], choicesRomaji: ["Okiro", "Okimashou", "Okitara", "Okimasen"], answer: 3 },
      { prompt: "買う → ___ (to buy — present negative)", promptRomaji: "Kau → ___", choices: ["買いません", "買わせます", "買っています", "買われます"], choicesRomaji: ["Kaimasen", "Kawasemasu", "Katte imasu", "Kawaremasu"], answer: 0 },
      { prompt: "作る → ___ (to make — present negative)", promptRomaji: "Tsukuru → ___", choices: ["作りません", "作っています", "作らせます", "作りました"], choicesRomaji: ["Tsukurimasen", "Tsukutte imasu", "Tsukurasemasu", "Tsukurimashita"], answer: 0 },
      { prompt: "働く → ___ (to work — present negative)", promptRomaji: "Hataraku → ___", choices: ["働きます", "働きません", "働きませんでした", "働いたら"], choicesRomaji: ["Hatarakimasu", "Hatarakimasen", "Hatarakimasendeshita", "Hataraitara"], answer: 1 },
      { prompt: "休む → ___ (to rest — present negative)", promptRomaji: "Yasumu → ___", choices: ["休めます", "休みます", "休みません", "休みませんでした"], choicesRomaji: ["Yasumemasu", "Yasumimasu", "Yasumimasen", "Yasumimasendeshita"], answer: 2 },
      { prompt: "待つ → ___ (to wait — present negative)", promptRomaji: "Matsu → ___", choices: ["待て", "待ちました", "待ちません", "待ちましょう"], choicesRomaji: ["Mate", "Machimashita", "Machimasen", "Machimashou"], answer: 2 },
      { prompt: "歩く → ___ (to walk — present negative)", promptRomaji: "Aruku → ___", choices: ["歩かれます", "歩きました", "歩きません", "歩きましょう"], choicesRomaji: ["Arukaremasu", "Arukimashita", "Arukimasen", "Arukimashou"], answer: 2 },
      { prompt: "泳ぐ → ___ (to swim — present negative)", promptRomaji: "Oyogu → ___", choices: ["泳ぎました", "泳いだら", "泳ぎません", "泳げます"], choicesRomaji: ["Oyogimashita", "Oyoidara", "Oyogimasen", "Oyogemasu"], answer: 2 },
      { prompt: "使う → ___ (to use — present negative)", promptRomaji: "Tsukau → ___", choices: ["使われます", "使いません", "使いませんでした", "使いましょう"], choicesRomaji: ["Tsukawaremasu", "Tsukaimasen", "Tsukaimasendeshita", "Tsukaimashou"], answer: 1 },
      { prompt: "会う → ___ (to meet — present negative)", promptRomaji: "Au → ___", choices: ["会わせます", "会いません", "会え", "会います"], choicesRomaji: ["Awasemasu", "Aimasen", "Ae", "Aimasu"], answer: 1 },
      { prompt: "知る → ___ (to know — present negative)", promptRomaji: "Shiru → ___", choices: ["知りませんでした", "知れ", "知りません", "知っています"], choicesRomaji: ["Shirimasendeshita", "Shire", "Shirimasen", "Shitte imasu"], answer: 2 },
      { prompt: "遊ぶ → ___ (to play — present negative)", promptRomaji: "Asobu → ___", choices: ["遊びません", "遊べます", "遊んだら", "遊びました"], choicesRomaji: ["Asobimasen", "Asobemasu", "Asondara", "Asobimashita"], answer: 0 },
      { prompt: "走る → ___ (to run — present negative)", promptRomaji: "Hashiru → ___", choices: ["走っています", "走りません", "走ったら", "走りませんでした"], choicesRomaji: ["Hashitte imasu", "Hashirimasen", "Hashittara", "Hashirimasendeshita"], answer: 1 },
      { prompt: "洗う → ___ (to wash — present negative)", promptRomaji: "Arau → ___", choices: ["洗いません", "洗いませんでした", "洗います", "洗われます"], choicesRomaji: ["Araimasen", "Araimasendeshita", "Araimasu", "Arawaremasu"], answer: 0 },
    ],
  },
  {
    id: "past-aff",
    title: "Past Affirmative",
    explain: "Polite: stem + ました. Plain: た-form (食べた, 飲んだ, 見た, etc.).",
    example: "昨日、友達に会いました。 (I met a friend yesterday.)",
    exampleRomaji: "Kinou, tomodachi ni aimashita.",
    quiz: [
      { prompt: "食べる → ___ (to eat — past affirmative)", promptRomaji: "Taberu → ___", choices: ["食べましょう", "食べたら", "食べました", "食べろ"], choicesRomaji: ["Tabemashou", "Tabetara", "Tabemashita", "Tabero"], answer: 2 },
      { prompt: "飲む → ___ (to drink — past affirmative)", promptRomaji: "Nomu → ___", choices: ["飲みました", "飲みませんでした", "飲まれます", "飲んだら"], choicesRomaji: ["Nomimashita", "Nomimasendeshita", "Nomaremasu", "Nondara"], answer: 0 },
      { prompt: "見る → ___ (to see/watch — past affirmative)", promptRomaji: "Miru → ___", choices: ["見ましょう", "見られます", "見ろ", "見ました"], choicesRomaji: ["Mimashou", "Miraremasu", "Miro", "Mimashita"], answer: 3 },
      { prompt: "聞く → ___ (to listen/ask — past affirmative)", promptRomaji: "Kiku → ___", choices: ["聞かせます", "聞きませんでした", "聞きました", "聞いたら"], choicesRomaji: ["Kikasemasu", "Kikimasendeshita", "Kikimashita", "Kiitara"], answer: 2 },
      { prompt: "話す → ___ (to speak — past affirmative)", promptRomaji: "Hanasu → ___", choices: ["話しました", "話せ", "話しませんでした", "話せます"], choicesRomaji: ["Hanashimashita", "Hanase", "Hanashimasendeshita", "Hanasemasu"], answer: 0 },
      { prompt: "読む → ___ (to read — past affirmative)", promptRomaji: "Yomu → ___", choices: ["読みます", "読みません", "読んだら", "読みました"], choicesRomaji: ["Yomimasu", "Yomimasen", "Yondara", "Yomimashita"], answer: 3 },
      { prompt: "書く → ___ (to write — past affirmative)", promptRomaji: "Kaku → ___", choices: ["書け", "書きました", "書かせます", "書いたら"], choicesRomaji: ["Kake", "Kakimashita", "Kakasemasu", "Kaitara"], answer: 1 },
      { prompt: "行く → ___ (to go — past affirmative)", promptRomaji: "Iku → ___", choices: ["行きません", "行っています", "行きました", "行かせます"], choicesRomaji: ["Ikimasen", "Itte imasu", "Ikimashita", "Ikasemasu"], answer: 2 },
      { prompt: "来る → ___ (to come — past affirmative)", promptRomaji: "Kuru → ___", choices: ["来させます", "来ました", "来い", "来られます"], choicesRomaji: ["Kosasemasu", "Kimashita", "Koi", "Koraremasu"], answer: 1 },
      { prompt: "帰る → ___ (to return home — past affirmative)", promptRomaji: "Kaeru → ___", choices: ["帰りました", "帰ったら", "帰れ", "帰りましょう"], choicesRomaji: ["Kaerimashita", "Kaettara", "Kaere", "Kaerimashou"], answer: 0 },
      { prompt: "寝る → ___ (to sleep — past affirmative)", promptRomaji: "Neru → ___", choices: ["寝ました", "寝させます", "寝ません", "寝ます"], choicesRomaji: ["Nemashita", "Nesasemasu", "Nemasen", "Nemasu"], answer: 0 },
      { prompt: "起きる → ___ (to wake up — past affirmative)", promptRomaji: "Okiru → ___", choices: ["起きました", "起きられます", "起きましょう", "起きさせます"], choicesRomaji: ["Okimashita", "Okiraremasu", "Okimashou", "Okisasemasu"], answer: 0 },
      { prompt: "買う → ___ (to buy — past affirmative)", promptRomaji: "Kau → ___", choices: ["買わせます", "買えます", "買いました", "買いましょう"], choicesRomaji: ["Kawasemasu", "Kaemasu", "Kaimashita", "Kaimashou"], answer: 2 },
      { prompt: "作る → ___ (to make — past affirmative)", promptRomaji: "Tsukuru → ___", choices: ["作りました", "作らせます", "作りません", "作りませんでした"], choicesRomaji: ["Tsukurimashita", "Tsukurasemasu", "Tsukurimasen", "Tsukurimasendeshita"], answer: 0 },
      { prompt: "働く → ___ (to work — past affirmative)", promptRomaji: "Hataraku → ___", choices: ["働きました", "働いています", "働け", "働きましょう"], choicesRomaji: ["Hatarakimashita", "Hataraite imasu", "Hatarake", "Hatarakimashou"], answer: 0 },
      { prompt: "休む → ___ (to rest — past affirmative)", promptRomaji: "Yasumu → ___", choices: ["休んでいます", "休みませんでした", "休みました", "休め"], choicesRomaji: ["Yasunde imasu", "Yasumimasendeshita", "Yasumimashita", "Yasume"], answer: 2 },
      { prompt: "待つ → ___ (to wait — past affirmative)", promptRomaji: "Matsu → ___", choices: ["待てます", "待て", "待ちませんでした", "待ちました"], choicesRomaji: ["Matemasu", "Mate", "Machimasendeshita", "Machimashita"], answer: 3 },
      { prompt: "歩く → ___ (to walk — past affirmative)", promptRomaji: "Aruku → ___", choices: ["歩きました", "歩きませんでした", "歩けます", "歩いています"], choicesRomaji: ["Arukimashita", "Arukimasendeshita", "Arukemasu", "Aruite imasu"], answer: 0 },
      { prompt: "泳ぐ → ___ (to swim — past affirmative)", promptRomaji: "Oyogu → ___", choices: ["泳いでいます", "泳ぎました", "泳げます", "泳ぎましょう"], choicesRomaji: ["Oyoide imasu", "Oyogimashita", "Oyogemasu", "Oyogimashou"], answer: 1 },
      { prompt: "使う → ___ (to use — past affirmative)", promptRomaji: "Tsukau → ___", choices: ["使え", "使われます", "使いました", "使わせます"], choicesRomaji: ["Tsukae", "Tsukawaremasu", "Tsukaimashita", "Tsukawasemasu"], answer: 2 },
      { prompt: "会う → ___ (to meet — past affirmative)", promptRomaji: "Au → ___", choices: ["会え", "会いました", "会いませんでした", "会われます"], choicesRomaji: ["Ae", "Aimashita", "Aimasendeshita", "Awaremasu"], answer: 1 },
      { prompt: "知る → ___ (to know — past affirmative)", promptRomaji: "Shiru → ___", choices: ["知りません", "知りました", "知ったら", "知れます"], choicesRomaji: ["Shirimasen", "Shirimashita", "Shittara", "Shiremasu"], answer: 1 },
      { prompt: "遊ぶ → ___ (to play — past affirmative)", promptRomaji: "Asobu → ___", choices: ["遊びます", "遊ばれます", "遊びました", "遊べます"], choicesRomaji: ["Asobimasu", "Asobaremasu", "Asobimashita", "Asobemasu"], answer: 2 },
      { prompt: "走る → ___ (to run — past affirmative)", promptRomaji: "Hashiru → ___", choices: ["走りましょう", "走れます", "走りました", "走ったら"], choicesRomaji: ["Hashirimashou", "Hashiremasu", "Hashirimashita", "Hashittara"], answer: 2 },
      { prompt: "洗う → ___ (to wash — past affirmative)", promptRomaji: "Arau → ___", choices: ["洗わせます", "洗え", "洗えます", "洗いました"], choicesRomaji: ["Arawasemasu", "Arae", "Araemasu", "Araimashita"], answer: 3 },
    ],
  },
  {
    id: "past-neg",
    title: "Past Negative",
    explain: "Polite: stem + ませんでした. Plain: い-adjective-style なかった.",
    example: "宿題をしませんでした。 (I didn't do my homework.)",
    exampleRomaji: "Shukudai o shimasen deshita.",
    quiz: [
      { prompt: "食べる → ___ (to eat — past negative)", promptRomaji: "Taberu → ___", choices: ["食べましょう", "食べません", "食べませんでした", "食べられます"], choicesRomaji: ["Tabemashou", "Tabemasen", "Tabemasendeshita", "Taberaremasu"], answer: 2 },
      { prompt: "飲む → ___ (to drink — past negative)", promptRomaji: "Nomu → ___", choices: ["飲みましょう", "飲みませんでした", "飲んだら", "飲まれます"], choicesRomaji: ["Nomimashou", "Nomimasendeshita", "Nondara", "Nomaremasu"], answer: 1 },
      { prompt: "見る → ___ (to see/watch — past negative)", promptRomaji: "Miru → ___", choices: ["見られます", "見ろ", "見ませんでした", "見ましょう"], choicesRomaji: ["Miraremasu", "Miro", "Mimasendeshita", "Mimashou"], answer: 2 },
      { prompt: "聞く → ___ (to listen/ask — past negative)", promptRomaji: "Kiku → ___", choices: ["聞けます", "聞きませんでした", "聞きません", "聞きました"], choicesRomaji: ["Kikemasu", "Kikimasendeshita", "Kikimasen", "Kikimashita"], answer: 1 },
      { prompt: "話す → ___ (to speak — past negative)", promptRomaji: "Hanasu → ___", choices: ["話しません", "話しませんでした", "話しています", "話させます"], choicesRomaji: ["Hanashimasen", "Hanashimasendeshita", "Hanashite imasu", "Hanasasemasu"], answer: 1 },
      { prompt: "読む → ___ (to read — past negative)", promptRomaji: "Yomu → ___", choices: ["読みませんでした", "読みましょう", "読めます", "読みました"], choicesRomaji: ["Yomimasendeshita", "Yomimashou", "Yomemasu", "Yomimashita"], answer: 0 },
      { prompt: "書く → ___ (to write — past negative)", promptRomaji: "Kaku → ___", choices: ["書きませんでした", "書けます", "書いています", "書きましょう"], choicesRomaji: ["Kakimasendeshita", "Kakemasu", "Kaite imasu", "Kakimashou"], answer: 0 },
      { prompt: "行く → ___ (to go — past negative)", promptRomaji: "Iku → ___", choices: ["行きませんでした", "行けます", "行きました", "行きます"], choicesRomaji: ["Ikimasendeshita", "Ikemasu", "Ikimashita", "Ikimasu"], answer: 0 },
      { prompt: "来る → ___ (to come — past negative)", promptRomaji: "Kuru → ___", choices: ["来ませんでした", "来ましょう", "来させます", "来ています"], choicesRomaji: ["Kimasendeshita", "Kimashou", "Kosasemasu", "Kite imasu"], answer: 0 },
      { prompt: "帰る → ___ (to return home — past negative)", promptRomaji: "Kaeru → ___", choices: ["帰りませんでした", "帰らせます", "帰りましょう", "帰ります"], choicesRomaji: ["Kaerimasendeshita", "Kaerasemasu", "Kaerimashou", "Kaerimasu"], answer: 0 },
      { prompt: "寝る → ___ (to sleep — past negative)", promptRomaji: "Neru → ___", choices: ["寝ています", "寝ます", "寝ませんでした", "寝たら"], choicesRomaji: ["Nete imasu", "Nemasu", "Nemasendeshita", "Netara"], answer: 2 },
      { prompt: "起きる → ___ (to wake up — past negative)", promptRomaji: "Okiru → ___", choices: ["起きましょう", "起きません", "起きたら", "起きませんでした"], choicesRomaji: ["Okimashou", "Okimasen", "Okitara", "Okimasendeshita"], answer: 3 },
      { prompt: "買う → ___ (to buy — past negative)", promptRomaji: "Kau → ___", choices: ["買わせます", "買いましょう", "買いませんでした", "買えます"], choicesRomaji: ["Kawasemasu", "Kaimashou", "Kaimasendeshita", "Kaemasu"], answer: 2 },
      { prompt: "作る → ___ (to make — past negative)", promptRomaji: "Tsukuru → ___", choices: ["作りましょう", "作ります", "作られます", "作りませんでした"], choicesRomaji: ["Tsukurimashou", "Tsukurimasu", "Tsukuraremasu", "Tsukurimasendeshita"], answer: 3 },
      { prompt: "働く → ___ (to work — past negative)", promptRomaji: "Hataraku → ___", choices: ["働けます", "働け", "働きませんでした", "働かれます"], choicesRomaji: ["Hatarakemasu", "Hatarake", "Hatarakimasendeshita", "Hatarakaremasu"], answer: 2 },
      { prompt: "休む → ___ (to rest — past negative)", promptRomaji: "Yasumu → ___", choices: ["休んでいます", "休んだら", "休みませんでした", "休め"], choicesRomaji: ["Yasunde imasu", "Yasundara", "Yasumimasendeshita", "Yasume"], answer: 2 },
      { prompt: "待つ → ___ (to wait — past negative)", promptRomaji: "Matsu → ___", choices: ["待ちませんでした", "待たせます", "待ったら", "待っています"], choicesRomaji: ["Machimasendeshita", "Matasemasu", "Mattara", "Matte imasu"], answer: 0 },
      { prompt: "歩く → ___ (to walk — past negative)", promptRomaji: "Aruku → ___", choices: ["歩け", "歩きませんでした", "歩きません", "歩いたら"], choicesRomaji: ["Aruke", "Arukimasendeshita", "Arukimasen", "Aruitara"], answer: 1 },
      { prompt: "泳ぐ → ___ (to swim — past negative)", promptRomaji: "Oyogu → ___", choices: ["泳ぎませんでした", "泳げます", "泳ぎました", "泳いだら"], choicesRomaji: ["Oyogimasendeshita", "Oyogemasu", "Oyogimashita", "Oyoidara"], answer: 0 },
      { prompt: "使う → ___ (to use — past negative)", promptRomaji: "Tsukau → ___", choices: ["使え", "使いましょう", "使っています", "使いませんでした"], choicesRomaji: ["Tsukae", "Tsukaimashou", "Tsukatte imasu", "Tsukaimasendeshita"], answer: 3 },
      { prompt: "会う → ___ (to meet — past negative)", promptRomaji: "Au → ___", choices: ["会いましょう", "会いませんでした", "会っています", "会います"], choicesRomaji: ["Aimashou", "Aimasendeshita", "Atte imasu", "Aimasu"], answer: 1 },
      { prompt: "知る → ___ (to know — past negative)", promptRomaji: "Shiru → ___", choices: ["知りませんでした", "知れ", "知りましょう", "知りません"], choicesRomaji: ["Shirimasendeshita", "Shire", "Shirimashou", "Shirimasen"], answer: 0 },
      { prompt: "遊ぶ → ___ (to play — past negative)", promptRomaji: "Asobu → ___", choices: ["遊んだら", "遊びませんでした", "遊びました", "遊びましょう"], choicesRomaji: ["Asondara", "Asobimasendeshita", "Asobimashita", "Asobimashou"], answer: 1 },
      { prompt: "走る → ___ (to run — past negative)", promptRomaji: "Hashiru → ___", choices: ["走りませんでした", "走らせます", "走りません", "走りましょう"], choicesRomaji: ["Hashirimasendeshita", "Hashirasemasu", "Hashirimasen", "Hashirimashou"], answer: 0 },
      { prompt: "洗う → ___ (to wash — past negative)", promptRomaji: "Arau → ___", choices: ["洗ったら", "洗いません", "洗いませんでした", "洗います"], choicesRomaji: ["Arattara", "Araimasen", "Araimasendeshita", "Araimasu"], answer: 2 },
    ],
  },
  {
    id: "te-form",
    title: "て-form (connecting / requests / progressive)",
    explain: "The て-form links actions, forms requests (〜てください), and the progressive (〜ている).",
    example: "窓を開けてください。 (Please open the window.)",
    exampleRomaji: "Mado o akete kudasai.",
    quiz: [
      { prompt: "食べる → ___ (to eat — て-form (progressive))", promptRomaji: "Taberu → ___", choices: ["食べました", "食べられます", "食べています", "食べます"], choicesRomaji: ["Tabemashita", "Taberaremasu", "Tabete imasu", "Tabemasu"], answer: 2 },
      { prompt: "飲む → ___ (to drink — て-form (progressive))", promptRomaji: "Nomu → ___", choices: ["飲めます", "飲みません", "飲ませます", "飲んでいます"], choicesRomaji: ["Nomemasu", "Nomimasen", "Nomasemasu", "Nonde imasu"], answer: 3 },
      { prompt: "見る → ___ (to see/watch — て-form (progressive))", promptRomaji: "Miru → ___", choices: ["見ましょう", "見ました", "見させます", "見ています"], choicesRomaji: ["Mimashou", "Mimashita", "Misasemasu", "Mite imasu"], answer: 3 },
      { prompt: "聞く → ___ (to listen/ask — て-form (progressive))", promptRomaji: "Kiku → ___", choices: ["聞いています", "聞け", "聞いたら", "聞きませんでした"], choicesRomaji: ["Kiite imasu", "Kike", "Kiitara", "Kikimasendeshita"], answer: 0 },
      { prompt: "話す → ___ (to speak — て-form (progressive))", promptRomaji: "Hanasu → ___", choices: ["話しましょう", "話しています", "話されます", "話します"], choicesRomaji: ["Hanashimashou", "Hanashite imasu", "Hanasaremasu", "Hanashimasu"], answer: 1 },
      { prompt: "読む → ___ (to read — て-form (progressive))", promptRomaji: "Yomu → ___", choices: ["読め", "読ませます", "読んでいます", "読みます"], choicesRomaji: ["Yome", "Yomasemasu", "Yonde imasu", "Yomimasu"], answer: 2 },
      { prompt: "書く → ___ (to write — て-form (progressive))", promptRomaji: "Kaku → ___", choices: ["書きます", "書いています", "書いたら", "書け"], choicesRomaji: ["Kakimasu", "Kaite imasu", "Kaitara", "Kake"], answer: 1 },
      { prompt: "行く → ___ (to go — て-form (progressive))", promptRomaji: "Iku → ___", choices: ["行っています", "行かれます", "行けます", "行きました"], choicesRomaji: ["Itte imasu", "Ikaremasu", "Ikemasu", "Ikimashita"], answer: 0 },
      { prompt: "来る → ___ (to come — て-form (progressive))", promptRomaji: "Kuru → ___", choices: ["来ましょう", "来たら", "来られます", "来ています"], choicesRomaji: ["Kimashou", "Kitara", "Koraremasu", "Kite imasu"], answer: 3 },
      { prompt: "帰る → ___ (to return home — て-form (progressive))", promptRomaji: "Kaeru → ___", choices: ["帰れ", "帰っています", "帰りません", "帰りましょう"], choicesRomaji: ["Kaere", "Kaette imasu", "Kaerimasen", "Kaerimashou"], answer: 1 },
      { prompt: "寝る → ___ (to sleep — て-form (progressive))", promptRomaji: "Neru → ___", choices: ["寝ろ", "寝ましょう", "寝ます", "寝ています"], choicesRomaji: ["Nero", "Nemashou", "Nemasu", "Nete imasu"], answer: 3 },
      { prompt: "起きる → ___ (to wake up — て-form (progressive))", promptRomaji: "Okiru → ___", choices: ["起きませんでした", "起きられます", "起きます", "起きています"], choicesRomaji: ["Okimasendeshita", "Okiraremasu", "Okimasu", "Okite imasu"], answer: 3 },
      { prompt: "買う → ___ (to buy — て-form (progressive))", promptRomaji: "Kau → ___", choices: ["買いましょう", "買いました", "買っています", "買いませんでした"], choicesRomaji: ["Kaimashou", "Kaimashita", "Katte imasu", "Kaimasendeshita"], answer: 2 },
      { prompt: "作る → ___ (to make — て-form (progressive))", promptRomaji: "Tsukuru → ___", choices: ["作っています", "作られます", "作りませんでした", "作れ"], choicesRomaji: ["Tsukutte imasu", "Tsukuraremasu", "Tsukurimasendeshita", "Tsukure"], answer: 0 },
      { prompt: "働く → ___ (to work — て-form (progressive))", promptRomaji: "Hataraku → ___", choices: ["働いています", "働かせます", "働きません", "働きましょう"], choicesRomaji: ["Hataraite imasu", "Hatarakasemasu", "Hatarakimasen", "Hatarakimashou"], answer: 0 },
      { prompt: "休む → ___ (to rest — て-form (progressive))", promptRomaji: "Yasumu → ___", choices: ["休めます", "休みましょう", "休みませんでした", "休んでいます"], choicesRomaji: ["Yasumemasu", "Yasumimashou", "Yasumimasendeshita", "Yasunde imasu"], answer: 3 },
      { prompt: "待つ → ___ (to wait — て-form (progressive))", promptRomaji: "Matsu → ___", choices: ["待ちません", "待ちませんでした", "待て", "待っています"], choicesRomaji: ["Machimasen", "Machimasendeshita", "Mate", "Matte imasu"], answer: 3 },
      { prompt: "歩く → ___ (to walk — て-form (progressive))", promptRomaji: "Aruku → ___", choices: ["歩いています", "歩かせます", "歩け", "歩きます"], choicesRomaji: ["Aruite imasu", "Arukasemasu", "Aruke", "Arukimasu"], answer: 0 },
      { prompt: "泳ぐ → ___ (to swim — て-form (progressive))", promptRomaji: "Oyogu → ___", choices: ["泳ぎます", "泳ぎません", "泳ぎました", "泳いでいます"], choicesRomaji: ["Oyogimasu", "Oyogimasen", "Oyogimashita", "Oyoide imasu"], answer: 3 },
      { prompt: "使う → ___ (to use — て-form (progressive))", promptRomaji: "Tsukau → ___", choices: ["使いました", "使われます", "使っています", "使いません"], choicesRomaji: ["Tsukaimashita", "Tsukawaremasu", "Tsukatte imasu", "Tsukaimasen"], answer: 2 },
      { prompt: "会う → ___ (to meet — て-form (progressive))", promptRomaji: "Au → ___", choices: ["会いましょう", "会いませんでした", "会われます", "会っています"], choicesRomaji: ["Aimashou", "Aimasendeshita", "Awaremasu", "Atte imasu"], answer: 3 },
      { prompt: "知る → ___ (to know — て-form (progressive))", promptRomaji: "Shiru → ___", choices: ["知らせます", "知りました", "知っています", "知られます"], choicesRomaji: ["Shirasemasu", "Shirimashita", "Shitte imasu", "Shiraremasu"], answer: 2 },
      { prompt: "遊ぶ → ___ (to play — て-form (progressive))", promptRomaji: "Asobu → ___", choices: ["遊ばせます", "遊んだら", "遊べます", "遊んでいます"], choicesRomaji: ["Asobasemasu", "Asondara", "Asobemasu", "Asonde imasu"], answer: 3 },
      { prompt: "走る → ___ (to run — て-form (progressive))", promptRomaji: "Hashiru → ___", choices: ["走りません", "走れ", "走られます", "走っています"], choicesRomaji: ["Hashirimasen", "Hashire", "Hashiraremasu", "Hashitte imasu"], answer: 3 },
      { prompt: "洗う → ___ (to wash — て-form (progressive))", promptRomaji: "Arau → ___", choices: ["洗え", "洗っています", "洗いませんでした", "洗いません"], choicesRomaji: ["Arae", "Aratte imasu", "Araimasendeshita", "Araimasen"], answer: 1 },
    ],
  },
  {
    id: "potential",
    title: "Potential Form (can do)",
    explain: "Expresses ability: る-verbs → -られる, う-verbs → change う→える sound.",
    example: "日本語が話せます。 (I can speak Japanese.)",
    exampleRomaji: "Nihongo ga hanasemasu.",
    quiz: [
      { prompt: "食べる → ___ (to eat — potential (can do))", promptRomaji: "Taberu → ___", choices: ["食べろ", "食べられます", "食べました", "食べませんでした"], choicesRomaji: ["Tabero", "Taberaremasu", "Tabemashita", "Tabemasendeshita"], answer: 1 },
      { prompt: "飲む → ___ (to drink — potential (can do))", promptRomaji: "Nomu → ___", choices: ["飲め", "飲めます", "飲ませます", "飲みません"], choicesRomaji: ["Nome", "Nomemasu", "Nomasemasu", "Nomimasen"], answer: 1 },
      { prompt: "見る → ___ (to see/watch — potential (can do))", promptRomaji: "Miru → ___", choices: ["見ませんでした", "見ます", "見られます", "見たら"], choicesRomaji: ["Mimasendeshita", "Mimasu", "Miraremasu", "Mitara"], answer: 2 },
      { prompt: "聞く → ___ (to listen/ask — potential (can do))", promptRomaji: "Kiku → ___", choices: ["聞いています", "聞いたら", "聞きませんでした", "聞けます"], choicesRomaji: ["Kiite imasu", "Kiitara", "Kikimasendeshita", "Kikemasu"], answer: 3 },
      { prompt: "話す → ___ (to speak — potential (can do))", promptRomaji: "Hanasu → ___", choices: ["話されます", "話します", "話せます", "話せ"], choicesRomaji: ["Hanasaremasu", "Hanashimasu", "Hanasemasu", "Hanase"], answer: 2 },
      { prompt: "読む → ___ (to read — potential (can do))", promptRomaji: "Yomu → ___", choices: ["読めます", "読んだら", "読みません", "読みます"], choicesRomaji: ["Yomemasu", "Yondara", "Yomimasen", "Yomimasu"], answer: 0 },
      { prompt: "書く → ___ (to write — potential (can do))", promptRomaji: "Kaku → ___", choices: ["書きましょう", "書けます", "書かれます", "書きます"], choicesRomaji: ["Kakimashou", "Kakemasu", "Kakaremasu", "Kakimasu"], answer: 1 },
      { prompt: "行く → ___ (to go — potential (can do))", promptRomaji: "Iku → ___", choices: ["行け", "行けます", "行きます", "行っています"], choicesRomaji: ["Ike", "Ikemasu", "Ikimasu", "Itte imasu"], answer: 1 },
      { prompt: "来る → ___ (to come — potential (can do))", promptRomaji: "Kuru → ___", choices: ["来ています", "来たら", "来ます", "来られます"], choicesRomaji: ["Kite imasu", "Kitara", "Kimasu", "Koraremasu"], answer: 3 },
      { prompt: "帰る → ___ (to return home — potential (can do))", promptRomaji: "Kaeru → ___", choices: ["帰りません", "帰れます", "帰りました", "帰れ"], choicesRomaji: ["Kaerimasen", "Kaeremasu", "Kaerimashita", "Kaere"], answer: 1 },
      { prompt: "寝る → ___ (to sleep — potential (can do))", promptRomaji: "Neru → ___", choices: ["寝ろ", "寝られます", "寝たら", "寝させます"], choicesRomaji: ["Nero", "Neraremasu", "Netara", "Nesasemasu"], answer: 1 },
      { prompt: "起きる → ___ (to wake up — potential (can do))", promptRomaji: "Okiru → ___", choices: ["起きています", "起きられます", "起きたら", "起きます"], choicesRomaji: ["Okite imasu", "Okiraremasu", "Okitara", "Okimasu"], answer: 1 },
      { prompt: "買う → ___ (to buy — potential (can do))", promptRomaji: "Kau → ___", choices: ["買いました", "買いません", "買えます", "買いましょう"], choicesRomaji: ["Kaimashita", "Kaimasen", "Kaemasu", "Kaimashou"], answer: 2 },
      { prompt: "作る → ___ (to make — potential (can do))", promptRomaji: "Tsukuru → ___", choices: ["作られます", "作りませんでした", "作れます", "作れ"], choicesRomaji: ["Tsukuraremasu", "Tsukurimasendeshita", "Tsukuremasu", "Tsukure"], answer: 2 },
      { prompt: "働く → ___ (to work — potential (can do))", promptRomaji: "Hataraku → ___", choices: ["働きません", "働けます", "働け", "働きましょう"], choicesRomaji: ["Hatarakimasen", "Hatarakemasu", "Hatarake", "Hatarakimashou"], answer: 1 },
      { prompt: "休む → ___ (to rest — potential (can do))", promptRomaji: "Yasumu → ___", choices: ["休め", "休めます", "休みませんでした", "休ませます"], choicesRomaji: ["Yasume", "Yasumemasu", "Yasumimasendeshita", "Yasumasemasu"], answer: 1 },
      { prompt: "待つ → ___ (to wait — potential (can do))", promptRomaji: "Matsu → ___", choices: ["待てます", "待ったら", "待て", "待たせます"], choicesRomaji: ["Matemasu", "Mattara", "Mate", "Matasemasu"], answer: 0 },
      { prompt: "歩く → ___ (to walk — potential (can do))", promptRomaji: "Aruku → ___", choices: ["歩かせます", "歩けます", "歩きました", "歩きます"], choicesRomaji: ["Arukasemasu", "Arukemasu", "Arukimashita", "Arukimasu"], answer: 1 },
      { prompt: "泳ぐ → ___ (to swim — potential (can do))", promptRomaji: "Oyogu → ___", choices: ["泳げます", "泳いだら", "泳がせます", "泳ぎます"], choicesRomaji: ["Oyogemasu", "Oyoidara", "Oyogasemasu", "Oyogimasu"], answer: 0 },
      { prompt: "使う → ___ (to use — potential (can do))", promptRomaji: "Tsukau → ___", choices: ["使えます", "使いましょう", "使ったら", "使いません"], choicesRomaji: ["Tsukaemasu", "Tsukaimashou", "Tsukattara", "Tsukaimasen"], answer: 0 },
      { prompt: "会う → ___ (to meet — potential (can do))", promptRomaji: "Au → ___", choices: ["会えます", "会っています", "会え", "会わせます"], choicesRomaji: ["Aemasu", "Atte imasu", "Ae", "Awasemasu"], answer: 0 },
      { prompt: "知る → ___ (to know — potential (can do))", promptRomaji: "Shiru → ___", choices: ["知りませんでした", "知りましょう", "知れます", "知られます"], choicesRomaji: ["Shirimasendeshita", "Shirimashou", "Shiremasu", "Shiraremasu"], answer: 2 },
      { prompt: "遊ぶ → ___ (to play — potential (can do))", promptRomaji: "Asobu → ___", choices: ["遊べ", "遊んだら", "遊べます", "遊びます"], choicesRomaji: ["Asobe", "Asondara", "Asobemasu", "Asobimasu"], answer: 2 },
      { prompt: "走る → ___ (to run — potential (can do))", promptRomaji: "Hashiru → ___", choices: ["走りました", "走らせます", "走れます", "走られます"], choicesRomaji: ["Hashirimashita", "Hashirasemasu", "Hashiremasu", "Hashiraremasu"], answer: 2 },
      { prompt: "洗う → ___ (to wash — potential (can do))", promptRomaji: "Arau → ___", choices: ["洗え", "洗えます", "洗っています", "洗いました"], choicesRomaji: ["Arae", "Araemasu", "Aratte imasu", "Araimashita"], answer: 1 },
    ],
  },
  {
    id: "volitional",
    title: "Volitional Form (let's / shall)",
    explain: "Polite: stem + ましょう. Plain: casual う/よう ending, used for suggestions.",
    example: "一緒に行きましょう。 (Let's go together.)",
    exampleRomaji: "Issho ni ikimashou.",
    quiz: [
      { prompt: "食べる → ___ (to eat — volitional (let's))", promptRomaji: "Taberu → ___", choices: ["食べられます", "食べましょう", "食べます", "食べません"], choicesRomaji: ["Taberaremasu", "Tabemashou", "Tabemasu", "Tabemasen"], answer: 1 },
      { prompt: "飲む → ___ (to drink — volitional (let's))", promptRomaji: "Nomu → ___", choices: ["飲みませんでした", "飲みません", "飲みましょう", "飲んだら"], choicesRomaji: ["Nomimasendeshita", "Nomimasen", "Nomimashou", "Nondara"], answer: 2 },
      { prompt: "見る → ___ (to see/watch — volitional (let's))", promptRomaji: "Miru → ___", choices: ["見ましょう", "見ません", "見ろ", "見られます"], choicesRomaji: ["Mimashou", "Mimasen", "Miro", "Miraremasu"], answer: 0 },
      { prompt: "聞く → ___ (to listen/ask — volitional (let's))", promptRomaji: "Kiku → ___", choices: ["聞きましょう", "聞かせます", "聞きません", "聞きませんでした"], choicesRomaji: ["Kikimashou", "Kikasemasu", "Kikimasen", "Kikimasendeshita"], answer: 0 },
      { prompt: "話す → ___ (to speak — volitional (let's))", promptRomaji: "Hanasu → ___", choices: ["話されます", "話しています", "話しましょう", "話しません"], choicesRomaji: ["Hanasaremasu", "Hanashite imasu", "Hanashimashou", "Hanashimasen"], answer: 2 },
      { prompt: "読む → ___ (to read — volitional (let's))", promptRomaji: "Yomu → ___", choices: ["読みました", "読めます", "読みません", "読みましょう"], choicesRomaji: ["Yomimashita", "Yomemasu", "Yomimasen", "Yomimashou"], answer: 3 },
      { prompt: "書く → ___ (to write — volitional (let's))", promptRomaji: "Kaku → ___", choices: ["書けます", "書きましょう", "書きました", "書きませんでした"], choicesRomaji: ["Kakemasu", "Kakimashou", "Kakimashita", "Kakimasendeshita"], answer: 1 },
      { prompt: "行く → ___ (to go — volitional (let's))", promptRomaji: "Iku → ___", choices: ["行っています", "行きましょう", "行かれます", "行け"], choicesRomaji: ["Itte imasu", "Ikimashou", "Ikaremasu", "Ike"], answer: 1 },
      { prompt: "来る → ___ (to come — volitional (let's))", promptRomaji: "Kuru → ___", choices: ["来ません", "来させます", "来ました", "来ましょう"], choicesRomaji: ["Kimasen", "Kosasemasu", "Kimashita", "Kimashou"], answer: 3 },
      { prompt: "帰る → ___ (to return home — volitional (let's))", promptRomaji: "Kaeru → ___", choices: ["帰りました", "帰れ", "帰られます", "帰りましょう"], choicesRomaji: ["Kaerimashita", "Kaere", "Kaeraremasu", "Kaerimashou"], answer: 3 },
      { prompt: "寝る → ___ (to sleep — volitional (let's))", promptRomaji: "Neru → ___", choices: ["寝たら", "寝ません", "寝られます", "寝ましょう"], choicesRomaji: ["Netara", "Nemasen", "Neraremasu", "Nemashou"], answer: 3 },
      { prompt: "起きる → ___ (to wake up — volitional (let's))", promptRomaji: "Okiru → ___", choices: ["起きたら", "起きられます", "起きました", "起きましょう"], choicesRomaji: ["Okitara", "Okiraremasu", "Okimashita", "Okimashou"], answer: 3 },
      { prompt: "買う → ___ (to buy — volitional (let's))", promptRomaji: "Kau → ___", choices: ["買いましょう", "買いました", "買いません", "買いませんでした"], choicesRomaji: ["Kaimashou", "Kaimashita", "Kaimasen", "Kaimasendeshita"], answer: 0 },
      { prompt: "作る → ___ (to make — volitional (let's))", promptRomaji: "Tsukuru → ___", choices: ["作れます", "作りましょう", "作りません", "作りませんでした"], choicesRomaji: ["Tsukuremasu", "Tsukurimashou", "Tsukurimasen", "Tsukurimasendeshita"], answer: 1 },
      { prompt: "働く → ___ (to work — volitional (let's))", promptRomaji: "Hataraku → ___", choices: ["働きましょう", "働きます", "働かれます", "働け"], choicesRomaji: ["Hatarakimashou", "Hatarakimasu", "Hatarakaremasu", "Hatarake"], answer: 0 },
      { prompt: "休む → ___ (to rest — volitional (let's))", promptRomaji: "Yasumu → ___", choices: ["休みましょう", "休みませんでした", "休ませます", "休みません"], choicesRomaji: ["Yasumimashou", "Yasumimasendeshita", "Yasumasemasu", "Yasumimasen"], answer: 0 },
      { prompt: "待つ → ___ (to wait — volitional (let's))", promptRomaji: "Matsu → ___", choices: ["待っています", "待ちました", "待ちます", "待ちましょう"], choicesRomaji: ["Matte imasu", "Machimashita", "Machimasu", "Machimashou"], answer: 3 },
      { prompt: "歩く → ___ (to walk — volitional (let's))", promptRomaji: "Aruku → ___", choices: ["歩きましょう", "歩きませんでした", "歩いたら", "歩けます"], choicesRomaji: ["Arukimashou", "Arukimasendeshita", "Aruitara", "Arukemasu"], answer: 0 },
      { prompt: "泳ぐ → ___ (to swim — volitional (let's))", promptRomaji: "Oyogu → ___", choices: ["泳がせます", "泳ぎましょう", "泳ぎます", "泳ぎました"], choicesRomaji: ["Oyogasemasu", "Oyogimashou", "Oyogimasu", "Oyogimashita"], answer: 1 },
      { prompt: "使う → ___ (to use — volitional (let's))", promptRomaji: "Tsukau → ___", choices: ["使え", "使いません", "使いましょう", "使えます"], choicesRomaji: ["Tsukae", "Tsukaimasen", "Tsukaimashou", "Tsukaemasu"], answer: 2 },
      { prompt: "会う → ___ (to meet — volitional (let's))", promptRomaji: "Au → ___", choices: ["会えます", "会います", "会いましょう", "会いません"], choicesRomaji: ["Aemasu", "Aimasu", "Aimashou", "Aimasen"], answer: 2 },
      { prompt: "知る → ___ (to know — volitional (let's))", promptRomaji: "Shiru → ___", choices: ["知ります", "知れ", "知りましょう", "知りませんでした"], choicesRomaji: ["Shirimasu", "Shire", "Shirimashou", "Shirimasendeshita"], answer: 2 },
      { prompt: "遊ぶ → ___ (to play — volitional (let's))", promptRomaji: "Asobu → ___", choices: ["遊ばれます", "遊びましょう", "遊びました", "遊んでいます"], choicesRomaji: ["Asobaremasu", "Asobimashou", "Asobimashita", "Asonde imasu"], answer: 1 },
      { prompt: "走る → ___ (to run — volitional (let's))", promptRomaji: "Hashiru → ___", choices: ["走りました", "走ったら", "走りましょう", "走れます"], choicesRomaji: ["Hashirimashita", "Hashittara", "Hashirimashou", "Hashiremasu"], answer: 2 },
      { prompt: "洗う → ___ (to wash — volitional (let's))", promptRomaji: "Arau → ___", choices: ["洗わせます", "洗いませんでした", "洗えます", "洗いましょう"], choicesRomaji: ["Arawasemasu", "Araimasendeshita", "Araemasu", "Araimashou"], answer: 3 },
    ],
  },
  {
    id: "passive",
    title: "Passive Form",
    explain: "Something is done to the subject: る-verbs → -られる, う-verbs → あ-sound + れる.",
    example: "先生に褒められました。 (I was praised by the teacher.)",
    exampleRomaji: "Sensei ni homeraremashita.",
    quiz: [
      { prompt: "食べる → ___ (to eat — passive)", promptRomaji: "Taberu → ___", choices: ["食べました", "食べろ", "食べません", "食べられます"], choicesRomaji: ["Tabemashita", "Tabero", "Tabemasen", "Taberaremasu"], answer: 3 },
      { prompt: "飲む → ___ (to drink — passive)", promptRomaji: "Nomu → ___", choices: ["飲みません", "飲まれます", "飲みましょう", "飲みました"], choicesRomaji: ["Nomimasen", "Nomaremasu", "Nomimashou", "Nomimashita"], answer: 1 },
      { prompt: "見る → ___ (to see/watch — passive)", promptRomaji: "Miru → ___", choices: ["見ません", "見ろ", "見られます", "見ています"], choicesRomaji: ["Mimasen", "Miro", "Miraremasu", "Mite imasu"], answer: 2 },
      { prompt: "聞く → ___ (to listen/ask — passive)", promptRomaji: "Kiku → ___", choices: ["聞かれます", "聞かせます", "聞きましょう", "聞いています"], choicesRomaji: ["Kikaremasu", "Kikasemasu", "Kikimashou", "Kiite imasu"], answer: 0 },
      { prompt: "話す → ___ (to speak — passive)", promptRomaji: "Hanasu → ___", choices: ["話せ", "話されます", "話します", "話したら"], choicesRomaji: ["Hanase", "Hanasaremasu", "Hanashimasu", "Hanashitara"], answer: 1 },
      { prompt: "読む → ___ (to read — passive)", promptRomaji: "Yomu → ___", choices: ["読んでいます", "読めます", "読まれます", "読んだら"], choicesRomaji: ["Yonde imasu", "Yomemasu", "Yomaremasu", "Yondara"], answer: 2 },
      { prompt: "書く → ___ (to write — passive)", promptRomaji: "Kaku → ___", choices: ["書いています", "書かれます", "書け", "書けます"], choicesRomaji: ["Kaite imasu", "Kakaremasu", "Kake", "Kakemasu"], answer: 1 },
      { prompt: "行く → ___ (to go — passive)", promptRomaji: "Iku → ___", choices: ["行け", "行ったら", "行かれます", "行きましょう"], choicesRomaji: ["Ike", "Ittara", "Ikaremasu", "Ikimashou"], answer: 2 },
      { prompt: "来る → ___ (to come — passive)", promptRomaji: "Kuru → ___", choices: ["来い", "来られます", "来させます", "来ませんでした"], choicesRomaji: ["Koi", "Koraremasu", "Kosasemasu", "Kimasendeshita"], answer: 1 },
      { prompt: "帰る → ___ (to return home — passive)", promptRomaji: "Kaeru → ___", choices: ["帰っています", "帰れ", "帰られます", "帰らせます"], choicesRomaji: ["Kaette imasu", "Kaere", "Kaeraremasu", "Kaerasemasu"], answer: 2 },
      { prompt: "寝る → ___ (to sleep — passive)", promptRomaji: "Neru → ___", choices: ["寝ました", "寝たら", "寝ろ", "寝られます"], choicesRomaji: ["Nemashita", "Netara", "Nero", "Neraremasu"], answer: 3 },
      { prompt: "起きる → ___ (to wake up — passive)", promptRomaji: "Okiru → ___", choices: ["起きません", "起きたら", "起きられます", "起きませんでした"], choicesRomaji: ["Okimasen", "Okitara", "Okiraremasu", "Okimasendeshita"], answer: 2 },
      { prompt: "買う → ___ (to buy — passive)", promptRomaji: "Kau → ___", choices: ["買ったら", "買われます", "買えます", "買いませんでした"], choicesRomaji: ["Kattara", "Kawaremasu", "Kaemasu", "Kaimasendeshita"], answer: 1 },
      { prompt: "作る → ___ (to make — passive)", promptRomaji: "Tsukuru → ___", choices: ["作ります", "作られます", "作りましょう", "作らせます"], choicesRomaji: ["Tsukurimasu", "Tsukuraremasu", "Tsukurimashou", "Tsukurasemasu"], answer: 1 },
      { prompt: "働く → ___ (to work — passive)", promptRomaji: "Hataraku → ___", choices: ["働かれます", "働きました", "働きません", "働けます"], choicesRomaji: ["Hatarakaremasu", "Hatarakimashita", "Hatarakimasen", "Hatarakemasu"], answer: 0 },
      { prompt: "休む → ___ (to rest — passive)", promptRomaji: "Yasumu → ___", choices: ["休んでいます", "休め", "休まれます", "休めます"], choicesRomaji: ["Yasunde imasu", "Yasume", "Yasumaremasu", "Yasumemasu"], answer: 2 },
      { prompt: "待つ → ___ (to wait — passive)", promptRomaji: "Matsu → ___", choices: ["待たれます", "待ちません", "待たせます", "待ちました"], choicesRomaji: ["Mataremasu", "Machimasen", "Matasemasu", "Machimashita"], answer: 0 },
      { prompt: "歩く → ___ (to walk — passive)", promptRomaji: "Aruku → ___", choices: ["歩きました", "歩けます", "歩かれます", "歩きません"], choicesRomaji: ["Arukimashita", "Arukemasu", "Arukaremasu", "Arukimasen"], answer: 2 },
      { prompt: "泳ぐ → ___ (to swim — passive)", promptRomaji: "Oyogu → ___", choices: ["泳ぎましょう", "泳げます", "泳いだら", "泳がれます"], choicesRomaji: ["Oyogimashou", "Oyogemasu", "Oyoidara", "Oyogaremasu"], answer: 3 },
      { prompt: "使う → ___ (to use — passive)", promptRomaji: "Tsukau → ___", choices: ["使いましょう", "使えます", "使われます", "使いました"], choicesRomaji: ["Tsukaimashou", "Tsukaemasu", "Tsukawaremasu", "Tsukaimashita"], answer: 2 },
      { prompt: "会う → ___ (to meet — passive)", promptRomaji: "Au → ___", choices: ["会え", "会えます", "会われます", "会いませんでした"], choicesRomaji: ["Ae", "Aemasu", "Awaremasu", "Aimasendeshita"], answer: 2 },
      { prompt: "知る → ___ (to know — passive)", promptRomaji: "Shiru → ___", choices: ["知りましょう", "知られます", "知っています", "知ったら"], choicesRomaji: ["Shirimashou", "Shiraremasu", "Shitte imasu", "Shittara"], answer: 1 },
      { prompt: "遊ぶ → ___ (to play — passive)", promptRomaji: "Asobu → ___", choices: ["遊ばせます", "遊ばれます", "遊んだら", "遊んでいます"], choicesRomaji: ["Asobasemasu", "Asobaremasu", "Asondara", "Asonde imasu"], answer: 1 },
      { prompt: "走る → ___ (to run — passive)", promptRomaji: "Hashiru → ___", choices: ["走っています", "走りましょう", "走られます", "走ります"], choicesRomaji: ["Hashitte imasu", "Hashirimashou", "Hashiraremasu", "Hashirimasu"], answer: 2 },
      { prompt: "洗う → ___ (to wash — passive)", promptRomaji: "Arau → ___", choices: ["洗いませんでした", "洗われます", "洗いました", "洗ったら"], choicesRomaji: ["Araimasendeshita", "Arawaremasu", "Araimashita", "Arattara"], answer: 1 },
    ],
  },
  {
    id: "causative",
    title: "Causative Form (make/let someone do)",
    explain: "る-verbs → -させる, う-verbs → あ-sound + せる. Used for making/letting someone do something.",
    example: "子供に野菜を食べさせます。 (I make the child eat vegetables.)",
    exampleRomaji: "Kodomo ni yasai o tabesasemasu.",
    quiz: [
      { prompt: "食べる → ___ (to eat — causative)", promptRomaji: "Taberu → ___", choices: ["食べません", "食べましょう", "食べさせます", "食べませんでした"], choicesRomaji: ["Tabemasen", "Tabemashou", "Tabesasemasu", "Tabemasendeshita"], answer: 2 },
      { prompt: "飲む → ___ (to drink — causative)", promptRomaji: "Nomu → ___", choices: ["飲めます", "飲みません", "飲んだら", "飲ませます"], choicesRomaji: ["Nomemasu", "Nomimasen", "Nondara", "Nomasemasu"], answer: 3 },
      { prompt: "見る → ___ (to see/watch — causative)", promptRomaji: "Miru → ___", choices: ["見ましょう", "見させます", "見られます", "見たら"], choicesRomaji: ["Mimashou", "Misasemasu", "Miraremasu", "Mitara"], answer: 1 },
      { prompt: "聞く → ___ (to listen/ask — causative)", promptRomaji: "Kiku → ___", choices: ["聞かせます", "聞きました", "聞けます", "聞きます"], choicesRomaji: ["Kikasemasu", "Kikimashita", "Kikemasu", "Kikimasu"], answer: 0 },
      { prompt: "話す → ___ (to speak — causative)", promptRomaji: "Hanasu → ___", choices: ["話しません", "話します", "話させます", "話しましょう"], choicesRomaji: ["Hanashimasen", "Hanashimasu", "Hanasasemasu", "Hanashimashou"], answer: 2 },
      { prompt: "読む → ___ (to read — causative)", promptRomaji: "Yomu → ___", choices: ["読ませます", "読みません", "読まれます", "読めます"], choicesRomaji: ["Yomasemasu", "Yomimasen", "Yomaremasu", "Yomemasu"], answer: 0 },
      { prompt: "書く → ___ (to write — causative)", promptRomaji: "Kaku → ___", choices: ["書きませんでした", "書かせます", "書きましょう", "書けます"], choicesRomaji: ["Kakimasendeshita", "Kakasemasu", "Kakimashou", "Kakemasu"], answer: 1 },
      { prompt: "行く → ___ (to go — causative)", promptRomaji: "Iku → ___", choices: ["行かせます", "行っています", "行きませんでした", "行け"], choicesRomaji: ["Ikasemasu", "Itte imasu", "Ikimasendeshita", "Ike"], answer: 0 },
      { prompt: "来る → ___ (to come — causative)", promptRomaji: "Kuru → ___", choices: ["来い", "来られます", "来させます", "来ません"], choicesRomaji: ["Koi", "Koraremasu", "Kosasemasu", "Kimasen"], answer: 2 },
      { prompt: "帰る → ___ (to return home — causative)", promptRomaji: "Kaeru → ___", choices: ["帰れます", "帰りました", "帰ります", "帰らせます"], choicesRomaji: ["Kaeremasu", "Kaerimashita", "Kaerimasu", "Kaerasemasu"], answer: 3 },
      { prompt: "寝る → ___ (to sleep — causative)", promptRomaji: "Neru → ___", choices: ["寝ろ", "寝ます", "寝ません", "寝させます"], choicesRomaji: ["Nero", "Nemasu", "Nemasen", "Nesasemasu"], answer: 3 },
      { prompt: "起きる → ___ (to wake up — causative)", promptRomaji: "Okiru → ___", choices: ["起きられます", "起きませんでした", "起きさせます", "起きます"], choicesRomaji: ["Okiraremasu", "Okimasendeshita", "Okisasemasu", "Okimasu"], answer: 2 },
      { prompt: "買う → ___ (to buy — causative)", promptRomaji: "Kau → ___", choices: ["買わせます", "買いましょう", "買いました", "買われます"], choicesRomaji: ["Kawasemasu", "Kaimashou", "Kaimashita", "Kawaremasu"], answer: 0 },
      { prompt: "作る → ___ (to make — causative)", promptRomaji: "Tsukuru → ___", choices: ["作れます", "作りません", "作らせます", "作っています"], choicesRomaji: ["Tsukuremasu", "Tsukurimasen", "Tsukurasemasu", "Tsukutte imasu"], answer: 2 },
      { prompt: "働く → ___ (to work — causative)", promptRomaji: "Hataraku → ___", choices: ["働かせます", "働きます", "働けます", "働かれます"], choicesRomaji: ["Hatarakasemasu", "Hatarakimasu", "Hatarakemasu", "Hatarakaremasu"], answer: 0 },
      { prompt: "休む → ___ (to rest — causative)", promptRomaji: "Yasumu → ___", choices: ["休みませんでした", "休め", "休ませます", "休みました"], choicesRomaji: ["Yasumimasendeshita", "Yasume", "Yasumasemasu", "Yasumimashita"], answer: 2 },
      { prompt: "待つ → ___ (to wait — causative)", promptRomaji: "Matsu → ___", choices: ["待たれます", "待たせます", "待っています", "待ちます"], choicesRomaji: ["Mataremasu", "Matasemasu", "Matte imasu", "Machimasu"], answer: 1 },
      { prompt: "歩く → ___ (to walk — causative)", promptRomaji: "Aruku → ___", choices: ["歩きました", "歩け", "歩かせます", "歩かれます"], choicesRomaji: ["Arukimashita", "Aruke", "Arukasemasu", "Arukaremasu"], answer: 2 },
      { prompt: "泳ぐ → ___ (to swim — causative)", promptRomaji: "Oyogu → ___", choices: ["泳げます", "泳ぎましょう", "泳がせます", "泳ぎません"], choicesRomaji: ["Oyogemasu", "Oyogimashou", "Oyogasemasu", "Oyogimasen"], answer: 2 },
      { prompt: "使う → ___ (to use — causative)", promptRomaji: "Tsukau → ___", choices: ["使えます", "使われます", "使いましょう", "使わせます"], choicesRomaji: ["Tsukaemasu", "Tsukawaremasu", "Tsukaimashou", "Tsukawasemasu"], answer: 3 },
      { prompt: "会う → ___ (to meet — causative)", promptRomaji: "Au → ___", choices: ["会え", "会います", "会わせます", "会ったら"], choicesRomaji: ["Ae", "Aimasu", "Awasemasu", "Attara"], answer: 2 },
      { prompt: "知る → ___ (to know — causative)", promptRomaji: "Shiru → ___", choices: ["知らせます", "知れ", "知りませんでした", "知りません"], choicesRomaji: ["Shirasemasu", "Shire", "Shirimasendeshita", "Shirimasen"], answer: 0 },
      { prompt: "遊ぶ → ___ (to play — causative)", promptRomaji: "Asobu → ___", choices: ["遊べます", "遊びました", "遊ばせます", "遊びません"], choicesRomaji: ["Asobemasu", "Asobimashita", "Asobasemasu", "Asobimasen"], answer: 2 },
      { prompt: "走る → ___ (to run — causative)", promptRomaji: "Hashiru → ___", choices: ["走りましょう", "走りません", "走らせます", "走っています"], choicesRomaji: ["Hashirimashou", "Hashirimasen", "Hashirasemasu", "Hashitte imasu"], answer: 2 },
      { prompt: "洗う → ___ (to wash — causative)", promptRomaji: "Arau → ___", choices: ["洗われます", "洗っています", "洗わせます", "洗いません"], choicesRomaji: ["Arawaremasu", "Aratte imasu", "Arawasemasu", "Araimasen"], answer: 2 },
    ],
  },
  {
    id: "conditional",
    title: "Conditional Form (if / when)",
    explain: "〜たら (if/when, general) and 〜ば (if, formal/hypothetical) express conditions.",
    example: "雨が降ったら、行きません。 (If it rains, I won't go.)",
    exampleRomaji: "Ame ga futtara, ikimasen.",
    quiz: [
      { prompt: "食べる → ___ (to eat — conditional (if/when))", promptRomaji: "Taberu → ___", choices: ["食べたら", "食べません", "食べられます", "食べろ"], choicesRomaji: ["Tabetara", "Tabemasen", "Taberaremasu", "Tabero"], answer: 0 },
      { prompt: "飲む → ___ (to drink — conditional (if/when))", promptRomaji: "Nomu → ___", choices: ["飲んだら", "飲みます", "飲めます", "飲みませんでした"], choicesRomaji: ["Nondara", "Nomimasu", "Nomemasu", "Nomimasendeshita"], answer: 0 },
      { prompt: "見る → ___ (to see/watch — conditional (if/when))", promptRomaji: "Miru → ___", choices: ["見ています", "見ろ", "見たら", "見ません"], choicesRomaji: ["Mite imasu", "Miro", "Mitara", "Mimasen"], answer: 2 },
      { prompt: "聞く → ___ (to listen/ask — conditional (if/when))", promptRomaji: "Kiku → ___", choices: ["聞きます", "聞かれます", "聞いたら", "聞きましょう"], choicesRomaji: ["Kikimasu", "Kikaremasu", "Kiitara", "Kikimashou"], answer: 2 },
      { prompt: "話す → ___ (to speak — conditional (if/when))", promptRomaji: "Hanasu → ___", choices: ["話したら", "話しました", "話せ", "話します"], choicesRomaji: ["Hanashitara", "Hanashimashita", "Hanase", "Hanashimasu"], answer: 0 },
      { prompt: "読む → ___ (to read — conditional (if/when))", promptRomaji: "Yomu → ___", choices: ["読みます", "読みましょう", "読みました", "読んだら"], choicesRomaji: ["Yomimasu", "Yomimashou", "Yomimashita", "Yondara"], answer: 3 },
      { prompt: "書く → ___ (to write — conditional (if/when))", promptRomaji: "Kaku → ___", choices: ["書いています", "書いたら", "書け", "書きません"], choicesRomaji: ["Kaite imasu", "Kaitara", "Kake", "Kakimasen"], answer: 1 },
      { prompt: "行く → ___ (to go — conditional (if/when))", promptRomaji: "Iku → ___", choices: ["行きませんでした", "行かれます", "行きます", "行ったら"], choicesRomaji: ["Ikimasendeshita", "Ikaremasu", "Ikimasu", "Ittara"], answer: 3 },
      { prompt: "来る → ___ (to come — conditional (if/when))", promptRomaji: "Kuru → ___", choices: ["来られます", "来ます", "来させます", "来たら"], choicesRomaji: ["Koraremasu", "Kimasu", "Kosasemasu", "Kitara"], answer: 3 },
      { prompt: "帰る → ___ (to return home — conditional (if/when))", promptRomaji: "Kaeru → ___", choices: ["帰れ", "帰れます", "帰っています", "帰ったら"], choicesRomaji: ["Kaere", "Kaeremasu", "Kaette imasu", "Kaettara"], answer: 3 },
      { prompt: "寝る → ___ (to sleep — conditional (if/when))", promptRomaji: "Neru → ___", choices: ["寝ました", "寝たら", "寝られます", "寝させます"], choicesRomaji: ["Nemashita", "Netara", "Neraremasu", "Nesasemasu"], answer: 1 },
      { prompt: "起きる → ___ (to wake up — conditional (if/when))", promptRomaji: "Okiru → ___", choices: ["起きたら", "起きます", "起きられます", "起きませんでした"], choicesRomaji: ["Okitara", "Okimasu", "Okiraremasu", "Okimasendeshita"], answer: 0 },
      { prompt: "買う → ___ (to buy — conditional (if/when))", promptRomaji: "Kau → ___", choices: ["買いました", "買いませんでした", "買わせます", "買ったら"], choicesRomaji: ["Kaimashita", "Kaimasendeshita", "Kawasemasu", "Kattara"], answer: 3 },
      { prompt: "作る → ___ (to make — conditional (if/when))", promptRomaji: "Tsukuru → ___", choices: ["作ったら", "作っています", "作りました", "作ります"], choicesRomaji: ["Tsukuttara", "Tsukutte imasu", "Tsukurimashita", "Tsukurimasu"], answer: 0 },
      { prompt: "働く → ___ (to work — conditional (if/when))", promptRomaji: "Hataraku → ___", choices: ["働きましょう", "働け", "働いたら", "働きました"], choicesRomaji: ["Hatarakimashou", "Hatarake", "Hataraitara", "Hatarakimashita"], answer: 2 },
      { prompt: "休む → ___ (to rest — conditional (if/when))", promptRomaji: "Yasumu → ___", choices: ["休んだら", "休みませんでした", "休みます", "休みましょう"], choicesRomaji: ["Yasundara", "Yasumimasendeshita", "Yasumimasu", "Yasumimashou"], answer: 0 },
      { prompt: "待つ → ___ (to wait — conditional (if/when))", promptRomaji: "Matsu → ___", choices: ["待ちます", "待たれます", "待ったら", "待て"], choicesRomaji: ["Machimasu", "Mataremasu", "Mattara", "Mate"], answer: 2 },
      { prompt: "歩く → ___ (to walk — conditional (if/when))", promptRomaji: "Aruku → ___", choices: ["歩きませんでした", "歩いたら", "歩け", "歩きましょう"], choicesRomaji: ["Arukimasendeshita", "Aruitara", "Aruke", "Arukimashou"], answer: 1 },
      { prompt: "泳ぐ → ___ (to swim — conditional (if/when))", promptRomaji: "Oyogu → ___", choices: ["泳いでいます", "泳がれます", "泳ぎます", "泳いだら"], choicesRomaji: ["Oyoide imasu", "Oyogaremasu", "Oyogimasu", "Oyoidara"], answer: 3 },
      { prompt: "使う → ___ (to use — conditional (if/when))", promptRomaji: "Tsukau → ___", choices: ["使いましょう", "使いませんでした", "使っています", "使ったら"], choicesRomaji: ["Tsukaimashou", "Tsukaimasendeshita", "Tsukatte imasu", "Tsukattara"], answer: 3 },
      { prompt: "会う → ___ (to meet — conditional (if/when))", promptRomaji: "Au → ___", choices: ["会っています", "会います", "会わせます", "会ったら"], choicesRomaji: ["Atte imasu", "Aimasu", "Awasemasu", "Attara"], answer: 3 },
      { prompt: "知る → ___ (to know — conditional (if/when))", promptRomaji: "Shiru → ___", choices: ["知らせます", "知ったら", "知りませんでした", "知ります"], choicesRomaji: ["Shirasemasu", "Shittara", "Shirimasendeshita", "Shirimasu"], answer: 1 },
      { prompt: "遊ぶ → ___ (to play — conditional (if/when))", promptRomaji: "Asobu → ___", choices: ["遊びません", "遊べ", "遊びませんでした", "遊んだら"], choicesRomaji: ["Asobimasen", "Asobe", "Asobimasendeshita", "Asondara"], answer: 3 },
      { prompt: "走る → ___ (to run — conditional (if/when))", promptRomaji: "Hashiru → ___", choices: ["走れ", "走ったら", "走れます", "走りませんでした"], choicesRomaji: ["Hashire", "Hashittara", "Hashiremasu", "Hashirimasendeshita"], answer: 1 },
      { prompt: "洗う → ___ (to wash — conditional (if/when))", promptRomaji: "Arau → ___", choices: ["洗われます", "洗います", "洗わせます", "洗ったら"], choicesRomaji: ["Arawaremasu", "Araimasu", "Arawasemasu", "Arattara"], answer: 3 },
    ],
  },
  {
    id: "imperative",
    title: "Imperative Form (command)",
    explain: "A direct command form, often used in urgent situations, sports, or by authority figures.",
    example: "早く来い！ (Come quickly!)",
    exampleRomaji: "Hayaku koi!",
    quiz: [
      { prompt: "食べる → ___ (to eat — imperative (command))", promptRomaji: "Taberu → ___", choices: ["食べさせます", "食べろ", "食べました", "食べられます"], choicesRomaji: ["Tabesasemasu", "Tabero", "Tabemashita", "Taberaremasu"], answer: 1 },
      { prompt: "飲む → ___ (to drink — imperative (command))", promptRomaji: "Nomu → ___", choices: ["飲まれます", "飲みましょう", "飲め", "飲んでいます"], choicesRomaji: ["Nomaremasu", "Nomimashou", "Nome", "Nonde imasu"], answer: 2 },
      { prompt: "見る → ___ (to see/watch — imperative (command))", promptRomaji: "Miru → ___", choices: ["見ました", "見られます", "見ません", "見ろ"], choicesRomaji: ["Mimashita", "Miraremasu", "Mimasen", "Miro"], answer: 3 },
      { prompt: "聞く → ___ (to listen/ask — imperative (command))", promptRomaji: "Kiku → ___", choices: ["聞いています", "聞け", "聞かれます", "聞きました"], choicesRomaji: ["Kiite imasu", "Kike", "Kikaremasu", "Kikimashita"], answer: 1 },
      { prompt: "話す → ___ (to speak — imperative (command))", promptRomaji: "Hanasu → ___", choices: ["話させます", "話せ", "話しません", "話しましょう"], choicesRomaji: ["Hanasasemasu", "Hanase", "Hanashimasen", "Hanashimashou"], answer: 1 },
      { prompt: "読む → ___ (to read — imperative (command))", promptRomaji: "Yomu → ___", choices: ["読みませんでした", "読め", "読まれます", "読ませます"], choicesRomaji: ["Yomimasendeshita", "Yome", "Yomaremasu", "Yomasemasu"], answer: 1 },
      { prompt: "書く → ___ (to write — imperative (command))", promptRomaji: "Kaku → ___", choices: ["書け", "書きました", "書かれます", "書いたら"], choicesRomaji: ["Kake", "Kakimashita", "Kakaremasu", "Kaitara"], answer: 0 },
      { prompt: "行く → ___ (to go — imperative (command))", promptRomaji: "Iku → ___", choices: ["行きます", "行きました", "行かれます", "行け"], choicesRomaji: ["Ikimasu", "Ikimashita", "Ikaremasu", "Ike"], answer: 3 },
      { prompt: "来る → ___ (to come — imperative (command))", promptRomaji: "Kuru → ___", choices: ["来たら", "来ています", "来い", "来られます"], choicesRomaji: ["Kitara", "Kite imasu", "Koi", "Koraremasu"], answer: 2 },
      { prompt: "帰る → ___ (to return home — imperative (command))", promptRomaji: "Kaeru → ___", choices: ["帰りました", "帰ったら", "帰れ", "帰られます"], choicesRomaji: ["Kaerimashita", "Kaettara", "Kaere", "Kaeraremasu"], answer: 2 },
      { prompt: "寝る → ___ (to sleep — imperative (command))", promptRomaji: "Neru → ___", choices: ["寝ています", "寝ました", "寝ます", "寝ろ"], choicesRomaji: ["Nete imasu", "Nemashita", "Nemasu", "Nero"], answer: 3 },
      { prompt: "起きる → ___ (to wake up — imperative (command))", promptRomaji: "Okiru → ___", choices: ["起きています", "起きろ", "起きられます", "起きませんでした"], choicesRomaji: ["Okite imasu", "Okiro", "Okiraremasu", "Okimasendeshita"], answer: 1 },
      { prompt: "買う → ___ (to buy — imperative (command))", promptRomaji: "Kau → ___", choices: ["買え", "買えます", "買ったら", "買いませんでした"], choicesRomaji: ["Kae", "Kaemasu", "Kattara", "Kaimasendeshita"], answer: 0 },
      { prompt: "作る → ___ (to make — imperative (command))", promptRomaji: "Tsukuru → ___", choices: ["作りませんでした", "作ったら", "作りましょう", "作れ"], choicesRomaji: ["Tsukurimasendeshita", "Tsukuttara", "Tsukurimashou", "Tsukure"], answer: 3 },
      { prompt: "働く → ___ (to work — imperative (command))", promptRomaji: "Hataraku → ___", choices: ["働きました", "働け", "働いたら", "働きませんでした"], choicesRomaji: ["Hatarakimashita", "Hatarake", "Hataraitara", "Hatarakimasendeshita"], answer: 1 },
      { prompt: "休む → ___ (to rest — imperative (command))", promptRomaji: "Yasumu → ___", choices: ["休みません", "休んでいます", "休め", "休みました"], choicesRomaji: ["Yasumimasen", "Yasunde imasu", "Yasume", "Yasumimashita"], answer: 2 },
      { prompt: "待つ → ___ (to wait — imperative (command))", promptRomaji: "Matsu → ___", choices: ["待ちます", "待ちません", "待て", "待ったら"], choicesRomaji: ["Machimasu", "Machimasen", "Mate", "Mattara"], answer: 2 },
      { prompt: "歩く → ___ (to walk — imperative (command))", promptRomaji: "Aruku → ___", choices: ["歩きませんでした", "歩いています", "歩け", "歩きました"], choicesRomaji: ["Arukimasendeshita", "Aruite imasu", "Aruke", "Arukimashita"], answer: 2 },
      { prompt: "泳ぐ → ___ (to swim — imperative (command))", promptRomaji: "Oyogu → ___", choices: ["泳げます", "泳ぎます", "泳がせます", "泳げ"], choicesRomaji: ["Oyogemasu", "Oyogimasu", "Oyogasemasu", "Oyoge"], answer: 3 },
      { prompt: "使う → ___ (to use — imperative (command))", promptRomaji: "Tsukau → ___", choices: ["使え", "使いましょう", "使いません", "使います"], choicesRomaji: ["Tsukae", "Tsukaimashou", "Tsukaimasen", "Tsukaimasu"], answer: 0 },
      { prompt: "会う → ___ (to meet — imperative (command))", promptRomaji: "Au → ___", choices: ["会え", "会ったら", "会いました", "会いましょう"], choicesRomaji: ["Ae", "Attara", "Aimashita", "Aimashou"], answer: 0 },
      { prompt: "知る → ___ (to know — imperative (command))", promptRomaji: "Shiru → ___", choices: ["知ります", "知りませんでした", "知りましょう", "知れ"], choicesRomaji: ["Shirimasu", "Shirimasendeshita", "Shirimashou", "Shire"], answer: 3 },
      { prompt: "遊ぶ → ___ (to play — imperative (command))", promptRomaji: "Asobu → ___", choices: ["遊べ", "遊ばれます", "遊びませんでした", "遊びます"], choicesRomaji: ["Asobe", "Asobaremasu", "Asobimasendeshita", "Asobimasu"], answer: 0 },
      { prompt: "走る → ___ (to run — imperative (command))", promptRomaji: "Hashiru → ___", choices: ["走れ", "走ります", "走られます", "走りません"], choicesRomaji: ["Hashire", "Hashirimasu", "Hashiraremasu", "Hashirimasen"], answer: 0 },
      { prompt: "洗う → ___ (to wash — imperative (command))", promptRomaji: "Arau → ___", choices: ["洗え", "洗っています", "洗わせます", "洗いました"], choicesRomaji: ["Arae", "Aratte imasu", "Arawasemasu", "Araimashita"], answer: 0 },
    ],
  },
];

// Dialogue situations — each has a short scene + turns of choices
const DIALOGUES = [
  { title: "Asking for help finding something in a store", situation: "You're in a supermarket looking for miso, then soy sauce.",
    turns: [
      { npc: "店員：いらっしゃいませ。何かお探しですか？", npcRomaji: "Ten'in: Irasshaimase. Nanika osagashi desu ka?", choices: ["味噌はどこですか。", "元気ですか。", "さようなら。"], choicesRomaji: ["Miso wa doko desu ka.", "Genki desu ka.", "Sayounara."], answer: 0, hint: "Say 'Where is the miso?'" },
      { npc: "店員：味噌は二番の棚にあります。", npcRomaji: "Ten'in: Miso wa niban no tana ni arimasu.", choices: ["ありがとうございます。", "いいえ、違います。", "食べません。"], choicesRomaji: ["Arigatou gozaimasu.", "Iie, chigaimasu.", "Tabemasen."], answer: 0, hint: "Thank the clerk." },
      { npc: "店員：他に何かお探しですか？", npcRomaji: "Ten'in: Hoka ni nanika osagashi desu ka?", choices: ["醤油も探しています。", "音楽が好きです。", "雨です。"], choicesRomaji: ["Shouyu mo sagashite imasu.", "Ongaku ga suki desu.", "Ame desu."], answer: 0, hint: "Say you're also looking for soy sauce." },
      { npc: "店員：醤油はこちらです。安いのと高いのがありますよ。", npcRomaji: "Ten'in: Shouyu wa kochira desu. Yasui no to takai no ga arimasu yo.", choices: ["安い方をください。", "駅に行きます。", "食べません。"], choicesRomaji: ["Yasui hou o kudasai.", "Eki ni ikimasu.", "Tabemasen."], answer: 0, hint: "Ask for the cheaper one." },
      { npc: "店員：かしこまりました。レジはあちらです。", npcRomaji: "Ten'in: Kashikomarimashita. Reji wa achira desu.", choices: ["わかりました、ありがとうございます。", "いいえ、違います。", "寒いです。"], choicesRomaji: ["Wakarimashita, arigatou gozaimasu.", "Iie, chigaimasu.", "Samui desu."], answer: 0, hint: "Say understood, thank you." },
    ]},
  { title: "Playing a game with friends", situation: "You and your friends are deciding what game to play, then playing it.",
    turns: [
      { npc: "友達：何のゲームをする？", npcRomaji: "Tomodachi: Nan no geemu o suru?", choices: ["トランプをしよう。", "寝ます。", "駅に行きます。"], choicesRomaji: ["Toranpu o shiyou.", "Nemasu.", "Eki ni ikimasu."], answer: 0, hint: "Suggest playing cards." },
      { npc: "友達：いいね！ルールを知ってる？", npcRomaji: "Tomodachi: Ii ne! Ruuru o shitteru?", choices: ["はい、知っています。", "魚が好きです。", "雨が降っています。"], choicesRomaji: ["Hai, shitte imasu.", "Sakana ga suki desu.", "Ame ga futte imasu."], answer: 0, hint: "Say yes, you know the rules." },
      { npc: "友達：じゃあ、最初は誰がやる？", npcRomaji: "Tomodachi: Jaa, saisho wa dare ga yaru?", choices: ["私からやりましょう。", "映画を見ます。", "音楽です。"], choicesRomaji: ["Watashi kara yarimashou.", "Eiga o mimasu.", "Ongaku desu."], answer: 0, hint: "Suggest that you go first." },
      { npc: "友達：いいよ！カードを配るね。", npcRomaji: "Tomodachi: Ii yo! Kaado o kubaru ne.", choices: ["ありがとう、楽しみです。", "いいえ、違います。", "寒いです。"], choicesRomaji: ["Arigatou, tanoshimi desu.", "Iie, chigaimasu.", "Samui desu."], answer: 0, hint: "Say thanks, you're looking forward to it." },
      { npc: "友達：よし、始めよう！", npcRomaji: "Tomodachi: Yoshi, hajimeyou!", choices: ["はい、始めましょう！", "さようなら。", "食べません。"], choicesRomaji: ["Hai, hajimemashou!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Agree, let's begin!" },
    ]},
  { title: "Learning the rules of a sport", situation: "A soccer coach is explaining the rules, including offside.",
    turns: [
      { npc: "コーチ：手を使ってはいけません。", npcRomaji: "Kouchi: Te o tsukatte wa ikemasen.", choices: ["わかりました。", "食べたいです。", "会議があります。"], choicesRomaji: ["Wakarimashita.", "Tabetai desu.", "Kaigi ga arimasu."], answer: 0, hint: "Say 'I understand.'" },
      { npc: "コーチ：質問がありますか？", npcRomaji: "Kouchi: Shitsumon ga arimasu ka?", choices: ["はい、一つあります。", "いいえ、行きません。", "きれいです。"], choicesRomaji: ["Hai, hitotsu arimasu.", "Iie, ikimasen.", "Kirei desu."], answer: 0, hint: "Say yes, I have one." },
      { npc: "コーチ：何が知りたいですか？", npcRomaji: "Kouchi: Nani ga shiritai desu ka?", choices: ["オフサイドのルールを教えてください。", "駅はどこですか。", "音楽が好きです。"], choicesRomaji: ["Ofusaido no ruuru o oshiete kudasai.", "Eki wa doko desu ka.", "Ongaku ga suki desu."], answer: 0, hint: "Ask them to explain the offside rule." },
      { npc: "コーチ：オフサイドは難しいですが、大事です。", npcRomaji: "Kouchi: Ofusaido wa muzukashii desu ga, daiji desu.", choices: ["がんばって覚えます。", "寒いです。", "食べません。"], choicesRomaji: ["Ganbatte oboemasu.", "Samui desu.", "Tabemasen."], answer: 0, hint: "Say you'll do your best to remember it." },
      { npc: "コーチ：じゃあ、一緒に練習しましょう。", npcRomaji: "Kouchi: Jaa, issho ni renshuu shimashou.", choices: ["はい、お願いします。", "いいえ、違います。", "映画です。"], choicesRomaji: ["Hai, onegaishimasu.", "Iie, chigaimasu.", "Eiga desu."], answer: 0, hint: "Agree, please." },
    ]},
  { title: "Getting ready in the morning", situation: "It's early morning and you're getting ready for school.",
    turns: [
      { npc: "母：もう起きた？", npcRomaji: "Haha: Mou okita?", choices: ["はい、起きました。", "いいえ、寝ます。", "映画を見ます。"], choicesRomaji: ["Hai, okimashita.", "Iie, nemasu.", "Eiga o mimasu."], answer: 0, hint: "Say yes, I woke up." },
      { npc: "母：朝ご飯を食べる？", npcRomaji: "Haha: Asagohan o taberu?", choices: ["はい、食べます。", "いいえ、寝ました。", "テレビです。"], choicesRomaji: ["Hai, tabemasu.", "Iie, nemashita.", "Terebi desu."], answer: 0, hint: "Say yes, I'll eat." },
      { npc: "母：今日は何時に出かける？", npcRomaji: "Haha: Kyou wa nanji ni dekakeru?", choices: ["8時に出かけます。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Hachiji ni dekakemasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say you'll leave at 8 o'clock." },
      { npc: "母：傘を持って行った方がいいよ。", npcRomaji: "Haha: Kasa o motte itta hou ga ii yo.", choices: ["わかった、持って行くね。", "いいえ、違います。", "寒いです。"], choicesRomaji: ["Wakatta, motte iku ne.", "Iie, chigaimasu.", "Samui desu."], answer: 0, hint: "Say okay, you'll take it." },
      { npc: "母：じゃあ、いってらっしゃい。", npcRomaji: "Haha: Jaa, itterasshai.", choices: ["いってきます！", "さようなら。", "食べません。"], choicesRomaji: ["Ittekimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say the standard reply, 'I'm off!'" },
    ]},
  { title: "Ordering food at a restaurant", situation: "A waiter is taking your order at a ramen shop.",
    turns: [
      { npc: "店員：ご注文は？", npcRomaji: "Ten'in: Gochuumon wa?", choices: ["ラーメンをください。", "ありがとう、さようなら。", "雨です。"], choicesRomaji: ["Raamen o kudasai.", "Arigatou, sayounara.", "Ame desu."], answer: 0, hint: "Order ramen." },
      { npc: "店員：飲み物はいかがですか？", npcRomaji: "Ten'in: Nomimono wa ikaga desu ka?", choices: ["お茶をお願いします。", "本を読みます。", "学校に行きます。"], choicesRomaji: ["Ocha o onegaishimasu.", "Hon o yomimasu.", "Gakkou ni ikimasu."], answer: 0, hint: "Ask for tea." },
      { npc: "店員：辛さはどうしますか？", npcRomaji: "Ten'in: Karasa wa dou shimasu ka?", choices: ["普通でお願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Futsuu de onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Ask for regular spiciness." },
      { npc: "店員：かしこまりました。少々お待ちください。", npcRomaji: "Ten'in: Kashikomarimashita. Shoushou omachi kudasai.", choices: ["はい、ありがとうございます。", "いいえ、違います。", "寒いです。"], choicesRomaji: ["Hai, arigatou gozaimasu.", "Iie, chigaimasu.", "Samui desu."], answer: 0, hint: "Say okay, thank you." },
      { npc: "店員：お待たせしました、ラーメンです。", npcRomaji: "Ten'in: Omatase shimashita, raamen desu.", choices: ["わあ、おいしそうです！", "さようなら。", "食べません。"], choicesRomaji: ["Waa, oishisou desu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "React that it looks delicious." },
    ]},
  { title: "Asking for directions to the station", situation: "You are lost near a train station and ask a passerby for help.",
    turns: [
      { npc: "通行人：どうしましたか？", npcRomaji: "Tsuukounin: Dou shimashita ka?", choices: ["駅はどこですか。", "元気です。", "食べました。"], choicesRomaji: ["Eki wa doko desu ka.", "Genki desu.", "Tabemashita."], answer: 0, hint: "Ask where the station is." },
      { npc: "通行人：まっすぐ行ってください。", npcRomaji: "Tsuukounin: Massugu itte kudasai.", choices: ["わかりました、ありがとう。", "いいえ、違います。", "寒いです。"], choicesRomaji: ["Wakarimashita, arigatou.", "Iie, chigaimasu.", "Samui desu."], answer: 0, hint: "Thank them for the directions." },
      { npc: "通行人：駅まで十分くらいです。", npcRomaji: "Tsuukounin: Eki made juppun kurai desu.", choices: ["そうですか、わかりました。", "音楽が好きです。", "食べません。"], choicesRomaji: ["Sou desu ka, wakarimashita.", "Ongaku ga suki desu.", "Tabemasen."], answer: 0, hint: "Acknowledge it's about ten minutes." },
      { npc: "通行人：右に曲がるのを忘れないでくださいね。", npcRomaji: "Tsuukounin: Migi ni magaru no o wasurenaide kudasai ne.", choices: ["はい、気をつけます。", "いいえ、違います。", "映画です。"], choicesRomaji: ["Hai, ki o tsukemasu.", "Iie, chigaimasu.", "Eiga desu."], answer: 0, hint: "Say yes, you'll be careful." },
      { npc: "通行人：気をつけて行ってくださいね。", npcRomaji: "Tsuukounin: Ki o tsukete itte kudasai ne.", choices: ["ありがとうございました！", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimashita!", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank them warmly." },
    ]},
  { title: "Making a doctor's appointment", situation: "You call a clinic to book an appointment for a headache.",
    turns: [
      { npc: "受付：どうされましたか？", npcRomaji: "Uketsuke: Dou saremashita ka?", choices: ["予約をしたいです。", "映画を見たいです。", "駅に行きます。"], choicesRomaji: ["Yoyaku o shitai desu.", "Eiga o mitai desu.", "Eki ni ikimasu."], answer: 0, hint: "Say you'd like to make an appointment." },
      { npc: "受付：明日の午前は空いていますか？", npcRomaji: "Uketsuke: Ashita no gozen wa aite imasu ka?", choices: ["はい、大丈夫です。", "いいえ、面白いです。", "魚が好きです。"], choicesRomaji: ["Hai, daijoubu desu.", "Iie, omoshiroi desu.", "Sakana ga suki desu."], answer: 0, hint: "Say tomorrow morning works." },
      { npc: "受付：お名前を教えてください。", npcRomaji: "Uketsuke: Onamae o oshiete kudasai.", choices: ["田中と申します。", "駅です。", "音楽です。"], choicesRomaji: ["Tanaka to moushimasu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Give your name (Tanaka)." },
      { npc: "受付：何か症状はありますか？", npcRomaji: "Uketsuke: Nanika shoujou wa arimasu ka?", choices: ["頭が痛いです。", "いいえ、走ります。", "寒いです。"], choicesRomaji: ["Atama ga itai desu.", "Iie, hashirimasu.", "Samui desu."], answer: 0, hint: "Say you have a headache." },
      { npc: "受付：わかりました。明日十時にお待ちしています。", npcRomaji: "Uketsuke: Wakarimashita. Ashita juuji ni omachi shite imasu.", choices: ["ありがとうございます、よろしくお願いします。", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimasu, yoroshiku onegaishimasu.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank them and confirm politely." },
    ]},
  { title: "Introducing yourself at a party", situation: "You meet someone new at a friend's party and get to know them.",
    turns: [
      { npc: "相手：はじめまして。", npcRomaji: "Aite: Hajimemashite.", choices: ["はじめまして、よろしくお願いします。", "さようなら。", "食べません。"], choicesRomaji: ["Hajimemashite, yoroshiku onegaishimasu.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Introduce yourself politely." },
      { npc: "相手：お仕事は何ですか？", npcRomaji: "Aite: Oshigoto wa nan desu ka?", choices: ["学生です。", "駅です。", "雨です。"], choicesRomaji: ["Gakusei desu.", "Eki desu.", "Ame desu."], answer: 0, hint: "Say what you do (student)." },
      { npc: "相手：何を勉強していますか？", npcRomaji: "Aite: Nani o benkyou shite imasu ka?", choices: ["日本語を勉強しています。", "音楽が好きです。", "寒いです。"], choicesRomaji: ["Nihongo o benkyou shite imasu.", "Ongaku ga suki desu.", "Samui desu."], answer: 0, hint: "Say you're studying Japanese." },
      { npc: "相手：わあ、すごいですね！日本は好きですか？", npcRomaji: "Aite: Waa, sugoi desu ne! Nihon wa suki desu ka?", choices: ["はい、大好きです。", "いいえ、違います。", "駅にいます。"], choicesRomaji: ["Hai, daisuki desu.", "Iie, chigaimasu.", "Eki ni imasu."], answer: 0, hint: "Say yes, you love it." },
      { npc: "相手：今度一緒に日本語で話しましょう。", npcRomaji: "Aite: Kondo issho ni nihongo de hanashimashou.", choices: ["はい、ぜひ！", "食べません。", "映画です。"], choicesRomaji: ["Hai, zehi!", "Tabemasen.", "Eiga desu."], answer: 0, hint: "Say yes, definitely!" },
    ]},
  { title: "Checking in at a hotel", situation: "You arrive at your hotel to check in and settle into your room.",
    turns: [
      { npc: "フロント：チェックインですか？", npcRomaji: "Furonto: Chekkuin desu ka?", choices: ["はい、予約しています。", "いいえ、料理します。", "音楽が好きです。"], choicesRomaji: ["Hai, yoyaku shite imasu.", "Iie, ryouri shimasu.", "Ongaku ga suki desu."], answer: 0, hint: "Say yes, you have a reservation." },
      { npc: "フロント：パスポートを見せてください。", npcRomaji: "Furonto: Pasupooto o misete kudasai.", choices: ["はい、どうぞ。", "いいえ、走ります。", "静かです。"], choicesRomaji: ["Hai, douzo.", "Iie, hashirimasu.", "Shizuka desu."], answer: 0, hint: "Hand over your passport." },
      { npc: "フロント：お部屋は305号室です。", npcRomaji: "Furonto: Oheya wa sanbyakugo-goushitsu desu.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank the receptionist." },
      { npc: "フロント：朝食は七時からです。", npcRomaji: "Furonto: Choushoku wa shichiji kara desu.", choices: ["わかりました、楽しみです。", "いいえ、違います。", "食べません。"], choicesRomaji: ["Wakarimashita, tanoshimi desu.", "Iie, chigaimasu.", "Tabemasen."], answer: 0, hint: "Say understood, looking forward to it." },
      { npc: "フロント：ごゆっくりどうぞ。", npcRomaji: "Furonto: Goyukkuri douzo.", choices: ["ありがとうございます！", "さようなら。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu!", "Sayounara.", "Ongaku desu."], answer: 0, hint: "Thank them once more." },
    ]},
  { title: "Talking about the weather", situation: "Small talk with a neighbor that turns into weekend plans.",
    turns: [
      { npc: "隣人：今日はいい天気ですね。", npcRomaji: "Rinjin: Kyou wa ii tenki desu ne.", choices: ["そうですね、暖かいです。", "いいえ、駅です。", "食べました。"], choicesRomaji: ["Sou desu ne, atatakai desu.", "Iie, eki desu.", "Tabemashita."], answer: 0, hint: "Agree, say it's warm." },
      { npc: "隣人：明日は雨が降るそうですよ。", npcRomaji: "Rinjin: Ashita wa ame ga furu sou desu yo.", choices: ["そうなんですか、傘を持って行きます。", "違います。", "音楽です。"], choicesRomaji: ["Sou nan desu ka, kasa o motte ikimasu.", "Chigaimasu.", "Ongaku desu."], answer: 0, hint: "React and say you'll bring an umbrella." },
      { npc: "隣人：週末は何か予定がありますか？", npcRomaji: "Rinjin: Shuumatsu wa nanika yotei ga arimasu ka?", choices: ["友達と旅行に行きます。", "駅です。", "寒いです。"], choicesRomaji: ["Tomodachi to ryokou ni ikimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say you're going on a trip with a friend." },
      { npc: "隣人：いいですね、どこに行きますか？", npcRomaji: "Rinjin: Ii desu ne, doko ni ikimasu ka?", choices: ["京都に行きます。", "食べません。", "音楽が好きです。"], choicesRomaji: ["Kyouto ni ikimasu.", "Tabemasen.", "Ongaku ga suki desu."], answer: 0, hint: "Say you're going to Kyoto." },
      { npc: "隣人：楽しんできてくださいね。", npcRomaji: "Rinjin: Tanoshinde kite kudasai ne.", choices: ["はい、ありがとうございます！", "いいえ、違います。", "映画です。"], choicesRomaji: ["Hai, arigatou gozaimasu!", "Iie, chigaimasu.", "Eiga desu."], answer: 0, hint: "Say yes, thank you!" },
    ]},
  { title: "Returning an item at a shop", situation: "You need to return a shirt that doesn't fit and exchange it.",
    turns: [
      { npc: "店員：どうされましたか？", npcRomaji: "Ten'in: Dou saremashita ka?", choices: ["これを返品したいです。", "元気ですか。", "映画が好きです。"], choicesRomaji: ["Kore o henpin shitai desu.", "Genki desu ka.", "Eiga ga suki desu."], answer: 0, hint: "Say you want to return this." },
      { npc: "店員：レシートはありますか？", npcRomaji: "Ten'in: Reshiito wa arimasu ka?", choices: ["はい、あります。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Hai, arimasu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say yes, you have it." },
      { npc: "店員：理由を教えてもらえますか？", npcRomaji: "Ten'in: Riyuu o oshiete moraemasu ka?", choices: ["サイズが合いませんでした。", "駅です。", "寒いです。"], choicesRomaji: ["Saizu ga aimasen deshita.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say the size didn't fit." },
      { npc: "店員：わかりました。返金か交換、どちらがいいですか？", npcRomaji: "Ten'in: Wakarimashita. Henkin ka koukan, dochira ga ii desu ka?", choices: ["交換をお願いします。", "食べません。", "雨です。"], choicesRomaji: ["Koukan o onegaishimasu.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Ask for an exchange." },
      { npc: "店員：では、こちらの新しいサイズをどうぞ。", npcRomaji: "Ten'in: Dewa, kochira no atarashii saizu o douzo.", choices: ["ありがとうございます、助かりました。", "さようなら。", "音楽が好きです。"], choicesRomaji: ["Arigatou gozaimasu, tasukarimashita.", "Sayounara.", "Ongaku ga suki desu."], answer: 0, hint: "Thank them, say that helped." },
    ]},
  { title: "Asking a classmate to study together", situation: "You want to invite a classmate to study, and plan the details.",
    turns: [
      { npc: "クラスメート：週末、暇？", npcRomaji: "Kurasumeeto: Shuumatsu, hima?", choices: ["はい、暇です。一緒に勉強しませんか。", "いいえ、料理します。", "駅にいます。"], choicesRomaji: ["Hai, hima desu. Issho ni benkyou shimasen ka.", "Iie, ryouri shimasu.", "Eki ni imasu."], answer: 0, hint: "Say you're free and suggest studying together." },
      { npc: "クラスメート：いいね、図書館で会おう。", npcRomaji: "Kurasumeeto: Ii ne, toshokan de aou.", choices: ["わかりました、じゃあまた。", "違います。", "雨が降ります。"], choicesRomaji: ["Wakarimashita, jaa mata.", "Chigaimasu.", "Ame ga furimasu."], answer: 0, hint: "Agree and say see you then." },
      { npc: "クラスメート：何時に会う？", npcRomaji: "Kurasumeeto: Nanji ni au?", choices: ["十時はどうですか。", "音楽です。", "食べません。"], choicesRomaji: ["Juuji wa dou desu ka.", "Ongaku desu.", "Tabemasen."], answer: 0, hint: "Suggest ten o'clock." },
      { npc: "クラスメート：いいよ、何を勉強する？", npcRomaji: "Kurasumeeto: Ii yo, nani o benkyou suru?", choices: ["数学を勉強しましょう。", "駅です。", "寒いです。"], choicesRomaji: ["Suugaku o benkyou shimashou.", "Eki desu.", "Samui desu."], answer: 0, hint: "Suggest studying math." },
      { npc: "クラスメート：了解、頑張ろうね。", npcRomaji: "Kurasumeeto: Ryoukai, ganbarou ne.", choices: ["うん、頑張ろう！", "さようなら。", "映画です。"], choicesRomaji: ["Un, ganbarou!", "Sayounara.", "Eiga desu."], answer: 0, hint: "Agree, let's do our best!" },
    ]},
  { title: "Buying a train ticket", situation: "You're at a ticket counter buying a round-trip ticket with a reserved seat.",
    turns: [
      { npc: "駅員：どちらまでですか？", npcRomaji: "Ekiin: Dochira made desu ka?", choices: ["東京駅までお願いします。", "犬が好きです。", "寒いです。"], choicesRomaji: ["Toukyou-eki made onegaishimasu.", "Inu ga suki desu.", "Samui desu."], answer: 0, hint: "Say your destination, Tokyo station." },
      { npc: "駅員：片道ですか、往復ですか？", npcRomaji: "Ekiin: Katamichi desu ka, ouhuku desu ka?", choices: ["往復でお願いします。", "面白いです。", "食べません。"], choicesRomaji: ["Ouhuku de onegaishimasu.", "Omoshiroi desu.", "Tabemasen."], answer: 0, hint: "Say round trip please." },
      { npc: "駅員：座席の指定はしますか？", npcRomaji: "Ekiin: Zaseki no shitei wa shimasu ka?", choices: ["はい、窓側をお願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Hai, madogawa o onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Ask for a window seat." },
      { npc: "駅員：かしこまりました。三千円になります。", npcRomaji: "Ekiin: Kashikomarimashita. Sanzen'en ni narimasu.", choices: ["はい、どうぞ。", "いいえ、違います。", "雨です。"], choicesRomaji: ["Hai, douzo.", "Iie, chigaimasu.", "Ame desu."], answer: 0, hint: "Hand over the money." },
      { npc: "駅員：こちらがチケットです、良いご旅行を。", npcRomaji: "Ekiin: Kochira ga chiketto desu, ii goryokou o.", choices: ["ありがとうございます！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank the station clerk." },
    ]},
  { title: "Asking a coworker for help with a task", situation: "You need help finishing a report at work.",
    turns: [
      { npc: "同僚：どうしたの？", npcRomaji: "Douryou: Dou shita no?", choices: ["この仕事を手伝ってくれますか。", "料理が好きです。", "駅に行きます。"], choicesRomaji: ["Kono shigoto o tetsudatte kuremasu ka.", "Ryouri ga suki desu.", "Eki ni ikimasu."], answer: 0, hint: "Ask them to help with this task." },
      { npc: "同僚：いいよ、何をすればいい？", npcRomaji: "Douryou: Ii yo, nani o sureba ii?", choices: ["このデータを確認してください。", "映画を見ます。", "雨です。"], choicesRomaji: ["Kono deeta o kakunin shite kudasai.", "Eiga o mimasu.", "Ame desu."], answer: 0, hint: "Ask them to check this data." },
      { npc: "同僚：わかった、いつまでに終わればいい？", npcRomaji: "Douryou: Wakatta, itsu made ni owareba ii?", choices: ["今日中にお願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Kyoujuu ni onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say by the end of today." },
      { npc: "同僚：了解、すぐやるね。", npcRomaji: "Douryou: Ryoukai, sugu yaru ne.", choices: ["本当にありがとう、助かります。", "いいえ、違います。", "寒いです。"], choicesRomaji: ["Hontou ni arigatou, tasukarimasu.", "Iie, chigaimasu.", "Samui desu."], answer: 0, hint: "Thank them sincerely." },
      { npc: "同僚：終わったよ、確認してみて。", npcRomaji: "Douryou: Owatta yo, kakunin shite mite.", choices: ["確認します、ありがとう！", "さようなら。", "食べません。"], choicesRomaji: ["Kakunin shimasu, arigatou!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say you'll check it, thanks." },
    ]},
  { title: "Declining an invitation politely", situation: "A friend invites you out, but you're busy — you agree to another day instead.",
    turns: [
      { npc: "友達：今夜、飲みに行かない？", npcRomaji: "Tomodachi: Kon'ya, nomi ni ikanai?", choices: ["すみません、今日は忙しいです。", "はい、寒いです。", "魚です。"], choicesRomaji: ["Sumimasen, kyou wa isogashii desu.", "Hai, samui desu.", "Sakana desu."], answer: 0, hint: "Politely say you're busy today." },
      { npc: "友達：じゃあ、また今度ね。", npcRomaji: "Tomodachi: Jaa, mata kondo ne.", choices: ["はい、また今度。", "いいえ、違います。", "食べます。"], choicesRomaji: ["Hai, mata kondo.", "Iie, chigaimasu.", "Tabemasu."], answer: 0, hint: "Agree, 'yes, next time.'" },
      { npc: "友達：来週はどう？", npcRomaji: "Tomodachi: Raishuu wa dou?", choices: ["来週なら大丈夫です。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Raishuu nara daijoubu desu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say next week works." },
      { npc: "友達：じゃあ、金曜日の夜はどう？", npcRomaji: "Tomodachi: Jaa, kin'youbi no yoru wa dou?", choices: ["金曜日でお願いします。", "寒いです。", "食べません。"], choicesRomaji: ["Kin'youbi de onegaishimasu.", "Samui desu.", "Tabemasen."], answer: 0, hint: "Confirm Friday works." },
      { npc: "友達：楽しみにしてるね！", npcRomaji: "Tomodachi: Tanoshimi ni shiteru ne!", choices: ["私も楽しみです！", "さようなら。", "映画です。"], choicesRomaji: ["Watashi mo tanoshimi desu!", "Sayounara.", "Eiga desu."], answer: 0, hint: "Say you're looking forward to it too." },
    ]},
  { title: "Asking about allergies at a restaurant", situation: "You need to check ingredients carefully before ordering.",
    turns: [
      { npc: "店員：ご注文はお決まりですか？", npcRomaji: "Ten'in: Gochuumon wa okimari desu ka?", choices: ["これにナッツは入っていますか。", "駅はどこですか。", "元気です。"], choicesRomaji: ["Kore ni nattsu wa haitte imasu ka.", "Eki wa doko desu ka.", "Genki desu."], answer: 0, hint: "Ask if the dish has nuts." },
      { npc: "店員：いいえ、入っていません。", npcRomaji: "Ten'in: Iie, haitte imasen.", choices: ["良かった、これをください。", "違います。", "音楽が好きです。"], choicesRomaji: ["Yokatta, kore o kudasai.", "Chigaimasu.", "Ongaku ga suki desu."], answer: 0, hint: "Say 'great, I'll have this.'" },
      { npc: "店員：他にアレルギーはありますか？", npcRomaji: "Ten'in: Hoka ni arerugii wa arimasu ka?", choices: ["卵アレルギーがあります。", "駅です。", "寒いです。"], choicesRomaji: ["Tamago arerugii ga arimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say you have an egg allergy." },
      { npc: "店員：わかりました、確認してきますね。", npcRomaji: "Ten'in: Wakarimashita, kakunin shite kimasu ne.", choices: ["お願いします。", "食べません。", "雨です。"], choicesRomaji: ["Onegaishimasu.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Say please (go ahead and check)." },
      { npc: "店員：大丈夫でした、卵は使っていません。", npcRomaji: "Ten'in: Daijoubu deshita, tamago wa tsukatte imasen.", choices: ["安心しました、ありがとう。", "さようなら。", "音楽です。"], choicesRomaji: ["Anshin shimashita, arigatou.", "Sayounara.", "Ongaku desu."], answer: 0, hint: "Say that's a relief, thanks." },
    ]},
  { title: "Asking a librarian for a book", situation: "You're looking for a specific book, then sign up for a library card.",
    turns: [
      { npc: "司書：何をお探しですか？", npcRomaji: "Shisho: Nani o osagashi desu ka?", choices: ["この本を探しています。", "映画が好きです。", "寒いです。"], choicesRomaji: ["Kono hon o sagashite imasu.", "Eiga ga suki desu.", "Samui desu."], answer: 0, hint: "Say you're looking for this book." },
      { npc: "司書：三階にありますよ。", npcRomaji: "Shisho: Sangai ni arimasu yo.", choices: ["ありがとうございます。", "いいえ、違います。", "食べません。"], choicesRomaji: ["Arigatou gozaimasu.", "Iie, chigaimasu.", "Tabemasen."], answer: 0, hint: "Thank the librarian." },
      { npc: "司書：他に何かお手伝いできますか？", npcRomaji: "Shisho: Hoka ni nanika otetsudai dekimasu ka?", choices: ["貸出カードを作りたいです。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Kashidashi kaado o tsukuritai desu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say you'd like to make a library card." },
      { npc: "司書：身分証明書はありますか？", npcRomaji: "Shisho: Mibun shoumeisho wa arimasu ka?", choices: ["はい、あります。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Hai, arimasu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say yes, you have ID." },
      { npc: "司書：これでカードができました。", npcRomaji: "Shisho: Kore de kaado ga dekimashita.", choices: ["ありがとうございます、助かりました。", "さようなら。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu, tasukarimashita.", "Sayounara.", "Samui desu."], answer: 0, hint: "Thank them, that helped." },
    ]},
  { title: "Asking a friend about their weekend", situation: "Catching up with a friend about the weekend and a movie they saw.",
    turns: [
      { npc: "友達：週末、何をした？", npcRomaji: "Tomodachi: Shuumatsu, nani o shita?", choices: ["映画を見ました。", "駅です。", "料理が嫌いです。"], choicesRomaji: ["Eiga o mimashita.", "Eki desu.", "Ryouri ga kirai desu."], answer: 0, hint: "Say you watched a movie." },
      { npc: "友達：楽しかった？", npcRomaji: "Tomodachi: Tanoshikatta?", choices: ["はい、とても楽しかったです。", "いいえ、寒いです。", "食べます。"], choicesRomaji: ["Hai, totemo tanoshikatta desu.", "Iie, samui desu.", "Tabemasu."], answer: 0, hint: "Say yes, it was very fun." },
      { npc: "友達：何の映画を見たの？", npcRomaji: "Tomodachi: Nan no eiga o mita no?", choices: ["アニメ映画を見ました。", "駅です。", "音楽です。"], choicesRomaji: ["Anime eiga o mimashita.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say you watched an anime movie." },
      { npc: "友達：面白そう！今度私も見てみる。", npcRomaji: "Tomodachi: Omoshirosou! Kondo watashi mo mite miru.", choices: ["ぜひ見てください。", "いいえ、違います。", "寒いです。"], choicesRomaji: ["Zehi mite kudasai.", "Iie, chigaimasu.", "Samui desu."], answer: 0, hint: "Say please do watch it." },
      { npc: "友達：ありがとう、教えてくれて。", npcRomaji: "Tomodachi: Arigatou, oshiete kurete.", choices: ["どういたしまして。", "さようなら。", "食べません。"], choicesRomaji: ["Dou itashimashite.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say you're welcome." },
    ]},
  { title: "Calling in sick to work", situation: "You need to call your manager, explain you're sick, and rest up.",
    turns: [
      { npc: "上司：もしもし、どうしましたか？", npcRomaji: "Joushi: Moshi moshi, dou shimashita ka?", choices: ["すみません、今日は休みます。", "映画が好きです。", "駅にいます。"], choicesRomaji: ["Sumimasen, kyou wa yasumimasu.", "Eiga ga suki desu.", "Eki ni imasu."], answer: 0, hint: "Say you're taking the day off." },
      { npc: "上司：わかりました、お大事に。", npcRomaji: "Joushi: Wakarimashita, odaiji ni.", choices: ["ありがとうございます。", "いいえ、違います。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu.", "Iie, chigaimasu.", "Ongaku desu."], answer: 0, hint: "Thank your boss." },
      { npc: "上司：体調はどうですか？", npcRomaji: "Joushi: Taichou wa dou desu ka?", choices: ["熱があります。", "駅です。", "寒いです。"], choicesRomaji: ["Netsu ga arimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say you have a fever." },
      { npc: "上司：ゆっくり休んでくださいね。", npcRomaji: "Joushi: Yukkuri yasunde kudasai ne.", choices: ["はい、そうします。", "食べません。", "雨です。"], choicesRomaji: ["Hai, sou shimasu.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Say yes, you will." },
      { npc: "上司：また明日連絡してくださいね。", npcRomaji: "Joushi: Mata ashita renraku shite kudasai ne.", choices: ["わかりました、失礼します。", "さようなら。", "音楽が好きです。"], choicesRomaji: ["Wakarimashita, shitsurei shimasu.", "Sayounara.", "Ongaku ga suki desu."], answer: 0, hint: "Say understood, and sign off politely." },
    ]},
  { title: "Negotiating a price at a market", situation: "You want a small discount on souvenirs and end up buying two items.",
    turns: [
      { npc: "店主：これは千円です。", npcRomaji: "Tenshu: Kore wa sen'en desu.", choices: ["少し安くなりませんか。", "音楽が好きです。", "駅に行きます。"], choicesRomaji: ["Sukoshi yasuku narimasen ka.", "Ongaku ga suki desu.", "Eki ni ikimasu."], answer: 0, hint: "Ask if it can be a bit cheaper." },
      { npc: "店主：じゃあ、八百円にします。", npcRomaji: "Tenshu: Jaa, happyaku-en ni shimasu.", choices: ["ありがとう、それにします。", "いいえ、違います。", "寒いです。"], choicesRomaji: ["Arigatou, sore ni shimasu.", "Iie, chigaimasu.", "Samui desu."], answer: 0, hint: "Accept the new price." },
      { npc: "店主：他にも見ますか？", npcRomaji: "Tenshu: Hoka ni mo mimasu ka?", choices: ["はい、あちらも見せてください。", "駅です。", "食べません。"], choicesRomaji: ["Hai, achira mo misete kudasai.", "Eki desu.", "Tabemasen."], answer: 0, hint: "Say yes, show me that one too." },
      { npc: "店主：こちらもおすすめですよ。", npcRomaji: "Tenshu: Kochira mo osusume desu yo.", choices: ["きれいですね、これも買います。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Kirei desu ne, kore mo kaimasu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say it's beautiful, you'll buy this too." },
      { npc: "店主：全部で千五百円です。", npcRomaji: "Tenshu: Zenbu de sen gohyaku-en desu.", choices: ["はい、どうぞ。ありがとう。", "さようなら。", "寒いです。"], choicesRomaji: ["Hai, douzo. Arigatou.", "Sayounara.", "Samui desu."], answer: 0, hint: "Hand over the money, thank them." },
    ]},
  { title: "Getting a haircut", situation: "You're at the hair salon getting a fresh cut.",
    turns: [
      { npc: "美容師：今日はどうされますか？", npcRomaji: "Biyoushi: Kyou wa dou saremasu ka?", choices: ["短くしてください。", "食べません。", "駅です。"], choicesRomaji: ["Mijikaku shite kudasai.", "Tabemasen.", "Eki desu."], answer: 0, hint: "Ask them to cut it short." },
      { npc: "美容師：どのくらい短くしますか？", npcRomaji: "Biyoushi: Dono kurai mijikaku shimasu ka?", choices: ["五センチぐらいお願いします。", "音楽です。", "寒いです。"], choicesRomaji: ["Go senchi gurai onegaishimasu.", "Ongaku desu.", "Samui desu."], answer: 0, hint: "Say about 5 centimeters." },
      { npc: "美容師：前髪はどうしますか？", npcRomaji: "Biyoushi: Maegami wa dou shimasu ka?", choices: ["少し切ってください。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Sukoshi kitte kudasai.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Ask for a little off the bangs." },
      { npc: "美容師：シャンプーもしますか？", npcRomaji: "Biyoushi: Shanpuu mo shimasu ka?", choices: ["はい、お願いします。", "駅です。", "食べました。"], choicesRomaji: ["Hai, onegaishimasu.", "Eki desu.", "Tabemashita."], answer: 0, hint: "Say yes please." },
      { npc: "美容師：かゆいところはありませんか？", npcRomaji: "Biyoushi: Kayui tokoro wa arimasen ka?", choices: ["大丈夫です。", "違います。", "音楽が好きです。"], choicesRomaji: ["Daijoubu desu.", "Chigaimasu.", "Ongaku ga suki desu."], answer: 0, hint: "Say you're fine." },
      { npc: "美容師：カットが終わりました、鏡をどうぞ。", npcRomaji: "Biyoushi: Katto ga owarimashita, kagami o douzo.", choices: ["わあ、いいですね！", "さようなら。", "寒いです。"], choicesRomaji: ["Waa, ii desu ne!", "Sayounara.", "Samui desu."], answer: 0, hint: "React happily to the mirror." },
      { npc: "美容師：ワックスをつけますか？", npcRomaji: "Biyoushi: Wakkusu o tsukemasu ka?", choices: ["少しだけお願いします。", "食べません。", "駅です。"], choicesRomaji: ["Sukoshi dake onegaishimasu.", "Tabemasen.", "Eki desu."], answer: 0, hint: "Say just a little please." },
      { npc: "美容師：ありがとうございました、またお越しください。", npcRomaji: "Biyoushi: Arigatou gozaimashita, mata okoshi kudasai.", choices: ["ありがとうございました！", "いいえ、違います。", "音楽です。"], choicesRomaji: ["Arigatou gozaimashita!", "Iie, chigaimasu.", "Ongaku desu."], answer: 0, hint: "Thank them back." },
    ]},
  { title: "Renting a bicycle", situation: "You rent a bike for a few hours and return it later.",
    turns: [
      { npc: "店員：何時間借りますか？", npcRomaji: "Ten'in: Nanjikan karimasu ka?", choices: ["三時間お願いします。", "食べません。", "寒いです。"], choicesRomaji: ["Sanjikan onegaishimasu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say 3 hours please." },
      { npc: "店員：ヘルメットは要りますか？", npcRomaji: "Ten'in: Herumetto wa irimasu ka?", choices: ["はい、お願いします。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Hai, onegaishimasu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say yes please." },
      { npc: "店員：サイズは大丈夫ですか？", npcRomaji: "Ten'in: Saizu wa daijoubu desu ka?", choices: ["はい、ちょうどいいです。", "駅です。", "雨です。"], choicesRomaji: ["Hai, choudo ii desu.", "Eki desu.", "Ame desu."], answer: 0, hint: "Say yes, it's just right." },
      { npc: "店員：鍵はこちらです。", npcRomaji: "Ten'in: Kagi wa kochira desu.", choices: ["ありがとうございます。", "違います。", "食べました。"], choicesRomaji: ["Arigatou gozaimasu.", "Chigaimasu.", "Tabemashita."], answer: 0, hint: "Thank the clerk." },
      { npc: "店員：地図が必要ですか？", npcRomaji: "Ten'in: Chizu ga hitsuyou desu ka?", choices: ["はい、お願いします。", "いいえ、寒いです。", "音楽が好きです。"], choicesRomaji: ["Hai, onegaishimasu.", "Iie, samui desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say yes, you need a map." },
      { npc: "店員：何時までに返しますか？", npcRomaji: "Ten'in: Nanji made ni kaeshimasu ka?", choices: ["五時までに返します。", "駅です。", "食べません。"], choicesRomaji: ["Goji made ni kaeshimasu.", "Eki desu.", "Tabemasen."], answer: 0, hint: "Say you'll return it by 5." },
      { npc: "店員：気をつけて楽しんできてくださいね。", npcRomaji: "Ten'in: Ki o tsukete tanoshinde kite kudasai ne.", choices: ["はい、ありがとうございます！", "さようなら。", "寒いです。"], choicesRomaji: ["Hai, arigatou gozaimasu!", "Sayounara.", "Samui desu."], answer: 0, hint: "Thank them enthusiastically." },
      { npc: "店員：お帰りなさい、楽しかったですか？", npcRomaji: "Ten'in: Okaerinasai, tanoshikatta desu ka?", choices: ["はい、とても楽しかったです。", "いいえ、違います。", "音楽です。"], choicesRomaji: ["Hai, totemo tanoshikatta desu.", "Iie, chigaimasu.", "Ongaku desu."], answer: 0, hint: "Say yes, it was really fun." },
    ]},
  { title: "Reporting a lost item", situation: "You lost your umbrella on the train and follow up with the station.",
    turns: [
      { npc: "駅員：どうしましたか？", npcRomaji: "Ekiin: Dou shimashita ka?", choices: ["傘をなくしました。", "食べたいです。", "駅です。"], choicesRomaji: ["Kasa o nakushimashita.", "Tabetai desu.", "Eki desu."], answer: 0, hint: "Say you lost your umbrella." },
      { npc: "駅員：どこでなくしましたか？", npcRomaji: "Ekiin: Doko de nakushimashita ka?", choices: ["電車の中だと思います。", "音楽です。", "寒いです。"], choicesRomaji: ["Densha no naka da to omoimasu.", "Ongaku desu.", "Samui desu."], answer: 0, hint: "Say you think it was on the train." },
      { npc: "駅員：何色の傘ですか？", npcRomaji: "Ekiin: Naniiro no kasa desu ka?", choices: ["青い傘です。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Aoi kasa desu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say it's a blue umbrella." },
      { npc: "駅員：お名前と電話番号を教えてください。", npcRomaji: "Ekiin: Onamae to denwa bangou o oshiete kudasai.", choices: ["はい、田中です。", "駅です。", "食べません。"], choicesRomaji: ["Hai, Tanaka desu.", "Eki desu.", "Tabemasen."], answer: 0, hint: "Give your name." },
      { npc: "駅員：見つかったらご連絡します。", npcRomaji: "Ekiin: Mitsukattara gorenraku shimasu.", choices: ["ありがとうございます。", "違います。", "音楽が好きです。"], choicesRomaji: ["Arigatou gozaimasu.", "Chigaimasu.", "Ongaku ga suki desu."], answer: 0, hint: "Thank the station staff." },
      { npc: "駅員：もしもし、傘が見つかりました。", npcRomaji: "Ekiin: Moshi moshi, kasa ga mitsukarimashita.", choices: ["本当ですか、良かった！", "さようなら。", "寒いです。"], choicesRomaji: ["Hontou desu ka, yokatta!", "Sayounara.", "Samui desu."], answer: 0, hint: "React happily to the news." },
      { npc: "駅員：明日取りに来られますか？", npcRomaji: "Ekiin: Ashita tori ni koraremasu ka?", choices: ["はい、行きます。", "いいえ、食べません。", "音楽です。"], choicesRomaji: ["Hai, ikimasu.", "Iie, tabemasen.", "Ongaku desu."], answer: 0, hint: "Say yes, you'll come." },
      { npc: "駅員：お待ちしております。", npcRomaji: "Ekiin: Omachi shite orimasu.", choices: ["ありがとうございました！", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimashita!", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank them once more." },
    ]},
  { title: "Asking a pharmacist for medicine advice", situation: "You have a headache and ask the pharmacist for help.",
    turns: [
      { npc: "薬剤師：どうされましたか？", npcRomaji: "Yakuzaishi: Dou saremashita ka?", choices: ["頭が痛いです。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Atama ga itai desu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say you have a headache." },
      { npc: "薬剤師：いつから痛いですか？", npcRomaji: "Yakuzaishi: Itsu kara itai desu ka?", choices: ["今朝からです。", "食べません。", "寒いです。"], choicesRomaji: ["Kesa kara desu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say since this morning." },
      { npc: "薬剤師：熱はありますか？", npcRomaji: "Yakuzaishi: Netsu wa arimasu ka?", choices: ["いいえ、ありません。", "はい、走ります。", "雨です。"], choicesRomaji: ["Iie, arimasen.", "Hai, hashirimasu.", "Ame desu."], answer: 0, hint: "Say no fever." },
      { npc: "薬剤師：この薬をお勧めします。", npcRomaji: "Yakuzaishi: Kono kusuri o osusume shimasu.", choices: ["わかりました、これをください。", "駅です。", "音楽です。"], choicesRomaji: ["Wakarimashita, kore o kudasai.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say okay, I'll take this." },
      { npc: "薬剤師：一日三回飲んでください。", npcRomaji: "Yakuzaishi: Ichinichi sankai nonde kudasai.", choices: ["はい、わかりました。", "いいえ、違います。", "寒いです。"], choicesRomaji: ["Hai, wakarimashita.", "Iie, chigaimasu.", "Samui desu."], answer: 0, hint: "Say understood." },
      { npc: "薬剤師：食後に飲んでくださいね。", npcRomaji: "Yakuzaishi: Shokugo ni nonde kudasai ne.", choices: ["はい、そうします。", "食べません。", "音楽が好きです。"], choicesRomaji: ["Hai, sou shimasu.", "Tabemasen.", "Ongaku ga suki desu."], answer: 0, hint: "Say yes, you will." },
      { npc: "薬剤師：他に何か症状はありますか？", npcRomaji: "Yakuzaishi: Hoka ni nanika shoujou wa arimasu ka?", choices: ["いいえ、それだけです。", "駅です。", "寒いです。"], choicesRomaji: ["Iie, sore dake desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say no, that's all." },
      { npc: "薬剤師：お大事にしてくださいね。", npcRomaji: "Yakuzaishi: Odaiji ni shite kudasai ne.", choices: ["ありがとうございます。", "さようなら。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu.", "Sayounara.", "Ongaku desu."], answer: 0, hint: "Thank the pharmacist." },
    ]},
  { title: "Joining a yoga class", situation: "It's your first yoga class and the instructor guides you through it.",
    turns: [
      { npc: "インストラクター：ヨガは初めてですか？", npcRomaji: "Insutorakutaa: Yoga wa hajimete desu ka?", choices: ["はい、初めてです。", "いいえ、走ります。", "駅です。"], choicesRomaji: ["Hai, hajimete desu.", "Iie, hashirimasu.", "Eki desu."], answer: 0, hint: "Say yes, it's your first time." },
      { npc: "インストラクター：マットはお持ちですか？", npcRomaji: "Insutorakutaa: Matto wa omochi desu ka?", choices: ["いいえ、持っていません。", "はい、食べます。", "音楽です。"], choicesRomaji: ["Iie, motte imasen.", "Hai, tabemasu.", "Ongaku desu."], answer: 0, hint: "Say no, you don't have one." },
      { npc: "インストラクター：こちらのマットをどうぞ。", npcRomaji: "Insutorakutaa: Kochira no matto o douzo.", choices: ["ありがとうございます。", "違います。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Thank the instructor." },
      { npc: "インストラクター：呼吸を意識してくださいね。", npcRomaji: "Insutorakutaa: Kokyuu o ishiki shite kudasai ne.", choices: ["はい、わかりました。", "食べません。", "駅です。"], choicesRomaji: ["Hai, wakarimashita.", "Tabemasen.", "Eki desu."], answer: 0, hint: "Say understood." },
      { npc: "インストラクター：痛かったら教えてくださいね。", npcRomaji: "Insutorakutaa: Itakattara oshiete kudasai ne.", choices: ["はい、教えます。", "いいえ、走ります。", "音楽が好きです。"], choicesRomaji: ["Hai, oshiemasu.", "Iie, hashirimasu.", "Ongaku ga suki desu."], answer: 0, hint: "Say yes, you will let them know." },
      { npc: "インストラクター：とても上手ですね！", npcRomaji: "Insutorakutaa: Totemo jouzu desu ne!", choices: ["ありがとうございます、嬉しいです。", "さようなら。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu, ureshii desu.", "Sayounara.", "Samui desu."], answer: 0, hint: "Thank them, say you're happy." },
      { npc: "インストラクター：最後にリラックスしましょう。", npcRomaji: "Insutorakutaa: Saigo ni rirakkusu shimashou.", choices: ["はい、リラックスします。", "食べません。", "駅です。"], choicesRomaji: ["Hai, rirakkusu shimasu.", "Tabemasen.", "Eki desu."], answer: 0, hint: "Agree to relax." },
      { npc: "インストラクター：お疲れ様でした！", npcRomaji: "Insutorakutaa: Otsukaresama deshita!", choices: ["ありがとうございました！", "いいえ、違います。", "音楽です。"], choicesRomaji: ["Arigatou gozaimashita!", "Iie, chigaimasu.", "Ongaku desu."], answer: 0, hint: "Thank the instructor for the class." },
    ]},
  { title: "Ordering coffee at a cafe", situation: "You order an iced coffee and a cake to go with it.",
    turns: [
      { npc: "店員：ご注文はお決まりですか？", npcRomaji: "Ten'in: Gochuumon wa okimari desu ka?", choices: ["コーヒーをください。", "駅です。", "寒いです。"], choicesRomaji: ["Koohii o kudasai.", "Eki desu.", "Samui desu."], answer: 0, hint: "Order a coffee." },
      { npc: "店員：サイズはいかがしますか？", npcRomaji: "Ten'in: Saizu wa ikaga shimasu ka?", choices: ["Mサイズでお願いします。", "音楽です。", "食べません。"], choicesRomaji: ["Emu saizu de onegaishimasu.", "Ongaku desu.", "Tabemasen."], answer: 0, hint: "Ask for a medium size." },
      { npc: "店員：ホットですか、アイスですか？", npcRomaji: "Ten'in: Hotto desu ka, aisu desu ka?", choices: ["アイスでお願いします。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Aisu de onegaishimasu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Ask for iced." },
      { npc: "店員：お砂糖とミルクは要りますか？", npcRomaji: "Ten'in: Osatou to miruku wa irimasu ka?", choices: ["ミルクだけお願いします。", "駅です。", "寒いです。"], choicesRomaji: ["Miruku dake onegaishimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say just milk please." },
      { npc: "店員：他にご注文はありますか？", npcRomaji: "Ten'in: Hoka ni gochuumon wa arimasu ka?", choices: ["ケーキも一つください。", "食べません。", "音楽が好きです。"], choicesRomaji: ["Keeki mo hitotsu kudasai.", "Tabemasen.", "Ongaku ga suki desu."], answer: 0, hint: "Add one cake to your order." },
      { npc: "店員：店内でお召し上がりですか？", npcRomaji: "Ten'in: Tennai de omeshiagari desu ka?", choices: ["はい、ここで食べます。", "いいえ、違います。", "寒いです。"], choicesRomaji: ["Hai, koko de tabemasu.", "Iie, chigaimasu.", "Samui desu."], answer: 0, hint: "Say you'll eat in." },
      { npc: "店員：五百円になります。", npcRomaji: "Ten'in: Gohyaku-en ni narimasu.", choices: ["はい、どうぞ。", "駅です。", "音楽です。"], choicesRomaji: ["Hai, douzo.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Hand over the money." },
      { npc: "店員：お待たせしました、どうぞ。", npcRomaji: "Ten'in: Omatase shimashita, douzo.", choices: ["ありがとうございます！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank the barista." },
    ]},
  { title: "Asking a taxi driver to a destination", situation: "You take a taxi to the airport and pay at the end.",
    turns: [
      { npc: "運転手：どちらまでですか？", npcRomaji: "Untenshu: Dochira made desu ka?", choices: ["空港までお願いします。", "駅です。", "寒いです。"], choicesRomaji: ["Kuukou made onegaishimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say to the airport please." },
      { npc: "運転手：急いでいますか？", npcRomaji: "Untenshu: Isoide imasu ka?", choices: ["はい、少し急いでいます。", "いいえ、食べません。", "音楽です。"], choicesRomaji: ["Hai, sukoshi isoide imasu.", "Iie, tabemasen.", "Ongaku desu."], answer: 0, hint: "Say yes, a bit in a hurry." },
      { npc: "運転手：高速道路を使いますか？", npcRomaji: "Untenshu: Kousoku douro o tsukaimasu ka?", choices: ["はい、お願いします。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Hai, onegaishimasu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say yes, please use the highway." },
      { npc: "運転手：荷物はトランクに入れますか？", npcRomaji: "Untenshu: Nimotsu wa toranku ni iremasu ka?", choices: ["はい、お願いします。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, onegaishimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say yes, please put it in the trunk." },
      { npc: "運転手：エアコンの温度は大丈夫ですか？", npcRomaji: "Untenshu: Eakon no ondo wa daijoubu desu ka?", choices: ["はい、大丈夫です。", "いいえ、違います。", "音楽が好きです。"], choicesRomaji: ["Hai, daijoubu desu.", "Iie, chigaimasu.", "Ongaku ga suki desu."], answer: 0, hint: "Say yes, it's fine." },
      { npc: "運転手：もうすぐ着きますよ。", npcRomaji: "Untenshu: Mou sugu tsukimasu yo.", choices: ["ありがとうございます。", "食べません。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Thank the driver." },
      { npc: "運転手：到着しました、三千円です。", npcRomaji: "Untenshu: Touchaku shimashita, sanzen'en desu.", choices: ["はい、どうぞ。", "駅です。", "音楽です。"], choicesRomaji: ["Hai, douzo.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Pay the fare." },
      { npc: "運転手：ありがとうございました、良い旅を。", npcRomaji: "Untenshu: Arigatou gozaimashita, ii tabi o.", choices: ["ありがとうございました！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimashita!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank the driver back." },
    ]},
  { title: "Complaining about noisy neighbors", situation: "You politely tell your neighbor about the noise, and follow up later.",
    turns: [
      { npc: "隣人：すみません、うるさかったですか？", npcRomaji: "Rinjin: Sumimasen, urusakatta desu ka?", choices: ["はい、少しうるさかったです。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Hai, sukoshi urusakatta desu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say yes, it was a bit noisy." },
      { npc: "隣人：申し訳ありません、気をつけます。", npcRomaji: "Rinjin: Moushiwake arimasen, ki o tsukemasu.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank the neighbor." },
      { npc: "隣人：夜遅くまでうるさかったですか？", npcRomaji: "Rinjin: Yoru osoku made urusakatta desu ka?", choices: ["はい、十時ごろまでです。", "いいえ、食べません。", "雨です。"], choicesRomaji: ["Hai, juuji goro made desu.", "Iie, tabemasen.", "Ame desu."], answer: 0, hint: "Say yes, until about 10." },
      { npc: "隣人：今度から音楽の音量を下げます。", npcRomaji: "Rinjin: Kondo kara ongaku no onryou o sagemasu.", choices: ["助かります、ありがとう。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Tasukarimasu, arigatou.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say that helps, thank you." },
      { npc: "隣人：他に何か困っていることはありますか？", npcRomaji: "Rinjin: Hoka ni nanika komatte iru koto wa arimasu ka?", choices: ["いいえ、それだけです。", "はい、走ります。", "寒いです。"], choicesRomaji: ["Iie, sore dake desu.", "Hai, hashirimasu.", "Samui desu."], answer: 0, hint: "Say no, that's all." },
      { npc: "隣人：これからもよろしくお願いします。", npcRomaji: "Rinjin: Korekara mo yoroshiku onegaishimasu.", choices: ["こちらこそ、よろしくお願いします。", "さようなら。", "食べません。"], choicesRomaji: ["Kochira koso, yoroshiku onegaishimasu.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say likewise, thank you." },
      { npc: "隣人：この間はすみませんでした。", npcRomaji: "Rinjin: Kono aida wa sumimasen deshita.", choices: ["いいえ、気にしないでください。", "駅です。", "音楽です。"], choicesRomaji: ["Iie, ki ni shinaide kudasai.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say don't worry about it." },
      { npc: "隣人：最近は静かになりましたね。", npcRomaji: "Rinjin: Saikin wa shizuka ni narimashita ne.", choices: ["はい、ありがとうございます。", "いいえ、違います。", "寒いです。"], choicesRomaji: ["Hai, arigatou gozaimasu.", "Iie, chigaimasu.", "Samui desu."], answer: 0, hint: "Agree and thank them." },
    ]},
  { title: "Signing up for a gym membership", situation: "You register as a new gym member and talk goals with staff.",
    turns: [
      { npc: "スタッフ：会員登録は初めてですか？", npcRomaji: "Sutaffu: Kaiin touroku wa hajimete desu ka?", choices: ["はい、初めてです。", "いいえ、走ります。", "駅です。"], choicesRomaji: ["Hai, hajimete desu.", "Iie, hashirimasu.", "Eki desu."], answer: 0, hint: "Say yes, it's your first time." },
      { npc: "スタッフ：どのプランにしますか？", npcRomaji: "Sutaffu: Dono puran ni shimasu ka?", choices: ["月額プランでお願いします。", "食べません。", "音楽です。"], choicesRomaji: ["Getsugaku puran de onegaishimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Choose the monthly plan." },
      { npc: "スタッフ：身分証明書はありますか？", npcRomaji: "Sutaffu: Mibun shoumeisho wa arimasu ka?", choices: ["はい、あります。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Hai, arimasu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say yes, you have ID." },
      { npc: "スタッフ：ロッカーの鍵はこちらです。", npcRomaji: "Sutaffu: Rokkaa no kagi wa kochira desu.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank the staff." },
      { npc: "スタッフ：トレーナーと相談しますか？", npcRomaji: "Sutaffu: Toreenaa to soudan shimasu ka?", choices: ["はい、お願いします。", "いいえ、食べません。", "音楽が好きです。"], choicesRomaji: ["Hai, onegaishimasu.", "Iie, tabemasen.", "Ongaku ga suki desu."], answer: 0, hint: "Say yes, please." },
      { npc: "スタッフ：目標は何ですか？", npcRomaji: "Sutaffu: Mokuhyou wa nan desu ka?", choices: ["体重を減らしたいです。", "駅です。", "寒いです。"], choicesRomaji: ["Taijuu o herashitai desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say you want to lose weight." },
      { npc: "スタッフ：週に何回来られますか？", npcRomaji: "Sutaffu: Shuu ni nankai koraremasu ka?", choices: ["週に三回来られます。", "食べません。", "音楽です。"], choicesRomaji: ["Shuu ni sankai koraremasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say you can come 3 times a week." },
      { npc: "スタッフ：頑張りましょう！", npcRomaji: "Sutaffu: Ganbarimashou!", choices: ["はい、頑張ります！", "さようなら。", "寒いです。"], choicesRomaji: ["Hai, ganbarimasu!", "Sayounara.", "Samui desu."], answer: 0, hint: "Agree, let's do our best!" },
    ]},
  { title: "Asking to borrow a pen in class", situation: "You forgot your pen and borrow one from a classmate.",
    turns: [
      { npc: "クラスメート：どうしたの？", npcRomaji: "Kurasumeeto: Dou shita no?", choices: ["ペンを忘れました。", "駅です。", "音楽です。"], choicesRomaji: ["Pen o wasuremashita.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say you forgot your pen." },
      { npc: "クラスメート：これを使っていいよ。", npcRomaji: "Kurasumeeto: Kore o tsukatte ii yo.", choices: ["ありがとう、助かる。", "いいえ、走ります。", "寒いです。"], choicesRomaji: ["Arigatou, tasukaru.", "Iie, hashirimasu.", "Samui desu."], answer: 0, hint: "Say thanks, that helps." },
      { npc: "クラスメート：紙も要る？", npcRomaji: "Kurasumeeto: Kami mo iru?", choices: ["うん、一枚お願い。", "食べません。", "雨です。"], choicesRomaji: ["Un, ichimai onegai.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Say yeah, one sheet please." },
      { npc: "クラスメート：はい、どうぞ。", npcRomaji: "Kurasumeeto: Hai, douzo.", choices: ["本当にありがとう。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Hontou ni arigatou.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Thank them sincerely." },
      { npc: "クラスメート：授業終わったら返してね。", npcRomaji: "Kurasumeeto: Jugyou owattara kaeshite ne.", choices: ["うん、わかった。", "いいえ、違います。", "寒いです。"], choicesRomaji: ["Un, wakatta.", "Iie, chigaimasu.", "Samui desu."], answer: 0, hint: "Say yeah, got it." },
      { npc: "クラスメート：ペン、大丈夫だった？", npcRomaji: "Kurasumeeto: Pen, daijoubu datta?", choices: ["うん、ありがとう、助かった。", "さようなら。", "食べません。"], choicesRomaji: ["Un, arigatou, tasukatta.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say yeah, thanks, that helped." },
      { npc: "クラスメート：また忘れたら言ってね。", npcRomaji: "Kurasumeeto: Mata wasuretara itte ne.", choices: ["うん、ありがとう。", "駅です。", "音楽です。"], choicesRomaji: ["Un, arigatou.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say yeah, thanks." },
      { npc: "クラスメート：いつでもいいよ。", npcRomaji: "Kurasumeeto: Itsudemo ii yo.", choices: ["本当に助かるよ、ありがとう！", "いいえ、違います。", "寒いです。"], choicesRomaji: ["Hontou ni tasukaru yo, arigatou!", "Iie, chigaimasu.", "Samui desu."], answer: 0, hint: "Say that really helps, thanks!" },
    ]},
  { title: "Booking a table at a restaurant", situation: "You call a restaurant to reserve a table for the weekend.",
    turns: [
      { npc: "店員：お電話ありがとうございます、〇〇レストランです。", npcRomaji: "Ten'in: Odenwa arigatou gozaimasu, maru-maru resutoran desu.", choices: ["予約をしたいです。", "食べません。", "駅です。"], choicesRomaji: ["Yoyaku o shitai desu.", "Tabemasen.", "Eki desu."], answer: 0, hint: "Say you'd like to make a reservation." },
      { npc: "店員：何名様ですか？", npcRomaji: "Ten'in: Nanmeisama desu ka?", choices: ["四名でお願いします。", "音楽です。", "寒いです。"], choicesRomaji: ["Yonmei de onegaishimasu.", "Ongaku desu.", "Samui desu."], answer: 0, hint: "Say 4 people please." },
      { npc: "店員：ご希望の日時は？", npcRomaji: "Ten'in: Gokibou no nichiji wa?", choices: ["今週の土曜日の夜七時でお願いします。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Konshuu no doyoubi no yoru shichiji de onegaishimasu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say Saturday this week at 7pm." },
      { npc: "店員：お名前を教えてください。", npcRomaji: "Ten'in: Onamae o oshiete kudasai.", choices: ["田中と申します。", "駅です。", "食べました。"], choicesRomaji: ["Tanaka to moushimasu.", "Eki desu.", "Tabemashita."], answer: 0, hint: "Give your name." },
      { npc: "店員：お電話番号もお願いします。", npcRomaji: "Ten'in: Odenwa bangou mo onegaishimasu.", choices: ["はい、090から始まります。", "違います。", "音楽が好きです。"], choicesRomaji: ["Hai, zero-kyuu-zero kara hajimarimasu.", "Chigaimasu.", "Ongaku ga suki desu."], answer: 0, hint: "Give your phone number." },
      { npc: "店員：かしこまりました、ご予約承りました。", npcRomaji: "Ten'in: Kashikomarimashita, goyoyaku uketamawarimashita.", choices: ["ありがとうございます。", "さようなら。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Sayounara.", "Samui desu."], answer: 0, hint: "Thank the staff." },
      { npc: "店員：アレルギーなどありますか？", npcRomaji: "Ten'in: Arerugii nado arimasu ka?", choices: ["特にありません。", "食べません。", "駅です。"], choicesRomaji: ["Tokuni arimasen.", "Tabemasen.", "Eki desu."], answer: 0, hint: "Say none in particular." },
      { npc: "店員：では土曜日にお待ちしております。", npcRomaji: "Ten'in: Dewa doyoubi ni omachi shite orimasu.", choices: ["よろしくお願いします。", "いいえ、違います。", "音楽です。"], choicesRomaji: ["Yoroshiku onegaishimasu.", "Iie, chigaimasu.", "Ongaku desu."], answer: 0, hint: "Say thank you, see you then." },
    ]},
  { title: "Picking up a package at the post office", situation: "You collect a package using a delivery notice slip.",
    turns: [
      { npc: "局員：お荷物のお受け取りですか？", npcRomaji: "Kyokuin: Onimotsu no ouketori desu ka?", choices: ["はい、そうです。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, sou desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say yes, that's right." },
      { npc: "局員：不在票はお持ちですか？", npcRomaji: "Kyokuin: Fuzaihyou wa omochi desu ka?", choices: ["はい、これです。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Hai, kore desu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say yes, here it is." },
      { npc: "局員：身分証明書を見せてください。", npcRomaji: "Kyokuin: Mibun shoumeisho o misete kudasai.", choices: ["はい、どうぞ。", "食べません。", "雨です。"], choicesRomaji: ["Hai, douzo.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Hand over your ID." },
      { npc: "局員：こちらにサインをお願いします。", npcRomaji: "Kyokuin: Kochira ni sain o onegaishimasu.", choices: ["わかりました。", "駅です。", "寒いです。"], choicesRomaji: ["Wakarimashita.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say understood." },
      { npc: "局員：こちらがお荷物です。", npcRomaji: "Kyokuin: Kochira ga onimotsu desu.", choices: ["ありがとうございます。", "違います。", "音楽が好きです。"], choicesRomaji: ["Arigatou gozaimasu.", "Chigaimasu.", "Ongaku ga suki desu."], answer: 0, hint: "Thank the postal worker." },
      { npc: "局員：重いので気をつけてくださいね。", npcRomaji: "Kyokuin: Omoi node ki o tsukete kudasai ne.", choices: ["はい、気をつけます。", "食べません。", "寒いです。"], choicesRomaji: ["Hai, ki o tsukemasu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say yes, you'll be careful." },
      { npc: "局員：他に何かご用件はありますか？", npcRomaji: "Kyokuin: Hoka ni nanika goyouken wa arimasu ka?", choices: ["いいえ、大丈夫です。", "駅です。", "音楽です。"], choicesRomaji: ["Iie, daijoubu desu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say no, that's all." },
      { npc: "局員：ありがとうございました。", npcRomaji: "Kyokuin: Arigatou gozaimashita.", choices: ["ありがとうございました！", "さようなら。", "寒いです。"], choicesRomaji: ["Arigatou gozaimashita!", "Sayounara.", "Samui desu."], answer: 0, hint: "Thank them back." },
    ]},
  { title: "Renting an apartment", situation: "You visit a real estate agent to find and sign for a new apartment.",
    turns: [
      { npc: "業者：どんなお部屋をお探しですか？", npcRomaji: "Gyousha: Donna oheya o osagashi desu ka?", choices: ["駅から近い部屋がいいです。", "食べません。", "音楽です。"], choicesRomaji: ["Eki kara chikai heya ga ii desu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say you want a room near the station." },
      { npc: "業者：ご予算はどのくらいですか？", npcRomaji: "Gyousha: Goyosan wa dono kurai desu ka?", choices: ["八万円ぐらいです。", "駅です。", "寒いです。"], choicesRomaji: ["Hachiman'en gurai desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say about 80,000 yen." },
      { npc: "業者：この部屋はいかがですか？", npcRomaji: "Gyousha: Kono heya wa ikaga desu ka?", choices: ["見てみたいです。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Mite mitai desu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say you'd like to see it." },
      { npc: "業者：こちらがキッチンです。", npcRomaji: "Gyousha: Kochira ga kicchin desu.", choices: ["広くていいですね。", "食べました。", "音楽が好きです。"], choicesRomaji: ["Hiroukute ii desu ne.", "Tabemashita.", "Ongaku ga suki desu."], answer: 0, hint: "Say it's spacious and nice." },
      { npc: "業者：ペットは飼えますよ。", npcRomaji: "Gyousha: Petto wa kaemasu yo.", choices: ["それはうれしいです。", "駅です。", "寒いです。"], choicesRomaji: ["Sore wa ureshii desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say that's great news." },
      { npc: "業者：契約はどうされますか？", npcRomaji: "Gyousha: Keiyaku wa dou saremasu ka?", choices: ["この部屋にします。", "違います。", "食べません。"], choicesRomaji: ["Kono heya ni shimasu.", "Chigaimasu.", "Tabemasen."], answer: 0, hint: "Say you'll take this room." },
      { npc: "業者：初期費用について説明します。", npcRomaji: "Gyousha: Shoki hiyou ni tsuite setsumei shimasu.", choices: ["はい、お願いします。", "さようなら。", "音楽です。"], choicesRomaji: ["Hai, onegaishimasu.", "Sayounara.", "Ongaku desu."], answer: 0, hint: "Say yes, please explain." },
      { npc: "業者：ご契約ありがとうございます。", npcRomaji: "Gyousha: Gokeiyaku arigatou gozaimasu.", choices: ["こちらこそ、ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Kochira koso, arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say thank you back." },
    ]},
  { title: "Asking a teacher for extra help after class", situation: "You stay after class to ask about a homework problem.",
    turns: [
      { npc: "先生：何か質問がありますか？", npcRomaji: "Sensei: Nanika shitsumon ga arimasu ka?", choices: ["はい、宿題について質問があります。", "駅です。", "音楽です。"], choicesRomaji: ["Hai, shukudai ni tsuite shitsumon ga arimasu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say you have a question about homework." },
      { npc: "先生：どの問題がわかりませんか？", npcRomaji: "Sensei: Dono mondai ga wakarimasen ka?", choices: ["三番の問題がわかりません。", "食べません。", "寒いです。"], choicesRomaji: ["Sanban no mondai ga wakarimasen.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say you don't understand problem 3." },
      { npc: "先生：一緒に見てみましょう。", npcRomaji: "Sensei: Issho ni mite mimashou.", choices: ["はい、お願いします。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Hai, onegaishimasu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say yes, please." },
      { npc: "先生：ここがポイントです。", npcRomaji: "Sensei: Koko ga pointo desu.", choices: ["あ、わかりました！", "駅です。", "音楽が好きです。"], choicesRomaji: ["A, wakarimashita!", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say 'oh, I get it!'" },
      { npc: "先生：他にもわからないところはありますか？", npcRomaji: "Sensei: Hoka ni mo wakaranai tokoro wa arimasu ka?", choices: ["いいえ、大丈夫です。", "食べません。", "寒いです。"], choicesRomaji: ["Iie, daijoubu desu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say no, you're okay." },
      { npc: "先生：よく頑張りましたね。", npcRomaji: "Sensei: Yoku ganbarimashita ne.", choices: ["ありがとうございます。", "違います。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu.", "Chigaimasu.", "Ongaku desu."], answer: 0, hint: "Thank the teacher." },
      { npc: "先生：明日も質問があれば聞いてくださいね。", npcRomaji: "Sensei: Ashita mo shitsumon ga areba kiite kudasai ne.", choices: ["はい、そうします。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, sou shimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say yes, you will." },
      { npc: "先生：では、また明日。", npcRomaji: "Sensei: Dewa, mata ashita.", choices: ["はい、また明日。", "さようなら、走ります。", "食べません。"], choicesRomaji: ["Hai, mata ashita.", "Sayounara, hashirimasu.", "Tabemasen."], answer: 0, hint: "Say see you tomorrow." },
    ]},
  { title: "Getting a passport photo taken", situation: "You get your official photo taken at a photo studio.",
    turns: [
      { npc: "店員：写真のサイズはこちらでいいですか？", npcRomaji: "Ten'in: Shashin no saizu wa kochira de ii desu ka?", choices: ["はい、それでお願いします。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, sore de onegaishimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say yes, that's fine." },
      { npc: "店員：眼鏡は外してください。", npcRomaji: "Ten'in: Megane wa hazushite kudasai.", choices: ["はい、わかりました。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Hai, wakarimashita.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say understood." },
      { npc: "店員：まっすぐ前を見てください。", npcRomaji: "Ten'in: Massugu mae o mite kudasai.", choices: ["はい。", "食べません。", "雨です。"], choicesRomaji: ["Hai.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Say yes." },
      { npc: "店員：もう一枚撮りますね。", npcRomaji: "Ten'in: Mou ichimai torimasu ne.", choices: ["お願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say please." },
      { npc: "店員：いい写真が撮れました。", npcRomaji: "Ten'in: Ii shashin ga toremashita.", choices: ["良かったです。", "違います。", "寒いです。"], choicesRomaji: ["Yokatta desu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say that's great." },
      { npc: "店員：仕上がりは十分後です。", npcRomaji: "Ten'in: Shiagari wa juppun go desu.", choices: ["わかりました、待ちます。", "食べません。", "音楽です。"], choicesRomaji: ["Wakarimashita, machimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say understood, you'll wait." },
      { npc: "店員：お待たせしました、こちらです。", npcRomaji: "Ten'in: Omatase shimashita, kochira desu.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank the clerk." },
      { npc: "店員：パスポート申請、頑張ってくださいね。", npcRomaji: "Ten'in: Pasupooto shinsei, ganbatte kudasai ne.", choices: ["ありがとうございます！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank them for the encouragement." },
    ]},
  { title: "Asking a mechanic about car trouble", situation: "Your car is making a strange noise, so you take it to a mechanic.",
    turns: [
      { npc: "整備士：どうされましたか？", npcRomaji: "Seibishi: Dou saremashita ka?", choices: ["変な音がします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Hen na oto ga shimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say there's a strange noise." },
      { npc: "整備士：いつからですか？", npcRomaji: "Seibishi: Itsu kara desu ka?", choices: ["昨日からです。", "食べません。", "寒いです。"], choicesRomaji: ["Kinou kara desu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say since yesterday." },
      { npc: "整備士：ちょっと見てみますね。", npcRomaji: "Seibishi: Chotto mite mimasu ne.", choices: ["お願いします。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Onegaishimasu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say please (go ahead)." },
      { npc: "整備士：ブレーキが原因かもしれません。", npcRomaji: "Seibishi: Bureeki ga gen'in kamoshiremasen.", choices: ["そうなんですか。", "駅です。", "音楽です。"], choicesRomaji: ["Sou nan desu ka.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "React with 'is that so.'" },
      { npc: "整備士：修理には二時間かかります。", npcRomaji: "Seibishi: Shuuri ni wa nijikan kakarimasu.", choices: ["わかりました、待ちます。", "食べません。", "寒いです。"], choicesRomaji: ["Wakarimashita, machimasu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say understood, you'll wait." },
      { npc: "整備士：費用は一万円ぐらいです。", npcRomaji: "Seibishi: Hiyou wa ichiman'en gurai desu.", choices: ["わかりました、お願いします。", "違います。", "音楽が好きです。"], choicesRomaji: ["Wakarimashita, onegaishimasu.", "Chigaimasu.", "Ongaku ga suki desu."], answer: 0, hint: "Agree to the cost." },
      { npc: "整備士：修理が終わりました。", npcRomaji: "Seibishi: Shuuri ga owarimashita.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank the mechanic." },
      { npc: "整備士：気をつけて運転してくださいね。", npcRomaji: "Seibishi: Ki o tsukete unten shite kudasai ne.", choices: ["はい、ありがとうございます！", "さようなら。", "食べません。"], choicesRomaji: ["Hai, arigatou gozaimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say yes, thank you!" },
    ]},
  { title: "Ordering at a fast food counter", situation: "You order a combo meal to take out.",
    turns: [
      { npc: "店員：ご注文をどうぞ。", npcRomaji: "Ten'in: Gochuumon o douzo.", choices: ["ハンバーガーをください。", "駅です。", "寒いです。"], choicesRomaji: ["Hanbaagaa o kudasai.", "Eki desu.", "Samui desu."], answer: 0, hint: "Order a hamburger." },
      { npc: "店員：セットにしますか？", npcRomaji: "Ten'in: Setto ni shimasu ka?", choices: ["はい、お願いします。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Hai, onegaishimasu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say yes, make it a set." },
      { npc: "店員：飲み物は何にしますか？", npcRomaji: "Ten'in: Nomimono wa nani ni shimasu ka?", choices: ["コーラをください。", "食べません。", "雨です。"], choicesRomaji: ["Koora o kudasai.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Order a cola." },
      { npc: "店員：サイズはどうしますか？", npcRomaji: "Ten'in: Saizu wa dou shimasu ka?", choices: ["Lサイズでお願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Eru saizu de onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Ask for a large size." },
      { npc: "店員：店内でお召し上がりですか？", npcRomaji: "Ten'in: Tennai de omeshiagari desu ka?", choices: ["いいえ、持ち帰りです。", "違います。", "寒いです。"], choicesRomaji: ["Iie, mochikaeri desu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say no, it's takeout." },
      { npc: "店員：かしこまりました、少々お待ちください。", npcRomaji: "Ten'in: Kashikomarimashita, shoushou omachi kudasai.", choices: ["はい。", "食べません。", "音楽です。"], choicesRomaji: ["Hai.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say yes." },
      { npc: "店員：お待たせしました。", npcRomaji: "Ten'in: Omatase shimashita.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank the clerk." },
      { npc: "店員：またお越しくださいませ。", npcRomaji: "Ten'in: Mata okoshi kudasaimase.", choices: ["はい、ありがとうございました！", "さようなら、走ります。", "食べません。"], choicesRomaji: ["Hai, arigatou gozaimashita!", "Sayounara, hashirimasu.", "Tabemasen."], answer: 0, hint: "Thank them back." },
    ]},
  { title: "Asking for a fitting room at a clothing store", situation: "You try on a shirt and ask for a different size.",
    turns: [
      { npc: "店員：何かお探しですか？", npcRomaji: "Ten'in: Nanika osagashi desu ka?", choices: ["このシャツを試着したいです。", "駅です。", "音楽です。"], choicesRomaji: ["Kono shatsu o shichaku shitai desu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say you'd like to try on this shirt." },
      { npc: "店員：サイズはお決まりですか？", npcRomaji: "Ten'in: Saizu wa okimari desu ka?", choices: ["Mサイズをお願いします。", "食べません。", "寒いです。"], choicesRomaji: ["Emu saizu o onegaishimasu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Ask for a medium." },
      { npc: "店員：試着室はこちらです。", npcRomaji: "Ten'in: Shichakushitsu wa kochira desu.", choices: ["ありがとうございます。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Arigatou gozaimasu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Thank the clerk." },
      { npc: "店員：サイズはいかがですか？", npcRomaji: "Ten'in: Saizu wa ikaga desu ka?", choices: ["ちょっと大きいです。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Chotto ookii desu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say it's a little big." },
      { npc: "店員：Sサイズをお持ちしますね。", npcRomaji: "Ten'in: Esu saizu o omochi shimasu ne.", choices: ["お願いします。", "違います。", "寒いです。"], choicesRomaji: ["Onegaishimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say please." },
      { npc: "店員：こちらはいかがですか？", npcRomaji: "Ten'in: Kochira wa ikaga desu ka?", choices: ["これはちょうどいいです。", "食べません。", "音楽です。"], choicesRomaji: ["Kore wa choudo ii desu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say this one is just right." },
      { npc: "店員：色違いもございますよ。", npcRomaji: "Ten'in: Irochigai mo gozaimasu yo.", choices: ["青いのを見せてください。", "駅です。", "寒いです。"], choicesRomaji: ["Aoi no o misete kudasai.", "Eki desu.", "Samui desu."], answer: 0, hint: "Ask to see the blue one." },
      { npc: "店員：こちらのレジへどうぞ。", npcRomaji: "Ten'in: Kochira no reji e douzo.", choices: ["はい、これをください。", "さようなら。", "食べません。"], choicesRomaji: ["Hai, kore o kudasai.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say you'll take this one." },
    ]},
  { title: "Talking to a bank teller to open an account", situation: "You open a new bank account and set up a cash card.",
    turns: [
      { npc: "行員：本日はどのようなご用件ですか？", npcRomaji: "Kouin: Honjitsu wa dono you na goyouken desu ka?", choices: ["口座を開きたいです。", "駅です。", "音楽です。"], choicesRomaji: ["Kouza o hirakitai desu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say you'd like to open an account." },
      { npc: "行員：身分証明書はお持ちですか？", npcRomaji: "Kouin: Mibun shoumeisho wa omochi desu ka?", choices: ["はい、あります。", "いいえ、走ります。", "寒いです。"], choicesRomaji: ["Hai, arimasu.", "Iie, hashirimasu.", "Samui desu."], answer: 0, hint: "Say yes, you have it." },
      { npc: "行員：こちらの用紙にご記入ください。", npcRomaji: "Kouin: Kochira no youshi ni gokinyuu kudasai.", choices: ["わかりました。", "食べません。", "雨です。"], choicesRomaji: ["Wakarimashita.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Say understood." },
      { npc: "行員：印鑑かサインが必要です。", npcRomaji: "Kouin: Inkan ka sain ga hitsuyou desu.", choices: ["サインでお願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Sain de onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say you'll sign instead." },
      { npc: "行員：キャッシュカードも作りますか？", npcRomaji: "Kouin: Kyasshu kaado mo tsukurimasu ka?", choices: ["はい、お願いします。", "違います。", "寒いです。"], choicesRomaji: ["Hai, onegaishimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say yes, please." },
      { npc: "行員：暗証番号を決めてください。", npcRomaji: "Kouin: Anshou bangou o kimete kudasai.", choices: ["わかりました。", "食べません。", "音楽です。"], choicesRomaji: ["Wakarimashita.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say understood." },
      { npc: "行員：手続きが完了しました。", npcRomaji: "Kouin: Tetsuzuki ga kanryou shimashita.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank the teller." },
      { npc: "行員：カードは一週間後に届きます。", npcRomaji: "Kouin: Kaado wa isshuukan go ni todokimasu.", choices: ["わかりました、ありがとうございます！", "さようなら。", "食べません。"], choicesRomaji: ["Wakarimashita, arigatou gozaimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say understood, thank you." },
    ]},
  { title: "Asking about movie showtimes at a cinema", situation: "You buy two tickets for an evening showing.",
    turns: [
      { npc: "店員：何かお探しですか？", npcRomaji: "Ten'in: Nanika osagashi desu ka?", choices: ["上映時間を知りたいです。", "駅です。", "寒いです。"], choicesRomaji: ["Jouei jikan o shiritai desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say you'd like to know the showtimes." },
      { npc: "店員：どの映画をご覧になりますか？", npcRomaji: "Ten'in: Dono eiga o goran ni narimasu ka?", choices: ["新しいアニメ映画です。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Atarashii anime eiga desu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say the new anime movie." },
      { npc: "店員：三時と六時がありますよ。", npcRomaji: "Ten'in: Sanji to rokuji ga arimasu yo.", choices: ["六時でお願いします。", "食べません。", "雨です。"], choicesRomaji: ["Rokuji de onegaishimasu.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Choose 6pm." },
      { npc: "店員：何名様ですか？", npcRomaji: "Ten'in: Nanmeisama desu ka?", choices: ["二枚お願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Nimai onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Ask for two tickets." },
      { npc: "店員：お席はどこがいいですか？", npcRomaji: "Ten'in: Oseki wa doko ga ii desu ka?", choices: ["真ん中の席がいいです。", "違います。", "寒いです。"], choicesRomaji: ["Mannaka no seki ga ii desu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say middle seats please." },
      { npc: "店員：ポップコーンはいかがですか？", npcRomaji: "Ten'in: Poppukoon wa ikaga desu ka?", choices: ["はい、お願いします。", "食べません。", "音楽です。"], choicesRomaji: ["Hai, onegaishimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say yes please." },
      { npc: "店員：合計で三千円です。", npcRomaji: "Ten'in: Goukei de sanzen'en desu.", choices: ["はい、どうぞ。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, douzo.", "Eki desu.", "Samui desu."], answer: 0, hint: "Hand over the money." },
      { npc: "店員：楽しんできてくださいね。", npcRomaji: "Ten'in: Tanoshinde kite kudasai ne.", choices: ["ありがとうございます！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank them." },
    ]},
  { title: "Asking for a table at a busy restaurant", situation: "You're a walk-in during a busy dinner rush and wait for a table.",
    turns: [
      { npc: "店員：いらっしゃいませ、何名様ですか？", npcRomaji: "Ten'in: Irasshaimase, nanmeisama desu ka?", choices: ["二人です。", "駅です。", "寒いです。"], choicesRomaji: ["Futari desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say two people." },
      { npc: "店員：只今満席です、少々お待ちいただけますか？", npcRomaji: "Ten'in: Tadaima manseki desu, shoushou omachi itadakemasu ka?", choices: ["はい、待ちます。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Hai, machimasu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say yes, you'll wait." },
      { npc: "店員：十五分ほどかかります。", npcRomaji: "Ten'in: Juugo fun hodo kakarimasu.", choices: ["わかりました、大丈夫です。", "食べません。", "雨です。"], choicesRomaji: ["Wakarimashita, daijoubu desu.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Say understood, that's fine." },
      { npc: "店員：こちらでお待ちください。", npcRomaji: "Ten'in: Kochira de omachi kudasai.", choices: ["はい、ありがとうございます。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Hai, arigatou gozaimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say thank you." },
      { npc: "店員：お待たせしました、席がご用意できました。", npcRomaji: "Ten'in: Omatase shimashita, seki ga goyoui dekimashita.", choices: ["ありがとうございます。", "違います。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Thank them for the table." },
      { npc: "店員：こちらへどうぞ。", npcRomaji: "Ten'in: Kochira e douzo.", choices: ["はい。", "食べません。", "音楽です。"], choicesRomaji: ["Hai.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say yes." },
      { npc: "店員：メニューをどうぞ。", npcRomaji: "Ten'in: Menyuu o douzo.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank them for the menu." },
      { npc: "店員：ご注文がお決まりになりましたらお呼びください。", npcRomaji: "Ten'in: Gochuumon ga okimari ni narimashitara oyobi kudasai.", choices: ["はい、わかりました。", "さようなら。", "食べません。"], choicesRomaji: ["Hai, wakarimashita.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say understood." },
    ]},
  { title: "Returning a rental car", situation: "You return a rental car and go through the final checks.",
    turns: [
      { npc: "スタッフ：ガソリンは満タンですか？", npcRomaji: "Sutaffu: Gasorin wa mantan desu ka?", choices: ["はい、満タンです。", "駅です。", "音楽です。"], choicesRomaji: ["Hai, mantan desu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say yes, it's full." },
      { npc: "スタッフ：走行距離を確認します。", npcRomaji: "Sutaffu: Soukou kyori o kakunin shimasu.", choices: ["はい、お願いします。", "食べません。", "寒いです。"], choicesRomaji: ["Hai, onegaishimasu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say okay please." },
      { npc: "スタッフ：傷などはありませんか？", npcRomaji: "Sutaffu: Kizu nado wa arimasen ka?", choices: ["特にありません。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Tokuni arimasen.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say none in particular." },
      { npc: "スタッフ：車内の忘れ物はありませんか？", npcRomaji: "Sutaffu: Shanai no wasuremono wa arimasen ka?", choices: ["大丈夫です。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Daijoubu desu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say you're fine." },
      { npc: "スタッフ：ありがとうございました、問題ありません。", npcRomaji: "Sutaffu: Arigatou gozaimashita, mondai arimasen.", choices: ["良かったです。", "違います。", "寒いです。"], choicesRomaji: ["Yokatta desu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say that's good." },
      { npc: "スタッフ：領収書をお渡しします。", npcRomaji: "Sutaffu: Ryoushuusho o owatashi shimasu.", choices: ["ありがとうございます。", "食べません。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Thank the staff." },
      { npc: "スタッフ：またご利用くださいませ。", npcRomaji: "Sutaffu: Mata goriyou kudasaimase.", choices: ["はい、また利用します。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, mata riyou shimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say yes, you'll use it again." },
      { npc: "スタッフ：良い一日を。", npcRomaji: "Sutaffu: Ii ichinichi o.", choices: ["ありがとうございます、良い一日を！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimasu, ii ichinichi o!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Wish them a good day too." },
    ]},
  { title: "Asking a flight attendant for help on a plane", situation: "You ask for water, a blanket, and get ready for landing.",
    turns: [
      { npc: "客室乗務員：何かお手伝いできますか？", npcRomaji: "Kyakushitsu joumuin: Nanika otetsudai dekimasu ka?", choices: ["水をいただけますか。", "駅です。", "寒いです。"], choicesRomaji: ["Mizu o itadakemasu ka.", "Eki desu.", "Samui desu."], answer: 0, hint: "Ask for some water." },
      { npc: "客室乗務員：かしこまりました、少々お待ちください。", npcRomaji: "Kyakushitsu joumuin: Kashikomarimashita, shoushou omachi kudasai.", choices: ["ありがとうございます。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Thank the attendant." },
      { npc: "客室乗務員：他に何かございますか？", npcRomaji: "Kyakushitsu joumuin: Hoka ni nanika gozaimasu ka?", choices: ["毛布もいただけますか。", "食べません。", "雨です。"], choicesRomaji: ["Moufu mo itadakemasu ka.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Ask for a blanket too." },
      { npc: "客室乗務員：はい、すぐお持ちします。", npcRomaji: "Kyakushitsu joumuin: Hai, sugu omochi shimasu.", choices: ["ありがとうございます。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Thank them." },
      { npc: "客室乗務員：シートベルトを締めてください。", npcRomaji: "Kyakushitsu joumuin: Shiitoberuto o shimete kudasai.", choices: ["はい、わかりました。", "違います。", "寒いです。"], choicesRomaji: ["Hai, wakarimashita.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say understood." },
      { npc: "客室乗務員：まもなく到着します。", npcRomaji: "Kyakushitsu joumuin: Mamonaku touchaku shimasu.", choices: ["わかりました、ありがとうございます。", "食べません。", "音楽です。"], choicesRomaji: ["Wakarimashita, arigatou gozaimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Acknowledge the announcement." },
      { npc: "客室乗務員：お忘れ物はございませんか？", npcRomaji: "Kyakushitsu joumuin: Owasuremono wa gozaimasen ka?", choices: ["大丈夫です。", "駅です。", "寒いです。"], choicesRomaji: ["Daijoubu desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say you're fine." },
      { npc: "客室乗務員：良いご旅行を。", npcRomaji: "Kyakushitsu joumuin: Ii goryokou o.", choices: ["ありがとうございました！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimashita!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank the flight attendant." },
    ]},
  { title: "Checking out of a hotel", situation: "You check out, settle the bill, and get ready to leave.",
    turns: [
      { npc: "フロント：チェックアウトですか？", npcRomaji: "Furonto: Chekkuauto desu ka?", choices: ["はい、そうです。", "駅です。", "音楽です。"], choicesRomaji: ["Hai, sou desu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say yes, that's right." },
      { npc: "フロント：お部屋番号を教えてください。", npcRomaji: "Furonto: Oheya bangou o oshiete kudasai.", choices: ["305号室です。", "食べません。", "寒いです。"], choicesRomaji: ["Sanmaruugo goushitsu desu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Give your room number." },
      { npc: "フロント：ミニバーはご利用になりましたか？", npcRomaji: "Furonto: Minibaa wa goriyou ni narimashita ka?", choices: ["いいえ、使っていません。", "はい、走ります。", "雨です。"], choicesRomaji: ["Iie, tsukatte imasen.", "Hai, hashirimasu.", "Ame desu."], answer: 0, hint: "Say no, you didn't use it." },
      { npc: "フロント：お支払いはカードですか、現金ですか？", npcRomaji: "Furonto: Oshiharai wa kaado desu ka, genkin desu ka?", choices: ["カードでお願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Kaado de onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say card please." },
      { npc: "フロント：こちらにサインをお願いします。", npcRomaji: "Furonto: Kochira ni sain o onegaishimasu.", choices: ["はい、わかりました。", "違います。", "寒いです。"], choicesRomaji: ["Hai, wakarimashita.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say understood." },
      { npc: "フロント：ご滞在はいかがでしたか？", npcRomaji: "Furonto: Gotaizai wa ikaga deshita ka?", choices: ["とても快適でした。", "食べません。", "音楽です。"], choicesRomaji: ["Totemo kaiteki deshita.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say it was very comfortable." },
      { npc: "フロント：荷物のお手伝いは必要ですか？", npcRomaji: "Furonto: Nimotsu no otetsudai wa hitsuyou desu ka?", choices: ["いいえ、大丈夫です。", "駅です。", "寒いです。"], choicesRomaji: ["Iie, daijoubu desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say no, you're fine." },
      { npc: "フロント：またのお越しをお待ちしております。", npcRomaji: "Furonto: Mata no okoshi o omachi shite orimasu.", choices: ["ありがとうございました！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimashita!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank the front desk." },
    ]},
  { title: "Asking a vet about a sick pet", situation: "You bring your dog to the vet because it seems unwell.",
    turns: [
      { npc: "獣医：今日はどうされましたか？", npcRomaji: "Juui: Kyou wa dou saremashita ka?", choices: ["犬の元気がありません。", "駅です。", "寒いです。"], choicesRomaji: ["Inu no genki ga arimasen.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say your dog has no energy." },
      { npc: "獣医：いつからですか？", npcRomaji: "Juui: Itsu kara desu ka?", choices: ["二日前からです。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Futsuka mae kara desu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say since two days ago." },
      { npc: "獣医：食欲はありますか？", npcRomaji: "Juui: Shokuyoku wa arimasu ka?", choices: ["あまりありません。", "食べません。", "雨です。"], choicesRomaji: ["Amari arimasen.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Say not much appetite." },
      { npc: "獣医：ちょっと診察しますね。", npcRomaji: "Juui: Chotto shinsatsu shimasu ne.", choices: ["お願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say please, go ahead." },
      { npc: "獣医：熱があるようです。", npcRomaji: "Juui: Netsu ga aru you desu.", choices: ["そうなんですか。", "違います。", "寒いです。"], choicesRomaji: ["Sou nan desu ka.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "React with 'is that so.'" },
      { npc: "獣医：お薬を出しますね。", npcRomaji: "Juui: Okusuri o dashimasu ne.", choices: ["ありがとうございます。", "食べません。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Thank the vet." },
      { npc: "獣医：一週間後にまた来てください。", npcRomaji: "Juui: Isshuukan go ni mata kite kudasai.", choices: ["わかりました。", "駅です。", "寒いです。"], choicesRomaji: ["Wakarimashita.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say understood." },
      { npc: "獣医：お大事にしてください。", npcRomaji: "Juui: Odaiji ni shite kudasai.", choices: ["ありがとうございました！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimashita!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank the vet warmly." },
    ]},
  { title: "Signing up for a language exchange meetup", situation: "You attend your first Japanese-English language exchange event.",
    turns: [
      { npc: "主催者：初めてのご参加ですか？", npcRomaji: "Shusaisha: Hajimete no gosanka desu ka?", choices: ["はい、初めてです。", "駅です。", "音楽です。"], choicesRomaji: ["Hai, hajimete desu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say yes, first time." },
      { npc: "主催者：日本語を勉強していますか？", npcRomaji: "Shusaisha: Nihongo o benkyou shite imasu ka?", choices: ["はい、勉強しています。", "食べません。", "寒いです。"], choicesRomaji: ["Hai, benkyou shite imasu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say yes, you're studying it." },
      { npc: "主催者：どのくらい勉強していますか？", npcRomaji: "Shusaisha: Dono kurai benkyou shite imasu ka?", choices: ["半年ぐらいです。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Hantoshi gurai desu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say about half a year." },
      { npc: "主催者：素晴らしいですね！自己紹介をお願いします。", npcRomaji: "Shusaisha: Subarashii desu ne! Jikoshoukai o onegaishimasu.", choices: ["はい、よろしくお願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Hai, yoroshiku onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Agree to introduce yourself." },
      { npc: "主催者：ではパートナーを紹介しますね。", npcRomaji: "Shusaisha: Dewa paatonaa o shoukai shimasu ne.", choices: ["ありがとうございます。", "違います。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Thank the organizer." },
      { npc: "主催者：楽しんでくださいね。", npcRomaji: "Shusaisha: Tanoshinde kudasai ne.", choices: ["はい、楽しみます！", "食べません。", "音楽です。"], choicesRomaji: ["Hai, tanoshimimasu!", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say yes, you will enjoy it." },
      { npc: "主催者：終わったら感想を聞かせてください。", npcRomaji: "Shusaisha: Owattara kansou o kikasete kudasai.", choices: ["はい、わかりました。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, wakarimashita.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say understood." },
      { npc: "主催者：また来てくださいね。", npcRomaji: "Shusaisha: Mata kite kudasai ne.", choices: ["はい、また来ます！", "さようなら。", "食べません。"], choicesRomaji: ["Hai, mata kimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say yes, you'll come again." },
    ]},
  { title: "Asking to borrow a friend's charger", situation: "You forgot your phone charger and borrow a friend's.",
    turns: [
      { npc: "友達：どうしたの？", npcRomaji: "Tomodachi: Dou shita no?", choices: ["充電器を忘れました。", "駅です。", "音楽です。"], choicesRomaji: ["Juudenki o wasuremashita.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say you forgot your charger." },
      { npc: "友達：貸してあげるよ。", npcRomaji: "Tomodachi: Kashite ageru yo.", choices: ["ありがとう、助かる。", "食べません。", "寒いです。"], choicesRomaji: ["Arigatou, tasukaru.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say thanks, that helps." },
      { npc: "友達：タイプは同じ？", npcRomaji: "Tomodachi: Taipu wa onaji?", choices: ["うん、同じだと思う。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Un, onaji da to omou.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say yeah, you think it's the same." },
      { npc: "友達：はい、どうぞ。", npcRomaji: "Tomodachi: Hai, douzo.", choices: ["本当にありがとう。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Hontou ni arigatou.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Thank them sincerely." },
      { npc: "友達：何時まで使う？", npcRomaji: "Tomodachi: Nanji made tsukau?", choices: ["三十分だけ使うね。", "違います。", "寒いです。"], choicesRomaji: ["Sanjuppun dake tsukau ne.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say just 30 minutes." },
      { npc: "友達：わかった、急がなくていいよ。", npcRomaji: "Tomodachi: Wakatta, isoganakute ii yo.", choices: ["ありがとう、助かるよ。", "食べません。", "音楽です。"], choicesRomaji: ["Arigatou, tasukaru yo.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Thank them again." },
      { npc: "友達：充電できた？", npcRomaji: "Tomodachi: Juuden dekita?", choices: ["うん、できた！ありがとう。", "駅です。", "寒いです。"], choicesRomaji: ["Un, dekita! Arigatou.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say yeah, it charged, thanks." },
      { npc: "友達：良かった！", npcRomaji: "Tomodachi: Yokatta!", choices: ["本当に助かりました。", "さようなら。", "食べません。"], choicesRomaji: ["Hontou ni tasukarimashita.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say that really helped." },
    ]},
  { title: "Complaining about a wrong order at a restaurant", situation: "The waiter brings the wrong dish and fixes the mistake.",
    turns: [
      { npc: "店員：お待たせしました、こちらでございます。", npcRomaji: "Ten'in: Omatase shimashita, kochira de gozaimasu.", choices: ["すみません、これは注文したものと違います。", "駅です。", "音楽です。"], choicesRomaji: ["Sumimasen, kore wa chuumon shita mono to chigaimasu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say this isn't what you ordered." },
      { npc: "店員：申し訳ございません、確認します。", npcRomaji: "Ten'in: Moushiwake gozaimasen, kakunin shimasu.", choices: ["お願いします。", "食べません。", "寒いです。"], choicesRomaji: ["Onegaishimasu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say please (go check)." },
      { npc: "店員：何をご注文されましたか？", npcRomaji: "Ten'in: Nani o gochuumon saremashita ka?", choices: ["カレーを注文しました。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Karee o chuumon shimashita.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say you ordered curry." },
      { npc: "店員：すぐにお作り直しします。", npcRomaji: "Ten'in: Sugu ni otsukuri naoshi shimasu.", choices: ["ありがとうございます。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Thank the waiter." },
      { npc: "店員：お待たせして申し訳ございません。", npcRomaji: "Ten'in: Omatase shite moushiwake gozaimasen.", choices: ["大丈夫です。", "違います。", "寒いです。"], choicesRomaji: ["Daijoubu desu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say it's okay." },
      { npc: "店員：こちらが正しいご注文です。", npcRomaji: "Ten'in: Kochira ga tadashii gochuumon desu.", choices: ["ありがとうございます。", "食べません。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Thank them for the correct dish." },
      { npc: "店員：サービスでデザートをお付けします。", npcRomaji: "Ten'in: Saabisu de dezaato o otsuke shimasu.", choices: ["ありがとうございます、うれしいです。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu, ureshii desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank them, say you're happy." },
      { npc: "店員：本当に申し訳ございませんでした。", npcRomaji: "Ten'in: Hontou ni moushiwake gozaimasen deshita.", choices: ["いいえ、大丈夫です。", "さようなら。", "食べません。"], choicesRomaji: ["Iie, daijoubu desu.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Reassure them it's fine." },
    ]},
  { title: "Asking a real estate agent about utilities", situation: "You ask about electricity, gas, and internet costs before signing a lease.",
    turns: [
      { npc: "業者：光熱費について質問はありますか？", npcRomaji: "Gyousha: Kounetsuhi ni tsuite shitsumon wa arimasu ka?", choices: ["電気代はどのくらいですか。", "駅です。", "音楽です。"], choicesRomaji: ["Denkidai wa dono kurai desu ka.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Ask about the electricity cost." },
      { npc: "業者：平均で月八千円ぐらいです。", npcRomaji: "Gyousha: Heikin de tsuki hassen'en gurai desu.", choices: ["わかりました。", "食べません。", "寒いです。"], choicesRomaji: ["Wakarimashita.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say understood." },
      { npc: "業者：ガスと水道はどうですか？", npcRomaji: "Gyousha: Gasu to suidou wa dou desu ka?", choices: ["ガスは？", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Gasu wa?", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Ask 'what about gas?'" },
      { npc: "業者：ガスは月五千円ぐらいです。", npcRomaji: "Gyousha: Gasu wa tsuki gosen'en gurai desu.", choices: ["わかりました、ありがとうございます。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Wakarimashita, arigatou gozaimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say understood, thanks." },
      { npc: "業者：インターネットは別途契約が必要です。", npcRomaji: "Gyousha: Intaanetto wa betto keiyaku ga hitsuyou desu.", choices: ["それも教えてください。", "違います。", "寒いです。"], choicesRomaji: ["Sore mo oshiete kudasai.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Ask them to explain that too." },
      { npc: "業者：こちらの会社がおすすめです。", npcRomaji: "Gyousha: Kochira no kaisha ga osusume desu.", choices: ["ありがとうございます、検討します。", "食べません。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu, kentou shimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say thanks, you'll consider it." },
      { npc: "業者：他に質問はありますか？", npcRomaji: "Gyousha: Hoka ni shitsumon wa arimasu ka?", choices: ["いいえ、大丈夫です。", "駅です。", "寒いです。"], choicesRomaji: ["Iie, daijoubu desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say no, you're all set." },
      { npc: "業者：それでは契約手続きを始めましょう。", npcRomaji: "Gyousha: Soredewa keiyaku tetsuzuki o hajimemashou.", choices: ["はい、お願いします。", "さようなら。", "食べません。"], choicesRomaji: ["Hai, onegaishimasu.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say yes, please." },
    ]},
  { title: "Volunteering at a community event", situation: "You help out at a local community event for the first time.",
    turns: [
      { npc: "スタッフ：ボランティアは初めてですか？", npcRomaji: "Sutaffu: Borantia wa hajimete desu ka?", choices: ["はい、初めてです。", "駅です。", "音楽です。"], choicesRomaji: ["Hai, hajimete desu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say yes, first time." },
      { npc: "スタッフ：何かできることはありますか？", npcRomaji: "Sutaffu: Nanika dekiru koto wa arimasu ka?", choices: ["受付を手伝いたいです。", "食べません。", "寒いです。"], choicesRomaji: ["Uketsuke o tetsudaitai desu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say you'd like to help at reception." },
      { npc: "スタッフ：ありがとうございます、助かります。", npcRomaji: "Sutaffu: Arigatou gozaimasu, tasukarimasu.", choices: ["頑張ります。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Ganbarimasu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say you'll do your best." },
      { npc: "スタッフ：こちらの名簿を使ってください。", npcRomaji: "Sutaffu: Kochira no meibo o tsukatte kudasai.", choices: ["わかりました。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Wakarimashita.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say understood." },
      { npc: "スタッフ：質問があれば呼んでくださいね。", npcRomaji: "Sutaffu: Shitsumon ga areba yonde kudasai ne.", choices: ["はい、そうします。", "違います。", "寒いです。"], choicesRomaji: ["Hai, sou shimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say yes, you will." },
      { npc: "スタッフ：とても助かっています、ありがとう。", npcRomaji: "Sutaffu: Totemo tasukatte imasu, arigatou.", choices: ["こちらこそ、楽しいです。", "食べません。", "音楽です。"], choicesRomaji: ["Kochira koso, tanoshii desu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say likewise, it's fun." },
      { npc: "スタッフ：もうすぐイベントが終わります。", npcRomaji: "Sutaffu: Mou sugu ibento ga owarimasu.", choices: ["あっという間でした。", "駅です。", "寒いです。"], choicesRomaji: ["Atto iu ma deshita.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say it went by fast." },
      { npc: "スタッフ：今日は本当にありがとうございました。", npcRomaji: "Sutaffu: Kyou wa hontou ni arigatou gozaimashita.", choices: ["また参加したいです。", "さようなら。", "食べません。"], choicesRomaji: ["Mata sanka shitai desu.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say you'd like to join again." },
    ]},
  { title: "Asking a barista about menu recommendations", situation: "You ask for drink and dessert recommendations at a cafe.",
    turns: [
      { npc: "バリスタ：何かおすすめはお探しですか？", npcRomaji: "Barisuta: Nanika osusume wa osagashi desu ka?", choices: ["はい、人気のドリンクは何ですか。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, ninki no dorinku wa nan desu ka.", "Eki desu.", "Samui desu."], answer: 0, hint: "Ask what the popular drink is." },
      { npc: "バリスタ：キャラメルラテが人気です。", npcRomaji: "Barisuta: Kyarameru rate ga ninki desu.", choices: ["それをください。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Sore o kudasai.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say you'll have that." },
      { npc: "バリスタ：サイズはどうしますか？", npcRomaji: "Barisuta: Saizu wa dou shimasu ka?", choices: ["Mサイズでお願いします。", "食べません。", "雨です。"], choicesRomaji: ["Emu saizu de onegaishimasu.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Ask for a medium." },
      { npc: "バリスタ：ホイップクリームは要りますか？", npcRomaji: "Barisuta: Hoippu kuriimu wa irimasu ka?", choices: ["はい、お願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Hai, onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say yes please." },
      { npc: "バリスタ：他に何か気になるものはありますか？", npcRomaji: "Barisuta: Hoka ni nanika ki ni naru mono wa arimasu ka?", choices: ["デザートも人気ですか。", "違います。", "寒いです。"], choicesRomaji: ["Dezaato mo ninki desu ka.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Ask if dessert is popular too." },
      { npc: "バリスタ：チーズケーキがおすすめです。", npcRomaji: "Barisuta: Chiizukeeki ga osusume desu.", choices: ["それも一つください。", "食べません。", "音楽です。"], choicesRomaji: ["Sore mo hitotsu kudasai.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say you'll take one of those too." },
      { npc: "バリスタ：合計で八百円です。", npcRomaji: "Barisuta: Goukei de happyaku-en desu.", choices: ["はい、どうぞ。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, douzo.", "Eki desu.", "Samui desu."], answer: 0, hint: "Hand over the money." },
      { npc: "バリスタ：お待たせしました、どうぞ。", npcRomaji: "Barisuta: Omatase shimashita, douzo.", choices: ["ありがとうございます！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank the barista." },
    ]},
  { title: "Reporting a broken appliance to a landlord", situation: "Your air conditioner breaks and you contact your landlord.",
    turns: [
      { npc: "大家：どうされましたか？", npcRomaji: "Ooya: Dou saremashita ka?", choices: ["エアコンが壊れました。", "駅です。", "音楽です。"], choicesRomaji: ["Eakon ga kowaremashita.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say the AC broke." },
      { npc: "大家：いつからですか？", npcRomaji: "Ooya: Itsu kara desu ka?", choices: ["昨日の夜からです。", "食べません。", "寒いです。"], choicesRomaji: ["Kinou no yoru kara desu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say since last night." },
      { npc: "大家：どんな症状ですか？", npcRomaji: "Ooya: Donna shoujou desu ka?", choices: ["冷たい風が出ません。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Tsumetai kaze ga demasen.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say no cold air comes out." },
      { npc: "大家：業者を呼びますね。", npcRomaji: "Ooya: Gyousha o yobimasu ne.", choices: ["お願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say please do." },
      { npc: "大家：明日の午前中に来られるそうです。", npcRomaji: "Ooya: Ashita no gozenchuu ni korareru sou desu.", choices: ["わかりました、ありがとうございます。", "違います。", "寒いです。"], choicesRomaji: ["Wakarimashita, arigatou gozaimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say understood, thanks." },
      { npc: "大家：ご不便をおかけしてすみません。", npcRomaji: "Ooya: Gofuben o okake shite sumimasen.", choices: ["いいえ、大丈夫です。", "食べません。", "音楽です。"], choicesRomaji: ["Iie, daijoubu desu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say no, it's okay." },
      { npc: "大家：修理が終わったらご連絡します。", npcRomaji: "Ooya: Shuuri ga owattara gorenraku shimasu.", choices: ["はい、お願いします。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, onegaishimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say yes please." },
      { npc: "大家：ありがとうございました。", npcRomaji: "Ooya: Arigatou gozaimashita.", choices: ["こちらこそ、ありがとうございます。", "さようなら。", "食べません。"], choicesRomaji: ["Kochira koso, arigatou gozaimasu.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank them back." },
    ]},
  { title: "Asking for help at a computer store", situation: "You're shopping for a new laptop with a set budget.",
    turns: [
      { npc: "店員：何かお探しですか？", npcRomaji: "Ten'in: Nanika osagashi desu ka?", choices: ["ノートパソコンを探しています。", "駅です。", "寒いです。"], choicesRomaji: ["Nooto pasokon o sagashite imasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say you're looking for a laptop." },
      { npc: "店員：ご予算はどのくらいですか？", npcRomaji: "Ten'in: Goyosan wa dono kurai desu ka?", choices: ["十万円ぐらいです。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Juuman'en gurai desu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say about 100,000 yen." },
      { npc: "店員：この機種はいかがですか？", npcRomaji: "Ten'in: Kono kishu wa ikaga desu ka?", choices: ["見せてください。", "食べません。", "雨です。"], choicesRomaji: ["Misete kudasai.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Ask them to show you." },
      { npc: "店員：軽くて使いやすいですよ。", npcRomaji: "Ten'in: Karukute tsukaiyasui desu yo.", choices: ["良さそうですね。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Yosasou desu ne.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say that sounds good." },
      { npc: "店員：保証はどうしますか？", npcRomaji: "Ten'in: Hoshou wa dou shimasu ka?", choices: ["一年保証をお願いします。", "違います。", "寒いです。"], choicesRomaji: ["Ichinen hoshou o onegaishimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Ask for a 1-year warranty." },
      { npc: "店員：他に必要なものはありますか？", npcRomaji: "Ten'in: Hoka ni hitsuyou na mono wa arimasu ka?", choices: ["マウスも欲しいです。", "食べません。", "音楽です。"], choicesRomaji: ["Mausu mo hoshii desu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say you'd also like a mouse." },
      { npc: "店員：合計で十一万円です。", npcRomaji: "Ten'in: Goukei de juuichiman'en desu.", choices: ["はい、これでお願いします。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, kore de onegaishimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Confirm the purchase." },
      { npc: "店員：設定のお手伝いもできますよ。", npcRomaji: "Ten'in: Settei no otetsudai mo dekimasu yo.", choices: ["ぜひお願いします。", "さようなら。", "食べません。"], choicesRomaji: ["Zehi onegaishimasu.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say yes please, gladly." },
    ]},
  { title: "Signing up for a cooking class", situation: "You attend a beginner cooking class making curry.",
    turns: [
      { npc: "先生：料理は好きですか？", npcRomaji: "Sensei: Ryouri wa suki desu ka?", choices: ["はい、大好きです。", "駅です。", "音楽です。"], choicesRomaji: ["Hai, daisuki desu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say yes, you love it." },
      { npc: "先生：今日は何を作りますか？", npcRomaji: "Sensei: Kyou wa nani o tsukurimasu ka?", choices: ["カレーを作ります。", "食べません。", "寒いです。"], choicesRomaji: ["Karee o tsukurimasu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say you're making curry." },
      { npc: "先生：野菜を切ってください。", npcRomaji: "Sensei: Yasai o kitte kudasai.", choices: ["はい、わかりました。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Hai, wakarimashita.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say understood." },
      { npc: "先生：切り方はこうですよ。", npcRomaji: "Sensei: Kirikata wa kou desu yo.", choices: ["ありがとうございます、練習します。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Arigatou gozaimasu, renshuu shimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Thank them, say you'll practice." },
      { npc: "先生：上手になりましたね。", npcRomaji: "Sensei: Jouzu ni narimashita ne.", choices: ["ありがとうございます、嬉しいです。", "違います。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu, ureshii desu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Thank them, say you're happy." },
      { npc: "先生：次は炒めましょう。", npcRomaji: "Sensei: Tsugi wa itamemashou.", choices: ["はい、やってみます。", "食べません。", "音楽です。"], choicesRomaji: ["Hai, yatte mimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say okay, you'll try." },
      { npc: "先生：とてもいい匂いですね！", npcRomaji: "Sensei: Totemo ii nioi desu ne!", choices: ["本当ですか、嬉しいです。", "駅です。", "寒いです。"], choicesRomaji: ["Hontou desu ka, ureshii desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "React happily." },
      { npc: "先生：完成しました、食べてみましょう。", npcRomaji: "Sensei: Kansei shimashita, tabete mimashou.", choices: ["美味しいです！", "さようなら。", "食べません。"], choicesRomaji: ["Oishii desu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say it's delicious!" },
    ]},
  { title: "Asking a barber about styling products", situation: "You ask how to use hair wax and buy some.",
    turns: [
      { npc: "美容師：ワックスの使い方を知りたいですか？", npcRomaji: "Biyoushi: Wakkusu no tsukaikata o shiritai desu ka?", choices: ["はい、教えてください。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, oshiete kudasai.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say yes, please teach me." },
      { npc: "美容師：少量を手に取ってください。", npcRomaji: "Biyoushi: Shouryou o te ni totte kudasai.", choices: ["こうですか？", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Kou desu ka?", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Ask 'like this?'" },
      { npc: "美容師：はい、それを髪になじませます。", npcRomaji: "Biyoushi: Hai, sore o kami ni najimasemasu.", choices: ["わかりました、やってみます。", "食べません。", "雨です。"], choicesRomaji: ["Wakarimashita, yatte mimasu.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Say understood, you'll try." },
      { npc: "美容師：おすすめの製品もありますよ。", npcRomaji: "Biyoushi: Osusume no seihin mo arimasu yo.", choices: ["見せてください。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Misete kudasai.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Ask them to show you." },
      { npc: "美容師：こちらが人気です。", npcRomaji: "Biyoushi: Kochira ga ninki desu.", choices: ["それをください。", "違います。", "寒いです。"], choicesRomaji: ["Sore o kudasai.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say you'll take that." },
      { npc: "美容師：使い方も説明しますね。", npcRomaji: "Biyoushi: Tsukaikata mo setsumei shimasu ne.", choices: ["お願いします。", "食べません。", "音楽です。"], choicesRomaji: ["Onegaishimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say please." },
      { npc: "美容師：何かわからないことはありますか？", npcRomaji: "Biyoushi: Nanika wakaranai koto wa arimasu ka?", choices: ["いいえ、大丈夫です。", "駅です。", "寒いです。"], choicesRomaji: ["Iie, daijoubu desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say no, you're fine." },
      { npc: "美容師：また来てくださいね。", npcRomaji: "Biyoushi: Mata kite kudasai ne.", choices: ["はい、ありがとうございました！", "さようなら。", "食べません。"], choicesRomaji: ["Hai, arigatou gozaimashita!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank them and say goodbye." },
    ]},
  { title: "Checking in for a flight at the airport", situation: "You check your bag and get your boarding pass.",
    turns: [
      { npc: "係員：パスポートをお願いします。", npcRomaji: "Kakariin: Pasupooto o onegaishimasu.", choices: ["はい、どうぞ。", "駅です。", "音楽です。"], choicesRomaji: ["Hai, douzo.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Hand over your passport." },
      { npc: "係員：お荷物はいくつですか？", npcRomaji: "Kakariin: Onimotsu wa ikutsu desu ka?", choices: ["一つです。", "食べません。", "寒いです。"], choicesRomaji: ["Hitotsu desu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say one bag." },
      { npc: "係員：荷物をこちらに乗せてください。", npcRomaji: "Kakariin: Nimotsu o kochira ni nosete kudasai.", choices: ["はい、わかりました。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Hai, wakarimashita.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say understood." },
      { npc: "係員：窓側と通路側、どちらがいいですか？", npcRomaji: "Kakariin: Madogawa to tsuurogawa, dochira ga ii desu ka?", choices: ["窓側でお願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Madogawa de onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Ask for a window seat." },
      { npc: "係員：搭乗口は二十五番です。", npcRomaji: "Kakariin: Toujouguchi wa nijuugo-ban desu.", choices: ["わかりました、ありがとうございます。", "違います。", "寒いです。"], choicesRomaji: ["Wakarimashita, arigatou gozaimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Acknowledge the gate number." },
      { npc: "係員：搭乗は九時からです。", npcRomaji: "Kakariin: Toujou wa kuji kara desu.", choices: ["はい、わかりました。", "食べません。", "音楽です。"], choicesRomaji: ["Hai, wakarimashita.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say understood." },
      { npc: "係員：こちらが搭乗券です。", npcRomaji: "Kakariin: Kochira ga toujouken desu.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank the staff." },
      { npc: "係員：良いご旅行を。", npcRomaji: "Kakariin: Ii goryokou o.", choices: ["ありがとうございました！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimashita!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank them and say goodbye." },
    ]},
  { title: "Asking a tour guide about a landmark", situation: "A guide shows you around a historic building.",
    turns: [
      { npc: "ガイド：この建物は何世紀のものか知っていますか？", npcRomaji: "Gaido: Kono tatemono wa nanseiki no mono ka shitte imasu ka?", choices: ["いいえ、知りません。", "駅です。", "寒いです。"], choicesRomaji: ["Iie, shirimasen.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say no, you don't know." },
      { npc: "ガイド：十七世紀に建てられました。", npcRomaji: "Gaido: Juunanaseiki ni tateraremashita.", choices: ["すごいですね！", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Sugoi desu ne!", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "React with amazement." },
      { npc: "ガイド：中に入ってみますか？", npcRomaji: "Gaido: Naka ni haitte mimasu ka?", choices: ["はい、見てみたいです。", "食べません。", "雨です。"], choicesRomaji: ["Hai, mite mitai desu.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Say yes, you'd like to see." },
      { npc: "ガイド：写真を撮ってもいいですよ。", npcRomaji: "Gaido: Shashin o totte mo ii desu yo.", choices: ["ありがとうございます。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Thank the guide." },
      { npc: "ガイド：この部屋が一番有名です。", npcRomaji: "Gaido: Kono heya ga ichiban yuumei desu.", choices: ["本当に美しいですね。", "違います。", "寒いです。"], choicesRomaji: ["Hontou ni utsukushii desu ne.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say it's truly beautiful." },
      { npc: "ガイド：他に質問はありますか？", npcRomaji: "Gaido: Hoka ni shitsumon wa arimasu ka?", choices: ["誰が建てたんですか？", "食べません。", "音楽です。"], choicesRomaji: ["Dare ga tatetan desu ka?", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Ask who built it." },
      { npc: "ガイド：有名な建築家が建てました。", npcRomaji: "Gaido: Yuumei na kenchikuka ga tatemashita.", choices: ["面白いですね、ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Omoshiroi desu ne, arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say that's interesting, thanks." },
      { npc: "ガイド：楽しんでいただけましたか？", npcRomaji: "Gaido: Tanoshinde itadakemashita ka?", choices: ["はい、とても楽しかったです。", "さようなら。", "食べません。"], choicesRomaji: ["Hai, totemo tanoshikatta desu.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say yes, it was very fun." },
    ]},
  { title: "Returning library books late", situation: "You return overdue books and pay a small fee.",
    turns: [
      { npc: "司書：返却が遅れましたね。", npcRomaji: "Shisho: Henkyaku ga okuremashita ne.", choices: ["すみません、忘れていました。", "駅です。", "音楽です。"], choicesRomaji: ["Sumimasen, wasurete imashita.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Apologize, say you forgot." },
      { npc: "司書：延滞料金がかかります。", npcRomaji: "Shisho: Entai ryoukin ga kakarimasu.", choices: ["わかりました、いくらですか。", "食べません。", "寒いです。"], choicesRomaji: ["Wakarimashita, ikura desu ka.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Ask how much it is." },
      { npc: "司書：二百円になります。", npcRomaji: "Shisho: Nihyaku-en ni narimasu.", choices: ["はい、どうぞ。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Hai, douzo.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Hand over the money." },
      { npc: "司書：ありがとうございます。", npcRomaji: "Shisho: Arigatou gozaimasu.", choices: ["気をつけます。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Ki o tsukemasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say you'll be careful next time." },
      { npc: "司書：他に本を探していますか？", npcRomaji: "Shisho: Hoka ni hon o sagashite imasu ka?", choices: ["はい、新しい本を探しています。", "違います。", "寒いです。"], choicesRomaji: ["Hai, atarashii hon o sagashite imasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say yes, looking for a new book." },
      { npc: "司書：どんなジャンルがお好きですか？", npcRomaji: "Shisho: Donna janru ga osuki desu ka?", choices: ["ミステリーが好きです。", "食べません。", "音楽です。"], choicesRomaji: ["Misuterii ga suki desu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say you like mystery." },
      { npc: "司書：こちらはいかがですか？", npcRomaji: "Shisho: Kochira wa ikaga desu ka?", choices: ["面白そうですね、借ります。", "駅です。", "寒いです。"], choicesRomaji: ["Omoshirosou desu ne, karimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say it looks interesting, you'll borrow it." },
      { npc: "司書：今度は期限内にお願いしますね。", npcRomaji: "Shisho: Kondo wa kigen'nai ni onegaishimasu ne.", choices: ["はい、気をつけます！", "さようなら。", "食べません。"], choicesRomaji: ["Hai, ki o tsukemasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Promise to be on time." },
    ]},
  { title: "Asking about a job at a job interview", situation: "You go through a job interview and ask about training.",
    turns: [
      { npc: "面接官：自己紹介をお願いします。", npcRomaji: "Mensetsukan: Jikoshoukai o onegaishimasu.", choices: ["はい、よろしくお願いします。", "駅です。", "音楽です。"], choicesRomaji: ["Hai, yoroshiku onegaishimasu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Agree to introduce yourself." },
      { npc: "面接官：なぜこの会社を選びましたか？", npcRomaji: "Mensetsukan: Naze kono kaisha o erabimashita ka?", choices: ["御社の理念に共感しました。", "食べません。", "寒いです。"], choicesRomaji: ["Onsha no rinen ni kyoukan shimashita.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say you resonated with their philosophy." },
      { npc: "面接官：あなたの強みは何ですか？", npcRomaji: "Mensetsukan: Anata no tsuyomi wa nan desu ka?", choices: ["責任感があることです。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Sekininkan ga aru koto desu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say a strong sense of responsibility." },
      { npc: "面接官：前の仕事の経験を教えてください。", npcRomaji: "Mensetsukan: Mae no shigoto no keiken o oshiete kudasai.", choices: ["はい、三年間営業をしていました。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Hai, sannenkan eigyou o shite imashita.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say you worked in sales for 3 years." },
      { npc: "面接官：何か質問はありますか？", npcRomaji: "Mensetsukan: Nanika shitsumon wa arimasu ka?", choices: ["研修制度について教えてください。", "違います。", "寒いです。"], choicesRomaji: ["Kenshuu seido ni tsuite oshiete kudasai.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Ask about the training program." },
      { npc: "面接官：詳しく説明しますね。", npcRomaji: "Mensetsukan: Kuwashiku setsumei shimasu ne.", choices: ["ありがとうございます。", "食べません。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Thank the interviewer." },
      { npc: "面接官：結果は来週お知らせします。", npcRomaji: "Mensetsukan: Kekka wa raishuu oshirase shimasu.", choices: ["わかりました、よろしくお願いします。", "駅です。", "寒いです。"], choicesRomaji: ["Wakarimashita, yoroshiku onegaishimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say understood, thank you." },
      { npc: "面接官：本日はありがとうございました。", npcRomaji: "Mensetsukan: Honjitsu wa arigatou gozaimashita.", choices: ["ありがとうございました！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimashita!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank them back." },
    ]},
  { title: "Ordering a birthday cake at a bakery", situation: "You order a custom strawberry cake with a message and candles.",
    turns: [
      { npc: "店員：どんなケーキをお探しですか？", npcRomaji: "Ten'in: Donna keeki o osagashi desu ka?", choices: ["誕生日ケーキが欲しいです。", "駅です。", "寒いです。"], choicesRomaji: ["Tanjoubi keeki ga hoshii desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say you'd like a birthday cake." },
      { npc: "店員：何名様分にしますか？", npcRomaji: "Ten'in: Nanmeisama bun ni shimasu ka?", choices: ["六人分お願いします。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Rokuninbun onegaishimasu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say for 6 people please." },
      { npc: "店員：メッセージは入れますか？", npcRomaji: "Ten'in: Messeeji wa iremasu ka?", choices: ["はい、「おめでとう」でお願いします。", "食べません。", "雨です。"], choicesRomaji: ["Hai, 'omedetou' de onegaishimasu.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Ask for a 'Congratulations' message." },
      { npc: "店員：チョコとイチゴ、どちらがいいですか？", npcRomaji: "Ten'in: Choko to ichigo, dochira ga ii desu ka?", choices: ["イチゴでお願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Ichigo de onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Choose strawberry." },
      { npc: "店員：受け取りは何時にしますか？", npcRomaji: "Ten'in: Uketori wa nanji ni shimasu ka?", choices: ["六時にお願いします。", "違います。", "寒いです。"], choicesRomaji: ["Rokuji ni onegaishimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say 6 o'clock please." },
      { npc: "店員：ろうそくは要りますか？", npcRomaji: "Ten'in: Rousoku wa irimasu ka?", choices: ["はい、六本お願いします。", "食べません。", "音楽です。"], choicesRomaji: ["Hai, roppon onegaishimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Ask for 6 candles." },
      { npc: "店員：かしこまりました、六時にご用意します。", npcRomaji: "Ten'in: Kashikomarimashita, rokuji ni goyoui shimasu.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank the baker." },
      { npc: "店員：素敵な誕生日になりますように。", npcRomaji: "Ten'in: Suteki na tanjoubi ni narimasu you ni.", choices: ["ありがとうございます！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank them for the kind words." },
    ]},
  { title: "Getting a broken phone repaired", situation: "You drop your phone and get the cracked screen fixed.",
    turns: [
      { npc: "店員：今日はどうされましたか？", npcRomaji: "Ten'in: Kyou wa dou saremashita ka?", choices: ["画面が割れました。", "駅です。", "寒いです。"], choicesRomaji: ["Gamen ga waremashita.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say the screen cracked." },
      { npc: "店員：いつ割れましたか？", npcRomaji: "Ten'in: Itsu waremashita ka?", choices: ["昨日落としました。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Kinou otoshimashita.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say you dropped it yesterday." },
      { npc: "店員：修理にはどのくらいかかりますか、確認しますね。", npcRomaji: "Ten'in: Shuuri ni wa dono kurai kakarimasu ka, kakunin shimasu ne.", choices: ["お願いします。", "食べません。", "雨です。"], choicesRomaji: ["Onegaishimasu.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Say please (go ahead)." },
      { npc: "店員：一時間ほどで直ります。", npcRomaji: "Ten'in: Ichijikan hodo de naorimasu.", choices: ["わかりました、待ちます。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Wakarimashita, machimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say understood, you'll wait." },
      { npc: "店員：費用は八千円です。", npcRomaji: "Ten'in: Hiyou wa hassen'en desu.", choices: ["わかりました、お願いします。", "違います。", "寒いです。"], choicesRomaji: ["Wakarimashita, onegaishimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Agree to the cost." },
      { npc: "店員：データは消えませんのでご安心ください。", npcRomaji: "Ten'in: Deeta wa kiemasen node goanshin kudasai.", choices: ["良かったです、安心しました。", "食べません。", "音楽です。"], choicesRomaji: ["Yokatta desu, anshin shimashita.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say that's a relief." },
      { npc: "店員：修理が終わりました。", npcRomaji: "Ten'in: Shuuri ga owarimashita.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank them for the repair." },
      { npc: "店員：また何かあればいつでもどうぞ。", npcRomaji: "Ten'in: Mata nanika areba itsudemo douzo.", choices: ["ありがとうございました！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimashita!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank them once more." },
    ]},
  { title: "Booking a hotel room by phone", situation: "You call a hotel to book a twin room with breakfast.",
    turns: [
      { npc: "フロント：お電話ありがとうございます。", npcRomaji: "Furonto: Odenwa arigatou gozaimasu.", choices: ["予約をお願いしたいです。", "駅です。", "音楽です。"], choicesRomaji: ["Yoyaku o onegai shitai desu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say you'd like to make a reservation." },
      { npc: "フロント：いつのご宿泊ですか？", npcRomaji: "Furonto: Itsu no goshukuhaku desu ka?", choices: ["来週の金曜日から二泊です。", "食べません。", "寒いです。"], choicesRomaji: ["Raishuu no kin'youbi kara nihaku desu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say two nights from next Friday." },
      { npc: "フロント：何名様ですか？", npcRomaji: "Furonto: Nanmeisama desu ka?", choices: ["二名です。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Nimei desu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say two people." },
      { npc: "フロント：お部屋のタイプはいかがしますか？", npcRomaji: "Furonto: Oheya no taipu wa ikaga shimasu ka?", choices: ["ツインルームでお願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Tsuin ruumu de onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Ask for a twin room." },
      { npc: "フロント：朝食は付けますか？", npcRomaji: "Furonto: Choushoku wa tsukemasu ka?", choices: ["はい、お願いします。", "違います。", "寒いです。"], choicesRomaji: ["Hai, onegaishimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say yes please." },
      { npc: "フロント：お名前をお願いします。", npcRomaji: "Furonto: Onamae o onegaishimasu.", choices: ["田中と申します。", "食べません。", "音楽です。"], choicesRomaji: ["Tanaka to moushimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Give your name." },
      { npc: "フロント：ご予約承りました。", npcRomaji: "Furonto: Goyoyaku uketamawarimashita.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank the receptionist." },
      { npc: "フロント：お待ちしております。", npcRomaji: "Furonto: Omachi shite orimasu.", choices: ["よろしくお願いします。", "さようなら。", "食べません。"], choicesRomaji: ["Yoroshiku onegaishimasu.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say thank you, see you then." },
    ]},
  { title: "A photographer portrait session", situation: "You get professional profile photos taken.",
    turns: [
      { npc: "カメラマン：今日はどんな写真が欲しいですか？", npcRomaji: "Kameraman: Kyou wa donna shashin ga hoshii desu ka?", choices: ["プロフィール写真が欲しいです。", "駅です。", "寒いです。"], choicesRomaji: ["Purofiiru shashin ga hoshii desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say you'd like a profile photo." },
      { npc: "カメラマン：背景は白がいいですか？", npcRomaji: "Kameraman: Haikei wa shiro ga ii desu ka?", choices: ["はい、お願いします。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Hai, onegaishimasu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say yes please." },
      { npc: "カメラマン：笑顔でお願いします。", npcRomaji: "Kameraman: Egao de onegaishimasu.", choices: ["わかりました。", "食べません。", "雨です。"], choicesRomaji: ["Wakarimashita.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Say understood." },
      { npc: "カメラマン：もう少し右を向いてください。", npcRomaji: "Kameraman: Mou sukoshi migi o muite kudasai.", choices: ["こうですか？", "駅です。", "音楽が好きです。"], choicesRomaji: ["Kou desu ka?", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Ask 'like this?'" },
      { npc: "カメラマン：完璧です！", npcRomaji: "Kameraman: Kanpeki desu!", choices: ["ありがとうございます。", "違います。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Thank the photographer." },
      { npc: "カメラマン：もう何枚か撮りますね。", npcRomaji: "Kameraman: Mou nanmai ka torimasu ne.", choices: ["はい、お願いします。", "食べません。", "音楽です。"], choicesRomaji: ["Hai, onegaishimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say yes please." },
      { npc: "カメラマン：とてもいい写真が撮れました。", npcRomaji: "Kameraman: Totemo ii shashin ga toremashita.", choices: ["見せていただけますか。", "駅です。", "寒いです。"], choicesRomaji: ["Misete itadakemasu ka.", "Eki desu.", "Samui desu."], answer: 0, hint: "Ask to see them." },
      { npc: "カメラマン：もちろんです、どうぞ。", npcRomaji: "Kameraman: Mochiron desu, douzo.", choices: ["素敵です、ありがとうございます！", "さようなら。", "食べません。"], choicesRomaji: ["Suteki desu, arigatou gozaimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say they're lovely, thank you." },
    ]},
  { title: "Getting fitted for a suit", situation: "You order a navy suit for an upcoming interview.",
    turns: [
      { npc: "店員：スーツをお探しですか？", npcRomaji: "Ten'in: Suutsu o osagashi desu ka?", choices: ["はい、面接用のスーツが欲しいです。", "駅です。", "音楽です。"], choicesRomaji: ["Hai, mensetsu you no suutsu ga hoshii desu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say you need one for an interview." },
      { npc: "店員：色はどうしますか？", npcRomaji: "Ten'in: Iro wa dou shimasu ka?", choices: ["紺色がいいです。", "食べません。", "寒いです。"], choicesRomaji: ["Konjiro ga ii desu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say navy would be good." },
      { npc: "店員：サイズを測りますね。", npcRomaji: "Ten'in: Saizu o hakarimasu ne.", choices: ["お願いします。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Onegaishimasu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say please." },
      { npc: "店員：肩幅はこれぐらいですね。", npcRomaji: "Ten'in: Katahaba wa kore gurai desu ne.", choices: ["わかりました。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Wakarimashita.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say understood." },
      { npc: "店員：袖の丈を直しますか？", npcRomaji: "Ten'in: Sode no take o naoshimasu ka?", choices: ["はい、お願いします。", "違います。", "寒いです。"], choicesRomaji: ["Hai, onegaishimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say yes please, adjust the sleeves." },
      { npc: "店員：一週間で仕上がります。", npcRomaji: "Ten'in: Isshuukan de shiagarimasu.", choices: ["わかりました、ありがとうございます。", "食べません。", "音楽です。"], choicesRomaji: ["Wakarimashita, arigatou gozaimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say understood, thanks." },
      { npc: "店員：試着してみますか？", npcRomaji: "Ten'in: Shichaku shite mimasu ka?", choices: ["はい、お願いします。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, onegaishimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say yes please." },
      { npc: "店員：とてもよく似合っていますよ。", npcRomaji: "Ten'in: Totemo yoku niatte imasu yo.", choices: ["ありがとうございます！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank the tailor." },
    ]},
  { title: "Asking museum staff about an exhibition", situation: "You ask about a modern art exhibit and use an audio guide.",
    turns: [
      { npc: "係員：何かお手伝いしましょうか？", npcRomaji: "Kakariin: Nanika otetsudai shimashou ka?", choices: ["今の展示について知りたいです。", "駅です。", "寒いです。"], choicesRomaji: ["Ima no tenji ni tsuite shiritai desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Ask about the current exhibition." },
      { npc: "係員：現代アートの展示です。", npcRomaji: "Kakariin: Gendai aato no tenji desu.", choices: ["面白そうですね。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Omoshirosou desu ne.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say that sounds interesting." },
      { npc: "係員：音声ガイドはいかがですか？", npcRomaji: "Kakariin: Onsei gaido wa ikaga desu ka?", choices: ["はい、お願いします。", "食べません。", "雨です。"], choicesRomaji: ["Hai, onegaishimasu.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Say yes please." },
      { npc: "係員：こちらのイヤホンをどうぞ。", npcRomaji: "Kakariin: Kochira no iyahon o douzo.", choices: ["ありがとうございます。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Thank the staff member." },
      { npc: "係員：ご覧になる順番はこちらです。", npcRomaji: "Kakariin: Goran ni naru junban wa kochira desu.", choices: ["写真は撮ってもいいですか。", "違います。", "寒いです。"], choicesRomaji: ["Shashin wa totte mo ii desu ka.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Ask if you can take photos." },
      { npc: "係員：フラッシュなしなら大丈夫です。", npcRomaji: "Kakariin: Furasshu nashi nara daijoubu desu.", choices: ["わかりました、ありがとうございます。", "食べません。", "音楽です。"], choicesRomaji: ["Wakarimashita, arigatou gozaimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say understood, thanks." },
      { npc: "係員：ごゆっくりご覧ください。", npcRomaji: "Kakariin: Goyukkuri goran kudasai.", choices: ["はい、ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank them." },
      { npc: "係員：また何かあればお声がけください。", npcRomaji: "Kakariin: Mata nanika areba okoegake kudasai.", choices: ["わかりました、ありがとうございました！", "さようなら。", "食べません。"], choicesRomaji: ["Wakarimashita, arigatou gozaimashita!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say understood, thank you." },
    ]},
  { title: "Buying a gift at a department store", situation: "You pick out a wrapped scarf as a gift for a friend.",
    turns: [
      { npc: "店員：何かお探しですか？", npcRomaji: "Ten'in: Nanika osagashi desu ka?", choices: ["友達へのプレゼントを探しています。", "駅です。", "音楽です。"], choicesRomaji: ["Tomodachi e no purezento o sagashite imasu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say you're looking for a gift for a friend." },
      { npc: "店員：ご予算はどのくらいですか？", npcRomaji: "Ten'in: Goyosan wa dono kurai desu ka?", choices: ["五千円ぐらいです。", "食べません。", "寒いです。"], choicesRomaji: ["Gosen'en gurai desu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say about 5000 yen." },
      { npc: "店員：こちらのスカーフはいかがですか？", npcRomaji: "Ten'in: Kochira no sukaafu wa ikaga desu ka?", choices: ["きれいですね、見せてください。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Kirei desu ne, misete kudasai.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say it's beautiful, show me." },
      { npc: "店員：ラッピングもできますよ。", npcRomaji: "Ten'in: Rappingu mo dekimasu yo.", choices: ["お願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say please." },
      { npc: "店員：リボンの色はどうしますか？", npcRomaji: "Ten'in: Ribon no iro wa dou shimasu ka?", choices: ["赤いリボンでお願いします。", "違います。", "寒いです。"], choicesRomaji: ["Akai ribon de onegaishimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Ask for a red ribbon." },
      { npc: "店員：メッセージカードもお付けしますか？", npcRomaji: "Ten'in: Messeeji kaado mo otsuke shimasu ka?", choices: ["はい、お願いします。", "食べません。", "音楽です。"], choicesRomaji: ["Hai, onegaishimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say yes please." },
      { npc: "店員：かしこまりました、五千五百円です。", npcRomaji: "Ten'in: Kashikomarimashita, gosen gohyaku-en desu.", choices: ["はい、どうぞ。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, douzo.", "Eki desu.", "Samui desu."], answer: 0, hint: "Hand over the money." },
      { npc: "店員：喜んでもらえるといいですね。", npcRomaji: "Ten'in: Yorokonde moraeru to ii desu ne.", choices: ["ありがとうございます！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank them for the kind words." },
    ]},
  { title: "Asking a chef about dietary preferences", situation: "You explain you're vegetarian and the chef adjusts your meal.",
    turns: [
      { npc: "シェフ：アレルギーや苦手な食べ物はありますか？", npcRomaji: "Shefu: Arerugii ya nigate na tabemono wa arimasu ka?", choices: ["ベジタリアンです。", "駅です。", "寒いです。"], choicesRomaji: ["Bejitarian desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say you're vegetarian." },
      { npc: "シェフ：わかりました、お肉と魚は抜きますね。", npcRomaji: "Shefu: Wakarimashita, oniku to sakana wa nukimasu ne.", choices: ["ありがとうございます。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Thank the chef." },
      { npc: "シェフ：このスープには出汁を使っていますが大丈夫ですか？", npcRomaji: "Shefu: Kono suupu ni wa dashi o tsukatte imasu ga daijoubu desu ka?", choices: ["魚の出汁ですか？", "食べません。", "雨です。"], choicesRomaji: ["Sakana no dashi desu ka?", "Tabemasen.", "Ame desu."], answer: 0, hint: "Ask if it's fish stock." },
      { npc: "シェフ：昆布の出汁なので大丈夫ですよ。", npcRomaji: "Shefu: Konbu no dashi na node daijoubu desu yo.", choices: ["良かった、それなら大丈夫です。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Yokatta, sore nara daijoubu desu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say great, that's fine then." },
      { npc: "シェフ：他に気になることはありますか？", npcRomaji: "Shefu: Hoka ni ki ni naru koto wa arimasu ka?", choices: ["いいえ、大丈夫です。", "違います。", "寒いです。"], choicesRomaji: ["Iie, daijoubu desu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say no, you're fine." },
      { npc: "シェフ：特別なコースをご用意しますね。", npcRomaji: "Shefu: Tokubetsu na koosu o goyoui shimasu ne.", choices: ["ありがとうございます、楽しみです。", "食べません。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu, tanoshimi desu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say thanks, you're looking forward to it." },
      { npc: "シェフ：お待たせしました、どうぞ。", npcRomaji: "Shefu: Omatase shimashita, douzo.", choices: ["わあ、美味しそうです！", "駅です。", "寒いです。"], choicesRomaji: ["Waa, oishisou desu!", "Eki desu.", "Samui desu."], answer: 0, hint: "React that it looks delicious." },
      { npc: "シェフ：お口に合うといいのですが。", npcRomaji: "Shefu: Okuchi ni au to ii no desu ga.", choices: ["とても美味しかったです！", "さようなら。", "食べません。"], choicesRomaji: ["Totemo oishikatta desu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say it was very delicious." },
    ]},
  { title: "Signing up for a swimming class", situation: "You practice freestyle stroke and improve over the lesson.",
    turns: [
      { npc: "インストラクター：泳げますか？", npcRomaji: "Insutorakutaa: Oyogemasu ka?", choices: ["少しだけ泳げます。", "駅です。", "音楽です。"], choicesRomaji: ["Sukoshi dake oyogemasu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say you can swim a little." },
      { npc: "インストラクター：クロールを練習しましょう。", npcRomaji: "Insutorakutaa: Kurooru o renshuu shimashou.", choices: ["はい、お願いします。", "食べません。", "寒いです。"], choicesRomaji: ["Hai, onegaishimasu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say yes please." },
      { npc: "インストラクター：呼吸のタイミングが大事です。", npcRomaji: "Insutorakutaa: Kokyuu no taimingu ga daiji desu.", choices: ["わかりました。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Wakarimashita.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say understood." },
      { npc: "インストラクター：もう一度やってみましょう。", npcRomaji: "Insutorakutaa: Mou ichido yatte mimashou.", choices: ["はい、頑張ります。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Hai, ganbarimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say okay, you'll try hard." },
      { npc: "インストラクター：とても上手になりましたね！", npcRomaji: "Insutorakutaa: Totemo jouzu ni narimashita ne!", choices: ["ありがとうございます、嬉しいです。", "違います。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu, ureshii desu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Thank them, say you're happy." },
      { npc: "インストラクター：次は二十五メートル泳いでみましょう。", npcRomaji: "Insutorakutaa: Tsugi wa nijuugo meetoru oyoide mimashou.", choices: ["はい、やってみます。", "食べません。", "音楽です。"], choicesRomaji: ["Hai, yatte mimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say okay, you'll try." },
      { npc: "インストラクター：できましたね、素晴らしいです！", npcRomaji: "Insutorakutaa: Dekimashita ne, subarashii desu!", choices: ["本当ですか、嬉しいです！", "駅です。", "寒いです。"], choicesRomaji: ["Hontou desu ka, ureshii desu!", "Eki desu.", "Samui desu."], answer: 0, hint: "React happily." },
      { npc: "インストラクター：来週も頑張りましょう。", npcRomaji: "Insutorakutaa: Raishuu mo ganbarimashou.", choices: ["はい、よろしくお願いします！", "さようなら。", "食べません。"], choicesRomaji: ["Hai, yoroshiku onegaishimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Agree enthusiastically." },
    ]},
  { title: "Asking about internet plans at a phone store", situation: "You sign up for a new home internet plan.",
    turns: [
      { npc: "店員：インターネットのプランをお探しですか？", npcRomaji: "Ten'in: Intaanetto no puran o osagashi desu ka?", choices: ["はい、探しています。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, sagashite imasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say yes, you're looking." },
      { npc: "店員：どのくらいの速度が必要ですか？", npcRomaji: "Ten'in: Dono kurai no sokudo ga hitsuyou desu ka?", choices: ["動画をよく見るので速いのがいいです。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Douga o yoku miru node hayai no ga ii desu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say you watch a lot of video, so fast is good." },
      { npc: "店員：こちらのプランがおすすめです。", npcRomaji: "Ten'in: Kochira no puran ga osusume desu.", choices: ["月額はいくらですか。", "食べません。", "雨です。"], choicesRomaji: ["Getsugaku wa ikura desu ka.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Ask the monthly fee." },
      { npc: "店員：月に五千円です。", npcRomaji: "Ten'in: Tsuki ni gosen'en desu.", choices: ["わかりました、それにします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Wakarimashita, sore ni shimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say understood, you'll take it." },
      { npc: "店員：契約期間はどうしますか？", npcRomaji: "Ten'in: Keiyaku kikan wa dou shimasu ka?", choices: ["二年契約でお願いします。", "違います。", "寒いです。"], choicesRomaji: ["Ninen keiyaku de onegaishimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Ask for a 2-year contract." },
      { npc: "店員：工事はいつがいいですか？", npcRomaji: "Ten'in: Kouji wa itsu ga ii desu ka?", choices: ["来週の月曜日がいいです。", "食べません。", "音楽です。"], choicesRomaji: ["Raishuu no getsuyoubi ga ii desu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say next Monday works." },
      { npc: "店員：かしこまりました、手続きを進めますね。", npcRomaji: "Ten'in: Kashikomarimashita, tetsuzuki o susumemasu ne.", choices: ["お願いします。", "駅です。", "寒いです。"], choicesRomaji: ["Onegaishimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say please, go ahead." },
      { npc: "店員：ありがとうございました。", npcRomaji: "Ten'in: Arigatou gozaimashita.", choices: ["こちらこそ、ありがとうございます。", "さようなら。", "食べません。"], choicesRomaji: ["Kochira koso, arigatou gozaimasu.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank them back." },
    ]},
  { title: "Reporting a noise complaint to hotel front desk", situation: "You report noise from next door and get moved to a quieter room.",
    turns: [
      { npc: "フロント：どうされましたか？", npcRomaji: "Furonto: Dou saremashita ka?", choices: ["隣の部屋がうるさいです。", "駅です。", "音楽です。"], choicesRomaji: ["Tonari no heya ga urusai desu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say the room next door is noisy." },
      { npc: "フロント：申し訳ございません、確認いたします。", npcRomaji: "Furonto: Moushiwake gozaimasen, kakunin itashimasu.", choices: ["お願いします。", "食べません。", "寒いです。"], choicesRomaji: ["Onegaishimasu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say please (go check)." },
      { npc: "フロント：注意いたしました。", npcRomaji: "Furonto: Chuui itashimashita.", choices: ["ありがとうございます。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Arigatou gozaimasu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Thank the staff." },
      { npc: "フロント：お部屋を変更いたしましょうか？", npcRomaji: "Furonto: Oheya o henkou itashimashou ka?", choices: ["はい、お願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Hai, onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say yes please, change my room." },
      { npc: "フロント：静かなお部屋をご用意します。", npcRomaji: "Furonto: Shizuka na oheya o goyoui shimasu.", choices: ["ありがとうございます、助かります。", "違います。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu, tasukarimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Thank them, say that helps." },
      { npc: "フロント：ご不便をおかけして申し訳ございません。", npcRomaji: "Furonto: Gofuben o okake shite moushiwake gozaimasen.", choices: ["いいえ、大丈夫です。", "食べません。", "音楽です。"], choicesRomaji: ["Iie, daijoubu desu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say it's okay." },
      { npc: "フロント：新しいお部屋の鍵はこちらです。", npcRomaji: "Furonto: Atarashii oheya no kagi wa kochira desu.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank them for the new key." },
      { npc: "フロント：ごゆっくりお休みください。", npcRomaji: "Furonto: Goyukkuri oyasumi kudasai.", choices: ["ありがとうございました！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimashita!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank them warmly." },
    ]},
  { title: "Asking a tailor to alter clothes", situation: "You get pants hemmed and the waist taken in for an upcoming deadline.",
    turns: [
      { npc: "仕立て屋：どこを直しますか？", npcRomaji: "Shitateya: Doko o naoshimasu ka?", choices: ["裾を短くしてください。", "駅です。", "寒いです。"], choicesRomaji: ["Suso o mijikaku shite kudasai.", "Eki desu.", "Samui desu."], answer: 0, hint: "Ask to shorten the hem." },
      { npc: "仕立て屋：どのくらい短くしますか？", npcRomaji: "Shitateya: Dono kurai mijikaku shimasu ka?", choices: ["三センチぐらいお願いします。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["San senchi gurai onegaishimasu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say about 3 centimeters." },
      { npc: "仕立て屋：他に直すところはありますか？", npcRomaji: "Shitateya: Hoka ni naosu tokoro wa arimasu ka?", choices: ["ウエストも少し詰めてください。", "食べません。", "雨です。"], choicesRomaji: ["Uesuto mo sukoshi tsumete kudasai.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Ask to take in the waist too." },
      { npc: "仕立て屋：わかりました、測りますね。", npcRomaji: "Shitateya: Wakarimashita, hakarimasu ne.", choices: ["お願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say please." },
      { npc: "仕立て屋：いつまでに必要ですか？", npcRomaji: "Shitateya: Itsu made ni hitsuyou desu ka?", choices: ["来週の金曜日までにお願いします。", "違います。", "寒いです。"], choicesRomaji: ["Raishuu no kin'youbi made ni onegaishimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say by next Friday please." },
      { npc: "仕立て屋：間に合わせますね。", npcRomaji: "Shitateya: Maniawasemasu ne.", choices: ["ありがとうございます。", "食べません。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Thank the tailor." },
      { npc: "仕立て屋：仕上がりました、着てみてください。", npcRomaji: "Shitateya: Shiagarimashita, kite mite kudasai.", choices: ["ぴったりです！", "駅です。", "寒いです。"], choicesRomaji: ["Pittari desu!", "Eki desu.", "Samui desu."], answer: 0, hint: "Say it's a perfect fit." },
      { npc: "仕立て屋：良かったです。", npcRomaji: "Shitateya: Yokatta desu.", choices: ["ありがとうございました！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimashita!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank the tailor." },
    ]},
  { title: "Checking baggage at a hotel before checkout", situation: "You leave your luggage with the front desk for the day and pick it up later.",
    turns: [
      { npc: "フロント：お荷物をお預かりしましょうか？", npcRomaji: "Furonto: Onimotsu o oazukari shimashou ka?", choices: ["はい、お願いします。", "駅です。", "音楽です。"], choicesRomaji: ["Hai, onegaishimasu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say yes please." },
      { npc: "フロント：何時にお戻りですか？", npcRomaji: "Furonto: Nanji ni omodori desu ka?", choices: ["夕方五時ごろです。", "食べません。", "寒いです。"], choicesRomaji: ["Yuugata goji goro desu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say around 5pm." },
      { npc: "フロント：こちらの札をお持ちください。", npcRomaji: "Furonto: Kochira no fuda o omochi kudasai.", choices: ["はい、わかりました。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Hai, wakarimashita.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say understood." },
      { npc: "フロント：貴重品は別にお預かりできますよ。", npcRomaji: "Furonto: Kichouhin wa betsu ni oazukari dekimasu yo.", choices: ["お願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say please (yes, do that)." },
      { npc: "フロント：こちらの金庫に入れますね。", npcRomaji: "Furonto: Kochira no kinko ni iremasu ne.", choices: ["ありがとうございます。", "違います。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Thank them." },
      { npc: "フロント：お帰りなさいませ。", npcRomaji: "Furonto: Okaerinasaimase.", choices: ["荷物を受け取りたいです。", "食べません。", "音楽です。"], choicesRomaji: ["Nimotsu o uketoritai desu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say you'd like to pick up your luggage." },
      { npc: "フロント：札を見せてください。", npcRomaji: "Furonto: Fuda o misete kudasai.", choices: ["はい、どうぞ。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, douzo.", "Eki desu.", "Samui desu."], answer: 0, hint: "Hand over the tag." },
      { npc: "フロント：こちらがお荷物です。", npcRomaji: "Furonto: Kochira ga onimotsu desu.", choices: ["ありがとうございました！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimashita!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Thank the front desk." },
    ]},
  { title: "Asking for recommendations at a bookstore", situation: "You get a mystery novel recommendation and try a sample before buying.",
    turns: [
      { npc: "店員：何かお探しですか？", npcRomaji: "Ten'in: Nanika osagashi desu ka?", choices: ["おすすめの小説はありますか。", "駅です。", "寒いです。"], choicesRomaji: ["Osusume no shousetsu wa arimasu ka.", "Eki desu.", "Samui desu."], answer: 0, hint: "Ask for a recommended novel." },
      { npc: "店員：どんなジャンルがお好きですか？", npcRomaji: "Ten'in: Donna janru ga osuki desu ka?", choices: ["ミステリーが好きです。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Misuterii ga suki desu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Say you like mystery." },
      { npc: "店員：こちらが今人気です。", npcRomaji: "Ten'in: Kochira ga ima ninki desu.", choices: ["面白そうですね。", "食べません。", "雨です。"], choicesRomaji: ["Omoshirosou desu ne.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Say that sounds interesting." },
      { npc: "店員：試し読みもできますよ。", npcRomaji: "Ten'in: Tameshiyomi mo dekimasu yo.", choices: ["読んでみます。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Yonde mimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say you'll try reading it." },
      { npc: "店員：いかがでしたか？", npcRomaji: "Ten'in: Ikaga deshita ka?", choices: ["面白いです、買います。", "違います。", "寒いです。"], choicesRomaji: ["Omoshiroi desu, kaimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say it's interesting, you'll buy it." },
      { npc: "店員：他にも何冊かご紹介しましょうか？", npcRomaji: "Ten'in: Hoka ni mo nansatsu ka goshoukai shimashou ka?", choices: ["はい、お願いします。", "食べません。", "音楽です。"], choicesRomaji: ["Hai, onegaishimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say yes please." },
      { npc: "店員：こちらもおすすめですよ。", npcRomaji: "Ten'in: Kochira mo osusume desu yo.", choices: ["これもください。", "駅です。", "寒いです。"], choicesRomaji: ["Kore mo kudasai.", "Eki desu.", "Samui desu."], answer: 0, hint: "Say you'll take this one too." },
      { npc: "店員：合計で二千円です。", npcRomaji: "Ten'in: Goukei de nisen'en desu.", choices: ["はい、どうぞ。ありがとうございます。", "さようなら。", "食べません。"], choicesRomaji: ["Hai, douzo. Arigatou gozaimasu.", "Sayounara.", "Tabemasen."], answer: 0, hint: "Pay and thank the clerk." },
    ]},
  { title: "Ordering flowers for a special occasion", situation: "You order a pink carnation bouquet for Mother's Day.",
    turns: [
      { npc: "花屋：どんな花をお探しですか？", npcRomaji: "Hanaya: Donna hana o osagashi desu ka?", choices: ["母の日の花束が欲しいです。", "駅です。", "音楽です。"], choicesRomaji: ["Haha no hi no hanataba ga hoshii desu.", "Eki desu.", "Ongaku desu."], answer: 0, hint: "Say you'd like a Mother's Day bouquet." },
      { npc: "花屋：予算はどのくらいですか？", npcRomaji: "Hanaya: Yosan wa dono kurai desu ka?", choices: ["三千円ぐらいです。", "食べません。", "寒いです。"], choicesRomaji: ["Sanzen'en gurai desu.", "Tabemasen.", "Samui desu."], answer: 0, hint: "Say about 3000 yen." },
      { npc: "花屋：カーネーションはいかがですか？", npcRomaji: "Hanaya: Kaaneeshon wa ikaga desu ka?", choices: ["いいですね、それでお願いします。", "いいえ、走ります。", "雨です。"], choicesRomaji: ["Ii desu ne, sore de onegaishimasu.", "Iie, hashirimasu.", "Ame desu."], answer: 0, hint: "Say that's nice, please." },
      { npc: "花屋：色はどうしますか？", npcRomaji: "Hanaya: Iro wa dou shimasu ka?", choices: ["ピンクでお願いします。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Pinku de onegaishimasu.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Ask for pink." },
      { npc: "花屋：メッセージカードは付けますか？", npcRomaji: "Hanaya: Messeeji kaado wa tsukemasu ka?", choices: ["はい、お願いします。", "違います。", "寒いです。"], choicesRomaji: ["Hai, onegaishimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Say yes please." },
      { npc: "花屋：ラッピングの色はどうしますか？", npcRomaji: "Hanaya: Rappingu no iro wa dou shimasu ka?", choices: ["白でお願いします。", "食べません。", "音楽です。"], choicesRomaji: ["Shiro de onegaishimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Ask for white wrapping." },
      { npc: "花屋：とても素敵な花束になりました。", npcRomaji: "Hanaya: Totemo suteki na hanataba ni narimashita.", choices: ["ありがとうございます、きれいです。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu, kirei desu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank them, say it's beautiful." },
      { npc: "花屋：お母様、喜ばれると思いますよ。", npcRomaji: "Hanaya: Okaasama, yorokobareru to omoimasu yo.", choices: ["そうだといいです、ありがとうございます！", "さようなら。", "食べません。"], choicesRomaji: ["Sou da to ii desu, arigatou gozaimasu!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Say you hope so, thank you." },
    ]},
  { title: "Asking about parking at a public facility", situation: "You ask about parking fees and accessible spaces at a facility.",
    turns: [
      { npc: "係員：駐車場をお探しですか？", npcRomaji: "Kakariin: Chuushajou o osagashi desu ka?", choices: ["はい、駐車場はどこですか。", "駅です。", "寒いです。"], choicesRomaji: ["Hai, chuushajou wa doko desu ka.", "Eki desu.", "Samui desu."], answer: 0, hint: "Ask where the parking lot is." },
      { npc: "係員：あちらの建物の裏です。", npcRomaji: "Kakariin: Achira no tatemono no ura desu.", choices: ["ありがとうございます。", "いいえ、走ります。", "音楽です。"], choicesRomaji: ["Arigatou gozaimasu.", "Iie, hashirimasu.", "Ongaku desu."], answer: 0, hint: "Thank them for the directions." },
      { npc: "係員：最初の一時間は無料です。", npcRomaji: "Kakariin: Saisho no ichijikan wa muryou desu.", choices: ["その後はいくらですか。", "食べません。", "雨です。"], choicesRomaji: ["Sono ato wa ikura desu ka.", "Tabemasen.", "Ame desu."], answer: 0, hint: "Ask how much it costs after that." },
      { npc: "係員：一時間ごとに二百円です。", npcRomaji: "Kakariin: Ichijikan goto ni nihyaku-en desu.", choices: ["わかりました。", "駅です。", "音楽が好きです。"], choicesRomaji: ["Wakarimashita.", "Eki desu.", "Ongaku ga suki desu."], answer: 0, hint: "Say understood." },
      { npc: "係員：障害者用のスペースもありますよ。", npcRomaji: "Kakariin: Shougaisha you no supeesu mo arimasu yo.", choices: ["教えてくれてありがとうございます。", "違います。", "寒いです。"], choicesRomaji: ["Oshiete kurete arigatou gozaimasu.", "Chigaimasu.", "Samui desu."], answer: 0, hint: "Thank them for letting you know." },
      { npc: "係員：満車の場合は近くの駐車場もあります。", npcRomaji: "Kakariin: Mansha no baai wa chikaku no chuushajou mo arimasu.", choices: ["わかりました、ありがとうございます。", "食べません。", "音楽です。"], choicesRomaji: ["Wakarimashita, arigatou gozaimasu.", "Tabemasen.", "Ongaku desu."], answer: 0, hint: "Say understood, thanks." },
      { npc: "係員：出口はあちらです。", npcRomaji: "Kakariin: Deguchi wa achira desu.", choices: ["ありがとうございます。", "駅です。", "寒いです。"], choicesRomaji: ["Arigatou gozaimasu.", "Eki desu.", "Samui desu."], answer: 0, hint: "Thank them for pointing out the exit." },
      { npc: "係員：良い一日を。", npcRomaji: "Kakariin: Ii ichinichi o.", choices: ["ありがとうございます、良い一日を！", "さようなら。", "食べません。"], choicesRomaji: ["Arigatou gozaimasu, ii ichinichi o!", "Sayounara.", "Tabemasen."], answer: 0, hint: "Wish them a good day too." },
    ]},
];

/* =========================================================================
   PERSON / PRONOUN CONJUGATION DATA
   Japanese verbs do NOT change form based on the subject (I/you/he/she/we/
   they/y'all) — only the subject + は changes. This data drives a visual
   table that makes that contrast (vs. English) obvious.
   ========================================================================= */

const PRONOUNS = [
  { en: "I", jp: "私", romaji: "Watashi", thirdSingular: false, presentBe: "am", pastBe: "was" },
  { en: "You", jp: "あなた", romaji: "Anata", thirdSingular: false, presentBe: "are", pastBe: "were" },
  { en: "He", jp: "彼", romaji: "Kare", thirdSingular: true, presentBe: "is", pastBe: "was" },
  { en: "She", jp: "彼女", romaji: "Kanojo", thirdSingular: true, presentBe: "is", pastBe: "was" },
  { en: "We", jp: "私たち", romaji: "Watashitachi", thirdSingular: false, presentBe: "are", pastBe: "were" },
  { en: "They", jp: "彼ら", romaji: "Karera", thirdSingular: false, presentBe: "are", pastBe: "were" },
  { en: "Y'all", jp: "あなたたち", romaji: "Anatatachi", thirdSingular: false, presentBe: "are", pastBe: "were" },
];

const CONJ_TABLES = [
  {
    id: "present-aff", title: "Present / Future Affirmative", verbNote: "勉強する — \"to study\" (dictionary form)",
    noSubject: false,
    preJP: "毎日", verbJP: "勉強します", postJP: "。",
    preRomaji: "mainichi ", verbRomaji: "benkyou shimasu", postRomaji: ".",
    meaning: (p) => `${p.en} ${p.thirdSingular ? "studies" : "study"} every day.`,
  },
  {
    id: "present-neg", title: "Present / Future Negative", verbNote: "食べる — \"to eat\" (dictionary form)",
    noSubject: false,
    preJP: "肉を", verbJP: "食べません", postJP: "。",
    preRomaji: "niku o ", verbRomaji: "tabemasen", postRomaji: ".",
    meaning: (p) => `${p.en} ${p.thirdSingular ? "doesn't" : "don't"} eat meat.`,
  },
  {
    id: "past-aff", title: "Past Affirmative", verbNote: "会う — \"to meet\" (dictionary form)",
    noSubject: false,
    preJP: "昨日、友達に", verbJP: "会いました", postJP: "。",
    preRomaji: "kinou, tomodachi ni ", verbRomaji: "aimashita", postRomaji: ".",
    meaning: (p) => `${p.en} met a friend yesterday.`,
  },
  {
    id: "past-neg", title: "Past Negative", verbNote: "する — \"to do\" (dictionary form)",
    noSubject: false,
    preJP: "宿題を", verbJP: "しませんでした", postJP: "。",
    preRomaji: "shukudai o ", verbRomaji: "shimasen deshita", postRomaji: ".",
    meaning: (p) => `${p.en} didn't do homework.`,
  },
  {
    id: "te-form", title: "て-form (progressive: 〜ている)", verbNote: "勉強する — \"to study\" (dictionary form)",
    noSubject: false,
    preJP: "今、", verbJP: "勉強しています", postJP: "。",
    preRomaji: "ima, ", verbRomaji: "benkyou shite imasu", postRomaji: ".",
    meaning: (p) => `${p.en} ${p.presentBe} studying now.`,
  },
  {
    id: "potential", title: "Potential Form (can do)", verbNote: "話す → 話せる — \"to speak\" (potential form)",
    noSubject: false,
    preJP: "日本語が", verbJP: "話せます", postJP: "。",
    preRomaji: "nihongo ga ", verbRomaji: "hanasemasu", postRomaji: ".",
    meaning: (p) => `${p.en} can speak Japanese.`,
  },
  {
    id: "volitional", title: "Volitional Form (let's / shall)", verbNote: "行く → 行きましょう — \"to go\" (volitional form)",
    noSubject: false,
    preJP: "一緒に", verbJP: "行きましょう", postJP: "。",
    preRomaji: "issho ni ", verbRomaji: "ikimashou", postRomaji: ".",
    meaning: (p) => `${p.en} says, "Let's go together."`,
  },
  {
    id: "passive", title: "Passive Form", verbNote: "褒める → 褒められる — \"to praise\" (passive form)",
    noSubject: false,
    preJP: "先生に", verbJP: "褒められました", postJP: "。",
    preRomaji: "sensei ni ", verbRomaji: "homeraremashita", postRomaji: ".",
    meaning: (p) => `${p.en} ${p.pastBe} praised by the teacher.`,
  },
  {
    id: "causative", title: "Causative Form (make/let someone do)", verbNote: "食べる → 食べさせる — \"to eat\" (causative form)",
    noSubject: false,
    preJP: "子供に野菜を", verbJP: "食べさせます", postJP: "。",
    preRomaji: "kodomo ni yasai o ", verbRomaji: "tabesasemasu", postRomaji: ".",
    meaning: (p) => `${p.en} ${p.thirdSingular ? "makes" : "make"} the child eat vegetables.`,
  },
  {
    id: "conditional", title: "Conditional Form (if / when)", verbNote: "行く — \"to go\" (dictionary form, negative)",
    noSubject: false,
    preJP: "雨が降ったら、", verbJP: "行きません", postJP: "。",
    preRomaji: "ame ga futtara, ", verbRomaji: "ikimasen", postRomaji: ".",
    meaning: (p) => `If it rains, ${p.en} won't go.`,
  },
  {
    id: "imperative", title: "Imperative Form (command)", verbNote: "止まる → 止まれ — \"to stop\" (command form)",
    noSubject: true,
    preJP: "", verbJP: "止まれ", postJP: "！",
    preRomaji: "", verbRomaji: "Tomare", postRomaji: "!",
    meaning: () => `"Stop!" — the command form never changes, no matter who's involved.`,
  },
];



const JP_SERIF =
  "'Shippori Mincho', 'Hiragino Mincho ProN', 'Yu Mincho', 'Noto Serif JP', 'MS Mincho', serif";
const JP_SANS =
  "'Zen Kaku Gothic New', 'Hiragino Kaku Gothic ProN', 'Hiragino Sans', 'Yu Gothic', 'Meiryo', 'Noto Sans JP', 'MS Gothic', sans-serif";

/* =========================================================================
   SENTENCE ORDER & PARTICLES
   Teaches [Time] + [Topic/Subject + particle] + [Object/Place + particle] +
   [Verb], including sentences with no time slot, plus a particle guide and
   two interactive exercises (particle matching + daily sentence ordering).
   ========================================================================= */

// Example sentences illustrating the structure — mix of with/without time.
const STRUCTURE_EXAMPLES = [
  {
    hasTime: true,
    segments: [
      { text: "今日", romaji: "Kyou", kind: "time" },
      { text: "私は", romaji: "Watashi wa", kind: "subject" },
      { text: "ご飯を", romaji: "Gohan o", kind: "object" },
      { text: "食べます。", romaji: "Tabemasu.", kind: "verb" },
    ],
    meaning: "Today, I eat a meal.",
  },
  {
    hasTime: true,
    segments: [
      { text: "明日", romaji: "Ashita", kind: "time" },
      { text: "友達は", romaji: "Tomodachi wa", kind: "subject" },
      { text: "学校に", romaji: "Gakkou ni", kind: "object" },
      { text: "行きます。", romaji: "Ikimasu.", kind: "verb" },
    ],
    meaning: "Tomorrow, my friend goes to school.",
  },
  {
    hasTime: false,
    segments: [
      { text: "私は", romaji: "Watashi wa", kind: "subject" },
      { text: "水を", romaji: "Mizu o", kind: "object" },
      { text: "飲みます。", romaji: "Nomimasu.", kind: "verb" },
    ],
    meaning: "I drink water. (no time — still grammatical)",
  },
  {
    hasTime: false,
    segments: [
      { text: "彼女は", romaji: "Kanojo wa", kind: "subject" },
      { text: "図書館に", romaji: "Toshokan ni", kind: "object" },
      { text: "行きます。", romaji: "Ikimasu.", kind: "verb" },
    ],
    meaning: "She goes to the library. (no time needed)",
  },
  {
    hasTime: true,
    segments: [
      { text: "毎日", romaji: "Mainichi", kind: "time" },
      { text: "先生は", romaji: "Sensei wa", kind: "subject" },
      { text: "本を", romaji: "Hon o", kind: "object" },
      { text: "読みます。", romaji: "Yomimasu.", kind: "verb" },
    ],
    meaning: "Every day, the teacher reads a book.",
  },
  {
    hasTime: false,
    segments: [
      { text: "猫は", romaji: "Neko wa", kind: "subject" },
      { text: "寝ます。", romaji: "Nemasu.", kind: "verb" },
    ],
    meaning: "The cat sleeps. (no object/place slot either — just subject + verb)",
  },
];

const SEGMENT_COLORS = {
  time: "#b3413e",
  subject: "#3a4a6b",
  object: "#4a7a52",
  verb: "#8a5a2b",
};
const SEGMENT_LABELS = {
  time: "Time",
  subject: "Topic / Subject + particle",
  object: "Object / Place + particle",
  verb: "Verb",
};

// Particle reference guide
const PARTICLES = [
  { particle: "は", name: "wa — Topic marker", usage: "Marks what the sentence is about (\"as for ~\"). Often the most natural default for the subject of a simple sentence.", example: { jp: "私は学生です。", romaji: "Watashi wa gakusei desu.", en: "I am a student." } },
  { particle: "が", name: "ga — Subject marker", usage: "Marks the grammatical subject — often for new information, with certain verbs/adjectives (like/dislike, existence, natural phenomena).", example: { jp: "雨が降っています。", romaji: "Ame ga futte imasu.", en: "It's raining." } },
  { particle: "を", name: "o — Direct object marker", usage: "Marks the thing directly receiving the action of a transitive verb.", example: { jp: "ご飯を食べます。", romaji: "Gohan o tabemasu.", en: "I eat a meal." } },
  { particle: "に", name: "ni — Destination / specific time / indirect object", usage: "Marks a destination (\"to\"), a specific point in time (\"at\"), or the receiver of an action.", example: { jp: "学校に行きます。", romaji: "Gakkou ni ikimasu.", en: "I go to school." } },
  { particle: "で", name: "de — Location of action / means", usage: "Marks where an action takes place (\"at/in\"), or the tool/method used (\"by/with\").", example: { jp: "図書館で勉強します。", romaji: "Toshokan de benkyou shimasu.", en: "I study at the library." } },
  { particle: "の", name: "no — Possessive / modifier", usage: "Connects two nouns, often showing possession (\"'s\") or description (\"of\").", example: { jp: "私の本です。", romaji: "Watashi no hon desu.", en: "It's my book." } },
  { particle: "と", name: "to — \"and\" / \"with\"", usage: "Lists items exhaustively (\"A and B\", nothing else) or marks who you do something with.", example: { jp: "友達と映画を見ます。", romaji: "Tomodachi to eiga o mimasu.", en: "I watch a movie with a friend." } },
  { particle: "も", name: "mo — \"also / too\"", usage: "Replaces は/が/を to add the meaning \"also\" or \"too\".", example: { jp: "私も学生です。", romaji: "Watashi mo gakusei desu.", en: "I am also a student." } },
  { particle: "や", name: "ya — \"and\" (non-exhaustive)", usage: "Lists a few examples from a longer, implied list (\"A and B, among others\").", example: { jp: "机の上に本やペンがあります。", romaji: "Tsukue no ue ni hon ya pen ga arimasu.", en: "There are things like books and pens on the desk." } },
  { particle: "から", name: "kara — \"from\"", usage: "Marks a starting point in time or place.", example: { jp: "九時から働きます。", romaji: "Kuji kara hatarakimasu.", en: "I work from 9 o'clock." } },
  { particle: "まで", name: "made — \"until / up to\"", usage: "Marks an ending point in time or place.", example: { jp: "五時まで働きます。", romaji: "Goji made hatarakimasu.", en: "I work until 5 o'clock." } },
];

const ALL_PARTICLE_SYMBOLS = ["は", "が", "を", "に", "で", "の", "と", "も", "や", "から", "まで"];

// Particle-matching exercise: English phrase -> correct particle
const PARTICLE_EXERCISE = [
  { phrase: "going to Chuck E Cheese", answer: "に", distractors: ["を", "で", "と"] },
  { phrase: "eat chicken", answer: "を", distractors: ["に", "で", "と"] },
  { phrase: "study at the library", answer: "で", distractors: ["に", "を", "から"] },
  { phrase: "with my friend", answer: "と", distractors: ["の", "は", "や"] },
  { phrase: "my friend's book", answer: "の", distractors: ["が", "を", "に"] },
  { phrase: "I am also tired", answer: "も", distractors: ["は", "が", "と"] },
  { phrase: "from Tokyo", answer: "から", distractors: ["まで", "に", "で"] },
  { phrase: "until Friday", answer: "まで", distractors: ["から", "に", "で"] },
  { phrase: "cats and dogs, among other pets", answer: "や", distractors: ["と", "の", "は"] },
  { phrase: "read a book", answer: "を", distractors: ["に", "で", "が"] },
  { phrase: "go to the park", answer: "に", distractors: ["で", "を", "から"] },
  { phrase: "write with a pen", answer: "で", distractors: ["に", "を", "と"] },
  { phrase: "meet with Tanaka", answer: "と", distractors: ["に", "で", "の"] },
  { phrase: "as for me, I'm a teacher", answer: "は", distractors: ["が", "を", "に"] },
  { phrase: "it's raining", answer: "が", distractors: ["は", "を", "に"] },
  { phrase: "drink coffee", answer: "を", distractors: ["で", "に", "の"] },
  { phrase: "cook at home", answer: "で", distractors: ["に", "を", "から"] },
  { phrase: "walk to school", answer: "に", distractors: ["で", "を", "まで"] },
  { phrase: "friend's house", answer: "の", distractors: ["が", "を", "で"] },
  { phrase: "wake up at seven o'clock", answer: "に", distractors: ["で", "を", "から"] },
  { phrase: "I like cats", answer: "が", distractors: ["を", "は", "に"] },
  { phrase: "go by train", answer: "で", distractors: ["に", "を", "と"] },
  { phrase: "study until nine", answer: "まで", distractors: ["から", "に", "で"] },
  { phrase: "work from Monday", answer: "から", distractors: ["まで", "に", "で"] },
  { phrase: "buy clothes", answer: "を", distractors: ["に", "で", "の"] },
];

// Pools used to generate the 25-question daily sentence-ordering exercise
const ORDER_TIMES = [
  { jp: "今日", romaji: "Kyou", en: "today" },
  { jp: "明日", romaji: "Ashita", en: "tomorrow" },
  { jp: "毎日", romaji: "Mainichi", en: "every day" },
  { jp: "今朝", romaji: "Kesa", en: "this morning" },
  { jp: "昨日", romaji: "Kinou", en: "yesterday" },
  { jp: "今", romaji: "Ima", en: "now" },
  { jp: "来週", romaji: "Raishuu", en: "next week" },
];

const ORDER_SUBJECTS = [
  { jp: "私", romaji: "Watashi", en: "I" },
  { jp: "あなた", romaji: "Anata", en: "you" },
  { jp: "彼", romaji: "Kare", en: "he" },
  { jp: "彼女", romaji: "Kanojo", en: "she" },
  { jp: "友達", romaji: "Tomodachi", en: "my friend" },
  { jp: "先生", romaji: "Sensei", en: "the teacher" },
  { jp: "学生", romaji: "Gakusei", en: "the student" },
  { jp: "猫", romaji: "Neko", en: "the cat" },
];

const ORDER_PAIRS = [
  // object + を + transitive verb
  { particle: "を", noun: "ご飯", nounRomaji: "Gohan", nounEn: "a meal", verb: "食べます", verbRomaji: "Tabemasu", verbEn: "eats" },
  { particle: "を", noun: "水", nounRomaji: "Mizu", nounEn: "water", verb: "飲みます", verbRomaji: "Nomimasu", verbEn: "drinks" },
  { particle: "を", noun: "本", nounRomaji: "Hon", nounEn: "a book", verb: "読みます", verbRomaji: "Yomimasu", verbEn: "reads" },
  { particle: "を", noun: "手紙", nounRomaji: "Tegami", nounEn: "a letter", verb: "書きます", verbRomaji: "Kakimasu", verbEn: "writes" },
  { particle: "を", noun: "映画", nounRomaji: "Eiga", nounEn: "a movie", verb: "見ます", verbRomaji: "Mimasu", verbEn: "watches" },
  { particle: "を", noun: "服", nounRomaji: "Fuku", nounEn: "clothes", verb: "買います", verbRomaji: "Kaimasu", verbEn: "buys" },
  { particle: "を", noun: "コーヒー", nounRomaji: "Koohii", nounEn: "coffee", verb: "飲みます", verbRomaji: "Nomimasu", verbEn: "drinks" },
  { particle: "を", noun: "音楽", nounRomaji: "Ongaku", nounEn: "music", verb: "聞きます", verbRomaji: "Kikimasu", verbEn: "listens to" },
  // place + に + motion verb
  { particle: "に", noun: "学校", nounRomaji: "Gakkou", nounEn: "school", verb: "行きます", verbRomaji: "Ikimasu", verbEn: "goes to" },
  { particle: "に", noun: "公園", nounRomaji: "Kouen", nounEn: "the park", verb: "行きます", verbRomaji: "Ikimasu", verbEn: "goes to" },
  { particle: "に", noun: "家", nounRomaji: "Ie", nounEn: "home", verb: "帰ります", verbRomaji: "Kaerimasu", verbEn: "returns to" },
  { particle: "に", noun: "図書館", nounRomaji: "Toshokan", nounEn: "the library", verb: "行きます", verbRomaji: "Ikimasu", verbEn: "goes to" },
  { particle: "に", noun: "病院", nounRomaji: "Byouin", nounEn: "the hospital", verb: "行きます", verbRomaji: "Ikimasu", verbEn: "goes to" },
  { particle: "に", noun: "東京", nounRomaji: "Toukyou", nounEn: "Tokyo", verb: "行きます", verbRomaji: "Ikimasu", verbEn: "goes to" },
  { particle: "に", noun: "会社", nounRomaji: "Kaisha", nounEn: "the office", verb: "行きます", verbRomaji: "Ikimasu", verbEn: "goes to" },
  { particle: "に", noun: "駅", nounRomaji: "Eki", nounEn: "the station", verb: "行きます", verbRomaji: "Ikimasu", verbEn: "goes to" },
];

// Deterministic seeded RNG (mulberry32) so "today's" 25 questions are the
// same for everyone all day, but different from yesterday's / tomorrow's.
function hashStr(s) {
  let h = 1779033703 ^ s.length;
  for (let i = 0; i < s.length; i++) {
    h = Math.imul(h ^ s.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822519);
    h = Math.imul(h ^ (h >>> 13), 3266489917);
    h = (h ^= h >>> 16) >>> 0;
    return h;
  };
}
function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function todaySeed() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function seededShuffle(arr, rng) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDailyOrderQuestions(seedStr, count) {
  const seedGen = hashStr(seedStr);
  const rng = mulberry32(seedGen());
  const used = new Set();
  const questions = [];
  let guard = 0;
  while (questions.length < count && guard < 5000) {
    guard++;
    const subj = ORDER_SUBJECTS[Math.floor(rng() * ORDER_SUBJECTS.length)];
    const pair = ORDER_PAIRS[Math.floor(rng() * ORDER_PAIRS.length)];
    const includeTime = rng() < 0.55;
    const time = includeTime ? ORDER_TIMES[Math.floor(rng() * ORDER_TIMES.length)] : null;
    const key = `${subj.jp}|${pair.noun}|${pair.verb}|${time ? time.jp : "none"}`;
    if (used.has(key)) continue;
    used.add(key);

    const tokens = [];
    if (time) tokens.push({ text: time.jp, romaji: time.romaji, kind: "time" });
    tokens.push({ text: `${subj.jp}は`, romaji: `${subj.romaji} wa`, kind: "subject" });
    tokens.push({ text: `${pair.noun}${pair.particle}`, romaji: `${pair.nounRomaji} ${pair.particle === "を" ? "o" : "ni"}`, kind: "object" });
    tokens.push({ text: pair.verb, romaji: pair.verbRomaji, kind: "verb" });

    const meaning = capitalize(`${time ? time.en + ", " : ""}${subj.en} ${pair.verbEn} ${pair.nounEn}.`);
    const shuffled = seededShuffle(
      tokens.map((t, i) => ({ ...t, origIndex: i })),
      rng
    );

    questions.push({ correctTokens: tokens, shuffledTokens: shuffled, meaning });
  }
  return questions;
}
function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick(arr, n) {
  return shuffle(arr).slice(0, Math.min(n, arr.length));
}

/* =========================================================================
   UI PRIMITIVES
   ========================================================================= */

const Stamp = ({ show, text, tone, onClick }) => (
  <div
    style={{
      opacity: show ? 1 : 0,
      transform: show ? "scale(1) rotate(-8deg)" : "scale(0.4) rotate(-8deg)",
      transition: "all .28s cubic-bezier(.34,1.56,.64,1)",
      pointerEvents: onClick && show ? "auto" : "none",
    }}
    className="absolute inset-0 flex items-center justify-center z-20"
  >
    <div
      onClick={onClick}
      style={{
        border: `4px solid ${tone === "good" ? "#b3413e" : "#3a4a6b"}`,
        color: tone === "good" ? "#b3413e" : "#3a4a6b",
        fontFamily: JP_SERIF,
        cursor: onClick ? "pointer" : "default",
      }}
      className="px-6 py-2 rounded-sm text-2xl md:text-3xl font-bold tracking-widest bg-[#f4efe2]/90 shadow-lg"
    >
      {text}
    </div>
  </div>
);

const Pill = ({ active, children, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
      active
        ? "bg-[#3a4a6b] text-[#f4efe2] border-[#3a4a6b]"
        : "bg-transparent text-[#3a4a6b] border-[#3a4a6b]/30 hover:border-[#3a4a6b]"
    }`}
  >
    {children}
  </button>
);

/* =========================================================================
   TEXT-TO-SPEECH (Japanese, prefers a female voice)
   Uses the browser's built-in Web Speech API — no external service, but it
   depends on the browser/OS having a Japanese voice installed.
   ========================================================================= */

function getJaVoicesLive() {
  if (typeof window === "undefined" || !window.speechSynthesis) return [];
  // Query live rather than relying only on a cached snapshot — some browsers
  // (notably Safari) don't reliably fire onvoiceschanged.
  return window.speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith("ja"));
}

function pickJapaneseFemaleVoice() {
  const ja = getJaVoicesLive();
  if (ja.length === 0) return null;
  const femaleHints = ["female", "nanami", "kyoko", "mizuki", "haruka", "sayaka", "ayumi", "o-ren", "sakura", "nozomi", "女性"];
  const femaleMatch = ja.find((v) => femaleHints.some((h) => v.name.toLowerCase().includes(h)));
  return femaleMatch || ja[0];
}

// Strips a trailing English gloss like "…です。 (it's fine)" before speaking.
function jpOnly(text) {
  if (!text) return "";
  return text.replace(/\s*\([^)]*\)\s*$/, "").trim();
}

function speakJapanese(text) {
  if (typeof window === "undefined" || !window.speechSynthesis || !text) return;
  const synth = window.speechSynthesis;
  // Chrome can silently drop an utterance spoken immediately after cancel();
  // a cancel + resume + short delay avoids that, and also un-sticks Chrome's
  // "paused after inactivity" bug.
  synth.cancel();
  synth.resume();
  const utter = new SpeechSynthesisUtterance(jpOnly(text));
  utter.lang = "ja-JP";
  const voice = pickJapaneseFemaleVoice();
  if (voice) utter.voice = voice;
  utter.rate = 0.92;
  utter.pitch = 1.05;
  setTimeout(() => {
    try {
      synth.speak(utter);
    } catch (e) {
      /* no-op: surfaced via the status banner instead */
    }
  }, 30);
}

// Tracks whether TTS is usable at all, so the UI can explain silence instead
// of failing invisibly.
function useJapaneseVoiceStatus() {
  const [status, setStatus] = useState("checking"); // checking | unsupported | no-japanese | ok
  useEffect(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      setStatus("unsupported");
      return;
    }
    const check = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) return false;
      const hasJa = voices.some((v) => v.lang && v.lang.toLowerCase().startsWith("ja"));
      setStatus(hasJa ? "ok" : "no-japanese");
      return true;
    };
    if (check()) return;
    window.speechSynthesis.onvoiceschanged = check;
    // Fallback poll — some browsers never fire onvoiceschanged.
    let tries = 0;
    const interval = setInterval(() => {
      tries++;
      if (check() || tries > 12) clearInterval(interval);
    }, 350);
    return () => clearInterval(interval);
  }, []);
  return status;
}

function containsJapanese(text) {
  return /[\u3040-\u30ff\u3400-\u9fff\uff66-\uff9f]/.test(text || "");
}

function SpeakButton({ text, size = "text-base", className = "" }) {
  if (!text || !containsJapanese(text)) return null;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        speakJapanese(text);
      }}
      aria-label="Listen to Japanese audio"
      title="Listen"
      className={`inline-flex items-center justify-center rounded-full leading-none hover:bg-[#3a4a6b]/10 active:scale-95 transition-all ${size} ${className}`}
    >
      🔊
    </button>
  );
}

/* =========================================================================
   FLASHCARDS
   ========================================================================= */

function Flashcards() {
  const [deck, setDeck] = useState(() => shuffle(WORDS));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(() => new Set());

  const card = deck[idx];

  const next = (mark) => {
    if (mark === "known") setKnown((s) => new Set(s).add(card.id));
    setFlipped(false);
    setTimeout(() => setIdx((i) => (i + 1) % deck.length), 120);
  };

  const reshuffle = () => {
    setDeck(shuffle(WORDS));
    setIdx(0);
    setFlipped(false);
    setKnown(new Set());
  };

  return (
    <div className="flex flex-col items-center gap-6 py-6">
      <div className="flex items-center gap-4 text-sm text-[#3a4a6b]/70">
        <span>Card {idx + 1} / {deck.length}</span>
        <span>·</span>
        <span>{known.size} marked known</span>
        <button onClick={reshuffle} className="underline hover:text-[#3a4a6b]">reshuffle deck</button>
      </div>

      <div
        onClick={() => setFlipped((f) => !f)}
        className="relative w-full max-w-md aspect-[4/3] cursor-pointer select-none"
        style={{ perspective: 1200 }}
      >
        <div
          className="absolute inset-0 rounded-2xl shadow-xl transition-transform duration-500"
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* front */}
          <div
            className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center gap-3 border-2 border-[#3a4a6b]/15"
            style={{ backfaceVisibility: "hidden", background: "#f4efe2" }}
          >
            <span className="text-sm tracking-[0.3em] text-[#3a4a6b]/50 uppercase">Vocabulary</span>
            <span style={{ fontFamily: JP_SERIF }} className="text-5xl text-[#2b2b2b]">
              {card.kana}
            </span>
            <span className="text-base italic text-[#3a4a6b]/60">{card.romaji}</span>
            <SpeakButton text={card.kana} size="text-2xl" className="mt-1 w-10 h-10" />
            <span className="text-sm text-[#3a4a6b]/40 mt-2">tap to reveal meaning</span>
          </div>
          {/* back */}
          <div
            className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center gap-3 border-2 border-[#3a4a6b]/15"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", background: "#3a4a6b" }}
          >
            <span className="text-sm tracking-[0.3em] text-[#f4efe2]/60 uppercase">Meaning</span>
            <span className="text-3xl text-[#f4efe2] font-semibold text-center px-6">{card.meaning}</span>
            <span className="text-base text-[#f4efe2]/70 italic">{card.romaji}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => next("unknown")}
          className="px-5 py-2 rounded-full border border-[#3a4a6b]/30 text-[#3a4a6b] hover:bg-[#3a4a6b]/5"
        >
          Still learning
        </button>
        <button
          onClick={() => next("known")}
          className="px-5 py-2 rounded-full bg-[#b3413e] text-[#f4efe2] hover:opacity-90"
        >
          I know this →
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   VOCAB TEST
   ========================================================================= */

function VocabTest() {
  const [size, setSize] = useState(25);
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]); // index chosen per question, or null
  const [qi, setQi] = useState(0);
  const [done, setDone] = useState(false);
  const [reviewing, setReviewing] = useState(false);

  const buildQuestions = (n) => {
    const chosen = pick(WORDS, n);
    return chosen.map((w) => {
      const distractors = pick(
        WORDS.filter((x) => x.id !== w.id),
        3
      ).map((x) => x.meaning);
      const choices = shuffle([w.meaning, ...distractors]);
      return { word: w, choices, answer: choices.indexOf(w.meaning) };
    });
  };

  const start = () => {
    const qs = buildQuestions(size);
    setQuestions(qs);
    setAnswers(Array(qs.length).fill(null));
    setQi(0);
    setDone(false);
    setReviewing(false);
    setStarted(true);
  };

  const choose = (i) => {
    setAnswers((a) => {
      const copy = [...a];
      copy[qi] = i;
      return copy;
    });
  };

  const goNext = () => {
    if (qi + 1 < questions.length) setQi(qi + 1);
    else setDone(true);
  };
  const goBack = () => {
    if (qi > 0) setQi(qi - 1);
  };

  const score = answers.reduce((s, a, i) => s + (a === questions[i]?.answer ? 1 : 0), 0);

  if (!started) {
    return (
      <div className="flex flex-col items-center gap-8 py-10">
        <p className="text-[#3a4a6b]/70 text-center max-w-sm">
          Choose how many words to be tested on. Questions are pulled at random from the vocabulary bank.
        </p>
        <div className="flex gap-3 flex-wrap justify-center">
          {[25, 50, 75, 100].map((n) => (
            <Pill key={n} active={size === n} onClick={() => setSize(n)}>
              {n} words
            </Pill>
          ))}
        </div>
        <button
          onClick={start}
          className="px-8 py-3 rounded-full bg-[#3a4a6b] text-[#f4efe2] font-medium hover:opacity-90"
        >
          Start test
        </button>
      </div>
    );
  }

  if (done && !reviewing) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="flex flex-col items-center gap-4 py-14">
        <span style={{ fontFamily: JP_SERIF }} className="text-4xl text-[#3a4a6b]">
          {score} / {questions.length}
        </span>
        <p className="text-[#3a4a6b]/70">{pct}% correct</p>
        <div className="flex gap-3 mt-4">
          <button
            onClick={() => setReviewing(true)}
            className="px-6 py-2 rounded-full bg-[#3a4a6b] text-[#f4efe2] hover:opacity-90"
          >
            Review answers
          </button>
          <button
            onClick={() => setStarted(false)}
            className="px-6 py-2 rounded-full border border-[#3a4a6b]/30 text-[#3a4a6b] hover:bg-[#3a4a6b]/5"
          >
            Try another test
          </button>
        </div>
      </div>
    );
  }

  if (done && reviewing) {
    return (
      <div className="flex flex-col gap-4 py-8 max-w-2xl mx-auto w-full">
        <div className="flex items-center justify-between">
          <span style={{ fontFamily: JP_SERIF }} className="text-2xl text-[#3a4a6b]">
            Review — {score} / {questions.length} correct
          </span>
        </div>
        <div className="flex flex-col gap-2 max-h-[520px] overflow-y-auto pr-1">
          {questions.map((q, i) => {
            const a = answers[i];
            const correct = a === q.answer;
            return (
              <div
                key={i}
                className={`rounded-xl border-2 px-4 py-3 ${
                  a === null ? "border-[#3a4a6b]/15 bg-white" : correct ? "border-[#4a7a52]/40 bg-[#4a7a52]/5" : "border-[#b3413e]/40 bg-[#b3413e]/5"
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#3a4a6b]/40">Q{i + 1}</span>
                  <span className={`text-sm font-semibold ${a === null ? "text-[#3a4a6b]/50" : correct ? "text-[#4a7a52]" : "text-[#b3413e]"}`}>
                    {a === null ? "Not answered" : correct ? "Correct" : "Incorrect"}
                  </span>
                </div>
                <p style={{ fontFamily: JP_SERIF }} className="text-lg text-[#2b2b2b] mt-1">
                  {q.word.kana}
                </p>
                <p className="text-sm italic text-[#3a4a6b]/50">{q.word.romaji}</p>
                <p className="text-sm text-[#4a7a52] mt-2">Correct: {q.choices[q.answer]}</p>
                {a !== null && !correct && (
                  <p className="text-sm text-[#b3413e]">Your answer: {q.choices[a]}</p>
                )}
              </div>
            );
          })}
        </div>
        <div className="flex gap-3 justify-center mt-2">
          <button
            onClick={() => setReviewing(false)}
            className="px-6 py-2 rounded-full border border-[#3a4a6b]/30 text-[#3a4a6b] hover:bg-[#3a4a6b]/5"
          >
            Back to results
          </button>
          <button
            onClick={() => setStarted(false)}
            className="px-6 py-2 rounded-full bg-[#3a4a6b] text-[#f4efe2] hover:opacity-90"
          >
            Try another test
          </button>
        </div>
      </div>
    );
  }

  const q = questions[qi];
  const selected = answers[qi];
  const feedback = selected === null ? null : selected === q.answer ? "good" : "bad";
  return (
    <div className="flex flex-col items-center gap-6 py-8 relative">
      <div className="w-full max-w-lg flex justify-between text-sm text-[#3a4a6b]/60">
        <span>Question {qi + 1} / {questions.length}</span>
        <span>Score so far: {score}</span>
      </div>
      <div className="relative w-full max-w-lg">
        <div className="rounded-2xl border-2 border-[#3a4a6b]/15 bg-[#f4efe2] p-8 flex flex-col items-center gap-2">
          <span className="text-sm tracking-[0.3em] text-[#3a4a6b]/50 uppercase">What does this mean?</span>
          <span style={{ fontFamily: JP_SERIF }} className="text-4xl text-[#2b2b2b] mb-2">
            {q.word.kana}
          </span>
          <span className="text-sm italic text-[#3a4a6b]/50">{q.word.romaji}</span>
          <SpeakButton text={q.word.kana} size="text-xl" className="mt-1 w-9 h-9" />
        </div>
        <Stamp show={feedback !== null} text={feedback === "good" ? "Hooray!" : "Try again"} tone={feedback} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
        {q.choices.map((c, i) => {
          let style = "border-[#3a4a6b]/20 hover:border-[#3a4a6b]";
          if (selected !== null) {
            if (i === q.answer) style = "border-[#4a7a52] bg-[#4a7a52]/10";
            else if (i === selected) style = "border-[#b3413e] bg-[#b3413e]/10";
            else style = "border-[#3a4a6b]/10 opacity-50";
          }
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              className={`text-left px-4 py-3 rounded-xl border-2 transition-all ${style} text-[#2b2b2b]`}
            >
              {c}
            </button>
          );
        })}
      </div>
      <div className="w-full max-w-lg flex items-center justify-between">
        <button
          onClick={goBack}
          disabled={qi === 0}
          className="px-5 py-2 rounded-full border border-[#3a4a6b]/30 text-[#3a4a6b] hover:bg-[#3a4a6b]/5 disabled:opacity-30"
        >
          ← Back
        </button>
        <button
          onClick={goNext}
          className="px-6 py-2 rounded-full bg-[#3a4a6b] text-[#f4efe2] hover:opacity-90"
        >
          {qi + 1 < questions.length ? "Next →" : "Finish"}
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   SENTENCE STRUCTURE
   ========================================================================= */

function SentenceStructure() {
  const [ti, setTi] = useState(0);
  const [qi, setQi] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const tense = TENSES[ti];
  const q = tense.quiz[qi];

  const choose = (i) => {
    if (selected !== null) return;
    setSelected(i);
    setFeedback(i === q.answer ? "good" : "bad");
  };

  const retry = () => {
    setSelected(null);
    setFeedback(null);
  };

  const nextQuestion = () => {
    setSelected(null);
    setFeedback(null);
    if (qi + 1 < tense.quiz.length) setQi(qi + 1);
    else {
      const nt = (ti + 1) % TENSES.length;
      setTi(nt);
      setQi(0);
    }
  };

  return (
    <div className="flex flex-col gap-6 py-6">
      <div className="flex gap-2 flex-wrap justify-center">
        {TENSES.map((t, i) => (
          <Pill
            key={t.id}
            active={i === ti}
            onClick={() => {
              setTi(i);
              setQi(0);
              setSelected(null);
              setFeedback(null);
            }}
          >
            {t.title}
          </Pill>
        ))}
      </div>

      <div className="max-w-2xl mx-auto w-full rounded-2xl border-2 border-[#3a4a6b]/15 bg-[#f4efe2] p-6">
        <h3 style={{ fontFamily: JP_SERIF }} className="text-2xl text-[#3a4a6b] mb-2">
          {tense.title}
        </h3>
        <p className="text-[#2b2b2b]/80 mb-2">{tense.explain}</p>
        <div className="flex items-center gap-2">
          <p className="text-[#3a4a6b] italic">{tense.example}</p>
          <SpeakButton text={tense.example} size="text-lg" className="w-8 h-8 shrink-0" />
        </div>
        <p className="text-[#3a4a6b]/60 italic text-sm mt-1">{tense.exampleRomaji}</p>
      </div>

      <div className="relative max-w-2xl mx-auto w-full">
        <div className="rounded-2xl border-2 border-[#3a4a6b]/15 bg-white p-6">
          <span className="text-sm uppercase tracking-[0.25em] text-[#3a4a6b]/50">
            Practice {qi + 1} / {tense.quiz.length}
          </span>
          <div className="flex items-center gap-2 mt-2 mb-1">
            <p style={{ fontFamily: JP_SERIF }} className="text-xl text-[#2b2b2b]">
              {q.prompt}
            </p>
            <SpeakButton text={q.prompt} size="text-lg" className="w-8 h-8 shrink-0" />
          </div>
          <p className="text-sm italic text-[#3a4a6b]/50 mb-4">{q.promptRomaji}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {q.choices.map((c, i) => {
              let style = "border-[#3a4a6b]/20 hover:border-[#3a4a6b]";
              if (selected !== null) {
                if (i === q.answer) style = "border-[#4a7a52] bg-[#4a7a52]/10";
                else if (i === selected) style = "border-[#b3413e] bg-[#b3413e]/10";
                else style = "border-[#3a4a6b]/10 opacity-50";
              }
              return (
                <button
                  key={i}
                  onClick={() => choose(i)}
                  disabled={selected !== null}
                  className={`text-left px-4 py-3 rounded-xl border-2 transition-all ${style} text-[#2b2b2b] flex items-center justify-between gap-2`}
                >
                  <span>
                    <span>{c}</span>
                    {q.choicesRomaji && q.choicesRomaji[i] && (
                      <span className="block text-sm italic text-[#3a4a6b]/50 mt-0.5">{q.choicesRomaji[i]}</span>
                    )}
                  </span>
                  <SpeakButton text={c} size="text-base" className="w-7 h-7 shrink-0" />
                </button>
              );
            })}
          </div>
          {selected !== null && (
            <div className="mt-4 flex items-center justify-between">
              <span className={feedback === "good" ? "text-[#4a7a52] font-semibold" : "text-[#b3413e] font-semibold"}>
                {feedback === "good" ? "Hooray! That's correct." : "Try again — tap the stamp or a choice below."}
              </span>
              {feedback === "good" ? (
                <button
                  onClick={nextQuestion}
                  className="px-5 py-2 rounded-full bg-[#3a4a6b] text-[#f4efe2] text-sm hover:opacity-90"
                >
                  Next →
                </button>
              ) : (
                <button
                  onClick={retry}
                  className="px-5 py-2 rounded-full bg-[#b3413e] text-[#f4efe2] text-sm hover:opacity-90"
                >
                  Try again
                </button>
              )}
            </div>
          )}
        </div>
        <Stamp
          show={feedback !== null}
          text={feedback === "good" ? "Hooray!" : "Try again"}
          tone={feedback}
          onClick={feedback === "bad" ? retry : undefined}
        />
      </div>
    </div>
  );
}

/* =========================================================================
   SENTENCE STRUCTURE PRACTICE — CONJUGATION BY PERSON
   Visual tables showing that each tense/form uses ONE verb form for every
   subject (I / You / He / She / We / They / Y'all) — only the pronoun +
   は changes, unlike English where the verb itself often shifts.
   ========================================================================= */

function ConjugationPractice() {
  const [ti, setTi] = useState(0);
  const tense = CONJ_TABLES[ti];

  return (
    <div className="flex flex-col gap-6 py-6">
      <div className="flex gap-2 flex-wrap justify-center">
        {CONJ_TABLES.map((t, i) => (
          <Pill key={t.id} active={i === ti} onClick={() => setTi(i)}>
            {t.title}
          </Pill>
        ))}
      </div>

      <div className="max-w-3xl mx-auto w-full rounded-2xl border-2 border-[#3a4a6b]/15 bg-[#f4efe2] p-6">
        <h3 style={{ fontFamily: JP_SERIF }} className="text-2xl text-[#3a4a6b] mb-1">
          {tense.title}
        </h3>
        <p className="text-[#2b2b2b]/70 text-sm">{tense.verbNote}</p>
        <p className="text-sm text-[#b3413e] mt-3">
          {tense.noSubject
            ? "Japanese commands don't take a subject — this form is identical no matter who's involved."
            : "Watch the highlighted part: it stays exactly the same for every subject. Only the pronoun + は changes."}
        </p>
      </div>

      <div className="max-w-3xl mx-auto w-full flex flex-col gap-2">
        {PRONOUNS.map((p) => {
          const fullSentence = `${tense.noSubject ? "" : p.jp + "は"}${tense.preJP}${tense.verbJP}${tense.postJP}`;
          return (
          <div
            key={p.en}
            className="bg-white rounded-xl border border-[#3a4a6b]/10 px-4 py-3 flex items-start gap-4"
          >
            <div className="w-16 shrink-0 pt-1">
              <span className="text-sm font-semibold text-[#3a4a6b]">{p.en}</span>
              {!tense.noSubject && (
                <span style={{ fontFamily: JP_SERIF }} className="block text-sm text-[#3a4a6b]/50">
                  {p.jp}
                </span>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p style={{ fontFamily: JP_SERIF }} className="text-lg text-[#2b2b2b]">
                  {!tense.noSubject && <span>{p.jp}は</span>}
                  {tense.preJP}
                  <span className="bg-[#b3413e]/10 text-[#b3413e] font-semibold rounded px-1">
                    {tense.verbJP}
                  </span>
                  {tense.postJP}
                </p>
                <SpeakButton text={fullSentence} size="text-lg" className="w-8 h-8 shrink-0" />
              </div>
              <p className="text-sm italic text-[#3a4a6b]/50 mt-0.5">
                {!tense.noSubject && `${p.romaji} wa `}
                {tense.preRomaji}
                <span className="text-[#b3413e]">{tense.verbRomaji}</span>
                {tense.postRomaji}
              </p>
              <p className="text-sm text-[#2b2b2b]/70 mt-1">{tense.meaning(p)}</p>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   SENTENCE ORDER & PARTICLES
   ========================================================================= */

function SentenceOrderTheory() {
  return (
    <div className="flex flex-col gap-6 py-6 max-w-3xl mx-auto w-full">
      <div className="rounded-2xl border-2 border-[#3a4a6b]/15 bg-[#f4efe2] p-6">
        <h3 style={{ fontFamily: JP_SERIF }} className="text-2xl text-[#3a4a6b] mb-2">
          The basic word order
        </h3>
        <p className="text-[#2b2b2b]/80 mb-3">
          Japanese sentences generally follow this shape. Every slot after Time is optional except the verb —
          a grammatical sentence can be as short as just a verb.
        </p>
        <div className="flex flex-wrap gap-2 mb-2">
          {["Time", "Topic/Subject + particle", "Object/Place + particle", "Verb"].map((label, i) => (
            <React.Fragment key={label}>
              <span
                className="px-3 py-1.5 rounded-lg text-sm font-semibold text-white"
                style={{ background: SEGMENT_COLORS[["time", "subject", "object", "verb"][i]] }}
              >
                {label}
              </span>
              {i < 3 && <span className="text-[#3a4a6b]/40 self-center">+</span>}
            </React.Fragment>
          ))}
        </div>
        <p className="text-sm text-[#3a4a6b]/60 italic">
          Time has no particle attached. Not every sentence needs a time word, and some don't need an
          object/place either — see the examples below.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {STRUCTURE_EXAMPLES.map((ex, i) => (
          <div key={i} className="bg-white rounded-xl border border-[#3a4a6b]/10 px-5 py-4">
            <div className="flex items-center gap-2">
              <p style={{ fontFamily: JP_SERIF }} className="text-lg text-[#2b2b2b] flex flex-wrap gap-x-2 gap-y-1">
                {ex.segments.map((seg, si) => (
                  <span key={si} style={{ color: SEGMENT_COLORS[seg.kind] }} className="font-semibold">
                    {seg.text}
                  </span>
                ))}
              </p>
              <SpeakButton
                text={ex.segments.map((s) => s.text).join("")}
                size="text-lg"
                className="w-8 h-8 shrink-0"
              />
            </div>
            <p className="text-sm italic text-[#3a4a6b]/50 mt-1">
              {ex.segments.map((s) => s.romaji).join(" ")}
            </p>
            <p className="text-sm text-[#2b2b2b]/70 mt-1">{ex.meaning}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {ex.segments.map((seg, si) => (
                <span key={si} className="text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full" style={{ background: `${SEGMENT_COLORS[seg.kind]}1a`, color: SEGMENT_COLORS[seg.kind] }}>
                  {SEGMENT_LABELS[seg.kind]}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ParticleGuide() {
  const [mode, setMode] = useState("guide");

  // exercise state
  const [order, setOrder] = useState(() => shuffle(PARTICLE_EXERCISE.map((_, i) => i)));
  const [qi, setQi] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const item = PARTICLE_EXERCISE[order[qi]];
  const choices = useMemo(() => {
    if (!item) return [];
    return shuffle([item.answer, ...item.distractors]);
  }, [qi, order]);

  const choose = (p) => {
    if (selected !== null) return;
    setSelected(p);
    setFeedback(p === item.answer ? "good" : "bad");
  };

  const retry = () => {
    setSelected(null);
    setFeedback(null);
  };

  const next = () => {
    setSelected(null);
    setFeedback(null);
    if (qi + 1 < order.length) setQi(qi + 1);
    else {
      setOrder(shuffle(PARTICLE_EXERCISE.map((_, i) => i)));
      setQi(0);
    }
  };

  return (
    <div className="flex flex-col gap-6 py-6 max-w-3xl mx-auto w-full">
      <div className="flex gap-2 justify-center">
        <Pill active={mode === "guide"} onClick={() => setMode("guide")}>Particle guide</Pill>
        <Pill active={mode === "exercise"} onClick={() => setMode("exercise")}>Practice matching</Pill>
      </div>

      {mode === "guide" ? (
        <div className="flex flex-col gap-3">
          {PARTICLES.map((p) => (
            <div key={p.particle} className="bg-white rounded-xl border border-[#3a4a6b]/10 px-5 py-4 flex gap-4">
              <div
                style={{ fontFamily: JP_SERIF }}
                className="text-3xl font-bold text-[#3a4a6b] w-14 shrink-0 text-center"
              >
                {p.particle}
              </div>
              <div>
                <p className="font-semibold text-[#2b2b2b]">{p.name}</p>
                <p className="text-sm text-[#2b2b2b]/70 mt-0.5">{p.usage}</p>
                <div className="flex items-center gap-2 mt-2">
                  <p style={{ fontFamily: JP_SERIF }} className="text-base text-[#3a4a6b]">
                    {p.example.jp}
                  </p>
                  <SpeakButton text={p.example.jp} size="text-base" className="w-7 h-7 shrink-0" />
                </div>
                <p className="text-sm italic text-[#3a4a6b]/50">{p.example.romaji}</p>
                <p className="text-sm text-[#2b2b2b]/60">{p.example.en}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative">
          <div className="rounded-2xl border-2 border-[#3a4a6b]/15 bg-white p-6">
            <span className="text-sm uppercase tracking-[0.25em] text-[#3a4a6b]/50">
              Question {qi + 1} / {order.length}
            </span>
            <p className="text-xl mt-3 mb-5 text-[#2b2b2b]">
              Which particle fits: <span className="font-semibold">"{item.phrase}"</span>?
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {choices.map((p) => {
                let style = "border-[#3a4a6b]/20 hover:border-[#3a4a6b]";
                if (selected !== null) {
                  if (p === item.answer) style = "border-[#4a7a52] bg-[#4a7a52]/10";
                  else if (p === selected) style = "border-[#b3413e] bg-[#b3413e]/10";
                  else style = "border-[#3a4a6b]/10 opacity-50";
                }
                return (
                  <button
                    key={p}
                    onClick={() => choose(p)}
                    disabled={selected !== null}
                    className={`flex flex-col items-center gap-1 py-4 rounded-xl border-2 transition-all ${style} text-[#2b2b2b]`}
                  >
                    <span style={{ fontFamily: JP_SERIF }} className="text-lg font-bold">
                      {p}
                    </span>
                    <span className="text-[14px] text-[#3a4a6b]/60">
                      {(PARTICLES.find((pt) => pt.particle === p)?.name || "").split(" — ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <div className="mt-4 flex items-center justify-between">
                <span className={feedback === "good" ? "text-[#4a7a52] font-semibold" : "text-[#b3413e] font-semibold"}>
                  {feedback === "good" ? "Hooray! That's correct." : "Try again — tap the stamp or a choice."}
                </span>
                {feedback === "good" ? (
                  <button onClick={next} className="px-5 py-2 rounded-full bg-[#3a4a6b] text-[#f4efe2] text-sm hover:opacity-90">
                    Next →
                  </button>
                ) : (
                  <button onClick={retry} className="px-5 py-2 rounded-full bg-[#b3413e] text-[#f4efe2] text-sm hover:opacity-90">
                    Try again
                  </button>
                )}
              </div>
            )}
          </div>
          <Stamp
            show={feedback !== null}
            text={feedback === "good" ? "Hooray!" : "Try again"}
            tone={feedback}
            onClick={feedback === "bad" ? retry : undefined}
          />
        </div>
      )}
    </div>
  );
}

function SentenceOrderExercise() {
  const questions = useMemo(() => buildDailyOrderQuestions(todaySeed(), 25), []);
  const [qi, setQi] = useState(0);
  const [built, setBuilt] = useState([]); // array of shuffledTokens indices, in click order
  const [feedback, setFeedback] = useState(null);
  const [checked, setChecked] = useState(false);

  const q = questions[qi];

  const placeToken = (shuffledIdx) => {
    if (checked) return;
    setBuilt((b) => [...b, shuffledIdx]);
  };
  const removeToken = (posInBuilt) => {
    if (checked) return;
    setBuilt((b) => b.filter((_, i) => i !== posInBuilt));
  };

  const check = () => {
    const chosenOrigOrder = built.map((si) => q.shuffledTokens[si].origIndex);
    const correctOrder = q.correctTokens.map((_, i) => i);
    const isCorrect = chosenOrigOrder.length === correctOrder.length && chosenOrigOrder.every((v, i) => v === correctOrder[i]);
    setFeedback(isCorrect ? "good" : "bad");
    setChecked(true);
  };

  const retry = () => {
    setBuilt([]);
    setFeedback(null);
    setChecked(false);
  };

  const next = () => {
    setBuilt([]);
    setFeedback(null);
    setChecked(false);
    setQi((i) => (i + 1) % questions.length);
  };

  const availableIndices = q.shuffledTokens.map((_, i) => i).filter((i) => !built.includes(i));
  const allPlaced = built.length === q.shuffledTokens.length;

  return (
    <div className="flex flex-col gap-6 py-6 max-w-3xl mx-auto w-full">
      <p className="text-sm text-[#3a4a6b]/50 text-center">
        Today's set — resets to a new set of 25 tomorrow.
      </p>
      <div className="relative">
        <div className="rounded-2xl border-2 border-[#3a4a6b]/15 bg-white p-6">
          <span className="text-sm uppercase tracking-[0.25em] text-[#3a4a6b]/50">
            Question {qi + 1} / {questions.length}
          </span>
          <p className="text-lg mt-2 mb-4 text-[#2b2b2b]">
            Build the sentence for: <span className="font-semibold">"{q.meaning}"</span>
          </p>

          <div className="min-h-[64px] rounded-xl border-2 border-dashed border-[#3a4a6b]/20 bg-[#f4efe2]/50 p-3 flex flex-wrap gap-2 mb-4 items-center">
            {built.length === 0 && (
              <span className="text-sm text-[#3a4a6b]/40 italic self-center">Tap the pieces below in order…</span>
            )}
            {built.map((si, pos) => {
              const tok = q.shuffledTokens[si];
              return (
                <button
                  key={pos}
                  onClick={() => removeToken(pos)}
                  disabled={checked}
                  className="flex flex-col items-center px-3 py-2 rounded-lg text-white"
                  style={{ background: SEGMENT_COLORS[tok.kind] }}
                >
                  <span style={{ fontFamily: JP_SERIF }} className="text-[15px] font-semibold">
                    {tok.text}
                  </span>
                  <span className="text-[14px] text-white/80">{tok.romaji}</span>
                </button>
              );
            })}
            {built.length > 0 && (
              <SpeakButton
                text={built.map((si) => q.shuffledTokens[si].text).join("")}
                size="text-xl"
                className="w-10 h-10 shrink-0 self-center"
              />
            )}
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {availableIndices.map((i) => {
              const tok = q.shuffledTokens[i];
              return (
                <button
                  key={i}
                  onClick={() => placeToken(i)}
                  disabled={checked}
                  style={{ borderColor: `${SEGMENT_COLORS[tok.kind]}55`, color: SEGMENT_COLORS[tok.kind] }}
                  className="flex flex-col items-center px-3 py-2 rounded-lg border-2 bg-white hover:opacity-80"
                >
                  <span style={{ fontFamily: JP_SERIF }} className="text-[15px] font-semibold">
                    {tok.text}
                  </span>
                  <span className="text-[14px] opacity-70">{tok.romaji}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between">
            {!checked ? (
              <>
                <button onClick={() => setBuilt([])} className="text-sm text-[#3a4a6b]/50 underline">
                  Reset
                </button>
                <button
                  onClick={check}
                  disabled={!allPlaced}
                  className="px-6 py-2 rounded-full bg-[#3a4a6b] text-[#f4efe2] text-sm hover:opacity-90 disabled:opacity-30"
                >
                  Check
                </button>
              </>
            ) : (
              <>
                <span className={feedback === "good" ? "text-[#4a7a52] font-semibold" : "text-[#b3413e] font-semibold"}>
                  {feedback === "good"
                    ? "Hooray! That's the correct order."
                    : "Try again — tap the stamp to rearrange."}
                </span>
                {feedback === "good" ? (
                  <button onClick={next} className="px-5 py-2 rounded-full bg-[#3a4a6b] text-[#f4efe2] text-sm hover:opacity-90">
                    Next →
                  </button>
                ) : (
                  <button onClick={retry} className="px-5 py-2 rounded-full bg-[#b3413e] text-[#f4efe2] text-sm hover:opacity-90">
                    Try again
                  </button>
                )}
              </>
            )}
          </div>

          {checked && feedback === "bad" && (
            <p style={{ fontFamily: JP_SERIF }} className="text-sm text-[#3a4a6b]/60 mt-3 flex items-center gap-2">
              <span>Correct order: {q.correctTokens.map((t) => t.text).join(" ")}</span>
              <SpeakButton text={q.correctTokens.map((t) => t.text).join("")} size="text-base" className="w-7 h-7 shrink-0" />
            </p>
          )}
        </div>
        <Stamp
          show={checked}
          text={feedback === "good" ? "Hooray!" : "Try again"}
          tone={feedback}
          onClick={feedback === "bad" ? retry : undefined}
        />
      </div>
    </div>
  );
}

function SentenceOrderSection() {
  const [mode, setMode] = useState("theory");
  const tabs = [
    { id: "theory", label: "Structure Guide" },
    { id: "particles", label: "Particles" },
    { id: "order", label: "Order Practice (25)" },
  ];
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 flex-wrap justify-center pt-6">
        {tabs.map((t) => (
          <Pill key={t.id} active={mode === t.id} onClick={() => setMode(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>
      {mode === "theory" && <SentenceOrderTheory />}
      {mode === "particles" && <ParticleGuide />}
      {mode === "order" && <SentenceOrderExercise />}
    </div>
  );
}

/* =========================================================================
   DIALOGUES
   ========================================================================= */

function Dialogues() {
  const [si, setSi] = useState(0);
  const [ti, setTi] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [sceneDone, setSceneDone] = useState(false);
  const [filter, setFilter] = useState("");

  const filtered = useMemo(
    () => DIALOGUES.filter((d) => d.title.toLowerCase().includes(filter.toLowerCase())),
    [filter]
  );

  const scene = DIALOGUES[si];
  const rawTurn = scene.turns[ti];

  const turn = useMemo(() => {
    const order = shuffle(rawTurn.choices.map((_, i) => i));
    return {
      ...rawTurn,
      choices: order.map((i) => rawTurn.choices[i]),
      choicesRomaji: rawTurn.choicesRomaji ? order.map((i) => rawTurn.choicesRomaji[i]) : null,
      answer: order.indexOf(rawTurn.answer),
    };
  }, [si, ti]);

  const choose = (i) => {
    if (selected !== null) return;
    setSelected(i);
    const correct = i === turn.answer;
    setFeedback(correct ? "good" : "bad");
    if (correct) {
      setTimeout(() => {
        setSelected(null);
        setFeedback(null);
        if (ti + 1 < scene.turns.length) setTi(ti + 1);
        else setSceneDone(true);
      }, 900);
    } else {
      setTimeout(() => {
        setSelected(null);
        setFeedback(null);
      }, 900);
    }
  };

  const openScene = (idx) => {
    setSi(idx);
    setTi(0);
    setSelected(null);
    setFeedback(null);
    setSceneDone(false);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 py-6">
      <div className="md:w-1/3 flex flex-col gap-3">
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search situations…"
          className="px-4 py-2 rounded-full border border-[#3a4a6b]/25 bg-white text-sm focus:outline-none focus:border-[#3a4a6b]"
        />
        <div className="flex flex-col gap-1 max-h-[420px] overflow-y-auto pr-1">
          {filtered.map((d, idx) => {
            const realIdx = DIALOGUES.indexOf(d);
            return (
              <button
                key={d.title}
                onClick={() => openScene(realIdx)}
                className={`text-left px-4 py-2.5 rounded-xl text-sm border transition-all ${
                  realIdx === si
                    ? "bg-[#3a4a6b] text-[#f4efe2] border-[#3a4a6b]"
                    : "border-transparent hover:bg-[#3a4a6b]/5 text-[#2b2b2b]"
                }`}
              >
                {d.title}
              </button>
            );
          })}
        </div>
        <p className="text-sm text-[#3a4a6b]/40 px-1">
          {DIALOGUES.length} situations, 5–8 exchanges each — full back-and-forth conversations.
        </p>
      </div>

      <div className="md:w-2/3 relative">
        <div className="rounded-2xl border-2 border-[#3a4a6b]/15 bg-[#f4efe2] p-6 min-h-[320px] flex flex-col">
          <span className="text-sm tracking-[0.25em] text-[#3a4a6b]/50 uppercase mb-1">Scene</span>
          <h3 style={{ fontFamily: JP_SERIF }} className="text-2xl text-[#3a4a6b] mb-1">
            {scene.title}
          </h3>
          <p className="text-[#2b2b2b]/70 text-sm mb-5">{scene.situation}</p>

          {!sceneDone ? (
            <>
              <div className="bg-white rounded-xl p-4 mb-4 border border-[#3a4a6b]/10">
                <div className="flex items-center gap-2">
                  <p style={{ fontFamily: JP_SERIF }} className="text-lg text-[#2b2b2b]">
                    {turn.npc}
                  </p>
                  <SpeakButton text={turn.npc} size="text-lg" className="w-8 h-8 shrink-0" />
                </div>
                <p className="text-sm italic text-[#3a4a6b]/50 mt-1">{turn.npcRomaji}</p>
                <p className="text-sm text-[#3a4a6b]/40 mt-1">Turn {ti + 1} / {scene.turns.length}</p>
              </div>
              <p className="text-sm text-[#3a4a6b]/50 mb-2 italic">Hint: {turn.hint}</p>
              <div className="flex flex-col gap-2">
                {turn.choices.map((c, i) => {
                  let style = "border-[#3a4a6b]/20 hover:border-[#3a4a6b] bg-white";
                  if (selected !== null) {
                    if (i === turn.answer) style = "border-[#4a7a52] bg-[#4a7a52]/10";
                    else if (i === selected) style = "border-[#b3413e] bg-[#b3413e]/10";
                    else style = "border-[#3a4a6b]/10 opacity-50 bg-white";
                  }
                  return (
                    <div key={i} className="relative">
                      <button
                        onClick={() => choose(i)}
                        disabled={selected !== null}
                        className={`w-full text-left pl-4 pr-11 py-3 rounded-xl border-2 transition-all ${style} text-[#2b2b2b]`}
                      >
                        <span>{c}</span>
                        {turn.choicesRomaji && turn.choicesRomaji[i] && (
                          <span className="block text-sm italic text-[#3a4a6b]/50 mt-0.5">{turn.choicesRomaji[i]}</span>
                        )}
                      </button>
                      <SpeakButton text={c} size="text-base" className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7" />
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center gap-3">
              <span style={{ fontFamily: JP_SERIF }} className="text-3xl text-[#4a7a52]">
                会話終了
              </span>
              <p className="text-[#3a4a6b]/70">Dialogue complete!</p>
              <button
                onClick={() => openScene((si + 1) % DIALOGUES.length)}
                className="mt-2 px-6 py-2 rounded-full bg-[#3a4a6b] text-[#f4efe2] text-sm hover:opacity-90"
              >
                Next situation →
              </button>
            </div>
          )}
        </div>
        <Stamp show={feedback !== null} text={feedback === "good" ? "Hooray!" : "Try again"} tone={feedback} />
      </div>
    </div>
  );
}

/* =========================================================================
   APP SHELL
   ========================================================================= */

export default function App() {
  const [tab, setTab] = useState("flash");
  const ttsStatus = useJapaneseVoiceStatus();

  const tabs = [
    { id: "flash", label: "Flashcards" },
    { id: "test", label: "Vocabulary Test" },
    { id: "sentence", label: "Sentence Structure" },
    { id: "conj", label: "Conjugation by Person" },
    { id: "order", label: "Sentence Order & Particles" },
    { id: "dialogue", label: "Dialogues" },
  ];

  return (
    <div
      className="min-h-screen w-full"
      style={{ background: "#eae4d3", fontFamily: JP_SANS }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap"
        rel="stylesheet"
      />
      <div className="max-w-4xl mx-auto px-5 py-10">
        <header className="text-center mb-8">
          <p className="text-sm tracking-[0.4em] text-[#b3413e] uppercase mb-2">日本語 · Nihongo Studio</p>
          <h1
            style={{ fontFamily: JP_SERIF }}
            className="text-4xl md:text-5xl text-[#2b2b2b] font-bold"
          >
            Learn Japanese
          </h1>
          <p className="text-[#3a4a6b]/60 mt-2 text-sm max-w-lg mx-auto">
            Flashcards, vocabulary testing, sentence structure, and real-world dialogue practice.
          </p>
        </header>

        {(ttsStatus === "unsupported" || ttsStatus === "no-japanese") && (
          <div className="max-w-xl mx-auto mb-6 px-4 py-3 rounded-xl bg-[#b3413e]/10 border border-[#b3413e]/30 text-sm text-[#b3413e] text-center">
            {ttsStatus === "unsupported" ? (
              <>🔇 This browser doesn't support text-to-speech, so the 🔊 buttons won't produce sound. Try Chrome, Edge, or Safari.</>
            ) : (
              <>
                🔇 No Japanese voice was found on this device, so the 🔊 buttons are silent.{" "}
                <strong>Edge:</strong> it normally has a Japanese voice ("Nanami") built in over the internet — try
                pressing Ctrl+Shift+U (or the book icon in the address bar) on any page to trigger Edge's Read Aloud
                once, then reload this page. <strong>Windows (any browser):</strong> Settings → Time &amp; Language →
                Speech → Manage voices → add a Japanese voice (adding the language alone isn't enough — voices are a
                separate download). <strong>Mac/iOS:</strong> System Settings → Accessibility → Spoken Content →
                Voices → add a Japanese voice. Then reload this page.
              </>
            )}
          </div>
        )}

        <nav className="flex flex-wrap justify-center items-center gap-2 mb-6">
          {tabs.map((t) => (
            <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
              {t.label}
            </Pill>
          ))}
        </nav>

        <main className="bg-[#f9f6ee] rounded-3xl shadow-sm border border-[#3a4a6b]/10 px-4 md:px-8">
          {tab === "flash" && <Flashcards />}
          {tab === "test" && <VocabTest />}
          {tab === "sentence" && <SentenceStructure />}
          {tab === "conj" && <ConjugationPractice />}
          {tab === "order" && <SentenceOrderSection />}
          {tab === "dialogue" && <Dialogues />}
        </main>

        <footer className="text-center text-sm text-[#3a4a6b]/40 mt-8 leading-relaxed">
          Vocabulary bank: {WORDS.length} words (JLPT N5–N3) · {TENSES.length} tense/form lessons · {DIALOGUES.length} dialogue situations, 5–8 exchanges each.
        </footer>
      </div>
    </div>
  );
}
